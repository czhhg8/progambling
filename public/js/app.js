// Main Application Controller for "Professional Gambling"
import { ALL_MODULES, renderCurriculumView } from './components/curriculum-view.js';
import { renderQuizView } from './components/quiz-view.js';
import { renderExamView, stopExamTimer } from './components/exam-view.js';
import { renderFormulaSheetView } from './components/formula-sheet-view.js';
import { openScratchpad } from './components/scratchpad-view.js';

const STORAGE_KEY = 'pg_quant_academy_v1';

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function persistState(partial) {
  const cur = loadSaved();
  const next = { ...cur, ...partial };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
}

const saved = loadSaved();

const state = {
  activeTab: 'academy', // 'academy' | 'quiz' | 'simulator'
  academyFilter: 'all',
  academySearch: '',
  selectedModuleId: saved.selectedModuleId || ALL_MODULES[0].id,
  completedModules: saved.completedModules || {},
  moduleNotes: saved.moduleNotes || {},
  knownFormulas: saved.knownFormulas || {},
  examRecords: saved.examRecords || {},
  selectedExamId: saved.selectedExamId || ALL_MODULES[0].id,
  examSearch: '',
  examTimerSec: 120 * 60,
  examTimerRunning: false,
  formulaMode: 'sheet',
  formulaFilter: 'all',
  formulaSearch: '',
  flashcardIdx: 0,
  flashcardFlipped: false,
  quizMode: 'drill',
  selectedWorkedId: 'wp-ito-gbm',
  studentNotes: '',
  showRefSol: false,
  drillFilter: 'all',
  quizCourseFilter: '',
  quizAnswers: saved.quizAnswers || {},
  handwrittenAnswers: saved.handwrittenAnswers || {}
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

const callbacks = {
  updateState(patch, opts = {}) {
    Object.assign(state, patch);
    if (patch.selectedModuleId) persistState({ selectedModuleId: state.selectedModuleId });
    renderActiveView();
    if (opts.preserveFocusId) {
      const inp = document.getElementById(opts.preserveFocusId);
      if (inp) {
        inp.focus();
        const len = inp.value?.length || 0;
        inp.setSelectionRange?.(len, len);
      }
    }
  },
  toggleModuleComplete(modId) {
    state.completedModules[modId] = !state.completedModules[modId];
    persistState({ completedModules: state.completedModules });
    showToast(
      state.completedModules[modId] ? 'Module marked complete! +100 Quant XP' : 'Module marked incomplete.',
      'success'
    );
    updateHeaderStats();
    renderActiveView();
  },
  recordQuizAnswer(qid, optionIdx) {
    state.quizAnswers[qid] = optionIdx;
    persistState({ quizAnswers: state.quizAnswers });
    renderActiveView();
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
  openQuizForModule(mod) {
    state.quizCourseFilter = mod.code;
    state.drillFilter = 'all';
    state.quizMode = 'drill';
    setTab('quiz');
  },
  openExamForModule(mod) {
    stopExamTimer();
    const isALevel = ['h2math', 'h2fm', 'h3math'].includes(mod.pillar);
    const targetExamId = isALevel ? `${mod.id}-a` : mod.id;
    state.selectedExamId = targetExamId;
    state.examFilter = isALevel ? mod.pillar : 'nus';
    state.examTypeFilter = 'all';
    state.examSearch = mod.code.split('/')[0].trim();
    state.examTimerRunning = false;
    state.examTimerSec = (isALevel ? 90 : 120) * 60;
    persistState({ selectedExamId: targetExamId });
    setTab('exams');
  },
  saveExamField(examId, field, qNum, value, rerender = false) {
    if (!state.examRecords[examId]) state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    if (!state.examRecords[examId][field]) state.examRecords[examId][field] = {};
    state.examRecords[examId][field][qNum] = value;
    persistState({ examRecords: state.examRecords });
    if (rerender) renderActiveView();
  },
  setExamRevealedAll(examId, revealedObj) {
    if (!state.examRecords[examId]) state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    state.examRecords[examId].revealed = revealedObj;
    persistState({ examRecords: state.examRecords });
    renderActiveView();
  },
  clearExamRecord(examId) {
    state.examRecords[examId] = { answers: {}, scores: {}, revealed: {} };
    persistState({ examRecords: state.examRecords });
    renderActiveView();
  },
  saveModuleNote(modId, text) {
    state.moduleNotes[modId] = text;
    persistState({ moduleNotes: state.moduleNotes });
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
  openScratchpadFor({ key, title, prompt, attachMode = true }) {
    const existing = state.handwrittenAnswers[key] || {};
    openScratchpad({
      id: key,
      title,
      prompt,
      attachMode,
      initialStrokes: existing.strokes || [],
      showToast,
      onSaveDraft(strokes) {
        if (!strokes.length && !existing.imageDataUrl) return;
        state.handwrittenAnswers[key] = {
          ...(state.handwrittenAnswers[key] || {}),
          strokes
        };
        persistState({ handwrittenAnswers: state.handwrittenAnswers });
      },
      onAttach({ strokes, imageDataUrl }) {
        state.handwrittenAnswers[key] = {
          strokes,
          imageDataUrl,
          updatedAt: Date.now()
        };
        persistState({ handwrittenAnswers: state.handwrittenAnswers });
        renderActiveView();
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
    if (!dataUrl) return;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('Handwritten image copied! Paste into Gemini / ChatGPT / Claude.', 'success');
    } catch {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${key.replace(/[^a-z0-9-_]/gi, '_')}.png`;
      a.click();
      showToast('Saved handwritten PNG file.', 'info');
    }
  },
  openSettingsModal() {
    openSettingsModal();
  }
};

function updateHeaderStats() {
  const doneCount = ALL_MODULES.filter((m) => state.completedModules[m.id]).length;
  const xpEl = document.getElementById('headerMasteryStat');
  if (xpEl) xpEl.textContent = `${doneCount}/${ALL_MODULES.length} Modules`;
}

function setTab(tab) {
  if (state.activeTab === 'exams' && tab !== 'exams') {
    stopExamTimer();
    state.examTimerRunning = false;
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
  }
}

function openSettingsModal() {
  document.getElementById('aiSettingsModal')?.classList.add('open');
}

function closeSettingsModal() {
  document.getElementById('aiSettingsModal')?.classList.remove('open');
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  document.getElementById('btnOpenBlankPage')?.addEventListener('click', () => {
    callbacks.openScratchpadFor({
      key: 'free-blank-page',
      title: 'Infinite Blank Page (OneNote Mode)',
      prompt: '',
      attachMode: false
    });
  });

  document.getElementById('btnOpenAiSettings')?.addEventListener('click', openSettingsModal);
  document.getElementById('btnCloseModal')?.addEventListener('click', closeSettingsModal);
  document.getElementById('aiSettingsModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'aiSettingsModal') closeSettingsModal();
  });

  document.getElementById('btnExportBackup')?.addEventListener('click', () => {
    const data = loadSaved();
    // Exclude raw API keys from exported study backup for safety
    const safeBackup = { ...data };
    if (safeBackup.aiConfig) safeBackup.aiConfig = { ...safeBackup.aiConfig, apiKey: '' };
    const blob = new Blob([JSON.stringify(safeBackup, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `professional-gambling-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('Study progress backup exported (API key excluded for safety).', 'success');
  });

  document.getElementById('importBackupInput')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      if (parsed.completedModules) state.completedModules = parsed.completedModules;
      if (parsed.quizAnswers) state.quizAnswers = parsed.quizAnswers;
      if (parsed.gradingHistory) state.gradingHistory = parsed.gradingHistory;
      if (parsed.moduleNotes) state.moduleNotes = parsed.moduleNotes;
      if (parsed.knownFormulas) state.knownFormulas = parsed.knownFormulas;
      if (parsed.examRecords) state.examRecords = parsed.examRecords;
      if (parsed.handwrittenAnswers) state.handwrittenAnswers = parsed.handwrittenAnswers;
      persistState({
        completedModules: state.completedModules,
        quizAnswers: state.quizAnswers,
        gradingHistory: state.gradingHistory,
        moduleNotes: state.moduleNotes,
        knownFormulas: state.knownFormulas,
        examRecords: state.examRecords,
        handwrittenAnswers: state.handwrittenAnswers
      });
      updateHeaderStats();
      renderActiveView();
      closeSettingsModal();
      showToast('Study progress imported successfully!', 'success');
    } catch {
      showToast('Invalid backup JSON file.', 'error');
    }
  });

  const isStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone;
  const isGithubPages = location.hostname.endsWith('github.io');
  if (navigator.userAgent.includes('ProfessionalGamblingAPK') || isStandalone || isGithubPages) {
    const dlBtn = document.getElementById('btnDownloadApk');
    if (dlBtn) dlBtn.style.display = 'none';
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  updateHeaderStats();
  renderActiveView();
});
