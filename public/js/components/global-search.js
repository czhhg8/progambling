// Global Search Command Palette (Ctrl+K / Cmd+K) across Modules, Physics, Exams, Formulas, Definitions & Diagrams
import { ALL_MODULES, escapeHtml } from './curriculum-view.js';
import { ALL_EXAMS } from './exam-view.js';
import { FORMULA_CARDS } from './formula-sheet-view.js';
import { ALL_PHYSICS_MODULES, ALL_PHYSICS_TESTS } from './physics-view.js';
import { PHYSICS_FORMULA_SHEET, PHYSICS_DEFINITION_CARDS } from '../data/physics-practice.js';
import { MODULE_GLOSSARY } from '../data/module-glossary.js';
import { QUANT_BRAINTEASERS } from '../data/quant-brainteasers.js';
import { getMathDiagramsForModule, getPhysicsDiagramsForTopic } from './svg-diagrams.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

const PILLAR_LABELS = {
  h2math: 'H2 Math',
  h2fm: 'H2 FM',
  h3math: 'H3 Math',
  olympiad: 'Olympiad',
  math: 'NUS Math',
  finance: 'NUS QF',
  computing: 'Computing',
  physics: 'H2 Physics'
};

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'module', label: 'Topics & Modules' },
  { id: 'exam', label: 'Exams & Tests' },
  { id: 'formula', label: 'Formulas' },
  { id: 'definition', label: 'Definitions' },
  { id: 'diagram', label: 'Diagrams' },
  { id: 'brainteaser', label: 'Brainteasers' }
];

let _searchIndex = null;
let _openState = {
  isOpen: false,
  query: '',
  category: 'all',
  activeIdx: 0,
  results: [],
  state: null,
  onSelect: null
};

