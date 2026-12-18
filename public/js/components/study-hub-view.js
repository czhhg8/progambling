// Review & Radar Hub — Topic Tracker, 20-Min Mixed Drill, Automatic Mistake Bank, Spaced-Repetition Queue & Weakness Radar Analytics
import { ALL_MODULES, escapeHtml, formatRichText, isSafeImageDataUrl, renderMathInElementSafe } from './curriculum-view.js';
import { ALL_EXAMS } from './exam-view.js';
import { OPEN_ENDED_DRILLS } from '../data/quizzes.js';
import { ALL_PHYSICS_MODULES, ALL_PHYSICS_TESTS } from './physics-view.js';
import { PHYSICS_PRACTICE_QUESTIONS } from '../data/physics-practice.js';
import {
  getMultiLevelHints,
  normalizeHintLevel,
  nextHintLevel,
  getHintButtonLabel,
  renderMultiLevelHintsHtml,
  buildMarkingCheckpoints
} from '../data/hints-rubrics.js';
import { copyPromptWithToast, SEAB_ALEVEL_MATH_RULES } from './quiz-view.js';
import {
  ALL_TRACKABLE_TOPICS,
  TRACKER_PILLARS,
  DRILL_SCOPE_OPTIONS,
  DRILL_DURATION_PRESETS,
  getDrillPreset,
  computeTopicAnalytics,
  generateMixedDrill
} from './mixed-drill-engine.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

let mixedDrillInterval = null;

export function stopMixedDrillTimer() {
  if (mixedDrillInterval) {
    clearInterval(mixedDrillInterval);
    mixedDrillInterval = null;
  }
}

function formatTimerClock(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

const hasOwn = (obj, k) => Boolean(obj && Object.prototype.hasOwnProperty.call(obj, k));

const DAY_MS = 24 * 60 * 60 * 1000;
const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 21]; // Box 1 -> 1d, Box 2 -> 3d, Box 3 -> 7d, Box 4 -> 21d, Box 5 -> Mastered
const MCQ_LETTERS = ['A', 'B', 'C', 'D'];

const PILLAR_META = [
  { id: 'h2math', label: 'H2 Math', tagClass: 'pillar-h2math' },
  { id: 'h2fm', label: 'H2 FM', tagClass: 'pillar-h2fm' },
  { id: 'h3math', label: 'H3 Math', tagClass: 'pillar-h3math' },
  { id: 'olympiad', label: 'Olympiad', tagClass: 'pillar-olympiad' },
  { id: 'math', label: 'NUS Math', tagClass: 'pillar-math' },
  { id: 'finance', label: 'NUS QF', tagClass: 'pillar-finance' },
  { id: 'computing', label: 'Computing', tagClass: 'pillar-computing' },
  { id: 'physics', label: 'H2 Physics', tagClass: 'pillar-physics' }
];

const PILLAR_LABEL_MAP = Object.fromEntries(PILLAR_META.map((p) => [p.id, p.label]));
const PILLAR_TAG_MAP = Object.fromEntries(PILLAR_META.map((p) => [p.id, p.tagClass]));

const MODULE_BY_ID = new Map(ALL_MODULES.map((m) => [m.id, m]));
const PHYSICS_MODULE_BY_ID = new Map(ALL_PHYSICS_MODULES.map((m) => [m.id, m]));
const DRILL_BY_ID = new Map(OPEN_ENDED_DRILLS.map((d) => [d.id, d]));
const PHYS_PQ_BY_ID = new Map(PHYSICS_PRACTICE_QUESTIONS.map((q) => [q.id, q]));

function getExamPillar(examId, exam) {
  if (exam?.pillar) return exam.pillar;
  if (exam?.moduleId && MODULE_BY_ID.has(exam.moduleId)) {
    return MODULE_BY_ID.get(exam.moduleId).pillar;
  }
  const baseId = String(examId || '').replace(/-[ab]$/, '');
  if (MODULE_BY_ID.has(baseId)) return MODULE_BY_ID.get(baseId).pillar;
  return 'math';
}

function getValidScore(raw, maxMarks, answerOnly = false) {
  if (raw === '' || raw === null || raw === undefined || typeof raw === 'boolean') return null;
  if (typeof raw === 'string' && raw.trim() === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num)) return null;
  const max = Number(maxMarks) || 0;
  const clamped = Math.max(0, max > 0 ? Math.min(max, num) : num);
  return answerOnly ? Math.round(clamped) : Math.round(clamped * 100) / 100;
}

function resolvePhysicsTopicId(topicText) {
  const m = String(topicText || '').match(/9478-(\d+)/);
  if (!m) return ALL_PHYSICS_MODULES[0]?.id || 'phys-9478-01';
  const candidate = `phys-9478-${String(Number(m[1])).padStart(2, '0')}`;
  return PHYSICS_MODULE_BY_ID.has(candidate) ? candidate : (ALL_PHYSICS_MODULES[0]?.id || 'phys-9478-01');
}

function formatDurationUntil(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return 'now';
  const hours = Math.ceil(ms / (60 * 60 * 1000));
  if (hours < 24) return `${hours}h`;
  const days = Math.ceil(ms / DAY_MS);
  return `${days}d`;
}

function formatSrsBadge(box, nextReviewAt, now) {
  if (box >= 5) {
    return { text: 'Box 5 · Mastered', cls: 'good' };
  }
  const nextDays = SRS_INTERVAL_DAYS[box] || 1;
  if (nextReviewAt <= now) {
    return { text: `Box ${box} · Due Now (Next ${nextDays}d)`, cls: 'low' };
  }
  return { text: `Box ${box} · Next in ${formatDurationUntil(nextReviewAt - now)}`, cls: 'mid' };
}

function pctTone(pct) {
  if (pct < 50) return 'low';
  if (pct < 75) return 'mid';
  return 'good';
}

function buildExamMistakeItem(examId, qNum, state) {
  if (!hasOwn(ALL_EXAMS, examId)) return null;
  const exam = ALL_EXAMS[examId];
  const q = (exam.questions || []).find((item) => String(item.num) === String(qNum));
  if (!q) return null;
  const pillar = getExamPillar(examId, exam);
  const rec = state.examRecords?.[examId];
  const sc = getValidScore(rec?.scores?.[q.num] ?? rec?.scores?.[String(q.num)], q.marks, Boolean(exam.answerOnly));
  const pct = sc !== null && q.marks > 0 ? Math.round((sc / q.marks) * 100) : null;
  const solParts = [];
  if (exam.answerOnly && q.integerAnswer !== undefined) {
    solParts.push(`**Official Integer Answer:** \`${q.integerAnswer}\``);
  }
  if (q.solution) solParts.push(q.solution);

  return {
    key: `exam:${examId}:q${q.num}`,
    kind: 'exam',
    domain: 'quant',
    pillar,
    sourceBadge: `${exam.code} · Q${q.num}`,
    sourceTitle: exam.title,
    topic: q.topic || exam.title,
    marks: q.marks,
    score: sc,
    scorePct: pct,
    scoreLabel: sc !== null ? `${sc}/${q.marks}` : `${q.marks}m`,
    prompt: q.prompt || '',
    diagramSvg: q.diagramSvg || '',
    mcqOptions: null,
    pickedIdx: null,
    answerIdx: null,
    rubric: '',
    solution: solParts.join('\n\n'),
    scratchpadKey: `exam-${examId}-q${q.num}`,
    scratchpadTitle: `${exam.code} · Question ${q.num} [${q.marks}m]`,
    jumpTarget: { type: 'exam', examId, qNum: q.num, pillar }
  };
}

function buildPhysTestMistakeItem(testId, qNum, state) {
  if (!hasOwn(ALL_PHYSICS_TESTS, testId)) return null;
  const test = ALL_PHYSICS_TESTS[testId];
  if (!test || test.testKind !== 'structured') return null;
  const q = (test.questions || []).find((item) => String(item.num) === String(qNum));
  if (!q) return null;
  const rec = state.physicsTestRecords?.[testId];
  const sc = getValidScore(rec?.scores?.[String(q.num)] ?? rec?.scores?.[q.num], q.marks, false);
  const pct = sc !== null && q.marks > 0 ? Math.round((sc / q.marks) * 100) : null;

  return {
    key: `phys-test:${testId}:q${q.num}`,
    kind: 'phys-test',
    domain: 'physics',
    pillar: 'physics',
    sourceBadge: `${test.code} · Q${q.num}`,
    sourceTitle: test.title,
    topic: q.topic || test.title,
    marks: q.marks,
    score: sc,
    scorePct: pct,
    scoreLabel: sc !== null ? `${sc}/${q.marks}` : `${q.marks}m`,
    prompt: q.prompt || '',
    diagramSvg: q.diagramSvg || '',
    mcqOptions: null,
    pickedIdx: null,
    answerIdx: null,
    rubric: '',
    solution: q.solution || '',
    scratchpadKey: `phys-test-${testId}-q${q.num}`,
    scratchpadTitle: `${test.code} — Q${q.num} (${q.marks}m)`,
    jumpTarget: {
      type: 'phys-test',
      testId,
      qNum: q.num,
      topicId: resolvePhysicsTopicId(q.topic)
    }
  };
}

function buildPhysMcqMistakeItem(paperId, qNum, state) {
  if (!hasOwn(ALL_PHYSICS_TESTS, paperId)) return null;
  const paper = ALL_PHYSICS_TESTS[paperId];
  if (!paper || paper.testKind !== 'mcq') return null;
  const q = (paper.questions || []).find((item) => String(item.num) === String(qNum));
  if (!q) return null;
  const rec = state.physicsMcqRecords?.[paperId];
  const rawPicked = rec?.choices?.[String(q.num)];
  const pickedIdx = Number.isInteger(Number(rawPicked)) && rawPicked !== undefined ? Number(rawPicked) : null;
  const isCorrect = pickedIdx !== null && pickedIdx === q.answer;
  const ansLetter = MCQ_LETTERS[q.answer] || '?';
  const pickedLetter = pickedIdx !== null ? MCQ_LETTERS[pickedIdx] || '?' : null;
  const scoreLabel = rec?.submitted
    ? isCorrect
      ? `1/1 (${ansLetter})`
      : pickedLetter
        ? `0/1 · Picked ${pickedLetter} (Ans ${ansLetter})`
        : `0/1 · Unanswered (Ans ${ansLetter})`
    : '1m MCQ';

  const solLines = [`**Correct Answer: (${ansLetter})** ${q.options?.[q.answer] || ''}`];
  if (q.explanation) solLines.push(q.explanation);

  return {
    key: `phys-mcq:${paperId}:q${q.num}`,
    kind: 'phys-mcq',
    domain: 'physics',
    pillar: 'physics',
    sourceBadge: `${paper.code} · Q${q.num}`,
    sourceTitle: paper.title,
    topic: q.topic || paper.title,
    marks: 1,
    score: rec?.submitted ? (isCorrect ? 1 : 0) : null,
    scorePct: rec?.submitted ? (isCorrect ? 100 : 0) : null,
    scoreLabel,
    prompt: q.prompt || '',
    mcqOptions: Array.isArray(q.options) ? q.options : null,
    pickedIdx,
    answerIdx: q.answer,
    rubric: '',
    solution: solLines.join('\n\n'),
    scratchpadKey: `phys-mcq-${paperId}-q${q.num}`,
    scratchpadTitle: `${paper.code} · Q${q.num}`,
    jumpTarget: {
      type: 'phys-mcq',
      testId: paperId,
      qNum: q.num,
      topicId: resolvePhysicsTopicId(q.topic)
    }
  };
}

