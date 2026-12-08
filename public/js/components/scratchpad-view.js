// OneNote-Style Infinite Stylus Canvas (Palm Rejection, Pressure Ink, Infinite Pan/Zoom, PNG Answer Export)
import { formatRichText, renderMathInElementSafe } from './curriculum-view.js';

const INK_COLORS_DARK = [
  { id: 'white', hex: '#f8fafc', label: 'Chalk White' },
  { id: 'cyan', hex: '#38bdf8', label: 'Sky Blue' },
  { id: 'emerald', hex: '#34d399', label: 'Emerald' },
  { id: 'gold', hex: '#fbbf24', label: 'Amber Gold' },
  { id: 'rose', hex: '#fb7185', label: 'Rose Red' },
  { id: 'violet', hex: '#c084fc', label: 'Violet' }
];

const INK_COLORS_LIGHT = [
  { id: 'black', hex: '#0f172a', label: 'Black Ink' },
  { id: 'blue', hex: '#1d4ed8', label: 'Royal Blue' },
  { id: 'green', hex: '#047857', label: 'Forest Green' },
  { id: 'amber', hex: '#b45309', label: 'Amber' },
  { id: 'red', hex: '#be123c', label: 'Crimson' },
  { id: 'purple', hex: '#7e22ce', label: 'Purple' }
];

const PEN_SIZES = [
  { label: 'Fine', size: 2.2 },
  { label: 'Med', size: 3.8 },
  { label: 'Bold', size: 6.2 }
];

let activeCleanup = null;

export function closeScratchpad() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }
  const host = document.getElementById('scratchpadOverlay');
  if (host) {
    host.classList.remove('open');
    host.innerHTML = '';
  }
}

/**
 * Opens the full-screen OneNote-style infinite stylus scratchpad.
 * @param {object} opts
 * @param {string} opts.id - Unique page/question key
 * @param {string} opts.title - Header title
 * @param {string} [opts.prompt] - Optional question prompt shown in collapsible banner
 * @param {Array} [opts.initialStrokes] - Previously saved vector strokes
 * @param {boolean} [opts.attachMode] - True when launched from a question to attach as answer
 * @param {function} [opts.onSaveDraft] - Called with (strokes) when strokes change/close
 * @param {function} [opts.onAttach] - Called with ({ strokes, imageDataUrl }) when user clicks "Use as My Answer"
 * @param {function} [opts.showToast]
 */
