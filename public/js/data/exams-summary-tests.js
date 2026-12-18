// 10 Cross-Topic Summary Tests for 2027 GCE A-Level Mathematics
// 5 x H2 Mathematics (9758), 4 x H2 Further Mathematics (9649), 1 x H3 Mathematics (9820)
// Each test: 4 connected cross-topic synthesis questions, 35–40 marks, 65–90 minutes.

export const ALEVEL_SUMMARY_TESTS = {
  // =========================================================================
  // 1. 9758 Summary 1: Functions, Graphs, Inequalities & Series
  // =========================================================================
  'summary-9758-1': {
    moduleId: 'summary-9758-1',
    code: '9758 Summary 1',
    title: 'Functions, Graphs, Inequalities & Series (4 Qs · 35 Marks)',
    pillar: 'h2math',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 8,
        topic: 'Rational Inequalities, Logarithmic Substitution & Reciprocal Graph Asymptotes',
        prompt: `(a) [3m] Without using a calculator, solve the inequality $\\frac{x^2 - x - 6}{x - 1} \\ge 2$.
(b) [3m] Functions $f$ and $g$ are defined by $f(x) = \\frac{x^2 - x - 6}{x - 1}$ ($x \\in \\mathbb{R},\\; x \\neq 1$) and $g(x) = \\ln(x + 2)$ ($x \\in \\mathbb{R},\\; x > -2,\\; x \\neq e - 2$). Deduce the exact set of values of $x$ for which $fg(x) \\ge 2$.
(c) [2m] State the equations of all asymptotes of the curve $y = \\frac{x^2 - x - 6}{x - 1}$, and deduce the equations of all asymptotes and the $x$-intercept of the curve $y = \\frac{x - 1}{x^2 - x - 6}$.`,
        solution: `(a) Rearrange to compare with zero:
$$\\frac{x^2 - x - 6 - 2(x - 1)}{x - 1} \\ge 0 \\implies \\frac{x^2 - 3x - 4}{x - 1} \\ge 0 \\implies \\frac{(x - 4)(x + 1)}{x - 1} \\ge 0$$ [M1].
Critical values are $x = -1, 1, 4$ (with $x \\neq 1$) [M1].
Testing signs on each interval gives $-1 \\le x < 1$ or $x \\ge 4$ [A1].

(b) Let $u = g(x) = \\ln(x + 2)$. Then $fg(x) \\ge 2 \\iff \\frac{u^2 - u - 6}{u - 1} \\ge 2$ [M1].
From (a), $-1 \\le \\ln(x + 2) < 1$ or $\\ln(x + 2) \\ge 4$ [M1].
Exponentiating gives $e^{-1} \\le x + 2 < e$ or $x + 2 \\ge e^4$, hence $e^{-1} - 2 \\le x < e - 2$ or $x \\ge e^4 - 2$ (all satisfying $x > -2$ and $x \\neq e - 2$) [A1].
**ECF:** Award the second M1 if the student substitutes $\\ln(x + 2)$ consistently into their solution intervals from (a); A1 requires the exact intervals from (a).

(c) Performing division: $\\frac{x^2 - x - 6}{x - 1} = x - \\frac{6}{x - 1}$, so $y = \\frac{x^2 - x - 6}{x - 1}$ has vertical asymptote $x = 1$ and oblique asymptote $y = x$ [B1].
Since $x^2 - x - 6 = (x - 3)(x + 2)$, the reciprocal curve $y = \\frac{x - 1}{(x - 3)(x + 2)}$ has vertical asymptotes $x = -2$ and $x = 3$, horizontal asymptote $y = 0$, and closed $x$-intercept $(1, 0)$ [B1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 9,
        topic: 'Parametric Inverse Function, Discriminant Analysis & Geometric Series',
        prompt: `The function $f$ is defined by $f(x) = (x - a)^2 + 3a - 2$ for $x \\in \\mathbb{R},\\; x \\ge a$, where $a > 0$ is a real constant.
(a) [3m] Find $f^{-1}(x)$ and state its domain in terms of $a$.
(b) [3m] Find the exact range of values of $a$ for which the curves $y = f(x)$ and $y = f^{-1}(x)$ intersect at two distinct points.
(c) [3m] An infinite geometric series has first term $12$ and common ratio $r = \\frac{a}{2}$, where $a$ lies in the range found in (b). Show that the series converges for all such $a$, and find the exact range of possible values of its sum to infinity $S_\\infty$.`,
        solution: `(a) Let $y = (x - a)^2 + 3a - 2$. Then $(x - a)^2 = y - 3a + 2 \\implies x = a + \\sqrt{y - 3a + 2}$ (taking the positive root since $x \\ge a$) [M1].
Thus $f^{-1}(x) = a + \\sqrt{x - 3a + 2}$ [A1],
with domain $D_{f^{-1}} = R_f = [3a - 2, \\infty)$ [B1].

(b) Since $f$ is strictly increasing on $[a, \\infty)$, intersections of $y = f(x)$ and $y = f^{-1}(x)$ lie on $y = x$, so $(x - a)^2 + 3a - 2 = x \\implies x^2 - (2a + 1)x + (a^2 + 3a - 2) = 0$ [M1].
For two distinct real roots, discriminant $\\Delta = (2a + 1)^2 - 4(a^2 + 3a - 2) = 9 - 8a > 0 \\iff a < \\frac{9}{8}$ [M1].
Let $h(x) = x^2 - (2a + 1)x + a^2 + 3a - 2$. Its line of symmetry is $x = a + \\frac{1}{2} > a$, so both roots lie in $[a, \\infty)$ if and only if $h(a) \\ge 0 \\iff 3a - 2 \\ge a \\iff a \\ge 1$. Hence $1 \\le a < \\frac{9}{8}$ [A1].
**ECF:** Independent of (a); withhold A1 if the boundary check $a \\ge 1$ is omitted.

(c) For $1 \\le a < \\frac{9}{8}$, the common ratio satisfies $\\frac{1}{2} \\le r < \\frac{9}{16}$. Since $|r| < 1$, the geometric series converges [B1].
The sum to infinity is $S_\\infty = \\frac{12}{1 - r} = \\frac{12}{1 - a/2} = \\frac{24}{2 - a}$ [M1].
As $S_\\infty$ is strictly increasing with $a$ on $\\left[1, \\frac{9}{8}\\right)$: at $a = 1$, $S_\\infty = 24$; as $a \\to \\frac{9}{8}^-$, $S_\\infty \\to \\frac{24}{7/8} = \\frac{192}{7}$. Hence $24 \\le S_\\infty < \\frac{192}{7}$ [A1].
**ECF:** Award M1 and follow-through for evaluating $S_\\infty = \\frac{24}{2 - a}$ at the endpoints of the student's interval from (b) provided $|r| < 1$ holds on it; A1 requires the exact interval $\\left[24, \\frac{192}{7}\\right)$.`
      },
      {
        num: 3,
        marks: 9,
        topic: 'Parametric Rational Curve, Modulus Intersections & Graph Transformations',
        prompt: `The curve $C_k$ has equation $y = f(x) = \\frac{x^2 + kx + 4}{x - 2}$ for $x \\neq 2$, where $k \\in \\mathbb{R}$ is a constant.
(a) [3m] Express $y$ in the form $x + (k + 2) + \\frac{2k + 8}{x - 2}$, and find the range of values of $k$ for which $C_k$ has two distinct stationary points.
(b) [3m] Taking $k = -2$, find the coordinates of the stationary points of $C_{-2}$, and hence determine the exact value of $m$ for which the curve $y = |f(x)|$ intersects the horizontal line $y = m$ at exactly $3$ distinct points.
(c) [3m] With $k = -2$, describe a sequence of transformations that maps $y = f(x)$ onto $y = 2f(3x - 1) - 4$, and state the equations of all asymptotes of $y = 2f(3x - 1) - 4$.`,
        solution: `(a) Dividing: $\\frac{(x - 2)(x + k + 2) + (2k + 8)}{x - 2} = x + (k + 2) + \\frac{2k + 8}{x - 2}$ [B1].
Differentiating: $\\frac{dy}{dx} = 1 - \\frac{2k + 8}{(x - 2)^2} = 0 \\implies (x - 2)^2 = 2k + 8$ [M1].
For two distinct real solutions (with $x \\neq 2$), $2k + 8 > 0 \\iff k > -4$ [A1].

(b) For $k = -2$, $f(x) = x + \\frac{4}{x - 2}$. Stationary points satisfy $(x - 2)^2 = 4 \\implies x = 4$ or $x = 0$, giving local minimum $(4, 6)$ and local maximum $(0, -2)$ [B1].
For $y = |f(x)|$: on $x > 2$, $f(x) \\ge 6 > 0$ is unchanged (local min at $(4, 6)$); on $x < 2$, $f(x) \\le -2 < 0$, so reflecting in the $x$-axis gives an upper branch with local minimum at $(0, 2)$ and vertical asymptote $x = 2$ [M1].
Cutting $y = |f(x)|$ with $y = m$: $m = 6$ intersects the $x < 2$ branch twice and is tangent to the $x > 2$ branch at $(4, 6)$, yielding exactly $3$ distinct intersections. Hence $m = 6$ [A1].
**ECF:** Award M1 for reflecting the negative branch of the student's $C_{-2}$ and comparing the two local minimum heights; A1 requires $m = 6$.

(c) A valid sequence is: (1) translate $1$ unit in the $+x$ direction ($f(x - 1)$); (2) scale parallel to the $x$-axis by factor $\\frac{1}{3}$ ($f(3x - 1)$); (3) scale parallel to the $y$-axis by factor $2$ ($2f(3x - 1)$); (4) translate $4$ units in the $-y$ direction ($2f(3x - 1) - 4$) [B1].
For $C_{-2}$, asymptotes are $x = 2$ and $y = x$. Under $x_{\\text{new}} = \\frac{x + 1}{3}$ and $y_{\\text{new}} = 2y - 4$: vertical asymptote becomes $3x - 1 = 2 \\implies x = 1$ [B1],
and oblique asymptote becomes $y = 2(3x - 1) - 4 = 6x - 6$ [A1].
**ECF:** Independent of (b); award B1 for transforming the vertical asymptote consistently with the student's sequence.`
      },
      {
        num: 4,
        marks: 9,
        topic: 'Series from $S_n$, Geometric Progression Comparison & Threshold Inequality',
        prompt: `The sum of the first $n$ terms of a sequence $u_1, u_2, u_3, \\dots$ is given by $S_n = 2n^2 + 3n - 1$ for all positive integers $n$.
(a) [3m] Find an expression for $u_n$ in terms of $n$ for $n \\ge 2$, and determine whether your formula holds for $n = 1$.
(b) [3m] Show that $u_2, u_3, u_4, \\dots$ forms an arithmetic progression, stating its first term and common difference, and evaluate $\\sum_{r=2}^{30} u_r$.
(c) [3m] A geometric progression $v_1, v_2, v_3, \\dots$ has first term $v_1 = 200$ and common ratio $0.8$. Find the least positive integer $n$ such that $S_n$ exceeds the sum of the first $n$ terms of the geometric progression.`,
        solution: `(a) For $n \\ge 2$, $u_n = S_n - S_{n-1} = (2n^2 + 3n - 1) - [2(n - 1)^2 + 3(n - 1) - 1]$ [M1]
$= (2n^2 + 3n - 1) - (2n^2 - n - 2) = 4n + 1$ [A1].
For $n = 1$, $u_1 = S_1 = 2(1)^2 + 3(1) - 1 = 4$, whereas the formula gives $4(1) + 1 = 5 \\neq 4$, so the formula does NOT hold for $n = 1$ [B1].

(b) For $n \\ge 2$, $u_{n+1} - u_n = [4(n + 1) + 1] - (4n + 1) = 4$, which is a constant independent of $n$. Hence $u_2, u_3, \\dots$ is an AP with first term $u_2 = 9$ and common difference $d = 4$ [B1].
Using $S_n$: $\\sum_{r=2}^{30} u_r = S_{30} - u_1 = [2(30)^2 + 3(30) - 1] - 4$ [M1]
$= 1889 - 4 = 1885$ [A1].
**ECF:** Award M1 for evaluating $\\sum_{r=2}^{30} u_r$ consistently using either $S_{30} - u_1$ or the AP sum formula with the student's $u_2, d$ from (a); A1 requires $1885$.

(c) Sum of first $n$ terms of the GP is $V_n = \\frac{200(1 - 0.8^n)}{1 - 0.8} = 1000(1 - 0.8^n)$ [B1].
We require $2n^2 + 3n - 1 > 1000(1 - 0.8^n)$ [M1].
Using GC table:
- At $n = 21$: $S_{21} = 944 < V_{21} \\approx 990.78$;
- At $n = 22$: $S_{22} = 1033 > V_{22} \\approx 992.62$.
Hence the least positive integer is $n = 22$ [A1].
**ECF:** Independent of (a) and (b) since $S_n$ is given in the stem.`
      }
    ]
  },

  // =========================================================================
  // 2. 9758 Summary 2: 3D Vectors & Cartesian Complex Numbers
  // =========================================================================
  'summary-9758-2': {
    moduleId: 'summary-9758-2',
    code: '9758 Summary 2',
    title: '3D Vectors & Cartesian Complex Numbers (4 Qs · 35 Marks)',
    pillar: 'h2math',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 8,
        topic: 'Conjugate Root Theorem, Quartic Factorisation & Argand-Vector Geometry',
        prompt: `The polynomial $P(z)$ is given by $P(z) = z^4 - 6z^3 + 18z^2 - 30z + 25$.
(a) [2m] Verify that $z = 1 + 2i$ is a root of $P(z) = 0$, and explain why $1 - 2i$ is also a root.
(b) [3m] Find all remaining roots of $P(z) = 0$ in Cartesian form $a + bi$, and plot all four roots on an Argand diagram.
(c) [3m] The four roots are represented by points $A, B, C, D$ in the Argand diagram. Show that $ABCD$ is an isosceles trapezium, and find its exact area and the exact cosine of its interior acute angle.`,
        solution: `(a) $(1 + 2i)^2 = -3 + 4i$, $(1 + 2i)^3 = -11 - 2i$, $(1 + 2i)^4 = -7 - 24i$.
$P(1 + 2i) = (-7 - 24i) - 6(-11 - 2i) + 18(-3 + 4i) - 30(1 + 2i) + 25 = (-7 + 66 - 54 - 30 + 25) + (-24 + 12 + 72 - 60)i = 0$ [B1].
Since all coefficients of $P(z)$ are real, non-real roots occur in complex conjugate pairs, so $1 - 2i$ is also a root [B1].

(b) Quadratic factor: $(z - (1 + 2i))(z - (1 - 2i)) = (z - 1)^2 + 4 = z^2 - 2z + 5$ [M1].
Factorising $P(z) = (z^2 - 2z + 5)(z^2 - 4z + 5) = 0$ [M1].
Solving $z^2 - 4z + 5 = 0$ gives $(z - 2)^2 = -1 \\implies z = 2 + i$ or $z = 2 - i$. The four points on the Argand diagram are $A(1, 2)$, $B(1, -2)$, $C(2, -1)$, $D(2, 1)$ [A1].
**ECF:** Independent of (a).

(c) $\\overrightarrow{AB} = \\begin{pmatrix} 0 \\\\ -4 \\end{pmatrix}$ and $\\overrightarrow{DC} = \\begin{pmatrix} 0 \\\\ -2 \\end{pmatrix}$ are parallel (both vertical, lengths $4$ and $2$), while non-parallel legs $\\overrightarrow{AD} = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ and $\\overrightarrow{BC} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ have equal length $|\\overrightarrow{AD}| = |\\overrightarrow{BC}| = \\sqrt{2}$, so $ABCD$ is an isosceles trapezium [B1].
Perpendicular distance between $x = 1$ and $x = 2$ is $h = 1$, so Area $= \\frac{1}{2}(4 + 2)(1) = 3$ [A1].
Acute interior angle $\\angle DAB$: $\\cos(\\angle DAB) = \\frac{\\overrightarrow{AD} \\cdot \\overrightarrow{AB}}{|\\overrightarrow{AD}||\\overrightarrow{AB}|} = \\frac{1(0) + (-1)(-4)}{\\sqrt{2}(4)} = \\frac{4}{4\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ [A1].
**ECF:** Award B1 if the student uses dot products and lengths consistently on their four Argand points from (b); both A1 marks require the exact roots from (b).`
      },
      {
        num: 2,
        marks: 9,
        topic: 'Foot of Perpendicular, Reflection in a 3D Line & Parametric Plane Distance',
        prompt: `The line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$, and the point $A$ has coordinates $(4, -2, -3)$.
(a) [3m] Find the coordinates of the foot of the perpendicular $F$ from $A$ to $l$, and hence find the exact shortest distance from $A$ to $l$.
(b) [2m] Find the coordinates of $A'$, the reflection of $A$ in $l$.
(c) [4m] A plane $\\Pi$ contains $l$ and is parallel to the vector $\\begin{pmatrix} 1 \\\\ k \\\\ 1 \\end{pmatrix}$, where $k \\in \\mathbb{R}$. Find a Cartesian equation of $\\Pi$ in terms of $k$, and determine the exact values of $k$ for which the perpendicular distance from $A$ to $\\Pi$ is $\\frac{3}{\\sqrt{5}}$.`,
        solution: `(a) Let $\\overrightarrow{OF} = \\begin{pmatrix} 1 + 2\\lambda \\\\ -2 + \\lambda \\\\ 3 - 2\\lambda \\end{pmatrix}$, so $\\overrightarrow{AF} = \\begin{pmatrix} 2\\lambda - 3 \\\\ \\lambda \\\\ 6 - 2\\lambda \\end{pmatrix}$.
Since $\\overrightarrow{AF} \\perp \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$: $2(2\\lambda - 3) + 1(\\lambda) - 2(6 - 2\\lambda) = 0 \\implies 9\\lambda - 18 = 0 \\implies \\lambda = 2$ [M1].
Thus $F$ has coordinates $(5, 0, -1)$ [A1].
$\\overrightarrow{AF} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$, so shortest distance $= |\\overrightarrow{AF}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$ [A1].

(b) Since $F$ is the midpoint of $AA'$, $\\overrightarrow{OA'} = 2\\overrightarrow{OF} - \\overrightarrow{OA} = 2\\begin{pmatrix} 5 \\\\ 0 \\\\ -1 \\end{pmatrix} - \\begin{pmatrix} 4 \\\\ -2 \\\\ -3 \\end{pmatrix}$ [M1]
$= \\begin{pmatrix} 6 \\\\ 2 \\\\ 1 \\end{pmatrix}$, so $A'(6, 2, 1)$ [A1].
**ECF:** Award M1 and follow-through for $2\\overrightarrow{OF} - \\overrightarrow{OA}$ using the student's $F$ from (a); A1 requires $(6, 2, 1)$.

(c) Normal to $\\Pi$: $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ k \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 + 2k \\\\ -4 \\\\ 2k - 1 \\end{pmatrix}$ [M1].
Using point $(1, -2, 3) \\in l$: $(1 + 2k)(1) - 4(-2) + (2k - 1)(3) = 8k + 6$, so $\\Pi: (1 + 2k)x - 4y + (2k - 1)z = 8k + 6$ [A1].
Distance from $A(4, -2, -3)$ to $\\Pi$:
$$\\frac{|(1 + 2k)(4) - 4(-2) + (2k - 1)(-3) - (8k + 6)|}{\\sqrt{(1 + 2k)^2 + (-4)^2 + (2k - 1)^2}} = \\frac{|9 - 6k|}{\\sqrt{8k^2 + 18}} = \\frac{3}{\\sqrt{5}}$$ [M1].
Squaring: $5 \\cdot 9(3 - 2k)^2 = 9(8k^2 + 18) \\implies 5(9 - 12k + 4k^2) = 8k^2 + 18 \\implies 12k^2 - 60k + 27 = 0 \\implies 4k^2 - 20k + 9 = 0 \\implies (2k - 1)(2k - 9) = 0$.
Hence $k = \\frac{1}{2}$ or $k = \\frac{9}{2}$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 3,
        marks: 9,
        topic: 'Complex Quadratic Equations, Non-Obvious Deduction & Plane Intersection',
        prompt: `(a) [4m] Solve the equation $z^2 - (3 + i)z + (2 + 2i) = 0$, expressing your answers in the form $a + bi$. Hence deduce the roots of $w^2 - (1 - 3i)w - (2 + 2i) = 0$.
(b) [5m] The planes $\\Pi_1$ and $\\Pi_2$ have equations $x + 2y - z = 4$ and $2x - y + 3z = 3$ respectively. Find a vector equation of the line of intersection $L$ of $\\Pi_1$ and $\\Pi_2$, the acute angle between $\\Pi_1$ and $\\Pi_2$ (to $0.1^\\circ$), and the exact coordinates of the point on $L$ that is closest to the origin $O$.`,
        solution: `(a) Using the quadratic formula: discriminant $\\Delta = (3 + i)^2 - 4(2 + 2i) = (8 + 6i) - (8 + 8i) = -2i$ [M1].
Setting $(p + qi)^2 = -2i$ gives $p^2 - q^2 = 0$ and $2pq = -2$, so $p + qi = \\pm(1 - i)$. Thus $z = \\frac{(3 + i) \\pm (1 - i)}{2}$, giving $z = 2$ or $z = 1 + i$ [A1].
Substitute $z = iw$ into $z^2 - (3 + i)z + (2 + 2i) = 0$: $-w^2 - (3i - 1)w + (2 + 2i) = 0 \\iff w^2 - (1 - 3i)w - (2 + 2i) = 0$ [M1].
Hence $w = \\frac{z}{i} = -iz$, yielding $w = -2i$ or $w = 1 - i$ [A1].

(b) Direction of $L$: $\\mathbf{d} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -5 \\\\ -5 \\end{pmatrix} \\parallel \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$ [M1].
Setting $z = 0$: $x + 2y = 4$ and $2x - y = 3 \\implies x = 2, y = 1$, so $L: \\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$, $t \\in \\mathbb{R}$ [A1].
Acute angle $\\theta$ between $\\Pi_1$ and $\\Pi_2$: $\\cos\\theta = \\frac{|(1)(2) + (2)(-1) + (-1)(3)|}{\\sqrt{1^2+2^2+(-1)^2}\\sqrt{2^2+(-1)^2+3^2}} = \\frac{3}{\\sqrt{6}\\sqrt{14}} = \\frac{3}{\\sqrt{84}}$, so $\\theta = 70.9^\\circ$ [A1].
For closest point $P$ on $L$ to $O$: $\\overrightarrow{OP} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix} = 0 \\implies (2 + t) - (1 - t) - (-t) = 0 \\implies 3t + 1 = 0 \\implies t = -\\frac{1}{3}$ [M1].
Hence $P$ has coordinates $\\left(\\frac{5}{3},\\; \\frac{4}{3},\\; \\frac{1}{3}\\right)$ [A1].
**ECF:** Parts (a) and (b) are independent; within (b), award the final M1 for projecting $O$ onto the student's own line $L$, while the final A1 requires exact $\\left(\\frac{5}{3}, \\frac{4}{3}, \\frac{1}{3}\\right)$.`
      },
      {
        num: 4,
        marks: 9,
        topic: 'Abstract 3D Vectors, Ratio Theorem Optimization & Tetrahedron Volume',
        prompt: `Relative to an origin $O$, the points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively, where $|\\mathbf{a}| = 3$, $|\\mathbf{b}| = 4$, and $\\angle AOB = 60^\\circ$.
(a) [3m] Find the exact values of $|2\\mathbf{a} - \\mathbf{b}|$ and the area of triangle $OAB$.
(b) [3m] The point $P$ lies on the line segment $AB$ such that $AP : PB = \\mu : (1 - \\mu)$, where $0 < \\mu < 1$. Express $\\overrightarrow{OP}$ in terms of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mu$, and find the exact value of $\\mu$ for which $|\\overrightarrow{OP}|$ is minimised.
(c) [3m] The point $C$ has position vector $\\mathbf{c} = \\mathbf{a} \\times \\mathbf{b}$. State the geometric relationship between $\\overrightarrow{OC}$ and the plane $OAB$, and find the exact volume of the tetrahedron $OABC$.`,
        solution: `(a) $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos 60^\\circ = 3(4)\\left(\\frac{1}{2}\\right) = 6$ [B1].
$|2\\mathbf{a} - \\mathbf{b}|^2 = 4|\\mathbf{a}|^2 - 4(\\mathbf{a} \\cdot \\mathbf{b}) + |\\mathbf{b}|^2 = 4(9) - 4(6) + 16 = 28 \\implies |2\\mathbf{a} - \\mathbf{b}| = 2\\sqrt{7}$ [A1].
Area of $\\triangle OAB = \\frac{1}{2}|\\mathbf{a} \\times \\mathbf{b}| = \\frac{1}{2}(3)(4)\\sin 60^\\circ = 3\\sqrt{3}$ [A1].

(b) By the ratio theorem, $\\overrightarrow{OP} = (1 - \\mu)\\mathbf{a} + \\mu\\mathbf{b}$ [B1].
$|\\overrightarrow{OP}|^2 = (1 - \\mu)^2|\\mathbf{a}|^2 + 2\\mu(1 - \\mu)(\\mathbf{a} \\cdot \\mathbf{b}) + \\mu^2|\\mathbf{b}|^2 = 9(1 - 2\\mu + \\mu^2) + 12(\\mu - \\mu^2) + 16\\mu^2 = 13\\mu^2 - 6\\mu + 9$ [M1].
Completing the square (or setting $\\frac{d}{d\\mu}(13\\mu^2 - 6\\mu + 9) = 26\\mu - 6 = 0$) gives minimum at $\\mu = \\frac{3}{13}$ (which lies in $(0, 1)$) [A1].
**ECF:** Award M1 for expanding $|\\overrightarrow{OP}|^2$ using the student's $\\mathbf{a} \\cdot \\mathbf{b}$ from (a); A1 requires $\\mu = \\frac{3}{13}$.

(c) Since $\\mathbf{c} = \\mathbf{a} \\times \\mathbf{b}$, $\\overrightarrow{OC}$ is perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$, hence perpendicular to the plane $OAB$ [B1].
Thus the perpendicular height of tetrahedron $OABC$ above base $OAB$ is $|\\mathbf{c}| = |\\mathbf{a} \\times \\mathbf{b}| = 3(4)\\sin 60^\\circ = 6\\sqrt{3}$ [M1].
Volume $= \\frac{1}{3} \\times \\text{Area}(\\triangle OAB) \\times |\\mathbf{c}| = \\frac{1}{3}(3\\sqrt{3})(6\\sqrt{3}) = 18$ [A1].
**ECF:** Award M1 for $\\frac{1}{3} \\times (\\text{student's Area from (a)}) \\times |\\mathbf{a} \\times \\mathbf{b}|$; A1 requires $18$.`
      }
    ]
  },

  // =========================================================================
  // 3. 9758 Summary 3: Differentiation, Maclaurin, Integration & ODEs
  // =========================================================================
  'summary-9758-3': {
    moduleId: 'summary-9758-3',
    code: '9758 Summary 3',
    title: 'Differentiation, Maclaurin, Integration & ODEs (4 Qs · 40 Marks)',
    pillar: 'h2math',
    examType: 'summary',
    durationMins: 75,
    totalMarks: 40,
    questions: [
      {
        num: 1,
        marks: 9,
        topic: 'Implicit Differentiation, Maclaurin Series & Definite Integral Approximation',
        prompt: `Given that $y = \\ln(1 + \\sin x)$ for $-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$,
(a) [3m] show that $e^y \\frac{d^2 y}{dx^2} + e^y \\left(\\frac{dy}{dx}\\right)^2 + e^y = 1$.
(b) [3m] Hence find the Maclaurin series of $y$ up to and including the term in $x^3$.
(c) [3m] Use your series from (b) to estimate $\\int_0^{0.2} \\ln(1 + \\sin x)\\,dx$ to $5$ decimal places, and verify your coefficient of $x^3$ directly using standard series expansions.`,
        solution: `(a) From $y = \\ln(1 + \\sin x)$, we have $e^y = 1 + \\sin x$ [M1].
Differentiating with respect to $x$: $e^y \\frac{dy}{dx} = \\cos x$ [M1].
Differentiating again: $e^y \\frac{d^2y}{dx^2} + e^y \\left(\\frac{dy}{dx}\\right)^2 = -\\sin x = 1 - e^y$, so $e^y \\frac{d^2y}{dx^2} + e^y \\left(\\frac{dy}{dx}\\right)^2 + e^y = 1$ [A1].

(b) Differentiating the identity in (a): $e^y \\frac{d^3y}{dx^3} + 3e^y \\frac{dy}{dx}\\frac{d^2y}{dx^2} + e^y\\left(\\frac{dy}{dx}\\right)^3 + e^y\\frac{dy}{dx} = 0$ [M1].
At $x = 0$: $y(0) = \\ln 1 = 0$ ($e^y = 1$), $y'(0) = \\cos 0 = 1$, $y''(0) + 1 + 1 = 1 \\implies y''(0) = -1$, and $y'''(0) + 3(1)(-1) + 1 + 1 = 0 \\implies y'''(0) = 1$ [M1].
Hence $y = x - \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots$ [A1].
**ECF:** None needed for (a) since the differential identity is given in the prompt.

(c) $\\int_0^{0.2} \\left(x - \\frac{x^2}{2} + \\frac{x^3}{6}\\right) dx = \\left[\\frac{x^2}{2} - \\frac{x^3}{6} + \\frac{x^4}{24}\\right]_0^{0.2} = 0.02 - \\frac{0.008}{6} + \\frac{0.0016}{24} \\approx 0.01873$ (to $5$ d.p.) [A1].
Direct verification: $\\sin x = x - \\frac{x^3}{6} + \\dots$, so $\\ln(1 + \\sin x) = \\left(x - \\frac{x^3}{6}\\right) - \\frac{1}{2}\\left(x - \\frac{x^3}{6}\\right)^2 + \\frac{1}{3}x^3 + \\dots$ [M1]
$= x - \\frac{1}{2}x^2 + \\left(-\\frac{1}{6} + \\frac{1}{3}\\right)x^3 + \\dots = x - \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots$, matching the $x^3$ coefficient $\\frac{1}{6}$ [A1].
**ECF:** Award M1 for integrating the student's Maclaurin polynomial from (b) on $[0, 0.2]$; A1 requires $0.01873$ and exact verification of $\\frac{1}{6}$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Parametric First Derivative, Tangent Intersection & Related Rates',
        prompt: `A curve $C$ is defined parametrically by
$$x = t^2 + 4t, \\qquad y = t^3 - 3t, \\qquad t \\in \\mathbb{R}.$$
(a) [3m] Find $\\frac{dy}{dx}$ in terms of $t$, and find the exact coordinates of all points on $C$ where the tangent is parallel to the $x$-axis or parallel to the $y$-axis.
(b) [4m] Find the equation of the tangent to $C$ at the origin ($t = 0$), and determine the exact coordinates of the other point where this tangent meets $C$ again.
(c) [3m] A particle moves along $C$ such that its $x$-coordinate increases at a constant rate of $8\\text{ units s}^{-1}$. Find the exact rate of change of its $y$-coordinate when $t = 2$.`,
        solution: `(a) $\\frac{dx}{dt} = 2t + 4$ and $\\frac{dy}{dt} = 3t^2 - 3$, so $\\frac{dy}{dx} = \\frac{3(t^2 - 1)}{2(t + 2)}$ ($t \\neq -2$) [M1].
Tangent parallel to $x$-axis: $\\frac{dy}{dt} = 0$ (with $\\frac{dx}{dt} \\neq 0$) $\\implies t = 1$ or $t = -1$, giving $(5, -2)$ and $(-3, 2)$ [A1].
Tangent parallel to $y$-axis: $\\frac{dx}{dt} = 0$ (with $\\frac{dy}{dt} \\neq 0$) $\\implies t = -2$, giving $(-4, -2)$ [A1].

(b) At $t = 0$: $(x, y) = (0, 0)$ and $\\frac{dy}{dx} = -\\frac{3}{4}$, so tangent is $y = -\\frac{3}{4}x$, i.e. $4y + 3x = 0$ [M1].
Substituting $x = t^2 + 4t$ and $y = t^3 - 3t$: $4(t^3 - 3t) + 3(t^2 + 4t) = 0$ [M1]
$\\implies 4t^3 + 3t^2 = 0 \\implies t^2(4t + 3) = 0$ [M1].
The other intersection occurs at $t = -\\frac{3}{4}$, giving $x = \\frac{9}{16} - 3 = -\\frac{39}{16}$ and $y = -\\frac{27}{64} + \\frac{9}{4} = \\frac{117}{64}$, i.e. $\\left(-\\frac{39}{16},\\; \\frac{117}{64}\\right)$ [A1].
**ECF:** Award the first two M1 marks for finding the tangent at $t = 0$ from the student's $\\frac{dy}{dx}$ in (a) and substituting the parametric equations; the final M1 and A1 require $t = -\\frac{3}{4}$ and exact coordinates.

(c) At $t = 2$: $\\frac{dx}{dt} = 2(2) + 4 = 8$. Since $\\frac{dx}{dt_{\\text{time}}} = 8$, by the chain rule $\\frac{dt}{d\\tau} = \\frac{dx/d\\tau}{dx/dt} = \\frac{8}{8} = 1$ (or directly $\\frac{dy}{d\\tau} = \\frac{dy}{dx} \\cdot \\frac{dx}{d\\tau}$) [M1].
At $t = 2$, $\\frac{dy}{dx} = \\frac{3(4 - 1)}{2(2 + 2)} = \\frac{9}{8}$ [M1].
Hence $\\frac{dy}{d\\tau} = \\frac{9}{8} \\times 8 = 9\\text{ units s}^{-1}$ [A1].
**ECF:** Award M1 for applying $\\frac{dy}{d\\tau} = \\frac{dy}{dx} \\cdot 8$ with the student's $\\frac{dy}{dx}$ from (a); A1 requires $9\\text{ units s}^{-1}$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Stationary Points, Exact Area & Integration by Parts Volume of Revolution',
        prompt: `The region $R$ is bounded by the curve $y = \\frac{\\ln x}{x}$, the $x$-axis, and the vertical line $x = e^2$ for $1 \\le x \\le e^2$.
(a) [3m] Find the exact coordinates of the stationary point of $y = \\frac{\\ln x}{x}$ ($x > 0$) and determine its nature.
(b) [3m] Find the exact area of $R$.
(c) [4m] Find the exact volume of the solid generated when $R$ is rotated through $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) Differentiating by the quotient rule: $\\frac{dy}{dx} = \\frac{x(1/x) - \\ln x}{x^2} = \\frac{1 - \\ln x}{x^2}$ [M1].
Setting $\\frac{dy}{dx} = 0 \\implies \\ln x = 1 \\implies x = e$, giving stationary point $\\left(e,\\; \\frac{1}{e}\\right)$ [A1].
Since $1 - \\ln x > 0$ for $0 < x < e$ and $1 - \\ln x < 0$ for $x > e$ (or $\\frac{d^2y}{dx^2}\\big|_{x=e} = -\\frac{1}{e^3} < 0$), it is a local maximum [A1].

(b) Area $= \\int_1^{e^2} \\frac{\\ln x}{x}\\,dx$ [M1].
Let $u = \\ln x$, $du = \\frac{1}{x}\\,dx$: $\\int_0^2 u\\,du = \\left[\\frac{u^2}{2}\\right]_0^2$ [M1]
$= 2$ [A1].
**ECF:** Independent of (a).

(c) Volume $V = \\pi \\int_1^{e^2} \\frac{(\\ln x)^2}{x^2}\\,dx$ [M1].
Integrate by parts with $u = (\\ln x)^2$, $dv = x^{-2}\\,dx \\implies du = \\frac{2\\ln x}{x}\\,dx$, $v = -\\frac{1}{x}$:
$$\\int \\frac{(\\ln x)^2}{x^2}\\,dx = -\\frac{(\\ln x)^2}{x} + 2\\int \\frac{\\ln x}{x^2}\\,dx$$ [M1].
Integrate by parts again with $u_2 = \\ln x$, $dv_2 = x^{-2}\\,dx$:
$$\\int \\frac{\\ln x}{x^2}\\,dx = -\\frac{\\ln x}{x} + \\int x^{-2}\\,dx = -\\frac{\\ln x}{x} - \\frac{1}{x}$$ [M1].
Combining and evaluating from $1$ to $e^2$:
$$V = \\pi \\left[-\\frac{(\\ln x)^2 + 2\\ln x + 2}{x}\\right]_1^{e^2} = \\pi \\left(-\\frac{4 + 4 + 2}{e^2} - (-2)\\right) = \\pi\\left(2 - \\frac{10}{e^2}\\right)$$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 4,
        marks: 11,
        topic: 'Contextual Population Harvesting ODE, Partial Fractions & Limiting Analysis',
        prompt: `The population $P$ (in thousands) of a fish stock in a managed reservoir at time $t$ years ($t \\ge 0$) is modelled by the differential equation
$$\\frac{dP}{dt} = 0.01 P(80 - P) - 12.$$
(a) [2m] Factorise $0.01 P(80 - P) - 12$ completely and hence state the two equilibrium populations of the model.
(b) [5m] Given that initially $P = 30$ when $t = 0$, solve the differential equation to express $P$ explicitly in terms of $t$.
(c) [2m] State the limiting population as $t \\to \\infty$, and find the exact time $t$ at which $P = 50$.
(d) [2m] Sketch the solution curve for $P(0) = 30$, and on the same axes sketch the behaviour if instead $P(0) = 15$, explaining why the model becomes invalid after a finite time in the latter case.`,
        solution: `(a) $0.01 P(80 - P) - 12 = -0.01(P^2 - 80P + 1200) = -0.01(P - 20)(P - 60)$ [M1].
Setting $\\frac{dP}{dt} = 0$ gives equilibrium populations $P = 20$ ($20\\,000$ fish) and $P = 60$ ($60\\,000$ fish) [A1].

(b) Separating variables (for $20 < P < 60$): $\\int \\frac{1}{(P - 20)(60 - P)}\\,dP = \\int 0.01\\,dt$ [M1].
Partial fractions: $\\frac{1}{(P - 20)(60 - P)} = \\frac{1}{40}\\left(\\frac{1}{P - 20} + \\frac{1}{60 - P}\\right)$ [M1].
Integrating: $\\frac{1}{40}\\ln\\left(\\frac{P - 20}{60 - P}\\right) = 0.01t + C \\implies \\frac{P - 20}{60 - P} = A e^{0.4t}$ [M1].
At $t = 0, P = 30$: $A = \\frac{30 - 20}{60 - 30} = \\frac{1}{3}$ [M1].
Solving for $P$: $3(P - 20) = (60 - P)e^{0.4t} \\implies P(3 + e^{0.4t}) = 60(1 + e^{0.4t})$, so $P = \\frac{60(1 + e^{0.4t})}{3 + e^{0.4t}}$ [A1].
**ECF:** Award the first M1 and partial fractions M1 for separating variables with the student's factorisation from (a); final A1 requires the exact closed form.

(c) Dividing numerator and denominator by $e^{0.4t}$: $P = \\frac{60(e^{-0.4t} + 1)}{3e^{-0.4t} + 1} \\to 60$ as $t \\to \\infty$ (limiting population $60\\,000$ fish) [B1].
When $P = 50$: $\\frac{50 - 20}{60 - 50} = \\frac{1}{3}e^{0.4t} \\implies e^{0.4t} = 9 \\implies t = \\frac{\\ln 9}{0.4} = 5\\ln 3$ years [A1].
**ECF:** Award A1 for solving $P(t) = 50$ consistently from the student's formula in (b) provided it is invertible and yields $t > 0$.

(d) For $P(0) = 30$: smooth S-shaped curve increasing monotonically from $(0, 30)$ and approaching the horizontal asymptote $P = 60$ from below [B1].
For $P(0) = 15 < 20$: $\\frac{dP}{dt} = -0.01(P - 20)(P - 60) < 0$ everywhere for $P < 20$ and becomes more negative as $P$ decreases, so $P(t)$ drops steeply to $0$ in finite time and would become negative thereafter, which is impossible for a biological population [B1].
**ECF:** Independent of (b) and (c).`
      }
    ]
  },

  // =========================================================================
  // 4. 9758 Summary 4: Probability, Binomial & Normal Distributions
  // =========================================================================
  'summary-9758-4': {
    moduleId: 'summary-9758-4',
    code: '9758 Summary 4',
    title: 'Probability, Binomial & Normal Distributions (4 Qs · 35 Marks)',
    pillar: 'h2math',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 8,
        topic: 'Permutations with Restrictions, Combinations & Conditional Probability',
        prompt: `A robotics club consists of $5$ Year 1 students, $4$ Year 2 students, and $3$ mentors, all distinct.
(a) [3m] Find the number of ways all $12$ people can stand in a single row so that all $4$ Year 2 students stand together and no two mentors are adjacent.
(b) [3m] A committee of $5$ people is chosen at random from the $12$ members. Find the exact probability that the committee contains at least $1$ mentor and at least $2$ Year 1 students.
(c) [2m] Given that the randomly chosen committee of $5$ contains at least $1$ mentor, find the exact probability that it contains all $3$ mentors.`,
        solution: `(a) Group the $4$ Year 2 students as $1$ block; together with the $5$ Year 1 students, there are $6$ units to arrange in $6!$ ways, and the $4$ Year 2 students arrange internally in $4!$ ways [M1].
This creates $7$ slots into which the $3$ distinct mentors can be placed in $^7P_3 = 7 \\times 6 \\times 5 = 210$ ways [M1].
Total arrangements $= 6! \\times 4! \\times 210 = 720 \\times 24 \\times 210 = 3\\,628\\,800$ [A1].

(b) Total committees $= \\binom{12}{5} = 792$ [B1].
Let $M$ be the number of mentors ($1 \\le M \\le 3$) and $Y_1$ be the number of Year 1 students ($2 \\le Y_1 \\le 5 - M$):
- $M = 1$: $\\binom{3}{1}\\left[\\binom{5}{2}\\binom{4}{2} + \\binom{5}{3}\\binom{4}{1} + \\binom{5}{4}\\binom{4}{0}\\right] = 3(60 + 40 + 5) = 315$;
- $M = 2$: $\\binom{3}{2}\\left[\\binom{5}{2}\\binom{4}{1} + \\binom{5}{3}\\binom{4}{0}\\right] = 3(40 + 10) = 150$;
- $M = 3$: $\\binom{3}{3}\\binom{5}{2}\\binom{4}{0} = 10$ [M1].
Total favourable $= 315 + 150 + 10 = 475$, so probability $= \\frac{475}{792}$ [A1].
**ECF:** Independent of (a).

(c) Committees with at least $1$ mentor $= \\binom{12}{5} - \\binom{9}{5} = 792 - 126 = 666$; committees with all $3$ mentors $= \\binom{3}{3}\\binom{9}{2} = 36$ [M1].
Conditional probability $= \\frac{36}{666} = \\frac{2}{37}$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 9,
        topic: 'Contextual Discrete Probability, Nested Trials & Expected Value',
        prompt: `A specialty coffee roaster packs beans into bags. Each bag independently contains a golden voucher with constant probability $p$.
(a) [3m] In a pack of $12$ randomly selected bags, the probability of finding exactly $1$ golden voucher is $3$ times the probability of finding no golden vouchers. Show that $p = 0.2$.
(b) [3m] A cafe buys $1$ pack of $12$ bags each week for $4$ independent weeks. Find the probability that in at least $3$ of the $4$ weeks, the cafe receives at least $3$ golden vouchers.
(c) [3m] Each golden voucher is worth $\\$15$. In addition, if a pack of $12$ bags contains no golden vouchers at all, the roaster gives a $\\$5$ consolation credit. Let $W$ be the total dollar value received from one pack of $12$ bags. Find $E(W)$ to the nearest cent.`,
        solution: `(a) Let $X$ be the number of golden vouchers in $12$ bags; then $X \\sim B(12, p)$ [B1].
$P(X = 1) = 3P(X = 0) \\implies 12p(1 - p)^{11} = 3(1 - p)^{12}$ [M1].
Since $0 < p < 1$, divide by $3(1 - p)^{11}$: $4p = 1 - p \\implies 5p = 1 \\implies p = 0.2$ [A1].

(b) For one week with $X \\sim B(12, 0.2)$:
$q = P(X \\ge 3) = 1 - P(X \\le 2) = 1 - (0.8^{12} + 12(0.2)(0.8)^{11} + 66(0.2)^2(0.8)^{10}) = 0.441654$ [M1].
Let $K$ be the number of weeks (out of $4$) with at least $3$ vouchers; then $K \\sim B(4, 0.441654)$ [M1].
$P(K \\ge 3) = \\binom{4}{3}q^3(1 - q) + q^4 \\approx 0.19242 + 0.03803 = 0.230$ (to $3$ s.f.) [A1].
**ECF:** None needed for $p = 0.2$ (given in (a)); within (b), award the second M1 if the student forms $B(4, q)$ with their own $q \\in (0, 1)$.

(c) Define indicator $I = 1$ if $X = 0$ and $0$ otherwise. Then $W = 15X + 5I$ [M1].
By linearity of expectation, $E(W) = 15E(X) + 5P(X = 0) = 15(12 \\times 0.2) + 5(0.8)^{12}$ [M1]
$= 36 + 5(0.0687195) = 36.3436 \\approx \\$36.34$ [A1].
**ECF:** Independent of (b).`
      },
      {
        num: 3,
        marks: 9,
        topic: 'Normal Parameter Recovery, Compound Probability & Conditional Normal',
        prompt: `The masses $M$ (in grams) of avocados harvested from Farm A follow a normal distribution with mean $\\mu$ and standard deviation $\\sigma$. It is known that $15\\%$ of avocados have mass less than $180\\text{ g}$ and $10\\%$ have mass greater than $230\\text{ g}$.
(a) [3m] Find the values of $\\mu$ and $\\sigma$ to $2$ decimal places.
(b) [3m] An avocado is classified as Grade A if its mass exceeds $220\\text{ g}$. Find the probability that a randomly chosen avocado is Grade A, and hence find the probability that in a crate of $15$ randomly chosen avocados, more than $4$ are Grade A.
(c) [3m] Find the probability that a randomly chosen avocado has mass exceeding $235\\text{ g}$, given that it is Grade A.`,
        solution: `(a) Standardising: $\\frac{180 - \\mu}{\\sigma} = \\Phi^{-1}(0.15) = -1.03643$ and $\\frac{230 - \\mu}{\\sigma} = \\Phi^{-1}(0.90) = 1.28155$ [M1].
Subtracting: $\\frac{50}{\\sigma} = 2.31798 \\implies \\sigma = 21.5705 \\approx 21.57\\text{ g}$ [A1].
Then $\\mu = 180 + 1.03643(21.5705) = 202.3563 \\approx 202.36\\text{ g}$ [A1].

(b) $p_A = P(M > 220) = P\\left(Z > \\frac{220 - 202.3563}{21.5705}\\right) = P(Z > 0.81795) = 0.20669 \\approx 0.207$ [A1].
Let $Y$ be the number of Grade A avocados in $15$; then $Y \\sim B(15, 0.20669)$ [M1].
$P(Y > 4) = 1 - P(Y \\le 4) = 0.18192 \\approx 0.182$ [A1].
**ECF:** Award M1 for setting up $B(15, p_A)$ with the student's $p_A$ from their $(\\mu, \\sigma)$ in (a); A1 requires $0.182$.

(c) $P(M > 235 \\mid M > 220) = \\frac{P(M > 235)}{P(M > 220)}$ [M1].
$P(M > 235) = P\\left(Z > \\frac{235 - 202.3563}{21.5705}\\right) = P(Z > 1.51335) = 0.06510$ [M1].
Hence conditional probability $= \\frac{0.06510}{0.20669} = 0.3149 \\approx 0.315$ [A1].
**ECF:** Award both M1 marks for using $\\frac{P(M > 235)}{P(M > 220)}$ consistently with the student's $(\\mu, \\sigma)$ from (a); A1 requires $0.315$.`
      },
      {
        num: 4,
        marks: 9,
        topic: 'Linear Combinations of Independent Normal RVs & Packing Threshold',
        prompt: `A food manufacturer sells jam in small jars and large jars. The masses (in grams) of small jars and large jars follow independent normal distributions $S \\sim N(250, 8^2)$ and $L \\sim N(520, 12^2)$ respectively.
(a) [3m] Find the probability that the total mass of $2$ randomly chosen small jars exceeds the mass of $1$ randomly chosen large jar by at most $10\\text{ g}$.
(b) [3m] Find the probability that the mass of $1$ randomly chosen large jar is more than twice the mass of $1$ randomly chosen small jar.
(c) [3m] A shipping carton of fixed empty mass $180\\text{ g}$ is packed with $n$ randomly chosen small jars. Find the greatest positive integer $n$ such that the probability that the total packed mass exceeds $3000\\text{ g}$ is less than $0.05$.`,
        solution: `(a) Let $D = S_1 + S_2 - L$. Then $E(D) = 250 + 250 - 520 = -20$ and $\\operatorname{Var}(D) = 8^2 + 8^2 + 12^2 = 272$ [M1].
So $D \\sim N(-20, 272)$ [M1].
$P(D \\le 10) = P\\left(Z \\le \\frac{10 - (-20)}{\\sqrt{272}}\\right) = P(Z \\le 1.8190) = 0.966$ (to $3$ s.f.) [A1].

(b) Let $W = L - 2S$. Then $E(W) = 520 - 2(250) = 20$ and $\\operatorname{Var}(W) = 12^2 + 2^2(8^2) = 144 + 256 = 400$ [M1].
So $W \\sim N(20, 20^2)$ [M1].
$P(W > 0) = P\\left(Z > \\frac{0 - 20}{20}\\right) = P(Z > -1) = 0.841$ (to $3$ s.f.) [A1].
**ECF:** Independent of (a).

(c) Total packed mass $T = 180 + S_1 + \\dots + S_n \\sim N(180 + 250n,\\; 64n)$ [M1].
We require $P(T > 3000) < 0.05 \\iff \\frac{3000 - (180 + 250n)}{8\\sqrt{n}} > 1.64485$ [M1].
Checking integer values via GC:
- At $n = 11$: $P(T > 3000) = P\\left(Z > \\frac{70}{8\\sqrt{11}}\\right) = P(Z > 2.638) = 0.00417 < 0.05$;
- At $n = 12$: $P(T > 3000) = P\\left(Z > \\frac{-180}{8\\sqrt{12}}\\right) = P(Z > -6.495) \\approx 1.000 > 0.05$.
Hence the greatest integer is $n = 11$ [A1].
**ECF:** Independent of (a) and (b).`
      }
    ]
  },

  // =========================================================================
  // 5. 9758 Summary 5: Sampling, CLT, Hypothesis Testing & Regression
  // =========================================================================
  'summary-9758-5': {
    moduleId: 'summary-9758-5',
    code: '9758 Summary 5',
    title: 'Sampling, CLT, Hypothesis Testing & Regression (4 Qs · 35 Marks)',
    pillar: 'h2math',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 8,
        topic: 'Central Limit Theorem, Coded Unbiased Estimates & Sample Size Justification',
        prompt: `The delivery time $T$ (in minutes) of orders from an online grocer has an unknown distribution with population mean $42.5$ and population variance $36$.
(a) [3m] Explain why the sample mean $\\bar{T}$ of $60$ randomly chosen deliveries can be approximated by a normal distribution, stating its parameters, and find $P(\\bar{T} > 44)$.
(b) [3m] In a separate audit of $50$ randomly selected deliveries, the recorded times $x_i$ satisfy $\\sum (x_i - 40) = 145$ and $\\sum (x_i - 40)^2 = 2180$. Calculate the unbiased estimates of the population mean and population variance.
(c) [2m] Explain why a random sample of size $50$ is preferred over a sample of size $10$ when testing a claim about the mean delivery time if $T$ is strongly right-skewed.`,
        solution: `(a) Since the sample size $n = 60$ is sufficiently large, by the Central Limit Theorem $\\bar{T} \\sim N\\left(42.5,\\; \\frac{36}{60}\\right) = N(42.5, 0.6)$ approximately [B1].
Standardising: $P(\\bar{T} > 44) = P\\left(Z > \\frac{44 - 42.5}{\\sqrt{0.6}}\\right) = P(Z > 1.9365)$ [M1]
$= 0.0264$ (to $3$ s.f.) [A1].

(b) Unbiased estimate of population mean: $\\bar{x} = 40 + \\frac{145}{50} = 42.9$ [A1].
Unbiased estimate of population variance: $s^2 = \\frac{1}{49}\\left(2180 - \\frac{145^2}{50}\\right) = \\frac{1759.5}{49}$ [M1]
$= 35.908 \\approx 35.9$ (to $3$ s.f.) [A1].
**ECF:** Independent of (a).

(c) With $n = 10$ from a strongly right-skewed population, $\\bar{T}$ is not approximately normal so a $z$-test is invalid; with $n = 50$, the Central Limit Theorem ensures $\\bar{T}$ is approximately normal [B1].
Furthermore, $\\operatorname{Var}(\\bar{T}) = \\frac{\\sigma^2}{n}$ is smaller for $n = 50$, giving a more precise estimate of $\\mu$ [B1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 9,
        topic: 'Two-Tailed 1-Sample $z$-Test, $p$-Value Comparison & Critical Region',
        prompt: `A precision machine cuts steel rods whose lengths $X$ (in mm) are normally distributed with standard deviation $1.8\\text{ mm}$ and target mean $120.0\\text{ mm}$.
(a) [5m] A quality engineer measures $25$ randomly selected rods and obtains a sample mean of $119.25\\text{ mm}$. Carry out a test at the $5\\%$ significance level to determine whether the mean rod length differs from $120.0\\text{ mm}$.
(b) [2m] State whether your conclusion would change if the test were conducted at the $2\\%$ significance level, justifying your answer using the $p$-value from (a).
(c) [2m] Find the set of values of the sample mean $\\bar{x}$ (for a random sample of $25$ rods) that would lead to rejection of the null hypothesis at the $1\\%$ significance level.`,
        solution: `(a) Let $\\mu$ be the population mean rod length (in mm).
$H_0: \\mu = 120.0$ vs $H_1: \\mu \\neq 120.0$ (two-tailed, $\\alpha = 0.05$) [B1].
Under $H_0$, $\\bar{X} \\sim N\\left(120.0,\\; \\frac{1.8^2}{25}\\right) = N(120.0,\\; 0.36^2)$ [M1].
Test statistic: $z = \\frac{119.25 - 120.0}{0.36} = -2.0833$ [A1].
Two-tailed $p$-value $= 2P(Z < -2.0833) = 0.03722 \\approx 0.0372$ [A1].
Since $p = 0.0372 < 0.05$, we reject $H_0$; there is sufficient evidence at the $5\\%$ level that the mean rod length differs from $120.0\\text{ mm}$ [A1].

(b) At the $2\\%$ significance level ($\\alpha = 0.02$), since $p = 0.0372 > 0.02$, we do not reject $H_0$ [M1].
Thus the conclusion DOES change: there is insufficient evidence at the $2\\%$ level that the mean rod length differs from $120.0\\text{ mm}$ [A1].
**ECF:** Award M1 and follow-through A1 for comparing the student's $p$-value from (a) correctly against $0.02$.

(c) For a two-tailed test at $\\alpha = 0.01$, $|z| > 2.57583$, so $\\left|\\frac{\\bar{x} - 120.0}{0.36}\\right| > 2.57583$ [M1].
Hence $\\bar{x} < 120.0 - 0.9273 = 119.07\\text{ mm}$ or $\\bar{x} > 120.0 + 0.9273 = 120.93\\text{ mm}$ (to $2$ d.p.) [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 3,
        marks: 9,
        topic: 'One-Tailed Large-Sample $z$-Test (Coded Data) & $p$-Value Meaning',
        prompt: `A smartphone manufacturer claims that the mean battery life $L$ (in hours) of a new model is at least $18.0\\text{ hours}$. A consumer group tests $64$ randomly selected phones and records $\\sum (l_i - 18) = -38.4$ and $\\sum (l_i - 18)^2 = 295.0$.
(a) [2m] Calculate the unbiased estimates of the population mean and population variance of $L$.
(b) [5m] Test at the $5\\%$ significance level whether the manufacturer's claim is overstated.
(c) [2m] Explain in the context of this question what the $p$-value obtained in (b) represents, and state why no assumption about the normality of $L$ is needed.`,
        solution: `(a) Unbiased estimate of mean: $\\bar{l} = 18 + \\frac{-38.4}{64} = 17.4\\text{ hours}$ [A1].
Unbiased estimate of variance: $s^2 = \\frac{1}{63}\\left(295.0 - \\frac{(-38.4)^2}{64}\\right) = \\frac{271.96}{63} = 4.3168 \\approx 4.32$ [A1].

(b) Let $\\mu$ be the population mean battery life (in hours).
$H_0: \\mu = 18.0$ vs $H_1: \\mu < 18.0$ (left-tailed, $\\alpha = 0.05$) [B1].
Since $n = 64$ is large, by CLT under $H_0$, $\\bar{L} \\sim N\\left(18.0,\\; \\frac{4.3168}{64}\\right)$ approximately [M1].
Test statistic: $z = \\frac{17.4 - 18.0}{\\sqrt{4.3168 / 64}} = -2.31025 \\approx -2.31$ [A1].
$p$-value $= P(Z < -2.31025) = 0.01044 \\approx 0.0104$ [A1].
Since $p = 0.0104 < 0.05$, we reject $H_0$; there is sufficient evidence at the $5\\%$ level that the mean battery life is less than $18.0\\text{ hours}$ (the manufacturer's claim is overstated) [A1].
**ECF:** Award M1 for computing $z = \\frac{\\bar{l} - 18}{\\sqrt{s^2/64}}$ with the student's $\\bar{l}, s^2$ from (a); all A1 marks require the exact values from (a).

(c) Assuming the true mean battery life is $18.0\\text{ hours}$, the $p$-value ($0.0104$) is the probability of observing a sample mean of $17.4\\text{ hours}$ or less from a random sample of $64$ phones [B1].
No normality assumption for $L$ is required because $n = 64$ is sufficiently large for the Central Limit Theorem to guarantee that $\\bar{L}$ is approximately normal [B1].
**ECF:** Independent of numerical errors in (a) and (b).`
      },
      {
        num: 4,
        marks: 9,
        topic: 'Correlation, Exponential Linearisation, Least Squares Regression & Reliability',
        prompt: `In a cooling experiment, the excess temperature $\\theta\\,(^\\circ\\text{C})$ of a heated metal block is recorded at time $t$ (minutes):

| $t$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| $\\theta$ | $60.0$ | $44.5$ | $33.2$ | $24.6$ | $18.4$ | $13.7$ | $10.1$ |

(a) [2m] Calculate the product-moment correlation coefficient between $t$ and $\\theta$, and between $t$ and $\\ln\\theta$. State which model, $\\theta = a + bt$ or $\\theta = A e^{kt}$, is better supported by the data.
(b) [3m] Find the equation of the least squares regression line of $\\ln\\theta$ on $t$, and hence express $\\theta$ in the form $A e^{kt}$, giving $A$ and $k$ to $3$ significant figures.
(c) [2m] Use your model from (b) to estimate $\\theta$ when $t = 5$ and when $t = 25$, commenting on the reliability of each estimate.
(d) [2m] Explain why the regression line of $t$ on $\\ln\\theta$ should not be used to estimate $\\theta$ when $t = 5$, and state the coordinates of the point through which both regression lines pass.`,
        solution: `(a) From GC: $r(t, \\theta) = -0.970$ (to $3$ s.f.) and $r(t, \\ln\\theta) = -1.000$ ($-0.99999$) [B1].
Since $|r(t, \\ln\\theta)| = 0.99999$ is closer to $1$ than $|r(t, \\theta)| = 0.970$, the exponential model $\\theta = A e^{kt}$ is better supported [A1].

(b) Regression line of $\\ln\\theta$ on $t$ from GC: $\\ln\\theta = 4.09375 - 0.14807t$ [M1].
Exponentiating: $\\theta = e^{4.09375} e^{-0.14807t}$ [M1].
Hence $A = 60.0$ and $k = -0.148$, giving $\\theta = 60.0 e^{-0.148t}$ (to $3$ s.f.) [A1].
**ECF:** Independent of (a).

(c) At $t = 5$: $\\theta \\approx 59.9645 e^{-0.14807(5)} = 28.6^\\circ\\text{C}$. Reliable because $t = 5$ lies within the data range $[0, 12]$ (interpolation) and $|r| \\approx 1$ [B1].
At $t = 25$: $\\theta \\approx 59.9645 e^{-0.14807(25)} = 1.48^\\circ\\text{C}$. Unreliable because $t = 25$ lies far outside $[0, 12]$ (extrapolation), where the exponential relationship may no longer hold [B1].
**ECF:** Award B1 for each estimate computed consistently from the student's model in (b) together with the correct interpolation/extrapolation justification.

(d) Time $t$ is the controlled (independent) variable and $\\ln\\theta$ is the response (dependent) variable, so vertical errors in $\\ln\\theta$ must be minimised via the regression line of $\\ln\\theta$ on $t$ rather than $t$ on $\\ln\\theta$ [B1].
Both regression lines pass through the mean point $(\\bar{t}, \\overline{\\ln\\theta}) = (6,\\; 3.21)$ (exact $3.2053$) [B1].
**ECF:** Independent of (a)–(c).`
      }
    ]
  },

  // =========================================================================
  // 6. 9649 Summary 1: Polar Curves, Complex Roots & Numerical Methods
  // =========================================================================
  'summary-9649-1': {
    moduleId: 'summary-9649-1',
    code: '9649 Summary 1',
    title: 'Polar Curves, Complex Roots & Numerical Methods (4 Qs · 40 Marks)',
    pillar: 'h2fm',
    examType: 'summary',
    durationMins: 75,
    totalMarks: 40,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Cardioid Polar Tangents, Enclosed Area & Arc Length Bisection',
        prompt: `A curve $C$ has polar equation $r = a(1 + \\cos\\theta)$ for $0 \\le \\theta \\le \\pi$, where $a > 0$ is a constant.
(a) [3m] Find the exact polar coordinates of the point on $C$ (with $0 < \\theta < \\pi$) where the tangent to $C$ is parallel to the initial line.
(b) [3m] Find the exact area of the region enclosed by $C$ and the initial line.
(c) [4m] Show that the arc length of $C$ from $\\theta = 0$ to $\\theta = \\pi$ is $4a$, and find the exact value of $\\theta$ that bisects this arc length.`,
        solution: `(a) $y = r\\sin\\theta = a(\\sin\\theta + \\sin\\theta\\cos\\theta) = a\\sin\\theta + \\frac{a}{2}\\sin 2\\theta$ [M1].
Tangent parallel to initial line requires $\\frac{dy}{d\\theta} = a(\\cos\\theta + \\cos 2\\theta) = a(2\\cos^2\\theta + \\cos\\theta - 1) = a(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0$ [M1].
For $0 < \\theta < \\pi$, $\\cos\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$ (and $\\frac{dx}{d\\theta} = -a(\\sin\\theta + \\sin 2\\theta) = -a\\sqrt{3} \\neq 0$), with $r = a\\left(1 + \\frac{1}{2}\\right) = \\frac{3a}{2}$. Polar coordinates: $\\left(\\frac{3a}{2},\\; \\frac{\\pi}{3}\\right)$ [A1].

(b) Area $A = \\frac{1}{2}\\int_0^\\pi r^2\\,d\\theta = \\frac{a^2}{2}\\int_0^\\pi (1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta$ [M1]
$= \\frac{a^2}{2}\\int_0^\\pi \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right) d\\theta = \\frac{a^2}{2}\\left[\\frac{3}{2}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^\\pi$ [M1]
$= \\frac{3\\pi a^2}{4}$ [A1].
**ECF:** Independent of (a).

(c) $\\frac{dr}{d\\theta} = -a\\sin\\theta$, so $r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2 = a^2(1 + 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta) = 2a^2(1 + \\cos\\theta) = 4a^2\\cos^2\\frac{\\theta}{2}$ [M1].
Since $\\cos\\frac{\\theta}{2} \\ge 0$ for $0 \\le \\theta \\le \\pi$, the arc length from $0$ to $\\theta$ is $s(\\theta) = \\int_0^\\theta 2a\\cos\\frac{t}{2}\\,dt = \\left[4a\\sin\\frac{t}{2}\\right]_0^\\theta = 4a\\sin\\frac{\\theta}{2}$ [M1].
Setting $\\theta = \\pi$ gives total length $s(\\pi) = 4a\\sin\\frac{\\pi}{2} = 4a$ [A1].
Bisecting the arc length: $4a\\sin\\frac{\\theta}{2} = 2a \\implies \\sin\\frac{\\theta}{2} = \\frac{1}{2} \\implies \\frac{\\theta}{2} = \\frac{\\pi}{6} \\implies \\theta = \\frac{\\pi}{3}$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Complex Roots, Real Quadratic Factorisation & Exact Trigonometric Surds',
        prompt: `Consider the equation $z^5 + 1 = 0$.
(a) [3m] Find all $5$ roots of $z^5 + 1 = 0$ in exponential form $e^{i\\theta}$, where $-\\pi < \\theta \\le \\pi$, and represent them on an Argand diagram.
(b) [4m] Factorise $z^5 + 1$ into one real linear factor and two real quadratic factors, and hence show that $\\cos\\frac{\\pi}{5} + \\cos\\frac{3\\pi}{5} = \\frac{1}{2}$ and $\\cos\\frac{\\pi}{5}\\cos\\frac{3\\pi}{5} = -\\frac{1}{4}$.
(c) [3m] Deduce the exact value of $\\cos\\frac{\\pi}{5}$ in surd form, and evaluate $\\prod_{k=0}^{4} (2 - w_k)$, where $w_0, w_1, w_2, w_3, w_4$ denote the five roots of $z^5 + 1 = 0$.`,
        solution: `(a) Write $z^5 = -1 = e^{i(\\pi + 2k\\pi)}$ for $k \\in \\mathbb{Z}$ [M1].
Thus $z = e^{i\\frac{(2k + 1)\\pi}{5}}$. Choosing $k = -2, -1, 0, 1, 2$ for $-\\pi < \\theta \\le \\pi$ gives $e^{-i\\frac{3\\pi}{5}},\\; e^{-i\\frac{\\pi}{5}},\\; e^{i\\frac{\\pi}{5}},\\; e^{i\\frac{3\\pi}{5}},\\; e^{i\\pi} (= -1)$ [A1].
Argand diagram shows $5$ points equally spaced on the unit circle $|z| = 1$ at arguments $\\pm\\frac{\\pi}{5}, \\pm\\frac{3\\pi}{5}, \\pi$, forming a regular pentagon with one vertex at $(-1, 0)$ [B1].

(b) Pairing conjugate roots: $(z - e^{i\\theta})(z - e^{-i\\theta}) = z^2 - 2z\\cos\\theta + 1$ [M1].
Hence $z^5 + 1 = (z + 1)\\left(z^2 - 2z\\cos\\frac{\\pi}{5} + 1\\right)\\left(z^2 - 2z\\cos\\frac{3\\pi}{5} + 1\\right)$ [A1].
Expanding and comparing coefficients of $z^4$: $1 - 2\\left(\\cos\\frac{\\pi}{5} + \\cos\\frac{3\\pi}{5}\\right) = 0 \\implies \\cos\\frac{\\pi}{5} + \\cos\\frac{3\\pi}{5} = \\frac{1}{2}$ [A1].
Comparing coefficients of $z^3$: $4\\cos\\frac{\\pi}{5}\\cos\\frac{3\\pi}{5} + 2 - 2\\left(\\cos\\frac{\\pi}{5} + \\cos\\frac{3\\pi}{5}\\right) = 0 \\implies 4\\cos\\frac{\\pi}{5}\\cos\\frac{3\\pi}{5} + 2 - 1 = 0 \\implies \\cos\\frac{\\pi}{5}\\cos\\frac{3\\pi}{5} = -\\frac{1}{4}$ [A1].
**ECF:** Award M1 for pairing conjugate roots from (a) into real quadratics; the factorisation and identity A1 marks require the exact roots from (a).

(c) From (b), $\\cos\\frac{\\pi}{5}$ and $\\cos\\frac{3\\pi}{5}$ are the roots of $t^2 - \\frac{1}{2}t - \\frac{1}{4} = 0 \\iff 4t^2 - 2t - 1 = 0$ [M1].
Solving gives $t = \\frac{1 \\pm \\sqrt{5}}{4}$. Since $0 < \\frac{\\pi}{5} < \\frac{\\pi}{2}$, $\\cos\\frac{\\pi}{5} > 0$, so $\\cos\\frac{\\pi}{5} = \\frac{1 + \\sqrt{5}}{4}$ [A1].
Since $z^5 + 1 = \\prod_{k=0}^{4} (z - w_k)$ identically, setting $z = 2$ gives $\\prod_{k=0}^{4} (2 - w_k) = 2^5 + 1 = 33$ [A1].
**ECF:** None needed for $\\cos\\frac{\\pi}{5}$ since the sum and product are given in (b); product evaluation is independent.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Fixed-Point Iteration Convergence, Cobweb/Staircase & Newton-Raphson',
        prompt: `The equation $f(x) = x^3 - 4x + 1 = 0$ has a root $\\alpha$ in the interval $(0, 1)$.
(a) [2m] Prove that $f(x) = 0$ has a unique root $\\alpha$ in $[0, 1]$.
(b) [4m] Consider two fixed-point iterations for $\\alpha$:
$$x_{n+1} = g_1(x_n) = \\frac{x_n^3 + 1}{4} \\qquad \\text{and} \\qquad x_{n+1} = g_2(x_n) = (4x_n - 1)^{1/3}.$$
Determine which iteration converges locally to $\\alpha$, state whether the convergence is staircase or cobweb, and starting from $x_0 = 0.25$ compute $x_1, x_2, x_3$ to $5$ decimal places using the convergent iteration.
(c) [4m] Starting from $x_0 = 0.25$, perform two iterations of the Newton-Raphson method to approximate $\\alpha$ to $6$ decimal places. Explain geometrically why choosing $x_0 = \\frac{2}{\\sqrt{3}}$ causes the Newton-Raphson method to fail.`,
        solution: `(a) $f$ is continuous on $[0, 1]$ with $f(0) = 1 > 0$ and $f(1) = -2 < 0$, so by the Intermediate Value Theorem at least one root exists in $(0, 1)$ [B1].
Since $f'(x) = 3x^2 - 4 < 0$ for all $x \\in [0, 1]$, $f$ is strictly decreasing on $[0, 1]$, so the root $\\alpha$ is unique [B1].

(b) $g_1'(x) = \\frac{3x^2}{4}$. On $(0, 1)$, $0 < g_1'(\\alpha) < \\frac{3}{4} < 1$, so $x_{n+1} = g_1(x_n)$ converges locally to $\\alpha$ [M1].
For $g_2(x) = (4x - 1)^{1/3}$, $g_2'(x) = \\frac{4}{3}(4x - 1)^{-2/3} = \\frac{4}{3x^2}$ at $x = \\alpha$. Since $\\alpha \\in (0, 1)$, $|g_2'(\\alpha)| > \\frac{4}{3} > 1$, so $g_2$ diverges [A1].
Because $0 < g_1'(\\alpha) < 1$, convergence is monotonic (staircase) [B1].
Starting at $x_0 = 0.25$: $x_1 = \\frac{0.25^3 + 1}{4} = 0.25391$, $x_2 = 0.25409$, $x_3 = 0.25410$ (to $5$ d.p.) [A1].
**ECF:** Independent of (a).

(c) Newton-Raphson formula: $x_{n+1} = x_n - \\frac{x_n^3 - 4x_n + 1}{3x_n^2 - 4}$ [M1].
With $x_0 = 0.25$: $f(0.25) = 0.015625$, $f'(0.25) = -3.8125$, so $x_1 = 0.25 - \\frac{0.015625}{-3.8125} = 0.254098$ [A1].
Next, $x_2 = 0.25409836 - \\frac{f(0.25409836)}{f'(0.25409836)} = 0.254102$ (to $6$ d.p.) [A1].
At $x_0 = \\frac{2}{\\sqrt{3}}$, $f'(x_0) = 3\\left(\\frac{4}{3}\\right) - 4 = 0$, so the tangent to $y = f(x)$ is horizontal (parallel to the $x$-axis) and never intersects the $x$-axis, causing division by zero in the formula [B1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Parametric Ellipse Arc Length, Simpson\'s Rule & Trapezium Comparison',
        prompt: `An ellipse $E$ has equation $\\frac{x^2}{4} + y^2 = 1$, which is parametrised by $x = 2\\cos t$, $y = \\sin t$ for $0 \\le t < 2\\pi$.
(a) [3m] Show that the total perimeter $L$ of $E$ is given by
$$L = 4\\int_0^{\\pi/2} \\sqrt{1 + 3\\sin^2 t}\\,dt.$$
(b) [4m] Use Simpson's rule with $4$ equal subintervals on $\\left[0, \\frac{\\pi}{2}\\right]$ to estimate $L$ to $4$ decimal places.
(c) [3m] Use the trapezium rule with the same $4$ equal subintervals to obtain a second estimate for $L$ to $4$ decimal places, and explain briefly why both rules yield remarkably close estimates for this integral.`,
        solution: `(a) $\\frac{dx}{dt} = -2\\sin t$ and $\\frac{dy}{dt} = \\cos t$ [B1].
By symmetry across both coordinate axes, $L = 4\\int_0^{\\pi/2} \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt$ [M1]
$= 4\\int_0^{\\pi/2} \\sqrt{4\\sin^2 t + \\cos^2 t}\\,dt = 4\\int_0^{\\pi/2} \\sqrt{1 + 3\\sin^2 t}\\,dt$ [A1].

(b) Step size $h = \\frac{\\pi/2 - 0}{4} = \\frac{\\pi}{8}$. Let $g(t) = \\sqrt{1 + 3\\sin^2 t}$:
- $y_0 = g(0) = 1$;
- $y_1 = g\\left(\\frac{\\pi}{8}\\right) = \\sqrt{1 + 3\\sin^2(\\pi/8)} = 1.19972$;
- $y_2 = g\\left(\\frac{\\pi}{4}\\right) = \\sqrt{2.5} = 1.58114$;
- $y_3 = g\\left(\\frac{3\\pi}{8}\\right) = \\sqrt{1 + 3\\sin^2(3\\pi/8)} = 1.88697$;
- $y_4 = g\\left(\\frac{\\pi}{2}\\right) = 2$ [M1].
Simpson's rule: $L \\approx 4 \\cdot \\frac{\\pi/8}{3}\\left[y_0 + 4(y_1 + y_3) + 2y_2 + y_4\\right]$ [M1]
$= \\frac{\\pi}{6}\\left[1 + 4(3.08669) + 2(1.58114) + 2\\right] = \\frac{\\pi}{6}(18.50904)$ [M1]
$= 9.6913$ (to $4$ d.p.) [A1].
**ECF:** None needed for the integral (given in (a)).

(c) Trapezium rule: $L \\approx 4 \\cdot \\frac{\\pi/8}{2}\\left[y_0 + 2(y_1 + y_2 + y_3) + y_4\\right]$ [M1]
$= \\frac{\\pi}{4}\\left[1 + 2(4.66783) + 2\\right] = \\frac{\\pi}{4}(12.33566) = 9.6884$ (to $4$ d.p.) [A1].
The integrand $g(t) = \\sqrt{1 + 3\\sin^2 t}$ is smooth and symmetric with $g'(0) = g'(\\pi/2) = 0$ (periodic over the quarter-period), so the leading $O(h^2)$ endpoint error term $\\frac{h^2}{12}[g'(\\pi/2) - g'(0)]$ in the trapezium rule vanishes, making it unusually accurate [B1].
**ECF:** Award M1 for applying the trapezium rule to the student's tabulated ordinates from (b); A1 requires $9.6884$.`
      }
    ]
  },

  // =========================================================================
  // 7. 9649 Summary 2: MVC, Linear Algebra, Recurrences & Further DEs
  // =========================================================================
  'summary-9649-2': {
    moduleId: 'summary-9649-2',
    code: '9649 Summary 2',
    title: 'MVC, Linear Algebra, Recurrences & Further DEs (4 Qs · 40 Marks)',
    pillar: 'h2fm',
    examType: 'summary',
    durationMins: 75,
    totalMarks: 40,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Eigenvalues, Diagonalisation & Coupled First-Order Recurrence',
        prompt: `Let $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & 2 \\end{pmatrix}$.
(a) [4m] Find the eigenvalues and corresponding eigenvectors of $A$, and state invertible matrix $P$ and diagonal matrix $D$ such that $A = PDP^{-1}$.
(b) [3m] Two interacting cell populations satisfy the coupled recurrence relations
$$x_{n+1} = 3x_n + y_n, \\qquad y_{n+1} = 2x_n + 2y_n \\qquad (n \\ge 0),$$
with initial values $x_0 = 5$ and $y_0 = 2$. Find closed-form expressions for $x_n$ and $y_n$ in terms of $n$.
(c) [3m] Deduce $\\lim_{n \\to \\infty} \\frac{x_n}{y_n}$, and state the geometric significance of the vector $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ for the long-term evolution of the system.`,
        solution: `(a) Characteristic equation: $\\det(A - \\lambda I) = (3 - \\lambda)(2 - \\lambda) - 2 = \\lambda^2 - 5\\lambda + 4 = (\\lambda - 4)(\\lambda - 1) = 0$ [M1].
Eigenvalues are $\\lambda_1 = 4$ and $\\lambda_2 = 1$ [A1].
For $\\lambda_1 = 4$: $(A - 4I)\\mathbf{v} = \\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$.
For $\\lambda_2 = 1$: $(A - I)\\mathbf{v} = \\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ [A1].
Hence $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}$ and $D = \\begin{pmatrix} 4 & 0 \\\\ 0 & 1 \\end{pmatrix}$ [B1].

(b) In matrix form, $\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix} = A^n \\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix} = P D^n P^{-1} \\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix}$ [M1].
With $P^{-1} = -\\frac{1}{3}\\begin{pmatrix} -2 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}$:
$P^{-1}\\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 12 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$ [M1].
Thus $\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}\\begin{pmatrix} 4^n & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4^{n+1} + 1 \\\\ 4^{n+1} - 2 \\end{pmatrix}$, so $x_n = 4^{n+1} + 1$ and $y_n = 4^{n+1} - 2$ [A1].
**ECF:** Award both M1 marks for forming $PD^nP^{-1}\\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix}$ with the student's $P, D$ from (a); A1 requires exact $x_n, y_n$.

(c) $\\lim_{n\\to\\infty} \\frac{x_n}{y_n} = \\lim_{n\\to\\infty} \\frac{4^{n+1} + 1}{4^{n+1} - 2} = \\lim_{n\\to\\infty} \\frac{1 + 4^{-(n+1)}}{1 - 2 \\cdot 4^{-(n+1)}} = 1$ [A1].
Geometrically, $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ is the eigenvector corresponding to the dominant eigenvalue $\\lambda_1 = 4 > 1$ [B1],
so as $n \\to \\infty$ the state vector $\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$ aligns asymptotically along the line $y = x$ in the direction of $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ (invariant line of $A$) [B1].
**ECF:** Award A1 for evaluating $\\lim_{n\\to\\infty} x_n/y_n$ consistently from the student's formulas in (b); both B1 marks are independent.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Linear Transformations, Kernel, Image, Rank-Nullity & Affine Solution Set',
        prompt: `The linear transformation $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ is represented by the matrix
$$M = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 1 & 4 \\\\ 1 & -1 & 5 \\end{pmatrix}.$$
(a) [4m] Reduce $M$ to row-echelon form, find a basis for $\\ker(T)$ and a basis for $\\operatorname{im}(T)$, and verify the Rank-Nullity Theorem.
(b) [3m] Find the Cartesian equation of the plane $\\operatorname{im}(T)$ in $\\mathbb{R}^3$, and determine the value of $k$ for which $\\mathbf{b} = \\begin{pmatrix} 3 \\\\ 0 \\\\ k \\end{pmatrix} \\in \\operatorname{im}(T)$.
(c) [3m] For this value of $k$, find the general solution to $T(\\mathbf{v}) = \\mathbf{b}$, and interpret the solution set geometrically in relation to $\\ker(T)$.`,
        solution: `(a) Row operations: $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - R_1$ give $\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & -3 & 6 \\\\ 0 & -3 & 6 \\end{pmatrix}$; then $R_3 \\leftarrow R_3 - R_2$ and $R_2 \\leftarrow -\\frac{1}{3}R_2$ give $\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 0 \\end{pmatrix}$ [M1].
For $\\ker(T)$: let $z = t$; then $y = 2t$ and $x = t - 2(2t) = -3t$, so a basis for $\\ker(T)$ is $\\left\\{\\begin{pmatrix} -3 \\\\ 2 \\\\ 1 \\end{pmatrix}\\right\\}$ [A1].
Pivot columns are columns $1$ and $2$ of $M$, so a basis for $\\operatorname{im}(T)$ is $\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix},\\; \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}\\right\\}$ [A1].
$\\operatorname{rank}(T) = \\dim(\\operatorname{im}(T)) = 2$ and $\\operatorname{nullity}(T) = \\dim(\\ker(T)) = 1$, verifying $2 + 1 = 3 = \\dim(\\mathbb{R}^3)$ [B1].

