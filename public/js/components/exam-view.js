// Comprehensive Final Exam Hall (108 Papers: 50 NUS Module Finals + 12 Full-Syllabus A-Level Papers + 46 Topic Mastery Exams)
import { MATH_EXAMS } from '../data/exams-math.js';
import { QF_COMP_EXAMS } from '../data/exams-qf-comp.js';
import { NUS_EXAMS_SET2 } from '../data/exams-nus-set2.js';
import { ALEVEL_EXAMS } from '../data/exams-alevel.js';
import { ALEVEL_EXAMS_SET2 } from '../data/exams-alevel-set2.js';
import { H2_TOPIC_EXAMS } from '../data/exams-topics-h2.js';
import { FM_H3_TOPIC_EXAMS } from '../data/exams-topics-fm-h3.js';
import { ALL_MODULES, formatRichText, renderMathInElementSafe } from './curriculum-view.js';
import { copyPromptWithToast } from './quiz-view.js';

export const ALL_EXAMS = {
  ...MATH_EXAMS,
  ...QF_COMP_EXAMS,
  ...NUS_EXAMS_SET2,
  ...ALEVEL_EXAMS,
  ...ALEVEL_EXAMS_SET2,
  ...H2_TOPIC_EXAMS,
  ...FM_H3_TOPIC_EXAMS
};

const ALEVEL_PILLARS = new Set(['h2math', 'h2fm', 'h3math']);

function buildExamCatalog() {
  const nusList = [];
  for (const m of ALL_MODULES) {
    if (ALEVEL_PILLARS.has(m.pillar)) continue;
    const exA = ALL_EXAMS[m.id];
    if (exA) {
      nusList.push({
        id: m.id,
        code: `${exA.code} (Paper A)`,
        title: `${exA.title} — Final Exam A`,
        pillar: m.pillar,
        totalMarks: exA.totalMarks,
        durationMins: exA.durationMins,
        qCount: exA.questions.length,
        isALevel: false,
        examType: 'module'
      });
    }
    const exB = ALL_EXAMS[`${m.id}-b`];
    if (exB) {
      nusList.push({
        id: `${m.id}-b`,
        code: exB.code,
        title: exB.title,
        pillar: m.pillar,
        totalMarks: exB.totalMarks,
        durationMins: exB.durationMins,
        qCount: exB.questions.length,
        isALevel: false,
        examType: 'module'
      });
    }
  }

  const syllabusList = [...Object.values(ALEVEL_EXAMS), ...Object.values(ALEVEL_EXAMS_SET2)].map((ex) => ({
    id: ex.moduleId,
    code: ex.code,
    title: ex.title,
    pillar: ex.pillar,
    totalMarks: ex.totalMarks,
    durationMins: ex.durationMins,
    qCount: ex.questions.length,
    isALevel: true,
    examType: 'syllabus'
  }));

  const topicList = [...Object.entries(H2_TOPIC_EXAMS), ...Object.entries(FM_H3_TOPIC_EXAMS)].map(([key, ex]) => ({
    id: key,
    code: ex.code,
    title: ex.title,
    pillar: ex.pillar,
    totalMarks: ex.totalMarks,
    durationMins: ex.durationMins,
    qCount: ex.questions.length,
    isALevel: true,
    examType: 'topic'
  }));

  return [...syllabusList, ...topicList, ...nusList];
}

export function scoreToNusGrade(score) {
  if (score >= 85) return { grade: 'A+', cls: 'good' };
  if (score >= 80) return { grade: 'A', cls: 'good' };
  if (score >= 75) return { grade: 'A-', cls: 'good' };
  if (score >= 70) return { grade: 'B+', cls: 'mid' };
  if (score >= 65) return { grade: 'B', cls: 'mid' };
  if (score >= 60) return { grade: 'B-', cls: 'mid' };
  if (score >= 55) return { grade: 'C+', cls: 'mid' };
  if (score >= 50) return { grade: 'C', cls: 'mid' };
  if (score >= 45) return { grade: 'D+', cls: 'low' };
  if (score >= 40) return { grade: 'D', cls: 'low' };
  return { grade: 'F', cls: 'low' };
}

function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

let examTimerInterval = null;

export function stopExamTimer() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

