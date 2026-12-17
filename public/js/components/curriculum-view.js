// Academy Curriculum Explorer & Lesson Reader View
import { MATH_MODULES } from '../data/curriculum-math.js';
import { FINANCE_MODULES } from '../data/curriculum-finance.js';
import { COMPUTING_MODULES } from '../data/curriculum-computing.js';
import {
  H2_MATH_MODULES,
  H2_FM_MODULES,
  H3_MATH_MODULES,
  ALL_ALEVEL_MODULES
} from '../data/curriculum-alevel.js';
import { OLYMPIAD_MODULES } from '../data/curriculum-olympiad.js';
import { MODULE_TRY_EXAMPLES as NUS_TRY_EXAMPLES } from '../data/module-examples.js';
import { ALEVEL_TRY_EXAMPLES } from '../data/module-examples-alevel.js';
import { OLYMPIAD_TRY_EXAMPLES } from '../data/module-examples-olympiad.js';
import { MODULE_GLOSSARY } from '../data/module-glossary.js';
import { NUANCES_ALEVEL_OLY } from '../data/module-nuances-alevel-oly.js';
import { NUANCES_NUS } from '../data/module-nuances-nus.js';
import { ACTIVE_RECALL_CHECKS } from '../data/active-recall.js';
import { getMathDiagramsForModule } from './svg-diagrams.js';
import { mountMathLab, unmountMathLab } from './math-labs.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

const MODULE_TRY_EXAMPLES = { ...NUS_TRY_EXAMPLES, ...ALEVEL_TRY_EXAMPLES, ...OLYMPIAD_TRY_EXAMPLES };
const MODULE_NUANCES = { ...NUANCES_ALEVEL_OLY, ...NUANCES_NUS };

const getNusLevel = (code) => {
  const m = String(code || '').match(/(\d)\d{3}/);
  return m ? Number(m[1]) : 9;
};

const NUS_MODULES_SORTED = [...MATH_MODULES, ...FINANCE_MODULES, ...COMPUTING_MODULES].sort(
  (a, b) => getNusLevel(a.code) - getNusLevel(b.code)
);

export const ALL_MODULES = [
  ...H2_MATH_MODULES,
  ...H2_FM_MODULES,
  ...H3_MATH_MODULES,
  ...OLYMPIAD_MODULES,
  ...NUS_MODULES_SORTED
];

const PILLAR_NAMES = {
  h2math: 'H2 Math',
  h2fm: 'H2 FM',
  h3math: 'H3 Math',
  olympiad: 'Olympiad',
  math: 'NUS Math',
  finance: 'NUS QF',
  computing: 'Computing'
};

// Pre-sorted (longest code part first) lookup table for accurate prerequisite matching
const PREREQ_CANDIDATES = ALL_MODULES.flatMap((m) =>
  m.code.split('/').map((part) => {
    const clean = part.trim();
    const esc = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return {
      mod: m,
      len: clean.length,
      regex: new RegExp(`(^|[^A-Z0-9.])${esc}(?![0-9.])`, 'i')
    };
  })
).sort((a, b) => b.len - a.len);

function findPrereqModule(prereqText) {
  const txt = String(prereqText || '');
  const hit = PREREQ_CANDIDATES.find((c) => c.regex.test(txt));
  return hit ? hit.mod : null;
}

const SAFE_IMG_DATA_URL_RE = /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/;

export function isSafeImageDataUrl(url) {
  return typeof url === 'string' && SAFE_IMG_DATA_URL_RE.test(url);
}