(b) Normal to plane $\\operatorname{im}(T)$: $\\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -3 \\\\ 3 \\\\ -3 \\end{pmatrix} \\parallel \\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ [M1].
Since $\\mathbf{0} \\in \\operatorname{im}(T)$, the Cartesian equation is $x - y + z = 0$ [A1].
For $\\begin{pmatrix} 3 \\\\ 0 \\\\ k \\end{pmatrix} \\in \\operatorname{im}(T)$: $3 - 0 + k = 0 \\implies k = -3$ [A1].
**ECF:** Award M1 for taking the cross product of the student's two basis vectors of $\\operatorname{im}(T)$ from (a); both A1 marks require $x - y + z = 0$ and $k = -3$.

(c) Solving $M\\mathbf{v} = \\begin{pmatrix} 3 \\\\ 0 \\\\ -3 \\end{pmatrix}$ via augmented matrix: $\\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & -2 & 2 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$ [M1].
Setting $z = t$: $y = 2 + 2t$ and $x = 3 - 2(2 + 2t) + t = -1 - 3t$, so $\\mathbf{v} = \\begin{pmatrix} -1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t \\begin{pmatrix} -3 \\\\ 2 \\\\ 1 \\end{pmatrix}$, $t \\in \\mathbb{R}$ [A1].
Geometrically, the solution set is a straight line in $\\mathbb{R}^3$ passing through $(-1, 2, 0)$ and parallel to the $1$-dimensional subspace $\\ker(T)$ [B1].
**ECF:** Award M1 for solving $M\\mathbf{v} = \\mathbf{b}$ with the student's $k$ from (b); A1 requires the exact general solution.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Resonant Second-Order ODE, Integrating Factor & Improved Euler Method',
        prompt: `(a) [5m] Find the general solution of the differential equation
$$\\frac{d^2y}{dx^2} - 4\\frac{dy}{dx} + 4y = 6e^{2x},$$
and hence find the particular solution satisfying $y(0) = 1$ and $y'(0) = 2$.
(b) [2m] Show that $y(x) > 0$ for all $x \\in \\mathbb{R}$, and determine whether the curve $y = y(x)$ has any stationary points.
(c) [3m] Consider the first-order differential equation $\\frac{dy}{dx} + \\frac{2}{x}y = 3x$ ($x > 0$) with $y(1) = 2$. Find the exact value of $y(1.2)$ to $5$ decimal places, and compare it with the approximation obtained from one step of the Improved Euler method with step size $h = 0.2$.`,
        solution: `(a) Auxiliary equation: $m^2 - 4m + 4 = (m - 2)^2 = 0 \\implies m = 2$ (repeated), so complementary function $y_c = (A + Bx)e^{2x}$ [M1].
Since $e^{2x}$ and $xe^{2x}$ appear in $y_c$, try particular integral $y_p = Cx^2 e^{2x}$ [M1].
$y_p' = C(2x + 2x^2)e^{2x}$ and $y_p'' = C(2 + 8x + 4x^2)e^{2x}$. Substituting gives $2Ce^{2x} = 6e^{2x} \\implies C = 3$, so general solution is $y = (A + Bx + 3x^2)e^{2x}$ [A1].
Applying $y(0) = 1 \\implies A = 1$; $y'(x) = (2A + B + (2B + 6)x + 6x^2)e^{2x}$, so $y'(0) = 2A + B = 2 \\implies B = 0$ [M1].
Hence the particular solution is $y = (1 + 3x^2)e^{2x}$ [A1].

(b) Since $1 + 3x^2 \\ge 1 > 0$ and $e^{2x} > 0$ for all $x \\in \\mathbb{R}$, we have $y(x) > 0$ for all $x \\in \\mathbb{R}$ [B1].
For stationary points: $y'(x) = (2 + 6x + 6x^2)e^{2x} = 2(3x^2 + 3x + 1)e^{2x}$. Since $\\Delta = 3^2 - 4(3)(1) = -3 < 0$, $3x^2 + 3x + 1 > 0$ everywhere, so $y'(x) > 0$ for all $x \\in \\mathbb{R}$ and the curve has NO stationary points [A1].
**ECF:** Award B1 for checking positivity of the student's particular solution from (a) and A1 for correctly solving $y'(x) = 0$ for their solution.

(c) Integrating factor: $I(x) = e^{\\int \\frac{2}{x}\\,dx} = x^2$. Multiplying gives $\\frac{d}{dx}(x^2 y) = 3x^3 \\implies x^2 y = \\frac{3}{4}x^4 + C$. Using $y(1) = 2 \\implies C = \\frac{5}{4}$, so $y(x) = \\frac{3}{4}x^2 + \\frac{5}{4x^2}$ [M1].
Exact value: $y(1.2) = 0.75(1.44) + \\frac{1.25}{1.44} = 1.08 + 0.86806 = 1.94806$ (to $5$ d.p.) [A1].
Improved Euler with $f(x, y) = 3x - \\frac{2y}{x}$, $h = 0.2$: $k_1 = f(1, 2) = 3 - 4 = -1$, $y^* = 2 + 0.2(-1) = 1.8$, $k_2 = f(1.2, 1.8) = 3.6 - \\frac{3.6}{1.2} = 0.6$, giving $y_1 = 2 + \\frac{0.2}{2}(-1 + 0.6) = 1.96$ (overestimates exact value by $0.01194$) [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Multivariable Calculus: Stationary Points, Tangent Plane & Linear Approximation',
        prompt: `A smooth surface $S$ is defined by $z = f(x, y) = x^3 - 3xy + y^3 + 2$ for $(x, y) \\in \\mathbb{R}^2$.
