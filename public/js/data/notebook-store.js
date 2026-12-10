// IndexedDB Storage for Unlimited OneNote-Style Stylus Notebook (Sections + Infinite Pages)
// Uses IndexedDB (hundreds of MB quota on iPadOS/Android/Desktop) so users can save unlimited pages.

const DB_NAME = 'pg_onenote_notebook_v1';
const DB_VERSION = 1;
const STORE_META = 'meta';
const STORE_PAGES = 'pages';

export const SECTION_COLORS = [
  '#10b981', // Emerald
  '#38bdf8', // Sky
  '#facc15', // Gold
  '#c084fc', // Violet
  '#fb7185', // Rose
  '#fb923c'  // Amber
];

const STYLUS_PREFS_KEY = 'pg_stylus_prefs_v1';
const STYLUS_TOOLS = new Set(['pen', 'highlighter', 'eraser', 'pan']);
const STYLUS_PAPER_STYLES = new Set(['grid', 'dots', 'ruled', 'blank']);

export function loadStylusPrefs(fallback = {}) {
  let saved = {};
  try {
    const raw = JSON.parse(localStorage.getItem(STYLUS_PREFS_KEY) || '{}');
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) saved = raw;
  } catch {
    saved = {};
  }
  const colorIdx = Number.isInteger(saved.colorIdx) && saved.colorIdx >= 0 && saved.colorIdx <= 5 ? saved.colorIdx : 0;
  const sizeIdx = Number.isInteger(saved.sizeIdx) && saved.sizeIdx >= 0 && saved.sizeIdx <= 2 ? saved.sizeIdx : 1;
  const tool = STYLUS_TOOLS.has(saved.tool) ? saved.tool : 'pen';
  const palmReject = typeof saved.palmReject === 'boolean' ? saved.palmReject : true;
  const paperTheme =
    saved.paperTheme === 'dark' || saved.paperTheme === 'light'
      ? saved.paperTheme
      : fallback.paperTheme === 'dark'
        ? 'dark'
        : 'light';
  const paperStyle = STYLUS_PAPER_STYLES.has(saved.paperStyle)
    ? saved.paperStyle
    : STYLUS_PAPER_STYLES.has(fallback.paperStyle)
      ? fallback.paperStyle
      : 'grid';
  return { tool, colorIdx, sizeIdx, palmReject, paperTheme, paperStyle };
}

