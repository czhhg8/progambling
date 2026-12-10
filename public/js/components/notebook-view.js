// OneNote-Style Unlimited Multi-Section, Multi-Page Infinite Stylus Notebook
import { escapeHtml } from './curriculum-view.js';
import { closeScratchpad } from './scratchpad-view.js';
import {
  SECTION_COLORS,
  sanitizeHexColor,
  sanitizeStrokes,
  finalizeAxesPoints,
  renderAxesStroke,
  hitTestAxesStroke,
  loadStylusPrefs,
  saveStylusPrefs,
  copyOrShareImageDataUrl,
  loadNotebookIndex,
  saveSections,
  getPage,
  savePage,
  createPage,
  deletePage,
  deleteSectionAndPages,
  exportFullNotebookJson,
  importFullNotebookJson
} from '../data/notebook-store.js';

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

const LAST_PAGE_KEY = 'pg_notebook_last_page_v1';

let activeCleanup = null;
let openGeneration = 0;

export function closeNotebook() {
  openGeneration++;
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

function fmtRelativeTime(ts) {
  if (!ts) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function distToSegmentSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return (px - ax) * (px - ax) + (py - ay) * (py - ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return (px - cx) * (px - cx) + (py - cy) * (py - cy);
}

/**
 * Opens the full-screen OneNote-style unlimited multi-section, multi-page notebook.
 */
export async function openNotebook({ legacyStrokes = [], showToast } = {}) {
  closeScratchpad();
  closeNotebook();
  const myGen = ++openGeneration;

  const host = document.getElementById('scratchpadOverlay');
  if (!host) return;

  let index;
  try {
    index = await loadNotebookIndex(legacyStrokes);
  } catch (err) {
    showToast?.('Could not open Notebook storage in this browser.', 'error');
    return;
  }
  if (myGen !== openGeneration) return;

  let sections = index.sections;
  let pageMetas = index.pageMetas;
  let savedLastId = '';
  try {
    savedLastId = localStorage.getItem(LAST_PAGE_KEY) || '';
  } catch {
    savedLastId = '';
  }

  let activePageMeta = pageMetas.find((p) => p.id === savedLastId) || pageMetas[0];
  let activeSectionId = activePageMeta ? activePageMeta.sectionId : sections[0].id;
  const savedPrefs = loadStylusPrefs();
  let activePage = null;
  try {
    activePage = (activePageMeta && (await getPage(activePageMeta.id))) || null;
    if (myGen !== openGeneration) return;
    if (!activePage) {
      activePage = await createPage(activeSectionId, 'Untitled Page 1', savedPrefs.paperTheme, savedPrefs.paperStyle);
      if (myGen !== openGeneration) return;
      pageMetas.unshift({
        id: activePage.id,
        sectionId: activePage.sectionId,
        title: activePage.title,
        strokeCount: 0,
        paperTheme: activePage.paperTheme,
        paperStyle: activePage.paperStyle,
        createdAt: activePage.createdAt,
        updatedAt: activePage.updatedAt
      });
    }
  } catch {
    showToast?.('Could not load notebook page from storage.', 'error');
    return;
  }

  let strokes = sanitizeStrokes(activePage.strokes);
  let undoStack = [];
  let redoStack = [];
  let sidebarOpen = window.innerWidth >= 900;
  let pageSearch = '';

  // Camera state
  let camX = 0;
  let camY = 0;
  let zoom = 1;

  // Tool state (restored from last-used preferences)
  let tool = savedPrefs.tool;
  let paperTheme = activePage.paperTheme || savedPrefs.paperTheme;
  let paperStyle = activePage.paperStyle || savedPrefs.paperStyle;
  let palmReject = savedPrefs.palmReject;
  let colorIdx = savedPrefs.colorIdx;
  let sizeIdx = savedPrefs.sizeIdx;

  const getPalette = () => (paperTheme === 'light' ? INK_COLORS_LIGHT : INK_COLORS_DARK);
  const getColorHex = () => getPalette()[colorIdx]?.hex || getPalette()[0].hex;
  const resolveStrokeColor = (st) => {
    if (typeof st.colorIdx === 'number' && getPalette()[st.colorIdx]) {
      return getPalette()[st.colorIdx].hex;
    }
    if (paperTheme === 'dark' && st.color === '#0f172a') return '#f8fafc';
    if (paperTheme === 'light' && st.color === '#f8fafc') return '#0f172a';
    return st.color || getPalette()[0].hex;
  };

  host.innerHTML = `
    <div class="sp-shell nb-shell ${paperTheme === 'light' ? 'sp-light' : 'sp-dark'}">
      <header class="sp-topbar">
        <div class="sp-title-group">
          <button type="button" class="btn btn-sm btn-ghost" id="nbBtnClose" title="Return to Academy">← Back</button>
          <button type="button" class="btn btn-sm btn-outline" id="nbBtnToggleSidebar" title="Toggle Sections & Pages">☰ Pages</button>
          <input type="text" id="nbPageTitleInput" class="nb-title-input" maxlength="120" value="${escapeHtml(activePage.title)}" placeholder="Page title..." aria-label="Page title" />
          <span class="sp-sub-hint" id="nbSaveStatus">✓ Saved</span>
        </div>

        <div class="sp-tools-row">
          <div class="sp-tool-group" role="group" aria-label="Drawing tools">
            <button type="button" class="sp-tool ${tool === 'pen' ? 'active' : ''}" data-sp-tool="pen" title="Stylus Pen">🖊 Pen</button>
            <button type="button" class="sp-tool ${tool === 'highlighter' ? 'active' : ''}" data-sp-tool="highlighter" title="Highlighter">🖍 Highlight</button>
            <button type="button" class="sp-tool ${tool === 'axes' ? 'active' : ''}" data-sp-tool="axes" title="Drag (or tap) to draw straight x and y graph axes">📐 Axes</button>
            <button type="button" class="sp-tool ${tool === 'eraser' ? 'active' : ''}" data-sp-tool="eraser" title="Stroke Eraser">⌫ Erase</button>
            <button type="button" class="sp-tool ${tool === 'pan' ? 'active' : ''}" data-sp-tool="pan" title="Pan Hand Tool">✋ Pan</button>
          </div>

          <div class="sp-swatches" id="nbSwatches"></div>

          <div class="sp-tool-group" role="group" aria-label="Stroke width">
            ${PEN_SIZES.map(
              (s, i) =>
                `<button type="button" class="sp-size-btn ${i === sizeIdx ? 'active' : ''}" data-sp-size="${i}" title="${s.label}">${s.label}</button>`
            ).join('')}
          </div>

          <div class="sp-tool-group">
            <button type="button" class="sp-tool ${palmReject ? 'active' : ''}" id="nbBtnPalm" title="Stylus draws, finger pans & pinches">${palmReject ? '✍️ Stylus' : '👆 Touch'}</button>
            <select id="nbPaperStyle" class="sp-select" title="Background paper">
              <option value="grid" ${paperStyle === 'grid' ? 'selected' : ''}>Grid</option>
              <option value="dots" ${paperStyle === 'dots' ? 'selected' : ''}>Dot Grid</option>
              <option value="ruled" ${paperStyle === 'ruled' ? 'selected' : ''}>Ruled</option>
              <option value="blank" ${paperStyle === 'blank' ? 'selected' : ''}>Blank</option>
            </select>
            <button type="button" class="sp-tool" id="nbBtnTheme" title="Toggle White/Dark paper">${paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark'}</button>
          </div>

          <div class="sp-tool-group">
            <button type="button" class="sp-tool" id="nbBtnUndo" title="Undo (Ctrl+Z)">↶</button>
            <button type="button" class="sp-tool" id="nbBtnRedo" title="Redo (Ctrl+Y)">↷</button>
            <button type="button" class="sp-tool" id="nbBtnFit" title="Fit all ink">⊞ Fit</button>
            <button type="button" class="sp-tool" id="nbBtnClear" title="Clear current page">🗑</button>
          </div>
        </div>

        <div class="sp-actions-right">
          <button type="button" class="btn btn-sm btn-outline" id="nbBtnNewPageTop" title="Create new blank page">+ Page</button>
          <button type="button" class="btn btn-sm btn-outline" id="nbBtnExportPng" title="Download high-res PNG">⬇ PNG</button>
          <button type="button" class="btn btn-sm btn-primary" id="nbBtnCopyPng" title="Copy PNG to clipboard">📋 Copy</button>
        </div>
      </header>

      <div class="nb-workspace">
        <aside class="nb-sidebar ${sidebarOpen ? '' : 'collapsed'}" id="nbSidebar">
          <div class="nb-sec-header">
            <span class="label-caps">Sections</span>
            <button type="button" class="btn btn-xs btn-outline" id="nbBtnAddSection">+ Section</button>
          </div>
          <div class="nb-sections-list" id="nbSectionsList"></div>

          <div class="nb-pages-header">
            <span class="label-caps" id="nbPagesCountLabel">Pages</span>
            <button type="button" class="btn btn-xs btn-primary" id="nbBtnAddPage">+ New Page</button>
          </div>
          <div class="nb-search-wrap">
            <input type="search" id="nbPageSearch" class="input-dark input-sm" style="width:100%" placeholder="Search all pages..." value="" />
          </div>
          <div class="nb-pages-list" id="nbPagesList"></div>

          <div class="nb-sidebar-footer">
            <button type="button" class="btn btn-xs btn-outline" id="nbBtnExportJson" title="Backup all notebook sections & pages">⬇ Backup</button>
            <label class="btn btn-xs btn-outline upload-btn-label" title="Import notebook JSON">
              ⬆ Import
              <input type="file" id="nbImportJsonInput" accept=".json" hidden />
            </label>
          </div>
        </aside>

        <div class="sp-canvas-wrap nb-canvas-wrap" id="nbCanvasWrap">
          <canvas id="nbCanvas"></canvas>
          <div class="nb-status-pill mono" id="nbZoomLabel">100% · 0 strokes</div>
          <div class="sp-zoom-fab">
            <button type="button" class="sp-fab-btn" id="nbZoomOut" title="Zoom out">−</button>
            <button type="button" class="sp-fab-btn" id="nbZoomReset" title="Reset to 100%">100%</button>
            <button type="button" class="sp-fab-btn" id="nbZoomIn" title="Zoom in">+</button>
          </div>
        </div>
      </div>
    </div>
  `;

  host.classList.add('open');

  const shell = host.querySelector('.sp-shell');
  const sidebar = host.querySelector('#nbSidebar');
  const wrap = host.querySelector('#nbCanvasWrap');
  const canvas = host.querySelector('#nbCanvas');
  const ctx = canvas.getContext('2d');
  const zoomLabel = host.querySelector('#nbZoomLabel');
  const saveStatus = host.querySelector('#nbSaveStatus');
  const titleInput = host.querySelector('#nbPageTitleInput');

  let viewW = 100;
  let viewH = 100;
  let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  let saveTimer = null;
  let saveQueue = Promise.resolve();
  const deletedPageIds = new Set();

  function persistCurrentPageDebounced(immediate = false) {
    if (!activePage || deletedPageIds.has(activePage.id)) return Promise.resolve(true);
    if (saveStatus) saveStatus.textContent = 'Saving…';

    const captureAndSave = () => {
      if (!activePage || deletedPageIds.has(activePage.id)) return Promise.resolve(true);
      const snapshot = {
        ...activePage,
        strokes: strokes.slice(),
        paperTheme,
        paperStyle
      };
      const snapId = snapshot.id;
      const snapStrokeCount = snapshot.strokes.length;
      const snapTheme = snapshot.paperTheme;
      const snapStyle = snapshot.paperStyle;

      const task = saveQueue.then(async () => {
        if (deletedPageIds.has(snapId)) return true;
        try {
          const saved = await savePage(snapshot);
          if (deletedPageIds.has(snapId)) return true;
          if (activePage && activePage.id === snapId) {
            activePage.updatedAt = saved.updatedAt;
          }
          const meta = pageMetas.find((m) => m.id === saved.id);
          if (meta) {
            meta.title = saved.title;
            meta.strokeCount = snapStrokeCount;
            meta.updatedAt = saved.updatedAt;
            meta.paperTheme = snapTheme;
            meta.paperStyle = snapStyle;
          }
          pageMetas.sort((a, b) => b.updatedAt - a.updatedAt);
          if (host.isConnected && activeCleanup) {
            renderPagesList();
            if (saveStatus) saveStatus.textContent = '✓ Saved';
          }
          return true;
        } catch {
          if (saveStatus) saveStatus.textContent = '⚠ Save failed';
          showToast?.('Failed to save notebook page. Storage may be full or unavailable.', 'error');
          return false;
        }
      });
      saveQueue = task.catch(() => false);
      return task;
    };

    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (immediate) {
      return captureAndSave();
    }
    return new Promise((resolve) => {
      saveTimer = setTimeout(() => {
        saveTimer = null;
        captureAndSave().then(resolve);
      }, 220);
    });
  }

  function renderSectionsList() {
    const el = host.querySelector('#nbSectionsList');
    if (!el) return;
    el.innerHTML = sections
      .map((s) => {
        const count = pageMetas.filter((p) => p.sectionId === s.id).length;
        const safeId = escapeHtml(s.id);
        const safeColor = sanitizeHexColor(s.color, SECTION_COLORS[0]);
        return `
        <div class="nb-sec-item ${s.id === activeSectionId ? 'active' : ''}" data-nb-sec="${safeId}">
          <span class="nb-sec-dot" style="background:${safeColor}"></span>
          <span class="nb-sec-name">${escapeHtml(s.name)}</span>
          <span class="nb-sec-count mono">${count}</span>
          ${
            sections.length > 1
              ? `<button type="button" class="nb-icon-btn" data-nb-del-sec="${safeId}" title="Delete section">×</button>`
              : ''
          }
        </div>`;
      })
      .join('');

    el.querySelectorAll('[data-nb-sec]').forEach((row) => {
      row.addEventListener('click', async (e) => {
        if (e.target.closest('[data-nb-del-sec]')) return;
        const secId = row.dataset.nbSec;
        if (secId === activeSectionId) return;
        await persistCurrentPageDebounced(true);
        activeSectionId = secId;
        pageSearch = '';
        const searchInp = host.querySelector('#nbPageSearch');
        if (searchInp) searchInp.value = '';
        const secPages = pageMetas.filter((p) => p.sectionId === secId);
        if (secPages.length) {
          await switchToPage(secPages[0].id);
        } else {
          await handleCreateNewPage();
        }
        renderSectionsList();
        renderPagesList();
      });
    });

    el.querySelectorAll('[data-nb-del-sec]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const secId = btn.dataset.nbDelSec;
        const sec = sections.find((x) => x.id === secId);
        if (!sec || sections.length <= 1) return;
        const secPagesToDel = pageMetas.filter((p) => p.sectionId === secId);
        if (!window.confirm(`Delete section "${sec.name}" and its ${secPagesToDel.length} page(s)? This cannot be undone.`)) return;

        const nextSections = sections.filter((x) => x.id !== secId);
        const deletingActiveSection = activeSectionId === secId || (activePage && activePage.sectionId === secId);
        if (deletingActiveSection && saveTimer) {
          clearTimeout(saveTimer);
          saveTimer = null;
        }
        const delIds = secPagesToDel.map((p) => p.id);
        delIds.forEach((id) => deletedPageIds.add(id));

        try {
          await saveQueue;
          await deleteSectionAndPages(secId, nextSections);
        } catch {
          delIds.forEach((id) => deletedPageIds.delete(id));
          showToast?.('Failed to delete section from storage.', 'error');
          return;
        }

        sections = nextSections;
        pageMetas = pageMetas.filter((p) => p.sectionId !== secId);
        if (deletingActiveSection) {
          activePage = null;
          activeSectionId = sections[0].id;
          const nextP = pageMetas.find((p) => p.sectionId === activeSectionId);
          if (nextP) await switchToPage(nextP.id, { skipSave: true });
          else await handleCreateNewPage({ skipSave: true });
        }
        renderSectionsList();
        renderPagesList();
        showToast?.(`Deleted section "${sec.name}".`, 'info');
      });
    });
  }

  function renderPagesList() {
    const el = host.querySelector('#nbPagesList');
    const lbl = host.querySelector('#nbPagesCountLabel');
    if (!el) return;
    const q = pageSearch.toLowerCase().trim();
    const list = q
      ? pageMetas.filter((p) => String(p.title || '').toLowerCase().includes(q))
      : pageMetas.filter((p) => p.sectionId === activeSectionId);

    if (lbl) lbl.textContent = q ? `Search Results (${list.length})` : `Pages (${list.length})`;

    el.innerHTML =
      list
        .map((p) => {
          const sec = sections.find((s) => s.id === p.sectionId);
          const safePid = escapeHtml(p.id);
          const safeSecColor = sec ? sanitizeHexColor(sec.color, SECTION_COLORS[0]) : SECTION_COLORS[0];
          return `
          <div class="nb-page-item ${p.id === activePage?.id ? 'active' : ''}" data-nb-page="${safePid}">
            <div class="nb-page-top">
              <span class="nb-page-title">${escapeHtml(p.title || 'Untitled Page')}</span>
              <button type="button" class="nb-icon-btn" data-nb-del-page="${safePid}" title="Delete page">🗑</button>
            </div>
            <div class="nb-page-meta">
              ${q && sec ? `<span class="nb-sec-mini" style="color:${safeSecColor}">${escapeHtml(sec.name)} · </span>` : ''}
              <span>${p.strokeCount || 0} strokes · ${fmtRelativeTime(p.updatedAt)}</span>
            </div>
          </div>`;
        })
        .join('') || '<div class="empty-note" style="padding:12px">No pages yet. Click + New Page!</div>';

    el.querySelectorAll('[data-nb-page]').forEach((row) => {
      row.addEventListener('click', async (e) => {
        if (e.target.closest('[data-nb-del-page]')) return;
        const pid = row.dataset.nbPage;
        if (pid === activePage?.id) return;
        await switchToPage(pid);
      });
    });

    el.querySelectorAll('[data-nb-del-page]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const pid = btn.dataset.nbDelPage;
        const meta = pageMetas.find((p) => p.id === pid);
        if (!meta) return;
        if (!window.confirm(`Delete page "${meta.title}"?`)) return;

        const isDeletingActive = activePage?.id === pid;
        if (isDeletingActive && saveTimer) {
          clearTimeout(saveTimer);
          saveTimer = null;
        }
        deletedPageIds.add(pid);

        try {
          await saveQueue;
          await deletePage(pid);
        } catch {
          deletedPageIds.delete(pid);
          showToast?.('Failed to delete page from storage.', 'error');
          return;
        }

        pageMetas = pageMetas.filter((p) => p.id !== pid);
        if (isDeletingActive) {
          activePage = null;
          const nextInSec = pageMetas.find((p) => p.sectionId === activeSectionId) || pageMetas[0];
          if (nextInSec) {
            activeSectionId = nextInSec.sectionId;
            await switchToPage(nextInSec.id, { skipSave: true });
          } else {
            await handleCreateNewPage({ skipSave: true });
          }
        }
        renderSectionsList();
        renderPagesList();
        showToast?.(`Deleted "${meta.title}".`, 'info');
      });
    });
  }

  async function switchToPage(pageId, { skipSave = false } = {}) {
    if (!skipSave && activePage && activePage.id !== pageId && !deletedPageIds.has(activePage.id)) {
      await persistCurrentPageDebounced(true);
    }
    let loaded = null;
    try {
      loaded = await getPage(pageId);
    } catch {
      showToast?.('Could not load selected page from storage.', 'error');
      return;
    }
    if (!loaded || myGen !== openGeneration) return;
    activePage = loaded;
    activeSectionId = loaded.sectionId;
    try {
      localStorage.setItem(LAST_PAGE_KEY, loaded.id);
    } catch {}
    strokes = sanitizeStrokes(loaded.strokes);
    undoStack = [];
    redoStack = [];
    paperTheme = loaded.paperTheme || 'light';
    paperStyle = loaded.paperStyle || 'grid';
    shell.classList.toggle('sp-light', paperTheme === 'light');
    shell.classList.toggle('sp-dark', paperTheme === 'dark');
    if (titleInput) titleInput.value = loaded.title || 'Untitled Page';
    const sel = host.querySelector('#nbPaperStyle');
    if (sel) sel.value = paperStyle;
    const thBtn = host.querySelector('#nbBtnTheme');
    if (thBtn) thBtn.textContent = paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark';
    if (saveStatus) saveStatus.textContent = '✓ Saved';
    renderSwatches();
    renderSectionsList();
    renderPagesList();
    if (strokes.length) fitAllInk();
    else {
      camX = 0;
      camY = 0;
      zoom = 1;
      scheduleRender();
    }
    if (window.innerWidth < 900) {
      sidebarOpen = false;
      sidebar?.classList.add('collapsed');
    }
  }

  async function handleCreateNewPage({ skipSave = false } = {}) {
    if (!skipSave && activePage && !deletedPageIds.has(activePage.id)) {
      await persistCurrentPageDebounced(true);
    }
    const secCount = pageMetas.filter((p) => p.sectionId === activeSectionId).length;
    let created;
    try {
      created = await createPage(activeSectionId, `Page ${secCount + 1}`, paperTheme, paperStyle);
    } catch {
      showToast?.('Could not create new page — storage may be full.', 'error');
      return;
    }
    if (myGen !== openGeneration) return;
    pageMetas.unshift({
      id: created.id,
      sectionId: created.sectionId,
      title: created.title,
      strokeCount: 0,
      paperTheme: created.paperTheme,
      paperStyle: created.paperStyle,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt
    });
    await switchToPage(created.id, { skipSave: true });
    showToast?.(`Created "${created.title}".`, 'success');
  }

  function renderSwatches() {
    const swHost = host.querySelector('#nbSwatches');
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
    return { x: (sx - viewW / 2) / zoom + camX, y: (sy - viewH / 2) / zoom + camY };
  }

  function worldToScreen(wx, wy) {
    return { x: (wx - camX) * zoom + viewW / 2, y: (wy - camY) * zoom + viewH / 2 };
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

  function renderStroke(targetCtx, st, mapPt, scale) {
    const pts = st?.points;
    if (!Array.isArray(pts) || !pts.length) return;
    const strokeCol = resolveStrokeColor(st);
    targetCtx.save();
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';

    if (st.tool === 'axes') {
      targetCtx.restore();
      renderAxesStroke(targetCtx, st, mapPt, scale, strokeCol);
      return;
    }

    if (st.tool === 'highlighter') {
      targetCtx.globalAlpha = 0.28;
      if (st.tool === 'axes') {
        return !hitTestAxesStroke(st, wx, wy, r2, distToSegmentSq);
      }
      if (pts.length === 1) {
        const p0 = mapPt(pts[0].x, pts[0].y);
        targetCtx.fillStyle = strokeCol;
        targetCtx.beginPath();
        targetCtx.arc(p0.x, p0.y, Math.max(1, st.size * 2.25 * scale), 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
        return;
      }
      targetCtx.strokeStyle = strokeCol;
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

    targetCtx.strokeStyle = strokeCol;
    targetCtx.fillStyle = strokeCol;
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
  let eraseBeforeSnapshot = null;

  function pushUndoSnapshot(snapshot) {
    undoStack.push(snapshot);
    if (undoStack.length > 60) undoStack.shift();
    redoStack = [];
  }

  function drawScene() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackground();
    const tl = screenToWorld(-40, -40);
    const br = screenToWorld(viewW + 40, viewH + 40);
    for (const st of strokes) {
      if (st.bbox) {
        if (st.bbox.maxX < tl.x || st.bbox.minX > br.x || st.bbox.maxY < tl.y || st.bbox.minY > br.y) continue;
      }
      renderStroke(ctx, st, worldToScreen, zoom);
    }
    if (activeStroke) renderStroke(ctx, activeStroke, worldToScreen, zoom);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}% · ${strokes.length} strokes`;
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
    return { minX, minY, maxX, maxY };
  }

  function eraseAtWorld(wx, wy) {
    const radius = 16 / zoom;
    const r2 = radius * radius;
    const before = strokes.length;
    strokes = strokes.filter((st) => {
      const pts = st?.points;
      if (!Array.isArray(pts) || !pts.length) return false;
      if (st.bbox && Number.isFinite(st.bbox.minX)) {
        if (wx < st.bbox.minX - radius || wx > st.bbox.maxX + radius || wy < st.bbox.minY - radius || wy > st.bbox.maxY + radius) {
          return true;
        }
      }
      if (st.tool === 'axes') {
        return !hitTestAxesStroke(st, wx, wy, r2, distToSegmentSq);
      }
      if (pts.length === 1) {
        const dx = pts[0].x - wx;
        const dy = pts[0].y - wy;
        return dx * dx + dy * dy > r2;
      }
      for (let i = 1; i < pts.length; i++) {
        if (distToSegmentSq(wx, wy, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y) <= r2) {
          return false;
        }
      }
      return true;
    });
    if (strokes.length !== before) scheduleRender();
  }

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
        if (isTailErasing && eraseBeforeSnapshot && strokes.length !== eraseBeforeSnapshot.length) {
          pushUndoSnapshot(eraseBeforeSnapshot);
          persistCurrentPageDebounced();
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
    const shouldPan = tool === 'pan' || spaceHeld || e.button === 1 || e.button === 2 || (palmReject && e.pointerType === 'touch');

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
      eraseBeforeSnapshot = strokes.slice();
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
      camX -= (sx - panLastX) / zoom;
      camY -= (sy - panLastY) / zoom;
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
      activeTouches.delete(e.pointerId);
      if (activeTouches.size < 2) {
        pinchStartDist = null;
        pinchWorldMid = null;
        if (activeTouches.size === 1 && (palmReject || tool === 'pan')) {
          const [[remId, remPt]] = [...activeTouches.entries()];
          panPointerId = remId;
          panLastX = remPt.x;
          panLastY = remPt.y;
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
        if (eraseBeforeSnapshot && strokes.length !== eraseBeforeSnapshot.length) {
          pushUndoSnapshot(eraseBeforeSnapshot);
          persistCurrentPageDebounced();
        }
        eraseBeforeSnapshot = null;
      } else if (activeStroke && activeStroke.points.length > 0) {
        pushUndoSnapshot(strokes.slice());
        if (activeStroke.tool === 'axes') {
          activeStroke.points = finalizeAxesPoints(activeStroke.points, zoom);
        }
        activeStroke.bbox = computeBBox(activeStroke.points);
        strokes.push(activeStroke);
        activeStroke = null;
        persistCurrentPageDebounced();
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
      const before = screenToWorld(sx, sy);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoom = Math.max(0.15, Math.min(6, zoom * factor));
      camX = before.x - (sx - viewW / 2) / zoom;
      camY = before.y - (sy - viewH / 2) / zoom;
    } else {
      camX += e.deltaX / zoom;
      camY += e.deltaY / zoom;
    }
    scheduleRender();
  }

  function fitAllInk() {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = (st?.bbox && Number.isFinite(st.bbox.minX) ? st.bbox : computeBBox(st?.points));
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

  function exportToPngDataUrl() {
    if (!strokes.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of strokes) {
      const b = (st?.bbox && Number.isFinite(st.bbox.minX) ? st.bbox : computeBBox(st?.points));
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
    const scale = Math.min(2, 2000 / Math.max(worldW, worldH));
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
    for (const st of strokes) renderStroke(octx, st, mapPt, scale);
    const url = outCanvas.toDataURL('image/png');
    return url && url.startsWith('data:image/png;base64,') ? url : null;
  }

  function downloadPng() {
    const dataUrl = exportToPngDataUrl();
    if (!dataUrl) {
      showToast?.('Write something on this page first!', 'info');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    const safeName = String(activePage?.title || 'notebook-page')
      .replace(/[^a-z0-9-_]/gi, '_')
      .slice(0, 80) || 'notebook-page';
    a.download = `${safeName}.png`;
    a.click();
    showToast?.('Downloaded page as PNG!', 'success');
  }

  async function copyPng() {
    const dataUrl = exportToPngDataUrl();
    if (!dataUrl) {
      showToast?.('Write something on this page first!', 'info');
      return;
    }
    const safeTitle = (activePage?.title || 'notebook-page').replace(/[^a-z0-9-_]/gi, '_');
    await copyOrShareImageDataUrl(dataUrl, {
      filename: `${safeTitle}.png`,
      showToast
    });
  }

  function cancelActiveInteraction() {
    activeStroke = null;
    drawPointerId = null;
    panPointerId = null;
    isTailErasing = false;
    eraseBeforeSnapshot = null;
  }

  function doUndo() {
    if (!undoStack.length) return;
    cancelActiveInteraction();
    redoStack.push(strokes.slice());
    strokes = undoStack.pop();
    persistCurrentPageDebounced();
    scheduleRender();
  }

  function doRedo() {
    if (!redoStack.length) return;
    cancelActiveInteraction();
    undoStack.push(strokes.slice());
    strokes = redoStack.pop();
    persistCurrentPageDebounced();
    scheduleRender();
  }

  function onWindowBlur() {
    spaceHeld = false;
    activeTouches.clear();
    pinchStartDist = null;
    pinchWorldMid = null;
    cancelActiveInteraction();
    canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
  }

  function onKeyDown(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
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
      persistCurrentPageDebounced(true);
      closeNotebook();
    }
  }

  function onKeyUp(e) {
    if (e.code === 'Space') {
      spaceHeld = false;
      canvas.style.cursor = tool === 'pan' ? 'grab' : tool === 'eraser' ? 'cell' : 'crosshair';
    }
  }

  // Bind UI events
  host.querySelector('#nbBtnClose')?.addEventListener('click', () => {
    persistCurrentPageDebounced(true);
    closeNotebook();
  });

  host.querySelector('#nbBtnToggleSidebar')?.addEventListener('click', () => {
    sidebarOpen = !sidebarOpen;
    sidebar?.classList.toggle('collapsed', !sidebarOpen);
  });

  titleInput?.addEventListener('input', (e) => {
    if (!activePage) return;
    activePage.title = e.target.value.trim().slice(0, 120) || 'Untitled Page';
    persistCurrentPageDebounced();
  });

  host.querySelector('#nbBtnAddPage')?.addEventListener('click', () => handleCreateNewPage());
  host.querySelector('#nbBtnNewPageTop')?.addEventListener('click', () => handleCreateNewPage());

  host.querySelector('#nbBtnAddSection')?.addEventListener('click', async () => {
    const name = window.prompt('New section name (e.g., H2 FM ODEs, SMO R2, QF3103):');
    if (!name || !name.trim()) return;
    const color = SECTION_COLORS[sections.length % SECTION_COLORS.length];
    const newSec = { id: `sec-${Date.now().toString(36)}`, name: name.trim().slice(0, 80), color, createdAt: Date.now() };
    const nextSections = [...sections, newSec];
    try {
      await saveSections(nextSections);
    } catch {
      showToast?.('Failed to save new section to storage.', 'error');
      return;
    }
    sections = nextSections;
    activeSectionId = newSec.id;
    await handleCreateNewPage();
    renderSectionsList();
    renderPagesList();
  });

  host.querySelector('#nbPageSearch')?.addEventListener('input', (e) => {
    pageSearch = e.target.value;
    renderPagesList();
  });

  host.querySelector('#nbBtnExportJson')?.addEventListener('click', async () => {
    try {
      await persistCurrentPageDebounced(true);
      const dump = await exportFullNotebookJson();
      const blob = new Blob([JSON.stringify(dump)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pro-gambling-notebook-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast?.(`Exported ${dump.pages.length} notebook page(s)!`, 'success');
    } catch {
      showToast?.('Could not export notebook backup.', 'error');
    }
  });

  host.querySelector('#nbImportJsonInput')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      await persistCurrentPageDebounced(true);
      const parsed = JSON.parse(await f.text());
      const count = await importFullNotebookJson(parsed);
      const refreshed = await loadNotebookIndex();
      sections = refreshed.sections;
      pageMetas = refreshed.pageMetas;
      if (activePage) {
        const reloaded = await getPage(activePage.id);
        if (reloaded) {
          activePage = reloaded;
          activeSectionId = reloaded.sectionId;
          strokes = sanitizeStrokes(reloaded.strokes);
          undoStack = [];
          redoStack = [];
          paperTheme = reloaded.paperTheme || 'light';
          paperStyle = reloaded.paperStyle || 'grid';
          shell.classList.toggle('sp-light', paperTheme === 'light');
          shell.classList.toggle('sp-dark', paperTheme === 'dark');
          if (titleInput) titleInput.value = reloaded.title || 'Untitled Page';
          const sel = host.querySelector('#nbPaperStyle');
          if (sel) sel.value = paperStyle;
          const thBtn = host.querySelector('#nbBtnTheme');
          if (thBtn) thBtn.textContent = paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark';
          renderSwatches();
          if (strokes.length) fitAllInk();
          else scheduleRender();
        }
      }
      renderSectionsList();
      renderPagesList();
      showToast?.(`Imported ${count} notebook page(s)!`, 'success');
    } catch {
      showToast?.('Invalid notebook JSON file.', 'error');
    } finally {
      e.target.value = '';
    }
  });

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

  host.querySelector('#nbBtnPalm')?.addEventListener('click', (e) => {
    palmReject = !palmReject;
    saveStylusPrefs({ palmReject });
    e.currentTarget.classList.toggle('active', palmReject);
    e.currentTarget.textContent = palmReject ? '✍️ Stylus' : '👆 Touch';
  });

  host.querySelector('#nbPaperStyle')?.addEventListener('change', (e) => {
    paperStyle = e.target.value;
    saveStylusPrefs({ paperStyle });
    persistCurrentPageDebounced();
    scheduleRender();
  });

  host.querySelector('#nbBtnTheme')?.addEventListener('click', (e) => {
    paperTheme = paperTheme === 'light' ? 'dark' : 'light';
    saveStylusPrefs({ paperTheme });
    shell.classList.toggle('sp-light', paperTheme === 'light');
    shell.classList.toggle('sp-dark', paperTheme === 'dark');
    e.currentTarget.textContent = paperTheme === 'light' ? '☀️ Paper' : '🌙 Dark';
    renderSwatches();
    persistCurrentPageDebounced();
    scheduleRender();
  });

  host.querySelector('#nbBtnUndo')?.addEventListener('click', doUndo);
  host.querySelector('#nbBtnRedo')?.addEventListener('click', doRedo);
  host.querySelector('#nbBtnFit')?.addEventListener('click', fitAllInk);
  host.querySelector('#nbBtnClear')?.addEventListener('click', () => {
    if (!strokes.length) return;
    if (!window.confirm(`Clear all strokes on "${activePage?.title}"? (You can still Undo.)`)) return;
    pushUndoSnapshot(strokes.slice());
    strokes = [];
    persistCurrentPageDebounced();
    scheduleRender();
  });

  host.querySelector('#nbZoomIn')?.addEventListener('click', () => {
    zoom = Math.min(6, zoom * 1.25);
    scheduleRender();
  });
  host.querySelector('#nbZoomOut')?.addEventListener('click', () => {
    zoom = Math.max(0.15, zoom / 1.25);
    scheduleRender();
  });
  host.querySelector('#nbZoomReset')?.addEventListener('click', () => {
    zoom = 1;
    scheduleRender();
  });

  host.querySelector('#nbBtnExportPng')?.addEventListener('click', downloadPng);
  host.querySelector('#nbBtnCopyPng')?.addEventListener('click', copyPng);

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);
  canvas.addEventListener('lostpointercapture', finishPointer);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(wrap);
  }
  window.addEventListener('resize', resizeCanvas);

  activeCleanup = () => {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (resizeObserver) resizeObserver.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onWindowBlur);
  };

  renderSwatches();
  renderSectionsList();
  renderPagesList();
  setTool('pen');
  resizeCanvas();
  if (strokes.length) fitAllInk();
}