(a) [4m] Find all stationary points of $S$ and classify each one.
(b) [3m] Find the Cartesian equation of the tangent plane to $S$ at the point $P(2, 1, 5)$.
(c) [3m] Use a linear approximation at $P$ to estimate $f(2.02, 0.97)$, and find the percentage error of this estimate relative to the exact value of $f(2.02, 0.97)$ (to $3$ significant figures).`,
        solution: `(a) First partial derivatives: $f_x = 3x^2 - 3y = 0 \\implies y = x^2$, and $f_y = -3x + 3y^2 = 0 \\implies x = y^2$ [M1].
Substituting gives $x = x^4 \\implies x(x^3 - 1) = 0 \\implies x = 0$ or $x = 1$, yielding stationary points $(0, 0, 2)$ and $(1, 1, 1)$ [A1].
Second partials: $f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = -3$, so $D = f_{xx}f_{yy} - f_{xy}^2 = 36xy - 9$ [M1].
At $(0, 0)$: $D = -9 < 0 \\implies$ saddle point. At $(1, 1)$: $D = 27 > 0$ and $f_{xx} = 6 > 0 \\implies$ local minimum [A1].

(b) At $P(2, 1, 5)$: $f_x(2, 1) = 3(4) - 3(1) = 9$ and $f_y(2, 1) = -3(2) + 3(1) = -3$ [M1].
Tangent plane equation: $z - 5 = 9(x - 2) - 3(y - 1)$ [M1]
$\\implies 9x - 3y - z = 10$ [A1].
**ECF:** Award M1 for evaluating $f_x(2,1), f_y(2,1)$ from the student's partial derivatives in (a); A1 requires $9x - 3y - z = 10$.

