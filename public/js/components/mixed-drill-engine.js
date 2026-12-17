// Topic Tracker & Timed Mixed Drill Engine (20m / 40m / 1h · 74 Topics: 54 Quant Academy + 20 H2 Physics 9478)
import { ALL_MODULES } from './curriculum-view.js';
import { ALL_EXAMS } from './exam-view.js';
import { OPEN_ENDED_DRILLS } from '../data/quizzes.js';
import { ALL_PHYSICS_MODULES, ALL_PHYSICS_TESTS } from './physics-view.js';
import { PHYSICS_PRACTICE_QUESTIONS } from '../data/physics-practice.js';
import { HIDDEN_DRILL_BANK_H2 } from '../data/drill-bank-h2.js';
import { HIDDEN_DRILL_BANK_FM } from '../data/drill-bank-fm.js';
import { HIDDEN_DRILL_BANK_H3 } from '../data/drill-bank-h3.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

const HIDDEN_DRILL_BANK = {
  ...HIDDEN_DRILL_BANK_H2,
  ...HIDDEN_DRILL_BANK_FM,
  ...HIDDEN_DRILL_BANK_H3
};

const hasOwn = (obj, k) => Boolean(obj && Object.prototype.hasOwnProperty.call(obj, k));

export const DRILL_DURATION_PRESETS = [
  {
    id: '20m',
    durationMin: 20,
    label: '20 Min',
    shortLabel: '20-Min Drill',
    topicCount: 2,
    targetMarks: 13,
    minMarks: 10,
    maxMarks: 16,
    desc: '2 topics · ~13 marks'
  },
  {
    id: '40m',
    durationMin: 40,
    label: '40 Min',
    shortLabel: '40-Min Drill',
    topicCount: 3,
    targetMarks: 25,
    minMarks: 21,
    maxMarks: 29,
    desc: '3 topics · ~25 marks'
  },
  {
    id: '60m',
    durationMin: 60,
    label: '1 Hour',
    shortLabel: '1-Hour Drill',
    topicCount: 4,
    targetMarks: 36,
    minMarks: 32,
    maxMarks: 40,
    desc: '4 topics · ~36 marks'
  }
];

export function getDrillPreset(durationMin) {
  const mins = Number(durationMin);
  return DRILL_DURATION_PRESETS.find((p) => p.durationMin === mins) || DRILL_DURATION_PRESETS[0];
}

const ALEVEL_MATH_PILLARS = new Set(['h2math', 'h2fm', 'h3math']);
const THRESHOLD_N_RE = /\b(?:least|smallest)\s+(?:positive\s+)?integer\s+(?:value\s+of\s+)?\$?[nk]\$?\b/i;

