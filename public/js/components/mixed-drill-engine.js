// Topic Tracker & 20-Min Mixed Drill Engine (74 Topics: 54 Quant Academy + 20 H2 Physics 9478)
import { ALL_MODULES } from './curriculum-view.js';
import { ALL_EXAMS } from './exam-view.js';
import { OPEN_ENDED_DRILLS } from '../data/quizzes.js';
import { ALL_PHYSICS_MODULES, ALL_PHYSICS_TESTS } from './physics-view.js';
import { PHYSICS_PRACTICE_QUESTIONS } from '../data/physics-practice.js';

const hasOwn = (obj, k) => Boolean(obj && Object.prototype.hasOwnProperty.call(obj, k));

export const TRACKER_PILLARS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'h2math', label: 'H2 Math' },
  { id: 'h2fm', label: 'H2 FM' },
  { id: 'h3math', label: 'H3 Math' },
  { id: 'olympiad', label: 'Olympiad' },
  { id: 'math', label: 'NUS Math' },
  { id: 'finance', label: 'NUS QF' },
  { id: 'computing', label: 'Computing' },
  { id: 'physics', label: 'H2 Physics' }
];

export const DRILL_SCOPE_OPTIONS = [
  { id: 'all', label: 'All Subjects (Math + QF + Physics)' },
  { id: 'quant', label: 'All Quant Academy (Math + FM + H3 + Oly + NUS)' },
  { id: 'h2math', label: 'H2 Mathematics (9758)' },
  { id: 'h2fm', label: 'H2 Further Mathematics (9649)' },
  { id: 'h3math', label: 'H3 Mathematics (9820)' },
  { id: 'olympiad', label: 'Olympiad (SMO / IMO)' },
  { id: 'nus', label: 'NUS Math, QF & Computing' },
  { id: 'physics', label: 'H2 Physics (9478)' }
];

export const ALL_TRACKABLE_TOPICS = [
  ...ALL_MODULES.map((m) => ({
    id: m.id,
    code: m.code,
    title: m.title,
    pillar: m.pillar,
    domain: 'quant',
    jumpTarget: { type: 'module', moduleId: m.id }
  })),
  ...ALL_PHYSICS_MODULES.map((m) => ({
    id: m.id,
    code: m.code,
    title: m.title,
    pillar: 'physics',
    domain: 'physics',
    jumpTarget: { type: 'phys-topic', topicId: m.id }
  }))
];

export const TOPIC_BY_ID = new Map(ALL_TRACKABLE_TOPICS.map((t) => [t.id, t]));
export const VALID_TOPIC_IDS = new Set(ALL_TRACKABLE_TOPICS.map((t) => t.id));

function getValidScore(raw, maxMarks, answerOnly = false) {
  if (raw === '' || raw === null || raw === undefined || typeof raw === 'boolean') return null;
  if (typeof raw === 'string' && raw.trim() === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num)) return null;
  const max = Number(maxMarks) || 0;
  const clamped = Math.max(0, max > 0 ? Math.min(max, num) : num);
  return answerOnly ? Math.round(clamped) : Math.round(clamped * 100) / 100;
}

function resolvePhysicsTopicIdFromText(topicText) {
  const m = String(topicText || '').match(/9478-(\d+)/);
  if (!m) return null;
  const id = `phys-9478-${String(Number(m[1])).padStart(2, '0')}`;
  return TOPIC_BY_ID.has(id) ? id : null;
}

// Build a cached map: topicId -> array of normalized drillable questions
let _cachedQuestionPool = null;

