// Main Application Controller for "Professional Gambling"
import { ALL_MODULES, isSafeImageDataUrl, renderCurriculumView } from './components/curriculum-view.js';
import { renderQuizView } from './components/quiz-view.js';
import { ALL_EXAMS, buildExamCatalog, renderExamView, stopExamTimer } from './components/exam-view.js';
import { renderFormulaSheetView, clearFlashcardKeyHandler } from './components/formula-sheet-view.js';
import { unmountMathLab } from './components/math-labs.js';
import { openScratchpad } from './components/scratchpad-view.js';
import { openNotebook } from './components/notebook-view.js';
import {
  ALL_PHYSICS_MODULES,
  ALL_PHYSICS_TESTS,
  renderPhysicsView,
  stopPhysicsTimer
} from './components/physics-view.js';
import { renderStudyHubView, stopMixedDrillTimer } from './components/study-hub-view.js';
import { VALID_TOPIC_IDS } from './components/mixed-drill-engine.js';
import { openGlobalSearch, closeGlobalSearch, isGlobalSearchOpen } from './components/global-search.js';
import {
  SYLLABUS_TRACKS,
  SYLLABUS_PRESETS,
  ALL_SYLLABUS_IDS,
  sanitizeEnabledSyllabuses,
  isPillarEnabled
} from './data/syllabus-filter.js';
import {
  sanitizeStrokes,
  copyOrShareImageDataUrl,
  saveProgressMirror,
  loadProgressMirror
} from './data/notebook-store.js';

const STORAGE_KEY = 'pg_quant_academy_v1';
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
let lastQuotaToastAt = 0;
// Start loading IndexedDB mirror immediately at module evaluation so handwritten work is ready before first paint
const earlyMirrorPromise = loadProgressMirror().catch(() => null);

const isPlainObj = (v) => Boolean(v && typeof v === 'object' && !Array.isArray(v));
const hasOwn = (obj, k) => Boolean(obj && Object.prototype.hasOwnProperty.call(obj, k));

function sanitizeBoolMap(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    if (v) out[k] = true;
  }
  return out;
}

function sanitizeStringMap(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    if (typeof v === 'string') out[k] = v;
  }
  return out;
}

function sanitizeQuizAnswers(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    if (v === 'mastered' || (typeof v === 'number' && Number.isFinite(v))) {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeDrillResponses(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k) || !isPlainObj(v)) continue;
    out[k] = {
      text: typeof v.text === 'string' ? v.text : '',
      showModel: Boolean(v.showModel)
    };
  }
  return out;
}

function sanitizeExamRecords(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [examId, rec] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(examId) || !hasOwn(ALL_EXAMS, examId) || !isPlainObj(rec)) continue;
    const exam = ALL_EXAMS[examId];
    const qMap = new Map((exam.questions || []).map((q) => [String(q.num), q]));
    const answers = {};
    const scores = {};
    const revealed = {};
    const qTimeSec = {};

    if (isPlainObj(rec.answers)) {
      for (const [qKey, val] of Object.entries(rec.answers)) {
        if (!qMap.has(qKey)) continue;
        if (typeof val === 'string') answers[qKey] = val;
        else if (typeof val === 'number' && Number.isFinite(val)) answers[qKey] = String(val);
      }
    }
    if (isPlainObj(rec.scores)) {
      for (const [qKey, val] of Object.entries(rec.scores)) {
        const q = qMap.get(qKey);
        if (!q) continue;
        if (val === '' || val === null || val === undefined || typeof val === 'boolean') continue;
        if (typeof val === 'string' && val.trim() === '') continue;
        const num = Number(val);
        if (!Number.isFinite(num)) continue;
        const clamped = Math.max(0, Math.min(q.marks, num));
        scores[qKey] = exam.answerOnly ? Math.round(clamped) : Math.round(clamped * 100) / 100;
      }
    }
    if (isPlainObj(rec.revealed)) {
      for (const [qKey, val] of Object.entries(rec.revealed)) {
        if (!qMap.has(qKey)) continue;
        if (val) revealed[qKey] = true;
      }
    }
    if (isPlainObj(rec.qTimeSec)) {
      for (const [qKey, val] of Object.entries(rec.qTimeSec)) {
        if (!qMap.has(qKey)) continue;
        const n = Math.round(Number(val));
        if (Number.isFinite(n) && n > 0 && n <= 28800) qTimeSec[qKey] = n;
      }
    }
    out[examId] = { answers, scores, revealed, qTimeSec };
  }
  return out;
}

function sanitizeHandwrittenAnswers(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k) || !isPlainObj(v)) continue;
    const strokes = sanitizeStrokes(v.strokes);
    const imageDataUrl = isSafeImageDataUrl(v.imageDataUrl) ? v.imageDataUrl : undefined;
    if (!strokes.length && !imageDataUrl) continue;
    out[k] = {
      strokes,
      ...(imageDataUrl ? { imageDataUrl } : {}),
      updatedAt: Number.isFinite(Number(v.updatedAt)) ? Number(v.updatedAt) : Date.now()
    };
  }
  return out;
}

function sanitizePhysicsMcqRecords(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [paperId, rec] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(paperId) || !hasOwn(ALL_PHYSICS_TESTS, paperId) || !isPlainObj(rec)) continue;
    const test = ALL_PHYSICS_TESTS[paperId];
    if (!test || test.testKind !== 'mcq') continue;
    const validQs = new Set((test.questions || []).map((q) => String(q.num)));
    const choices = {};
    if (isPlainObj(rec.choices)) {
      for (const [qKey, val] of Object.entries(rec.choices)) {
        if (FORBIDDEN_KEYS.has(qKey) || !validQs.has(qKey)) continue;
        if (val === '' || val === null || val === undefined || typeof val === 'boolean') continue;
        if (typeof val === 'string' && val.trim() === '') continue;
        const n = Number(val);
        if (Number.isInteger(n) && n >= 0 && n <= 3) choices[qKey] = n;
      }
    }
    out[paperId] = { choices, submitted: Boolean(rec.submitted) };
  }
  return out;
}

function sanitizePhysicsTestRecords(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [testId, rec] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(testId) || !hasOwn(ALL_PHYSICS_TESTS, testId) || !isPlainObj(rec)) continue;
    const test = ALL_PHYSICS_TESTS[testId];
    const qMap = new Map((test.questions || []).map((q) => [String(q.num), q]));
    const answers = {};
    const scores = {};
    const revealed = {};
    const qTimeSec = {};
    if (isPlainObj(rec.answers)) {
      for (const [qKey, val] of Object.entries(rec.answers)) {
        if (qMap.has(qKey) && typeof val === 'string') answers[qKey] = val;
      }
    }
    if (isPlainObj(rec.scores)) {
      for (const [qKey, val] of Object.entries(rec.scores)) {
        const q = qMap.get(qKey);
        if (!q || val === '' || val === null || val === undefined || typeof val === 'boolean') continue;
        const n = Number(val);
        if (!Number.isFinite(n)) continue;
        scores[qKey] = Math.round(Math.max(0, Math.min(q.marks, n)) * 100) / 100;
      }
    }
    if (isPlainObj(rec.revealed)) {
      for (const [qKey, val] of Object.entries(rec.revealed)) {
        if (qMap.has(qKey) && val) revealed[qKey] = true;
      }
    }
    out[testId] = { answers, scores, revealed };
  }
  return out;
}

function sanitizeReviewSrs(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k) || !isPlainObj(v)) continue;
    const box = Number(v.box);
    const nextReviewAt = Number(v.nextReviewAt);
    if (!Number.isInteger(box) || box < 1 || box > 5) continue;
    out[k] = {
      box,
      nextReviewAt: Number.isFinite(nextReviewAt) ? nextReviewAt : Date.now()
    };
  }
  return out;
}

function sanitizeTopicStatus(raw) {
  const out = {};
  if (!isPlainObj(raw)) return out;
  for (const [topicId, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(topicId) || !VALID_TOPIC_IDS.has(topicId) || !isPlainObj(v)) continue;
    const learnt = Boolean(v.learnt);
    const tested = Boolean(v.tested);
    const level = ['weak', 'average', 'mastered'].includes(v.level) ? v.level : '';
    if (!learnt && !tested && !level) continue;
    out[topicId] = { learnt, tested, level };
  }
  return out;
}