function buildDrillMistakeItem(qid) {
  const d = DRILL_BY_ID.get(qid);
  if (!d) return null;
  return {
    key: `drill:${d.id}`,
    kind: 'drill',
    domain: 'quant',
    pillar: d.pillar || 'math',
    sourceBadge: `${d.moduleCode} · Drill`,
    sourceTitle: d.courseName || d.moduleCode,
    topic: `${d.moduleCode} ${d.courseName || ''}`.trim(),
    marks: null,
    score: null,
    scorePct: null,
    scoreLabel: 'Flagged Drill',
    prompt: d.question || '',
    diagramSvg: d.diagramSvg || '',
    mcqOptions: null,
    pickedIdx: null,
    answerIdx: null,
    rubric: d.rubric || '',
    solution: d.modelSolution || '',
    scratchpadKey: `drill-${d.id}`,
    scratchpadTitle: `${d.moduleCode} · ${d.courseName || 'Drill'}`,
    jumpTarget: { type: 'drill', qid: d.id, pillar: d.pillar || 'math', moduleCode: d.moduleCode }
  };
}

function buildPhysPracticeMistakeItem(qid) {
  const q = PHYS_PQ_BY_ID.get(qid);
  if (!q) return null;
  return {
    key: `phys-pq:${q.id}`,
    kind: 'phys-pq',
    domain: 'physics',
    pillar: 'physics',
    sourceBadge: `${q.topicCode} · Practice`,
    sourceTitle: q.title,
    topic: `${q.topicCode} ${q.sectionTitle || ''}`.trim(),
    marks: q.marks || 20,
    score: null,
    scorePct: null,
    scoreLabel: `${q.marks || 20}m Flagged`,
    prompt: q.prompt || '',
    diagramSvg: q.diagramSvg || '',
    mcqOptions: null,
    pickedIdx: null,
    answerIdx: null,
    rubric: q.rubric || '',
    solution: q.solution || '',
    scratchpadKey: `phys-pq-${q.id}`,
    scratchpadTitle: `${q.topicCode} — ${q.title}`,
    jumpTarget: { type: 'phys-practice', qid: q.id, topicId: q.topicId }
  };
}

function resolveFlaggedItem(itemKey, state) {
  let m = itemKey.match(/^exam:(.+):q(\d+)$/);
  if (m) return buildExamMistakeItem(m[1], m[2], state);
  m = itemKey.match(/^phys-test:(.+):q(\d+)$/);
  if (m) return buildPhysTestMistakeItem(m[1], m[2], state);
  m = itemKey.match(/^phys-mcq:(.+):q(\d+)$/);
  if (m) return buildPhysMcqMistakeItem(m[1], m[2], state);
  m = itemKey.match(/^drill:(.+)$/);
  if (m) return buildDrillMistakeItem(m[1]);
  m = itemKey.match(/^phys-pq:(.+)$/);
  if (m) return buildPhysPracticeMistakeItem(m[1]);
  return null;
}

export function collectMistakeItems(state, now = Date.now()) {
  const itemMap = new Map();

  // 1. Auto-collected from Math / QF / Olympiad examRecords (< 70%)
  for (const [examId, rec] of Object.entries(state?.examRecords || {})) {
    if (!hasOwn(ALL_EXAMS, examId) || !rec?.scores) continue;
    const exam = ALL_EXAMS[examId];
    for (const q of exam.questions || []) {
      const sc = getValidScore(rec.scores[q.num] ?? rec.scores[String(q.num)], q.marks, Boolean(exam.answerOnly));
      if (sc === null || !(q.marks > 0)) continue;
      if (sc / q.marks < 0.7) {
        const built = buildExamMistakeItem(examId, q.num, state);
        if (built) {
          built.autoCollected = true;
          built.flagged = false;
          itemMap.set(built.key, built);
        }
      }
    }
  }

  // 2. Auto-collected from H2 Physics structured tests (< 70%)
  for (const [testId, rec] of Object.entries(state?.physicsTestRecords || {})) {
    if (!hasOwn(ALL_PHYSICS_TESTS, testId) || !rec?.scores) continue;
    const test = ALL_PHYSICS_TESTS[testId];
    if (!test || test.testKind !== 'structured') continue;
    for (const q of test.questions || []) {
      const sc = getValidScore(rec.scores[String(q.num)] ?? rec.scores[q.num], q.marks, false);
      if (sc === null || !(q.marks > 0)) continue;
      if (sc / q.marks < 0.7) {
        const built = buildPhysTestMistakeItem(testId, q.num, state);
        if (built) {
          built.autoCollected = true;
          built.flagged = false;
          itemMap.set(built.key, built);
        }
      }
    }
  }

  // 3. Auto-collected from submitted H2 Physics MCQ papers (picked !== q.answer)
  for (const [paperId, rec] of Object.entries(state?.physicsMcqRecords || {})) {
    if (!hasOwn(ALL_PHYSICS_TESTS, paperId) || !rec?.submitted) continue;
    const paper = ALL_PHYSICS_TESTS[paperId];
    if (!paper || paper.testKind !== 'mcq') continue;
    for (const q of paper.questions || []) {
      const rawPicked = rec.choices?.[String(q.num)];
      const picked = rawPicked === undefined || rawPicked === null || rawPicked === '' ? null : Number(rawPicked);
      if (picked !== q.answer) {
        const built = buildPhysMcqMistakeItem(paperId, q.num, state);
        if (built) {
          built.autoCollected = true;
          built.flagged = false;
          itemMap.set(built.key, built);
        }
      }
    }
  }

  // 4. Manually flagged items from state.reviewFlags
  for (const [itemKey, flagVal] of Object.entries(state?.reviewFlags || {})) {
    if (!flagVal) continue;
    if (itemMap.has(itemKey)) {
      itemMap.get(itemKey).flagged = true;
    } else {
      const built = resolveFlaggedItem(itemKey, state);
      if (built) {
        built.autoCollected = false;
        built.flagged = true;
        itemMap.set(built.key, built);
      }
    }
  }

  // 5. Enrich with SRS metadata & filter out resolved auto-items unless due again
  const reviewSrs = state?.reviewSrs || {};
  const reviewResolved = state?.reviewResolved || {};
  const results = [];

  for (const item of itemMap.values()) {
    if (!isPillarEnabled(state, item.pillar)) continue;
    const srs = reviewSrs[item.key] || null;
    const resolvedVal = reviewResolved[item.key];
    const box = Number.isFinite(Number(srs?.box)) ? Math.max(1, Math.min(5, Math.round(Number(srs.box)))) : 1;
    const nextReviewAt = Number.isFinite(Number(srs?.nextReviewAt)) ? Number(srs.nextReviewAt) : 0;

    // Exclude auto-collected items marked resolved unless due again
    if (!item.flagged && resolvedVal) {
      const dueFromResolvedTs = typeof resolvedVal === 'number' && resolvedVal > 0 && resolvedVal <= now;
      const dueFromSrs = nextReviewAt > 0 && nextReviewAt <= now && box < 5;
      if (!dueFromResolvedTs && !dueFromSrs) {
        continue;
      }
    }

    const isMastered = box >= 5;
    const isDue = !isMastered && nextReviewAt <= now;
    const srsBadge = formatSrsBadge(box, nextReviewAt, now);

    results.push({
      ...item,
      srsBox: box,
      nextReviewAt,
      isDue,
      isMastered,
      srsBadge
    });
  }

  // Sort: due items first (lowest SRS box, then lowest score%), then upcoming soonest, then mastered
  results.sort((a, b) => {
    if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
    if (a.isMastered !== b.isMastered) return a.isMastered ? 1 : -1;
    if (a.isDue && b.isDue) {
      if (a.srsBox !== b.srsBox) return a.srsBox - b.srsBox;
      const sa = a.scorePct ?? 50;
      const sb = b.scorePct ?? 50;
      if (sa !== sb) return sa - sb;
      return a.sourceBadge.localeCompare(b.sourceBadge);
    }
    if (a.nextReviewAt !== b.nextReviewAt) return a.nextReviewAt - b.nextReviewAt;
    return a.sourceBadge.localeCompare(b.sourceBadge);
  });

  return results;
}

export function countDueReviewItems(state, now = Date.now()) {
  return collectMistakeItems(state, now).filter((it) => it.isDue).length;
}