(c) With $\\delta x = 0.02$ and $\\delta y = -0.03$:
$f(2.02, 0.97) \\approx 5 + 9(0.02) - 3(-0.03) = 5 + 0.18 + 0.09 = 5.27$ [M1].
Exact value: $f(2.02, 0.97) = 2.02^3 - 3(2.02)(0.97) + 0.97^3 + 2 = 5.276881$ [B1].
Percentage error $= \\frac{|5.27 - 5.276881|}{5.276881} \\times 100\\% = 0.130\\%$ (to $3$ s.f.) [A1].
**ECF:** Award M1 for computing $5 + f_x(2,1)(0.02) + f_y(2,1)(-0.03)$ using the student's partial derivatives from (b); A1 requires $0.130\\%$.`
      }
    ]
  },

  // =========================================================================
  // 8. 9649 Summary 3: Poisson, Geometric & Continuous Random Variables
  // =========================================================================
  'summary-9649-3': {
    moduleId: 'summary-9649-3',
    code: '9649 Summary 3',
    title: 'Poisson, Geometric & Continuous Random Variables (4 Qs · 35 Marks)',
    pillar: 'h2fm',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 8,
        topic: 'Independent Rate Processes, Conditional Splitting & Large-Mean Approximation',
        prompt: `A hospital emergency hotline receives urgent calls independently at a constant average rate of $2.4$ per hour, and non-urgent calls independently at a constant average rate of $3.6$ per hour.
(a) [3m] State two assumptions required to model the number of urgent calls in an hour appropriately, and find the probability that in a randomly chosen $30$-minute period, the hotline receives at least $3$ calls in total.
(b) [3m] Given that exactly $5$ calls in total are received during a particular hour, find the exact probability that $2$ of them are urgent.
(c) [2m] Using a suitable approximation, estimate the probability that more than $160$ calls in total are received in a $24$-hour day.`,
        solution: `(a) Assumptions: calls arrive singly (not simultaneously), independently of one another, and at a constant average rate over time (any two clear assumptions) [B1].
Total rate $= 2.4 + 3.6 = 6.0$ calls per hour, so in $30$ minutes total calls $T \\sim \\operatorname{Po}(3)$ [M1].
$P(T \\ge 3) = 1 - P(T \\le 2) = 1 - e^{-3}\\left(1 + 3 + \\frac{9}{2}\\right) = 1 - 8.5e^{-3} = 0.577$ (to $3$ s.f.) [A1].

(b) Let $U \\sim \\operatorname{Po}(2.4)$ and $N \\sim \\operatorname{Po}(3.6)$ be independent, so $U + N \\sim \\operatorname{Po}(6)$.
$P(U = 2 \\mid U + N = 5) = \\frac{P(U = 2)P(N = 3)}{P(U + N = 5)}$ [M1]
$= \\frac{\\frac{e^{-2.4}(2.4)^2}{2!} \\cdot \\frac{e^{-3.6}(3.6)^3}{3!}}{\\frac{e^{-6} 6^5}{5!}} = \\binom{5}{2}\\left(\\frac{2.4}{6}\\right)^2\\left(\\frac{3.6}{6}\\right)^3 = 10(0.4)^2(0.6)^3$ [M1]
$= 0.3456$ (exact: $\\frac{216}{625}$) [A1].
**ECF:** Independent of (a).

(c) Over $24$ hours, total calls $D \\sim \\operatorname{Po}(24 \\times 6) = \\operatorname{Po}(144)$. Since $\\lambda = 144$ is large, $D \\approx N(144, 144)$ [M1].
With continuity correction: $P(D > 160) \\approx P\\left(Z > \\frac{160.5 - 144}{12}\\right) = P(Z > 1.375) = 0.0846$ (to $3$ s.f.) [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 9,
        topic: 'First-Success Waiting Time, Memoryless Property & Truncated Expectation',
        prompt: `A semiconductor wafer inspection station tests chips one by one independently; each chip has a constant probability $0.15$ of being defective.
(a) [2m] Find the probability that the first defective chip is discovered on the $5$th test.
(b) [3m] Given that the first $4$ chips tested are non-defective, find the probability that at least $3$ more chips must be tested to discover the first defective chip, and name the distributional property illustrated.
(c) [4m] A technician tests chips one by one until either a defective chip is found or $10$ chips have been tested, whichever occurs first. Let $Y$ be the number of chips tested. Find $P(Y = 10)$ and $E(Y)$ to $4$ significant figures.`,
        solution: `(a) Let $X$ be the test number of the first defective chip; then $X \\sim \\operatorname{Geo}(0.15)$ [M1].
$P(X = 5) = (0.85)^4(0.15) = 0.0783$ (to $3$ s.f.) [A1].

(b) $P(X \\ge 7 \\mid X > 4) = \\frac{P(X \\ge 7)}{P(X > 4)} = \\frac{(0.85)^6}{(0.85)^4}$ [M1]
$= (0.85)^2 = 0.7225$ [A1].
This illustrates the memoryless property of the geometric distribution ($P(X \\ge 4 + 3 \\mid X > 4) = P(X \\ge 3)$) [B1].
**ECF:** Independent of (a).

(c) The technician reaches the $10$th test if and only if the first $9$ chips are all non-defective, so $P(Y = 10) = P(X \\ge 10) = (0.85)^9 = 0.2316$ (to $4$ s.f.) [A1].
Using the tail-sum formula $E(Y) = \\sum_{k=1}^{10} P(Y \\ge k)$ (or writing out $\\sum_{k=1}^{9} k(0.85)^{k-1}(0.15) + 10(0.85)^9$) [M1]:
$E(Y) = \\sum_{k=1}^{10} (0.85)^{k-1} = \\frac{1 - 0.85^{10}}{1 - 0.85}$ [M1]
$= \\frac{1 - 0.196874}{0.15} = 5.354$ (to $4$ s.f.) [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 3,
        marks: 9,
        topic: 'Piecewise Continuous PDF, CDF, Exact Median, Mean & Variance',
        prompt: `A continuous random variable $X$ has probability density function
$$f(x) = \\begin{cases} kx, & 0 \\le x < 2, \\\\ k(6 - 2x), & 2 \\le x \\le 3, \\\\ 0, & \\text{otherwise,} \\end{cases}$$
where $k$ is a positive constant.
(a) [2m] Show that $k = \\frac{1}{3}$.
(b) [4m] Find the cumulative distribution function $F(x)$ for all $x \\in \\mathbb{R}$, and deduce the exact median of $X$.
(c) [3m] Find the exact values of $E(X)$ and $\\operatorname{Var}(X)$.`,
        solution: `(a) Total area under the triangular PDF equals $1$:
$\\int_0^2 kx\\,dx + \\int_2^3 k(6 - 2x)\\,dx = 2k + k\\left[6x - x^2\\right]_2^3 = 2k + k(9 - 8) = 3k = 1$ [M1],
hence $k = \\frac{1}{3}$ [A1].

(b) For $0 \\le x < 2$: $F(x) = \\int_0^x \\frac{t}{3}\\,dt = \\frac{x^2}{6}$ [M1].
For $2 \\le x \\le 3$: $F(x) = F(2) + \\int_2^x \\frac{6 - 2t}{3}\\,dt = \\frac{2}{3} + \\frac{1}{3}\\left[6t - t^2\\right]_2^x = \\frac{2}{3} + \\frac{6x - x^2 - 8}{3} = 2x - \\frac{x^2}{3} - 2$ [M1].
Thus $F(x) = \\begin{cases} 0, & x < 0, \\\\ \\frac{x^2}{6}, & 0 \\le x < 2, \\\\ 2x - \\frac{x^2}{3} - 2, & 2 \\le x \\le 3, \\\\ 1, & x > 3. \\end{cases}$ [A1].
Since $F(2) = \\frac{2}{3} > \\frac{1}{2}$, the median $m$ lies in $[0, 2]$: $\\frac{m^2}{6} = \\frac{1}{2} \\implies m^2 = 3 \\implies m = \\sqrt{3}$ [A1].
**ECF:** None needed for $k = \\frac{1}{3}$ (given in (a)).

(c) $E(X) = \\int_0^2 \\frac{x^2}{3}\\,dx + \\int_2^3 \\frac{6x - 2x^2}{3}\\,dx = \\frac{8}{9} + \\left[x^2 - \\frac{2x^3}{9}\\right]_2^3 = \\frac{8}{9} + (9 - 6) - \\left(4 - \\frac{16}{9}\\right) = \\frac{5}{3}$ [A1].
$E(X^2) = \\int_0^2 \\frac{x^3}{3}\\,dx + \\int_2^3 \\frac{6x^2 - 2x^3}{3}\\,dx = \\frac{4}{3} + \\left[\\frac{2x^3}{3} - \\frac{x^4}{6}\\right]_2^3 = \\frac{4}{3} + \\left(18 - \\frac{27}{2}\\right) - \\left(\\frac{16}{3} - \\frac{8}{3}\\right) = \\frac{19}{6}$ [M1].
$\\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = \\frac{19}{6} - \\frac{25}{9} = \\frac{7}{18}$ [A1].
**ECF:** Independent of (b).`
      },
      {
        num: 4,
        marks: 9,
        topic: 'Exponential Lifetimes, Parallel System Reliability & Random Inspection Time',
        prompt: `The lifetime $T$ (in thousands of hours) of an LED bulb follows an exponential distribution with mean $4$.
(a) [3m] Find the probability that a randomly chosen bulb lasts longer than $5000$ hours, and find the exact median lifetime of a bulb (in thousands of hours).
(b) [3m] A corridor lighting fixture contains $3$ independent bulbs and continues to illuminate the corridor as long as at least $1$ bulb is still working. Let $M = \\max(T_1, T_2, T_3)$ be the lifetime of the fixture. Find the cumulative distribution function $F_M(t)$ for $t \\ge 0$, and calculate $P(M > 6)$.
(c) [3m] A technician inspects a single bulb at a random time $U$ (in thousands of hours) that is uniformly distributed on $[0, 4]$ and independent of $T$. Find the exact probability that the bulb is still working at the time of inspection.`,
        solution: `(a) Since $E(T) = \\frac{1}{\\lambda} = 4$, we have $\\lambda = 0.25$ and $P(T > t) = e^{-0.25t}$ for $t \\ge 0$ [B1].
$P(T > 5) = e^{-0.25(5)} = e^{-1.25} = 0.287$ (to $3$ s.f.) [A1].
Median $m$ satisfies $e^{-0.25m} = 0.5 \\implies m = 4\\ln 2$ (thousands of hours) [A1].

(b) $F_M(t) = P(M \\le t) = P(T_1 \\le t,\\; T_2 \\le t,\\; T_3 \\le t) = [P(T \\le t)]^3$ [M1]
$= (1 - e^{-0.25t})^3$ for $t \\ge 0$ [A1].
$P(M > 6) = 1 - F_M(6) = 1 - (1 - e^{-1.5})^3 = 0.531$ (to $3$ s.f.) [A1].
**ECF:** Award M1 for $[1 - e^{-\\lambda t}]^3$ using the student's $\\lambda$ from (a); both A1 marks require $\\lambda = 0.25$.

(c) Conditioning on $U = u \\in [0, 4]$ (with PDF $f_U(u) = \\frac{1}{4}$):
$P(T > U) = \\int_0^4 P(T > u)\\,f_U(u)\\,du = \\int_0^4 \\frac{1}{4}e^{-0.25u}\\,du$ [M1]
$= \\left[-e^{-0.25u}\\right]_0^4$ [M1]
$= 1 - e^{-1}$ [A1].
**ECF:** Award M1 for integrating $\\frac{1}{4}e^{-\\lambda u}$ over $[0, 4]$ with the student's $\\lambda$ from (a); A1 requires exact $1 - e^{-1}$.`
      }
    ]
  },

  // =========================================================================
  // 9. 9649 Summary 4: t-Tests, Chi-Squared, CI & Non-Parametric Tests
  // =========================================================================
  'summary-9649-4': {
    moduleId: 'summary-9649-4',
    code: '9649 Summary 4',
    title: 't-Tests, Chi-Squared, CI & Non-Parametric Tests (4 Qs · 35 Marks)',
    pillar: 'h2fm',
    examType: 'summary',
    durationMins: 65,
    totalMarks: 35,
    questions: [
      {
        num: 1,
        marks: 9,
        topic: 'Paired Small-Sample Hypothesis Test & Confidence Interval Duality',
        prompt: `The reaction times (in milliseconds) of $8$ randomly selected athletes are measured before and after completing a new agility training protocol. The reductions in reaction time $d_i = \\text{Before}_i - \\text{After}_i$ are:
$$14, \\quad 8, \\quad -2, \\quad 11, \\quad 6, \\quad 15, \\quad 4, \\quad 12.$$
(a) [2m] State the distributional assumption required to perform a parametric test on these data, and calculate the sample mean $\\bar{d}$ and unbiased sample variance $s_d^2$.
(b) [4m] Carry out a suitable parametric test at the $5\\%$ significance level to determine whether the training protocol reduces mean reaction time.
(c) [3m] Calculate a symmetric $95\\%$ confidence interval for the population mean reduction $\\mu_d$, and explain how this interval relates to a two-tailed test of $H_0: \\mu_d = 0$ at the $5\\%$ significance level.`,
        solution: `(a) The population of differences $D$ (reductions in reaction time) is assumed to follow a normal distribution [B1].
$\\sum d_i = 68 \\implies \\bar{d} = \\frac{68}{8} = 8.5$; $\\sum d_i^2 = 806 \\implies s_d^2 = \\frac{1}{7}\\left(806 - \\frac{68^2}{8}\\right) = \\frac{228}{7} = 32.57$ (to $4$ s.f.) [A1].

(b) $H_0: \\mu_d = 0$ vs $H_1: \\mu_d > 0$ (right-tailed paired $t$-test, $\\nu = 7$, $\\alpha = 0.05$) [B1].
Test statistic: $t = \\frac{\\bar{d} - 0}{\\sqrt{s_d^2 / 8}} = \\frac{8.5}{\\sqrt{32.5714 / 8}} = 4.2126 \\approx 4.21$ [M1].
$p$-value $= P(T_7 > 4.2126) = 0.00199$ (or critical value $t_{7, 0.05} = 1.895$) [A1].
Since $p = 0.00199 < 0.05$, we reject $H_0$; there is sufficient evidence at the $5\\%$ level that the training protocol reduces mean reaction time [A1].
**ECF:** Award M1 for computing $t = \\frac{\\bar{d}}{\\sqrt{s_d^2/8}}$ with the student's $\\bar{d}, s_d^2$ from (a); A1 marks require exact values from (a).

(c) For $\\nu = 7$, $t_{7, 0.025} = 2.3646$. The $95\\%$ CI is $8.5 \\pm 2.3646\\sqrt{\\frac{32.5714}{8}} = 8.5 \\pm 4.771$ [M1],
giving $[3.73,\\; 13.3]\\text{ ms}$ (to $3$ s.f.) [A1].
Since $0$ lies outside the $95\\%$ confidence interval $[3.73, 13.3]$, a two-tailed test of $H_0: \\mu_d = 0$ at the $5\\%$ significance level would reject $H_0$ [B1].
**ECF:** Award M1 for $\\bar{d} \\pm 2.3646\\sqrt{s_d^2/8}$ using the student's values from (a); B1 follows through from whether $0$ lies in the student's CI.`
      },
      {
        num: 2,
        marks: 9,
        topic: 'Goodness-of-Fit Test with Parameter Estimation & Cell Pooling',
        prompt: `A call centre records the number of dropped calls per hour $X$ across $100$ randomly chosen hours:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| Observed frequency | $27$ | $29$ | $22$ | $14$ | $5$ | $3$ |

(a) [2m] Show that the sample mean number of dropped calls per hour is $1.50$.
(b) [5m] Test at the $5\\%$ significance level whether $X$ can be modelled by a Poisson distribution with mean estimated from the data, showing any necessary cell pooling clearly.
(c) [2m] Explain why the degrees of freedom used in (b) was reduced by $2$ from the number of pooled classes, and state the degrees of freedom if the mean $\\lambda = 1.50$ had been specified in advance.`,
        solution: `(a) $\\bar{x} = \\frac{0(27) + 1(29) + 2(22) + 3(14) + 4(5) + 5(3)}{100} = \\frac{150}{100}$ [M1]
$= 1.50$ [A1].

(b) $H_0$: $X \\sim \\operatorname{Po}(1.5)$ vs $H_1$: $X$ does not follow $\\operatorname{Po}(1.5)$ ($\\alpha = 0.05$) [B1].
Expected frequencies $E_k = 100 \\cdot \\frac{e^{-1.5}(1.5)^k}{k!}$:
$E_0 = 22.31$, $E_1 = 33.47$, $E_2 = 25.10$, $E_3 = 12.55$, $E_4 = 4.71$, $E_{\\ge 5} = 1.86$ [M1].
Since $E_4 = 4.71 < 5$ and $E_{\\ge 5} = 1.86 < 5$, pool $x = 4$ and $x \\ge 5$ into $x \\ge 4$ with $O_{\\ge 4} = 8$ and $E_{\\ge 4} = 6.56$ (leaving $5$ classes) [M1].
Test statistic: $\\chi^2 = \\frac{(27 - 22.31)^2}{22.31} + \\frac{(29 - 33.47)^2}{33.47} + \\frac{(22 - 25.10)^2}{25.10} + \\frac{(14 - 12.55)^2}{12.55} + \\frac{(8 - 6.56)^2}{6.56} = 2.45$ (to $3$ s.f.) [A1].
With $\\nu = 5 - 1 - 1 = 3$, $p = P(\\chi^2_3 > 2.446) = 0.485 > 0.05$ (or $\\chi^2_{3, 0.05} = 7.815$). Do not reject $H_0$; there is insufficient evidence at the $5\\%$ level to reject the Poisson model [A1].
**ECF:** None needed for $\\hat{\\lambda} = 1.50$ (given in (a)).

(c) One degree of freedom is lost because the total frequency is fixed at $100$ ($\\sum E_i = 100$), and a second degree of freedom is lost because one parameter ($\\lambda$) was estimated from the sample data [B1].
If $\\lambda = 1.50$ had been specified in advance, no parameter would be estimated from the data, so $\\nu = 5 - 1 = 4$ [B1].
**ECF:** Independent of (b).`
      },
      {
        num: 3,
        marks: 9,
        topic: 'Contingency Table Independence Test, Cell Contributions & Validity',
        prompt: `A university surveys $200$ randomly chosen students across three faculties on whether they prefer digital or printed textbooks:

| Faculty | Digital | Printed | Total |
|---|---|---|---|
| Engineering | $58$ | $22$ | $80$ |
| Science | $44$ | $26$ | $70$ |
| Arts | $18$ | $32$ | $50$ |
| **Total** | $120$ | $80$ | $200$ |

(a) [6m] Test at the $1\\%$ significance level whether textbook preference is independent of faculty.
(b) [3m] Identify the cell that makes the largest contribution to the test statistic and interpret what it indicates in context. Explain why this test would be invalid if the $200$ responses had come from surveying the same $100$ students twice.`,
        solution: `(a) $H_0$: Textbook preference is independent of faculty vs $H_1$: Textbook preference is not independent of faculty ($\\alpha = 0.01$) [B1].
Expected frequencies $E_{ij} = \\frac{R_i C_j}{200}$:
Engineering: $(48, 32)$; Science: $(42, 28)$; Arts: $(30, 20)$ [M1].
Test statistic: $\\chi^2 = \\frac{(58-48)^2}{48} + \\frac{(22-32)^2}{32} + \\frac{(44-42)^2}{42} + \\frac{(26-28)^2}{28} + \\frac{(18-30)^2}{30} + \\frac{(32-20)^2}{20}$ [M1]
$= 2.0833 + 3.1250 + 0.0952 + 0.1429 + 4.8000 + 7.2000 = 17.45$ (to $4$ s.f.) [A1].
Degrees of freedom $\\nu = (3 - 1)(2 - 1) = 2$; $p = P(\\chi^2_2 > 17.446) = e^{-17.446/2} = 0.000163$ (or critical value $\\chi^2_{2, 0.01} = 9.210$) [A1].
Since $p = 0.000163 < 0.01$ (or $17.45 > 9.210$), reject $H_0$; there is sufficient evidence at the $1\\%$ level that textbook preference is associated with faculty [A1].

(b) The Arts–Printed cell contributes the most ($\\frac{(32 - 20)^2}{20} = 7.20$) [B1].
Since $O = 32 > E = 20$, Arts students show a markedly stronger preference for printed textbooks than expected under independence [B1].
The chi-squared test of independence requires all $200$ observations to be independent; surveying the same $100$ students twice creates paired/dependent observations, invalidating the test [B1].
**ECF:** Award the first B1 for identifying the largest cell contribution consistent with the student's table in (a); the third B1 is independent.`
      },
      {
        num: 4,
        marks: 8,
        topic: 'Non-Parametric Matched-Pair Test (No Ties) & Assumption Comparison',
        prompt: `Ten patients each trial two pain-relief treatments, A and B, and record their pain-relief scores. The differences $d_i = \\text{Score}_A - \\text{Score}_B$ for the $10$ patients are:
$$+9, \\quad -2, \\quad +7, \\quad +12, \\quad -4, \\quad +15, \\quad +6, \\quad -1, \\quad +10, \\quad +5.$$
(a) [5m] Without assuming normality of the differences, carry out a non-parametric test that takes account of the magnitudes of the differences at the $5\\%$ significance level to determine whether there is a difference in median pain-relief score between Treatments A and B.
(b) [3m] State the additional distributional assumption required by the test in (a) compared to a non-parametric test that uses only the signs of the differences, and explain why the test in (a) is preferred when that assumption holds.`,
        solution: `(a) Let $m_d$ be the population median of $D = \\text{Score}_A - \\text{Score}_B$.
$H_0: m_d = 0$ vs $H_1: m_d \\neq 0$ (two-tailed Wilcoxon matched-pair signed-rank test, $n = 10$, $\\alpha = 0.05$) [B1].
Ranking $|d_i|$ from $1$ to $10$ (no zeros and no ties):
$-1\\,(1),\\; -2\\,(2),\\; -4\\,(3),\\; +5\\,(4),\\; +6\\,(5),\\; +7\\,(6),\\; +9\\,(7),\\; +10\\,(8),\\; +12\\,(9),\\; +15\\,(10)$ [M1].
Sum of negative ranks $T_- = 1 + 2 + 3 = 6$ and sum of positive ranks $T_+ = 4 + 5 + 6 + 7 + 8 + 9 + 10 = 49$ (check $6 + 49 = 55 = \\frac{10 \\times 11}{2}$). Test statistic $T = \\min(T_-, T_+) = 6$ [A1].
For $n = 10$ at the $5\\%$ two-tailed level, the critical value is $T_{\\text{crit}} = 8$ (exact two-tailed $p$-value $= \\frac{28}{1024} = 0.0273$) [A1].
Since $T = 6 \\le 8$, we reject $H_0$; there is sufficient evidence at the $5\\%$ level of a difference in median pain-relief score between Treatments A and B [A1].

(b) The Wilcoxon signed-rank test assumes that the population distribution of the differences $D$ is symmetric about its median $m_d$, whereas the Sign test makes no symmetry assumption [B1].
Because the Wilcoxon signed-rank test uses both the signs and the relative magnitudes (ranks) of the differences rather than discarding magnitude information [B1],
it is more efficient (has greater ability to detect a true shift in the median) than the Sign test when symmetry holds [B1].
**ECF:** Independent of (a).`
      }
    ]
  },

  // =========================================================================
  // 10. 9820 Summary 1: Proof, Number Theory, Inequalities & Combinatorics
  // =========================================================================
  'summary-9820-1': {
    moduleId: 'summary-9820-1',
    code: '9820 Summary 1',
    title: 'Proof, Number Theory, Inequalities & Combinatorics (4 Qs · 40 Marks)',
    pillar: 'h3math',
    examType: 'summary',
    durationMins: 90,
    totalMarks: 40,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Euclidean Algorithm, Linear Diophantine Equations & Modular Divisibility',
        prompt: `(a) [3m] Use the Euclidean algorithm to show that $\\gcd(175, 48) = 1$, and find all integer solutions $(x, y)$ to the equation $175x - 48y = 7$.
(b) [4m] Let $p > 3$ be a prime number. Prove that $p^2 \\equiv 1 \\pmod{24}$, and hence prove that for any two primes $p, q > 3$, $24 \\mid (p^2 - q^2)$.
(c) [3m] Prove that $7^{2n} - 48n - 1$ is divisible by $2304$ for every positive integer $n$.`,
        solution: `(a) Euclidean algorithm:
$175 = 3(48) + 31$; $48 = 1(31) + 17$; $31 = 1(17) + 14$; $17 = 1(14) + 3$; $14 = 4(3) + 2$; $3 = 1(2) + 1$, so $\\gcd(175, 48) = 1$ [M1].
Back-substituting gives $1 = 175(-11) + 48(40)$ (or $175(37) - 48(135) = 1$). Multiplying by $7$ gives a particular solution $(x_0, y_0) = (25, 91)$ (since $175(25) - 48(91) = 4375 - 4368 = 7$) [M1].
Since $\\gcd(175, 48) = 1$, the general integer solution is $x = 25 + 48k$, $y = 91 + 175k$ for $k \\in \\mathbb{Z}$ [A1].

(b) Since $p > 3$ is prime, $p$ is odd, so $p = 2k + 1$ for some $k \\in \\mathbb{Z}$. Then $p^2 - 1 = (p - 1)(p + 1) = 4k(k + 1)$. Since $k(k + 1)$ is even, $8 \\mid (p^2 - 1)$ [M1].
Also $3 \\nmid p$, so $p \\equiv \\pm 1 \\pmod 3 \\implies p^2 \\equiv 1 \\pmod 3$, hence $3 \\mid (p^2 - 1)$ [M1].
Because $\\gcd(3, 8) = 1$, $24 \\mid (p^2 - 1)$, i.e. $p^2 \\equiv 1 \\pmod{24}$ [A1].
For any two primes $p, q > 3$: $p^2 \\equiv 1 \\pmod{24}$ and $q^2 \\equiv 1 \\pmod{24}$, so $p^2 - q^2 \\equiv 1 - 1 = 0 \\pmod{24}$, i.e. $24 \\mid (p^2 - q^2)$ [A1].
**ECF:** Independent of (a).

(c) Note $2304 = 48^2$ and $7^{2n} = 49^n = (1 + 48)^n$ [M1].
Expanding via the Binomial Theorem:
$$(1 + 48)^n = 1 + 48n + \\sum_{r=2}^{n} \\binom{n}{r} 48^r$$ [M1].
Subtracting $48n + 1$: $7^{2n} - 48n - 1 = 48^2 \\sum_{r=2}^{n} \\binom{n}{r} 48^{r-2}$, where every term in the sum is an integer (for $n = 1$ the sum is $0$). Hence $2304 \\mid (7^{2n} - 48n - 1)$ for all $n \\ge 1$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 2,
        marks: 10,
        topic: 'AM-GM, Cauchy-Schwarz (Engel Form) & Reverse AM-GM Inequalities',
        prompt: `Let $a, b, c$ be positive real numbers such that $a + b + c = 3$.
(a) [3m] Prove that $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge 3$, stating the exact condition for equality.
(b) [4m] Prove that $\\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b} \\ge \\frac{3}{2}$, and determine when equality holds.
(c) [3m] Prove that $\\frac{a}{1 + b^2} + \\frac{b}{1 + c^2} + \\frac{c}{1 + a^2} \\ge \\frac{3}{2}$.`,
        solution: `(a) By Cauchy-Schwarz (or AM-HM): $(a + b + c)\\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right) \\ge (1 + 1 + 1)^2 = 9$ [M1].