export function openScratchpad(opts) {
  closeScratchpad();

  const host = document.getElementById('scratchpadOverlay');
  if (!host) return;

  // Deep-clone initial strokes so Undo/Redo never mutates caller state unexpectedly
  let strokes = Array.isArray(opts.initialStrokes)
    ? JSON.parse(JSON.stringify(opts.initialStrokes))
    : [];
  let redoStack = [];

  // Camera state (world coords -> screen coords: sx = (wx - camX) * zoom + vw/2)
  let camX = 0;
  let camY = 0;
  let zoom = 1;

  // Tool state
  let tool = 'pen'; // 'pen' | 'highlighter' | 'eraser' | 'pan'
  let paperTheme = 'light'; // 'light' | 'dark' (light defaults to crisp OneNote paper for easy AI reading)
  let paperStyle = 'grid'; // 'blank' | 'grid' | 'dots' | 'ruled'
  let palmReject = true; // Stylus draws, Finger pans/pinches (just like OneNote on tablet!)
  let colorIdx = 0;
  let sizeIdx = 1;
  let showPromptBanner = Boolean(opts.prompt);

  const getPalette = () => (paperTheme === 'light' ? INK_COLORS_LIGHT : INK_COLORS_DARK);
  const getColorHex = () => getPalette()[colorIdx]?.hex || getPalette()[0].hex;

  host.innerHTML = `
    <div class="sp-shell ${paperTheme === 'light' ? 'sp-light' : 'sp-dark'}">
      <header class="sp-topbar">
        <div class="sp-title-group">
          <button type="button" class="btn btn-sm btn-ghost sp-btn-close" id="spBtnClose" title="Close">← Back</button>
          <div class="sp-title-text">
            <strong>${opts.title || 'Infinite Blank Page'}</strong>
            <span class="sp-sub-hint" id="spZoomLabel">100% · Infinite Canvas</span>
          </div>
        </div>

        <div class="sp-tools-row">
          <div class="sp-tool-group" role="group" aria-label="Drawing tools">
            <button type="button" class="sp-tool active" data-sp-tool="pen" title="Stylus Pen">🖊 Pen</button>
            <button type="button" class="sp-tool" data-sp-tool="highlighter" title="Highlighter">🖍 Highlight</button>
            <button type="button" class="sp-tool" data-sp-tool="eraser" title="Stroke Eraser">⌫ Erase</button>
            <button type="button" class="sp-tool" data-sp-tool="pan" title="Pan Hand Tool">✋ Pan</button>
          </div>

          <div class="sp-swatches" id="spSwatches"></div>

          <div class="sp-tool-group" role="group" aria-label="Stroke width">
            ${PEN_SIZES.map(
              (s, i) =>
                `<button type="button" class="sp-size-btn ${i === sizeIdx ? 'active' : ''}" data-sp-size="${i}" title="${s.label}">${s.label}</button>`
            ).join('')}
          </div>

          <div class="sp-tool-group">
            <button type="button" class="sp-tool ${palmReject ? 'active' : ''}" id="spBtnPalm" title="When ON: Stylus draws, Finger pans & pinches (OneNote tablet mode). Mouse still draws.">
              ✍️ Stylus Mode
            </button>
            <select id="spPaperStyle" class="sp-select" title="Background paper">
              <option value="grid" selected>Grid</option>
              <option value="dots">Dot Grid</option>
              <option value="ruled">Ruled</option>
              <option value="blank">Blank</option>
            </select>
            <button type="button" class="sp-tool" id="spBtnTheme" title="Toggle White/Dark paper">☀️ Paper</button>
          </div>

          <div class="sp-tool-group">
            <button type="button" class="sp-tool" id="spBtnUndo" title="Undo (Ctrl+Z)">↶</button>
            <button type="button" class="sp-tool" id="spBtnRedo" title="Redo (Ctrl+Y)">↷</button>
            <button type="button" class="sp-tool" id="spBtnFit" title="Fit all ink / Reset view">⊞ Fit</button>
            <button type="button" class="sp-tool" id="spBtnClear" title="Clear page">🗑</button>
          </div>
        </div>

        <div class="sp-actions-right">
          ${
            opts.prompt
              ? `<button type="button" class="btn btn-sm btn-outline" id="spBtnTogglePrompt">📄 Question</button>`
              : ''
          }
          <button type="button" class="btn btn-sm btn-outline" id="spBtnExportPng" title="Download high-res PNG">⬇ PNG</button>
          ${
            opts.attachMode
              ? `<button type="button" class="btn btn-sm btn-primary" id="spBtnAttach">✓ Use as My Answer</button>`
              : `<button type="button" class="btn btn-sm btn-primary" id="spBtnCopyPng">📋 Copy Image</button>`
          }
        </div>
      </header>

      ${
        opts.prompt
          ? `<div class="sp-prompt-banner ${showPromptBanner ? '' : 'collapsed'}" id="spPromptBanner">
              <div class="sp-prompt-inner lesson-prose">${formatRichText(opts.prompt)}</div>
            </div>`
          : ''
      }

      <div class="sp-canvas-wrap" id="spCanvasWrap">
        <canvas id="spCanvas"></canvas>
        <div class="sp-zoom-fab">
          <button type="button" class="sp-fab-btn" id="spZoomOut" title="Zoom out">−</button>
          <button type="button" class="sp-fab-btn" id="spZoomReset" title="Reset to 100%">100%</button>
          <button type="button" class="sp-fab-btn" id="spZoomIn" title="Zoom in">+</button>
        </div>
      </div>
    </div>
  `;

  host.classList.add('open');
  if (opts.prompt) renderMathInElementSafe(host.querySelector('#spPromptBanner'));

  const shell = host.querySelector('.sp-shell');
  const wrap = host.querySelector('#spCanvasWrap');
  const canvas = host.querySelector('#spCanvas');
  const ctx = canvas.getContext('2d');
  const zoomLabel = host.querySelector('#spZoomLabel');

  let viewW = 100;
  let viewH = 100;
  let dpr = Math.min(window.devicePixelRatio || 1, 2.5);

  function renderSwatches() {
    const swHost = host.querySelector('#spSwatches');
    if (!swHost) return;
    const pal = getPalette();
    swHost.innerHTML = pal
      .map(
        (c, i) =>
          `<button type="button" class="sp-swatch ${i === colorIdx ? 'active' : ''}" data-sp-color="${i}" style="background:${c.hex}" title="${c.label}" aria-label="${c.label}"></button>`
      )
      .join('');
    swHost.querySelectorAll('[data-sp-color]').forEach((b) => {
      b.addEventListener('click', () => {
        colorIdx = Number(b.dataset.spColor);
        if (tool === 'eraser' || tool === 'pan') setTool('pen');
        renderSwatches();
      });
    });
  }

  function setTool(nextTool) {
    tool = nextTool;
    host.querySelectorAll('[data-sp-tool]').forEach((b) => {
      b.classList.toggle('active', b.dataset.spTool === tool);
    });
    canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - viewW / 2) / zoom + camX,
      y: (sy - viewH / 2) / zoom + camY
    };
  }

  function worldToScreen(wx, wy) {
    return {
      x: (wx - camX) * zoom + viewW / 2,
      y: (wy - camY) * zoom + viewH / 2
    };
  }

  function resizeCanvas() {
    const rect = wrap.getBoundingClientRect();
    viewW = Math.max(100, Math.floor(rect.width));
    viewH = Math.max(100, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = `${viewW}px`;
    canvas.style.height = `${viewH}px`;
    scheduleRender();
  }

  let rafId = null;
  function scheduleRender() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      drawScene();
    });
  }

  function drawBackground() {
    const isLight = paperTheme === 'light';
    ctx.fillStyle = isLight ? '#ffffff' : '#0b1220';
    ctx.fillRect(0, 0, viewW, viewH);

    if (paperStyle === 'blank') return;

    // Adaptive infinite grid spacing in world coordinates
    let step = 32;
    while (step * zoom < 16) step *= 2;
    while (step * zoom > 96) step /= 2;

    const topLeft = screenToWorld(0, 0);
    const botRight = screenToWorld(viewW, viewH);
    const startX = Math.floor(topLeft.x / step) * step;
    const startY = Math.floor(topLeft.y / step) * step;

    ctx.save();
    if (paperStyle === 'dots') {
      ctx.fillStyle = isLight ? 'rgba(100, 116, 139, 0.35)' : 'rgba(148, 163, 184, 0.25)';
      const r = Math.max(1, Math.min(2, 1.3 * zoom));
      for (let x = startX; x <= botRight.x; x += step) {
        const sx = (x - camX) * zoom + viewW / 2;
        for (let y = startY; y <= botRight.y; y += step) {
          const sy = (y - camY) * zoom + viewH / 2;
          ctx.fillRect(sx - r / 2, sy - r / 2, r, r);
        }
      }
    } else if (paperStyle === 'ruled') {
      ctx.strokeStyle = isLight ? 'rgba(59, 130, 246, 0.18)' : 'rgba(148, 163, 184, 0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = startY; y <= botRight.y; y += step) {
        const sy = Math.round((y - camY) * zoom + viewH / 2) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(viewW, sy);
      }
      ctx.stroke();
    } else {
      // Grid paper
      ctx.strokeStyle = isLight ? 'rgba(148, 163, 184, 0.24)' : 'rgba(148, 163, 184, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = startX; x <= botRight.x; x += step) {
        const sx = Math.round((x - camX) * zoom + viewW / 2) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, viewH);
      }
      for (let y = startY; y <= botRight.y; y += step) {
        const sy = Math.round((y - camY) * zoom + viewH / 2) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(viewW, sy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderStroke(targetCtx, st, mapPt, scale) {
    const pts = st.points;
    if (!pts || !pts.length) return;
    targetCtx.save();
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';

    if (st.tool === 'highlighter') {
      targetCtx.globalAlpha = 0.28;
      targetCtx.strokeStyle = st.color;
      targetCtx.lineWidth = st.size * 4.5 * scale;
      targetCtx.beginPath();
      const p0 = mapPt(pts[0].x, pts[0].y);
      targetCtx.moveTo(p0.x, p0.y);
      for (let i = 1; i < pts.length; i++) {
        const prev = mapPt(pts[i - 1].x, pts[i - 1].y);
        const cur = mapPt(pts[i].x, pts[i].y);
        targetCtx.quadraticCurveTo(prev.x, prev.y, (prev.x + cur.x) / 2, (prev.y + cur.y) / 2);
      }
      const last = mapPt(pts[pts.length - 1].x, pts[pts.length - 1].y);
      targetCtx.lineTo(last.x, last.y);
      targetCtx.stroke();
      targetCtx.restore();
      return;
    }

    // Pressure-sensitive smooth pen stroke
    targetCtx.strokeStyle = st.color;
    targetCtx.fillStyle = st.color;
    if (pts.length === 1) {
      const p0 = mapPt(pts[0].x, pts[0].y);
      const r = Math.max(0.8, st.size * (0.55 + 0.75 * (pts[0].p ?? 0.5)) * scale * 0.5);
      targetCtx.beginPath();
      targetCtx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    for (let i = 1; i < pts.length; i++) {
      const pPrev = mapPt(pts[i - 1].x, pts[i - 1].y);
      const pCur = mapPt(pts[i].x, pts[i].y);
      const midX = (pPrev.x + pCur.x) / 2;
      const midY = (pPrev.y + pCur.y) / 2;
      const prevMid =
        i === 1
          ? pPrev
          : {
              x: (mapPt(pts[i - 2].x, pts[i - 2].y).x + pPrev.x) / 2,
              y: (mapPt(pts[i - 2].x, pts[i - 2].y).y + pPrev.y) / 2
            };
      const pressure = pts[i].p ?? 0.5;
      targetCtx.lineWidth = Math.max(0.9, st.size * (0.48 + 0.9 * pressure) * scale);
      targetCtx.beginPath();
      targetCtx.moveTo(prevMid.x, prevMid.y);
      targetCtx.quadraticCurveTo(pPrev.x, pPrev.y, midX, midY);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  let activeStroke = null;

  function drawScene() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackground();

    // Quick viewport culling in world coordinates for silky performance even on huge pages
    const tl = screenToWorld(-40, -40);
    const br = screenToWorld(viewW + 40, viewH + 40);

    for (const st of strokes) {
      if (st.bbox) {
        if (st.bbox.maxX < tl.x || st.bbox.minX > br.x || st.bbox.maxY < tl.y || st.bbox.minY > br.y) {
          continue;
        }
      }
      renderStroke(ctx, st, worldToScreen, zoom);
    }
    if (activeStroke) {
      renderStroke(ctx, activeStroke, worldToScreen, zoom);
    }

    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(zoom * 100)}% · ${strokes.length} strokes · Infinite Canvas`;
    }
  }

  function computeBBox(pts) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    return { minX, minY, maxX, maxY };
  }

  function eraseAtWorld(wx, wy) {
    const radius = 16 / zoom;
    const r2 = radius * radius;
    const before = strokes.length;
    strokes = strokes.filter((st) => {
      if (st.bbox) {
        if (
          wx < st.bbox.minX - radius ||
          wx > st.bbox.maxX + radius ||
          wy < st.bbox.minY - radius ||
          wy > st.bbox.maxY + radius
        ) {
          return true;
        }
      }
      for (const p of st.points) {
        const dx = p.x - wx;
        const dy = p.y - wy;
        if (dx * dx + dy * dy <= r2) return false;
      }
      return true;
    });
    if (strokes.length !== before) {
      redoStack = [];
      scheduleRender();
    }
  }

  // Multi-pointer tracking for OneNote-style Stylus Draw + Finger Pan / 2-Finger Pinch Zoom
  const activeTouches = new Map(); // pointerId -> { x, y }
  let pinchStartDist = null;
  let pinchStartZoom = 1;
  let pinchWorldMid = null;
  let panPointerId = null;
  let panLastX = 0;
  let panLastY = 0;
  let drawPointerId = null;
  let isTailErasing = false;
  let spaceHeld = false;

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return { sx: e.clientX - rect.left, sy: e.clientY - rect.top };
  }

  function onPointerDown(e) {
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    const { sx, sy } = getCanvasCoords(e);

    // Track touch pointers for pinch-to-zoom & finger panning
    if (e.pointerType === 'touch') {
      activeTouches.set(e.pointerId, { x: sx, y: sy });
      if (activeTouches.size === 2) {
        // Cancel any single-finger draw/pan and start pinch zoom
        activeStroke = null;
        drawPointerId = null;
        panPointerId = null;
        const [a, b] = [...activeTouches.values()];
        pinchStartDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        pinchStartZoom = zoom;
        pinchWorldMid = screenToWorld((a.x + b.x) / 2, (a.y + b.y) / 2);
        return;
      }
    }

    // Stylus hardware tail-eraser (button === 5 or buttons === 32)
    const hardwareEraser = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0);

    // Decide Pan vs Draw vs Erase
    const shouldPan =
      tool === 'pan' ||
      spaceHeld ||
      e.button === 1 ||
      e.button === 2 ||
      (palmReject && e.pointerType === 'touch');

    if (shouldPan) {
      panPointerId = e.pointerId;
      panLastX = sx;
      panLastY = sy;
      canvas.style.cursor = 'grabbing';
      return;
    }

    drawPointerId = e.pointerId;
    isTailErasing = hardwareEraser || tool === 'eraser';
    const w = screenToWorld(sx, sy);

    if (isTailErasing) {
      eraseAtWorld(w.x, w.y);
      return;
    }

    const p = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5;
    activeStroke = {
      tool,
      color: getColorHex(),
      size: PEN_SIZES[sizeIdx].size,
      points: [{ x: w.x, y: w.y, p }]
    };
    scheduleRender();
  }

  function onPointerMove(e) {
    const { sx, sy } = getCanvasCoords(e);

    if (e.pointerType === 'touch' && activeTouches.has(e.pointerId)) {
      activeTouches.set(e.pointerId, { x: sx, y: sy });
      if (activeTouches.size === 2 && pinchStartDist && pinchWorldMid) {
        const [a, b] = [...activeTouches.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        zoom = Math.max(0.15, Math.min(6, pinchStartZoom * (dist / pinchStartDist)));
        camX = pinchWorldMid.x - (midX - viewW / 2) / zoom;
        camY = pinchWorldMid.y - (midY - viewH / 2) / zoom;
        scheduleRender();
        return;
      }
    }

    if (panPointerId === e.pointerId) {
      const dx = sx - panLastX;
      const dy = sy - panLastY;
      camX -= dx / zoom;
      camY -= dy / zoom;
      panLastX = sx;
      panLastY = sy;
      scheduleRender();
      return;
    }

    if (drawPointerId !== e.pointerId) return;

    // Use coalesced events when available for ultra-crisp stylus curves
    const evList = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
    for (const ev of evList) {
      const c = getCanvasCoords(ev);
      const w = screenToWorld(c.sx, c.sy);
      if (isTailErasing) {
        eraseAtWorld(w.x, w.y);
      } else if (activeStroke) {
        const last = activeStroke.points[activeStroke.points.length - 1];
        if (!last || Math.hypot(w.x - last.x, w.y - last.y) >= 0.8 / zoom) {
          const p = ev.pointerType === 'pen' && ev.pressure > 0 ? ev.pressure : 0.5;
          activeStroke.points.push({ x: w.x, y: w.y, p });
        }
      }
    }
    scheduleRender();
  }

  function finishPointer(e) {
    if (e.pointerType === 'touch') {
      activeTouches.delete(e.pointerId);
      if (activeTouches.size < 2) {
        pinchStartDist = null;
        pinchWorldMid = null;
      }
    }
    if (panPointerId === e.pointerId) {
      panPointerId = null;
      canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
    }
    if (drawPointerId === e.pointerId) {
      drawPointerId = null;
      if (activeStroke && activeStroke.points.length > 0) {
        activeStroke.bbox = computeBBox(activeStroke.points);
        strokes.push(activeStroke);
        redoStack = [];
        activeStroke = null;
        opts.onSaveDraft?.(strokes);
        scheduleRender();
      } else {
        activeStroke = null;
        opts.onSaveDraft?.(strokes);
      }
      isTailErasing = false;
    }
  }

  function onWheel(e) {
    e.preventDefault();
    const { sx, sy } = getCanvasCoords(e);
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
      // Zoom smoothly toward mouse cursor
      const before = screenToWorld(sx, sy);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoom = Math.max(0.15, Math.min(6, zoom * factor));
      camX = before.x - (sx - viewW / 2) / zoom;
      camY = before.y - (sy - viewH / 2) / zoom;
      scheduleRender();
    }
  }

  function fitAllInk() {
    if (!strokes.length) {
      camX = 0;
      camY = 0;
      zoom = 1;
      scheduleRender();
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = st.bbox || computeBBox(st.points);
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    const pad = 60;
    const w = Math.max(120, maxX - minX + pad * 2);
    const h = Math.max(120, maxY - minY + pad * 2);
    camX = (minX + maxX) / 2;
    camY = (minY + maxY) / 2;
    zoom = Math.max(0.2, Math.min(2.2, Math.min(viewW / w, viewH / h)));
    scheduleRender();
  }

  function exportToPngDataUrl() {
    if (!strokes.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = st.bbox || computeBBox(st.points);
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    const pad = 36;
    const worldW = Math.max(240, maxX - minX + pad * 2);
    const worldH = Math.max(140, maxY - minY + pad * 2);
    // High-DPI crisp export capped at 2400px max dimension to stay fast & localStorage-friendly
    const maxDim = 2000;
    const scale = Math.min(2, maxDim / Math.max(worldW, worldH));
    const outCanvas = document.createElement('canvas');
    outCanvas.width = Math.round(worldW * scale);
    outCanvas.height = Math.round(worldH * scale);
    const octx = outCanvas.getContext('2d');

    octx.fillStyle = paperTheme === 'light' ? '#ffffff' : '#0b1220';
    octx.fillRect(0, 0, outCanvas.width, outCanvas.height);

    const ox = minX - pad;
    const oy = minY - pad;
    const mapPt = (wx, wy) => ({ x: (wx - ox) * scale, y: (wy - oy) * scale });
    for (const st of strokes) {
      renderStroke(octx, st, mapPt, scale);
    }
    return outCanvas.toDataURL('image/png');
  }

  async function copyPngToClipboard() {
    const dataUrl = exportToPngDataUrl();
    if (!dataUrl) {
      opts.showToast?.('Write something on the page first!', 'info');
      return;
    }
    try {
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      opts.showToast?.('Handwritten image copied! Paste straight into Gemini / ChatGPT / Claude.', 'success');
    } catch {
      downloadPng();
      opts.showToast?.('Saved PNG file (clipboard image copy unsupported in this browser).', 'info');
    }
  }

  function downloadPng() {
    const dataUrl = exportToPngDataUrl();
    if (!dataUrl) {
      opts.showToast?.('Write something on the page first!', 'info');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${(opts.id || 'blank-page').replace(/[^a-z0-9-_]/gi, '_')}.png`;
    a.click();
    opts.showToast?.('Downloaded handwritten PNG!', 'success');
  }

  function onKeyDown(e) {
    if (e.code === 'Space' && !e.repeat) {
      spaceHeld = true;
      canvas.style.cursor = 'grab';
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) doRedo();
      else doUndo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      doRedo();
    } else if (e.key === 'Escape') {
      opts.onSaveDraft?.(strokes);
      closeScratchpad();
    }
  }

  function onKeyUp(e) {
    if (e.code === 'Space') {
      spaceHeld = false;
      canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
    }
  }

  function doUndo() {
    if (!strokes.length) return;
    redoStack.push(strokes.pop());
    opts.onSaveDraft?.(strokes);
    scheduleRender();
  }

  function doRedo() {
    if (!redoStack.length) return;
    strokes.push(redoStack.pop());
    opts.onSaveDraft?.(strokes);
    scheduleRender();
  }

  // Bind UI buttons
  host.querySelectorAll('[data-sp-tool]').forEach((b) => {
    b.addEventListener('click', () => setTool(b.dataset.spTool));
  });

  host.querySelectorAll('[data-sp-size]').forEach((b) => {
    b.addEventListener('click', () => {
      sizeIdx = Number(b.dataset.spSize);
      host.querySelectorAll('[data-sp-size]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  host.querySelector('#spBtnPalm')?.addEventListener('click', (e) => {
    palmReject = !palmReject;
    e.currentTarget.classList.toggle('active', palmReject);
    e.currentTarget.textContent = palmReject ? '✍️ Stylus Mode' : '👆 Touch Draw';
    opts.showToast?.(
      palmReject
        ? 'Stylus Mode ON: Pen draws, finger pans & pinches (OneNote style).'
        : 'Touch Draw ON: Both finger and stylus draw; 2 fingers pan & zoom.',
      'info'
    );
  });

  host.querySelector('#spPaperStyle')?.addEventListener('change', (e) => {
    paperStyle = e.target.value;
    scheduleRender();
  });

  host.querySelector('#spBtnTheme')?.addEventListener('click', (e) => {
    paperTheme = paperTheme === 'light' ? 'dark' : 'light';
    shell.classList.toggle('sp-light', paperTheme === 'light');
    shell.classList.toggle('sp-dark', paperTheme === 'dark');
    e.currentTarget.textContent = paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark';
    renderSwatches();
    scheduleRender();
  });

  host.querySelector('#spBtnUndo')?.addEventListener('click', doUndo);
  host.querySelector('#spBtnRedo')?.addEventListener('click', doRedo);
  host.querySelector('#spBtnFit')?.addEventListener('click', fitAllInk);
  host.querySelector('#spBtnClear')?.addEventListener('click', () => {
    if (!strokes.length) return;
    redoStack = [...strokes].reverse();
    strokes = [];
    opts.onSaveDraft?.(strokes);
    scheduleRender();
  });

  host.querySelector('#spZoomIn')?.addEventListener('click', () => {
    zoom = Math.min(6, zoom * 1.25);
    scheduleRender();
  });
  host.querySelector('#spZoomOut')?.addEventListener('click', () => {
    zoom = Math.max(0.15, zoom / 1.25);
    scheduleRender();
  });
  host.querySelector('#spZoomReset')?.addEventListener('click', () => {
    zoom = 1;
    scheduleRender();
  });

  host.querySelector('#spBtnTogglePrompt')?.addEventListener('click', () => {
    showPromptBanner = !showPromptBanner;
    host.querySelector('#spPromptBanner')?.classList.toggle('collapsed', !showPromptBanner);
    setTimeout(resizeCanvas, 50);
  });

  host.querySelector('#spBtnExportPng')?.addEventListener('click', downloadPng);
  host.querySelector('#spBtnCopyPng')?.addEventListener('click', copyPngToClipboard);

  host.querySelector('#spBtnAttach')?.addEventListener('click', () => {
    const imageDataUrl = exportToPngDataUrl();
    if (!imageDataUrl) {
      opts.showToast?.('Write your working on the canvas before attaching!', 'info');
      return;
    }
    opts.onAttach?.({ strokes, imageDataUrl });
    closeScratchpad();
    opts.showToast?.('Handwritten working attached as your answer!', 'success');
  });

  host.querySelector('#spBtnClose')?.addEventListener('click', () => {
    opts.onSaveDraft?.(strokes);
    closeScratchpad();
  });

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  activeCleanup = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };

  renderSwatches();
  setTool('pen');
  resizeCanvas();
  if (strokes.length) fitAllInk();
}
