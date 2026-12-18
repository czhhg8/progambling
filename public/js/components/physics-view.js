// "Physics is Easy" — Dedicated H2 Physics (SEAB 2027 Syllabus 9478) Academy, Practice, Tests & Data Sheet
import { PHYSICS_MODULES_PART1 } from '../data/physics-curriculum-part1.js';
import { PHYSICS_MODULES_PART2 } from '../data/physics-curriculum-part2.js';
import {
  PHYSICS_PRACTICE_QUESTIONS,
  PHYSICS_DATA_CONSTANTS,
  PHYSICS_FORMULA_SHEET,
  PHYSICS_DEFINITION_CARDS,
  PHYSICS_COMMAND_WORDS,
  PHYSICS_EXPLAIN_TEMPLATES
} from '../data/physics-practice.js';
import { PHYSICS_MCQ_PAPERS } from '../data/physics-tests-mcq.js';
import { PHYSICS_STRUCTURED_TESTS } from '../data/physics-tests-structured.js';
import {
  escapeHtml,
  formatRichText,
  isSafeImageDataUrl,
  renderMathInElementSafe,
  findBestSectionIndex,
  renderDiagramCard,
  renderActiveRecallBox,
  bindActiveRecallHandlers
} from './curriculum-view.js';
import { getPhysicsDiagramsForTopic } from './svg-diagrams.js';
import {
  getMultiLevelHints,
  normalizeHintLevel,
  nextHintLevel,
  getHintButtonLabel,
  renderMultiLevelHintsHtml,
  buildMarkingCheckpoints
} from '../data/hints-rubrics.js';
import { copyPromptWithToast } from './quiz-view.js';

export const ALL_PHYSICS_MODULES = [...PHYSICS_MODULES_PART1, ...PHYSICS_MODULES_PART2];

export const ALL_PHYSICS_TESTS = {};
for (const p of PHYSICS_MCQ_PAPERS) {
  ALL_PHYSICS_TESTS[p.id] = { ...p, testKind: 'mcq' };
}
for (const t of PHYSICS_STRUCTURED_TESTS) {
  ALL_PHYSICS_TESTS[t.id] = { ...t, testKind: 'structured' };
}

const SECTIONS = [
  { id: 'all', label: 'All' },
  { id: 'I', label: 'I. Foundations' },
  { id: 'II', label: 'II. Mechanics' },
  { id: 'III', label: 'III. Waves' },
  { id: 'IV', label: 'IV. Thermal' },
  { id: 'V', label: 'V. E&M' },
  { id: 'VI', label: 'VI. Modern' }
];

function sectionPillLabel(sec, totalCount) {
  return sec.id === 'all' ? `All (${totalCount})` : sec.label;
}

let physTimerHandle = null;

export function stopPhysicsTimer() {
  if (physTimerHandle) {
    clearInterval(physTimerHandle);
    physTimerHandle = null;
  }
}

function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
}

function buildPhysicsAiPrompt({ code, title, question, rubric, officialSolution, studentWork }) {
  return `You are a rigorous Singapore GCE A-Level H2 Physics (Syllabus 9478) Examiner. Please mark my working step-by-step against SEAB 9478 marking standards, or give clear hints if my draft is incomplete.

SEAB H2 Physics (9478) Marking Conventions (MUST FOLLOW):
- First Law of Thermodynamics uses ΔU = Q + W where W is work done ON the gas (W = -pΔV for isobaric expansion). Do NOT penalize for using ΔU = Q + W instead of Q - W.
- Check SI units, 2–3 s.f. consistency, 1 s.f. absolute uncertainty matched to decimal places, exact definition phrasing, and SEAB command words.

Topic / Paper: [${code || '9478'}] ${title || 'H2 Physics Practice'}

Question:
${question}

${rubric ? `Mark Scheme Notes:\n${rubric}\n\n` : ''}${officialSolution ? `Reference Solution (for your verification):\n${officialSolution}\n\n` : ''}My Working / Answer / Query:
${studentWork ? studentWork : '(See my attached handwritten photo or walk me through this step-by-step!)'}

Please check every step, point out any conceptual, sign, or unit error, and explain clearly using LaTeX.`;
}

function renderHandwrittenPreview(hw, key, editAttr = '') {
  if (!hw || !isSafeImageDataUrl(hw.imageDataUrl)) return '';
  const safeImg = escapeHtml(hw.imageDataUrl);
  const safeKey = escapeHtml(key);
  return `
    <div class="hw-preview-box">
      <div class="hw-preview-head">
        <span class="muted" style="font-size:12px">✏️ Attached handwritten working · 🔍 Tap image to expand</span>
        <div class="hw-preview-actions">
          ${editAttr ? `<button class="btn btn-xs btn-outline" ${editAttr} type="button">✏️ Edit</button>` : ''}
          <button class="btn btn-xs btn-outline" data-phys-copy-hw="${safeKey}" type="button">📋 Copy Image</button>
          <a class="btn btn-xs btn-ghost" href="${safeImg}" download="${safeKey}.png">⬇ PNG</a>
          <button class="btn btn-xs btn-ghost" data-phys-rm-hw="${safeKey}" type="button">✕ Remove</button>
        </div>
      </div>
      <img class="hw-preview-img" src="${safeImg}" alt="Handwritten physics working" data-hw-lightbox title="Tap to expand fullscreen" />
    </div>
  `;
}

function getSectionBStatus(test, rec) {
  if (!test.sectionBChoice) return null;
  const scores = rec?.scores || {};
  const raw7 = scores['7'];
  const raw8 = scores['8'];
  const has7 = raw7 !== undefined && raw7 !== '' && Number.isFinite(Number(raw7));
  const has8 = raw8 !== undefined && raw8 !== '' && Number.isFinite(Number(raw8));
  const s7 = has7 ? Number(raw7) : null;
  const s8 = has8 ? Number(raw8) : null;
  let countedNum = null;
  if (has7 && has8) countedNum = s8 > s7 ? 8 : 7;
  else if (has7) countedNum = 7;
  else if (has8) countedNum = 8;
  return { has7, has8, s7, s8, countedNum, bothScored: has7 && has8 };
}

function computeStructuredStats(test, rec) {
  const scores = rec?.scores || {};
  const isScored = (q) => {
    const raw = scores[String(q.num)];
    return raw !== undefined && raw !== '' && raw !== null && Number.isFinite(Number(raw));
  };
  if (test.sectionBChoice) {
    let secA = 0;
    let secAMarks = 0;
    let secACount = 0;
    const secATotal = (test.questions || []).filter((q) => q.section !== 'B').length;
    let bestB = null;
    let bestBMarks = 0;
    for (const q of test.questions || []) {
      if (!isScored(q)) continue;
      const val = Number(scores[String(q.num)]);
      if (q.section === 'B') {
        if (bestB === null || val > bestB) {
          bestB = val;
          bestBMarks = q.marks;
        }
      } else {
        secA += val;
        secAMarks += q.marks;
        secACount += 1;
      }
    }
    const gradedCount = secACount + (bestB !== null ? 1 : 0);
    const neededCount = secATotal + 1;
    return {
      sum: Math.round((secA + (bestB ?? 0)) * 100) / 100,
      gradedMarks: secAMarks + bestBMarks,
      gradedCount,
      neededCount,
      isComplete: gradedCount >= neededCount
    };
  }
  let sum = 0;
  let gradedMarks = 0;
  let gradedCount = 0;
  const neededCount = (test.questions || []).length;
  for (const q of test.questions || []) {
    if (!isScored(q)) continue;
    sum += Number(scores[String(q.num)]);
    gradedMarks += q.marks;
    gradedCount += 1;
  }
  return {
    sum: Math.round(sum * 100) / 100,
    gradedMarks,
    gradedCount,
    neededCount,
    isComplete: neededCount > 0 && gradedCount === neededCount
  };
}

function computeStructuredScore(test, rec) {
  return computeStructuredStats(test, rec).sum;
}

