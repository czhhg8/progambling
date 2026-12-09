// Academy Curriculum Explorer & Lesson Reader View
import { MATH_MODULES } from '../data/curriculum-math.js';
import { FINANCE_MODULES } from '../data/curriculum-finance.js';
import { COMPUTING_MODULES } from '../data/curriculum-computing.js';
import {
  H2_MATH_MODULES,
  H2_FM_MODULES,
  H3_MATH_MODULES,
  ALL_ALEVEL_MODULES
} from '../data/curriculum-alevel.js';
import { OLYMPIAD_MODULES } from '../data/curriculum-olympiad.js';
import { MODULE_TRY_EXAMPLES as NUS_TRY_EXAMPLES } from '../data/module-examples.js';
import { ALEVEL_TRY_EXAMPLES } from '../data/module-examples-alevel.js';
import { OLYMPIAD_TRY_EXAMPLES } from '../data/module-examples-olympiad.js';
import { MODULE_GLOSSARY } from '../data/module-glossary.js';
import { mountMathLab } from './math-labs.js';

const MODULE_TRY_EXAMPLES = { ...NUS_TRY_EXAMPLES, ...ALEVEL_TRY_EXAMPLES, ...OLYMPIAD_TRY_EXAMPLES };

const getNusLevel = (code) => {
  const m = String(code || '').match(/(\d)\d{3}/);
  return m ? Number(m[1]) : 9;
};

const NUS_MODULES_SORTED = [...MATH_MODULES, ...FINANCE_MODULES, ...COMPUTING_MODULES].sort(
  (a, b) => getNusLevel(a.code) - getNusLevel(b.code)
);

export const ALL_MODULES = [
  ...H2_MATH_MODULES,
  ...H2_FM_MODULES,
  ...H3_MATH_MODULES,
  ...OLYMPIAD_MODULES,
  ...NUS_MODULES_SORTED
];

const PILLAR_NAMES = {
  h2math: 'H2 Math',
  h2fm: 'H2 FM',
  h3math: 'H3 Math',
  olympiad: 'Olympiad',
  math: 'NUS Math',
  finance: 'NUS QF',
  computing: 'Computing'
};

// Pre-sorted (longest code part first) lookup table for accurate prerequisite matching
const PREREQ_CANDIDATES = ALL_MODULES.flatMap((m) =>
  m.code.split('/').map((part) => {
    const clean = part.trim();
    const esc = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return {
      mod: m,
      len: clean.length,
      regex: new RegExp(`(^|[^A-Z0-9.])${esc}(?![0-9.])`, 'i')
    };
  })
).sort((a, b) => b.len - a.len);

