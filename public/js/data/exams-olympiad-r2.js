// 2 Authentic SMO Open Round 2 / Olympiad Proof 50-Mark Papers (pillar: 'olympiad', examType: 'syllabus')
// - exam-oly-r2-a: SMO Open R2 A (5 Qs x 10 Marks = 50 Marks, 240 mins) — progressive Q1 -> Q5
// - exam-oly-r2-b: SMO Open R2 B (5 Qs x 10 Marks = 50 Marks, 240 mins) — creative & non-routine proofs

export const OLYMPIAD_R2_EXAMS = {
  'exam-oly-r2-a': {
    moduleId: 'exam-oly-r2-a',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'SMO Open R2 A',
    title: 'Olympiad Round 2 — Proof Paper A (5 Qs · 50 Marks)',
    durationMins: 240,
    totalMarks: 50,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Number Theory',
        prompt: `Find all positive integers $n$ such that $n^2$ divides $2^n + 1$.`,
        solution: `**Answer:** $n = 1$ and $n = 3$.

**Proof:**
Clearly $n = 1$ ($1 \\mid 3$) and $n = 3$ ($9 \\mid 9$) are solutions. Now suppose $n > 1$ is a positive integer with $n^2 \\mid 2^n + 1$.

1. **Smallest prime factor of $n$ is $3$:**
Since $2^n + 1$ is odd, $n$ must be odd. Let $p$ be the smallest prime divisor of $n$; then $p \\ge 3$ and $2^n \\equiv -1 \\pmod p$, which implies $2^{2n} \\equiv 1 \\pmod p$.
Let $d = \\operatorname{ord}_p(2)$ be the smallest positive integer such that $2^d \\equiv 1 \\pmod p$. Then $d \\mid 2n$, and by Fermat's Little Theorem $d \\mid p - 1$.
Because $p$ is the smallest prime factor of $n$, every prime factor of $p - 1$ is strictly less than $p$ and hence cannot divide $n$, so $\\gcd(n, p - 1) = 1$.
Therefore $d \\mid \\gcd(2n, p - 1) = \\gcd(2, p - 1) = 2$, so $d \\in \\{1, 2\\}$.
If $d = 1$, then $p \\mid 2 - 1 = 1$, impossible. Thus $d = 2$, which gives $p \\mid 2^2 - 1 = 3$, forcing $p = 3$.

2. **Exact power of $3$ dividing $n$:**
Write $n = 3^k m$ where $k \\ge 1$ and $3 \\nmid m$ (with $m$ odd).
Since $3$ is an odd prime dividing $2 + 1 = 3$ and $n$ is odd, the Lifting the Exponent (LTE) Lemma gives:
$$v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + k.$$
(Alternatively, by induction on $k$, $2^{3^k m} + 1 = (2^{3^{k-1} m} + 1)\\big(2^{2 \\cdot 3^{k-1} m} - 2^{3^{k-1} m} + 1\\big)$, and the second factor is congruent to $1 - (-1) + 1 = 3 \\pmod 9$ for $k \\ge 1$, adding exactly $1$ to $v_3$ at each step.)
Since $n^2 \\mid 2^n + 1$, we must have $v_3(n^2) \\le v_3(2^n + 1)$, i.e., $2k \\le k + 1 \\implies k \\le 1$.
Hence $k = 1$, so $n = 3m$ with $3 \\nmid m$.

3. **Show $m = 1$:**
Suppose for contradiction that $m > 1$, and let $q$ be the smallest prime factor of $m$. Since $n$ is odd and $3 \\nmid m$, we have $q \\ge 5$ and $\\gcd(m, q - 1) = 1$.
Since $q \\mid n \\mid 2^n + 1$, we have $2^{2n} \\equiv 1 \\pmod q$, so $e = \\operatorname{ord}_q(2)$ divides both $2n = 6m$ and $q - 1$.
Hence $e \\mid \\gcd(6m, q - 1) = \\gcd(6, q - 1)$, so $e \\mid 6$, which implies $q \\mid 2^6 - 1 = 63 = 3^2 \\cdot 7$.
As $q \\ge 5$, this forces $q = 7$.
However, modulo $7$, the powers of $2$ cycle through $2^1 \\equiv 2$, $2^2 \\equiv 4$, $2^3 \\equiv 1 \\pmod 7$, so $2^n + 1 \\in \\{2, 3, 5\\} \\pmod 7$ is NEVER divisible by $7$. Contradiction!

Thus $m = 1$, giving $n = 3$. The only solutions are $n = 1$ and $n = 3$.

**Marking Scheme (10 marks):**
- [1m] Identifying and verifying $n = 1$ and $n = 3$, and noting $n$ is odd.
- [3m] Proving the smallest prime factor of $n$ (for $n > 1$) must be $3$ using $\\operatorname{ord}_p(2)$ and $\\gcd(n, p - 1) = 1$.
- [3m] Computing $v_3(2^n + 1) = 1 + v_3(n)$ (via LTE or direct factorization) and deducing $v_3(n) = 1$.
- [3m] Considering the smallest prime factor $q$ of $m = n/3$, proving $q \\mid 2^6 - 1 = 63 \\implies q = 7$, and deriving the contradiction $7 \\nmid 2^n + 1$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Algebra & Functional Equations',
        prompt: `Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that
$$f\\big(x f(y) + x\\big) = xy + f(x)$$
for all $x, y \\in \\mathbb{R}$.`,
        solution: `**Answer:** $f(x) = x$ for all $x \\in \\mathbb{R}$, and $f(x) = -x$ for all $x \\in \\mathbb{R}$.

**Proof:**
Let $P(x, y)$ denote the assertion $f(x f(y) + x) = xy + f(x)$ for $x, y \\in \\mathbb{R}$.

1. **Surjectivity of $f$:**
Apply $P(1, y)$ for arbitrary $y \\in \\mathbb{R}$:
$$f\\big(f(y) + 1\\big) = y + f(1).$$
As $y$ ranges over all of $\\mathbb{R}$, the right-hand side $y + f(1)$ takes every real value. Therefore $f$ is surjective onto $\\mathbb{R}$.
(Note: $P(1, y)$ also shows $f$ is injective, since $f(y_1) = f(y_2) \\implies y_1 + f(1) = y_2 + f(1) \\implies y_1 = y_2$.)

2. **Collapse to a linear function:**
Because $f$ is surjective, there exists a real number $c \\in \\mathbb{R}$ such that $f(c) = -1$.
Substitute $y = c$ into $P(x, y)$ for arbitrary $x \\in \\mathbb{R}$:
$$f\\big(x \\cdot (-1) + x\\big) = cx + f(x) \\implies f(0) = cx + f(x).$$
Writing $a = -c$ and $b = f(0)$, we obtain
$$f(x) = ax + b \\quad \\text{for all } x \\in \\mathbb{R}.$$

3. **Determine all valid constants $a, b$:**
Substitute $f(x) = ax + b$ back into the original functional equation:
- $\\text{LHS} = f\\big(x(ay + b) + x\\big) = a\\big(axy + (b + 1)x\\big) + b = a^2 xy + a(b + 1)x + b$.
- $\\text{RHS} = xy + ax + b$.

Equating both sides for all $x, y \\in \\mathbb{R}$ gives
$$(a^2 - 1)xy + abx = 0 \\quad \\text{for all } x, y \\in \\mathbb{R}.$$
- Setting $x = 1, y = 0$ yields $ab = 0$.
- Setting $x = 1, y = 1$ yields $a^2 - 1 + ab = 0 \\implies a^2 = 1$, so $a \\in \\{1, -1\\}$.
- Since $a \\neq 0$, $ab = 0$ forces $b = 0$.

Thus the only candidate functions are $f(x) = x$ and $f(x) = -x$.

4. **Verification:**
- For $f(x) = x$: $\\text{LHS} = f(xy + x) = xy + x = \\text{RHS}$. Valid.
- For $f(x) = -x$: $\\text{LHS} = f(-xy + x) = -(-xy + x) = xy - x = \\text{RHS}$. Valid.

**Marking Scheme (10 marks):**
- [3m] Proving $f$ is surjective from $P(1, y): f(f(y) + 1) = y + f(1)$.
- [3m] Choosing $c \\in \\mathbb{R}$ with $f(c) = -1$ and substituting $y = c$ to deduce $f(x) = ax + b$.
- [3m] Substituting $f(x) = ax + b$ into the equation and rigorously solving for $a \\in \\{1, -1\\}$ and $b = 0$.
- [1m] Explicitly checking both solutions $f(x) = x$ and $f(x) = -x$ in the original equation.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Combinatorics & Graph Theory',
        prompt: `Let $G$ be a simple graph with $n$ vertices and $e$ edges. Suppose that $G$ contains no cycle of length $4$ (that is, no four distinct vertices $v_1, v_2, v_3, v_4$ such that $v_1 v_2, v_2 v_3, v_3 v_4, v_4 v_1$ are all edges of $G$). Prove that
$$e \\le \\frac{n}{4}\\left(1 + \\sqrt{4n - 3}\\right).$$`,
        solution: `**Proof:**
Let $V$ be the vertex set of $G$ ($|V| = n$), and for each vertex $w \\in V$, let $d(w)$ denote its degree.

1. **Double counting paths of length $2$ (cherries):**
Let $P$ be the number of triples $(w, \\{u, v\\})$ where $w \\in V$ and $\\{u, v\\}$ is an unordered pair of distinct neighbours of $w$ (so $u - w - v$ is a path of length $2$ centred at $w$).
- **Counting by the centre $w$:** Each vertex $w$ has $d(w)$ neighbours, yielding $\\binom{d(w)}{2}$ unordered pairs of neighbours. Summing over all vertices gives
$$P = \\sum_{w \\in V} \\binom{d(w)}{2} = \\frac{1}{2}\\sum_{w \\in V} \\big(d(w)^2 - d(w)\\big).$$
- **Counting by the endpoint pair $\\{u, v\\}$:** There are $\\binom{n}{2}$ unordered pairs of distinct vertices $\\{u, v\\}$. Because $G$ contains no $4$-cycle, every pair $\\{u, v\\}$ has **at most one** common neighbour $w$ (if $u, v$ had two distinct common neighbours $w_1, w_2$, then $u - w_1 - v - w_2 - u$ would form a $4$-cycle). Hence
$$P \\le \\binom{n}{2} = \\frac{n(n - 1)}{2}.$$

2. **Applying the Handshaking Lemma and Cauchy–Schwarz:**
Combining the two expressions for $P$ and multiplying by $2$:
$$\\sum_{w \\in V} d(w)^2 - \\sum_{w \\in V} d(w) \\le n(n - 1).$$
By the Handshaking Lemma, $\\sum_{w \\in V} d(w) = 2e$.
By the Cauchy–Schwarz inequality,
$$\\sum_{w \\in V} d(w)^2 \\ge \\frac{1}{n}\\left(\\sum_{w \\in V} d(w)\\right)^2 = \\frac{4e^2}{n}.$$
Substituting both into the inequality above yields:
$$\\frac{4e^2}{n} - 2e \\le n(n - 1) \\iff 4e^2 - 2ne - n^2(n - 1) \\le 0.$$

3. **Solving the quadratic inequality in $e$:**
The quadratic $f(t) = 4t^2 - 2nt - n^2(n - 1)$ has positive leading coefficient and discriminant
$$\\Delta = (-2n)^2 - 4(4)\\big(-n^2(n - 1)\\big) = 4n^2 + 16n^2(n - 1) = 4n^2(4n - 3).$$
Its roots are
$$t_{\\pm} = \\frac{2n \\pm 2n\\sqrt{4n - 3}}{8} = \\frac{n\\left(1 \\pm \\sqrt{4n - 3}\\right)}{4}.$$
Since $f(e) \\le 0$, $e$ must lie at or below the larger root $t_+$, giving
$$e \\le \\frac{n}{4}\\left(1 + \\sqrt{4n - 3}\\right),$$
as required.

**Marking Scheme (10 marks):**
- [3m] Setting up the double count of cherries $(w, \\{u, v\\})$ and expressing $P = \\sum_{w \\in V} \\binom{d(w)}{2}$.
- [2m] Proving $P \\le \\binom{n}{2}$ rigorously from the $C_4$-free condition.
- [3m] Combining the Handshaking Lemma $\\sum d(w) = 2e$ with Cauchy–Schwarz $\\sum d(w)^2 \\ge 4e^2 / n$ to obtain $4e^2 - 2ne - n^2(n - 1) \\le 0$.
- [2m] Solving the quadratic inequality cleanly to deduce $e \\le \\frac{n}{4}(1 + \\sqrt{4n - 3})$.`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Euclidean Geometry',
        prompt: `Let $AB$ be a diameter of a circle $\\omega$, and let $C$ be a point on $\\omega$ distinct from $A$ and $B$. Let $D$ be the foot of the perpendicular from $C$ to $AB$. A circle $\\gamma$ lies in the same half-plane bounded by $AB$ as $C$, and is tangent to the line segment $CD$ at $P$, to the line segment $DB$ at $Q$, and internally to the circle $\\omega$ at $R$.
(a) [5m] Prove that $AC = AQ$.
(b) [5m] Prove that the points $A, P, R$ are collinear.`,
        solution: `**Proof:**
Consider the geometric inversion $\\mathcal{I}$ centred at $A$ with radius $k = AC$ (so every point $X \\neq A$ maps to the point $X'$ on ray $AX$ satisfying $AX \\cdot AX' = AC^2$).

1. **Action of $\\mathcal{I}$ on $\\omega$, line $CD$, and line $AB$:**
- Since $AB$ is a diameter of $\\omega$, $\\angle ACB = 90^\\circ$. As $CD \\perp AB$, right triangles $\\triangle ACD$ and $\\triangle ABC$ are similar, giving
$$AC^2 = AD \\cdot AB.$$
Thus $\\mathcal{I}$ swaps $D$ and $B$: $\\mathcal{I}(D) = B$ and $\\mathcal{I}(B) = D$.
- The circle $\\omega$ passes through the centre of inversion $A$ and is perpendicular to $AB$ at $B$. Therefore its image $\\mathcal{I}(\\omega)$ is the line perpendicular to $AB$ passing through $\\mathcal{I}(B) = D$, which is precisely the line $CD$.
- Since inversion is an involution, $\\mathcal{I}$ also maps the line $CD$ to the circle $\\omega$.
- The line $AB$ passes through $A$, so $\\mathcal{I}(AB) = AB$, and $\\mathcal{I}$ preserves the open half-plane $\\mathcal{H}$ bounded by $AB$ containing $C$.

2. **Showing $\\gamma$ is fixed by $\\mathcal{I}$:**
Let $\\mathcal{R}$ be the region inside $\\mathcal{H}$ bounded by the circle $\\omega$, the segment $CD$, and the segment $DB$. Because $\\mathcal{I}$ maps the open half-plane on the $B$-side of line $CD$ (not containing $A$) onto the open interior of $\\omega$ and vice versa, $\\mathcal{I}$ maps the region $\\mathcal{R}$ onto itself.
Consequently, the image $\\gamma' = \\mathcal{I}(\\gamma)$ is a circle lying inside $\\mathcal{R}$ that is tangent to $\\mathcal{I}(\\omega) = CD$, $\\mathcal{I}(CD) = \\omega$, and $\\mathcal{I}(AB) = AB$.

We verify that there is a **unique** circle in $\\mathcal{R}$ tangent to $CD$, $DB$, and $\\omega$. Place $O$ (the centre of $\\omega$, radius $1$ by scaling) at the origin with $A = (-1, 0)$, $B = (1, 0)$, and $C = (\\cos\\theta, \\sin\\theta)$ ($0 < \\theta < \\pi$), so $D = (\\cos\\theta, 0)$. Any circle in $\\mathcal{R}$ of radius $t > 0$ tangent to $CD$ and $DB$ has centre $I(t) = (\\cos\\theta + t, t)$, and internal tangency to $\\omega$ requires $OI(t) = 1 - t$, i.e.,
$$(\\cos\\theta + t)^2 + t^2 = (1 - t)^2 \\iff t^2 + 2(1 + \\cos\\theta)t - \\sin^2\\theta = 0.$$
Since the constant term $-\\sin^2\\theta < 0$, this quadratic has a unique positive root $t = r$. Therefore $\\gamma' = \\gamma$.

3. **Proof of (a) and (b):**
- **(a) [5m]:** Because $\\mathcal{I}(\\gamma) = \\gamma$ and $\\mathcal{I}(AB) = AB$, the unique tangency point $Q = \\gamma \\cap AB$ must be mapped to itself: $\\mathcal{I}(Q) = Q$. By definition of inversion with radius $AC$, this gives $AQ^2 = AC^2$, hence $AC = AQ$.
- **(b) [5m]:** Because $\\mathcal{I}(\\gamma) = \\gamma$ and $\\mathcal{I}(CD) = \\omega$, the tangency point $P = \\gamma \\cap CD$ maps to the tangency point $\\mathcal{I}(\\gamma) \\cap \\mathcal{I}(CD) = \\gamma \\cap \\omega = R$. Since $P$ and $R = \\mathcal{I}(P)$ are inverses of each other with respect to the centre of inversion $A$, the points $A, P, R$ are collinear (with $AP \\cdot AR = AC^2$).

**Marking Scheme (10 marks):**
- [2m] Establishing $AC^2 = AD \\cdot AB$ and defining inversion $\\mathcal{I}$ centred at $A$ with radius $AC$.
- [2m] Proving $\\mathcal{I}$ swaps $\\omega$ and line $CD$, and fixes line $AB$ and region $\\mathcal{R}$.
- [2m] Proving rigorously that $\\mathcal{I}(\\gamma) = \\gamma$ (including uniqueness of $\\gamma$ in $\\mathcal{R}$).
- [2m] Deducing $\\mathcal{I}(Q) = Q \\implies AC = AQ$ for part (a).
- [2m] Deducing $\\mathcal{I}(P) = R \\implies A, P, R$ collinear for part (b).
*(Note: Full credit is also awarded for a rigorous coordinate or homothety + power-of-a-point proof verifying $(r + 1 + \\cos\\theta)^2 = 2(1 + \\cos\\theta) = AC^2$ and equal slopes of $AP$ and $AR$.)*`
      },
      {
        num: 5,
        marks: 10,
        topic: 'Combinatorial Processes',
        prompt: `An integer is written at each of the five vertices of a regular pentagon such that the sum of all five integers is strictly positive. Whenever three consecutive vertices carry integers $x, y, z$ with $y < 0$, we are allowed to perform a move that replaces $(x, y, z)$ by $(x + y, -y, z + y)$, leaving the other two vertices unchanged. Prove that, regardless of the initial integers and the choices of moves, this process must terminate after finitely many moves.`,
        solution: `**Proof:**
Label the five integers in cyclic order around the pentagon as $(x_1, x_2, x_3, x_4, x_5)$, with indices taken modulo $5$. Let
$$S = x_1 + x_2 + x_3 + x_4 + x_5.$$
By hypothesis, $S$ is a positive integer ($S \\ge 1$). Observe first that $S$ is **invariant** under every move: replacing $(x, y, z)$ by $(x + y, -y, z + y)$ changes the sum of those three entries from $x + y + z$ to $(x + y) + (-y) + (z + y) = x + y + z$.

1. **Constructing a monovariant:**
Consider the non-negative integer quantity
$$F(x_1, x_2, x_3, x_4, x_5) = \\sum_{i=1}^{5} (x_i - x_{i+2})^2.$$
(Explicitly, $F = (x_1 - x_3)^2 + (x_2 - x_4)^2 + (x_3 - x_5)^2 + (x_4 - x_1)^2 + (x_5 - x_2)^2$.)

2. **Computing the exact change $\\Delta F$ after one move:**
By cyclic symmetry, assume without loss of generality that the move is performed at vertex $2$, where $x_2 < 0$. The state transforms from $(x_1, x_2, x_3, x_4, x_5)$ to
$$(x_1', x_2', x_3', x_4', x_5') = (x_1 + x_2,\\; -x_2,\\; x_3 + x_2,\\; x_4,\\; x_5).$$
We compute the new differences $d_i' = x_i' - x_{i+2}'$ and compare their squares to $d_i^2 = (x_i - x_{i+2})^2$:
- $d_1' = (x_1 + x_2) - (x_3 + x_2) = x_1 - x_3 = d_1 \\implies (d_1')^2 - d_1^2 = 0$.
- $d_2' = -x_2 - x_4 \\implies (d_2')^2 - d_2^2 = (x_2 + x_4)^2 - (x_2 - x_4)^2 = 4x_2 x_4$.
- $d_3' = (x_3 - x_5) + x_2 \\implies (d_3')^2 - d_3^2 = 2x_2(x_3 - x_5) + x_2^2$.
- $d_4' = (x_4 - x_1) - x_2 \\implies (d_4')^2 - d_4^2 = -2x_2(x_4 - x_1) + x_2^2$.
- $d_5' = x_5 + x_2 \\implies (d_5')^2 - d_5^2 = (x_5 + x_2)^2 - (x_5 - x_2)^2 = 4x_2 x_5$.

Summing all five changes gives:
$$\\Delta F = 4x_2 x_4 + 2x_2(x_3 - x_5) + x_2^2 - 2x_2(x_4 - x_1) + x_2^2 + 4x_2 x_5$$
$$= 2x_2(x_1 + x_2 + x_3 + x_4 + x_5) = 2x_2 S.$$

3. **Conclusion by descent:**
Since $x_2$ is a negative integer ($x_2 \\le -1$) and $S$ is a positive integer ($S \\ge 1$), every legal move satisfies
$$\\Delta F = 2x_2 S \\le -2 < 0.$$
Because $F$ is always a non-negative integer and strictly decreases by at least $2$ at each move, at most $\\lfloor F_0 / 2 \\rfloor$ moves can ever be performed (where $F_0$ is the initial value of $F$). Therefore the process must terminate in finitely many moves, at which point all five vertices carry non-negative integers.

**Marking Scheme (10 marks):**
- [1m] Observing and verifying that the total sum $S = \\sum_{i=1}^5 x_i > 0$ is invariant under every move.
- [4m] Defining a valid non-negative integer monovariant such as $F = \\sum_{i=1}^5 (x_i - x_{i+2})^2$ (or equivalently $F = \\sum_{i=1}^5 \\big(x_i^2 + (x_i + x_{i+1})^2\\big)$ or $\\sum_{i=1}^5 (x_i + x_{i+1} + x_{i+2})^2$).
- [4m] Computing the exact change $\\Delta F = 2 x_2 S$ accurately with full algebraic justification.
- [1m] Concluding termination from $F \\in \\mathbb{Z}_{\\ge 0}$ and $\\Delta F \\le -2 < 0$.`
      }
    ]
  },

  'exam-oly-r2-b': {
    moduleId: 'exam-oly-r2-b',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'SMO Open R2 B',
    title: 'Olympiad Round 2 — Proof Paper B (5 Qs · 50 Marks)',
    durationMins: 240,
    totalMarks: 50,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Algebraic Inequalities',
        prompt: `Let $a, b, c$ be positive real numbers such that $a + b + c = 3$. Prove that
$$\\frac{a^2}{a + 2b^2} + \\frac{b^2}{b + 2c^2} + \\frac{c^2}{c + 2a^2} \\ge 1,$$
and determine when equality holds.`,
        solution: `**Proof:**
1. **Algebraic rewrite (Reverse AM–GM setup):**
For each term, rewrite the fraction by subtracting from the numerator's linear part:
$$\\frac{a^2}{a + 2b^2} = a - \\frac{2ab^2}{a + 2b^2}.$$
Summing cyclically over $(a, b, c)$ and using $a + b + c = 3$, the desired inequality is equivalent to proving
$$\\frac{2ab^2}{a + 2b^2} + \\frac{2bc^2}{b + 2c^2} + \\frac{2ca^2}{c + 2a^2} \\le 2.$$

2. **Bounding each denominator via 3-term AM–GM:**
For positive reals $a, b$, apply the three-term AM–GM inequality to $a, b^2, b^2$:
$$a + 2b^2 = a + b^2 + b^2 \\ge 3\\sqrt[3]{a \\cdot b^2 \\cdot b^2} = 3 a^{1/3} b^{4/3}.$$
Dividing $2ab^2 > 0$ by this lower bound gives:
$$\\frac{2ab^2}{a + 2b^2} \\le \\frac{2ab^2}{3 a^{1/3} b^{4/3}} = \\frac{2}{3} (ab)^{2/3}.$$

3. **Linearising $(ab)^{2/3}$ via AM–GM and summing:**
Apply three-term AM–GM again to $ab, ab, 1$:
$$(ab)^{2/3} = \\sqrt[3]{ab \\cdot ab \\cdot 1} \\le \\frac{ab + ab + 1}{3} = \\frac{2ab + 1}{3}.$$
Combining both inequalities and summing cyclically yields:
$$\\sum_{\\text{cyc}} \\frac{2ab^2}{a + 2b^2} \\le \\frac{2}{3} \\sum_{\\text{cyc}} \\frac{2ab + 1}{3} = \\frac{4(ab + bc + ca) + 6}{9}.$$
Now, since $(a - b)^2 + (b - c)^2 + (c - a)^2 \\ge 0$ implies $3(ab + bc + ca) \\le (a + b + c)^2 = 9$, we have $ab + bc + ca \\le 3$.
Therefore,
$$\\sum_{\\text{cyc}} \\frac{2ab^2}{a + 2b^2} \\le \\frac{4(3) + 6}{9} = \\frac{18}{9} = 2.$$
Hence
$$\\frac{a^2}{a + 2b^2} + \\frac{b^2}{b + 2c^2} + \\frac{c^2}{c + 2a^2} = (a + b + c) - \\sum_{\\text{cyc}} \\frac{2ab^2}{a + 2b^2} \\ge 3 - 2 = 1.$$

4. **Equality case:**
Equality requires equality in every AM–GM step and in $ab + bc + ca \\le 3$: $a = b = c$, $ab = bc = ca = 1$, and $a = b^2$. Together with $a + b + c = 3$, equality holds if and only if $a = b = c = 1$.

**Marking Scheme (10 marks):**
- [2m] Rewriting $\\frac{a^2}{a + 2b^2} = a - \\frac{2ab^2}{a + 2b^2}$ and reducing the problem to $\\sum_{\\text{cyc}} \\frac{2ab^2}{a + 2b^2} \\le 2$.
- [3m] Applying 3-term AM–GM to $a + b^2 + b^2$ to deduce $\\frac{2ab^2}{a + 2b^2} \\le \\frac{2}{3}(ab)^{2/3}$.
- [3m] Bounding $(ab)^{2/3} \\le \\frac{2ab + 1}{3}$ (or applying Hölder/Power Mean to $\\sum (ab)^{2/3} \\le 3$) and using $ab + bc + ca \\le 3$ to complete the proof.
- [2m] Rigorously establishing that equality holds if and only if $a = b = c = 1$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Number Theory',
        prompt: `Let $a$ and $b$ be positive integers such that $4ab - 1$ divides $(4a^2 - 1)^2$. Prove that $a = b$.`,
        solution: `**Proof:**
1. **Symmetrising the divisibility condition:**
Observe that $\\gcd(b, 4ab - 1) = 1$, because $4a \\cdot b - (4ab - 1) = 1$.
Therefore $4ab - 1 \\mid (4a^2 - 1)^2$ holds if and only if $4ab - 1$ divides $b^2(4a^2 - 1)^2 = (4a^2 b - b)^2$.
Now rewrite the base modulo $4ab - 1$:
$$4a^2 b - b = a(4ab - 1) + (a - b) \\equiv a - b \\pmod{4ab - 1}.$$
Consequently,
$$4ab - 1 \\mid (a - b)^2.$$

2. **Minimal counterexample setup (Vieta Jumping):**
Since $a, b \\ge 1$, we have $4ab - 1 \\ge 3 > 0$, so
$$k = \\frac{(a - b)^2}{4ab - 1}$$
is a non-negative integer. If $k = 0$, then $(a - b)^2 = 0 \\implies a = b$ and we are done.

Suppose for contradiction that a solution exists with $a \\neq b$, so $k \\ge 1$.
Fix this positive integer $k$. Among all pairs of positive integers $(x, y)$ satisfying
$$(x - y)^2 = k(4xy - 1),$$
choose a pair $(a, b)$ that **minimises** $a + b$. Since $k \\ge 1$, we have $a \\neq b$; by symmetry of the equation in $x$ and $y$, assume without loss of generality that $a > b \\ge 1$.

3. **Jumping to a smaller root:**
Expand $(a - b)^2 = k(4ab - 1)$ as a quadratic in $a$:
$$a^2 - (4k + 2)ba + (b^2 + k) = 0.$$
Viewing $t^2 - (4k + 2)bt + (b^2 + k) = 0$ as a quadratic equation in $t$, one root is $t_1 = a$. Let $t_2 = a'$ be the second root. By Vieta's formulas:
$$a' = (4k + 2)b - a \\qquad \\text{and} \\qquad a' = \\frac{b^2 + k}{a}.$$
- From the first formula, $a' \\in \\mathbb{Z}$.
- From the second formula, since $b \\ge 1$, $k \\ge 1$, and $a \\ge 1$, we have $a' > 0$.
Thus $a'$ is a positive integer, and $(a', b)$ also satisfies $(a' - b)^2 = k(4a'b - 1)$.