export function renderPhysicsView(container, state, callbacks) {
  const subtab = state.physicsSubtab || 'learn'; // 'learn' | 'practice' | 'tests' | 'formulae'
  const completedCount = ALL_PHYSICS_MODULES.filter((m) => state.physicsCompleted?.[m.id]).length;
  const practiceMasteredCount = PHYSICS_PRACTICE_QUESTIONS.filter(
    (q) => state.physicsPracticeMastered?.[q.id]
  ).length;
  const totalTests = PHYSICS_MCQ_PAPERS.length + PHYSICS_STRUCTURED_TESTS.length;

  container.innerHTML = `
    <div class="physics-shell">
      <div class="physics-hero">
        <div class="physics-hero-left">
          <div class="physics-badge">SEAB GCE A-LEVEL H2 PHYSICS · SYLLABUS 9478 (2027)</div>
          <h1 class="physics-title">⚡ Physics is Easy</h1>
          <p class="physics-sub">Complete H2 Physics curriculum — intuitive first principles, exact definitions, 20-mark long structured topic practice, Paper 1 MCQs, 75-mark Paper 2, Paper 3 &amp; Section Tests, and official Data &amp; Formulae.</p>
        </div>
        <div class="physics-hero-stats">
          <div class="phys-stat-pill"><strong>${completedCount}/${ALL_PHYSICS_MODULES.length}</strong><span>Topics Done</span></div>
          <div class="phys-stat-pill"><strong>${practiceMasteredCount}/${PHYSICS_PRACTICE_QUESTIONS.length}</strong><span>Practice Mastered</span></div>
        </div>
      </div>

      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${subtab === 'learn' ? 'active' : ''}" data-psub="learn" type="button">
            📚 Learn (${ALL_PHYSICS_MODULES.length} Topics)
          </button>
          <button class="subtab ${subtab === 'practice' ? 'active' : ''}" data-psub="practice" type="button">
            ✍️ Practice (${PHYSICS_PRACTICE_QUESTIONS.length} Qs)
          </button>
          <button class="subtab ${subtab === 'tests' ? 'active' : ''}" data-psub="tests" type="button">
            📝 Tests &amp; Papers (${totalTests})
          </button>
          <button class="subtab ${subtab === 'formulae' ? 'active' : ''}" data-psub="formulae" type="button">
            📄 Data &amp; Formulae
          </button>
        </div>
      </div>

      <div id="physicsTabBody"></div>
    </div>
  `;

  container.querySelectorAll('[data-psub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.physicsSubtab === 'tests' && btn.dataset.psub !== 'tests') {
        stopPhysicsTimer();
        state.physicsTimerRunning = false;
      }
      callbacks.updateState({ physicsSubtab: btn.dataset.psub });
    });
  });

  const body = container.querySelector('#physicsTabBody');
  if (subtab === 'learn') renderLearnSubtab(body, state, callbacks);
  else if (subtab === 'practice') renderPracticeSubtab(body, state, callbacks);
  else if (subtab === 'tests') renderTestsSubtab(body, state, callbacks);
  else renderFormulaeSubtab(body, state, callbacks);

  renderMathInElementSafe(container);
}

// =========================================================================
// 1. LEARN SUBTAB (20 H2 Physics Topics)
// =========================================================================
function filterPhysicsModules(secFilter, search) {
  return ALL_PHYSICS_MODULES.filter((m) => {
    if (secFilter !== 'all' && m.section !== secFilter) return false;
    if (!search) return true;
    return `${m.code} ${m.title} ${m.sectionTitle} ${m.summary}`.toLowerCase().includes(search);
  });
}

function renderPhysicsTopicListHtml(list, selectedId, completedMap) {
  if (!list.length) {
    return `<div class="empty-state muted">No topics match your search.</div>`;
  }
  return list
    .map((m) => {
      const done = Boolean(completedMap?.[m.id]);
      const active = m.id === selectedId;
      const topicNum = ALL_PHYSICS_MODULES.indexOf(m) + 1;
      return `
        <button class="module-item ${active ? 'active' : ''} ${done ? 'completed' : ''}" data-ptopic="${escapeHtml(m.id)}" type="button">
          <div class="module-item-top">
            <span class="mod-code mono">Topic ${topicNum}</span>
            <span class="pillar-tag pillar-physics">Sec ${escapeHtml(m.section)}</span>
            ${done ? '<span class="done-badge">✓</span>' : ''}
          </div>
          <div class="module-item-title">${escapeHtml(m.title)}</div>
        </button>
      `;
    })
    .join('');
}

