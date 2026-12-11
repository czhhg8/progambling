// Quiz Studio & Worked-Answer Bank (Zero in-app AI — includes "Copy for Free AI" on every question)
import { OPEN_ENDED_DRILLS, WORKED_PROBLEMS } from '../data/quizzes.js';
import { BRAINTEASER_CATEGORIES, QUANT_BRAINTEASERS } from '../data/quant-brainteasers.js';
import { ORIGINAL_ALEVEL_CATALOG, ORIGINAL_ALEVEL_EXAMS } from './exam-view.js';
import { escapeHtml, formatRichText, isSafeImageDataUrl, renderMathInElementSafe } from './curriculum-view.js';
import {
  getMultiLevelHints,
  normalizeHintLevel,
  nextHintLevel,
  getHintButtonLabel,
  renderMultiLevelHintsHtml
} from '../data/hints-rubrics.js';

const NON_NUS_PILLARS = new Set(['h2math', 'h2fm', 'h3math', 'olympiad']);

export const SEAB_ALEVEL_MATH_RULES = `SEAB GCE A-Level Math (9758 / 9649 / 9820) Marking Conventions (MUST FOLLOW):
- Reciprocal graphs y = 1/f(x): A vertical asymptote x = a of y = f(x) becomes a standard x-intercept (a, 0) drawn as a closed/solid point. Do NOT deduct marks for showing (a, 0) as a closed point or x-intercept instead of an open hole (also accept an open hole if labelled (a, 0)).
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
  const mode = state.quizMode || 'drill'; // 'drill' | 'grader'
  const selectedProblem =
    WORKED_PROBLEMS.find((p) => p.id === state.selectedWorkedId) || WORKED_PROBLEMS[0];

  const drillFilter = state.drillFilter || 'all';
  const courseFilter = state.quizCourseFilter || '';
  const matchesCourse = (code) => {
    if (!courseFilter) return true;
    const tokensA = String(code || '').split('/').map((s) => s.trim().toLowerCase()).filter(Boolean);
    const tokensB = String(courseFilter || '').split('/').map((s) => s.trim().toLowerCase()).filter(Boolean);
    return tokensA.some((t) => tokensB.includes(t));
  };
  const drillList = OPEN_ENDED_DRILLS.filter(
    (q) => (drillFilter === 'all' || q.pillar === drillFilter) && matchesCourse(q.moduleCode)
  );
  const matchingWorked = WORKED_PROBLEMS.find((p) => courseFilter && matchesCourse(p.moduleCode));
  const drillResponses = state.drillResponses || {};
  const workedNotes = state.workedNotes || {};
  const currentWorkedNote = String(workedNotes[selectedProblem.id] ?? '');
  const masteredCount = OPEN_ENDED_DRILLS.filter((q) => state.quizAnswers?.[q.id] === 'mastered').length;
  const btMasteredCount = QUANT_BRAINTEASERS.filter((b) => state.quizAnswers?.[b.id] === 'mastered').length;

  container.innerHTML = `
    <div class="quiz-shell">
      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${mode === 'drill' ? 'active' : ''}" data-qmode="drill">
            ✍️ Open-Ended Course Quizzes (${masteredCount}/${OPEN_ENDED_DRILLS.length} Mastered)
          </button>
          <button class="subtab ${mode === 'grader' ? 'active' : ''}" data-qmode="grader">
            📘 Exam Worked Derivations (${WORKED_PROBLEMS.length})
          </button>
          <button class="subtab ${mode === 'brainteasers' ? 'active' : ''}" data-qmode="brainteasers">
            🎰 Quant Brainteasers &amp; Game Theory (${btMasteredCount}/${QUANT_BRAINTEASERS.length})
          </button>
          <button class="subtab ${mode === 'practicePapers' ? 'active' : ''}" data-qmode="practicePapers">
            📄 Practice Papers (${ORIGINAL_ALEVEL_CATALOG.length})
          </button>
        </div>
      </div>

      ${
        mode === 'grader'
          ? renderWorkedBankMarkup({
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
            : mode === 'practicePapers'
              ? renderPracticePapersMarkup({
                  pillarFilter: state.ppPillarFilter || 'all',
                  typeFilter: state.ppTypeFilter || 'all',
                  search: state.ppSearch || '',
                  examRecords: state.examRecords || {}
                })
              : renderOpenEndedDrillMarkup({
                drillList,
                drillFilter,
                courseFilter,
                matchingWorked,
                drillResponses,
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
  } else if (mode === 'practicePapers') {
    bindPracticePapersEvents(container, state, callbacks);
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
        <span class="hw-attached-badge">✍️ Attached Handwritten Answer</span>
        <div class="hw-attached-actions">
          <button type="button" class="btn btn-xs btn-outline" data-hw-edit="${safeKey}">✏️ Edit</button>
          <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${safeKey}">📋 Copy Image</button>
          <a class="btn btn-xs btn-ghost" href="${safeImg}" download="${safeKey}.png">⬇ PNG</a>
          <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${safeKey}">🗑</button>
        </div>
      </div>
      <img src="${safeImg}" alt="Handwritten solution" class="hw-preview-img" data-hw-edit="${safeKey}" title="Click to keep writing" />
    </div>
  `;
}

function formatCodeBadge(pillar, code) {
  if (NON_NUS_PILLARS.has(pillar) || String(code || '').toUpperCase() === 'CUSTOM') {
    return code;
  }
  return `NUS ${code}`;
}

function renderWorkedBankMarkup({ selectedProblem, studentNotes, showRefSol, showDraftPreview, handwritten }) {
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
          ${WORKED_PROBLEMS.map(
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

function renderOpenEndedDrillMarkup({ drillList, drillFilter, courseFilter, matchingWorked, drillResponses, masteryMap, handwrittenAnswers, reviewFlags = {}, shownHints = {} }) {
  const bannerPillar = courseFilter ? inferBannerPillar(courseFilter, drillList) : 'finance';
  const bannerBadge = formatCodeBadge(bannerPillar, courseFilter);

  return `
    <div class="drill-container">
      ${
        courseFilter
          ? `<div class="course-filter-banner">
              <div>
                <span class="mod-code pillar-${bannerPillar}">${escapeHtml(bannerBadge)}</span>
                <strong>Showing practice quizzes for ${escapeHtml(courseFilter)}</strong>
              </div>
              <div class="course-filter-actions">
                ${
                  matchingWorked
                    ? `<button class="btn btn-sm btn-outline" data-jump-worked="${matchingWorked.id}">Also Open ${escapeHtml(courseFilter)} Exam Derivation →</button>`
                    : ''
                }
                <button class="btn btn-sm btn-ghost" id="btnClearCourseFilter">Show All ${OPEN_ENDED_DRILLS.length} Questions</button>
              </div>
            </div>`
          : ''
      }
      <div class="drill-toolbar">
        <div class="pillar-pills">
          <button class="pill ${drillFilter === 'all' && !courseFilter ? 'active' : ''}" data-dfilter="all">All (${OPEN_ENDED_DRILLS.length})</button>
          <button class="pill ${drillFilter === 'h2math' && !courseFilter ? 'active' : ''}" data-dfilter="h2math">H2 Math (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'h2math').length})</button>
          <button class="pill ${drillFilter === 'h2fm' && !courseFilter ? 'active' : ''}" data-dfilter="h2fm">H2 FM (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'h2fm').length})</button>
          <button class="pill ${drillFilter === 'h3math' && !courseFilter ? 'active' : ''}" data-dfilter="h3math">H3 Math (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'h3math').length})</button>
          <button class="pill ${drillFilter === 'olympiad' && !courseFilter ? 'active' : ''}" data-dfilter="olympiad">Olympiad (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'olympiad').length})</button>
          <button class="pill ${drillFilter === 'math' && !courseFilter ? 'active' : ''}" data-dfilter="math">NUS Math (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'math').length})</button>
          <button class="pill ${drillFilter === 'finance' && !courseFilter ? 'active' : ''}" data-dfilter="finance">NUS QF (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'finance').length})</button>
          <button class="pill ${drillFilter === 'computing' && !courseFilter ? 'active' : ''}" data-dfilter="computing">Computing (${OPEN_ENDED_DRILLS.filter((q) => q.pillar === 'computing').length})</button>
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
              ? getMultiLevelHints({ prompt: q.question, solution: q.modelSolution, topic: q.courseName, isPhysics: false })
              : [];
            return `
            <div class="drill-card open-drill-card ${isMastered ? 'is-correct' : ''}">
              <div class="drill-q-head">
                <div class="course-badge-row">
                  <span class="mod-code pillar-${q.pillar}">${formatCodeBadge(q.pillar, q.moduleCode)}</span>
                </div>
                <span class="muted">Q${idx + 1} · Open-Ended Working Required</span>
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
                  ${resp.showModel ? 'Hide Model Working' : 'Reveal Model Working & Rubric'}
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
                      <div class="model-head">📘 Model Working & Explanation (${q.moduleCode})</div>
                      <div class="lesson-prose">${formatRichText(q.modelSolution)}</div>
                      <div class="rubric-mini lesson-prose"><strong>Rubric:</strong> ${formatRichText(q.rubric)}</div>
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('') || '<div class="empty-note">No practice questions match this filter. Click "Show All" to browse the full bank.</div>'}
      </div>
    </div>
  `;
}