Since $a + b + c = 3$, dividing by $3$ yields $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge 3$ [A1].
Equality holds if and only if $a = b = c = 1$ [B1].

(b) Applying Cauchy-Schwarz in Engel form (Titu's Lemma) with positive denominators $b+c, c+a, a+b$:
$$\\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b} \\ge \\frac{(a + b + c)^2}{(b + c) + (c + a) + (a + b)}$$ [M1]
$= \\frac{(a + b + c)^2}{2(a + b + c)} = \\frac{a + b + c}{2}$ [M1]
$= \\frac{3}{2}$ [A1].
Equality holds iff $\\frac{a}{b+c} = \\frac{b}{c+a} = \\frac{c}{a+b}$, which with $a + b + c = 3$ forces $a = b = c = 1$ [B1].
**ECF:** Independent of (a).

(c) Rewrite each term: $\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$ [M1].
By AM-GM, $1 + b^2 \\ge 2b > 0$, so $\\frac{ab^2}{1 + b^2} \\le \\frac{ab^2}{2b} = \\frac{ab}{2}$, hence $\\frac{a}{1 + b^2} \\ge a - \\frac{ab}{2}$ [M1].
Summing cyclically and using $3(ab + bc + ca) \\le (a + b + c)^2 = 9 \\implies ab + bc + ca \\le 3$:
$$\\sum_{\\text{cyc}} \\frac{a}{1 + b^2} \\ge (a + b + c) - \\frac{ab + bc + ca}{2} \\ge 3 - \\frac{3}{2} = \\frac{3}{2}$$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Combinatorial Proof, Inclusion-Exclusion & Pigeonhole Principle',
        prompt: `(a) [3m] Give a combinatorial proof of the identity
$$\\sum_{k=0}^{n} \\binom{n}{k}^2 = \\binom{2n}{n}$$
for every positive integer $n$.
(b) [4m] Find the exact number of integer solutions to $x_1 + x_2 + x_3 + x_4 = 18$ satisfying $0 \\le x_i \\le 6$ for each $i = 1, 2, 3, 4$.
(c) [3m] Prove that in any subset of $n + 1$ distinct integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two distinct integers such that one divides the other.`,
        solution: `(a) Consider choosing a committee of $n$ people from a group of $n$ men and $n$ women ($2n$ people in total).
The RHS $\\binom{2n}{n}$ counts the total number of ways to choose $n$ people directly [B1].
Alternatively, partition by the number $k$ of men chosen ($0 \\le k \\le n$): there are $\\binom{n}{k}$ ways to choose $k$ men and $\\binom{n}{n - k} = \\binom{n}{k}$ ways to choose the remaining $n - k$ women [M1].
Summing over all $k = 0, 1, \\dots, n$ gives $\\sum_{k=0}^{n} \\binom{n}{k}^2$, which must equal $\\binom{2n}{n}$ [A1].

(b) Without upper bounds, the number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 = 18$ is $\\binom{18 + 4 - 1}{4 - 1} = \\binom{21}{3} = 1330$ [B1].
Let $A_i$ be the set of solutions with $x_i \\ge 7$. Writing $x_i' = x_i - 7 \\ge 0$:
- $|A_i| = \\binom{11 + 3}{3} = \\binom{14}{3} = 364$ (for $4$ choices of $i$);
- $|A_i \\cap A_j| = \\binom{4 + 3}{3} = \\binom{7}{3} = 35$ (for $\\binom{4}{2} = 6$ pairs);
- Triple intersections are empty since $3 \\times 7 = 21 > 18$ [M1].
By the Principle of Inclusion-Exclusion:
$$\\binom{21}{3} - 4\\binom{14}{3} + 6\\binom{7}{3} = 1330 - 4(364) + 6(35)$$ [M1]
$= 1330 - 1456 + 210 = 84$ [A1].
**ECF:** Independent of (a).

(c) Write each integer $m \\in \\{1, 2, \\dots, 2n\\}$ uniquely in the form $m = 2^k \\cdot r$, where $k \\ge 0$ is an integer and $r \\in \\{1, 3, 5, \\dots, 2n - 1\\}$ is odd [M1].
There are exactly $n$ possible odd parts $r$ in $\\{1, 2, \\dots, 2n\\}$. By the Pigeonhole Principle, among any $n + 1$ chosen integers, two distinct integers $a = 2^{k_1} r$ and $b = 2^{k_2} r$ must share the same odd part $r$ [M1].
Without loss of generality $k_1 < k_2$, so $b = 2^{k_2 - k_1} a$, meaning $a \\mid b$ [A1].
**ECF:** Independent of (a) and (b).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Mathematical Induction, Monotone Convergence & Quadratic Error Bound',
        prompt: `The sequence $\\{a_n\\}$ is defined recursively by $a_1 = 2$ and