export function renderExamView(container, state, callbacks) {
  const catalog = buildExamCatalog();
  const examId = ALL_EXAMS[state.selectedExamId] ? state.selectedExamId : catalog[0].id;
  const exam = ALL_EXAMS[examId];
  const examMeta = catalog.find((c) => c.id === examId) || catalog[0];
  const records = state.examRecords || {}; // examId -> { answers: {1:..}, scores: {1:..}, revealed: {1:..} }
  const curRec = records[examId] || { answers: {}, scores: {}, revealed: {} };

  const getExamTotal = (rec) => {
    if (!rec || !rec.scores) return null;
    const vals = Object.values(rec.scores).filter((v) => v !== '' && v !== null && v !== undefined && !Number.isNaN(Number(v)));
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + Number(b), 0);
  };

  const gradeFor = (tot, totalMarks) => scoreToNusGrade((tot / (totalMarks || 100)) * 100);

  const curTotal = getExamTotal(curRec);
  const curGrade = curTotal !== null ? gradeFor(curTotal, exam.totalMarks) : null;
  const search = (state.examSearch || '').toLowerCase().trim();
  const examFilter = state.examFilter || 'all';
  const examTypeFilter = state.examTypeFilter || 'all'; // 'all' | 'syllabus' | 'topic' | 'module'

  const filteredCatalog = catalog.filter((item) => {
    if (examFilter === 'nus' && item.isALevel) return false;
    if (['h2math', 'h2fm', 'h3math'].includes(examFilter) && item.pillar !== examFilter) return false;
    if (examTypeFilter !== 'all' && item.examType !== examTypeFilter) return false;
    if (!search) return true;
    return `${item.code} ${item.title}`.toLowerCase().includes(search);
  });

  const defaultTimerSec = (exam.durationMins || 120) * 60;
  if (state.examTimerSec === undefined) state.examTimerSec = defaultTimerSec;

  const nusCount = catalog.filter((c) => !c.isALevel).length;
  const h2mCount = catalog.filter((c) => c.pillar === 'h2math').length;
  const h2fCount = catalog.filter((c) => c.pillar === 'h2fm').length;
  const h3Count = catalog.filter((c) => c.pillar === 'h3math').length;
  const sylCount = catalog.filter((c) => c.examType === 'syllabus').length;
  const topCount = catalog.filter((c) => c.examType === 'topic').length;
  const modCount = catalog.filter((c) => c.examType === 'module').length;

  container.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="progress-card">
          <div class="progress-row">
            <span class="label-caps">Final Exam Hall</span>
            <strong class="mono">${Object.keys(records).filter((id) => ALL_EXAMS[id] && getExamTotal(records[id]) !== null).length} / ${catalog.length} Graded</strong>
          </div>
          <div class="pillar-pills">
            <button class="pill ${examFilter === 'all' ? 'active' : ''}" data-efilter="all">All (${catalog.length})</button>
            <button class="pill ${examFilter === 'nus' ? 'active' : ''}" data-efilter="nus">NUS (${nusCount})</button>
            <button class="pill ${examFilter === 'h2math' ? 'active' : ''}" data-efilter="h2math">H2 Math (${h2mCount})</button>
            <button class="pill ${examFilter === 'h2fm' ? 'active' : ''}" data-efilter="h2fm">H2 FM (${h2fCount})</button>
            <button class="pill ${examFilter === 'h3math' ? 'active' : ''}" data-efilter="h3math">H3 Math (${h3Count})</button>
          </div>
          <div class="pillar-pills">
            <button class="pill ${examTypeFilter === 'all' ? 'active' : ''}" data-etype="all">All Types</button>
            <button class="pill ${examTypeFilter === 'syllabus' ? 'active' : ''}" data-etype="syllabus">Full Syllabus (${sylCount})</button>
            <button class="pill ${examTypeFilter === 'topic' ? 'active' : ''}" data-etype="topic">By Topic (${topCount})</button>
            <button class="pill ${examTypeFilter === 'module' ? 'active' : ''}" data-etype="module">NUS Modules (${modCount})</button>
          </div>
          <input type="search" id="examSearchInput" class="input-dark" placeholder="Filter exam (MA2108, QF3103, 9758-6.5, 9649, 9820...)" value="${state.examSearch || ''}" />
        </div>

        <div class="module-list">
          ${filteredCatalog
            .map((item) => {
              const tot = getExamTotal(records[item.id]);
              const g = tot !== null ? gradeFor(tot, item.totalMarks) : null;
              return `
              <button class="module-item ${item.id === examId ? 'active' : ''}" data-exam-id="${item.id}">
                <div class="module-item-top">
                  <span class="mod-code pillar-${item.pillar}">${item.code}</span>
                  <span class="mod-meta">${item.qCount} Qs · ${item.totalMarks}m</span>
                  ${g ? `<span class="score-pill ${g.cls}" style="margin-left:auto">${tot}/${item.totalMarks} (${g.grade})</span>` : ''}
                </div>
                <div class="module-item-title">${item.title}</div>
              </button>`;
            })
            .join('')}
        </div>
      </aside>

      <article class="lesson-pane" id="examPane">
        <div class="exam-paper-header">
          <div class="exam-banner-top">
            <span class="pillar-tag pillar-${examMeta.pillar}">${examMeta.isALevel ? `GCE A-LEVEL ${exam.code}` : `NUS ${exam.code} · FINAL EXAMINATION`}</span>
            <span class="difficulty-tag">Total: ${exam.totalMarks} Marks · ${exam.durationMins} Minutes</span>
          </div>
          <h2><span class="title-course-code">${exam.code}</span> ${exam.title}</h2>
          <p class="muted">Answer ALL ${exam.questions.length} questions (${exam.questions.map((q) => `Q${q.num}: ${q.marks}m`).join(' · ')} = <strong>${exam.totalMarks} Marks</strong>). Show all proofs, derivations, and working clearly.</p>

          <div class="exam-toolbar">
            <div class="exam-timer-box">
              <span class="label-caps">${exam.durationMins || 120}m Timer</span>
              <strong class="mono exam-clock" id="examClockDisplay">${fmtClock(state.examTimerSec)}</strong>
              <button class="btn btn-xs ${state.examTimerRunning ? 'btn-danger' : 'btn-outline'}" id="btnToggleExamTimer">
                ${state.examTimerRunning ? '⏸ Pause' : '▶ Start'}
              </button>
              <button class="btn btn-xs btn-ghost" id="btnResetExamTimer">Reset</button>
            </div>

            <div class="exam-score-box">
              <span class="label-caps">Exam Score</span>
              <strong class="mono exam-total-val" id="examTotalDisplay">${curTotal !== null ? `${curTotal} / ${exam.totalMarks}` : `— / ${exam.totalMarks}`}</strong>
              ${curGrade ? `<span class="score-pill ${curGrade.cls}" id="examGradePill">${curGrade.grade}</span>` : '<span class="score-pill" id="examGradePill">Ungraded</span>'}
            </div>

            <div class="exam-toolbar-actions">
              <button class="btn btn-sm btn-primary" id="btnCopyFullExam">📋 Copy Full Exam for Free AI</button>
              <button class="btn btn-sm btn-outline" id="btnRevealAllSol">Reveal All Solutions</button>
              <button class="btn btn-sm btn-ghost" id="btnClearExam">Clear Paper</button>
            </div>
          </div>
        </div>

        <div class="exam-questions-list">
          ${exam.questions
            .map((q) => {
              const ans = curRec.answers?.[q.num] || '';
              const sc = curRec.scores?.[q.num] ?? '';
              const rev = Boolean(curRec.revealed?.[q.num]);
              return `
              <section class="exam-q-card">
                <div class="exam-q-head">
                  <div class="course-badge-row">
                    <span class="mod-code pillar-${examMeta.pillar}">Question ${q.num}</span>
                  </div>
                  <span class="marks-badge mono">[${q.marks} Marks]</span>
                </div>

                <div class="lesson-prose exam-q-prompt">${formatRichText(q.prompt)}</div>

                <textarea
                  class="input-dark open-answer-box"
                  data-exam-ans="${q.num}"
                  rows="5"
                  placeholder="Write your full working, proofs, and answers for Question ${q.num} here (supports LaTeX $...$ / $$...$$)..."
                >${ans}</textarea>

                ${(() => {
                  const hwKey = `exam-${examId}-q${q.num}`;
                  const hw = state.handwrittenAnswers?.[hwKey];
                  if (!hw?.imageDataUrl) return '';
                  return `
                    <div class="hw-attached-card">
                      <div class="hw-attached-head">
                        <span class="hw-attached-badge">✍️ Attached Handwritten Answer (Q${q.num})</span>
                        <div class="hw-attached-actions">
                          <button type="button" class="btn btn-xs btn-outline" data-exam-stylus="${q.num}">✏️ Edit</button>
                          <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${hwKey}">📋 Copy Image</button>
                          <a class="btn btn-xs btn-ghost" href="${hw.imageDataUrl}" download="${hwKey}.png">⬇ PNG</a>
                          <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${hwKey}">🗑</button>
                        </div>
                      </div>
                      <img src="${hw.imageDataUrl}" alt="Handwritten solution Q${q.num}" class="hw-preview-img" data-exam-stylus="${q.num}" title="Click to keep writing" />
                    </div>`;
                })()}

                <div class="exam-q-footer">
                  <div class="exam-q-btns">
                    <button class="btn btn-sm btn-primary" data-exam-stylus="${q.num}" type="button">✏️ Write with Stylus</button>
                    <button class="btn btn-sm btn-outline" data-copy-exam-q="${q.num}">📋 Copy for Free AI</button>
                    <button class="btn btn-sm btn-outline" data-toggle-exam-sol="${q.num}">
                      ${rev ? 'Hide Marking Scheme' : 'Reveal Marking Scheme & Solution'}
                    </button>
                  </div>
                  <label class="exam-mark-input">
                    <span class="muted">My Score:</span>
                    <input type="number" min="0" max="${q.marks}" step="0.5" class="input-dark input-xs mono" data-exam-score="${q.num}" value="${sc}" placeholder="0" />
                    <span class="mono muted">/ ${q.marks}</span>
                  </label>
                </div>

                ${
                  rev
                    ? `<div class="drill-explain">
                        <div class="model-head">📘 Marking Scheme & Solution — Question ${q.num} (${q.marks} Marks · ${q.topic})</div>
                        <div class="lesson-prose">${formatRichText(q.solution)}</div>
                      </div>`
                    : ''
                }
              </section>`;
            })
            .join('')}
        </div>
      </article>
    </div>
  `;

  // Bind events
  container.querySelectorAll('.pill[data-efilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState({ examFilter: btn.dataset.efilter });
    });
  });

  container.querySelectorAll('.pill[data-etype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState({ examTypeFilter: btn.dataset.etype });
    });
  });

  container.querySelector('#examSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState({ examSearch: e.target.value }, { preserveFocusId: 'examSearchInput' });
  });

  container.querySelectorAll('[data-exam-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopExamTimer();
      const targetEx = ALL_EXAMS[btn.dataset.examId];
      callbacks.updateState({
        selectedExamId: btn.dataset.examId,
        examTimerRunning: false,
        examTimerSec: ((targetEx && targetEx.durationMins) || 120) * 60
      });
      requestAnimationFrame(() => {
        const pane = document.getElementById('examPane');
        if (pane) {
          const top = pane.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      });
    });
  });

  // Timer controls
  container.querySelector('#btnToggleExamTimer')?.addEventListener('click', () => {
    if (state.examTimerRunning) {
      stopExamTimer();
      callbacks.updateState({ examTimerRunning: false });
    } else {
      state.examTimerRunning = true;
      stopExamTimer();
      examTimerInterval = setInterval(() => {
        state.examTimerSec = Math.max(0, (state.examTimerSec || 0) - 1);
        const clk = document.getElementById('examClockDisplay');
        if (clk) clk.textContent = fmtClock(state.examTimerSec);
        if (state.examTimerSec <= 0) {
          stopExamTimer();
          state.examTimerRunning = false;
          callbacks.showToast?.('Time is up! Review your 100-mark paper or copy for Free AI grading.', 'info');
        }
      }, 1000);
      callbacks.updateState({ examTimerRunning: true });
    }
  });

  container.querySelector('#btnResetExamTimer')?.addEventListener('click', () => {
    stopExamTimer();
    callbacks.updateState({ examTimerRunning: false, examTimerSec: defaultTimerSec });
  });

  // Answer auto-save
  container.querySelectorAll('[data-exam-ans]').forEach((ta) => {
    ta.addEventListener('input', (e) => {
      callbacks.saveExamField(examId, 'answers', Number(ta.dataset.examAns), e.target.value);
    });
  });

  // Self-score live update
  container.querySelectorAll('[data-exam-score]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const qNum = Number(inp.dataset.examScore);
      const qObj = exam.questions.find((x) => x.num === qNum);
      const maxM = qObj ? qObj.marks : 20;
      const val = e.target.value === '' ? '' : Math.max(0, Math.min(maxM, Number(e.target.value)));
      callbacks.saveExamField(examId, 'scores', qNum, val);
      const updatedTot = getExamTotal(state.examRecords?.[examId]);
      const totEl = document.getElementById('examTotalDisplay');
      const pillEl = document.getElementById('examGradePill');
      if (totEl) totEl.textContent = updatedTot !== null ? `${updatedTot} / ${exam.totalMarks}` : `— / ${exam.totalMarks}`;
      if (pillEl) {
        if (updatedTot !== null) {
          const g = gradeFor(updatedTot, exam.totalMarks);
          pillEl.textContent = g.grade;
          pillEl.className = `score-pill ${g.cls}`;
        } else {
          pillEl.textContent = 'Ungraded';
          pillEl.className = 'score-pill';
        }
      }
    });
  });

  // Reveal single / all solutions
  container.querySelectorAll('[data-toggle-exam-sol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.toggleExamSol);
      const cur = Boolean(state.examRecords?.[examId]?.revealed?.[qNum]);
      callbacks.saveExamField(examId, 'revealed', qNum, !cur, true);
    });
  });

  container.querySelector('#btnRevealAllSol')?.addEventListener('click', () => {
    const allRev = {};
    exam.questions.forEach((q) => (allRev[q.num] = true));
    callbacks.setExamRevealedAll(examId, allRev);
  });

  container.querySelector('#btnClearExam')?.addEventListener('click', () => {
    callbacks.clearExamRecord(examId);
    callbacks.showToast?.(`Cleared ${exam.code} exam paper.`, 'info');
  });

  // Stylus canvas per exam question
  container.querySelectorAll('[data-exam-stylus]').forEach((el) => {
    el.addEventListener('click', () => {
      const qNum = Number(el.dataset.examStylus);
      const q = exam.questions.find((x) => x.num === qNum);
      if (!q) return;
      callbacks.openScratchpadFor({
        key: `exam-${examId}-q${qNum}`,
        title: `${exam.code} · Question ${qNum} [${q.marks}m]`,
        prompt: q.prompt,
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

  // Copy single question for Free AI
  container.querySelectorAll('[data-copy-exam-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = exam.questions.find((x) => x.num === Number(btn.dataset.copyExamQ));
      if (!q) return;
      const hwKey = `exam-${examId}-q${q.num}`;
      const hasHw = Boolean(state.handwrittenAnswers?.[hwKey]?.imageDataUrl);
      const ans = [
        (state.examRecords?.[examId]?.answers?.[q.num] || '').trim(),
        hasHw ? '(My handwritten working is attached as an image — please grade the attached image!)' : ''
      ]
        .filter(Boolean)
        .join('\n\n');
      const role = examMeta.isALevel
        ? 'Singapore GCE A-Level H2/H3 Mathematics & Olympiad Examiner'
        : 'NUS Mathematics & Quantitative Finance Professor';
      const text = `You are a rigorous ${role} grading Question ${q.num} (${q.marks} Marks) of the ${exam.code} (${exam.title}) Examination.\n\nQuestion ${q.num} [${q.marks} Marks] — ${q.topic}:\n${q.prompt}\n\nOfficial Marking Scheme / Solution (for verification):\n${q.solution}\n\nMy Working / Answer:\n${ans || '(See my attached handwritten photo!)'}\n\nPlease grade my working out of ${q.marks} marks with part-by-part marks, point out any errors, and explain clearly using LaTeX.`;
      copyPromptWithToast(text, callbacks.showToast);
    });
  });

  // Copy entire exam paper + all typed answers for Free AI
  container.querySelector('#btnCopyFullExam')?.addEventListener('click', () => {
    const rec = state.examRecords?.[examId] || { answers: {} };
    const body = exam.questions
      .map(
        (q) =>
          `=== Question ${q.num} [${q.marks} Marks] (${q.topic}) ===\n${q.prompt}\n\nReference Solution:\n${q.solution}\n\nMy Answer:\n${(rec.answers?.[q.num] || '').trim() || '(Unanswered / See attached photo)'}`
      )
      .join('\n\n');
    const role = examMeta.isALevel
      ? 'Singapore GCE A-Level H2/H3 Mathematics & Olympiad Examiner'
      : 'NUS Mathematics & Quantitative Finance Professor';
    const fullPrompt = `You are a rigorous ${role} grading my complete ${exam.totalMarks}-Mark Examination for ${exam.code} (${exam.title}).\n\nPlease award marks for each question according to its bracketed mark weight, compute my total score out of ${exam.totalMarks}, assign an overall grade, and give concise feedback on every mistake.\n\n${body}`;
    copyPromptWithToast(fullPrompt, callbacks.showToast);
  });

  renderMathInElementSafe(container.querySelector('#examPane'));
}