function isThresholdNQuestion(q) {
  return THRESHOLD_N_RE.test(String(q?.prompt || ''));
}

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

  // 1. Quant Academy Exams & Dedicated Hidden Drill Bank
  for (const mod of ALL_MODULES) {
    const bucket = pool.get(mod.id);

    // For A-Level Math (9758, 9649, 9820), draw EXCLUSIVELY from the dedicated hidden timed-drill bank
    // so zero Final Exam (full or topical) questions are ever repeated or spoiled.
    if (ALEVEL_MATH_PILLARS.has(mod.pillar) && hasOwn(HIDDEN_DRILL_BANK, mod.id)) {
      const hiddenQs = HIDDEN_DRILL_BANK[mod.id] || [];
      for (const q of hiddenQs) {
        const marks = Number(q.marks) || 0;
        if (marks <= 0 || !q.prompt) continue;
        bucket.push({
          uid: `hidden:${q.id}`,
          topicId: mod.id,
          topicCode: mod.code,
          topicTitle: mod.title,
          pillar: mod.pillar,
          domain: 'quant',
          isPhysics: false,
          sourceLabel: 'Hidden Drill Bank',
          marks,
          answerOnly: false,
          prompt: q.prompt,
          diagramSvg: q.diagramSvg || '',
          solution: q.solution || '',
          rubric: '',
          scratchpadKey: `mixed-hidden-${q.id}`
        });
      }
      continue;
    }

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

    // 2. Open-ended drills matching this module code (non-A-Level tracks only)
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

function shuffleArr(arr, rng = Math.random) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function filterReasonableQuestions(arr, maxPerQ = 14) {
  const struct = arr.filter((q) => !q.isMcq && q.marks >= 2 && q.marks <= maxPerQ);
  if (struct.length > 0) return struct;
  const anyStruct = arr.filter((q) => !q.isMcq);
  return anyStruct.length > 0 ? anyStruct : arr;
}

/**
 * Assemble a balanced mini-paper across N chosen topics following top-JC paper expectations:
 * - Hits targetMarks within [minMarks, maxMarks]
 * - Caps threshold-n ("least positive integer n") questions to at most 1 per drill
 * - Encourages a warm-up (<=7m) + multi-stage capstone (>=9m/10m) spread on 40m/60m drills
 * - Avoids recently seen drill questions where fresh alternatives exist
 * - Orders questions in a realistic paper progression (lighter warm-up -> heavier finale)
 */
function pickQuestionsForTopics(topicPools, preset, recentUids = new Set(), rng = Math.random) {
  const k = topicPools.length;
  if (k === 0) return [];

  const maxCandPerTopic = k <= 2 ? 16 : k === 3 ? 10 : 7;
  const candidateLists = topicPools.map((rawPool) => {
    const reasonable = filterReasonableQuestions(rawPool, preset.durationMin >= 60 ? 15 : 14);
    if (!reasonable.length) return [];
    const fresh = shuffleArr(reasonable.filter((q) => !recentUids.has(q.uid)), rng);
    const seen = shuffleArr(reasonable.filter((q) => recentUids.has(q.uid)), rng);
    // Keep a diverse mark spread inside the candidate sample so warm-ups and capstones are always represented
    const combined = [...fresh, ...seen];
    if (combined.length <= maxCandPerTopic) return combined;
    const byMarks = combined.slice().sort((a, b) => a.marks - b.marks);
    const picked = [];
    const pickedUids = new Set();
    const take = (q) => {
      if (q && !pickedUids.has(q.uid) && picked.length < maxCandPerTopic) {
        picked.push(q);
        pickedUids.add(q.uid);
      }
    };
    // Always include lightest + heaviest + median candidates alongside fresh random picks
    take(byMarks[0]);
    take(byMarks[byMarks.length - 1]);
    take(byMarks[Math.floor(byMarks.length / 2)]);
    for (const q of combined) take(q);
    return picked;
  });

  if (candidateLists.some((c) => c.length === 0)) return [];

  const { targetMarks, minMarks, maxMarks } = preset;
  const wantCapstoneMarks = k >= 4 ? 10 : k === 3 ? 9 : 0;

  const scoreCombo = (qs) => {
    let sum = 0;
    let thresholdCount = 0;
    let recentHits = 0;
    let minQ = Infinity;
    let maxQ = -Infinity;
    for (const q of qs) {
      sum += q.marks;
      if (q.marks < minQ) minQ = q.marks;
      if (q.marks > maxQ) maxQ = q.marks;
      if (isThresholdNQuestion(q)) thresholdCount += 1;
      if (recentUids.has(q.uid)) recentHits += 1;
    }
    const diff = Math.abs(sum - targetMarks);
    let penalty = diff * 12;
    if (sum < minMarks || sum > maxMarks) penalty += 60;
    // Enforce paper anti-repetition rule: at most 1 threshold-n question per drill
    if (thresholdCount > 1) penalty += 500 * (thresholdCount - 1);
    penalty += recentHits * 16;
    // Encourage genuine paper progression (warm-up + multi-stage capstone) on 40m / 1h drills
    if (k >= 3) {
      if (minQ > 7) penalty += 14;
      if (maxQ < wantCapstoneMarks) penalty += 14;
    }
    return { qs, sum, diff, penalty };
  };

  const combos = [];
  const current = new Array(k);
  const dfs = (idx) => {
    if (idx === k) {
      combos.push(scoreCombo(current.slice()));
      return;
    }
    const list = candidateLists[idx];
    for (let i = 0; i < list.length; i++) {
      current[idx] = list[i];
      dfs(idx + 1);
    }
  };
  dfs(0);

  // For 2-topic sprints, also consider 3-question combos if 1-per-topic falls short of minMarks (e.g. small-mark tracks)
  if (k === 2 && combos.length && Math.min(...combos.map((c) => c.penalty)) > 25) {
    const [candA, candB] = candidateLists;
    const limA = Math.min(candA.length, 8);
    const limB = Math.min(candB.length, 8);
    for (let i = 0; i < limA; i++) {
      for (let j = i + 1; j < limA; j++) {
        for (let m = 0; m < limB; m++) {
          const c = scoreCombo([candA[i], candB[m], candA[j]]);
          c.penalty += 4;
          combos.push(c);
        }
      }
    }
    for (let i = 0; i < limB; i++) {
      for (let j = i + 1; j < limB; j++) {
        for (let m = 0; m < limA; m++) {
          const c = scoreCombo([candA[m], candB[i], candB[j]]);
          c.penalty += 4;
          combos.push(c);
        }
      }
    }
  }

  combos.sort((x, y) => x.penalty - y.penalty);
  const bestPenalty = combos[0].penalty;
  const topTied = combos.filter((c) => c.penalty <= bestPenalty + 4).slice(0, 6);
  const chosen = topTied[Math.floor(rng() * topTied.length)] || combos[0];

  // Realistic paper order: ascending by marks (warm-up first, capstone last), random tie-breaks so topic order stays hidden
  const ordered = chosen.qs
    .map((q) => ({ q, tie: rng() }))
    .sort((a, b) => (a.q.marks !== b.q.marks ? a.q.marks - b.q.marks : a.tie - b.tie))
    .map((item, idx) => ({
      ...item.q,
      num: idx + 1
    }));

  return ordered;
}

/**
 * Generate a timed Mixed Drill (20m / 40m / 1h) with scaling topic counts & paper-grade standards.
 */
export function generateMixedDrill(
  state,
  { subjectFilter = 'all', onlyLearnt = true, durationMin = 20, rng = Math.random } = {}
) {
  const preset = getDrillPreset(durationMin);
  const pool = getTopicQuestionPool();
  const analytics = computeTopicAnalytics(state);

  const eligibleAll = ALL_TRACKABLE_TOPICS.filter((t) => {
    if (!isPillarEnabled(state, t.pillar)) return false;
    if (!matchesScope(t, subjectFilter)) return false;
    const qs = pool.get(t.id) || [];
    return qs.length > 0;
  }).map((t) => analytics.get(t.id));

  if (eligibleAll.length < 2) {
    return { error: 'Need at least 2 topics with questions in this subject filter.' };
  }

  const targetTopics = Math.min(preset.topicCount, eligibleAll.length);
  const learntPool = eligibleAll.filter((t) => t.status.learnt);
  const pickedTopics = [];
  const pickedIds = new Set();
  const notes = [];

  if (targetTopics < preset.topicCount) {
    notes.push(`This track has ${eligibleAll.length} topics, so all ${targetTopics} topics were included.`);
  }

  if (onlyLearnt) {
    if (learntPool.length >= targetTopics) {
      let remaining = learntPool.slice();
      while (pickedTopics.length < targetTopics && remaining.length > 0) {
        const pick = weightedPickOne(remaining, rng);
        pickedTopics.push(pick);
        pickedIds.add(pick.id);
        remaining = remaining.filter((t) => t.id !== pick.id);
      }
    } else if (learntPool.length > 0) {
      for (const t of learntPool) {
        pickedTopics.push(t);
        pickedIds.add(t.id);
      }
      const needed = targetTopics - pickedTopics.length;
      let rest = eligibleAll.filter((t) => !pickedIds.has(t.id));
      while (pickedTopics.length < targetTopics && rest.length > 0) {
        const pick = weightedPickOne(rest, rng);
        pickedTopics.push(pick);
        pickedIds.add(pick.id);
        rest = rest.filter((t) => t.id !== pick.id);
      }
      notes.push(
        `Only ${learntPool.length} ${learntPool.length === 1 ? 'topic was' : 'topics were'} checked as Learnt in this track, so ${needed} additional priority ${needed === 1 ? 'topic was' : 'topics were'} paired in.`
      );
    } else {
      let remaining = eligibleAll.slice();
      while (pickedTopics.length < targetTopics && remaining.length > 0) {
        const pick = weightedPickOne(remaining, rng);
        pickedTopics.push(pick);
        pickedIds.add(pick.id);
        remaining = remaining.filter((t) => t.id !== pick.id);
      }
      notes.push('No topics were checked as Learnt in this track yet, so topics were drawn from the full track.');
    }
  } else {
    let remaining = eligibleAll.slice();
    while (pickedTopics.length < targetTopics && remaining.length > 0) {
      const pick = weightedPickOne(remaining, rng);
      pickedTopics.push(pick);
      pickedIds.add(pick.id);
      remaining = remaining.filter((t) => t.id !== pick.id);
    }
  }

  // Collect recently seen question UIDs from the last 3 saved drills to maximize freshness
  const recentUids = new Set();
  for (const h of (state?.mixedDrillHistory || []).slice(-3)) {
    if (Array.isArray(h?.questionUids)) {
      for (const uid of h.questionUids) recentUids.add(uid);
    }
  }

  const questions = pickQuestionsForTopics(
    pickedTopics.map((t) => pool.get(t.id) || []),
    preset,
    recentUids,
    rng
  );
  const totalMarks = questions.reduce((acc, q) => acc + (Number(q.marks) || 0), 0);

  return {
    id: `md-${Date.now()}-${Math.floor(rng() * 10000)}`,
    startedAt: Date.now(),
    durationMin: preset.durationMin,
    durationLabel: preset.shortLabel,
    durationSec: preset.durationMin * 60,
    timerSec: preset.durationMin * 60,
    timerRunning: true,
    strictMode: false,
    subjectFilter,
    fallbackNote: notes.join(' '),
    topics: pickedTopics.map((t) => ({
      id: t.id,
      code: t.code,
      title: t.title,
      pillar: t.pillar,
      reasons: t.reasons
    })),
    totalMarks,
    questions,
    answers: {},
    scores: {},
    revealed: {},
    saved: false
  };
}