export function findBestSectionIndex(sections, text) {
  if (!Array.isArray(sections) || sections.length === 0) return -1;
  const words = (String(text || '').toLowerCase().match(/[a-z]{4,}/g) || []);
  let bestIdx = 0;
  let bestScore = -1;
  sections.forEach((s, idx) => {
    const headSet = new Set(String(s.heading || '').toLowerCase().match(/[a-z]{4,}/g) || []);
    const bodySet = new Set(String(s.body || '').toLowerCase().match(/[a-z]{4,}/g) || []);
    let sc = 0;
    for (const w of words) {
      if (headSet.has(w)) sc += 3;
      else if (bodySet.has(w)) sc += 1;
    }
    if (sc > bestScore) {
      bestScore = sc;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

export function renderDiagramCard(diag) {
  if (!diag || !diag.svg) return '';
  return `
    <section class="diagram-card">
      <div class="diagram-head">
        <span class="diagram-badge">📐 Visual Diagram</span>
        <strong>${escapeHtml(diag.title || '')}</strong>
      </div>
      <div class="diagram-svg-wrap">${diag.svg}</div>
      ${diag.caption ? `<p class="diagram-caption muted">${formatRichText(diag.caption)}</p>` : ''}
    </section>
  `;
}

export function renderActiveRecallBox(modId, state) {
  const checks = ACTIVE_RECALL_CHECKS[modId];
  if (!Array.isArray(checks) || !checks.length) return '';
  const answers = state.activeRecallAnswers || {};
  return `
    <section class="ar-box" id="sec-active-recall">
      <div class="ar-head">
        <span class="ar-badge">🧠 Active Recall — True or False (Spot the Flaw)</span>
        <span class="muted">Test your intuition before moving on</span>
      </div>
      <div class="ar-grid">
        ${checks
          .map((chk, idx) => {
            const key = `${modId}:${idx}`;
            const picked = answers[key]; // true | false | undefined
            const answered = picked === true || picked === false;
            const correct = answered && picked === Boolean(chk.isTrue);
            return `
              <div class="ar-card ${answered ? (correct ? 'ar-correct' : 'ar-wrong') : ''}" data-ar-card="${escapeHtml(key)}">
                <div class="ar-stmt lesson-prose">${formatRichText(chk.statement)}</div>
                <div class="ar-btns">
                  <button type="button" class="btn btn-xs ${picked === true ? (correct ? 'btn-success' : 'btn-danger') : 'btn-outline'}" data-ar-pick="${escapeHtml(key)}" data-ar-val="true">✓ True</button>
                  <button type="button" class="btn btn-xs ${picked === false ? (correct ? 'btn-success' : 'btn-danger') : 'btn-outline'}" data-ar-pick="${escapeHtml(key)}" data-ar-val="false">✗ False</button>
                  ${answered ? `<span class="score-pill ${correct ? 'good' : 'low'}">${correct ? 'Correct!' : `Actually ${chk.isTrue ? 'True' : 'False'}`}</span>` : ''}
                </div>
                <div class="ar-explain lesson-prose" ${answered ? '' : 'style="display:none"'}>
                  ${answered ? formatRichText(chk.explanation) : ''}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}

export function bindActiveRecallHandlers(rootEl, modId, state) {
  const checks = ACTIVE_RECALL_CHECKS[modId];
  if (!Array.isArray(checks) || !checks.length || !rootEl) return;
  if (!state.activeRecallAnswers) state.activeRecallAnswers = {};
  rootEl.querySelectorAll('[data-ar-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.arPick;
      const val = btn.dataset.arVal === 'true';
      const idx = Number(key.split(':').pop());
      const chk = checks[idx];
      if (!chk) return;
      state.activeRecallAnswers[key] = val;
      const correct = val === Boolean(chk.isTrue);
      const card = rootEl.querySelector(`[data-ar-card="${key}"]`);
      if (!card) return;
      card.classList.toggle('ar-correct', correct);
      card.classList.toggle('ar-wrong', !correct);
      const btnsHost = card.querySelector('.ar-btns');
      if (btnsHost) {
        btnsHost.querySelectorAll('[data-ar-pick]').forEach((b) => {
          const bVal = b.dataset.arVal === 'true';
          b.className = `btn btn-xs ${bVal === val ? (correct ? 'btn-success' : 'btn-danger') : 'btn-outline'}`;
        });
        let pill = btnsHost.querySelector('.score-pill');
        if (!pill) {
          pill = document.createElement('span');
          btnsHost.appendChild(pill);
        }
        pill.className = `score-pill ${correct ? 'good' : 'low'}`;
        pill.textContent = correct ? 'Correct!' : `Actually ${chk.isTrue ? 'True' : 'False'}`;
      }
      const expEl = card.querySelector('.ar-explain');
      if (expEl) {
        expEl.style.display = '';
        expEl.innerHTML = formatRichText(chk.explanation);
        renderMathInElementSafe(expEl);
      }
    });
  });
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractInlineMath(str, stashMath, stashCurrency) {
  let out = '';
  let i = 0;
  const n = str.length;
  while (i < n) {
    if (str[i] === '\\' && i + 1 < n && str[i + 1] === '$') {
      out += stashCurrency ? stashCurrency('<span class="katex-ignore">$</span>') : '\\$';
      i += 2;
      continue;
    }
    if (str[i] === '$') {
      // Skip unclosed $$ so second $ is not parsed as inline math
      if (str[i + 1] === '$') {
        out += '$$';
        i += 2;
        continue;
      }
      // Opening $ cannot be followed by whitespace or newline
      if (i + 1 >= n || /\s/.test(str[i + 1])) {
        out += '$';
        i++;
        continue;
      }
      // Search for matching closing $ on the same line
      let close = -1;
      for (let j = i + 1; j < n; j++) {
        if (str[j] === '\n') break;
        if (str[j] === '\\' && j + 1 < n) {
          j++;
          continue;
        }
        if (str[j] === '$') {
          if (str[j + 1] === '$') {
            j++;
            continue;
          }
          if (!/\s/.test(str[j - 1])) {
            close = j;
            break;
          }
        }
      }
      if (close !== -1) {
        const inner = str.slice(i + 1, close);
        // Heuristic: avoid matching currency like "$100 and sell at $120"
        const looksLikeCurrency =
          /^\d/.test(inner) && /\s/.test(inner) && close + 1 < n && /\d/.test(str[close + 1]);
        if (!looksLikeCurrency) {
          out += stashMath(str.slice(i, close + 1));
          i = close + 1;
          continue;
        }
        out += stashCurrency ? stashCurrency('<span class="katex-ignore">$</span>') : '$';
        i++;
        continue;
      }
      out += '$';
      i++;
      continue;
    }
    out += str[i];
    i++;
  }
  return out;
}

export function formatRichText(text) {
  if (!text) return '';
  const escBasic = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const phPrefix = `\uE000PG${Math.random().toString(36).slice(2, 7)}_`;
  const phMap = new Map();
  const makePh = (kind, htmlVal) => {
    const key = `${phPrefix}${kind}_${phMap.size}\uE001`;
    phMap.set(key, htmlVal);
    return key;
  };

  // Normalize CRLF -> LF
  let safe = String(text).replace(/\r\n?/g, '\n');

  // 1. Extract fenced code blocks (supports any language label & CRLF)
  safe = safe.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (_, rawLang, code) => {
    const lang = String(rawLang || '').trim().replace(/[^a-z0-9_-]/gi, '') || 'text';
    return makePh('CB', `<pre class="code-block"><code class="lang-${lang}">${escBasic(code)}</code></pre>`);
  });

  // 2. Extract inline code spans before math so $ inside code doesn't interfere
  safe = safe.replace(/`([^`\n]+)`/g, (_, code) => {
    return makePh('IC', `<code class="inline-code">${escBasic(code)}</code>`);
  });

  // 3. Extract LaTeX math spans so markdown bold/italic (*) and <br/> never shatter KaTeX
  const stashMath = (m) => makePh('M', escBasic(m));
  const stashCurrency = (htmlSpan) => makePh('IC', htmlSpan);
  safe = safe.replace(/\$\$[\s\S]+?\$\$/g, stashMath);
  safe = safe.replace(/\\\[[\s\S]+?\\\]/g, stashMath);
  safe = safe.replace(/\\\([\s\S]+?\\\)/g, stashMath);
  safe = extractInlineMath(safe, stashMath, stashCurrency);

  // 4. Escape HTML on remaining prose
  safe = escBasic(safe);

  // 5. Bold & italic on prose only (require non-whitespace inside delimiters so "2 * 3 * 4" stays intact)
  safe = safe.replace(/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/(^|[^*])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');

  // 6. Paragraphs, Markdown pipe tables & bullet lists
  const singleCbRe = new RegExp(`^${phPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}CB_\\d+\\uE001$`);
  const tableSepRe = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/;
  const splitPipeRow = (row) => {
    let r = row.trim();
    if (r.startsWith('|')) r = r.slice(1);
    if (r.endsWith('|')) r = r.slice(0, -1);
    return r.split('|').map((c) => c.trim());
  };
  const renderLinesChunk = (chunkLines) => {
    const nonEmpty = chunkLines.filter((l) => l.trim() !== '');
    if (!nonEmpty.length) return '';
    if (nonEmpty.length === 1 && singleCbRe.test(nonEmpty[0].trim())) return nonEmpty[0].trim();
    if (nonEmpty.every((l) => /^(\s*[-•]\s+|\s*\d+\.\s+)/.test(l.trim()))) {
      const isOrdered = /^\s*\d+\./.test(nonEmpty[0].trim());
      const items = nonEmpty.map((l) => `<li>${l.trim().replace(/^([-•]|\d+\.)\s+/, '')}</li>`).join('');
      return isOrdered ? `<ol class="lesson-list">${items}</ol>` : `<ul class="lesson-list">${items}</ul>`;
    }
    return `<p>${chunkLines.join('<br/>')}</p>`;
  };

  const blocks = safe.split(/\n\n+/).filter((blk) => blk.trim() !== '');
  const html = blocks
    .map((blk) => {
      const trimmed = blk.trim();
      if (singleCbRe.test(trimmed)) return trimmed;
      const lines = blk.split('\n');
      // Check if block contains a Markdown pipe table
      let hasTable = false;
      for (let i = 0; i < lines.length - 1; i++) {
        if (lines[i].includes('|') && tableSepRe.test(lines[i + 1])) {
          hasTable = true;
          break;
        }
      }
      if (!hasTable) {
        return renderLinesChunk(lines);
      }
      const parts = [];
      let buf = [];
      let i = 0;
      while (i < lines.length) {
        if (i + 1 < lines.length && lines[i].includes('|') && tableSepRe.test(lines[i + 1])) {
          if (buf.length) {
            parts.push(renderLinesChunk(buf));
            buf = [];
          }
          const headers = splitPipeRow(lines[i]);
          i += 2;
          const bodyRows = [];
          while (i < lines.length && lines[i].trim() !== '' && lines[i].includes('|')) {
            bodyRows.push(splitPipeRow(lines[i]));
            i++;
          }
          const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>`;
          const tbody = bodyRows.length
            ? `<tbody>${bodyRows
                .map((r) => `<tr>${headers.map((_, ci) => `<td>${r[ci] ?? ''}</td>`).join('')}</tr>`)
                .join('')}</tbody>`
            : '';
          parts.push(`<div class="phys-table-wrap"><table class="phys-sym-table">${thead}${tbody}</table></div>`);
        } else {
          buf.push(lines[i]);
          i++;
        }
      }
      if (buf.length) parts.push(renderLinesChunk(buf));
      return parts.join('');
    })
    .join('');

  // 7. Restore all placeholders in a single pass
  if (!phMap.size) return html;
  const restoreRe = new RegExp(`${phPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:M|IC|CB)_\\d+\\uE001`, 'g');
  return html.replace(restoreRe, (tok) => phMap.get(tok) ?? tok);
}