function renderLearnSubtab(body, state, callbacks) {
  const secFilter = state.physicsSectionFilter || 'all';
  const search = (state.physicsSearch || '').trim().toLowerCase();
  const filtered = filterPhysicsModules(secFilter, search);

  const selected =
    ALL_PHYSICS_MODULES.find((m) => m.id === state.physicsSelectedTopicId) ||
    filtered[0] ||
    ALL_PHYSICS_MODULES[0];
  const isDone = Boolean(state.physicsCompleted?.[selected.id]);
  const noteVal = String(state.physicsNotes?.[selected.id] ?? '');
  const tryKey = `phys-try-${selected.id}`;
  const tryHw = state.handwrittenAnswers?.[tryKey];
  const showTrySol = Boolean(state.physicsTryRevealed?.[selected.id]);

  body.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="sidebar-controls">
          <input
            type="search"
            id="physTopicSearch"
            class="input-dark"
            placeholder="Search H2 Physics topics..."
            value="${escapeHtml(state.physicsSearch || '')}"
          />
          <div class="filter-pills">
            ${SECTIONS.map(
              (s) => `
              <button class="pill ${secFilter === s.id ? 'active' : ''}" data-psec="${s.id}" type="button">
                ${escapeHtml(sectionPillLabel(s, ALL_PHYSICS_MODULES.length))}
              </button>`
            ).join('')}
          </div>
        </div>
        <div class="module-list" id="physTopicList">
          ${renderPhysicsTopicListHtml(filtered, selected.id, state.physicsCompleted)}
        </div>
      </aside>

      <section class="lesson-pane">
        <div class="lesson-header">
          <div>
            <div class="lesson-meta">
              <span class="mod-code mono">Topic ${ALL_PHYSICS_MODULES.indexOf(selected) + 1}</span>
              <span class="pillar-tag pillar-physics">Section ${escapeHtml(selected.section)}: ${escapeHtml(selected.sectionTitle)}</span>
            </div>
            <h2 class="lesson-title">${escapeHtml(selected.title)}</h2>
            <p class="muted">${escapeHtml(selected.summary)}</p>
          </div>
          <div class="lesson-actions">
            <button class="btn ${isDone ? 'btn-success' : 'btn-outline'}" id="btnPhysToggleDone" type="button">
              ${isDone ? '✓ Completed' : 'Mark Topic Complete'}
            </button>
            <button class="btn btn-primary" id="btnPhysJumpPractice" type="button">
              ✍️ Practice Questions →
            </button>
          </div>
        </div>

        <div class="phys-intuition-card">
          <div class="phys-card-kicker">💡 Intuition</div>
          <div>${formatRichText(selected.intuition)}</div>
        </div>

        ${
          selected.definitions?.length
            ? `
          <div class="lesson-section">
            <h3>📖 Exact SEAB 9478 Definitions (Free Exam Marks)</h3>
            <div class="phys-def-grid">
              ${selected.definitions
                .map(
                  (d) => `
                <div class="phys-def-item">
                  <div class="phys-def-term">${formatRichText(d.term)}</div>
                  <div class="phys-def-body">${formatRichText(d.def)}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>`
            : ''
        }

        <div class="lesson-section">
          <h3>🔬 Core Physics &amp; Derivations</h3>
          ${(() => {
            const concepts = selected.concepts || [];
            const physDiags = getPhysicsDiagramsForTopic(selected.id);
            const diagsByConcept = Array.from({ length: concepts.length }, () => []);
            physDiags.forEach((d) => {
              const idx = findBestSectionIndex(
                concepts,
                `${d.matchHint || ''} ${d.title || ''} ${d.caption || ''}`
              );
              if (idx >= 0 && idx < concepts.length) diagsByConcept[idx].push(d);
            });
            return concepts
              .map(
                (c, cIdx) => `
            <div class="concept-card">
              <h4>${formatRichText(c.heading)}</h4>
              <div class="concept-body">${formatRichText(c.body)}</div>
              ${(diagsByConcept[cIdx] || []).map((d) => renderDiagramCard(d)).join('')}
            </div>`
              )
              .join('');
          })()}
        </div>

        ${
          selected.symbols?.length
            ? `
          <div class="lesson-section">
            <h3>🔤 Key Quantities, Symbols &amp; SI Units</h3>
            <div class="phys-sym-table-wrap">
              <table class="phys-sym-table">
                <thead><tr><th>Symbol</th><th>Quantity</th><th>SI Unit</th></tr></thead>
                <tbody>
                  ${selected.symbols
                    .map(
                      (s) =>
                        `<tr><td class="mono">${formatRichText(s.sym)}</td><td>${formatRichText(s.meaning)}</td><td class="mono">${formatRichText(s.unit)}</td></tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>`
            : ''
        }

        ${
          selected.examples?.length
            ? `
          <div class="lesson-section">
            <h3>🧮 Worked Examples</h3>
            ${selected.examples
              .map(
                (ex, idx) => `
              <div class="example-card">
                <div class="example-head">
                  <strong>Example ${idx + 1}: ${escapeHtml(ex.title)}</strong>
                  <button class="btn btn-xs btn-outline" data-phys-copy-ex="${idx}" type="button">📋 Copy for Free AI</button>
                </div>
                <div class="example-prompt">${formatRichText(ex.prompt)}</div>
                <details class="example-sol-details">
                  <summary>Show Step-by-Step Solution</summary>
                  <div class="example-solution">${formatRichText(ex.solution)}</div>
                </details>
              </div>`
              )
              .join('')}
          </div>`
            : ''
        }

        ${renderActiveRecallBox(selected.id, state)}

        ${
          selected.tryIt
            ? `
          <div class="lesson-section try-it-box">
            <div class="example-head">
              <h3>⚡ Quick Try-It! (${selected.tryIt.marks || 3} Marks)</h3>
              <div class="btn-row">
                <button class="btn btn-xs btn-outline" id="btnPhysTryDraw" type="button">✏️ Stylus Scratchpad</button>
                <button class="btn btn-xs btn-outline" id="btnPhysTryAi" type="button">📋 Copy for Free AI</button>
                <button class="btn btn-xs btn-primary" id="btnPhysTryReveal" type="button">${showTrySol ? 'Hide Solution' : 'Reveal Solution'}</button>
              </div>
            </div>
            <div class="example-prompt">${formatRichText(selected.tryIt.prompt)}</div>
            ${renderHandwrittenPreview(tryHw, tryKey, 'data-phys-try-edit="1"')}
            ${
              showTrySol
                ? `<div class="model-solution"><strong>Official Mark Scheme:</strong><div>${formatRichText(selected.tryIt.solution)}</div></div>`
                : ''
            }
          </div>`
            : ''
        }

        <div class="lesson-section">
          <h3>📝 Personal Topic Notes</h3>
          <textarea id="physTopicNote" class="input-dark" rows="3" placeholder="Jot down common mistakes, definitions to memorise, or formulas...">${escapeHtml(noteVal)}</textarea>
        </div>
      </section>
    </div>
  `;

  const topicListEl = body.querySelector('#physTopicList');
  const bindTopicClicks = (rootEl) => {
    rootEl?.querySelectorAll('[data-ptopic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        callbacks.updateState({ physicsSelectedTopicId: btn.dataset.ptopic });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  };
  bindTopicClicks(topicListEl);

  body.querySelector('#physTopicSearch')?.addEventListener('input', (e) => {
    const q = e.target.value;
    state.physicsSearch = q;
    if (!topicListEl) return;
    const nextFiltered = filterPhysicsModules(state.physicsSectionFilter || 'all', q.trim().toLowerCase());
    topicListEl.innerHTML = renderPhysicsTopicListHtml(nextFiltered, selected.id, state.physicsCompleted);
    bindTopicClicks(topicListEl);
  });
  body.querySelectorAll('[data-psec]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.updateState({ physicsSectionFilter: btn.dataset.psec }));
  });
  body.querySelector('#btnPhysToggleDone')?.addEventListener('click', () => {
    callbacks.togglePhysicsTopicComplete(selected.id);
  });
  body.querySelector('#btnPhysJumpPractice')?.addEventListener('click', () => {
    callbacks.updateState({
      physicsSubtab: 'practice',
      physicsPracticeSection: 'all',
      physicsPracticeTopic: selected.id
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  body.querySelectorAll('[data-phys-copy-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = selected.examples[Number(btn.dataset.physCopyEx)];
      if (!ex) return;
      copyPromptWithToast(
        buildPhysicsAiPrompt({
          code: selected.code,
          title: `${selected.title} — ${ex.title}`,
          question: ex.prompt,
          officialSolution: ex.solution
        }),
        callbacks.showToast
      );
    });
  });
  const openTryScratchpad = () => {
    callbacks.openScratchpadFor({
      key: tryKey,
      title: `${selected.code} Quick Try-It!`,
      prompt: selected.tryIt.prompt,
      attachMode: true
    });
  };
  body.querySelector('#btnPhysTryDraw')?.addEventListener('click', openTryScratchpad);
  body.querySelectorAll('[data-phys-try-edit]').forEach((el) => el.addEventListener('click', openTryScratchpad));
  body.querySelector('#btnPhysTryAi')?.addEventListener('click', () => {
    copyPromptWithToast(
      buildPhysicsAiPrompt({
        code: selected.code,
        title: `${selected.title} — Quick Try-It`,
        question: selected.tryIt.prompt,
        officialSolution: selected.tryIt.solution
      }),
      callbacks.showToast
    );
  });
  body.querySelector('#btnPhysTryReveal')?.addEventListener('click', () => {
    const next = { ...(state.physicsTryRevealed || {}), [selected.id]: !showTrySol };
    callbacks.updateState({ physicsTryRevealed: next });
  });
  body.querySelector('#physTopicNote')?.addEventListener('input', (e) => {
    callbacks.savePhysicsNote(selected.id, e.target.value);
  });
  wireHandwrittenButtons(body, callbacks);
  bindActiveRecallHandlers(body, selected.id, state);
}

// =========================================================================
// 2. PRACTICE QUESTIONS SUBTAB (40 Open-Ended 9478 Questions)
// =========================================================================
function renderPracticeSubtab(body, state, callbacks) {
  const secFilter = state.physicsPracticeSection || 'all';
  const topicFilter = state.physicsPracticeTopic || 'all';
  const list = PHYSICS_PRACTICE_QUESTIONS.filter((q) => {
    if (secFilter !== 'all' && q.section !== secFilter) return false;
    if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
    return true;
  });

  body.innerHTML = `
    <div class="phys-practice-wrap">
      <div class="phys-filter-bar">
        <div class="filter-pills">
          ${SECTIONS.map(
            (s) => `
            <button class="pill ${secFilter === s.id ? 'active' : ''}" data-ppsec="${s.id}" type="button">
              ${escapeHtml(sectionPillLabel(s, PHYSICS_PRACTICE_QUESTIONS.length))}
            </button>`
          ).join('')}
        </div>
        <select id="physPracticeTopicSelect" class="input-dark input-sm">
          <option value="all">All 20 Topics</option>
          ${ALL_PHYSICS_MODULES.map(
            (m, i) => `<option value="${escapeHtml(m.id)}" ${topicFilter === m.id ? 'selected' : ''}>Topic ${i + 1}: ${escapeHtml(m.title)}</option>`
          ).join('')}
        </select>
      </div>

      <div class="drill-list">
        ${list
          .map((q) => {
            const mastered = Boolean(state.physicsPracticeMastered?.[q.id]);
            const resp = state.physicsPracticeResponses?.[q.id] || {};
            const hwKey = `phys-pq-${q.id}`;
            const hw = state.handwrittenAnswers?.[hwKey];
            const showSol = Boolean(resp.showModel);
            const flagKey = `phys-pq:${q.id}`;
            const isFlagged = Boolean(state.reviewFlags?.[flagKey]);
            const hintKey = `phys-pq:${q.id}`;
            const hintLevel = normalizeHintLevel(state.shownHints?.[hintKey]);
            const topicObj = ALL_PHYSICS_MODULES.find((m) => m.id === q.topicId);
            const topicLabel = topicObj ? topicObj.title : q.topicCode;
            const hintsArr = hintLevel > 0
              ? getMultiLevelHints({ prompt: q.prompt, solution: q.solution, topic: topicLabel, isPhysics: true })
              : [];
            return `
              <article class="drill-card ${mastered ? 'mastered' : ''}">
                <div class="drill-head">
                  <div>
                    <span class="mod-code mono">${escapeHtml(topicLabel)}</span>
                    <span class="pillar-tag pillar-physics">${q.marks} Marks</span>
                    <strong>${escapeHtml(q.title)}</strong>
                  </div>
                  <div class="btn-row">
                    <button class="btn btn-xs ${isFlagged ? 'btn-flagged' : 'btn-ghost'}" data-phys-flag="${escapeHtml(flagKey)}" type="button" title="Flag for Review & Radar">${isFlagged ? '🚩 Flagged' : '🚩 Flag'}</button>
                    <button class="btn btn-xs ${mastered ? 'btn-success' : 'btn-outline'}" data-pp-master="${escapeHtml(q.id)}" type="button">
                      ${mastered ? '✓ Mastered' : 'Mark Mastered'}
                    </button>
                  </div>
                </div>
                <div class="drill-prompt">${formatRichText(q.prompt)}</div>
                <textarea class="input-dark" rows="5" data-pp-text="${escapeHtml(q.id)}" placeholder="Type your draft working, formula steps, or explanation here...">${escapeHtml(resp.text || '')}</textarea>
                ${renderHandwrittenPreview(hw, hwKey, `data-pp-draw="${escapeHtml(q.id)}"`)}
                <div class="btn-row" style="margin-top:8px">
                  <button class="btn btn-xs btn-outline" data-pp-draw="${escapeHtml(q.id)}" type="button">✏️ Stylus Scratchpad</button>
                  <button class="btn btn-xs btn-outline" data-pp-hint="${escapeHtml(q.id)}" type="button">${getHintButtonLabel(hintLevel)}</button>
                  <button class="btn btn-xs btn-outline" data-pp-ai="${escapeHtml(q.id)}" type="button">📋 Copy for Free AI</button>
                  <button class="btn btn-xs btn-primary" data-pp-sol="${escapeHtml(q.id)}" type="button">${showSol ? 'Hide Mark Scheme' : 'Reveal Mark Scheme'}</button>
                </div>
                <div class="hint-box lesson-prose" data-pp-hint-box="${escapeHtml(q.id)}" ${hintLevel > 0 ? '' : 'style="display:none"'}>
                  ${hintLevel > 0 ? renderMultiLevelHintsHtml(hintsArr, hintLevel, formatRichText) : ''}
                </div>
                ${
                  showSol
                    ? `
                  <div class="model-solution">
                    ${q.rubric ? `<div class="muted" style="font-size:12px;margin-bottom:6px"><strong>Rubric:</strong> ${formatRichText(q.rubric)}</div>` : ''}
                    <div>${formatRichText(q.solution)}</div>
                  </div>`
                    : ''
                }
              </article>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  body.querySelectorAll('[data-ppsec]').forEach((btn) => {
    btn.addEventListener('click', () =>
      callbacks.updateState({ physicsPracticeSection: btn.dataset.ppsec, physicsPracticeTopic: 'all' })
    );
  });
  body.querySelector('#physPracticeTopicSelect')?.addEventListener('change', (e) => {
    callbacks.updateState({ physicsPracticeTopic: e.target.value, physicsPracticeSection: 'all' });
  });
  body.querySelectorAll('[data-pp-master]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.togglePhysicsPracticeMastered(btn.dataset.ppMaster));
  });
  body.querySelectorAll('[data-pp-text]').forEach((ta) => {
    ta.addEventListener('input', (e) => callbacks.savePhysicsPracticeResponse(ta.dataset.ppText, { text: e.target.value }));
  });
  body.querySelectorAll('[data-pp-sol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.ppSol;
      const cur = Boolean(state.physicsPracticeResponses?.[qid]?.showModel);
      callbacks.savePhysicsPracticeResponse(qid, { showModel: !cur }, true);
    });
  });
  body.querySelectorAll('[data-pp-draw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = PHYSICS_PRACTICE_QUESTIONS.find((x) => x.id === btn.dataset.ppDraw);
      if (!q) return;
      callbacks.openScratchpadFor({
        key: `phys-pq-${q.id}`,
        title: `${q.topicCode} — ${q.title}`,
        prompt: q.prompt,
        attachMode: true
      });
    });
  });
  body.querySelectorAll('[data-pp-ai]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = PHYSICS_PRACTICE_QUESTIONS.find((x) => x.id === btn.dataset.ppAi);
      if (!q) return;
      const studentWork = state.physicsPracticeResponses?.[q.id]?.text || '';
      copyPromptWithToast(
        buildPhysicsAiPrompt({
          code: q.topicCode,
          title: q.title,
          question: q.prompt,
          rubric: q.rubric,
          officialSolution: q.solution,
          studentWork
        }),
        callbacks.showToast
      );
    });
  });
  body.querySelectorAll('[data-pp-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.ppHint;
      const q = PHYSICS_PRACTICE_QUESTIONS.find((x) => x.id === qid);
      if (!q) return;
      if (!state.shownHints) state.shownHints = {};
      const key = `phys-pq:${qid}`;
      const next = nextHintLevel(state.shownHints[key]);
      state.shownHints[key] = next;
      btn.textContent = getHintButtonLabel(next);
      const box = body.querySelector(`[data-pp-hint-box="${qid}"]`);
      if (box) {
        if (next > 0) {
          const topicObj = ALL_PHYSICS_MODULES.find((m) => m.id === q.topicId);
          const hintsArr = getMultiLevelHints({
            prompt: q.prompt,
            solution: q.solution,
            topic: topicObj ? topicObj.title : q.topicCode,
            isPhysics: true
          });
          box.innerHTML = renderMultiLevelHintsHtml(hintsArr, next, formatRichText);
          box.style.display = '';
          renderMathInElementSafe(box);
        } else {
          box.style.display = 'none';
        }
      }
    });
  });
  body.querySelectorAll('[data-phys-flag]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.toggleReviewFlag?.(btn.dataset.physFlag));
  });
  wireHandwrittenButtons(body, callbacks);
}

// =========================================================================
// 3. TESTS & FULL PAPERS SUBTAB (Paper 1 MCQ + Paper 2 & 3 + 6 Section Tests)
// =========================================================================
function renderTestsSubtab(body, state, callbacks) {
  const allList = [
    ...PHYSICS_MCQ_PAPERS.map((p) => ({ ...p, testKind: 'mcq', group: 'Paper 1 (MCQ)' })),
    ...PHYSICS_STRUCTURED_TESTS.filter((t) => t.category === 'full').map((t) => ({
      ...t,
      testKind: 'structured',
      group: 'Paper 2 & 3 (Full)'
    })),
    ...PHYSICS_STRUCTURED_TESTS.filter((t) => t.category === 'section').map((t) => ({
      ...t,
      testKind: 'structured',
      group: 'Section Mastery Tests'
    }))
  ];

  const selectedId =
    state.physicsSelectedTestId && ALL_PHYSICS_TESTS[state.physicsSelectedTestId]
      ? state.physicsSelectedTestId
      : allList[0].id;
  const test = ALL_PHYSICS_TESTS[selectedId];

  if (state.physicsTimerTestId !== selectedId || state.physicsTimerSec === undefined) {
    stopPhysicsTimer();
    state.physicsTimerRunning = false;
    state.physicsTimerTestId = selectedId;
    state.physicsTimerSec = (test.durationMins || 60) * 60;
  }

  const groups = ['Paper 1 (MCQ)', 'Paper 2 & 3 (Full)', 'Section Mastery Tests'];

  body.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="module-list">
          ${groups
            .map((grp) => {
              const items = allList.filter((x) => x.group === grp);
              return `
                <div class="phys-sidebar-group-label">${escapeHtml(grp)}</div>
                ${items
                  .map((item) => {
                    const active = item.id === selectedId;
                    let badge = `${item.totalMarks}m`;
                    if (item.testKind === 'mcq') {
                      const rec = state.physicsMcqRecords?.[item.id];
                      if (rec?.submitted) {
                        const score = item.questions.filter((q) => rec.choices?.[q.num] === q.answer).length;
                        badge = `${score}/${item.totalMarks}`;
                      }
                    } else {
                      const rec = state.physicsTestRecords?.[item.id];
                      if (rec && Object.keys(rec.scores || {}).length > 0) {
                        badge = `${computeStructuredScore(item, rec)}/${item.totalMarks}`;
                      }
                    }
                    return `
                      <button class="module-item ${active ? 'active' : ''}" data-ptest="${escapeHtml(item.id)}" type="button">
                        <div class="module-item-top">
                          <span class="mod-code mono">${escapeHtml(item.code)}</span>
                          <span class="pillar-tag pillar-physics">${escapeHtml(badge)}</span>
                        </div>
                        <div class="module-item-title">${escapeHtml(item.title)}</div>
                      </button>
                    `;
                  })
                  .join('')}
              `;
            })
            .join('')}
        </div>
      </aside>

      <section class="lesson-pane" id="physTestPane"></section>
    </div>
  `;

  body.querySelectorAll('[data-ptest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopPhysicsTimer();
      const nextId = btn.dataset.ptest;
      const nextT = ALL_PHYSICS_TESTS[nextId];
      callbacks.updateState({
        physicsSelectedTestId: nextId,
        physicsTimerTestId: nextId,
        physicsTimerRunning: false,
        physicsTimerSec: (nextT?.durationMins || 60) * 60
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const pane = body.querySelector('#physTestPane');
  if (test.testKind === 'mcq') renderMcqPaper(pane, test, state, callbacks);
  else renderStructuredPaper(pane, test, state, callbacks);
}

function wireTestTimer(pane, test, state) {
  const syncClock = () => {
    const liveClock = document.getElementById('physTimerClock');
    const liveToggle = document.getElementById('btnPhysTimerToggle');
    if (liveClock) liveClock.textContent = fmtClock(state.physicsTimerSec);
    if (liveToggle) liveToggle.textContent = state.physicsTimerRunning ? '⏸ Pause' : '▶ Start Timer';
  };
  syncClock();

  pane.querySelector('#btnPhysTimerToggle')?.addEventListener('click', () => {
    if (state.physicsTimerRunning) {
      stopPhysicsTimer();
      state.physicsTimerRunning = false;
      syncClock();
    } else {
      if ((state.physicsTimerSec || 0) <= 0) {
        state.physicsTimerSec = (test.durationMins || 60) * 60;
      }
      state.physicsTimerRunning = true;
      syncClock();
      stopPhysicsTimer();
      physTimerHandle = setInterval(() => {
        if (state.physicsTimerSec > 0) {
          state.physicsTimerSec -= 1;
          const liveClock = document.getElementById('physTimerClock');
          if (liveClock) liveClock.textContent = fmtClock(state.physicsTimerSec);
        } else {
          stopPhysicsTimer();
          state.physicsTimerRunning = false;
          syncClock();
        }
      }, 1000);
    }
  });

  pane.querySelector('#btnPhysTimerReset')?.addEventListener('click', () => {
    stopPhysicsTimer();
    state.physicsTimerRunning = false;
    state.physicsTimerSec = (test.durationMins || 60) * 60;
    syncClock();
  });
}

function renderMcqPaper(pane, paper, state, callbacks) {
  const rec = state.physicsMcqRecords?.[paper.id] || { choices: {}, submitted: false };
  const choices = rec.choices || {};
  const submitted = Boolean(rec.submitted);
  const answeredCount = Object.keys(choices).length;
  const correctCount = submitted
    ? paper.questions.filter((q) => choices[String(q.num)] === q.answer).length
    : 0;
  const letters = ['A', 'B', 'C', 'D'];

  pane.innerHTML = `
    <div class="lesson-header">
      <div>
        <div class="lesson-meta">
          <span class="mod-code mono">${escapeHtml(paper.code)}</span>
          <span class="pillar-tag pillar-physics">${paper.durationMins} mins · ${paper.totalMarks} Marks</span>
        </div>
        <h2 class="lesson-title">${escapeHtml(paper.title)}</h2>
        <p class="muted">Answer all 30 multiple-choice questions. Select A, B, C, or D for each question, then click <strong>Submit &amp; Grade</strong> for instant marking and full worked explanations.</p>
      </div>
      <div class="exam-timer-box">
        <span class="mono exam-clock" id="physTimerClock">${fmtClock(state.physicsTimerSec)}</span>
        <button class="btn btn-xs btn-primary" id="btnPhysTimerToggle" type="button">▶ Start Timer</button>
        <button class="btn btn-xs btn-ghost" id="btnPhysTimerReset" type="button">↺</button>
      </div>
    </div>

    <div class="phys-mcq-bar">
      <div class="mono">
        ${
          submitted
            ? `<strong>Score: ${correctCount} / ${paper.totalMarks} (${Math.round((correctCount / paper.totalMarks) * 100)}%)</strong>`
            : `Answered: <strong>${answeredCount} / ${paper.questions.length}</strong>`
        }
      </div>
      <div class="btn-row">
        ${
          !submitted
            ? `<button class="btn btn-primary" id="btnMcqSubmit" type="button">✓ Submit &amp; Grade Paper</button>`
            : ''
        }
        <button class="btn btn-outline" id="btnMcqReset" type="button">↺ Reset Attempt</button>
      </div>
    </div>

    <div class="phys-mcq-list">
      ${paper.questions
        .map((q) => {
          const picked = choices[String(q.num)];
          const isCorrect = submitted && picked === q.answer;
          const isWrong = submitted && picked !== undefined && picked !== q.answer;
          const mcqFlagKey = `phys-mcq:${paper.id}:q${q.num}`;
          const mcqFlagged = Boolean(state.reviewFlags?.[mcqFlagKey]);
          return `
            <article class="drill-card ${isCorrect ? 'mastered' : ''} ${isWrong ? 'phys-mcq-wrong-card' : ''}">
              <div class="drill-head">
                <div>
                  <span class="mod-code mono">Q${q.num}</span>
                  <span class="pillar-tag pillar-physics">1 Mark</span>
                  ${submitted ? `<span class="muted" style="font-size:12px;margin-left:6px">${escapeHtml(q.topic)}</span>` : ''}
                </div>
                <div class="btn-row">
                  <button class="btn btn-xs ${mcqFlagged ? 'btn-flagged' : 'btn-ghost'}" data-phys-flag="${escapeHtml(mcqFlagKey)}" type="button" title="Flag for Review & Radar">${mcqFlagged ? '🚩 Flagged' : '🚩 Flag'}</button>
                  <button class="btn btn-xs btn-outline" data-mcq-ai="${q.num}" type="button">📋 Copy for Free AI</button>
                </div>
              </div>
              <div class="drill-prompt">${formatRichText(q.prompt)}</div>
              <div class="phys-mcq-options">
                ${(q.options || [])
                  .map((opt, idx) => {
                    const sel = picked === idx;
                    let cls = 'phys-mcq-opt';
                    if (sel) cls += ' selected';
                    if (submitted && idx === q.answer) cls += ' correct';
                    else if (submitted && sel && idx !== q.answer) cls += ' wrong';
                    return `
                      <button class="${cls}" data-mcq-q="${q.num}" data-mcq-opt="${idx}" type="button" ${submitted ? 'disabled' : ''}>
                        <span class="phys-mcq-letter mono">${letters[idx]}</span>
                        <span class="phys-mcq-text">${formatRichText(opt)}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                submitted
                  ? `
                <div class="model-solution">
                  <strong>Correct Answer: ${letters[q.answer]}</strong>
                  <div>${formatRichText(q.explanation)}</div>
                </div>`
                  : ''
              }
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  wireTestTimer(pane, paper, state);

  pane.querySelectorAll('[data-mcq-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (submitted) return;
      callbacks.setPhysicsMcqChoice(paper.id, Number(btn.dataset.mcqQ), Number(btn.dataset.mcqOpt));
    });
  });
  pane.querySelector('#btnMcqSubmit')?.addEventListener('click', () => {
    stopPhysicsTimer();
    state.physicsTimerRunning = false;
    callbacks.submitPhysicsMcq(paper.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  pane.querySelector('#btnMcqReset')?.addEventListener('click', () => {
    if (window.confirm('Clear all answers for this MCQ paper?')) {
      callbacks.resetPhysicsMcq(paper.id);
    }
  });
  pane.querySelectorAll('[data-mcq-ai]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = paper.questions.find((x) => x.num === Number(btn.dataset.mcqAi));
      if (!q) return;
      const optText = q.options.map((o, i) => `${letters[i]}. ${o}`).join('\n');
      const picked = choices[String(q.num)];
      copyPromptWithToast(
        buildPhysicsAiPrompt({
          code: paper.code,
          title: `Question ${q.num}`,
          question: `${q.prompt}\n\n${optText}`,
          officialSolution: `Answer: ${letters[q.answer]}\n${q.explanation}`,
          studentWork: picked !== undefined ? `My selected option: ${letters[picked]}` : ''
        }),
        callbacks.showToast
      );
    });
  });
  pane.querySelectorAll('[data-phys-flag]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.toggleReviewFlag?.(btn.dataset.physFlag));
  });
}

function renderStructuredPaper(pane, test, state, callbacks) {
  const rec = state.physicsTestRecords?.[test.id] || { answers: {}, scores: {}, revealed: {} };
  const stats = computeStructuredStats(test, rec);
  const pct = Math.round((stats.sum / test.totalMarks) * 100);
  const scoreLabel = stats.isComplete
    ? `Self-Marked Total: ${stats.sum} / ${test.totalMarks} (${pct}%)`
    : stats.gradedCount > 0
      ? `Marked So Far: ${stats.sum} / ${stats.gradedMarks} (${stats.gradedCount}/${stats.neededCount} graded)`
      : `Self-Marked Total: — / ${test.totalMarks}`;
  const secBStatus = getSectionBStatus(test, rec);
  const allRevealed =
    (test.questions || []).length > 0 &&
    test.questions.every((q) => Boolean(rec.revealed?.[String(q.num)]));

  pane.innerHTML = `
    <div class="lesson-header">
      <div>
        <div class="lesson-meta">
          <span class="mod-code mono">${escapeHtml(test.code)}</span>
          <span class="pillar-tag pillar-physics">${test.durationMins} mins · ${test.totalMarks} Marks</span>
        </div>
        <h2 class="lesson-title">${escapeHtml(test.title)}</h2>
        ${
          test.sectionBChoice
            ? `<p class="muted"><strong>Paper 3 Instructions:</strong> Answer <strong>ALL</strong> questions in Section A (55 marks), and <strong>EITHER Q7 OR Q8</strong> in Section B (20 marks). Total = 75 marks.</p>`
            : `<p class="muted">Answer all questions. Use the Stylus Scratchpad or text box for working, then reveal the mark scheme and self-mark out of ${test.totalMarks}.</p>`
        }
      </div>
      <div class="exam-timer-box">
        <span class="mono exam-clock" id="physTimerClock">${fmtClock(state.physicsTimerSec)}</span>
        <button class="btn btn-xs btn-primary" id="btnPhysTimerToggle" type="button">▶ Start Timer</button>
        <button class="btn btn-xs btn-ghost" id="btnPhysTimerReset" type="button">↺</button>
      </div>
    </div>

    <div class="phys-mcq-bar">
      <div class="mono" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <strong>${scoreLabel}</strong>
        ${
          secBStatus?.countedNum
            ? `<span class="score-pill good">Section B: Q${secBStatus.countedNum} counted${secBStatus.bothScored ? ' (higher of Q7/Q8)' : ''}</span>`
            : test.sectionBChoice
              ? `<span class="score-pill">Section B: Choose Q7 or Q8</span>`
              : ''
        }
      </div>
      <div class="btn-row">
        <button class="btn btn-sm ${state.physicsStrictMode ? 'btn-primary' : 'btn-outline'}" id="btnPhysToggleStrict" type="button" title="Lock hints, mark schemes & AI copy during timed exam">
          ${state.physicsStrictMode ? '🔓 End Exam & Unlock' : '🔒 Strict Exam Mode'}
        </button>
        ${state.physicsStrictMode ? '' : `<button class="btn btn-outline btn-sm" id="btnPhysRevealAll" type="button">${allRevealed ? 'Hide All Solutions' : '👁 Reveal All Solutions'}</button>`}
        <button class="btn btn-ghost btn-sm" id="btnPhysClearTest" type="button">↺ Clear Attempt</button>
      </div>
    </div>

    ${
      state.physicsStrictMode
        ? `<div class="strict-exam-banner">
            <strong>🔒 Strict Exam Mode Active:</strong> Hints, mark schemes, and Copy for Free AI are locked during your timed sitting. Click <strong>🔓 End Exam &amp; Unlock</strong> to grade your paper.
          </div>`
        : ''
    }

    <div class="drill-list">
      ${test.questions
        .map((q) => {
          const qKey = String(q.num);
          const ansText = rec.answers?.[qKey] ?? '';
          const scoreVal = rec.scores?.[qKey] ?? '';
          const isRev = Boolean(rec.revealed?.[qKey]);
          const hwKey = `phys-test-${test.id}-q${q.num}`;
          const hw = state.handwrittenAnswers?.[hwKey];
          const testFlagKey = `phys-test:${test.id}:q${q.num}`;
          const testFlagged = Boolean(state.reviewFlags?.[testFlagKey]);
          const testHintKey = `phys-test:${test.id}:q${q.num}`;
          const testHintLevel = normalizeHintLevel(state.shownHints?.[testHintKey]);
          const testHintsArr = testHintLevel > 0
            ? getMultiLevelHints({ prompt: q.prompt, solution: q.solution, topic: q.topic, isPhysics: true })
            : [];
          const checkpoints = isRev && !state.physicsStrictMode
            ? buildMarkingCheckpoints({ prompt: q.prompt, solution: q.solution, totalMarks: q.marks, answerOnly: false, isPhysics: true })
            : [];
          const checkedMap = state.m1a1Checks?.[testFlagKey] || {};
          const secBanner =
            test.sectionBChoice && q.num === 1
              ? `<div class="phys-section-divider">Section A — Compulsory Structured Questions (55 Marks)</div>`
              : test.sectionBChoice && q.section === 'B' && q.num === 7
                ? `<div class="phys-section-divider">Section B — Answer EITHER Question 7 OR Question 8 (20 Marks)</div>`
                : '';
          let secBChip = '';
          if (test.sectionBChoice && q.section === 'B') {
            if (secBStatus?.countedNum === q.num) {
              secBChip = `<span class="score-pill good" style="margin-left:6px">✓ Counted</span>`;
            } else if (secBStatus?.bothScored && secBStatus.countedNum !== q.num) {
              secBChip = `<span class="score-pill" style="margin-left:6px">Not counted (Q${secBStatus.countedNum} higher)</span>`;
            }
          }
          return `
            ${secBanner}
            <article class="drill-card">
              <div class="drill-head">
                <div>
                  <span class="mod-code mono">Q${q.num}</span>
                  <span class="pillar-tag pillar-physics">${q.marks} Marks</span>
                  ${secBChip}
                  ${isRev && q.topic ? `<span class="muted" style="font-size:12px;margin-left:6px">${escapeHtml(q.topic)}</span>` : ''}
                </div>
                <div class="exam-score-input-wrap">
                  <label class="muted" style="font-size:12px">Score:</label>
                  <input
                    type="number"
                    min="0"
                    max="${q.marks}"
                    step="0.5"
                    class="input-dark input-xs mono"
                    style="width:64px;text-align:center"
                    data-pt-score="${q.num}"
                    value="${escapeHtml(String(scoreVal))}"
                    placeholder="0"
                  />
                  <span class="mono muted">/ ${q.marks}</span>
                  <button type="button" class="btn btn-xs btn-outline" data-pt-full="${q.num}" title="Set full marks (${q.marks})">Full</button>
                  <button type="button" class="btn btn-xs btn-ghost" data-pt-minus1="${q.num}" title="Subtract 1 mark">−1</button>
                </div>
              </div>
              <div class="drill-prompt">${formatRichText(q.prompt)}</div>
              <textarea class="input-dark" rows="4" data-pt-ans="${q.num}" placeholder="Write your structured answer or key steps here...">${escapeHtml(ansText)}</textarea>
              ${renderHandwrittenPreview(hw, hwKey, `data-pt-draw="${q.num}"`)}
              <div class="btn-row" style="margin-top:8px">
                <button class="btn btn-xs btn-outline" data-pt-draw="${q.num}" type="button">✏️ Stylus Scratchpad</button>
                <button class="btn btn-xs ${testFlagged ? 'btn-flagged' : 'btn-ghost'}" data-phys-flag="${escapeHtml(testFlagKey)}" type="button" title="Flag for Review & Radar">${testFlagged ? '🚩 Flagged' : '🚩 Flag'}</button>
                ${
                  state.physicsStrictMode
                    ? '<span class="muted" style="font-size:12px;align-self:center">🔒 Hints &amp; Mark Scheme locked</span>'
                    : `<button class="btn btn-xs btn-outline" data-pt-hint="${q.num}" type="button">${getHintButtonLabel(testHintLevel)}</button>
                <button class="btn btn-xs btn-outline" data-pt-ai="${q.num}" type="button">📋 Copy for Free AI</button>
                <button class="btn btn-xs btn-primary" data-pt-rev="${q.num}" type="button">${isRev ? 'Hide Mark Scheme' : 'Reveal Mark Scheme'}</button>`
                }
              </div>
              <div class="hint-box lesson-prose" data-pt-hint-box="${q.num}" ${testHintLevel > 0 && !state.physicsStrictMode ? '' : 'style="display:none"'}>
                ${testHintLevel > 0 && !state.physicsStrictMode ? renderMultiLevelHintsHtml(testHintsArr, testHintLevel, formatRichText) : ''}
              </div>
              ${
                isRev && !state.physicsStrictMode
                  ? `<div class="model-solution">
                      <strong>Official Mark Scheme:</strong>
                      <div>${formatRichText(q.solution)}</div>
                      ${
                        checkpoints.length
                          ? `<div class="m1a1-checklist">
                              <div class="m1a1-head">✓ M1 / A1 / B1 Self-Marking Checklist (auto-sums to Score)</div>
                              <div class="m1a1-list">
                                ${checkpoints
                                  .map(
                                    (cp) => `
                                  <label class="m1a1-item">
                                    <input type="checkbox" data-pt-cp-q="${q.num}" data-pt-cp-id="${escapeHtml(cp.id)}" data-pt-cp-marks="${cp.marks}" ${checkedMap[cp.id] ? 'checked' : ''} />
                                    <span class="m1a1-code mono">${escapeHtml(cp.code)}</span>
                                    <span class="lesson-prose" style="display:inline">${formatRichText(cp.label).replace(/^<p>|<\/p>$/g, '')}</span>
                                  </label>`
                                  )
                                  .join('')}
                              </div>
                            </div>`
                          : ''
                      }
                    </div>`
                  : ''
              }
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  wireTestTimer(pane, test, state);

  pane.querySelector('#btnPhysToggleStrict')?.addEventListener('click', () => {
    const next = !state.physicsStrictMode;
    callbacks.updateState({ physicsStrictMode: next });
    callbacks.showToast?.(
      next
        ? 'Strict Exam Mode ON: Hints & mark schemes locked until you end the exam.'
        : 'Exam ended — Mark schemes & M1/A1/B1 checklists unlocked!',
      'info'
    );
  });

  pane.querySelector('#btnPhysRevealAll')?.addEventListener('click', () => {
    if (allRevealed) {
      callbacks.setPhysicsTestRevealedAll(test.id, {});
      callbacks.showToast?.('Hid all mark schemes.', 'info');
      return;
    }
    if (!window.confirm(`Reveal mark schemes for all ${test.questions.length} questions in ${test.code}?`)) {
      return;
    }
    const allRev = {};
    test.questions.forEach((q) => {
      allRev[String(q.num)] = true;
    });
    callbacks.setPhysicsTestRevealedAll(test.id, allRev);
  });
  pane.querySelector('#btnPhysClearTest')?.addEventListener('click', () => {
    if (window.confirm('Clear all answers and self-marks for this test?')) {
      callbacks.clearPhysicsTestRecord(test.id);
    }
  });
  pane.querySelectorAll('[data-pt-ans]').forEach((ta) => {
    ta.addEventListener('input', (e) => {
      callbacks.savePhysicsTestField(test.id, 'answers', ta.dataset.ptAns, e.target.value, false);
    });
  });
  pane.querySelectorAll('[data-pt-full]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = test.questions.find((x) => String(x.num) === btn.dataset.ptFull);
      if (!q) return;
      callbacks.savePhysicsTestField(test.id, 'scores', String(q.num), q.marks, true);
    });
  });
  pane.querySelectorAll('[data-pt-minus1]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = test.questions.find((x) => String(x.num) === btn.dataset.ptMinus1);
      if (!q) return;
      const raw = rec.scores?.[String(q.num)];
      const cur = raw === undefined || raw === '' ? q.marks : Number(raw);
      const next = Math.round(Math.max(0, (Number.isFinite(cur) ? cur : q.marks) - 1) * 100) / 100;
      callbacks.savePhysicsTestField(test.id, 'scores', String(q.num), next, true);
    });
  });
  pane.querySelectorAll('[data-pt-score]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const q = test.questions.find((x) => String(x.num) === inp.dataset.ptScore);
      const raw = e.target.value.trim();
      if (raw === '') {
        callbacks.savePhysicsTestField(test.id, 'scores', inp.dataset.ptScore, '', true);
        return;
      }
      const n = Number(raw);
      if (!Number.isFinite(n)) {
        e.target.value = String(rec.scores?.[inp.dataset.ptScore] ?? '');
        return;
      }
      const clamped = Math.round(Math.max(0, Math.min(q ? q.marks : 100, n)) * 100) / 100;
      e.target.value = String(clamped);
      callbacks.savePhysicsTestField(test.id, 'scores', inp.dataset.ptScore, clamped, true);
    });
  });
  pane.querySelectorAll('[data-pt-rev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qk = btn.dataset.ptRev;
      const cur = Boolean(rec.revealed?.[qk]);
      callbacks.savePhysicsTestField(test.id, 'revealed', qk, !cur, true);
    });
  });
  pane.querySelectorAll('[data-pt-draw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = test.questions.find((x) => String(x.num) === btn.dataset.ptDraw);
      if (!q) return;
      if (!state.physicsTimerRunning && (state.physicsTimerSec || 0) > 0) {
        pane.querySelector('#btnPhysTimerToggle')?.click();
      }
      const questionTabs = test.questions.map((item) => {
        const k = `phys-test-${test.id}-q${item.num}`;
        const savedHw = state?.handwrittenAnswers?.[k];
        return {
          num: Number(item.num),
          key: k,
          marks: item.marks || 10,
          title: `${test.code} — Q${item.num} (${item.marks}m)`,
          prompt: item.prompt,
          diagramSvg: item.diagramSvg || '',
          hasInk: Boolean(savedHw?.strokes?.length || savedHw?.imageDataUrl)
        };
      });
      callbacks.openScratchpadFor({
        key: `phys-test-${test.id}-q${q.num}`,
        title: `${test.code} — Q${q.num} (${q.marks}m)`,
        prompt: q.prompt,
        diagramSvg: q.diagramSvg || '',
        attachMode: true,
        questionTabs,
        activeQuestionNum: Number(q.num),
        getQuestionClockText: () => {
          const s = Math.max(0, Math.floor(Number(state.physicsTimerSec) || 0));
          const clk = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return { examClock: clk, qClock: `${q.marks}m`, qMpm: '', tone: s <= 300 ? 'low' : '' };
        }
      });
    });
  });
  pane.querySelectorAll('[data-pt-ai]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = test.questions.find((x) => String(x.num) === btn.dataset.ptAi);
      if (!q) return;
      const studentWork = rec.answers?.[String(q.num)] || '';
      copyPromptWithToast(
        buildPhysicsAiPrompt({
          code: test.code,
          title: `Question ${q.num} (${q.marks} marks)`,
          question: q.prompt,
          officialSolution: q.solution,
          studentWork
        }),
        callbacks.showToast
      );
    });
  });
  pane.querySelectorAll('[data-pt-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = btn.dataset.ptHint;
      const q = test.questions.find((x) => String(x.num) === qNum);
      if (!q) return;
      if (!state.shownHints) state.shownHints = {};
      const key = `phys-test:${test.id}:q${q.num}`;
      const next = nextHintLevel(state.shownHints[key]);
      state.shownHints[key] = next;
      btn.textContent = getHintButtonLabel(next);
      const box = pane.querySelector(`[data-pt-hint-box="${qNum}"]`);
      if (box) {
        if (next > 0) {
          const hintsArr = getMultiLevelHints({
            prompt: q.prompt,
            solution: q.solution,
            topic: q.topic,
            isPhysics: true
          });
          box.innerHTML = renderMultiLevelHintsHtml(hintsArr, next, formatRichText);
          box.style.display = '';
          renderMathInElementSafe(box);
        } else {
          box.style.display = 'none';
        }
      }
    });
  });
  pane.querySelectorAll('[data-phys-flag]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.toggleReviewFlag?.(btn.dataset.physFlag));
  });
  pane.querySelectorAll('[data-pt-cp-q]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const qNum = chk.dataset.ptCpQ;
      const cpId = chk.dataset.ptCpId;
      const qKey = `phys-test:${test.id}:q${qNum}`;
      if (!state.m1a1Checks) state.m1a1Checks = {};
      if (!state.m1a1Checks[qKey]) state.m1a1Checks[qKey] = {};
      state.m1a1Checks[qKey][cpId] = chk.checked;
      let sum = 0;
      pane.querySelectorAll(`[data-pt-cp-q="${qNum}"]`).forEach((box) => {
        if (box.checked) sum += Number(box.dataset.ptCpMarks) || 0;
      });
      const q = test.questions.find((x) => String(x.num) === qNum);
      const clamped = Math.round(Math.max(0, Math.min(q ? q.marks : 100, sum)) * 100) / 100;
      callbacks.savePhysicsTestField(test.id, 'scores', qNum, clamped, true);
    });
  });
  wireHandwrittenButtons(pane, callbacks);
}

// =========================================================================
// 4. DATA & FORMULAE + DEFINITIONS FLASHCARDS SUBTAB
// =========================================================================
function renderFormulaeSubtab(body, state, callbacks) {
  const mode = state.physicsFormulaMode || 'sheet'; // 'sheet' | 'defs' | 'templates'
  const secFilter = state.physicsFormulaSection || 'all';
  const formulas = PHYSICS_FORMULA_SHEET.filter((f) => secFilter === 'all' || f.section === secFilter);

  if (mode === 'templates') {
    body.innerHTML = `
      <div class="phys-practice-wrap">
        <div class="phys-filter-bar">
          <div class="btn-row">
            <button class="btn btn-sm btn-outline" data-pfmode="sheet" type="button">📄 Data &amp; Formulae Sheet</button>
            <button class="btn btn-sm btn-outline" data-pfmode="defs" type="button">🃏 SEAB Definitions (${PHYSICS_DEFINITION_CARDS.length})</button>
            <button class="btn btn-sm btn-primary" data-pfmode="templates" type="button">🎯 Command Words &amp; Templates</button>
          </div>
        </div>

        <div class="lesson-section">
          <h3>🎯 Official SEAB 9478 Command Words (What Examiners Award Marks For)</h3>
          <div class="phys-sym-table-wrap">
            <table class="phys-sym-table">
              <thead><tr><th>Command Word</th><th>What Earns Full Marks</th><th>#1 Mistake That Loses Marks</th></tr></thead>
              <tbody>
                ${PHYSICS_COMMAND_WORDS.map(
                  (cw) => `<tr><td><span class="cmd-word-badge">${escapeHtml(cw.word)}</span></td><td>${formatRichText(cw.expectation)}</td><td class="muted">${formatRichText(cw.trap)}</td></tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="lesson-section">
          <h3>📝 High-Yield "Explain / Describe" Mark-Scheme Templates (Cause → Law → Effect)</h3>
          <div class="drill-list">
            ${PHYSICS_EXPLAIN_TEMPLATES.map(
              (tpl) => `
              <article class="concept-card">
                <div class="lesson-meta" style="margin-bottom:6px">
                  <span class="pillar-tag pillar-physics">${escapeHtml(tpl.topic)}</span>
                </div>
                <h4>${formatRichText(tpl.title)}</h4>
                <div class="concept-body lesson-prose">${formatRichText(tpl.template)}</div>
              </article>`
            ).join('')}
          </div>
        </div>
      </div>
    `;
    body.querySelectorAll('[data-pfmode]').forEach((b) =>
      b.addEventListener('click', () => callbacks.updateState({ physicsFormulaMode: b.dataset.pfmode }))
    );
    return;
  }

  if (mode === 'defs') {
    const deck = PHYSICS_DEFINITION_CARDS.filter((d) => secFilter === 'all' || d.section === secFilter);
    const idx = deck.length ? ((state.physicsDefIdx || 0) % deck.length + deck.length) % deck.length : 0;
    const card = deck[idx];
    const flipped = Boolean(state.physicsDefFlipped);

    body.innerHTML = `
      <div class="phys-practice-wrap">
        <div class="phys-filter-bar">
          <div class="btn-row">
            <button class="btn btn-sm btn-outline" data-pfmode="sheet" type="button">📄 Data &amp; Formulae Sheet</button>
            <button class="btn btn-sm btn-primary" data-pfmode="defs" type="button">🃏 SEAB Definitions (${PHYSICS_DEFINITION_CARDS.length})</button>
            <button class="btn btn-sm btn-outline" data-pfmode="templates" type="button">🎯 Command Words &amp; Templates</button>
          </div>
          <div class="filter-pills">
            ${SECTIONS.map(
              (s) =>
                `<button class="pill ${secFilter === s.id ? 'active' : ''}" data-pfsec="${s.id}" type="button">${escapeHtml(sectionPillLabel(s, PHYSICS_DEFINITION_CARDS.length))}</button>`
            ).join('')}
          </div>
        </div>

        ${
          card
            ? `
          <div class="flashcard-stage">
            <div class="flashcard-meta muted mono">Card ${idx + 1} / ${deck.length} · <span class="pillar-tag pillar-physics">${escapeHtml(card.topicCode)}</span></div>
            <div class="flashcard-box ${flipped ? 'flipped' : ''}" id="physDefCard" tabindex="0" role="button" aria-pressed="${flipped ? 'true' : 'false'}" title="Click or press Space/Enter to flip">
              <div class="fc-side-label">${flipped ? `SEAB 9478 DEFINITION · ${escapeHtml(card.topicCode)}` : 'DEFINE (CLICK OR PRESS SPACE / ENTER TO REVEAL)'}</div>
              ${
                flipped
                  ? `<div class="fc-content lesson-prose">
                      <h3 style="margin:0 0 10px">${formatRichText(card.term)}</h3>
                      <div>${formatRichText(card.definition)}</div>
                    </div>`
                  : `<div class="fc-content">
                      <h2 style="margin:8px 0 0">${formatRichText(card.term)}</h2>
                    </div>`
              }
            </div>
            <div class="btn-row" style="justify-content:center;margin-top:14px">
              <button class="btn btn-outline" id="btnPhysDefPrev" type="button">← Prev</button>
              <button class="btn btn-primary" id="btnPhysDefFlip" type="button">${flipped ? 'Hide Definition' : 'Reveal Definition'}</button>
              <button class="btn btn-outline" id="btnPhysDefNext" type="button">Next →</button>
            </div>
          </div>`
            : `<div class="empty-state muted">No definitions in this section.</div>`
        }
      </div>
    `;

    body.querySelectorAll('[data-pfmode]').forEach((b) =>
      b.addEventListener('click', () => callbacks.updateState({ physicsFormulaMode: b.dataset.pfmode }))
    );
    body.querySelectorAll('[data-pfsec]').forEach((b) =>
      b.addEventListener('click', () =>
        callbacks.updateState({ physicsFormulaSection: b.dataset.pfsec, physicsDefIdx: 0, physicsDefFlipped: false })
      )
    );
    const flip = () => callbacks.updateState({ physicsDefFlipped: !flipped });
    const defCardEl = body.querySelector('#physDefCard');
    defCardEl?.addEventListener('click', flip);
    defCardEl?.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        flip();
      }
    });
    body.querySelector('#btnPhysDefFlip')?.addEventListener('click', flip);
    body.querySelector('#btnPhysDefPrev')?.addEventListener('click', () =>
      callbacks.updateState({ physicsDefIdx: idx - 1, physicsDefFlipped: false })
    );
    body.querySelector('#btnPhysDefNext')?.addEventListener('click', () =>
      callbacks.updateState({ physicsDefIdx: idx + 1, physicsDefFlipped: false })
    );
    return;
  }

  body.innerHTML = `
    <div class="phys-practice-wrap">
      <div class="phys-filter-bar">
        <div class="btn-row">
          <button class="btn btn-sm btn-primary" data-pfmode="sheet" type="button">📄 Data &amp; Formulae Sheet</button>
          <button class="btn btn-sm btn-outline" data-pfmode="defs" type="button">🃏 SEAB Definitions (${PHYSICS_DEFINITION_CARDS.length})</button>
          <button class="btn btn-sm btn-outline" data-pfmode="templates" type="button">🎯 Command Words &amp; Templates</button>
        </div>
        <div class="filter-pills">
          ${SECTIONS.map(
            (s) =>
              `<button class="pill ${secFilter === s.id ? 'active' : ''}" data-pfsec="${s.id}" type="button">${escapeHtml(sectionPillLabel(s, PHYSICS_FORMULA_SHEET.length))}</button>`
          ).join('')}
        </div>
      </div>

      <div class="lesson-section">
        <h3>🔢 Official 9478 Data Constants (Provided on Papers 1, 2 &amp; 3)</h3>
        <div class="phys-sym-table-wrap">
          <table class="phys-sym-table">
            <thead><tr><th>Constant</th><th>Symbol</th><th>Value</th></tr></thead>
            <tbody>
              ${PHYSICS_DATA_CONSTANTS.map(
                (c) =>
                  `<tr><td>${escapeHtml(c.name)}</td><td class="mono">${formatRichText(c.symbol)}</td><td class="mono">${formatRichText(c.value)}</td></tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="lesson-section">
        <h3>📐 Key Equations (${formulas.length})</h3>
        <div class="formula-grid">
          ${formulas
            .map(
              (f) => `
            <div class="formula-card">
              <div class="formula-card-top">
                <span class="mod-code mono">${escapeHtml(f.topic)}</span>
                <span class="pillar-tag ${f.provided ? 'pillar-physics' : 'pillar-warn'}">${f.provided ? 'On Exam Sheet' : 'Memorise'}</span>
              </div>
              <div class="formula-name">${escapeHtml(f.name)}</div>
              <div class="formula-math">${formatRichText(f.formula)}</div>
              ${f.note ? `<div class="muted" style="font-size:12px;margin-top:6px">${formatRichText(f.note)}</div>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  body.querySelectorAll('[data-pfmode]').forEach((b) =>
    b.addEventListener('click', () => callbacks.updateState({ physicsFormulaMode: b.dataset.pfmode }))
  );
  body.querySelectorAll('[data-pfsec]').forEach((b) =>
    b.addEventListener('click', () =>
      callbacks.updateState({ physicsFormulaSection: b.dataset.pfsec, physicsDefIdx: 0, physicsDefFlipped: false })
    )
  );
}

function wireHandwrittenButtons(root, callbacks) {
  root.querySelectorAll('[data-phys-copy-hw]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.copyHandwrittenImage(btn.dataset.physCopyHw));
  });
  root.querySelectorAll('[data-phys-rm-hw]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.removeHandwrittenAnswer(btn.dataset.physRmHw));
  });
}