export function saveStylusPrefs(partial) {
  try {
    const next = { ...loadStylusPrefs(), ...partial };
    localStorage.setItem(STYLUS_PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function dataUrlToPngBlob(dataUrl) {
  if (typeof dataUrl !== 'string' || !/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(dataUrl)) {
    return Promise.reject(new Error('Invalid image data URL'));
  }
  if (dataUrl.startsWith('data:image/png;base64,')) {
    const b64 = dataUrl.slice('data:image/png;base64,'.length);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return Promise.resolve(new Blob([bytes], { type: 'image/png' }));
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const ctx = c.getContext('2d');
      if (!ctx) return reject(new Error('Canvas unavailable'));
      ctx.drawImage(img, 0, 0);
      c.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('toBlob failed'))), 'image/png');
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

function openImageFallbackModal(dataUrl, filename) {
  document.getElementById('pgImgCopyModal')?.remove();
  const overlay = document.createElement('div');
  overlay.id = 'pgImgCopyModal';
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:10050;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:16px;';
  const card = document.createElement('div');
  card.style.cssText =
    'background:#0f172a;border:1px solid rgba(148,163,184,0.3);border-radius:14px;max-width:560px;width:100%;padding:16px;display:flex;flex-direction:column;gap:12px;color:#f8fafc;';
  const head = document.createElement('div');
  head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';
  const title = document.createElement('strong');
  title.textContent = 'Copy or Save Handwritten Image';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-xs btn-ghost';
  closeBtn.textContent = '✕ Close';
  closeBtn.onclick = () => overlay.remove();
  head.append(title, closeBtn);

  const hint = document.createElement('div');
  hint.style.cssText = 'font-size:13px;color:#94a3b8;';
  hint.textContent = 'Long-press (tap & hold) the image below to Copy/Share straight to Gemini, or tap Download PNG.';

  const img = document.createElement('img');
  img.src = dataUrl;
  img.alt = 'Handwritten working';
  img.style.cssText =
    'max-height:60vh;width:100%;object-fit:contain;border-radius:8px;background:#ffffff;border:1px solid rgba(148,163,184,0.25);';

  const dl = document.createElement('a');
  dl.href = dataUrl;
  dl.download = filename;
  dl.className = 'btn btn-sm btn-primary';
  dl.style.cssText = 'align-self:flex-end;';
  dl.textContent = '⬇ Download PNG';

  card.append(head, hint, img, dl);
  overlay.append(card);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
  document.body.append(overlay);
}

/**
 * Tablet-friendly image copy:
 * 1. Synchronous Promise ClipboardItem (required for iPadOS Safari & modern Android Chrome)
 * 2. Native Web Share Sheet with PNG file (1-tap Copy or Send to Gemini/ChatGPT on tablets)
 * 3. Fallback modal with long-pressable <img> + Download PNG
 */
export async function copyOrShareImageDataUrl(dataUrl, { filename = 'handwritten-working.png', showToast } = {}) {
  const blobPromise = dataUrlToPngBlob(dataUrl);

  // 1. Try direct clipboard copy (pass Promise directly so Safari keeps the user gesture!)
  if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blobPromise })]);
      showToast?.('Handwritten image copied! Paste straight into Gemini / ChatGPT / Claude.', 'success');
      return true;
    } catch {
      // Fall through to native tablet Share Sheet
    }
  }

  let blob = null;
  try {
    blob = await blobPromise;
  } catch {
    showToast?.('Could not prepare image for copying.', 'error');
    return false;
  }

  // 2. Try native tablet Share Sheet (iOS / iPadOS / Android)
  if (typeof navigator.share === 'function' && typeof File !== 'undefined') {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Handwritten Working' });
        showToast?.('Shared handwritten image!', 'success');
        return true;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return false;
      // Fall through to visual modal
    }
  }

  // 3. Visual long-press + download fallback (never silently fails on WebView)
  const pngUrl = dataUrl.startsWith('data:image/png;base64,') ? dataUrl : URL.createObjectURL(blob);
  openImageFallbackModal(pngUrl, filename);
  showToast?.('Tap & hold the image to Copy, or tap Download PNG.', 'info');
  return false;
}

const DEFAULT_SECTIONS = [
  { id: 'sec-quick', name: 'Quick Notes', color: '#10b981', createdAt: 1 },
  { id: 'sec-alevel', name: 'H2 / H2 FM / H3', color: '#38bdf8', createdAt: 2 },
  { id: 'sec-olympiad', name: 'Olympiad', color: '#facc15', createdAt: 3 },
  { id: 'sec-nus', name: 'NUS Math & QF', color: '#c084fc', createdAt: 4 }
];

const HEX_COLOR_RE = /^#[0-9a-f]{3,8}$/i;
const VALID_PAPER_STYLES = ['grid', 'dots', 'ruled', 'blank'];

export function sanitizeHexColor(c, fallback = SECTION_COLORS[0]) {
  return typeof c === 'string' && HEX_COLOR_RE.test(c.trim()) ? c.trim() : fallback;
}

export function sanitizeStrokes(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const st of raw) {
    if (!st || typeof st !== 'object' || !Array.isArray(st.points)) continue;
    const pts = [];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const pt of st.points) {
      if (!pt || typeof pt !== 'object') continue;
      const x = Number(pt.x);
      const y = Number(pt.y);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const rawP = pt.p === undefined ? 0.5 : Number(pt.p);
      const p = Number.isFinite(rawP) ? Math.max(0.05, Math.min(1, rawP)) : 0.5;
      pts.push({ x, y, p });
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    if (!pts.length) continue;
    const rawSize = Number(st.size);
    const size = Number.isFinite(rawSize) && rawSize > 0 ? Math.max(0.5, Math.min(40, rawSize)) : 3.8;
    const clean = {
      tool: st.tool === 'highlighter' ? 'highlighter' : st.tool === 'axes' ? 'axes' : 'pen',
      size,
      points: pts,
      bbox: { minX, minY, maxX, maxY }
    };
    if (Number.isInteger(st.colorIdx) && st.colorIdx >= 0 && st.colorIdx <= 5) {
      clean.colorIdx = st.colorIdx;
    }
    if (typeof st.color === 'string' && HEX_COLOR_RE.test(st.color.trim())) {
      clean.color = st.color.trim();
    }
    out.push(clean);
  }
  return out;
}