function truncateHeadingKeepingMath(heading, maxLen = 28) {
  const clean = String(heading || '').replace(/^\d+\.\s*/, '').trim();
  if (clean.length <= maxLen) return clean;
  let out = '';
  let i = 0;
  const n = clean.length;
  while (i < n && out.length < maxLen) {
    if (clean[i] === '$') {
      const end = clean.indexOf('$', i + 1);
      if (end !== -1) {
        const token = clean.slice(i, end + 1);
        if (out.length + token.length <= maxLen + 14 || out.trim().length < 10) {
          out += token;
          i = end + 1;
          continue;
        }
        break;
      }
    }
    out += clean[i];
    i++;
  }
  const trimmed = out.trimEnd();
  return i < n ? `${trimmed}…` : trimmed;
}

export function renderMathInElementSafe(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      ignoredClasses: ['katex-ignore'],
      throwOnError: false
    });
  } catch (_) {
    // Graceful fallback if KaTeX unavailable offline
  }
}

let savedSidebarScrollTop = 0;

function matchesAcademyModule(m, activePillar, search) {
  if (activePillar !== 'all' && m.pillar !== activePillar) return false;
  if (search) {
    const secText = (m.sections || []).map((s) => s.heading).join(' ');
    const glosText = (MODULE_GLOSSARY[m.id] || []).map((g) => `${g.symbol} ${g.meaning}`).join(' ');
    const hay = `${m.code} ${m.title} ${m.subtitle} ${m.summary} ${secText} ${glosText}`.toLowerCase();
    if (!hay.includes(search)) return false;
  }
  return true;
}