function findPrereqModule(prereqText) {
  const txt = String(prereqText || '');
  const hit = PREREQ_CANDIDATES.find((c) => c.regex.test(txt));
  return hit ? hit.mod : null;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatRichText(text) {
  if (!text) return '';
  const escBasic = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // 1. Extract fenced code blocks
  const codeBlocks = [];
  let safe = String(text).replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre class="code-block"><code class="lang-${lang || 'text'}">${escBasic(code)}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // 2. Extract inline code spans before math so $ inside code doesn't interfere
  const inlineCodes = [];
  safe = safe.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = inlineCodes.length;
    inlineCodes.push(`<code class="inline-code">${escBasic(code)}</code>`);
    return `@@INLINECODE_${idx}@@`;
  });

  // 3. Extract LaTeX math spans so markdown bold/italic (*) and <br/> never shatter KaTeX
  const mathSpans = [];
  const stashMath = (m) => {
    const idx = mathSpans.length;
    mathSpans.push(escBasic(m));
    return `@@MATH_${idx}@@`;
  };
  safe = safe.replace(/\$\$[\s\S]+?\$\$/g, stashMath);
  safe = safe.replace(/\\\[[\s\S]+?\\\]/g, stashMath);
  safe = safe.replace(/\\\([\s\S]+?\\\)/g, stashMath);
  safe = safe.replace(/(?<!\\)\$(?!\$)([^\n$]+?)(?<!\\)\$/g, stashMath);

  // 4. Escape HTML on remaining prose
  safe = escBasic(safe);

  // 5. Bold & italic on prose only
  safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // 6. Paragraphs & bullet lists
  const blocks = safe.split(/\n\n+/);
  const html = blocks
    .map((blk) => {
      const lines = blk.split('\n');
      if (lines.every((l) => /^(\s*[-•]\s+|\s*\d+\.\s+)/.test(l.trim()) || l.trim() === '')) {
        const isOrdered = /^\s*\d+\./.test(lines[0].trim());
        const items = lines
          .filter((l) => l.trim())
          .map((l) => `<li>${l.trim().replace(/^([-•]|\d+\.)\s+/, '')}</li>`)
          .join('');
        return isOrdered ? `<ol class="lesson-list">${items}</ol>` : `<ul class="lesson-list">${items}</ul>`;
      }
      if (blk.trim().startsWith('@@CODEBLOCK_')) return blk.trim();
      return `<p>${blk.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');

  // 7. Restore placeholders
  return html
    .replace(/@@MATH_(\d+)@@/g, (_, i) => mathSpans[Number(i)])
    .replace(/@@INLINECODE_(\d+)@@/g, (_, i) => inlineCodes[Number(i)])
    .replace(/@@CODEBLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)]);
}

export function renderMathInElementSafe(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  } catch (_) {
    // Graceful fallback if KaTeX unavailable offline
  }
}

let savedSidebarScrollTop = 0;

function matchesAcademyModule(m, activePillar, search) {
  if (activePillar !== 'all' && m.pillar !== activePillar) return false;
  if (search) {
    const secText = (m.sections || []).map((s) => s.heading).join(' ');
    const glosText = (MODULE_GLOSSARY[m.id] || []).map((g) => `${g.symbol} ${g.meaning}`).join(' ');
    const hay = `${m.code} ${m.title} ${m.subtitle} ${m.summary} ${secText} ${glosText}`.toLowerCase();
    if (!hay.includes(search)) return false;
  }
  return true;
}

function renderModuleListHtml(filtered, activeModId, completed) {
  return (
    filtered
      .map(
        (m) => `
      <button class="module-item ${m.id === activeModId ? 'active' : ''} ${completed[m.id] ? 'done' : ''}" data-mod-id="${m.id}">
        <div class="module-item-top">
          <span class="mod-code pillar-${m.pillar}">${m.code}</span>
          <span class="mod-meta">${m.difficulty} · ${m.readMinutes}m</span>
          ${completed[m.id] ? '<span class="check-badge">✓</span>' : ''}
        </div>
        <div class="module-item-title">${m.title}</div>
      </button>`
      )
      .join('') || '<div class="empty-note">No modules match your filter.</div>'
  );
}

export function renderCurriculumView(container, state, callbacks) {
  const prevList = container.querySelector('.module-list');
  if (prevList) savedSidebarScrollTop = prevList.scrollTop;

  const activePillar = state.academyFilter || 'all';
  const search = (state.academySearch || '').toLowerCase().trim();
  const completed = state.completedModules || {};

  const filtered = ALL_MODULES.filter((m) => matchesAcademyModule(m, activePillar, search));

  const activeMod =
    ALL_MODULES.find((m) => m.id === state.selectedModuleId) ||
    filtered[0] ||
    ALL_MODULES[0];

  const isTopicExamPillar = ['h2math', 'h2fm', 'h3math', 'olympiad'].includes(activeMod.pillar);

  const computeProgress = () => {
    const totalDone = ALL_MODULES.filter((m) => completed[m.id]).length;
    const totalPct = Math.round((totalDone / ALL_MODULES.length) * 100);
    if (activePillar !== 'all') {
      const pillarMods = ALL_MODULES.filter((m) => m.pillar === activePillar);
      const pDone = pillarMods.filter((m) => completed[m.id]).length;
      const pPct = pillarMods.length ? Math.round((pDone / pillarMods.length) * 100) : 0;
      return {
        label: `${PILLAR_NAMES[activePillar] || activePillar} Mastery`,
        text: `${pDone} / ${pillarMods.length} (${pPct}%) · All ${totalDone}/${ALL_MODULES.length}`,
        pct: pPct
      };
    }
    return {
      label: 'Quant Mastery',
      text: `${totalDone} / ${ALL_MODULES.length} (${totalPct}%)`,
      pct: totalPct
    };
  };

  const prog = computeProgress();

  // Build quick jump TOC chips for active module
  const tocChips = [];
  if (activeMod.eli5) tocChips.push({ href: '#sec-eli5', label: '🧒 Intuition' });
  if (MODULE_GLOSSARY[activeMod.id]?.length) tocChips.push({ href: '#sec-glossary', label: '📖 Symbols' });
  activeMod.sections.forEach((sec, i) => {
    const shortTitle = sec.heading.replace(/^\d+\.\s*/, '').slice(0, 26);
    tocChips.push({ href: `#sec-topic-${i}`, label: `${i + 1}. ${shortTitle}${sec.heading.length > 28 ? '…' : ''}` });
  });
  if (MODULE_TRY_EXAMPLES[activeMod.id]?.length) tocChips.push({ href: '#sec-tryit', label: '✏️ Try-It' });
  if (activeMod.pitfalls?.length) tocChips.push({ href: '#sec-pitfalls', label: '⚠️ Pitfalls' });
  tocChips.push({ href: '#sec-notes', label: '📝 Notes' });

  container.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="progress-card">
          <div class="progress-row">
            <span class="label-caps" id="academyProgressLabel">${prog.label}</span>
            <strong class="mono" id="academyProgressText">${prog.text}</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" id="academyProgressFill" style="width:${prog.pct}%"></div>
          </div>
          <div class="pillar-pills">
            <button class="pill ${activePillar === 'all' ? 'active' : ''}" data-pillar="all">All (${ALL_MODULES.length})</button>
            <button class="pill ${activePillar === 'h2math' ? 'active' : ''}" data-pillar="h2math">H2 Math (${H2_MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'h2fm' ? 'active' : ''}" data-pillar="h2fm">H2 FM (${H2_FM_MODULES.length})</button>
            <button class="pill ${activePillar === 'h3math' ? 'active' : ''}" data-pillar="h3math">H3 Math (${H3_MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'olympiad' ? 'active' : ''}" data-pillar="olympiad">Olympiad (${OLYMPIAD_MODULES.length})</button>
            <button class="pill ${activePillar === 'math' ? 'active' : ''}" data-pillar="math">NUS Math (${MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'finance' ? 'active' : ''}" data-pillar="finance">NUS QF (${FINANCE_MODULES.length})</button>
            <button class="pill ${activePillar === 'computing' ? 'active' : ''}" data-pillar="computing">Computing (${COMPUTING_MODULES.length})</button>
          </div>
          <input type="search" id="academySearchInput" class="input-dark" placeholder="Search topic, symbol, MA1100, 9758, Maclaurin, CRT..." value="${escapeHtml(state.academySearch || '')}" />
        </div>

        <div class="module-list" id="academyModuleList">
          ${renderModuleListHtml(filtered, activeMod.id, completed)}
        </div>
      </aside>

      <article class="lesson-pane" id="lessonPane">
        <div class="lesson-hero">
          <div class="lesson-hero-top">
            <span class="pillar-tag pillar-${activeMod.pillar}">${activeMod.pillarLabel} · ${activeMod.code}</span>
            ${activeMod.requirementSlot ? `<span class="difficulty-tag">${activeMod.requirementSlot}</span>` : `<span class="difficulty-tag">${activeMod.difficulty}</span>`}
            <span class="muted">${activeMod.sections.length} syllabus topics · ${activeMod.readMinutes} min</span>
          </div>
          <h2><span class="title-course-code">${activeMod.code}</span> ${activeMod.title}</h2>
          <p class="lesson-subtitle">${activeMod.subtitle}</p>
          <p class="lesson-summary">${activeMod.summary}</p>
          <div class="lesson-prereqs">
            <span class="muted">Prerequisites:</span>
            ${activeMod.prerequisites
              .map((p) => {
                const match = findPrereqModule(p);
                return match
                  ? `<button type="button" class="prereq-chip prereq-link" data-nav-mod="${match.id}" title="Jump to ${match.code}">${p} →</button>`
                  : `<span class="prereq-chip">${p}</span>`;
              })
              .join('')}
          </div>
          <div class="lesson-actions">
            <button class="btn ${completed[activeMod.id] ? 'btn-success' : 'btn-primary'}" id="btnToggleComplete">
              ${completed[activeMod.id] ? '✓ Module Completed' : 'Mark Module Complete'}
            </button>
            <button class="btn btn-outline" id="btnJumpQuiz">Practice Quizzes →</button>
            <button class="btn btn-outline" id="btnJumpExam">${isTopicExamPillar ? '📝 Sit 50-Mark Topic Exam →' : '📝 Sit 100-Mark Final →'}</button>
          </div>
        </div>

        <nav class="lesson-toc" id="lessonToc" aria-label="Jump to section">
          <span class="muted" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em">Jump:</span>
          ${tocChips.map((c) => `<a class="toc-chip" href="${c.href}">${escapeHtml(c.label)}</a>`).join('')}
        </nav>

        ${activeMod.labId ? `<div id="embeddedLabHost" class="embedded-lab-host"></div>` : ''}

        ${
          activeMod.eli5
            ? `<section class="eli5-card" id="sec-eli5">
                <div class="eli5-head">
                  <span class="eli5-badge">🧒 Explain Like I'm 5 — Intuition First</span>
                  <span class="muted">Plain-English big picture before the formal notation below</span>
                </div>
                <div class="lesson-prose">${formatRichText(activeMod.eli5)}</div>
              </section>`
            : ''
        }

        ${
          MODULE_GLOSSARY[activeMod.id]?.length
            ? `<details class="glossary-card" id="sec-glossary" open>
                <summary class="glossary-head">
                  <span class="glossary-badge">📖 New Symbols &amp; Terms Introduced Here (${MODULE_GLOSSARY[activeMod.id].length})</span>
                  <span class="muted">Follows H2 Math → H2 FM → H3 Math → NUS progression (prior symbols omitted)</span>
                </summary>
                <div class="glossary-grid">
                  ${MODULE_GLOSSARY[activeMod.id]
                    .map(
                      (item) => `
                    <div class="glossary-row">
                      <div class="glossary-sym">${formatRichText(item.symbol)}</div>
                      <div class="glossary-def">${formatRichText(item.meaning)}</div>
                    </div>`
                    )
                    .join('')}
                </div>
              </details>`
            : ''
        }

        <div class="lesson-sections">
          ${activeMod.sections
            .map(
              (sec, secIdx) => `
            <section class="lesson-section" id="sec-topic-${secIdx}">
              <h3>${sec.heading}</h3>
              <div class="lesson-prose">${formatRichText(sec.body)}</div>
              ${
                sec.keyTakeaway
                  ? `<div class="callout-tip"><strong>Quant Desk Insight:</strong> ${formatRichText(sec.keyTakeaway)}</div>`
                  : ''
              }
              ${
                sec.example
                  ? `<div class="worked-example">
                      <div class="example-title">📐 ${sec.example.title}</div>
                      <div class="example-problem"><strong>Problem:</strong> ${formatRichText(sec.example.problem)}</div>
                      <details class="example-solution" open>
                        <summary>Worked Derivation</summary>
                        <div class="lesson-prose">${formatRichText(sec.example.solution)}</div>
                      </details>
                    </div>`
                  : ''
              }
            </section>`
            )
            .join('')}
        </div>

        ${
          MODULE_TRY_EXAMPLES[activeMod.id]?.length
            ? `<section class="try-examples-box" id="sec-tryit">
                <div class="try-examples-head">
                  <h4>✏️ Quick Try-It Examples (${activeMod.code})</h4>
                  <span class="muted">Work these out on paper while reading, then reveal the solution</span>
                </div>
                <div class="try-examples-grid">
                  ${MODULE_TRY_EXAMPLES[activeMod.id]
                    .map(
                      (ex, exIdx) => `
                    <div class="try-card">
                      <div class="try-card-head">
                        <div class="example-title">${ex.title}</div>
                        <div class="try-card-btns">
                          <button type="button" class="btn btn-xs btn-primary" data-stylus-try-idx="${exIdx}">✏️ Stylus</button>
                          <button type="button" class="btn btn-xs btn-outline" data-copy-try-idx="${exIdx}">📋 Copy for Free AI</button>
                        </div>
                      </div>
                      <div class="lesson-prose">${formatRichText(ex.problem)}</div>
                      ${(() => {
                        const hwKey = `try-${activeMod.id}-${exIdx}`;
                        const hw = state.handwrittenAnswers?.[hwKey];
                        if (!hw?.imageDataUrl) return '';
                        return `
                          <div class="hw-attached-card">
                            <div class="hw-attached-head">
                              <span class="hw-attached-badge">✍️ Attached Handwritten Working</span>
                              <div class="hw-attached-actions">
                                <button type="button" class="btn btn-xs btn-outline" data-stylus-try-idx="${exIdx}">✏️ Edit</button>
                                <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${hwKey}">📋 Copy Image</button>
                                <a class="btn btn-xs btn-ghost" href="${hw.imageDataUrl}" download="${hwKey}.png">⬇ PNG</a>
                                <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${hwKey}" title="Remove handwritten answer">🗑</button>
                              </div>
                            </div>
                            <img src="${hw.imageDataUrl}" alt="My handwritten attempt" class="hw-preview-img" data-stylus-try-idx="${exIdx}" title="Click to keep writing" />
                          </div>`;
                      })()}
                      <details class="example-solution">
                        <summary>Show Step-by-Step Solution</summary>
                        <div class="lesson-prose try-sol">${formatRichText(ex.solution)}</div>
                      </details>
                    </div>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }

        ${
          activeMod.pitfalls?.length
            ? `<section class="pitfalls-card" id="sec-pitfalls">
                <h4>⚠️ Common Pitfalls & Exam Traps</h4>
                <ul>${activeMod.pitfalls.map((p) => `<li>${formatRichText(p)}</li>`).join('')}</ul>
              </section>`
            : ''
        }

        <section class="module-notes-card" id="sec-notes">
          <div class="notes-label-bar">
            <h4>📝 My Personal Notes (${activeMod.code})</h4>
            <span class="muted" id="moduleNoteStatus">Auto-saved locally</span>
          </div>
          <textarea id="moduleNotesInput" class="input-dark" rows="3" placeholder="Jot down key proof tricks, lecture reminders, or formulas for ${activeMod.code}...">${escapeHtml((state.moduleNotes || {})[activeMod.id] || '')}</textarea>
        </section>

        <div class="lesson-footer-nav">
          ${(() => {
            const idx = ALL_MODULES.findIndex((m) => m.id === activeMod.id);
            const prev = idx > 0 ? ALL_MODULES[idx - 1] : null;
            const next = idx < ALL_MODULES.length - 1 ? ALL_MODULES[idx + 1] : null;
            return `
              ${prev ? `<button class="btn btn-ghost" data-nav-mod="${prev.id}">← ${prev.code}: ${prev.title}</button>` : '<span></span>'}
              <button type="button" class="btn btn-ghost" id="btnBackToTop">↑ Top</button>
              ${next ? `<button class="btn btn-primary" data-nav-mod="${next.id}">${next.code}: ${next.title} →</button>` : '<span></span>'}
            `;
          })()}
        </div>
      </article>
    </div>
  `;

  const moduleListEl = container.querySelector('#academyModuleList');
  if (moduleListEl) {
    moduleListEl.scrollTop = savedSidebarScrollTop;
    moduleListEl.addEventListener('scroll', () => {
      savedSidebarScrollTop = moduleListEl.scrollTop;
    });
  }

  const navigateToModule = (id, ensureVisibleInSidebar = false) => {
    const target = ALL_MODULES.find((m) => m.id === id);
    const patch = { selectedModuleId: id };
    if (ensureVisibleInSidebar && target) {
      if (state.academyFilter && state.academyFilter !== 'all' && target.pillar !== state.academyFilter) {
        patch.academyFilter = 'all';
      }
      if (state.academySearch && !matchesAcademyModule(target, patch.academyFilter || state.academyFilter || 'all', state.academySearch.toLowerCase().trim())) {
        patch.academySearch = '';
      }
    }
    callbacks.updateState(patch);
    requestAnimationFrame(() => {
      const pane = document.getElementById('lessonPane');
      if (pane) {
        const top = pane.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
      document.querySelector('#academyModuleList .module-item.active')?.scrollIntoView({ block: 'nearest' });
    });
  };

  const bindSidebarModuleClicks = (rootEl) => {
    rootEl?.querySelectorAll('[data-mod-id]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToModule(btn.dataset.modId, false));
    });
  };
  bindSidebarModuleClicks(moduleListEl);

  container.querySelectorAll('[data-nav-mod]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToModule(btn.dataset.navMod, true));
  });

  // Bind pillar filter pills
  container.querySelectorAll('.pill[data-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      savedSidebarScrollTop = 0;
      callbacks.updateState({ academyFilter: btn.dataset.pillar });
    });
  });

  // Live sidebar-only search (does NOT rebuild #lessonPane or reset KaTeX/Math Labs)
  const searchInput = container.querySelector('#academySearchInput');
  searchInput?.addEventListener('input', (e) => {
    const q = e.target.value;
    state.academySearch = q;
    if (!moduleListEl) return;
    const nextFiltered = ALL_MODULES.filter((m) =>
      matchesAcademyModule(m, state.academyFilter || 'all', q.toLowerCase().trim())
    );
    moduleListEl.innerHTML = renderModuleListHtml(nextFiltered, activeMod.id, state.completedModules || {});
    bindSidebarModuleClicks(moduleListEl);
    renderMathInElementSafe(moduleListEl);
  });

  // In-place toggle complete (preserves open <details>, scroll, and Math Labs)
  container.querySelector('#btnToggleComplete')?.addEventListener('click', (e) => {
    callbacks.toggleModuleComplete(activeMod.id, { skipRerender: true });
    const isDone = Boolean(state.completedModules[activeMod.id]);
    const btn = e.currentTarget;
    btn.className = `btn ${isDone ? 'btn-success' : 'btn-primary'}`;
    btn.textContent = isDone ? '✓ Module Completed' : 'Mark Module Complete';

    const sideItem = container.querySelector(`#academyModuleList .module-item[data-mod-id="${activeMod.id}"]`);
    if (sideItem) {
      sideItem.classList.toggle('done', isDone);
      const topRow = sideItem.querySelector('.module-item-top');
      const existingBadge = sideItem.querySelector('.check-badge');
      if (isDone && !existingBadge && topRow) {
        const span = document.createElement('span');
        span.className = 'check-badge';
        span.textContent = '✓';
        topRow.appendChild(span);
      } else if (!isDone && existingBadge) {
        existingBadge.remove();
      }
    }

    const nextProg = computeProgress();
    const lbl = container.querySelector('#academyProgressLabel');
    const txt = container.querySelector('#academyProgressText');
    const fill = container.querySelector('#academyProgressFill');
    if (lbl) lbl.textContent = nextProg.label;
    if (txt) txt.textContent = nextProg.text;
    if (fill) fill.style.width = `${nextProg.pct}%`;
  });

  container.querySelector('#btnJumpQuiz')?.addEventListener('click', () => {
    callbacks.openQuizForModule(activeMod);
  });

  container.querySelector('#btnJumpExam')?.addEventListener('click', () => {
    callbacks.openExamForModule(activeMod);
  });

  container.querySelector('#btnBackToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.querySelector('#moduleNotesInput')?.addEventListener('input', (e) => {
    callbacks.saveModuleNote(activeMod.id, e.target.value);
    const st = container.querySelector('#moduleNoteStatus');
    if (st) st.textContent = '✓ Saved';
  });

  container.querySelectorAll('[data-stylus-try-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.stylusTryIdx);
      const ex = (MODULE_TRY_EXAMPLES[activeMod.id] || [])[idx];
      if (!ex) return;
      callbacks.openScratchpadFor({
        key: `try-${activeMod.id}-${idx}`,
        title: `${activeMod.code} · Try-It: ${ex.title}`,
        prompt: ex.problem,
        attachMode: true
      });
    });
  });

  container.querySelectorAll('[data-hw-copy]').forEach((b) => {
    b.addEventListener('click', () => callbacks.copyHandwrittenImage(b.dataset.hwCopy));
  });
  container.querySelectorAll('[data-hw-del]').forEach((b) => {
    b.addEventListener('click', () => callbacks.removeHandwrittenAnswer(b.dataset.hwDel));
  });

  container.querySelectorAll('[data-copy-try-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ex = (MODULE_TRY_EXAMPLES[activeMod.id] || [])[Number(btn.dataset.copyTryIdx)];
      if (!ex) return;
      const isAL = ['h2math', 'h2fm', 'h3math', 'olympiad'].includes(activeMod.pillar);
      const role = activeMod.pillar === 'olympiad'
        ? 'rigorous International Mathematical Olympiad & SMO Coach'
        : isAL
          ? 'rigorous Singapore GCE A-Level H2/H3 Mathematics Examiner'
          : 'rigorous NUS Mathematics & Quantitative Finance Professor';
      const prompt = `You are a ${role}.\n\nCourse: [${isAL ? '' : 'NUS '}${activeMod.code}] ${activeMod.title}\nExample: ${ex.title}\n\nQuestion:\n${ex.problem}\n\nOfficial Solution (for verification):\n${ex.solution}\n\nMy Working / Question:\n(Paste your attempt or ask for a deeper explanation here!)`;
      try {
        await navigator.clipboard.writeText(prompt);
        callbacks.showToast?.('Copied! Paste into free ChatGPT, Gemini, or Claude.', 'success');
      } catch {
        window.prompt('Copy this prompt for free AI:', prompt);
      }
    });
  });

  if (activeMod.labId) {
    mountMathLab(container.querySelector('#embeddedLabHost'), activeMod.labId);
  }

  renderMathInElementSafe(container);
}