$$a_{n+1} = \\frac{1}{2}\\left(a_n + \\frac{3}{a_n}\\right) \\qquad (n \\ge 1).$$
(a) [3m] Prove by mathematical induction that $a_n > \\sqrt{3}$ for all positive integers $n$.
(b) [3m] Prove that $\\{a_n\\}$ is strictly decreasing, and deduce that $\\lim_{n \\to \\infty} a_n = \\sqrt{3}$.
(c) [4m] Show that $0 < a_{n+1} - \\sqrt{3} < \\frac{(a_n - \\sqrt{3})^2}{2\\sqrt{3}}$ for all $n \\ge 1$, and hence prove by mathematical induction that
$$a_n - \\sqrt{3} \\le 2\\sqrt{3}\\left(\\frac{2 - \\sqrt{3}}{2\\sqrt{3}}\\right)^{2^{n-1}} \\qquad \\text{for all } n \\ge 1.$$`,
        solution: `(a) Base case $n = 1$: $a_1 = 2 = \\sqrt{4} > \\sqrt{3}$, so the statement holds for $n = 1$ [B1].
Inductive step: assume $a_k > \\sqrt{3}$ for some $k \\ge 1$. Then
$$a_{k+1} - \\sqrt{3} = \\frac{a_k^2 - 2\\sqrt{3}\\,a_k + 3}{2a_k} = \\frac{(a_k - \\sqrt{3})^2}{2a_k} > 0$$ [M1],
so $a_{k+1} > \\sqrt{3}$. By mathematical induction, $a_n > \\sqrt{3}$ for all $n \\ge 1$ [A1].