function buildSearchIndex() {
  if (_searchIndex) return _searchIndex;
  const items = [];

  // 1. 54 Quant Academy Modules
  for (const m of ALL_MODULES) {
    const secTitles = (m.sections || []).map((s) => s.title || '').join(' ');
    const glossary = (MODULE_GLOSSARY[m.id] || [])
      .map((g) => `${g.symbol || ''} ${g.name || ''} ${g.meaning || ''}`)
      .join(' ');
    items.push({
      id: `mod:${m.id}`,
      category: 'module',
      badge: m.code,
      pillar: m.pillar,
      pillarLabel: PILLAR_LABELS[m.pillar] || m.pillar,
      title: m.title,
      subtitle: m.subtitle || `${PILLAR_LABELS[m.pillar] || m.pillar} Module`,
      searchText: `${m.code} ${m.title} ${m.subtitle || ''} ${PILLAR_LABELS[m.pillar] || ''} ${secTitles} ${glossary}`.toLowerCase(),
      titleLower: `${m.code} ${m.title}`.toLowerCase(),
      jumpTarget: { type: 'module', moduleId: m.id }
    });

    // Math diagrams for this module
    const diags = getMathDiagramsForModule(m.id);
    for (let i = 0; i < diags.length; i++) {
      const d = diags[i];
      items.push({
        id: `diag-m:${m.id}:${i}`,
        category: 'diagram',
        badge: `${m.code} SVG`,
        pillar: m.pillar,
        pillarLabel: 'Diagram',
        title: d.title,
        subtitle: d.caption || `${m.code} — ${m.title}`,
        searchText: `${d.title} ${d.caption || ''} ${m.code} ${m.title} diagram graph plot`.toLowerCase(),
        titleLower: d.title.toLowerCase(),
        jumpTarget: { type: 'module', moduleId: m.id }
      });
    }
  }

  // 2. 20 H2 Physics Topics
  for (const p of ALL_PHYSICS_MODULES) {
    const secTitles = (p.sections || []).map((s) => s.title || '').join(' ');
    items.push({
      id: `phys:${p.id}`,
      category: 'module',
      badge: p.code,
      pillar: 'physics',
      pillarLabel: 'H2 Physics',
      title: p.title,
      subtitle: p.sectionTitle || 'H2 Physics 9478 Topic',
      searchText: `${p.code} ${p.title} ${p.sectionTitle || ''} h2 physics 9478 ${secTitles}`.toLowerCase(),
      titleLower: `${p.code} ${p.title}`.toLowerCase(),
      jumpTarget: { type: 'phys-topic', topicId: p.id }
    });

    const diags = getPhysicsDiagramsForTopic(p.id);
    for (let i = 0; i < diags.length; i++) {
      const d = diags[i];
      items.push({
        id: `diag-p:${p.id}:${i}`,
        category: 'diagram',
        badge: `${p.code} SVG`,
        pillar: 'physics',
        pillarLabel: 'Diagram',
        title: d.title,
        subtitle: d.caption || `${p.code} — ${p.title}`,
        searchText: `${d.title} ${d.caption || ''} ${p.code} ${p.title} physics diagram graph`.toLowerCase(),
        titleLower: d.title.toLowerCase(),
        jumpTarget: { type: 'phys-topic', topicId: p.id }
      });
    }
  }

  // 3. 128 Quant / A-Level / Olympiad Exams
  for (const [examId, ex] of Object.entries(ALL_EXAMS)) {
    const pillar = ex.pillar || 'math';
    items.push({
      id: `exam:${examId}`,
      category: 'exam',
      badge: ex.code,
      pillar,
      pillarLabel: PILLAR_LABELS[pillar] || pillar,
      title: ex.title,
      subtitle: `${ex.totalMarks || 0} marks · ${ex.durationMins || 120} min · ${(ex.questions || []).length} Qs`,
      searchText: `${ex.code} ${ex.title} ${PILLAR_LABELS[pillar] || ''} exam paper test`.toLowerCase(),
      titleLower: `${ex.code} ${ex.title}`.toLowerCase(),
      jumpTarget: { type: 'exam', examId, pillar }
    });
  }

  // 4. 12 H2 Physics Papers & Section Tests
  for (const [testId, t] of Object.entries(ALL_PHYSICS_TESTS)) {
    items.push({
      id: `phystest:${testId}`,
      category: 'exam',
      badge: t.code,
      pillar: 'physics',
      pillarLabel: 'H2 Physics',
      title: t.title,
      subtitle: `${t.totalMarks || 0} marks · ${t.durationMins || 60} min · ${(t.questions || []).length} Qs`,
      searchText: `${t.code} ${t.title} h2 physics 9478 paper test mcq structured`.toLowerCase(),
      titleLower: `${t.code} ${t.title}`.toLowerCase(),
      jumpTarget: { type: t.testKind === 'mcq' ? 'phys-mcq' : 'phys-test', testId }
    });
  }

  // 5. Quant Formula Cards
  for (const fc of FORMULA_CARDS) {
    items.push({
      id: `fc:${fc.id}`,
      category: 'formula',
      badge: fc.code,
      pillar: fc.pillar,
      pillarLabel: PILLAR_LABELS[fc.pillar] || fc.pillar,
      title: fc.title,
      subtitle: fc.front.replace(/\$/g, '').slice(0, 110),
      searchText: `${fc.code} ${fc.title} ${fc.front} ${fc.back} formula card`.toLowerCase(),
      titleLower: `${fc.code} ${fc.title}`.toLowerCase(),
      jumpTarget: { type: 'formula', query: fc.title, pillar: fc.pillar }
    });
  }

  // 6. H2 Physics Formula Sheet
  for (let i = 0; i < PHYSICS_FORMULA_SHEET.length; i++) {
    const f = PHYSICS_FORMULA_SHEET[i];
    items.push({
      id: `pform:${i}`,
      category: 'formula',
      badge: f.topic || '9478',
      pillar: 'physics',
      pillarLabel: 'H2 Physics',
      title: f.name,
      subtitle: f.notes || f.section || 'H2 Physics Formula',
      searchText: `${f.name} ${f.formula || ''} ${f.notes || ''} ${f.topic || ''} ${f.section || ''} physics formula`.toLowerCase(),
      titleLower: f.name.toLowerCase(),
      jumpTarget: { type: 'phys-formula', section: f.section || 'all' }
    });
  }

  // 7. H2 Physics Definitions
  for (let i = 0; i < PHYSICS_DEFINITION_CARDS.length; i++) {
    const d = PHYSICS_DEFINITION_CARDS[i];
    items.push({
      id: `pdef:${i}`,
      category: 'definition',
      badge: d.topic || '9478 Def',
      pillar: 'physics',
      pillarLabel: 'Definition',
      title: d.term,
      subtitle: (d.definition || '').replace(/\$/g, '').slice(0, 115),
      searchText: `${d.term} ${d.definition || ''} ${d.topic || ''} definition physics`.toLowerCase(),
      titleLower: d.term.toLowerCase(),
      jumpTarget: { type: 'phys-definitions', defIdx: i }
    });
  }

  // 8. Quant Brainteasers & Game Theory Gym
  for (const bt of QUANT_BRAINTEASERS) {
    items.push({
      id: `bt:${bt.id}`,
      category: 'brainteaser',
      badge: bt.code,
      pillar: 'finance',
      pillarLabel: bt.difficulty,
      title: bt.title,
      subtitle: `${bt.categoryLabel} · Quant Brainteaser`,
      searchText: `${bt.code} ${bt.title} ${bt.categoryLabel} ${bt.question} brainteaser game theory quant interview`.toLowerCase(),
      titleLower: `${bt.code} ${bt.title}`.toLowerCase(),
      jumpTarget: { type: 'brainteaser', btId: bt.id }
    });
  }

  _searchIndex = items;
  return items;
}