export function getTopicQuestionPool() {
  if (_cachedQuestionPool) return _cachedQuestionPool;
  const pool = new Map(ALL_TRACKABLE_TOPICS.map((t) => [t.id, []]));

  // 1. Quant Academy Exams (module finals + topic exams)
  for (const mod of ALL_MODULES) {
    const bucket = pool.get(mod.id);
    const examIds = [mod.id, `${mod.id}-prelim`, `${mod.id}-a`, `${mod.id}-b`];
    for (const examId of examIds) {
      if (!hasOwn(ALL_EXAMS, examId)) continue;
      const ex = ALL_EXAMS[examId];
      for (const q of ex.questions || []) {
        const marks = Number(q.marks) || 0;
        if (marks <= 0 || !q.prompt) continue;
        const solParts = [];
        if (ex.answerOnly && q.integerAnswer !== undefined) {
          solParts.push(`**Official Integer Answer:** \`${q.integerAnswer}\``);
        }
        if (q.solution) solParts.push(q.solution);
        bucket.push({
          uid: `exam:${examId}:q${q.num}`,
          topicId: mod.id,
          topicCode: mod.code,
          topicTitle: mod.title,
          pillar: mod.pillar,
          domain: 'quant',
          isPhysics: false,
          sourceLabel: `${ex.code} · Q${q.num}`,
          marks,
          answerOnly: Boolean(ex.answerOnly),
          integerAnswer: q.integerAnswer,
          prompt: q.prompt,
          diagramSvg: q.diagramSvg || '',
          solution: solParts.join('\n\n'),
          rubric: '',
          scratchpadKey: `mixed-exam-${examId}-q${q.num}`
        });
      }
    }

    // 2. Open-ended drills matching this module code (default 6 marks if needed)
    for (const d of OPEN_ENDED_DRILLS) {
      if (d.moduleCode !== mod.code || !d.question) continue;
      bucket.push({
        uid: `drill:${d.id}`,
        topicId: mod.id,
        topicCode: mod.code,
        topicTitle: mod.title,
        pillar: mod.pillar,
        domain: 'quant',
        isPhysics: false,
        sourceLabel: `${d.moduleCode} · Practice Drill`,
        marks: 6,
        answerOnly: false,
        prompt: d.question,
        diagramSvg: d.diagramSvg || '',
        solution: d.modelSolution || '',
        rubric: d.rubric || '',
        scratchpadKey: `mixed-drill-${d.id}`
      });
    }
  }

  // 3. H2 Physics Structured Tests (ideal 4-10 mark questions)
  for (const [testId, test] of Object.entries(ALL_PHYSICS_TESTS)) {
    if (!test || test.testKind !== 'structured') continue;
    for (const q of test.questions || []) {
      const topicId = resolvePhysicsTopicIdFromText(q.topic);
      if (!topicId || !pool.has(topicId)) continue;
      const t = TOPIC_BY_ID.get(topicId);
      const marks = Number(q.marks) || 0;
      if (marks <= 0 || !q.prompt) continue;
      pool.get(topicId).push({
        uid: `phys-test:${testId}:q${q.num}`,
        topicId,
        topicCode: t.code,
        topicTitle: t.title,
        pillar: 'physics',
        domain: 'physics',
        isPhysics: true,
        sourceLabel: `${test.code} · Q${q.num}`,
        marks,
        answerOnly: false,
        prompt: q.prompt,
        solution: q.solution || '',
        rubric: '',
        scratchpadKey: `mixed-phystest-${testId}-q${q.num}`
      });
    }
  }

  // 4. H2 Physics MCQ Papers (1-mark questions useful for exact mark balancing or fallback)
  for (const [paperId, paper] of Object.entries(ALL_PHYSICS_TESTS)) {
    if (!paper || paper.testKind !== 'mcq') continue;
    for (const q of paper.questions || []) {
      const topicId = resolvePhysicsTopicIdFromText(q.topic);
      if (!topicId || !pool.has(topicId)) continue;
      const t = TOPIC_BY_ID.get(topicId);
      if (!q.prompt || !Array.isArray(q.options)) continue;
      const letters = ['A', 'B', 'C', 'D'];
      const optBlock = q.options.map((o, idx) => `**(${letters[idx]})** ${o}`).join('\n\n');
      const ansLetter = letters[q.answer] || '?';
      pool.get(topicId).push({
        uid: `phys-mcq:${paperId}:q${q.num}`,
        topicId,
        topicCode: t.code,
        topicTitle: t.title,
        pillar: 'physics',
        domain: 'physics',
        isPhysics: true,
        isMcq: true,
        sourceLabel: `${paper.code} · Q${q.num}`,
        marks: 1,
        answerOnly: false,
        prompt: `${q.prompt}\n\n${optBlock}`,
        solution: `**Correct Answer: (${ansLetter})** ${q.options[q.answer] || ''}\n\n${q.explanation || ''}`,
        rubric: '',
        scratchpadKey: `mixed-physmcq-${paperId}-q${q.num}`
      });
    }
  }

  // 5. H2 Physics 20m Practice Questions (only as fallback if a topic has < 2 structured Qs)
  for (const pq of PHYSICS_PRACTICE_QUESTIONS) {
    if (!pool.has(pq.topicId)) continue;
    const bucket = pool.get(pq.topicId);
    const structuredCount = bucket.filter((x) => !x.isMcq).length;
    if (structuredCount < 2) {
      const t = TOPIC_BY_ID.get(pq.topicId);
      bucket.push({
        uid: `phys-pq:${pq.id}`,
        topicId: pq.topicId,
        topicCode: t.code,
        topicTitle: t.title,
        pillar: 'physics',
        domain: 'physics',
        isPhysics: true,
        sourceLabel: `${pq.topicCode} · Long Practice`,
        marks: pq.marks || 20,
        answerOnly: false,
        prompt: pq.prompt,
        solution: pq.solution || '',
        rubric: pq.rubric || '',
        scratchpadKey: `mixed-physpq-${pq.id}`
      });
    }
  }

  _cachedQuestionPool = pool;
  return pool;
}

