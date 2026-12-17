// Comprehensive Final Exam Hall (128 Papers: 50 NUS Module Finals + 12 Full-Syllabus A-Level Papers + 46 Topic Mastery Exams + 20 Olympiad Papers)
import { MATH_EXAMS } from '../data/exams-math.js';
import { QF_COMP_EXAMS } from '../data/exams-qf-comp.js';
import { NUS_EXAMS_SET2 } from '../data/exams-nus-set2.js';
import { ALEVEL_EXAMS } from '../data/exams-alevel.js';
import { ALEVEL_EXAMS_SET2 } from '../data/exams-alevel-set2.js';
import { ALEVEL_PRELIM_P1 } from '../data/exams-alevel-prelim-p1.js';
import { ALEVEL_PRELIM_P2 } from '../data/exams-alevel-prelim-p2.js';
import { ALEVEL_PRELIM_FM_H3 } from '../data/exams-alevel-prelim-fm-h3.js';
import { H2_TOPIC_EXAMS } from '../data/exams-topics-h2.js';
import { FM_H3_TOPIC_EXAMS } from '../data/exams-topics-fm-h3.js';
import { H2_TOPICS_PRELIM_PURE } from '../data/exams-topics-h2-prelim-pure.js';
import { H2_TOPICS_PRELIM_STATS } from '../data/exams-topics-h2-prelim-stats.js';
import { FM_H3_TOPICS_PRELIM } from '../data/exams-topics-fm-h3-prelim.js';
import { OLYMPIAD_EXAMS } from '../data/exams-olympiad.js';
import { OLYMPIAD_R1_EXAMS } from '../data/exams-olympiad-r1.js';
import { OLYMPIAD_R2_EXAMS } from '../data/exams-olympiad-r2.js';
import { ALL_MODULES, escapeHtml, formatRichText, isSafeImageDataUrl, renderMathInElementSafe } from './curriculum-view.js';
import {
  getMultiLevelHints,
  normalizeHintLevel,
  nextHintLevel,
  getHintButtonLabel,
  renderMultiLevelHintsHtml,
  buildMarkingCheckpoints
} from '../data/hints-rubrics.js';
import { copyPromptWithToast, SEAB_ALEVEL_MATH_RULES } from './quiz-view.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

const hasOwn = (obj, k) => Boolean(obj && Object.prototype.hasOwnProperty.call(obj, k));

const H3_EXCLUDED_P2_IDS = new Set([
  'exam-h3-9820-p2',
  'exam-h3-9820-p2b',
  'exam-h3-9820-p2-prelim',
  'exam-h3-9820-p2b-prelim'
]);

const RAW_ALL_EXAMS = {
  ...MATH_EXAMS,
  ...QF_COMP_EXAMS,
  ...NUS_EXAMS_SET2,
  ...ALEVEL_EXAMS,
  ...ALEVEL_EXAMS_SET2,
  ...ALEVEL_PRELIM_P1,
  ...ALEVEL_PRELIM_P2,
  ...ALEVEL_PRELIM_FM_H3,
  ...H2_TOPIC_EXAMS,
  ...FM_H3_TOPIC_EXAMS,
  ...H2_TOPICS_PRELIM_PURE,
  ...H2_TOPICS_PRELIM_STATS,
  ...FM_H3_TOPICS_PRELIM,
  ...OLYMPIAD_R1_EXAMS,
  ...OLYMPIAD_R2_EXAMS,
  ...OLYMPIAD_EXAMS
};

const ALEVEL_FULL_LABELS = {
  // H2 Mathematics (9758)
  'exam-h2-9758-p1-prelim':  { code: '9758 Paper 1A', title: 'H2 Mathematics — Paper 1A (11 Qs · 100 Marks)' },
  'exam-h2-9758-p2-prelim':  { code: '9758 Paper 2A', title: 'H2 Mathematics — Pure (40m) + Stats (60m) Paper 2A (11 Qs · 100 Marks)' },
  'exam-h2-9758-p1b-prelim': { code: '9758 Paper 1B', title: 'H2 Mathematics — Paper 1B (11 Qs · 100 Marks)' },
  'exam-h2-9758-p2b-prelim': { code: '9758 Paper 2B', title: 'H2 Mathematics — Pure (40m) + Stats (60m) Paper 2B (11 Qs · 100 Marks)' },
  'exam-h2-9758-p1':         { code: '9758 Paper 1C', title: 'H2 Mathematics — Paper 1C (15 Qs · 100 Marks)' },
  'exam-h2-9758-p2':         { code: '9758 Paper 2C', title: 'H2 Mathematics — Pure (40m) + Stats (60m) Paper 2C (10 Qs · 100 Marks)' },
  'exam-h2-9758-p1b':        { code: '9758 Paper 1D', title: 'H2 Mathematics — Paper 1D (10 Qs · 100 Marks)' },
  'exam-h2-9758-p2b':        { code: '9758 Paper 2D', title: 'H2 Mathematics — Pure (40m) + Stats (60m) Paper 2D (11 Qs · 100 Marks)' },
  // H2 Further Mathematics (9649)
  'exam-fm-9649-p1-prelim':  { code: '9649 Paper 1A', title: 'H2 Further Mathematics — Paper 1A (10 Qs · 100 Marks)' },
  'exam-fm-9649-p2-prelim':  { code: '9649 Paper 2A', title: 'H2 Further Mathematics — Pure (50m) + Stats (50m) Paper 2A (10 Qs · 100 Marks)' },
  'exam-fm-9649-p1b-prelim': { code: '9649 Paper 1B', title: 'H2 Further Mathematics — Paper 1B (10 Qs · 100 Marks)' },
  'exam-fm-9649-p2b-prelim': { code: '9649 Paper 2B', title: 'H2 Further Mathematics — Pure (50m) + Stats (50m) Paper 2B (10 Qs · 100 Marks)' },
  'exam-fm-9649-p1':         { code: '9649 Paper 1C', title: 'H2 Further Mathematics — Paper 1C (11 Qs · 100 Marks)' },
  'exam-fm-9649-p2':         { code: '9649 Paper 2C', title: 'H2 Further Mathematics — Pure (50m) + Stats (50m) Paper 2C (11 Qs · 100 Marks)' },
  'exam-fm-9649-p1b':        { code: '9649 Paper 1D', title: 'H2 Further Mathematics — Paper 1D (12 Qs · 100 Marks)' },
  'exam-fm-9649-p2b':        { code: '9649 Paper 2D', title: 'H2 Further Mathematics — Pure (50m) + Stats (50m) Paper 2D (10 Qs · 100 Marks)' },
  // H3 Mathematics (9820 — Paper 1 only)
  'exam-h3-9820-p1-prelim':  { code: '9820 Paper 1A', title: 'H3 Mathematics — Paper 1A (6 Qs · 80 Marks)' },
  'exam-h3-9820-p1b-prelim': { code: '9820 Paper 1B', title: 'H3 Mathematics — Paper 1B (6 Qs · 80 Marks)' },
  'exam-h3-9820-p1':         { code: '9820 Paper 1C', title: 'H3 Mathematics — Paper 1C (6 Qs · 80 Marks)' },
  'exam-h3-9820-p1b':        { code: '9820 Paper 1D', title: 'H3 Mathematics — Paper 1D (6 Qs · 80 Marks)' }
};

