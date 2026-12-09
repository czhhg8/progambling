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
import { MODULE_TRY_EXAMPLES as NUS_TRY_EXAMPLES } from '../data/module-examples.js';
import { ALEVEL_TRY_EXAMPLES } from '../data/module-examples-alevel.js';
import { MODULE_GLOSSARY } from '../data/module-glossary.js';

const MODULE_TRY_EXAMPLES = { ...NUS_TRY_EXAMPLES, ...ALEVEL_TRY_EXAMPLES };
import { mountMathLab } from './math-labs.js';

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
  ...NUS_MODULES_SORTED
];

export function formatRichText(text) {
  if (!text) return '';
  // Extract fenced code blocks first
  const codeBlocks = [];
  let safe = text.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    codeBlocks.push(`<pre class="code-block"><code class="lang-${lang || 'text'}">${escaped}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // Escape HTML except our tokens
  safe = safe.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Inline code
  safe = safe.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  // Bold & italic
  safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // Paragraphs & bullet lists
  const blocks = safe.split(/\n\n+/);
  const html = blocks
    .map((blk) => {
      const lines = blk.split('\n');
      if (lines.every((l) => /^(\s*[-•]\s+|\s*\d+\.\s+)/.test(l.trim()) || l.trim() === '')) {
        const isOrdered = /^\s*\d+\./.test(lines[0].trim());
        const items = lines
          .filter((l) => l.trim())
          .map((l) => `<li>${l.trim().replace(/^([-•]|\d+\.)\s+/, '')}</li>`)
          .join('');
        return isOrdered ? `<ol class="lesson-list">${items}</ol>` : `<ul class="lesson-list">${items}</ul>`;
      }
      if (blk.trim().startsWith('@@CODEBLOCK_')) return blk.trim();
      return `<p>${blk.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');

  return html.replace(/@@CODEBLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)]);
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
      throwOnError: false
    });
  } catch (_) {
    // Graceful fallback if KaTeX unavailable offline
  }
}