function renderModuleListHtml(filtered, activeModId, completed) {
  return (
    filtered
      .map(
        (m) => `
      <button class="module-item ${m.id === activeModId ? 'active' : ''} ${completed[m.id] ? 'done' : ''}" data-mod-id="${m.id}">
        <div class="module-item-top">
          <span class="mod-code pillar-${m.pillar}">${m.code}</span>
          <span class="mod-meta">${m.difficulty} · ${m.readMinutes}m</span>
          ${completed[m.id] ? '<span class="check-badge">✓</span>' : ''}
        </div>
        <div class="module-item-title">${m.title}</div>
      </button>`
      )
      .join('') || '<div class="empty-note">No modules match your filter.</div>'
  );
}

export function renderCurriculumView(container, state, callbacks) {
  unmountMathLab();
  const prevList = container.querySelector('.module-list');
  if (prevList) savedSidebarScrollTop = prevList.scrollTop;

  const enabledModules = ALL_MODULES.filter((m) => isPillarEnabled(state, m.pillar));
  const baseModules = enabledModules.length > 0 ? enabledModules : ALL_MODULES;
  const activePillar =
    state.academyFilter && state.academyFilter !== 'all' && isPillarEnabled(state, state.academyFilter)
      ? state.academyFilter
      : 'all';
  const search = (state.academySearch || '').toLowerCase().trim();
  const completed = state.completedModules || {};

  const filtered = baseModules.filter((m) => matchesAcademyModule(m, activePillar, search));

  const activeMod =
    baseModules.find((m) => m.id === state.selectedModuleId) ||
    filtered[0] ||
    baseModules[0];

  const isALevelMath = ['h2math', 'h2fm', 'h3math'].includes(activeMod.pillar);
  const isTopicExamPillar = ['h2math', 'h2fm', 'h3math', 'olympiad'].includes(activeMod.pillar);
  const insightLabel = isALevelMath
    ? 'Exam Insight'
    : activeMod.pillar === 'olympiad'
      ? 'Olympiad Insight'
      : 'Quant Desk Insight';

  const computeProgress = () => {
    const totalDone = baseModules.filter((m) => completed[m.id]).length;
    const totalPct = baseModules.length ? Math.round((totalDone / baseModules.length) * 100) : 0;
    if (activePillar !== 'all') {
      const pillarMods = baseModules.filter((m) => m.pillar === activePillar);
      const pDone = pillarMods.filter((m) => completed[m.id]).length;
      const pPct = pillarMods.length ? Math.round((pDone / pillarMods.length) * 100) : 0;
      return {
        label: `${PILLAR_NAMES[activePillar] || activePillar} Mastery`,
        text: `${pDone} / ${pillarMods.length} (${pPct}%)`,
        pct: pPct
      };
    }
    return {
      label: 'Quant Mastery',
      text: `${totalDone} / ${baseModules.length} (${totalPct}%)`,
      pct: totalPct
    };
  };

  const prog = computeProgress();

  // Build quick jump TOC chips for active module (Intuition starts at H3 Math, Olympiad, NUS Uni & H2 Physics)
  const showIntuition = Boolean(activeMod.eli5) && activeMod.pillar !== 'h2math' && activeMod.pillar !== 'h2fm';
  const tocChips = [];
  if (showIntuition) tocChips.push({ target: 'sec-eli5', label: '💡 Intuition' });
  if (MODULE_GLOSSARY[activeMod.id]?.length) tocChips.push({ target: 'sec-glossary', label: '📖 Symbols' });
  activeMod.sections.forEach((sec, i) => {
    const shortTitle = truncateHeadingKeepingMath(sec.heading, 26);
    tocChips.push({ target: `sec-topic-${i}`, label: `${i + 1}. ${shortTitle}` });
  });
  if (MODULE_TRY_EXAMPLES[activeMod.id]?.length) tocChips.push({ target: 'sec-tryit', label: '✏️ Try-It' });
  if (activeMod.pitfalls?.length) tocChips.push({ target: 'sec-pitfalls', label: '⚠️ Pitfalls' });
  tocChips.push({ target: 'sec-notes', label: '📝 Notes' });

  container.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="progress-card">
          <div class="progress-row">
            <span class="label-caps" id="academyProgressLabel">${prog.label}</span>
            <strong class="mono" id="academyProgressText">${prog.text}</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" id="academyProgressFill" style="width:${prog.pct}%"></div>
          </div>
          <div class="pillar-pills">
            <button class="pill ${activePillar === 'all' ? 'active' : ''}" data-pillar="all">All</button>
            ${isPillarEnabled(state, 'h2math') ? `<button class="pill ${activePillar === 'h2math' ? 'active' : ''}" data-pillar="h2math">H2 Math</button>` : ''}
            ${isPillarEnabled(state, 'h2fm') ? `<button class="pill ${activePillar === 'h2fm' ? 'active' : ''}" data-pillar="h2fm">H2 FM</button>` : ''}
            ${isPillarEnabled(state, 'h3math') ? `<button class="pill ${activePillar === 'h3math' ? 'active' : ''}" data-pillar="h3math">H3 Math</button>` : ''}
            ${isPillarEnabled(state, 'olympiad') ? `<button class="pill ${activePillar === 'olympiad' ? 'active' : ''}" data-pillar="olympiad">Olympiad</button>` : ''}
            ${isPillarEnabled(state, 'math') ? `<button class="pill ${activePillar === 'math' ? 'active' : ''}" data-pillar="math">NUS Math</button>` : ''}
            ${isPillarEnabled(state, 'finance') ? `<button class="pill ${activePillar === 'finance' ? 'active' : ''}" data-pillar="finance">NUS QF</button>` : ''}
            ${isPillarEnabled(state, 'computing') ? `<button class="pill ${activePillar === 'computing' ? 'active' : ''}" data-pillar="computing">Computing</button>` : ''}
          </div>
          <input type="search" id="academySearchInput" class="input-dark" placeholder="Search topic, symbol, MA1100, 9758, Maclaurin, CRT..." value="${escapeHtml(state.academySearch || '')}" />
        </div>

        <div class="module-list" id="academyModuleList">
          ${renderModuleListHtml(filtered, activeMod.id, completed)}
        </div>
      </aside>

      <article class="lesson-pane" id="lessonPane">
        <div class="lesson-hero">
          <div class="lesson-hero-top">
            <span class="pillar-tag pillar-${activeMod.pillar}">${activeMod.pillarLabel} · ${activeMod.code}</span>
            ${activeMod.requirementSlot ? `<span class="difficulty-tag">${activeMod.requirementSlot}</span>` : `<span class="difficulty-tag">${activeMod.difficulty}</span>`}
            <span class="muted">${activeMod.sections.length} syllabus topics · ${activeMod.readMinutes} min</span>
          </div>
          <h2><span class="title-course-code">${activeMod.code}</span> ${activeMod.title}</h2>
          <p class="lesson-subtitle">${activeMod.subtitle}</p>
          <p class="lesson-summary">${activeMod.summary}</p>
          <div class="lesson-prereqs">
            <span class="muted">Prerequisites:</span>
            ${activeMod.prerequisites
              .map((p) => {
                const match = findPrereqModule(p);
                return match
                  ? `<button type="button" class="prereq-chip prereq-link" data-nav-mod="${match.id}" title="Jump to ${match.code}">${p} →</button>`
                  : `<span class="prereq-chip">${p}</span>`;
              })
              .join('')}
          </div>
          <div class="lesson-actions">
            <button class="btn ${completed[activeMod.id] ? 'btn-success' : 'btn-primary'}" id="btnToggleComplete">
              ${completed[activeMod.id] ? '✓ Module Completed' : 'Mark Module Complete'}
            </button>
            ${
              isALevelMath
                ? `<button class="btn btn-outline" id="btnJumpTechReps" type="button" title="Start with fast fluency reps for ${escapeHtml(activeMod.code)}">⚡ Technical Reps →</button>`
                : ''
            }
            <button class="btn btn-outline" id="btnJumpQuiz" type="button">✍️ Practice Questions →</button>
            <button class="btn btn-outline" id="btnJumpExam" type="button">${isTopicExamPillar ? '📝 Topical Exam →' : '📝 Sit 100-Mark Final →'}</button>
          </div>
        </div>

        <nav class="lesson-toc" id="lessonToc" aria-label="Jump to section">
          <span class="muted" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em">Jump:</span>
          ${tocChips.map((c) => `<button type="button" class="toc-chip" data-scroll-target="${c.target}">${escapeHtml(c.label)}</button>`).join('')}
        </nav>

        ${activeMod.labId ? `<div id="embeddedLabHost" class="embedded-lab-host"></div>` : ''}

        ${
          showIntuition
            ? `<section class="eli5-card" id="sec-eli5">
                <div class="eli5-head">
                  <span class="eli5-badge">💡 Intuition</span>
                </div>
                <div class="lesson-prose">${formatRichText(activeMod.eli5)}</div>
              </section>`
            : ''
        }

        ${
          MODULE_GLOSSARY[activeMod.id]?.length
            ? `<details class="glossary-card" id="sec-glossary" open>
                <summary class="glossary-head">
                  <span class="glossary-badge">📖 New Symbols &amp; Terms Introduced Here (${MODULE_GLOSSARY[activeMod.id].length})</span>
                </summary>
                <div class="glossary-grid">
                  ${MODULE_GLOSSARY[activeMod.id]
                    .map(
                      (item) => `
                    <div class="glossary-row">
                      <div class="glossary-sym">${formatRichText(item.symbol)}</div>
                      <div class="glossary-def">${formatRichText(item.meaning)}</div>
                    </div>`
                    )
                    .join('')}
                </div>
              </details>`
            : ''
        }

        <div class="lesson-sections">
          ${(() => {
            const modDiags = getMathDiagramsForModule(activeMod.id);
            const secCount = activeMod.sections.length;
            const diagsBySec = Array.from({ length: secCount }, () => []);
            modDiags.forEach((d) => {
              const idx = findBestSectionIndex(
                activeMod.sections,
                `${d.matchHint || ''} ${d.title || ''} ${d.caption || ''}`
              );
              if (idx >= 0 && idx < secCount) diagsBySec[idx].push(d);
            });
            const modNuances = MODULE_NUANCES[activeMod.id] || [];
            const bySec = Array.from({ length: secCount }, () => []);
            if (secCount > 0 && modNuances.length > 0) {
              const secTokens = activeMod.sections.map((s) =>
                `${s.heading || ''} ${s.body || ''}`.toLowerCase().match(/[a-z]{4,}/g) || []
              );
              const secSets = secTokens.map((arr) => new Set(arr));
              modNuances.forEach((n, idx) => {
                if (Number.isInteger(n.sectionIdx) && n.sectionIdx >= 0 && n.sectionIdx < secCount) {
                  bySec[n.sectionIdx].push(n);
                  return;
                }
                const words = (`${n.title || ''} ${n.nuance || ''}`.toLowerCase().match(/[a-z]{4,}/g) || []);
                let bestIdx = idx % secCount;
                let bestScore = 0;
                for (let s = 0; s < secCount; s++) {
                  let sc = 0;
                  for (const w of words) if (secSets[s].has(w)) sc++;
                  if (sc > bestScore) {
                    bestScore = sc;
                    bestIdx = s;
                  }
                }
                bySec[bestIdx].push(n);
              });
            }
            return activeMod.sections
              .map(
                (sec, secIdx) => `
            <section class="lesson-section" id="sec-topic-${secIdx}">
              <h3>${sec.heading}</h3>
              <div class="lesson-prose">${formatRichText(sec.body)}</div>
              ${(diagsBySec[secIdx] || []).map((d) => renderDiagramCard(d)).join('')}
              ${
                bySec[secIdx]?.length
                  ? bySec[secIdx]
                      .map(
                        (item) => `
                  <div class="lesson-prose" style="margin-top:10px">
                    <p><strong>${formatRichText(item.title)}</strong></p>
                    ${formatRichText(item.nuance)}
                  </div>`
                      )
                      .join('')
                  : ''
              }
              ${
                sec.keyTakeaway
                  ? `<div class="callout-tip"><strong>${insightLabel}:</strong> ${formatRichText(sec.keyTakeaway)}</div>`
                  : ''
              }
              ${
                sec.example
                  ? `<div class="worked-example">
                      <div class="example-title">📐 ${sec.example.title}</div>
                      <div class="example-problem"><strong>Problem:</strong> ${formatRichText(sec.example.problem)}</div>
                      <details class="example-solution">
                        <summary>Show Worked Derivation</summary>
                        <div class="lesson-prose">${formatRichText(sec.example.solution)}</div>
                      </details>
                    </div>`
                  : ''
              }
            </section>`
              )
              .join('');
          })()}
        </div>

        ${renderActiveRecallBox(activeMod.id, state)}

        ${
          MODULE_TRY_EXAMPLES[activeMod.id]?.length
            ? `<section class="try-examples-box" id="sec-tryit">
                <div class="try-examples-head">
                  <h4>✏️ Quick Try-It Examples (${activeMod.code})</h4>
                  <span class="muted">Work these out on paper while reading, then reveal the solution</span>
                </div>
                <div class="try-examples-grid">
                  ${MODULE_TRY_EXAMPLES[activeMod.id]
                    .map(
                      (ex, exIdx) => `
                    <div class="try-card">
                      <div class="try-card-head">
                        <div class="example-title">${ex.title}</div>
                        <div class="try-card-btns">
                          <button type="button" class="btn btn-xs btn-primary" data-stylus-try-idx="${exIdx}">✏️ Stylus</button>
                          <button type="button" class="btn btn-xs btn-outline" data-copy-try-idx="${exIdx}">📋 Copy for Free AI</button>
                        </div>
                      </div>
                      <div class="lesson-prose">${formatRichText(ex.problem)}</div>
                      ${(() => {
                        const hwKey = `try-${activeMod.id}-${exIdx}`;
                        const hw = state.handwrittenAnswers?.[hwKey];
                        if (!isSafeImageDataUrl(hw?.imageDataUrl)) return '';
                        const safeImg = escapeHtml(hw.imageDataUrl);
                        return `
                          <div class="hw-attached-card">
                            <div class="hw-attached-head">
                              <span class="hw-attached-badge">✍️ Attached Handwritten Working · <span class="muted" style="font-weight:500">🔍 Tap image to expand</span></span>
                              <div class="hw-attached-actions">
                                <button type="button" class="btn btn-xs btn-outline" data-stylus-try-idx="${exIdx}">✏️ Edit</button>
                                <button type="button" class="btn btn-xs btn-outline" data-hw-copy="${hwKey}">📋 Copy Image</button>
                                <a class="btn btn-xs btn-ghost" href="${safeImg}" download="${hwKey}.png">⬇ PNG</a>
                                <button type="button" class="btn btn-xs btn-ghost" data-hw-del="${hwKey}" title="Remove handwritten answer">🗑</button>
                              </div>
                            </div>
                            <img src="${safeImg}" alt="My handwritten attempt" class="hw-preview-img" data-hw-lightbox title="Tap to expand fullscreen" />
                          </div>`;
                      })()}
                      <details class="example-solution">
                        <summary>Show Step-by-Step Solution</summary>
                        <div class="lesson-prose try-sol">${formatRichText(ex.solution)}</div>
                      </details>
                    </div>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }

        ${
          activeMod.pitfalls?.length
            ? `<section class="pitfalls-card" id="sec-pitfalls">
                <h4>⚠️ Common Pitfalls & Exam Traps</h4>
                <ul>${activeMod.pitfalls.map((p) => `<li>${formatRichText(p)}</li>`).join('')}</ul>
              </section>`
            : ''
        }

        <section class="module-notes-card" id="sec-notes">
          <div class="notes-label-bar">
            <h4>📝 My Personal Notes (${activeMod.code})</h4>
            <span class="muted" id="moduleNoteStatus">Auto-saved locally</span>
          </div>
          <textarea id="moduleNotesInput" class="input-dark" rows="3" placeholder="Jot down key proof tricks, lecture reminders, or formulas for ${activeMod.code}...">${escapeHtml((state.moduleNotes || {})[activeMod.id] || '')}</textarea>
        </section>

        <section class="lesson-next-steps-card" id="sec-next-steps">
          <div class="next-steps-head">
            <span class="next-steps-kicker">RECOMMENDED PROGRESSION · ${escapeHtml(activeMod.code)}</span>
            <h4>🚀 What to Do Next</h4>
            <p class="muted">Build speed and confidence step-by-step — start with fluency reps before sitting the full exam paper.</p>
          </div>
          <div class="next-steps-grid">
            <button type="button" class="next-step-btn step-primary" data-next-step="all">
              <span class="next-step-num mono">STEP 1</span>
              <strong>✍️ Practice Questions</strong>
              <span class="muted">${isALevelMath ? 'Technical reps → Intermediate → Prelim' : 'Topic drills &amp; worked bank'}</span>
            </button>
            <button type="button" class="next-step-btn" data-next-step="mixed">
              <span class="next-step-num mono">STEP 2</span>
              <strong>🎲 Timed Mixed Drill</strong>
              <span class="muted">20m / 40m / 1h unseen mix</span>
            </button>
            <button type="button" class="next-step-btn" data-next-step="exam">
              <span class="next-step-num mono">STEP 3</span>
              <strong>📝 ${isTopicExamPillar ? 'Topical Exam' : '100-Mark Final'}</strong>
              <span class="muted">Timed exam simulation</span>
            </button>
          </div>
        </section>

        <div class="lesson-footer-nav">
          ${(() => {
            const idx = baseModules.findIndex((m) => m.id === activeMod.id);
            const prev = idx > 0 ? baseModules[idx - 1] : null;
            const next = idx >= 0 && idx < baseModules.length - 1 ? baseModules[idx + 1] : null;
            return `
              ${prev ? `<button class="btn btn-ghost" data-nav-mod="${prev.id}">← ${prev.code}: ${prev.title}</button>` : '<span></span>'}
              <button type="button" class="btn btn-ghost" id="btnBackToTop">↑ Top</button>
              ${next ? `<button class="btn btn-primary" data-nav-mod="${next.id}">${next.code}: ${next.title} →</button>` : '<span></span>'}
            `;
          })()}
        </div>
      </article>
    </div>
  `;

  const moduleListEl = container.querySelector('#academyModuleList');
  if (moduleListEl) {
    moduleListEl.scrollTop = savedSidebarScrollTop;
    moduleListEl.addEventListener('scroll', () => {
      savedSidebarScrollTop = moduleListEl.scrollTop;
    });
  }

  const navigateToModule = (id, ensureVisibleInSidebar = false) => {
    const target = ALL_MODULES.find((m) => m.id === id);
    const patch = { selectedModuleId: id };
    if (ensureVisibleInSidebar && target) {
      if (state.academyFilter && state.academyFilter !== 'all' && target.pillar !== state.academyFilter) {
        patch.academyFilter = 'all';
      }
      if (state.academySearch && !matchesAcademyModule(target, patch.academyFilter || state.academyFilter || 'all', state.academySearch.toLowerCase().trim())) {
        patch.academySearch = '';
      }
    }
    callbacks.updateState(patch);
    requestAnimationFrame(() => {
      const pane = document.getElementById('lessonPane');
      if (pane) {
        const top = pane.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
      document.querySelector('#academyModuleList .module-item.active')?.scrollIntoView({ block: 'nearest' });
    });
  };

  const bindSidebarModuleClicks = (rootEl) => {
    rootEl?.querySelectorAll('[data-mod-id]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToModule(btn.dataset.modId, false));
    });
  };
  bindSidebarModuleClicks(moduleListEl);

  container.querySelectorAll('[data-nav-mod]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToModule(btn.dataset.navMod, true));
  });

  // Bind pillar filter pills
  container.querySelectorAll('.pill[data-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      savedSidebarScrollTop = 0;
      callbacks.updateState({ academyFilter: btn.dataset.pillar });
    });
  });

  // Live sidebar-only search (does NOT rebuild #lessonPane or reset KaTeX/Math Labs)
  const searchInput = container.querySelector('#academySearchInput');
  searchInput?.addEventListener('input', (e) => {
    const q = e.target.value;
    state.academySearch = q;
    if (!moduleListEl) return;
    const nextFiltered = baseModules.filter((m) =>
      matchesAcademyModule(m, activePillar, q.toLowerCase().trim())
    );
    moduleListEl.innerHTML = renderModuleListHtml(nextFiltered, activeMod.id, state.completedModules || {});
    bindSidebarModuleClicks(moduleListEl);
    renderMathInElementSafe(moduleListEl);
  });

  // In-place toggle complete (preserves open <details>, scroll, and Math Labs)
  container.querySelector('#btnToggleComplete')?.addEventListener('click', (e) => {
    callbacks.toggleModuleComplete(activeMod.id, { skipRerender: true });
    const isDone = Boolean(state.completedModules[activeMod.id]);
    const btn = e.currentTarget;
    btn.className = `btn ${isDone ? 'btn-success' : 'btn-primary'}`;
    btn.textContent = isDone ? '✓ Module Completed' : 'Mark Module Complete';

    const sideItem = container.querySelector(`#academyModuleList .module-item[data-mod-id="${activeMod.id}"]`);
    if (sideItem) {
      sideItem.classList.toggle('done', isDone);
      const topRow = sideItem.querySelector('.module-item-top');
      const existingBadge = sideItem.querySelector('.check-badge');
      if (isDone && !existingBadge && topRow) {
        const span = document.createElement('span');
        span.className = 'check-badge';
        span.textContent = '✓';
        topRow.appendChild(span);
      } else if (!isDone && existingBadge) {
        existingBadge.remove();
      }
    }

    const nextProg = computeProgress();
    const lbl = container.querySelector('#academyProgressLabel');
    const txt = container.querySelector('#academyProgressText');
    const fill = container.querySelector('#academyProgressFill');
    if (lbl) lbl.textContent = nextProg.label;
    if (txt) txt.textContent = nextProg.text;
    if (fill) fill.style.width = `${nextProg.pct}%`;
  });

  container.querySelector('#btnJumpTechReps')?.addEventListener('click', () => {
    callbacks.openQuizForModule(activeMod, 'all');
  });

  container.querySelector('#btnJumpQuiz')?.addEventListener('click', () => {
    callbacks.openQuizForModule(activeMod, 'all');
  });

  container.querySelector('#btnJumpExam')?.addEventListener('click', () => {
    callbacks.openExamForModule(activeMod);
  });

  container.querySelectorAll('[data-next-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = btn.dataset.nextStep;
      if (step === 'technical' || step === 'intermediate' || step === 'prelim' || step === 'all') {
        callbacks.openQuizForModule(activeMod, step);
      } else if (step === 'mixed') {
        callbacks.openMixedDrillForModule?.(activeMod);
      } else if (step === 'exam') {
        callbacks.openExamForModule(activeMod);
      }
    });
  });

  container.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  container.querySelector('#btnBackToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.querySelector('#moduleNotesInput')?.addEventListener('input', (e) => {
    const ok = callbacks.saveModuleNote(activeMod.id, e.target.value);
    const st = container.querySelector('#moduleNoteStatus');
    if (st) st.textContent = ok === false ? '⚠ Storage full (not saved)' : '✓ Saved';
  });

  container.querySelectorAll('[data-stylus-try-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.stylusTryIdx);
      const ex = (MODULE_TRY_EXAMPLES[activeMod.id] || [])[idx];
      if (!ex) return;
      callbacks.openScratchpadFor({
        key: `try-${activeMod.id}-${idx}`,
        title: `${activeMod.code} · Try-It: ${ex.title}`,
        prompt: ex.problem,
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

  container.querySelectorAll('[data-copy-try-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ex = (MODULE_TRY_EXAMPLES[activeMod.id] || [])[Number(btn.dataset.copyTryIdx)];
      if (!ex) return;
      const isAL = ['h2math', 'h2fm', 'h3math', 'olympiad'].includes(activeMod.pillar);
      const role = activeMod.pillar === 'olympiad'
        ? 'rigorous International Mathematical Olympiad & SMO Coach'
        : isAL
          ? 'rigorous Singapore GCE A-Level H2/H3 Mathematics Examiner'
          : 'rigorous NUS Mathematics & Quantitative Finance Professor';
      const prompt = `You are a ${role}.\n\nCourse: [${isAL ? '' : 'NUS '}${activeMod.code}] ${activeMod.title}\nExample: ${ex.title}\n\nQuestion:\n${ex.problem}\n\nOfficial Solution (for verification):\n${ex.solution}\n\nMy Working / Question:\n(Paste your attempt or ask for a deeper explanation here!)`;
      try {
        await navigator.clipboard.writeText(prompt);
        callbacks.showToast?.('Copied! Paste into free ChatGPT, Gemini, or Claude.', 'success');
      } catch {
        window.prompt('Copy this prompt for free AI:', prompt);
      }
    });
  });

  if (activeMod.labId) {
    mountMathLab(container.querySelector('#embeddedLabHost'), activeMod.labId);
  }

  bindActiveRecallHandlers(container, activeMod.id, state);
  renderMathInElementSafe(container);
}
