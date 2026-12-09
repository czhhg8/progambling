// NUS Math + QF Formula Sheet & Spaced-Repetition Flashcard Deck
import { formatRichText, renderMathInElementSafe } from './curriculum-view.js';

export const FORMULA_CARDS = [
  // NUS Math & Stats
  { id: 'fc-1', pillar: 'math', code: 'MA1100', title: 'De Morgan & Quantifier Negation', front: 'How do you negate $\\forall x,\\, P(x)$ and $\\exists x,\\, P(x)$?', back: '$$\\neg(\\forall x,\\,P(x)) \\equiv \\exists x,\\,\\neg P(x), \\qquad \\neg(\\exists x,\\,P(x)) \\equiv \\forall x,\\,\\neg P(x)$$' },
  { id: 'fc-2', pillar: 'math', code: 'MA2001', title: 'Rank-Nullity Theorem', front: 'State the Rank-Nullity Theorem for an $m \\times n$ matrix $A$.', back: '$$\\text{rank}(A) + \\text{nullity}(A) = n, \\qquad \\dim\\text{Col}(A) + \\dim\\text{Null}(A) = n$$' },
  { id: 'fc-3', pillar: 'math', code: 'MA2001', title: 'Normal Equations (Least Squares)', front: 'Write the Normal Equations minimizing $\\|A\\mathbf{x} - \\mathbf{b}\\|_2^2$.', back: '$$A^\\top A\\hat{\\mathbf{x}} = A^\\top \\mathbf{b} \\implies \\hat{\\mathbf{x}} = (A^\\top A)^{-1}A^\\top \\mathbf{b}$$' },
  { id: 'fc-4', pillar: 'math', code: 'MA2002', title: 'Taylor’s Theorem (Lagrange Remainder)', front: 'Write Taylor’s expansion of $f(x)$ around $a$ with Lagrange remainder $R_n(x)$.', back: '$$f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$ for some $c$ between $a$ and $x$.' },
  { id: 'fc-5', pillar: 'math', code: 'MA2101', title: 'Spectral Theorem & SVD', front: 'Compare orthogonal diagonalization of symmetric $A$ vs SVD of any $m\\times n$ matrix $B$.', back: 'Symmetric $A = Q\\Lambda Q^\\top$ ($Q$ orthogonal, $\\lambda_i \\in \\mathbb{R}$). General $B = U\\Sigma V^\\top$ ($U, V$ orthogonal, $\\sigma_i = \\sqrt{\\lambda_i(B^\\top B)} \\ge 0$).' },
  { id: 'fc-6', pillar: 'math', code: 'MA2104', title: 'Multivariable Chain Rule & Change of Variables', front: 'How do multiple integrals transform under $\\mathbf{x} = \\Phi(\\mathbf{u})$?', back: '$$\\iint_R f(\\mathbf{x})\\,d\\mathbf{x} = \\iint_S f(\\Phi(\\mathbf{u}))\\,|\\det D\\Phi(\\mathbf{u})|\\,d\\mathbf{u}$$' },
  { id: 'fc-7', pillar: 'math', code: 'MA2108', title: 'Uniform Convergence & Integration', front: 'What condition allows swapping $\\lim_{n\\to\\infty}$ and $\\int_a^b$ on Riemann integrable $f_n$?', back: '**Uniform convergence**: $\\sup_{x \\in [a,b]} |f_n(x) - f(x)| \\to 0$ guarantees $\\lim \\int_a^b f_n = \\int_a^b f$ (test series via Weierstrass $M$-test).' },
  { id: 'fc-8', pillar: 'math', code: 'MA2116', title: 'Normal MGF & Lognormal Mean', front: 'State $M_X(t)$ for $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ and deduce $\\mathbb{E}[e^X]$.', back: '$$M_X(t) = \\exp\\!\\left(\\mu t + \\frac{1}{2}\\sigma^2 t^2\\right) \\implies \\mathbb{E}[e^X] = e^{\\mu + \\frac{1}{2}\\sigma^2}$$' },
  { id: 'fc-9', pillar: 'math', code: 'MA2116', title: 'Tower Property & Law of Total Variance', front: 'Write the Law of Iterated Expectations and Law of Total Variance.', back: '$$\\mathbb{E}[\\mathbb{E}[Y\\mid X]] = \\mathbb{E}[Y], \\qquad \\text{Var}(Y) = \\mathbb{E}[\\text{Var}(Y\\mid X)] + \\text{Var}(\\mathbb{E}[Y\\mid X])$$' },
  { id: 'fc-10', pillar: 'math', code: 'MA3209', title: 'Banach Contraction Mapping Theorem', front: 'What conditions guarantee a unique fixed point $Tx^* = x^*$?', back: '$(X, d)$ is a nonempty **complete** metric space and $d(Tx, Ty) \\le c\\,d(x, y)$ for some constant $0 \\le c < 1$.' },
  { id: 'fc-11', pillar: 'math', code: 'MA3238', title: 'Brownian Motion Reflection Principle', front: 'State $P(\\max_{0\\le s\\le t} W_s \\ge a)$ for $a > 0$.', back: '$$P(M_t \\ge a) = 2\\,P(W_t \\ge a) = 2\\,\\Phi\\!\\left(-\\frac{a}{\\sqrt{t}}\\right)$$' },
  { id: 'fc-12', pillar: 'math', code: 'ST3131', title: 'OLS Covariance & Partial F-Test', front: 'State $\\text{Cov}(\\hat{\\boldsymbol{\\beta}})$ and the nested partial $F$-statistic ($q$ dropped predictors).', back: '$$\\text{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(X^\\top X)^{-1}, \\qquad F = \\frac{(\\text{SSE}_R - \\text{SSE}_F)/q}{\\text{SSE}_F/(n - p)} \\sim F_{q, n-p}$$' },

  // NUS QF
  { id: 'fc-25', pillar: 'finance', code: 'QF1100', title: 'Time Value of Money & Bond Duration', front: 'Contrast continuous compounding vs discounting ($PV, FV$), and state bond price sensitivity via Modified Duration & Convexity.', back: '$$FV = PV\\,e^{rt} \\;(+rt), \\quad PV = FV\\,e^{-rt} \\;(-rt), \\qquad \\frac{\\Delta B}{B} \\approx -D_{\\text{mod}}\\,\\Delta y + \\frac{1}{2}C_{\\text{bond}}(\\Delta y)^2 \\;\\Big(D_{\\text{mod}} = \\frac{D_{\\text{Mac}}}{1 + y/m}\\Big)$$' },
  { id: 'fc-13', pillar: 'finance', code: 'QF1100', title: 'Put-Call Parity & Forward Price', front: 'State European Put-Call Parity (no div) and Forward Price (continuous div yield $q$).', back: '$$C - P = S_0 - Ke^{-rT}, \\qquad F_0 = S_0 e^{(r - q)T}$$' },
  { id: 'fc-14', pillar: 'finance', code: 'QF2104', title: 'Binomial Risk-Neutral Probability', front: 'State the 1-step binomial risk-neutral up probability $q$ and option price $V_0$.', back: '$$q = \\frac{e^{r\\Delta t} - d}{u - d}, \\qquad V_0 = e^{-r\\Delta t}\\big(q V_u + (1-q)V_d\\big)$$' },
  { id: 'fc-15', pillar: 'finance', code: 'QF2104', title: 'GMV, Tangency Portfolio & Kelly Fraction', front: 'State Markowitz GMV weights, Tangency weights, and continuous Kelly leverage $f^*$.', back: '$$\\mathbf{w}_{\\text{GMV}} = \\frac{\\Sigma^{-1}\\mathbf{1}}{\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{1}}, \\quad \\mathbf{w}_{\\text{tan}} \\propto \\Sigma^{-1}(\\boldsymbol{\\mu} - r_f\\mathbf{1}), \\quad f^* = \\frac{\\mu - r_f}{\\sigma^2}$$' },
  { id: 'fc-16', pillar: 'finance', code: 'QF3101', title: 'LOB Microprice & Square-Root Impact', front: 'Write the volume-weighted microprice and empirical square-root market impact law.', back: '$$P_{\\text{micro}} = I P_a + (1-I)P_b \\;\\Big(I = \\tfrac{V_b}{V_b+V_a}\\Big), \\qquad \\frac{\\Delta P}{P} \\approx Y\\sigma\\sqrt{\\frac{Q}{V}}$$' },
  { id: 'fc-17', pillar: 'finance', code: 'QF3103', title: 'Itô’s Lemma & Itô Isometry', front: 'State Itô’s Lemma for $df(t, X_t)$ ($dX_t = \\mu_t dt + \\sigma_t dW_t$) and Itô’s Isometry.', back: '$$df = \\Big(f_t + \\mu_t f_x + \\frac{1}{2}\\sigma_t^2 f_{xx}\\Big)dt + \\sigma_t f_x\\,dW_t, \\qquad \\mathbb{E}\\!\\left[\\Big(\\int_0^t \\Delta_s dW_s\\Big)^2\\right] = \\mathbb{E}\\!\\left[\\int_0^t \\Delta_s^2 ds\\right]$$' },
  { id: 'fc-18', pillar: 'finance', code: 'QF3103', title: 'GBM Exact Solution & OU Half-Life', front: 'State the closed-form GBM solution and OU mean-reversion half-life.', back: '$$S_t = S_0 \\exp\\!\\Big((\\mu - \\tfrac{1}{2}\\sigma^2)t + \\sigma W_t\\Big), \\qquad t_{1/2} = \\frac{\\ln 2}{\\theta}$$' },
  { id: 'fc-19', pillar: 'finance', code: 'QF4103', title: 'Black-Scholes PDE & Call/Put Formulas', front: 'State the Black-Scholes PDE and European Call/Put prices $C, P$ ($\\tau = T - t$).', back: '$$V_t + rSV_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0, \\quad C = S\\Phi(d_1) - Ke^{-r\\tau}\\Phi(d_2), \\quad P = Ke^{-r\\tau}\\Phi(-d_2) - S\\Phi(-d_1)$$ where $d_{1,2} = \\frac{\\ln(S/K) + (r \\pm \\frac{1}{2}\\sigma^2)\\tau}{\\sigma\\sqrt{\\tau}}$.' },
  { id: 'fc-20', pillar: 'finance', code: 'QF4103', title: 'Delta-Hedged Gamma-Theta P&L', front: 'Write the daily P&L of a continuously delta-hedged long option ($r=0$).', back: '$$\\Delta \\Pi \\approx \\frac{1}{2}\\Gamma S^2\\big(\\sigma_{\\text{real}}^2 - \\sigma_{\\text{imp}}^2\\big)\\Delta t$$' },
  { id: 'fc-21', pillar: 'finance', code: 'QF4205', title: 'GARCH(1,1) & Sharpe Standard Error', front: 'State GARCH(1,1) unconditional variance ($\\alpha+\\beta<1$) and Lo’s Sharpe SE over $T$ i.i.d. annual periods.', back: '$$\\bar{\\sigma}^2 = \\frac{\\omega}{1 - \\alpha - \\beta}, \\qquad \\text{SE}(\\widehat{\\text{SR}}) \\approx \\sqrt{\\frac{1 + \\frac{1}{2}\\widehat{\\text{SR}}^2}{T}}$$' },

  // Computing & Numerical
  { id: 'fc-22', pillar: 'computing', code: 'MA2213', title: 'Newton-Raphson & Convergence Order', front: 'Write Newton-Raphson iteration and its error recurrence near a simple root.', back: '$$x_{k+1} = x_k - \\frac{f(x_k)}{f\'(x_k)}, \\qquad e_{k+1} \\approx \\frac{f\'\'(x^*)}{2f\'(x^*)}e_k^2 \\; (\\text{quadratic})$$' },
  { id: 'fc-23', pillar: 'computing', code: 'CS2040', title: 'Core Algorithm Complexities', front: 'State time complexities: Merge Sort, Binary Heap insert/peek, Hash Table lookup, Dijkstra (heap), Bellman-Ford.', back: 'Merge Sort $O(n\\log n)$; Heap peek $O(1)$ / insert $O(\\log n)$; Hash $O(1)$ avg; Dijkstra $O((V+E)\\log V)$; Bellman-Ford $O(VE)$.' },
  { id: 'fc-24', pillar: 'computing', code: 'QF4102', title: 'Control Variate Optimal Weight & Speedup', front: 'For $Y(b) = Y - b(C - \\mu_C)$, state $b^*$ and minimum variance.', back: '$$b^* = \\frac{\\text{Cov}(Y, C)}{\\text{Var}(C)}, \\qquad \\text{Var}(Y(b^*)) = (1 - \\rho^2)\\,\\text{Var}(Y)$$' }
];