function computeStructuredPhysicsStats(test, rec) {
  const scores = rec?.scores || {};
  const isScored = (q) => getValidScore(scores[String(q.num)] ?? scores[q.num], q.marks, false) !== null;
  if (test.sectionBChoice) {
    let secA = 0;
    let secAMarks = 0;
    let secACount = 0;
    const secATotal = (test.questions || []).filter((q) => q.section !== 'B').length;
    let bestB = null;
    let bestBMarks = 0;
    for (const q of test.questions || []) {
      if (!isScored(q)) continue;
      const val = getValidScore(scores[String(q.num)] ?? scores[q.num], q.marks, false);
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
    const val = getValidScore(scores[String(q.num)] ?? scores[q.num], q.marks, false);
    if (val === null) continue;
    sum += val;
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

function computeAnalytics(state) {
  const topicBuckets = new Map();
  const pillarExamBuckets = new Map();
  const gradedPapers = [];

  const addTopicScore = (pillar, topicLabel, earned, possible, jumpTarget) => {
    if (!(possible > 0)) return;
    const cleanLabel = String(topicLabel || PILLAR_LABEL_MAP[pillar] || 'General').trim();
    const bucketKey = `${pillar}::${cleanLabel.toLowerCase()}`;
    if (!topicBuckets.has(bucketKey)) {
      topicBuckets.set(bucketKey, {
        key: bucketKey,
        pillar,
        topicLabel: cleanLabel,
        earned: 0,
        possible: 0,
        qCount: 0,
        jumpTarget
      });
    }
    const b = topicBuckets.get(bucketKey);
    b.earned += earned;
    b.possible += possible;
    b.qCount += 1;

    if (!pillarExamBuckets.has(pillar)) {
      pillarExamBuckets.set(pillar, { earned: 0, possible: 0, qCount: 0 });
    }
    const pb = pillarExamBuckets.get(pillar);
    pb.earned += earned;
    pb.possible += possible;
    pb.qCount += 1;
  };

  // 1. Quant / Math / Olympiad Exam Records
  for (const [examId, rec] of Object.entries(state?.examRecords || {})) {
    if (!hasOwn(ALL_EXAMS, examId) || !rec?.scores) continue;
    const exam = ALL_EXAMS[examId];
    const pillar = getExamPillar(examId, exam);
    if (!isPillarEnabled(state, pillar)) continue;
    let sum = 0;
    let gradedMarks = 0;
    let gradedCount = 0;
    for (const q of exam.questions || []) {
      const sc = getValidScore(rec.scores[q.num] ?? rec.scores[String(q.num)], q.marks, Boolean(exam.answerOnly));
      if (sc === null) continue;
      sum += sc;
      gradedMarks += q.marks;
      gradedCount += 1;
      const baseModId = exam.moduleId && MODULE_BY_ID.has(exam.moduleId)
        ? exam.moduleId
        : examId.replace(/-[ab]$/, '');
      const jumpTarget = MODULE_BY_ID.has(baseModId)
        ? { type: 'module', moduleId: baseModId, pillar }
        : { type: 'exam', examId, qNum: q.num, pillar };
      addTopicScore(pillar, q.topic || exam.title, sc, q.marks, jumpTarget);
    }
    if (gradedCount > 0) {
      const denom = gradedCount === (exam.questions?.length || 0) && exam.totalMarks > 0 ? exam.totalMarks : gradedMarks;
      const pct = denom > 0 ? Math.round((sum / denom) * 100) : 0;
      gradedPapers.push({
        id: examId,
        kind: 'exam',
        code: exam.code,
        title: exam.title,
        pillar,
        score: Math.round(sum * 100) / 100,
        denom,
        totalMarks: exam.totalMarks,
        gradedCount,
        totalCount: exam.questions?.length || 0,
        isComplete: gradedCount === (exam.questions?.length || 0),
        pct,
        jumpTarget: { type: 'exam', examId, pillar }
      });
    }
  }

  // 2. H2 Physics Structured Tests
  if (isPillarEnabled(state, 'physics')) {
    for (const [testId, rec] of Object.entries(state?.physicsTestRecords || {})) {
      if (!hasOwn(ALL_PHYSICS_TESTS, testId) || !rec?.scores) continue;
      const test = ALL_PHYSICS_TESTS[testId];
      if (!test || test.testKind !== 'structured') continue;
      const st = computeStructuredPhysicsStats(test, rec);
      for (const q of test.questions || []) {
        const sc = getValidScore(rec.scores[String(q.num)] ?? rec.scores[q.num], q.marks, false);
        if (sc === null) continue;
        addTopicScore('physics', q.topic || test.title, sc, q.marks, {
          type: 'phys-topic',
          topicId: resolvePhysicsTopicId(q.topic)
        });
      }
      if (st.gradedCount > 0) {
        const denom = st.isComplete && test.totalMarks > 0 ? test.totalMarks : st.gradedMarks;
        const pct = denom > 0 ? Math.round((st.sum / denom) * 100) : 0;
        gradedPapers.push({
          id: testId,
          kind: 'phys-test',
          code: test.code,
          title: test.title,
          pillar: 'physics',
          score: st.sum,
          denom,
          totalMarks: test.totalMarks,
          gradedCount: st.gradedCount,
          totalCount: st.neededCount,
          isComplete: st.isComplete,
          pct,
          jumpTarget: { type: 'phys-test', testId }
        });
      }
    }
  }

  // 3. H2 Physics MCQ Papers
  if (isPillarEnabled(state, 'physics')) {
    for (const [paperId, rec] of Object.entries(state?.physicsMcqRecords || {})) {
      if (!hasOwn(ALL_PHYSICS_TESTS, paperId) || !rec?.submitted) continue;
      const paper = ALL_PHYSICS_TESTS[paperId];
      if (!paper || paper.testKind !== 'mcq') continue;
      let correct = 0;
      const total = (paper.questions || []).length;
      for (const q of paper.questions || []) {
        const rawPicked = rec.choices?.[String(q.num)];
        const picked = rawPicked === undefined || rawPicked === null || rawPicked === '' ? null : Number(rawPicked);
        const earned = picked === q.answer ? 1 : 0;
        correct += earned;
        addTopicScore('physics', q.topic || paper.title, earned, 1, {
          type: 'phys-topic',
          topicId: resolvePhysicsTopicId(q.topic)
        });
      }
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      gradedPapers.push({
        id: paperId,
        kind: 'phys-mcq',
        code: paper.code,
        title: paper.title,
        pillar: 'physics',
        score: correct,
        denom: total,
        totalMarks: paper.totalMarks || total,
        gradedCount: total,
        totalCount: total,
        isComplete: true,
        pct,
        jumpTarget: { type: 'phys-mcq', testId: paperId }
      });
    }
  }

  const weakestTopics = Array.from(topicBuckets.values())
    .map((b) => ({
      ...b,
      avgPct: b.possible > 0 ? Math.round((b.earned / b.possible) * 100) : 0,
      earned: Math.round(b.earned * 100) / 100
    }))
    .sort((a, b) => {
      if (a.avgPct !== b.avgPct) return a.avgPct - b.avgPct;
      return b.possible - a.possible;
    })
    .slice(0, 5);

  // Pillar Mastery Overview across enabled pillars
  const enabledMeta = PILLAR_META.filter((m) => isPillarEnabled(state, m.id));
  const activePillarMeta = enabledMeta.length > 0 ? enabledMeta : PILLAR_META;
  const pillarMastery = activePillarMeta.map((meta) => {
    let completed = 0;
    let total = 0;
    if (meta.id === 'physics') {
      total = ALL_PHYSICS_MODULES.length;
      completed = ALL_PHYSICS_MODULES.filter((m) => Boolean(state?.physicsCompleted?.[m.id])).length;
    } else {
      const mods = ALL_MODULES.filter((m) => m.pillar === meta.id);
      total = mods.length;
      completed = mods.filter((m) => Boolean(state?.completedModules?.[m.id])).length;
    }
    const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const examBucket = pillarExamBuckets.get(meta.id);
    const examAvgPct =
      examBucket && examBucket.possible > 0 ? Math.round((examBucket.earned / examBucket.possible) * 100) : null;

    return {
      ...meta,
      completed,
      total,
      completionPct,
      examAvgPct,
      examQCount: examBucket?.qCount || 0
    };
  });

  // Sort graded papers: lowest score first or complete papers cleanly ordered
  gradedPapers.sort((a, b) => {
    if (a.isComplete !== b.isComplete) return a.isComplete ? -1 : 1;
    return a.pct - b.pct;
  });

  const avgPaperPct =
    gradedPapers.length > 0
      ? Math.round(gradedPapers.reduce((acc, p) => acc + p.pct, 0) / gradedPapers.length)
      : null;

  return {
    weakestTopics,
    pillarMastery,
    gradedPapers,
    avgPaperPct
  };
}

function ensureHubStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('studyHubStyles')) return;
  const style = document.createElement('style');
  style.id = 'studyHubStyles';
  style.textContent = `
    .hub-shell { max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
    .hub-hero { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 20px 22px; border-radius: var(--radius); background: linear-gradient(135deg, rgba(16,185,129,0.12), rgba(56,189,248,0.09) 55%, rgba(245,158,11,0.08)); border: 1px solid var(--border); }
    .hub-hero-kicker { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--emerald); margin-bottom: 4px; }
    .hub-hero-title { margin: 0; font-size: 22px; font-weight: 800; color: var(--text-strong); letter-spacing: -0.02em; }
    .hub-hero-sub { margin: 4px 0 0; font-size: 13px; color: var(--muted); max-width: 680px; }
    .hub-kpi-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .hub-kpi-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 14px 16px; display: flex; flex-direction: column; gap: 4px; }
    .hub-kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); }
    .hub-kpi-val { font-size: 24px; font-weight: 800; color: var(--text-strong); line-height: 1.2; }
    .hub-kpi-sub { font-size: 12px; color: var(--muted); }
    .hub-kpi-card.kpi-due { border-color: rgba(244,63,94,0.35); background: linear-gradient(180deg, var(--crimson-dim), var(--surface)); }
    .hub-kpi-card.kpi-clear { border-color: rgba(16,185,129,0.35); background: linear-gradient(180deg, var(--emerald-dim), var(--surface)); }
    .hub-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 14px; }
    .hub-filter-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .hub-search-input { width: 240px; max-width: 100%; }
    .hub-mistake-list { display: flex; flex-direction: column; gap: 14px; }
    .hub-mistake-card { display: flex; flex-direction: column; gap: 12px; }
    .hub-card-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .hub-card-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .hub-source-badge { font-weight: 700; font-size: 12px; padding: 3px 9px; border-radius: 999px; background: var(--surface-3); color: var(--text-strong); border: 1px solid var(--border-strong); }
    .hub-flag-chip { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--gold-dim); color: var(--gold); border: 1px solid rgba(245,158,11,0.35); }
    .hub-topic-line { font-size: 12px; color: var(--muted); margin-top: -4px; }
    .hub-mcq-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 6px; }
    .hub-mcq-opt { padding: 7px 10px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--border); font-size: 13px; }
    .hub-mcq-opt.picked-wrong { border-color: var(--crimson); background: var(--crimson-dim); }
    .hub-card-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--border); }
    .hub-sol-details { border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--surface-2); padding: 10px 12px; }
    .hub-sol-details summary { cursor: pointer; font-weight: 600; font-size: 13px; color: var(--sky); user-select: none; }
    .hub-sol-body { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border); }
    .hub-analytics-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .hub-panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px 20px; display: flex; flex-direction: column; gap: 14px; }
    .hub-panel-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
    .hub-panel-head h3 { margin: 0; font-size: 16px; font-weight: 700; color: var(--text-strong); }
    .hub-radar-list { display: flex; flex-direction: column; gap: 12px; }
    .hub-radar-row { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--border); }
    .hub-radar-row-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .hub-radar-title { display: flex; align-items: center; gap: 8px; min-width: 0; font-weight: 600; color: var(--text-strong); font-size: 13px; }
    .hub-radar-title-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .hub-radar-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
    .hub-bar-track { width: 100%; height: 8px; border-radius: 999px; background: var(--surface-3); overflow: hidden; }
    .hub-bar-fill { height: 100%; border-radius: 999px; transition: width 0.25s ease; }
    .hub-bar-low { background: var(--crimson); }
    .hub-bar-mid { background: var(--gold); }
    .hub-bar-good { background: var(--emerald); }
    .hub-bar-accent { background: linear-gradient(90deg, var(--sky), var(--emerald)); }
    .hub-pillar-grid { display: flex; flex-direction: column; gap: 10px; }
    .hub-pillar-row { display: flex; flex-direction: column; gap: 5px; }
    .hub-pillar-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
    .hub-pillar-left { display: flex; align-items: center; gap: 8px; }
    .hub-pillar-right { display: flex; align-items: center; gap: 8px; font-size: 12px; }
    .hub-empty-box { background: var(--surface); border: 1px dashed var(--border-strong); border-radius: var(--radius); padding: 28px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .hub-empty-box h4 { margin: 0; font-size: 16px; color: var(--text-strong); }
    .hub-empty-box p { margin: 0; max-width: 480px; font-size: 13px; color: var(--muted); }
    .hub-table-wrap { overflow-x: auto; }
    .tt-launcher { background: linear-gradient(135deg, rgba(16,185,129,0.11), rgba(56,189,248,0.08) 55%, rgba(244,63,94,0.07)); border: 1px solid var(--border-strong); border-radius: var(--radius); padding: 18px 20px; display: flex; flex-direction: column; gap: 14px; }
    .tt-launcher-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; }
    .tt-launcher-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; }
    .tt-check-label { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text); cursor: pointer; user-select: none; }
    .tt-check-label input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--emerald); cursor: pointer; }
    .tt-level-group { display: inline-flex; gap: 4px; flex-wrap: nowrap; }
    .tt-lvl-btn { border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--muted); font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 999px; cursor: pointer; transition: all 0.14s ease; }
    .tt-lvl-btn:hover { color: var(--text-strong); border-color: var(--text-muted, var(--muted)); }
    .tt-lvl-btn.active-weak { background: var(--crimson-dim); border-color: var(--crimson); color: var(--crimson); }
    .tt-lvl-btn.active-average { background: var(--gold-dim); border-color: var(--gold); color: var(--gold); }
    .tt-lvl-btn.active-mastered { background: var(--emerald-dim); border-color: var(--emerald); color: var(--emerald); }
    .tt-topic-link { background: none; border: none; padding: 0; color: var(--text-strong); font-weight: 600; font-size: 13px; text-align: left; cursor: pointer; }
    .tt-topic-link:hover { color: var(--sky); text-decoration: underline; }
    .tt-priority-chip { font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: var(--crimson-dim); color: var(--crimson); border: 1px solid rgba(244,63,94,0.35); white-space: nowrap; }
    .tt-history-strip { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 8px; border-top: 1px solid var(--border); }
    .tt-history-pill { font-size: 12px; padding: 5px 10px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--border); display: inline-flex; align-items: center; gap: 8px; }
    .md-runner { display: flex; flex-direction: column; gap: 16px; }
    .md-sticky-bar { position: sticky; top: 8px; z-index: 20; background: var(--surface); border: 1px solid var(--emerald); border-radius: var(--radius); padding: 12px 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); }
    .md-timer-val { font-size: 20px; font-weight: 800; color: var(--emerald); }
    .md-timer-val.urgent { color: var(--crimson); }
    .md-q-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; }
    .md-q-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .md-score-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--border); }
    .md-score-inp { width: 76px; text-align: center; }
    @media (max-width: 960px) {
      .hub-kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .hub-analytics-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
      .hub-kpi-strip { grid-template-columns: 1fr; }
      .hub-mcq-opts { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
}

export function renderStudyHubView(container, state, callbacks = {}) {
  ensureHubStyles();
  stopMixedDrillTimer();

  const now = Date.now();
  const subtab = ['tracker', 'mistakes', 'radar'].includes(state?.hubSubtab) ? state.hubSubtab : 'tracker';
  const filter = state?.hubFilter || 'due';
  const search = String(state?.hubSearch || '');
  const searchLower = search.trim().toLowerCase();

  const allMistakes = collectMistakeItems(state, now);
  const dueCount = allMistakes.filter((it) => it.isDue).length;
  const quantMistakesCount = allMistakes.filter((it) => it.domain === 'quant').length;
  const physMistakesCount = allMistakes.filter((it) => it.domain === 'physics').length;
  const flaggedCount = allMistakes.filter((it) => it.flagged).length;

  const enabledQuantMods = ALL_MODULES.filter((m) => isPillarEnabled(state, m.pillar));
  const physEnabled = isPillarEnabled(state, 'physics');
  const quantDone = enabledQuantMods.filter((m) => Boolean(state?.completedModules?.[m.id])).length;
  const quantTotal = enabledQuantMods.length;
  const physDone = physEnabled ? ALL_PHYSICS_MODULES.filter((m) => Boolean(state?.physicsCompleted?.[m.id])).length : 0;
  const physTotal = physEnabled ? ALL_PHYSICS_MODULES.length : 0;
  const overallPct = quantTotal + physTotal > 0 ? Math.round(((quantDone + physDone) / (quantTotal + physTotal)) * 100) : 0;
  const progressSubHtml =
    quantTotal > 0 && physTotal > 0
      ? `Math &amp; Quant <strong class="mono">${quantDone}/${quantTotal}</strong> · Physics <strong class="mono">${physDone}/${physTotal}</strong>`
      : physTotal > 0
        ? `H2 Physics <strong class="mono">${physDone}/${physTotal}</strong> modules`
        : `<strong class="mono">${quantDone}/${quantTotal}</strong> modules completed`;

  const enabledTrackable = ALL_TRACKABLE_TOPICS.filter((t) => isPillarEnabled(state, t.pillar));
  const trackablePool = enabledTrackable.length > 0 ? enabledTrackable : ALL_TRACKABLE_TOPICS;
  const learntCount = trackablePool.filter((t) => Boolean(state?.topicStatus?.[t.id]?.learnt)).length;
  const weakCount = trackablePool.filter((t) => state?.topicStatus?.[t.id]?.level === 'weak').length;
  const mixedCount = (state?.mixedDrillHistory || []).length;

  const analytics = computeAnalytics(state);
  const gradedCount = analytics.gradedPapers.length;
  const avgScoreText = analytics.avgPaperPct !== null ? `${analytics.avgPaperPct}% avg` : 'No papers graded yet';

  container.innerHTML = `
    <div class="hub-shell">
      <div class="hub-hero">
        <div>
          <div class="hub-hero-kicker">TOPIC TRACKER · TIMED MIXED DRILLS (20M / 40M / 1H) · SPACED REPETITION · WEAKNESS RADAR</div>
          <h1 class="hub-hero-title">🎯 Review &amp; Radar</h1>
          <p class="hub-hero-sub">Track which topics you've learnt, tested, or feel weak on — launch adaptive 20-min, 40-min, or 1-hour Mixed Drills built to top-JC paper standards, clear your Mistake Bank, and monitor your Weakness Radar.</p>
        </div>
      </div>

      <div class="hub-kpi-strip">
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Topics Learnt &amp; Weak</span>
          <span class="hub-kpi-val mono">${learntCount}/${trackablePool.length}</span>
          <span class="hub-kpi-sub">${weakCount} marked Weak · ${mixedCount} Mixed Drill${mixedCount === 1 ? '' : 's'} done</span>
        </div>
        <div class="hub-kpi-card ${dueCount > 0 ? 'kpi-due' : 'kpi-clear'}">
          <span class="hub-kpi-label">Due for Review Today</span>
          <span class="hub-kpi-val mono ${dueCount > 0 ? 'neg' : 'pos'}">${dueCount}</span>
          <span class="hub-kpi-sub">${dueCount > 0 ? 'Ready for spaced-repetition recall' : 'All caught up for today!'}</span>
        </div>
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Overall Curriculum Progress</span>
          <span class="hub-kpi-val mono">${overallPct}%</span>
          <span class="hub-kpi-sub">${progressSubHtml}</span>
        </div>
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Graded Exams &amp; Avg Score</span>
          <span class="hub-kpi-val mono">${gradedCount} ${gradedCount === 1 ? 'Paper' : 'Papers'}</span>
          <span class="hub-kpi-sub">${escapeHtml(avgScoreText)}</span>
        </div>
      </div>

      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${subtab === 'tracker' ? 'active' : ''}" data-hub-sub="tracker" type="button">
            📋 Topic Tracker &amp; Mixed Drills${state?.activeMixedDrill ? ' (Live)' : ''}
          </button>
          <button class="subtab ${subtab === 'mistakes' ? 'active' : ''}" data-hub-sub="mistakes" type="button">
            🎯 Mistake Bank &amp; SRS (${dueCount > 0 ? `${dueCount} due` : allMistakes.length})
          </button>
          <button class="subtab ${subtab === 'radar' ? 'active' : ''}" data-hub-sub="radar" type="button">
            📊 Weakness Radar &amp; Analytics
          </button>
        </div>
      </div>

      <div id="studyHubBody"></div>
    </div>
  `;

  container.querySelectorAll('[data-hub-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState?.({ hubSubtab: btn.dataset.hubSub });
    });
  });

  const body = container.querySelector('#studyHubBody');
  if (subtab === 'tracker') {
    renderTopicTrackerSubtab(body, state, callbacks);
  } else if (subtab === 'mistakes') {
    renderMistakeBankSubtab(body, allMistakes, {
      state,
      filter,
      search,
      searchLower,
      dueCount,
      quantMistakesCount,
      physMistakesCount,
      flaggedCount
    }, callbacks);
  } else {
    renderWeaknessRadarSubtab(body, analytics, callbacks);
  }

  renderMathInElementSafe(container);
}

function renderMistakeBankSubtab(body, allMistakes, meta, callbacks) {
  const { state, filter: rawFilter, search, searchLower, dueCount, quantMistakesCount, physMistakesCount, flaggedCount } = meta;
  const showPhysPill = isPillarEnabled(state, 'physics');
  const showQuantPill = showPhysPill && ALL_MODULES.some((m) => isPillarEnabled(state, m.pillar));

  const pills = [
    { id: 'due', label: `Due Now (${dueCount})` },
    { id: 'all', label: `All Mistakes (${allMistakes.length})` },
    ...(showQuantPill ? [{ id: 'quant', label: `Math & Quant (${quantMistakesCount})` }] : []),
    ...(showPhysPill ? [{ id: 'physics', label: `H2 Physics (${physMistakesCount})` }] : []),
    { id: 'flagged', label: `Manually Flagged (${flaggedCount})` }
  ];
  const filter = pills.some((p) => p.id === rawFilter) ? rawFilter : 'due';

  const filtered = allMistakes.filter((item) => {
    if (filter === 'due' && !item.isDue) return false;
    if (filter === 'quant' && item.domain !== 'quant') return false;
    if (filter === 'physics' && item.domain !== 'physics') return false;
    if (filter === 'flagged' && !item.flagged) return false;
    if (searchLower) {
      const hay = `${item.sourceBadge} ${item.sourceTitle} ${item.topic} ${item.prompt}`.toLowerCase();
      if (!hay.includes(searchLower)) return false;
    }
    return true;
  });

  const itemByKey = new Map(filtered.map((it) => [it.key, it]));

  body.innerHTML = `
    <div class="hub-toolbar">
      <div class="hub-filter-pills">
        ${pills
          .map(
            (p) =>
              `<button class="pill ${filter === p.id ? 'active' : ''}" data-hub-filter="${p.id}" type="button">${escapeHtml(p.label)}</button>`
          )
          .join('')}
      </div>
      <input
        type="search"
        id="hubMistakeSearch"
        class="input-dark hub-search-input"
        placeholder="Filter by code, topic, keyword..."
        value="${escapeHtml(search)}"
      />
    </div>

    ${
      filtered.length === 0
        ? renderEmptyMistakeState(filter, allMistakes.length, searchLower)
        : `<div class="hub-mistake-list">
            ${filtered.map((item) => renderMistakeCardHtml(item)).join('')}
          </div>`
    }
  `;

  body.querySelectorAll('[data-hub-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState?.({ hubFilter: btn.dataset.hubFilter });
    });
  });

  const searchInp = body.querySelector('#hubMistakeSearch');
  if (searchInp) {
    searchInp.addEventListener('input', (e) => {
      callbacks.updateState?.({ hubSearch: e.target.value }, { preserveFocusId: 'hubMistakeSearch' });
    });
  }

  body.querySelector('#btnHubShowAllMistakes')?.addEventListener('click', () => {
    callbacks.updateState?.({ hubFilter: 'all', hubSearch: '' });
  });

  body.querySelectorAll('[data-hub-scratchpad]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = itemByKey.get(btn.dataset.hubScratchpad);
      if (!item) return;
      callbacks.openScratchpadFor?.({
        key: item.scratchpadKey,
        title: item.scratchpadTitle,
        prompt: item.prompt,
        diagramSvg: item.diagramSvg || '',
        attachMode: true
      });
    });
  });

  body.querySelectorAll('[data-hub-advance]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.advanceReviewItem?.(btn.dataset.hubAdvance);
    });
  });

  body.querySelectorAll('[data-hub-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.resetReviewItem?.(btn.dataset.hubReset);
    });
  });

  body.querySelectorAll('[data-hub-unflag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.toggleReviewFlag?.(btn.dataset.hubUnflag);
    });
  });

  body.querySelectorAll('[data-hub-open-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = itemByKey.get(btn.dataset.hubOpenSrc);
      if (!item?.jumpTarget) return;
      callbacks.jumpToTopicOrExam?.(item.jumpTarget);
    });
  });
}

function renderEmptyMistakeState(filter, totalCount, searchLower) {
  if (searchLower) {
    return `
      <div class="hub-empty-box">
        <h4>No matching items found</h4>
        <p>Try clearing your search filter to see your Mistake Bank items.</p>
        <button class="btn btn-sm btn-outline" id="btnHubShowAllMistakes" type="button">Reset Filter</button>
      </div>
    `;
  }
  if (filter === 'due' && totalCount > 0) {
    return `
      <div class="hub-empty-box">
        <h4>🎉 All due reviews completed!</h4>
        <p>You have <strong>${totalCount}</strong> tracked item${totalCount === 1 ? '' : 's'} scheduled for future spaced-repetition intervals.</p>
        <button class="btn btn-sm btn-primary" id="btnHubShowAllMistakes" type="button">View All ${totalCount} Mistake Bank Items</button>
      </div>
    `;
  }
  return `
    <div class="hub-empty-box">
      <h4>Your Mistake Bank is clean</h4>
      <p>Grade any question below <strong>70%</strong> in Final Exams or H2 Physics Tests, submit a Paper 1 MCQ with missed items, or click <strong>🚩 Flag for Review</strong> on any question to populate your spaced-repetition queue.</p>
    </div>
  `;
}

function renderMistakeCardHtml(item) {
  const safeKey = escapeHtml(item.key);
  const pillarTagClass = PILLAR_TAG_MAP[item.pillar] || 'pillar-math';
  const pillarLabel = PILLAR_LABEL_MAP[item.pillar] || item.pillar;
  const scoreCls = item.scorePct !== null ? pctTone(item.scorePct) : 'mid';

  const mcqHtml =
    item.mcqOptions && item.mcqOptions.length
      ? `<div class="hub-mcq-opts">
          ${item.mcqOptions
            .map((opt, idx) => {
              const isPickedWrong = item.pickedIdx === idx && idx !== item.answerIdx;
              return `<div class="hub-mcq-opt ${isPickedWrong ? 'picked-wrong' : ''}">
                <strong class="mono">(${MCQ_LETTERS[idx] || idx})</strong> ${formatRichText(opt)}
              </div>`;
            })
            .join('')}
        </div>`
      : '';

  return `
    <article class="drill-card hub-mistake-card">
      <div class="hub-card-top">
        <div class="hub-card-badges">
          <span class="hub-source-badge mono">${escapeHtml(item.sourceBadge)}</span>
          <span class="pillar-tag ${pillarTagClass}">${escapeHtml(pillarLabel)}</span>
          <span class="score-pill ${scoreCls} mono">${escapeHtml(item.scoreLabel)}</span>
          ${item.flagged ? `<span class="hub-flag-chip">🚩 Flagged</span>` : ''}
        </div>
        <div class="hub-card-badges">
          <span class="score-pill ${item.srsBadge.cls} mono">${escapeHtml(item.srsBadge.text)}</span>
          <button class="btn btn-xs btn-ghost" data-hub-open-src="${safeKey}" type="button" title="Jump to original paper or drill">Open ↗</button>
        </div>
      </div>

      ${item.topic ? `<div class="hub-topic-line">${escapeHtml(item.topic)}</div>` : ''}

      <div class="lesson-prose">${formatRichText(item.prompt)}</div>
      ${item.diagramSvg ? `<div class="exam-q-diagram">${item.diagramSvg}</div>` : ''}
      ${mcqHtml}

      ${
        item.solution || item.rubric
          ? `<details class="hub-sol-details">
              <summary>📘 Show Solution${item.rubric ? ' &amp; Marking Rubric' : ''}</summary>
              <div class="hub-sol-body lesson-prose">
                ${item.rubric ? `<div style="margin-bottom:10px"><strong>Marking Rubric:</strong> ${formatRichText(item.rubric)}</div>` : ''}
                ${formatRichText(item.solution)}
              </div>
            </details>`
          : ''
      }

      <div class="hub-card-actions">
        <button class="btn btn-sm btn-primary" data-hub-scratchpad="${safeKey}" type="button">✏️ Stylus Scratchpad</button>
        <button class="btn btn-sm btn-success" data-hub-advance="${safeKey}" type="button">✓ Got It Right (Advance SRS)</button>
        <button class="btn btn-sm btn-outline" data-hub-reset="${safeKey}" type="button">↺ Still Shaky (Reset 1d)</button>
        ${
          item.flagged
            ? `<button class="btn btn-sm btn-ghost" data-hub-unflag="${safeKey}" type="button">✕ Remove Flag</button>`
            : ''
        }
      </div>
    </article>
  `;
}

function renderWeaknessRadarSubtab(body, analytics, callbacks) {
  const { weakestTopics, pillarMastery, gradedPapers } = analytics;

  body.innerHTML = `
    <div class="hub-analytics-grid">
      <section class="hub-panel">
        <div class="hub-panel-head">
          <h3>🎯 Top 5 Weakest Topics / Pillars</h3>
          <span class="muted" style="font-size:12px">Lowest average % across graded Qs</span>
        </div>
        ${
          weakestTopics.length === 0
            ? `<div class="hub-empty-box">
                <h4>No graded topics yet</h4>
                <p>Score questions in Final Exams or H2 Physics Tests (or submit a Paper 1 MCQ) to activate your Weakness Radar.</p>
              </div>`
            : `<div class="hub-radar-list">
                ${weakestTopics
                  .map((t, idx) => {
                    const tone = pctTone(t.avgPct);
                    const tagCls = PILLAR_TAG_MAP[t.pillar] || 'pillar-math';
                    const pLabel = PILLAR_LABEL_MAP[t.pillar] || t.pillar;
                    return `
                      <div class="hub-radar-row">
                        <div class="hub-radar-row-head">
                          <div class="hub-radar-title">
                            <span class="pillar-tag ${tagCls}">${escapeHtml(pLabel)}</span>
                            <span class="hub-radar-title-text" title="${escapeHtml(t.topicLabel)}">${escapeHtml(t.topicLabel)}</span>
                          </div>
                          <div class="hub-radar-right">
                            <span class="score-pill ${tone} mono">${t.avgPct}%</span>
                            <button class="btn btn-xs btn-outline" data-hub-weak-jump="${idx}" type="button">Study / Practice →</button>
                          </div>
                        </div>
                        <div class="hub-bar-track">
                          <div class="hub-bar-fill hub-bar-${tone}" style="width:${Math.max(4, Math.min(100, t.avgPct))}%"></div>
                        </div>
                        <div class="muted mono" style="font-size:11px">${t.earned}/${t.possible} marks across ${t.qCount} graded ${t.qCount === 1 ? 'question' : 'questions'}</div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
        }
      </section>

      <section class="hub-panel">
        <div class="hub-panel-head">
          <h3>🧭 Pillar Mastery Overview</h3>
          <span class="muted" style="font-size:12px">${pillarMastery.length} Active ${pillarMastery.length === 1 ? 'Track' : 'Tracks'}</span>
        </div>
        <div class="hub-pillar-grid">
          ${pillarMastery
            .map((p) => {
              const barTone = p.examAvgPct !== null ? `hub-bar-${pctTone(p.examAvgPct)}` : 'hub-bar-accent';
              return `
                <div class="hub-pillar-row">
                  <div class="hub-pillar-head">
                    <div class="hub-pillar-left">
                      <span class="pillar-tag ${p.tagClass}">${escapeHtml(p.label)}</span>
                      <span class="mono muted" style="font-size:12px">${p.completed}/${p.total} modules (${p.completionPct}%)</span>
                    </div>
                    <div class="hub-pillar-right">
                      ${
                        p.examAvgPct !== null
                          ? `<span class="score-pill ${pctTone(p.examAvgPct)} mono">Exam ${p.examAvgPct}%</span>`
                          : `<span class="muted" style="font-size:11px">No exam graded</span>`
                      }
                      <button class="btn btn-xs btn-ghost" data-hub-pillar-jump="${p.id}" type="button">Go →</button>
                    </div>
                  </div>
                  <div class="hub-bar-track">
                    <div class="hub-bar-fill ${barTone}" style="width:${Math.max(p.completionPct > 0 ? 4 : 0, p.completionPct)}%"></div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>
    </div>

    <section class="hub-panel">
      <div class="hub-panel-head">
        <h3>📝 Recent Graded Papers (${gradedPapers.length})</h3>
        <span class="muted" style="font-size:12px">${escapeHtml(pillarMastery.map((p) => p.label).join(' · '))}</span>
      </div>
      ${
        gradedPapers.length === 0
          ? `<div class="hub-empty-box">
              <h4>No graded papers recorded yet</h4>
              <p>Attempt and score any paper in Final Exams or H2 Physics Tests &amp; Papers to track your scores here.</p>
            </div>`
          : `<div class="hub-table-wrap">
              <table class="phys-sym-table">
                <thead>
                  <tr>
                    <th>Paper</th>
                    <th>Track</th>
                    <th>Progress</th>
                    <th>Score</th>
                    <th>%</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${gradedPapers
                    .map((p, idx) => {
                      const tone = pctTone(p.pct);
                      const tagCls = PILLAR_TAG_MAP[p.pillar] || 'pillar-math';
                      const pLabel = PILLAR_LABEL_MAP[p.pillar] || p.pillar;
                      return `
                        <tr>
                          <td>
                            <strong class="mono">${escapeHtml(p.code)}</strong>
                            <div class="muted" style="font-size:12px">${escapeHtml(p.title)}</div>
                          </td>
                          <td><span class="pillar-tag ${tagCls}">${escapeHtml(pLabel)}</span></td>
                          <td class="mono">${p.gradedCount}/${p.totalCount} Qs</td>
                          <td class="mono">${p.score} / ${p.denom}</td>
                          <td><span class="score-pill ${tone} mono">${p.pct}%</span></td>
                          <td><button class="btn btn-xs btn-outline" data-hub-paper-jump="${idx}" type="button">Open Paper</button></td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    </section>
  `;

  body.querySelectorAll('[data-hub-weak-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = weakestTopics[Number(btn.dataset.hubWeakJump)];
      if (t?.jumpTarget) callbacks.jumpToTopicOrExam?.(t.jumpTarget);
    });
  });

  body.querySelectorAll('[data-hub-pillar-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.jumpToTopicOrExam?.({ type: 'pillar', pillar: btn.dataset.hubPillarJump });
    });
  });

  body.querySelectorAll('[data-hub-paper-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = gradedPapers[Number(btn.dataset.hubPaperJump)];
      if (p?.jumpTarget) callbacks.jumpToTopicOrExam?.(p.jumpTarget);
    });
  });
}