/**
 * Compute per-topic PQ/Exam average, Mixed Drill average, and Mixed Drill priority weight.
 */
export function computeTopicAnalytics(state) {
  const pqBuckets = new Map(); // topicId -> { earned, possible, attempts }
  const addPq = (topicId, earned, possible) => {
    if (!topicId || !TOPIC_BY_ID.has(topicId) || !(possible > 0)) return;
    if (!pqBuckets.has(topicId)) pqBuckets.set(topicId, { earned: 0, possible: 0, attempts: 0 });
    const b = pqBuckets.get(topicId);
    b.earned += earned;
    b.possible += possible;
    b.attempts += 1;
  };

  // A. Quant Exam Records -> map examId back to moduleId
  for (const [examId, rec] of Object.entries(state?.examRecords || {})) {
    if (!hasOwn(ALL_EXAMS, examId) || !rec?.scores) continue;
    const exam = ALL_EXAMS[examId];
    const baseId = exam.baseModuleId && TOPIC_BY_ID.has(exam.baseModuleId)
      ? exam.baseModuleId
      : exam.moduleId && TOPIC_BY_ID.has(exam.moduleId)
        ? exam.moduleId
        : String(examId).replace(/-(?:[ab]|prelim)$/, '');
    if (!TOPIC_BY_ID.has(baseId)) continue;
    for (const q of exam.questions || []) {
      const sc = getValidScore(rec.scores[q.num] ?? rec.scores[String(q.num)], q.marks, Boolean(exam.answerOnly));
      if (sc !== null && q.marks > 0) addPq(baseId, sc, q.marks);
    }
  }

  // B. H2 Physics Structured Tests
  for (const [testId, rec] of Object.entries(state?.physicsTestRecords || {})) {
    if (!hasOwn(ALL_PHYSICS_TESTS, testId) || !rec?.scores) continue;
    const test = ALL_PHYSICS_TESTS[testId];
    if (!test || test.testKind !== 'structured') continue;
    for (const q of test.questions || []) {
      const topicId = resolvePhysicsTopicIdFromText(q.topic);
      const sc = getValidScore(rec.scores[String(q.num)] ?? rec.scores[q.num], q.marks, false);
      if (topicId && sc !== null && q.marks > 0) addPq(topicId, sc, q.marks);
    }
  }

  // C. H2 Physics MCQ Papers
  for (const [paperId, rec] of Object.entries(state?.physicsMcqRecords || {})) {
    if (!hasOwn(ALL_PHYSICS_TESTS, paperId) || !rec?.submitted) continue;
    const paper = ALL_PHYSICS_TESTS[paperId];
    if (!paper || paper.testKind !== 'mcq') continue;
    for (const q of paper.questions || []) {
      const topicId = resolvePhysicsTopicIdFromText(q.topic);
      if (!topicId) continue;
      const picked = rec.choices?.[String(q.num)];
      const ok = picked !== undefined && Number(picked) === q.answer;
      addPq(topicId, ok ? 1 : 0, 1);
    }
  }

  // D. H2 Physics Practice Questions (attempted but not mastered = 45% signal; mastered = 90%)
  for (const pq of PHYSICS_PRACTICE_QUESTIONS) {
    const mastered = Boolean(state?.physicsPracticeMastered?.[pq.id]);
    const resp = state?.physicsPracticeResponses?.[pq.id];
    const attempted = Boolean((resp?.text && resp.text.trim()) || resp?.showModel);
    if (mastered) addPq(pq.topicId, 9, 10);
    else if (attempted) addPq(pq.topicId, 4.5, 10);
  }

  // E. Quant Open-Ended Drills (mastered vs attempted)
  const modIdByCode = new Map(ALL_MODULES.map((m) => [m.code, m.id]));
  for (const d of OPEN_ENDED_DRILLS) {
    const modId = modIdByCode.get(d.moduleCode);
    if (!modId) continue;
    const mastered = state?.quizAnswers?.[d.id] === 'mastered';
    const resp = state?.drillResponses?.[d.id];
    const attempted = Boolean((resp?.text && resp.text.trim()) || resp?.showModel);
    if (mastered) addPq(modId, 9, 10);
    else if (attempted) addPq(modId, 4.5, 10);
  }

  // F. Mixed Drill History
  const drillBuckets = new Map(); // topicId -> { earned, possible, sessions }
  for (const entry of state?.mixedDrillHistory || []) {
    if (!entry?.perTopic || typeof entry.perTopic !== 'object') continue;
    for (const [topicId, stats] of Object.entries(entry.perTopic)) {
      if (!TOPIC_BY_ID.has(topicId)) continue;
      const possible = Number(stats?.possible) || 0;
      const scored = Number(stats?.scored) || 0;
      if (possible <= 0) continue;
      if (!drillBuckets.has(topicId)) drillBuckets.set(topicId, { earned: 0, possible: 0, sessions: 0 });
      const b = drillBuckets.get(topicId);
      b.earned += scored;
      b.possible += possible;
      b.sessions += 1;
    }
  }

  const out = new Map();
  for (const topic of ALL_TRACKABLE_TOPICS) {
    const rawStatus = state?.topicStatus?.[topic.id] || {};
    const status = {
      learnt: Boolean(rawStatus.learnt),
      tested: Boolean(rawStatus.tested),
      level: ['weak', 'average', 'mastered'].includes(rawStatus.level) ? rawStatus.level : ''
    };
    const pq = pqBuckets.get(topic.id);
    const pqAvg = pq && pq.possible > 0 ? Math.round((pq.earned / pq.possible) * 100) : null;
    const md = drillBuckets.get(topic.id);
    const mixedDrillAvg = md && md.possible > 0 ? Math.round((md.earned / md.possible) * 100) : null;

    // Priority weighting algorithm:
    // Strongly prioritizes Weak topics, low Mixed Drill scores, and low PQ/Exam scores.
    let priority = 14; // unset level baseline
    const reasons = [];

    if (status.level === 'weak') {
      priority = 55;
      reasons.push('Marked Weak');
    } else if (status.level === 'average') {
      priority = 22;
      reasons.push('Marked Average');
    } else if (status.level === 'mastered') {
      priority = 4;
    }

    if (status.tested && status.level !== 'mastered') {
      priority += 8;
    }

    if (mixedDrillAvg !== null) {
      if (mixedDrillAvg < 50) {
        priority += 40;
        reasons.push(`Mixed Drill ${mixedDrillAvg}%`);
      } else if (mixedDrillAvg < 70) {
        priority += 28;
        reasons.push(`Mixed Drill ${mixedDrillAvg}%`);
      } else if (mixedDrillAvg < 85) {
        priority += 10;
      } else {
        priority -= 4;
      }
    }

    if (pqAvg !== null) {
      if (pqAvg < 50) {
        priority += 35;
        reasons.push(`PQ/Exam ${pqAvg}%`);
      } else if (pqAvg < 70) {
        priority += 24;
        reasons.push(`PQ/Exam ${pqAvg}%`);
      } else if (pqAvg < 85) {
        priority += 8;
      } else {
        priority -= 3;
      }
    }

    priority = Math.max(2, priority);

    out.set(topic.id, {
      ...topic,
      status,
      pqAvg,
      pqAttempts: pq?.attempts || 0,
      mixedDrillAvg,
      mixedDrillSessions: md?.sessions || 0,
      priority,
      reasons
    });
  }

  return out;
}

