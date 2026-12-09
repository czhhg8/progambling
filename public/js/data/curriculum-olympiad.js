// Olympiad Mathematics Track (6 Modules, 3 Proof-Craft Sections Each — 18 Inline Worked Derivations)
// Bridges H3 Mathematics to SMO Senior/Open, USAMO, Putnam, and IMO problem-solving craft.

export const OLYMPIAD_MODULES = [
  // =========================================================================
  // OLY-1: OLYMPIAD NUMBER THEORY
  // =========================================================================
  {
    id: 'oly-nt',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · Number Theory',
    requirementSlot: 'SMO Open / IMO · Number Theory',
    code: 'OLY-1',
    title: 'Olympiad Number Theory',
    subtitle: 'Bézout, CRT, Multiplicative Order, $p$-adic Valuation $v_p(n)$, LTE Lemma & Quadratic Residues',
    difficulty: 'Olympiad',
    readMinutes: 45,
    prerequisites: ['H3 Math (9820) Proof & Congruence'],
    summary:
      'Formal Olympiad number theory toolkit: divisibility, Bézout’s Identity, CRT, Fermat/Euler/Wilson, multiplicative order $\\operatorname{ord}_m(a)$, $p$-adic valuations with Lifting the Exponent (LTE), and Quadratic Reciprocity.',
    sections: [
      {
        heading: '1. Divisibility, Bézout, CRT, Fermat/Euler/Wilson & Multiplicative Order',
        body: `Master the structural backbone of modular arithmetic before touching exponents:
- **Bézout & Euclid**: $\\gcd(a, b) = ax + by$ for some $x, y \\in \\mathbb{Z}$; if $a \\mid bc$ and $\\gcd(a, b) = 1$, then $a \\mid c$.
- **Chinese Remainder Theorem (CRT)**: For pairwise coprime moduli $m_1, \\dots, m_k$, the system $x \\equiv a_i \\pmod{m_i}$ has a **unique** solution modulo $M = m_1 \\cdots m_k$.
- **Fermat, Euler & Wilson**: For prime $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod p$ and $(p-1)! \\equiv -1 \\pmod p$. In general, for $\\gcd(a, m) = 1$, $a^{\\varphi(m)} \\equiv 1 \\pmod m$.
- **Multiplicative Order $\\operatorname{ord}_m(a)$**: The least integer $d \\ge 1$ such that $a^d \\equiv 1 \\pmod m$. Its killer property:
$$a^k \\equiv 1 \\pmod m \\iff \\operatorname{ord}_m(a) \\mid k$$
In particular, $\\operatorname{ord}_p(a) \\mid (p - 1)$. Pairing this with the **smallest prime divisor** of $n$ destroys exponential divisibility problems.`,
        example: {
          title: 'Smallest-Prime Order Attack: Proving $n \\nmid (2^n - 1)$ for All $n > 1$',
          problem: 'Prove that no integer $n > 1$ divides $2^n - 1$.',
          solution: `Assume for contradiction that $n > 1$ divides $2^n - 1$. Since $2^n - 1$ is odd, $n$ is odd. Let $p$ be the **smallest prime divisor** of $n$. Then $2^n \\equiv 1 \\pmod p$, so $d = \\operatorname{ord}_p(2)$ divides $n$. By Fermat’s Little Theorem, $2^{p-1} \\equiv 1 \\pmod p$, so $d$ also divides $p - 1$. Thus $d \\mid \\gcd(n, p - 1)$. Because $p$ is the smallest prime factor of $n$, every prime factor of $n$ is $\\ge p > p - 1$, forcing $\\gcd(n, p - 1) = 1$. Hence $d = 1$, which implies $2^1 \\equiv 1 \\pmod p \\implies p \\mid 1$, a contradiction.`
        }
      },
      {
        heading: '2. $p$-adic Valuation $v_p(n)$, Legendre’s Formula & Lifting the Exponent (LTE)',
        body: `For a prime $p$ and nonzero integer $n$, the **$p$-adic valuation** $v_p(n)$ is the largest $e \\ge 0$ such that $p^e \\mid n$:
- **Valuation Rules**: $v_p(ab) = v_p(a) + v_p(b)$, and $v_p(a + b) \\ge \\min(v_p(a), v_p(b))$ with **equality** whenever $v_p(a) \\neq v_p(b)$.
- **Legendre’s Formula**: $v_p(n!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\frac{n - s_p(n)}{p - 1}$, where $s_p(n)$ is the sum of base-$p$ digits of $n$.
- **Lifting the Exponent (LTE) Lemma**: Let $p$ be an **odd prime** with $p \\mid (x - y)$ and $p \\nmid x, y$. Then for every $n \\in \\mathbb{Z}^+$:
$$v_p(x^n - y^n) = v_p(x - y) + v_p(n)$$
If instead $p \\mid (x + y)$, $p \\nmid x, y$, and **$n$ is odd**, then $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$.
- **The $p = 2$ Special Case**: For odd $x, y$: if $4 \\mid (x - y)$, then $v_2(x^n - y^n) = v_2(x - y) + v_2(n)$. If only $2 \\mid (x - y)$ and **$n$ is even**, then $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$.`,
        example: {
          title: 'Exact Prime-Power Divisibility via LTE ($p = 3$ and $p = 2$)',
          problem: 'Compute the exact valuations (a) $v_3(7^{108} - 1)$ and (b) $v_2(5^{24} - 1)$.',
          solution: `(a) Here $p = 3$ is odd, $3 \\mid (7 - 1) = 6$, and $3 \\nmid 7, 1$. By LTE, $v_3(7^{108} - 1) = v_3(7 - 1) + v_3(108)$. Since $6 = 2 \\cdot 3$ and $108 = 4 \\cdot 3^3$, we obtain $v_3(7^{108} - 1) = 1 + 3 = 4$. (b) Here $p = 2$, $5$ and $1$ are odd, and $4 \\mid (5 - 1) = 4$. Thus the $4 \\mid (x - y)$ form of LTE applies directly: $v_2(5^{24} - 1) = v_2(4) + v_2(24) = 2 + 3 = 5$ (equivalently via the even-$n$ formula: $v_2(4) + v_2(6) + v_2(24) - 1 = 2 + 1 + 3 - 1 = 5$).`
        }
      },
      {
        heading: '3. Quadratic Residues, Legendre Symbol & Quadratic Reciprocity',
        body: `For an odd prime $p$ and integer $a$ with $p \\nmid a$, the **Legendre symbol** $\\left(\\frac{a}{p}\\right)$ is $+1$ if $x^2 \\equiv a \\pmod p$ has a solution (a quadratic residue) and $-1$ otherwise:
- **Euler’s Criterion & Multiplicativity**: $\\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod p$, and $\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$.
- **First Supplement**: $\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}$, so $-1$ is a square mod $p$ iff $p \\equiv 1 \\pmod 4$. Crucial Olympiad corollary: if $p \\equiv 3 \\pmod 4$ and $p \\mid (a^2 + b^2)$, then $p \\mid a$ and $p \\mid b$!
- **Second Supplement**: $\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8} = +1 \\iff p \\equiv \\pm 1 \\pmod 8$.
- **Law of Quadratic Reciprocity**: For distinct odd primes $p, q$,
$$\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}$$`,
        example: {
          title: 'Killing $y^2 = x^3 + 7$ via a Prime Factor $p \\equiv 3 \\pmod 4$',
          problem: 'Prove that the Diophantine equation $y^2 = x^3 + 7$ has no integer solutions $(x, y)$.',
          solution: `Suppose $x, y \\in \\mathbb{Z}$ satisfy $y^2 = x^3 + 7$. If $x$ were even, then $y^2 \\equiv 7 \\equiv 3 \\pmod 4$, impossible since squares are $0$ or $1 \\pmod 4$. Thus $x$ is odd. Add $1$ to both sides and factor:
$$y^2 + 1 = x^3 + 8 = (x + 2)(x^2 - 2x + 4)$$
Notice $x^2 - 2x + 4 = (x - 1)^2 + 3 > 0$. Since $x$ is odd, $x - 1$ is even, so $(x - 1)^2 \\equiv 0 \\pmod 4$ and hence $x^2 - 2x + 4 \\equiv 3 \\pmod 4$. Every positive integer $\\equiv 3 \\pmod 4$ must have at least one prime factor $p \\equiv 3 \\pmod 4$. Then $p \\mid (y^2 + 1)$, giving $y^2 \\equiv -1 \\pmod p$ — contradicting $\\left(\\frac{-1}{p}\\right) = -1$ for $p \\equiv 3 \\pmod 4$. Hence no integer solutions exist.`
        }
      }
    ],
    pitfalls: [
      'Applying odd-prime LTE to $p = 2$ when only $2 \\mid (x - y)$ (forgetting the $v_2(x + y) - 1$ term or checking whether $n$ is even), or applying LTE without checking $p \\mid (x - y)$ and $p \\nmid x, y$!',
      'Using Quadratic Reciprocity on composite numbers as if they were primes (factor the numerator first, or use the Jacobi symbol carefully while remembering $\\left(\\frac{a}{n}\\right) = +1$ does NOT guarantee $a$ is a square mod composite $n$).'
    ]
  },

  // =========================================================================
  // OLY-2: FUNCTIONAL EQUATIONS, POLYNOMIALS & SHARP INEQUALITIES
  // =========================================================================
  {
    id: 'oly-alg',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · Algebra',
    requirementSlot: 'SMO Open / IMO · Algebra',
    code: 'OLY-2',
    title: 'Functional Equations, Polynomials & Sharp Inequalities',
    subtitle: 'Cauchy FE, Injectivity/Involutions, Integer Polynomials, Roots-of-Unity Filter, Hölder, Schur & Tangent Line',
    difficulty: 'Olympiad',
    readMinutes: 50,
    prerequisites: ['H3 Math (9820) Inequalities & Calculus'],
    summary:
      'High-powered Olympiad algebra: solving functional equations rigorously without hidden regularity assumptions, exploiting integer/complex polynomial structure, and proving sharp symmetric inequalities via Rearrangement, Chebyshev, Hölder, Schur, and Tangent-Line bounds.',
    sections: [
      {
        heading: '1. Functional Equations: Cauchy FE, Injectivity, Surjectivity & Involutions',
        body: `Treat a functional equation $P(x, y)$ as a deduction machine — never assume continuity or differentiability unless given!
- **Core Moves**: Test $x = 0$, $y = 0$, $x = y$, $y = -x$; isolate a bare variable $y$ on one side to prove **surjectivity** or **injectivity** ($f(a) = f(b) \\implies a = b$, allowing you to cancel an outer $f$); look for **involutions** $f(f(x)) = x$ to swap $y \\mapsto f(z)$.
- **Cauchy’s Functional Equation**: $f(x + y) = f(x) + f(y)$ implies $f(qx) = q f(x)$ for all $q \\in \\mathbb{Q}$. Over $\\mathbb{R}$, it forces $f(x) = cx$ ONLY when paired with a regularity condition: **continuity at one point**, **monotonicity** ($f(x) \\ge 0$ for $x \\ge 0$), or **boundedness** on any interval.
- **Final Verification**: Always plug every candidate solution back into the original equation (and check for sneaky constant or sign-flipped solutions like $f(x) = 0$ or $f(x) = -x$)!`,
        example: {
          title: 'Bijectivity + Monotone Cauchy Collapse: $f(x^2 + f(y)) = f(x)^2 + y$',
          problem: 'Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that $f(x^2 + f(y)) = f(x)^2 + y$ for all $x, y \\in \\mathbb{R}$.',
          solution: `Setting $x = 0$ gives $f(f(y)) = f(0)^2 + y$. Because the RHS takes every real value and is strictly increasing in $y$, $f$ is both **surjective** and **injective** (bijective). Pick $y_0$ with $f(y_0) = 0$; substituting $y = y_0$ yields $f(x^2) = f(x)^2 + y_0$. Comparing $x$ and $-x$ gives $f(x)^2 = f(-x)^2$, so for $x \\neq 0$, injectivity forces $f(-x) = -f(x)$ ($f$ is odd, hence $f(0) = 0$). Now $f(f(y)) = y$ and $f(x^2) = f(x)^2 \\ge 0$ (so $f(u) \\ge 0$ for all $u \\ge 0$). Substituting $y = f(z)$ into the original equation gives $f(x^2 + z) = f(x^2) + f(z)$, i.e., $f(u + z) = f(u) + f(z)$ for all $u \\ge 0, z \\in \\mathbb{R}$. By oddness this extends to all $u, z \\in \\mathbb{R}$. Since $f$ is additive and $f(u) \\ge 0$ for $u \\ge 0$, $f$ is non-decreasing, so $f(x) = kx$. Plugging into $f(x^2) = f(x)^2$ gives $k \\in \\{0, 1\\}$; bijectivity forces $k = 1$, so $f(x) = x$ is the unique solution.`
        }
      },
      {
        heading: '2. Integer & Complex Polynomials: Divisibility, Vieta & Roots-of-Unity Filter',
        body: `Polynomials carry rigid arithmetic and algebraic constraints:
- **Integer Polynomial Lemma**: For any $P(x) \\in \\mathbb{Z}[x]$ and distinct integers $a, b$,
$$(a - b) \\mid \\big(P(a) - P(b)\\big)$$
Instant weapon for bounding values, killing impossible integer outputs, and solving $P(x) = \\pm 1$ equations!
- **Vieta’s Formulas & Factor Theorem**: Relate elementary symmetric sums $e_k$ of roots to coefficients; if $P(x) = Q(x)$ at more than $\\max(\\deg P, \\deg Q)$ points, then $P \\equiv Q$ identically.
- **Roots-of-Unity Filter**: Let $\\omega = e^{2\\pi i / m}$ be a primitive $m$-th root of unity. Since $\\frac{1}{m}\\sum_{j=0}^{m-1} \\omega^{jn}$ equals $1$ if $m \\mid n$ and $0$ otherwise, for any polynomial $P(x) = \\sum_{n \\ge 0} a_n x^n$:
$$\\sum_{m \\mid n} a_n = \\frac{1}{m}\\sum_{j=0}^{m-1} P(\\omega^j)$$`,
        example: {
          title: 'Extracting Every Third Binomial Coefficient via the Roots-of-Unity Filter',
          problem: 'Evaluate the exact sum $S = \\binom{12}{0} + \\binom{12}{3} + \\binom{12}{6} + \\binom{12}{9} + \\binom{12}{12}$.',
          solution: `Apply the $m = 3$ Roots-of-Unity Filter to $P(x) = (1 + x)^{12} = \\sum_{n=0}^{12} \\binom{12}{n} x^n$, with $\\omega = e^{2\\pi i / 3}$ satisfying $1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$:
$$S = \\frac{1}{3}\\Big((1 + 1)^{12} + (1 + \\omega)^{12} + (1 + \\omega^2)^{12}\\Big)$$
Using $1 + \\omega = -\\omega^2$ and $1 + \\omega^2 = -\\omega$, we have $(1 + \\omega)^{12} = (-\\omega^2)^{12} = \\omega^{24} = 1$ and $(1 + \\omega^2)^{12} = (-\\omega)^{12} = \\omega^{12} = 1$. Therefore $S = \\frac{2^{12} + 1 + 1}{3} = \\frac{4096 + 2}{3} = \\frac{4098}{3} = 1366$.`
        }
      },
      {
        heading: '3. Sharp Inequalities: Rearrangement, Chebyshev, Hölder, Schur & Tangent Line',
        body: `Move beyond raw AM-GM and Cauchy-Schwarz with five Olympiad power tools:
- **Rearrangement & Chebyshev**: For $a_1 \\le \\dots \\le a_n$ and $b_1 \\le \\dots \\le b_n$, $\\sum a_i b_i \\ge \\sum a_i b_{\\sigma(i)} \\ge \\sum a_i b_{n+1-i}$, and $\\frac{1}{n}\\sum a_i b_i \\ge \\left(\\frac{1}{n}\\sum a_i\\right)\\left(\\frac{1}{n}\\sum b_i\\right)$ (reversed if oppositely sorted).
- **Hölder’s Inequality**: For positive reals, $\\left(\\sum a_i^3\\right)\\left(\\sum b_i^3\\right)\\left(\\sum c_i^3\\right) \\ge \\left(\\sum a_i b_i c_i\\right)^3$ (and generally $\\prod_j (\\sum_i x_{ij}^{p_j})^{1/p_j} \\ge \\sum_i \\prod_j x_{ij}$ with $\\sum 1/p_j = 1$).
- **Schur’s Inequality**: For $a, b, c \\ge 0$ and $r > 0$, $\\sum_{\\text{cyc}} a^r(a - b)(a - c) \\ge 0$. At $r = 1$: $a^3 + b^3 + c^3 + 3abc \\ge a^2 b + ab^2 + b^2 c + bc^2 + c^2 a + ca^2$.
- **Tangent-Line Trick & Smoothing**: To prove $\\sum f(x_i) \\le n f(x_0)$ under $\\sum x_i = n x_0$, bound each term globally by the tangent line at the equality point $x_0$: $f(x) \\le f(x_0) + f'(x_0)(x - x_0)$!`,
        example: {
          title: 'Tangent-Line Bound on a Fixed-Sum Symmetric Inequality',
          problem: 'Let $a, b, c > 0$ satisfy $a + b + c = 3$. Prove that $\\frac{a}{a^2 + 3} + \\frac{b}{b^2 + 3} + \\frac{c}{c^2 + 3} \\le \\frac{3}{4}$.',
          solution: `Equality occurs at $a = b = c = 1$. Let $f(x) = \\frac{x}{x^2 + 3}$; then $f(1) = \\frac{1}{4}$ and $f'(x) = \\frac{3 - x^2}{(x^2 + 3)^2}$, so $f'(1) = \\frac{1}{8}$. The tangent line at $x = 1$ is $L(x) = \\frac{1}{4} + \\frac{1}{8}(x - 1) = \\frac{x + 1}{8}$. We check the global sign of $L(x) - f(x)$:
$$\\frac{x + 1}{8} - \\frac{x}{x^2 + 3} = \\frac{(x + 1)(x^2 + 3) - 8x}{8(x^2 + 3)} = \\frac{x^3 + x^2 - 5x + 3}{8(x^2 + 3)} = \\frac{(x - 1)^2(x + 3)}{8(x^2 + 3)} \\ge 0$$
for all $x > 0$! Summing over $x \\in \\{a, b, c\\}$ gives $\\sum \\frac{a}{a^2 + 3} \\le \\frac{(a + b + c) + 3}{8} = \\frac{6}{8} = \\frac{3}{4}$, with equality iff $a = b = c = 1$.`
        }
      }
    ],
    pitfalls: [
      'Concluding $f(x) = cx$ directly from $f(x + y) = f(x) + f(y)$ over $\\mathbb{R}$ without proving monotonicity, continuity, or boundedness — non-linear Hamel-basis solutions exist!',
      'Using the Tangent-Line Trick without verifying the inequality $f(x) \\le L(x)$ globally on the full domain (concavity near $x_0$ alone is NOT sufficient if $f$ inflects elsewhere!).'
    ]
  },

  // =========================================================================
  // OLY-3: COMBINATORICS, GRAPH THEORY & EXTREMAL METHODS
  // =========================================================================
  {
    id: 'oly-comb',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · Combinatorics',
    requirementSlot: 'SMO Open / IMO · Combinatorics',
    code: 'OLY-3',
    title: 'Combinatorics, Graph Theory & Extremal Methods',
    subtitle: 'Double Counting, Extremal Principle, Invariants, Mantel/Turán, Ramsey, Hall, Euler & Probabilistic Method',
    difficulty: 'Olympiad',
    readMinutes: 45,
    prerequisites: ['H3 Math (9820) Bijection & PIE'],
    summary:
      'Olympiad combinatorics and discrete structures: double counting, extremal configurations, invariants and colorings, core graph theory theorems (Handshaking, Mantel/Turán, Ramsey, Hall, Euler), generating functions, and the Probabilistic Method.',
    sections: [
      {
        heading: '1. Double Counting, Extremal Principle, Invariants & Colorings',
        body: `When direct counting fails, change perspective:
- **Double Counting**: Count the same set of ordered pairs $(x, y) \\in S$ in two ways (rows vs. columns of an incidence matrix) to produce identities or tight inequalities.
- **Extremal Principle**: Among all finite configurations, pick one **maximizing or minimizing** a carefully chosen quantity (shortest total length, largest degree, smallest counterexample). Any local improvement contradicts extremality!
- **Invariants, Monovariants & Colorings**: To prove a target state is **unreachable**, find a quantity preserved by every move (parity, sum mod $m$, chessboard/modular coloring). To prove a process **terminates**, exhibit a bounded **monovariant** that strictly decreases at every step.`,
        example: {
          title: 'Extremal Principle: Non-Intersecting Red–Blue Matching in the Plane',
          problem: 'Given $n$ red points and $n$ blue points in the plane with no three collinear, prove that they can be paired into $n$ disjoint red–blue line segments with no two segments intersecting.',
          solution: `There are $n!$ ways to pair the $n$ red points with the $n$ blue points. Since $n!$ is finite, choose a pairing $\\{(R_i, B_i)\\}_{i=1}^n$ that **minimizes the total Euclidean length** $L = \\sum_{i=1}^n |R_i B_i|$. Suppose for contradiction that two segments $R_1 B_1$ and $R_2 B_2$ intersect at an interior point $X$. Replacing them with $R_1 B_2$ and $R_2 B_1$ yields a new valid pairing. Since no three points are collinear, the strict Triangle Inequality on $\\triangle R_1 X B_2$ and $\\triangle R_2 X B_1$ gives:
$$|R_1 B_2| + |R_2 B_1| < (|R_1 X| + |X B_2|) + (|R_2 X| + |X B_1|) = |R_1 B_1| + |R_2 B_2|$$
This strictly decreases $L$, contradicting minimality. Hence the minimal-length pairing has no intersecting segments.`
        }
      },
      {
        heading: '2. Graph Theory: Handshaking, Mantel/Turán, Ramsey, Hall & Euler',
        body: `Encode pairwise relations as vertices $V$ and edges $E$:
- **Handshaking Lemma**: $\\sum_{v \\in V} \\deg(v) = 2|E|$, so the number of odd-degree vertices is always even.
- **Mantel & Turán**: A triangle-free graph on $n$ vertices has at most $\\lfloor n^2/4 \\rfloor$ edges (equality for $K_{\\lfloor n/2 \\rfloor, \\lceil n/2 \\rceil}$). More generally, a $K_{r+1}$-free graph has at most $\\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}$ edges (Turán graph $T(n, r)$).
- **Ramsey Theory**: $R(s, t)$ is the least $n$ such that any red/blue edge-coloring of $K_n$ contains a red $K_s$ or blue $K_t$; famously $R(3, 3) = 6$ and $R(s, t) \\le \\binom{s + t - 2}{s - 1}$.
- **Hall’s Marriage Theorem**: A bipartite graph $(X, Y)$ has a matching saturating $X$ iff $|N(S)| \\ge |S|$ for every subset $S \\subseteq X$.
- **Euler’s Formula**: Every connected planar graph satisfies $V - E + F = 2$, implying $E \\le 3V - 6$ for simple planar graphs ($V \\ge 3$), so $K_5$ and $K_{3,3}$ are non-planar.`,
        example: {
          title: 'Proving the Exact Ramsey Number $R(3, 3) = 6$',
          problem: 'Prove that in any red/blue coloring of the edges of $K_6$, there is a monochromatic triangle, whereas $K_5$ admits a coloring with none.',
          solution: `**Upper bound ($R(3, 3) \\le 6$)**: Fix any vertex $v$ of $K_6$. It has $5$ incident edges colored red or blue; by Pigeonhole, at least $\\lceil 5/2 \\rceil = 3$ share a color (WLOG red), connecting $v$ to $u_1, u_2, u_3$. If any edge among $\\{u_1, u_2, u_3\\}$ is red, say $u_1 u_2$, then $\\triangle v u_1 u_2$ is a red triangle. Otherwise all three edges $u_1 u_2, u_2 u_3, u_3 u_1$ are blue, forming a blue triangle. **Lower bound ($R(3, 3) > 5$)**: On $K_5$, color the outer $5$-cycle red and the inner $5$-star blue; neither monochromatic subgraph contains a $3$-cycle. Thus $R(3, 3) = 6$.`
        }
      },
      {
        heading: '3. Generating Functions & The Probabilistic Method',
        body: `Two modern engines for existence and enumeration:
- **Ordinary Generating Functions (OGFs)**: Encode a sequence $(a_n)$ as $A(x) = \\sum_{n \\ge 0} a_n x^n$. Multiplying OGFs performs discrete convolution (counting combined choices), with fundamental expansions $\\frac{1}{1 - x} = \\sum x^n$ and $\\frac{1}{(1 - x)^k} = \\sum \\binom{n + k - 1}{k - 1} x^n$.
- **Probabilistic Method (First Moment / Linearity of Expectation)**: To prove a combinatorial object with property $X \\ge c$ **exists**, put a probability distribution on all objects and compute $\\mathbb{E}[X]$! By **Linearity of Expectation**,
$$\\mathbb{E}\\!\\left[\\sum_{i=1}^m X_i\\right] = \\sum_{i=1}^m \\mathbb{E}[X_i]$$
requiring **ZERO independence** among the indicator variables $X_i$. If $\\mathbb{E}[X] \\ge c$, at least one outcome must satisfy $X \\ge c$!`,
        example: {
          title: 'Probabilistic Method: Every Graph Contains a Large Bipartite Cut',
          problem: 'Prove that every graph $G = (V, E)$ contains a bipartite subgraph with at least $|E|/2$ edges.',
          solution: `Independently place each vertex $v \\in V$ into set $A$ or $B$ with probability $1/2$ each, and keep only the edges between $A$ and $B$ (which form a bipartite subgraph). For each edge $e = uv \\in E$, define the indicator $X_e = 1$ if $u$ and $v$ land in different sets, and $0$ otherwise. Clearly $\\mathbb{E}[X_e] = P(u, v \\text{ separated}) = \\frac{1}{2}$. By **linearity of expectation** (even though adjacent edges are dependent!), the expected number of cut edges is:
$$\\mathbb{E}[X] = \\sum_{e \\in E} \\mathbb{E}[X_e] = \\frac{|E|}{2}$$
Since the average over all partitions is $|E|/2$, there must exist at least one bipartition $(A, B)$ cutting at least $|E|/2$ edges.`
        }
      }
    ],
    pitfalls: [
      'Applying the Extremal Principle to an **infinite** set without verifying that a minimum or maximum actually exists (e.g., positive reals have no minimum, whereas finite sets and nonempty subsets of $\\mathbb{N}$ do!).',
      'Assuming indicator random variables must be independent to use Linearity of Expectation — they NEVER need to be independent for $\\mathbb{E}[\\sum X_i] = \\sum \\mathbb{E}[X_i]$ (independence is only needed for $\\mathbb{E}[XY] = \\mathbb{E}[X]\\mathbb{E}[Y]$ or $\\operatorname{Var}(\\sum X_i)$).'
    ]
  },

  // =========================================================================
  // OLY-4: SYNTHETIC & ANALYTIC OLYMPIAD GEOMETRY
  // =========================================================================
  {
    id: 'oly-geo',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · Geometry',
    requirementSlot: 'SMO Open / IMO · Geometry',
    code: 'OLY-4',
    title: 'Synthetic & Analytic Olympiad Geometry',
    subtitle: 'Cyclic Quads, Power of a Point & Radical Axis, Spiral Similarity, Menelaus/Ceva/Simson, Inversion & Complex Bash',
    difficulty: 'Olympiad',
    readMinutes: 50,
    prerequisites: ['H2 Math Complex Numbers & Vectors'],
    summary:
      'Complete Olympiad geometry arsenal: angle chasing with cyclic quadrilaterals, Power of a Point & Radical Axis, homothety and spiral similarity, Menelaus/Ceva/Simson line, geometric inversion, and complex-number unit-circle bash.',
    sections: [
      {
        heading: '1. Cyclic Quadrilaterals, Angle Chasing, Power of a Point & Radical Axis',
        body: `Before drawing auxiliary lines, hunt for concyclic points and equal powers:
- **Cyclic Tests**: $A, B, C, D$ lie on a circle iff $\\angle ABC + \\angle ADC = 180^\\circ$ (convex), or $\\angle ACB = \\angle ADB$ (same side), or tangent-chord angle $\\angle(PT, TA) = \\angle TBA$.
- **Power of a Point**: For circle $\\omega(O, R)$ and point $P$, $\\operatorname{Pow}_\\omega(P) = OP^2 - R^2$. Any line through $P$ meeting $\\omega$ at $A, B$ satisfies $PA \\cdot PB = \\operatorname{Pow}_\\omega(P)$ (signed), and if $PT$ is tangent, $PT^2 = PA \\cdot PB$.
- **Radical Axis & Radical Center**: The locus of points with equal power to two non-concentric circles $\\omega_1, \\omega_2$ is a straight line perpendicular to $O_1 O_2$ (passing through their intersections if they meet). For three circles with non-collinear centers, the three pairwise radical axes **concur** at the **Radical Center** — a premier concurrence weapon!`,
        example: {
          title: 'Angle Chasing & Tangent-Chord Concyclicity on Intersecting Circles',
          problem: 'Two circles $\\omega_1, \\omega_2$ intersect at $A$ and $B$. A line through $B$ meets $\\omega_1$ again at $C$ and $\\omega_2$ again at $D$ (with $B$ between $C$ and $D$). The tangents to $\\omega_1$ at $C$ and to $\\omega_2$ at $D$ meet at $P$. Prove that $A, C, P, D$ are concyclic.',
          solution: `By the tangent-chord theorem in $\\omega_1$, the angle between tangent $PC$ and chord $CB$ equals the inscribed angle subtending arc $CB$: $\\angle PCB = \\angle CAB$. Similarly, in $\\omega_2$, the tangent-chord theorem gives $\\angle PDB = \\angle DAB$. Since $C, B, D$ are collinear in that order, the interior angle sum of $\\triangle PCD$ yields:
$$\\angle CPD = 180^\\circ - \\angle PCB - \\angle PDB = 180^\\circ - (\\angle CAB + \\angle DAB) = 180^\\circ - \\angle CAD$$
Therefore $\\angle CPD + \\angle CAD = 180^\\circ$, proving that quadrilateral $ACPD$ is cyclic.`
        }
      },
      {
        heading: '2. Homothety, Spiral Similarity, Menelaus, Ceva & Simson Line',
        body: `Transformations and collinearity/concurrence criteria:
- **Homothety**: Scaling by factor $k$ from center $O$ maps every line to a parallel line and every circle to a circle (e.g., homothety ratio $1/2$ from orthocenter $H$ maps circumcircle $(ABC)$ to the Nine-Point Circle!).
- **Spiral Similarity**: A composition of rotation and dilation about a center $O$; any two segments $AB, CD$ determine a unique spiral similarity mapping $AB \\mapsto CD$, centered at the **Miquel point** $M = (AC \\cap BD, \\text{second intersection of } (MAC) \\text{ and } (MBD))$.
- **Menelaus & Ceva**: For points $D \\in BC, E \\in CA, F \\in AB$ (directed lengths), $D, E, F$ are **collinear** iff $\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = -1$ (Menelaus), and $AD, BE, CF$ **concur** iff $\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = +1$ (Ceva; also in trigonometric form $\\prod \\frac{\\sin\\angle BAD}{\\sin\\angle DAC} = 1$).
- **Simson Line**: The feet of perpendiculars from $P$ to $BC, CA, AB$ are collinear iff $P$ lies on the circumcircle $(ABC)$.`,
        example: {
          title: 'Transversal Ratio Computation via Menelaus’ Theorem',
          problem: 'In $\\triangle ABC$, $D$ lies on segment $BC$ with $BD : DC = 2 : 3$, and $E$ lies on segment $AC$ with $AE : EC = 1 : 2$. Line $DE$ extended meets line $AB$ extended at $F$. Find the ratio $BF : AB$.',
          solution: `Apply Menelaus’ Theorem to $\\triangle ABC$ with transversal $D - E - F$. Using unsigned segment ratios (since $D, E$ are internal and $F$ is external to $AB$):
$$\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1 \\implies \\frac{AF}{FB} \\cdot \\frac{2}{3} \\cdot \\frac{2}{1} = 1 \\implies \\frac{AF}{FB} = \\frac{3}{4}$$
Since $AF < FB$, $F$ lies on the extension of $BA$ beyond $A$, so $FB = FA + AB$. Substituting $FA = \\frac{3}{4}FB$ gives $FB = \\frac{3}{4}FB + AB \\implies \\frac{1}{4}FB = AB$, hence $BF : AB = 4 : 1$.`
        }
      },
      {
        heading: '3. Geometric Inversion & Complex-Number Unit-Circle Bash',
        body: `When synthetic chasing stalls, flip circles into lines or compute algebraically:
- **Inversion $\\mathcal{I}(O, R^2)$**: Maps each $P \\neq O$ to $P'$ on ray $OP$ with $OP \\cdot OP' = R^2$. Circles through $O \\leftrightarrow$ lines not through $O$; lines through $O \\leftrightarrow$ themselves; circles not through $O \\leftrightarrow$ circles not through $O$. Preserves angles and tangency, with distance scaling:
$$A'B' = \\frac{R^2 \\cdot AB}{OA \\cdot OB}$$
- **Complex Unit-Circle Bash**: Place $(ABC)$ on $|z| = 1$ so $\\bar{a} = 1/a$, circumcenter $O = 0$, centroid $G = \\frac{a+b+c}{3}$, and orthocenter $H = a + b + c$. Chord $ab$ has equation $z + ab\\bar{z} = a + b$; the foot of $z$ onto $ab$ is $\\frac{1}{2}(a + b + z - ab\\bar{z})$; tangents at $a, b$ meet at $\\frac{2ab}{a + b}$.`,
        example: {
          title: 'Three-Line Proof of Ptolemy’s Theorem via Geometric Inversion',
          problem: 'Let $ABCD$ be a convex cyclic quadrilateral. Prove that $AB \\cdot CD + BC \\cdot DA = AC \\cdot BD$.',
          solution: `Apply inversion $\\mathcal{I}(D, R^2)$ centered at vertex $D$ with arbitrary radius $R > 0$. Because the circumcircle $(ABCD)$ passes through the center of inversion $D$, the images $A', B', C'$ of $A, B, C$ are **collinear**, with $B'$ lying between $A'$ and $C'$. Thus $A'B' + B'C' = A'C'$. Substituting the inversion distance formula $X'Y' = \\frac{R^2 \\cdot XY}{DX \\cdot DY}$ yields:
$$\\frac{R^2 \\cdot AB}{DA \\cdot DB} + \\frac{R^2 \\cdot BC}{DB \\cdot DC} = \\frac{R^2 \\cdot AC}{DA \\cdot DC}$$
Dividing by $R^2$ and multiplying through by $DA \\cdot DB \\cdot DC$ immediately gives $AB \\cdot DC + BC \\cdot DA = AC \\cdot DB$.`
        }
      }
    ],
    pitfalls: [
      'Forgetting configuration dependence in synthetic angle chasing (use **directed angles modulo $180^\\circ$** $\\measuredangle ABC$ when points can switch sides of a line!).',
      'Applying Menelaus without tracking whether the external point $F$ lies beyond $A$ or beyond $B$ (always check whether $AF/FB < 1$ or $> 1$).'
    ]
  },

  // =========================================================================
  // OLY-5: RARE & CREATIVE OLYMPIAD WEAPONS
  // =========================================================================
  {
    id: 'oly-rare',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · Rare Weapons',
    requirementSlot: 'IMO / Putnam / USAMO · Rare Gems',
    code: 'OLY-5',
    title: 'Rare & Creative Olympiad Weapons',
    subtitle: 'Vieta Jumping, Dirichlet Fractional-Part Pigeonhole, Pick & Minkowski Lattice Geometry, Nim & Strategy Stealing',
    difficulty: 'Olympiad',
    readMinutes: 45,
    prerequisites: ['OLY-1 Number Theory', 'OLY-3 Combinatorics'],
    summary:
      'Four legendary Olympiad surprise weapons from IMO, Putnam, and USAMO: Vieta Jumping (root-flipping descent), Dirichlet Pigeonhole on fractional parts, lattice geometry (Pick’s Theorem & Minkowski’s Convex Body Theorem), and combinatorial game theory.',
    sections: [
      {
        heading: '1. Vieta Jumping (Root-Flipping Infinite Descent)',
        body: `Made famous by **IMO 1988 Problem 6**, Vieta Jumping destroys symmetric quadratic Diophantine equations $a^2 + b^2 + c_1 = k(ab + c_2)$:
1. Fix the integer parameter $k$ and assume (for contradiction, or to force a base case) that a solution exists; pick a positive integer pair $(a, b)$ **minimizing $a + b$** with $a \\ge b > 0$.
2. Treat the equation as a monic quadratic in $a$: $a^2 - (kb)a + (b^2 + c_1 - k c_2) = 0$.
3. By Vieta’s formulas, the second root $a' = kb - a$ is an **integer**, and $a' = \\frac{b^2 + c_1 - k c_2}{a}$.
4. Rule out $a' < 0$ (plug $a'$ back into the quadratic!) and handle $a' = 0$ (which typically yields $k = b^2$). If $a' \\ge 1$, show $a' < a$, contradicting minimality of $a + b$!`,
        example: {
          title: 'IMO 1988 Problem 6: Proving $(a^2 + b^2)/(ab + 1)$ Must Be a Perfect Square',
          problem: 'Let $a, b \\in \\mathbb{Z}^+$ such that $k = \\frac{a^2 + b^2}{ab + 1}$ is an integer. Prove that $k$ is a perfect square.',
          solution: `Suppose for contradiction that $k$ is not a perfect square. Among all positive integer pairs $(a, b)$ yielding this $k$, choose one minimizing $a + b$ with $a \\ge b > 0$. Rewrite as $a^2 - (kb)a + (b^2 - k) = 0$. By Vieta’s formulas, the second root $a'$ satisfies $a' = kb - a \\in \\mathbb{Z}$ and $a' = \\frac{b^2 - k}{a}$.
- If $a' = 0$, then $b^2 = k$, contradicting that $k$ is not a square.
- If $a' \\le -1$, then $a'^2 - kba' + b^2 - k \\ge 1 + kb + b^2 - k = k(b - 1) + b^2 + 1 > 0$, contradicting that $a'$ is a root!
Thus $a' \\ge 1$, so $(a', b)$ is another positive integer solution. Since $a \\ge b$ and $k \\ge 1$, we have $a' = \\frac{b^2 - k}{a} < \\frac{b^2}{a} \\le a$, giving $a' + b < a + b$ — contradicting minimality. Hence $k$ must be a perfect square.`
        }
      },
      {
        heading: '2. Dirichlet Fractional-Part Pigeonhole & Lattice Geometry (Pick & Minkowski)',
        body: `Bridging continuous geometry with discrete integers:
- **Dirichlet’s Approximation Theorem**: For any $\\alpha \\in \\mathbb{R}$ and integer $N \\ge 1$, partition $[0, 1)$ into $N$ subintervals $\\left[\\frac{k}{N}, \\frac{k+1}{N}\\right)$. By Pigeonhole, two of the $N + 1$ fractional parts $\\{0\\alpha\\}, \\{1\\alpha\\}, \\dots, \\{N\\alpha\\}$ fall in the same subinterval, yielding integers $1 \\le q \\le N$ and $p$ with $|q\\alpha - p| < \\frac{1}{N}$.
- **Pick’s Theorem**: For any simple lattice polygon (vertices in $\\mathbb{Z}^2$) with area $A$, $I$ strictly interior lattice points, and $B$ boundary lattice points (counting $\\gcd(|\\Delta x|, |\\Delta y|)$ per edge):
$$A = I + \\frac{B}{2} - 1$$
- **Blichfeldt & Minkowski**: Any measurable region in $\\mathbb{R}^2$ of area $> 1$ contains two distinct points differing by a nonzero integer vector (Blichfeldt). Consequently, any **centrally symmetric convex** region in $\\mathbb{R}^2$ of area $> 4$ contains a nonzero lattice point (Minkowski — used to prove Fermat’s Two-Square Theorem and Lagrange’s Four-Square Theorem!).`,
        example: {
          title: 'Counting Interior Lattice Points via Pick’s Theorem',
          problem: 'Find the exact number of lattice points strictly inside the triangle with vertices $(0, 0)$, $(6, 0)$, and $(2, 4)$.',
          solution: `The triangle has base $6$ along the $x$-axis and height $4$, so its area is $A = \\frac{1}{2}(6)(4) = 12$. Count boundary lattice points using $\\gcd(|\\Delta x|, |\\Delta y|)$ along each side:
- $(0, 0)$ to $(6, 0)$: $\\gcd(6, 0) = 6$ segments.
- $(6, 0)$ to $(2, 4)$: $\\gcd(4, 4) = 4$ segments.
- $(2, 4)$ to $(0, 0)$: $\\gcd(2, 4) = 2$ segments.
Thus $B = 6 + 4 + 2 = 12$. By Pick’s Theorem, $12 = I + \\frac{12}{2} - 1 = I + 5$, giving $I = 7$ strictly interior lattice points.`
        }
      },
      {
        heading: '3. Combinatorial Game Theory: Nim-Sum, Mirror Symmetry & Strategy Stealing',
        body: `In finite, impartial, normal-play games (last move wins, no draws), every position is either an **$\\mathcal{N}$-position** (next player wins) or a **$\\mathcal{P}$-position** (previous player wins):
- **Bouton’s Nim Theorem**: A Nim position with pile sizes $(a_1, a_2, \\dots, a_k)$ is a $\\mathcal{P}$-position iff the bitwise XOR (**Nim-sum**) vanishes:
$$a_1 \\oplus a_2 \\oplus \\dots \\oplus a_k = 0$$
From any $\\mathcal{N}$-position with $S = \\bigoplus a_i \\neq 0$, find a pile $a_i$ whose bit at the highest set bit of $S$ is $1$; then $a_i \\oplus S < a_i$, so reducing $a_i$ to $a_i \\oplus S$ forces Nim-sum $0$!
- **Mirror / Pairing Symmetry**: Pair all remaining moves into disjoint pairs $(m, m')$; whenever your opponent plays $m$, immediately reply with $m'$.
- **Strategy Stealing**: A pure existence proof (e.g., for Chomp or Hex): assume Player 2 has a winning strategy; if Player 1 can make an extra harmless move and pretend to be Player 2, Player 1 steals the winning strategy — contradiction!`,
        example: {
          title: 'Winning Move in 3-Pile Nim via Binary Nim-Sum',
          problem: 'In a Nim game with piles $(7, 11, 13)$, determine which player wins under optimal play and find all winning first moves.',
          solution: `Convert each pile to binary: $7 = 0111_2$, $11 = 1011_2$, $13 = 1101_2$. Compute the Nim-sum (bitwise XOR):
$$S = 0111_2 \\oplus 1011_2 \\oplus 1101_2 = 1100_2 \\oplus 1101_2 = 0001_2 = 1 \\neq 0$$
Since $S \\neq 0$, the **first player wins**. Any pile $a_i$ with $a_i \\oplus 1 < a_i$ (i.e., having a $1$ in the units bit) yields a winning reduction:
- Pile $7 \\to 7 \\oplus 1 = 6$, leaving $(6, 11, 13)$;
- Pile $11 \\to 11 \\oplus 1 = 10$, leaving $(7, 10, 13)$;
- Pile $13 \\to 13 \\oplus 1 = 12$, leaving $(7, 11, 12)$.
Removing $1$ stone from any of the three piles restores Nim-sum $0$ and guarantees victory.`
        }
      }
    ],
    pitfalls: [
      'In Vieta Jumping, forgetting to check whether the flipped root $a\'$ could be **negative** or **zero** — failing to rule out $a\' < 0$ breaks the descent!',
      'Using Pick’s Theorem on a polygon with **self-intersecting edges** or **non-lattice vertices**, or double-counting the vertices when summing $\\gcd(|\\Delta x|, |\\Delta y|)$ (each edge’s $\\gcd$ already counts one endpoint per edge!).'
    ]
  },

  // =========================================================================
  // OLY-6: SMO SENIOR/OPEN SHORT-ANSWER & TELESCOPING CRAFT
  // =========================================================================
  {
    id: 'oly-smo',
    pillar: 'olympiad',
    pillarLabel: 'Olympiad · SMO Craft',
    requirementSlot: 'SMO Senior & Open · Speed & Tricks',
    code: 'OLY-6',
    title: 'SMO Senior/Open Short-Answer & Telescoping Craft',
    subtitle: 'Floor/Ceiling & Hermite’s Identity, Trig Collapse, Recurrence/Radical Telescoping & Boundary-Case Shortcuts',
    difficulty: 'Olympiad',
    readMinutes: 40,
    prerequisites: ['H2 Math Sequences & Trig', 'H3 Math (9820) Series'],
    summary:
      'High-speed SMO Senior & Open short-answer craft: Hermite’s identity and lattice floor sums, collapsing trigonometric products and sums, radical/recurrence/matrix telescoping, and rigorous symmetry/boundary-case shortcuts.',
    sections: [
      {
        heading: '1. Floor, Ceiling, Fractional Parts & Hermite’s Identity',
        body: `Write $x = \\lfloor x \\rfloor + \\{x\\}$ with $0 \\le \\{x\\} < 1$ and $\\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1$:
- **Reflection Identity**: $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = 0$ if $x \\in \\mathbb{Z}$, and $-1$ if $x \\notin \\mathbb{Z}$.
- **Hermite’s Identity**: For every $x \\in \\mathbb{R}$ and integer $n \\ge 1$,
$$\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor nx \\rfloor$$
- **Lattice Diagonal Formula**: For coprime positive integers $p, q$, pairing $k$ with $q - k$ yields
$$\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\frac{(p - 1)(q - 1)}{2}$$`,
        example: {
          title: '5-Second SMO Floor Sum via Hermite’s Identity',
          problem: 'Evaluate $S = \\sum_{k=0}^{99} \\left\\lfloor \\frac{17}{20} + \\frac{k}{100} \\right\\rfloor$.',
          solution: `Match directly to Hermite’s Identity $\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor nx \\rfloor$ with $x = \\frac{17}{20}$ and $n = 100$:
$$S = \\left\\lfloor 100 \\cdot \\frac{17}{20} \\right\\rfloor = \\lfloor 85 \\rfloor = 85$$
(Direct check: the summand is $0$ for $0 \\le k \\le 14$ and $1$ for $15 \\le k \\le 99$, giving $99 - 15 + 1 = 85$.)`
        }
      },
      {
        heading: '2. Trigonometric Products, Sums & Inverse-Trig Telescoping',
        body: `Recognize the four signature SMO trigonometric telescopes on sight:
- **Cosine Doubling Product**: Multiply by $2^n \\sin\\theta$ and collapse repeatedly via $2\\sin\\alpha\\cos\\alpha = \\sin 2\\alpha$:
$$\\prod_{k=0}^{n-1} \\cos(2^k \\theta) = \\frac{\\sin(2^n \\theta)}{2^n \\sin\\theta}$$
- **Arithmetic-Angle Trig Sums**: Multiply $\\sum_{k=1}^n \\cos(a + kd)$ or $\\sum \\sin(a + kd)$ by $2\\sin(d/2)$ and apply product-to-sum to telescope!
- **Cotangent & Cosecant Telescopes**: $\\tan x = \\cot x - 2\\cot 2x$ and $\\csc(2^k x) = \\cot(2^{k-1} x) - \\cot(2^k x)$.
- **Arctangent Telescope**: Spot $\\frac{u - v}{1 + uv}$ inside $\\arctan$, e.g. $\\arctan\\!\\left(\\frac{1}{n^2 + n + 1}\\right) = \\arctan(n + 1) - \\arctan(n)$.`,
        example: {
          title: 'Collapsing a Dyadic Cosine Product: $\\cos\\frac{\\pi}{7}\\cos\\frac{2\\pi}{7}\\cos\\frac{4\\pi}{7}$',
          problem: 'Find the exact value of $P = \\cos\\frac{\\pi}{7}\\cos\\frac{2\\pi}{7}\\cos\\frac{4\\pi}{7}$.',
          solution: `Multiply both sides by $8\\sin\\frac{\\pi}{7}$ and apply $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ three times:
$$8\\sin\\frac{\\pi}{7} \\cdot P = 4\\sin\\frac{2\\pi}{7}\\cos\\frac{2\\pi}{7}\\cos\\frac{4\\pi}{7} = 2\\sin\\frac{4\\pi}{7}\\cos\\frac{4\\pi}{7} = \\sin\\frac{8\\pi}{7}$$
Since $\\sin\\frac{8\\pi}{7} = \\sin\\left(\\pi + \\frac{\\pi}{7}\\right) = -\\sin\\frac{\\pi}{7}$ and $\\sin\\frac{\\pi}{7} \\neq 0$, dividing through by $8\\sin\\frac{\\pi}{7}$ gives $P = -\\frac{1}{8}$.`
        }
      },
      {
        heading: '3. Radical/Recurrence Telescoping, Matrices & Symmetry Shortcuts',
        body: `Finish SMO short-answer problems in seconds using structural collapse:
- **Radical & Rational Telescoping**: Rationalize denominators, split numerators as differences, or test whether an expression under a square root is a **perfect square** of a telescoping difference!
- **Linearizing Recurrences & $2 \\times 2$ Matrices**: Transform $a_{n+1} = \\frac{p a_n + q}{r a_n + s}$ via Möbius fixed points or $2 \\times 2$ matrix powers $M^n$; use Cayley-Hamilton ($M^2 - \\operatorname{tr}(M)M + \\det(M)I = 0$) to reduce high powers instantly.
- **Symmetry & Boundary-Case Shortcuts (Short-Answer Only!)**: If a short-answer problem asks for a unique numeric value of an expression for *all* triangles $ABC$ or *all* $(a, b, c)$ satisfying a constraint, evaluate at a convenient **degenerate or symmetric case** (e.g., equilateral triangle, right isosceles triangle, $a = b = c$, or a variable $\\to 0$) to extract the answer fast, then verify on a second test case!`,
        example: {
          title: 'Perfect-Square Telescoping of a Radical Sum',
          problem: 'Evaluate $S = \\sum_{n=1}^{2024} \\sqrt{1 + \\frac{1}{n^2} + \\frac{1}{(n + 1)^2}}$ as an exact fraction.',
          solution: `Notice the algebraic identity inside the square root:
$$\\left(1 + \\frac{1}{n} - \\frac{1}{n + 1}\\right)^2 = 1 + \\frac{1}{n^2} + \\frac{1}{(n + 1)^2} + \\frac{2}{n} - \\frac{2}{n + 1} - \\frac{2}{n(n + 1)} = 1 + \\frac{1}{n^2} + \\frac{1}{(n + 1)^2}$$
because $\\frac{2}{n} - \\frac{2}{n + 1} = \\frac{2}{n(n + 1)}$ cancels identically! Since $1 + \\frac{1}{n} - \\frac{1}{n + 1} > 0$, each term simplifies to $1 + \\left(\\frac{1}{n} - \\frac{1}{n + 1}\\right)$. Summing from $n = 1$ to $2024$ telescopes cleanly:
$$S = 2024 + \\left(1 - \\frac{1}{2025}\\right) = 2025 - \\frac{1}{2025} = \\frac{4\\,100\\,624}{2025}$$`
        }
      }
    ],
    pitfalls: [
      'Applying $\\sqrt{u^2} = u$ inside a radical telescope without checking $u \\ge 0$ (if $u < 0$, $\\sqrt{u^2} = -u$ flips the sign!).',
      'Using a boundary-case shortcut on a **proof** paper (SMO Round 2 / IMO) — boundary cases only *guess* the answer on Round 1 short-answer; Round 2 demands a full general proof!'
    ]
  }
];