function renderTopicTrackerSubtab(body, state, callbacks) {
  const activeDrill = state?.activeMixedDrill;
  if (activeDrill) {
    renderActiveMixedDrill(body, activeDrill, state, callbacks);
    return;
  }

  const topicMap = computeTopicAnalytics(state);
  const enabledTopics = ALL_TRACKABLE_TOPICS.filter((t) => isPillarEnabled(state, t.pillar));
  const allRows = (enabledTopics.length > 0 ? enabledTopics : ALL_TRACKABLE_TOPICS).map((t) => topicMap.get(t.id));

  const trackFilter = state?.trackerFilter && state.trackerFilter !== 'all' && isPillarEnabled(state, state.trackerFilter) ? state.trackerFilter : 'all';
  const statusFilter = state?.trackerStatusFilter || 'all';
  const search = String(state?.trackerSearch || '');
  const searchLower = search.trim().toLowerCase();
  const hasPhysEnabled = isPillarEnabled(state, 'physics');
  const hasMathEnabled = ALL_MODULES.some((m) => isPillarEnabled(state, m.pillar));
  const visibleScopes = DRILL_SCOPE_OPTIONS.filter((opt) => {
    if (opt.id === 'all') return true;
    if (opt.id === 'quant') return hasPhysEnabled && hasMathEnabled;
    return isPillarEnabled(state, opt.id);
  });
  const drillScope = visibleScopes.some((o) => o.id === state?.drillScope) ? state.drillScope : 'all';
  const drillOnlyLearnt = state?.drillOnlyLearnt !== false;
  const activePreset = getDrillPreset(state?.drillDurationMin || 20);

  const learntCount = allRows.filter((r) => r.status.learnt).length;
  const testedCount = allRows.filter((r) => r.status.tested).length;
  const weakCount = allRows.filter((r) => r.status.level === 'weak').length;
  const avgCount = allRows.filter((r) => r.status.level === 'average').length;
  const masteredCount = allRows.filter((r) => r.status.level === 'mastered').length;

  const filtered = allRows.filter((r) => {
    if (trackFilter !== 'all' && r.pillar !== trackFilter) return false;
    if (statusFilter === 'learnt' && !r.status.learnt) return false;
    if (statusFilter === 'unlearnt' && r.status.learnt) return false;
    if (statusFilter === 'tested' && !r.status.tested) return false;
    if (statusFilter === 'weak' && r.status.level !== 'weak') return false;
    if (statusFilter === 'average' && r.status.level !== 'average') return false;
    if (statusFilter === 'mastered' && r.status.level !== 'mastered') return false;
    if (searchLower) {
      const hay = `${r.code} ${r.title} ${PILLAR_LABEL_MAP[r.pillar] || ''}`.toLowerCase();
      if (!hay.includes(searchLower)) return false;
    }
    return true;
  });

  const recentDrills = (state?.mixedDrillHistory || []).slice(-5).reverse();

  body.innerHTML = `
    <section class="tt-launcher">
      <div class="tt-launcher-top">
        <div>
          <div class="hub-hero-kicker">ADAPTIVE TIMED PRACTICE · ${activePreset.topicCount} TOPICS · ~${activePreset.targetMarks} MARKS · PAPER-GRADE ARC</div>
          <h2 style="margin:0;font-size:19px;font-weight:800;color:var(--text-strong)">🎲 Timed Mixed Drill Generator</h2>
          <p class="muted" style="margin:4px 0 0;font-size:13px;max-width:680px">
            Pick <strong>20 min (2 topics)</strong>, <strong>40 min (3 topics)</strong>, or <strong>1 hour (4 topics)</strong> of unseen questions ordered from warm-up to multi-stage capstone (A-Level Math draws exclusively from a <strong>dedicated hidden drill bank</strong> with zero overlap with Final Exams). Prioritizes <strong>Weak</strong> topics and lower <strong>Mixed Drill / PQ</strong> scores.
          </p>
        </div>
        <button class="btn btn-primary" id="btnStartMixedDrill" type="button" style="font-size:14px;padding:10px 18px;font-weight:700">
          🎲 Start ${escapeHtml(activePreset.shortLabel)}
        </button>
      </div>

      <div class="tt-duration-row" role="group" aria-label="Drill duration">
        ${DRILL_DURATION_PRESETS.map((p) => {
          const isSel = p.durationMin === activePreset.durationMin;
          return `<button class="tt-dur-btn ${isSel ? 'active' : ''}" data-drill-dur="${p.durationMin}" type="button">
            <span class="tt-dur-time mono">${escapeHtml(p.label)}</span>
            <span class="tt-dur-meta">${escapeHtml(p.desc)}</span>
          </button>`;
        }).join('')}
      </div>

      <div class="tt-launcher-controls">
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--text)">
          <span>Track:</span>
          <select id="selDrillScope" class="input-dark" style="width:auto;min-width:210px">
            ${visibleScopes.map(
              (opt) => `<option value="${opt.id}" ${drillScope === opt.id ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`
            ).join('')}
          </select>
        </label>
        <label class="tt-check-label">
          <input type="checkbox" id="chkDrillOnlyLearnt" ${drillOnlyLearnt ? 'checked' : ''} />
          <span>Only pick from topics checked as <strong>Learnt</strong></span>
        </label>
        <div class="muted mono" style="font-size:12px;margin-left:auto">
          Learnt: <strong>${learntCount}</strong> · Tested: <strong>${testedCount}</strong> · Weak: <strong class="neg">${weakCount}</strong> · Avg: <strong>${avgCount}</strong> · Mastered: <strong class="pos">${masteredCount}</strong>
        </div>
      </div>

      ${
        recentDrills.length > 0
          ? `<div class="tt-history-strip">
              <span class="muted" style="font-size:12px;font-weight:700;align-self:center">Recent Drills:</span>
              ${recentDrills
                .map((d) => {
                  const pct = d.totalMarks > 0 ? Math.round((d.scoredMarks / d.totalMarks) * 100) : 0;
                  const durBadge = d.durationMin === 60 ? '1h' : `${d.durationMin || 20}m`;
                  const tCodes = (d.topics || []).map((t) => t.code).filter(Boolean).join(' + ') || `${(d.topics || []).length || 2} Topics`;
                  const dt = new Date(d.finishedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
                  return `<span class="tt-history-pill">
                    <span class="muted mono" style="font-size:11px;font-weight:700">${escapeHtml(durBadge)}</span>
                    <span class="mono" style="font-weight:700">${escapeHtml(tCodes)}</span>
                    <span class="score-pill ${pctTone(pct)} mono">${d.scoredMarks}/${d.totalMarks} (${pct}%)</span>
                    <span class="muted" style="font-size:11px">${escapeHtml(dt)}</span>
                  </span>`;
                })
                .join('')}
            </div>`
          : ''
      }
    </section>

    <section class="hub-panel">
      <div class="hub-panel-head">
        <h3>📋 Topic Mastery &amp; Tested Checklist (${filtered.length}/${allRows.length})</h3>
        <span class="muted" style="font-size:12px">Check off Learnt &amp; Tested, and rate Weak / Average / Mastered</span>
      </div>

      <div class="hub-toolbar">
        <div class="hub-filter-pills">
          ${TRACKER_PILLARS.filter((p) => p.id === 'all' || isPillarEnabled(state, p.id)).map((p) => {
            return `<button class="pill ${trackFilter === p.id ? 'active' : ''}" data-tt-pillar="${p.id}" type="button">${escapeHtml(p.label)}</button>`;
          }).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <select id="selTrackerStatus" class="input-dark" style="width:auto">
            <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All Statuses</option>
            <option value="learnt" ${statusFilter === 'learnt' ? 'selected' : ''}>Learnt Only</option>
            <option value="unlearnt" ${statusFilter === 'unlearnt' ? 'selected' : ''}>Not Learnt</option>
            <option value="tested" ${statusFilter === 'tested' ? 'selected' : ''}>Tested Only</option>
            <option value="weak" ${statusFilter === 'weak' ? 'selected' : ''}>Weak Only</option>
            <option value="average" ${statusFilter === 'average' ? 'selected' : ''}>Average Only</option>
            <option value="mastered" ${statusFilter === 'mastered' ? 'selected' : ''}>Mastered Only</option>
          </select>
          <input
            type="search"
            id="ttSearchInput"
            class="input-dark hub-search-input"
            placeholder="Filter topics..."
            value="${escapeHtml(search)}"
          />
        </div>
      </div>

      ${
        filtered.length === 0
          ? `<div class="hub-empty-box">
              <h4>No topics match this filter</h4>
              <p>Try switching the track or status filter above.</p>
            </div>`
          : `<div class="hub-table-wrap">
              <table class="phys-sym-table">
                <thead>
                  <tr>
                    <th>Topic</th>
                    <th style="text-align:center">Learnt</th>
                    <th style="text-align:center">Tested</th>
                    <th>Self-Rating</th>
                    <th>Drill / PQ Stats</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((r) => {
                      const safeId = escapeHtml(r.id);
                      const tagCls = PILLAR_TAG_MAP[r.pillar] || 'pillar-math';
                      const pLabel = PILLAR_LABEL_MAP[r.pillar] || r.pillar;
                      const isHighPriority = r.priority >= 45;
                      return `
                        <tr>
                          <td>
                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                              <span class="pillar-tag ${tagCls}">${escapeHtml(pLabel)}</span>
                              <button class="tt-topic-link" data-tt-open="${safeId}" type="button" title="Open lesson">
                                <span class="mono">${escapeHtml(r.code)}</span> · ${escapeHtml(r.title)}
                              </button>
                            </div>
                          </td>
                          <td style="text-align:center">
                            <input type="checkbox" data-tt-learnt="${safeId}" ${r.status.learnt ? 'checked' : ''} aria-label="Learnt ${escapeHtml(r.title)}" style="width:17px;height:17px;accent-color:var(--emerald);cursor:pointer" />
                          </td>
                          <td style="text-align:center">
                            <input type="checkbox" data-tt-tested="${safeId}" ${r.status.tested ? 'checked' : ''} aria-label="Tested ${escapeHtml(r.title)}" style="width:17px;height:17px;accent-color:var(--sky);cursor:pointer" />
                          </td>
                          <td>
                            <div class="tt-level-group">
                              <button class="tt-lvl-btn ${r.status.level === 'weak' ? 'active-weak' : ''}" data-tt-lvl="${safeId}" data-lvl="weak" type="button">Weak</button>
                              <button class="tt-lvl-btn ${r.status.level === 'average' ? 'active-average' : ''}" data-tt-lvl="${safeId}" data-lvl="average" type="button">Average</button>
                              <button class="tt-lvl-btn ${r.status.level === 'mastered' ? 'active-mastered' : ''}" data-tt-lvl="${safeId}" data-lvl="mastered" type="button">Mastered</button>
                            </div>
                          </td>
                          <td>
                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                              ${
                                r.mixedDrillAvg !== null
                                  ? `<span class="score-pill ${pctTone(r.mixedDrillAvg)} mono" title="Average in Mixed Drills">Drill ${r.mixedDrillAvg}%</span>`
                                  : ''
                              }
                              ${
                                r.pqAvg !== null
                                  ? `<span class="score-pill ${pctTone(r.pqAvg)} mono" title="Average in PQs &amp; Exams">PQ ${r.pqAvg}%</span>`
                                  : ''
                              }
                              ${
                                isHighPriority
                                  ? `<span class="tt-priority-chip" title="${escapeHtml(r.reasons.join(' · ') || 'High Drill Priority')}">🔥 Priority</span>`
                                  : r.mixedDrillAvg === null && r.pqAvg === null
                                    ? `<span class="muted" style="font-size:11px">—</span>`
                                    : ''
                              }
                            </div>
                          </td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    </section>
  `;

  body.querySelectorAll('[data-drill-dur]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState?.({ drillDurationMin: Number(btn.dataset.drillDur) || 20 });
    });
  });
  body.querySelector('#selDrillScope')?.addEventListener('change', (e) => {
    callbacks.updateState?.({ drillScope: e.target.value }, { skipRerender: true });
  });
  body.querySelector('#chkDrillOnlyLearnt')?.addEventListener('change', (e) => {
    callbacks.updateState?.({ drillOnlyLearnt: e.target.checked }, { skipRerender: true });
  });
  body.querySelector('#btnStartMixedDrill')?.addEventListener('click', () => {
    const scope = body.querySelector('#selDrillScope')?.value || state?.drillScope || 'all';
    const onlyLearnt = body.querySelector('#chkDrillOnlyLearnt')?.checked ?? true;
    const durationMin = Number(state?.drillDurationMin) || 20;
    const drill = generateMixedDrill(state, { subjectFilter: scope, onlyLearnt, durationMin });
    if (drill.error) {
      callbacks.showToast?.(drill.error, 'error');
      return;
    }
    if (drill.fallbackNote) {
      callbacks.showToast?.(drill.fallbackNote, 'info');
    }
    callbacks.startMixedDrill?.(drill);
  });

  body.querySelectorAll('[data-tt-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState?.({ trackerFilter: btn.dataset.ttPillar });
    });
  });
  body.querySelector('#selTrackerStatus')?.addEventListener('change', (e) => {
    callbacks.updateState?.({ trackerStatusFilter: e.target.value });
  });
  body.querySelector('#ttSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState?.({ trackerSearch: e.target.value }, { preserveFocusId: 'ttSearchInput' });
  });

  body.querySelectorAll('[data-tt-learnt]').forEach((chk) => {
    chk.addEventListener('change', () => {
      callbacks.setTopicStatus?.(chk.dataset.ttLearnt, { learnt: chk.checked });
    });
  });
  body.querySelectorAll('[data-tt-tested]').forEach((chk) => {
    chk.addEventListener('change', () => {
      callbacks.setTopicStatus?.(chk.dataset.ttTested, { tested: chk.checked });
    });
  });
  body.querySelectorAll('[data-tt-lvl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.ttLvl;
      const lvl = btn.dataset.lvl;
      const cur = state?.topicStatus?.[tid]?.level || '';
      callbacks.setTopicStatus?.(tid, { level: cur === lvl ? '' : lvl });
    });
  });
  body.querySelectorAll('[data-tt-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = topicMap.get(btn.dataset.ttOpen);
      if (t?.jumpTarget) callbacks.jumpToTopicOrExam?.(t.jumpTarget);
    });
  });
}