function matchesScope(topic, scope) {
  if (!scope || scope === 'all') return true;
  if (scope === 'quant') return topic.domain === 'quant';
  if (scope === 'nus') return ['math', 'finance', 'computing'].includes(topic.pillar);
  return topic.pillar === scope;
}

function weightedPickOne(items, rng = Math.random) {
  const weights = items.map((it) => Math.pow(Math.max(1, it.priority), 1.35));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

function pickQuestionsForTwoTopics(qPoolA, qPoolB, targetMarks = 12, rng = Math.random) {
  // Prefer non-MCQ structured questions up to 12m, fallback to full pool
  const filterReasonable = (arr) => {
    const struct = arr.filter((q) => !q.isMcq && q.marks >= 2 && q.marks <= 12);
    if (struct.length > 0) return struct;
    const anyStruct = arr.filter((q) => !q.isMcq);
    return anyStruct.length > 0 ? anyStruct : arr;
  };

  const poolA = filterReasonable(qPoolA);
  const poolB = filterReasonable(qPoolB);
  if (!poolA.length || !poolB.length) return [];

  // Sample up to 18 candidates per topic for fast exact subset search
  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const candA = shuffle(poolA).slice(0, 18);
  const candB = shuffle(poolB).slice(0, 18);

  const combos = [];

  // 2-question combinations (1 from A + 1 from B)
  for (const a of candA) {
    for (const b of candB) {
      const sum = a.marks + b.marks;
      const diff = Math.abs(sum - targetMarks);
      combos.push({ qs: [a, b], sum, diff, penalty: diff * 10 + (sum < 9 || sum > 15 ? 25 : 0) });
    }
  }

  // 3-question combinations (2 from A + 1 from B, or 1 from A + 2 from B) if 2-Q combos aren't hitting 11-13m
  for (let i = 0; i < Math.min(candA.length, 10); i++) {
    for (let j = i + 1; j < Math.min(candA.length, 10); j++) {
      for (let k = 0; k < Math.min(candB.length, 10); k++) {
        const a1 = candA[i];
        const a2 = candA[j];
        const b1 = candB[k];
        const sum = a1.marks + a2.marks + b1.marks;
        if (sum > 16) continue;
        const diff = Math.abs(sum - targetMarks);
        combos.push({ qs: [a1, b1, a2], sum, diff, penalty: diff * 10 + 2 });
      }
    }
  }
  for (let i = 0; i < Math.min(candB.length, 10); i++) {
    for (let j = i + 1; j < Math.min(candB.length, 10); j++) {
      for (let k = 0; k < Math.min(candA.length, 10); k++) {
        const b1 = candB[i];
        const b2 = candB[j];
        const a1 = candA[k];
        const sum = a1.marks + b1.marks + b2.marks;
        if (sum > 16) continue;
        const diff = Math.abs(sum - targetMarks);
        combos.push({ qs: [a1, b1, b2], sum, diff, penalty: diff * 10 + 2 });
      }
    }
  }

  combos.sort((x, y) => x.penalty - y.penalty);
  const bestPenalty = combos[0].penalty;
  const topTied = combos.filter((c) => c.penalty <= bestPenalty + 3).slice(0, 6);
  const chosen = topTied[Math.floor(rng() * topTied.length)] || combos[0];

  // Shuffle final question order so the student doesn't even know which topic is Q1 vs Q2
  return shuffle(chosen.qs).map((q, idx) => ({
    ...q,
    num: idx + 1
  }));
}

/**
 * Generate a 20-Min Mixed Drill: 2 prioritized topics, ~12 marks total.
 */
export function generateMixedDrill(state, { subjectFilter = 'all', onlyLearnt = true, rng = Math.random } = {}) {
  const pool = getTopicQuestionPool();
  const analytics = computeTopicAnalytics(state);

  const eligibleAll = ALL_TRACKABLE_TOPICS.filter((t) => {
    if (!matchesScope(t, subjectFilter)) return false;
    const qs = pool.get(t.id) || [];
    return qs.length > 0;
  }).map((t) => analytics.get(t.id));

  if (eligibleAll.length < 2) {
    return { error: 'Need at least 2 topics with questions in this subject filter.' };
  }

  const learntPool = eligibleAll.filter((t) => t.status.learnt);
  let pickPool = eligibleAll;
  let fallbackNote = '';

  if (onlyLearnt) {
    if (learntPool.length >= 2) {
      pickPool = learntPool;
    } else if (learntPool.length === 1) {
      fallbackNote = 'Only 1 topic was checked as Learnt in this track, so 1 additional priority topic was paired with it.';
    } else {
      fallbackNote = 'No topics were checked as Learnt in this track yet, so topics were drawn from the full track.';
    }
  }

  let topicA;
  let topicB;
  if (onlyLearnt && learntPool.length === 1) {
    topicA = learntPool[0];
    const rest = eligibleAll.filter((t) => t.id !== topicA.id);
    topicB = weightedPickOne(rest, rng);
  } else {
    topicA = weightedPickOne(pickPool, rng);
    const rest = pickPool.filter((t) => t.id !== topicA.id);
    topicB = weightedPickOne(rest, rng);
  }

  const questions = pickQuestionsForTwoTopics(pool.get(topicA.id), pool.get(topicB.id), 12, rng);
  const totalMarks = questions.reduce((acc, q) => acc + (Number(q.marks) || 0), 0);

  return {
    id: `md-${Date.now()}-${Math.floor(rng() * 10000)}`,
    startedAt: Date.now(),
    durationSec: 20 * 60,
    timerSec: 20 * 60,
    timerRunning: true,
    strictMode: false,
    subjectFilter,
    fallbackNote,
    topics: [
      {
        id: topicA.id,
        code: topicA.code,
        title: topicA.title,
        pillar: topicA.pillar,
        reasons: topicA.reasons
      },
      {
        id: topicB.id,
        code: topicB.code,
        title: topicB.title,
        pillar: topicB.pillar,
        reasons: topicB.reasons
      }
    ],
    totalMarks,
    questions,
    answers: {},
    scores: {},
    revealed: {},
    saved: false
  };
}