function sanitizeMixedDrillHistory(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const entry of raw.slice(-100)) {
    if (!isPlainObj(entry)) continue;
    const totalMarks = Number(entry.totalMarks);
    const scoredMarks = Number(entry.scoredMarks);
    if (!Number.isFinite(totalMarks) || totalMarks <= 0 || !Number.isFinite(scoredMarks)) continue;
    const perTopic = {};
    if (isPlainObj(entry.perTopic)) {
      for (const [tid, st] of Object.entries(entry.perTopic)) {
        if (FORBIDDEN_KEYS.has(tid) || !VALID_TOPIC_IDS.has(tid) || !isPlainObj(st)) continue;
        const sc = Number(st.scored);
        const pos = Number(st.possible);
        if (Number.isFinite(sc) && Number.isFinite(pos) && pos > 0) {
          perTopic[tid] = {
            scored: Math.max(0, Math.min(pos, Math.round(sc * 100) / 100)),
            possible: Math.round(pos * 100) / 100
          };
        }
      }
    }
    const topics = Array.isArray(entry.topics)
      ? entry.topics
          .filter((t) => isPlainObj(t) && typeof t.id === 'string' && VALID_TOPIC_IDS.has(t.id))
          .map((t) => ({
            id: t.id,
            code: typeof t.code === 'string' ? t.code : '',
            title: typeof t.title === 'string' ? t.title : '',
            pillar: typeof t.pillar === 'string' ? t.pillar : 'math'
          }))
      : [];
    const durationMin = [20, 40, 60].includes(Number(entry.durationMin)) ? Number(entry.durationMin) : 20;
    const questionUids = Array.isArray(entry.questionUids)
      ? entry.questionUids.filter((u) => typeof u === 'string' && u.length > 0 && u.length <= 120).slice(0, 12)
      : [];
    out.push({
      id: typeof entry.id === 'string' ? entry.id : `md-${out.length + 1}`,
      finishedAt: Number.isFinite(Number(entry.finishedAt)) ? Number(entry.finishedAt) : Date.now(),
      durationMin,
      subjectFilter: typeof entry.subjectFilter === 'string' ? entry.subjectFilter : 'all',
      topics,
      questionUids,
      totalMarks: Math.round(totalMarks * 100) / 100,
      scoredMarks: Math.max(0, Math.min(totalMarks, Math.round(scoredMarks * 100) / 100)),
      perTopic
    });
  }
  return out;
}

function loadSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return isPlainObj(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function sanitizeDrillPacing(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k) || !isPlainObj(v)) continue;
    const elapsedSec = Math.max(0, Math.min(7200, Math.round(Number(v.elapsedSec) || 0)));
    const marks = Math.max(1, Math.min(30, Number(v.marks) || 6));
    const tier = ['technical', 'intermediate', 'prelim'].includes(v.tier) ? v.tier : 'intermediate';
    if (elapsedSec > 0) {
      out[k] = { elapsedSec, marks, tier, updatedAt: Number(v.updatedAt) || Date.now() };
    }
  }
  return out;
}

function buildMirrorSnapshot() {
  return {
    selectedModuleId: state.selectedModuleId,
    selectedExamId: state.selectedExamId,
    examDifficulty: state.examDifficulty,
    completedModules: state.completedModules,
    quizAnswers: state.quizAnswers,
    drillResponses: state.drillResponses,
    workedNotes: state.workedNotes,
    moduleNotes: state.moduleNotes,
    knownFormulas: state.knownFormulas,
    examRecords: state.examRecords,
    handwrittenAnswers: state.handwrittenAnswers,
    scratchpadTheme: state.scratchpadTheme,
    scratchpadPaper: state.scratchpadPaper,
    physicsSelectedTopicId: state.physicsSelectedTopicId,
    physicsSelectedTestId: state.physicsSelectedTestId,
    physicsCompleted: state.physicsCompleted,
    physicsNotes: state.physicsNotes,
    physicsPracticeMastered: state.physicsPracticeMastered,
    physicsPracticeResponses: state.physicsPracticeResponses,
    physicsMcqRecords: state.physicsMcqRecords,
    physicsTestRecords: state.physicsTestRecords,
    reviewFlags: state.reviewFlags,
    reviewSrs: state.reviewSrs,
    reviewResolved: state.reviewResolved,
    topicStatus: state.topicStatus,
    mixedDrillHistory: state.mixedDrillHistory,
    enabledSyllabuses: state.enabledSyllabuses,
    drillPacing: state.drillPacing
  };
}

function persistState(partial, { silent = false } = {}) {
  const cur = loadSaved();
  // Keep heavy handwrittenAnswers (base64 PNGs + strokes) in IndexedDB so localStorage stays tiny & never hits 5MB quota
  const lightPartial = { ...partial };
  delete lightPartial.handwrittenAnswers;
  const lightCur = { ...cur };
  delete lightCur.handwrittenAnswers;
  const nextLight = { ...lightCur, ...lightPartial };

  let lsOk = true;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextLight));
  } catch {
    lsOk = false;
    if (!silent) {
      const now = Date.now();
      if (now - lastQuotaToastAt > 4000) {
        lastQuotaToastAt = now;
        showToast(
          'Browser storage is tight — mirroring progress to IndexedDB. Consider exporting a JSON backup.',
          'info'
        );
      }
    }
  }

  // Always mirror full progress (including handwrittenAnswers) into IndexedDB (hundreds of MB quota)
  const fullSnap = { ...buildMirrorSnapshot(), ...partial };
  saveProgressMirror(fullSnap);
  return lsOk || 'handwrittenAnswers' in partial;
}

function getStorageUsageText() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const kb = (raw.length * 2) / 1024; // UTF-16 bytes in localStorage
    const mb = kb / 1024;
    const hwCount = Object.keys(state.handwrittenAnswers || {}).length;
    const sizeStr = mb >= 1 ? `${mb.toFixed(2)} MB` : `${kb.toFixed(0)} KB`;
    return `Local storage used: ~${sizeStr} (~5 MB browser limit) · ${hwCount} handwritten page${hwCount === 1 ? '' : 's'} saved`;
  } catch {
    return '';
  }
}

const saved = loadSaved();
const defaultModuleId = ALL_MODULES[0].id;
const validModuleIds = new Set(ALL_MODULES.map((m) => m.id));
const firstExamId = Object.keys(ALL_EXAMS)[0] || defaultModuleId;

const state = {
  activeTab: 'academy', // 'academy' | 'quiz' | 'exams' | 'formulas'
  academyFilter: 'all',
  academySearch: '',
  selectedModuleId:
    typeof saved.selectedModuleId === 'string' && validModuleIds.has(saved.selectedModuleId)
      ? saved.selectedModuleId
      : defaultModuleId,
  completedModules: sanitizeBoolMap(saved.completedModules),
  moduleNotes: sanitizeStringMap(saved.moduleNotes),
  knownFormulas: sanitizeBoolMap(saved.knownFormulas),
  examRecords: sanitizeExamRecords(saved.examRecords),
  examDifficulty: saved.examDifficulty === 'standard' ? 'standard' : 'prelim',
  selectedExamId:
    typeof saved.selectedExamId === 'string' && hasOwn(ALL_EXAMS, saved.selectedExamId)
      ? saved.selectedExamId
      : firstExamId,
  examSearch: '',
  examTopicFilter: null,
  examTimerSec: undefined,
  examTimerRunning: false,
  examActiveQTab: 1,
  formulaMode: 'sheet',
  formulaFilter: 'all',
  formulaSearch: '',
  formulaUnmasteredOnly: false,
  flashcardIdx: 0,
  flashcardFlipped: false,
  quizMode: 'drill',
  btCategoryFilter: 'all',
  btDifficultyFilter: 'all',
  btFocusId: '',
  selectedWorkedId: 'wp-ito-gbm',
  workedNotes: sanitizeStringMap(saved.workedNotes),
  showRefSol: false,
  drillFilter: 'all',
  drillTierFilter: 'all',
  quizCourseFilter: '',
  quizAnswers: sanitizeQuizAnswers(saved.quizAnswers),
  drillResponses: sanitizeDrillResponses(saved.drillResponses),
  drillPacing: sanitizeDrillPacing(saved.drillPacing),
  enabledSyllabuses: sanitizeEnabledSyllabuses(saved.enabledSyllabuses),
  handwrittenAnswers: sanitizeHandwrittenAnswers(saved.handwrittenAnswers),
  scratchpadTheme: saved.scratchpadTheme === 'dark' ? 'dark' : 'light',
  scratchpadPaper: ['grid', 'dots', 'ruled', 'blank'].includes(saved.scratchpadPaper)
    ? saved.scratchpadPaper
    : 'grid',
  // Physics is Easy (H2 Physics 9478)
  physicsSubtab: 'learn',
  physicsSectionFilter: 'all',
  physicsSearch: '',
  physicsSelectedTopicId:
    typeof saved.physicsSelectedTopicId === 'string' &&
    ALL_PHYSICS_MODULES.some((m) => m.id === saved.physicsSelectedTopicId)
      ? saved.physicsSelectedTopicId
      : ALL_PHYSICS_MODULES[0]?.id,
  // Review & Radar (Mistake Bank + SRS + Active Recall + Hints + Topic Tracker + Mixed Drill)
  reviewFlags: sanitizeBoolMap(saved.reviewFlags),
  reviewSrs: sanitizeReviewSrs(saved.reviewSrs),
  reviewResolved: sanitizeBoolMap(saved.reviewResolved),
  topicStatus: sanitizeTopicStatus(saved.topicStatus),
  mixedDrillHistory: sanitizeMixedDrillHistory(saved.mixedDrillHistory),
  activeMixedDrill: null,
  hubSubtab: 'tracker',
  hubFilter: 'due',
  hubSearch: '',
  trackerFilter: 'all',
  trackerStatusFilter: 'all',
  trackerSearch: '',
  drillScope: 'all',
  drillDurationMin: 20,
  drillOnlyLearnt: true,
  activeRecallAnswers: {},
  shownHints: {},
  physicsCompleted: sanitizeBoolMap(saved.physicsCompleted),
  physicsNotes: sanitizeStringMap(saved.physicsNotes),
  physicsTryRevealed: {},
  physicsPracticeSection: 'all',
  physicsPracticeTopic: 'all',
  physicsPracticeMastered: sanitizeBoolMap(saved.physicsPracticeMastered),
  physicsPracticeResponses: sanitizeDrillResponses(saved.physicsPracticeResponses),
  physicsSelectedTestId:
    typeof saved.physicsSelectedTestId === 'string' && hasOwn(ALL_PHYSICS_TESTS, saved.physicsSelectedTestId)
      ? saved.physicsSelectedTestId
      : Object.keys(ALL_PHYSICS_TESTS)[0],
  physicsMcqRecords: sanitizePhysicsMcqRecords(saved.physicsMcqRecords),
  physicsTestRecords: sanitizePhysicsTestRecords(saved.physicsTestRecords),
  physicsTimerSec: undefined,
  physicsTimerRunning: false,
  physicsTimerTestId: undefined,
  physicsFormulaMode: 'sheet',
  physicsFormulaSection: 'all',
  physicsDefIdx: 0,
  physicsDefFlipped: false
};