export function queryGlobalSearch(rawQuery, category = 'all', limit = 30, state = null) {
  const rawIndex = buildSearchIndex();
  const index = state ? rawIndex.filter((it) => isPillarEnabled(state, it.pillar)) : rawIndex;
  const q = String(rawQuery || '').trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  if (!tokens.length) {
    const filtered = category === 'all' ? index : index.filter((it) => it.category === category);
    // Show a balanced starter set when query is empty
    return filtered.slice(0, limit);
  }

  const scored = [];
  for (const item of index) {
    if (category !== 'all' && item.category !== category) continue;
    let allMatch = true;
    for (const tok of tokens) {
      if (!item.searchText.includes(tok)) {
        allMatch = false;
        break;
      }
    }
    if (!allMatch) continue;

    let score = 10;
    if (item.titleLower.startsWith(q)) score += 60;
    else if (item.titleLower.includes(q)) score += 35;
    if (item.badge.toLowerCase().includes(q)) score += 30;
    if (item.category === 'module') score += 8;
    else if (item.category === 'exam') score += 5;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}

function ensureModalEl() {
  let backdrop = document.getElementById('globalSearchModal');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'globalSearchModal';
  backdrop.className = 'modal-backdrop gs-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Global Search');
  backdrop.innerHTML = `
    <div class="gs-card">
      <div class="gs-input-row">
        <span class="gs-icon" aria-hidden="true">🔍</span>
        <input
          type="search"
          id="gsSearchInput"
          class="gs-input"
          placeholder="Search topics, exams, formulas, definitions, diagrams..."
          autocomplete="off"
        />
        <kbd class="gs-kbd">ESC</kbd>
        <button class="btn-icon-close" id="gsCloseBtn" type="button" aria-label="Close global search">×</button>
      </div>
      <div class="gs-cat-bar" id="gsCatBar"></div>
      <div class="gs-results" id="gsResults"></div>
      <div class="gs-footer">
        <span><kbd class="gs-kbd">↑</kbd> <kbd class="gs-kbd">↓</kbd> navigate · <kbd class="gs-kbd">Enter</kbd> open · <kbd class="gs-kbd">Esc</kbd> close</span>
        <span id="gsResultCount" class="mono"></span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeGlobalSearch();
  });
  backdrop.querySelector('#gsCloseBtn')?.addEventListener('click', closeGlobalSearch);

  const inp = backdrop.querySelector('#gsSearchInput');
  inp?.addEventListener('input', (e) => {
    _openState.query = e.target.value;
    _openState.activeIdx = 0;
    renderResults();
  });

  inp?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (_openState.results.length) {
        _openState.activeIdx = (_openState.activeIdx + 1) % _openState.results.length;
        renderResults();
        scrollActiveIntoView();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (_openState.results.length) {
        _openState.activeIdx = (_openState.activeIdx - 1 + _openState.results.length) % _openState.results.length;
        renderResults();
        scrollActiveIntoView();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = _openState.results[_openState.activeIdx];
      if (picked) selectResult(picked);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeGlobalSearch();
    }
  });

  return backdrop;
}

function scrollActiveIntoView() {
  const activeEl = document.querySelector('#gsResults .gs-item.active');
  activeEl?.scrollIntoView({ block: 'nearest' });
}

function selectResult(item) {
  const cb = _openState.onSelect;
  closeGlobalSearch();
  if (cb && item?.jumpTarget) {
    cb(item.jumpTarget);
  }
}

function renderResults() {
  const catBar = document.getElementById('gsCatBar');
  const listEl = document.getElementById('gsResults');
  const countEl = document.getElementById('gsResultCount');
  if (!catBar || !listEl) return;

  const enabledIndex = _openState.state
    ? buildSearchIndex().filter((it) => isPillarEnabled(_openState.state, it.pillar))
    : buildSearchIndex();
  const presentCats = new Set(enabledIndex.map((it) => it.category));
  const visibleCats = CATEGORIES.filter((c) => c.id === 'all' || presentCats.has(c.id));
  if (!visibleCats.some((c) => c.id === _openState.category)) {
    _openState.category = 'all';
  }

  catBar.innerHTML = visibleCats.map(
    (c) =>
      `<button class="pill ${_openState.category === c.id ? 'active' : ''}" data-gs-cat="${c.id}" type="button">${escapeHtml(c.label)}</button>`
  ).join('');

  catBar.querySelectorAll('[data-gs-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      _openState.category = btn.dataset.gsCat;
      _openState.activeIdx = 0;
      renderResults();
      document.getElementById('gsSearchInput')?.focus();
    });
  });

  const results = queryGlobalSearch(_openState.query, _openState.category, 32, _openState.state);
  _openState.results = results;
  if (_openState.activeIdx >= results.length) _openState.activeIdx = 0;

  if (countEl) {
    countEl.textContent = `${results.length}${results.length === 32 ? '+' : ''} match${results.length === 1 ? '' : 'es'}`;
  }

  if (!results.length) {
    listEl.innerHTML = `
      <div class="gs-empty">
        No results for <strong>“${escapeHtml(_openState.query)}”</strong>. Try another topic code, theorem, formula, or exam name.
      </div>
    `;
    return;
  }

  const catIcon = {
    module: '📘',
    exam: '📝',
    formula: '🃏',
    definition: '📖',
    diagram: '📊',
    brainteaser: '🎰'
  };

  listEl.innerHTML = results
    .map((item, idx) => {
      const tagCls = item.pillar ? `pillar-${item.pillar}` : 'pillar-math';
      return `
        <button class="gs-item ${idx === _openState.activeIdx ? 'active' : ''}" data-gs-idx="${idx}" type="button">
          <span class="gs-item-icon" aria-hidden="true">${catIcon[item.category] || '🔎'}</span>
          <div class="gs-item-main">
            <div class="gs-item-title-row">
              <span class="gs-badge mono">${escapeHtml(item.badge)}</span>
              <span class="gs-item-title">${escapeHtml(item.title)}</span>
            </div>
            <div class="gs-item-sub">${escapeHtml(item.subtitle)}</div>
          </div>
          <span class="pillar-tag ${tagCls}">${escapeHtml(item.pillarLabel)}</span>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-gs-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = _openState.results[Number(btn.dataset.gsIdx)];
      if (picked) selectResult(picked);
    });
    btn.addEventListener('mouseenter', () => {
      const nextIdx = Number(btn.dataset.gsIdx);
      if (Number.isInteger(nextIdx) && nextIdx !== _openState.activeIdx) {
        _openState.activeIdx = nextIdx;
        listEl.querySelectorAll('.gs-item').forEach((el, i) => el.classList.toggle('active', i === nextIdx));
      }
    });
  });
}

export function openGlobalSearch({ state = null, onSelect, initialQuery = '' } = {}) {
  const modal = ensureModalEl();
  _openState.isOpen = true;
  _openState.state = state;
  _openState.onSelect = onSelect || null;
  if (initialQuery) _openState.query = initialQuery;
  _openState.activeIdx = 0;
  modal.classList.add('open');
  const inp = document.getElementById('gsSearchInput');
  if (inp) {
    inp.value = _openState.query;
    setTimeout(() => {
      inp.focus();
      inp.select();
    }, 10);
  }
  renderResults();
}

export function closeGlobalSearch() {
  const modal = document.getElementById('globalSearchModal');
  if (modal) modal.classList.remove('open');
  _openState.isOpen = false;
}

export function isGlobalSearchOpen() {
  return _openState.isOpen;
}