function cleanExamTitle(rawTitle) {
  return String(rawTitle || '')
    .replace(/\s*\(Standard\s*&\s*Applied\)/gi, '')
    .replace(/\s*\(Non-Routine\s*&\s*Synthesis\)/gi, '')
    .replace(/\bMastery\s+Paper\s+([A-D])\b/gi, 'Exam $1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function normalizeExamDisplay(id, ex) {
  if (hasOwn(ALEVEL_FULL_LABELS, id)) {
    const lbl = ALEVEL_FULL_LABELS[id];
    return { ...ex, code: lbl.code, title: cleanExamTitle(lbl.title) };
  }
  if (id.endsWith('-prelim') && /^(h2-9758-|fm-9649-|h3-9820-)/.test(id)) {
    const qCount = (ex.questions || []).length;
    const cleanCode = String(ex.code || '').replace(/\s*Prelim\b/i, ' Exam C');
    const cleanTitle = cleanExamTitle(
      String(ex.title || '')
        .replace(/\s*—\s*Prelim\s*Final\s*\([^)]*\)/i, ` — Exam C (${qCount} Qs · ${ex.totalMarks || 50} Marks)`)
        .replace(/\s*\(Prelim\)/i, '')
    );
    return { ...ex, code: cleanCode, title: cleanTitle };
  }
  return { ...ex, title: cleanExamTitle(ex.title) };
}

export const ALL_EXAMS = Object.fromEntries(
  Object.entries(RAW_ALL_EXAMS)
    .filter(([id]) => !H3_EXCLUDED_P2_IDS.has(id))
    .map(([id, ex]) => [id, normalizeExamDisplay(id, ex)])
);

const TOPIC_PREFIX_ORDER = [
  'h2-9758-func-graphs',
  'h2-9758-seq-series',
  'h2-9758-vectors',
  'h2-9758-complex',
  'h2-9758-calculus',
  'h2-9758-6-1-prob',
  'h2-9758-6-2-drv-binomial',
  'h2-9758-6-3-normal',
  'h2-9758-6-4-sampling',
  'h2-9758-6-5-hyptest',
  'h2-9758-6-6-regression',
  'fm-9649-complex-polar',
  'fm-9649-calc-num',
  'fm-9649-mvc',
  'fm-9649-linalg-rec-de',
  'fm-9649-3-1-drv',
  'fm-9649-3-2-crv',
  'fm-9649-3-3-tests-ci',
  'fm-9649-3-4-nonparam',
  'h3-9820-logic-proof',
  'h3-9820-heuristics-nt',
  'h3-9820-ineq-calc',
  'h3-9820-comb-invest'
];

const FULL_SYLLABUS_ORDER = [
  // H2 Mathematics (9758)
  'exam-h2-9758-p1-prelim',
  'exam-h2-9758-p2-prelim',
  'exam-h2-9758-p1b-prelim',
  'exam-h2-9758-p2b-prelim',
  'exam-h2-9758-p1',
  'exam-h2-9758-p2',
  'exam-h2-9758-p1b',
  'exam-h2-9758-p2b',
  // H2 Further Mathematics (9649)
  'exam-fm-9649-p1-prelim',
  'exam-fm-9649-p2-prelim',
  'exam-fm-9649-p1b-prelim',
  'exam-fm-9649-p2b-prelim',
  'exam-fm-9649-p1',
  'exam-fm-9649-p2',
  'exam-fm-9649-p1b',
  'exam-fm-9649-p2b',
  // H3 Mathematics (9820 — Paper 1 only)
  'exam-h3-9820-p1-prelim',
  'exam-h3-9820-p1b-prelim',
  'exam-h3-9820-p1',
  'exam-h3-9820-p1b'
];

const NON_NUS_PILLARS = new Set(['h2math', 'h2fm', 'h3math', 'olympiad']);

export function buildExamCatalog() {
  const nusList = [];
  for (const m of ALL_MODULES) {
    if (NON_NUS_PILLARS.has(m.pillar)) continue;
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
        isNus: true,
        isALevel: false,
        isOlympiad: false,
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
        isNus: true,
        isALevel: false,
        isOlympiad: false,
        examType: 'module'
      });
    }
  }

  const syllabusList = FULL_SYLLABUS_ORDER.filter((id) => hasOwn(ALL_EXAMS, id)).map((id) => {
    const ex = ALL_EXAMS[id];
    return {
      id: ex.moduleId,
      code: ex.code,
      title: ex.title,
      pillar: ex.pillar,
      totalMarks: ex.totalMarks,
      durationMins: ex.durationMins,
      qCount: ex.questions.length,
      isNus: false,
      isALevel: true,
      isOlympiad: false,
      isPrelim: ex.difficulty === 'prelim',
      examType: 'syllabus'
    };
  });

  const topicOrderIds = TOPIC_PREFIX_ORDER.flatMap((prefix) => [
    `${prefix}-a`,
    `${prefix}-b`,
    `${prefix}-prelim`
  ]).filter((id) => hasOwn(ALL_EXAMS, id));

  const topicList = topicOrderIds.map((key) => {
    const ex = ALL_EXAMS[key];
    return {
      id: key,
      code: ex.code,
      title: ex.title,
      pillar: ex.pillar,
      totalMarks: ex.totalMarks,
      durationMins: ex.durationMins,
      qCount: ex.questions.length,
      isNus: false,
      isALevel: true,
      isOlympiad: false,
      examType: 'topic'
    };
  });

  const olyFullList = [
    ...Object.values(OLYMPIAD_R1_EXAMS),
    ...Object.values(OLYMPIAD_R2_EXAMS),
    ...Object.values(OLYMPIAD_EXAMS).filter((ex) => ex.examType === 'syllabus')
  ].map((ex) => ({
    id: ex.moduleId,
    code: ex.code,
    title: ex.title,
    pillar: ex.pillar,
    totalMarks: ex.totalMarks,
    durationMins: ex.durationMins,
    qCount: ex.questions.length,
    isNus: false,
    isALevel: false,
    isOlympiad: true,
    examType: 'syllabus'
  }));

  const olyTopicList = Object.entries(OLYMPIAD_EXAMS)
    .filter(([, ex]) => ex.examType === 'topic')
    .map(([key, ex]) => ({
      id: key,
      code: ex.code,
      title: ex.title,
      pillar: ex.pillar,
      totalMarks: ex.totalMarks,
      durationMins: ex.durationMins,
      qCount: ex.questions.length,
      isNus: false,
      isALevel: false,
      isOlympiad: true,
      examType: 'topic'
    }));

  return [...syllabusList, ...topicList, ...olyFullList, ...olyTopicList, ...nusList];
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

export function scoreToOlympiadBand(pct) {
  if (pct >= 72) return { grade: '🥇 Gold', cls: 'good' };
  if (pct >= 52) return { grade: '🥈 Silver', cls: 'good' };
  if (pct >= 32) return { grade: '🥉 Bronze', cls: 'mid' };
  if (pct >= 20) return { grade: '🏅 HM', cls: 'mid' };
  return { grade: `${Math.round(pct)}%`, cls: 'low' };
}