export function renderFormulaSheetView(container, state, callbacks) {
  const viewMode = state.formulaMode || 'sheet'; // 'sheet' | 'flashcards'
  const filter = state.formulaFilter || 'all';
  const search = (state.formulaSearch || '').toLowerCase().trim();
  const known = state.knownFormulas || {};

  const filtered = FORMULA_CARDS.filter((c) => {
    if (filter !== 'all' && c.pillar !== filter) return false;
    if (search) {
      const hay = `${c.code} ${c.title} ${c.front} ${c.back}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const knownCount = FORMULA_CARDS.filter((c) => known[c.id]).length;
  const idx = Math.min(state.flashcardIdx || 0, Math.max(0, filtered.length - 1));
  const curCard = filtered[idx] || null;
  const flipped = Boolean(state.flashcardFlipped);

  container.innerHTML = `
    <div class="formula-shell">
      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${viewMode === 'sheet' ? 'active' : ''}" data-fmode="sheet">📄 NUS Formula & Theorem Sheet (${FORMULA_CARDS.length})</button>
          <button class="subtab ${viewMode === 'flashcards' ? 'active' : ''}" data-fmode="flashcards">🃏 Active-Recall Flashcards (${knownCount}/${FORMULA_CARDS.length} Mastered)</button>
        </div>
        <div class="formula-controls">
          <div class="pillar-pills">
            <button class="pill ${filter === 'all' ? 'active' : ''}" data-ffilter="all">All</button>
            <button class="pill ${filter === 'math' ? 'active' : ''}" data-ffilter="math">NUS Math</button>
            <button class="pill ${filter === 'finance' ? 'active' : ''}" data-ffilter="finance">NUS QF</button>
            <button class="pill ${filter === 'computing' ? 'active' : ''}" data-ffilter="computing">Computing</button>
          </div>
          <input type="search" id="formulaSearchInput" class="input-dark input-sm" placeholder="Filter formulas (Ito, Kelly, SVD...)" value="${state.formulaSearch || ''}" />
        </div>
      </div>

      ${
        viewMode === 'sheet'
          ? `<div class="formula-grid">
              ${filtered
                .map(
                  (c) => `
                <article class="formula-card ${known[c.id] ? 'is-known' : ''}">
                  <div class="formula-card-top">
                    <span class="mod-code pillar-${c.pillar}">${c.code}</span>
                    <strong>${c.title}</strong>
                    <button class="btn btn-xs ${known[c.id] ? 'btn-success' : 'btn-ghost'}" data-toggle-known="${c.id}">
                      ${known[c.id] ? '✓ Known' : 'Mark Known'}
                    </button>
                  </div>
                  <div class="formula-front muted">${formatRichText(c.front)}</div>
                  <div class="formula-back lesson-prose">${formatRichText(c.back)}</div>
                </article>`
                )
                .join('') || '<div class="empty-note">No formulas match your filter.</div>'}
            </div>`
          : curCard
            ? `<div class="flashcard-stage">
                <div class="flashcard-meta muted">Card ${idx + 1} of ${filtered.length} · <span class="mod-code pillar-${curCard.pillar}">${curCard.code}</span> ${curCard.title}</div>
                <div class="flashcard-box ${flipped ? 'flipped' : ''}" id="flashcardBox" title="Click to flip">
                  <div class="fc-side-label">${flipped ? 'ANSWER / FORMULA' : 'PROMPT (TAP TO REVEAL)'}</div>
                  <div class="fc-content lesson-prose">${formatRichText(flipped ? curCard.back : curCard.front)}</div>
                </div>
                <div class="flashcard-actions">
                  <button class="btn btn-ghost" id="fcPrev">← Prev</button>
                  <button class="btn btn-outline" id="fcFlip">${flipped ? 'Show Prompt' : 'Reveal Formula'}</button>
                  <button class="btn btn-danger" id="fcAgain">Review Again</button>
                  <button class="btn btn-primary" id="fcGotIt">✓ Got It & Next</button>
                </div>
              </div>`
            : '<div class="empty-note">No flashcards match this filter.</div>'
      }
    </div>
  `;

  container.querySelectorAll('[data-fmode]').forEach((b) =>
    b.addEventListener('click', () => callbacks.updateState({ formulaMode: b.dataset.fmode, flashcardFlipped: false }))
  );
  container.querySelectorAll('[data-ffilter]').forEach((b) =>
    b.addEventListener('click', () => callbacks.updateState({ formulaFilter: b.dataset.ffilter, flashcardIdx: 0, flashcardFlipped: false }))
  );
  container.querySelector('#formulaSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState({ formulaSearch: e.target.value, flashcardIdx: 0 }, { preserveFocusId: 'formulaSearchInput' });
  });
  container.querySelectorAll('[data-toggle-known]').forEach((b) =>
    b.addEventListener('click', () => callbacks.toggleFormulaKnown(b.dataset.toggleKnown))
  );

  if (viewMode === 'flashcards' && curCard) {
    const goNext = () =>
      callbacks.updateState({ flashcardIdx: (idx + 1) % filtered.length, flashcardFlipped: false });
    container.querySelector('#flashcardBox')?.addEventListener('click', () =>
      callbacks.updateState({ flashcardFlipped: !flipped })
    );
    container.querySelector('#fcFlip')?.addEventListener('click', () =>
      callbacks.updateState({ flashcardFlipped: !flipped })
    );
    container.querySelector('#fcPrev')?.addEventListener('click', () =>
      callbacks.updateState({ flashcardIdx: (idx - 1 + filtered.length) % filtered.length, flashcardFlipped: false })
    );
    container.querySelector('#fcAgain')?.addEventListener('click', () => {
      callbacks.setFormulaKnown(curCard.id, false);
      goNext();
    });
    container.querySelector('#fcGotIt')?.addEventListener('click', () => {
      callbacks.setFormulaKnown(curCard.id, true);
      goNext();
    });
  }

  renderMathInElementSafe(container);
}