function renderActiveMixedDrill(body, drill, state, callbacks) {
  const questions = drill.questions || [];
  let gradedCount = 0;
  let earnedSum = 0;
  let gradedPossible = 0;

  for (const q of questions) {
    const sc = getValidScore(drill.scores?.[q.num], q.marks, Boolean(q.answerOnly));
    if (sc !== null) {
      gradedCount += 1;
      earnedSum += sc;
      gradedPossible += q.marks;
    }
  }
  earnedSum = Math.round(earnedSum * 100) / 100;
  const allRevealed = questions.length > 0 && questions.every((q) => Boolean(drill.revealed?.[q.num]));
  const strictBlocked = Boolean(drill.strictMode) && drill.timerSec > 0;
  const scoreSummary =
    gradedCount === 0
      ? `0 / ${drill.totalMarks}m · Ungraded`
      : gradedCount < questions.length
        ? `${earnedSum} / ${gradedPossible}m marked · ${gradedCount}/${questions.length} graded`
        : `${earnedSum} / ${drill.totalMarks}m (${Math.round((earnedSum / drill.totalMarks) * 100)}%)`;

  const drillDurationMin = Number(drill.durationMin) || Math.max(20, Math.round((Number(drill.durationSec) || 1200) / 60));
  const drillLabel = drill.durationLabel || getDrillPreset(drillDurationMin).shortLabel;
  const topicCount = (drill.topics || []).length || 2;
  if (!drill.qTimeSec || typeof drill.qTimeSec !== 'object') drill.qTimeSec = {};
  if (!drill.activeQNum || !questions.some((q) => q.num === Number(drill.activeQNum))) {
    drill.activeQNum = questions[0]?.num ?? 1;
  }
  const drillTargetMpm = drill.totalMarks > 0 ? drillDurationMin / drill.totalMarks : 1.8;
  const drillPaceTone = (sec, marks) => {
    if (!sec || !marks) return '';
    const mpm = (sec / 60) / marks;
    if (mpm <= drillTargetMpm * 1.05) return 'good';
    if (mpm <= drillTargetMpm * 1.32) return 'mid';
    return 'low';
  };

  body.innerHTML = `
    <div class="md-runner">
      <div class="md-sticky-bar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--emerald)">🎲 ${escapeHtml(drillLabel)} · ${topicCount} Topics · ${drill.totalMarks} Marks</div>
            <div class="muted" style="font-size:12px">
              ${
                allRevealed
                  ? `Topics: <strong>${escapeHtml((drill.topics || []).map((t) => `${t.code} ${t.title}`).join('  +  '))}</strong>`
                  : 'Topics hidden during drill to prevent spoilers — revealed when you open solutions.'
              }
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="md-timer-val mono ${drill.timerSec <= 180 ? 'urgent' : ''}" id="mdTimerDisplay">${formatTimerClock(drill.timerSec)}</span>
          <button class="btn btn-xs btn-primary" id="btnMdOpenStylusBooklet" type="button" title="Open full-screen Stylus Booklet with Q1–Q${questions.length} tabs and live per-question timer">✏️ Stylus Booklet (Q1–Q${questions.length})</button>
          <button class="btn btn-xs btn-outline" id="btnMdToggleTimer" type="button">${drill.timerRunning ? '⏸ Pause' : '▶ Resume'}</button>
          <button class="btn btn-xs ${drill.strictMode ? 'btn-danger' : 'btn-outline'}" id="btnMdStrictMode" type="button" title="Lock Hints &amp; Solutions until timer ends or you turn Strict Mode off">
            ${drill.strictMode ? '🔒 Strict ON' : '🔓 Strict Mode'}
          </button>
          <span class="score-pill ${gradedCount > 0 ? pctTone(Math.round((earnedSum / Math.max(1, gradedPossible)) * 100)) : 'mid'} mono" id="mdScoreSummary">${escapeHtml(scoreSummary)}</span>
          <button class="btn btn-sm btn-success" id="btnMdFinishSave" type="button" ${drill.saved ? 'disabled' : ''}>
            ${drill.saved ? '✓ Saved to History' : '✓ Finish & Save Drill'}
          </button>
          <button class="btn btn-xs btn-outline" id="btnMdReroll" type="button">🎲 New Roll</button>
          <button class="btn btn-xs btn-ghost" id="btnMdExit" type="button">✕ Exit</button>
        </div>
      </div>

      ${
        drill.fallbackNote
          ? `<div class="callout-tip" style="margin:0">${escapeHtml(drill.fallbackNote)}</div>`
          : ''
      }

      ${questions
        .map((q) => {
          const isRev = Boolean(drill.revealed?.[q.num]);
          const ansVal = drill.answers?.[q.num] || '';
          const scVal = drill.scores?.[q.num] ?? '';
          const hw = state?.handwrittenAnswers?.[q.scratchpadKey];
          const hintKey = `md:${drill.id}:q${q.num}`;
          const hintLevel = normalizeHintLevel(state?.shownHints?.[hintKey]);
          const hintsArr = hintLevel > 0
            ? getMultiLevelHints({ prompt: q.prompt, solution: q.solution, topic: q.topicTitle, isPhysics: q.isPhysics })
            : [];
          const checkpoints = isRev
            ? buildMarkingCheckpoints({
                prompt: q.prompt,
                solution: q.solution,
                totalMarks: q.marks,
                answerOnly: q.answerOnly,
                isPhysics: q.isPhysics
              })
            : [];

          return `
            <article class="md-q-card">
              <div class="md-q-head">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <span class="hub-source-badge mono">Question ${q.num}</span>
                  <span class="score-pill mid mono">[${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}]</span>
                  ${(() => {
                    const qSec = Number(drill.qTimeSec?.[q.num]) || 0;
                    const qMpm = qSec > 0 ? ((qSec / 60) / q.marks).toFixed(2) : null;
                    return qSec > 0
                      ? `<span class="dp-q-time-pill mono ${drillPaceTone(qSec, q.marks)}" style="padding:2px 8px;font-size:11px" data-md-qtime="${q.num}">⏱ ${formatTimerClock(qSec)} · ${qMpm} min/m</span>`
                      : '';
                  })()}
                  ${
                    isRev
                      ? `<span class="pillar-tag ${PILLAR_TAG_MAP[q.pillar] || 'pillar-math'}">${escapeHtml(q.topicCode)} · ${escapeHtml(q.topicTitle)}</span>
                         <span class="muted mono" style="font-size:11px">${escapeHtml(q.sourceLabel)}</span>`
                      : `<span class="muted" style="font-size:12px">Unseen Topic</span>`
                  }
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn btn-xs btn-outline" data-md-hint="${q.num}" type="button" ${strictBlocked ? 'disabled' : ''}>
                    ${getHintButtonLabel(hintLevel)}
                  </button>
                  <button class="btn btn-xs btn-outline" data-md-copy="${q.num}" type="button">📋 Copy for Free AI</button>
                  <button class="btn btn-xs btn-primary" data-md-sp="${q.num}" type="button">✏️ Stylus Scratchpad</button>
                </div>
              </div>

              <div class="lesson-prose">${formatRichText(q.prompt)}</div>
              ${q.diagramSvg ? `<div class="exam-q-diagram">${q.diagramSvg}</div>` : ''}

              ${
                hintLevel > 0
                  ? `<div class="hint-box lesson-prose" style="margin:0">${renderMultiLevelHintsHtml(hintsArr, hintLevel, formatRichText)}</div>`
                  : ''
              }

              <textarea
                class="input-dark"
                rows="3"
                data-md-ans="${q.num}"
                placeholder="Type your working, key steps, or final answer here (or use Stylus Scratchpad)..."
              >${escapeHtml(ansVal)}</textarea>

              ${
                hw?.imageDataUrl && isSafeImageDataUrl(hw.imageDataUrl)
                  ? `<div style="display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface-2)">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                        <span class="muted" style="font-size:12px">✏️ Attached Handwritten Working · 🔍 Tap image to expand</span>
                        <div style="display:flex;gap:6px">
                          <button class="btn btn-xs btn-outline" data-md-sp="${q.num}" type="button">✏️ Edit</button>
                          <button class="btn btn-xs btn-outline" data-md-copy-img="${escapeHtml(q.scratchpadKey)}" type="button">📋 Copy Image</button>
                          <button class="btn btn-xs btn-ghost" data-md-del-img="${escapeHtml(q.scratchpadKey)}" type="button">✕ Remove</button>
                        </div>
                      </div>
                      <img src="${hw.imageDataUrl}" alt="Handwritten working" class="hw-preview-img" data-hw-lightbox title="Tap to expand fullscreen" style="max-width:100%;max-height:280px;object-fit:contain;border-radius:6px;background:#fff" />
                    </div>`
                  : ''
              }

              <div class="md-score-row">
                <button class="btn btn-sm ${isRev ? 'btn-outline' : 'btn-primary'}" data-md-reveal="${q.num}" type="button" ${strictBlocked && !isRev ? 'disabled' : ''}>
                  ${isRev ? '🙈 Hide Solution' : '📘 Reveal Solution & Mark Scheme'}
                </button>
                <div style="display:inline-flex;align-items:center;gap:6px;margin-left:auto;flex-wrap:wrap">
                  <label class="muted" style="font-size:12px;font-weight:600">My Score:</label>
                  <input
                    type="number"
                    class="input-dark md-score-inp mono"
                    min="0"
                    max="${q.marks}"
                    step="${q.answerOnly ? '1' : '0.5'}"
                    value="${escapeHtml(String(scVal))}"
                    data-md-score="${q.num}"
                    placeholder="0–${q.marks}"
                  />
                  <span class="muted mono" style="font-size:12px">/ ${q.marks}</span>
                  <button class="btn btn-xs btn-success" data-md-full="${q.num}" type="button">Full</button>
                  <button class="btn btn-xs btn-outline" data-md-minus="${q.num}" type="button">−1</button>
                </div>
              </div>

              ${
                isRev
                  ? `<div class="hub-sol-details">
                      ${
                        checkpoints.length
                          ? `<div class="m1a1-checklist" style="margin-bottom:10px">
                              <div class="m1a1-head">✓ M1 / A1 / B1 Self-Marking Checklist (auto-sums to My Score)</div>
                              <div class="m1a1-list">
                                ${checkpoints
                                  .map((cp) => {
                                    const cpChecked = Boolean(drill.cpChecks?.[`${q.num}:${cp.id}`]);
                                    return `<label class="m1a1-item">
                                      <input type="checkbox" data-md-cp-q="${q.num}" data-md-cp-id="${escapeHtml(cp.id)}" data-md-cp-marks="${cp.marks}" ${cpChecked ? 'checked' : ''} />
                                      <span class="m1a1-code mono">${escapeHtml(cp.code)}</span>
                                      <span class="lesson-prose" style="display:inline">${formatRichText(cp.label).replace(/^<p>|<\/p>$/g, '')}</span>
                                    </label>`;
                                  })
                                  .join('')}
                              </div>
                            </div>`
                          : ''
                      }
                      ${q.rubric ? `<div class="lesson-prose" style="margin-bottom:8px"><strong>Rubric:</strong> ${formatRichText(q.rubric)}</div>` : ''}
                      <div class="lesson-prose">${formatRichText(q.solution)}</div>
                    </div>`
                  : ''
              }
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  // Timer tick
  if (drill.timerRunning && drill.timerSec > 0) {
    mixedDrillInterval = setInterval(() => {
      if (!state.activeMixedDrill || state.activeMixedDrill.id !== drill.id || !state.activeMixedDrill.timerRunning) {
        stopMixedDrillTimer();
        return;
      }
      state.activeMixedDrill.timerSec = Math.max(0, state.activeMixedDrill.timerSec - 1);
      if (!state.activeMixedDrill.qTimeSec) state.activeMixedDrill.qTimeSec = {};
      const actNum = Number(state.activeMixedDrill.activeQNum) || (questions[0]?.num ?? 1);
      state.activeMixedDrill.qTimeSec[actNum] = (Number(state.activeMixedDrill.qTimeSec[actNum]) || 0) + 1;
      const disp = document.getElementById('mdTimerDisplay');
      if (disp) {
        disp.textContent = formatTimerClock(state.activeMixedDrill.timerSec);
        disp.classList.toggle('urgent', state.activeMixedDrill.timerSec <= 180);
      }
      if (state.activeMixedDrill.timerSec === 0) {
        state.activeMixedDrill.timerRunning = false;
        stopMixedDrillTimer();
        callbacks.showToast?.(`⏰ ${drillLabel} time is up! Reveal solutions and grade your work.`, 'info');
        callbacks.updateState?.({});
      }
    }, 1000);
  }

  body.querySelector('#btnMdToggleTimer')?.addEventListener('click', () => {
    drill.timerRunning = !drill.timerRunning;
    callbacks.updateState?.({});
  });

  body.querySelector('#btnMdStrictMode')?.addEventListener('click', () => {
    drill.strictMode = !drill.strictMode;
    callbacks.updateState?.({});
  });

  body.querySelector('#btnMdReroll')?.addEventListener('click', () => {
    const next = generateMixedDrill(state, {
      subjectFilter: drill.subjectFilter || state?.drillScope || 'all',
      onlyLearnt: state?.drillOnlyLearnt !== false,
      durationMin: drillDurationMin
    });
    if (next.error) {
      callbacks.showToast?.(next.error, 'error');
      return;
    }
    callbacks.startMixedDrill?.(next);
  });

  body.querySelector('#btnMdExit')?.addEventListener('click', () => {
    callbacks.clearActiveMixedDrill?.();
  });

  body.querySelector('#btnMdFinishSave')?.addEventListener('click', () => {
    const perTopic = {};
    let totalScored = 0;
    let totalPossible = 0;
    let anyGraded = false;

    for (const q of questions) {
      const sc = getValidScore(drill.scores?.[q.num], q.marks, Boolean(q.answerOnly));
      if (sc !== null) anyGraded = true;
      const val = sc !== null ? sc : 0;
      totalScored += val;
      totalPossible += q.marks;
      if (!perTopic[q.topicId]) perTopic[q.topicId] = { scored: 0, possible: 0 };
      perTopic[q.topicId].scored = Math.round((perTopic[q.topicId].scored + val) * 100) / 100;
      perTopic[q.topicId].possible = Math.round((perTopic[q.topicId].possible + q.marks) * 100) / 100;
    }

    if (!anyGraded) {
      if (!window.confirm('You have not entered scores yet. Save this drill with 0 marks, or cancel to grade your answers first?')) {
        return;
      }
    }

    // Auto-reveal all solutions on finish
    for (const q of questions) drill.revealed[q.num] = true;

    callbacks.saveMixedDrillResult?.({
      id: drill.id,
      finishedAt: Date.now(),
      durationMin: drillDurationMin,
      subjectFilter: drill.subjectFilter || 'all',
      topics: (drill.topics || []).map((t) => ({ id: t.id, code: t.code, title: t.title, pillar: t.pillar })),
      questionUids: questions.map((q) => q.uid).filter(Boolean),
      totalMarks: Math.round(totalPossible * 100) / 100,
      scoredMarks: Math.round(totalScored * 100) / 100,
      perTopic
    });
  });

  body.querySelectorAll('[data-md-ans]').forEach((ta) => {
    ta.addEventListener('input', () => {
      drill.answers[ta.dataset.mdAns] = ta.value;
    });
  });

  body.querySelectorAll('[data-md-reveal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qn = btn.dataset.mdReveal;
      drill.revealed[qn] = !drill.revealed[qn];
      callbacks.updateState?.({});
    });
  });

  body.querySelectorAll('[data-md-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = `md:${drill.id}:q${btn.dataset.mdHint}`;
      state.shownHints[key] = nextHintLevel(state.shownHints[key]);
      callbacks.updateState?.({});
    });
  });

  body.querySelectorAll('[data-md-cp-q]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const qNum = chk.dataset.mdCpQ;
      const cpId = chk.dataset.mdCpId;
      if (!drill.cpChecks) drill.cpChecks = {};
      drill.cpChecks[`${qNum}:${cpId}`] = chk.checked;
      let sum = 0;
      body.querySelectorAll(`[data-md-cp-q="${qNum}"]`).forEach((b) => {
        if (b.checked) sum += Number(b.dataset.mdCpMarks) || 0;
      });
      const q = questions.find((x) => String(x.num) === String(qNum));
      if (q) {
        const clamped = Math.min(q.marks, Math.round(sum * 100) / 100);
        updateScore(q.num, clamped, false);
        const inp = body.querySelector(`[data-md-score="${qNum}"]`);
        if (inp) inp.value = String(clamped);
      }
    });
  });

  const openDrillStylusBooklet = (startQNum) => {
    const startQ = questions.find((x) => Number(x.num) === Number(startQNum)) || questions[0];
    if (!startQ) return;
    drill.activeQNum = startQ.num;
    if (!drill.timerRunning && (drill.timerSec || 0) > 0) {
      body.querySelector('#btnMdToggleTimer')?.click();
    }
    const questionTabs = questions.map((item) => {
      const savedHw = state?.handwrittenAnswers?.[item.scratchpadKey];
      return {
        num: item.num,
        key: item.scratchpadKey,
        marks: item.marks,
        title: `${drillLabel} · Question ${item.num} [${item.marks}m]`,
        prompt: item.prompt,
        diagramSvg: item.diagramSvg || '',
        hasInk: Boolean(savedHw?.strokes?.length || savedHw?.imageDataUrl)
      };
    });
    callbacks.openScratchpadFor?.({
      key: startQ.scratchpadKey,
      title: `${drillLabel} · Question ${startQ.num} [${startQ.marks}m]`,
      prompt: startQ.prompt,
      diagramSvg: startQ.diagramSvg || '',
      attachMode: true,
      questionTabs,
      activeQuestionNum: startQ.num,
      getQuestionClockText: (curNum) => {
        const curQ = questions.find((x) => x.num === curNum);
        const qSec = Number(state.activeMixedDrill?.qTimeSec?.[curNum]) || 0;
        const marks = curQ?.marks || 6;
        return {
          examClock: formatTimerClock(state.activeMixedDrill?.timerSec || 0),
          qClock: formatTimerClock(qSec),
          qMpm: qSec > 0 ? ((qSec / 60) / marks).toFixed(2) : '',
          tone: drillPaceTone(qSec, marks)
        };
      },
      onSwitchExamQuestion: (nextNum) => {
        if (state.activeMixedDrill) state.activeMixedDrill.activeQNum = nextNum;
      }
    });
  };

  body.querySelector('#btnMdOpenStylusBooklet')?.addEventListener('click', () => {
    openDrillStylusBooklet(drill.activeQNum || questions[0]?.num || 1);
  });

  body.querySelectorAll('[data-md-sp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDrillStylusBooklet(Number(btn.dataset.mdSp));
    });
  });

  body.querySelectorAll('[data-md-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = questions.find((x) => String(x.num) === String(btn.dataset.mdCopy));
      if (!q) return;
      const draft = drill.answers?.[q.num] || '(Handwritten / no typed draft)';
      const isALevelMath = ['h2math', 'h2fm', 'h3math'].includes(q.pillar);
      const syllabusRuleLine = q.isPhysics
        ? 'Follow Singapore SEAB H2 Physics (9478) marking conventions (including First Law ΔU = Q + W where W is work done ON the gas, SI units, and 2–3 s.f.).'
        : isALevelMath
          ? SEAB_ALEVEL_MATH_RULES
          : '';
      const text = [
        `Grade my ${drillLabel} solution rigorously (Question ${q.num}, ${q.marks} marks).`,
        ...(syllabusRuleLine ? ['', syllabusRuleLine] : []),
        '',
        'PROBLEM:',
        q.prompt,
        '',
        'MY WORKING:',
        draft,
        '',
        'OFFICIAL SOLUTION:',
        q.solution
      ].join('\n');
      copyPromptWithToast(text, callbacks.showToast);
    });
  });

  body.querySelectorAll('[data-md-copy-img]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.copyHandwrittenImage?.(btn.dataset.mdCopyImg));
  });
  body.querySelectorAll('[data-md-del-img]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.removeHandwrittenAnswer?.(btn.dataset.mdDelImg));
  });

  const updateScore = (qNum, rawVal, rerender = false) => {
    const q = questions.find((x) => String(x.num) === String(qNum));
    if (!q) return;
    if (rawVal === '' || rawVal === null || rawVal === undefined) {
      delete drill.scores[qNum];
    } else {
      const sc = getValidScore(rawVal, q.marks, Boolean(q.answerOnly));
      if (sc !== null) drill.scores[qNum] = sc;
    }
    if (rerender) {
      callbacks.updateState?.({});
    } else {
      // Update summary pill live without losing focus
      let gCnt = 0;
      let eSum = 0;
      let gPos = 0;
      for (const item of questions) {
        const s = getValidScore(drill.scores?.[item.num], item.marks, Boolean(item.answerOnly));
        if (s !== null) {
          gCnt += 1;
          eSum += s;
          gPos += item.marks;
        }
      }
      eSum = Math.round(eSum * 100) / 100;
      const sumEl = document.getElementById('mdScoreSummary');
      if (sumEl) {
        sumEl.textContent =
          gCnt === 0
            ? `0 / ${drill.totalMarks}m · Ungraded`
            : gCnt < questions.length
              ? `${eSum} / ${gPos}m marked · ${gCnt}/${questions.length} graded`
              : `${eSum} / ${drill.totalMarks}m (${Math.round((eSum / drill.totalMarks) * 100)}%)`;
      }
    }
  };

  body.querySelectorAll('[data-md-score]').forEach((inp) => {
    inp.addEventListener('input', () => updateScore(inp.dataset.mdScore, inp.value, false));
  });
  body.querySelectorAll('[data-md-full]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = questions.find((x) => String(x.num) === String(btn.dataset.mdFull));
      if (q) updateScore(q.num, q.marks, true);
    });
  });
  body.querySelectorAll('[data-md-minus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = questions.find((x) => String(x.num) === String(btn.dataset.mdMinus));
      if (!q) return;
      const cur = getValidScore(drill.scores?.[q.num], q.marks, Boolean(q.answerOnly));
      const next = cur === null ? Math.max(0, q.marks - 1) : Math.max(0, cur - 1);
      updateScore(q.num, next, true);
    });
  });
}