function gradeForPaper(tot, totalMarks, pillar) {
  const pct = (tot / (totalMarks || 100)) * 100;
  if (pillar === 'olympiad') return scoreToOlympiadBand(pct);
  return scoreToNusGrade(pct);
}

// hasOwn defined at top of module

function parseIntegerAnswer(raw) {
  const cleaned = String(raw ?? '').trim().replace(/[,\s]+/g, '');
  if (!/^\+?\d+$/.test(cleaned)) return null;
  return cleaned.replace(/^\+/, '').replace(/^0+(?=\d)/, '');
}

function isIntegerAnswerCorrect(raw, expected) {
  const parsed = parseIntegerAnswer(raw);
  const exp = parseIntegerAnswer(expected);
  return parsed !== null && exp !== null && parsed === exp;
}

function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

let examTimerInterval = null;
let savedExamSidebarScrollTop = 0;

export function stopExamTimer() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

export function renderExamView(container, state, callbacks) {
  const prevList = container.querySelector('.module-list');
  if (prevList) savedExamSidebarScrollTop = prevList.scrollTop;

  const fullCatalog = buildExamCatalog();
  const visibleCatalog = fullCatalog.filter((c) => isPillarEnabled(state, c.pillar));
  const catalog = visibleCatalog.length > 0 ? visibleCatalog : fullCatalog;
  const requestedExamId = hasOwn(ALL_EXAMS, state.selectedExamId) ? state.selectedExamId : catalog[0].id;
  const examId = catalog.some((c) => c.id === requestedExamId) ? requestedExamId : catalog[0].id;
  const exam = ALL_EXAMS[examId];
  const examMeta =
    catalog.find((c) => c.id === examId) || {
      id: examId,
      code: exam.code,
      title: exam.title,
      pillar: exam.pillar || 'h2math',
      totalMarks: exam.totalMarks,
      durationMins: exam.durationMins,
      qCount: (exam.questions || []).length,
      isNus: false,
      isALevel: ['h2math', 'h2fm', 'h3math'].includes(exam.pillar),
      isOlympiad: exam.pillar === 'olympiad',
      isPrelim: exam.difficulty === 'prelim',
      examType: exam.examType || 'syllabus'
    };
  const records = state.examRecords || {};
  const curRec = records[examId] || { answers: {}, scores: {}, revealed: {} };

  const getValidScore = (rec, q, answerOnly) => {
    const raw = rec?.scores?.[q.num];
    if (raw === '' || raw === null || raw === undefined || typeof raw === 'boolean') return null;
    if (typeof raw === 'string' && raw.trim() === '') return null;
    const num = Number(raw);
    if (!Number.isFinite(num)) return null;
    const clamped = Math.max(0, Math.min(q.marks, num));
    return answerOnly ? Math.round(clamped) : Math.round(clamped * 100) / 100;
  };

  const getExamStats = (rec, examObj = exam) => {
    if (!rec || !rec.scores || !examObj?.questions) {
      return { sum: 0, gradedMarks: 0, gradedCount: 0, totalCount: examObj?.questions?.length || 0, isComplete: false };
    }
    let sum = 0;
    let gradedMarks = 0;
    let gradedCount = 0;
    const totalCount = examObj.questions.length;
    for (const q of examObj.questions) {
      const val = getValidScore(rec, q, Boolean(examObj.answerOnly));
      if (val !== null) {
        sum += val;
        gradedMarks += q.marks;
        gradedCount += 1;
      }
    }
    return {
      sum: Math.round(sum * 100) / 100,
      gradedMarks,
      gradedCount,
      totalCount,
      isComplete: totalCount > 0 && gradedCount === totalCount
    };
  };

  const countGradedPapers = () =>
    catalog.filter((c) => getExamStats(state.examRecords?.[c.id], ALL_EXAMS[c.id]).gradedCount > 0).length;

  const curStats = getExamStats(curRec, exam);
  const curGrade = curStats.isComplete ? gradeForPaper(curStats.sum, exam.totalMarks, examMeta.pillar) : null;
  const allRevealed = exam.questions.length > 0 && exam.questions.every((q) => Boolean(curRec.revealed?.[q.num]));
  const hasNus = catalog.some((c) => c.isNus);
  const hasH2m = catalog.some((c) => c.pillar === 'h2math');
  const hasH2f = catalog.some((c) => c.pillar === 'h2fm');
  const hasH3 = catalog.some((c) => c.pillar === 'h3math');
  const hasOly = catalog.some((c) => c.pillar === 'olympiad');
  const hasSyl = catalog.some((c) => c.examType === 'syllabus');
  const hasTop = catalog.some((c) => c.examType === 'topic');
  const hasMod = catalog.some((c) => c.examType === 'module');

  const validExamFilters = new Set([
    'all',
    ...(hasH2m ? ['h2math'] : []),
    ...(hasH2f ? ['h2fm'] : []),
    ...(hasH3 ? ['h3math'] : []),
    ...(hasOly ? ['olympiad'] : []),
    ...(hasNus ? ['nus'] : [])
  ]);
  const validTypeFilters = new Set([
    'all',
    ...(hasSyl ? ['syllabus'] : []),
    ...(hasTop ? ['topic'] : []),
    ...(hasMod ? ['module'] : [])
  ]);
  const search = (state.examSearch || '').toLowerCase().trim();
  const examFilter = validExamFilters.has(state.examFilter) ? state.examFilter : 'all';
  const examTypeFilter = validTypeFilters.has(state.examTypeFilter) ? state.examTypeFilter : 'all';
  const topicFilter = state.examTopicFilter && state.examTopicFilter.id ? state.examTopicFilter : null;

  const filteredCatalog = catalog.filter((item) => {
    if (topicFilter) {
      return item.id === topicFilter.id || item.id.startsWith(`${topicFilter.id}-`);
    }
    if (examFilter === 'nus' && !item.isNus) return false;
    if (['h2math', 'h2fm', 'h3math', 'olympiad'].includes(examFilter) && item.pillar !== examFilter) return false;
    if (examTypeFilter !== 'all' && item.examType !== examTypeFilter) return false;
    if (!search) return true;
    return `${item.code} ${item.title}`.toLowerCase().includes(search);
  });

  const defaultTimerSec = (exam.durationMins || 120) * 60;
  if (state.examTimerSec === undefined || state.examTimerExamId !== examId) {
    state.examTimerSec = defaultTimerSec;
    state.examTimerExamId = examId;
  }

  const r1AnsweredCount = exam.answerOnly
    ? exam.questions.filter((q) => String(curRec.answers?.[q.num] || '').trim() !== '').length
    : 0;

  const getAiRole = () => {
    if (examMeta.isOlympiad) return 'International Mathematical Olympiad & SMO Coach';
    if (examMeta.isALevel) return 'Singapore GCE A-Level H2/H3 Mathematics Examiner';
    return 'NUS Mathematics & Quantitative Finance Professor';
  };

  container.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="progress-card">
          <div class="progress-row">
            <span class="label-caps">Final Exam Hall</span>
            <strong class="mono" id="examGradedCounter">${countGradedPapers()} Graded</strong>
          </div>
          <div class="pillar-pills">
            <button class="pill ${examFilter === 'all' ? 'active' : ''}" data-efilter="all">All</button>
            ${hasH2m ? `<button class="pill ${examFilter === 'h2math' ? 'active' : ''}" data-efilter="h2math">H2 Math</button>` : ''}
            ${hasH2f ? `<button class="pill ${examFilter === 'h2fm' ? 'active' : ''}" data-efilter="h2fm">H2 FM</button>` : ''}
            ${hasH3 ? `<button class="pill ${examFilter === 'h3math' ? 'active' : ''}" data-efilter="h3math">H3 Math</button>` : ''}
            ${hasOly ? `<button class="pill ${examFilter === 'olympiad' ? 'active' : ''}" data-efilter="olympiad">Olympiad</button>` : ''}
            ${hasNus ? `<button class="pill ${examFilter === 'nus' ? 'active' : ''}" data-efilter="nus">NUS</button>` : ''}
          </div>
          <div class="pillar-pills">
            <button class="pill ${examTypeFilter === 'all' ? 'active' : ''}" data-etype="all">All Types</button>
            ${hasSyl ? `<button class="pill ${examTypeFilter === 'syllabus' ? 'active' : ''}" data-etype="syllabus">Full Syllabus</button>` : ''}
            ${hasTop ? `<button class="pill ${examTypeFilter === 'topic' ? 'active' : ''}" data-etype="topic">By Topic</button>` : ''}
            ${hasMod ? `<button class="pill ${examTypeFilter === 'module' ? 'active' : ''}" data-etype="module">NUS Modules</button>` : ''}
          </div>
          <input type="search" id="examSearchInput" class="input-dark" placeholder="Filter exam by code or topic..." value="${escapeHtml(state.examSearch || '')}" />
          ${
            topicFilter
              ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--emerald-dim);border:1px solid var(--emerald);font-size:12px">
                  <span><strong>${escapeHtml(topicFilter.code)}</strong> topical exams</span>
                  <button type="button" class="btn btn-xs btn-ghost" id="btnClearExamTopicFilter">Show All</button>
                </div>`
              : ''
          }
        </div>

        <div class="module-list" id="examModuleList">
          ${filteredCatalog
            .map((item) => {
              const st = getExamStats(records[item.id], ALL_EXAMS[item.id]);
              const g = st.isComplete ? gradeForPaper(st.sum, item.totalMarks, item.pillar) : null;
              const pillText = g
                ? `${st.sum}/${item.totalMarks} (${g.grade})`
                : st.gradedCount > 0
                  ? `${st.sum}/${st.gradedMarks} (${st.gradedCount}/${st.totalCount})`
                  : '';
              return `
              <button class="module-item ${item.id === examId ? 'active' : ''}" data-exam-id="${item.id}">
                <div class="module-item-top">
                  <span class="mod-code pillar-${item.pillar}">${item.code}</span>
                  <span class="mod-meta">${item.qCount} Qs · ${item.totalMarks}m</span>
                  <span class="score-pill ${g ? g.cls : ''}" data-sidebar-score="${item.id}" style="margin-left:auto;${pillText ? '' : 'display:none'}">${pillText}</span>
                </div>
                <div class="module-item-title">${item.title}</div>
              </button>`;
            })
            .join('') || '<div class="empty-note">No exams match your current filter. Try clearing search or switching category.</div>'}
        </div>
      </aside>

      <article class="lesson-pane" id="examPane">
        <div class="exam-paper-header">
          <div class="exam-banner-top">
            <span class="pillar-tag pillar-${examMeta.pillar}">${examMeta.isOlympiad ? `OLYMPIAD · ${exam.code}` : examMeta.isALevel ? `GCE A-LEVEL ${exam.code}` : `NUS ${exam.code} · FINAL EXAMINATION`}</span>
            <span class="difficulty-tag">Total: ${exam.totalMarks} Marks · ${exam.durationMins} Minutes</span>
          </div>
          <h2><span class="title-course-code">${exam.code}</span> ${exam.title}</h2>
          <p class="muted">${
            exam.answerOnly
              ? `Answer ALL ${exam.questions.length} short-answer questions (<strong>1 mark each = ${exam.totalMarks} Marks</strong>). <strong>Answer-only:</strong> each correct non-negative integer earns 1 mark (no partial credit). Press <kbd>Enter</kbd> to check a question.`
              : `Answer ALL ${exam.questions.length} questions (${exam.questions.map((q) => `Q${q.num}: ${q.marks}m`).join(' · ')} = <strong>${exam.totalMarks} Marks</strong>). Show all proofs, derivations, and working clearly.`
          }</p>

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
              <strong class="mono exam-total-val" id="examTotalDisplay">${
                curStats.isComplete
                  ? `${curStats.sum} / ${exam.totalMarks}`
                  : curStats.gradedCount > 0
                    ? `${curStats.sum} / ${curStats.gradedMarks} marked`
                    : `— / ${exam.totalMarks}`
              }</strong>
              ${
                curGrade
                  ? `<span class="score-pill ${curGrade.cls}" id="examGradePill">${curGrade.grade}</span>`
                  : curStats.gradedCount > 0
                    ? `<span class="score-pill" id="examGradePill">${curStats.gradedCount}/${curStats.totalCount} Graded</span>`
                    : '<span class="score-pill" id="examGradePill">Ungraded</span>'
              }
            </div>

            <div class="exam-toolbar-actions">
              <button class="btn btn-sm ${state.strictExamMode ? 'btn-primary' : 'btn-outline'}" id="btnToggleStrictExam" type="button" title="Lock hints, solutions & AI copy during timed practice">
                ${state.strictExamMode ? '🔓 End Exam & Unlock' : '🔒 Strict Exam Mode'}
              </button>
              ${exam.answerOnly ? `<button class="btn btn-sm btn-success" id="btnAutoGradeAll">✓ Check Answered (${r1AnsweredCount}/${exam.questions.length})</button>` : ''}
              ${state.strictExamMode ? '' : `<button class="btn btn-sm btn-primary" id="btnCopyFullExam">📋 Copy Full Exam for Free AI</button>`}
              ${state.strictExamMode ? '' : `<button class="btn btn-sm btn-outline" id="btnRevealAllSol">${allRevealed ? 'Hide All Solutions' : 'Reveal All Solutions'}</button>`}
              <button class="btn btn-sm btn-ghost" id="btnClearExam">Clear Paper</button>
            </div>
          </div>

          ${
            state.strictExamMode
              ? `<div class="strict-exam-banner">
                  <strong>🔒 Strict Exam Mode Active:</strong> Hints, solutions, and Copy for Free AI are locked so you can practice under real timed exam conditions. Click <strong>🔓 End Exam &amp; Unlock</strong> when finished.
                </div>`
              : ''
          }

          ${
            exam.answerOnly
              ? `<div class="r1-jump-bar" id="r1JumpBar">
                  <span class="muted mono" id="r1AnsweredStat" style="font-size:11.5px;margin-right:4px">${r1AnsweredCount}/${exam.questions.length} Answered:</span>
                  ${exam.questions
                    .map((q) => {
                      const sc = getValidScore(curRec, q, true);
                      const hasAns = String(curRec.answers?.[q.num] ?? '').trim() !== '';
                      const cls = sc === 1 ? 'good' : sc === 0 ? 'low' : hasAns ? 'answered' : '';
                      return `<button type="button" class="r1-q-chip ${cls}" data-scroll-target="exam-q-${q.num}" data-r1-chip="${q.num}">Q${q.num}</button>`;
                    })
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div class="exam-questions-list">
          ${exam.questions
            .map((q) => {
              const ans = String(curRec.answers?.[q.num] ?? '');
              const scVal = getValidScore(curRec, q, Boolean(exam.answerOnly));
              const sc = scVal === null ? '' : scVal;
              const rev = Boolean(curRec.revealed?.[q.num]);
              const flagKey = `exam:${examId}:q${q.num}`;
              const isFlagged = Boolean(state.reviewFlags?.[flagKey]);
              const hintKey = `exam:${examId}:q${q.num}`;
              const hintLevel = normalizeHintLevel(state.shownHints?.[hintKey]);
              const hintsArr = hintLevel > 0
                ? getMultiLevelHints({ prompt: q.prompt, solution: q.solution, topic: q.topic, isPhysics: false })
                : [];
              const checkpoints =
                rev && !exam.answerOnly && !state.strictExamMode
                  ? buildMarkingCheckpoints({ prompt: q.prompt, solution: q.solution, totalMarks: q.marks, answerOnly: false, isPhysics: false })
                  : [];
              const checkedMap = state.m1a1Checks?.[flagKey] || {};
              return `
              <section class="exam-q-card" id="exam-q-${q.num}">
                <div class="exam-q-head">
                  <div class="course-badge-row">
                    <span class="mod-code pillar-${examMeta.pillar}">Question ${q.num}</span>
                  </div>
                  <span class="marks-badge mono">[${q.marks} ${q.marks === 1 ? 'Mark · Integer Only' : 'Marks'}]</span>
                </div>

                <div class="lesson-prose exam-q-prompt">${formatRichText(q.prompt)}</div>
                ${q.diagramSvg ? `<div class="exam-q-diagram">${q.diagramSvg}</div>` : ''}

                ${
                  exam.answerOnly
                    ? `<div class="exam-int-row" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0 12px">
                        <label style="display:inline-flex;align-items:center;gap:8px">
                          <span class="muted" style="font-size:12px;font-weight:600">Integer Answer:</span>
                          <input type="text" inputmode="numeric" class="input-dark mono" style="width:140px" data-exam-ans="${q.num}" value="${escapeHtml(ans)}" placeholder="e.g. 42" />
                        </label>
                        <button type="button" class="btn btn-sm btn-success" data-check-int-q="${q.num}">✓ Check Answer</button>
                        <span data-int-badge="${q.num}">${sc === 1 ? '<span class="score-pill good">1/1 ✓ Correct</span>' : sc === 0 ? '<span class="score-pill low">0/1 ✗ Incorrect</span>' : ''}</span>
                      </div>`
                    : `<textarea
                        class="input-dark open-answer-box"
                        data-exam-ans="${q.num}"
                        rows="5"
                        placeholder="Write your full working, proofs, and answers for Question ${q.num} here (supports LaTeX $...$ / $$...$$)..."
                      >${escapeHtml(ans)}</textarea>`
                }

                ${(() => {
                  const hwKey = `exam-${examId}-q${q.num}`;
                  const hw = state.handwrittenAnswers?.[hwKey];
                  if (!isSafeImageDataUrl(hw?.imageDataUrl)) return '';
                  const safeImg = escapeHtml(hw.imageDataUrl);
                  return `
                    <div class="hw-attached-card">
                      <div class="hw-attached-head">
                        <span class="hw-attached-badge">✍️ Attached Handwritten Answer (Q${q.num}) · <span class="muted" style="font-weight:500">🔍 Tap image to expand</span></span>
                        <div class="hw-attached-actions">
                          <button type="button" class="btn btn-xs btn-outline" data-exam-stylus="${q.num}">✏️ Edit</button>
                          <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${hwKey}">📋 Copy Image</button>
                          <a class="btn btn-xs btn-ghost" href="${safeImg}" download="${hwKey}.png">⬇ PNG</a>
                          <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${hwKey}">🗑</button>
                        </div>
                      </div>
                      <img src="${safeImg}" alt="Handwritten solution Q${q.num}" class="hw-preview-img" data-hw-lightbox title="Tap to expand fullscreen" />
                    </div>`;
                })()}

                <div class="exam-q-footer">
                  <div class="exam-q-btns">
                    <button class="btn btn-sm btn-primary" data-exam-stylus="${q.num}" type="button">✏️ Write with Stylus</button>
                    <button class="btn btn-sm ${isFlagged ? 'btn-flagged' : 'btn-ghost'}" data-exam-flag="${escapeHtml(flagKey)}" type="button" title="Flag for Review & Radar">${isFlagged ? '🚩 Flagged' : '🚩 Flag'}</button>
                    ${
                      state.strictExamMode
                        ? '<span class="muted" style="font-size:12px;align-self:center">🔒 Hints &amp; Solutions locked</span>'
                        : `<button class="btn btn-sm btn-outline" data-exam-hint="${q.num}" type="button">${getHintButtonLabel(hintLevel)}</button>
                    <button class="btn btn-sm btn-outline" data-copy-exam-q="${q.num}">📋 Copy for Free AI</button>
                    <button class="btn btn-sm btn-outline" data-toggle-exam-sol="${q.num}">
                      ${rev ? 'Hide Marking Scheme' : 'Reveal Marking Scheme & Solution'}
                    </button>`
                    }
                  </div>
                  <div class="exam-mark-input">
                    <span class="muted">My Score:</span>
                    <input type="number" min="0" max="${q.marks}" step="${exam.answerOnly ? '1' : '0.5'}" class="input-dark input-xs mono" data-exam-score="${q.num}" value="${escapeHtml(sc)}" placeholder="0" />
                    <span class="mono muted">/ ${q.marks}</span>
                    ${
                      exam.answerOnly
                        ? ''
                        : `<button type="button" class="btn btn-xs btn-outline" data-exam-full="${q.num}" title="Set full marks (${q.marks})">Full</button>
                    <button type="button" class="btn btn-xs btn-ghost" data-exam-minus1="${q.num}" title="Subtract 1 mark">−1</button>`
                    }
                  </div>
                </div>

                <div class="hint-box lesson-prose" data-exam-hint-box="${q.num}" ${hintLevel > 0 && !state.strictExamMode ? '' : 'style="display:none"'}>
                  ${hintLevel > 0 && !state.strictExamMode ? renderMultiLevelHintsHtml(hintsArr, hintLevel, formatRichText) : ''}
                </div>

                ${
                  rev && !state.strictExamMode
                    ? `<div class="drill-explain">
                        <div class="model-head">📘 Marking Scheme & Solution — Question ${q.num} (${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'} · ${q.topic})${exam.answerOnly && q.integerAnswer !== undefined ? ` · Answer: ${q.integerAnswer}` : ''}</div>
                        <div class="lesson-prose">${formatRichText(q.solution)}</div>
                        ${
                          checkpoints.length
                            ? `<div class="m1a1-checklist">
                                <div class="m1a1-head">✓ M1 / A1 / B1 Self-Marking Checklist (auto-sums to My Score)</div>
                                <div class="m1a1-list">
                                  ${checkpoints
                                    .map(
                                      (cp) => `
                                    <label class="m1a1-item">
                                      <input type="checkbox" data-exam-cp-q="${q.num}" data-exam-cp-id="${escapeHtml(cp.id)}" data-exam-cp-marks="${cp.marks}" ${checkedMap[cp.id] ? 'checked' : ''} />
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
              </section>`;
            })
            .join('')}
        </div>
      </article>
    </div>
  `;

  // Restore & track sidebar scroll
  const examListEl = container.querySelector('#examModuleList');
  if (examListEl) {
    examListEl.scrollTop = savedExamSidebarScrollTop;
    examListEl.addEventListener('scroll', () => {
      savedExamSidebarScrollTop = examListEl.scrollTop;
    });
  }

  // Helper to sync all live score indicators in-place (header, sidebar pill, graded counter, R1 badge & jump chip)
  function syncLiveScoreUi(qNumUpdated) {
    const rec = state.examRecords?.[examId] || { answers: {}, scores: {} };
    const st = getExamStats(rec, exam);
    const totEl = document.getElementById('examTotalDisplay');
    const pillEl = document.getElementById('examGradePill');
    const gradedEl = document.getElementById('examGradedCounter');
    const sidePill = container.querySelector(`[data-sidebar-score="${examId}"]`);

    if (totEl) {
      totEl.textContent = st.isComplete
        ? `${st.sum} / ${exam.totalMarks}`
        : st.gradedCount > 0
          ? `${st.sum} / ${st.gradedMarks} marked`
          : `— / ${exam.totalMarks}`;
    }
    const g = st.isComplete ? gradeForPaper(st.sum, exam.totalMarks, examMeta.pillar) : null;
    if (pillEl) {
      if (g) {
        pillEl.textContent = g.grade;
        pillEl.className = `score-pill ${g.cls}`;
      } else if (st.gradedCount > 0) {
        pillEl.textContent = `${st.gradedCount}/${st.totalCount} Graded`;
        pillEl.className = 'score-pill';
      } else {
        pillEl.textContent = 'Ungraded';
        pillEl.className = 'score-pill';
      }
    }
    if (sidePill) {
      if (g) {
        sidePill.textContent = `${st.sum}/${exam.totalMarks} (${g.grade})`;
        sidePill.className = `score-pill ${g.cls}`;
        sidePill.style.display = '';
      } else if (st.gradedCount > 0) {
        sidePill.textContent = `${st.sum}/${st.gradedMarks} (${st.gradedCount}/${st.totalCount})`;
        sidePill.className = 'score-pill';
        sidePill.style.display = '';
      } else {
        sidePill.textContent = '';
        sidePill.style.display = 'none';
      }
    }
    if (gradedEl) {
      gradedEl.textContent = `${countGradedPapers()} Graded`;
    }
    if (exam.answerOnly && qNumUpdated !== undefined) {
      const qObj = exam.questions.find((x) => x.num === qNumUpdated);
      const scVal = qObj ? getValidScore(rec, qObj, true) : null;
      const hasAns = String(rec.answers?.[qNumUpdated] ?? '').trim() !== '';
      const badgeHost = container.querySelector(`[data-int-badge="${qNumUpdated}"]`);
      if (badgeHost) {
        badgeHost.innerHTML =
          scVal === 1
            ? '<span class="score-pill good">1/1 ✓ Correct</span>'
            : scVal === 0
              ? '<span class="score-pill low">0/1 ✗ Incorrect</span>'
              : '';
      }
      const scoreInp = container.querySelector(`[data-exam-score="${qNumUpdated}"]`);
      if (scoreInp && document.activeElement !== scoreInp) {
        scoreInp.value = scVal === null ? '' : String(scVal);
      }
      const chip = container.querySelector(`[data-r1-chip="${qNumUpdated}"]`);
      if (chip) {
        chip.className = `r1-q-chip ${scVal === 1 ? 'good' : scVal === 0 ? 'low' : hasAns ? 'answered' : ''}`;
      }
      const ansCount = exam.questions.filter((q) => String(rec.answers?.[q.num] ?? '').trim() !== '').length;
      const statEl = document.getElementById('r1AnsweredStat');
      if (statEl) statEl.textContent = `${ansCount}/${exam.questions.length} Answered:`;
      const autoBtn = document.getElementById('btnAutoGradeAll');
      if (autoBtn) autoBtn.textContent = `✓ Check Answered (${ansCount}/${exam.questions.length})`;
    }
  }

  function checkSingleInteger(qNum) {
    const qObj = exam.questions.find((x) => x.num === qNum);
    if (!qObj) return;
    const raw = String(state.examRecords?.[examId]?.answers?.[qNum] ?? '').trim();
    if (!raw) {
      callbacks.saveExamField(examId, 'scores', qNum, '', false);
      syncLiveScoreUi(qNum);
      callbacks.showToast?.(`Type an integer answer for Q${qNum} first.`, 'info');
      return;
    }
    const parsed = parseIntegerAnswer(raw);
    if (parsed === null) {
      callbacks.saveExamField(examId, 'scores', qNum, '', false);
      syncLiveScoreUi(qNum);
      callbacks.showToast?.(`Q${qNum}: Enter a non-negative integer (e.g. 42).`, 'error');
      return;
    }
    const isCorrect = isIntegerAnswerCorrect(raw, qObj.integerAnswer);
    callbacks.saveExamField(examId, 'scores', qNum, isCorrect ? 1 : 0, false);
    syncLiveScoreUi(qNum);
    callbacks.showToast?.(
      isCorrect ? `Q${qNum}: Correct! +1 mark` : `Q${qNum}: Incorrect (0 marks)`,
      isCorrect ? 'success' : 'error'
    );
  }

  // Bind events
  container.querySelector('#btnClearExamTopicFilter')?.addEventListener('click', () => {
    savedExamSidebarScrollTop = 0;
    callbacks.updateState({ examTopicFilter: null, examTypeFilter: 'all' });
  });

  container.querySelectorAll('.pill[data-efilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      savedExamSidebarScrollTop = 0;
      callbacks.updateState({ examFilter: btn.dataset.efilter, examTopicFilter: null });
    });
  });

  container.querySelectorAll('.pill[data-etype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      savedExamSidebarScrollTop = 0;
      callbacks.updateState({ examTypeFilter: btn.dataset.etype, examTopicFilter: null });
    });
  });

  container.querySelector('#examSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState({ examSearch: e.target.value, examTopicFilter: null }, { preserveFocusId: 'examSearchInput' });
  });

  container.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  container.querySelectorAll('[data-exam-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopExamTimer();
      const targetId = btn.dataset.examId;
      const targetEx = hasOwn(ALL_EXAMS, targetId) ? ALL_EXAMS[targetId] : null;
      callbacks.updateState({
        selectedExamId: targetId,
        examTimerExamId: targetId,
        examTimerRunning: false,
        examTimerSec: ((targetEx && targetEx.durationMins) || 120) * 60
      });
      requestAnimationFrame(() => {
        const pane = document.getElementById('examPane');
        if (pane) {
          const top = pane.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
        document.querySelector('#examModuleList .module-item.active')?.scrollIntoView({ block: 'nearest' });
      });
    });
  });

  // Timer controls
  container.querySelector('#btnToggleExamTimer')?.addEventListener('click', () => {
    if (state.examTimerRunning) {
      stopExamTimer();
      callbacks.updateState({ examTimerRunning: false });
    } else {
      if ((state.examTimerSec || 0) <= 0) {
        state.examTimerSec = defaultTimerSec;
      }
      state.examTimerRunning = true;
      stopExamTimer();
      examTimerInterval = setInterval(() => {
        state.examTimerSec = Math.max(0, (state.examTimerSec || 0) - 1);
        const clk = document.getElementById('examClockDisplay');
        if (clk) clk.textContent = fmtClock(state.examTimerSec);
        if (state.examTimerSec <= 0) {
          stopExamTimer();
          state.examTimerRunning = false;
          const toggleBtn = document.getElementById('btnToggleExamTimer');
          if (toggleBtn) {
            toggleBtn.textContent = '▶ Start';
            toggleBtn.className = 'btn btn-xs btn-outline';
          }
          callbacks.showToast?.(
            `Time is up! Review your ${exam.totalMarks}-mark paper or copy for Free AI grading.`,
            'info'
          );
        }
      }, 1000);
      callbacks.updateState({ examTimerRunning: true });
    }
  });

  container.querySelector('#btnResetExamTimer')?.addEventListener('click', () => {
    stopExamTimer();
    callbacks.updateState({ examTimerRunning: false, examTimerSec: defaultTimerSec, examTimerExamId: examId });
  });

  // Answer auto-save (+ Enter key to check integer answers; clears stale R1 score on edit)
  container.querySelectorAll('[data-exam-ans]').forEach((ta) => {
    const qNum = Number(ta.dataset.examAns);
    ta.addEventListener('input', (e) => {
      callbacks.saveExamField(examId, 'answers', qNum, e.target.value);
      if (exam.answerOnly) {
        if (state.examRecords?.[examId]?.scores?.[qNum] !== undefined) {
          callbacks.saveExamField(examId, 'scores', qNum, '', false);
        }
        syncLiveScoreUi(qNum);
      }
    });
    if (exam.answerOnly) {
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkSingleInteger(qNum);
        }
      });
    }
  });

  // Quick "Full" and "−1" score buttons (no tablet keyboard needed!)
  container.querySelectorAll('[data-exam-full]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.examFull);
      const qObj = exam.questions.find((x) => x.num === qNum);
      if (!qObj) return;
      const scoreInp = container.querySelector(`[data-exam-score="${qNum}"]`);
      if (scoreInp) scoreInp.value = String(qObj.marks);
      callbacks.saveExamField(examId, 'scores', qNum, qObj.marks, false);
      syncLiveScoreUi(qNum);
    });
  });

  container.querySelectorAll('[data-exam-minus1]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.examMinus1);
      const qObj = exam.questions.find((x) => x.num === qNum);
      if (!qObj) return;
      const scoreInp = container.querySelector(`[data-exam-score="${qNum}"]`);
      const raw = scoreInp ? scoreInp.value.trim() : '';
      const cur = raw === '' ? qObj.marks : Number(raw);
      const next = Math.round(Math.max(0, (Number.isFinite(cur) ? cur : qObj.marks) - 1) * 100) / 100;
      if (scoreInp) scoreInp.value = String(next);
      callbacks.saveExamField(examId, 'scores', qNum, next, false);
      syncLiveScoreUi(qNum);
    });
  });

  // Self-score live update
  container.querySelectorAll('[data-exam-score]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const qNum = Number(inp.dataset.examScore);
      const qObj = exam.questions.find((x) => x.num === qNum);
      const maxM = qObj ? qObj.marks : 20;
      const rawStr = String(e.target.value ?? '').trim();
      let val = '';
      if (rawStr !== '') {
        const parsed = Number(rawStr);
        if (!Number.isFinite(parsed)) {
          e.target.value = '';
          val = '';
        } else {
          const clamped = Math.max(0, Math.min(maxM, parsed));
          val = exam.answerOnly ? Math.round(clamped) : Math.round(clamped * 100) / 100;
          if (parsed !== val) {
            e.target.value = String(val);
          }
        }
      }
      callbacks.saveExamField(examId, 'scores', qNum, val);
      syncLiveScoreUi(qNum);
    });
  });

  // Auto-check single integer question (answerOnly papers: strictly 1 or 0 marks)
  container.querySelectorAll('[data-check-int-q]').forEach((btn) => {
    btn.addEventListener('click', () => checkSingleInteger(Number(btn.dataset.checkIntQ)));
  });

  // Auto-grade answered integer questions (leaves blank/invalid questions ungraded; batched persist)
  container.querySelector('#btnAutoGradeAll')?.addEventListener('click', () => {
    let answered = 0;
    let correct = 0;
    const invalidQs = [];
    const batchScores = {};
    const updatedQNums = [];

    exam.questions.forEach((q) => {
      const raw = String(state.examRecords?.[examId]?.answers?.[q.num] ?? '').trim();
      if (!raw) {
        if (state.examRecords?.[examId]?.scores?.[q.num] !== undefined) {
          batchScores[q.num] = '';
          updatedQNums.push(q.num);
        }
        return;
      }
      const parsed = parseIntegerAnswer(raw);
      if (parsed === null) {
        invalidQs.push(q.num);
        batchScores[q.num] = '';
        updatedQNums.push(q.num);
        return;
      }
      answered += 1;
      const ok = isIntegerAnswerCorrect(raw, q.integerAnswer);
      if (ok) correct += 1;
      batchScores[q.num] = ok ? 1 : 0;
      updatedQNums.push(q.num);
    });

    if (updatedQNums.length) {
      if (typeof callbacks.saveExamFieldsBatch === 'function') {
        callbacks.saveExamFieldsBatch(examId, 'scores', batchScores);
      } else {
        for (const [qNum, val] of Object.entries(batchScores)) {
          callbacks.saveExamField(examId, 'scores', Number(qNum), val, false);
        }
      }
      updatedQNums.forEach((qNum) => syncLiveScoreUi(qNum));
    }

    if (answered === 0 && invalidQs.length === 0) {
      callbacks.showToast?.('Enter at least one integer answer before checking.', 'info');
      return;
    }
    if (answered === 0 && invalidQs.length > 0) {
      callbacks.showToast?.(
        `Invalid non-integer input on Q${invalidQs.join(', Q')} — enter non-negative integers only.`,
        'error'
      );
      return;
    }
    const blank = exam.questions.length - answered - invalidQs.length;
    const notes = [];
    if (blank > 0) notes.push(`${blank} unanswered left ungraded`);
    if (invalidQs.length > 0) notes.push(`invalid format skipped on Q${invalidQs.join(', Q')}`);
    const suffix = notes.length ? ` (${notes.join('; ')})` : '';
    callbacks.showToast?.(
      `Graded ${exam.code}: ${correct} / ${answered} answered correct${suffix}`,
      invalidQs.length ? 'info' : 'success'
    );
  });

  // Reveal single / all solutions
  container.querySelectorAll('[data-toggle-exam-sol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.toggleExamSol);
      const cur = Boolean(state.examRecords?.[examId]?.revealed?.[qNum]);
      callbacks.saveExamField(examId, 'revealed', qNum, !cur, true);
    });
  });

  container.querySelector('#btnToggleStrictExam')?.addEventListener('click', () => {
    const next = !state.strictExamMode;
    callbacks.updateState({ strictExamMode: next });
    callbacks.showToast?.(
      next
        ? 'Strict Exam Mode ON: Hints & solutions locked until you end the exam.'
        : 'Exam ended — Hints, solutions, and M1/A1/B1 marking unlocked!',
      'info'
    );
  });

  container.querySelector('#btnRevealAllSol')?.addEventListener('click', () => {
    if (allRevealed) {
      callbacks.setExamRevealedAll(examId, {});
      callbacks.showToast?.('Hid all marking schemes.', 'info');
      return;
    }
    if (!window.confirm(`Reveal marking schemes & solutions for all ${exam.questions.length} questions in ${exam.code}?`)) {
      return;
    }
    const allRev = {};
    exam.questions.forEach((q) => (allRev[q.num] = true));
    callbacks.setExamRevealedAll(examId, allRev);
  });

  container.querySelector('#btnClearExam')?.addEventListener('click', () => {
    if (!window.confirm(`Clear all typed answers, scores, and revealed solutions for ${exam.code}?`)) {
      return;
    }
    callbacks.clearExamRecord(examId);
    callbacks.showToast?.(`Cleared ${exam.code} exam paper.`, 'info');
  });

  // Stylus canvas per exam question (auto-starts exam timer if paused & time remains)
  container.querySelectorAll('[data-exam-stylus]').forEach((el) => {
    el.addEventListener('click', () => {
      const qNum = Number(el.dataset.examStylus);
      const q = exam.questions.find((x) => x.num === qNum);
      if (!q) return;
      if (!state.examTimerRunning && (state.examTimerSec || 0) > 0) {
        container.querySelector('#btnToggleExamTimer')?.click();
      }
      callbacks.openScratchpadFor({
        key: `exam-${examId}-q${qNum}`,
        title: `${exam.code} · Question ${qNum} [${q.marks}m]`,
        prompt: q.prompt,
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

  // Copy single question for Free AI
  container.querySelectorAll('[data-copy-exam-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = exam.questions.find((x) => x.num === Number(btn.dataset.copyExamQ));
      if (!q) return;
      const hwKey = `exam-${examId}-q${q.num}`;
      const hasHw = Boolean(state.handwrittenAnswers?.[hwKey]?.imageDataUrl);
      const ans = [
        String(state.examRecords?.[examId]?.answers?.[q.num] ?? '').trim(),
        hasHw ? '(My handwritten working is attached as an image — please grade the attached image!)' : ''
      ]
        .filter(Boolean)
        .join('\n\n');
      const role = getAiRole();
      const syllabusBlock = examMeta.isALevel ? `\n\n${SEAB_ALEVEL_MATH_RULES}` : '';
      const closingInstruction = exam.answerOnly
        ? `This is a 1-mark answer-only integer question (official integer answer: ${q.integerAnswer}). Please verify my answer and working, point out any errors, and explain the cleanest solution using LaTeX.`
        : `Please grade my working out of ${q.marks} marks with part-by-part marks, point out any errors, and explain clearly using LaTeX.`;
      const text = `You are a rigorous ${role} grading Question ${q.num} (${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}) of the ${exam.code} (${exam.title}) Examination.${syllabusBlock}\n\nQuestion ${q.num} [${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}] — ${q.topic}:\n${q.prompt}\n\nOfficial Marking Scheme / Solution (for verification):\n${q.solution}\n\nMy Working / Answer:\n${ans || '(See my attached handwritten photo!)'}\n\n${closingInstruction}`;
      copyPromptWithToast(text, callbacks.showToast);
    });
  });

  // Copy entire exam paper + all typed answers for Free AI
  container.querySelector('#btnCopyFullExam')?.addEventListener('click', () => {
    const rec = state.examRecords?.[examId] || { answers: {} };
    const body = exam.questions
      .map(
        (q) =>
          `=== Question ${q.num} [${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}] (${q.topic}) ===\n${q.prompt}\n\nReference Solution:\n${q.solution}\n\nMy Answer:\n${String(rec.answers?.[q.num] ?? '').trim() || '(Unanswered / See attached photo)'}`
      )
      .join('\n\n');
    const role = getAiRole();
    const syllabusBlock = examMeta.isALevel ? `\n\n${SEAB_ALEVEL_MATH_RULES}` : '';
    const fullPrompt = `You are a rigorous ${role} grading my complete ${exam.totalMarks}-Mark Examination for ${exam.code} (${exam.title}).${syllabusBlock}\n\nPlease award marks for each question according to its bracketed mark weight, compute my total score out of ${exam.totalMarks}, assign an overall ${examMeta.isOlympiad ? 'Olympiad award band' : 'grade'}, and give concise feedback on every mistake.\n\n${body}`;
    copyPromptWithToast(fullPrompt, callbacks.showToast);
  });

  container.querySelectorAll('[data-exam-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = Number(btn.dataset.examHint);
      const q = exam.questions.find((x) => x.num === qNum);
      if (!q) return;
      if (!state.shownHints) state.shownHints = {};
      const key = `exam:${examId}:q${qNum}`;
      const next = nextHintLevel(state.shownHints[key]);
      state.shownHints[key] = next;
      btn.textContent = getHintButtonLabel(next);
      const box = container.querySelector(`[data-exam-hint-box="${qNum}"]`);
      if (box) {
        if (next > 0) {
          const hintsArr = getMultiLevelHints({
            prompt: q.prompt,
            solution: q.solution,
            topic: q.topic,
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

  container.querySelectorAll('[data-exam-flag]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.toggleReviewFlag?.(btn.dataset.examFlag));
  });

  container.querySelectorAll('[data-exam-cp-q]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const qNum = Number(chk.dataset.examCpQ);
      const cpId = chk.dataset.examCpId;
      const qKey = `exam:${examId}:q${qNum}`;
      if (!state.m1a1Checks) state.m1a1Checks = {};
      if (!state.m1a1Checks[qKey]) state.m1a1Checks[qKey] = {};
      state.m1a1Checks[qKey][cpId] = chk.checked;
      let sum = 0;
      container.querySelectorAll(`[data-exam-cp-q="${qNum}"]`).forEach((box) => {
        if (box.checked) sum += Number(box.dataset.examCpMarks) || 0;
      });
      const qObj = exam.questions.find((x) => x.num === qNum);
      const maxM = qObj ? qObj.marks : 20;
      const clamped = Math.round(Math.max(0, Math.min(maxM, sum)) * 100) / 100;
      const scoreInp = container.querySelector(`[data-exam-score="${qNum}"]`);
      if (scoreInp) scoreInp.value = String(clamped);
      callbacks.saveExamField(examId, 'scores', qNum, clamped, false);
      syncLiveScoreUi(qNum);
    });
  });

  renderMathInElementSafe(container.querySelector('#examPane'));
}
