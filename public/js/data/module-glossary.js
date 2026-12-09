// Cumulative Glossary of New Symbols & Technical Terms for All 48 Modules
// Follows strict progression: H2 Math (9758) -> H2 Further Math (9649) -> H3 Math (9820) -> NUS Math/Computing -> NUS QF.
// Once a symbol or term is introduced in an earlier module, later modules omit redefining it.

export const MODULE_GLOSSARY = {
  // =========================================================================
  // STAGE 1: H2 MATHEMATICS (9758)
  // =========================================================================
  'h2-9758-func-graphs': [
    { symbol: '$D_f,\\; R_f$', meaning: '**Domain** ($D_f$, set of allowed inputs $x$) and **Range** ($R_f$, set of all actual outputs $f(x)$) of a function $f$.' },
    { symbol: '$f^{-1}$', meaning: '**Inverse function** of $f$: undoes $f$ ($f^{-1}(f(x))=x$); exists if and only if $f$ is **one-to-one**.' },
    { symbol: '$gf(x)$', meaning: '**Composite function** $g(f(x))$: apply $f$ first, then $g$; exists if and only if $R_f \\subseteq D_g$.' },
    { symbol: '$\\subseteq,\\; \\in,\\; \\mathbb{R}$', meaning: 'Subset ($A \\subseteq B$), element of ($x \\in A$), and the set of all real numbers ($\\mathbb{R}$).' },
    { symbol: 'Asymptote', meaning: 'A straight line (vertical, horizontal, or **oblique** $y = px + q$) that a curve approaches arbitrarily closely without meeting at infinity.' },
    { symbol: '$|x|$', meaning: '**Modulus (absolute value)** of $x$: distance of $x$ from $0$ ($|x| = x$ if $x \\ge 0$, $-x$ if $x < 0$).' },
    { symbol: 'Parametric curve', meaning: 'Curve defined by $(x(t), y(t))$ where both coordinates are functions of a shared **parameter** $t$.' }
  ],

  'h2-9758-seq-series': [
    { symbol: '$u_n$', meaning: 'The **$n$-th term** of a sequence (an ordered list of numbers $u_1, u_2, u_3, \\dots$).' },
    { symbol: '$S_n,\\; \\sum_{r=1}^n$', meaning: '**Partial sum** $S_n = \\sum_{r=1}^n u_r = u_1 + u_2 + \\dots + u_n$, using sigma notation ($\\sum$) for summation.' },
    { symbol: 'AP / GP', meaning: '**Arithmetic Progression** (constant common difference $d = u_{n+1} - u_n$) and **Geometric Progression** (constant common ratio $r = u_{n+1}/u_n$).' },
    { symbol: '$S_\\infty$', meaning: '**Sum to infinity** $\\lim_{n\\to\\infty} S_n$; exists (**converges**) for a GP if and only if $|r| < 1$.' },
    { symbol: 'Recurrence relation', meaning: 'Rule defining each term from previous term(s), e.g., $u_{n+1} = f(u_n)$.' }
  ],

  'h2-9758-vectors': [
    { symbol: '$\\mathbf{a},\\; \\overrightarrow{AB}$', meaning: 'A **vector** (quantity with magnitude and direction); $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ is the displacement vector from $A$ to $B$.' },
    { symbol: '$|\\mathbf{a}|,\\; \\hat{\\mathbf{a}}$', meaning: '**Magnitude (length)** of $\\mathbf{a}$ and the **unit vector** $\\hat{\\mathbf{a}} = \\mathbf{a}/|\\mathbf{a}|$ of length $1$ in the direction of $\\mathbf{a}$.' },
    { symbol: '$\\mathbf{a}\\cdot\\mathbf{b}$', meaning: '**Scalar (dot) product** $|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$; equals $0$ when two non-zero vectors are perpendicular.' },
    { symbol: '$\\mathbf{a}\\times\\mathbf{b}$', meaning: '**Vector (cross) product**: vector perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$ with magnitude $|\\mathbf{a}||\\mathbf{b}|\\sin\\theta$ (parallelogram area).' },
    { symbol: '$\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{d}$', meaning: '**Vector equation of a line** passing through point $\\mathbf{a}$ in direction $\\mathbf{d}$ with scalar parameter $\\lambda \\in \\mathbb{R}$.' },
    { symbol: '$\\mathbf{r}\\cdot\\mathbf{n} = d$', meaning: '**Scalar-product equation of a plane** with **normal vector** $\\mathbf{n}$ perpendicular to the plane.' },
    { symbol: 'Skew lines', meaning: 'Two lines in 3D that are neither parallel nor intersecting (they do not lie in any common plane).' }
  ],

  'h2-9758-complex': [
    { symbol: '$i,\\; \\mathbb{C}$', meaning: 'The **imaginary unit** $i$ satisfying $i^2 = -1$, and the set of all **complex numbers** $\\mathbb{C} = \\{x + iy : x, y \\in \\mathbb{R}\\}$.' },
    { symbol: '$\\text{Re}(z),\\; \\text{Im}(z)$', meaning: 'The **real part** $x$ and **imaginary part** $y$ of $z = x + iy$ (both $x$ and $y$ are real numbers!).' },
    { symbol: '$z^*$', meaning: '**Complex conjugate** of $z = x + iy$, defined as $z^* = x - iy$ (reflection across the real axis).' },
    { symbol: '$|z|,\\; \\arg(z)$', meaning: '**Modulus** $|z| = \\sqrt{x^2 + y^2}$ (distance from origin) and **principal argument** $\\arg(z) \\in (-\\pi, \\pi]$ (angle from positive real axis).' },
    { symbol: 'Argand diagram', meaning: '2D coordinate plane representing $z = x + iy$ as the point $(x, y)$.' }
  ],

  'h2-9758-calculus': [
    { symbol: '$f\'(x),\\; f\'\'(x),\\; \\frac{dy}{dx}$', meaning: '**First and second derivatives**: instantaneous rate of change (gradient) and concavity (rate of change of gradient).' },
    { symbol: 'Implicit / Parametric diff.', meaning: 'Differentiating equations where $y$ is not isolated (using Chain Rule $\\frac{d}{dx}g(y) = g\'(y)\\frac{dy}{dx}$) or curves $(x(t), y(t))$ via $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$.' },
    { symbol: 'Maclaurin series', meaning: 'Power-series expansion of $f(x)$ centred at $x = 0$: $\\sum_{k=0}^\\infty \\frac{f^{(k)}(0)}{k!}x^k$.' },
    { symbol: '$\\int_a^b f(x)\\,dx$', meaning: '**Definite integral**: signed area between $y = f(x)$ and the $x$-axis from $x = a$ to $x = b$.' },
    { symbol: 'ODE (Separable)', meaning: '**Ordinary Differential Equation** relating $y$ and its derivatives; **separable** if writable as $g(y)\\,dy = f(x)\\,dx$.' }
  ],

  'h2-9758-6-1-prob': [
    { symbol: '$n!$', meaning: '**Factorial** $n! = n(n-1)\\cdots 2 \\cdot 1$ (with $0! = 1$): number of ways to order $n$ distinct objects in a line.' },
    { symbol: '$^nP_r,\\; ^nC_r = \\binom{n}{r}$', meaning: '**Permutations** (ordered arrangements of $r$ from $n$) and **Combinations** (unordered selections of $r$ from $n$).' },
    { symbol: '$P(A),\\; A\',\\; \\cup,\\; \\cap$', meaning: '**Probability** of event $A$, **complement** $A\'$ (not $A$), **union** $A \\cup B$ ($A$ or $B$), and **intersection** $A \\cap B$ ($A$ and $B$).' },
    { symbol: '$P(A \\mid B)$', meaning: '**Conditional probability** of $A$ given that event $B$ has occurred: $P(A \\cap B)/P(B)$.' },
    { symbol: 'Mutually exclusive vs Independent', meaning: '**Mutually exclusive**: $P(A \\cap B) = 0$ (cannot both happen). **Independent**: $P(A \\cap B) = P(A)P(B)$ (occurrence of one does not affect the other).' }
  ],

  'h2-9758-6-2-drv-binomial': [
    { symbol: 'DRV, $p(x)$', meaning: '**Discrete Random Variable** $X$ taking countable values, with **probability mass function (PMF)** $p(x) = P(X = x)$.' },
    { symbol: '$\\mathbb{E}(X),\\; \\text{Var}(X)$', meaning: '**Expectation (mean)** $\\sum x\\,p(x)$ and **Variance** $\\mathbb{E}(X^2) - [\\mathbb{E}(X)]^2$ measuring spread.' },
    { symbol: '$B(n, p)$', meaning: '**Binomial distribution**: number of successes in $n$ independent trials, each with constant success probability $p$.' }
  ],

  'h2-9758-6-3-normal': [
    { symbol: '$N(\\mu, \\sigma^2)$', meaning: '**Normal distribution** with **mean** $\\mu$ and **variance** $\\sigma^2$ (standard deviation $\\sigma = \\sqrt{\\sigma^2}$).' },
    { symbol: '$Z \\sim N(0, 1)$', meaning: '**Standard Normal** random variable obtained by standardising $Z = \\frac{X - \\mu}{\\sigma}$.' },
    { symbol: '$\\sim$', meaning: '"Is distributed as" (e.g., $X \\sim N(\\mu, \\sigma^2)$).' }
  ],

  'h2-9758-6-4-sampling': [
    { symbol: '$\\bar{X},\\; \\bar{x}$', meaning: '**Sample mean** $\\frac{1}{n}\\sum_{i=1}^n X_i$ (as a random variable $\\bar{X}$, or a realised number $\\bar{x}$ from data).' },
    { symbol: '$s^2$', meaning: '**Unbiased estimate of population variance**: $\\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$ (divides by $n - 1$, not $n$).' },
    { symbol: 'CLT', meaning: '**Central Limit Theorem**: for sufficiently large $n$ ($n \\ge 30$), $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$ approximately regardless of population shape.' }
  ],

  'h2-9758-6-5-hyptest': [
    { symbol: '$H_0,\\; H_1$', meaning: '**Null hypothesis** ($H_0$: default/status-quo parameter claim) and **Alternative hypothesis** ($H_1$: claim being tested for).' },
    { symbol: '$\\alpha$', meaning: '**Level of significance**: threshold probability (e.g., $5\\%$) for rejecting $H_0$.' },
    { symbol: '$p$-value', meaning: 'Probability, assuming $H_0$ is true, of observing a test statistic at least as extreme as the sample result in the direction of $H_1$.' },
    { symbol: 'Critical region / value', meaning: 'Set of test-statistic values that lead to rejecting $H_0$, bounded by the **critical value**.' }
  ],

  'h2-9758-6-6-regression': [
    { symbol: '$r$', meaning: '**Product-moment correlation coefficient (PMCC)** $r \\in [-1, 1]$: measures strength and direction of a **linear** relationship.' },
    { symbol: 'Least-squares line', meaning: 'Regression line $y = a + bx$ minimising the sum of squared vertical residuals $\\sum (y_i - \\hat{y}_i)^2$.' },
    { symbol: 'Interpolation / Extrapolation', meaning: 'Predicting **within** the observed data range (interpolation) vs **outside** it (extrapolation).' }
  ],

  // =========================================================================
  // STAGE 2: H2 FURTHER MATHEMATICS (9649)
  // =========================================================================
  'fm-9649-complex-polar': [
    { symbol: '$re^{i\\theta}$', meaning: '**Exponential (polar) form** of a complex number: $r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ with $r > 0,\\; -\\pi < \\theta \\le \\pi$.' },
    { symbol: 'Locus', meaning: 'Set of all points $z$ in the Argand diagram satisfying a given equation or inequality (e.g., circle, bisector, half-line).' },
    { symbol: 'de Moivre’s Theorem', meaning: '$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ for integer $n$.' },
    { symbol: '$(r, \\theta)$', meaning: '**Polar coordinates**: distance $r \\ge 0$ from the pole (origin) and angle $\\theta$ from the initial line ($+x$-axis).' }
  ],

  'fm-9649-calc-num': [
    { symbol: 'Cylindrical shell', meaning: 'Hollow thin-walled cylinder of radius $x$, height $y$, and thickness $dx$ used to compute volume $V = 2\\pi\\int xy\\,dx$.' },
    { symbol: 'Fixed-point iteration', meaning: 'Solving $f(x)=0$ by rewriting $x = F(x)$ and iterating $x_{n+1} = F(x_n)$ (converges locally if $|F\'(\\alpha)| < 1$).' },
    { symbol: 'Newton-Raphson', meaning: 'Tangent-line root-finder $x_{n+1} = x_n - f(x_n)/f\'(x_n)$.' },
    { symbol: 'Quadrature (Trapezium / Simpson’s)', meaning: 'Numerical approximation of $\\int_a^b f(x)\\,dx$ using straight trapezoids or parabolic arcs (Simpson’s requires even $n$).' }
  ],

  'fm-9649-mvc': [
    { symbol: '$\\frac{\\partial f}{\\partial x} = f_x,\\; f_{xy}$', meaning: '**Partial derivatives**: rate of change of $z = f(x, y)$ holding the other variable constant; $f_{xy}$ differentiates w.r.t. $x$ then $y$.' },
    { symbol: '$\\nabla f$', meaning: '**Gradient vector** $(f_x, f_y)^\\top$: points in the direction of steepest ascent of $f(x, y)$.' },
    { symbol: '$D_{\\mathbf{u}} f$', meaning: '**Directional derivative** $\\nabla f \\cdot \\mathbf{u}$ (for unit vector $\\mathbf{u}$): slope of the surface in direction $\\mathbf{u}$.' },
    { symbol: 'Saddle point, $D$', meaning: 'Critical point that is a minimum along one direction and maximum along another; classified by $D = f_{xx}f_{yy} - f_{xy}^2$.' }
  ],

  'fm-9649-linalg-rec-de': [
    { symbol: '$\\det(M),\\; M^{-1},\\; M^\\top$', meaning: '**Determinant** (signed volume scaling factor), **matrix inverse** ($M^{-1}M = I$), and **transpose** (rows swapped with columns).' },
    { symbol: '$\\lambda,\\; \\mathbf{v},\\; QDQ^{-1}$', meaning: '**Eigenvalue** $\\lambda$ and **eigenvector** $\\mathbf{v} \\neq \\mathbf{0}$ satisfying $M\\mathbf{v} = \\lambda\\mathbf{v}$; **diagonalisation** $M = QDQ^{-1}$.' },
    { symbol: 'Linear space, Basis, $\\dim$', meaning: 'Vector space closed under addition & scalar multiplication; **basis** = linearly independent spanning set; **dimension** = size of a basis.' },
    { symbol: '$\\text{rank}(M),\\; \\text{Null}(M)$', meaning: '**Rank** (dimension of column/row space) and **Null space** $\\{\\mathbf{x} : M\\mathbf{x} = \\mathbf{0}\\}$.' },
    { symbol: '$y_{\\text{CF}},\\; y_{\\text{PI}},\\; I(x)$', meaning: '**Complementary Function** (homogeneous ODE solution), **Particular Integral** (forced response), and **Integrating Factor** $e^{\\int p(x)dx}$.' },
    { symbol: 'Euler / Improved Euler', meaning: 'Step-by-step numerical ODE solvers advancing $y_{n+1}$ by step size $h$ using start slope (Euler) or averaged predictor-corrector slope (Improved Euler).' }
  ],

  'fm-9649-3-1-drv': [
    { symbol: '$\\text{Po}(\\mu)$', meaning: '**Poisson distribution** with mean & variance $\\mu$: counts independent, single random events in a fixed interval.' },
    { symbol: '$\\text{Geo}(p)$', meaning: '**Geometric distribution** with parameter $p$: number of independent trials up to and including the **first success** ($k \\ge 1$, mean $1/p$).' },
    { symbol: 'Memoryless property', meaning: '$P(X > m + n \\mid X > m) = P(X > n)$: past waiting/failures do not change future probabilities.' }
  ],

  'fm-9649-3-2-crv': [
    { symbol: 'PDF $f(x)$, CDF $F(x)$', meaning: '**Probability Density Function** ($\\int f = 1$) and **Cumulative Distribution Function** $F(x) = P(X \\le x) = \\int_{-\\infty}^x f(t)\\,dt$.' },
    { symbol: '$U(a, b)$', meaning: '**Continuous Uniform distribution** on $[a, b]$ with flat density $f(x) = 1/(b - a)$.' },
    { symbol: '$\\text{Exp}(\\lambda)$', meaning: '**Exponential distribution** with rate $\\lambda$: continuous waiting time between consecutive events in a Poisson process (mean $1/\\lambda$).' }
  ],

  'fm-9649-3-3-tests-ci': [
    { symbol: '$t_\\nu$', meaning: '**Student’s $t$-distribution** with $\\nu$ **degrees of freedom (df)**: heavier-tailed bell curve used for small-sample Normal means with unknown $\\sigma^2$.' },
    { symbol: '$\\chi^2_\\nu$', meaning: '**Chi-square distribution** with $\\nu$ df, used to test goodness-of-fit and contingency-table independence via $\\sum (O_i - E_i)^2 / E_i$.' },
    { symbol: 'CI, $\\hat{p}$', meaning: '**Confidence Interval** (random interval constructed to capture an unknown parameter with confidence $1 - \\alpha$) and **sample proportion** $\\hat{p} = X/n$.' }
  ],

  'fm-9649-3-4-nonparam': [
    { symbol: 'Non-parametric test', meaning: 'Hypothesis test that does **not** assume the population follows a Normal distribution.' },
    { symbol: 'Sign test ($m_0$)', meaning: 'Tests a population **median** $m_0$ using only the signs ($+/-$) of $x_i - m_0$ (no symmetry assumption needed).' },
    { symbol: 'Wilcoxon $T = \\min(P, Q)$', meaning: '**Wilcoxon Matched-Pair Signed-Rank** test statistic comparing positive ($P$) and negative ($Q$) rank sums of symmetric paired differences.' }
  ],

  // =========================================================================
  // STAGE 3: H3 MATHEMATICS (9820)
  // =========================================================================
  'h3-9820-logic-proof': [
    { symbol: '$\\forall,\\; \\exists$', meaning: '**Universal quantifier** ("for all") and **Existential quantifier** ("there exists at least one").' },
    { symbol: '$\\implies,\\; \\iff$', meaning: '**Implication** ("if $P$, then $Q$": $P$ is sufficient, $Q$ is necessary) and **equivalence** ("if and only if").' },
    { symbol: 'Contrapositive / Contradiction', meaning: 'Proving $P \\implies Q$ via $\\neg Q \\implies \\neg P$ (**contrapositive**) or assuming $P \\land \\neg Q$ to derive a falsehood (**contradiction**).' },
    { symbol: '$\\lceil x \\rceil,\\; \\lfloor x \\rfloor$', meaning: '**Ceiling** (smallest integer $\\ge x$) and **Floor** (largest integer $\\le x$), used in the **Pigeonhole Principle**.' }
  ],

  'h3-9820-heuristics-nt': [
    { symbol: '$a \\mid b,\\; \\gcd(a, b)$', meaning: '"$a$ **divides** $b$" ($b = ka$ for some $k \\in \\mathbb{Z}$) and **greatest common divisor** of $a$ and $b$.' },
    { symbol: '$a \\equiv b \\pmod m$', meaning: '**Modular congruence**: $m \\mid (a - b)$, meaning $a$ and $b$ leave the same remainder upon division by $m$.' },
    { symbol: 'Invariant / Monovariant', meaning: 'A quantity that stays unchanged (**invariant**) or changes strictly in one direction (**monovariant**) at every step of a process.' },
    { symbol: 'Infinite descent', meaning: 'Proof technique showing a positive integer solution implies a strictly smaller positive integer solution, contradicting the Well-Ordering Principle.' }
  ],

  'h3-9820-ineq-calc': [
    { symbol: 'AM-GM / Cauchy-Schwarz', meaning: '**Arithmetic–Geometric Mean** ($\\frac{a+b}{2} \\ge \\sqrt{ab}$) and **Cauchy-Schwarz** ($(\\sum a_i^2)(\\sum b_i^2) \\ge (\\sum a_i b_i)^2$) inequalities.' },
    { symbol: 'Reduction formula', meaning: 'Recurrence linking an integral $I_n$ to a lower-order integral $I_{n-1}$ or $I_{n-2}$ (typically via integration by parts).' },
    { symbol: 'Improper integral', meaning: 'Integral with an infinite limit ($\\int_a^\\infty$) or an unbounded integrand, defined strictly as a limit.' }
  ],

  'h3-9820-comb-invest': [
    { symbol: 'Bijection', meaning: 'A one-to-one and onto correspondence between two sets $A$ and $B$, proving $|A| = |B|$ without counting directly.' },
    { symbol: 'PIE', meaning: '**Principle of Inclusion-Exclusion**: $|\\bigcup A_i| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\cdots$' },
    { symbol: 'Stars & Bars', meaning: 'Bijection counting non-negative integer solutions to $x_1 + \\dots + x_k = n$ as $\\binom{n + k - 1}{k - 1}$.' }
  ],

  // =========================================================================
  // STAGE 3.5: OLYMPIAD MATHEMATICS (SMO OPEN / IMO / PUTNAM)
  // =========================================================================
  'oly-nt': [
    { symbol: '$\\phi(n),\\; \\text{ord}_m(a)$', meaning: '**Euler’s totient** $\\phi(n)$ (count of integers in $[1,n]$ coprime to $n$) and **multiplicative order** $\\text{ord}_m(a)$ (least $k \\ge 1$ with $a^k \\equiv 1 \\pmod m$).' },
    { symbol: '$v_p(n)$ / LTE', meaning: '**$p$-adic valuation** $v_p(n)$ (highest power of prime $p$ dividing $n$) and the **Lifting the Exponent (LTE) Lemma** computing $v_p(x^n \\pm y^n)$.' },
    { symbol: '$\\left(\\frac{a}{p}\\right)$', meaning: '**Legendre symbol**: $+1$ if $a$ is a non-zero quadratic residue mod odd prime $p$, $-1$ if non-residue, $0$ if $p \\mid a$.' },
    { symbol: 'CRT', meaning: '**Chinese Remainder Theorem**: simultaneous congruences modulo pairwise coprime moduli have a unique solution modulo their product.' }
  ],

  'oly-alg': [
    { symbol: 'Cauchy’s FE', meaning: 'Additive **functional equation** $f(x + y) = f(x) + f(y)$; forces $f(x) = cx$ under continuity, monotonicity, or local boundedness.' },
    { symbol: '$\\mathbb{Z}[x]$', meaning: 'Ring of polynomials with integer coefficients; satisfies the key divisibility property $(a - b) \\mid (P(a) - P(b))$.' },
    { symbol: 'Hölder / Schur / Smoothing', meaning: 'Sharp Olympiad inequality tools: **Hölder’s** $(\\sum a_i^p)^{1/p}(\\sum b_i^q)^{1/q} \\ge \\sum a_i b_i$, **Schur’s**, and **Tangent-Line / Smoothing**.' }
  ],

  'oly-comb': [
    { symbol: '$R(s, t)$', meaning: '**Ramsey number**: minimum $N$ such that every 2-coloring of edges of $K_N$ contains a red $K_s$ or blue $K_t$ (e.g., $R(3,3) = 6$).' },
    { symbol: 'Turán / Hall’s Marriage', meaning: '**Turán’s theorem** (max edges in $K_{r+1}$-free graphs) and **Hall’s theorem** (exact condition for a perfect matching in a bipartite graph).' },
    { symbol: 'Probabilistic Method', meaning: 'Proving a combinatorial object exists by showing a random construction has strictly positive probability (or $\\mathbb{E}[X] \\ge c$).' }
  ],

  'oly-geo': [
    { symbol: 'Power of a Point / Radical Axis', meaning: 'Product $PA \\cdot PB = PO^2 - R^2$ is invariant across secants; the **radical axis** is the line of points with equal power to two circles.' },
    { symbol: 'Spiral Similarity / Homothety', meaning: 'Composition of rotation and dilation about a centre; **homothety** scales figures from a point while preserving parallel lines.' },
    { symbol: 'Inversion', meaning: 'Circle reflection mapping $P \\mapsto P\'$ on ray $OP$ with $OP \\cdot OP\' = R^2$, swapping circles through $O$ with straight lines.' }
  ],

  'oly-rare': [
    { symbol: 'Vieta Jumping', meaning: 'Descent technique on a quadratic Diophantine equation: fix one variable, treat the other as a root of a quadratic, and jump to a strictly smaller root via Vieta’s formulas.' },
    { symbol: 'Pick’s Theorem', meaning: 'Area of any simple lattice polygon equals $I + \\frac{B}{2} - 1$ ($I$ interior lattice points, $B$ boundary lattice points).' },
    { symbol: 'Nim-sum ($\\oplus$) / Strategy Stealing', meaning: 'Bitwise XOR **Nim-sum** classifying losing positions ($0$) in impartial games; **strategy stealing** proves Player 1 wins without explicitly constructing the winning strategy.' }
  ],

  'oly-smo': [
    { symbol: 'Hermite’s Identity', meaning: '$\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor nx \\rfloor$ — collapses Olympiad floor sums cleanly.' },
    { symbol: 'Telescoping product / sum', meaning: 'Rewriting $a_k$ as $f(k) - f(k+1)$ or $f(k)/f(k+1)$ so all interior terms cancel.' }
  ],

  // =========================================================================
  // STAGE 4: NUS MATHEMATICS, STATS, COMPUTING & QUANTITATIVE FINANCE
  // =========================================================================
  'nus-ma1100': [
    { symbol: '$\\neg, \\land, \\lor$', meaning: 'Logical **NOT**, **AND**, and **OR** connectives.' },
    { symbol: 'Equivalence relation / $[a]$', meaning: 'Reflexive, symmetric, transitive relation partitioning a set into disjoint **equivalence classes** $[a]$.' },
    { symbol: '$|A| = \\aleph_0$', meaning: '**Cardinality** of a set; a set is **countably infinite** ($\\aleph_0$) if it bijects with $\\mathbb{N}$, and **uncountable** otherwise (Cantor’s theorem).' }
  ],

  'nus-ma2001': [
    { symbol: 'RREF', meaning: '**Reduced Row Echelon Form** of a matrix obtained via elementary row operations (Gaussian elimination).' },
    { symbol: '$\\text{Col}(A),\\; \\text{Row}(A)$', meaning: '**Column space** (span of columns) and **Row space** (span of rows) of matrix $A$.' },
    { symbol: 'Orthogonal projection', meaning: 'Closest vector in a subspace $W$ to $\\mathbf{b}$; yields the **Least-Squares** Normal Equations $A^\\top A\\hat{\\mathbf{x}} = A^\\top \\mathbf{b}$.' }
  ],

  'nus-ma2002': [
    { symbol: '$\\epsilon$-$\\delta$ limit', meaning: 'Formal definition of $\\lim_{x\\to c} f(x) = L$: $\\forall\\epsilon>0,\\; \\exists\\delta>0$ such that $0 < |x-c| < \\delta \\implies |f(x)-L| < \\epsilon$.' },
    { symbol: 'IVT / MVT / FTC', meaning: '**Intermediate Value Theorem**, **Mean Value Theorem** ($f\'(c) = \\frac{f(b)-f(a)}{b-a}$), and **Fundamental Theorem of Calculus**.' },
    { symbol: 'Taylor remainder $R_n(x)$', meaning: 'Exact error between $f(x)$ and its degree-$n$ Taylor polynomial: $\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}$.' }
  ],

  'nus-ma2101': [
    { symbol: '$\\langle \\mathbf{u}, \\mathbf{v} \\rangle,\\; \\|\\mathbf{v}\\|$', meaning: 'Abstract **inner product** and induced **norm** $\\sqrt{\\langle \\mathbf{v}, \\mathbf{v} \\rangle}$ on a vector space.' },
    { symbol: '$A = U\\Sigma V^\\top$', meaning: '**Singular Value Decomposition (SVD)**: factors ANY $m\\times n$ matrix into orthogonal $U, V$ and non-negative **singular values** $\\sigma_i$ in $\\Sigma$.' },
    { symbol: 'Jordan Normal Form', meaning: 'Block-diagonal canonical form $PJP^{-1}$ generalising diagonalisation for defective matrices using generalised eigenvectors.' }
  ],

  'nus-ma2104': [
    { symbol: '$J_f,\\; H_f$', meaning: '**Jacobian matrix** of first partial derivatives and **Hessian matrix** of second partial derivatives.' },
    { symbol: 'Lagrange multiplier $\\lambda$', meaning: 'Scalar solving constrained extrema via $\\nabla f = \\lambda \\nabla g$.' },
    { symbol: '$\\nabla \\cdot \\mathbf{F},\\; \\nabla \\times \\mathbf{F}$', meaning: '**Divergence** (net outward flux density) and **Curl** (local rotation) of a 3D vector field $\\mathbf{F}$ (used in Green’s, Stokes’, and Divergence Theorems).' }
  ],

  'nus-ma2108': [
    { symbol: '$\\sup S,\\; \\inf S$', meaning: '**Supremum** (least upper bound) and **Infimum** (greatest lower bound) of a subset $S \\subseteq \\mathbb{R}$.' },
    { symbol: 'Cauchy sequence', meaning: 'Sequence whose terms get arbitrarily close to *each other* ($|x_m - x_n| < \\epsilon$); converges in $\\mathbb{R}$ by completeness.' },
    { symbol: 'Uniform convergence', meaning: '$\\sup_x |f_n(x) - f(x)| \\to 0$: preserves continuity and permits swapping limits with integrals (Weierstrass $M$-test).' }
  ],

  'nus-ma2116': [
    { symbol: '$(\\Omega, \\mathcal{F}, P)$', meaning: '**Probability space**: sample space $\\Omega$, event $\\sigma$-algebra $\\mathcal{F}$, and probability measure $P$.' },
    { symbol: '$M_X(t) = \\mathbb{E}[e^{tX}]$', meaning: '**Moment Generating Function (MGF)**: uniquely determines a distribution and generates moments via $M_X^{(k)}(0) = \\mathbb{E}[X^k]$.' },
    { symbol: '$\\mathbb{E}[Y \\mid X]$', meaning: '**Conditional expectation** (a random variable in $X$); satisfies the **Tower Property** $\\mathbb{E}[\\mathbb{E}[Y\\mid X]] = \\mathbb{E}[Y]$.' }
  ],

  'nus-st2132': [
    { symbol: '$L(\\theta),\\; \\hat{\\theta}_{\\text{MLE}}$', meaning: '**Likelihood function** $L(\\theta)$ and **Maximum Likelihood Estimator (MLE)** maximising $\\ln L(\\theta)$.' },
    { symbol: '$I(\\theta)$', meaning: '**Fisher Information** $-\\mathbb{E}[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)]$; sets the **Cramér-Rao Lower Bound** $\\text{Var}(\\hat{\\theta}) \\ge 1/(nI(\\theta))$.' },
    { symbol: 'Sufficient statistic / UMVUE', meaning: 'Statistic capturing all sample information about $\\theta$ (Factorisation Theorem); **UMVUE** = Uniformly Minimum Variance Unbiased Estimator.' }
  ],

  'nus-ma3209': [
    { symbol: '$(X, d),\\; B_r(x)$', meaning: '**Metric space** with distance function $d(x, y)$ and **open ball** $B_r(x) = \\{y \\in X : d(x, y) < r\\}$.' },
    { symbol: 'Compact / Connected', meaning: '**Compact**: every open cover has a finite subcover (in $\\mathbb{R}^n$, closed and bounded). **Connected**: cannot be split into two disjoint non-empty open sets.' },
    { symbol: 'Contraction mapping', meaning: 'Map $T$ with $d(Tx, Ty) \\le c\\,d(x, y)$ ($c < 1$); has a unique fixed point in any complete metric space (**Banach Fixed-Point Theorem**).' }
  ],

  'nus-ma3238': [
    { symbol: 'DTMC / $P_{ij}$ / $\\pi$', meaning: '**Discrete-Time Markov Chain** with transition matrix $P_{ij} = P(X_{n+1}=j \\mid X_n=i)$ and **stationary distribution** $\\pi P = \\pi$.' },
    { symbol: 'CTMC / Generator $Q$', meaning: '**Continuous-Time Markov Chain** governed by transition-rate **generator matrix** $Q$ (Kolmogorov equations $P\'(t) = P(t)Q$).' },
    { symbol: 'Martingale', meaning: 'Stochastic process satisfying $\\mathbb{E}[M_{n+1} \\mid \\mathcal{F}_n] = M_n$ (fair game conditional on all information $\\mathcal{F}_n$ up to time $n$).' }
  ],

  'nus-st3131': [
    { symbol: '$\\hat{\\boldsymbol{\\beta}},\\; H = X(X^\\top X)^{-1}X^\\top$', meaning: '**OLS estimator** $\\hat{\\boldsymbol{\\beta}} = (X^\\top X)^{-1}X^\\top\\mathbf{y}$ and the **Hat (projection) matrix** $H$ mapping $\\mathbf{y} \\mapsto \\hat{\\mathbf{y}}$.' },
    { symbol: '$R^2,\\; \\text{VIF}$', meaning: '**Coefficient of determination** (fraction of variance explained) and **Variance Inflation Factor** (detects multicollinearity).' },
    { symbol: 'BLUE (Gauss-Markov)', meaning: '**Best Linear Unbiased Estimator**: OLS achieves minimum variance among all linear unbiased estimators under homoscedastic uncorrelated errors.' }
  ],

  'nus-ma3270': [
    { symbol: '$D_{\\text{KL}}(P \\| Q)$', meaning: '**Kullback-Leibler (KL) divergence** $\\sum P(x)\\ln\\frac{P(x)}{Q(x)} \\ge 0$: information-theoretic asymmetry between distributions.' },
    { symbol: '$L$-smooth / $\\mu$-strongly convex', meaning: 'Curvature bounds $\\mu I \\preceq \\nabla^2 f \\preceq L I$ guaranteeing linear convergence of gradient descent at rate $(1 - \\mu/L)^t$.' },
    { symbol: 'Backpropagation / RKHS', meaning: 'Reverse-mode automatic differentiation via Chain Rule; **Reproducing Kernel Hilbert Space** enabling the kernel trick $k(x, y) = \\langle \\phi(x), \\phi(y) \\rangle$.' }
  ],

  'nus-ma2213': [
    { symbol: '$\\epsilon_{\\text{mach}},\\; \\kappa(A)$', meaning: '**Machine epsilon** ($2^{-52} \\approx 2.22\\times 10^{-16}$ in float64) and **condition number** $\\kappa(A) = \\|A\\|\\|A^{-1}\\|$ measuring sensitivity to perturbations.' },
    { symbol: '$O(h^p)$', meaning: '**Order of convergence**: error shrinks proportionally to $h^p$ as step size $h \\to 0$ (e.g., RK4 is $O(h^4)$).' },
    { symbol: 'LU / Cholesky', meaning: 'Matrix factorisations $A = LU$ and $A = LL^\\top$ (for symmetric positive-definite $A$) solving linear systems efficiently.' }
  ],

  'nus-dsa2102': [
    { symbol: 'Householder QR', meaning: 'Orthogonal factorisation $A = QR$ via reflections avoiding the $\\kappa(A)^2$ conditioning blow-up of Normal Equations.' },
    { symbol: 'Log-Sum-Exp trick', meaning: 'Computing $\\ln\\sum e^{x_i} = m + \\ln\\sum e^{x_i - m}$ ($m = \\max x_i$) to prevent IEEE-754 floating-point overflow.' },
    { symbol: 'Power iteration', meaning: 'Repeatedly multiplying $\\mathbf{v}_{k+1} = A\\mathbf{v}_k / \\|A\\mathbf{v}_k\\|$ to extract the dominant eigenvalue/eigenvector.' }
  ],

  'nus-cs2040': [
    { symbol: '$O(\\cdot),\\; \\Theta(\\cdot),\\; \\Omega(\\cdot)$', meaning: '**Asymptotic complexity bounds**: upper ($O$), tight ($\\Theta$), and lower ($\\Omega$) growth rates as input size $n \\to \\infty$.' },
    { symbol: 'AVL / Heap / UFDS', meaning: 'Self-balancing binary search tree (**AVL**), priority-queue tree (**Binary Heap**), and **Union-Find Disjoint Set** with path compression.' },
    { symbol: 'Amortised complexity', meaning: 'Average cost per operation over any worst-case sequence of $n$ operations (e.g., $O(1)$ dynamic-array resizing).' }
  ],

  'nus-qf1100': [
    { symbol: '$PV,\\; FV$', meaning: '**Present Value** (cash value today) and **Future Value** (value after compounding): $FV = PV\\,e^{+rt}$ (compounding) vs $PV = FV\\,e^{-rt}$ (discounting).' },
    { symbol: '$B,\\; y,\\; D_{\\text{Mac}},\\; D_{\\text{mod}}$', meaning: '**Bond price** $B$, **Yield to Maturity (YTM)** $y$, **Macaulay Duration** (cash-flow weighted maturity), and **Modified Duration** ($-\\frac{1}{B}\\frac{dB}{dy}$).' },
    { symbol: 'Put-Call Parity', meaning: 'Model-free no-arbitrage identity $C - P = S_0 - Ke^{-rT}$ linking European Call ($C$), Put ($P$), Spot ($S_0$), and Strike ($K$).' }
  ],

  'nus-qf2103': [
    { symbol: 'Lookahead bias', meaning: 'Backtesting bug where a trading signal accidentally uses future prices/data unavailable at decision time.' },
    { symbol: 'Vectorisation', meaning: 'Replacing Python loops with contiguous NumPy/C array operations for $50\\text{–}200\\times$ numerical speedups.' },
    { symbol: 'GMVP', meaning: '**Global Minimum Variance Portfolio**: portfolio weights $\\mathbf{w}^* \\propto \\Sigma^{-1}\\mathbf{1}$ minimising total portfolio variance $\\mathbf{w}^\\top\\Sigma\\mathbf{w}$.' }
  ],

  'nus-qf2104': [
    { symbol: '$\\text{Sharpe Ratio (SR)}$', meaning: 'Excess return per unit of volatility: $(\\mu_p - r_f)/\\sigma_p$; maximised by the **Tangency Portfolio**.' },
    { symbol: '$\\mathbb{Q}$ (Risk-neutral measure)', meaning: 'Pricing probability measure under which discounted asset prices are martingales (binomial $q = \\frac{e^{r\\Delta t} - d}{u - d}$).' },
    { symbol: 'Kelly fraction $f^*$', meaning: 'Optimal bet/leverage fraction maximising long-run expected logarithmic wealth growth ($f^* = \\frac{pb-q}{b}$ or $\\frac{\\mu - r_f}{\\sigma^2}$).' }
  ],

  'nus-qf3101': [
    { symbol: '$\\text{VaR}_\\alpha,\\; \\text{ES}_\\alpha$', meaning: '**Value-at-Risk** (loss quantile at confidence $\\alpha$) and **Expected Shortfall / CVaR** (average loss *beyond* VaR; coherent risk measure).' },
    { symbol: 'IRS / $h^*$', meaning: '**Interest Rate Swap** (exchanging fixed vs floating cash flows) and **minimum-variance hedge ratio** $h^* = \\rho\\frac{\\sigma_S}{\\sigma_F}$.' },
    { symbol: 'LOB / Microprice', meaning: '**Limit Order Book** of resting bids/asks; **microprice** $I P_a + (1-I)P_b$ weights best quotes by volume imbalance $I$.' }
  ],

  'nus-qf3103': [
    { symbol: '$W_t,\\; dW_t,\\; (dW_t)^2 = dt$', meaning: '**Standard Brownian Motion (Wiener process)** with independent Gaussian increments $W_t - W_s \\sim N(0, t-s)$ and non-zero quadratic variation $(dW_t)^2 = dt$.' },
    { symbol: 'Itô’s Lemma', meaning: 'Stochastic chain rule adding the $\\frac{1}{2}f_{xx}(dX_t)^2$ convexity term to $df(t, X_t)$.' },
    { symbol: 'Girsanov / Numeraire', meaning: '**Girsanov’s Theorem** shifts drift under a measure change $\\mathbb{P} \\to \\mathbb{Q}$; a **numeraire** is the positive reference asset used to price all other assets.' }
  ],

  'nus-qf4102': [
    { symbol: 'FDM / CFL condition', meaning: '**Finite Difference Method** (solving PDEs on a $(S, t)$ grid); **Courant-Friedrichs-Lewy** stability constraint $\\Delta t \\le (\\Delta x)^2/\\sigma^2$ for explicit schemes.' },
    { symbol: 'Euler-Maruyama / Milstein', meaning: 'Discrete-time SDE simulation schemes (Milstein adds the $\\frac{1}{2}\\sigma\\sigma\'((dW)^2 - dt)$ strong-order-$1.0$ correction).' },
    { symbol: 'Control / Antithetic variate', meaning: 'Monte Carlo variance-reduction techniques using correlated known-mean payoffs ($1 - \\rho^2$ variance factor) or negated draws $(Z, -Z)$.' }
  ],

  'nus-qf4103': [
    { symbol: '$\\Phi(d_1),\\; \\Phi(d_2)$', meaning: 'Standard Normal CDF evaluated at Black-Scholes $d_{1,2} = \\frac{\\ln(S/K) + (r \\pm \\frac{1}{2}\\sigma^2)\\tau}{\\sigma\\sqrt{\\tau}}$.' },
    { symbol: '$\\Delta,\\; \\Gamma,\\; \\mathcal{V},\\; \\Theta,\\; \\rho$', meaning: '**Option Greeks**: sensitivities to spot ($\\Delta = \\partial V/\\partial S$), curvature ($\\Gamma = \\partial^2 V/\\partial S^2$), vol ($\\mathcal{V}$), time decay ($\\Theta$), and rate ($\\rho$).' },
    { symbol: 'Implied vol / Smile / SABR', meaning: 'Volatility $\\sigma_{\\text{imp}}$ matching market option prices; its strike dependence forms the **volatility smile/skew** (modelled by local/stochastic vol like Heston & SABR).' }
  ],

  'nus-qf4205': [
    { symbol: '$\\text{AR}(p),\\; \\text{MA}(q),\\; \\text{ARIMA}$', meaning: '**Autoregressive** / **Moving Average** / **Integrated** time-series models; **weak stationarity** requires constant mean & lag-dependent autocovariance.' },
    { symbol: '$\\text{GARCH}(1, 1)$', meaning: '**Generalised Autoregressive Conditional Heteroscedasticity**: models volatility clustering $\\sigma_t^2 = \\omega + \\alpha r_{t-1}^2 + \\beta\\sigma_{t-1}^2$ ($\\alpha + \\beta < 1$).' },
    { symbol: 'Cointegration / OU half-life', meaning: 'Non-stationary assets whose linear combination is stationary (Engle-Granger / Johansen), mean-reverting with **Ornstein-Uhlenbeck half-life** $\\ln 2 / \\theta$.' }
  ],

  'nus-qf4211': [
    { symbol: 'UTXO / Merkle tree / PoW', meaning: '**Unspent Transaction Output** ledger, cryptographic hash tree (**Merkle tree**), and **Proof-of-Work** consensus.' },
    { symbol: 'AMM ($xy = k$) / IL', meaning: '**Automated Market Maker** constant-product liquidity pool ($xy = k$) and **Impermanent Loss** $\\frac{2\\sqrt{r}}{1+r} - 1$ vs holding.' },
    { symbol: 'MEV', meaning: '**Maximal Extractable Value**: profit captured by reordering, inserting (sandwiching), or censoring transactions within a block.' }
  ],

  'nus-qf4212': [
    { symbol: 'Triple-Barrier / Meta-labeling', meaning: 'Path-dependent trade labeling (profit-take, stop-loss, vertical time stop) and secondary ML sizing of primary trade signals.' },
    { symbol: 'Purged & Embargoed CV', meaning: 'Time-series cross-validation removing overlapping label windows (**purging**) and post-test buffers (**embargoing**) to prevent leakage.' },
    { symbol: 'WoE / IV / DSR', meaning: '**Weight of Evidence** & **Information Value** (credit scoring feature power), and **Deflated Sharpe Ratio** (correcting backtest overfitting for multiple trials).' }
  ]
};
