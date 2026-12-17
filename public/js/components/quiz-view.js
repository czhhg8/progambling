// Quiz Studio & Worked-Answer Bank (Zero in-app AI — includes "Copy for Free AI" on every question)
import { OPEN_ENDED_DRILLS, WORKED_PROBLEMS } from '../data/quizzes.js';
import { BRAINTEASER_CATEGORIES, QUANT_BRAINTEASERS } from '../data/quant-brainteasers.js';
import { escapeHtml, formatRichText, isSafeImageDataUrl, renderMathInElementSafe } from './curriculum-view.js';
import {
  getMultiLevelHints,
  normalizeHintLevel,
  nextHintLevel,
  getHintButtonLabel,
  renderMultiLevelHintsHtml,
  buildMarkingCheckpoints
} from '../data/hints-rubrics.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

const PAPER_AVG_MIN_PER_MARK = 1.8; // Standard 180 min / 100 marks A-Level paper baseline
const TIER_META = {
  technical: {
    label: '⚡ Technical Rep',
    badgeClass: 'tier-technical',
    targetMinPerMark: 1.15,
    note: 'Fast fluency rep — beat 1.8m/mark to bank time'
  },
  intermediate: {
    label: '🎯 Intermediate',
    badgeClass: 'tier-intermediate',
    targetMinPerMark: 1.65,
    note: 'Core exam pace — steady & accurate'
  },
  prelim: {
    label: '🔥 Prelim',
    badgeClass: 'tier-prelim',
    targetMinPerMark: 2.15,
    note: 'Deep synthesis — spend banked time here'
  }
};

let activePacingTimer = { qid: null, intervalId: null, startedAt: 0, baseSec: 0 };

function stopActivePacingTimer(callbacks, qObj) {
  if (activePacingTimer.intervalId) {
    clearInterval(activePacingTimer.intervalId);
    activePacingTimer.intervalId = null;
  }
  if (activePacingTimer.qid && activePacingTimer.startedAt > 0) {
    const elapsed = activePacingTimer.baseSec + Math.max(0, Math.round((Date.now() - activePacingTimer.startedAt) / 1000));
    const q = qObj || OPEN_ENDED_DRILLS.find((x) => x.id === activePacingTimer.qid);
    if (q && elapsed > 0) {
      callbacks?.saveDrillPacing?.(q.id, {
        elapsedSec: elapsed,
        marks: q.marks || 6,
        tier: q.tier || 'intermediate'
      });
    }
  }
  activePacingTimer.qid = null;
  activePacingTimer.startedAt = 0;
  activePacingTimer.baseSec = 0;
}