function bindOpenEndedDrillEvents(container, state, callbacks) {
  if (!state.drillResponses) state.drillResponses = {};

  container.querySelectorAll('.pill[data-dfilter]').forEach((btn) => {
    btn.addEventListener('click', () =>
      callbacks.updateState({ drillFilter: btn.dataset.dfilter, quizCourseFilter: '' })
    );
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
      callbacks.openScratchpadFor({
        key: `drill-${q.id}`,
        title: `${q.moduleCode} · ${q.courseName}`,
        prompt: q.question,
        attachMode: true
      });
    });
  });

  container.querySelectorAll('[data-hw-edit]').forEach((el) => {
    el.addEventListener('click', () => {
      const qid = el.dataset.hwEdit.replace(/^drill-/, '');
      const q = OPEN_ENDED_DRILLS.find((x) => x.id === qid);
      if (!q) return;
      callbacks.openScratchpadFor({
        key: el.dataset.hwEdit,
        title: `${q.moduleCode} · ${q.courseName}`,
        prompt: q.question,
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
          <h2 style="margin:2px 0 4px">🎰 Quant Brainteasers &amp; Game Theory (${masteredTotal}/${QUANT_BRAINTEASERS.length} Mastered)</h2>
          <p class="muted" style="margin:0;max-width:700px">
            Classic Jane Street, Citadel, and Olympiad-style puzzles in optimal stopping, Markov waiting times, auctions, Kelly sizing, market making, and Bayesian paradoxes. Topic tags stay hidden until you reveal the solution!
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn btn-sm btn-primary" id="btnBtRandom">🎲 Random Unmastered</button>
          ${
            selectedBtId
              ? `<button type="button" class="btn btn-sm btn-outline" id="btnBtShowAll">Show All (${QUANT_BRAINTEASERS.length})</button>`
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

function renderPracticePapersMarkup({ pillarFilter, typeFilter, search, examRecords }) {
  const q = String(search || '').trim().toLowerCase();
  const filtered = ORIGINAL_ALEVEL_CATALOG.filter((p) => {
    if (pillarFilter !== 'all' && p.pillar !== pillarFilter) return false;
    if (typeFilter !== 'all' && p.examType !== typeFilter) return false;
    if (q && !`${p.code} ${p.title}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const h2Count = ORIGINAL_ALEVEL_CATALOG.filter((p) => p.pillar === 'h2math').length;
  const fmCount = ORIGINAL_ALEVEL_CATALOG.filter((p) => p.pillar === 'h2fm').length;
  const h3Count = ORIGINAL_ALEVEL_CATALOG.filter((p) => p.pillar === 'h3math').length;
  const fullCount = ORIGINAL_ALEVEL_CATALOG.filter((p) => p.examType === 'syllabus').length;
  const topCount = ORIGINAL_ALEVEL_CATALOG.filter((p) => p.examType === 'topic').length;

  const getPaperProgress = (id) => {
    const ex = ORIGINAL_ALEVEL_EXAMS[id];
    const rec = examRecords[id];
    if (!ex || !rec?.scores) return null;
    let sum = 0;
    let gradedMarks = 0;
    let gradedCount = 0;
    for (const qu of ex.questions || []) {
      const raw = rec.scores[qu.num];
      if (raw === '' || raw === null || raw === undefined || typeof raw === 'boolean') continue;
      const num = Number(raw);
      if (!Number.isFinite(num)) continue;
      sum += Math.max(0, Math.min(qu.marks, num));
      gradedMarks += qu.marks;
      gradedCount += 1;
    }
    if (gradedCount === 0) return null;
    sum = Math.round(sum * 100) / 100;
    const pct = gradedMarks > 0 ? Math.round((sum / gradedMarks) * 100) : 0;
    return { sum, gradedMarks, gradedCount, totalCount: ex.questions.length, pct };
  };

  const pillarLabel = { h2math: 'H2 Math', h2fm: 'H2 FM', h3math: 'H3 Math' };

  return `
    <div class="drill-shell">
      <div class="drill-header-card">
        <div>
          <div class="label-caps" style="color:var(--sky)">STANDARD / TYS ARCHIVE · FULL &amp; TOPICAL PRACTICE</div>
          <h2 style="margin:2px 0 4px">📄 A-Level Practice Papers (${ORIGINAL_ALEVEL_CATALOG.length} Papers)</h2>
          <p class="muted" style="margin:0;max-width:720px">
            All <strong>10 original full-syllabus papers</strong> and <strong>46 original topical papers</strong> live here for warm-up and consolidation — with all your previous scores, typed answers, and handwritten scratchpads preserved. For top-JC <strong>Prelim Mode</strong> papers, head to <strong>📝 Final Exams</strong>.
          </p>
        </div>
      </div>

      <div class="filter-bar" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <div class="filter-pills">
            <button type="button" class="pill ${pillarFilter === 'all' ? 'active' : ''}" data-pp-pillar="all">All (${ORIGINAL_ALEVEL_CATALOG.length})</button>
            <button type="button" class="pill ${pillarFilter === 'h2math' ? 'active' : ''}" data-pp-pillar="h2math">H2 Math (${h2Count})</button>
            <button type="button" class="pill ${pillarFilter === 'h2fm' ? 'active' : ''}" data-pp-pillar="h2fm">H2 FM (${fmCount})</button>
            <button type="button" class="pill ${pillarFilter === 'h3math' ? 'active' : ''}" data-pp-pillar="h3math">H3 Math (${h3Count})</button>
          </div>
          <div class="filter-pills">
            <button type="button" class="pill ${typeFilter === 'all' ? 'active' : ''}" data-pp-type="all">All Types</button>
            <button type="button" class="pill ${typeFilter === 'syllabus' ? 'active' : ''}" data-pp-type="syllabus">Full Papers (${fullCount})</button>
            <button type="button" class="pill ${typeFilter === 'topic' ? 'active' : ''}" data-pp-type="topic">By Topic (${topCount})</button>
          </div>
        </div>
        <input
          type="search"
          id="ppSearchInput"
          class="input-dark"
          style="width:240px;max-width:100%"
          placeholder="Search practice paper..."
          value="${escapeHtml(search || '')}"
        />
      </div>

      <div class="formula-grid">
        ${
          filtered.length === 0
            ? `<div class="empty-note">No practice papers match this filter.</div>`
            : filtered
                .map((p) => {
                  const prog = getPaperProgress(p.id);
                  const tone = prog ? (prog.pct < 50 ? 'low' : prog.pct < 75 ? 'mid' : 'good') : '';
                  return `
                    <article class="formula-card ${prog ? 'is-known' : ''}" style="justify-content:space-between">
                      <div>
                        <div class="formula-card-top" style="margin-bottom:6px">
                          <span class="mod-code pillar-${p.pillar} mono">${escapeHtml(p.code)}</span>
                          <span class="pillar-tag pillar-${p.pillar}">${pillarLabel[p.pillar] || p.pillar}</span>
                          <span class="muted mono" style="font-size:11.5px;margin-left:auto">${p.qCount} Qs · ${p.totalMarks}m · ${p.durationMins}m</span>
                        </div>
                        <div style="font-weight:700;font-size:14px;color:var(--text-strong);margin-bottom:6px">${escapeHtml(p.title)}</div>
                      </div>
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid var(--border)">
                        ${
                          prog
                            ? `<span class="score-pill ${tone} mono">${prog.sum}/${prog.gradedMarks} (${prog.pct}%) · ${prog.gradedCount}/${prog.totalCount} Qs</span>`
                            : `<span class="muted" style="font-size:12px">Not graded yet</span>`
                        }
                        <button type="button" class="btn btn-xs btn-primary" data-pp-open="${escapeHtml(p.id)}" data-pp-pillar-val="${escapeHtml(p.pillar)}">
                          ${prog ? 'Review Paper →' : 'Sit Paper →'}
                        </button>
                      </div>
                    </article>
                  `;
                })
                .join('')
        }
      </div>
    </div>
  `;
}

function bindPracticePapersEvents(container, state, callbacks) {
  container.querySelectorAll('[data-pp-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.updateState({ ppPillarFilter: btn.dataset.ppPillar }));
  });
  container.querySelectorAll('[data-pp-type]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.updateState({ ppTypeFilter: btn.dataset.ppType }));
  });
  container.querySelector('#ppSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState({ ppSearch: e.target.value }, { preserveFocusId: 'ppSearchInput' });
  });
  container.querySelectorAll('[data-pp-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.jumpToTopicOrExam?.({
        type: 'exam',
        examId: btn.dataset.ppOpen,
        pillar: btn.dataset.ppPillarVal || 'all'
      });
    });
  });
}