export function renderCurriculumView(container, state, callbacks) {
  const activePillar = state.academyFilter || 'all';
  const search = (state.academySearch || '').toLowerCase().trim();
  const completed = state.completedModules || {};

  const filtered = ALL_MODULES.filter((m) => {
    if (activePillar !== 'all' && m.pillar !== activePillar) return false;
    if (search) {
      const hay = `${m.code} ${m.title} ${m.subtitle} ${m.summary}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const activeMod =
    ALL_MODULES.find((m) => m.id === state.selectedModuleId) ||
    filtered[0] ||
    ALL_MODULES[0];

  const totalDone = ALL_MODULES.filter((m) => completed[m.id]).length;
  const pct = Math.round((totalDone / ALL_MODULES.length) * 100);

  container.innerHTML = `
    <div class="academy-layout">
      <aside class="academy-sidebar">
        <div class="progress-card">
          <div class="progress-row">
            <span class="label-caps">Quant Mastery</span>
            <strong class="mono">${totalDone} / ${ALL_MODULES.length} (${pct}%)</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="pillar-pills">
            <button class="pill ${activePillar === 'all' ? 'active' : ''}" data-pillar="all">All (${ALL_MODULES.length})</button>
            <button class="pill ${activePillar === 'h2math' ? 'active' : ''}" data-pillar="h2math">H2 Math (${H2_MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'h2fm' ? 'active' : ''}" data-pillar="h2fm">H2 FM (${H2_FM_MODULES.length})</button>
            <button class="pill ${activePillar === 'h3math' ? 'active' : ''}" data-pillar="h3math">H3 Math (${H3_MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'math' ? 'active' : ''}" data-pillar="math">NUS Math (${MATH_MODULES.length})</button>
            <button class="pill ${activePillar === 'finance' ? 'active' : ''}" data-pillar="finance">NUS QF (${FINANCE_MODULES.length})</button>
            <button class="pill ${activePillar === 'computing' ? 'active' : ''}" data-pillar="computing">Computing (${COMPUTING_MODULES.length})</button>
          </div>
          <input type="search" id="academySearchInput" class="input-dark" placeholder="Search MA1100, QF2104, 9758, 9649, 9820..." value="${state.academySearch || ''}" />
        </div>

        <div class="module-list">
          ${filtered
            .map(
              (m) => `
            <button class="module-item ${m.id === activeMod.id ? 'active' : ''} ${completed[m.id] ? 'done' : ''}" data-mod-id="${m.id}">
              <div class="module-item-top">
                <span class="mod-code pillar-${m.pillar}">${m.code}</span>
                <span class="mod-meta">${m.difficulty} · ${m.readMinutes}m</span>
                ${completed[m.id] ? '<span class="check-badge">✓</span>' : ''}
              </div>
              <div class="module-item-title">${m.title}</div>
            </button>`
            )
            .join('') || '<div class="empty-note">No modules match your filter.</div>'}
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
                const match = ALL_MODULES.find((m) =>
                  m.code.split('/').some((part) => p.toUpperCase().includes(part.trim().toUpperCase()))
                );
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
            <button class="btn btn-outline" id="btnJumpQuiz">Practice Quizzes →</button>
            <button class="btn btn-outline" id="btnJumpExam">📝 Sit 100-Mark Final →</button>
          </div>
        </div>

        ${activeMod.labId ? `<div id="embeddedLabHost" class="embedded-lab-host"></div>` : ''}

        ${
          activeMod.eli5
            ? `<section class="eli5-card">
                <div class="eli5-head">
                  <span class="eli5-badge">🧒 Explain Like I'm 5 — Intuition First</span>
                  <span class="muted">Plain-English big picture before the formal notation below</span>
                </div>
                <div class="lesson-prose">${formatRichText(activeMod.eli5)}</div>
              </section>`
            : ''
        }

        ${
          MODULE_GLOSSARY[activeMod.id]?.length
            ? `<details class="glossary-card" open>
                <summary class="glossary-head">
                  <span class="glossary-badge">📖 New Symbols &amp; Terms Introduced Here (${MODULE_GLOSSARY[activeMod.id].length})</span>
                  <span class="muted">Follows H2 Math → H2 FM → H3 Math → NUS progression (prior symbols omitted)</span>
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
          ${activeMod.sections
            .map(
              (sec) => `
            <section class="lesson-section">
              <h3>${sec.heading}</h3>
              <div class="lesson-prose">${formatRichText(sec.body)}</div>
              ${
                sec.keyTakeaway
                  ? `<div class="callout-tip"><strong>Quant Desk Insight:</strong> ${formatRichText(sec.keyTakeaway)}</div>`
                  : ''
              }
              ${
                sec.example
                  ? `<div class="worked-example">
                      <div class="example-title">📐 ${sec.example.title}</div>
                      <div class="example-problem"><strong>Problem:</strong> ${formatRichText(sec.example.problem)}</div>
                      <details class="example-solution" open>
                        <summary>Worked Derivation</summary>
                        <div class="lesson-prose">${formatRichText(sec.example.solution)}</div>
                      </details>
                    </div>`
                  : ''
              }
            </section>`
            )
            .join('')}
        </div>

        ${
          MODULE_TRY_EXAMPLES[activeMod.id]?.length
            ? `<section class="try-examples-box">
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
                        const hw = state.handwrittenAnswers?.[`try-${activeMod.id}-${exIdx}`];
                        return hw?.imageDataUrl
                          ? `<img src="${hw.imageDataUrl}" alt="My handwritten attempt" class="hw-preview-img" data-stylus-try-idx="${exIdx}" title="Click to keep writing" style="margin:8px 0" />`
                          : '';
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
            ? `<section class="pitfalls-card">
                <h4>⚠️ Common Pitfalls & Exam Traps</h4>
                <ul>${activeMod.pitfalls.map((p) => `<li>${formatRichText(p)}</li>`).join('')}</ul>
              </section>`
            : ''
        }

        <section class="module-notes-card">
          <div class="notes-label-bar">
            <h4>📝 My Personal Notes (${activeMod.code})</h4>
            <span class="muted" id="moduleNoteStatus">Auto-saved locally</span>
          </div>
          <textarea id="moduleNotesInput" class="input-dark" rows="3" placeholder="Jot down key proof tricks, lecture reminders, or formulas for ${activeMod.code}...">${(state.moduleNotes || {})[activeMod.id] || ''}</textarea>
        </section>

        <div class="lesson-footer-nav">
          ${(() => {
            const idx = ALL_MODULES.findIndex((m) => m.id === activeMod.id);
            const prev = idx > 0 ? ALL_MODULES[idx - 1] : null;
            const next = idx < ALL_MODULES.length - 1 ? ALL_MODULES[idx + 1] : null;
            return `
              ${prev ? `<button class="btn btn-ghost" data-nav-mod="${prev.id}">← ${prev.code}: ${prev.title}</button>` : '<span></span>'}
              ${next ? `<button class="btn btn-primary" data-nav-mod="${next.id}">${next.code}: ${next.title} →</button>` : '<span></span>'}
            `;
          })()}
        </div>
      </article>
    </div>
  `;

  // Bind events
  container.querySelectorAll('.pill[data-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.updateState({ academyFilter: btn.dataset.pillar });
    });
  });

  const searchInput = container.querySelector('#academySearchInput');
  searchInput?.addEventListener('input', (e) => {
    callbacks.updateState({ academySearch: e.target.value }, { preserveFocusId: 'academySearchInput' });
  });

  container.querySelectorAll('[data-mod-id], [data-nav-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modId || btn.dataset.navMod;
      callbacks.updateState({ selectedModuleId: id });
      requestAnimationFrame(() => {
        const pane = document.getElementById('lessonPane');
        if (pane) {
          const top = pane.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      });
    });
  });

  container.querySelector('#btnToggleComplete')?.addEventListener('click', () => {
    callbacks.toggleModuleComplete(activeMod.id);
  });

  container.querySelector('#btnJumpQuiz')?.addEventListener('click', () => {
    callbacks.openQuizForModule(activeMod);
  });

  container.querySelector('#btnJumpExam')?.addEventListener('click', () => {
    callbacks.openExamForModule(activeMod);
  });

  container.querySelector('#moduleNotesInput')?.addEventListener('input', (e) => {
    callbacks.saveModuleNote(activeMod.id, e.target.value);
    const st = container.querySelector('#moduleNoteStatus');
    if (st) st.textContent = '✓ Saved';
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

  container.querySelectorAll('[data-copy-try-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ex = (MODULE_TRY_EXAMPLES[activeMod.id] || [])[Number(btn.dataset.copyTryIdx)];
      if (!ex) return;
      const isAL = ['h2math', 'h2fm', 'h3math'].includes(activeMod.pillar);
      const prompt = `You are a rigorous ${isAL ? 'Singapore GCE A-Level H2/H3 Mathematics Examiner' : 'NUS Mathematics & Quantitative Finance Professor'}.\n\nCourse: [${isAL ? '' : 'NUS '}${activeMod.code}] ${activeMod.title}\nExample: ${ex.title}\n\nQuestion:\n${ex.problem}\n\nOfficial Solution (for verification):\n${ex.solution}\n\nMy Working / Question:\n(Paste your attempt or ask for a deeper explanation here!)`;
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

  renderMathInElementSafe(container.querySelector('#lessonPane'));
}
