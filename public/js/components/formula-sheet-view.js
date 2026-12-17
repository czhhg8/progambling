// Formula Sheet & Spaced-Repetition Flashcard Deck (A-Level + Olympiad + NUS Math/QF/Computing)
import { escapeHtml, formatRichText, renderMathInElementSafe } from './curriculum-view.js';
import { isPillarEnabled } from '../data/syllabus-filter.js';

export const FORMULA_CARDS = [
  // H2 Math (9758)
  { id: 'fc-h2-1', pillar: 'h2math', code: '9758', title: 'Standard Maclaurin Series (MF26)', front: 'State the Maclaurin expansions of $e^x$, $\\ln(1+x)$, $\\sin x$, $\\cos x$, and $(1+x)^n$.', back: '$$e^x = 1 + x + \\frac{x^2}{2!} + \\cdots, \\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots \\;(-1 < x \\le 1)$$\n$$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots, \\quad \\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots, \\quad (1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots$$' },
  { id: 'fc-h2-2', pillar: 'h2math', code: '9758', title: '3D Vectors: Projections & Plane Distance', front: 'Give the length of projection of $\\mathbf{a}$ onto $\\mathbf{b}$, perpendicular distance from point $P$ to plane $\\mathbf{r}\\cdot\\mathbf{n} = d$, and angle between line $\\mathbf{d}$ and plane $\\mathbf{n}$.', back: '$$\\text{proj len} = \\frac{|\\mathbf{a}\\cdot\\mathbf{b}|}{|\\mathbf{b}|}, \\qquad D = \\frac{|\\mathbf{p}\\cdot\\mathbf{n} - d|}{|\\mathbf{n}|}, \\qquad \\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$$' },
  { id: 'fc-h2-3', pillar: 'h2math', code: '9758', title: 'Integration by Parts & MF26 Standard Forms', front: 'State Integration by Parts (LIATE) and $\\int \\frac{1}{a^2+x^2}\\,dx$, $\\int \\frac{1}{\\sqrt{a^2-x^2}}\\,dx$.', back: '$$\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx, \\qquad \\int \\frac{dx}{a^2+x^2} = \\frac{1}{a}\\tan^{-1}\\!\\frac{x}{a} + C, \\qquad \\int \\frac{dx}{\\sqrt{a^2-x^2}} = \\sin^{-1}\\!\\frac{x}{a} + C$$' },
  { id: 'fc-h2-4', pillar: 'h2math', code: '9758', title: 'Cartesian Complex Numbers: Conjugate Root Theorem, Division & Principal Argument', front: 'For $z = x + iy$, state the Conjugate Root Theorem, Cartesian division $\\frac{w}{z}$ using $z^*$, and how to find the principal argument $\\arg(z) \\in (-\\pi, \\pi]$.', back: '$$\\frac{w}{z} = \\frac{wz^*}{|z|^2} = \\frac{wz^*}{x^2+y^2}, \\qquad z z^* = |z|^2, \\qquad P(z)=0 \\text{ (real coeffs)} \\implies P(z^*)=0$$\nPrincipal argument $\\theta = \\arg(z) \\in (-\\pi, \\pi]$ from the Argand quadrant and basic acute angle $\\alpha = \\tan^{-1}\\!\\left|\\frac{y}{x}\\right|$ (Cartesian form only in 9758).' },

  // H2 Further Math (9649)
  { id: 'fc-fm-1', pillar: 'h2fm', code: '9649', title: 'Polar Coordinates: Area & Arc Length', front: 'State the area enclosed by $r = f(\\theta)$ from $\\alpha$ to $\\beta$ and the polar arc length formula.', back: '$$A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r^2\\,d\\theta, \\qquad s = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$$' },
  { id: 'fc-fm-2', pillar: 'h2fm', code: '9649', title: '2nd-Order Linear ODE Complementary Function', front: 'For $ay\'\' + by\' + cy = 0$ with auxiliary roots $m_1, m_2$, state the general solution in all 3 discriminant cases.', back: '- Distinct real $m_1 \\ne m_2$: $y = Ae^{m_1 x} + Be^{m_2 x}$\n- Repeated real $m$: $y = (A + Bx)e^{mx}$\n- Complex $\\alpha \\pm i\\beta$: $y = e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$' },
  { id: 'fc-fm-3', pillar: 'h2fm', code: '9649', title: 'Linear Recurrence & Matrix Diagonalisation', front: 'If $A = P D P^{-1}$ with $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$, how do you compute $A^k$?', back: '$$A^k = P D^k P^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,P^{-1}$$' },
  { id: 'fc-fm-4', pillar: 'h2fm', code: '9649', title: 'Student t-Test & Chi-Squared Goodness of Fit', front: 'State the 1-sample $t$-statistic (unknown $\\sigma^2$) and Pearson $\\chi^2$ test statistic.', back: '$$T = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} \\sim t_{n-1}, \\qquad X^2 = \\sum_{i=1}^k \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2_{\\nu}$$ (combine classes if $E_i < 5$; $\\nu = k - 1 - p$).' },

  // H3 Math (9820)
  { id: 'fc-h3-1', pillar: 'h3math', code: '9820', title: 'AM-GM & Cauchy-Schwarz Inequalities', front: 'State the $n$-variable AM-GM inequality and Cauchy-Schwarz (plus Titu’s Lemma / Engel form).', back: '$$\\frac{x_1 + \\cdots + x_n}{n} \\ge \\sqrt[n]{x_1\\cdots x_n} \\;(x_i \\ge 0), \\qquad \\Big(\\sum a_i^2\\Big)\\Big(\\sum b_i^2\\Big) \\ge \\Big(\\sum a_i b_i\\Big)^2, \\qquad \\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}$$' },
  { id: 'fc-h3-2', pillar: 'h3math', code: '9820', title: 'Fermat’s Little Theorem, Euler & CRT', front: 'State Fermat’s Little Theorem, Euler’s Theorem, and the condition for the Chinese Remainder Theorem.', back: 'Prime $p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod p$. In general, $\\gcd(a, n)=1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod n$. CRT gives a unique solution $\\pmod{\\prod m_i}$ when $m_i$ are pairwise coprime.' },
  { id: 'fc-h3-3', pillar: 'h3math', code: '9820', title: 'Principle of Inclusion-Exclusion & Derangements', front: 'Write the Inclusion-Exclusion formula for $|\\bigcup_{i=1}^n A_i|$ and the number of derangements $D_n$.', back: '$$\\left|\\bigcup_{i=1}^n A_i\\right| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\cdots + (-1)^{n-1}|A_1 \\cap \\cdots \\cap A_n|, \\qquad D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$$' },
  { id: 'fc-h3-4', pillar: 'h3math', code: '9820', title: 'Bijection & Stars-and-Bars', front: 'Count non-negative integer solutions vs positive integer solutions to $x_1 + x_2 + \\cdots + x_k = n$.', back: 'Non-negative ($x_i \\ge 0$): $\\binom{n + k - 1}{k - 1}$. Positive ($x_i \\ge 1$): $\\binom{n - 1}{k - 1}$.' },

  // Olympiad (SMO / IMO)
  { id: 'fc-oly-1', pillar: 'olympiad', code: 'OLY-NT', title: 'Lifting The Exponent (LTE) Lemma', front: 'For odd prime $p$ with $p \\mid x - y$ and $p \\nmid x, y$, state $v_p(x^n - y^n)$ (and $p=2$ case).', back: '$$v_p(x^n - y^n) = v_p(x - y) + v_p(n) \\quad (p \\text{ odd})$$\nFor $p = 2$, $2 \\mid x - y$, $x, y$ odd, and $n$ even: $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$.' },
  { id: 'fc-oly-2', pillar: 'olympiad', code: 'OLY-GEO', title: 'Stewart’s Theorem, Ceva & Menelaus', front: 'State Stewart’s Theorem for cevian $d = AD$ splitting $a = BC$ into $m + n$, and Ceva’s concurrency condition.', back: '$$b^2 m + c^2 n = a(d^2 + mn) \\;\\text{("man + dad = bmb + cnc")}, \\qquad \\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = 1 \\;(\\text{Ceva})$$' },
  { id: 'fc-oly-3', pillar: 'olympiad', code: 'OLY-COMB', title: 'Catalan Numbers & Mantel’s Theorem', front: 'State the closed form for the $n$-th Catalan number $C_n$ and the max edges in a triangle-free graph on $n$ vertices.', back: '$$C_n = \\frac{1}{n+1}\\binom{2n}{n}, \\qquad |E(G)| \\le \\left\\lfloor \\frac{n^2}{4} \\right\\rfloor \\;(\\text{Mantel; equality for } K_{\\lfloor n/2\\rfloor, \\lceil n/2\\rceil})$$' },
  { id: 'fc-oly-4', pillar: 'olympiad', code: 'OLY-ALG', title: 'Jensen’s Inequality & Schur’s Inequality', front: 'State Jensen’s inequality for convex $f$ and degree-$r$ Schur’s inequality for $x, y, z \\ge 0$.', back: '$$f\\!\\Big(\\sum w_i x_i\\Big) \\le \\sum w_i f(x_i) \\;(\\sum w_i = 1), \\qquad \\sum_{\\text{cyc}} x^r(x - y)(x - z) \\ge 0 \\;(r > 0)$$' },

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

let activeFlashcardKeyHandler = null;

export function clearFlashcardKeyHandler() {
  if (activeFlashcardKeyHandler) {
    window.removeEventListener('keydown', activeFlashcardKeyHandler);
    activeFlashcardKeyHandler = null;
  }
}

export function renderFormulaSheetView(container, state, callbacks) {
  clearFlashcardKeyHandler();

  const enabledCards = FORMULA_CARDS.filter((c) => isPillarEnabled(state, c.pillar));
  const baseCards = enabledCards.length > 0 ? enabledCards : FORMULA_CARDS;
  const viewMode = state.formulaMode || 'sheet'; // 'sheet' | 'flashcards'
  const filter = state.formulaFilter && state.formulaFilter !== 'all' && isPillarEnabled(state, state.formulaFilter) ? state.formulaFilter : 'all';
  const search = (state.formulaSearch || '').toLowerCase().trim();
  const unmasteredOnly = Boolean(state.formulaUnmasteredOnly);
  const known = state.knownFormulas || {};

  let filtered = baseCards.filter((c) => {
    if (filter !== 'all' && c.pillar !== filter) return false;
    if (unmasteredOnly && known[c.id]) return false;
    if (search) {
      const hay = `${c.code} ${c.title} ${c.front} ${c.back}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (Array.isArray(state.flashcardOrder) && state.flashcardOrder.length) {
    const orderMap = new Map(state.flashcardOrder.map((id, i) => [id, i]));
    filtered = [...filtered].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
  }

  const knownCount = baseCards.filter((c) => known[c.id]).length;
  const idx = Math.max(0, Math.min(Number(state.flashcardIdx) || 0, Math.max(0, filtered.length - 1)));
  const curCard = filtered[idx] || null;
  const flipped = Boolean(state.flashcardFlipped);

  container.innerHTML = `
    <div class="formula-shell">
      <div class="subtab-bar">
        <div class="subtab-group">
          <button class="subtab ${viewMode === 'sheet' ? 'active' : ''}" data-fmode="sheet">📄 Formula & Theorem Sheet</button>
          <button class="subtab ${viewMode === 'flashcards' ? 'active' : ''}" data-fmode="flashcards">🃏 Active-Recall Flashcards (${knownCount} Mastered)</button>
        </div>
        <div class="formula-controls">
          <div class="pillar-pills">
            <button class="pill ${filter === 'all' ? 'active' : ''}" data-ffilter="all">All</button>
            ${isPillarEnabled(state, 'h2math') ? `<button class="pill ${filter === 'h2math' ? 'active' : ''}" data-ffilter="h2math">H2 Math</button>` : ''}
            ${isPillarEnabled(state, 'h2fm') ? `<button class="pill ${filter === 'h2fm' ? 'active' : ''}" data-ffilter="h2fm">H2 FM</button>` : ''}
            ${isPillarEnabled(state, 'h3math') ? `<button class="pill ${filter === 'h3math' ? 'active' : ''}" data-ffilter="h3math">H3 Math</button>` : ''}
            ${isPillarEnabled(state, 'olympiad') ? `<button class="pill ${filter === 'olympiad' ? 'active' : ''}" data-ffilter="olympiad">Olympiad</button>` : ''}
            ${isPillarEnabled(state, 'math') ? `<button class="pill ${filter === 'math' ? 'active' : ''}" data-ffilter="math">NUS Math</button>` : ''}
            ${isPillarEnabled(state, 'finance') ? `<button class="pill ${filter === 'finance' ? 'active' : ''}" data-ffilter="finance">NUS QF</button>` : ''}
            ${isPillarEnabled(state, 'computing') ? `<button class="pill ${filter === 'computing' ? 'active' : ''}" data-ffilter="computing">Computing</button>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <button class="btn btn-xs ${unmasteredOnly ? 'btn-primary' : 'btn-outline'}" id="fcToggleUnmastered" type="button">
              ${unmasteredOnly ? '✓ Unmastered Only' : 'Unmastered Only'}
            </button>
            ${viewMode === 'flashcards' ? `<button class="btn btn-xs btn-outline" id="fcShuffle" type="button" ${filtered.length <= 1 ? 'disabled' : ''}>🔀 Shuffle</button>` : ''}
            <input type="search" id="formulaSearchInput" class="input-dark input-sm" placeholder="Filter formulas (Ito, Kelly, LTE, Maclaurin...)" value="${escapeHtml(state.formulaSearch || '')}" />
          </div>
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
                <div class="flashcard-meta muted">
                  Card ${idx + 1} of ${filtered.length} · <span class="mod-code pillar-${curCard.pillar}">${curCard.code}</span> ${curCard.title}
                  ${known[curCard.id] ? '<span class="score-pill good" style="margin-left:6px">✓ Known</span>' : ''}
                </div>
                <div class="flashcard-box ${flipped ? 'flipped' : ''}" id="flashcardBox" title="Click or press Space to flip">
                  <div class="fc-side-label">${flipped ? 'ANSWER / FORMULA' : 'PROMPT (TAP OR PRESS SPACE TO REVEAL)'}</div>
                  <div class="fc-content lesson-prose">${formatRichText(flipped ? curCard.back : curCard.front)}</div>
                </div>
                <div class="flashcard-actions">
                  <button class="btn btn-ghost" id="fcPrev" title="Shortcut: ←">← Prev</button>
                  <button class="btn btn-outline" id="fcFlip" title="Shortcut: Space">${flipped ? 'Show Prompt' : 'Reveal Formula'}</button>
                  <button class="btn btn-danger" id="fcAgain" title="Shortcut: 1">Review Again</button>
                  <button class="btn btn-primary" id="fcGotIt" title="Shortcut: 2">✓ Got It & Next</button>
                </div>
                <div class="muted" style="font-size:11.5px">Shortcuts: <kbd>Space</kbd> Flip · <kbd>←</kbd>/<kbd>→</kbd> Navigate · <kbd>1</kbd> Again · <kbd>2</kbd> Got It</div>
              </div>`
            : `<div class="empty-note">${unmasteredOnly ? 'All matching flashcards are mastered! Turn off "Unmastered Only" to review all cards.' : 'No flashcards match this filter.'}</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-fmode]').forEach((b) =>
    b.addEventListener('click', () => callbacks.updateState({ formulaMode: b.dataset.fmode, flashcardFlipped: false }))
  );
  container.querySelectorAll('[data-ffilter]').forEach((b) =>
    b.addEventListener('click', () => callbacks.updateState({ formulaFilter: b.dataset.ffilter, flashcardIdx: 0, flashcardFlipped: false }))
  );
  container.querySelector('#fcToggleUnmastered')?.addEventListener('click', () =>
    callbacks.updateState({ formulaUnmasteredOnly: !unmasteredOnly, flashcardIdx: 0, flashcardFlipped: false })
  );
  container.querySelector('#fcShuffle')?.addEventListener('click', () => {
    if (filtered.length <= 1) return;
    const ids = FORMULA_CARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    callbacks.updateState({ flashcardOrder: ids, flashcardIdx: 0, flashcardFlipped: false });
    callbacks.showToast?.('Shuffled flashcard deck!', 'info');
  });
  container.querySelector('#formulaSearchInput')?.addEventListener('input', (e) => {
    callbacks.updateState(
      { formulaSearch: e.target.value, flashcardIdx: 0, flashcardFlipped: false },
      { preserveFocusId: 'formulaSearchInput' }
    );
  });
  container.querySelectorAll('[data-toggle-known]').forEach((b) =>
    b.addEventListener('click', () => callbacks.toggleFormulaKnown(b.dataset.toggleKnown))
  );

  if (viewMode === 'flashcards' && curCard) {
    const goNext = () =>
      callbacks.updateState({ flashcardIdx: (idx + 1) % filtered.length, flashcardFlipped: false });
    const goPrev = () =>
      callbacks.updateState({ flashcardIdx: (idx - 1 + filtered.length) % filtered.length, flashcardFlipped: false });
    const doFlip = () =>
      callbacks.updateState({ flashcardFlipped: !flipped });
    const doAgain = () => {
      callbacks.setFormulaKnown(curCard.id, false);
      goNext();
    };
    const doGotIt = () => {
      callbacks.setFormulaKnown(curCard.id, true);
      if (unmasteredOnly) {
        const nextLen = Math.max(0, filtered.length - 1);
        const nextIdx = nextLen > 0 ? Math.min(idx, nextLen - 1) : 0;
        callbacks.updateState({ flashcardIdx: nextIdx, flashcardFlipped: false });
      } else {
        goNext();
      }
    };

    container.querySelector('#flashcardBox')?.addEventListener('click', doFlip);
    container.querySelector('#fcFlip')?.addEventListener('click', doFlip);
    container.querySelector('#fcPrev')?.addEventListener('click', goPrev);
    container.querySelector('#fcAgain')?.addEventListener('click', doAgain);
    container.querySelector('#fcGotIt')?.addEventListener('click', doGotIt);

    activeFlashcardKeyHandler = (e) => {
      // Stop if view left formulas tab or modal/scratchpad is open or typing in an input
      if (!container.querySelector('#flashcardBox')) {
        clearFlashcardKeyHandler();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.getElementById('scratchpadOverlay')?.classList.contains('open')) return;
      if (document.getElementById('aiSettingsModal')?.classList.contains('open')) return;
      const tag = (e.target?.tagName || '').toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        tag === 'button' ||
        tag === 'a' ||
        tag === 'summary' ||
        e.target?.isContentEditable
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        doFlip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === '1') {
        e.preventDefault();
        doAgain();
      } else if (e.key === '2') {
        e.preventDefault();
        doGotIt();
      }
    };
    window.addEventListener('keydown', activeFlashcardKeyHandler);
  }

  renderMathInElementSafe(container);
}