export function finalizeAxesPoints(pts, zoom = 1) {
  if (!Array.isArray(pts) || !pts.length) return [];
  const p0 = pts[0];
  const p1 = pts[pts.length - 1] || p0;
  const minDrag = 18 / Math.max(0.15, zoom);
  let minX = Math.min(p0.x, p1.x);
  let maxX = Math.max(p0.x, p1.x);
  let minY = Math.min(p0.y, p1.y);
  let maxY = Math.max(p0.y, p1.y);
  if (maxX - minX < minDrag && maxY - minY < minDrag) {
    const halfW = 140 / Math.max(0.25, zoom);
    const halfH = 110 / Math.max(0.25, zoom);
    minX = Math.round((p0.x - halfW) * 10) / 10;
    maxX = Math.round((p0.x + halfW) * 10) / 10;
    minY = Math.round((p0.y - halfH) * 10) / 10;
    maxY = Math.round((p0.y + halfH) * 10) / 10;
  } else {
    if (maxX - minX < 40 / Math.max(0.25, zoom)) {
      const cx = (minX + maxX) / 2;
      const hw = 100 / Math.max(0.25, zoom);
      minX = Math.round((cx - hw) * 10) / 10;
      maxX = Math.round((cx + hw) * 10) / 10;
    }
    if (maxY - minY < 40 / Math.max(0.25, zoom)) {
      const cy = (minY + maxY) / 2;
      const hh = 80 / Math.max(0.25, zoom);
      minY = Math.round((cy - hh) * 10) / 10;
      maxY = Math.round((cy + hh) * 10) / 10;
    }
  }
  return [
    { x: minX, y: minY, p: 0.5 },
    { x: maxX, y: maxY, p: 0.5 }
  ];
}