function fmtMmSs(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function pacingTone(actualMpm, targetMpm) {
  if (actualMpm <= targetMpm * 1.05) return 'good';
  if (actualMpm <= targetMpm * 1.3) return 'mid';
  return 'low';
}

const NON_NUS_PILLARS = new Set(['h2math', 'h2fm', 'h3math', 'olympiad']);

export const SEAB_ALEVEL_MATH_RULES = `SEAB GCE A-Level Math (9758 / 9649 / 9820) Marking & Syllabus Conventions (MUST FOLLOW):
- Reciprocal graphs y = 1/f(x): A vertical asymptote x = a of y = f(x) becomes a standard x-intercept (a, 0) drawn as a closed/solid point. Do NOT deduct marks for showing (a, 0) as a closed point or x-intercept instead of an open hole (also accept an open hole if labelled (a, 0)).
- Syllabus Boundaries: Mathematical induction is NOT in the 9758 (H2 Math) or 9649 (H2 Further Math) syllabuses (only in 9820 H3 Math). For 9758 H2 Math, do NOT require or assume polar/exponential complex numbers, De Moivre's theorem, Argand loci, shortest distance between skew lines, triple products, method of differences, reduction formulae, parametric d^2y/dx^2, or parametric areas/volumes.
- Numerical answers: Accept exact forms or 3 significant figures (1 decimal place for angles in degrees) unless "exact" is requested.
- Graphing Calculator (GC) & MF26/MF27: Accept GC numerical values and standard MF26/MF27 formula-list results unless "algebraically", "without using a calculator", or "exact" is specified.
- Accept any mathematically equivalent valid method, vector equation form, or valid transformation sequence.`;

export function buildCopyForFreeAiPrompt({ code, title, question, rubric, officialSolution, studentWork, pillar }) {
  const isOly = pillar === 'olympiad';
  const isALevel = ['h2math', 'h2fm', 'h3math'].includes(pillar);
  const roleLine = isOly
    ? 'You are a rigorous International Mathematical Olympiad & SMO Coach.'
    : isALevel
      ? 'You are a rigorous Singapore GCE A-Level H2/H3 Mathematics Examiner.'
      : 'You are a rigorous NUS Mathematics & Quantitative Finance Professor.';
  const codeLabel = code ? (isOly || isALevel || code === 'CUSTOM' ? `[${code}] ` : `[NUS ${code}] `) : '';
  const syllabusBlock = isALevel ? `\n\n${SEAB_ALEVEL_MATH_RULES}` : '';
  return `${roleLine} Please grade my worked solution out of 10 step-by-step (or review my draft/question and give targeted hints if incomplete).${syllabusBlock}

Course / Problem: ${codeLabel}${title || 'Quantitative Practice Question'}

Question:
${question}

${rubric ? `Grading Rubric:\n${rubric}\n\n` : ''}${officialSolution ? `Reference Solution (for your verification):\n${officialSolution}\n\n` : ''}My Working / Answer / Query:
${studentWork ? studentWork : '(See my attached handwritten photo or walk me through this step-by-step!)'}

Please check every step, point out the exact line of any mathematical or conceptual mistake, and explain clearly using LaTeX.`;
}

export async function copyPromptWithToast(promptText, showToast) {
  try {
    await navigator.clipboard.writeText(promptText);
    showToast?.('Copied! Paste into free ChatGPT, Gemini, or Claude (with your photo if needed).', 'success');
  } catch {
    window.prompt('Copy this prompt and paste into free ChatGPT / Gemini / Claude:', promptText);
  }
}

export function renderQuizView(container, state, callbacks) {
  if (activePacingTimer.intervalId) {
    clearInterval(activePacingTimer.intervalId);
    activePacingTimer.intervalId = null;
  }
  const mode = state.quizMode === 'grader' || state.quizMode === 'brainteasers' ? state.quizMode : 'drill'; // 'drill' | 'grader' | 'brainteasers'
  const enabledWorked = WORKED_PROBLEMS.filter((p) => isPillarEnabled(state, p.pillar));
  const visibleWorked = enabledWorked.length > 0 ? enabledWorked : WORKED_PROBLEMS;
  const selectedProblem =
    visibleWorked.find((p) => p.id === state.selectedWorkedId) || visibleWorked[0];

  const enabledDrills = OPEN_ENDED_DRILLS.filter((q) => isPillarEnabled(state, q.pillar));
  const baseDrills = enabledDrills.length > 0 ? enabledDrills : OPEN_ENDED_DRILLS;
  const drillFilter =
    state.drillFilter && state.drillFilter !== 'all' && isPillarEnabled(state, state.drillFilter)
      ? state.drillFilter
      : 'all';
  const drillTierFilter = ['technical', 'intermediate', 'prelim'].includes(state.drillTierFilter)
    ? state.drillTierFilter
    : 'all';
  const courseFilter = state.quizCourseFilter || '';
  const matchesCourse = (code) => {
    if (!courseFilter) return true;
    const tokensA = String(code || '').split('/').map((s) => s.trim().toLowerCase()).filter(Boolean);
    const tokensB = String(courseFilter || '').split('/').map((s) => s.trim().toLowerCase()).filter(Boolean);
    return tokensA.some((t) => tokensB.includes(t));
  };
  const drillList = baseDrills.filter(
    (q) =>
      (drillFilter === 'all' || q.pillar === drillFilter) &&
      matchesCourse(q.moduleCode)
  );
  const matchingWorked = WORKED_PROBLEMS.find((p) => courseFilter && matchesCourse(p.moduleCode));
  const drillResponses = state.drillResponses || {};
  const workedNotes = state.workedNotes || {};
  const currentWorkedNote = String(workedNotes[selectedProblem.id] ?? '');
  const masteredCount = baseDrills.filter((q) => state.quizAnswers?.[q.id] === 'mastered').length;
  const btMasteredCount = QUANT_BRAINTEASERS.filter((b) => state.quizAnswers?.[b.id] === 'mastered').length;

  container.innerHTML = `
    <div class="quiz-shell">
      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${mode === 'drill' ? 'active' : ''}" data-qmode="drill">
            ✍️ Practice Questions${masteredCount > 0 ? ` (${masteredCount} Mastered)` : ''}
          </button>
          <button class="subtab ${mode === 'grader' ? 'active' : ''}" data-qmode="grader">
            📘 Exam Worked Derivations
          </button>
          <button class="subtab ${mode === 'brainteasers' ? 'active' : ''}" data-qmode="brainteasers">
            🎰 Quant Brainteasers &amp; Game Theory${btMasteredCount > 0 ? ` (${btMasteredCount} Mastered)` : ''}
          </button>
        </div>
      </div>

      ${
        mode === 'grader'
          ? renderWorkedBankMarkup({
              workedList: visibleWorked,
              selectedProblem,
              studentNotes: currentWorkedNote,
              showRefSol: Boolean(state.showRefSol),
              showDraftPreview: Boolean(state.showDraftPreview),
              handwritten: state.handwrittenAnswers?.[`worked-${selectedProblem.id}`]
            })
          : mode === 'brainteasers'
            ? renderBrainteasersMarkup({
                catFilter: state.btCategoryFilter || 'all',
                diffFilter: state.btDifficultyFilter || 'all',
                selectedBtId: state.btFocusId || '',
                drillResponses,
                masteryMap: state.quizAnswers || {},
                handwrittenAnswers: state.handwrittenAnswers || {},
                shownHints: state.shownHints || {}
              })
            : renderOpenEndedDrillMarkup({
                state,
                drillList,
                drillFilter,
                drillTierFilter,
                courseFilter,
                matchingWorked,
                drillResponses,
                drillPacing: state.drillPacing || {},
                masteryMap: state.quizAnswers || {},
                handwrittenAnswers: state.handwrittenAnswers || {},
                reviewFlags: state.reviewFlags || {},
                shownHints: state.shownHints || {}
              })
      }
    </div>
  `;

  container.querySelectorAll('.subtab[data-qmode]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.updateState({ quizMode: btn.dataset.qmode }));
  });

  if (mode === 'grader') {
    bindWorkedBankEvents(container, state, selectedProblem, callbacks);
  } else if (mode === 'brainteasers') {
    bindBrainteasersEvents(container, state, callbacks);
  } else {
    bindOpenEndedDrillEvents(container, state, callbacks);
  }

  renderMathInElementSafe(container);
}

function renderHandwrittenPreview(key, hw) {
  if (!isSafeImageDataUrl(hw?.imageDataUrl)) return '';
  const safeImg = escapeHtml(hw.imageDataUrl);
  const safeKey = escapeHtml(key);
  return `
    <div class="hw-attached-card">
      <div class="hw-attached-head">
        <span class="hw-attached-badge">✍️ Attached Handwritten Answer · <span class="muted" style="font-weight:500">🔍 Tap image to expand</span></span>
        <div class="hw-attached-actions">
          <button type="button" class="btn btn-xs btn-outline" data-hw-edit="${safeKey}">✏️ Edit</button>
          <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${safeKey}">📋 Copy Image</button>
          <a class="btn btn-xs btn-ghost" href="${safeImg}" download="${safeKey}.png">⬇ PNG</a>
          <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${safeKey}">🗑</button>
        </div>
      </div>
      <img src="${safeImg}" alt="Handwritten solution" class="hw-preview-img" data-hw-lightbox title="Tap to expand fullscreen" />
    </div>
  `;
}

function formatCodeBadge(pillar, code) {
  if (NON_NUS_PILLARS.has(pillar) || String(code || '').toUpperCase() === 'CUSTOM') {
    return code;
  }
  return `NUS ${code}`;
}

