// Review & Radar Hub — Automatic Mistake Bank, Spaced-Repetition Queue & Weakness Radar Analytics
import { ALL_MODULES, escapeHtml, formatRichText, renderMathInElementSafe } from './curriculum-view.js';
import { ALL_EXAMS } from './exam-view.js';
import { OPEN_ENDED_DRILLS } from '../data/quizzes.js';
import { ALL_PHYSICS_MODULES, ALL_PHYSICS_TESTS } from './physics-view.js';
import { PHYSICS_PRACTICE_QUESTIONS } from '../data/physics-practice.js';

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

  // 3. H2 Physics MCQ Papers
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

  // Pillar Mastery Overview across all 8 pillars
  const pillarMastery = PILLAR_META.map((meta) => {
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

  const now = Date.now();
  const subtab = state?.hubSubtab === 'radar' ? 'radar' : 'mistakes';
  const filter = state?.hubFilter || 'due';
  const search = String(state?.hubSearch || '');
  const searchLower = search.trim().toLowerCase();

  const allMistakes = collectMistakeItems(state, now);
  const dueCount = allMistakes.filter((it) => it.isDue).length;
  const quantMistakesCount = allMistakes.filter((it) => it.domain === 'quant').length;
  const physMistakesCount = allMistakes.filter((it) => it.domain === 'physics').length;
  const flaggedCount = allMistakes.filter((it) => it.flagged).length;

  const quantDone = ALL_MODULES.filter((m) => Boolean(state?.completedModules?.[m.id])).length;
  const quantTotal = ALL_MODULES.length;
  const physDone = ALL_PHYSICS_MODULES.filter((m) => Boolean(state?.physicsCompleted?.[m.id])).length;
  const physTotal = ALL_PHYSICS_MODULES.length;
  const overallPct = quantTotal + physTotal > 0 ? Math.round(((quantDone + physDone) / (quantTotal + physTotal)) * 100) : 0;

  const analytics = computeAnalytics(state);
  const gradedCount = analytics.gradedPapers.length;
  const avgScoreText = analytics.avgPaperPct !== null ? `${analytics.avgPaperPct}% avg` : 'No papers graded yet';

  container.innerHTML = `
    <div class="hub-shell">
      <div class="hub-hero">
        <div>
          <div class="hub-hero-kicker">SPACED REPETITION · EXAM DIAGNOSTICS · WEAKNESS RADAR</div>
          <h1 class="hub-hero-title">📊 Review &amp; Radar</h1>
          <p class="hub-hero-sub">Every sub-70% exam question, missed H2 Physics MCQ, and flagged problem lands here automatically with Leitner spaced repetition (1d → 3d → 7d → 21d) and live weakness diagnostics.</p>
        </div>
      </div>

      <div class="hub-kpi-strip">
        <div class="hub-kpi-card ${dueCount > 0 ? 'kpi-due' : 'kpi-clear'}">
          <span class="hub-kpi-label">Due for Review Today</span>
          <span class="hub-kpi-val mono ${dueCount > 0 ? 'neg' : 'pos'}">${dueCount}</span>
          <span class="hub-kpi-sub">${dueCount > 0 ? 'Ready for spaced-repetition recall' : 'All caught up for today!'}</span>
        </div>
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Mistake Bank Total</span>
          <span class="hub-kpi-val mono">${allMistakes.length}</span>
          <span class="hub-kpi-sub">${quantMistakesCount} Quant/Math · ${physMistakesCount} Physics · ${flaggedCount} Flagged</span>
        </div>
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Overall Curriculum Progress</span>
          <span class="hub-kpi-val mono">${overallPct}%</span>
          <span class="hub-kpi-sub">Quant <strong class="mono">${quantDone}/${quantTotal}</strong> · Physics <strong class="mono">${physDone}/${physTotal}</strong></span>
        </div>
        <div class="hub-kpi-card">
          <span class="hub-kpi-label">Graded Exams &amp; Avg Score</span>
          <span class="hub-kpi-val mono">${gradedCount} ${gradedCount === 1 ? 'Paper' : 'Papers'}</span>
          <span class="hub-kpi-sub">${escapeHtml(avgScoreText)}</span>
        </div>
      </div>

      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${subtab === 'mistakes' ? 'active' : ''}" data-hub-sub="mistakes" type="button">
            🎯 Mistake Bank &amp; Spaced Repetition (${dueCount > 0 ? `${dueCount} due` : allMistakes.length})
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
  if (subtab === 'mistakes') {
    renderMistakeBankSubtab(body, allMistakes, {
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
  const { filter, search, searchLower, dueCount, quantMistakesCount, physMistakesCount, flaggedCount } = meta;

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

  const pills = [
    { id: 'due', label: `Due Now (${dueCount})` },
    { id: 'all', label: `All Mistakes (${allMistakes.length})` },
    { id: 'quant', label: `Math / QF / Olympiad (${quantMistakesCount})` },
    { id: 'physics', label: `H2 Physics (${physMistakesCount})` },
    { id: 'flagged', label: `Manually Flagged (${flaggedCount})` }
  ];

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
          <span class="muted" style="font-size:12px">8 Curriculum Tracks</span>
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
        <span class="muted" style="font-size:12px">Math · QF · Olympiad · H2 Physics</span>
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
