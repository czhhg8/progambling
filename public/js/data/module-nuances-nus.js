// Deep Mathematical & Technical Nuances for All 25 NUS Modules
// Covers NUS Math & Stats (12, strictly pure), NUS Quantitative Finance (7),
// and NUS Computing & Numerical Methods (6; MA2213, DSA2102, CS2040 strictly pure).

export const NUANCES_NUS = {
  // =========================================================================
  // NUS MATHEMATICS & STATISTICS (12 MODULES — STRICTLY PURE MATH/STATS)
  // =========================================================================
  'nus-ma1100': [
    {
      title: 'Vacuous Truth Over the Empty Set',
      nuance: 'The universally quantified statement $\\forall x \\in \\emptyset,\\; P(x)$ is **always True**, regardless of $P(x)$ — even for contradictory predicates like $x \\neq x$. Naive intuition tries to find a witness $x \\in \\emptyset$ satisfying $P(x)$, confusing $\\forall$ with $\\exists$. Formally, $\\forall x \\in A,\\; P(x)$ means $\\forall x,\\; (x \\in A \\implies P(x))$; its negation is $\\exists x \\in A,\\; \\neg P(x)$, which is False when $A = \\emptyset$. By contrast, $\\exists x \\in \\emptyset,\\; P(x)$ is always False. Takeaway: this is why $\\emptyset \\subseteq B$ for every set $B$, and why the empty relation on $\\emptyset$ is simultaneously reflexive, symmetric, and transitive.'
    },
    {
      title: '"Symmetric + Transitive $\\implies$ Reflexive" Is False',
      nuance: 'A classic fallacy argues: "If $x \\sim y$, then by symmetry $y \\sim x$, and by transitivity $x \\sim x$." That proof secretly assumes that for every $x \\in A$, there **exists** some $y \\in A$ with $x \\sim y$. **Counterexample:** Let $A = \\{1, 2\\}$ and $R = \\{(1, 1)\\}$. Then $R$ is symmetric and transitive (no counterexample to either condition exists), yet $(2, 2) \\notin R$ because $2$ is an isolated element related to nothing, so $R$ is **not** reflexive. Takeaway: symmetry + transitivity implies reflexivity *only* if every element is related to at least one element (a serial relation).'
    },
    {
      title: 'Countable Unions of Countable Sets Are Countable, Yet $\\mathbb{R}$ Is Uncountable',
      nuance: 'Since $\\mathbb{Q}$ is dense in $\\mathbb{R}$ and every real number is a limit of rationals, intuition suggests $\\mathbb{R}$ might be built countably from $\\mathbb{Q}$. Indeed, a countable union $\\bigcup_{n=1}^{\\infty} A_n$ of countable sets is countable (proved via Cantor\'s diagonal enumeration of $\\mathbb{N} \\times \\mathbb{N}$, or injecting $(n, k) \\mapsto 2^n 3^k$). However, forming $\\mathbb{R}$ requires taking *all infinite sequences* of digits (equivalently $\\mathcal{P}(\\mathbb{N})$), not a countable union: Cantor\'s diagonal argument constructs a real in $(0,1)$ differing from the $n$-th listed number at its $n$-th decimal digit (avoiding trailing $9$s). Takeaway: countable unions stay countable, but countable **Cartesian products** (like $\\{0,1\\}^{\\mathbb{N}}$) jump strictly to uncountable cardinality.'
    },
    {
      title: 'Composition Surjectivity Forces $g$ Surjective, NOT $f$',
      nuance: 'Given $f: A \\to B$ and $g: B \\to C$: if $g \\circ f$ is surjective, then $g$ **must** be surjective (for any $c \\in C$, choose $a \\in A$ with $g(f(a)) = c$; then $b = f(a) \\in B$ maps to $c$), yet $f$ need **not** be surjective. **Counterexample:** Let $A = \\{1\\}$, $B = \\{1, 2\\}$, $C = \\{1\\}$, with $f(1) = 1$ and $g(1) = g(2) = 1$. Then $g \\circ f$ is bijective, while $f$ misses $2 \\in B$ (and $g$ is not injective). Dually, $g \\circ f$ injective forces $f$ injective, NOT $g$. Takeaway: injectivity constrains the *inner* function $f$; surjectivity constrains the *outer* function $g$.'
    }
  ],

  'nus-ma2001': [
    {
      title: 'Invertible $\\neq$ Diagonalisable (Completely Independent Properties)',
      nuance: 'Students often conflate "well-behaved" matrix properties, assuming invertible matrices are diagonalisable or vice versa. In fact, all four combinations exist! **Invertible but NOT diagonalisable:** $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ has $\\det(A) = 1 \\neq 0$, yet its only eigenvalue $\\lambda = 1$ has algebraic multiplicity $2$ and geometric multiplicity $1$. **Diagonalisable but NOT invertible:** the zero matrix $\\mathbf{0}$ (or $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$) is already diagonal yet singular. Takeaway: invertibility asks whether $0$ is an eigenvalue; diagonalisability asks whether every eigenspace has dimension equal to its algebraic multiplicity.'
    },
    {
      title: '$AB$ and $BA$ Share Eigenvalues, Yet $AB = I \\implies BA = I$ Needs Finite Dimension',
      nuance: 'For square $n \\times n$ matrices, $AB$ and $BA$ have the exact same characteristic polynomial (hence the same eigenvalues with identical algebraic multiplicities), even though they need not be similar when singular (e.g., $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, B = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$ gives $AB = A \\neq \\mathbf{0}$ while $BA = \\mathbf{0}$). Likewise, $AB = I_n \\implies BA = I_n$ relies critically on finite dimension (rank-nullity makes surjectivity equivalent to injectivity). **Infinite-dimensional counterexample:** On sequences $(x_1, x_2, \\dots)$, the left shift $L(x_1, x_2, \\dots) = (x_2, x_3, \\dots)$ and right shift $R(x_1, x_2, \\dots) = (0, x_1, x_2, \\dots)$ satisfy $LR = I$ but $RL \\neq I$.'
    },
    {
      title: 'Elementary Row Operations Destroy Column Space',
      nuance: 'Row-reducing $A$ to RREF $R$ preserves the **row space** and the **null space** (hence preserves linear dependence relations among columns), but it does **not** preserve the **column space**! **Counterexample:** $A = \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$ has $\\text{Col}(A) = \\text{span}\\{(1, 1)^\\top\\}$, while its RREF $R = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ has $\\text{Col}(R) = \\text{span}\\{(1, 0)^\\top\\}$. Takeaway: use the pivot column *indices* of $R$, then go back to the **original** matrix $A$ to extract a basis for $\\text{Col}(A)$.'
    },
    {
      title: 'Zero Determinant Does Not Mean Zero Columns; Non-Zero Columns Can Still Be Dependent',
      nuance: 'Even if every entry of $A$ is non-zero and no two columns are scalar multiples of each other, $A$ can still be singular because linear dependence is a *global* condition, not a pairwise one. **Counterexample:** $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}$ has pairwise independent columns, yet $\\mathbf{c}_1 - 2\\mathbf{c}_2 + \\mathbf{c}_3 = \\mathbf{0}$, so $\\det(A) = 0$. Takeaway: checking pairwise proportionality only tests rank $\\ge 2$; full independence requires showing $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution.'
    }
  ],

  'nus-ma2002': [
    {
      title: 'Continuity $\\not\\Rightarrow$ Differentiability, and Differentiability $\\not\\Rightarrow$ Continuous Derivative',
      nuance: 'Two distinct regularity gaps catch students off guard. First, $f(x) = |x|$ is continuous everywhere yet not differentiable at $0$; worse, the Weierstrass function $\\sum_{n=0}^{\\infty} a^n \\cos(b^n \\pi x)$ ($0 < a < 1$, $ab > 1 + \\frac{3\\pi}{2}$) is continuous everywhere and differentiable *nowhere*. Second, even if $f\'(x)$ exists everywhere, $f\'$ need **not** be continuous! **Counterexample:** $f(x) = x^2 \\sin(1/x)$ for $x \\neq 0$, $f(0) = 0$. By the definition of derivative, $f\'(0) = \\lim_{h\\to 0} h\\sin(1/h) = 0$, yet for $x \\neq 0$, $f\'(x) = 2x\\sin(1/x) - \\cos(1/x)$, which oscillates between $-1$ and $1$ as $x \\to 0$. Takeaway: $C^1$ is strictly stronger than everywhere differentiable.'
    },
    {
      title: 'L\'Hôpital\'s Rule Failing Does NOT Mean the Limit Does Not Exist',
      nuance: 'L\'Hôpital\'s Rule is a *one-way* implication: if $\\lim f\'/g\'$ exists (or is $\\pm\\infty$) under an indeterminate form $0/0$ or $\\infty/\\infty$, then $\\lim f/g$ equals it. When $\\lim f\'/g\'$ oscillates and fails to exist, $\\lim f/g$ may still exist! **Counterexample:** For $\\lim_{x\\to\\infty} \\frac{x + \\sin x}{x}$, direct division gives $\\lim_{x\\to\\infty} (1 + \\frac{\\sin x}{x}) = 1$. Blindly applying L\'Hôpital yields $\\lim_{x\\to\\infty} \\frac{1 + \\cos x}{1}$, which does not exist. Takeaway: always check the hypotheses (indeterminate form + existence of $\\lim f\'/g\'$), and prefer algebraic simplification or Taylor expansions first.'
    },
    {
      title: 'Riemann Integrability Allows Infinitely Many Discontinuities',
      nuance: 'A function does not need to be continuous — or even have finitely many discontinuities — to be Riemann integrable on $[a, b]$. By Lebesgue\'s criterion, a bounded function on $[a, b]$ is Riemann integrable iff its set of discontinuities has **Lebesgue measure zero**. **Counterexample:** Thomae\'s function ($f(p/q) = 1/q$ for reduced rationals, $0$ for irrationals) is discontinuous at *every* rational (a dense countable set!) and continuous at every irrational, yet $\\int_0^1 f(x)\\,dx = 0$. By contrast, Dirichlet\'s indicator $\\mathbf{1}_{\\mathbb{Q}}$ is discontinuous everywhere (measure $1$), hence not Riemann integrable.'
    },
    {
      title: 'A Function Can Have an Antiderivative Without Being Riemann Integrable, and Vice Versa',
      nuance: 'The Fundamental Theorem of Calculus (FTC) has subtle hypotheses. If $f$ has a jump discontinuity (e.g. $f(x) = 0$ for $x < 0$, $1$ for $x \\ge 0$), $f$ is Riemann integrable, yet $f$ has **no** antiderivative on $[-1, 1]$ because derivatives must satisfy the Intermediate Value Property (Darboux\'s Theorem). Conversely, Volterra\'s function is differentiable everywhere with a bounded derivative $F\'$ that is *not* Riemann integrable! Takeaway: FTC Part II ($\\int_a^b F\' = F(b) - F(a)$) explicitly requires $F\'$ to be Riemann integrable.'
    }
  ],

  'nus-ma2101': [
    {
      title: 'Complex Symmetric Matrices Need NOT Be Diagonalisable — You Need Hermitian!',
      nuance: 'Over $\\mathbb{R}$, the Spectral Theorem guarantees every symmetric matrix ($A^\\top = A$) is orthogonally diagonalisable with real eigenvalues. Over $\\mathbb{C}$, symmetry ($A^\\top = A$) loses this guarantee completely! **Counterexample:** $A = \\begin{pmatrix} 1 & i \\\\ i & -1 \\end{pmatrix}$ satisfies $A^\\top = A$, yet $A^2 = \\mathbf{0}$ with $A \\neq \\mathbf{0}$, so $A$ is nilpotent and **not** diagonalisable. The reason is that the standard inner product on $\\mathbb{C}^n$ is conjugate-linear in one slot, so the adjoint is the conjugate transpose $A^* = \\overline{A}^\\top$. Takeaway: over $\\mathbb{C}$, orthogonally (unitarily) diagonalisable matrices are the **normal** matrices ($A^*A = AA^*$), of which Hermitian ($A^* = A$) is the real-eigenvalue subclass.'
    },
    {
      title: 'Minimal Polynomial vs Characteristic Polynomial',
      nuance: 'The characteristic polynomial $p_A(\\lambda) = \\det(\\lambda I - A)$ and minimal polynomial $m_A(\\lambda)$ share the exact same set of distinct roots (the eigenvalues of $A$), and $m_A \\mid p_A$ by Cayley-Hamilton, but their multiplicities encode completely different geometry. Specifically, the multiplicity of $\\lambda_i$ in $m_A$ equals the size of the **largest Jordan block** for $\\lambda_i$, whereas its multiplicity in $p_A$ is the *sum* of all Jordan block sizes for $\\lambda_i$. **Example:** $I_3$ has $p(\\lambda) = (\\lambda - 1)^3$ and $m(\\lambda) = \\lambda - 1$, while a single $3\\times 3$ Jordan block has $p(\\lambda) = m(\\lambda) = (\\lambda - 1)^3$. Takeaway: $A$ is diagonalisable over $\\mathbb{F}$ iff $m_A(\\lambda)$ splits into **distinct** linear factors over $\\mathbb{F}$.'
    },
    {
      title: 'Why $V \\cong V^*$ Is Non-Canonical, Whereas $V \\cong V^{**}$ IS Canonical',
      nuance: 'For a finite-dimensional vector space $V$, $\\dim V = \\dim V^* = \\dim V^{**}$, so all three are isomorphic — yet there is a profound structural difference. Any isomorphism $V \\to V^*$ requires arbitrarily choosing a basis (or an inner product) to send $v_i \\mapsto v_i^*$; changing the basis changes the isomorphism. By contrast, the evaluation map $\\text{ev}: V \\to V^{**}$ defined by $\\text{ev}(v)(\\varphi) = \\varphi(v)$ for all $\\varphi \\in V^*$ makes **no** choice of basis at all — it is a canonical (natural) isomorphism whenever $\\dim V < \\infty$. Takeaway: in infinite dimensions, $\\text{ev}$ is still injective, but generally fails to be surjective.'
    }
  ],

  'nus-ma2104': [
    {
      title: 'Existence of All Directional Derivatives Does NOT Imply Continuity or Differentiability',
      nuance: 'In 1D, differentiability implies continuity; in $\\mathbb{R}^2$, having partial derivatives — or even *all* directional derivatives $D_{\\mathbf{u}} f(0,0)$ in every unit direction $\\mathbf{u}$ — does **not** even imply continuity! **Counterexample:** $f(x, y) = \\frac{x^2 y}{x^4 + y^2}$ for $(x, y) \\neq (0,0)$ and $f(0,0) = 0$. Along any straight line $y = mx$, $f(x, mx) = \\frac{mx^3}{x^4 + m^2 x^2} \\to 0$ and $D_{\\mathbf{u}} f(0,0)$ exists for every direction $\\mathbf{u}$. Yet along the parabola $y = x^2$, $f(x, x^2) = \\frac{1}{2} \\neq 0$, so $f$ is discontinuous at $(0,0)$! Takeaway: differentiability requires a *uniform* linear approximation over all paths simultaneously, not just straight lines.'
    },
    {
      title: '$C^1$ Is Sufficient for Differentiability, NOT Necessary',
      nuance: 'The standard textbook theorem states: if all partial derivatives exist and are continuous near $\\mathbf{a}$ ($f \\in C^1$), then $f$ is differentiable at $\\mathbf{a}$. Students frequently mistake this for an "if and only if". **Counterexample:** $f(x, y) = (x^2 + y^2) \\sin\\!\\left(\\frac{1}{\\sqrt{x^2 + y^2}}\\right)$ for $(x, y) \\neq (0,0)$ and $f(0,0) = 0$. Since $|f(x,y) - 0| / \\sqrt{x^2 + y^2} \\le \\sqrt{x^2 + y^2} \\to 0$, $f$ is differentiable at $(0,0)$ with $\\nabla f(0,0) = (0,0)$, yet $f_x$ and $f_y$ oscillate wildly and are discontinuous at $(0,0)$.'
    },
    {
      title: 'Fubini\'s Theorem Fails When $\\iint |f| = \\infty$',
      nuance: 'Iterated integrals can both exist and be finite, yet **disagree** if the double integral of $|f|$ diverges! **Counterexample:** Consider $f(x, y) = \\frac{x^2 - y^2}{(x^2 + y^2)^2}$ on $(0, 1] \\times (0, 1]$. Direct integration gives $\\int_0^1 \\left(\\int_0^1 f(x,y)\\,dy\\right) dx = \\frac{\\pi}{4}$, whereas swapping the order yields $\\int_0^1 \\left(\\int_0^1 f(x,y)\\,dx\\right) dy = -\\frac{\\pi}{4}$. Why? Because $\\iint_{(0,1]^2} |f(x,y)|\\,dA = \\infty$ (polar singularity $r^{-2} \\cdot r = r^{-1}$). Takeaway: always check absolute integrability (Tonelli\'s theorem on $|f| \\ge 0$) before swapping integration order.'
    },
    {
      title: 'Green\'s & Stokes\' Theorems Break When the Domain Has a Singular Hole',
      nuance: 'The classic curl-free vector field $\\mathbf{F}(x, y) = \\left(\\frac{-y}{x^2 + y^2},\\; \\frac{x}{x^2 + y^2}\\right)$ satisfies $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 0$ everywhere on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$. Naive application of Green\'s Theorem predicts $\\oint_{C} \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_D 0\\,dA = 0$ on the unit circle $C$. In reality, $\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = 2\\pi \\neq 0$! Because $\\mathbf{F}$ is singular at $(0,0)$, the interior disk is **not** contained in the domain of $\\mathbf{F}$, so Green\'s Theorem does not apply. Takeaway: "curl-free $\\implies$ conservative" holds only on **simply connected** domains.'
    }
  ],

  'nus-ma2108': [
    {
      title: 'Pointwise Limits Destroy Continuity — You Need Uniform Convergence',
      nuance: 'If $f_n \\to f$ pointwise and each $f_n$ is continuous, the limit $f$ can still be discontinuous. **Counterexample:** $f_n(x) = x^n$ on $[0, 1]$ is smooth for every $n$, yet converges pointwise to $f(x) = 0$ on $[0, 1)$ and $f(1) = 1$. The failure happens because the convergence rate depends on $x$: $\\sup_{x \\in [0,1]} |f_n(x) - f(x)| = 1 \\not\\to 0$. Takeaway: **uniform** convergence ($\\|f_n - f\\|_\\infty \\to 0$) is the exact condition needed to swap limits with continuity: $\\lim_{x \\to a} \\lim_{n \\to \\infty} f_n(x) = \\lim_{n \\to \\infty} \\lim_{x \\to a} f_n(x)$.'
    },
    {
      title: 'Uniform Convergence Preserves Integrals, NOT Necessarily Derivatives',
      nuance: 'If $f_n \\to f$ uniformly on $[a, b]$, then $\\int_a^b f_n \\to \\int_a^b f$ automatically. However, uniform convergence of $f_n \\to f$ does **not** imply $f_n\' \\to f\'$ — even if $f$ is differentiable! **Counterexample:** $f_n(x) = \\frac{\\sin(nx)}{n}$ converges uniformly to $f(x) \\equiv 0$ since $|f_n(x)| \\le 1/n \\to 0$, yet $f_n\'(x) = \\cos(nx)$ does not even converge pointwise (except at $x = 2k\\pi$, where $\\cos(2k\\pi n) = 1 \\neq 0 = f\'(x)$!). Takeaway: to differentiate term-by-term, you need **uniform convergence of the derivatives** $f_n\' \\to g$ (plus pointwise convergence of $f_n$ at just one point).'
    },
    {
      title: 'Riemann Rearrangement Theorem: Conditional Sums Depend on Order',
      nuance: 'Finite addition is commutative, so students assume infinite sums are too. For an **absolutely** convergent series ($\\sum |a_n| < \\infty$), every rearrangement converges to the same limit. For a **conditionally** convergent series (like $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} = \\ln 2$), the positive terms alone diverge to $+\\infty$ and the negative terms alone diverge to $-\\infty$. By greedily adding positive terms until passing any target $L \\in \\mathbb{R}$, then negative terms until dropping below $L$, you can rearrange the series to converge to **any** $L \\in \\mathbb{R}$, or even diverge to $\\pm\\infty$! Takeaway: infinite summation is NOT commutative without absolute convergence.'
    },
    {
      title: '"Closed + Bounded = Compact" Fails Outside $\\mathbb{R}^n$',
      nuance: 'The Heine-Borel theorem characterises compact sets as closed and bounded in $\\mathbb{R}^n$, but this equivalence fails in general metric spaces. **Counterexample 1:** In an infinite set $X$ with the discrete metric $d(x, y) = \\mathbf{1}_{x \\neq y}$, $X$ itself is closed and bounded (diameter $1$), yet the open cover $\\{\\{x\\} : x \\in X\\}$ has no finite subcover. **Counterexample 2:** In the sequence space $\\ell^2$, the closed unit ball is closed and bounded, yet the orthonormal basis $\\{\\mathbf{e}_n\\}$ satisfies $\\|\\mathbf{e}_m - \\mathbf{e}_n\\|_2 = \\sqrt{2}$, so it has no convergent subsequence. Takeaway: in general metric spaces, compact $\\iff$ **complete and totally bounded**.'
    }
  ],

  'nus-ma2116': [
    {
      title: 'Zero Covariance Does NOT Imply Independence',
      nuance: 'Independence implies $\\text{Cov}(X, Y) = 0$, but the converse fails dramatically because covariance only measures *linear* association. **Counterexample:** Let $X \\sim N(0, 1)$ and $Y = X^2$. Then $Y$ is a deterministic function of $X$ (maximally dependent!), yet $\\text{Cov}(X, Y) = E[X^3] - E[X]E[X^2] = 0 - 0 = 0$ by symmetry of $N(0, 1)$. Even for two *marginally* normal variables, $\\text{Cov}(X, Y) = 0$ does not imply independence unless $(X, Y)$ is **jointly** bivariate normal (e.g., $Y = S X$ where $S \\in \\{-1, +1\\}$ is an independent Rademacher sign).'
    },
    {
      title: '$P(A) = 0$ Does NOT Mean $A = \\emptyset$ (Almost Sure vs Sure)',
      nuance: 'In finite sample spaces with positive atom weights, $P(A) = 0 \\iff A = \\emptyset$. In continuous probability spaces, non-empty — even uncountably infinite! — events can have probability zero. **Example:** If $X \\sim \\text{Uniform}(0, 1)$, then $P(X = 0.5) = 0$, $P(X \\in \\mathbb{Q}) = 0$, and even $P(X \\in \\mathcal{C}) = 0$ for the uncountable Cantor set $\\mathcal{C}$, yet all of these outcomes are perfectly possible elements of $\\Omega$. Takeaway: "almost surely" ($P(A) = 1$) means the exceptional set has measure zero, not that it is empty.'
    },
    {
      title: 'Symmetric Distributions Can Lack a Mean (Why LLN Fails for Cauchy)',
      nuance: 'The standard Cauchy density $f(x) = \\frac{1}{\\pi(1 + x^2)}$ is perfectly symmetric around $0$, tempting intuition to declare $E[X] = 0$. However, expectation requires **absolute** integrability: $E[|X|] = \\int_{-\\infty}^{\\infty} \\frac{|x|}{\\pi(1 + x^2)}\\,dx = \\infty$, so $E[X]$ is **undefined** (the positive and negative tails are $\\infty - \\infty$). Consequently, the Law of Large Numbers fails catastrophically: if $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Cauchy}(0, 1)$, then the sample mean $\\bar{X}_n$ has the **exact same** $\\text{Cauchy}(0, 1)$ distribution for every $n$ — averaging never reduces its spread!'
    },
    {
      title: 'Convergence in Probability Does NOT Imply Almost Sure Convergence',
      nuance: 'Almost sure convergence ($X_n \\xrightarrow{\\text{a.s.}} X$) implies convergence in probability ($X_n \\xrightarrow{P} X$), but the converse is false. **Counterexample (Typewriter Sequence):** On $\\Omega = [0, 1]$ with Lebesgue measure, define $X_n = \\mathbf{1}_{I_n}$ over the sliding intervals $[0,1], [0,\\frac{1}{2}], [\\frac{1}{2},1], [0,\\frac{1}{4}], [\\frac{1}{4},\\frac{1}{2}], \\dots$ of length $2^{-k}$. Then $P(|X_n| > \\varepsilon) = \\text{length}(I_n) \\to 0$, so $X_n \\xrightarrow{P} 0$. Yet for **every** $\\omega \\in [0, 1]$, $X_n(\\omega) = 1$ infinitely often and $0$ infinitely often, so $P(X_n \\to 0) = 0$! Takeaway: $X_n \\xrightarrow{P} X$ only guarantees a *subsequence* converging almost surely.'
    }
  ],

  'nus-st2132': [
    {
      title: 'Unbiasedness Does NOT Imply Minimum MSE (Shrinkage Can Dominate)',
      nuance: 'Because $\\text{MSE}(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + [\\text{Bias}(\\hat{\\theta})]^2$, introducing a small bias can slash variance enough to strictly beat every unbiased estimator. **Example 1 (1D):** For $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} N(\\mu, \\sigma^2)$, the biased estimator $\\tilde{\\sigma}^2 = \\frac{1}{n+1}\\sum (X_i - \\bar{X})^2$ has strictly lower MSE than the unbiased $S^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X})^2$ for *every* $\\sigma^2 > 0$. **Example 2 (High-D):** In dimension $p \\ge 3$ for $\\mathbf{X} \\sim N(\\boldsymbol{\\theta}, I_p)$, the James-Stein shrinkage estimator $\\left(1 - \\frac{p-2}{\\|\\mathbf{X}\\|^2}\\right)\\mathbf{X}$ has strictly smaller total MSE than the UMVUE $\\mathbf{X}$ for **all** $\\boldsymbol{\\theta} \\in \\mathbb{R}^p$!'
    },
    {
      title: 'MLEs Need NOT Be Unbiased and Can Fail Consistency in Irregular Models',
      nuance: 'Maximum Likelihood Estimators enjoy asymptotic efficiency under regularity conditions, but in finite samples they are frequently biased: for $N(\\mu, \\sigma^2)$, $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$ has $E[\\hat{\\sigma}^2_{\\text{MLE}}] = \\frac{n-1}{n}\\sigma^2 < \\sigma^2$. Worse, when the number of nuisance parameters grows with $n$ (Neyman-Scott problem: $X_{i1}, X_{i2} \\sim N(\\mu_i, \\sigma^2)$ for $i = 1, \\dots, n$), $\\hat{\\sigma}^2_{\\text{MLE}} \\xrightarrow{P} \\frac{1}{2}\\sigma^2$ — it is **inconsistent** even as $n \\to \\infty$! Takeaway: MLE consistency requires fixed parameter dimension and regularity conditions.'
    },
    {
      title: 'Cramér-Rao Lower Bound Breaks When the Support Depends on $\\theta$',
      nuance: 'The Cramér-Rao inequality $\\text{Var}(\\hat{\\theta}) \\ge \\frac{1}{n I(\\theta)}$ relies on differentiating under the integral sign $\\frac{d}{d\\theta} \\int f(x; \\theta)\\,dx = \\int \\frac{\\partial f}{\\partial \\theta}\\,dx$, which **requires the support $\\{x : f(x; \\theta) > 0\\}$ not to depend on $\\theta$**. **Counterexample:** For $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Uniform}(0, \\theta)$, the boundary depends on $\\theta$. The unbiased estimator $\\hat{\\theta} = \\frac{n+1}{n} X_{(n)}$ has variance $\\frac{\\theta^2}{n(n+2)} = O(1/n^2)$, converging at rate $O(1/n)$ — dramatically faster than the regular $O(1/\\sqrt{n})$ Cramér-Rao rate!'
    },
    {
      title: 'A 95% Confidence Interval Does NOT Have a 95% Probability of Containing $\\theta$',
      nuance: 'Once data are observed and a concrete interval like $[4.1, 5.7]$ is computed, the fixed unknown parameter $\\theta$ is either inside it or not — its frequentist probability is $0$ or $1$, not $0.95$. The $95\\%$ refers to the **long-run coverage frequency of the random interval procedure** $[L(\\mathbf{X}), U(\\mathbf{X})]$ across repeated samples: $P_\\theta(\\theta \\in [L(\\mathbf{X}), U(\\mathbf{X})]) = 0.95$. Takeaway: probability statements about $\\theta$ given the data require a Bayesian posterior (credible interval), not a frequentist confidence interval.'
    }
  ],

  'nus-ma3209': [
    {
      title: 'Continuous Bijection $\\neq$ Homeomorphism Without Compactness and Hausdorffness',
      nuance: 'A continuous bijection $f: X \\to Y$ is automatically a homeomorphism when $X$ is **compact** and $Y$ is **Hausdorff** (because closed subsets of $X$ are compact, hence their images in $Y$ are compact, hence closed in Hausdorff $Y$, making $f^{-1}$ continuous). Drop *either* hypothesis and $f^{-1}$ can fail to be continuous! **Counterexample (non-compact $X$):** $f: [0, 2\\pi) \\to S^1$, $t \\mapsto e^{it}$ is a continuous bijection, yet $f^{-1}$ tears $S^1$ apart at $(1, 0)$ and is discontinuous there. **Counterexample (non-Hausdorff $Y$):** $\\text{id}: (X, \\mathcal{T}_{\\text{discrete}}) \\to (X, \\mathcal{T}_{\\text{indiscrete}})$ for finite $|X| \\ge 2$.'
    },
    {
      title: 'Connected Does NOT Imply Path-Connected',
      nuance: 'Every path-connected space is connected, and open connected subsets of $\\mathbb{R}^n$ are path-connected — so intuition equates the two. **Counterexample (Topologist\'s Sine Curve):** $S = \\{(x, \\sin(1/x)) : x \\in (0, 1]\\} \\cup \\{(0, y) : y \\in [-1, 1]\\}$. Since $S$ is the closure of the connected graph $\\{(x, \\sin(1/x))\\}$, $S$ is **connected**. Yet no continuous path $\\gamma: [0, 1] \\to S$ can travel from $(0, 0)$ to $(1, \\sin 1)$, because as $x \\to 0^+$, $\\sin(1/x)$ oscillates infinitely between $-1$ and $1$, violating continuity at the last time $\\gamma$ leaves the vertical segment.'
    },
    {
      title: 'Completeness Is a Metric Property, NOT a Topological Property',
      nuance: 'Two homeomorphic metric spaces share all topological properties (compactness, connectedness, separability), yet one can be **complete** while the other is **incomplete**! **Counterexample:** $f(x) = \\tan\\!\\left(\\pi(x - \\frac{1}{2})\\right)$ is a homeomorphism between $(0, 1)$ and $\\mathbb{R}$ (both with standard Euclidean metric). $\\mathbb{R}$ is complete, whereas $(0, 1)$ is incomplete because $x_n = 1/n$ is Cauchy in $(0, 1)$ with no limit in $(0, 1)$. Takeaway: Cauchy sequences depend on the *metric* (specifically, uniform equivalence of metrics), not merely on the open sets.'
    },
    {
      title: 'Sequentially Compact $\\iff$ Compact Only in Metric Spaces',
      nuance: 'In every metric space, compactness (every open cover has a finite subcover) is strictly equivalent to sequential compactness (every sequence has a convergent subsequence). In general non-metrisable topological spaces, **neither implies the other**! **Counterexamples:** $[0, 1]^{[0,1]}$ with the product topology is compact (by Tychonoff\'s theorem) yet *not* sequentially compact; conversely, the first uncountable ordinal $[0, \\omega_1)$ with the order topology is sequentially compact yet *not* compact. Takeaway: sequences only capture topology cleanly in first-countable / metric spaces; general spaces require nets or filters.'
    }
  ],

  'nus-ma3238': [
    {
      title: 'Infinite Irreducible Aperiodic Markov Chains Need NOT Have a Stationary Distribution',
      nuance: 'For a *finite*-state Markov chain, irreducibility + aperiodicity guarantees a unique stationary distribution $\\pi$ and convergence $P^n(i, j) \\to \\pi_j$. On a **countably infinite** state space, this fails! **Counterexample:** The symmetric simple random walk on $\\mathbb{Z}$ is irreducible (make it lazy with $p_{ii} = 1/2$ to be aperiodic too), yet it is **null recurrent** ($E_0[T_0^+] = \\infty$), so $P^n(i, j) \\to 0$ for all $i, j$ and **no** stationary probability distribution exists (solving $\\pi P = \\pi$ forces $\\pi_k \\equiv c$, which cannot sum to $1$). In $\\mathbb{Z}^3$, it is even transient. Takeaway: stationary distributions exist iff the irreducible chain is **positive recurrent**.'
    },
    {
      title: 'Optional Stopping Theorem Fails Without Integrability or Boundedness',
      nuance: 'For a martingale $(M_n)$ and stopping time $\\tau$, $E[M_\\tau] = E[M_0]$ is **false** if $\\tau$ is merely finite almost surely! **Counterexample (Doubling Strategy / Asymmetric Hitting):** Let $S_n$ be a fair symmetric random walk on $\\mathbb{Z}$ starting at $S_0 = 0$, and let $\\tau = \\inf\\{n \\ge 1 : S_n = 1\\}$. Then $P(\\tau < \\infty) = 1$, yet $E[S_\\tau] = 1 \\neq 0 = E[S_0]$! Similarly, the St. Petersburg / doubling martingale guarantees $+1$ upon the first Heads, yet requires $E[\\tau] = \\infty$ and unbounded downside exposure before stopping. Takeaway: OST requires a regularity condition (e.g., $\\tau$ bounded, $|M_{n \\wedge \\tau}|$ bounded, or $E[\\tau] < \\infty$ with bounded increments).'
    },
    {
      title: 'The Inspection Paradox: Waiting Time Exceeds Half the Mean Inter-Arrival Time',
      nuance: 'If buses arrive according to a Poisson process with mean headway $1/\\lambda = 10$ minutes, naive intuition says a passenger arriving at a random time $t$ waits $5$ minutes on average. In fact, by the **memoryless property** of the exponential distribution, the forward residual life (time until the next bus) is still $\\text{Exp}(\\lambda)$ with mean **$10$ minutes**, and the backward elapsed time is also $10$ minutes — so the total interval containing $t$ has mean **$20$ minutes**, twice the average headway! More generally, for any renewal process with inter-arrival mean $\\mu$ and variance $\\sigma^2$, the limiting mean waiting time is $\\frac{\\mu}{2} + \\frac{\\sigma^2}{2\\mu} \\ge \\frac{\\mu}{2}$ (equality only for deterministic arrivals). Why? Length-biased sampling makes a random arrival far more likely to land inside a *long* gap.'
    }
  ],

  'nus-st3131': [
    {
      title: 'Adding ANY Irrelevant Predictor Never Decreases $R^2$',
      nuance: 'Because OLS minimizes $\\text{RSS} = \\|\\mathbf{y} - X\\hat{\\boldsymbol{\\beta}}\\|^2$ over the column space $\\text{Col}(X)$, appending an extra column — even pure random white noise — enlarges $\\text{Col}(X)$ and can only keep $\\text{RSS}$ the same or strictly shrink it. Hence $R^2 = 1 - \\text{RSS}/\\text{TSS}$ is **monotonically non-decreasing** in the number of predictors $p$ (hitting $R^2 = 1$ automatically whenever $p = n - 1$). Takeaway: never use raw $R^2$ to select models; use **Adjusted $R^2$**, **AIC**, **BIC**, or cross-validation, all of which penalize model complexity.'
    },
    {
      title: 'Multicollinearity Inflates Variance Without Biasing $\\hat{\\boldsymbol{\\beta}}$ or Hurting Fit',
      nuance: 'When predictors are strongly correlated (imperfect multicollinearity, $X^\\top X$ still invertible), students often think OLS becomes biased or its predictions break down. Actually, under the Gauss-Markov assumptions, $\\hat{\\boldsymbol{\\beta}}$ remains **completely unbiased** and **BLUE**, and in-sample fitted values $\\hat{\\mathbf{y}} = X\\hat{\\boldsymbol{\\beta}}$ (and predictions within the same collinearity structure) remain accurate! What blows up is $\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{\\text{SST}_j (1 - R_j^2)}$ (high VIF), causing individual $t$-statistics to collapse even when the overall $F$-test is overwhelmingly significant.'
    },
    {
      title: 'Gauss-Markov Does NOT Require Normality of Errors',
      nuance: 'Students routinely list "normally distributed errors" as a requirement for OLS to be BLUE (Best Linear Unbiased Estimator). In reality, the **Gauss-Markov Theorem** requires only linearity, full column rank of $X$, exogeneity $E[\\boldsymbol{\\varepsilon} \\mid X] = \\mathbf{0}$, and spherical errors $\\text{Var}(\\boldsymbol{\\varepsilon} \\mid X) = \\sigma^2 I_n$ — **zero** distributional shape assumption! Normality ($\\boldsymbol{\\varepsilon} \\mid X \\sim N(\\mathbf{0}, \\sigma^2 I_n)$) is only needed for exact finite-sample $t$-tests, $F$-tests, and confidence intervals (and for OLS to coincide with MLE). Takeaway: without normality, OLS is still BLUE, and large-sample inference still holds via CLT.'
    },
    {
      title: 'High-Leverage Points Can Hide Behind Tiny Residuals',
      nuance: 'An **outlier** (unusual $y_i$) and a **high-leverage point** (unusual $\\mathbf{x}_i$, large $h_{ii} = [X(X^\\top X)^{-1}X^\\top]_{ii}$) are distinct phenomena. Because $\\text{Var}(e_i) = \\sigma^2(1 - h_{ii})$, a point with $h_{ii} \\approx 1$ pulls the fitted regression hyperplane directly toward itself, forcing its own raw residual $e_i = y_i - \\hat{y}_i$ to be deceptively **tiny**! Inspecting raw residual plots alone completely misses such influential points. Takeaway: always diagnose influence with **Cook\'s distance** $D_i$ (which combines residual size and leverage $h_{ii}$) or studentized deleted residuals.'
    }
  ],

  'nus-ma3270': [
    {
      title: 'In High Dimensions, Saddle Points — Not Bad Local Minima — Stall Gradient Descent',
      nuance: '1D intuition pictures non-convex optimisation as getting trapped in suboptimal valleys (local minima). In dimension $d \\gg 1$, a critical point ($\\nabla f = \\mathbf{0}$) is a local minimum only if *all* $d$ eigenvalues of the Hessian $H$ are positive — an exponentially rare event compared to mixed signs! Thus almost all critical points of high-dimensional neural losses are **saddle points**, where the gradient vanishes and vanilla gradient descent can slow to a crawl along flat negative-curvature directions. Takeaway: stochastic noise (SGD) and momentum help escape strict saddle points efficiently.'
    },
    {
      title: 'Why L1 (LASSO) Produces Exact Zeros While L2 (Ridge) Only Shrinks Smoothly',
      nuance: 'Both LASSO ($\\min \\|y - X\\beta\\|_2^2 + \\lambda \\|\\beta\\|_1$) and Ridge ($+ \\lambda \\|\\beta\\|_2^2$) shrink coefficients toward zero, yet LASSO performs automatic feature selection while Ridge almost never sets any $\\beta_j = 0$ exactly. Geometrically, the L1 constraint region $\\|\\beta\\|_1 \\le t$ is a cross-polytope (diamond in 2D) with **sharp corners lying on the coordinate axes**; expanding elliptical loss contours hit these corners with high probability. By contrast, the L2 ball $\\|\\beta\\|_2 \\le t$ is smooth and spherical, so tangency generically occurs off-axis. Analytically, the subdifferential of $|\\beta_j|$ at $0$ is the whole interval $[-1, 1]$, absorbing small gradients.'
    },
    {
      title: 'Universal Approximation Guarantees Representation, NOT Learnability or Generalisation',
      nuance: 'The Cybenko/Hornik Universal Approximation Theorem states that a single hidden layer with non-polynomial activation can approximate any continuous function on a compact set $K \\subset \\mathbb{R}^d$ to arbitrary uniform accuracy $\\varepsilon > 0$. This is purely an **existence (expressivity)** result — it says nothing about: (1) how many hidden units are needed (width may be exponential in $d$ for shallow nets vs polynomial for deep nets), (2) whether gradient descent will find those weights, or (3) whether the fitted network will **generalise** out of sample rather than memorise noise.'
    }
  ],

  // =========================================================================
  // NUS QUANTITATIVE FINANCE (7 MODULES)
  // =========================================================================
  'nus-qf1100': [
    {
      title: 'Continuous Compounding $e^{rT}$ vs Discrete $(1 + r/m)^{mT}$ and Discounting Conventions',
      nuance: 'A quoted $5\\%$ annual rate produces **different** cash flows depending on compounding convention: $100(1.05)^1 = 105.00$ (annual), $100(1.025)^2 = 105.0625$ (semi-annual), and $100 e^{0.05} \\approx 105.1271$ (continuous). Even more dangerously, mixing compounding ($Pe^{rT}$) and discounting ($Pe^{-rT}$) or using simple money-market day-count conventions ($1/(1 + r\\tau)$ with ACT/360 vs ACT/365) introduces immediate arbitrage-sized pricing errors on large notionals. Takeaway: always convert quoted rates to a single **discount factor** $P(0, T)$ before pricing any instrument.'
    },
    {
      title: 'Futures Price $\\neq$ Forward Price Under Stochastic Interest Rates',
      nuance: 'When interest rates are deterministic, the futures price equals the forward price $F_0 = S_0 e^{rT}$. When interest rates are **stochastic**, daily mark-to-market settlement breaks this equality! If the underlying $S_T$ is **positively** correlated with interest rates $r_t$, a long futures holder receives cash gains precisely when reinvestment rates are high and funds margin calls when borrowing rates are low — making the futures contract more valuable than the forward, so $\\text{Futures} > \\text{Forward}$ (e.g., positive convexity adjustment; conversely, for bond/Eurodollar futures where prices move *inversely* to rates, $\\text{Futures rate} > \\text{Forward rate}$).'
    },
    {
      title: 'No-Arbitrage Gives a *Unique* Price Only in Complete Markets',
      nuance: 'By the First Fundamental Theorem of Asset Pricing (FTAP), absence of arbitrage guarantees the existence of at least one equivalent martingale measure $\\mathbb{Q}$. It does **not** guarantee a unique price! By the Second FTAP, the no-arbitrage price of every contingent claim is unique iff the market is **complete** (every payoff can be replicated by a self-financing portfolio). In incomplete markets (e.g., unhedgeable jumps, stochastic volatility without traded options, or discrete trinomial single-step with only 1 stock and 1 bond), no-arbitrage only yields a **range** of valid prices $[V_{\\text{sub}}, V_{\\text{super}}]$.'
    }
  ],

  'nus-qf2104': [
    {
      title: 'Why the Expected Return $\\mu$ Disappears From Black-Scholes',
      nuance: 'Students often believe $\\mu$ vanishes from the Black-Scholes formula because "we assume investors are risk-neutral." That is completely backwards! Investors in the real world are risk-averse and $\\mu$ can be anything ($2\\%$ or $50\\%$). $\\mu$ disappears because **continuous delta-hedging** constructs a locally riskless portfolio $\\Pi = V - \\Delta S$ whose drift term $\\mu S\\,dt$ cancels identically between $dV$ and $\\Delta\\,dS$; by no-arbitrage, any riskless portfolio must earn $r$. Changing to the risk-neutral measure $\\mathbb{Q}$ (replacing $\\mu$ with $r$) is a mathematical *consequence* of dynamic replication, not a behavioural assumption about risk preferences.'
    },
    {
      title: 'Put-Call Parity Holds Model-Independently for European Options, NOT American Options',
      nuance: 'For European options on a non-dividend-paying stock, $C_E - P_E = S_0 - K e^{-rT}$ holds purely by static arbitrage — regardless of whether $S_t$ follows Black-Scholes, jumps, or stochastic volatility. For **American** options, this exact equality **fails** because early exercise breaks the static portfolio alignment (if the put is exercised early, the combined position is disrupted). Instead, no-arbitrage only yields the two-sided inequality: $S_0 - K \\le C_A - P_A \\le S_0 - K e^{-rT}$.'
    },
    {
      title: 'Positive Expected Return Does NOT Guarantee Positive Long-Run Growth (Volatility Drag)',
      nuance: 'Under geometric Brownian motion $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$, the expected terminal value grows exponentially at rate $\\mu$: $E[S_T] = S_0 e^{\\mu T}$. Yet by Itô\'s Lemma, $\\ln(S_T / S_0) = \\left(\\mu - \\frac{1}{2}\\sigma^2\\right)T + \\sigma W_T$, so the **median** and almost-sure long-run compounded growth rate is $\\mu - \\frac{1}{2}\\sigma^2$, NOT $\\mu$! **Counterexample:** With $\\mu = 10\\%$ and $\\sigma = 50\\%$, $\\mu - \\frac{1}{2}\\sigma^2 = -2.5\\% < 0$, so $S_T \\to 0$ almost surely as $T \\to \\infty$ even while $E[S_T] \\to +\\infty$! Takeaway: variance erodes compounded wealth (why Kelly sizing penalises $\\frac{1}{2}\\sigma^2$).'
    }
  ],

  'nus-qf3101': [
    {
      title: 'Value-at-Risk (VaR) Fails Subadditivity — Diversification Can INCREASE VaR!',
      nuance: 'VaR is **not** a coherent risk measure because it violates subadditivity ($\\rho(X + Y) \\le \\rho(X) + \\rho(Y)$). **Concrete Counterexample:** Consider two independent defaultable bonds, each with a $4\\%$ chance of losing $\\$100$ and $96\\%$ chance of losing $\\$0$. At the $95\\%$ confidence level, each bond individually has $\\text{VaR}_{95\\%}(X_i) = \\$0$ (since $P(\\text{loss} = 0) = 96\\% > 95\\%$). Yet for the combined portfolio $X_1 + X_2$, the probability of at least one default is $1 - 0.96^2 = 7.84\\% > 5\\%$, so $\\text{VaR}_{95\\%}(X_1 + X_2) = \\$100 > \\$0 + \\$0$! By contrast, **Expected Shortfall (CVaR)** averages losses beyond the quantile and is provably coherent (subadditive) for all distributions.'
    },
    {
      title: 'Macaulay / Modified Duration Underprices Bond Gains and Overstates Losses',
      nuance: 'The duration approximation $\\frac{\\Delta P}{P} \\approx -D_{\\text{mod}}\\,\\Delta y$ is just a **first-order tangent line** to the convex price-yield curve $P(y)$. Because standard option-free bonds have strictly positive **convexity** ($\\frac{d^2 P}{dy^2} > 0$), the true price curve always lies *above* its tangent line: for large yield drops, duration underestimates the capital gain; for large yield spikes, duration overestimates the loss. Adding the second-order convexity term $+\\frac{1}{2} C (\\Delta y)^2$ fixes this — whereas callable bonds can exhibit *negative* convexity near the call price.'
    },
    {
      title: 'CAPM $\\beta = 0$ Does NOT Mean Zero Risk',
      nuance: 'In CAPM, $E[R_i] = r_f + \\beta_i (E[R_m] - r_f)$ rewards only **systematic** (market-correlated) risk. An asset with $\\beta_i = 0$ has expected return $r_f$, yet its total variance $\\sigma_i^2 = \\beta_i^2 \\sigma_m^2 + \\sigma_{\\varepsilon_i}^2 = \\sigma_{\\varepsilon_i}^2$ can be enormous! **Example:** A binary biotech trial outcome uncorrelated with the market has $\\beta = 0$ and massive idiosyncratic volatility. Takeaway: $\\beta = 0$ means the asset\'s risk is diversifiable in a large portfolio, not that holding it standalone is risk-free.'
    }
  ],

  'nus-qf3103': [
    {
      title: 'Why $(dW_t)^2 = dt$ Breaks the Ordinary Chain Rule (Itô\'s Lemma)',
      nuance: 'For any smooth deterministic path $g(t)$, its quadratic variation $\\sum (g(t_{i+1}) - g(t_i))^2 \\to 0$ as the mesh shrinks, so second-order Taylor terms vanish in $df(g(t)) = f\'(g(t))\\,dg(t)$. Brownian motion $W_t$, however, has **infinite total variation** and non-zero **quadratic variation** $[W, W]_T = \\lim \\sum (W_{t_{i+1}} - W_{t_i})^2 = T$ in $L^2$. Consequently, the second-order term $\\frac{1}{2} f_{xx}(W_t)(dW_t)^2$ survives as $\\frac{1}{2} f_{xx}(W_t)\\,dt$! **Example:** $\\int_0^T W_t\\,dW_t = \\frac{1}{2}W_T^2 - \\frac{1}{2}T$, NOT $\\frac{1}{2}W_T^2$.'
    },
    {
      title: 'Local Martingale $\\neq$ True Martingale (Strict Local Martingales & Bubbles)',
      nuance: 'Every stochastic integral $\\int_0^t H_s\\,dW_s$ (with $\\int_0^T H_s^2\\,ds < \\infty$ a.s.) is a **local martingale**, but it need NOT be a true martingale (meaning $E[M_T]$ can strictly drop below $M_0$!). **Counterexample:** The inverse 3D Bessel process $M_t = 1/\\|\\mathbf{W}_t^{(3)}\\|$ has zero drift (a local martingale), yet $E[M_t]$ is strictly decreasing in $t$ — it is a *strict* local martingale, used in mathematical finance to model asset price **bubbles** where market price exceeds fundamental value! Takeaway: to prove a local martingale is a true martingale, verify an integrability condition such as $E\\!\\left[\\int_0^T H_s^2\\,ds\\right] < \\infty$ or (for stochastic exponentials) **Novikov\'s condition** $E\\!\\left[\\exp\\!\\left(\\frac{1}{2}\\int_0^T \\theta_s^2\\,ds\\right)\\right] < \\infty$.'
    },
    {
      title: 'Girsanov\'s Theorem Changes Drift, NEVER Volatility or Quadratic Variation',
      nuance: 'Changing from the physical measure $\\mathbb{P}$ to an equivalent measure $\\mathbb{Q}$ shifts the drift of $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t^{\\mathbb{P}}$ to $dS_t = r S_t\\,dt + \\sigma S_t\\,dW_t^{\\mathbb{Q}}$, leaving the diffusion coefficient $\\sigma$ **completely unchanged**. Why? Because quadratic variation $[\\ln S, \\ln S]_T = \\int_0^T \\sigma^2\\,dt$ is a pathwise almost-sure property: if two measures $\\mathbb{P}$ and $\\mathbb{Q}$ disagreed on $\\sigma$, they would assign probability $1$ to disjoint sets of paths and would be **mutually singular**, not equivalent! Takeaway: equivalent measure changes can only shift drift, never volatility.'
    }
  ],

  'nus-qf4103': [
    {
      title: 'Never Exercise an American Call Early (No Dividends), Yet American Puts CAN Be Optimal Early',
      nuance: 'For a non-dividend-paying stock with $r > 0$, an American call satisfies $C_A(S, t) \\ge C_E(S, t) \\ge S - K e^{-r(T-t)} > S - K$. Selling the call always beats exercising it (you preserve both the time value of delaying payment of $K$ and the downside insurance below $K$), so $C_A = C_E$ identically. For an American **put**, however, the payoff is capped at $K$: when $S$ is deep in-the-money ($S \\approx 0$), waiting forfeits interest $rK\\,dt$ on the strike cash while offering almost zero extra upside, so early exercise becomes strictly optimal below an exercise boundary $S^*(t) > 0$.'
    },
    {
      title: 'The Implied Volatility Smile Contradicts Constant-$\\sigma$ Black-Scholes',
      nuance: 'If Black-Scholes held literally, options on the same underlying across all strikes $K$ and maturities $T$ would share a single flat implied volatility $\\sigma_{\\text{imp}}(K, T) \\equiv \\sigma$. Empirically, equity indices exhibit a steep downward **skew** (OTM puts trade at much higher $\\sigma_{\\text{imp}}$ than OTM calls) and FX exhibits a symmetric **smile**. This reflects heavy-tailed jump risk, stochastic volatility, and the **leverage effect** (negative correlation between spot returns and volatility). Takeaway: Black-Scholes $\\sigma_{\\text{imp}}$ is used as a universal *quoting convention* (a bijection to price), not a literal belief in lognormal returns.'
    },
    {
      title: 'Discrete Delta-Hedging P&L Is Driven by Gamma $\\times$ (Realised vs Implied Variance)',
      nuance: 'In continuous time, a delta-hedged option has zero P&L if realised volatility equals implied volatility. Over a discrete step $\\Delta t$, Taylor expansion of a long-option, delta-hedged portfolio gives $\\Delta \\Pi \\approx \\frac{1}{2}\\Gamma\\!\\left((\\Delta S)^2 - \\sigma_{\\text{imp}}^2 S^2 \\Delta t\\right)$ (using the Black-Scholes PDE to substitute $\\Theta$). Thus a long-Gamma trader **profits** whenever realised squared moves $(\\Delta S / S)^2$ exceed implied variance $\\sigma_{\\text{imp}}^2 \\Delta t$, and **bleeds Theta** when the market sits still! Takeaway: hedging an option is fundamentally trading realised variance against implied variance, with path-dependent Gamma weighting.'
    }
  ],

  'nus-qf4205': [
    {
      title: 'Spurious Regression: Independent Random Walks Look "Highly Significant"',
      nuance: 'If $X_t = X_{t-1} + u_t$ and $Y_t = Y_{t-1} + v_t$ are two **completely independent** $I(1)$ random walks, regressing $Y_t = \\alpha + \\beta X_t + \\varepsilon_t$ via OLS produces huge $|t|$-statistics (diverging as $O(\\sqrt{T})$!), high $R^2$, and a near-zero Durbin-Watson statistic — falsely rejecting $H_0: \\beta = 0$ over $75\\%$ of the time! Why? Both series trend stochastically without mean-reverting, violating stationarity assumptions of standard OLS asymptotics. Takeaway: never regress levels of $I(1)$ price series without first testing for **cointegration** (e.g., Engle-Granger / Johansen) or differencing into stationary returns.'
    },
    {
      title: 'Zero Autocorrelation Does NOT Mean i.i.d. (GARCH Volatility Clustering)',
      nuance: 'Financial return series $r_t$ typically show near-zero sample autocorrelation $\\text{Corr}(r_t, r_{t-k}) \\approx 0$ for $k \\ge 1$, tempting students to treat returns as i.i.d. white noise. In a GARCH(1,1) process $r_t = \\sigma_t z_t$ with $\\sigma_t^2 = \\omega + \\alpha r_{t-1}^2 + \\beta \\sigma_{t-1}^2$, the returns $r_t$ are indeed **uncorrelated** ($\\text{Cov}(r_t, r_{t-k}) = 0$), yet the **squared returns** $r_t^2$ are strongly positively autocorrelated (volatility clustering)! Takeaway: white noise (uncorrelated) is much weaker than i.i.d. — always check the ACF of $r_t^2$ or $|r_t|$ (ARCH-LM test).'
    },
    {
      title: 'Unit Root ($\\phi = 1$) Changes the Asymptotic Distribution From Normal to Dickey-Fuller',
      nuance: 'In an AR(1) model $y_t = \\phi y_{t-1} + \\varepsilon_t$, when $|\\phi| < 1$ (stationary), $\\sqrt{T}(\\hat{\\phi} - \\phi) \\xrightarrow{d} N(0, 1 - \\phi^2)$ and standard $t$-tables apply. At the boundary $\\phi = 1$ (unit root), the variance of $y_t$ grows linearly with $t$, changing the convergence rate to $T(\\hat{\\phi} - 1)$ (super-consistent!) and shifting the limiting distribution of the $t$-statistic to a non-normal, left-skewed functional of Brownian motion $\\frac{\\int_0^1 W_s\\,dW_s}{\\sqrt{\\int_0^1 W_s^2\\,ds}}$! Using standard Normal critical values ($-1.96$) instead of **Dickey-Fuller** critical values (e.g. $-2.86$ with intercept) massively over-rejects a true unit root.'
    }
  ],

  'nus-qf4211': [
    {
      title: 'AMM Impermanent Loss Strikes Whether Price Goes UP or DOWN',
      nuance: 'In a constant-product AMM ($x \\cdot y = k$), if the relative price of token $X$ changes by a ratio $r = P_{\\text{new}} / P_{\\text{old}}$, arbitrageurs rebalance the pool so the LP\'s value relative to simply holding the initial tokens (HODL) is $\\text{IL}(r) = \\frac{2\\sqrt{r}}{1 + r} - 1 \\le 0$. By AM-GM, $\\text{IL}(r) < 0$ for **every** $r \\neq 1$ — a $2\\times$ price surge ($r = 2$) and a $50\\%$ crash ($r = 0.5$) both cause the exact same $-5.72\\%$ impermanent loss! Moreover, "impermanent" is a misnomer: the loss becomes **permanent** the moment you withdraw at a diverged price, and is economically equivalent to continuously selling a concave (short-Gamma) payoff funded by trading fees.'
    },
    {
      title: 'Nakamoto Consensus Has Probabilistic Finality, Never Strictly Zero Reorg Risk',
      nuance: 'Unlike BFT protocols (e.g., Tendermint/HotStuff) that provide *deterministic* finality once a $2/3+$ validator quorum signs a block, Proof-of-Work Nakamoto consensus only achieves **probabilistic** finality. Waiting $z$ confirmations (e.g. $z = 6$ on Bitcoin) drives the probability of an attacker with hash-power fraction $q < 0.5$ overtaking the canonical chain down exponentially in $z$ (roughly $(q/p)^z$), yet the probability is never mathematically $0$, and drops entirely if $q > 0.5$ ($51\\%$ attack). Takeaway: settlement security scales with confirmation depth and economic cost of hash power, not an absolute cryptographic lock.'
    },
    {
      title: 'MEV & Sandwich Attacks Exploit Ordering Even With Bug-Free Smart Contracts',
      nuance: 'A smart contract can be formally verified with zero code vulnerabilities and still bleed value to **Maximal Extractable Value (MEV)**! Because pending transactions sit publicly in the mempool and block proposers/builders freely choose transaction ordering, a searcher seeing a large AMM swap with loose slippage tolerance can **front-run** it (buying the token first to push the price up) and **back-run** it (selling right after the victim\'s trade executes at the worse price). Takeaway: blockchain security is game-theoretic and mechanism-level, not merely code-level — mitigations include tight slippage bounds, private order flow, and batch auctions.'
    }
  ],

  // =========================================================================
  // NUS COMPUTING & NUMERICAL METHODS (6 MODULES)
  // (MA2213, DSA2102, CS2040 strictly pure without QF!)
  // =========================================================================
  'nus-ma2213': [
    {
      title: 'Runge\'s Phenomenon: Higher-Degree Polynomial Interpolation Can Diverge Wildly',
      nuance: 'Intuition says interpolating a smooth function at more equispaced points should always improve accuracy. **Counterexample (Runge\'s function):** $f(x) = \\frac{1}{1 + 25x^2}$ on $[-1, 1]$ is $C^\\infty$, yet the degree-$n$ interpolating polynomial $P_n(x)$ on $n + 1$ equispaced nodes oscillates violently near $\\pm 1$, with $\\max_{x \\in [-1,1]} |f(x) - P_n(x)| \\to \\infty$ as $n \\to \\infty$! Why? The Lebesgue constant for equispaced nodes grows exponentially as $O(2^n / (n \\ln n))$. Takeaway: use **Chebyshev nodes** $x_k = \\cos\\!\\left(\\frac{2k-1}{2n}\\pi\\right)$ (clustering near endpoints, $O(\\ln n)$ Lebesgue constant) or **piecewise cubic splines**.'
    },
    {
      title: 'Catastrophic Cancellation When Subtracting Nearly Equal Floats',
      nuance: 'In IEEE-754 floating-point arithmetic, individual operations have tiny relative error ($\\le \\varepsilon_{\\text{mach}} \\approx 1.1 \\times 10^{-16}$), yet subtracting two nearly equal numbers wipes out leading significant digits and amplifies prior rounding errors massively! **Examples:** (1) Computing $1 - \\cos x$ for $x = 10^{-8}$ loses all precision; rewrite via the identity $2\\sin^2(x/2)$. (2) In the quadratic formula $\\frac{-b + \\sqrt{b^2 - 4ac}}{2a}$ when $b > 0$ and $b^2 \\gg 4ac$, compute the large root $x_1 = \\frac{-b - \\sqrt{b^2 - 4ac}}{2a}$ first, then get $x_2 = \\frac{c}{a x_1}$ to avoid cancellation.'
    },
    {
      title: 'Tiny Residual Does NOT Guarantee Tiny Solution Error When $\\kappa(A)$ Is Huge',
      nuance: 'When solving $A\\mathbf{x} = \\mathbf{b}$, checking that the residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ is $10^{-12}$ does **not** mean $\\hat{\\mathbf{x}}$ is accurate! The tight perturbation bound is $\\frac{\\|\\mathbf{x} - \\hat{\\mathbf{x}}\\|}{\\|\\mathbf{x}\\|} \\le \\kappa(A)\\,\\frac{\\|\\mathbf{r}\\|}{\\|\\mathbf{b}\\|}$, where $\\kappa(A) = \\|A\\|\\|A^{-1}\\|$. For an ill-conditioned matrix like the $12 \\times 12$ Hilbert matrix ($\\kappa(H_{12}) \\approx 10^{16}$), a residual of $10^{-12}$ can coexist with a $100\\%$ error in $\\hat{\\mathbf{x}}$! Takeaway: a small residual guarantees *backward* stability (exact solution to a nearby problem), NOT *forward* accuracy when $\\kappa(A)$ is large.'
    }
  ],

  'nus-dsa2102': [
    {
      title: 'Normal Equations $A^\\top A \\mathbf{x} = A^\\top \\mathbf{b}$ Square the Condition Number',
      nuance: 'Solving linear least squares $\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|_2$ via the normal equations $A^\\top A \\mathbf{x} = A^\\top \\mathbf{b}$ is algebraically exact, yet numerically treacherous because $\\kappa_2(A^\\top A) = \\kappa_2(A)^2$! **Counterexample (Läuchli matrix):** Let $A = \\begin{pmatrix} 1 & 1 \\\\ \\varepsilon & 0 \\\\ 0 & \\varepsilon \\end{pmatrix}$ with $\\varepsilon = 10^{-8}$. While $A$ has full rank $2$ ($\\kappa_2(A) \\approx 10^8$), in double precision $\\varepsilon^2 = 10^{-16} < \\varepsilon_{\\text{mach}}$, so $A^\\top A = \\begin{pmatrix} 1 + \\varepsilon^2 & 1 \\\\ 1 & 1 + \\varepsilon^2 \\end{pmatrix}$ rounds to the **singular** matrix $\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$! Takeaway: always use **Householder QR** or **SVD** for least squares.'
    },
    {
      title: 'Floating-Point Addition Is NOT Associative',
      nuance: 'In real arithmetic, $(a + b) + c = a + (b + c)$ always holds; in IEEE-754 floating-point arithmetic, **grouping order changes the answer**! **Counterexample:** Let $a = 1$, $b = -1$, $c = 10^{-17}$ in double precision. Then $(a + b) + c = 0 + 10^{-17} = 10^{-17}$, whereas $a + (b + c) = 1 + (-1) = 0$ because $-1 + 10^{-17}$ rounds back to $-1$! Consequently, parallel reductions across CPU/GPU threads can produce non-deterministic results depending on summation order. Takeaway: sum numbers from smallest magnitude to largest, or use **Kahan compensated summation**.'
    },
    {
      title: 'LU Without Partial Pivoting Fails Even on Well-Conditioned Invertible Matrices',
      nuance: 'Even when $A$ is invertible and perfectly well-conditioned ($\\kappa(A) \\approx 2.6$), Gaussian elimination without pivoting can fail completely or suffer catastrophic roundoff blowup. **Counterexample:** $A = \\begin{pmatrix} 10^{-16} & 1 \\\\ 1 & 1 \\end{pmatrix}$ has $\\kappa_\\infty(A) \\approx 4$, yet without pivoting the multiplier is $m_{21} = 10^{16}$, turning the $(2,2)$ entry into $1 - 10^{16} \\approx -10^{16}$ and wiping out the "$1$" completely, yielding a garbage solution! Simply swapping the two rows (**partial pivoting**) makes $|m_{21}| = 10^{-16} \\le 1$ and recovers full machine precision.'
    }
  ],

  'nus-cs2040': [
    {
      title: 'Amortized $O(1)$ Is NOT Average-Case $O(1)$',
      nuance: 'Students constantly confuse amortized analysis with average-case (probabilistic) analysis. **Average-case** $O(1)$ assumes a probability distribution over inputs (or random coin flips) and can degrade on adversarial inputs. **Amortized** $O(1)$ — such as dynamic array resizing (doubling capacity) or Union-Find with path compression + union by rank ($O(\\alpha(n))$) — makes **zero probabilistic assumptions**: it is a deterministic **worst-case** bound proving that *any* sequence of $m$ operations takes at most $O(m)$ total time, even though occasional individual operations take $O(n)$.'
    },
    {
      title: 'Dijkstra\'s Algorithm Fails on Negative Edge Weights Even Without Negative Cycles',
      nuance: 'A common misconception is that Dijkstra only breaks when there is a negative-weight *cycle*. In fact, a **single** negative edge breaks Dijkstra\'s greedy invariant ("once a vertex is popped from the min-heap, its shortest path is finalised"). **Counterexample:** Vertices $S, A, B$ with edges $S \\to A$ (weight $2$), $S \\to B$ (weight $3$), and $B \\to A$ (weight $-2$). Dijkstra pops $A$ first with distance $2$ and locks it in, missing the shorter path $S \\to B \\to A$ of total weight $1$! Takeaway: use **Bellman-Ford** ($O(VE)$) whenever negative edges exist, or **Johnson\'s reweighting** for all-pairs shortest paths.'
    },
    {
      title: 'Hash Table $O(1)$ Lookup Collapses to $O(n)$ Under Adversarial Inputs',
      nuance: 'The textbook "$O(1)$ hash table" relies on **Simple Uniform Hashing** (keys distributed independently and uniformly across buckets). With any fixed deterministic hash function (like `k % m`), an adversary can deliberately craft $n$ distinct keys that all collide into the exact same bucket (hash-flooding DoS attack!), degrading every insert and lookup to $\\Theta(n)$ and total time to $\\Theta(n^2)$! Takeaway: true worst-case expected $O(1)$ guarantees require **universal hashing** (picking the hash function randomly from a universal family at runtime) and keeping the load factor $\\alpha = n/m$ bounded.'
    }
  ],

  'nus-qf2103': [
    {
      title: 'Monte Carlo Beats the Curse of Dimensionality, Yet Converges Slowly at $O(1/\\sqrt{N})$',
      nuance: 'Deterministic quadrature / PDE grids suffer error $O(N^{-k/d})$, which collapses exponentially as dimension $d$ grows (e.g., pricing a 20-stock basket option). By the Central Limit Theorem, Monte Carlo standard error is $\\sigma / \\sqrt{N}$ — **completely independent of $d$**! The flip side is painfully slow convergence: gaining just **1 extra decimal digit** ($10\\times$ smaller error) requires **$100\\times$ more simulation paths**. Takeaway: use Monte Carlo for high-dimensional/path-dependent payoffs, and pair it with variance reduction or Quasi-Monte Carlo (Sobol sequences, $O((\\ln N)^d / N)$) to accelerate convergence.'
    },
    {
      title: 'Antithetic Variates Only Reduce Variance for Monotone Payoffs (Can HURT on Straddles!)',
      nuance: 'Pairing $Z$ with $-Z$ yields variance $\\frac{1}{2}\\text{Var}(f(Z))(1 + \\text{Corr}(f(Z), f(-Z)))$, which improves on crude Monte Carlo iff $\\text{Corr}(f(Z), f(-Z)) < 0$. This is guaranteed when $f$ is **monotone** (like a European call or put). **Counterexample:** For an at-the-money **straddle** (or symmetric butterfly) whose payoff $f(Z) \\approx |Z|$ is an *even* function of $Z$, we have $f(-Z) = f(Z)$, so $\\text{Corr}(f(Z), f(-Z)) = +1$ — antithetic variates **double** the variance per pair (wasting half your evaluations)! Takeaway: always check payoff monotonicity before blindly enabling antithetic variates.'
    },
    {
      title: 'Explicit Euler for PDEs Blows Up Unless $\\Delta t \\le \\frac{(\\Delta x)^2}{2D}$',
      nuance: 'Solving the transformed Black-Scholes heat equation $u_t = D u_{xx}$ via forward-time central-space (Explicit Euler) is easy to code, yet **conditionally unstable**: if the CFL ratio $\\lambda = \\frac{D\\,\\Delta t}{(\\Delta x)^2} > \\frac{1}{2}$, tiny floating-point rounding errors amplify exponentially at every time step into wild oscillations! Refining spatial resolution $\\Delta x$ by $10\\times$ forces you to shrink $\\Delta t$ by **$100\\times$** ($1000\\times$ total work). Takeaway: use **Implicit Euler** or **Crank-Nicolson** (unconditionally stable and second-order accurate $O(\\Delta t^2 + \\Delta x^2)$, using Rannacher smoothing near discontinuous payoffs).'
    }
  ],

  'nus-qf4102': [
    {
      title: 'Matching Today\'s Vanilla Smile Perfectly Does NOT Pin Down Exotic Option Prices',
      nuance: 'Dupire\'s **Local Volatility** model and **Stochastic Volatility** models (e.g. Heston, SABR) can both be calibrated to match *every* vanilla European call and put price today to machine precision — because vanilla prices only determine the **marginal** distributions of $S_T$ at each maturity $T$. Yet they imply completely different **forward smile dynamics** and transition densities! Consequently, they can produce wildly different prices and hedge ratios for **barrier**, **cliquet**, and **forward-start** options. Takeaway: calibrating to static vanillas is never sufficient for path-dependent exotics; you must validate the model\'s forward dynamics.'
    },
    {
      title: 'Look-Ahead Bias & Survivorship Bias Silently Inflate Backtest Sharpe Ratios',
      nuance: 'A backtest with a stellar Sharpe ratio of $3.0$ is often an artifact of subtle data leakage rather than genuine alpha. **Look-ahead bias** sneaks in via restated accounting numbers (using Q4 earnings on Dec 31 instead of the Feb filing date), full-sample z-score normalisation, or closing-price execution on a signal computed from the same close. **Survivorship bias** uses today\'s index constituents (e.g., current S&P 500 members) to backtest historically, silently erasing every bankrupt/delisted loser! Takeaway: enforce strict point-in-time databases and lag all signals by realistic execution delays.'
    },
    {
      title: 'Pathwise Differentiation Breaks on Discontinuous Payoffs (Digital / Barrier Options)',
      nuance: 'Computing Monte Carlo Greeks by naive finite differences ("bump-and-revalue") with *independent* random numbers has exploding variance $O(1/(\\varepsilon^2 N))$; using **Common Random Numbers (CRN)** fixes this for smooth payoffs, and **pathwise differentiation** (pushing $\\frac{\\partial}{\\partial S_0}$ inside $E[\\cdot]$) is unbiased and fast for Lipschitz payoffs like calls. However, for a **digital (binary) option** $\\mathbf{1}_{\\{S_T > K\\}}$, the payoff is discontinuous: its pathwise derivative is $0$ almost everywhere, giving the absurd biased estimate $\\hat{\\Delta} = 0$! Takeaway: for discontinuous payoffs, use the **Likelihood Ratio Method (LRM)** (differentiating the smooth density instead of the payoff) or payoff smoothing.'
    }
  ],

  'nus-qf4212': [
    {
      title: 'Random $k$-Fold Cross-Validation Leaks Future Information in Financial Time Series',
      nuance: 'Standard $k$-fold CV randomly shuffles observations into train and validation folds, which assumes i.i.d. data. In financial time series, overlapping return labels (e.g., 5-day forward returns) and persistent volatility regimes mean adjacent timestamps are strongly correlated: random shuffling lets the model train on $t + 1$ and predict $t$, leaking future information and producing wildly over-optimistic validation scores! Takeaway: always use chronological **walk-forward** validation, or **Purged & Embargoed $k$-Fold CV** (removing training samples whose label horizons overlap the test window, plus a post-test embargo buffer).'
    },
    {
      title: 'High Accuracy & ROC-AUC Can Hide Terrible Precision on Imbalanced Financial Data',
      nuance: 'In credit default or fraud detection where positives are rare (say $0.5\\%$ prevalence), a trivial classifier predicting "no fraud" always achieves $99.5\\%$ accuracy. Even **ROC-AUC** can look deceptively high ($0.95+$) because the False Positive Rate $\\text{FP} / (\\text{FP} + \\text{TN})$ is divided by a massive pool of true negatives $\\text{TN}$, masking a huge number of false alarms! A model with $90\\%$ recall and $1\\%$ FPR on $0.5\\%$ prevalence has **Precision** of only $\\approx 31\\%$ (more than 2 out of 3 alerts are false). Takeaway: for imbalanced risk problems, evaluate **Precision-Recall (PR-AUC)**, cost-weighted loss, and probability **calibration** (Brier score).'
    },
    {
      title: 'Shapley Values (SHAP) Explain Model Predictions, NOT Causal Effects',
      nuance: 'SHAP values provide a game-theoretically consistent additive decomposition of a trained model\'s output $f(\\mathbf{x}) = \\phi_0 + \\sum_j \\phi_j$. A widespread mistake in quantitative finance and credit risk is interpreting a large positive $\\phi_j$ as "increasing feature $x_j$ will *cause* the outcome $Y$ to increase." In reality, SHAP only reflects **correlations** exploited by the predictive model $f$ — if $x_j$ is merely a proxy for an unobserved confounder (or collinear with another variable), intervening on $x_j$ may have zero or even opposite real-world effect! Takeaway: explainability $\\neq$ causality; causal claims require randomized experiments, instrumental variables, or structural causal models.'
    }
  ]
};