function showToast(message, type = 'info') {
  const host = document.getElementById('toastContainer');
  if (!host) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 300);
  }, 3400);
}

async function dataUrlToPngBlob(dataUrl) {
  if (!isSafeImageDataUrl(dataUrl)) {
    throw new Error('Unsafe image data URL');
  }
  if (dataUrl.startsWith('data:image/png;base64,')) {
    return (await fetch(dataUrl)).blob();
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const ctx = c.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      c.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('toBlob failed'))), 'image/png');
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

const callbacks = {
  updateState(patch, opts = {}) {
    let prevSelStart = null;
    let prevSelEnd = null;
    if (opts.preserveFocusId) {
      const prevInp = document.getElementById(opts.preserveFocusId);
      if (prevInp && typeof prevInp.selectionStart === 'number') {
        prevSelStart = prevInp.selectionStart;
        prevSelEnd = typeof prevInp.selectionEnd === 'number' ? prevInp.selectionEnd : prevSelStart;
      }
    }
    Object.assign(state, patch);
    if (patch.selectedModuleId) persistState({ selectedModuleId: state.selectedModuleId });
    if (patch.selectedExamId) persistState({ selectedExamId: state.selectedExamId });
    if (patch.examDifficulty) persistState({ examDifficulty: state.examDifficulty });
    if (patch.physicsSelectedTopicId) persistState({ physicsSelectedTopicId: state.physicsSelectedTopicId });
    if (patch.physicsSelectedTestId) persistState({ physicsSelectedTestId: state.physicsSelectedTestId });
    if (!opts.skipRerender) {
      renderActiveView();
    }
    if (opts.preserveFocusId) {
      const inp = document.getElementById(opts.preserveFocusId);
      if (inp) {
        inp.focus();
        const len = inp.value?.length || 0;
        const start = prevSelStart !== null ? Math.min(prevSelStart, len) : len;
        const end = prevSelEnd !== null ? Math.min(prevSelEnd, len) : len;
        inp.setSelectionRange?.(start, end);
      }
    }
  },
  toggleModuleComplete(modId, opts = {}) {
    const prev = Boolean(state.completedModules[modId]);
    state.completedModules[modId] = !prev;
    const ok = persistState({ completedModules: state.completedModules });
    if (!ok) {
      state.completedModules[modId] = prev;
      return false;
    }
    showToast(
      state.completedModules[modId] ? 'Module marked complete! +100 Quant XP' : 'Module marked incomplete.',
      'success'
    );
    updateHeaderStats();
    if (!opts.skipRerender) renderActiveView();
    return true;
  },
  recordQuizAnswer(qid, optionIdx) {
    state.quizAnswers[qid] = optionIdx;
    persistState({ quizAnswers: state.quizAnswers });
    renderActiveView();
  },
  saveDrillResponse(qid, text) {
    if (!isPlainObj(state.drillResponses)) state.drillResponses = {};
    const cur = isPlainObj(state.drillResponses[qid]) ? state.drillResponses[qid] : {};
    state.drillResponses[qid] = { ...cur, text: String(text ?? '') };
    return persistState({ drillResponses: state.drillResponses });
  },
  saveDrillPacing(qid, entry) {
    if (!isPlainObj(state.drillPacing)) state.drillPacing = {};
    if (!entry || !(Number(entry.elapsedSec) > 0)) {
      delete state.drillPacing[qid];
    } else {
      state.drillPacing[qid] = {
        elapsedSec: Math.round(Number(entry.elapsedSec)),
        marks: Number(entry.marks) || 6,
        tier: entry.tier || 'intermediate',
        updatedAt: Date.now()
      };
    }
    return persistState({ drillPacing: state.drillPacing }, { silent: true });
  },
  saveWorkedNote(wpId, text) {
    if (!isPlainObj(state.workedNotes)) state.workedNotes = {};
    state.workedNotes[wpId] = String(text ?? '');
    return persistState({ workedNotes: state.workedNotes });
  },
  resetQuizAnswers() {
    state.quizAnswers = {};
    persistState({ quizAnswers: {} });
    renderActiveView();
  },
  saveGradingHistory(hist) {
    state.gradingHistory = hist;
    persistState({ gradingHistory: hist });
  },
  switchTab(tab) {
    setTab(tab);
  },
  openQuizForModule(mod, tier = 'all') {
    state.quizCourseFilter = mod.code;
    state.drillFilter = 'all';
    state.drillTierFilter = ['technical', 'intermediate', 'prelim'].includes(tier) ? tier : 'all';
    state.quizMode = 'drill';
    setTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  openMixedDrillForModule(mod) {
    state.hubSubtab = 'tracker';
    if (mod?.pillar) {
      state.drillScope = ['h2math', 'h2fm', 'h3math', 'olympiad'].includes(mod.pillar) ? mod.pillar : 'all';
    }
    setTab('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  openExamForModule(mod) {
    stopExamTimer();
    const isALevelTopic = ['h2math', 'h2fm', 'h3math'].includes(mod.pillar);
    const isOlyTopic = mod.pillar === 'olympiad';
    const targetExamId = isALevelTopic
      ? (hasOwn(ALL_EXAMS, `${mod.id}-a`) ? `${mod.id}-a` : `${mod.id}-prelim`)
      : isOlyTopic
        ? `${mod.id}-a`
        : mod.id;
    const targetEx = hasOwn(ALL_EXAMS, targetExamId) ? ALL_EXAMS[targetExamId] : null;
    state.selectedExamId = targetEx ? targetExamId : firstExamId;
    state.examFilter = isALevelTopic || isOlyTopic ? mod.pillar : 'nus';
    state.examTypeFilter = isALevelTopic || isOlyTopic ? 'topic' : 'module';
    state.examTopicFilter = { id: mod.id, code: mod.code, title: mod.title };
    state.examSearch = '';
    state.examTimerRunning = false;
    state.examTimerExamId = state.selectedExamId;
    state.examTimerSec = ((targetEx && targetEx.durationMins) || (isALevelTopic || isOlyTopic ? 90 : 120)) * 60;
    persistState({ selectedExamId: state.selectedExamId });
    setTab('exams');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  saveExamField(examId, field, qNum, value, rerender = false) {
    if (!hasOwn(ALL_EXAMS, examId)) return false;
    if (!isPlainObj(state.examRecords[examId])) {
      state.examRecords[examId] = { answers: {}, scores: {}, revealed: {}, qTimeSec: {} };
    }
    if (!isPlainObj(state.examRecords[examId][field])) {
      state.examRecords[examId][field] = {};
    }
    if (value === '' || value === undefined || value === null) {
      delete state.examRecords[examId][field][qNum];
    } else {
      state.examRecords[examId][field][qNum] = value;
    }
    const ok = persistState({ examRecords: state.examRecords }, { silent: field === 'qTimeSec' });
    if (rerender) renderActiveView();
    return ok;
  },
  saveExamFieldsBatch(examId, field, entriesObj) {
    if (!hasOwn(ALL_EXAMS, examId) || !isPlainObj(entriesObj)) return false;
    if (!isPlainObj(state.examRecords[examId])) {
      state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    }
    if (!isPlainObj(state.examRecords[examId][field])) {
      state.examRecords[examId][field] = {};
    }
    for (const [qNum, value] of Object.entries(entriesObj)) {
      if (value === '' || value === undefined || value === null) {
        delete state.examRecords[examId][field][qNum];
      } else {
        state.examRecords[examId][field][qNum] = value;
      }
    }
    return persistState({ examRecords: state.examRecords });
  },
  setExamRevealedAll(examId, revealedObj) {
    if (!hasOwn(ALL_EXAMS, examId)) return;
    if (!isPlainObj(state.examRecords[examId])) {
      state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    }
    state.examRecords[examId].revealed = isPlainObj(revealedObj) ? revealedObj : {};
    persistState({ examRecords: state.examRecords });
    renderActiveView();
  },
  clearExamRecord(examId) {
    if (!hasOwn(ALL_EXAMS, examId)) return;
    state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    persistState({ examRecords: state.examRecords });
    renderActiveView();
  },
  saveModuleNote(modId, text) {
    state.moduleNotes[modId] = String(text ?? '');
    return persistState({ moduleNotes: state.moduleNotes });
  },
  toggleFormulaKnown(id) {
    state.knownFormulas[id] = !state.knownFormulas[id];
    persistState({ knownFormulas: state.knownFormulas });
    renderActiveView();
  },
  setFormulaKnown(id, val) {
    state.knownFormulas[id] = Boolean(val);
    persistState({ knownFormulas: state.knownFormulas });
  },
  showToast(msg, type) {
    showToast(msg, type);
  },
  openScratchpadFor({ key, title, prompt, diagramSvg = '', attachMode = true, questionTabs = null, activeQuestionNum = null, getQuestionClockText = null, getLiveTimerText = null, onSwitchExamQuestion = null }) {
    let liveKey = key;
    const initial = state.handwrittenAnswers[liveKey] || {};
    const fmtClockSp = (sec) => {
      const s = Math.max(0, Math.floor(Number(sec) || 0));
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    };
    const defaultGetLiveTimerText = () => {
      if (state.activeTab === 'exams' && Number.isFinite(state.examTimerSec)) {
        return { text: `⏳ ${fmtClockSp(state.examTimerSec)}`, tone: state.examTimerSec <= 600 ? 'low' : '' };
      }
      if (state.activeTab === 'hub' && state.activeMixedDrill && Number.isFinite(state.activeMixedDrill.timerSec)) {
        return { text: `⏳ ${fmtClockSp(state.activeMixedDrill.timerSec)}`, tone: state.activeMixedDrill.timerSec <= 180 ? 'low' : '' };
      }
      if (state.activeTab === 'physics' && Number.isFinite(state.physicsTimerSec)) {
        return { text: `⏳ ${fmtClockSp(state.physicsTimerSec)}`, tone: state.physicsTimerSec <= 300 ? 'low' : '' };
      }
      if (state.activeTab === 'quiz' && typeof liveKey === 'string' && liveKey.startsWith('drill-')) {
        const qid = liveKey.slice(6);
        const clk = document.querySelector(`[data-pace-clock="${qid}"]`);
        if (clk) {
          const tone = clk.classList.contains('low') ? 'low' : clk.classList.contains('mid') ? 'mid' : clk.classList.contains('good') ? 'good' : '';
          return { text: `⏱ ${clk.textContent.trim()}`, tone };
        }
      }
      return null;
    };

    const saveQuestionCanvas = (targetKey, strokes, imageDataUrl) => {
      if (!strokes || !strokes.length) {
        if (state.handwrittenAnswers[targetKey]) {
          delete state.handwrittenAnswers[targetKey];
          persistState({ handwrittenAnswers: state.handwrittenAnswers }, { silent: true });
        }
        return;
      }
      const prev = state.handwrittenAnswers[targetKey] || {};
      const nextRec = {
        ...prev,
        strokes,
        updatedAt: Date.now()
      };
      if (imageDataUrl && isSafeImageDataUrl(imageDataUrl)) {
        nextRec.imageDataUrl = imageDataUrl;
      }
      state.handwrittenAnswers[targetKey] = nextRec;
      persistState({ handwrittenAnswers: state.handwrittenAnswers }, { silent: true });
    };

    openScratchpad({
      id: liveKey,
      title,
      prompt,
      diagramSvg,
      attachMode,
      questionTabs,
      activeQuestionNum,
      getQuestionClockText,
      getLiveTimerText: getLiveTimerText || defaultGetLiveTimerText,
      initialStrokes: initial.strokes || [],
      initialPaperTheme: state.scratchpadTheme || 'light',
      initialPaperStyle: state.scratchpadPaper || 'grid',
      showToast,
      onPrefsChange({ paperTheme, paperStyle }) {
        state.scratchpadTheme = paperTheme;
        state.scratchpadPaper = paperStyle;
        persistState({ scratchpadTheme: paperTheme, scratchpadPaper: paperStyle });
      },
      onSwitchQuestion(nextNum, { prevKey, strokes, imageDataUrl }) {
        saveQuestionCanvas(prevKey || liveKey, strokes, imageDataUrl);
        const nextTab = Array.isArray(questionTabs) ? questionTabs.find((t) => t.num === nextNum) : null;
        if (nextTab) liveKey = nextTab.key;
        onSwitchExamQuestion?.(nextNum);
        return state.handwrittenAnswers[liveKey]?.strokes || [];
      },
      onSaveDraft(strokes) {
        const live = state.handwrittenAnswers[liveKey];
        if (!strokes.length) {
          if (live) {
            delete state.handwrittenAnswers[liveKey];
            persistState({ handwrittenAnswers: state.handwrittenAnswers });
          }
          return;
        }
        state.handwrittenAnswers[liveKey] = {
          ...(live || {}),
          strokes
        };
        persistState({ handwrittenAnswers: state.handwrittenAnswers });
      },
      onClose({ strokes, dirty, getPreviewDataUrl }) {
        const live = state.handwrittenAnswers[liveKey];
        if (!strokes.length) {
          if (live) {
            delete state.handwrittenAnswers[liveKey];
            persistState({ handwrittenAnswers: state.handwrittenAnswers });
          }
          if (live || dirty || questionTabs) {
            renderActiveView();
          }
          return;
        }
        if ((dirty || questionTabs) && typeof getPreviewDataUrl === 'function') {
          const refreshed = getPreviewDataUrl();
          if (refreshed && isSafeImageDataUrl(refreshed)) {
            state.handwrittenAnswers[liveKey] = {
              ...(live || {}),
              strokes,
              imageDataUrl: refreshed,
              updatedAt: Date.now()
            };
            persistState({ handwrittenAnswers: state.handwrittenAnswers });
            renderActiveView();
          }
        }
      },
      onAttach({ key: attachKey, strokes, imageDataUrl }) {
        const targetKey = attachKey || liveKey;
        if (questionTabs) {
          saveQuestionCanvas(targetKey, strokes, imageDataUrl);
          renderActiveView();
          return true;
        }
        if (!isSafeImageDataUrl(imageDataUrl)) return false;
        const hadPrev = hasOwn(state.handwrittenAnswers, targetKey);
        const prevVal = state.handwrittenAnswers[targetKey];
        state.handwrittenAnswers[targetKey] = {
          strokes,
          imageDataUrl,
          updatedAt: Date.now()
        };
        const ok = persistState({ handwrittenAnswers: state.handwrittenAnswers });
        if (!ok) {
          if (hadPrev) state.handwrittenAnswers[targetKey] = prevVal;
          else delete state.handwrittenAnswers[targetKey];
          return false;
        }
        renderActiveView();
        return true;
      }
    });
  },
  removeHandwrittenAnswer(key) {
    delete state.handwrittenAnswers[key];
    persistState({ handwrittenAnswers: state.handwrittenAnswers });
    renderActiveView();
    showToast('Removed handwritten answer.', 'info');
  },
  async copyHandwrittenImage(key) {
    const dataUrl = state.handwrittenAnswers[key]?.imageDataUrl;
    if (!isSafeImageDataUrl(dataUrl)) return;
    await copyOrShareImageDataUrl(dataUrl, {
      filename: `${key.replace(/[^a-z0-9-_]/gi, '_')}.png`,
      showToast
    });
  },
  openSettingsModal() {
    openSettingsModal();
  },
  togglePhysicsTopicComplete(topicId) {
    const prev = Boolean(state.physicsCompleted[topicId]);
    state.physicsCompleted[topicId] = !prev;
    if (!persistState({ physicsCompleted: state.physicsCompleted })) {
      state.physicsCompleted[topicId] = prev;
      return;
    }
    showToast(state.physicsCompleted[topicId] ? 'Physics topic completed! ⚡' : 'Topic marked incomplete.', 'success');
    renderActiveView();
  },
  savePhysicsNote(topicId, text) {
    const hadPrev = hasOwn(state.physicsNotes, topicId);
    const prevVal = state.physicsNotes[topicId];
    state.physicsNotes[topicId] = String(text ?? '');
    const ok = persistState({ physicsNotes: state.physicsNotes });
    if (!ok) {
      if (hadPrev) state.physicsNotes[topicId] = prevVal;
      else delete state.physicsNotes[topicId];
    }
    return ok;
  },
  togglePhysicsPracticeMastered(qid) {
    const prev = Boolean(state.physicsPracticeMastered[qid]);
    state.physicsPracticeMastered[qid] = !prev;
    if (!persistState({ physicsPracticeMastered: state.physicsPracticeMastered })) {
      state.physicsPracticeMastered[qid] = prev;
      return false;
    }
    renderActiveView();
    return true;
  },
  savePhysicsPracticeResponse(qid, patch, rerender = false) {
    if (!isPlainObj(state.physicsPracticeResponses)) state.physicsPracticeResponses = {};
    const hadPrev = hasOwn(state.physicsPracticeResponses, qid);
    const prevVal = state.physicsPracticeResponses[qid];
    const cur = isPlainObj(prevVal) ? prevVal : {};
    state.physicsPracticeResponses[qid] = { ...cur, ...patch };
    const ok = persistState({ physicsPracticeResponses: state.physicsPracticeResponses });
    if (!ok) {
      if (hadPrev) state.physicsPracticeResponses[qid] = prevVal;
      else delete state.physicsPracticeResponses[qid];
      return false;
    }
    if (rerender) renderActiveView();
    return true;
  },
  setPhysicsMcqChoice(paperId, qNum, optIdx) {
    if (!hasOwn(ALL_PHYSICS_TESTS, paperId)) return false;
    const hadRec = hasOwn(state.physicsMcqRecords, paperId);
    const prevRec = hadRec ? { ...state.physicsMcqRecords[paperId], choices: { ...(state.physicsMcqRecords[paperId]?.choices || {}) } } : null;
    if (!isPlainObj(state.physicsMcqRecords[paperId])) {
      state.physicsMcqRecords[paperId] = { choices: {}, submitted: false };
    }
    state.physicsMcqRecords[paperId].choices[String(qNum)] = optIdx;
    if (!persistState({ physicsMcqRecords: state.physicsMcqRecords })) {
      if (hadRec) state.physicsMcqRecords[paperId] = prevRec;
      else delete state.physicsMcqRecords[paperId];
      return false;
    }
    renderActiveView();
    return true;
  },
  submitPhysicsMcq(paperId) {
    if (!hasOwn(ALL_PHYSICS_TESTS, paperId)) return false;
    const hadRec = hasOwn(state.physicsMcqRecords, paperId);
    const prevRec = hadRec ? { ...state.physicsMcqRecords[paperId], choices: { ...(state.physicsMcqRecords[paperId]?.choices || {}) } } : null;
    if (!isPlainObj(state.physicsMcqRecords[paperId])) {
      state.physicsMcqRecords[paperId] = { choices: {}, submitted: false };
    }
    state.physicsMcqRecords[paperId].submitted = true;
    if (!persistState({ physicsMcqRecords: state.physicsMcqRecords })) {
      if (hadRec) state.physicsMcqRecords[paperId] = prevRec;
      else delete state.physicsMcqRecords[paperId];
      return false;
    }
    showToast('Paper 1 graded! Scroll down to review every explanation.', 'success');
    renderActiveView();
    return true;
  },
  resetPhysicsMcq(paperId) {
    if (!hasOwn(ALL_PHYSICS_TESTS, paperId)) return false;
    const hadRec = hasOwn(state.physicsMcqRecords, paperId);
    const prevRec = state.physicsMcqRecords[paperId];
    state.physicsMcqRecords[paperId] = { choices: {}, submitted: false };
    if (!persistState({ physicsMcqRecords: state.physicsMcqRecords })) {
      if (hadRec) state.physicsMcqRecords[paperId] = prevRec;
      else delete state.physicsMcqRecords[paperId];
      return false;
    }
    renderActiveView();
    return true;
  },
  savePhysicsTestField(testId, field, qNum, value, rerender = false) {
    if (!hasOwn(ALL_PHYSICS_TESTS, testId)) return false;
    const hadRec = hasOwn(state.physicsTestRecords, testId);
    const prevRec = hadRec
      ? {
          answers: { ...(state.physicsTestRecords[testId]?.answers || {}) },
          scores: { ...(state.physicsTestRecords[testId]?.scores || {}) },
          revealed: { ...(state.physicsTestRecords[testId]?.revealed || {}) }
        }
      : null;
    if (!isPlainObj(state.physicsTestRecords[testId])) {
      state.physicsTestRecords[testId] = { answers: {}, scores: {}, revealed: {} };
    }
    if (!isPlainObj(state.physicsTestRecords[testId][field])) {
      state.physicsTestRecords[testId][field] = {};
    }
    if (value === '' || value === undefined || value === null) {
      delete state.physicsTestRecords[testId][field][String(qNum)];
    } else {
      state.physicsTestRecords[testId][field][String(qNum)] = value;
    }
    const ok = persistState({ physicsTestRecords: state.physicsTestRecords });
    if (!ok) {
      if (hadRec) state.physicsTestRecords[testId] = prevRec;
      else delete state.physicsTestRecords[testId];
      return false;
    }
    if (rerender) renderActiveView();
    return true;
  },
  setPhysicsTestRevealedAll(testId, revealedObj) {
    if (!hasOwn(ALL_PHYSICS_TESTS, testId)) return false;
    const hadRec = hasOwn(state.physicsTestRecords, testId);
    const prevRec = hadRec
      ? {
          answers: { ...(state.physicsTestRecords[testId]?.answers || {}) },
          scores: { ...(state.physicsTestRecords[testId]?.scores || {}) },
          revealed: { ...(state.physicsTestRecords[testId]?.revealed || {}) }
        }
      : null;
    if (!isPlainObj(state.physicsTestRecords[testId])) {
      state.physicsTestRecords[testId] = { answers: {}, scores: {}, revealed: {} };
    }
    state.physicsTestRecords[testId].revealed = isPlainObj(revealedObj) ? revealedObj : {};
    if (!persistState({ physicsTestRecords: state.physicsTestRecords })) {
      if (hadRec) state.physicsTestRecords[testId] = prevRec;
      else delete state.physicsTestRecords[testId];
      return false;
    }
    renderActiveView();
    return true;
  },
  clearPhysicsTestRecord(testId) {
    if (!hasOwn(ALL_PHYSICS_TESTS, testId)) return false;
    const hadRec = hasOwn(state.physicsTestRecords, testId);
    const prevRec = state.physicsTestRecords[testId];
    state.physicsTestRecords[testId] = { answers: {}, scores: {}, revealed: {} };
    if (!persistState({ physicsTestRecords: state.physicsTestRecords })) {
      if (hadRec) state.physicsTestRecords[testId] = prevRec;
      else delete state.physicsTestRecords[testId];
      return false;
    }
    renderActiveView();
    return true;
  },
  advanceReviewItem(itemKey) {
    if (!itemKey || FORBIDDEN_KEYS.has(itemKey)) return;
    const SRS_DAYS = [1, 3, 7, 21];
    const cur = state.reviewSrs[itemKey] || { box: 1, nextReviewAt: 0 };
    const nextBox = Math.min(5, (Number(cur.box) || 1) + 1);
    const days = SRS_DAYS[Math.min(nextBox - 1, SRS_DAYS.length - 1)];
    state.reviewSrs[itemKey] = {
      box: nextBox,
      nextReviewAt: nextBox >= 5 ? Date.now() + 90 * 86400000 : Date.now() + days * 86400000
    };
    if (nextBox >= 5) state.reviewResolved[itemKey] = true;
    else delete state.reviewResolved[itemKey];
    persistState({ reviewSrs: state.reviewSrs, reviewResolved: state.reviewResolved });
    showToast(
      nextBox >= 5
        ? 'Mastered! Item graduated from active review queue.'
        : `Great recall! Next review scheduled in ${days} day${days === 1 ? '' : 's'} (Box ${nextBox}).`,
      'success'
    );
    renderActiveView();
  },
  resetReviewItem(itemKey) {
    if (!itemKey || FORBIDDEN_KEYS.has(itemKey)) return;
    state.reviewSrs[itemKey] = { box: 1, nextReviewAt: Date.now() };
    delete state.reviewResolved[itemKey];
    persistState({ reviewSrs: state.reviewSrs, reviewResolved: state.reviewResolved });
    showToast('Reset to Box 1 — queued for immediate review.', 'info');
    renderActiveView();
  },
  toggleReviewFlag(itemKey) {
    if (!itemKey || FORBIDDEN_KEYS.has(itemKey)) return;
    if (state.reviewFlags[itemKey]) {
      delete state.reviewFlags[itemKey];
      showToast('Removed review flag.', 'info');
    } else {
      state.reviewFlags[itemKey] = true;
      delete state.reviewResolved[itemKey];
      showToast('Flagged for Review & Radar! 🚩', 'success');
    }
    persistState({ reviewFlags: state.reviewFlags, reviewResolved: state.reviewResolved });
    renderActiveView();
  },
  setTopicStatus(topicId, patch) {
    if (!topicId || FORBIDDEN_KEYS.has(topicId) || !VALID_TOPIC_IDS.has(topicId)) return;
    const prev = state.topicStatus[topicId] || { learnt: false, tested: false, level: '' };
    const next = {
      learnt: 'learnt' in patch ? Boolean(patch.learnt) : Boolean(prev.learnt),
      tested: 'tested' in patch ? Boolean(patch.tested) : Boolean(prev.tested),
      level: 'level' in patch && ['weak', 'average', 'mastered', ''].includes(patch.level) ? patch.level : (prev.level || '')
    };
    if (!next.learnt && !next.tested && !next.level) {
      delete state.topicStatus[topicId];
    } else {
      state.topicStatus[topicId] = next;
    }
    persistState({ topicStatus: state.topicStatus });
    renderActiveView();
  },
  startMixedDrill(session) {
    stopMixedDrillTimer();
    state.activeMixedDrill = session;
    state.hubSubtab = 'tracker';
    if (state.activeTab !== 'hub') {
      setTab('hub');
    } else {
      renderActiveView();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  saveMixedDrillResult(entry) {
    if (!isPlainObj(entry)) return;
    const nextHist = [...(state.mixedDrillHistory || []), entry].slice(-100);
    state.mixedDrillHistory = sanitizeMixedDrillHistory(nextHist);
    if (state.activeMixedDrill) {
      state.activeMixedDrill.saved = true;
      state.activeMixedDrill.timerRunning = false;
    }
    stopMixedDrillTimer();
    persistState({ mixedDrillHistory: state.mixedDrillHistory });
    showToast('Mixed Drill saved! Future drills will adapt to your topic scores.', 'success');
    renderActiveView();
  },
  clearActiveMixedDrill() {
    stopMixedDrillTimer();
    state.activeMixedDrill = null;
    renderActiveView();
  },
  jumpToTopicOrExam(target) {
    if (!target || typeof target !== 'object') return;
    if (target.type === 'exam' && target.examId && hasOwn(ALL_EXAMS, target.examId)) {
      stopExamTimer();
      const ex = ALL_EXAMS[target.examId];
      state.selectedExamId = target.examId;
      state.examFilter = target.pillar || 'all';
      state.examTypeFilter = 'all';
      state.examSearch = '';
      state.examTimerRunning = false;
      state.examTimerExamId = target.examId;
      state.examTimerSec = ((ex && ex.durationMins) || 120) * 60;
      persistState({ selectedExamId: target.examId });
      setTab('exams');
      requestAnimationFrame(() => {
        const el = target.qNum ? document.getElementById(`exam-q-${target.qNum}`) : null;
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return;
    }
    if ((target.type === 'phys-test' || target.type === 'phys-mcq') && target.testId && hasOwn(ALL_PHYSICS_TESTS, target.testId)) {
      stopPhysicsTimer();
      const t = ALL_PHYSICS_TESTS[target.testId];
      state.physicsSubtab = 'tests';
      state.physicsSelectedTestId = target.testId;
      state.physicsTimerRunning = false;
      state.physicsTimerTestId = target.testId;
      state.physicsTimerSec = ((t && t.durationMins) || 60) * 60;
      persistState({ physicsSelectedTestId: target.testId });
      setTab('physics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'phys-topic' && target.topicId) {
      state.physicsSubtab = 'learn';
      state.physicsSectionFilter = 'all';
      state.physicsSearch = '';
      state.physicsSelectedTopicId = target.topicId;
      persistState({ physicsSelectedTopicId: target.topicId });
      setTab('physics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'phys-practice') {
      state.physicsSubtab = 'practice';
      state.physicsPracticeSection = 'all';
      state.physicsPracticeTopic = target.topicId || 'all';
      setTab('physics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'module' && target.moduleId && validModuleIds.has(target.moduleId)) {
      state.selectedModuleId = target.moduleId;
      state.academyFilter = 'all';
      state.academySearch = '';
      persistState({ selectedModuleId: target.moduleId });
      setTab('academy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'pillar' && target.pillar) {
      if (target.pillar === 'physics') {
        state.physicsSubtab = 'learn';
        state.physicsSectionFilter = 'all';
        setTab('physics');
      } else {
        state.academyFilter = target.pillar;
        state.academySearch = '';
        setTab('academy');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'drill') {
      state.quizMode = 'drill';
      state.drillFilter = target.pillar || 'all';
      state.quizCourseFilter = target.moduleCode || '';
      setTab('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'formula') {
      state.formulaMode = 'sheet';
      state.formulaFilter = target.pillar || 'all';
      state.formulaSearch = target.query || '';
      state.formulaUnmasteredOnly = false;
      setTab('formulas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'phys-formula') {
      state.physicsSubtab = 'formulas';
      state.physicsFormulaMode = 'sheet';
      state.physicsFormulaSection = target.section || 'all';
      setTab('physics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'phys-definitions') {
      state.physicsSubtab = 'formulas';
      state.physicsFormulaMode = 'definitions';
      if (Number.isInteger(target.defIdx)) {
        state.physicsDefIdx = target.defIdx;
        state.physicsDefFlipped = true;
      }
      setTab('physics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target.type === 'brainteaser') {
      state.quizMode = 'brainteasers';
      state.btCategoryFilter = 'all';
      state.btDifficultyFilter = 'all';
      state.btFocusId = target.btId || '';
      setTab('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};

function syncSyllabusUi() {
  const enabled = state.enabledSyllabuses || ALL_SYLLABUS_IDS;
  const isFiltered = enabled.length < ALL_SYLLABUS_IDS.length;
  const btn = document.getElementById('btnOpenSyllabuses');
  if (btn) {
    btn.textContent = isFiltered ? `📚 ${enabled.length} Syllabuses` : '📚 Syllabuses';
    btn.classList.toggle('btn-primary', isFiltered);
    btn.classList.toggle('btn-outline', !isFiltered);
  }
  const physTab = document.querySelector('.nav-tab[data-tab="physics"]');
  const showPhys = isPillarEnabled(state, 'physics');
  if (physTab) physTab.style.display = showPhys ? '' : 'none';
  if (!showPhys && state.activeTab === 'physics') {
    state.activeTab = 'academy';
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === 'academy');
    });
  }
}

function updateHeaderStats() {
  const visibleMods = ALL_MODULES.filter((m) => isPillarEnabled(state, m.pillar));
  const pool = visibleMods.length > 0 ? visibleMods : ALL_MODULES;
  const doneCount = pool.filter((m) => state.completedModules[m.id]).length;
  const xpEl = document.getElementById('headerMasteryStat');
  if (xpEl) xpEl.textContent = `${doneCount}/${pool.length} Modules`;
  syncSyllabusUi();
}

function setTab(tab) {
  if (state.activeTab === 'exams' && tab !== 'exams') {
    stopExamTimer();
    state.examTimerRunning = false;
  }
  if (state.activeTab === 'academy' && tab !== 'academy') {
    unmountMathLab();
  }
  if (state.activeTab === 'formulas' && tab !== 'formulas') {
    clearFlashcardKeyHandler();
  }
  if (state.activeTab === 'physics' && tab !== 'physics') {
    stopPhysicsTimer();
    state.physicsTimerRunning = false;
  }
  if (state.activeTab === 'hub' && tab !== 'hub') {
    stopMixedDrillTimer();
    if (state.activeMixedDrill) state.activeMixedDrill.timerRunning = false;
  }
  state.activeTab = tab;
  document.querySelectorAll('.nav-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  renderActiveView();
}

function renderActiveView() {
  const root = document.getElementById('appMain');
  if (!root) return;

  if (state.activeTab === 'academy') {
    renderCurriculumView(root, state, callbacks);
  } else if (state.activeTab === 'quiz') {
    renderQuizView(root, state, callbacks);
  } else if (state.activeTab === 'exams') {
    renderExamView(root, state, callbacks);
  } else if (state.activeTab === 'formulas') {
    renderFormulaSheetView(root, state, callbacks);
  } else if (state.activeTab === 'physics') {
    renderPhysicsView(root, state, callbacks);
  } else if (state.activeTab === 'hub') {
    renderStudyHubView(root, state, callbacks);
  }
}

function openSettingsModal() {
  const usageEl = document.getElementById('storageUsageInfo');
  if (usageEl) usageEl.textContent = getStorageUsageText();
  document.getElementById('aiSettingsModal')?.classList.add('open');
}

function closeSettingsModal() {
  document.getElementById('aiSettingsModal')?.classList.remove('open');
}

function renderSyllabusModalBody() {
  const body = document.getElementById('syllabusModalBody');
  if (!body) return;
  const activeSet = new Set(state.enabledSyllabuses || ALL_SYLLABUS_IDS);
  body.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
      ${SYLLABUS_PRESETS.map(
        (p) => `<button type="button" class="btn btn-xs btn-outline" data-syl-preset="${p.id}">${p.label}</button>`
      ).join('')}
    </div>
    <div class="syl-check-grid">
      ${SYLLABUS_TRACKS.map(
        (t) => `<label class="syl-check-item ${activeSet.has(t.id) ? 'checked' : ''}">
          <input type="checkbox" data-syl-track="${t.id}" ${activeSet.has(t.id) ? 'checked' : ''} />
          <span>
            <strong>${t.label}</strong>
            <span class="muted" style="display:block;font-size:11.5px">${t.group}</span>
          </span>
        </label>`
      ).join('')}
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
      <button type="button" class="btn btn-primary" id="btnDoneSyllabuses">Done</button>
    </div>
  `;

  const applySelection = (nextIds) => {
    const clean = sanitizeEnabledSyllabuses(nextIds);
    state.enabledSyllabuses = clean;
    persistState({ enabledSyllabuses: clean });
    updateHeaderStats();
    renderSyllabusModalBody();
    renderActiveView();
  };

  body.querySelectorAll('[data-syl-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = SYLLABUS_PRESETS.find((p) => p.id === btn.dataset.sylPreset);
      if (preset) applySelection(preset.ids);
    });
  });

  body.querySelectorAll('[data-syl-track]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const checked = [...body.querySelectorAll('[data-syl-track]:checked')].map((el) => el.dataset.sylTrack);
      if (checked.length === 0) {
        chk.checked = true;
        showToast('Keep at least one syllabus selected.', 'info');
        return;
      }
      applySelection(checked);
    });
  });

  body.querySelector('#btnDoneSyllabuses')?.addEventListener('click', closeSyllabusModal);
}

function openSyllabusModal() {
  renderSyllabusModalBody();
  document.getElementById('syllabusModal')?.classList.add('open');
}

function closeSyllabusModal() {
  document.getElementById('syllabusModal')?.classList.remove('open');
}

function openImageLightbox(src, alt = 'Handwritten working') {
  if (!isSafeImageDataUrl(src)) return;
  let overlay = document.getElementById('hwLightboxOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'hwLightboxOverlay';
    overlay.className = 'hw-lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Handwritten working fullscreen view');
    overlay.innerHTML = `
      <button type="button" class="hw-lightbox-close" id="btnCloseHwLightbox" aria-label="Close fullscreen view">✕ Close</button>
      <img class="hw-lightbox-img" id="hwLightboxImg" alt="Handwritten working" />
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'btnCloseHwLightbox') {
        closeImageLightbox();
      }
    });
  }
  const img = overlay.querySelector('#hwLightboxImg');
  if (img) {
    img.src = src;
    img.alt = alt || 'Handwritten working';
  }
  overlay.classList.add('open');
}

function closeImageLightbox() {
  document.getElementById('hwLightboxOverlay')?.classList.remove('open');
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tab === 'exams') {
        state.examTopicFilter = null;
      }
      setTab(btn.dataset.tab);
    });
  });

  document.getElementById('btnOpenSyllabuses')?.addEventListener('click', openSyllabusModal);
  document.getElementById('btnCloseSyllabusModal')?.addEventListener('click', closeSyllabusModal);
  document.getElementById('syllabusModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'syllabusModal') closeSyllabusModal();
  });

  document.getElementById('btnOpenBlankPage')?.addEventListener('click', () => {
    openNotebook({
      legacyStrokes: state.handwrittenAnswers?.['free-blank-page']?.strokes || [],
      showToast
    });
  });

  document.getElementById('btnOpenAiSettings')?.addEventListener('click', openSettingsModal);

  const launchGlobalSearch = () => {
    openGlobalSearch({
      state,
      onSelect: (target) => callbacks.jumpToTopicOrExam(target)
    });
  };
  document.getElementById('btnGlobalSearch')?.addEventListener('click', launchGlobalSearch);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isGlobalSearchOpen()) closeGlobalSearch();
      else launchGlobalSearch();
    }
  });

  // App-wide Light / Dark theme toggle
  const THEME_KEY = 'pg_app_theme_v1';
  const themeBtn = document.getElementById('btnToggleTheme');
  const applyAppTheme = (mode) => {
    const isLight = mode === 'light';
    if (isLight) document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    if (themeBtn) {
      themeBtn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
      themeBtn.title = isLight ? 'Switch to Dark mode' : 'Switch to Light mode';
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f1f5f9' : '#0b1220');
  };
  try {
    applyAppTheme(localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark');
  } catch {
    applyAppTheme('dark');
  }
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyAppTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  });
  document.getElementById('btnCloseModal')?.addEventListener('click', closeSettingsModal);
  document.getElementById('aiSettingsModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'aiSettingsModal') closeSettingsModal();
  });
  document.addEventListener('click', (e) => {
    const img = e.target?.closest?.('[data-hw-lightbox]');
    if (!img) return;
    const src = img.getAttribute('src') || img.dataset.hwLightbox;
    if (src && isSafeImageDataUrl(src)) {
      openImageLightbox(src, img.getAttribute('alt') || 'Handwritten working');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.getElementById('hwLightboxOverlay')?.classList.contains('open')) {
        closeImageLightbox();
      }
      if (document.getElementById('aiSettingsModal')?.classList.contains('open')) {
        closeSettingsModal();
      }
      if (document.getElementById('syllabusModal')?.classList.contains('open')) {
        closeSyllabusModal();
      }
    }
  });

  document.getElementById('btnExportBackup')?.addEventListener('click', () => {
    const safeBackup = {
      version: 2,
      exportedAt: new Date().toISOString(),
      selectedModuleId: state.selectedModuleId,
      selectedExamId: state.selectedExamId,
      examDifficulty: state.examDifficulty,
      completedModules: state.completedModules,
      quizAnswers: state.quizAnswers,
      drillResponses: state.drillResponses,
      workedNotes: state.workedNotes,
      moduleNotes: state.moduleNotes,
      knownFormulas: state.knownFormulas,
      examRecords: state.examRecords,
      handwrittenAnswers: state.handwrittenAnswers,
      scratchpadTheme: state.scratchpadTheme,
      scratchpadPaper: state.scratchpadPaper,
      physicsSelectedTopicId: state.physicsSelectedTopicId,
      physicsSelectedTestId: state.physicsSelectedTestId,
      physicsCompleted: state.physicsCompleted,
      physicsNotes: state.physicsNotes,
      physicsPracticeMastered: state.physicsPracticeMastered,
      physicsPracticeResponses: state.physicsPracticeResponses,
      physicsMcqRecords: state.physicsMcqRecords,
      physicsTestRecords: state.physicsTestRecords,
      reviewFlags: state.reviewFlags,
      reviewSrs: state.reviewSrs,
      reviewResolved: state.reviewResolved,
      topicStatus: state.topicStatus,
      mixedDrillHistory: state.mixedDrillHistory,
      enabledSyllabuses: state.enabledSyllabuses,
      drillPacing: state.drillPacing
    };
    const blob = new Blob([JSON.stringify(safeBackup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `professional-gambling-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast('Study progress backup exported!', 'success');
  });

  document.getElementById('importBackupInput')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      const isPlainObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
      const validKeys = [
        'completedModules',
        'quizAnswers',
        'drillResponses',
        'workedNotes',
        'moduleNotes',
        'knownFormulas',
        'examRecords',
        'handwrittenAnswers',
        'physicsCompleted',
        'physicsNotes',
        'physicsPracticeMastered',
        'physicsPracticeResponses',
        'physicsMcqRecords',
        'physicsTestRecords',
        'reviewFlags',
        'reviewSrs',
        'reviewResolved',
        'topicStatus',
        'mixedDrillHistory',
        'enabledSyllabuses',
        'drillPacing'
      ];
      if (!isPlainObj(parsed) || !validKeys.some((k) => k in parsed)) {
        showToast('Invalid backup file: no recognized study progress fields found.', 'error');
        return;
      }
      if (!window.confirm('Import this backup? This will replace your current local progress for any included sections.')) {
        return;
      }
      const nextPatch = {};
      if (isPlainObj(parsed.completedModules)) nextPatch.completedModules = sanitizeBoolMap(parsed.completedModules);
      if (isPlainObj(parsed.quizAnswers)) nextPatch.quizAnswers = sanitizeQuizAnswers(parsed.quizAnswers);
      if (isPlainObj(parsed.drillResponses)) nextPatch.drillResponses = sanitizeDrillResponses(parsed.drillResponses);
      if (isPlainObj(parsed.workedNotes)) nextPatch.workedNotes = sanitizeStringMap(parsed.workedNotes);
      if (isPlainObj(parsed.moduleNotes)) nextPatch.moduleNotes = sanitizeStringMap(parsed.moduleNotes);
      if (isPlainObj(parsed.knownFormulas)) nextPatch.knownFormulas = sanitizeBoolMap(parsed.knownFormulas);
      if (isPlainObj(parsed.examRecords)) nextPatch.examRecords = sanitizeExamRecords(parsed.examRecords);
      if (isPlainObj(parsed.handwrittenAnswers)) {
        nextPatch.handwrittenAnswers = sanitizeHandwrittenAnswers(parsed.handwrittenAnswers);
      }
      if (typeof parsed.selectedModuleId === 'string' && validModuleIds.has(parsed.selectedModuleId)) {
        nextPatch.selectedModuleId = parsed.selectedModuleId;
      }
      if (typeof parsed.selectedExamId === 'string' && hasOwn(ALL_EXAMS, parsed.selectedExamId)) {
        nextPatch.selectedExamId = parsed.selectedExamId;
      }
      if (parsed.examDifficulty === 'prelim' || parsed.examDifficulty === 'standard') {
        nextPatch.examDifficulty = parsed.examDifficulty;
      }
      if (parsed.scratchpadTheme === 'light' || parsed.scratchpadTheme === 'dark') {
        nextPatch.scratchpadTheme = parsed.scratchpadTheme;
      }
      if (['grid', 'dots', 'ruled', 'blank'].includes(parsed.scratchpadPaper)) {
        nextPatch.scratchpadPaper = parsed.scratchpadPaper;
      }
      if (isPlainObj(parsed.physicsCompleted)) nextPatch.physicsCompleted = sanitizeBoolMap(parsed.physicsCompleted);
      if (isPlainObj(parsed.physicsNotes)) nextPatch.physicsNotes = sanitizeStringMap(parsed.physicsNotes);
      if (isPlainObj(parsed.physicsPracticeMastered)) {
        nextPatch.physicsPracticeMastered = sanitizeBoolMap(parsed.physicsPracticeMastered);
      }
      if (isPlainObj(parsed.physicsPracticeResponses)) {
        nextPatch.physicsPracticeResponses = sanitizeDrillResponses(parsed.physicsPracticeResponses);
      }
      if (isPlainObj(parsed.physicsMcqRecords)) {
        nextPatch.physicsMcqRecords = sanitizePhysicsMcqRecords(parsed.physicsMcqRecords);
      }
      if (isPlainObj(parsed.physicsTestRecords)) {
        nextPatch.physicsTestRecords = sanitizePhysicsTestRecords(parsed.physicsTestRecords);
      }
      if (
        typeof parsed.physicsSelectedTopicId === 'string' &&
        ALL_PHYSICS_MODULES.some((m) => m.id === parsed.physicsSelectedTopicId)
      ) {
        nextPatch.physicsSelectedTopicId = parsed.physicsSelectedTopicId;
      }
      if (typeof parsed.physicsSelectedTestId === 'string' && hasOwn(ALL_PHYSICS_TESTS, parsed.physicsSelectedTestId)) {
        nextPatch.physicsSelectedTestId = parsed.physicsSelectedTestId;
      }
      if (isPlainObj(parsed.reviewFlags)) nextPatch.reviewFlags = sanitizeBoolMap(parsed.reviewFlags);
      if (isPlainObj(parsed.reviewSrs)) nextPatch.reviewSrs = sanitizeReviewSrs(parsed.reviewSrs);
      if (isPlainObj(parsed.reviewResolved)) nextPatch.reviewResolved = sanitizeBoolMap(parsed.reviewResolved);
      if (isPlainObj(parsed.topicStatus)) nextPatch.topicStatus = sanitizeTopicStatus(parsed.topicStatus);
      if (Array.isArray(parsed.mixedDrillHistory)) {
        nextPatch.mixedDrillHistory = sanitizeMixedDrillHistory(parsed.mixedDrillHistory);
      }
      if (Array.isArray(parsed.enabledSyllabuses)) {
        nextPatch.enabledSyllabuses = sanitizeEnabledSyllabuses(parsed.enabledSyllabuses);
      }
      if (isPlainObj(parsed.drillPacing)) {
        nextPatch.drillPacing = sanitizeDrillPacing(parsed.drillPacing);
      }

      const ok = persistState(nextPatch, { silent: true });
      if (!ok) {
        showToast('Import failed: localStorage quota exceeded. Export or delete old handwritten attachments first.', 'error');
        return;
      }

      stopExamTimer();
      state.examTimerRunning = false;
      state.examTimerSec = undefined;
      state.examTimerExamId = undefined;
      stopPhysicsTimer();
      state.physicsTimerRunning = false;
      state.physicsTimerSec = undefined;
      state.physicsTimerTestId = undefined;
      Object.assign(state, nextPatch);
      updateHeaderStats();
      renderActiveView();
      closeSettingsModal();
      showToast('Study progress imported successfully!', 'success');
    } catch {
      showToast('Invalid backup JSON file.', 'error');
    } finally {
      e.target.value = '';
    }
  });

  const isStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone;
  const isGithubPages = location.hostname.endsWith('github.io');
  if (navigator.userAgent.includes('ProfessionalGamblingAPK') || isStandalone || isGithubPages) {
    const dlBtn = document.getElementById('btnDownloadApk');
    if (dlBtn) dlBtn.style.display = 'none';
  }
  const canRegisterSw =
    location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && canRegisterSw) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  // Request persistent storage on tablets (prevents OS eviction)
  navigator.storage?.persist?.().catch(() => {});

  const applyMirror = (mirror) => {
    let changed = false;
    const hasLegacyHw = Object.keys(state.handwrittenAnswers || {}).length > 0;
    if (mirror && isPlainObj(mirror)) {
      if (isPlainObj(mirror.handwrittenAnswers)) {
        const mergedHw = {
          ...sanitizeHandwrittenAnswers(mirror.handwrittenAnswers),
          ...state.handwrittenAnswers
        };
        if (Object.keys(mergedHw).length !== Object.keys(state.handwrittenAnswers).length) {
          state.handwrittenAnswers = mergedHw;
          changed = true;
        }
      }
      const localEmpty =
        Object.keys(state.completedModules).length === 0 &&
        Object.keys(state.examRecords).length === 0 &&
        Object.keys(state.quizAnswers).length === 0 &&
        Object.keys(state.physicsCompleted).length === 0 &&
        Object.keys(state.physicsMcqRecords).length === 0 &&
        Object.keys(state.physicsTestRecords).length === 0 &&
        Object.keys(state.topicStatus).length === 0 &&
        (state.mixedDrillHistory || []).length === 0;
      if (localEmpty) {
        if (isPlainObj(mirror.completedModules) && Object.keys(mirror.completedModules).length) {
          state.completedModules = sanitizeBoolMap(mirror.completedModules);
          changed = true;
        }
        if (isPlainObj(mirror.examRecords) && Object.keys(mirror.examRecords).length) {
          state.examRecords = sanitizeExamRecords(mirror.examRecords);
          changed = true;
        }
        if (isPlainObj(mirror.quizAnswers) && Object.keys(mirror.quizAnswers).length) {
          state.quizAnswers = sanitizeQuizAnswers(mirror.quizAnswers);
          changed = true;
        }
        if (isPlainObj(mirror.drillResponses) && Object.keys(mirror.drillResponses).length) {
          state.drillResponses = sanitizeDrillResponses(mirror.drillResponses);
          changed = true;
        }
        if (isPlainObj(mirror.workedNotes) && Object.keys(mirror.workedNotes).length) {
          state.workedNotes = sanitizeStringMap(mirror.workedNotes);
          changed = true;
        }
        if (isPlainObj(mirror.moduleNotes) && Object.keys(mirror.moduleNotes).length) {
          state.moduleNotes = sanitizeStringMap(mirror.moduleNotes);
          changed = true;
        }
        if (isPlainObj(mirror.knownFormulas) && Object.keys(mirror.knownFormulas).length) {
          state.knownFormulas = sanitizeBoolMap(mirror.knownFormulas);
          changed = true;
        }
        if (isPlainObj(mirror.physicsCompleted) && Object.keys(mirror.physicsCompleted).length) {
          state.physicsCompleted = sanitizeBoolMap(mirror.physicsCompleted);
          changed = true;
        }
        if (isPlainObj(mirror.physicsNotes) && Object.keys(mirror.physicsNotes).length) {
          state.physicsNotes = sanitizeStringMap(mirror.physicsNotes);
          changed = true;
        }
        if (isPlainObj(mirror.physicsPracticeMastered) && Object.keys(mirror.physicsPracticeMastered).length) {
          state.physicsPracticeMastered = sanitizeBoolMap(mirror.physicsPracticeMastered);
          changed = true;
        }
        if (isPlainObj(mirror.physicsPracticeResponses) && Object.keys(mirror.physicsPracticeResponses).length) {
          state.physicsPracticeResponses = sanitizeDrillResponses(mirror.physicsPracticeResponses);
          changed = true;
        }
        if (isPlainObj(mirror.physicsMcqRecords) && Object.keys(mirror.physicsMcqRecords).length) {
          state.physicsMcqRecords = sanitizePhysicsMcqRecords(mirror.physicsMcqRecords);
          changed = true;
        }
        if (isPlainObj(mirror.physicsTestRecords) && Object.keys(mirror.physicsTestRecords).length) {
          state.physicsTestRecords = sanitizePhysicsTestRecords(mirror.physicsTestRecords);
          changed = true;
        }
        if (isPlainObj(mirror.reviewFlags) && Object.keys(mirror.reviewFlags).length) {
          state.reviewFlags = sanitizeBoolMap(mirror.reviewFlags);
          changed = true;
        }
        if (isPlainObj(mirror.reviewSrs) && Object.keys(mirror.reviewSrs).length) {
          state.reviewSrs = sanitizeReviewSrs(mirror.reviewSrs);
          changed = true;
        }
        if (isPlainObj(mirror.reviewResolved) && Object.keys(mirror.reviewResolved).length) {
          state.reviewResolved = sanitizeBoolMap(mirror.reviewResolved);
          changed = true;
        }
        if (isPlainObj(mirror.topicStatus) && Object.keys(mirror.topicStatus).length) {
          state.topicStatus = sanitizeTopicStatus(mirror.topicStatus);
          changed = true;
        }
        if (Array.isArray(mirror.mixedDrillHistory) && mirror.mixedDrillHistory.length) {
          state.mixedDrillHistory = sanitizeMixedDrillHistory(mirror.mixedDrillHistory);
          changed = true;
        }
      }
    }
    if (hasLegacyHw || changed) {
      persistState(buildMirrorSnapshot(), { silent: true });
    }
    return changed;
  };

  // Wait up to 250ms for IndexedDB mirror BEFORE first render so handwritten work appears immediately on first paint!
  let rendered = false;
  const finishInitialRender = (mirror) => {
    if (rendered) {
      if (mirror && applyMirror(mirror)) {
        updateHeaderStats();
        renderActiveView();
      }
      return;
    }
    rendered = true;
    if (mirror) applyMirror(mirror);
    updateHeaderStats();
    renderActiveView();
  };

  const fallbackTimer = setTimeout(() => finishInitialRender(null), 250);
  earlyMirrorPromise.then((mirror) => {
    clearTimeout(fallbackTimer);
    finishInitialRender(mirror);
  });
});