(b) For all $n \\ge 1$, $a_{n+1} - a_n = \\frac{3 - a_n^2}{2a_n}$. Since $a_n > \\sqrt{3}$ from (a), $3 - a_n^2 < 0$ and $2a_n > 0$, so $a_{n+1} < a_n$ and $\\{a_n\\}$ is strictly decreasing [M1].
Because $\\{a_n\\}$ is strictly decreasing and bounded below by $\\sqrt{3}$, by the Monotone Convergence Theorem it converges to a limit $L \\ge \\sqrt{3}$ [B1].
Taking limits in the recurrence: $L = \\frac{1}{2}\\left(L + \\frac{3}{L}\\right) \\implies L^2 = 3 \\implies L = \\sqrt{3}$ (since $L \\ge \\sqrt{3} > 0$) [A1].
**ECF:** None needed for $a_n > \\sqrt{3}$ (given to prove in (a)).

(c) From $a_{n+1} - \\sqrt{3} = \\frac{(a_n - \\sqrt{3})^2}{2a_n}$ and $a_n > \\sqrt{3} > 0$:
$$0 < a_{n+1} - \\sqrt{3} < \\frac{(a_n - \\sqrt{3})^2}{2\\sqrt{3}}$$ [M1].
Let $d_n = \\frac{a_n - \\sqrt{3}}{2\\sqrt{3}}$; dividing the inequality by $2\\sqrt{3}$ gives $d_{n+1} < d_n^2$ for all $n \\ge 1$ [M1].
Base case $n = 1$: $d_1 = \\frac{2 - \\sqrt{3}}{2\\sqrt{3}} = d_1^{2^0}$, so $d_1 \\le d_1^{2^0}$ holds [B1].
Inductive step: assume $d_k \\le d_1^{2^{k-1}}$ for some $k \\ge 1$. Since $d_k > 0$, $d_{k+1} < d_k^2 \\le \\left(d_1^{2^{k-1}}\\right)^2 = d_1^{2^k}$. By mathematical induction, $d_n \\le d_1^{2^{n-1}}$, i.e. $a_n - \\sqrt{3} \\le 2\\sqrt{3}\\left(\\frac{2 - \\sqrt{3}}{2\\sqrt{3}}\\right)^{2^{n-1}}$ for all $n \\ge 1$ [A1].
**ECF:** None needed for $a_n > \\sqrt{3}$ (given in (a)).`
      }
    ]
  }
};