function renderWorkedBankMarkup({ workedList = WORKED_PROBLEMS, selectedProblem, studentNotes, showRefSol, showDraftPreview, handwritten }) {
  const hwKey = `worked-${selectedProblem.id}`;
  const codeBadge = formatCodeBadge(selectedProblem.pillar, selectedProblem.moduleCode);
  return `
    <div class="grader-grid">
      <aside class="problem-sidebar">
        <div class="sidebar-head">
          <h4>Exam Worked Bank</h4>
          <span class="muted">Type working or solve on paper, then copy for free AI</span>
        </div>
        <div class="problem-list">
          ${workedList.map(
            (p) => `
            <button class="problem-item ${p.id === selectedProblem.id ? 'active' : ''}" data-wp-id="${p.id}">
              <div class="module-item-top">
                <span class="mod-code pillar-${p.pillar}">${p.moduleCode}</span>
                <span class="mod-meta">${p.difficulty}</span>
              </div>
              <div class="module-item-title">${p.title}</div>
            </button>`
          ).join('')}
        </div>
      </aside>

      <section class="grader-main">
        <div class="problem-card">
          <div class="lesson-hero-top">
            <span class="pillar-tag pillar-${selectedProblem.pillar}">${codeBadge}${selectedProblem.courseName ? ` · ${selectedProblem.courseName}` : ''}</span>
            <span class="difficulty-tag">${selectedProblem.difficulty}</span>
          </div>
          <h3>${selectedProblem.title}</h3>
          <div class="lesson-prose">${formatRichText(selectedProblem.prompt)}</div>
        </div>

        <div class="upload-card">
          <div class="notes-row" style="margin-top:0">
            <div class="notes-label-bar">
              <label class="label-caps" for="studentNotesInput">Your Working / Answer / Query (Auto-saved · Supports LaTeX $...$ / $$...$$)</label>
              <button class="btn btn-xs btn-ghost" id="btnToggleDraftPreview" type="button">
                ${showDraftPreview ? 'Hide Math Preview' : 'Preview LaTeX'}
              </button>
            </div>
            <textarea id="studentNotesInput" class="input-dark" rows="6" placeholder="Type your derivation, draft answer, or question here (or leave blank if pasting with a handwritten photo into free ChatGPT / Gemini / Claude)...">${escapeHtml(studentNotes)}</textarea>
            ${
              showDraftPreview
                ? `<div class="draft-preview-box lesson-prose" id="draftMathPreview">${studentNotes.trim() ? formatRichText(studentNotes) : '<span class="muted">Type LaTeX math above to preview it rendered here.</span>'}</div>`
                : ''
            }
          </div>

          ${renderHandwrittenPreview(hwKey, handwritten)}

          <div class="grader-actions">
            <button class="btn btn-primary btn-lg" id="btnWorkedStylus" type="button">
              ✏️ Write with Stylus
            </button>
            <button class="btn btn-outline btn-lg" id="btnCopyForFreeAi">
              📋 Copy for Free AI
            </button>
            <button class="btn btn-outline" id="btnToggleRefSol">
              ${showRefSol ? 'Hide Official Solution' : 'Reveal Official Reference Solution'}
            </button>
          </div>
        </div>

        ${
          showRefSol
            ? `<div class="ref-solution-card">
                <h4>📘 Official Reference Solution & Rubric</h4>
                <div class="lesson-prose">${formatRichText(selectedProblem.referenceSolution)}</div>
                <div class="rubric-box">
                  <strong>Grading Rubric:</strong>
                  <div class="lesson-prose">${formatRichText(selectedProblem.rubric)}</div>
                </div>
              </div>`
            : ''
        }
      </section>
    </div>
  `;
}