4. **Deriving the contradiction:**
Since $a > b \\ge 1$, we have $a \\ge 2$, so $4ab - 1 \\ge 7 > 1$ and $0 < a - b < a + b$. Hence
$$k = \\frac{(a - b)^2}{4ab - 1} < (a - b)^2 < (a - b)(a + b) = a^2 - b^2.$$
Rearranging gives $b^2 + k < a^2$, and therefore
$$a' = \\frac{b^2 + k}{a} < \\frac{a^2}{a} = a.$$
Thus $(a', b)$ is a positive integer solution with $a' + b < a + b$, contradicting the minimality of $a + b$.

Hence $k = 0$ is forced, proving $a = b$.

**Marking Scheme (10 marks):**
- [3m] Multiplying by $b^2$ (justifying $\\gcd(b, 4ab - 1) = 1$) to deduce the symmetric divisibility $4ab - 1 \\mid (a - b)^2$.
- [2m] Setting $k = \\frac{(a - b)^2}{4ab - 1} \\ge 1$ and choosing a minimal solution $(a, b)$ with $a > b \\ge 1$ minimising $a + b$.
- [3m] Constructing the second root $a' = (4k + 2)b - a = \\frac{b^2 + k}{a}$ via Vieta's formulas and proving $a' \\in \\mathbb{Z}^+$.
- [2m] Proving $b^2 + k < a^2$ (hence $a' < a$), contradicting minimality and concluding $a = b$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Combinatorics',
        prompt: `Let $k \\ge 3$ be an integer.
(a) [6m] Prove that for any positive integer $n$ satisfying
$$\\binom{n}{k} 2^{1 - \\binom{k}{2}} < 1,$$
it is possible to colour each edge of the complete graph $K_n$ either red or blue such that $K_n$ contains no monochromatic complete subgraph $K_k$.
(b) [4m] Deduce that for every integer $k \\ge 3$, such a colouring exists when $n = \\left\\lfloor 2^{k/2} \\right\\rfloor$.`,
        solution: `**Proof:**
**(a) [6m] Probabilistic existence argument:**
If $n < k$, then $K_n$ contains no $K_k$ subgraph at all, so any colouring works trivially. Assume $n \\ge k$.

Colour each of the $\\binom{n}{2}$ edges of $K_n$ independently and uniformly at random: red with probability $\\frac{1}{2}$ and blue with probability $\\frac{1}{2}$.
For each subset $S \\subseteq V(K_n)$ of size $|S| = k$, let $A_S$ be the event that the $\\binom{k}{2}$ edges inside $S$ are all the same colour (either all red or all blue), and let $X_S$ be its indicator random variable ($X_S = 1$ if $A_S$ occurs, $0$ otherwise).

Since the $\\binom{k}{2}$ edges inside $S$ are coloured independently:
$$\\mathbb{P}(A_S) = \\left(\\frac{1}{2}\\right)^{\\binom{k}{2}} + \\left(\\frac{1}{2}\\right)^{\\binom{k}{2}} = 2 \\cdot 2^{-\\binom{k}{2}} = 2^{1 - \\binom{k}{2}}.$$

Let $X = \\sum_{|S|=k} X_S$ be the total number of monochromatic $K_k$ subgraphs in the random colouring. By linearity of expectation (equivalently, the union bound):
$$\\mathbb{E}[X] = \\sum_{|S|=k} \\mathbb{E}[X_S] = \\binom{n}{k} 2^{1 - \\binom{k}{2}} < 1.$$
Since $X$ takes only non-negative integer values and its expected value is strictly less than $1$, we must have $\\mathbb{P}(X = 0) > 0$. Therefore, there exists at least one $2$-colouring of the edges of $K_n$ with $X = 0$, i.e., containing no monochromatic $K_k$.

**(b) [4m] Verification for $n = \\lfloor 2^{k/2} \\rfloor$:**
Let $n = \\lfloor 2^{k/2} \\rfloor \\le 2^{k/2}$.
For $k = 3$, $n = \\lfloor 2\\sqrt{2} \\rfloor = 2 < 3$, so $\\binom{2}{3} = 0 < 1$ and the condition holds trivially.
For $k \\ge 4$, we have $n \\ge 4 > 1$, so $n(n - 1)\\cdots(n - k + 1) < n^k$, giving the strict bound $\\binom{n}{k} < \\frac{n^k}{k!}$.
Substituting $n \\le 2^{k/2}$ and $\\binom{k}{2} = \\frac{k^2 - k}{2}$:
$$\\binom{n}{k} 2^{1 - \\binom{k}{2}} < \\frac{n^k}{k!} \\cdot 2^{1 - \\frac{k^2 - k}{2}} \\le \\frac{2^{k^2/2}}{k!} \\cdot 2^{1 - \\frac{k^2}{2} + \\frac{k}{2}} = \\frac{2^{1 + k/2}}{k!}.$$
We show $\\frac{2^{1 + k/2}}{k!} < 1$ for all $k \\ge 4$ by induction on $k$:
- **Base case ($k = 4$):** $\\frac{2^3}{4!} = \\frac{8}{24} = \\frac{1}{3} < 1$.
- **Inductive step:** If $2^{1 + k/2} < k!$ for some $k \\ge 4$, then
$$2^{1 + (k+1)/2} = \\sqrt{2} \\cdot 2^{1 + k/2} < \\sqrt{2} \\cdot k! < (k + 1) \\cdot k! = (k + 1)!,$$
since $k + 1 \\ge 5 > \\sqrt{2}$.

Hence $\\binom{n}{k} 2^{1 - \\binom{k}{2}} < 1$ for every $k \\ge 3$ and $n = \\lfloor 2^{k/2} \\rfloor$, so by part (a) a valid colouring exists.

**Marking Scheme (10 marks):**
- [2m] Defining the uniform independent random $2$-colouring of $E(K_n)$ (and handling $n < k$).
- [2m] Computing $\\mathbb{P}(A_S) = 2^{1 - \\binom{k}{2}}$ for a fixed $k$-subset $S$.
- [2m] Applying linearity of expectation (or the union bound) to get $\\mathbb{E}[X] < 1 \\implies \\exists$ colouring with $X = 0$.
- [2m] Applying $\\binom{n}{k} < \\frac{n^k}{k!}$ with $n \\le 2^{k/2}$ to simplify to $\\frac{2^{1 + k/2}}{k!}$.
- [2m] Rigorously proving $\\frac{2^{1 + k/2}}{k!} < 1$ for all $k \\ge 4$ (and checking $k = 3$ separately).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Euclidean Geometry',
        prompt: `Two circles $\\Gamma_1$ and $\\Gamma_2$ intersect at two distinct points $M$ and $N$. Let $\\ell$ be a common tangent line to $\\Gamma_1$ and $\\Gamma_2$ that is closer to $M$ than to $N$, touching $\\Gamma_1$ at $A$ and $\\Gamma_2$ at $B$. The line through $M$ parallel to $\\ell$ intersects $\\Gamma_1$ again at $C$ and $\\Gamma_2$ again at $D$. Lines $CA$ and $DB$ intersect at $E$; lines $AN$ and $CD$ intersect at $P$; and lines $BN$ and $CD$ intersect at $Q$. Prove that $EP = EQ$.`,
        solution: `**Proof:**
We show that $M$ is the midpoint of segment $PQ$ and that $EM \\perp PQ$, so that $EM$ is the perpendicular bisector of $PQ$.

1. **Line $MN$ bisects segment $AB$:**
Let line $MN$ intersect line $AB$ ($= \\ell$) at $K$. Because $M$ and $N$ are the intersection points of $\\Gamma_1$ and $\\Gamma_2$, line $MN$ is the **radical axis** of $\\Gamma_1$ and $\\Gamma_2$.
Since $K$ lies on the radical axis, its powers with respect to $\\Gamma_1$ and $\\Gamma_2$ are equal:
$$KA^2 = KM \\cdot KN = KB^2 \\implies KA = KB.$$
Thus $K$ is the midpoint of segment $AB$. (Note that $K$ lies strictly between $A$ and $B$ because $M, N$ lie on the same side of $\\ell$ and the segment $AB$ separates the two tangency rays; moreover $K \\neq N$ since $\\ell$ is tangent to both circles.)

2. **$M$ is the midpoint of $PQ$ (Homothety at $N$):**
Consider the homothety $\\mathcal{H}$ centred at $N$ that maps the line $AB$ onto the parallel line $PQ$ ($= CD$).
Under $\\mathcal{H}$:
- $A \\mapsto AN \\cap CD = P$,
- $B \\mapsto BN \\cap CD = Q$,
- $K \\mapsto KN \\cap CD = MN \\cap CD = M$.
Since a homothety preserves midpoints and $K$ is the midpoint of $AB$, its image $M$ is the midpoint of $PQ$. Hence
$$PM = MQ.$$

3. **$E$ is the reflection of $M$ across line $AB$:**
In circle $\\Gamma_1$, the chord $CM$ is parallel to the tangent line $AB$ at $A$. Therefore, the diameter of $\\Gamma_1$ through $A$ is perpendicular to $AB$ and hence perpendicular to chord $CM$, which means it is the perpendicular bisector of $CM$. Consequently, $AC = AM$, so $\\triangle ACM$ is isosceles with
$$\\angle ACM = \\angle AMC.$$
Now let $E'$ be the reflection of $M$ across the line $AB$. Then $E'$ and $C$ lie on opposite sides of $AB$, and reflection across $AB$ gives $\\angle E'AB = \\angle MAB$.
Since $CM \\parallel AB$, alternate interior angles yield $\\angle MAB = \\angle AMC$. Combining with $\\angle AMC = \\angle ACM$ gives:
$$\\angle E'AB = \\angle ACM = \\angle CAB_{\\text{ext}},$$
where $E'$ and $C$ lie on opposite sides of $AB$ (specifically, $\\angle E'AB$ and $\\angle CAB$ are supplementary to the same angle, or directly: the directed ray $AE'$ makes the same angle with $AB$ as $CA$ makes with $CM \\parallel AB$). Thus $E', A, C$ are collinear!

By the exact same argument in circle $\\Gamma_2$ (where $DM \\parallel AB$ gives $BD = BM$), the points $E', B, D$ are also collinear.
Therefore $E' = CA \\cap DB = E$, meaning $E$ is the reflection of $M$ across $AB$.

4. **Conclusion:**
Because $E$ is the reflection of $M$ across $AB$, we have $EM \\perp AB$. Since $PQ \\parallel AB$, it follows that $EM \\perp PQ$.
Combined with $PM = MQ$, the line $EM$ is the perpendicular bisector of segment $PQ$, and therefore $EP = EQ$.

**Marking Scheme (10 marks):**
- [2m] Using the radical axis $MN$ (or Power of a Point at $K = MN \\cap AB$) to prove $KA = KB$.
- [2m] Using homothety centred at $N$ (or similar triangles $\\triangle NMP \\sim \\triangle NKA$ and $\\triangle NMQ \\sim \\triangle NKB$) to deduce $PM = MQ$.
- [3m] Proving $AC = AM$ and $BD = BM$ from $CD \\parallel \\ell$ and tangency at $A, B$.
- [2m] Proving $E$ is the reflection of $M$ across $AB$ (or directly proving $\\angle EAB = \\angle EBA$ / $EM \\perp AB$ via congruent triangles or reflection).
- [1m] Combining $EM \\perp PQ$ and $PM = MQ$ to conclude $EP = EQ$.`
      },
      {
        num: 5,
        marks: 10,
        topic: 'Combinatorial Geometry',
        prompt: `Let $S$ be a finite set of $n \\ge 3$ points in the plane, not all lying on a single straight line. Prove that there exists a straight line passing through **exactly two** points of $S$.`,
        solution: `**Proof:**
Call a straight line *connecting* if it passes through at least two points of $S$.

1. **Extremal choice:**
Consider the set $\\mathcal{F}$ of all ordered pairs $(P, \\ell)$ such that $P \\in S$, $\\ell$ is a connecting line, and $P \\notin \\ell$.
Because $S$ is finite, there are only finitely many connecting lines (at most $\\binom{n}{2}$), so $\\mathcal{F}$ is finite. Because the points of $S$ are not all collinear, for any two points $X, Y \\in S$ the connecting line $XY$ omits at least one point $Z \\in S$, so $\\mathcal{F}$ is non-empty.

Among all pairs $(P, \\ell) \\in \\mathcal{F}$, choose one that **minimises** the perpendicular distance $d(P, \\ell) > 0$.

2. **Proof by contradiction that $\\ell$ contains exactly two points of $S$:**
Suppose for contradiction that $\\ell$ passes through at least **three** distinct points of $S$.
Let $H$ be the foot of the perpendicular from $P$ to $\\ell$. The point $H$ divides $\\ell$ into two closed rays emanating from $H$ (with $H$ belonging to both rays). Since $|S \\cap \\ell| \\ge 3$, by the Pigeonhole Principle at least two distinct points of $S \\cap \\ell$ lie on the same closed ray starting at $H$.

Label two such points $B$ and $C$ so that $H, B, C$ appear in that order along the ray (allowing $B = H$, with $B \\neq C$). Thus $0 \\le HB < HC$, and hence $BC = HC - HB \\le HC$.

3. **Constructing a strictly smaller point–line distance:**
Consider the connecting line $\\ell' = PC$ and the point $B \\in S$. Since $P \\notin \\ell$ and $B, C$ are distinct points on $\\ell$, the point $B$ does not lie on $\\ell'$; hence $(B, \\ell') \\in \\mathcal{F}$.

Let $B'$ be the foot of the perpendicular from $B$ to $\\ell' = PC$.
Compare the right-angled triangles $\\triangle BB'C$ and $\\triangle PHC$:
- $\\angle BB'C = \\angle PHC = 90^\\circ$, and
- $\\angle B'CB = \\angle HCP$ (they share the acute angle at $C$).

Hence $\\triangle BB'C \\sim \\triangle PHC$ (by AA similarity), which gives
$$\\frac{d(B, \\ell')}{d(P, \\ell)} = \\frac{BB'}{PH} = \\frac{BC}{PC}.$$
In the right triangle $\\triangle PHC$, since $PH = d(P, \\ell) > 0$, the hypotenuse $PC$ is strictly longer than the leg $HC$:
$$BC \\le HC < PC.$$
Therefore
$$d(B, \\ell') = d(P, \\ell) \\cdot \\frac{BC}{PC} < d(P, \\ell),$$
contradicting the minimality of $d(P, \\ell)$ among all pairs in $\\mathcal{F}$.

Hence our assumption was false: the line $\\ell$ passes through **exactly two** points of $S$.

**Marking Scheme (10 marks):**
- [3m] Defining the finite, non-empty set $\\mathcal{F}$ of pairs $(P, \\ell)$ with $P \\notin \\ell$ and selecting a pair minimising the positive perpendicular distance $d(P, \\ell)$.
- [2m] Assuming $|S \\cap \\ell| \\ge 3$, dropping the perpendicular $PH$ to $\\ell$, and using Pigeonhole to find $B, C \\in S \\cap \\ell$ on the same closed ray from $H$ with $H, B, C$ in order (explicitly handling the $B = H$ case).
- [3m] Setting $\\ell' = PC$, verifying $B \\notin \\ell'$, and proving $\\triangle BB'C \\sim \\triangle PHC$ to get $\\frac{d(B, \\ell')}{d(P, \\ell)} = \\frac{BC}{PC}$.
- [2m] Justifying $BC \\le HC < PC$ rigorously to obtain $d(B, \\ell') < d(P, \\ell)$, completing the contradiction.`
      }
    ]
  }
};
