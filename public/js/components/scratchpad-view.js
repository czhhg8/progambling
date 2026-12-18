// OneNote-Style Infinite Stylus Canvas (Palm Rejection, Pressure Ink, Infinite Pan/Zoom, Compact & Hi-Res Export)
import { escapeHtml, formatRichText, renderMathInElementSafe } from './curriculum-view.js';
import { closeNotebook } from './notebook-view.js';
import {
  sanitizeStrokes,
  finalizeAxesPoints,
  renderAxesStroke,
  hitTestAxesStroke,
  loadStylusPrefs,
  saveStylusPrefs,
  copyOrShareImageDataUrl
} from '../data/notebook-store.js';

const INK_COLORS_DARK = [
  { id: 'primary', hex: '#f8fafc', label: 'Chalk White' },
  { id: 'blue', hex: '#38bdf8', label: 'Sky Blue' },
  { id: 'green', hex: '#34d399', label: 'Emerald' },
  { id: 'amber', hex: '#fbbf24', label: 'Amber Gold' },
  { id: 'red', hex: '#fb7185', label: 'Rose Red' },
  { id: 'purple', hex: '#c084fc', label: 'Violet' }
];

const INK_COLORS_LIGHT = [
  { id: 'primary', hex: '#0f172a', label: 'Black Ink' },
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

const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;

function distSqPointToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return (px - ax) * (px - ax) + (py - ay) * (py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  return (px - projX) * (px - projX) + (py - projY) * (py - projY);
}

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

export function openScratchpad(opts) {
  closeNotebook();
  closeScratchpad();

  const host = document.getElementById('scratchpadOverlay');
  if (!host) return;

  // Multi-question exam booklet tabs (optional — lets student switch Q1..Q10 right inside Stylus Mode!)
  const questionTabs = Array.isArray(opts.questionTabs) && opts.questionTabs.length ? opts.questionTabs : null;
  let activeQNum = questionTabs
    ? (questionTabs.some((t) => t.num === Number(opts.activeQuestionNum)) ? Number(opts.activeQuestionNum) : questionTabs[0].num)
    : null;
  const activeTabObj = () => (questionTabs ? questionTabs.find((t) => t.num === activeQNum) || questionTabs[0] : null);
  let activeKey = activeTabObj()?.key || opts.id || '';

  // Deep-clone and sanitize initial strokes so Undo/Redo never mutates caller state unexpectedly
  let strokes = sanitizeStrokes(opts.initialStrokes);
  const undoStack = []; // each entry: { before: Stroke[], after: Stroke[] }
  const redoStack = [];
  let dirty = false;

  // Camera state (world coords -> screen coords: sx = (wx - camX) * zoom + vw/2)
  let camX = 0;
  let camY = 0;
  let zoom = 1;

  // Tool state (restored from last-used preferences)
  const prefs = loadStylusPrefs({
    paperTheme: opts.initialPaperTheme,
    paperStyle: opts.initialPaperStyle
  });
  let tool = prefs.tool; // 'pen' | 'highlighter' | 'eraser' | 'pan'
  let paperTheme = prefs.paperTheme;
  let paperStyle = prefs.paperStyle;
  let palmReject = prefs.palmReject;
  let colorIdx = prefs.colorIdx;
  let sizeIdx = prefs.sizeIdx;
  let showPromptBanner = Boolean(opts.prompt || opts.diagramSvg);

  const getPalette = (theme = paperTheme) => (theme === 'light' ? INK_COLORS_LIGHT : INK_COLORS_DARK);
  const getColorHex = () => getPalette()[colorIdx]?.hex || getPalette()[0].hex;

  function resolveStrokeColor(st, theme = paperTheme) {
    if (typeof st.colorIdx === 'number' && getPalette(theme)[st.colorIdx]) {
      return getPalette(theme)[st.colorIdx].hex;
    }
    // Backward compatibility for legacy saved strokes without colorIdx
    const raw = (st.color || '').toLowerCase();
    if (theme === 'dark' && raw === '#0f172a') return '#f8fafc';
    if (theme === 'light' && raw === '#f8fafc') return '#0f172a';
    return st.color || getPalette(theme)[0].hex;
  }

  host.innerHTML = `
    <div class="sp-shell ${paperTheme === 'light' ? 'sp-light' : 'sp-dark'}">
      <header class="sp-topbar">
        <div class="sp-title-group">
          <button type="button" class="btn btn-sm btn-ghost sp-btn-close" id="spBtnClose" title="Close">← Back</button>
          <div class="sp-title-text">
            <strong id="spTitleHeading">${escapeHtml(opts.title || 'Infinite Blank Page')}</strong>
            <span class="sp-sub-hint" id="spZoomLabel">100% · Infinite Canvas</span>
          </div>
        </div>

        <div class="sp-tools-row">
          <div class="sp-tool-group" role="group" aria-label="Drawing tools">
            <button type="button" class="sp-tool ${tool === 'pen' ? 'active' : ''}" data-sp-tool="pen" title="Stylus Pen">🖊 Pen</button>
            <button type="button" class="sp-tool ${tool === 'highlighter' ? 'active' : ''}" data-sp-tool="highlighter" title="Highlighter">🖍 Highlight</button>
            <button type="button" class="sp-tool ${tool === 'axes' ? 'active' : ''}" data-sp-tool="axes" title="Drag (or tap) to draw straight x and y graph axes">📐 Axes</button>
            <button type="button" class="sp-tool ${tool === 'eraser' ? 'active' : ''}" data-sp-tool="eraser" title="Stroke Eraser">⌫ Erase</button>
            <button type="button" class="sp-tool ${tool === 'pan' ? 'active' : ''}" data-sp-tool="pan" title="Pan Hand Tool">✋ Pan</button>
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
              ${palmReject ? '✍️ Stylus Mode' : '👆 Touch Draw'}
            </button>
            <select id="spPaperStyle" class="sp-select" title="Background paper">
              <option value="grid" ${paperStyle === 'grid' ? 'selected' : ''}>Grid</option>
              <option value="dots" ${paperStyle === 'dots' ? 'selected' : ''}>Dot Grid</option>
              <option value="ruled" ${paperStyle === 'ruled' ? 'selected' : ''}>Ruled</option>
              <option value="blank" ${paperStyle === 'blank' ? 'selected' : ''}>Blank</option>
            </select>
            <button type="button" class="sp-tool" id="spBtnTheme" title="Toggle White/Dark paper">${paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark'}</button>
          </div>

          <div class="sp-tool-group">
            <button type="button" class="sp-tool" id="spBtnUndo" title="Undo (Ctrl+Z)">↶</button>
            <button type="button" class="sp-tool" id="spBtnRedo" title="Redo (Ctrl+Y)">↷</button>
            <button type="button" class="sp-tool" id="spBtnFit" title="Fit all ink / Reset view">⊞ Fit</button>
            <button type="button" class="sp-tool" id="spBtnClear" title="Clear page">🗑</button>
          </div>
        </div>

        <div class="sp-actions-right">
          ${!questionTabs && typeof opts.getLiveTimerText === 'function' ? `<span class="sp-clock-q mono" id="spLiveTimerBadge" style="display:none"></span>` : ''}
          ${
            opts.prompt || opts.diagramSvg
              ? `<button type="button" class="btn btn-sm btn-outline" id="spBtnTogglePrompt">📄 Question</button>`
              : ''
          }
          <button type="button" class="btn btn-sm btn-outline" id="spBtnExportPng" title="Download high-res PNG">⬇ PNG</button>
          ${
            opts.attachMode
              ? `<button type="button" class="btn btn-sm btn-primary" id="spBtnAttach">${questionTabs ? '✓ Save &amp; Exit Booklet' : '✓ Use as My Answer'}</button>`
              : `<button type="button" class="btn btn-sm btn-primary" id="spBtnCopyPng">📋 Copy Image</button>`
          }
        </div>
      </header>

      ${
        questionTabs
          ? `<div class="sp-q-tabs-bar" id="spQTabsBar" role="tablist" aria-label="Exam question tabs">
              <div class="sp-q-tabs-scroll">
                ${questionTabs
                  .map(
                    (t) => `<button type="button" class="sp-q-tab ${t.num === activeQNum ? 'active' : ''} ${t.hasInk ? 'has-ink' : ''}" data-sp-qtab="${t.num}" role="tab" aria-selected="${t.num === activeQNum ? 'true' : 'false'}">
                      <span class="mono" style="font-weight:800">Q${t.num}</span>
                      <span class="sp-q-tab-m mono">[${t.marks}m]</span>
                    </button>`
                  )
                  .join('')}
              </div>
              <div class="sp-q-clock-strip mono" id="spQClockStrip"></div>
            </div>`
          : ''
      }

      ${
        opts.prompt || opts.diagramSvg || questionTabs
          ? `<div class="sp-prompt-banner ${opts.diagramSvg ? 'has-diagram' : ''} ${showPromptBanner ? '' : 'collapsed'}" id="spPromptBanner">
              <div class="sp-prompt-inner lesson-prose" id="spPromptInner">${opts.prompt ? formatRichText(opts.prompt) : ''}</div>
              <div class="exam-q-diagram sp-prompt-diagram" id="spPromptDiagram" ${opts.diagramSvg ? '' : 'style="display:none"'}>${opts.diagramSvg || ''}</div>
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

  function pushCommand(beforeStrokes, afterStrokes) {
    undoStack.push({ before: beforeStrokes, after: afterStrokes });
    if (undoStack.length > 60) undoStack.shift();
    redoStack.length = 0;
    dirty = true;
  }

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
        saveStylusPrefs({ colorIdx });
        if (tool === 'eraser' || tool === 'pan') setTool('pen');
        renderSwatches();
      });
    });
  }

  function setTool(nextTool) {
    tool = nextTool;
    if (tool !== 'axes') saveStylusPrefs({ tool });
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
    if (!Number.isFinite(camX) || !Number.isFinite(camY) || !Number.isFinite(zoom) || zoom <= 0) {
      camX = 0;
      camY = 0;
      zoom = 1;
    }
    const isLight = paperTheme === 'light';
    ctx.fillStyle = isLight ? '#ffffff' : '#0b1220';
    ctx.fillRect(0, 0, viewW, viewH);

    if (paperStyle === 'blank') return;

    let step = 32;
    while (step * zoom < 16) step *= 2;
    while (step * zoom > 96) step /= 2;

    const topLeft = screenToWorld(0, 0);
    const botRight = screenToWorld(viewW, viewH);
    const startX = Math.floor(topLeft.x / step) * step;
    const startY = Math.floor(topLeft.y / step) * step;
    const xCount = Math.min(400, Math.max(0, Math.ceil((botRight.x - startX) / step) + 1));
    const yCount = Math.min(400, Math.max(0, Math.ceil((botRight.y - startY) / step) + 1));

    ctx.save();
    if (paperStyle === 'dots') {
      ctx.fillStyle = isLight ? 'rgba(100, 116, 139, 0.35)' : 'rgba(148, 163, 184, 0.25)';
      const r = Math.max(1, Math.min(2, 1.3 * zoom));
      for (let ix = 0; ix < xCount; ix++) {
        const x = startX + ix * step;
        const sx = (x - camX) * zoom + viewW / 2;
        if (sx < -4 || sx > viewW + 4) continue;
        for (let iy = 0; iy < yCount; iy++) {
          const y = startY + iy * step;
          const sy = (y - camY) * zoom + viewH / 2;
          if (sy < -4 || sy > viewH + 4) continue;
          ctx.fillRect(sx - r / 2, sy - r / 2, r, r);
        }
      }
    } else if (paperStyle === 'ruled') {
      ctx.strokeStyle = isLight ? 'rgba(59, 130, 246, 0.18)' : 'rgba(148, 163, 184, 0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let iy = 0; iy < yCount; iy++) {
        const y = startY + iy * step;
        const sy = Math.round((y - camY) * zoom + viewH / 2) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(viewW, sy);
      }
      ctx.stroke();
    } else {
      ctx.strokeStyle = isLight ? 'rgba(148, 163, 184, 0.24)' : 'rgba(148, 163, 184, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let ix = 0; ix < xCount; ix++) {
        const x = startX + ix * step;
        const sx = Math.round((x - camX) * zoom + viewW / 2) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, viewH);
      }
      for (let iy = 0; iy < yCount; iy++) {
        const y = startY + iy * step;
        const sy = Math.round((y - camY) * zoom + viewH / 2) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(viewW, sy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderStroke(targetCtx, st, mapPt, scale, theme = paperTheme) {
    const pts = st?.points;
    if (!Array.isArray(pts) || !pts.length) return;
    const strokeColor = resolveStrokeColor(st, theme);
    targetCtx.save();
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';

    if (st.tool === 'axes') {
      targetCtx.restore();
      renderAxesStroke(targetCtx, st, mapPt, scale, strokeColor);
      return;
    }

    if (st.tool === 'highlighter') {
      targetCtx.globalAlpha = 0.28;
      if (st.tool === 'axes') {
        return !hitTestAxesStroke(st, wx, wy, r2, distSqPointToSegment);
      }
      if (pts.length === 1) {
        const p0 = mapPt(pts[0].x, pts[0].y);
        targetCtx.fillStyle = strokeColor;
        targetCtx.beginPath();
        targetCtx.arc(p0.x, p0.y, Math.max(1, st.size * 2.25 * scale), 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
        return;
      }
      targetCtx.strokeStyle = strokeColor;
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

    targetCtx.strokeStyle = strokeColor;
    targetCtx.fillStyle = strokeColor;
    if (pts.length === 1) {
      const p0 = mapPt(pts[0].x, pts[0].y);
      const r = Math.max(0.8, st.size * (0.55 + 0.75 * (pts[0].p ?? 0.5)) * scale * 0.5);
      targetCtx.beginPath();
      targetCtx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    let lastMidX = 0;
    let lastMidY = 0;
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
      lastMidX = midX;
      lastMidY = midY;
    }
    const pEnd = mapPt(pts[pts.length - 1].x, pts[pts.length - 1].y);
    const endPressure = pts[pts.length - 1].p ?? 0.5;
    targetCtx.lineWidth = Math.max(0.9, st.size * (0.48 + 0.9 * endPressure) * scale);
    targetCtx.beginPath();
    targetCtx.moveTo(lastMidX, lastMidY);
    targetCtx.lineTo(pEnd.x, pEnd.y);
    targetCtx.stroke();
    targetCtx.restore();
  }

  let activeStroke = null;

  function drawScene() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackground();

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
    if (!Array.isArray(pts) || !pts.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of pts) {
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    if (!Number.isFinite(minX)) return null;
    return { minX: round1(minX), minY: round1(minY), maxX: round1(maxX), maxY: round1(maxY) };
  }

  let eraseBeforeSnapshot = null;

  function eraseAtWorld(wx, wy) {
    const radius = 16 / zoom;
    const r2 = radius * radius;
    const beforeLen = strokes.length;
    strokes = strokes.filter((st) => {
      const pts = st?.points;
      if (!Array.isArray(pts) || !pts.length) return false;
      if (st.bbox && Number.isFinite(st.bbox.minX)) {
        if (
          wx < st.bbox.minX - radius ||
          wx > st.bbox.maxX + radius ||
          wy < st.bbox.minY - radius ||
          wy > st.bbox.maxY + radius
        ) {
          return true;
        }
      }
      if (st.tool === 'axes') {
        return !hitTestAxesStroke(st, wx, wy, r2, distSqPointToSegment);
      }
      if (pts.length === 1) {
        const dx = pts[0].x - wx;
        const dy = pts[0].y - wy;
        return dx * dx + dy * dy > r2;
      }
      for (let i = 1; i < pts.length; i++) {
        if (distSqPointToSegment(wx, wy, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y) <= r2) {
          return false;
        }
      }
      return true;
    });
    if (strokes.length !== beforeLen) {
      scheduleRender();
    }
  }

  // Multi-pointer tracking for OneNote-style Stylus Draw + Finger Pan / 2-Finger Pinch Zoom
  const activeTouches = new Map();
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
    try {
      canvas.setPointerCapture?.(e.pointerId);
    } catch {}
    const { sx, sy } = getCanvasCoords(e);

    if (e.pointerType === 'touch') {
      activeTouches.set(e.pointerId, { x: sx, y: sy });
      if (activeTouches.size >= 2) {
        if (isTailErasing && eraseBeforeSnapshot && eraseBeforeSnapshot.length !== strokes.length) {
          pushCommand(eraseBeforeSnapshot, [...strokes]);
          opts.onSaveDraft?.(strokes);
        }
        activeStroke = null;
        drawPointerId = null;
        panPointerId = null;
        eraseBeforeSnapshot = null;
        isTailErasing = false;
        if (activeTouches.size === 2) {
          const [a, b] = [...activeTouches.values()];
          pinchStartDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
          pinchStartZoom = zoom;
          pinchWorldMid = screenToWorld((a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        return;
      }
    }

    const hardwareEraser = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0);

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
      eraseBeforeSnapshot = [...strokes];
      eraseAtWorld(w.x, w.y);
      return;
    }

    const p = e.pointerType === 'pen' && e.pressure > 0 ? round2(e.pressure) : 0.5;
    activeStroke = {
      tool,
      colorIdx,
      color: getColorHex(),
      size: PEN_SIZES[sizeIdx].size,
      points: [{ x: round1(w.x), y: round1(w.y), p }]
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

    const rawCoalesced = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
    const evList = rawCoalesced && rawCoalesced.length ? rawCoalesced : [e];
    for (const ev of evList) {
      const c = getCanvasCoords(ev);
      const w = screenToWorld(c.sx, c.sy);
      if (isTailErasing) {
        eraseAtWorld(w.x, w.y);
      } else if (activeStroke) {
        if (activeStroke.tool === 'axes') {
          activeStroke.points[1] = { x: round1(w.x), y: round1(w.y), p: 0.5 };
        } else {
          const last = activeStroke.points[activeStroke.points.length - 1];
          if (!last || Math.hypot(w.x - last.x, w.y - last.y) >= 0.8 / zoom) {
            const p = ev.pointerType === 'pen' && ev.pressure > 0 ? round2(ev.pressure) : 0.5;
            activeStroke.points.push({ x: round1(w.x), y: round1(w.y), p });
          }
        }
      }
    }
    scheduleRender();
  }

  function finishPointer(e) {
    if (e.pointerType === 'touch') {
      const wasPinching = activeTouches.size === 2;
      activeTouches.delete(e.pointerId);
      if (activeTouches.size < 2) {
        pinchStartDist = null;
        pinchWorldMid = null;
        // Smooth handoff from 2-finger pinch to 1-finger pan
        if (wasPinching && activeTouches.size === 1) {
          const [[remId, remPos]] = activeTouches.entries();
          panPointerId = remId;
          panLastX = remPos.x;
          panLastY = remPos.y;
        }
      }
    }
    if (panPointerId === e.pointerId) {
      panPointerId = null;
      canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
    }
    if (drawPointerId === e.pointerId) {
      drawPointerId = null;
      if (isTailErasing) {
        if (eraseBeforeSnapshot && eraseBeforeSnapshot.length !== strokes.length) {
          pushCommand(eraseBeforeSnapshot, [...strokes]);
          opts.onSaveDraft?.(strokes);
        }
        eraseBeforeSnapshot = null;
      } else if (activeStroke && activeStroke.points.length > 0) {
        const before = [...strokes];
        if (activeStroke.tool === 'axes') {
          activeStroke.points = finalizeAxesPoints(activeStroke.points, zoom);
        }
        activeStroke.bbox = computeBBox(activeStroke.points);
        strokes.push(activeStroke);
        pushCommand(before, [...strokes]);
        activeStroke = null;
        opts.onSaveDraft?.(strokes);
        scheduleRender();
      } else {
        activeStroke = null;
      }
      isTailErasing = false;
    }
  }

  function onWheel(e) {
    e.preventDefault();
    const { sx, sy } = getCanvasCoords(e);
    if (e.ctrlKey || e.metaKey) {
      // Pinch-to-zoom / Ctrl+wheel zooms smoothly toward cursor
      const before = screenToWorld(sx, sy);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoom = Math.max(0.15, Math.min(6, zoom * factor));
      camX = before.x - (sx - viewW / 2) / zoom;
      camY = before.y - (sy - viewH / 2) / zoom;
      scheduleRender();
    } else {
      // Normal two-finger trackpad scroll / mouse wheel pans the infinite page
      camX += e.deltaX / zoom;
      camY += e.deltaY / zoom;
      scheduleRender();
    }
  }

  function fitAllInk() {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = st?.bbox && Number.isFinite(st.bbox.minX) ? st.bbox : computeBBox(st?.points);
      if (!b) continue;
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
      camX = 0;
      camY = 0;
      zoom = 1;
      scheduleRender();
      return;
    }
    const pad = 60;
    const w = Math.max(120, maxX - minX + pad * 2);
    const h = Math.max(120, maxY - minY + pad * 2);
    camX = (minX + maxX) / 2;
    camY = (minY + maxY) / 2;
    zoom = Math.max(0.2, Math.min(2.2, Math.min(viewW / w, viewH / h)));
    scheduleRender();
  }

  function exportToPngDataUrl({ compact = false } = {}) {
    if (!strokes.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = st?.bbox && Number.isFinite(st.bbox.minX) ? st.bbox : computeBBox(st?.points);
      if (!b) continue;
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    if (!Number.isFinite(minX) || !Number.isFinite(minY)) return null;
    const pad = 36;
    const worldW = Math.max(240, maxX - minX + pad * 2);
    const worldH = Math.max(140, maxY - minY + pad * 2);
    const maxDim = compact ? 1280 : 2000;
    const scale = Math.min(compact ? 1.5 : 2, maxDim / Math.max(worldW, worldH));
    const outCanvas = document.createElement('canvas');
    outCanvas.width = Math.max(1, Math.round(worldW * scale));
    outCanvas.height = Math.max(1, Math.round(worldH * scale));
    const octx = outCanvas.getContext('2d');
    if (!octx) return null;

    octx.fillStyle = paperTheme === 'light' ? '#ffffff' : '#0b1220';
    octx.fillRect(0, 0, outCanvas.width, outCanvas.height);

    const ox = minX - pad;
    const oy = minY - pad;
    const mapPt = (wx, wy) => ({ x: (wx - ox) * scale, y: (wy - oy) * scale });
    for (const st of strokes) {
      renderStroke(octx, st, mapPt, scale, paperTheme);
    }
    if (compact) {
      const webp = outCanvas.toDataURL('image/webp', 0.82);
      if (webp && webp.startsWith('data:image/webp;base64,')) return webp;
    }
    const png = outCanvas.toDataURL('image/png');
    return png && png.startsWith('data:image/png;base64,') ? png : null;
  }

  async function copyPngToClipboard() {
    const dataUrl = exportToPngDataUrl({ compact: false });
    if (!dataUrl) {
      opts.showToast?.('Write something on the page first!', 'info');
      return;
    }
    const safeName = (opts.id || 'blank-page').replace(/[^a-z0-9-_]/gi, '_');
    await copyOrShareImageDataUrl(dataUrl, {
      filename: `${safeName}.png`,
      showToast: opts.showToast
    });
  }

  function downloadPng() {
    const dataUrl = exportToPngDataUrl({ compact: false });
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

  function cancelActiveInteraction() {
    activeStroke = null;
    drawPointerId = null;
    panPointerId = null;
    isTailErasing = false;
    eraseBeforeSnapshot = null;
  }

  function handleClose() {
    if (strokes.length > 0) {
      opts.onSaveDraft?.(strokes);
    }
    opts.onClose?.({
      strokes,
      dirty,
      getPreviewDataUrl: () => exportToPngDataUrl({ compact: true })
    });
    closeScratchpad();
  }

  function onKeyDown(e) {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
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
      handleClose();
    }
  }

  function onKeyUp(e) {
    if (e.code === 'Space') {
      spaceHeld = false;
      canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
    }
  }

  function onWindowBlur() {
    spaceHeld = false;
    activeTouches.clear();
    pinchStartDist = null;
    pinchWorldMid = null;
    cancelActiveInteraction();
    canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
  }

  function doUndo() {
    if (!undoStack.length) return;
    cancelActiveInteraction();
    const cmd = undoStack.pop();
    redoStack.push(cmd);
    strokes = [...cmd.before];
    dirty = true;
    opts.onSaveDraft?.(strokes);
    scheduleRender();
  }

  function doRedo() {
    if (!redoStack.length) return;
    cancelActiveInteraction();
    const cmd = redoStack.pop();
    undoStack.push(cmd);
    strokes = [...cmd.after];
    dirty = true;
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
      saveStylusPrefs({ sizeIdx });
      host.querySelectorAll('[data-sp-size]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  host.querySelector('#spBtnPalm')?.addEventListener('click', (e) => {
    palmReject = !palmReject;
    saveStylusPrefs({ palmReject });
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
    saveStylusPrefs({ paperStyle });
    opts.onPrefsChange?.({ paperTheme, paperStyle });
    scheduleRender();
  });

  host.querySelector('#spBtnTheme')?.addEventListener('click', (e) => {
    paperTheme = paperTheme === 'light' ? 'dark' : 'light';
    saveStylusPrefs({ paperTheme });
    shell.classList.toggle('sp-light', paperTheme === 'light');
    shell.classList.toggle('sp-dark', paperTheme === 'dark');
    e.currentTarget.textContent = paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark';
    opts.onPrefsChange?.({ paperTheme, paperStyle });
    renderSwatches();
    scheduleRender();
  });

  host.querySelector('#spBtnUndo')?.addEventListener('click', doUndo);
  host.querySelector('#spBtnRedo')?.addEventListener('click', doRedo);
  host.querySelector('#spBtnFit')?.addEventListener('click', fitAllInk);
  host.querySelector('#spBtnClear')?.addEventListener('click', () => {
    if (!strokes.length) return;
    if (!window.confirm('Clear all ink on this page? (You can still press Undo ↶ to restore.)')) {
      return;
    }
    const before = [...strokes];
    strokes = [];
    pushCommand(before, []);
    opts.onSaveDraft?.(strokes);
    scheduleRender();
    opts.showToast?.('Page cleared — press ↶ Undo if you want it back.', 'info');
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
  });

  host.querySelector('#spBtnExportPng')?.addEventListener('click', downloadPng);
  host.querySelector('#spBtnCopyPng')?.addEventListener('click', copyPngToClipboard);

  host.querySelector('#spBtnAttach')?.addEventListener('click', () => {
    const imageDataUrl = strokes.length ? exportToPngDataUrl({ compact: true }) : null;
    if (!questionTabs && !imageDataUrl) {
      opts.showToast?.('Write your working on the canvas before attaching!', 'info');
      return;
    }
    const ok = opts.onAttach?.({ key: activeKey, strokes, imageDataUrl });
    closeScratchpad();
    if (ok !== false) {
      opts.showToast?.(
        questionTabs ? 'Saved all handwritten working & per-question times!' : 'Handwritten working attached as your answer!',
        'success'
      );
    }
  });

  // Multi-question Stylus Exam Booklet tab switching + universal live timer inside Stylus Mode
  let spClockInterval = null;
  const syncSpClock = () => {
    if (questionTabs && typeof opts.getQuestionClockText === 'function') {
      const strip = host.querySelector('#spQClockStrip');
      if (strip) {
        const info = opts.getQuestionClockText(activeQNum);
        if (info) {
          strip.innerHTML = `<span class="sp-clock-exam">⏳ ${escapeHtml(info.examClock)}</span><span class="sp-clock-q ${info.tone || ''}">Q${activeQNum}: ${escapeHtml(info.qClock)}${info.qMpm ? ` (${escapeHtml(info.qMpm)}m/mk)` : ''}</span>`;
        }
      }
      return;
    }
    if (typeof opts.getLiveTimerText === 'function') {
      const badge = host.querySelector('#spLiveTimerBadge');
      if (badge) {
        const info = opts.getLiveTimerText();
        if (info && info.text) {
          badge.style.display = '';
          badge.className = `sp-clock-q mono ${info.tone || ''}`;
          badge.textContent = info.text;
        } else {
          badge.style.display = 'none';
        }
      }
    }
  };

  if (questionTabs || typeof opts.getLiveTimerText === 'function') {
    syncSpClock();
    spClockInterval = setInterval(syncSpClock, 1000);
  }

  if (questionTabs) {

    host.querySelectorAll('[data-sp-qtab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const nextNum = Number(tabBtn.dataset.spQtab);
        if (nextNum === activeQNum) return;
        const target = questionTabs.find((t) => t.num === nextNum);
        if (!target) return;

        // 1. Auto-save current question's strokes + PNG preview before leaving
        const prevImage = strokes.length ? exportToPngDataUrl({ compact: true }) : null;
        const prevTab = activeTabObj();
        if (prevTab) prevTab.hasInk = strokes.length > 0;
        const prevTabEl = host.querySelector(`[data-sp-qtab="${activeQNum}"]`);
        if (prevTabEl) {
          prevTabEl.classList.remove('active');
          prevTabEl.setAttribute('aria-selected', 'false');
          prevTabEl.classList.toggle('has-ink', strokes.length > 0);
        }

        const nextStrokesRaw = opts.onSwitchQuestion?.(nextNum, {
          prevNum: activeQNum,
          prevKey: activeKey,
          strokes,
          imageDataUrl: prevImage
        });

        // 2. Switch active question state, prompt, diagram, and canvas ink
        activeQNum = target.num;
        activeKey = target.key;
        strokes = sanitizeStrokes(nextStrokesRaw);
        undoStack.length = 0;
        redoStack.length = 0;
        dirty = false;
        camX = 0;
        camY = 0;
        zoom = 1;

        tabBtn.classList.add('active');
        tabBtn.setAttribute('aria-selected', 'true');
        tabBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

        const titleEl = host.querySelector('#spTitleHeading');
        if (titleEl) titleEl.textContent = target.title || `Question ${target.num}`;
        const promptInner = host.querySelector('#spPromptInner');
        const promptDiag = host.querySelector('#spPromptDiagram');
        const promptBanner = host.querySelector('#spPromptBanner');
        if (promptInner) promptInner.innerHTML = target.prompt ? formatRichText(target.prompt) : '';
        if (promptDiag) {
          promptDiag.innerHTML = target.diagramSvg || '';
          promptDiag.style.display = target.diagramSvg ? '' : 'none';
        }
        if (promptBanner) {
          promptBanner.classList.toggle('has-diagram', Boolean(target.diagramSvg));
          renderMathInElementSafe(promptBanner);
        }

        syncSpClock();
        resizeCanvas();
        if (strokes.length) fitAllInk();
        else scheduleRender();
      });
    });
  }

  host.querySelector('#spBtnClose')?.addEventListener('click', handleClose);

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);
  canvas.addEventListener('lostpointercapture', finishPointer);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);

  let resizeObs = null;
  if (typeof ResizeObserver === 'function') {
    resizeObs = new ResizeObserver(() => resizeCanvas());
    resizeObs.observe(wrap);
  }

  activeCleanup = () => {
    if (spClockInterval !== null) clearInterval(spClockInterval);
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (resizeObs) resizeObs.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onWindowBlur);
  };

  renderSwatches();
  setTool('pen');
  resizeCanvas();
  if (strokes.length) fitAllInk();
}