function bindWorkedBankEvents(container, state, selectedProblem, callbacks) {
  container.querySelectorAll('.problem-item[data-wp-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState({
        selectedWorkedId: btn.dataset.wpId,
        showRefSol: false
      });
    });
  });

  container.querySelector('#studentNotesInput')?.addEventListener('input', (e) => {
    const val = e.target.value;
    callbacks.saveWorkedNote(selectedProblem.id, val);
    const prev = container.querySelector('#draftMathPreview');
    if (prev) {
      prev.innerHTML = val.trim()
        ? formatRichText(val)
        : '<span class="muted">Type LaTeX math above to preview it rendered here.</span>';
      renderMathInElementSafe(prev);
    }
  });

  container.querySelector('#btnToggleDraftPreview')?.addEventListener('click', () => {
    callbacks.updateState({ showDraftPreview: !state.showDraftPreview });
  });

  container.querySelector('#btnToggleRefSol')?.addEventListener('click', () => {
    callbacks.updateState({ showRefSol: !state.showRefSol });
  });

  container.querySelector('#btnWorkedStylus')?.addEventListener('click', () => {
    callbacks.openScratchpadFor({
      key: `worked-${selectedProblem.id}`,
      title: `${selectedProblem.moduleCode} · ${selectedProblem.title}`,
      prompt: selectedProblem.prompt,
      attachMode: true
    });
  });

  container.querySelectorAll('[data-hw-edit]').forEach((el) => {
    el.addEventListener('click', () => {
      callbacks.openScratchpadFor({
        key: el.dataset.hwEdit,
        title: `${selectedProblem.moduleCode} · ${selectedProblem.title}`,
        prompt: selectedProblem.prompt,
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

  container.querySelector('#btnCopyForFreeAi')?.addEventListener('click', () => {
    const hwKey = `worked-${selectedProblem.id}`;
    const hasHw = Boolean(state.handwrittenAnswers?.[hwKey]?.imageDataUrl);
    const typed = String(state.workedNotes?.[selectedProblem.id] ?? '').trim();
    const studentWork = [
      typed,
      hasHw ? '(My handwritten working is attached as an image — please grade the attached image!)' : ''
    ]
      .filter(Boolean)
      .join('\n\n');
    const prompt = buildCopyForFreeAiPrompt({
      code: selectedProblem.moduleCode,
      title: selectedProblem.title,
      question: selectedProblem.prompt,
      rubric: selectedProblem.rubric,
      officialSolution: selectedProblem.referenceSolution,
      studentWork,
      pillar: selectedProblem.pillar
    });
    copyPromptWithToast(prompt, callbacks.showToast);
  });
}

function inferBannerPillar(courseFilter, drillList) {
  if (drillList[0]?.pillar) return drillList[0].pillar;
  const cf = String(courseFilter || '').toUpperCase();
  if (cf.includes('9758')) return 'h2math';
  if (cf.includes('9649')) return 'h2fm';
  if (cf.includes('9820')) return 'h3math';
  if (cf.includes('OLY') || cf.includes('SMO')) return 'olympiad';
  if (cf.startsWith('MA') || cf.startsWith('ST')) return 'math';
  if (cf.startsWith('CS') || cf.startsWith('DSA')) return 'computing';
  return 'finance';
}

function renderPacingSummaryCard(drillPacing) {
  const entries = Object.values(drillPacing || {}).filter((e) => e && e.elapsedSec > 0 && e.marks > 0);
  const byTier = { technical: { sec: 0, marks: 0, cnt: 0 }, intermediate: { sec: 0, marks: 0, cnt: 0 }, prelim: { sec: 0, marks: 0, cnt: 0 } };
  let totalSec = 0;
  let totalMarks = 0;
  for (const e of entries) {
    const t = byTier[e.tier] ? e.tier : 'intermediate';
    byTier[t].sec += e.elapsedSec;
    byTier[t].marks += e.marks;
    byTier[t].cnt += 1;
    totalSec += e.elapsedSec;
    totalMarks += e.marks;
  }
  const overallMpm = totalMarks > 0 ? (totalSec / 60) / totalMarks : null;
  const savedPer100m = overallMpm !== null ? Math.round((PAPER_AVG_MIN_PER_MARK - overallMpm) * 100) : null;

  return `
    <div class="pacing-summary-card">
      <div>
        <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--sky)">⏱️ Exam Pacing Analytics · Full Paper Baseline: ${PAPER_AVG_MIN_PER_MARK.toFixed(1)} min/mark</div>
        <div class="muted" style="font-size:12.5px;margin-top:2px">
          ${
            overallMpm !== null
              ? `Your logged pace: <strong class="mono">${overallMpm.toFixed(2)} min/mark</strong> across ${entries.length} timed ${entries.length === 1 ? 'question' : 'questions'} · ${
                  savedPer100m >= 0
                    ? `<span class="pos"><strong>+${savedPer100m} min banked</strong> per 100m paper for hard synthesis</span>`
                    : `<span class="neg"><strong>${savedPer100m} min</strong> vs 180-min paper budget</span>`
                }`
              : 'Time your Technical Reps faster than 1.8 min/mark so you bank extra minutes for Prelim synthesis questions.'
          }
        </div>
      </div>
      <div class="pacing-summary-tiers">
        ${(['technical', 'intermediate', 'prelim']).map((tierKey) => {
          const meta = TIER_META[tierKey];
          const b = byTier[tierKey];
          const actual = b.marks > 0 ? (b.sec / 60) / b.marks : null;
          const tone = actual !== null ? pacingTone(actual, meta.targetMinPerMark) : '';
          return `<div class="pacing-tier-chip">
            <span style="font-weight:700">${meta.label}</span>
            <span class="mono muted">Target ${meta.targetMinPerMark.toFixed(2)}m/mk</span>
            <span class="mono ${tone ? (tone === 'good' ? 'pos' : tone === 'low' ? 'neg' : 'warn') : 'muted'}">
              ${actual !== null ? `You: ${actual.toFixed(2)}m/mk` : 'Not timed yet'}
            </span>
          </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

function renderOpenEndedDrillMarkup({ state, drillList, drillFilter, drillTierFilter, courseFilter, matchingWorked, drillResponses, drillPacing = {}, masteryMap, handwrittenAnswers, reviewFlags = {}, shownHints = {} }) {
  const bannerPillar = courseFilter ? inferBannerPillar(courseFilter, drillList) : 'finance';
  const bannerBadge = formatCodeBadge(bannerPillar, courseFilter);

  return `
    <div class="drill-container">
      ${renderPacingSummaryCard(drillPacing)}
      ${
        courseFilter
          ? `<div class="course-filter-banner">
              <div>
                <span class="mod-code pillar-${bannerPillar}">${escapeHtml(bannerBadge)}</span>
                <strong>Showing practice questions for ${escapeHtml(courseFilter)}</strong>
              </div>
              <div class="course-filter-actions">
                ${
                  matchingWorked
                    ? `<button class="btn btn-sm btn-outline" data-jump-worked="${matchingWorked.id}">Also Open ${escapeHtml(courseFilter)} Exam Derivation →</button>`
                    : ''
                }
                <button class="btn btn-sm btn-ghost" id="btnClearCourseFilter">Show All Questions</button>
              </div>
            </div>`
          : ''
      }
      <div class="drill-toolbar">
        <div class="pillar-pills">
          <button class="pill ${drillFilter === 'all' && !courseFilter ? 'active' : ''}" data-dfilter="all">All</button>
          ${isPillarEnabled(state, 'h2math') ? `<button class="pill ${drillFilter === 'h2math' && !courseFilter ? 'active' : ''}" data-dfilter="h2math">H2 Math</button>` : ''}
          ${isPillarEnabled(state, 'h2fm') ? `<button class="pill ${drillFilter === 'h2fm' && !courseFilter ? 'active' : ''}" data-dfilter="h2fm">H2 FM</button>` : ''}
          ${isPillarEnabled(state, 'h3math') ? `<button class="pill ${drillFilter === 'h3math' && !courseFilter ? 'active' : ''}" data-dfilter="h3math">H3 Math</button>` : ''}
          ${isPillarEnabled(state, 'olympiad') ? `<button class="pill ${drillFilter === 'olympiad' && !courseFilter ? 'active' : ''}" data-dfilter="olympiad">Olympiad</button>` : ''}
          ${isPillarEnabled(state, 'math') ? `<button class="pill ${drillFilter === 'math' && !courseFilter ? 'active' : ''}" data-dfilter="math">NUS Math</button>` : ''}
          ${isPillarEnabled(state, 'finance') ? `<button class="pill ${drillFilter === 'finance' && !courseFilter ? 'active' : ''}" data-dfilter="finance">NUS QF</button>` : ''}
          ${isPillarEnabled(state, 'computing') ? `<button class="pill ${drillFilter === 'computing' && !courseFilter ? 'active' : ''}" data-dfilter="computing">Computing</button>` : ''}
        </div>
        <button class="btn btn-sm btn-ghost" id="btnResetDrill">Reset Mastery</button>
      </div>

      <div class="open-drill-list">
        ${drillList
          .map((q, idx) => {
            const resp = drillResponses[q.id] || {};
            const isMastered = masteryMap[q.id] === 'mastered';
            const flagKey = `drill:${q.id}`;
            const isFlagged = Boolean(reviewFlags[flagKey]);
            const hintLevel = normalizeHintLevel(shownHints[flagKey]);
            const hintsArr = hintLevel > 0
              ? getMultiLevelHints({ prompt: q.question, topic: q.courseName, isPhysics: false })
              : [];
            const tierKey = TIER_META[q.tier] ? q.tier : 'intermediate';
            const tMeta = TIER_META[tierKey];
            const marks = Number(q.marks) || 6;
            const targetSec = Math.round(marks * tMeta.targetMinPerMark * 60);
            const pacingRec = drillPacing[q.id];
            const savedSec = pacingRec?.elapsedSec || 0;
            const actualMpm = savedSec > 0 ? (savedSec / 60) / marks : null;
            const clockTone = actualMpm !== null ? pacingTone(actualMpm, tMeta.targetMinPerMark) : '';
            const hasTaggedScheme = /\[[MAB]\d+\]/.test(String(q.modelSolution || ''));
            const checkpoints = resp.showModel && hasTaggedScheme
              ? buildMarkingCheckpoints({ prompt: q.question, solution: q.modelSolution, totalMarks: marks, answerOnly: false, isPhysics: false })
              : [];
            return `
            <div class="drill-card open-drill-card ${isMastered ? 'is-correct' : ''}">
              <div class="drill-q-head">
                <div class="course-badge-row">
                  <span class="mod-code pillar-${q.pillar}">${formatCodeBadge(q.pillar, q.moduleCode)}</span>
                  <span class="tier-badge ${tMeta.badgeClass}">${tMeta.label}</span>
                  <span class="score-pill mid mono">[${marks}m]</span>
                </div>
                <span class="muted">Q${idx + 1} · ${escapeHtml(q.courseName || '')}</span>
              </div>

              <div class="pacing-bar-row">
                <span class="pacing-clock mono ${clockTone}" data-pace-clock="${q.id}">${fmtMmSs(savedSec)}</span>
                <span class="muted mono" style="font-size:11.5px">Target: ${fmtMmSs(targetSec)} (${tMeta.targetMinPerMark.toFixed(2)} min/m)</span>
                <button class="btn btn-xs btn-outline" data-pace-toggle="${q.id}" type="button">▶ Start Timer</button>
                <button class="btn btn-xs btn-ghost" data-pace-reset="${q.id}" type="button" ${savedSec > 0 ? '' : 'style="display:none"'}>↺ Reset</button>
                <span class="muted" style="font-size:11.5px;margin-left:auto" data-pace-status="${q.id}">
                  ${
                    actualMpm !== null
                      ? `<strong class="mono">${actualMpm.toFixed(2)} min/m</strong> (${actualMpm <= PAPER_AVG_MIN_PER_MARK ? `banked ${((PAPER_AVG_MIN_PER_MARK - actualMpm) * marks).toFixed(1)}m vs paper avg` : `+${((actualMpm - PAPER_AVG_MIN_PER_MARK) * marks).toFixed(1)}m vs paper avg`})`
                      : escapeHtml(tMeta.note)
                  }
                </span>
              </div>

              <div class="drill-q-text lesson-prose">${formatRichText(q.question)}</div>
              ${q.diagramSvg ? `<div class="exam-q-diagram">${q.diagramSvg}</div>` : ''}

              <textarea
                class="input-dark open-answer-box"
                data-answer-qid="${q.id}"
                rows="4"
                placeholder="Write your working, proof, draft answer, or question here (auto-saved locally) — then click 'Copy for Free AI' to paste into ChatGPT / Gemini / Claude..."
              >${escapeHtml(resp.text || '')}</textarea>

              ${renderHandwrittenPreview(`drill-${q.id}`, handwrittenAnswers[`drill-${q.id}`])}

              <div class="open-drill-actions">
                <button class="btn btn-sm btn-primary" data-stylus-qid="${q.id}" type="button">
                  ✏️ Write with Stylus
                </button>
                <button class="btn btn-sm btn-outline" data-drill-hint="${q.id}" type="button">
                  ${getHintButtonLabel(hintLevel)}
                </button>
                <button class="btn btn-sm ${isFlagged ? 'btn-flagged' : 'btn-ghost'}" data-drill-flag="${escapeHtml(flagKey)}" type="button" title="Flag for Review & Radar">
                  ${isFlagged ? '🚩 Flagged' : '🚩 Flag'}
                </button>
                <button class="btn btn-sm btn-outline" data-copy-ai-qid="${q.id}">
                  📋 Copy for Free AI
                </button>
                <button class="btn btn-sm btn-outline" data-toggle-model="${q.id}">
                  ${resp.showModel ? 'Hide Model Working' : 'Reveal Model Working & Mark Scheme'}
                </button>
                <button class="btn btn-sm ${isMastered ? 'btn-success' : 'btn-ghost'}" data-toggle-master="${q.id}">
                  ${isMastered ? '✓ Mastered' : 'Mark Mastered'}
                </button>
              </div>

              <div class="hint-box lesson-prose" data-drill-hint-box="${q.id}" ${hintLevel > 0 ? '' : 'style="display:none"'}>
                ${hintLevel > 0 ? renderMultiLevelHintsHtml(hintsArr, hintLevel, formatRichText) : ''}
              </div>

              ${
                resp.showModel
                  ? `<div class="drill-explain">
                      <div class="model-head">📘 Model Working & Mark Scheme (${q.moduleCode})</div>
                      ${
                        checkpoints.length
                          ? `<div class="m1a1-checklist" style="margin:0 0 10px">
                              <div class="m1a1-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                                <span>✓ M1 / A1 / B1 Self-Marking Checklist (${marks} Marks)</span>
                                <span class="mono" data-drill-cp-tally="${q.id}" style="color:var(--text-strong)">0 / ${marks} checked</span>
                              </div>
                              <div class="m1a1-list">
                                ${checkpoints
                                  .map(
                                    (cp) => `<label class="m1a1-item">
                                      <input type="checkbox" data-drill-cp-q="${q.id}" data-drill-cp-marks="${cp.marks}" data-drill-cp-max="${marks}" />
                                      <span class="m1a1-code mono">${escapeHtml(cp.code)}</span>
                                      <span class="lesson-prose" style="display:inline">${formatRichText(cp.label).replace(/^<p>|<\/p>$/g, '')}</span>
                                    </label>`
                                  )
                                  .join('')}
                              </div>
                            </div>`
                          : ''
                      }
                      <div class="lesson-prose">${formatRichText(q.modelSolution)}</div>
                      ${q.rubric ? `<div class="rubric-mini lesson-prose"><strong>Rubric:</strong> ${formatRichText(q.rubric)}</div>` : ''}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('') || '<div class="empty-note">No practice questions match this filter. Try switching tracks or levels above.</div>'}
      </div>

      ${
        drillList.length > 0 && courseFilter
          ? `<div class="drill-next-bridge">
              <div>
                <strong>Ready for timed exam practice?</strong>
                <span class="muted" style="font-size:12.5px;display:block">Test yourself under timed conditions once you feel comfortable with these questions.</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                <button type="button" class="btn btn-sm btn-primary" data-advance-tab="hub">🎲 Try Timed Mixed Drill →</button>
                <button type="button" class="btn btn-sm btn-outline" data-advance-tab="exams">📝 Sit Final Exam →</button>
              </div>
            </div>`
          : ''
      }
    </div>
  `;
}

function bindOpenEndedDrillEvents(container, state, callbacks) {
  if (!state.drillResponses) state.drillResponses = {};

  container.querySelectorAll('.pill[data-dfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActivePacingTimer(callbacks);
      callbacks.updateState({ drillFilter: btn.dataset.dfilter, quizCourseFilter: '' });
    });
  });

  const startPacingTimerFor = (qid) => {
    const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
    if (!q || activePacingTimer.qid === qid) return;
    const tierKey = TIER_META[q.tier] ? q.tier : 'intermediate';
    const tMeta = TIER_META[tierKey];
    const marks = Number(q.marks) || 6;

    stopActivePacingTimer(callbacks);
    const baseSec = state.drillPacing?.[qid]?.elapsedSec || 0;
    activePacingTimer = {
      qid,
      baseSec,
      startedAt: Date.now(),
      intervalId: null
    };
    const toggleBtn = container.querySelector(`[data-pace-toggle="${qid}"]`);
    if (toggleBtn) {
      toggleBtn.textContent = '⏸ Pause & Log';
      toggleBtn.classList.remove('btn-outline');
      toggleBtn.classList.add('btn-primary');
    }
    const resetBtn = container.querySelector(`[data-pace-reset="${qid}"]`);
    if (resetBtn) resetBtn.style.display = '';

    activePacingTimer.intervalId = setInterval(() => {
      const curSec = activePacingTimer.baseSec + Math.max(0, Math.round((Date.now() - activePacingTimer.startedAt) / 1000));
      const clockEl = container.querySelector(`[data-pace-clock="${qid}"]`);
      const statusEl = container.querySelector(`[data-pace-status="${qid}"]`);
      const mpm = (curSec / 60) / marks;
      const tone = pacingTone(mpm, tMeta.targetMinPerMark);
      if (clockEl) {
        clockEl.textContent = fmtMmSs(curSec);
        clockEl.className = `pacing-clock mono ${tone}`;
      }
      if (statusEl) {
        statusEl.innerHTML = `<strong class="mono">${mpm.toFixed(2)} min/m</strong> (Target ${tMeta.targetMinPerMark.toFixed(2)}m/m)`;
      }
    }, 1000);
  };

  container.querySelectorAll('[data-pace-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.paceToggle;
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
      if (!q) return;

      if (activePacingTimer.qid === qid) {
        stopActivePacingTimer(callbacks, q);
        callbacks.updateState({});
        return;
      }

      startPacingTimerFor(qid);
    });
  });

  container.querySelectorAll('[data-pace-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.paceReset;
      if (activePacingTimer.qid === qid) {
        if (activePacingTimer.intervalId) clearInterval(activePacingTimer.intervalId);
        activePacingTimer = { qid: null, intervalId: null, startedAt: 0, baseSec: 0 };
      }
      callbacks.saveDrillPacing?.(qid, null);
      callbacks.updateState({});
    });
  });

  container.querySelector('#btnClearCourseFilter')?.addEventListener('click', () => {
    callbacks.updateState({ quizCourseFilter: '', drillFilter: 'all' });
  });

  container.querySelector('[data-jump-worked]')?.addEventListener('click', (e) => {
    const wpId = e.currentTarget.dataset.jumpWorked;
    callbacks.updateState({ quizMode: 'grader', selectedWorkedId: wpId });
  });

  container.querySelectorAll('[data-answer-qid]').forEach((ta) => {
    ta.addEventListener('input', (e) => {
      callbacks.saveDrillResponse(ta.dataset.answerQid, e.target.value);
    });
  });

  container.querySelectorAll('[data-stylus-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === btn.dataset.stylusQid);
      if (!q) return;
      if (activePacingTimer.qid !== q.id) startPacingTimerFor(q.id);
      callbacks.openScratchpadFor({
        key: `drill-${q.id}`,
        title: `${q.moduleCode} · ${q.courseName}`,
        prompt: q.question,
        diagramSvg: q.diagramSvg || '',
        attachMode: true
      });
    });
  });

  container.querySelectorAll('[data-hw-edit]').forEach((el) => {
    el.addEventListener('click', () => {
      const qid = el.dataset.hwEdit.replace(/^drill-/, '');
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
      if (!q) return;
      if (activePacingTimer.qid !== q.id) startPacingTimerFor(q.id);
      callbacks.openScratchpadFor({
        key: el.dataset.hwEdit,
        title: `${q.moduleCode} · ${q.courseName}`,
        prompt: q.question,
        diagramSvg: q.diagramSvg || '',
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

  container.querySelectorAll('[data-copy-ai-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.copyAiQid;
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
      if (!q) return;
      const hasHw = Boolean(state.handwrittenAnswers?.[`drill-${q.id}`]?.imageDataUrl);
      const typed = String(state.drillResponses[qid]?.text ?? '').trim();
      const studentWork = [
        typed,
        hasHw ? '(My handwritten working is attached as an image — please grade the attached image!)' : ''
      ]
        .filter(Boolean)
        .join('\n\n');
      const prompt = buildCopyForFreeAiPrompt({
        code: q.moduleCode,
        title: q.courseName,
        question: q.question,
        rubric: q.rubric,
        officialSolution: q.modelSolution,
        studentWork,
        pillar: q.pillar
      });
      copyPromptWithToast(prompt, callbacks.showToast);
    });
  });

  container.querySelectorAll('[data-drill-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.drillHint;
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
      if (!q) return;
      if (!state.shownHints) state.shownHints = {};
      const key = `drill:${qid}`;
      const next = nextHintLevel(state.shownHints[key]);
      state.shownHints[key] = next;
      btn.textContent = getHintButtonLabel(next);
      const box = container.querySelector(`[data-drill-hint-box="${qid}"]`);
      if (box) {
        if (next > 0) {
          const hintsArr = getMultiLevelHints({
            prompt: q.question,
            solution: q.modelSolution,
            topic: q.courseName,
            isPhysics: false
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

  container.querySelectorAll('[data-drill-flag]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.toggleReviewFlag?.(btn.dataset.drillFlag));
  });

  container.querySelectorAll('[data-toggle-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.toggleModel;
      const cur = state.drillResponses[qid] || {};
      state.drillResponses[qid] = { ...cur, showModel: !cur.showModel };
      callbacks.updateState({ drillResponses: { ...state.drillResponses } });
    });
  });

  container.querySelectorAll('[data-toggle-master]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.toggleMaster;
      const cur = state.quizAnswers?.[qid] === 'mastered';
      callbacks.recordQuizAnswer(qid, cur ? null : 'mastered');
    });
  });

  container.querySelectorAll('[data-drill-cp-q]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const qid = chk.dataset.drillCpQ;
      const maxM = Number(chk.dataset.drillCpMax) || 6;
      let sum = 0;
      container.querySelectorAll(`[data-drill-cp-q="${qid}"]`).forEach((box) => {
        if (box.checked) sum += Number(box.dataset.drillCpMarks) || 0;
      });
      const clamped = Math.min(maxM, Math.round(sum * 100) / 100);
      const tally = container.querySelector(`[data-drill-cp-tally="${qid}"]`);
      if (tally) tally.textContent = `${clamped} / ${maxM} checked`;
    });
  });

  container.querySelectorAll('[data-advance-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActivePacingTimer(callbacks);
      callbacks.updateState({ drillTierFilter: btn.dataset.advanceTier });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  container.querySelectorAll('[data-advance-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActivePacingTimer(callbacks);
      callbacks.switchTab?.(btn.dataset.advanceTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  container.querySelector('#btnResetDrill')?.addEventListener('click', () => {
    const masteredCount = OPEN_ENDED_DRILLS.filter((q) => state.quizAnswers?.[q.id] === 'mastered').length;
    if (masteredCount === 0) {
      callbacks.showToast?.('No mastered questions to reset.', 'info');
      return;
    }
    if (!window.confirm(`Reset mastery checkmarks across all ${masteredCount} mastered quiz questions?`)) {
      return;
    }
    callbacks.resetQuizAnswers();
    callbacks.showToast?.('Quiz mastery reset.', 'info');
  });
}

function renderBrainteasersMarkup({
  catFilter,
  diffFilter,
  selectedBtId,
  drillResponses,
  masteryMap,
  handwrittenAnswers,
  shownHints
}) {
  const filtered = QUANT_BRAINTEASERS.filter((b) => {
    if (selectedBtId) return b.id === selectedBtId;
    if (catFilter !== 'all' && b.category !== catFilter) return false;
    if (diffFilter !== 'all' && b.difficulty.toLowerCase() !== diffFilter) return false;
    return true;
  });

  const masteredTotal = QUANT_BRAINTEASERS.filter((b) => masteryMap[b.id] === 'mastered').length;

  return `
    <div class="drill-shell">
      <div class="drill-header-card">
        <div>
          <div class="label-caps" style="color:var(--emerald)">QUANT INTERVIEW &amp; GAME THEORY GYM</div>
          <h2 style="margin:2px 0 4px">🎰 Quant Brainteasers &amp; Game Theory${masteredTotal > 0 ? ` (${masteredTotal} Mastered)` : ''}</h2>
          <p class="muted" style="margin:0;max-width:700px">
            Classic Jane Street, Citadel, and Olympiad-style puzzles in optimal stopping, Markov waiting times, auctions, Kelly sizing, market making, and Bayesian paradoxes. Topic tags stay hidden until you reveal the solution!
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn btn-sm btn-primary" id="btnBtRandom">🎲 Random Unmastered</button>
          ${
            selectedBtId
              ? `<button type="button" class="btn btn-sm btn-outline" id="btnBtShowAll">Show All</button>`
              : ''
          }
        </div>
      </div>

      <div class="filter-bar" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
        <div class="filter-pills">
          ${BRAINTEASER_CATEGORIES.map((c) => {
            const cnt =
              c.id === 'all'
                ? QUANT_BRAINTEASERS.length
                : QUANT_BRAINTEASERS.filter((b) => b.category === c.id).length;
            return `<button type="button" class="pill ${!selectedBtId && catFilter === c.id ? 'active' : ''}" data-bt-cat="${c.id}">${escapeHtml(c.id === 'all' ? 'All' : c.label)} (${cnt})</button>`;
          }).join('')}
        </div>
        <select id="selBtDiff" class="input-dark" style="width:auto">
          <option value="all" ${diffFilter === 'all' ? 'selected' : ''}>All Difficulties</option>
          <option value="classic" ${diffFilter === 'classic' ? 'selected' : ''}>Classic</option>
          <option value="medium" ${diffFilter === 'medium' ? 'selected' : ''}>Medium</option>
          <option value="hard" ${diffFilter === 'hard' ? 'selected' : ''}>Hard</option>
        </select>
      </div>

      <div class="drill-list">
        ${filtered
          .map((bt) => {
            const resp = drillResponses[bt.id] || { text: '', showModel: false };
            const isMastered = masteryMap[bt.id] === 'mastered';
            const hwKey = `bt-${bt.id}`;
            const hw = handwrittenAnswers[hwKey];
            const hintOn = Boolean(shownHints[`bt:${bt.id}`]);
            const diffCls =
              bt.difficulty === 'Hard' ? 'low' : bt.difficulty === 'Medium' ? 'mid' : 'good';

            return `
              <article class="drill-card ${isMastered ? 'mastered' : ''}" id="bt-card-${bt.id}">
                <div class="drill-card-head">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="mod-code pillar-finance mono">${escapeHtml(bt.code)}</span>
                    <span class="score-pill ${diffCls} mono">${escapeHtml(bt.difficulty)}</span>
                    <strong style="font-size:15px;color:var(--text-strong)">${escapeHtml(bt.title)}</strong>
                    ${
                      resp.showModel
                        ? `<span class="pillar-tag pillar-computing">${escapeHtml(bt.categoryLabel)}</span>`
                        : ''
                    }
                  </div>
                  <button type="button" class="btn btn-xs ${isMastered ? 'btn-success' : 'btn-outline'}" data-bt-master="${bt.id}">
                    ${isMastered ? '✓ Mastered' : 'Mark Mastered'}
                  </button>
                </div>

                <div class="lesson-prose">${formatRichText(bt.question)}</div>

                <div class="hint-box" data-bt-hint-box="${bt.id}" style="${hintOn ? '' : 'display:none'}">
                  <strong>💡 Strategic Hint:</strong> ${formatRichText(bt.hint)}
                </div>

                <textarea
                  class="input-dark"
                  rows="3"
                  data-bt-input="${bt.id}"
                  placeholder="Write your derivation, expected value calculation, or strategy here (or use Stylus Scratchpad)..."
                >${escapeHtml(resp.text || '')}</textarea>

                ${renderHandwrittenPreview(hwKey, hw)}

                <div class="drill-actions">
                  <button type="button" class="btn btn-sm btn-primary" data-bt-sp="${bt.id}">✏️ Stylus Scratchpad</button>
                  <button type="button" class="btn btn-sm btn-outline" data-bt-hint="${bt.id}">
                    ${hintOn ? '💡 Hide Hint' : '💡 Hint'}
                  </button>
                  <button type="button" class="btn btn-sm btn-outline" data-bt-copy="${bt.id}">📋 Copy for Free AI</button>
                  <button type="button" class="btn btn-sm ${resp.showModel ? 'btn-outline' : 'btn-primary'}" data-bt-model="${bt.id}">
                    ${resp.showModel ? '🙈 Hide Solution' : '📘 Reveal Answer & Proof'}
                  </button>
                </div>

                ${
                  resp.showModel
                    ? `<div class="model-solution-box">
                        <div class="callout-tip" style="margin:0 0 10px"><strong>Answer Key:</strong> ${formatRichText(bt.answerKey)}</div>
                        <div class="lesson-prose">${formatRichText(bt.modelSolution)}</div>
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
}

function bindBrainteasersEvents(container, state, callbacks) {
  container.querySelectorAll('[data-bt-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState({ btCategoryFilter: btn.dataset.btCat, btFocusId: '' });
    });
  });

  container.querySelector('#selBtDiff')?.addEventListener('change', (e) => {
    callbacks.updateState({ btDifficultyFilter: e.target.value, btFocusId: '' });
  });

  container.querySelector('#btnBtShowAll')?.addEventListener('click', () => {
    callbacks.updateState({ btFocusId: '' });
  });

  container.querySelector('#btnBtRandom')?.addEventListener('click', () => {
    const unmastered = QUANT_BRAINTEASERS.filter((b) => state.quizAnswers?.[b.id] !== 'mastered');
    const pool = unmastered.length ? unmastered : QUANT_BRAINTEASERS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      callbacks.updateState({ btFocusId: picked.id });
    }
  });

  container.querySelectorAll('[data-bt-input]').forEach((ta) => {
    ta.addEventListener('input', () => {
      callbacks.saveDrillResponse?.(ta.dataset.btInput, ta.value);
    });
  });

  container.querySelectorAll('[data-bt-sp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bt = QUANT_BRAINTEASERS.find((x) => x.id === btn.dataset.btSp);
      if (!bt) return;
      callbacks.openScratchpadFor?.({
        key: `bt-${bt.id}`,
        title: `${bt.code} — ${bt.title}`,
        prompt: bt.question,
        attachMode: true
      });
    });
  });

  container.querySelectorAll('[data-hw-edit]').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.dataset.hwEdit;
      const bt = QUANT_BRAINTEASERS.find((x) => `bt-${x.id}` === key);
      if (!bt) return;
      callbacks.openScratchpadFor?.({
        key,
        title: `${bt.code} — ${bt.title}`,
        prompt: bt.question,
        attachMode: true
      });
    });
  });
  container.querySelectorAll('[data-hw-copy]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.copyHandwrittenImage?.(btn.dataset.hwCopy));
  });
  container.querySelectorAll('[data-hw-del]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.removeHandwrittenAnswer?.(btn.dataset.hwDel));
  });

  container.querySelectorAll('[data-bt-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.btHint;
      if (!state.shownHints) state.shownHints = {};
      const key = `bt:${id}`;
      const next = !state.shownHints[key];
      state.shownHints[key] = next;
      btn.textContent = next ? '💡 Hide Hint' : '💡 Hint';
      const box = container.querySelector(`[data-bt-hint-box="${id}"]`);
      if (box) {
        box.style.display = next ? '' : 'none';
        if (next) renderMathInElementSafe(box);
      }
    });
  });

  container.querySelectorAll('[data-bt-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bt = QUANT_BRAINTEASERS.find((x) => x.id === btn.dataset.btCopy);
      if (!bt) return;
      const draft = state.drillResponses?.[bt.id]?.text || '';
      const prompt = `You are a Quantitative Trading Interviewer (Jane Street / Citadel style). Please evaluate my solution to this quant brainteaser step-by-step, check my intuition and rigor, and point out any subtle edge cases.\n\nPuzzle: [${bt.code}] ${bt.title}\n\nQuestion:\n${bt.question}\n\nReference Solution:\n${bt.modelSolution}\n\nMy Working / Answer:\n${draft || '(See my attached handwritten photo or guide me through it!)'}`;
      copyPromptWithToast(prompt, callbacks.showToast);
    });
  });

  container.querySelectorAll('[data-bt-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.btModel;
      const cur = state.drillResponses?.[id] || {};
      state.drillResponses[id] = { ...cur, showModel: !cur.showModel };
      callbacks.updateState({ drillResponses: { ...state.drillResponses } });
    });
  });

  container.querySelectorAll('[data-bt-master]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.btMaster;
      const cur = state.quizAnswers?.[id] === 'mastered';
      callbacks.recordQuizAnswer(id, cur ? null : 'mastered');
    });
  });
}
