// 18 Open-Ended Olympiad Practice Questions (OLY-1 through OLY-6)
// Inspired by SMO Senior/Open, IMO Shortlist, Putnam, BMO, AIME, and USAMO.
// Pure, non-routine Olympiad problem statements with zero method/theorem spoilers.

export const OLYMPIAD_DRILLS = [
  // ==================== OLY-1: OLYMPIAD NUMBER THEORY ====================
  {
    id: 'oly-1a',
    pillar: 'olympiad',
    moduleCode: 'OLY-1',
    courseName: 'Olympiad Number Theory',
    question:
      'Find all positive integers $n$ such that $n^2$ divides $2^n + 1$.',
    rubric:
      'Verify $n = 1, 3$ and note $n$ must be odd (1 pt); Smallest prime factor $p \\mid n$ with $\\text{ord}_p(2) \\mid \\gcd(2n, p-1) \\mid 2 \\implies p = 3$ (3 pts); Apply Lifting the Exponent (LTE) to $v_3(2^n + 1) = 1 + v_3(n)$ to force $v_3(n) = 1$, i.e. $n = 3m$ with $\\gcd(m, 6) = 1$ (3 pts); Smallest prime $q \\mid m$ gives $\\text{ord}_q(2) \\mid 6 \\implies q = 7$, which contradicts $2^{3m} + 1 \\equiv 2 \\not\\equiv 0 \\pmod 7$ (3 pts).',
    modelSolution: `The only solutions are $n = 1$ and $n = 3$ (check: $1^2 \\mid 3$ and $3^2 = 9 \\mid 9$).

Suppose $n > 1$ satisfies $n^2 \\mid (2^n + 1)$. Since $2^n + 1$ is odd, $n$ must be odd.

1. **Smallest prime factor of $n$**: Let $p$ be the smallest prime factor of $n$. Since $p \\mid (2^n + 1)$, we have $2^n \\equiv -1 \\pmod p$ and thus $2^{2n} \\equiv 1 \\pmod p$. Let $d = \\text{ord}_p(2)$. Then $d \\mid 2n$ and by Fermat's Little Theorem $d \\mid (p - 1)$. Because $p$ is the smallest prime factor of $n$, $\\gcd(n, p - 1) = 1$, so $d \\mid \\gcd(2n, p - 1) \\mid 2$. Hence $p \\mid (2^2 - 1) = 3$, forcing $p = 3$.

2. **Exact power of $3$ via LTE**: Write $n = 3^a m$ with $a \\ge 1$ and $3 \\nmid m$. Since $n$ is odd, $3 \\mid (2 + 1)$, and $3 \\nmid 2$, Lifting the Exponent gives
$$v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + a.$$
Since $n^2 \\mid (2^n + 1)$, we need $2a = v_3(n^2) \\le 1 + a \\implies a \\le 1$. Thus $a = 1$ and $n = 3m$ with $\\gcd(m, 6) = 1$.

3. **Ruling out $m > 1$**: Suppose for contradiction that $m > 1$, and let $q$ be the smallest prime factor of $m$ (so $q \\ge 5$). Then $2^{6m} = (2^n)^2 \\equiv 1 \\pmod q$, so $d' = \\text{ord}_q(2)$ divides $\\gcd(6m, q - 1) = \\gcd(6, q - 1) \\mid 6$ (as $\\gcd(m, q - 1) = 1$). Therefore $q \\mid (2^6 - 1) = 63 = 3^2 \\cdot 7$. Since $q \\ge 5$, we must have $q = 7$. However, $2^3 = 8 \\equiv 1 \\pmod 7$, so
$$2^n + 1 = (2^3)^m + 1 \\equiv 1^m + 1 = 2 \\not\\equiv 0 \\pmod 7,$$
contradicting $q \\mid (2^n + 1)$. Hence $m = 1$ and $n = 3$.`
  },
  {
    id: 'oly-1b',
    pillar: 'olympiad',
    moduleCode: 'OLY-1',
    courseName: 'Olympiad Number Theory',
    question:
      'Prove that there are no integer solutions $(x, y)$ to the equation $y^2 = x^3 + 7$.',
    rubric:
      'Rule out $x$ even modulo $8$ ($y^2 \\equiv 7 \\pmod 8$ impossible) and $x \\equiv 3 \\pmod 4$ ($y^2 \\equiv 2 \\pmod 4$ impossible) to force $x \\equiv 1 \\pmod 4$ (3 pts); Rewrite as $y^2 + 1 = x^3 + 8 = (x + 2)(x^2 - 2x + 4)$ (3 pts); Note $x \\ge 1$ so $x + 2 \\ge 3$ and $x + 2 \\equiv 3 \\pmod 4$, hence $\\exists$ prime $p \\equiv 3 \\pmod 4$ dividing $x + 2$ (2 pts); Conclude $y^2 \\equiv -1 \\pmod p$, impossible for $p \\equiv 3 \\pmod 4$ (2 pts).',
    modelSolution: `Suppose for contradiction that integers $(x, y)$ satisfy $y^2 = x^3 + 7$.

1. **Congruence restriction on $x$**:
   - If $x$ is even, then $x^3 \\equiv 0 \\pmod 8$, so $y^2 \\equiv 7 \\pmod 8$, which is impossible since squares modulo $8$ are $0, 1, 4$.
   - If $x \\equiv 3 \\pmod 4$, then $x^3 \\equiv 3 \\pmod 4$, so $y^2 \\equiv 3 + 7 \\equiv 2 \\pmod 4$, impossible since squares modulo $4$ are $0, 1$.
   Thus $x \\equiv 1 \\pmod 4$. Also, $x^3 + 7 = y^2 \\ge 0 \\implies x \\ge -1$; combined with $x \\equiv 1 \\pmod 4$, we must have $x \\ge 1$.

2. **Factorization and prime $p \\equiv 3 \\pmod 4$**: Add $1$ to both sides:
$$y^2 + 1 = x^3 + 8 = (x + 2)(x^2 - 2x + 4).$$
Since $x \\ge 1$ and $x \\equiv 1 \\pmod 4$, we have $x + 2 \\ge 3$ and $x + 2 \\equiv 3 \\pmod 4$. Every positive integer congruent to $3 \\pmod 4$ must have at least one prime factor $p \\equiv 3 \\pmod 4$ (otherwise it would be a product of primes $\\equiv 1 \\pmod 4$, which is $\\equiv 1 \\pmod 4$).

3. **Quadratic residue contradiction**: Since $p \\mid (x + 2) \\mid (y^2 + 1)$, we get $y^2 \\equiv -1 \\pmod p$ (and $p \\nmid y$). By Fermat's Little Theorem,
$$1 \\equiv y^{p - 1} = (y^2)^{(p - 1)/2} \\equiv (-1)^{(p - 1)/2} = -1 \\pmod p$$
because $(p - 1)/2$ is odd. This forces $p \\mid 2$, contradicting $p \\equiv 3 \\pmod 4$. Hence no integer solutions exist.`
  },
  {
    id: 'oly-1c',
    pillar: 'olympiad',
    moduleCode: 'OLY-1',
    courseName: 'Olympiad Number Theory',
    question:
      'Find all pairs of positive integers $(x, y)$ such that $x^3 - y^3 = xy + 61$.',
    rubric:
      'Deduce $x > y$ and substitute $d = x - y \\ge 1$ using $x^3 - y^3 = d^3 + 3dxy$ (3 pts); Rearrange to $(3d - 1)xy = 61 - d^3$ (3 pts); Bound $61 - d^3 > 0 \\implies d \\in \\{1, 2, 3\\}$ (2 pts); Test each $d$: $d = 2, 3$ fail divisibility; $d = 1$ gives $xy = 30, x - y = 1 \\implies (6, 5)$ uniquely (2 pts).',
    modelSolution: `Since $x, y \\ge 1$, we have $x^3 - y^3 = xy + 61 > 0$, so $x > y$. Set $d = x - y \\in \\mathbb{Z}^+$.

Using the identity $x^3 - y^3 = (x - y)^3 + 3xy(x - y) = d^3 + 3dxy$, the equation becomes:
$$d^3 + 3dxy = xy + 61 \\implies (3d - 1)xy = 61 - d^3.$$

Because $d \\ge 1$ and $x, y \\ge 1$, the left-hand side is strictly positive, so $61 - d^3 > 0 \\implies d^3 < 61$. Thus $d \\in \\{1, 2, 3\\}$.

- **$d = 1$**: $2xy = 60 \\implies xy = 30$. Combined with $x - y = 1$ and $x, y > 0$, we obtain $y(y + 1) = 30 \\implies y = 5, x = 6$. Check: $6^3 - 5^3 = 216 - 125 = 91 = 6 \\cdot 5 + 61$.
- **$d = 2$**: $5xy = 61 - 8 = 53$, impossible since $5 \\nmid 53$.
- **$d = 3$**: $8xy = 61 - 27 = 34$, impossible since $8 \\nmid 34$.

Therefore, the unique solution in positive integers is $(x, y) = (6, 5)$.`
  },

  // ==================== OLY-2: OLYMPIAD ALGEBRA & INEQUALITIES ====================
  {
    id: 'oly-2a',
    pillar: 'olympiad',
    moduleCode: 'OLY-2',
    courseName: 'Olympiad Algebra & Inequalities',
    question:
      'Find all functions $f : \\mathbb{R} \\to \\mathbb{R}$ such that $f(x^2 - y^2) = x f(x) - y f(y)$ for all $x, y \\in \\mathbb{R}$.',
    rubric:
      'Show $f(0) = 0$, $f(x^2) = x f(x)$, and hence $f$ is odd: $f(-x) = -f(x)$ (3 pts); Deduce $f(u - v) = f(u) - f(v)$ for $u, v \\ge 0$ and extend via oddness to additivity $f(a + b) = f(a) + f(b)$ on all of $\\mathbb{R}$ (3 pts); Expand $f((x + 1)^2)$ in two ways to obtain $f(x) = f(1) x = cx$ (3 pts); Verify $f(x) = cx$ satisfies the original equation for all $c \\in \\mathbb{R}$ (1 pt).',
    modelSolution: `Let $P(x, y)$ denote the assertion $f(x^2 - y^2) = x f(x) - y f(y)$.

1. **Basic values and parity**:
   - $P(0, 0)$ gives $f(0) = 0$.
   - $P(x, 0)$ gives $f(x^2) = x f(x)$ for all $x \\in \\mathbb{R}$.
   - Comparing $P(x, 0)$ and $P(-x, 0)$ yields $x f(x) = f(x^2) = (-x) f(-x)$, so $f(-x) = -f(x)$ for all $x \\neq 0$ (and also at $x = 0$). Thus $f$ is odd.

2. **Additivity on $\\mathbb{R}$**: Substituting $x f(x) = f(x^2)$ and $y f(y) = f(y^2)$ into $P(x, y)$ yields
$$f(x^2 - y^2) = f(x^2) - f(y^2) \\quad \\forall x, y \\in \\mathbb{R},$$
so $f(u - v) = f(u) - f(v)$ for all $u, v \\ge 0$.
   - For $a, b \\ge 0$: set $u = a + b, v = b$ to get $f(a) = f(a + b) - f(b) \\implies f(a + b) = f(a) + f(b)$.
   - For $a \\ge 0, b < 0$: write $b = -v$ ($v > 0$), then $f(a + b) = f(a - v) = f(a) - f(v) = f(a) + f(b)$ by oddness (and symmetrically for $a < 0, b \\ge 0$).
   - For $a, b < 0$: $f(a + b) = -f((-a) + (-b)) = -(f(-a) + f(-b)) = f(a) + f(b)$.
   Hence $f(a + b) = f(a) + f(b)$ for all $a, b \\in \\mathbb{R}$.

3. **Eliminating non-linear additive solutions**: Compute $f((x + 1)^2)$ in two ways:
   - From $f(t^2) = t f(t)$ and additivity: $f((x + 1)^2) = (x + 1) f(x + 1) = (x + 1)(f(x) + f(1)) = x f(x) + x f(1) + f(x) + f(1)$.
   - From additivity directly: $f(x^2 + 2x + 1) = f(x^2) + 2 f(x) + f(1) = x f(x) + 2 f(x) + f(1)$.
   Equating the two gives $x f(1) + f(x) = 2 f(x) \\implies f(x) = c x$, where $c = f(1) \\in \\mathbb{R}$.

4. **Verification**: If $f(x) = cx$, then $\\text{LHS} = c(x^2 - y^2) = x(cx) - y(cy) = \\text{RHS}$. Thus the solutions are precisely $f(x) = cx$ for any $c \\in \\mathbb{R}$.`
  },
  {
    id: 'oly-2b',
    pillar: 'olympiad',
    moduleCode: 'OLY-2',
    courseName: 'Olympiad Algebra & Inequalities',
    question:
      'Let $P(x)$ be a polynomial with integer coefficients. Suppose there exist four distinct integers $a, b, c, d$ such that $P(a) = P(b) = P(c) = P(d) = 5$. Prove that there is no integer $k$ such that $P(k) = 8$.',
    rubric:
      'Factor $P(x) - 5 = (x - a)(x - b)(x - c)(x - d) Q(x)$ with $Q(x) \\in \\mathbb{Z}[x]$ (4 pts); Substitute $x = k$ to get $(k - a)(k - b)(k - c)(k - d) Q(k) = 3$ (2 pts); Observe $k - a, k - b, k - c, k - d$ are four distinct integer divisors of $3$, forcing the set $\\{-3, -1, 1, 3\\}$ whose product is $9$ (3 pts); Contradiction since $9 \\nmid 3$ (1 pt).',
    modelSolution: `Consider the integer polynomial $R(x) = P(x) - 5 \\in \\mathbb{Z}[x]$. Since $a, b, c, d$ are four distinct integer roots of $R(x)$ and each linear factor $(x - a), (x - b), (x - c), (x - d)$ is monic, polynomial division in $\\mathbb{Z}[x]$ yields
$$P(x) - 5 = (x - a)(x - b)(x - c)(x - d) Q(x)$$
for some polynomial $Q(x) \\in \\mathbb{Z}[x]$.

Suppose for contradiction that $P(k) = 8$ for some integer $k$. Substituting $x = k$ gives
$$(k - a)(k - b)(k - c)(k - d) Q(k) = 8 - 5 = 3.$$
Since $a, b, c, d$ are distinct integers, the four factors $k - a, k - b, k - c, k - d$ are four distinct integers, each dividing $3$.

However, the entire set of integer divisors of $3$ has only four elements: $\\{-3, -1, 1, 3\\}$. Hence $\\{k - a, k - b, k - c, k - d\\} = \\{-3, -1, 1, 3\\}$, which means their product is
$$(k - a)(k - b)(k - c)(k - d) = (-3)(-1)(1)(3) = 9.$$
This gives $9 Q(k) = 3$, impossible since $Q(k) \\in \\mathbb{Z}$ and $9 \\nmid 3$. Therefore, no integer $k$ satisfies $P(k) = 8$.`
  },
  {
    id: 'oly-2c',
    pillar: 'olympiad',
    moduleCode: 'OLY-2',
    courseName: 'Olympiad Algebra & Inequalities',
    question:
      'Let $a, b, c$ be positive real numbers such that $abc = 1$. Prove that $\\frac{1}{a^3(b + c)} + \\frac{1}{b^3(c + a)} + \\frac{1}{c^3(a + b)} \\ge \\frac{3}{2}$, and determine when equality holds.',
    rubric:
      'Substitute $a = 1/x, b = 1/y, c = 1/z$ ($xyz = 1$) to rewrite LHS as $\\frac{x^2}{y + z} + \\frac{y^2}{z + x} + \\frac{z^2}{x + y}$ (4 pts); Apply Cauchy-Schwarz (Titu\'s Lemma) to obtain $\\ge \\frac{(x + y + z)^2}{2(x + y + z)} = \\frac{x + y + z}{2}$ (3 pts); Apply AM-GM $x + y + z \\ge 3\\sqrt[3]{xyz} = 3$ to conclude $\\ge \\frac{3}{2}$ (2 pts); Equality iff $a = b = c = 1$ (1 pt).',
    modelSolution: `Make the substitution $a = \\frac{1}{x}, b = \\frac{1}{y}, c = \\frac{1}{z}$ with $x, y, z > 0$ and $xyz = 1$. Then
$$\\frac{1}{a^3(b + c)} = \\frac{x^3}{\\frac{1}{y} + \\frac{1}{z}} = \\frac{x^3 y z}{y + z} = \\frac{x^2 (xyz)}{y + z} = \\frac{x^2}{y + z},$$
and analogously for the other two terms. The inequality becomes
$$\\frac{x^2}{y + z} + \\frac{y^2}{z + x} + \\frac{z^2}{x + y} \\ge \\frac{3}{2}.$$

By Cauchy-Schwarz in Engel form (Titu's Lemma):
$$\\frac{x^2}{y + z} + \\frac{y^2}{z + x} + \\frac{z^2}{x + y} \\ge \\frac{(x + y + z)^2}{(y + z) + (z + x) + (x + y)} = \\frac{(x + y + z)^2}{2(x + y + z)} = \\frac{x + y + z}{2}.$$

Finally, by AM-GM, $x + y + z \\ge 3\\sqrt[3]{xyz} = 3$, so
$$\\frac{x + y + z}{2} \\ge \\frac{3}{2}.$$
Equality holds in AM-GM iff $x = y = z$ (which, with $xyz = 1$, forces $x = y = z = 1$), and this also satisfies the Cauchy-Schwarz equality condition $\\frac{x}{y + z} = \\frac{y}{z + x} = \\frac{z}{x + y}$. Thus equality holds if and only if $a = b = c = 1$.`
  },

  // ==================== OLY-3: COMBINATORICS & GRAPH THEORY ====================
  {
    id: 'oly-3a',
    pillar: 'olympiad',
    moduleCode: 'OLY-3',
    courseName: 'Combinatorics & Graph Theory',
    question:
      'Seventeen people attend a conference, and every pair of people communicates in one of three languages (English, Mandarin, or French), with each pair using exactly one language. Prove that there exist three people who all communicate with each other in the same language.',
    rubric:
      'Model as a $3$-edge-coloring of $K_{17}$ (1 pt); Pick a vertex $v$ with $16$ incident edges; by Pigeonhole Principle at least $\\lceil 16/3 \\rceil = 6$ share a color (say Red), forming subset $S$ of size $6$ (3 pts); If any edge inside $S$ is Red, done; otherwise $S$ is a $2$-colored $K_6$ (2 pts); Repeat Pigeonhole inside $K_6$ ($\\lceil 5/2 \\rceil = 3$ edges of same color from $u \\in S$) to force a monochromatic triangle (4 pts).',
    modelSolution: `Represent the $17$ people as vertices of the complete graph $K_{17}$, and color each edge Red, Blue, or Green according to the language used by that pair. We must find a monochromatic triangle.

1. **Reduction from $3$ colors to $2$ colors**: Fix any vertex $v$. It has $16$ incident edges colored in $3$ colors. By the Pigeonhole Principle, at least $\\lceil 16 / 3 \\rceil = 6$ of these edges have the same color; without loss of generality, say Red. Let $S$ be the set of $6$ neighbors of $v$ connected to $v$ by Red edges.
   - If any two vertices $x, y \\in S$ are joined by a Red edge, then $\\{v, x, y\\}$ forms a Red triangle.
   - Otherwise, all edges among the $6$ vertices in $S$ are colored exclusively Blue or Green.

2. **Monochromatic triangle in a $2$-colored $K_6$**: Fix a vertex $u \\in S$. It has $5$ incident edges inside $S$, colored in $2$ colors. By the Pigeonhole Principle, at least $\\lceil 5 / 2 \\rceil = 3$ of these edges share a color; without loss of generality, say Blue, connecting $u$ to three vertices $x, y, z \\in S$.
   - If any edge among $\\{x, y, z\\}$ is Blue, that edge together with $u$ forms a Blue triangle.
   - Otherwise, all three edges among $\\{x, y, z\\}$ are Green, forming a Green triangle.

In every case, there exist three people who all communicate with each other in the same language.`
  },
  {
    id: 'oly-3b',
    pillar: 'olympiad',
    moduleCode: 'OLY-3',
    courseName: 'Combinatorics & Graph Theory',
    question:
      'Prove that it is impossible to tile a $10 \\times 10$ chessboard completely without overlap using $1 \\times 4$ (or $4 \\times 1$) rectangles.',
    rubric:
      'Introduce a valid invariant coloring, e.g. label cell $(i, j)$ ($1 \\le i, j \\le 10$) with $(i + j) \\bmod 4$ (or alternating $2 \\times 2$ black/white blocks) (4 pts); Show every $1 \\times 4$ or $4 \\times 1$ tile covers an equal number of cells of each color (one of each mod $4$, or $2$ black and $2$ white) (3 pts); Compute exact board color counts ($25, 24, 25, 26$ for mod $4$, or $52$ black vs $48$ white for $2 \\times 2$ blocks) and deduce contradiction (3 pts).',
    modelSolution: `Label the rows $i = 1, 2, \\dots, 10$ and columns $j = 1, 2, \\dots, 10$, and color cell $(i, j)$ with color $(i + j) \\bmod 4 \\in \\{0, 1, 2, 3\\}$.

1. **Invariant per tile**: Any $1 \\times 4$ horizontal tile covers cells $(i, j), (i, j+1), (i, j+2), (i, j+3)$, whose color labels are $4$ consecutive integers modulo $4$. Hence every horizontal tile covers **exactly one cell of each color** $0, 1, 2, 3$. By symmetry, every $4 \\times 1$ vertical tile also covers exactly one cell of each color.
   Therefore, if the $10 \\times 10$ board could be tiled by $25$ tiles, the board would have to contain exactly $25$ cells of each color.

2. **Count colors on the $10 \\times 10$ board**: Partition the board into an $8 \\times 10$ rectangle ($1 \\le i \\le 8$), a $2 \\times 8$ rectangle ($9 \\le i \\le 10, 1 \\le j \\le 8$), and the remaining $2 \\times 2$ corner ($9 \\le i, j \\le 10$):
   - In the $8 \\times 10$ block, each column has length $8 = 2 \\cdot 4$, contributing $20$ cells of each color.
   - In the $2 \\times 8$ block, each row has length $8$, contributing $4$ cells of each color.
   - In the $2 \\times 2$ corner, the values $(i + j) \\bmod 4$ are: $(9,9) \\mapsto 2$, $(9,10) \\mapsto 3$, $(10,9) \\mapsto 3$, $(10,10) \\mapsto 0$.

Thus the total counts of colors $0, 1, 2, 3$ on the $10 \\times 10$ board are $(25, 24, 25, 26)$, which are not all equal to $25$. Contradiction! Hence no such tiling exists.

*(Alternative coloring: partition the $10 \\times 10$ board into a $5 \\times 5$ grid of $2 \\times 2$ blocks colored like a checkerboard. Every $1 \\times 4$ tile covers $2$ black and $2$ white cells, yet the board has $13 \\cdot 4 = 52$ black cells and $12 \\cdot 4 = 48$ white cells.)*`
  },
  {
    id: 'oly-3c',
    pillar: 'olympiad',
    moduleCode: 'OLY-3',
    courseName: 'Combinatorics & Graph Theory',
    question:
      'A simple graph $G$ has $n$ vertices ($n \\ge 1$) and contains no $4$-cycle ($C_4$). Prove that the number of edges $e$ of $G$ satisfies $e \\le \\frac{n}{4}\\left(1 + \\sqrt{4n - 3}\\right)$.',
    rubric:
      'Double-count cherries (paths of length $2$): exact count is $\\sum_{v \\in V} \\binom{d(v)}{2}$ (3 pts); Since $G$ has no $C_4$, every pair of vertices has at most $1$ common neighbor, giving $\\sum_{v} \\binom{d(v)}{2} \\le \\binom{n}{2}$ (3 pts); Apply Cauchy-Schwarz $\\sum d(v)^2 \\ge \\frac{(\\sum d(v))^2}{n} = \\frac{4e^2}{n}$ (2 pts); Solve quadratic $4e^2 - 2ne - n^2(n - 1) \\le 0$ to obtain $e \\le \\frac{n}{4}(1 + \\sqrt{4n - 3})$ (2 pts).',
    modelSolution: `Count the number $P$ of unordered pairs of edges sharing a common vertex (paths of length $2$, or "cherries").

1. **Counting by the center vertex**: A vertex $v$ of degree $d(v)$ is the center of $\\binom{d(v)}{2}$ cherries, so
$$P = \\sum_{v \\in V} \\binom{d(v)}{2} = \\frac{1}{2} \\sum_{v \\in V} d(v)^2 - \\frac{1}{2} \\sum_{v \\in V} d(v) = \\frac{1}{2} \\sum_{v \\in V} d(v)^2 - e.$$

2. **Upper bound via $C_4$-freeness**: Every cherry has a unique unordered pair of distinct endpoints $\\{u, w\\}$. If two distinct cherries shared the same endpoints $\\{u, w\\}$, their centers $v_1 \\neq v_2$ together with $u, w$ would form a $4$-cycle $u - v_1 - w - v_2 - u$, which is forbidden. Therefore, each of the $\\binom{n}{2}$ pairs of vertices is the endpoint pair of at most one cherry:
$$P \\le \\binom{n}{2} = \\frac{n(n - 1)}{2}.$$

3. **Cauchy-Schwarz and quadratic bound**: Combining the two relations gives $\\sum_{v \\in V} d(v)^2 - 2e \\le n(n - 1)$. By Cauchy-Schwarz and the Handshaking Lemma ($\\sum d(v) = 2e$),
$$\\sum_{v \\in V} d(v)^2 \\ge \\frac{\\left(\\sum_{v \\in V} d(v)\\right)^2}{n} = \\frac{4e^2}{n}.$$
Hence
$$\\frac{4e^2}{n} - 2e \\le n(n - 1) \\implies 4e^2 - 2ne - n^2(n - 1) \\le 0.$$
Applying the quadratic formula to $4e^2 - 2ne - n^2(n - 1) \\le 0$ (and noting $e \\ge 0$) yields
$$e \\le \\frac{2n + \\sqrt{4n^2 + 16n^2(n - 1)}}{8} = \\frac{2n + 2n\\sqrt{4n - 3}}{8} = \\frac{n}{4}\\left(1 + \\sqrt{4n - 3}\\right).$$`
  },

  // ==================== OLY-4: OLYMPIAD GEOMETRY ====================
  {
    id: 'oly-4a',
    pillar: 'olympiad',
    moduleCode: 'OLY-4',
    courseName: 'Olympiad Geometry',
    question:
      'Let $ABC$ be a triangle, and let $D, E, F$ be the feet of the altitudes from $A, B, C$ to lines $BC, CA, AB$ respectively. Suppose lines $EF$ and $BC$ intersect at $P$, lines $FD$ and $CA$ intersect at $Q$, and lines $DE$ and $AB$ intersect at $R$. Prove that $P, Q, R$ are collinear.',
    rubric:
      'Identify the cyclic quadrilaterals $BCEF$, $CAFD$, and $ABDE$ from right angles at $D, E, F$ (3 pts); Apply Power of a Point to get $PB \\cdot PC = PE \\cdot PF$ (and analogously for $Q$ and $R$) (3 pts); Interpret equal powers with respect to circumcircles $(ABC)$ and $(DEF)$ (2 pts); Conclude $P, Q, R$ all lie on the radical axis of $(ABC)$ and $(DEF)$, hence are collinear (2 pts).',
    modelSolution: `Consider the circumcircle $\\Omega = (ABC)$ and the circle $\\omega = (DEF)$ (the nine-point circle of $\\triangle ABC$).

1. **Cyclic quadrilaterals**: Since $BE \\perp AC$ and $CF \\perp AB$, we have $\\angle BEC = \\angle BFC = 90^\\circ$, so points $B, C, E, F$ lie on a common circle (with diameter $BC$).
   Similarly, $C, A, F, D$ are concyclic and $A, B, D, E$ are concyclic.

2. **Equal Powers of a Point**: Because $P = EF \\cap BC$ lies on both lines $BC$ and $EF$, applying Power of a Point to the circle $(BCEF)$ gives (with signed lengths):
$$\\text{Pow}_{\\Omega}(P) = PB \\cdot PC = PE \\cdot PF = \\text{Pow}_{\\omega}(P).$$
   By the exact same argument on $(CAFD)$ and $(ABDE)$:
$$\\text{Pow}_{\\Omega}(Q) = QC \\cdot QA = QF \\cdot QD = \\text{Pow}_{\\omega}(Q),$$
$$\\text{Pow}_{\\Omega}(R) = RA \\cdot RB = RD \\cdot RE = \\text{Pow}_{\\omega}(R).$$

3. **Radical Axis**: Since $\\Omega$ and $\\omega$ have different radii ($R_{\\Omega} = 2 R_{\\omega}$), they cannot coincide; moreover, because points with equal power exist, they cannot be concentric. The locus of all points having equal power with respect to two non-concentric circles $\\Omega$ and $\\omega$ is a single straight line (their radical axis). Since $P, Q, R$ all lie on this radical axis, $P, Q, R$ are collinear.`
  },
  {
    id: 'oly-4b',
    pillar: 'olympiad',
    moduleCode: 'OLY-4',
    courseName: 'Olympiad Geometry',
    question:
      'Let $P$ be a point on the circumcircle of triangle $ABC$ (distinct from $A, B, C$). Let $D, E, F$ be the feet of the perpendiculars from $P$ to lines $BC, CA, AB$ respectively. Prove that $D, E, F$ are collinear.',
    rubric:
      'Identify cyclic quadrilaterals $PDCE$ (diameter $PC$) and $PDBF$ (diameter $PB$) from right angles at $D, E, F$ (3 pts); Chase angles (directed modulo $180^\\circ$, or explicitly by arc configuration) using $(PDCE)$: $\\measuredangle PDE = \\measuredangle PCE = \\measuredangle PCA$ (2 pts); Use circumcircle $(ABPC)$: $\\measuredangle PCA = \\measuredangle PBA = \\measuredangle PBF$ (3 pts); Use $(PDBF)$: $\\measuredangle PBF = \\measuredangle PDF$, giving $\\measuredangle PDE = \\measuredangle PDF$ so $D, E, F$ are collinear (2 pts).',
    modelSolution: `We use directed angles modulo $180^\\circ$ (which handle all positions of $P$ on the circumcircle uniformly without casework).

1. **Cyclic quadrilaterals**:
   - Since $PD \\perp BC$ and $PE \\perp CA$, we have $\\measuredangle PDC = \\measuredangle PEC = 90^\\circ$, so $P, D, C, E$ are concyclic (on the circle with diameter $PC$).
   - Since $PD \\perp BC$ and $PF \\perp AB$, we have $\\measuredangle PDB = \\measuredangle PFB = 90^\\circ$, so $P, D, B, F$ are concyclic (on the circle with diameter $PB$).

2. **Angle chase**:
   - From circle $(PDCE)$ and collinearity of $C, E, A$:
     $$\\measuredangle PDE = \\measuredangle PCE = \\measuredangle PCA.$$
   - Since $A, B, P, C$ lie on the circumcircle of $\\triangle ABC$, and $B, F, A$ are collinear:
     $$\\measuredangle PCA = \\measuredangle PBA = \\measuredangle PBF.$$
   - From circle $(PDBF)$:
     $$\\measuredangle PBF = \\measuredangle PDF.$$

Combining these three equalities gives $\\measuredangle PDE = \\measuredangle PDF$, which means the lines $DE$ and $DF$ coincide. Therefore $D, E, F$ are collinear (the Simson line of $P$).`
  },
  {
    id: 'oly-4c',
    pillar: 'olympiad',
    moduleCode: 'OLY-4',
    courseName: 'Olympiad Geometry',
    question:
      'Four circles $\\omega_1, \\omega_2, \\omega_3, \\omega_4$ in the plane are externally tangent in a cycle: $\\omega_1$ is externally tangent to $\\omega_2$ at $A$, $\\omega_2$ is externally tangent to $\\omega_3$ at $B$, $\\omega_3$ is externally tangent to $\\omega_4$ at $C$, and $\\omega_4$ is externally tangent to $\\omega_1$ at $D$ (with $A, B, C, D$ distinct). Prove that $A, B, C, D$ lie on a common circle.',
    rubric:
      'Invert about $A$ (or use angle chasing on the center quadrilateral $O_1O_2O_3O_4$): under inversion at $A$, $\\omega_1, \\omega_2$ map to parallel lines $\\omega_1\', \\omega_2\'$ with $A$ strictly between them (3 pts); $\\omega_3\', \\omega_4\'$ are externally tangent at $C\'$ and tangent to $\\omega_2\'$ at $B\'$ and $\\omega_1\'$ at $D\'$ with antiparallel radii $O_3B\'$ and $O_4D\'$ (3 pts); Negative homothety at $C\'$ maps $\\omega_3\'$ to $\\omega_4\'$ and $B\'$ to $D\'$, so $B\', C\', D\'$ are collinear (2 pts); Show $A$ does not lie on $B\'D\'$ (as segment $B\'D\'$ lies inside $\\omega_3\' \\cup \\omega_4\'$), so inverting back yields a circle through $A, B, C, D$ (2 pts).',
    modelSolution: `Apply an inversion centered at $A$ with arbitrary radius $r > 0$, denoting the image of any object $X$ by $X'$.

1. **Images of the four circles**:
   - Since $\\omega_1$ and $\\omega_2$ pass through $A$ and are externally tangent there, their images $\\omega_1'$ and $\\omega_2'$ are two **parallel lines** lying on opposite sides of $A$. The exterior of $\\omega_1 \\cup \\omega_2$ maps to the open strip strictly between $\\omega_1'$ and $\\omega_2'$.
   - Since $\\omega_3$ and $\\omega_4$ do not pass through $A$, their images $\\omega_3'$ and $\\omega_4'$ are circles externally tangent to each other at $C'$, with $\\omega_3'$ tangent to $\\omega_2'$ at $B'$ (on the side facing $\\omega_1'$) and $\\omega_4'$ tangent to $\\omega_1'$ at $D'$ (on the side facing $\\omega_2'$).

2. **Homothety at $C'$**: Let $O_3, O_4$ be the centers of $\\omega_3', \\omega_4'$. Because $\\omega_1' \\parallel \\omega_2'$ and the two circles lie on opposite-facing sides of the strip boundaries, the radius vectors $\\overrightarrow{O_3 B'}$ and $\\overrightarrow{O_4 D'}$ are **antiparallel** (perpendicular to the parallel lines and pointing in opposite directions).
   Consider the negative homothety centered at the external tangency point $C'$ that maps $\\omega_3'$ to $\\omega_4'$. It reverses the direction of all radii, so it must map $B'$ to the unique point on $\\omega_4'$ with opposite outward normal—namely $D'$. Hence $B', C', D'$ are collinear.

3. **Inverting back**: Note that the segment $B'C'$ is a chord of $\\omega_3'$ and $C'D'$ is a chord of $\\omega_4'$, so the entire segment $B'D'$ is contained in the closed disks of $\\omega_3'$ and $\\omega_4'$. Since $A$ lies strictly outside both $\\omega_3'$ and $\\omega_4'$ (as $\\omega_3, \\omega_4$ are externally tangent to $\\omega_2, \\omega_1$ rather than containing them), $A$ does not lie on the line $B'C'D'$.
   Inverting the line $B'C'D'$ back through $A$ produces a circle passing through $A, B, C, D$.

*(Note: When the center quadrilateral $O_1O_2O_3O_4$ is convex, an elementary angle chase also gives $\\angle DAB + \\angle BCD = \\frac{\\angle O_1 + \\angle O_2 + \\angle O_3 + \\angle O_4}{2} = 180^\\circ$.)*`
  },

  // ==================== OLY-5: RARE OLYMPIAD WEAPONS ====================
  {
    id: 'oly-5a',
    pillar: 'olympiad',
    moduleCode: 'OLY-5',
    courseName: 'Rare Olympiad Weapons',
    question:
      'Let $a$ and $b$ be positive integers such that $ab + 1$ divides $a^2 + b^2$. Prove that $\\frac{a^2 + b^2}{ab + 1}$ is the square of an integer.',
    rubric:
      'Assume $k = \\frac{a^2 + b^2}{ab + 1}$ is not a perfect square and take a minimal solution $(a, b) \\in (\\mathbb{Z}^+)^2$ minimizing $a + b$ with $a \\ge b$ (2 pts); Form the quadratic $x^2 - kbx + (b^2 - k) = 0$ with roots $x_1 = a$ and $x_2 = kb - a = \\frac{b^2 - k}{a} \\in \\mathbb{Z}$ (3 pts); Rule out $x_2 = 0$ (gives $k = b^2$) and $x_2 \\le -1$ (gives $k(bx_2 + 1) \\le 0 < x_2^2 + b^2$) to prove $x_2 \\ge 1$ (3 pts); Show $x_2 = \\frac{b^2 - k}{a} < \\frac{a^2}{a} = a$, contradicting minimality of $a + b$ (2 pts).',
    modelSolution: `Let $k = \\frac{a^2 + b^2}{ab + 1} \\in \\mathbb{Z}^+$, and suppose for contradiction that $k$ is **not** a perfect square.

Among all pairs of positive integers $(a, b)$ satisfying $\\frac{a^2 + b^2}{ab + 1} = k$, choose one that minimizes $a + b$. By symmetry, assume without loss of generality that $a \\ge b \\ge 1$.

1. **Quadratic and second root**: Fixing $b$ and $k$, rewrite the equation as a quadratic in $x$:
$$x^2 - kbx + (b^2 - k) = 0.$$
One root is $x_1 = a$. Let $x_2$ be the other root. By Vieta's formulas:
$$x_1 + x_2 = kb \\implies x_2 = kb - a \\in \\mathbb{Z}, \\qquad x_1 x_2 = b^2 - k \\implies x_2 = \\frac{b^2 - k}{a}.$$

2. **Showing $x_2$ is a positive integer**:
   - If $x_2 = 0$, then $b^2 - k = 0 \\implies k = b^2$, contradicting that $k$ is not a square.
   - If $x_2 \\le -1$, then since $b \\ge 1$, we have $bx_2 + 1 \\le -b + 1 \\le 0$. Because $k > 0$, this implies
     $$k(bx_2 + 1) \\le 0 < x_2^2 + b^2,$$
     contradicting $x_2^2 - kbx_2 + b^2 - k = 0 \\iff x_2^2 + b^2 = k(bx_2 + 1)$.
   Hence $x_2 \\ge 1$ is a positive integer, so $(x_2, b)$ is another valid positive integer solution for the same $k$.

3. **Infinite descent contradiction**: Since $a \\ge b$ and $k \\ge 1$,
$$x_2 = \\frac{b^2 - k}{a} < \\frac{b^2}{a} \\le \\frac{a^2}{a} = a.$$
Therefore $x_2 + b < a + b$, contradicting the minimality of $a + b$. Thus $k$ must be a perfect square.`
  },
  {
    id: 'oly-5b',
    pillar: 'olympiad',
    moduleCode: 'OLY-5',
    courseName: 'Rare Olympiad Weapons',
    question:
      'Let $\\alpha$ be an irrational real number. Prove that for every positive integer $N$, there exist integers $p$ and $q$ with $1 \\le q \\le N$ such that $\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{Nq}$. Hence deduce that there are infinitely many reduced fractions $\\frac{p}{q}$ ($q \\ge 1$) satisfying $\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{q^2}$.',
    rubric:
      'Consider the $N + 1$ fractional parts $\\{0\\alpha\\}, \\{1\\alpha\\}, \\dots, \\{N\\alpha\\} \\in [0, 1)$ partitioned into $N$ half-open intervals $[\\frac{k}{N}, \\frac{k+1}{N})$ (3 pts); Apply Pigeonhole Principle to find $0 \\le i < j \\le N$ with $|\\{j\\alpha\\} - \\{i\\alpha\\}| < \\frac{1}{N}$ (2 pts); Set $q = j - i \\in [1, N]$ and $p = \\lfloor j\\alpha \\rfloor - \\lfloor i\\alpha \\rfloor$ to deduce $|\\alpha - p/q| < \\frac{1}{Nq} \\le \\frac{1}{q^2}$ (2 pts); Assume finitely many reduced fractions exist, let $\\delta = \\min |\\alpha - p_k/q_k| > 0$ (using irrationality), pick $N > 1/\\delta$, and reduce the new fraction to get a contradiction (3 pts).',
    modelSolution: `1. **Existence for a given $N$**: Consider the $N + 1$ fractional parts
$$\\{0\\alpha\\}, \\{1\\alpha\\}, \\{2\\alpha\\}, \\dots, \\{N\\alpha\\} \\in [0, 1).$$
Partition $[0, 1)$ into $N$ disjoint half-open subintervals $\\left[\\frac{k}{N}, \\frac{k + 1}{N}\\right)$ for $k = 0, 1, \\dots, N - 1$. By the Pigeonhole Principle, at least two of these $N + 1$ numbers, say $\\{i\\alpha\\}$ and $\\{j\\alpha\\}$ with $0 \\le i < j \\le N$, fall in the same subinterval. Since each subinterval is half-open of length $\\frac{1}{N}$,
$$|\\{j\\alpha\\} - \\{i\\alpha\\}| < \\frac{1}{N}.$$
Set $q = j - i$ (so $1 \\le q \\le N$) and $p = \\lfloor j\\alpha \\rfloor - \\lfloor i\\alpha \\rfloor \\in \\mathbb{Z}$. Then
$$|q\\alpha - p| = |(j\\alpha - \\lfloor j\\alpha \\rfloor) - (i\\alpha - \\lfloor i\\alpha \\rfloor)| = |\\{j\\alpha\\} - \\{i\\alpha\\}| < \\frac{1}{N}.$$
Dividing by $q > 0$ gives $\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{Nq}$.

2. **Infinitely many reduced fractions**: Suppose for contradiction that there are only finitely many reduced fractions $\\frac{p_1}{q_1}, \\dots, \\frac{p_m}{q_m}$ ($q_k \\ge 1$) satisfying $\\left|\\alpha - \\frac{p_k}{q_k}\\right| < \\frac{1}{q_k^2}$. Because $\\alpha$ is irrational, each error is strictly positive, so
$$\\delta = \\min_{1 \\le k \\le m} \\left|\\alpha - \\frac{p_k}{q_k}\\right| > 0.$$
Choose a positive integer $N$ such that $\\frac{1}{N} < \\delta$. By the first part, there exist integers $p, q$ with $1 \\le q \\le N$ and
$$\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{Nq} \\le \\frac{1}{N} < \\delta.$$
Reduce $\\frac{p}{q}$ to lowest terms as $\\frac{p'}{q'}$ with $1 \\le q' \\le q$. Then
$$\\left|\\alpha - \\frac{p'}{q'}\\right| = \\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{Nq} \\le \\frac{1}{q^2} \\le \\frac{1}{(q')^2},$$
and since $\\left|\\alpha - \\frac{p'}{q'}\\right| < \\delta$, this reduced fraction cannot be any of $\\frac{p_1}{q_1}, \\dots, \\frac{p_m}{q_m}$—contradiction! Hence infinitely many such reduced fractions exist.`
  },
  {
    id: 'oly-5c',
    pillar: 'olympiad',
    moduleCode: 'OLY-5',
    courseName: 'Rare Olympiad Weapons',
    question:
      'Two players take turns eating squares from an $m \\times n$ rectangular chocolate bar ($m, n \\ge 1$, not both $1$) whose bottom-left square is poisoned. On each turn, a player chooses a remaining square and eats it together with all remaining squares that lie above and/or to the right of it. The player forced to eat the poisoned bottom-left square loses. Prove that the first player has a winning strategy.',
    rubric:
      'Note the game is finite, deterministic, and draw-free, so one player has a winning strategy (2 pts); Assume for contradiction that Player 2 has a winning strategy $S$ (2 pts); Consider Player 1 opening with only the top-right square $(m, n)$ and let $(i, j)$ be Player 2\'s winning response under $S$, reaching state $B$ (3 pts); Observe that playing $(i, j)$ on Turn 1 also removes $(m, n)$ and reaches the exact same state $B$, allowing Player 1 to steal $S$ and win—contradiction (3 pts).',
    modelSolution: `Label the squares $(i, j)$ for $1 \\le i \\le m$ and $1 \\le j \\le n$, with the poisoned square at $(1, 1)$ and the top-right corner at $(m, n)$.

1. **Existence of a winning strategy**: Since the board has finitely many squares ($mn$), every move removes at least one square, and there are no draws, one of the two players must possess a winning strategy.

2. **Strategy-stealing argument**: Suppose for contradiction that **Player 2** has a winning strategy $S$.
   - Since $m$ and $n$ are not both $1$, the top-right square $(m, n)$ is not poisoned. Suppose Player 1 opens by choosing $(m, n)$, eating only that single square.
   - Under the winning strategy $S$, Player 2 must have a winning response: choosing some remaining square $(i, j) \\neq (1, 1)$, which removes all remaining squares $(x, y)$ with $x \\ge i$ and $y \\ge j$, leaving some board position $B$ from which Player 2 can force a win.

3. **Contradiction**: Notice that because $i \\le m$ and $j \\le n$, eating $(i, j)$ from the **full** starting bar automatically eats $(m, n)$ as well, producing the **exact same board position $B$**!
   Therefore, Player 1 can simply open on Turn 1 by choosing $(i, j)$, handing position $B$ to Player 2, and then follow strategy $S$ from that point onward to guarantee a win.

This contradicts the assumption that Player 2 has a winning strategy. Hence Player 1 must have a winning strategy.`
  },

  // ==================== OLY-6: SMO SENIOR & OPEN CRAFT ====================
  {
    id: 'oly-6a',
    pillar: 'olympiad',
    moduleCode: 'OLY-6',
    courseName: 'SMO Senior & Open Craft',
    question:
      'Evaluate the exact value of the sum $S = \\sum_{k=0}^{2025} \\left\\lfloor \\frac{3k + 17}{2026} \\right\\rfloor$.',
    rubric:
      'Write $3k + 17 = 2026 q_k + r_k$ with $q_k = \\lfloor (3k+17)/2026 \\rfloor$ and $0 \\le r_k \\le 2025$ (3 pts); Observe $\\gcd(3, 2026) = 1$, so $\\{r_k\\}$ is a permutation of $\\{0, 1, \\dots, 2025\\}$ (3 pts); Sum over $k = 0, \\dots, 2025$: $3 \\cdot \\frac{2025 \\cdot 2026}{2} + 17 \\cdot 2026 = 2026 S + \\frac{2025 \\cdot 2026}{2}$ (2 pts); Divide by $2026$ to obtain $S = 2025 + 17 = 2042$ (2 pts).',
    modelSolution: `For each $k \\in \\{0, 1, \\dots, 2025\\}$, apply the division algorithm to divide $3k + 17$ by $2026$:
$$3k + 17 = 2026 q_k + r_k,$$
where $q_k = \\left\\lfloor \\frac{3k + 17}{2026} \\right\\rfloor$ and $r_k \\in \\{0, 1, \\dots, 2025\\}$ is the remainder modulo $2026$.

Since the digit sum of $2026$ is $2 + 0 + 2 + 6 = 10$, we have $\\gcd(3, 2026) = 1$. Therefore, as $k$ runs over a complete residue system $\\{0, 1, \\dots, 2025\\}$ modulo $2026$, the values $3k + 17$ also run over a complete residue system modulo $2026$, meaning $\\{r_0, r_1, \\dots, r_{2025}\\} = \\{0, 1, \\dots, 2025\\}$ in some order.

Summing $3k + 17 = 2026 q_k + r_k$ over $k = 0, 1, \\dots, 2025$:
$$3 \\sum_{k=0}^{2025} k + 17 \\cdot 2026 = 2026 S + \\sum_{r=0}^{2025} r.$$
Subtracting $\\sum_{r=0}^{2025} r$ from both sides gives
$$2026 S = 2 \\cdot \\frac{2025 \\cdot 2026}{2} + 17 \\cdot 2026 = 2026(2025 + 17) = 2026 \\cdot 2042.$$
Dividing by $2026$ yields $S = 2042$.`
  },
  {
    id: 'oly-6b',
    pillar: 'olympiad',
    moduleCode: 'OLY-6',
    courseName: 'SMO Senior & Open Craft',
    question:
      'Evaluate the exact value of the product $P = \\cos\\frac{\\pi}{15} \\cos\\frac{2\\pi}{15} \\cos\\frac{4\\pi}{15} \\cos\\frac{7\\pi}{15}$.',
    rubric:
      'Rewrite $\\cos\\frac{7\\pi}{15} = -\\cos\\frac{8\\pi}{15}$ to form a geometric progression of angles $\\theta, 2\\theta, 4\\theta, 8\\theta$ (3 pts); Multiply by $16\\sin\\frac{\\pi}{15}$ and repeatedly apply $\\sin(2x) = 2\\sin x \\cos x$ to collapse to $\\sin\\frac{16\\pi}{15}$ (4 pts); Use $\\sin\\frac{16\\pi}{15} = -\\sin\\frac{\\pi}{15}$ and divide by $16\\sin\\frac{\\pi}{15} \\neq 0$ to obtain $P = \\frac{1}{16}$ (3 pts).',
    modelSolution: `First note that $\\frac{7\\pi}{15} = \\pi - \\frac{8\\pi}{15}$, so $\\cos\\frac{7\\pi}{15} = -\\cos\\frac{8\\pi}{15}$. Thus
$$P = -\\cos\\frac{\\pi}{15} \\cos\\frac{2\\pi}{15} \\cos\\frac{4\\pi}{15} \\cos\\frac{8\\pi}{15}.$$

Multiply both sides by $16\\sin\\frac{\\pi}{15}$ (which is non-zero) and repeatedly apply the double-angle identity $2\\sin x \\cos x = \\sin(2x)$:
$$\\begin{aligned}
-16\\sin\\frac{\\pi}{15} \\cdot P &= 16\\sin\\frac{\\pi}{15} \\cos\\frac{\\pi}{15} \\cos\\frac{2\\pi}{15} \\cos\\frac{4\\pi}{15} \\cos\\frac{8\\pi}{15} \\\\
&= 8\\sin\\frac{2\\pi}{15} \\cos\\frac{2\\pi}{15} \\cos\\frac{4\\pi}{15} \\cos\\frac{8\\pi}{15} \\\\
&= 4\\sin\\frac{4\\pi}{15} \\cos\\frac{4\\pi}{15} \\cos\\frac{8\\pi}{15} \\\\
&= 2\\sin\\frac{8\\pi}{15} \\cos\\frac{8\\pi}{15} = \\sin\\frac{16\\pi}{15}.
\\end{aligned}$$

Since $\\sin\\frac{16\\pi}{15} = \\sin\\left(\\pi + \\frac{\\pi}{15}\\right) = -\\sin\\frac{\\pi}{15}$, we have
$$-16\\sin\\frac{\\pi}{15} \\cdot P = -\\sin\\frac{\\pi}{15} \\implies P = \\frac{1}{16}.$$`
  },
  {
    id: 'oly-6c',
    pillar: 'olympiad',
    moduleCode: 'OLY-6',
    courseName: 'SMO Senior & Open Craft',
    question:
      'Evaluate the exact value of the infinite product $\\prod_{n=2}^{\\infty} \\frac{n^3 - 1}{n^3 + 1}$.',
    rubric:
      'Factor $n^3 - 1 = (n - 1)(n^2 + n + 1)$ and $n^3 + 1 = (n + 1)(n^2 - n + 1)$ (3 pts); Spot the shift $f(n) = n^2 - n + 1 \\implies f(n + 1) = n^2 + n + 1$ (3 pts); Collapse the $N$-th partial product $P_N = \\frac{2}{N(N+1)} \\cdot \\frac{N^2 + N + 1}{3} = \\frac{2(N^2 + N + 1)}{3N(N + 1)}$ (3 pts); Take $N \\to \\infty$ to obtain $\\frac{2}{3}$ (1 pt).',
    modelSolution: `Factor numerator and denominator using the difference and sum of cubes:
$$\\frac{n^3 - 1}{n^3 + 1} = \\frac{(n - 1)(n^2 + n + 1)}{(n + 1)(n^2 - n + 1)}.$$

Define $f(n) = n^2 - n + 1$. Notice that
$$f(n + 1) = (n + 1)^2 - (n + 1) + 1 = n^2 + n + 1.$$
Thus the $N$-th partial product splits into two telescoping products:
$$P_N = \\prod_{n=2}^{N} \\frac{n^3 - 1}{n^3 + 1} = \\left(\\prod_{n=2}^{N} \\frac{n - 1}{n + 1}\\right) \\left(\\prod_{n=2}^{N} \\frac{f(n + 1)}{f(n)}\\right).$$

- **First product**:
  $$\\prod_{n=2}^{N} \\frac{n - 1}{n + 1} = \\frac{1 \\cdot 2 \\cdot 3 \\cdots (N - 1)}{3 \\cdot 4 \\cdot 5 \\cdots (N + 1)} = \\frac{1 \\cdot 2}{N(N + 1)} = \\frac{2}{N(N + 1)}.$$
- **Second product**:
  $$\\prod_{n=2}^{N} \\frac{f(n + 1)}{f(n)} = \\frac{f(N + 1)}{f(2)} = \\frac{(N + 1)^2 - (N + 1) + 1}{2^2 - 2 + 1} = \\frac{N^2 + N + 1}{3}.$$

Multiplying them together gives
$$P_N = \\frac{2(N^2 + N + 1)}{3N(N + 1)} = \\frac{2}{3}\\left(1 + \\frac{1}{N(N + 1)}\\right).$$
Taking the limit as $N \\to \\infty$, the infinite product converges to $\\frac{2}{3}$.`
  }
];