export function renderAxesStroke(targetCtx, st, mapPt, scale, strokeColor) {
  const pts = st?.points;
  if (!Array.isArray(pts) || !pts.length) return;
  const p0 = pts[0];
  const p1 = pts[pts.length - 1] || p0;
  const minX = Math.min(p0.x, p1.x);
  const maxX = Math.max(p0.x, p1.x);
  const minY = Math.min(p0.y, p1.y);
  const maxY = Math.max(p0.y, p1.y);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const left = mapPt(minX, cy);
  const right = mapPt(maxX, cy);
  const top = mapPt(cx, minY);
  const bottom = mapPt(cx, maxY);
  const origin = mapPt(cx, cy);

  const lw = Math.max(1.2, (st.size || 3.8) * 0.65 * scale);
  const arrowLen = Math.max(7, Math.min(16, lw * 4.2));
  const arrowHalfW = arrowLen * 0.42;

  targetCtx.save();
  targetCtx.strokeStyle = strokeColor;
  targetCtx.fillStyle = strokeColor;
  targetCtx.lineWidth = lw;
  targetCtx.lineCap = 'round';
  targetCtx.lineJoin = 'round';

  // Horizontal x-axis
  targetCtx.beginPath();
  targetCtx.moveTo(left.x, left.y);
  targetCtx.lineTo(right.x, right.y);
  // Vertical y-axis
  targetCtx.moveTo(bottom.x, bottom.y);
  targetCtx.lineTo(top.x, top.y);
  targetCtx.stroke();

  // Right arrowhead (x-axis)
  if (right.x - left.x > arrowLen * 1.4) {
    targetCtx.beginPath();
    targetCtx.moveTo(right.x, right.y);
    targetCtx.lineTo(right.x - arrowLen, right.y - arrowHalfW);
    targetCtx.lineTo(right.x - arrowLen, right.y + arrowHalfW);
    targetCtx.closePath();
    targetCtx.fill();
  }

  // Top arrowhead (y-axis)
  if (bottom.y - top.y > arrowLen * 1.4) {
    targetCtx.beginPath();
    targetCtx.moveTo(top.x, top.y);
    targetCtx.lineTo(top.x - arrowHalfW, top.y + arrowLen);
    targetCtx.lineTo(top.x + arrowHalfW, top.y + arrowLen);
    targetCtx.closePath();
    targetCtx.fill();
  }

  // Labels: italic x, y, and origin O
  const fontSize = Math.max(11, Math.min(26, 15 * scale));
  targetCtx.font = `italic 600 ${fontSize.toFixed(1)}px Georgia, "Times New Roman", serif`;
  targetCtx.textBaseline = 'middle';
  targetCtx.textAlign = 'left';
  targetCtx.fillText('x', right.x + Math.max(5, 6 * scale), right.y + Math.max(1, 2 * scale));
  targetCtx.textAlign = 'left';
  targetCtx.fillText('y', top.x + Math.max(6, 8 * scale), top.y + Math.max(3, 4 * scale));

  if (right.x - left.x > 40 && bottom.y - top.y > 40) {
    const oSize = Math.max(10, Math.min(20, 12.5 * scale));
    targetCtx.font = `italic 500 ${oSize.toFixed(1)}px Georgia, "Times New Roman", serif`;
    targetCtx.textAlign = 'right';
    targetCtx.textBaseline = 'top';
    targetCtx.fillText('O', origin.x - Math.max(4, 5 * scale), origin.y + Math.max(3, 4 * scale));
  }

  targetCtx.restore();
}

export function hitTestAxesStroke(st, wx, wy, r2, distSegSqFn) {
  const pts = st?.points;
  if (!Array.isArray(pts) || pts.length < 2) return false;
  const minX = Math.min(pts[0].x, pts[1].x);
  const maxX = Math.max(pts[0].x, pts[1].x);
  const minY = Math.min(pts[0].y, pts[1].y);
  const maxY = Math.max(pts[0].y, pts[1].y);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  return (
    distSegSqFn(wx, wy, minX, cy, maxX, cy) <= r2 ||
    distSegSqFn(wx, wy, cx, minY, cx, maxY) <= r2
  );
}

function sanitizeSection(s, idx = 0) {
  if (!s || typeof s !== 'object') return null;
  const id = typeof s.id === 'string' ? s.id.trim().slice(0, 80) : '';
  const name = typeof s.name === 'string' ? s.name.trim().slice(0, 80) : '';
  if (!id || !name) return null;
  return {
    id,
    name,
    color: sanitizeHexColor(s.color, SECTION_COLORS[idx % SECTION_COLORS.length]),
    createdAt: Number.isFinite(Number(s.createdAt)) ? Number(s.createdAt) : Date.now()
  };
}

function sanitizePage(p, validSecIds, fallbackSecId) {
  if (!p || typeof p !== 'object') return null;
  const id = typeof p.id === 'string' ? p.id.trim().slice(0, 100) : '';
  if (!id) return null;
  const rawSecId = typeof p.sectionId === 'string' ? p.sectionId.trim() : '';
  const sectionId = validSecIds.has(rawSecId) ? rawSecId : fallbackSecId;
  if (!sectionId) return null;
  const rawTitle = typeof p.title === 'string' ? p.title.trim().slice(0, 120) : '';
  const now = Date.now();
  return {
    id,
    sectionId,
    title: rawTitle || 'Untitled Page',
    strokes: sanitizeStrokes(p.strokes),
    paperTheme: p.paperTheme === 'dark' ? 'dark' : 'light',
    paperStyle: VALID_PAPER_STYLES.includes(p.paperStyle) ? p.paperStyle : 'grid',
    createdAt: Number.isFinite(Number(p.createdAt)) ? Number(p.createdAt) : now,
    updatedAt: Number.isFinite(Number(p.updatedAt)) ? Number(p.updatedAt) : now
  };
}

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      dbPromise = null;
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_PAGES)) {
        const ps = db.createObjectStore(STORE_PAGES, { keyPath: 'id' });
        ps.createIndex('sectionId', 'sectionId', { unique: false });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onclose = () => {
        dbPromise = null;
      };
      db.onversionchange = () => {
        try {
          db.close();
        } catch {}
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      dbPromise = null;
      reject(req.error || new Error('Failed to open IndexedDB'));
    };
    req.onblocked = () => {
      dbPromise = null;
      reject(new Error('IndexedDB open blocked by another tab'));
    };
  });
  return dbPromise;
}

function idbReq(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function loadNotebookIndex(legacyStrokes = []) {
  const db = await openDb();
  const tx = db.transaction([STORE_META, STORE_PAGES], 'readwrite');
  const metaStore = tx.objectStore(STORE_META);
  const pageStore = tx.objectStore(STORE_PAGES);

  let secRec = await idbReq(metaStore.get('sections'));
  let rawSections = Array.isArray(secRec?.value) ? secRec.value : [];
  let sections = rawSections.map((s, idx) => sanitizeSection(s, idx)).filter(Boolean);
  if (!sections.length) {
    sections = DEFAULT_SECTIONS.map((s) => ({ ...s }));
    await idbReq(metaStore.put({ key: 'sections', value: sections }));
  }

  let allPages = await idbReq(pageStore.getAll());
  if (!Array.isArray(allPages)) allPages = [];
  if (!allPages.length) {
    const firstPage = {
      id: uid('page'),
      sectionId: sections[0].id,
      title: 'Untitled Page 1',
      strokes: sanitizeStrokes(legacyStrokes),
      paperTheme: 'light',
      paperStyle: 'grid',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    await idbReq(pageStore.put(firstPage));
    allPages = [firstPage];
  }

  const validSecIds = new Set(sections.map((s) => s.id));
  const fallbackSecId = sections[0].id;

  // Return lightweight metadata list + active page strokes loaded on demand
  const pageMetas = allPages
    .filter((p) => p && typeof p.id === 'string' && p.id.trim())
    .map((p) => ({
      id: p.id,
      sectionId: typeof p.sectionId === 'string' && validSecIds.has(p.sectionId) ? p.sectionId : fallbackSecId,
      title: typeof p.title === 'string' && p.title.trim() ? p.title.trim().slice(0, 120) : 'Untitled Page',
      strokeCount: Array.isArray(p.strokes) ? p.strokes.length : 0,
      paperTheme: p.paperTheme === 'dark' ? 'dark' : 'light',
      paperStyle: VALID_PAPER_STYLES.includes(p.paperStyle) ? p.paperStyle : 'grid',
      createdAt: Number.isFinite(Number(p.createdAt)) ? Number(p.createdAt) : 0,
      updatedAt: Number.isFinite(Number(p.updatedAt)) ? Number(p.updatedAt) : 0
    }))
    .sort((a, b) => b.updatedAt - a.updatedAt);

  return { sections, pageMetas };
}

export async function saveSections(sections) {
  const db = await openDb();
  const tx = db.transaction(STORE_META, 'readwrite');
  await idbReq(tx.objectStore(STORE_META).put({ key: 'sections', value: sections }));
}

export async function getPage(pageId) {
  const db = await openDb();
  const tx = db.transaction(STORE_PAGES, 'readonly');
  const page = await idbReq(tx.objectStore(STORE_PAGES).get(pageId));
  if (!page || typeof page !== 'object') return null;
  return {
    ...page,
    title: typeof page.title === 'string' && page.title.trim() ? page.title.trim().slice(0, 120) : 'Untitled Page',
    strokes: sanitizeStrokes(page.strokes),
    paperTheme: page.paperTheme === 'dark' ? 'dark' : 'light',
    paperStyle: VALID_PAPER_STYLES.includes(page.paperStyle) ? page.paperStyle : 'grid'
  };
}

export async function savePage(pageObj) {
  const db = await openDb();
  const tx = db.transaction(STORE_PAGES, 'readwrite');
  const next = {
    ...pageObj,
    updatedAt: Date.now()
  };
  await idbReq(tx.objectStore(STORE_PAGES).put(next));
  return next;
}

export async function createPage(sectionId, title, paperTheme = 'light', paperStyle = 'grid') {
  const page = {
    id: uid('page'),
    sectionId,
    title: title || 'Untitled Page',
    strokes: [],
    paperTheme,
    paperStyle,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  return savePage(page);
}

export async function deletePage(pageId) {
  const db = await openDb();
  const tx = db.transaction(STORE_PAGES, 'readwrite');
  await idbReq(tx.objectStore(STORE_PAGES).delete(pageId));
}

export async function saveProgressMirror(snapshot) {
  try {
    const db = await openDb();
    const tx = db.transaction(STORE_META, 'readwrite');
    await idbReq(tx.objectStore(STORE_META).put({ key: 'studyProgressMirror', data: snapshot, updatedAt: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

export async function loadProgressMirror() {
  try {
    const db = await openDb();
    const tx = db.transaction(STORE_META, 'readonly');
    const row = await idbReq(tx.objectStore(STORE_META).get('studyProgressMirror'));
    return row && row.data && typeof row.data === 'object' ? row.data : null;
  } catch {
    return null;
  }
}

export async function deleteSectionAndPages(sectionId, remainingSections) {
  const db = await openDb();
  const tx = db.transaction([STORE_META, STORE_PAGES], 'readwrite');
  const pageStore = tx.objectStore(STORE_PAGES);
  const all = await idbReq(pageStore.getAll());
  for (const p of all) {
    if (p.sectionId === sectionId) {
      await idbReq(pageStore.delete(p.id));
    }
  }
  await idbReq(tx.objectStore(STORE_META).put({ key: 'sections', value: remainingSections }));
}

export async function exportFullNotebookJson() {
  const db = await openDb();
  const tx = db.transaction([STORE_META, STORE_PAGES], 'readonly');
  const secRec = await idbReq(tx.objectStore(STORE_META).get('sections'));
  const pages = await idbReq(tx.objectStore(STORE_PAGES).getAll());
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    sections: secRec?.value || DEFAULT_SECTIONS,
    pages
  };
}

export async function importFullNotebookJson(parsed) {
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sections) || !Array.isArray(parsed.pages)) {
    throw new Error('Invalid notebook backup file');
  }
  const db = await openDb();
  const tx = db.transaction([STORE_META, STORE_PAGES], 'readwrite');
  const metaStore = tx.objectStore(STORE_META);
  const pageStore = tx.objectStore(STORE_PAGES);

  const existingSecRec = await idbReq(metaStore.get('sections'));
  const baseSections = Array.isArray(existingSecRec?.value)
    ? existingSecRec.value.map((s, idx) => sanitizeSection(s, idx)).filter(Boolean)
    : [];
  const mergedSections = baseSections.length ? [...baseSections] : DEFAULT_SECTIONS.map((s) => ({ ...s }));
  const secIds = new Set(mergedSections.map((s) => s.id));
  for (let i = 0; i < parsed.sections.length; i++) {
    const cleanSec = sanitizeSection(parsed.sections[i], mergedSections.length + i);
    if (cleanSec && !secIds.has(cleanSec.id)) {
      mergedSections.push(cleanSec);
      secIds.add(cleanSec.id);
    }
  }
  await idbReq(metaStore.put({ key: 'sections', value: mergedSections }));

  const fallbackSecId = mergedSections[0]?.id || DEFAULT_SECTIONS[0].id;
  let importedCount = 0;
  for (const rawPage of parsed.pages) {
    const cleanPage = sanitizePage(rawPage, secIds, fallbackSecId);
    if (cleanPage) {
      await idbReq(pageStore.put(cleanPage));
      importedCount++;
    }
  }
  return importedCount;
}
