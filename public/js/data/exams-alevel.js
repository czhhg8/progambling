// 6 Comprehensive GCE A-Level Practice Final Exams (Realistic SEAB Mark Allocations):
// - H2 Math (9758) Paper 1 (15 Qs = 100m, 3 hrs) & Paper 2 (16 Qs = 40m Pure + 60m Stats = 100m, 3 hrs)
// - H2 Further Math (9649) Paper 1 (15 Creative Qs = 100m, 3 hrs) & Paper 2 (16 Creative Qs = 50m Pure + 50m Stats = 100m, 3 hrs)
// - H3 Math (9820) Paper 1 (12 Proof/Text Qs = 80m, 3 hrs) & Paper 2 Master Challenge (16 Olympiad Qs = 100m, 3 hrs)

export const ALEVEL_EXAMS = {
  'exam-h2-9758-p1': {
    moduleId: 'exam-h2-9758-p1',
    pillar: 'h2math',
    code: '9758 Paper 1',
    title: 'H2 Mathematics — Pure Mathematics (15 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 5, topic: 'Inequalities & Substitution',
        prompt: `(a) [3m] Solve $\\frac{2x^2 - 5x - 3}{x - 1} \\le x - 3$ without a calculator.\n(b) [2m] Hence solve $\\frac{2\\ln^2 t - 5\\ln t - 3}{\\ln t - 1} \\le \\ln t - 3$.`,
        solution: `(a) $\\frac{x^2 - x - 6}{x - 1} = \\frac{(x-3)(x+2)}{x-1} \\le 0 \\implies x \\le -2$ or $1 < x \\le 3$.\n(b) $0 < t \\le e^{-2}$ or $e < t \\le e^3$.`
      },
      {
        num: 2, marks: 6, topic: 'Functions & Composites',
        prompt: `Let $f(x) = \\ln(x - 1)$ ($x > 1$) and $g(x) = e^{2x} + 1$ ($x \\in \\mathbb{R}$).\n(a) [2m] Show $fg$ exists and find $fg(x)$.\n(b) [2m] Find $(fg)^{-1}$ directly from $fg(x)$ and state its domain.\n(c) [2m] State whether $gf$ exists and find its exact range.`,
        solution: `(a) $R_g = (1, \\infty) = D_f \\implies fg$ exists; $fg(x) = \\ln(e^{2x}) = 2x$.\n(b) $(fg)^{-1}(x) = x/2$, domain $\\mathbb{R}$.\n(c) $R_f = \\mathbb{R} = D_g \\implies gf(x) = (x-1)^2 + 1$, range $(1, \\infty)$.`
      },
      {
        num: 3, marks: 8, topic: 'Curve Sketching & Transformations',
        prompt: `Curve $C$ has equation $y = \\frac{x^2 + 2x + 5}{x + 1}$.\n(a) [3m] Find all asymptotes and stationary points of $C$ algebraically.\n(b) [3m] Sketch $y = 1/f(x)$, clearly indicating asymptotes and turning points.\n(c) [2m] Describe a sequence of 3 transformations mapping $y = x + \\frac{1}{x}$ onto $C$.`,
        solution: `(a) $y = x + 1 + \\frac{4}{x+1}$; asymptotes $x = -1, y = x+1$; turning points $(-3, -4)$ max and $(1, 4)$ min.\n(b) $1/f(x)$ has horizontal asymptote $y=0$, crosses $(-1, 0)$, min at $(-3, -1/4)$, max at $(1, 1/4)$.\n(c) Stretch parallel to the $x$-axis by scale factor $2$ ($y = \\frac{x}{2} + \\frac{2}{x}$), stretch parallel to the $y$-axis by scale factor $2$ ($y = x + \\frac{4}{x}$), then translate $1$ unit in the $-x$ direction ($y = (x+1) + \\frac{4}{x+1}$).`
      },
      {
        num: 4, marks: 6, topic: 'Sequences & Series',
        prompt: `A geometric progression has first term $a > 0$ and common ratio $r > 0$ ($r \\neq 1$). The sum of the first 4 terms is 5 times the sum of the first 2 terms.\n(a) [3m] Find the exact value of $r$.\n(b) [3m] Given $u_1 + u_2 = 12$, find the smallest $n$ such that $S_n > 10^5$.`,
        solution: `(a) $\\frac{1 - r^4}{1 - r^2} = 1 + r^2 = 5 \\implies r = 2$.\n(b) $a(1+2) = 12 \\implies a = 4$; $4(2^n - 1) > 10^5 \\implies 2^n > 25001 \\implies n = 15$.`
      },
      {
        num: 5, marks: 6, topic: 'Complex Numbers (Cartesian)',
        prompt: `The polynomial $P(z) = z^4 - 4z^3 + 14z^2 - 36z + 45$ has $z = 2 + i$ as a root.\n(a) [2m] Explain why $2 - i$ is also a root and find the real quadratic factor.\n(b) [4m] Find all 4 roots of $P(z) = 0$ and prove that the 4 roots form a cyclic quadrilateral on the Argand diagram.`,
        solution: `(a) Real coefficients $\\implies 2-i$ is a root; $(z-2)^2 + 1 = z^2 - 4z + 5$.\n(b) Dividing gives $z^2 + 9 = 0 \\implies z = \\pm 3i$. Roots $2\\pm i, \\pm 3i$ form an isosceles trapezium (symmetric across real axis), hence cyclic.`
      },
      {
        num: 6, marks: 7, topic: 'Maclaurin Series',
        prompt: `(a) [4m] Expand $\\ln\\!\\left(\\frac{1 + 2x}{\\sqrt{1 - x}}\\right)$ in ascending powers of $x$ up to $x^3$, stating the exact range of $x$ for convergence.\n(b) [3m] Show that for sufficiently small $x$, $\\frac{1 - \\cos 2x}{x\\sin 3x} \\approx \\frac{2}{3} + kx^2$ and find the exact value of $k$.`,
        solution: `(a) $\\ln(1+2x) - \\frac{1}{2}\\ln(1-x) = \\frac{5}{2}x - \\frac{7}{4}x^2 + \\frac{17}{6}x^3 + \\dots$, valid for $-\\frac{1}{2} < x \\le \\frac{1}{2}$.\n(b) $\\frac{2x^2 - \\frac{2}{3}x^4}{3x^2 - \\frac{9}{2}x^4} = \\frac{2}{3}\\frac{1 - x^2/3}{1 - 3x^2/2} \\approx \\frac{2}{3}(1 + \\frac{7}{6}x^2) \\implies k = \\frac{7}{9}$.`
      },
      {
        num: 7, marks: 5, topic: 'Integration & Volume of Revolution',
        prompt: `Region $R$ is bounded by $y = \\frac{1}{\\sqrt{4 - x^2}}$, $y = 0$, $x = 0$, and $x = 1$.\n(a) [2m] Find the exact area of $R$.\n(b) [3m] Find the exact volume generated when $R$ is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) $[\\sin^{-1}(x/2)]_0^1 = \\frac{\\pi}{6}$.\n(b) $V = \\pi\\int_0^1 \\frac{dx}{4 - x^2} = \\frac{\\pi}{4}\\left[\\ln\\left|\\frac{2+x}{2-x}\\right|\\right]_0^1 = \\frac{\\pi}{4}\\ln 3$.`
      },
      {
        num: 8, marks: 8, topic: '3D Vectors (Lines & Planes)',
        prompt: `Planes $\\pi_1: x + 2y - z = 4$ and $\\pi_2: 2x - y + 3z = 3$ intersect in line $l$.\n(a) [3m] Find a vector equation of $l$.\n(b) [2m] Find the acute angle between $\\pi_1$ and $\\pi_2$.\n(c) [3m] Find the exact shortest distance from the origin $O$ to line $l$.`,
        solution: `(a) $\\mathbf{d} = (1,2,-1)\\times(2,-1,3) = (5,-5,-5) \\parallel (1,-1,-1)$; point $(2,1,0) \\implies \\mathbf{r} = (2,1,0)^\\top + \\lambda(1,-1,-1)^\\top$.\n(b) $\\cos\\theta = \\frac{|2-2-3|}{\\sqrt{6}\\sqrt{14}} = \\frac{3}{2\\sqrt{21}} \\implies 70.9^\\circ$.\n(c) $\\text{dist} = \\frac{|(2,1,0)\\times(1,-1,-1)|}{\\sqrt{3}} = \\frac{\\sqrt{1+4+9}}{\\sqrt{3}} = \\sqrt{\\frac{14}{3}}$.`
      },
      {
        num: 9, marks: 6, topic: 'Parametric Calculus',
        prompt: `Curve $C$ is given parametrically by $x = t - \\sin t$, $y = 1 - \\cos t$ ($0 < t < 2\\pi$).\n(a) [3m] Show that $\\frac{dy}{dx} = \\cot(t/2)$.\n(b) [3m] Find the equation of the normal to $C$ at $t = \\pi/2$, and verify that the normal passes through $(\\pi/2, 0)$.`,
        solution: `(a) $\\frac{\\sin t}{1 - \\cos t} = \\frac{2\\sin(t/2)\\cos(t/2)}{2\\sin^2(t/2)} = \\cot(t/2)$.\n(b) At $t=\\pi/2$: point $(\\frac{\\pi}{2}-1, 1)$, tangent slope $1 \\implies$ normal slope $-1$: $y - 1 = -(x - \\frac{\\pi}{2} + 1) \\implies y = -x + \\frac{\\pi}{2}$, which passes through $(\\frac{\\pi}{2}, 0)$.`
      },
      {
        num: 10, marks: 6, topic: 'Summation & Method of Differences',
        prompt: `(a) [2m] Express $\\frac{2}{r(r+1)(r+2)}$ in partial fractions.\n(b) [3m] Hence find $\\sum_{r=1}^n \\frac{2}{r(r+1)(r+2)}$ in terms of $n$.\n(c) [1m] Deduce the exact value of $\\sum_{r=1}^\\infty \\frac{2}{r(r+1)(r+2)}$.`,
        solution: `(a) $\\frac{1}{r} - \\frac{2}{r+1} + \\frac{1}{r+2}$.\n(b) Telescoping $\\sum_{r=1}^n \\left[\\left(\\frac{1}{r}-\\frac{1}{r+1}\\right) - \\left(\\frac{1}{r+1}-\\frac{1}{r+2}\\right)\\right] = \\left(1 - \\frac{1}{n+1}\\right) - \\left(\\frac{1}{2} - \\frac{1}{n+2}\\right) = \\frac{1}{2} - \\frac{1}{(n+1)(n+2)}$.\n(c) As $n \\to \\infty$, sum $\\to \\frac{1}{2}$.`
      },
      {
        num: 11, marks: 7, topic: 'Implicit Differentiation',
        prompt: `A curve $C$ has equation $x^2 + xy + y^2 = 12$.\n(a) [2m] Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.\n(b) [3m] Find the exact coordinates of all points on $C$ where the tangent is parallel to the $x$-axis.\n(c) [2m] Find the equation of the tangent to $C$ at $(2, 2)$.`,
        solution: `(a) $2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x+y}{x+2y}$.\n(b) $\\frac{dy}{dx} = 0 \\implies y = -2x$; sub into curve: $3x^2 = 12 \\implies x = \\pm 2$, giving $(2, -4)$ and $(-2, 4)$.\n(c) At $(2, 2)$, $\\frac{dy}{dx} = -1 \\implies y - 2 = -(x - 2) \\implies x + y = 4$.`
      },
      {
        num: 12, marks: 7, topic: 'Integration Techniques',
        prompt: `(a) [3m] Find $\\int x \\ln x\\,dx$.\n(b) [4m] Hence evaluate $\\int_1^e x(\\ln x)^2\\,dx$ exactly.`,
        solution: `(a) By parts ($u = \\ln x, dv = x\\,dx$): $\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C$.\n(b) By parts ($u = (\\ln x)^2, dv = x\\,dx$): $\\left[\\frac{1}{2}x^2(\\ln x)^2\\right]_1^e - \\int_1^e x\\ln x\\,dx = \\frac{1}{2}e^2 - \\left(\\frac{1}{4}e^2 + \\frac{1}{4}\\right) = \\frac{e^2 - 1}{4}$.`
      },
      {
        num: 13, marks: 6, topic: 'Complex Numbers (Cartesian Form & Polynomial Roots)',
        prompt: `The complex number $w = 1 + 2i$ is a root of the cubic equation $z^3 - 5z^2 + az + b = 0$, where $a$ and $b$ are real constants.\n(a) [2m] State another complex root of the equation, and hence find the exact values of $a$, $b$, and the real root.\n(b) [2m] Express $\\frac{w^2}{w - 2}$ in the Cartesian form $x + iy$, where $x, y \\in \\mathbb{R}$.\n(c) [2m] Find the exact complex square roots of $-3 + 4i$ in the form $p + iq$ ($p, q \\in \\mathbb{R}$).`,
        solution: `(a) Since the coefficients are real, the conjugate $w^* = 1 - 2i$ is also a root, giving quadratic factor $(z - 1)^2 + 4 = z^2 - 2z + 5$. Letting the real root be $r$: $(z - r)(z^2 - 2z + 5) = z^3 - (r + 2)z^2 + (2r + 5)z - 5r$. Comparing coefficients gives $r = 3$, $a = 2(3) + 5 = 11$, and $b = -5(3) = -15$.\n(b) $w^2 = (1 + 2i)^2 = -3 + 4i$ and $w - 2 = -1 + 2i$. Thus $\\frac{-3 + 4i}{-1 + 2i} = \\frac{(-3 + 4i)(-1 - 2i)}{(-1)^2 + 2^2} = \\frac{11 + 2i}{5} = \\frac{11}{5} + \\frac{2}{5}i$.\n(c) Let $(p + iq)^2 = -3 + 4i$. Then $p^2 - q^2 = -3$, $2pq = 4$ ($pq = 2 > 0$), and $p^2 + q^2 = \\sqrt{(-3)^2 + 4^2} = 5$. Solving gives $p^2 = 1, q^2 = 4$, so the square roots are $1 + 2i$ and $-1 - 2i$.`
      },
      {
        num: 14, marks: 7, topic: '3D Vectors (Foot of Perpendicular & Reflection)',
        prompt: `Point $A$ has position vector $(1, 3, -2)^\\top$ and plane $\\pi$ has equation $2x - y + 2z = 4$.\n(a) [3m] Find the coordinates of the foot of the perpendicular $N$ from $A$ to $\\pi$.\n(b) [2m] Find the exact shortest distance from $A$ to $\\pi$.\n(c) [2m] Hence find the coordinates of $A'$, the reflection of $A$ in $\\pi$.`,
        solution: `(a) Line through $A$ perp to $\\pi$: $(1+2t, 3-t, -2+2t)$; sub into $\\pi$: $9t - 5 = 4 \\implies t = 1 \\implies N(3, 2, 0)$.\n(b) $|\\overrightarrow{AN}| = |(2, -1, 2)| = 3$.\n(c) $\\overrightarrow{OA'} = 2\\overrightarrow{ON} - \\overrightarrow{OA} = (5, 1, 2)^\\top \\implies A'(5, 1, 2)$.`
      },
      {
        num: 15, marks: 10, topic: 'Real-World Application (ODE + Modelling)',
        prompt: `A cylindrical tank of radius $2\\text{ m}$ leaks water through a small bottom hole while water is pumped in at a constant rate of $0.4\\pi\\text{ m}^3/\\text{min}$, so that the water height $h(t)$ (in metres) satisfies $\\frac{dh}{dt} = 0.1 - 0.05\\sqrt{h}$.\n(a) [2m] Find the steady-state height $h_\\infty$.\n(b) [5m] Using $u = \\sqrt{h}$, solve for $t$ in terms of $h$ given $h(0) = 1$.\n(c) [2m] Find the exact time taken for the water height to rise from $1\\text{ m}$ to $2.25\\text{ m}$.\n(d) [1m] Comment on whether the tank ever reaches $h_\\infty$ in finite time.`,
        solution: `(a) $0.1 - 0.05\\sqrt{h} = 0 \\implies h_\\infty = 4\\text{ m}$.\n(b) $2u\\frac{du}{dt} = 0.05(2 - u) \\implies \\int \\frac{40u}{2-u}du = t \\implies t = -40(u - 1) - 80\\ln(2 - u) = 40(1 - \\sqrt{h}) - 80\\ln(2 - \\sqrt{h})$.\n(c) At $h = 2.25$ ($u = 1.5$): $t = -20 - 80\\ln(0.5) = 80\\ln 2 - 20 \\approx 35.5\\text{ min}$.\n(d) As $u \\to 2^-$, $-80\\ln(2-u) \\to +\\infty$, so $h(t)$ approaches $4\\text{ m}$ asymptotically without reaching it in finite time.`
      }
    ]
  },

  'exam-h2-9758-p2': {
    moduleId: 'exam-h2-9758-p2',
    pillar: 'h2math',
    code: '9758 Paper 2',
    title: 'H2 Mathematics — Pure (40m) + Prob & Stats (60m) (10 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 9, topic: 'Pure: Functions, Self-Inverse Parameter & Composite Functions',
        prompt: `Functions $f$ and $g$ are defined by
$$f(x) = \\frac{ax + b}{x - 2}, \\quad x \\in \\mathbb{R},\\ x \\neq 2,$$
where $a, b$ are real constants with $2a + b \\neq 0$, and
$$g(x) = \\sqrt{x + 5} + 2, \\quad x \\in \\mathbb{R},\\ x > -5.$$
(a) [3m] Express $f(x)$ in the form $a + \\frac{2a + b}{x - 2}$, and hence determine the condition on $a$ for $f$ to be self-inverse (i.e., $f^{-1}(x) = f(x)$ for all $x \\neq 2$).
(b) [2m] For the rest of this question, take $a = 2$ and $b = 1$, so that $f(x) = \\frac{2x + 1}{x - 2}$ ($x \\neq 2$). Explain why $gf$ does not exist, and show that $fg$ exists.
(c) [2m] Find the exact range of $fg$.
(d) [2m] Solve the equation $fg(x) = g(x)$ exactly.`,
        solution: `(a) Writing $ax + b = a(x - 2) + (2a + b)$ gives $f(x) = a + \\frac{2a + b}{x - 2}$ [B1].
Let $y = \\frac{ax + b}{x - 2} \\implies xy - 2y = ax + b \\implies x(y - a) = 2y + b \\implies f^{-1}(x) = \\frac{2x + b}{x - a}$ for $x \\neq a$ [M1].
For $f^{-1}(x) = f(x)$ identically (with $2a + b \\neq 0$), we require $a = 2$ (and $b \\neq -4$) [A1].
(b) Since $f(x) = 2 + \\frac{5}{x - 2}$ has $R_f = \\mathbb{R} \\setminus \\{2\\}$ and $D_g = (-5, \\infty)$, $R_f \\not\\subseteq D_g$ (e.g. $f(1) = -3$, $f(1.5) = -8 \\notin D_g$), so $gf$ does not exist [B1].
For $x > -5$, $\\sqrt{x + 5} > 0$, so $R_g = (2, \\infty) \\subseteq \\mathbb{R} \\setminus \\{2\\} = D_f$; hence $fg$ exists [B1].
**ECF:** Independent of (a) since $a = 2, b = 1$ are specified; award B1 for each correct domain/range inclusion check.
(c) As $u = g(x)$ varies over $(2, \\infty)$, $f(u) = 2 + \\frac{5}{u - 2}$ strictly decreases from $+\\infty$ to $2$ [M1], so the exact range of $fg$ is $(2, \\infty)$ [A1].
**ECF:** Award M1, A1 FT if $R_f$ or $R_g$ from (b) is mapped consistently through $f(u) = 2 + \\frac{5}{u - 2}$ (provided $R_g \\subseteq D_f$).
(d) Let $u = g(x) > 2$. Then $\\frac{2u + 1}{u - 2} = u \\implies u^2 - 4u - 1 = 0 \\implies u = 2 \\pm \\sqrt{5}$ [M1].
Since $u > 2$, reject $2 - \\sqrt{5} < 0$; taking $u = 2 + \\sqrt{5}$ gives $\\sqrt{x + 5} + 2 = 2 + \\sqrt{5} \\implies \\sqrt{x + 5} = \\sqrt{5} \\implies x = 0$ [A1].
**ECF:** Award M1 for reducing $fg(x) = g(x)$ to $f(u) = u$ (or directly substituting $g(x)$); award A1 FT if a wrong lower bound for $R_g$ from (b) is used consistently to accept/reject roots.`
      },
      {
        num: 2, marks: 9, topic: 'Pure: Arithmetic & Geometric Progressions Synthesis',
        prompt: `A geometric progression has first term $a > 0$ and common ratio $r$ ($r \\neq 1$). An arithmetic progression with non-zero common difference $d$ has its first, second, and fifth terms equal to the first, third, and second terms of the geometric progression respectively.
(a) [3m] Show that $r = -\\frac{3}{4}$ and express $d$ in terms of $a$.
(b) [3m] Given that the sum to infinity $S_\\infty$ of the geometric progression is $16$, find the exact sum of the first $20$ terms of the arithmetic progression.
(c) [3m] Let $S_n$ denote the sum of the first $n$ terms of the geometric progression. Find the least positive integer $n$ such that $|S_\\infty - S_n| < 0.01$.`,
        solution: `(a) The AP terms satisfy $u_1 = a$, $u_2 = a + d = ar^2$, and $u_5 = a + 4d = ar$, so $d = a(r^2 - 1)$ and $4d = a(r - 1)$ [M1].
Eliminating $d$ (with $a > 0$): $4(r^2 - 1) = r - 1 \\implies (r - 1)(4r + 3) = 0$. Since $r \\neq 1$, $r = -\\frac{3}{4}$ [A1].
Substituting back gives $d = a\\left(\\frac{9}{16} - 1\\right) = -\\frac{7}{16}a$ [A1].
(b) Since $|r| = \\frac{3}{4} < 1$, $S_\\infty = \\frac{a}{1 - (-3/4)} = \\frac{4a}{7} = 16 \\implies a = 28$ [M1].
Hence $d = -\\frac{7}{16}(28) = -\\frac{49}{4}$ [A1].
The sum of the first $20$ terms of the AP is $S_{20}^{\\text{AP}} = \\frac{20}{2}\\left(2(28) + 19\\left(-\\frac{49}{4}\\right)\\right) = 10\\left(56 - \\frac{931}{4}\\right) = -\\frac{3535}{2}$ (or $-1767.5$) [A1].
**ECF:** Since $r = -\\frac{3}{4}$ is given in (a), $a = 28$ is required for M1; if $d$ in terms of $a$ was wrong in (a), allow FT for the second and third A1 marks using the student's $d(a)$ and $a = 28$.
(c) Since $S_n = \\frac{a(1 - r^n)}{1 - r} = S_\\infty(1 - r^n)$, we have $S_\\infty - S_n = S_\\infty r^n = 16\\left(-\\frac{3}{4}\\right)^n$ [M1].
Thus $|S_\\infty - S_n| < 0.01 \\iff \\left(\\frac{3}{4}\\right)^n < \\frac{1}{1600} \\implies n > \\frac{\\ln 1600}{\\ln(4/3)} \\approx 25.645$ [M1].
Hence the least positive integer is $n = 26$ [A1].
**ECF:** Independent of (b) since $S_\\infty = 16$ and $r = -\\frac{3}{4}$ are given; if student substitutes an erroneous $a$ from (b) into $S_n = \\frac{a(1-r^n)}{1-r}$ consistently, award both M1 marks for the inequality and logarithmic method, but final A1 requires $n = 26$.`
      },
      {
        num: 3, marks: 10, topic: 'Pure: Implicit Differentiation, Maclaurin Series & Substitution Integration',
        prompt: `A curve $C$ passing through the origin $(0, 0)$ is defined implicitly for $x$ near $0$ by
$$e^y + xy = 1 + x^2.$$
(a) [3m] Show that $(e^y + x)\\frac{dy}{dx} + y = 2x$, and hence prove that $(0, 0)$ is a local minimum point of $C$.
(b) [3m] Find the Maclaurin series for $y$ up to and including the term in $x^3$.
(c) [1m] Hence estimate $\\int_0^{0.5} y\\,dx$ correct to $4$ decimal places.
(d) [3m] Find the exact value of $\\int_0^{\\ln 2} \\frac{e^{2x}}{(1 + e^x)^2}\\,dx$ using the substitution $u = 1 + e^x$.`,
        solution: `(a) Differentiating $e^y + xy = 1 + x^2$ implicitly with respect to $x$: $e^y\\frac{dy}{dx} + y + x\\frac{dy}{dx} = 2x \\implies (e^y + x)\\frac{dy}{dx} + y = 2x$ [M1].
At $(0, 0)$: $(1 + 0)y'(0) + 0 = 0 \\implies y'(0) = 0$. Differentiating again: $(e^y + x)y'' + (e^y y' + 1)y' + y' = 2 \\implies (e^y + x)y'' + e^y(y')^2 + 2y' = 2$ [M1].
At $(0, 0)$: $1\\cdot y''(0) + 0 + 0 = 2 \\implies y''(0) = 2 > 0$, so $(0, 0)$ is a local minimum point of $C$ [A1].
(b) Differentiating $(e^y + x)y'' + e^y(y')^2 + 2y' = 2$ with respect to $x$:
$(e^y + x)y''' + (e^y y' + 1)y'' + e^y(y')^3 + 2e^y y' y'' + 2y'' = 0$ [M1].
At $(0, 0)$ with $y(0) = 0, y'(0) = 0, y''(0) = 2$: $y'''(0) + (1)(2) + 0 + 0 + 2(2) = 0 \\implies y'''(0) = -6$ [A1].
Hence $y = 0 + 0\\cdot x + \\frac{2}{2!}x^2 + \\frac{-6}{3!}x^3 + \\dots = x^2 - x^3 + \\dots$ [A1].
**ECF:** If $y''(0)$ was found incorrectly in (a) (with $y'(0) = 0$), award M1 for correctly differentiating the student's second-derivative identity and allow FT on the final A1 for substituting their $y''(0)$ and $y'''(0)$ into $\\frac{y''(0)}{2!}x^2 + \\frac{y'''(0)}{3!}x^3$.
(c) $\\int_0^{0.5} y\\,dx \\approx \\int_0^{0.5} (x^2 - x^3)\\,dx = \\left[\\frac{x^3}{3} - \\frac{x^4}{4}\\right]_0^{0.5} = \\frac{1}{24} - \\frac{1}{64} = \\frac{5}{192} \\approx 0.0260$ [A1].
**ECF:** Award A1 FT for accurately integrating the student's cubic Maclaurin polynomial from (b) on $[0, 0.5]$ to $4$ d.p.
(d) Let $u = 1 + e^x$, so $du = e^x\\,dx$, $e^x = u - 1$, and limits $x = 0 \\to u = 2$, $x = \\ln 2 \\to u = 3$ [M1].
The integral becomes $\\int_2^3 \\frac{u - 1}{u^2}\\,du = \\int_2^3 \\left(\\frac{1}{u} - \\frac{1}{u^2}\\right)\\,du = \\left[\\ln u + \\frac{1}{u}\\right]_2^3$ [M1] $= \\left(\\ln 3 + \\frac{1}{3}\\right) - \\left(\\ln 2 + \\frac{1}{2}\\right) = \\ln\\frac{3}{2} - \\frac{1}{6}$ [A1].
**ECF:** Independent of (a)–(c); no carry-forward applies.`
      },
      {
        num: 4, marks: 12, topic: 'Pure: 3D Vectors (Planes, Area, Tetrahedron Volume & Foot of Perpendicular)',
        prompt: `Relative to the origin $O$, points $A$, $B$, and $C$ have position vectors
$$\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}, \\quad \\mathbf{b} = \\begin{pmatrix} 4 \\\\ 3 \\\\ 1 \\end{pmatrix}, \\quad \\mathbf{c} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 2 \\end{pmatrix}.$$
(a) [3m] Find a Cartesian equation of the plane $\\pi$ passing through $A$, $B$, and $C$.
(b) [2m] Find the exact area of $\\triangle ABC$.
(c) [3m] Point $D$ has position vector $\\begin{pmatrix} 6 \\\\ k \\\\ -2 \\end{pmatrix}$, where $k \\in \\mathbb{R}$. Given that the volume of the tetrahedron $ABCD$ is $8\\text{ units}^3$ and that $D$ lies on the same side of $\\pi$ as the origin $O$, find the exact value of $k$.
(d) [2m] Find the coordinates of the foot of the perpendicular $F$ from $D$ to $\\pi$.
(e) [2m] Find the acute angle that the line $AD$ makes with $\\pi$, giving your answer correct to $0.1^\\circ$.`,
        solution: `(a) $\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\overrightarrow{AC} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 3 \\end{pmatrix}$ [M1].
A normal vector to $\\pi$ is $\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ -1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -2 \\\\ -2 \\end{pmatrix} \\parallel \\begin{pmatrix} 2 \\\\ -1 \\\\ -1 \\end{pmatrix}$ [M1].
Using $A(2, 1, -1)$: $2(2) - 1 - (-1) = 4$, so $\\pi$ has Cartesian equation $2x - y - z = 4$ [A1].
(b) $\\overrightarrow{AB} \\times \\overrightarrow{AC} = 2\\begin{pmatrix} 4 \\\\ -2 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ -4 \\\\ -4 \\end{pmatrix}$ [M1], so $\\text{Area}(\\triangle ABC) = \\frac{1}{2}\\sqrt{64 + 16 + 16} = \\frac{1}{2}\\sqrt{96} = 2\\sqrt{6}$ [A1].
**ECF:** Allow M1, A1 FT if $\\overrightarrow{AB}$ or $\\overrightarrow{AC}$ had an arithmetic slip in (a), provided the student computes $\\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|$ accurately from their unscaled direction vectors.
(c) Since $\\text{Volume}(ABCD) = \\frac{1}{3} \\times \\text{Area}(\\triangle ABC) \\times h = 8$, the perpendicular height $h$ from $D$ to $\\pi$ satisfies $\\frac{1}{3}(2\\sqrt{6})h = 8 \\implies h = \\frac{12}{\\sqrt{6}} = 2\\sqrt{6}$ [M1].
The distance from $D(6, k, -2)$ to $\\pi$ is $\\frac{|2(6) - k - (-2) - 4|}{\\sqrt{2^2 + (-1)^2 + (-1)^2}} = \\frac{|10 - k|}{\\sqrt{6}} = 2\\sqrt{6} \\implies |10 - k| = 12$, giving $k = -2$ or $k = 22$ [M1].
Evaluating $2x - y - z - 4$ at $O(0, 0, 0)$ gives $-4 < 0$. For $D$ to lie on the same side of $\\pi$ as $O$, we require $10 - k < 0 \\implies k > 10$, hence $k = 22$ [A1].
**ECF:** Award both M1 marks FT for using the student's $\\text{Area}(\\triangle ABC)$ from (b) and plane $\\pi$ from (a) to form the distance equation $|\\mathbf{n}\\cdot\\mathbf{d} - p|/|\\mathbf{n}| = h$, and A1 FT if the same-side sign test against $O$ is applied consistently to select the correct root.
(d) Line through $D(6, 22, -2)$ perpendicular to $\\pi$: $\\mathbf{r} = \\begin{pmatrix} 6 \\\\ 22 \\\\ -2 \\end{pmatrix} + t\\begin{pmatrix} 2 \\\\ -1 \\\\ -1 \\end{pmatrix}$. Substituting into $\\pi$: $2(6 + 2t) - (22 - t) - (-2 - t) = 4 \\implies 6t - 8 = 4 \\implies t = 2$ [M1], giving $F(10, 20, -4)$ [A1].
**ECF:** Award M1, A1 FT using the student's plane $\\pi$ from (a) and value of $k$ from (c).
(e) $\\overrightarrow{AD} = \\begin{pmatrix} 4 \\\\ 21 \\\\ -1 \\end{pmatrix}$ has length $\\sqrt{16 + 441 + 1} = \\sqrt{458}$, so the acute angle $\\alpha$ between $AD$ and $\\pi$ satisfies $\\sin\\alpha = \\frac{DF}{AD} = \\frac{2\\sqrt{6}}{\\sqrt{458}} = \\sqrt{\\frac{12}{229}}$ [M1], giving $\\alpha \\approx 13.2^\\circ$ [A1].
**ECF:** Award M1, A1 FT using $\\sin\\alpha = \\frac{|\\overrightarrow{AD}\\cdot\\mathbf{n}|}{|\\overrightarrow{AD}||\\mathbf{n}|}$ (or $\\frac{DF}{AD}$) with the student's $k$ from (c) and $\\mathbf{n}$ from (a).`
      },
      {
        num: 5, marks: 8, topic: 'Stats: Permutations & Combinations',
        prompt: `The $10$ letters of the word \`STATISTICS\` are arranged in a row.
(a) [2m] Find the total number of distinct arrangements of all $10$ letters.
(b) [3m] Find the number of distinct arrangements in which the two \`I\`s are adjacent and no two \`S\`s are adjacent.
(c) [3m] Four letters are chosen from the $10$ letters to form a $4$-letter code. Find the number of distinct $4$-letter codes that contain at least two \`T\`s.`,
        solution: `(a) The multiset has $3$ \`S\`s, $3$ \`T\`s, $2$ \`I\`s, $1$ \`A\`, and $1$ \`C\`, so the total number of distinct arrangements is $\\frac{10!}{3!\\,3!\\,2!}$ [M1] $= \\frac{3628800}{72} = 50400$ [A1].
(b) Treat the two adjacent \`I\`s as a single unit \`[II]\`. First arrange the $6$ units \`T, T, T, [II], A, C\` in $\\frac{6!}{3!} = 120$ ways [M1].
These $6$ units create $7$ gaps into which the $3$ identical \`S\`s are placed in $\\binom{7}{3} = 35$ ways [M1].
Total arrangements $= 120 \\times 35 = 4200$ [A1].
**ECF:** Independent of (a); no carry-forward applies from (a) (if student miscounted multiplicities in (a), still require the true counts of \`STATISTICS\` here).
(c) Split into disjoint cases by the letter composition:
- Three \`T\`s and $1$ other letter ($4$ choices from \`S, I, A, C\`): $4 \\times \\frac{4!}{3!} = 16$ codes [M1].
- Two \`T\`s and $2$ identical other letters ($2$ choices: \`SS\` or \`II\`): $2 \\times \\frac{4!}{2!\\,2!} = 12$ codes [M1].
- Two \`T\`s and $2$ distinct other letters ($\\binom{4}{2} = 6$ choices from \`S, I, A, C\`): $6 \\times \\frac{4!}{2!} = 72$ codes.
Hence total $= 16 + 12 + 72 = 100$ distinct codes [A1].
**ECF:** Independent of (a)–(b); award M1 for correct $3$-T case and M1 for splitting the $2$-T case into identical vs distinct other letters, even if one subcase has an arithmetic slip.`
      },
      {
        num: 6, marks: 11, topic: 'Stats: Discrete Random Variables & Game Expectation',
        prompt: `A bag contains $5$ red balls and $k$ blue balls, where $k \\ge 2$ is an integer. Two balls are drawn at random without replacement. Let $X$ be the number of red balls drawn.
(a) [3m] Write down the probability distribution of $X$ in terms of $k$, and show that $E(X) = \\frac{10}{k + 5}$.
(b) [2m] Given that $P(X = 1) = \\frac{5}{9}$, find the possible values of $k$.
(c) [2m] Taking $k = 5$, find the exact value of $\\text{Var}(X)$.
(d) [1m] In a carnival game using this bag ($k = 5$), a player pays $c$ dollars to play one round and receives $3X^2$ dollars. Find the exact value of $c$ for which the game is fair.
(e) [3m] Find the standard deviation of the player's total net gain over $10$ independent rounds, correct to $2$ decimal places.`,
        solution: `(a) $P(X = 0) = \\frac{k(k - 1)}{(k + 5)(k + 4)}$, $P(X = 1) = \\frac{10k}{(k + 5)(k + 4)}$, $P(X = 2) = \\frac{20}{(k + 5)(k + 4)}$ [B1].
Then $E(X) = 0 + \\frac{10k}{(k + 5)(k + 4)} + 2\\cdot\\frac{20}{(k + 5)(k + 4)} = \\frac{10k + 40}{(k + 5)(k + 4)}$ [M1] $= \\frac{10(k + 4)}{(k + 5)(k + 4)} = \\frac{10}{k + 5}$ [A1].
(b) $\\frac{10k}{(k + 5)(k + 4)} = \\frac{5}{9} \\implies 18k = k^2 + 9k + 20 \\implies k^2 - 9k + 20 = 0 \\implies (k - 4)(k - 5) = 0$ [M1].
Thus $k = 4$ or $k = 5$ (both satisfy $k \\ge 2$) [A1].
**ECF:** Allow M1 FT for equating the student's $P(X = 1)$ from (a) to $\\frac{5}{9}$ and forming a quadratic in $k$; A1 requires $k = 4, 5$.
(c) For $k = 5$: $P(X = 0) = \\frac{2}{9}$, $P(X = 1) = \\frac{5}{9}$, $P(X = 2) = \\frac{2}{9}$, with $E(X) = 1$.
$E(X^2) = 0 + \\frac{5}{9} + 4\\left(\\frac{2}{9}\\right) = \\frac{13}{9}$ [M1], so $\\text{Var}(X) = \\frac{13}{9} - 1^2 = \\frac{4}{9}$ [A1].
**ECF:** Independent of (b) since $k = 5$ is specified; if student's $P(X = x)$ from (a) had an error (still summing to $1$), award M1 FT for $E(X^2) - [E(X)]^2$ using their distribution.
(d) For a fair game, $c = E(3X^2) = 3\\left(\\frac{13}{9}\\right) = \\frac{13}{3}$ dollars [B1].
**ECF:** Award B1 FT for $3 \\times (\\text{student's } E(X^2) \\text{ from (c)})$.
(e) $E(X^4) = 0 + \\frac{5}{9} + 16\\left(\\frac{2}{9}\\right) = \\frac{37}{9}$, so $\\text{Var}(X^2) = \\frac{37}{9} - \\left(\\frac{13}{9}\\right)^2 = \\frac{164}{81}$ [M1].
Hence $\\text{Var}(3X^2 - c) = 9\\cdot\\frac{164}{81} = \\frac{164}{9}$ and over $10$ independent rounds $\\text{Var}(W_{10}) = 10\\cdot\\frac{164}{9} = \\frac{1640}{9}$ [M1], giving $\\text{SD} = \\frac{\\sqrt{1640}}{3} \\approx 13.50$ dollars [A1].
**ECF:** Award first M1 FT using student's $E(X^2)$ from (c) (and noting constant $c$ does not affect variance); award second M1 and A1 FT for $\\sqrt{10 \\times 9 \\times \\text{student's Var}(X^2)}$.`
      },
      {
        num: 7, marks: 10, topic: 'Stats: Binomial Distribution (Unknown p, Conditional & Batch Acceptance)',
        prompt: `An autonomous drone manufacturer tests its obstacle-avoidance sensor in batches of $15$ flights. Let $X$ be the number of successful flights in a batch, where each flight succeeds with probability $p$ ($0 < p < 1$).
(a) [2m] State two assumptions needed for $X$ to be modelled by a binomial distribution in this context.
(b) [3m] Given that $P(X = 12) = P(X = 13)$, find the exact value of $p$.
(c) [2m] Using $p = 0.8$ instead, find $P(X \\ge 12)$ and $P(X = 14 \\mid X \\ge 12)$ correct to $4$ decimal places.
(d) [2m] Still using $p = 0.8$, a batch is accepted if at least $12$ flights succeed. Five independent batches are tested on a given day. Find the probability that at least $4$ batches are accepted, correct to $4$ decimal places.
(e) [1m] State the expected total number of successful flights across all $5$ batches.`,
        solution: `(a) (1) The outcome (success or failure) of each flight is independent of every other flight [B1]. (2) The probability $p$ of a successful flight is constant across all $15$ flights in the batch [B1].
(b) $\\binom{15}{12}p^{12}(1 - p)^3 = \\binom{15}{13}p^{13}(1 - p)^2$ [M1].
Dividing by $p^{12}(1 - p)^2$ (since $0 < p < 1$): $455(1 - p) = 105p \\implies 13(1 - p) = 3p$ [M1] $\\implies 16p = 13 \\implies p = \\frac{13}{16} = 0.8125$ [A1].
**ECF:** Independent of (a); no carry-forward applies.
(c) With $X \\sim B(15, 0.8)$: $P(X \\ge 12) = 1 - P(X \\le 11) \\approx 0.6482$ [A1].
$P(X = 14 \\mid X \\ge 12) = \\frac{P(X = 14)}{P(X \\ge 12)} = \\frac{0.131941}{0.648162} \\approx 0.2036$ [A1].
**ECF:** Independent of (b) since $p = 0.8$ is specified; for the second A1, allow FT for $\\frac{P(X = 14)}{\\text{student's } P(X \\ge 12)}$ (using unrounded intermediate values where possible).
(d) Let $Y \\sim B(5, q)$ where $q = P(X \\ge 12) = 0.648162$ [M1].
$P(Y \\ge 4) = 5q^4(1 - q) + q^5 \\approx 0.4249$ [A1].
**ECF:** Award M1, A1 FT using $Y \\sim B(5, q)$ with the student's value of $q = P(X \\ge 12)$ from (c) (provided $0 < q < 1$).
(e) Expected total successful flights across $5$ batches $= 5 \\times E(X) = 5 \\times (15 \\times 0.8) = 60$ [B1].
**ECF:** Independent of (c)–(d) since $n = 15, p = 0.8$ are given.`
      },
      {
        num: 8, marks: 10, topic: 'Stats: Normal Distribution & Linear Combinations',
        prompt: `The masses of large apples $L$ and small apples $S$ (in grams) sold at an orchard follow independent normal distributions $L \\sim N(\\mu, \\sigma^2)$ and $S \\sim N(120, 8^2)$.
(a) [3m] Given that $P(L < 188) = 0.1587$ and $P(L > 224) = 0.0228$, find $\\mu$ and $\\sigma$ to the nearest integer.
(b) [3m] Using $L \\sim N(200, 12^2)$, a gift box consists of $4$ randomly chosen large apples and $6$ randomly chosen small apples packed in an empty box of fixed mass $150\\text{ g}$. Find the probability that the total mass of a randomly chosen gift box exceeds $1700\\text{ g}$.
(c) [2m] Find the probability that the mass of one randomly chosen large apple is less than $1.6$ times the mass of one randomly chosen small apple.
(d) [2m] Compare $P(\\bar{L}_4 > 206)$ with $P(L > 206)$, where $\\bar{L}_4$ is the mean mass of $4$ randomly chosen large apples, explaining clearly why the two probabilities differ.`,
        solution: `(a) Standardising: $\\frac{188 - \\mu}{\\sigma} = \\Phi^{-1}(0.1587) = -1.00$ and $\\frac{224 - \\mu}{\\sigma} = \\Phi^{-1}(0.9772) = 2.00$ [M1].
Subtracting: $3\\sigma = 36 \\implies \\sigma = 12$ [A1], and $\\mu = 188 + 12 = 200$ [A1].
(b) Let $T = 150 + \\sum_{i=1}^4 L_i + \\sum_{j=1}^6 S_j$. Then $E(T) = 150 + 4(200) + 6(120) = 1670$ [B1], and $\\text{Var}(T) = 4(12^2) + 6(8^2) = 576 + 384 = 960$, so $T \\sim N(1670, 960)$ [M1].
$P(T > 1700) = P\\left(Z > \\frac{1700 - 1670}{\\sqrt{960}}\\right) = P(Z > 0.9682) \\approx 0.1665$ [A1].
**ECF:** Independent of (a) since $L \\sim N(200, 12^2)$ is given; if $E(T)$ or $\\text{Var}(T)$ has a minor slip (e.g. omitting $150$), award A1 FT only if $\\text{Var}(T)$ uses independent sums $4\\sigma_L^2 + 6\\sigma_S^2$ (not $(4\\sigma_L)^2$).
(c) Let $D = L - 1.6S \\sim N(200 - 1.6(120), 12^2 + 1.6^2(8^2)) = N(8, 307.84)$ [M1].
$P(D < 0) = P\\left(Z < \\frac{-8}{\\sqrt{307.84}}\\right) = P(Z < -0.4560) \\approx 0.3242$ [A1].
**ECF:** Independent of (b); no FT if student subtracts variances ($\\sigma_L^2 - 1.6^2\\sigma_S^2$).
(d) $\\bar{L}_4 \\sim N(200, 12^2/4) = N(200, 6^2)$, so $P(\\bar{L}_4 > 206) = P(Z > 1) \\approx 0.1587$, whereas $P(L > 206) = P(Z > 0.5) \\approx 0.3085$ [M1].
Averaging $4$ independent apples reduces the variance by a factor of $4$ (halving the standard deviation), making the distribution of $\\bar{L}_4$ more tightly concentrated around $200\\text{ g}$ so $P(\\bar{L}_4 > 206) < P(L > 206)$ [A1].
**ECF:** Independent of (b)–(c); award A1 for the variance-reduction explanation even if a minor rounding slip occurs in M1.`
      },
      {
        num: 9, marks: 11, topic: 'Stats: Sampling, Unbiased Estimates, CLT & Hypothesis Testing',
        prompt: `A coffee roaster claims that the mean mass of coffee beans in its standard packets is $250\\text{ g}$. A consumer watchdog suspects that the packets are underfilled and weighs a random sample of $50$ packets. Letting $x$ denote the mass of a packet in grams, the summary data are
$$\\sum (x - 250) = -90, \\qquad \\sum (x - 250)^2 = 1620.$$
(a) [3m] Calculate the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$.
(b) [4m] Test the consumer watchdog's suspicion at the $1\\%$ significance level, stating your hypotheses, test statistic, and $p$-value clearly.
(c) [2m] Explain whether it was necessary to assume that the packet masses follow a normal distribution in order to perform the test in (b).
(d) [2m] Suppose instead that the watchdog had tested whether the mean mass differs from $250\\text{ g}$ (two-tailed) at the $1\\%$ significance level using the same sample. State the $p$-value and conclusion of this two-tailed test.`,
        solution: `(a) Unbiased estimate of $\\mu$: $\\bar{x} = 250 + \\frac{-90}{50} = 248.2\\text{ g}$ [B1].
Unbiased estimate of $\\sigma^2$: $s^2 = \\frac{1}{49}\\left(1620 - \\frac{(-90)^2}{50}\\right)$ [M1] $= \\frac{1620 - 162}{49} = \\frac{1458}{49} \\approx 29.755\\text{ g}^2$ [A1].
(b) Hypotheses: $H_0: \\mu = 250$ vs $H_1: \\mu < 250$ [B1].
Under $H_0$, by the Central Limit Theorem ($n = 50$ is large), $\\bar{X} \\sim N\\left(250, \\frac{s^2}{50}\\right)$ approximately, with standard error $\\sqrt{\\frac{1458}{49 \\times 50}} = \\sqrt{\\frac{729}{1225}} = \\frac{27}{35} \\approx 0.7714$ [M1].
Test statistic: $z = \\frac{248.2 - 250}{27/35} = -\\frac{7}{3} \\approx -2.3333$, giving one-tailed $p$-value $= P(Z < -2.3333) \\approx 0.00982$ [A1].
Since $p = 0.00982 < 0.01$, we reject $H_0$ at the $1\\%$ significance level: there is sufficient evidence that the packets are underfilled [A1].
**ECF:** Allow M1 and both A1 marks FT using the student's $\\bar{x}$ and $s^2$ from (a) (with $s^2 > 0$), provided $z = \\frac{\\bar{x} - 250}{s/\\sqrt{50}}$ and the decision matches their $p$-value against $0.01$.
(c) No [B1]. Because the sample size $n = 50$ is sufficiently large, the Central Limit Theorem guarantees that the sample mean $\\bar{X}$ is approximately normally distributed regardless of the underlying population distribution [B1].
**ECF:** Independent of numerical values in (a)–(b).
(d) For $H_1: \\mu \\neq 250$, the two-tailed $p$-value is $2 \\times 0.00982 = 0.0196$ [A1].
Since $0.0196 > 0.01$, we do not reject $H_0$ at the $1\\%$ significance level (insufficient evidence that $\\mu \\neq 250$) [A1].
**ECF:** Award A1, A1 FT for $2 \\times (\\text{student's one-tailed } p\\text{-value from (b)})$ and a consistent conclusion at the $1\\%$ level.`
      },
      {
        num: 10, marks: 10, topic: 'Stats: Correlation, Non-Linear Linearisation & Reliability',
        prompt: `An agricultural scientist measures the cumulative crop height $y$ (in cm) of a fast-growing bamboo species at $x$ days after germination:
| $x$ (days) | $2$ | $4$ | $8$ | $12$ | $20$ | $30$ |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ (cm) | $12.1$ | $16.4$ | $20.8$ | $23.2$ | $26.5$ | $29.0$ |
(a) [2m] Sketch a scatter diagram of $y$ against $x$, and explain visually why a linear model $y = a + bx$ is less appropriate than a concave increasing model.
(b) [3m] Compute the product-moment correlation coefficient $r_1$ between $x$ and $y$, and the product-moment correlation coefficient $r_2$ between $\\ln x$ and $y$ (each to $4$ decimal places). State which model provides the better fit.
(c) [1m] Using the better model, find the equation of the least-squares regression line of $y$ on $\\ln x$, giving the coefficients to $4$ significant figures.
(d) [3m] Use your regression equation in (c) to estimate the crop height at $x = 16$ days and at $x = 80$ days (to $1$ decimal place), commenting on the reliability of each estimate.
(e) [1m] Explain why the regression line of $\\ln x$ on $y$ should NOT be used to predict $y$ from $x$, unless $|r_2| = 1$.`,
        solution: `(a) The scatter plot shows $y$ increasing with $x$ at a decreasing rate (concave curve flattening out as $x$ increases) [B1], so a straight line would systematically underestimate mid-range values and overestimate extreme values [B1].
(b) For $(x, y)$: $r_1 \\approx 0.9344$ [A1].
For $(\\ln x, y)$: $r_2 \\approx 1.0000$ ($0.99997$) [A1].
Since $|r_2|$ is much closer to $1$ than $|r_1|$, the logarithmic model $y = a + b\\ln x$ provides a far better fit [B1].
**ECF:** Independent of (a); award B1 FT if the model choice is consistent with the student's computed $|r_1|$ and $|r_2|$.
(c) Least-squares regression of $y$ on $\\ln x$: $y = 7.763 + 6.244\\ln x$ [B1].
**ECF:** Requires the logarithmic model from (b) ($y$ on $\\ln x$); no FT if linear model was wrongly chosen.
(d) At $x = 16$: $\\hat{y} = 7.7631 + 6.2436\\ln 16 \\approx 25.1\\text{ cm}$, and at $x = 80$: $\\hat{y} = 7.7631 + 6.2436\\ln 80 \\approx 35.1\\text{ cm}$ [A1].
The estimate at $x = 16$ is reliable because $x = 16$ lies within the observed data range $[2, 30]$ (interpolation) and $r_2 \\approx 1$ [B1].
The estimate at $x = 80$ is unreliable because $x = 80$ lies far outside $[2, 30]$ (extrapolation), where the logarithmic trend may no longer hold (e.g., bamboo reaches maturity) [B1].
**ECF:** Award A1 FT for substituting $x = 16$ and $x = 80$ accurately into the student's regression equation from (c); both B1 reliability justifications are independent of (c).
(e) The regression of $\\ln x$ on $y$ minimises horizontal residuals in $\\ln x$ rather than vertical prediction errors in $y$, so it is biased for predicting $y$ given $x$ unless $|r_2| = 1$ [B1].
**ECF:** Independent of (a)–(d).`
      }
    ]
  },

  'exam-fm-9649-p1': {
    moduleId: 'exam-fm-9649-p1',
    pillar: 'h2fm',
    code: '9649 Paper 1',
    title: 'H2 Further Mathematics — Pure Mathematics (11 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 6, topic: 'Polar Curves — Tangents & Exact Area (r ≥ 0)',
        prompt: `A curve $C$ has polar equation $r = a(1 + \\sin\\theta)$ for $0 \\le \\theta < 2\\pi$, where $a > 0$.
(a) [3m] Find the exact polar coordinates $(r, \\theta)$ of all points on $C$ where the tangent is parallel to the initial line $\\theta = 0$, justifying the exclusion of the pole.
(b) [3m] Find the exact area of the region lying inside $C$ and outside the circle $r = \\frac{3a}{2}$.`,
        solution: `(a) $y = r\\sin\\theta = a(\\sin\\theta + \\sin^2\\theta) \\implies \\frac{dy}{d\\theta} = a\\cos\\theta(1 + 2\\sin\\theta) = 0$ [M1].
This gives $\\theta = \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}$. Note $\\frac{dx}{d\\theta} = a(1 + \\sin\\theta)(1 - 2\\sin\\theta)$ vanishes at $\\theta = \\frac{3\\pi}{2}$ (the pole, where $\\frac{dy}{dx} = \\frac{\\cos\\theta(1+2\\sin\\theta)}{(1+\\sin\\theta)(1-2\\sin\\theta)} \\to \\infty$, a vertical cusp tangent), so exclude $\\theta = \\frac{3\\pi}{2}$ [A1].
Hence the required points are $\\left(2a, \\frac{\\pi}{2}\\right)$, $\\left(\\frac{a}{2}, \\frac{7\\pi}{6}\\right)$, and $\\left(\\frac{a}{2}, \\frac{11\\pi}{6}\\right)$ [A1].
(b) Intersections: $a(1 + \\sin\\theta) = \\frac{3a}{2} \\implies \\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$ [M1].
By symmetry about $\\theta = \\frac{\\pi}{2}$:
$\\text{Area} = 2\\cdot\\frac{1}{2}\\int_{\\pi/6}^{\\pi/2} a^2\\left((1 + \\sin\\theta)^2 - \\frac{9}{4}\\right)\\,d\\theta = a^2\\int_{\\pi/6}^{\\pi/2}\\left(-\\frac{3}{4} + 2\\sin\\theta - \\frac{1}{2}\\cos 2\\theta\\right)\\,d\\theta$ [M1]
$= a^2\\left[-\\frac{3}{4}\\theta - 2\\cos\\theta - \\frac{1}{4}\\sin 2\\theta\\right]_{\\pi/6}^{\\pi/2} = a^2\\left(-\\frac{3\\pi}{8} + \\frac{\\pi}{8} + \\sqrt{3} + \\frac{\\sqrt{3}}{8}\\right) = a^2\\left(\\frac{9\\sqrt{3}}{8} - \\frac{\\pi}{4}\\right)$ [A1].
**ECF:** Independent of (a); if wrong intersection angles are obtained in (b), award second M1 for setting up $\\frac{1}{2}\\int_{\\theta_1}^{\\theta_2}(r_1^2 - r_2^2)\\,d\\theta$ with correct integrand, but final A1 requires exact answer.`
      },
      {
        num: 2, marks: 7, topic: 'Complex Numbers — 7th Roots of Unity & Trigonometric Products',
        prompt: `Consider the equation $z^7 = 1$.
(a) [2m] List all $7$ roots in exponential form $e^{i\\theta}$ with $-\\pi < \\theta \\le \\pi$, and hence express $z^7 - 1$ as the product of $(z - 1)$ and three real quadratic factors.
(b) [2m] Hence prove that
$$\\cos\\frac{2\\pi}{7} + \\cos\\frac{4\\pi}{7} + \\cos\\frac{6\\pi}{7} = -\\frac{1}{2}.$$
(c) [3m] Find the exact value of $\\sin\\frac{\\pi}{7}\\sin\\frac{2\\pi}{7}\\sin\\frac{3\\pi}{7}$.`,
        solution: `(a) The roots are $1, e^{\\pm 2\\pi i/7}, e^{\\pm 4\\pi i/7}, e^{\\pm 6\\pi i/7}$ [B1].
Pairing conjugates via $(z - e^{i\\alpha})(z - e^{-i\\alpha}) = z^2 - 2z\\cos\\alpha + 1$:
$z^7 - 1 = (z - 1)\\left(z^2 - 2z\\cos\\frac{2\\pi}{7} + 1\\right)\\left(z^2 - 2z\\cos\\frac{4\\pi}{7} + 1\\right)\\left(z^2 - 2z\\cos\\frac{6\\pi}{7} + 1\\right)$ [A1].
(b) Comparing the coefficient of $z^5$ in $\\frac{z^7 - 1}{z - 1} = z^6 + z^5 + \\dots + 1$ with the product of the three quadratics gives $-2\\left(\\cos\\frac{2\\pi}{7} + \\cos\\frac{4\\pi}{7} + \\cos\\frac{6\\pi}{7}\\right) = 1$ [M1], hence $\\cos\\frac{2\\pi}{7} + \\cos\\frac{4\\pi}{7} + \\cos\\frac{6\\pi}{7} = -\\frac{1}{2}$ [A1].
**ECF:** Since this is a "prove" part, full marks require the correct quadratic factors; if the student had a sign error in (a) (e.g. $+2z\\cos\\alpha$), award M1 for comparing the $z^5$ coefficient, but not A1.
(c) Substituting $z = 1$ into $\\frac{z^7 - 1}{z - 1}$ gives $7 = \\prod_{k=1}^3\\left(2 - 2\\cos\\frac{2k\\pi}{7}\\right)$ [M1].
Using $2 - 2\\cos 2\\phi = 4\\sin^2\\phi$: $7 = 64\\sin^2\\frac{\\pi}{7}\\sin^2\\frac{2\\pi}{7}\\sin^2\\frac{3\\pi}{7}$ [M1].
Since $\\sin\\frac{k\\pi}{7} > 0$ for $k = 1, 2, 3$, taking the positive square root yields $\\sin\\frac{\\pi}{7}\\sin\\frac{2\\pi}{7}\\sin\\frac{3\\pi}{7} = \\frac{\\sqrt{7}}{8}$ [A1].
**ECF:** Award first M1 for substituting $z = 1$ into the student's factorisation of $\\frac{z^7 - 1}{z - 1}$ from (a); second M1 and A1 require the correct half-angle identity and sign justification.`
      },
      {
        num: 3, marks: 8, topic: 'Conics — Ellipse Tangents, Vieta & Director Circle',
        prompt: `An ellipse $E$ has equation $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, where $a > b > 0$.
(a) [3m] Prove that the straight line $y = mx + c$ is tangent to $E$ if and only if $c^2 = a^2 m^2 + b^2$.
(b) [2m] From an external point $P(x_0, y_0)$ with $|x_0| \\neq a$, two tangents are drawn to $E$ with gradients $m_1$ and $m_2$. Form a quadratic equation in $m$ whose roots are $m_1$ and $m_2$.
(c) [3m] Hence prove that the locus of $P$ such that the two tangents are perpendicular is the circle $x^2 + y^2 = a^2 + b^2$, including a geometric justification for the four points $(\\pm a, \\pm b)$.`,
        solution: `(a) Substituting $y = mx + c$ into $b^2 x^2 + a^2 y^2 = a^2 b^2$ yields $(b^2 + a^2 m^2)x^2 + 2a^2 mc x + a^2(c^2 - b^2) = 0$ [M1].
Tangency holds iff the discriminant is zero: $(2a^2 mc)^2 - 4(b^2 + a^2 m^2)a^2(c^2 - b^2) = 0$ [M1].
Dividing by $4a^2 b^2 > 0$: $a^2 m^2 c^2 - (b^2 + a^2 m^2)(c^2 - b^2) = 0 \\implies b^2(a^2 m^2 + b^2 - c^2) = 0 \\iff c^2 = a^2 m^2 + b^2$ [A1].
(b) Since the tangent $y = mx + c$ passes through $P(x_0, y_0)$, $c = y_0 - mx_0$. Substituting into $c^2 = a^2 m^2 + b^2$ gives $(y_0 - mx_0)^2 = a^2 m^2 + b^2$ [M1].
Rearranging: $(x_0^2 - a^2)m^2 - 2x_0 y_0 m + (y_0^2 - b^2) = 0$ (a quadratic since $|x_0| \\neq a$) [A1].
**ECF:** Independent of (a) since the tangency condition $c^2 = a^2 m^2 + b^2$ is given in (a).
(c) By Vieta's formulas, the tangents are perpendicular iff $m_1 m_2 = -1 \\iff \\frac{y_0^2 - b^2}{x_0^2 - a^2} = -1$ [M1].
Simplifying gives $y_0^2 - b^2 = a^2 - x_0^2 \\implies x_0^2 + y_0^2 = a^2 + b^2$ [A1].
At the four points $(\\pm a, \\pm b)$, the tangents to $E$ are the vertical line $x = \\pm a$ and the horizontal line $y = \\pm b$, which are perpendicular and satisfy $(\\pm a)^2 + (\\pm b)^2 = a^2 + b^2$, completing the full circle $x^2 + y^2 = a^2 + b^2$ [B1].
**ECF:** Allow M1 FT for setting the product of roots of the student's quadratic in (b) equal to $-1$, and B1 independently for justifying $(\\pm a, \\pm b)$; A1 requires the exact circle $x^2 + y^2 = a^2 + b^2$.`
      },
      {
        num: 4, marks: 8, topic: 'Linear Transformations — Image, Kernel & Rank-Nullity (R³ → R³)',
        prompt: `A linear transformation $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ is represented by the matrix
$$\\mathbf{A} = \\begin{pmatrix} 1 & 2 & k \\\\ 2 & 5 & 2k + 1 \\\\ 1 & 1 & k - 1 \\end{pmatrix},$$
where $k \\in \\mathbb{R}$.
(a) [3m] Show that $\\text{rank}(T) = 2$ for every $k \\in \\mathbb{R}$, and state a basis for $\\text{im}(T)$.
(b) [1m] Find a Cartesian equation of the plane $\\text{im}(T)$.
(c) [2m] Find a basis for $\\ker(T)$ in terms of $k$.
(d) [2m] Determine the unique value of $k$ for which $\\ker(T) \\subseteq \\text{im}(T)$, and state $\\text{rank}(T^2)$ for this value of $k$.`,
        solution: `(a) Applying $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - R_1$ gives $\\begin{pmatrix} 1 & 2 & k \\\\ 0 & 1 & 1 \\\\ 0 & -1 & -1 \\end{pmatrix}$; then $R_3 \\to R_3 + R_2$ gives $\\begin{pmatrix} 1 & 2 & k \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$ [M1].
There are always $2$ non-zero pivot rows (columns $1$ and $2$) regardless of $k$, so $\\text{rank}(T) = 2$ for all $k \\in \\mathbb{R}$ [A1].
A basis for $\\text{im}(T)$ is the pivot columns $\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 1 \\end{pmatrix}\\right\\}$ [B1].
(b) A normal to $\\text{im}(T)$ is $(1, 2, 1)^\\top \\times (2, 5, 1)^\\top = (-3, 1, 1)^\\top$, so $\\text{im}(T)$ has equation $-3x + y + z = 0$ (or $3x - y - z = 0$) [A1].
**ECF:** Award A1 FT for taking the cross product of any two linearly independent basis vectors of $\\text{im}(T)$ stated by the student in (a).
(c) Solving $\\mathbf{A}\\mathbf{x} = \\mathbf{0}$ from the echelon form: $y + z = 0 \\implies y = -z$, and $x + 2y + kz = 0 \\implies x = (2 - k)z$ [M1].
Thus a basis for $\\ker(T)$ is $\\left\\{\\begin{pmatrix} 2 - k \\\\ -1 \\\\ 1 \\end{pmatrix}\\right\\}$ [A1].
**ECF:** Award M1, A1 FT for solving $\\mathbf{U}\\mathbf{x} = \\mathbf{0}$ consistently from the student's row-echelon form in (a) (provided it has rank $2$).
(d) For $\\ker(T) \\subseteq \\text{im}(T)$, the basis vector of $\\ker(T)$ must satisfy $3x - y - z = 0$: $3(2 - k) - (-1) - 1 = 0 \\implies 6 - 3k = 0 \\implies k = 2$ [A1].
When $k = 2$, $T$ maps the $1$-dimensional subspace $\\ker(T) \\subset \\text{im}(T)$ to $\\mathbf{0}$, so $\\text{rank}(T^2) = \\dim(\\text{im}(T)) - 1 = 1$ [B1].
**ECF:** Award A1 FT for substituting the student's kernel basis vector from (c) into their plane equation from (b) and solving for $k$; B1 for $\\text{rank}(T^2) = 1$ is independent of the value of $k$ as long as $\\ker(T) \\subseteq \\text{im}(T)$ and $\\text{rank}(T) = 2$.`
      },
      {
        num: 5, marks: 9, topic: 'Matrices — Non-Diagonalisability & Closed-Form Matrix Powers',
        prompt: `Consider the $2 \\times 2$ matrix $\\mathbf{M} = \\begin{pmatrix} 3 & 1 \\\\ -1 & 1 \\end{pmatrix}$.
(a) [3m] Show that $\\mathbf{M}$ has a repeated eigenvalue $\\lambda = 2$, and prove that $\\mathbf{M}$ is not diagonalisable.
(b) [4m] Let $\\mathbf{N} = \\mathbf{M} - 2\\mathbf{I}$. Compute $\\mathbf{N}^2$, and hence derive a closed-form expression for $\\mathbf{M}^n$ for any positive integer $n$.
(c) [1m] State all invariant lines through the origin under $\\mathbf{M}^n$.
(d) [1m] Evaluate $\\lim_{n\\to\\infty} \\frac{1}{n\\,2^{n-1}}\\mathbf{M}^n$.`,
        solution: `(a) $\\det(\\mathbf{M} - \\lambda\\mathbf{I}) = (3 - \\lambda)(1 - \\lambda) - (1)(-1) = \\lambda^2 - 4\\lambda + 4 = (\\lambda - 2)^2 = 0$, giving repeated eigenvalue $\\lambda = 2$ [M1].
Solving $(\\mathbf{M} - 2\\mathbf{I})\\mathbf{v} = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ yields $v_1 + v_2 = 0$, so all eigenvectors are scalar multiples of $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ [A1].
Since the eigenspace is only $1$-dimensional, $\\mathbf{M}$ does not possess $2$ linearly independent eigenvectors and is therefore not diagonalisable [B1].
(b) $\\mathbf{N} = \\mathbf{M} - 2\\mathbf{I} = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}$, so $\\mathbf{N}^2 = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = \\mathbf{0}$ [A1].
Since $2\\mathbf{I}$ and $\\mathbf{N}$ commute ($2\\mathbf{I}\\mathbf{N} = \\mathbf{N}(2\\mathbf{I})$) and $\\mathbf{N}^k = \\mathbf{0}$ for all $k \\ge 2$ [M1], the Binomial Theorem gives
$\\mathbf{M}^n = (2\\mathbf{I} + \\mathbf{N})^n = 2^n\\mathbf{I} + n\\,2^{n-1}\\mathbf{N}$ [M1]
$= 2^{n-1}\\begin{pmatrix} 2 + n & n \\\\ -n & 2 - n \\end{pmatrix}$ [A1].
**ECF:** Independent of (a) since $\\mathbf{N} = \\mathbf{M} - 2\\mathbf{I}$ is defined explicitly in (b).
(c) The only eigenspace of $\\mathbf{M}^n$ (for $n \\ge 1$) is spanned by $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$, so the unique invariant line through the origin is $y = -x$ [B1].
**ECF:** Award B1 FT for the line corresponding to the student's unique eigenvector from (a) (provided they verified $\\mathbf{M}^n$ shares the same invariant line).
(d) $\\frac{1}{n\\,2^{n-1}}\\mathbf{M}^n = \\frac{2}{n}\\mathbf{I} + \\mathbf{N} \\to \\mathbf{N} = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}$ as $n \\to \\infty$ [A1].
**ECF:** Award A1 FT for taking $\\lim_{n\\to\\infty}\\frac{1}{n\\,2^{n-1}}\\mathbf{M}^n$ using the student's closed-form $\\mathbf{M}^n$ from (b) (provided the limit exists and is finite).`
      },
      {
        num: 6, marks: 9, topic: 'Coupled First-Order Matrix Recurrences (Reservoir Exchange)',
        prompt: `Two interconnected reservoirs $A$ and $B$ contain $a_n$ and $b_n$ megalitres of water at the end of day $n$, satisfying the coupled recurrence relations
$$a_{n+1} = 0.7a_n + 0.2b_n, \\qquad b_{n+1} = 0.3a_n + 0.8b_n \\qquad (n \\ge 0),$$
with initial volumes $a_0 = 100$ and $b_0 = 0$.
(a) [4m] Write the system in the form $\\mathbf{v}_{n+1} = \\mathbf{P}\\mathbf{v}_n$, and express $\\mathbf{P}$ in the form $\\mathbf{Q}\\mathbf{D}\\mathbf{Q}^{-1}$ where $\\mathbf{D}$ is a diagonal matrix.
(b) [3m] Derive closed-form expressions for $a_n$ and $b_n$ in terms of $n$, and state the long-term equilibrium volumes as $n \\to \\infty$.
(c) [2m] Find the least positive integer $n$ such that $|a_n - 40| < 0.05$.`,
        solution: `(a) $\\mathbf{v}_n = \\begin{pmatrix} a_n \\\\ b_n \\end{pmatrix}$ and $\\mathbf{P} = \\begin{pmatrix} 0.7 & 0.2 \\\\ 0.3 & 0.8 \\end{pmatrix}$ [B1].
Characteristic equation: $(0.7 - \\lambda)(0.8 - \\lambda) - 0.06 = \\lambda^2 - 1.5\\lambda + 0.5 = (\\lambda - 1)(\\lambda - 0.5) = 0 \\implies \\lambda_1 = 1, \\lambda_2 = 0.5$ [A1].
For $\\lambda_1 = 1$: $\\begin{pmatrix} -0.3 & 0.2 \\\\ 0.3 & -0.2 \\end{pmatrix}\\mathbf{e}_1 = \\mathbf{0} \\implies \\mathbf{e}_1 = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$. For $\\lambda_2 = 0.5$: $\\begin{pmatrix} 0.2 & 0.2 \\\\ 0.3 & 0.3 \\end{pmatrix}\\mathbf{e}_2 = \\mathbf{0} \\implies \\mathbf{e}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ [A1].
Thus $\\mathbf{Q} = \\begin{pmatrix} 2 & 1 \\\\ 3 & -1 \\end{pmatrix}$, $\\mathbf{D} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0.5 \\end{pmatrix}$, and $\\mathbf{Q}^{-1} = \\frac{1}{5}\\begin{pmatrix} 1 & 1 \\\\ 3 & -2 \\end{pmatrix}$ [A1].
(b) $\\mathbf{v}_n = \\mathbf{Q}\\mathbf{D}^n\\mathbf{Q}^{-1}\\begin{pmatrix} 100 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 3 & -1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0.5^n \\end{pmatrix}\\begin{pmatrix} 20 \\\\ 60 \\end{pmatrix}$ [M1] $= \\begin{pmatrix} 40 + 60(0.5)^n \\\\ 60 - 60(0.5)^n \\end{pmatrix}$ [A1].
As $n \\to \\infty$, $(0.5)^n \\to 0$, so $a_n \\to 40$ megalitres and $b_n \\to 60$ megalitres [B1].
**ECF:** Award M1, A1 FT for computing $\\mathbf{Q}\\mathbf{D}^n\\mathbf{Q}^{-1}\\begin{pmatrix} 100 \\\\ 0 \\end{pmatrix}$ using the student's $\\mathbf{Q}, \\mathbf{D}, \\mathbf{Q}^{-1}$ from (a), and B1 FT for the corresponding limit as $n \\to \\infty$ (provided $|\\lambda_2| < 1$).
(c) $|a_n - 40| = 60(0.5)^n < 0.05 \\iff 2^n > 1200$ [M1].
Since $2^{10} = 1024 < 1200 < 2048 = 2^{11}$, the least positive integer is $n = 11$ [A1].
**ECF:** Award M1, A1 FT for solving $|a_n - 40| < 0.05$ using the student's expression for $a_n$ from (b) (provided $a_n \\to 40$).`
      },
      {
        num: 7, marks: 10, topic: 'Numerical Methods — Fixed-Point Iteration & Newton-Raphson Sensitivity',
        prompt: `Consider the cubic equation $f(x) = x^3 - 3x + 1 = 0$.
(a) [2m] Show that $f(x) = 0$ has a unique root $\\alpha \\in (0, 1)$.
(b) [2m] Two fixed-point rearrangements are proposed:
$$g_1(x) = \\frac{1}{3}(x^3 + 1) \\qquad \\text{and} \\qquad g_2(x) = (3x - 1)^{1/3}.$$
Explain why $x_{n+1} = g_1(x_n)$ converges to $\\alpha$ from $x_0 = 0.5$ whereas $x_{n+1} = g_2(x_n)$ diverges, and state whether $g_1$ produces a staircase or cobweb diagram.
(c) [3m] Starting from $x_0 = 0.5$, apply the Newton-Raphson method to $f(x) = 0$ to compute $x_1, x_2, x_3$ correct to $5$ decimal places, and hence state $\\alpha$ correct to $4$ decimal places.
(d) [3m] Explain geometrically why Newton-Raphson fails at $x_0 = 1$, and determine the root (to $4$ decimal places) to which Newton-Raphson converges when started at $x_0 = 1.01$.`,
        solution: `(a) $f$ is continuous on $[0, 1]$ with $f(0) = 1 > 0$ and $f(1) = -1 < 0$, so by the Intermediate Value Theorem there is at least one root $\\alpha \\in (0, 1)$ [M1].
Since $f'(x) = 3(x^2 - 1) < 0$ on $(0, 1)$, $f$ is strictly decreasing so $\\alpha$ is unique [A1].
(b) $g_1'(x) = x^2 \\in (0, 1)$ for all $x \\in (0, 1)$, so $0 < g_1'(\\alpha) < 1$: $g_1$ converges monotonically to $\\alpha$ via a staircase diagram [A1].
For $g_2(x) = (3x - 1)^{1/3}$, $g_2'(x) = (3x - 1)^{-2/3}$; since $3\\alpha - 1 = \\alpha^3$, $|g_2'(\\alpha)| = \\frac{1}{\\alpha^2} > 1$, so $g_2$ diverges away from $\\alpha$ [A1].
**ECF:** Independent of (a) since $\\alpha \\in (0, 1)$ is stated in (a).
(c) Newton-Raphson: $x_{n+1} = x_n - \\frac{x_n^3 - 3x_n + 1}{3x_n^2 - 3}$ [M1].
$x_0 = 0.5 \\implies x_1 = 0.5 - \\frac{-0.375}{-2.25} = \\frac{1}{3} \\approx 0.33333$, $x_2 = \\frac{1}{3} - \\frac{1/27}{-8/3} = \\frac{25}{72} \\approx 0.34722$ [A1].
$x_3 \\approx 0.34730$ (and $x_4 \\approx 0.34730$), hence $\\alpha \\approx 0.3473$ (4 d.p.) [A1].
**ECF:** Independent of (a)–(b); if a single arithmetic slip occurs in $x_1$, award M1 for the correct formula and allow FT only if subsequent iterates still converge accurately to $0.3473$.
(d) At $x_0 = 1$, $f'(1) = 0$, so the tangent to $y = f(x)$ is horizontal and never intersects the $x$-axis (causing division by zero) [B1].
At $x_0 = 1.01$, $f(1.01) \\approx -0.9997$ and $f'(1.01) \\approx 0.0603$, throwing $x_1 \\approx 17.59$ far to the right [M1], from which Newton-Raphson converges to the largest positive root $\\beta \\approx 1.5321$ rather than $\\alpha$ [A1].
**ECF:** Independent of (c); B1 is awarded independently of the numerical iteration.`
      },
      {
        num: 8, marks: 9, topic: 'Integration — Reduction Formula & Volume of Revolution',
        prompt: `For integers $n \\ge 0$, define $I_n = \\int_0^{\\pi/4} \\tan^n x\\,dx$.
(a) [3m] Show that $I_n + I_{n-2} = \\frac{1}{n - 1}$ for all integers $n \\ge 2$.
(b) [3m] Evaluate $I_0$ and $I_1$ exactly, and hence deduce the exact values of $I_4$ and $I_5$.
(c) [3m] Region $R$ is bounded by the curve $y = \\frac{x^2}{\\sqrt{1 + x^2}}$, the $x$-axis, and the lines $x = 0$ and $x = 1$. Using the substitution $x = \\tan\\theta$, find the exact volume generated when $R$ is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) For $n \\ge 2$, write $\\tan^n x = \\tan^{n-2} x(\\sec^2 x - 1)$ [M1].
Thus $I_n + I_{n-2} = \\int_0^{\\pi/4} \\tan^{n-2} x \\sec^2 x\\,dx$ [M1] $= \\left[\\frac{\\tan^{n-1} x}{n - 1}\\right]_0^{\\pi/4} = \\frac{1}{n - 1}$ [A1].
(b) $I_0 = \\int_0^{\\pi/4} 1\\,dx = \\frac{\\pi}{4}$ and $I_1 = \\int_0^{\\pi/4} \\tan x\\,dx = \\big[\\ln|\\sec x|\\big]_0^{\\pi/4} = \\frac{1}{2}\\ln 2$ [B1].
Using (a): $I_2 = 1 - \\frac{\\pi}{4} \\implies I_4 = \\frac{1}{3} - I_2 = \\frac{\\pi}{4} - \\frac{2}{3}$ [A1].
Similarly, $I_3 = \\frac{1}{2} - \\frac{1}{2}\\ln 2 \\implies I_5 = \\frac{1}{4} - I_3 = \\frac{1}{2}\\ln 2 - \\frac{1}{4}$ [A1].
**ECF:** Independent of (a) since the reduction formula $I_n + I_{n-2} = \\frac{1}{n-1}$ is given in (a); if $I_0$ or $I_1$ is wrong, allow FT for the corresponding A1 (for $I_4$ or $I_5$) using the given reduction formula.
(c) Volume $V = \\pi\\int_0^1 y^2\\,dx = \\pi\\int_0^1 \\frac{x^4}{1 + x^2}\\,dx$ [M1].
Let $x = \\tan\\theta$, so $dx = \\sec^2\\theta\\,d\\theta$, with limits $x = 0 \\to \\theta = 0$ and $x = 1 \\to \\theta = \\frac{\\pi}{4}$, giving $V = \\pi\\int_0^{\\pi/4} \\frac{\\tan^4\\theta}{\\sec^2\\theta}\\sec^2\\theta\\,d\\theta = \\pi I_4$ [M1] $= \\pi\\left(\\frac{\\pi}{4} - \\frac{2}{3}\\right)$ [A1].
**ECF:** Award A1 FT for $\\pi \\times (\\text{student's } I_4 \\text{ from (b)})$ once $V = \\pi I_4$ is correctly established.`
      },
      {
        num: 9, marks: 10, topic: 'Functions of Two Variables — Tangent Planes, Linear Approximation & Saddle Points',
        prompt: `A surface $S$ is defined by $z = f(x, y) = x^3 + y^3 - 3xy + 2$ for $(x, y) \\in \\mathbb{R}^2$.
(a) [3m] Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$, and determine the coordinates of all stationary points of $S$.
(b) [2m] Find a Cartesian equation of the tangent plane to $S$ at the point $P(2, 1, 5)$.
(c) [1m] Hence estimate $f(2.02, 0.97)$ using linear approximation.
(d) [4m] Consider the cross-sectional curves formed by intersecting $S$ with the planes $y = x$ and $y = -x$. Classify $(0, 0, 2)$ on each cross-section separately to deduce that $(0, 0, 2)$ is a saddle point of $S$, and classify $(1, 1, 1)$ along the cross-section $y = x$.`,
        solution: `(a) $\\frac{\\partial f}{\\partial x} = 3x^2 - 3y$ and $\\frac{\\partial f}{\\partial y} = 3y^2 - 3x$ [B1].
Setting both to $0$: $y = x^2$ and $x = y^2 \\implies x^4 - x = x(x - 1)(x^2 + x + 1) = 0$ [M1].
The real solutions are $x = 0$ ($y = 0$) and $x = 1$ ($y = 1$), giving stationary points $(0, 0, 2)$ and $(1, 1, 1)$ [A1].
(b) At $(2, 1)$: $f_x(2, 1) = 12 - 3 = 9$ and $f_y(2, 1) = 3 - 6 = -3$ [M1].
Tangent plane: $z - 5 = 9(x - 2) - 3(y - 1) \\implies 9x - 3y - z = 10$ [A1].
**ECF:** Allow M1, A1 FT for substituting $(2, 1)$ into the student's partial derivatives from (a) and forming $z - 5 = f_x(2, 1)(x - 2) + f_y(2, 1)(y - 1)$.
(c) Linear approximation: $f(2.02, 0.97) \\approx 5 + 9(0.02) - 3(-0.03) = 5.27$ [A1].
**ECF:** Award A1 FT for evaluating the student's tangent plane from (b) at $(x, y) = (2.02, 0.97)$.
(d) On $y = x$: $g(x) = 2x^3 - 3x^2 + 2$, so $g'(x) = 6x^2 - 6x$ and $g''(x) = 12x - 6$ [M1].
At $x = 0$, $g'(0) = 0$ and $g''(0) = -6 < 0$, so $(0, 0, 2)$ is a local maximum along $y = x$; at $x = 1$, $g'(1) = 0$ and $g''(1) = 6 > 0$, so $(1, 1, 1)$ is a local minimum along $y = x$ [A1].
On $y = -x$: $h(x) = x^3 - x^3 + 3x^2 + 2 = 3x^2 + 2$, which has a strict local minimum at $x = 0$ [A1].
Since $(0, 0, 2)$ is a stationary point of $S$ that is a local maximum along $y = x$ and a local minimum along $y = -x$, it is a saddle point of $S$ [B1].
**ECF:** Independent of (a)–(c) since the stationary points $(0, 0, 2)$ and $(1, 1, 1)$ are named in (d).`
      },
      {
        num: 10, marks: 11, topic: 'Differential Equations — Second-Order Resonance & Improved Euler Method',
        prompt: `(a) [5m] Solve the second-order differential equation
$$\\frac{d^2 y}{dx^2} + 4\\frac{dy}{dx} + 4y = 6e^{-2x}$$
subject to the initial conditions $y(0) = 1$ and $y'(0) = 0$.
(b) [2m] Find the exact coordinates of the stationary point of $y(x)$ for $x > 0$ and classify its nature.
(c) [4m] Independently, consider the first-order initial value problem $\\frac{dw}{dx} = x - w^2$, $w(0) = 1$. Use the Improved Euler (Heun's) method with step size $h = 0.2$ to estimate $w(0.4)$ correct to $4$ decimal places.`,
        solution: `(a) Auxiliary equation: $m^2 + 4m + 4 = (m + 2)^2 = 0 \\implies m = -2$ (repeated), so $y_c = (A + Bx)e^{-2x}$ [B1].
Since $e^{-2x}$ and $xe^{-2x}$ are already in $y_c$, try particular integral $y_p = Cx^2 e^{-2x}$ [M1].
Then $y_p' = C(2x - 2x^2)e^{-2x}$ and $y_p'' = C(2 - 8x + 4x^2)e^{-2x}$, so $y_p'' + 4y_p' + 4y_p = 2Ce^{-2x} = 6e^{-2x} \\implies C = 3$ [A1].
General solution: $y = (A + Bx + 3x^2)e^{-2x}$. Using $y(0) = 1 \\implies A = 1$; $y'(0) = B - 2A = 0 \\implies B = 2$ [M1].
Exact solution: $y = (1 + 2x + 3x^2)e^{-2x}$ [A1].
(b) $y'(x) = (2 + 6x - 2 - 4x - 6x^2)e^{-2x} = 2x(1 - 3x)e^{-2x} = 0 \\implies x = \\frac{1}{3}$ (for $x > 0$) [M1].
Since $y' > 0$ on $(0, 1/3)$ and $y' < 0$ on $(1/3, \\infty)$, $\\left(\\frac{1}{3}, 2e^{-2/3}\\right)$ is a local maximum [A1].
**ECF:** Award M1, A1 FT for differentiating the student's solution $y(x)$ of the form $(A + Bx + Cx^2)e^{-2x}$ from (a), solving $y'(x) = 0$ for $x > 0$, and classifying the stationary point consistently.
(c) Improved Euler with $f(x, w) = x - w^2$, $h = 0.2$:
Step 1 ($x_0 = 0, w_0 = 1$): $k_1 = 0 - 1^2 = -1$, $w_1^* = 1 + 0.2(-1) = 0.8$, $k_2 = 0.2 - 0.8^2 = -0.44$ [M1], so $w_1 = 1 + 0.1(-1 - 0.44) = 0.8560$ [A1].
Step 2 ($x_1 = 0.2, w_1 = 0.8560$): $k_1 = 0.2 - 0.8560^2 = -0.532736$, $w_2^* = 0.8560 + 0.2(-0.532736) = 0.749453$, $k_2 = 0.4 - 0.749453^2 = -0.161679$ [M1].
Thus $w(0.4) \\approx w_2 = 0.8560 + 0.1(-0.532736 - 0.161679) = 0.7866$ (4 d.p.) [A1].
**ECF:** Independent of (a)–(b); if an arithmetic slip occurs in Step 1, award Step 2 M1 FT for applying Heun's predictor-corrector formulas consistently to the student's $w_1$, but final A1 requires $0.7866$.`
      },
      {
        num: 11, marks: 13, topic: 'Contextual Modelling Finale — Rainwater Cistern Geometry, ODE & Drainage',
        prompt: `A rainwater harvesting cistern is designed as a vertical solid of revolution obtained by rotating the curve $x = k\\sqrt{y}$ ($0 \\le y \\le 4$, $k > 0$) about the $y$-axis, where $y$ is the vertical height (in metres) above the bottom apex and $x$ is the horizontal radius (in metres). At height $y = 4\\text{ m}$, the circular rim has radius $2\\text{ m}$.
(a) [2m] Find the value of $k$, and show that when the water depth is $h$ metres ($0 \\le h \\le 4$), the volume of water in the cistern is $V = \\frac{\\pi}{2}h^2\\text{ m}^3$.
(b) [2m] During a storm, rainwater enters the cistern at a constant rate of $\\frac{\\pi}{5}\\text{ m}^3/\\text{min}$, while an automated bottom valve drains water at a rate of $\\frac{\\pi}{10}h\\text{ m}^3/\\text{min}$. Derive the differential equation
$$\\frac{dh}{dt} = \\frac{2 - h}{10h} \\qquad (h > 0).$$
(c) [1m] State what happens physically to the water level if the initial water depth is $h(0) = 2\\text{ m}$.
(d) [5m] Given that the cistern initially has water depth $h(0) = 0.5\\text{ m}$, solve the differential equation to express $t$ explicitly in terms of $h$, and hence find the exact time taken for the water depth to rise to $1.5\\text{ m}$.
(e) [3m] Suppose the storm later ceases completely (inflow drops to $0$) when the water depth is $h_1$ metres, while the drainage valve remains open. Find the exact time required for the cistern to empty completely in terms of $h_1$, and explain physically why the cistern empties in finite time even though the volumetric outflow approaches $0$ as $h \\to 0$.`,
        solution: `(a) At $y = 4$, $x = 2 \\implies 2 = k\\sqrt{4} \\implies k = 1$ [B1].
Volume of revolution about the $y$-axis: $V = \\pi\\int_0^h x^2\\,dy = \\pi\\int_0^h y\\,dy = \\frac{\\pi}{2}h^2\\text{ m}^3$ [A1].
(b) Net volumetric rate: $\\frac{dV}{dt} = \\frac{\\pi}{5} - \\frac{\\pi}{10}h = \\frac{\\pi(2 - h)}{10}$ [M1].
By the chain rule, $\\frac{dV}{dt} = \\frac{dV}{dh}\\frac{dh}{dt} = \\pi h\\frac{dh}{dt}$, so $\\pi h\\frac{dh}{dt} = \\frac{\\pi(2 - h)}{10} \\implies \\frac{dh}{dt} = \\frac{2 - h}{10h}$ [A1].
**ECF:** Independent of (a) since $V = \\frac{\\pi}{2}h^2$ is given in (a).
(c) If $h(0) = 2$, then $\\frac{dh}{dt} = 0$: inflow equals outflow ($\\frac{\\pi}{5}\\text{ m}^3/\\text{min}$), so the water depth stays constant at the equilibrium height of $2\\text{ m}$ [B1].
**ECF:** Independent of (a)–(b) since the ODE is given in (b).
(d) Separating variables: $\\int \\frac{10h}{2 - h}\\,dh = \\int dt$ [M1].
Using $\\frac{10h}{2 - h} = -10 + \\frac{20}{2 - h}$ [M1], integrating gives $-10h - 20\\ln|2 - h| = t + C$ [A1].
Since $0 < h < 2$ and $h(0) = 0.5$: $C = -5 - 20\\ln(1.5)$, so $t = 5 - 10h + 20\\ln\\left(\\frac{1.5}{2 - h}\\right) = 5 - 10h + 20\\ln\\left(\\frac{3}{4 - 2h}\\right)$ [A1].
At $h = 1.5$: $t = 5 - 15 + 20\\ln 3 = 20\\ln 3 - 10\\text{ min}$ ($\\approx 11.97\\text{ min}$) [A1].
**ECF:** Independent of (b)–(c) since the ODE is given in (b); if $C$ has an arithmetic slip, allow FT on the final A1 for substituting $h = 1.5$ into the student's explicit $t(h)$.
(e) With zero inflow, $\\pi h\\frac{dh}{dt} = -\\frac{\\pi}{10}h \\implies \\frac{dh}{dt} = -\\frac{1}{10}\\text{ m/min}$ (constant) [M1].
Integrating from $h_1$ to $0$ gives $T = 10h_1\\text{ min}$ [A1].
Although the outflow rate $\\frac{\\pi}{10}h \\to 0$ as $h \\to 0$, the horizontal cross-sectional area $\\pi x^2 = \\pi h$ shrinks at the exact same linear rate, keeping the vertical drop speed $|dh/dt| = 0.1\\text{ m/min}$ constant so complete drainage occurs in finite time [B1].
**ECF:** Independent of (d); B1 requires connecting the shrinking cross-sectional area to the constant rate of fall $dh/dt$.`
      }
    ]
  },

  'exam-fm-9649-p2': {
    moduleId: 'exam-fm-9649-p2',
    pillar: 'h2fm',
    code: '9649 Paper 2',
    title: 'H2 Further Mathematics — Pure (50m) + Further Stats (50m) (11 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 9, topic: 'Pure — Complex Numbers (De Moivre & Argand Loci)',
        prompt: `(a) [4m] Use De Moivre's theorem to express $\\cos 5\\theta$ as a polynomial in $\\cos\\theta$, and hence find all $5$ roots of $16x^5 - 20x^3 + 5x = \\frac{1}{2}$ in exact trigonometric form.
(b) [3m] On an Argand diagram, the locus $C_1$ is defined by $|z - 2 - 2i| = \\sqrt{2}$ and the locus $C_2$ is defined by $\\arg(z - 1) = \\frac{\\pi}{4}$. Find the exact Cartesian coordinates of the points of intersection of $C_1$ and $C_2$.
(c) [2m] Find the exact maximum and minimum values of $\\arg(z)$ for $z$ on $C_1$.`,
        solution: `(a) $\\cos 5\\theta = \\text{Re}(\\cos\\theta + i\\sin\\theta)^5 = \\cos^5\\theta - 10\\cos^3\\theta\\sin^2\\theta + 5\\cos\\theta\\sin^4\\theta$ [M1].
Substituting $\\sin^2\\theta = 1 - \\cos^2\\theta$: $\\cos 5\\theta = 16\\cos^5\\theta - 20\\cos^3\\theta + 5\\cos\\theta$ [A1].
Setting $x = \\cos\\theta$, the equation becomes $\\cos 5\\theta = \\frac{1}{2} \\implies 5\\theta = \\pm\\frac{\\pi}{3} + 2k\\pi$ [M1].
Taking $5$ distinct cosines gives $x = \\cos\\frac{\\pi}{15}, \\cos\\frac{\\pi}{3}, \\cos\\frac{7\\pi}{15}, \\cos\\frac{11\\pi}{15}, \\cos\\frac{13\\pi}{15}$ [A1].
(b) $C_1$ is the circle $(x - 2)^2 + (y - 2)^2 = 2$ and $C_2$ is the half-line $y = x - 1$ for $x > 1$ [B1].
Substituting $y = x - 1$: $(x - 2)^2 + (x - 3)^2 = 2 \\implies 2x^2 - 10x + 11 = 0 \\implies x = \\frac{5 \\pm \\sqrt{3}}{2}$ [M1].
Both values exceed $1$, giving intersections $\\left(\\frac{5 + \\sqrt{3}}{2}, \\frac{3 + \\sqrt{3}}{2}\\right)$ and $\\left(\\frac{5 - \\sqrt{3}}{2}, \\frac{3 - \\sqrt{3}}{2}\\right)$ [A1].
**ECF:** Independent of (a); if the student omits the half-line restriction $x > 1$ in B1, still award M1, A1 if both valid intersection points are found.
(c) The centre $K(2, 2)$ of $C_1$ has $|OK| = 2\\sqrt{2}$ and $\\arg(2 + 2i) = \\frac{\\pi}{4}$. The tangent from $O$ to $C_1$ makes angle $\\alpha$ with $OK$ where $\\sin\\alpha = \\frac{\\sqrt{2}}{2\\sqrt{2}} = \\frac{1}{2} \\implies \\alpha = \\frac{\\pi}{6}$ [M1].
Hence $\\min\\arg(z) = \\frac{\\pi}{4} - \\frac{\\pi}{6} = \\frac{\\pi}{12}$ and $\\max\\arg(z) = \\frac{\\pi}{4} + \\frac{\\pi}{6} = \\frac{5\\pi}{12}$ [A1].
**ECF:** Independent of (a)–(b) since $C_1$ is given explicitly in (b).`
      },
      {
        num: 2, marks: 10, topic: 'Pure — Conics (Parabola Normals, Focal Chords & Midpoint Locus)',
        prompt: `A parabola $P$ has equation $y^2 = 4ax$ ($a > 0$), with focus $S(a, 0)$ and general point $Q(at^2, 2at)$.
(a) [3m] Show that the equation of the normal to $P$ at $Q$ is $y + tx = 2at + at^3$.
(b) [4m] The normal at $Q$ ($t \\neq 0$) meets $P$ again at $R(as^2, 2as)$. Show that $s = -t - \\frac{2}{t}$, and hence find the exact minimum possible value of $|s|$ as $t$ varies over $\\mathbb{R} \\setminus \\{0\\}$.
(c) The focal chord through $Q$ and $S$ meets $P$ again at $Q'(au^2, 2au)$.
(i) [1m] Show that $tu = -1$.
(ii) [2m] Find a Cartesian equation of the locus of the midpoint $M$ of $QQ'$ as $t$ varies.`,
        solution: `(a) $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{2a}{2at} = \\frac{1}{t}$, so the normal gradient is $-t$ [M1].
Equation of normal: $y - 2at = -t(x - at^2)$ [M1] $\\implies y + tx = 2at + at^3$ [A1].
(b) Substituting $(as^2, 2as)$ into the normal: $2as + tas^2 = 2at + at^3 \\implies 2(s - t) + t(s - t)(s + t) = 0$ [M1].
Since $s \\neq t$, dividing by $(s - t)$ gives $2 + t(s + t) = 0 \\implies s = -t - \\frac{2}{t}$ [A1].
Thus $|s| = |t| + \\frac{2}{|t|} \\ge 2\\sqrt{|t|\\cdot\\frac{2}{|t|}} = 2\\sqrt{2}$ by AM-GM (or setting $\\frac{d}{d|t|}(|t| + 2/|t|) = 0$) [M1], with exact minimum $2\\sqrt{2}$ attained at $t = \\pm\\sqrt{2}$ [A1].
**ECF:** Independent of (a) since the normal equation is given in (a); similarly, the second half of (b) can be attempted using the given $s = -t - \\frac{2}{t}$ even if the "show" was incomplete.
(c)(i) The chord $QQ'$ has gradient $\\frac{2a(t - u)}{a(t^2 - u^2)} = \\frac{2}{t + u}$ and equation $y - 2at = \\frac{2}{t + u}(x - at^2)$. Passing through $S(a, 0)$ gives $-2at(t + u) = 2a(1 - t^2) \\implies -tu = 1 \\implies tu = -1$ [A1].
**ECF:** Independent of (a)–(b).
(c)(ii) With $u = -1/t$, the midpoint $M(x, y)$ satisfies $x = \\frac{a}{2}(t^2 + t^{-2})$ and $y = a(t - t^{-1})$ [M1].
Using $(t - t^{-1})^2 = t^2 + t^{-2} - 2$ gives $\\frac{y^2}{a^2} = \\frac{2x}{a} - 2 \\implies y^2 = 2a(x - a)$ [A1].
**ECF:** Independent of (c)(i) since $tu = -1$ is given in (c)(i).`
      },
      {
        num: 3, marks: 10, topic: 'Pure — Second-Order Recurrence Relation (Complex Roots & Periodicity)',
        prompt: `A sequence $\\{u_n\\}$ ($n \\ge 0$) satisfies $u_{n+2} - 2u_{n+1} + 2u_n = 0$ with $u_0 = 1$ and $u_1 = 3$.
(a) [4m] Solve the recurrence relation to show that
$$u_n = 2^{n/2}\\left(\\cos\\frac{n\\pi}{4} + 2\\sin\\frac{n\\pi}{4}\\right)$$
for all integers $n \\ge 0$.
(b) [1m] Express $u_n$ in the form $R\\,2^{n/2}\\cos\\left(\\frac{n\\pi}{4} - \\alpha\\right)$, giving the exact value of $R > 0$ and $\\alpha \\in (0, \\pi/2)$ to $4$ decimal places.
(c) [2m] Prove that $u_{n+4} = -4u_n$ for all integers $n \\ge 0$.
(d) [3m] Hence find the exact values of $u_{12}$ and $\\sum_{k=0}^{11} u_k$.`,
        solution: `(a) Auxiliary equation: $r^2 - 2r + 2 = 0 \\implies r = 1 \\pm i = \\sqrt{2}e^{\\pm i\\pi/4}$ [M1].
General solution: $u_n = 2^{n/2}\\left(A\\cos\\frac{n\\pi}{4} + B\\sin\\frac{n\\pi}{4}\\right)$ [M1].
$u_0 = 1 \\implies A = 1$; $u_1 = \\sqrt{2}\\left(\\frac{1}{\\sqrt{2}} + \\frac{B}{\\sqrt{2}}\\right) = 1 + B = 3 \\implies B = 2$ [M1].
Hence $u_n = 2^{n/2}\\left(\\cos\\frac{n\\pi}{4} + 2\\sin\\frac{n\\pi}{4}\\right)$ [A1].
(b) $R = \\sqrt{1^2 + 2^2} = \\sqrt{5}$ and $\\alpha = \\tan^{-1}(2) \\approx 1.1071\\text{ rad}$ [A1].
**ECF:** Independent of (a) since the closed form for $u_n$ is given in (a).
(c) For $n + 4$: $u_{n+4} = 2^{(n+4)/2}\\left(\\cos\\left(\\frac{n\\pi}{4} + \\pi\\right) + 2\\sin\\left(\\frac{n\\pi}{4} + \\pi\\right)\\right)$ [M1] $= 4\\cdot 2^{n/2}\\left(-\\cos\\frac{n\\pi}{4} - 2\\sin\\frac{n\\pi}{4}\\right) = -4u_n$ [A1].
**ECF:** Independent of (a)–(b) since the closed form for $u_n$ is given in (a) (also valid via the $R$-formula from (b) or iterating the recurrence $4$ times).
(d) $u_{12} = (-4)^3 u_0 = -64(1) = -64$ [A1].
Compute the first four terms: $u_0 = 1, u_1 = 3, u_2 = 2(3) - 2(1) = 4, u_3 = 2(4) - 2(3) = 2$, so $S_4 = 1 + 3 + 4 + 2 = 10$ [M1].
Grouping into three blocks of $4$: $\\sum_{k=0}^{11} u_k = S_4 + (-4)S_4 + (-4)^2 S_4 = 10(1 - 4 + 16) = 130$ [A1].
**ECF:** Independent of (c) since $u_{n+4} = -4u_n$ is given in (c); if $S_4$ has a single arithmetic slip, award final A1 FT for $13 \\times (\\text{student's } S_4)$ provided the block-grouping method is clearly shown.`
      },
      {
        num: 4, marks: 10, topic: 'Pure — Cartesian Arc Length & Surface Area of Revolution',
        prompt: `A curve $C$ has Cartesian equation $y = \\frac{x^3}{6} + \\frac{1}{2x}$ for $1 \\le x \\le 2$.
(a) [4m] Show that $1 + \\left(\\frac{dy}{dx}\\right)^2 = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$, and hence find the exact arc length of $C$.
(b) [3m] Find the exact curved surface area generated when $C$ is rotated $2\\pi$ radians about the $x$-axis.
(c) [3m] Find the exact curved surface area generated when $C$ is instead rotated $2\\pi$ radians about the $y$-axis.`,
        solution: `(a) $\\frac{dy}{dx} = \\frac{x^2}{2} - \\frac{1}{2x^2}$ [B1].
Then $1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + \\frac{x^4}{4} - \\frac{1}{2} + \\frac{1}{4x^4} = \\frac{x^4}{4} + \\frac{1}{2} + \\frac{1}{4x^4} = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$ [M1].
Since $\\frac{x^2}{2} + \\frac{1}{2x^2} > 0$, arc length $L = \\int_1^2 \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)\\,dx = \\left[\\frac{x^3}{6} - \\frac{1}{2x}\\right]_1^2$ [M1] $= \\left(\\frac{4}{3} - \\frac{1}{4}\\right) - \\left(\\frac{1}{6} - \\frac{1}{2}\\right) = \\frac{17}{12}$ [A1].
(b) About the $x$-axis: $S_x = 2\\pi\\int_1^2 y\\sqrt{1 + (y')^2}\\,dx = 2\\pi\\int_1^2 \\left(\\frac{x^3}{6} + \\frac{1}{2x}\\right)\\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)\\,dx$ [M1]
$= 2\\pi\\int_1^2 \\left(\\frac{x^5}{12} + \\frac{x}{3} + \\frac{1}{4x^3}\\right)\\,dx = 2\\pi\\left[\\frac{x^6}{72} + \\frac{x^2}{6} - \\frac{1}{8x^2}\\right]_1^2$ [M1]
$= 2\\pi\\left(\\frac{63}{72} + \\frac{3}{6} + \\frac{3}{32}\\right) = 2\\pi\\cdot\\frac{47}{32} = \\frac{47\\pi}{16}$ [A1].
**ECF:** Independent of (a) since $1 + (y')^2 = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$ is given in (a).
(c) About the $y$-axis: $S_y = 2\\pi\\int_1^2 x\\sqrt{1 + (y')^2}\\,dx = 2\\pi\\int_1^2 x\\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)\\,dx$ [M1]
$= 2\\pi\\int_1^2 \\left(\\frac{x^3}{2} + \\frac{1}{2x}\\right)\\,dx = 2\\pi\\left[\\frac{x^4}{8} + \\frac{1}{2}\\ln x\\right]_1^2$ [M1]
$= 2\\pi\\left(\\frac{15}{8} + \\frac{1}{2}\\ln 2\\right) = \\pi\\left(\\frac{15}{4} + \\ln 2\\right)$ [A1].
**ECF:** Independent of (a)–(b) since $\\sqrt{1 + (y')^2} = \\frac{x^2}{2} + \\frac{1}{2x^2}$ is given in (a).`
      },
      {
        num: 5, marks: 11, topic: 'Pure — Linear Transformations, Invariant Lines & Matrix Diagonalisation',
        prompt: `A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ is represented by the matrix $\\mathbf{A} = \\begin{pmatrix} 5 & -3 \\\\ 6 & -4 \\end{pmatrix}$.
(a) [3m] Find the eigenvalues and corresponding eigenvectors of $\\mathbf{A}$, and write down the equations of all invariant lines through the origin under $T$.
(b) [4m] Determine whether $T$ has any invariant lines of the form $y = mx + c$ with $c \\neq 0$, proving your answer algebraically.
(c) [2m] Express $\\mathbf{A}^n$ in closed form for any positive integer $n$.
(d) [2m] A polygon of area $15\\text{ units}^2$ is transformed $n$ times by $T$. Find the least positive integer $n$ for which the image polygon has area exceeding $10^4\\text{ units}^2$, and state the geometric significance of $\\det(\\mathbf{A}) < 0$.`,
        solution: `(a) $\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (5 - \\lambda)(-4 - \\lambda) + 18 = \\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies \\lambda = 2, -1$ [A1].
For $\\lambda = 2$: $\\mathbf{e}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$; for $\\lambda = -1$: $\\mathbf{e}_2 = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ [A1].
Invariant lines through the origin: $y = x$ and $y = 2x$ [B1].
(b) The image of $(x, mx + c)^\\top$ is $\\begin{pmatrix} (5 - 3m)x - 3c \\\\ (6 - 4m)x - 4c \\end{pmatrix}$ [M1].
For this to lie on $y = mx + c$ for all $x \\in \\mathbb{R}$: $(6 - 4m)x - 4c = m((5 - 3m)x - 3c) + c$ [M1].
Comparing $x$-coefficients: $3m^2 - 9m + 6 = 0 \\implies m = 1$ or $m = 2$ [A1].
Comparing constant terms: $-4c = (1 - 3m)c \\implies (3m - 5)c = 0$. Since $c \\neq 0$, this requires $m = \\frac{5}{3}$, contradicting $m \\in \\{1, 2\\}$. Hence no invariant lines with $c \\neq 0$ exist [A1].
**ECF:** Independent of (a); full marks require both the $x$-coefficient and constant-term comparisons.
(c) With $\\mathbf{Q} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$ and $\\mathbf{Q}^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -1 & 1 \\end{pmatrix}$:
$\\mathbf{A}^n = \\mathbf{Q}\\begin{pmatrix} 2^n & 0 \\\\ 0 & (-1)^n \\end{pmatrix}\\mathbf{Q}^{-1}$ [M1] $= \\begin{pmatrix} 2^{n+1} - (-1)^n & (-1)^n - 2^n \\\\ 2^{n+1} - 2(-1)^n & 2(-1)^n - 2^n \\end{pmatrix}$ [A1].
**ECF:** Award M1, A1 FT for computing $\\mathbf{Q}\\mathbf{D}^n\\mathbf{Q}^{-1}$ accurately from the student's distinct eigenvalues and corresponding invertible eigenvector matrix $\\mathbf{Q}$ in (a).
(d) Area after $n$ transformations $= 15|\\det\\mathbf{A}|^n = 15\\cdot 2^n > 10^4 \\iff 2^n > \\frac{2000}{3} \\approx 666.7 \\implies n = 10$ (since $2^9 = 512, 2^{10} = 1024$) [A1].
Since $\\det(\\mathbf{A}) = -2 < 0$, each application of $T$ reverses orientation (clockwise $\\leftrightarrow$ anticlockwise), so orientation is reversed for odd $n$ and preserved for even $n$ [B1].
**ECF:** Independent of (a)–(c) since $\\det(\\mathbf{A}) = -2$ is computed directly from $\\mathbf{A}$; B1 is awarded independently of the threshold calculation.`
      },
      {
        num: 6, marks: 7, topic: 'Stats — Contextual Counting Process & Thinning',
        prompt: `At a coastal monitoring buoy, rogue waves are detected independently and randomly at a constant average rate of $1.8$ per day.
(a) [2m] State a suitable probability distribution for the number of rogue waves $W$ detected in a $5$-day period, giving its parameter(s), and find $P(W \\ge 10)$ correct to $4$ decimal places.
(b) [3m] Each detected rogue wave independently triggers an emergency alert with probability $\\frac{1}{3}$. Find the probability that in a given $5$-day period, exactly $2$ emergency alerts are triggered (to $4$ decimal places).
(c) [2m] Given that a total of $5$ rogue waves were detected during a particular $5$-day period, find the exact probability that at most $1$ emergency alert was triggered.`,
        solution: `(a) $W \\sim \\text{Po}(1.8 \\times 5) = \\text{Po}(9)$ [B1].
$P(W \\ge 10) = 1 - P(W \\le 9) \\approx 0.4126$ [A1].
(b) By independent thinning of a Poisson process, the number of emergency alerts $A$ in $5$ days follows $A \\sim \\text{Po}\\left(9 \\times \\frac{1}{3}\\right) = \\text{Po}(3)$ [M1].
Thus $P(A = 2) = \\frac{3^2 e^{-3}}{2!}$ [M1] $= \\frac{9}{2}e^{-3} \\approx 0.2240$ [A1].
**ECF:** Allow M1, M1, A1 FT for $A \\sim \\text{Po}(\\lambda/3)$ using the student's $5$-day Poisson mean $\\lambda$ from (a) (if $\\lambda \\neq 9$ due to an arithmetic slip).
(c) Conditional on $W = 5$, each of the $5$ detected waves independently triggers an alert with probability $\\frac{1}{3}$, so $A \\mid (W = 5) \\sim B\\left(5, \\frac{1}{3}\\right)$ [M1].
$P(A \\le 1 \\mid W = 5) = \\left(\\frac{2}{3}\\right)^5 + 5\\left(\\frac{1}{3}\\right)\\left(\\frac{2}{3}\\right)^4 = \\frac{32 + 80}{243} = \\frac{112}{243}$ [A1].
**ECF:** Independent of (a)–(b).`
      },
      {
        num: 7, marks: 8, topic: 'Stats — Contextual Waiting-Time Distribution & Memoryless Property',
        prompt: `An automated scanner inspects circuit boards one by one until it detects a defective board. Each board is independently defective with probability $p$ ($0 < p < 1$). Let $N$ be the number of boards inspected up to and including the first defective board.
(a) [2m] State the probability distribution of $N$, and show that $P(N > k) = (1 - p)^k$ for any positive integer $k$.
(b) [3m] Prove that $P(N > m + k \\mid N > m) = P(N > k)$ for all positive integers $m, k$, and interpret this property in the context of the scanner.
(c) [2m] Given that $\\text{Var}(N) = 20$, find the exact value of $p$.
(d) [1m] Hence find the exact probability that $N$ is even.`,
        solution: `(a) $N \\sim \\text{Geo}(p)$ with $P(N = r) = (1 - p)^{r-1}p$ for $r = 1, 2, \\dots$ [B1].
$N > k$ occurs iff the first $k$ boards are all non-defective, which has probability $(1 - p)^k$ (or $\\sum_{r=k+1}^\\infty (1-p)^{r-1}p = (1-p)^k$) [A1].
(b) $P(N > m + k \\mid N > m) = \\frac{P(N > m + k \\cap N > m)}{P(N > m)} = \\frac{P(N > m + k)}{P(N > m)}$ [M1] $= \\frac{(1 - p)^{m+k}}{(1 - p)^m} = (1 - p)^k = P(N > k)$ [A1].
Interpretation: given that the first $m$ boards were non-defective, the number of additional boards needed to find the first defective board has the exact same distribution as starting afresh [B1].
**ECF:** Independent of (a) since $P(N > k) = (1 - p)^k$ is given in (a); B1 is awarded independently of the algebraic proof.
(c) $\\text{Var}(N) = \\frac{1 - p}{p^2} = 20 \\implies 20p^2 + p - 1 = (5p - 1)(4p + 1) = 0$ [M1].
Since $0 < p < 1$, $p = \\frac{1}{5} = 0.2$ [A1].
**ECF:** Independent of (a)–(b).
(d) $P(N\\text{ is even}) = \\sum_{j=1}^\\infty (1 - p)^{2j-1}p = \\frac{p(1 - p)}{1 - (1 - p)^2} = \\frac{1 - p}{2 - p} = \\frac{0.8}{1.8} = \\frac{4}{9}$ [A1].
**ECF:** Award A1 FT for substituting the student's value of $p \\in (0, 1)$ from (c) into $\\frac{1 - p}{2 - p}$.`
      },
      {
        num: 8, marks: 8, topic: 'Stats — Continuous Random Variables & Transformation',
        prompt: `The lifetime $X$ (in thousands of hours) of an optical sensor has probability density function
$$f(x) = \\begin{cases} \\dfrac{k}{x^3}, & 1 \\le x \\le 2, \\\\ 0, & \\text{otherwise.} \\end{cases}$$
(a) [1m] Show that $k = \\frac{8}{3}$.
(b) [1m] Find the cumulative distribution function $F(x)$ for all $x \\in \\mathbb{R}$.
(c) [3m] Find the exact mean $E(X)$ and exact median $m$ of $X$.
(d) [3m] Define the sensor's degradation index by $Y = \\frac{1}{X^2}$. Find the probability density function $g(y)$ of $Y$, and hence identify the distribution of $Y$.`,
        solution: `(a) $\\int_1^2 k x^{-3}\\,dx = k\\left[-\\frac{1}{2x^2}\\right]_1^2 = \\frac{3k}{8} = 1 \\implies k = \\frac{8}{3}$ [A1].
(b) For $1 \\le x \\le 2$: $F(x) = \\int_1^x \\frac{8}{3}t^{-3}\\,dt = \\frac{4}{3}\\left(1 - \\frac{1}{x^2}\\right)$, with $F(x) = 0$ for $x < 1$ and $F(x) = 1$ for $x > 2$ [A1].
**ECF:** Independent of (a) since $k = \\frac{8}{3}$ is given in (a).
(c) $E(X) = \\int_1^2 x\\cdot\\frac{8}{3x^3}\\,dx = \\frac{8}{3}\\left[-\\frac{1}{x}\\right]_1^2 = \\frac{4}{3}$ [A1].
For the median $m$: $F(m) = \\frac{1}{2} \\implies \\frac{4}{3}\\left(1 - \\frac{1}{m^2}\\right) = \\frac{1}{2} \\implies \\frac{1}{m^2} = \\frac{5}{8}$ [M1], so $m = \\sqrt{\\frac{8}{5}} = \\frac{2\\sqrt{10}}{5}$ [A1].
**ECF:** Allow M1, A1 FT for solving $F(m) = \\frac{1}{2}$ using the student's CDF from (b) (provided $m \\in (1, 2)$); $E(X)$ is independent of (b).
(d) As $x \\in [1, 2]$, $y = \\frac{1}{x^2} \\in \\left[\\frac{1}{4}, 1\\right]$. For $y \\in \\left[\\frac{1}{4}, 1\\right]$:
$G(y) = P(Y \\le y) = P\\left(X \\ge \\frac{1}{\\sqrt{y}}\\right) = 1 - F\\left(\\frac{1}{\\sqrt{y}}\\right) = 1 - \\frac{4}{3}(1 - y) = \\frac{4y - 1}{3}$ [M1].
Differentiating gives $g(y) = \\frac{4}{3}$ for $\\frac{1}{4} \\le y \\le 1$, and $0$ otherwise [A1], so $Y \\sim U\\left(\\frac{1}{4}, 1\\right)$ (continuous uniform distribution on $[\\frac{1}{4}, 1]$) [B1].
**ECF:** Award M1 FT for setting up $G(y) = 1 - F(1/\\sqrt{y})$ (or Jacobian method) using the student's $F(x)$ from (b); A1 and B1 require the exact density $g(y) = \\frac{4}{3}$ on $[\\frac{1}{4}, 1]$.`
      },
      {
        num: 9, marks: 9, topic: 'Stats — Contextual Two-Sample Comparison & Confidence Interval',
        prompt: `A battery engineer compares the discharge times (in hours) of two independent battery designs, Design $A$ and Design $B$, which are assumed to follow normal distributions with possibly unequal population variances. Random samples give:
- Design $A$: $n_A = 10$, $\\bar{x}_A = 14.6$, $s_A^2 = 2.40$
- Design $B$: $n_B = 12$, $\\bar{x}_B = 13.1$, $s_B^2 = 1.60$

(a) [5m] Carry out an appropriate hypothesis test at the $5\\%$ significance level to determine whether Design $A$ has a strictly greater mean discharge time than Design $B$. (Round the degrees of freedom down to the nearest integer.)
(b) [2m] Construct a $95\\%$ confidence interval for $\\mu_A - \\mu_B$ (to $3$ decimal places), and explain how this interval relates to a two-tailed test of $H_0: \\mu_A = \\mu_B$ at the $5\\%$ significance level.
(c) [1m] Explain why assuming equal population variances without prior justification is risky here.
(d) [1m] State how the validity of the test would be affected if the discharge times were strongly skewed.`,
        solution: `(a) Hypotheses: $H_0: \\mu_A = \\mu_B$ vs $H_1: \\mu_A > \\mu_B$ [B1].
Using Welch's two-sample $t$-test (unequal variances): $\\text{SE} = \\sqrt{\\frac{2.40}{10} + \\frac{1.60}{12}} = \\sqrt{0.24 + 0.13333} \\approx 0.6110$ [M1].
Test statistic: $t = \\frac{14.6 - 13.1}{0.6110} \\approx 2.455$ [A1].
Degrees of freedom: $\\nu = \\frac{(0.24 + 4/30)^2}{0.24^2/9 + (4/30)^2/11} \\approx 17.39 \\to \\nu = 17$ [A1].
One-tailed $5\\%$ critical value $t_{17, 0.05} \\approx 1.740$ ($p \\approx 0.0126 < 0.05$). Since $2.455 > 1.740$, reject $H_0$: there is sufficient evidence at the $5\\%$ level that Design $A$ has a strictly greater mean discharge time [A1].
(b) With $t_{17, 0.025} \\approx 2.110$, the $95\\%$ CI is $1.5 \\pm 2.110(0.6110) = (0.211, 2.789)$ [A1].
Since $0$ lies outside $(0.211, 2.789)$, a two-tailed test of $H_0: \\mu_A = \\mu_B$ at the $5\\%$ significance level would also reject $H_0$ [B1].
**ECF:** Allow A1 FT for $1.5 \\pm t_{\\nu, 0.025} \\times \\text{SE}$ using the student's $\\nu$ and $\\text{SE}$ from (a), and B1 FT for a conclusion consistent with whether $0$ lies inside their interval.
(c) Assuming equal variances when $\\sigma_A^2 \\neq \\sigma_B^2$ (especially with unequal sample sizes) can distort the standard error and inflate or deflate the false-rejection rate [B1].
**ECF:** Independent of (a)–(b).
(d) Because both sample sizes ($10$ and $12$) are small, the Central Limit Theorem does not apply, so strong skewness violates the normality assumption and invalidates the $t$-distribution critical values [B1].
**ECF:** Independent of (a)–(c).`
      },
      {
        num: 10, marks: 9, topic: 'Stats — Contextual Distribution Fit Assessment',
        prompt: `A logistics manager records the number of damaged parcels $X$ per delivery van across $100$ randomly chosen vans:
| Damaged parcels $x$ | $0$ | $1$ | $2$ | $3$ | $\\ge 4$ |
| --- | --- | --- | --- | --- | --- |
| Observed vans | $42$ | $31$ | $18$ | $6$ | $3$ |

The manager claims that damaged parcels occur independently and randomly at a constant average rate of $1.0$ per van.
(a) [6m] Carry out an appropriate test at the $5\\%$ significance level to determine whether the manager's claim fits the observed data, showing clearly any necessary grouping of classes.
(b) [3m] Suppose instead that the manager had not specified the average rate of $1.0$ in advance, and had estimated the mean rate from the ungrouped raw data. State how the degrees of freedom of the test would change, and explain why the $5\\%$ critical value decreases.`,
        solution: `(a) Under the manager's claim, $X \\sim \\text{Po}(1.0)$; test $H_0$: $X \\sim \\text{Po}(1.0)$ vs $H_1$: $X$ does not follow $\\text{Po}(1.0)$ [B1].
Expected frequencies $E_x = 100\\cdot\\frac{e^{-1}}{x!}$: $E_0 = 36.79$, $E_1 = 36.79$, $E_2 = 18.39$, $E_3 = 6.13$, $E_{\\ge 4} = 100 - 98.10 = 1.90$ [M1].
Since $E_{\\ge 4} = 1.90 < 5$, combine $x = 3$ and $x \\ge 4$ into a single class $x \\ge 3$ with $O_{\\ge 3} = 9$ and $E_{\\ge 3} = 8.03 \\ge 5$ [B1].
Test statistic: $\\chi^2_{\\text{calc}} = \\frac{(42 - 36.79)^2}{36.79} + \\frac{(31 - 36.79)^2}{36.79} + \\frac{(18 - 18.39)^2}{18.39} + \\frac{(9 - 8.03)^2}{8.03}$ [M1] $= 0.738 + 0.911 + 0.008 + 0.117 \\approx 1.775$ [A1].
With $4$ combined classes and $0$ estimated parameters, $\\nu = 4 - 1 = 3$. At $5\\%$, $\\chi^2_{3, 0.05} = 7.815$. Since $1.775 < 7.815$, do not reject $H_0$: there is insufficient evidence against the $\\text{Po}(1.0)$ model [A1].
(b) Estimating $1$ parameter ($\\lambda$) from the data reduces the degrees of freedom by $1$, from $\\nu = 3$ to $\\nu = 4 - 1 - 1 = 2$ [B1].
The $5\\%$ critical value decreases from $7.815$ to $\\chi^2_{2, 0.05} = 5.991$ [B1].
This happens because fitting $\\hat{\\lambda}$ to the sample pulls the expected frequencies closer to the observed frequencies, naturally lowering $\\chi^2_{\\text{calc}}$ even when $H_0$ is false; a smaller critical value compensates for this extra flexibility [B1].
**ECF:** Allow the first two B1 marks FT if the student had a different number of classes $k$ in (a) and reduces $\\nu$ by $1$ with the matching $\\chi^2_{\\nu-1, 0.05}$ value; the conceptual explanation B1 is independent of (a).`
      },
      {
        num: 11, marks: 9, topic: 'Stats — Contextual Non-Parametric Paired Comparison',
        prompt: `A clinical nutritionist investigates whether a new dietary supplement reduces resting systolic blood pressure. For $9$ randomly selected patients, the reductions in blood pressure (in mmHg, defined as $\\text{Before} - \\text{After}$) are:
$$12,\\ -3,\\ 8,\\ 15,\\ -1,\\ 6,\\ 11,\\ -4,\\ 9.$$
(a) [5m] Carry out an appropriate non-parametric test that uses both the signs and magnitudes of the differences at the $5\\%$ significance level to determine whether the supplement reduces median resting systolic blood pressure. (You may use the exact $5\\%$ one-tailed critical value $8$ for $n = 9$.)
(b) [1m] State the distributional assumption required for the test in (a) to be valid.
(c) [1m] Explain why a parametric test on the mean might be unsuitable if the population of differences has heavy tails.
(d) [2m] If instead a simpler non-parametric test using only the signs of the $9$ differences had been carried out at the $5\\%$ significance level, show that the conclusion would differ, and explain why the test in (a) was more sensitive here.`,
        solution: `(a) Let $m$ be the population median reduction; test $H_0: m = 0$ vs $H_1: m > 0$ using a Wilcoxon signed-rank test [B1].
Ranking the $9$ distinct absolute differences $|d_i|$ from $1$ to $9$:
$|-1| \\to 1(-)$, $|-3| \\to 2(-)$, $|-4| \\to 3(-)$, $|6| \\to 4(+)$, $|8| \\to 5(+)$, $|9| \\to 6(+)$, $|11| \\to 7(+)$, $|12| \\to 8(+)$, $|15| \\to 9(+)$ [M1].
Rank sums: $W_- = 1 + 2 + 3 = 6$ and $W_+ = 4 + 5 + 6 + 7 + 8 + 9 = 39$ (check $6 + 39 = 45$) [A1].
For $H_1: m > 0$, the test statistic is $T = W_- = 6$ [B1].
Since $T = 6 \\le 8$ (exact $p$-value $= \\frac{14}{512} \\approx 0.0273 < 0.05$), reject $H_0$ at the $5\\%$ significance level: there is sufficient evidence that the supplement reduces median blood pressure [A1].
(b) The Wilcoxon signed-rank test assumes that the population distribution of differences is symmetric about its median $m$ [B1].
**ECF:** Independent of (a).
(c) A paired $t$-test relies on normality of differences for small $n = 9$; heavy tails or outliers inflate the sample variance and distort the $t$-distribution [B1].
**ECF:** Independent of (a)–(b).
(d) For the sign test, $6$ of the $9$ differences are positive; under $H_0$, $X \\sim B(9, 0.5)$ gives $P(X \\ge 6) = \\frac{84 + 36 + 9 + 1}{512} = \\frac{130}{512} \\approx 0.2539 > 0.05$, so $H_0$ would not be rejected [A1].
Because the $3$ negative differences ($-1, -3, -4$) were very small in magnitude while the $6$ positive differences ($6$ to $15$) were much larger, the signed-rank test leveraged magnitude information that the sign test discarded [B1].
**ECF:** Independent of numerical errors in (a); both A1 and B1 require comparing the sign test's non-rejection with the signed-rank test's use of magnitudes.`
      }
    ]
  },

  'exam-h3-9820-p1': {
    moduleId: 'exam-h3-9820-p1',
    pillar: 'h3math',
    code: '9820 Paper 1 (80m)',
    title: 'H3 Mathematics — Proof & Mathematical Text Paper (6 Qs · 80 Marks)',
    durationMins: 180,
    totalMarks: 80,
    questions: [
      {
        num: 1, marks: 12, topic: 'Proof Techniques — Strong Induction, Invariants & Double Counting',
        prompt: `A single pile of $n$ stones ($n \\ge 1$) is repeatedly split into smaller piles. In each move, a player selects any pile of size $s \\ge 2$, splits it into two non-empty piles of sizes $a$ and $b$ ($a + b = s$), and earns a score equal to $ab$. The process ends when $n$ piles of size $1$ remain.
(a) [4m] Prove by strong mathematical induction on $n$ that the total score earned is always $\\binom{n}{2}$, regardless of how the splits are chosen.
(b) [4m] Give an alternative direct combinatorial proof of the same result without using induction.
(c) [4m] Suppose instead that splitting a pile of size $a + b$ into piles of sizes $a$ and $b$ earns a score of $ab(a + b)$. Prove that the total score is again independent of the sequence of splits, and find its exact closed form in terms of $n$.`,
        solution: `(a) Let $P(n)$ be the statement that any sequence of splits of $n$ stones yields total score $\\binom{n}{2}$.
Base case $n = 1$: no splits are possible, total score is $0 = \\binom{1}{2}$, so $P(1)$ holds [B1].
Inductive hypothesis: assume $P(k)$ holds for all integers $1 \\le k < n$ ($n \\ge 2$) [B1].
Inductive step: suppose the first split divides $n$ into $a$ and $b$ ($1 \\le a, b < n$, $a + b = n$). By the inductive hypothesis, splitting the two sub-piles independently earns $\\binom{a}{2}$ and $\\binom{b}{2}$, so total score is
$ab + \\binom{a}{2} + \\binom{b}{2} = \\frac{2ab + a(a - 1) + b(b - 1)}{2}$ [M1]
$= \\frac{(a + b)^2 - (a + b)}{2} = \\frac{n(n - 1)}{2} = \\binom{n}{2}$. Thus $P(n)$ holds, completing the strong induction [A1].
(b) Model the $n$ stones as $n$ vertices of a graph, initially forming a complete graph $K_n$ with $\\binom{n}{2}$ edges (one edge between every unordered pair of stones) [M1].
Whenever a pile of size $a + b$ is split into two piles of sizes $a$ and $b$, the number of edges connecting a stone in the $a$-pile to a stone in the $b$-pile is exactly $ab$ — we delete precisely those $ab$ edges [M1].
Every pair of stones starts in the same pile and ends in different piles of size $1$, so each of the $\\binom{n}{2}$ edges is deleted in exactly one move [M1].
Hence the sum of scores $ab$ over all moves equals the total number of edges deleted, which is $\\binom{n}{2}$ [A1].
**ECF:** Independent of (a); no induction is permitted in (b) (equivalent pair-counting arguments without graph terminology earn full marks).
(c) Observe the algebraic identity $(a + b)^3 - a^3 - b^3 = 3ab(a + b)$ [M1].
Define the potential function $\\Phi = \\sum_{\\text{piles } i} s_i^3$ [M1].
Each split of a pile of size $a + b$ into $a$ and $b$ decreases $\\Phi$ by $(a + b)^3 - a^3 - b^3 = 3ab(a + b)$, which is $3$ times the move's score [M1].
Initially $\\Phi_{\\text{start}} = n^3$ and at termination $\\Phi_{\\text{end}} = n\\cdot 1^3 = n$. Summing over all moves telescopes to $3(\\text{Total Score}) = n^3 - n$, so the total score is always $\\frac{n^3 - n}{3} = \\frac{n(n - 1)(n + 1)}{3}$ [A1].
**ECF:** Independent of (a)–(b); an equivalent strong-induction proof of $\\frac{n^3 - n}{3}$ also earns full marks (award B1 base, B1 strong IH, M1 algebraic expansion, A1 conclusion).`
      },
      {
        num: 2, marks: 12, topic: 'Number Theory — Quadratic Residues, Diophantine Equations & Primes',
        prompt: `(a) [3m] Prove that for any integer $n$, $n^2 \\equiv 0$ or $1 \\pmod{4}$, and deduce that no integer of the form $4k + 3$ ($k \\in \\mathbb{Z}$) can be written as the sum of two integer squares.
(b) [5m] Prove that if a prime $p \\equiv 3 \\pmod{4}$ divides $a^2 + b^2$ for integers $a, b$, then $p$ divides both $a$ and $b$. Hence prove that the Diophantine equation
$$y^2 = x^3 + 7$$
has no integer solutions $(x, y)$.
(c) [4m] Using the lemma in (b), prove that there are infinitely many primes of the form $4k + 1$.`,
        solution: `(a) Writing $n = 2m$ gives $n^2 = 4m^2 \\equiv 0 \\pmod 4$, and writing $n = 2m + 1$ gives $n^2 = 4m(m + 1) + 1 \\equiv 1 \\pmod 4$ [B1].
Hence for any integers $a, b$, $a^2 + b^2 \\equiv 0 + 0, 0 + 1, 1 + 0$, or $1 + 1 \\pmod 4$, i.e. $a^2 + b^2 \\in \\{0, 1, 2\} \\pmod 4$ [M1].
Therefore $a^2 + b^2$ can never be congruent to $3 \\pmod 4$ [A1].
(b) Suppose $p \\equiv 3 \\pmod 4$ divides $a^2 + b^2$ but $p \\nmid a$. Then $p \\nmid b$ as well, and $a^2 \\equiv -b^2 \\pmod p$ [M1].
Raising to the odd power $\\frac{p - 1}{2}$ and applying Fermat's Little Theorem: $1 \\equiv a^{p-1} \\equiv (-1)^{(p-1)/2} b^{p-1} \\equiv -1 \\pmod p$, impossible since $p > 2$; hence $p \\mid a$ and $p \\mid b$ [A1].
Now suppose $(x, y)$ is an integer solution to $y^2 = x^3 + 7$. If $x$ is even, $y^2 \\equiv 7 \\equiv 3 \\pmod 4$, impossible by (a). Thus $x$ must be odd [B1].
Rewrite as $y^2 + 1 = x^3 + 8 = (x + 2)(x^2 - 2x + 4)$ [M1].
Since $x$ is odd, $x - 1$ is even, so $x^2 - 2x + 4 = (x - 1)^2 + 3 \\equiv 3 \\pmod 4$ and is positive. Since a product of primes $\\equiv 1 \\pmod 4$ is $\\equiv 1 \\pmod 4$, $x^2 - 2x + 4$ must have a prime factor $p \\equiv 3 \\pmod 4$. Then $p \\mid (y^2 + 1^2)$, so by the lemma $p \\mid 1$, contradiction. Hence no integer solutions exist [A1].
**ECF:** Independent of proving (a) since the result of (a) is stated in the prompt; similarly, the Diophantine proof (B1, M1, A1) can earn full marks using the stated lemma even if the lemma proof was incomplete.
(c) Assume for contradiction that there are only finitely many primes of the form $4k + 1$, say $p_1, p_2, \\dots, p_m$ [B1].
Consider $N = (2p_1 p_2 \\cdots p_m)^2 + 1 > 1$ [M1].
Since $N$ is odd, every prime factor $q$ of $N$ is odd and satisfies $q \\mid (2p_1\\cdots p_m)^2 + 1^2$. By the lemma in (b), $q$ cannot satisfy $q \\equiv 3 \\pmod 4$ (otherwise $q \\mid 1$), so $q \\equiv 1 \\pmod 4$ [M1].
However, $N \\equiv 1 \\pmod{p_i}$ for every $i = 1, \\dots, m$, so $q \\notin \\{p_1, \\dots, p_m\\}$, contradicting the assumption that the list was complete. Thus there are infinitely many primes of the form $4k + 1$ [A1].
**ECF:** Independent of proving the lemma in (b) since the lemma statement is given in (b).`
      },
      {
        num: 3, marks: 13, topic: 'Inequalities — Titu’s Lemma, Young’s Inequality & Hölder’s Inequality',
        prompt: `(a) [4m] Prove that for all positive real numbers $a, b, c$ satisfying $abc = 1$,
$$\\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b} \\ge \\frac{3}{2},$$
and determine all cases of equality.
(b) [4m] Prove that $\\ln x \\le x - 1$ for all $x > 0$ with equality if and only if $x = 1$. Hence prove Young's inequality: for all $u, v > 0$ and real numbers $p, q > 1$ satisfying $\\frac{1}{p} + \\frac{1}{q} = 1$,
$$uv \\le \\frac{u^p}{p} + \\frac{v^q}{q}.$$
(c) [5m] Using Young's inequality, prove Hölder's inequality for positive real numbers $a_1, \\dots, a_n$ and $b_1, \\dots, b_n$ with $\\frac{1}{p} + \\frac{1}{q} = 1$ ($p, q > 1$):
$$\\sum_{i=1}^n a_i b_i \\le \\left(\\sum_{i=1}^n a_i^p\\right)^{1/p}\\left(\\sum_{i=1}^n b_i^q\\right)^{1/q},$$
and hence find the exact maximum value of $x + 2y + 3z$ subject to $x^3 + y^3 + z^3 = 1$ ($x, y, z > 0$).`,
        solution: `(a) By the Cauchy-Schwarz inequality,
$\\left(\\frac{a^2}{b+c} + \\frac{b^2}{c+a} + \\frac{c^2}{a+b}\\right)\\big((b+c) + (c+a) + (a+b)\\big) \\ge (a + b + c)^2$ [M1].
Dividing by $2(a + b + c) > 0$ gives $\\sum_{\\text{cyc}} \\frac{a^2}{b+c} \\ge \\frac{a + b + c}{2}$ [A1].
By AM-GM, $a + b + c \\ge 3(abc)^{1/3} = 3$, so $\\sum_{\\text{cyc}} \\frac{a^2}{b+c} \\ge \\frac{3}{2}$ [M1].
Equality holds iff $a = b = c$ (from AM-GM) and $abc = 1$, i.e. $a = b = c = 1$ (which also achieves equality in Cauchy-Schwarz) [A1].
(b) Let $h(x) = x - 1 - \\ln x$ ($x > 0$). Then $h'(x) = 1 - \\frac{1}{x}$, which is $< 0$ on $(0, 1)$, $0$ at $x = 1$, and $> 0$ on $(1, \\infty)$ [M1].
Thus $h(x) \\ge h(1) = 0$ with equality iff $x = 1$, i.e. $\\ln x \\le x - 1$ [A1].
Let $A = \\frac{u^p}{p} + \\frac{v^q}{q} > 0$. Applying $\\ln x \\le x - 1$ to $x_1 = \\frac{u^p}{A}$ and $x_2 = \\frac{v^q}{A}$ with weights $\\frac{1}{p}, \\frac{1}{q}$:
$\\frac{1}{p}\\ln\\left(\\frac{u^p}{A}\\right) + \\frac{1}{q}\\ln\\left(\\frac{v^q}{A}\\right) \\le \\frac{1}{p}\\left(\\frac{u^p}{A} - 1\\right) + \\frac{1}{q}\\left(\\frac{v^q}{A} - 1\\right) = \\frac{A}{A} - \\left(\\frac{1}{p} + \\frac{1}{q}\\right) = 0$ [M1].
The LHS simplifies to $\\ln\\left(\\frac{uv}{A}\\right) \\le 0 \\implies uv \\le A = \\frac{u^p}{p} + \\frac{v^q}{q}$ [A1].
**ECF:** Independent of (a); the Young's inequality derivation (second M1, A1) may use $\\ln x \\le x - 1$ even if the first half of (b) was incomplete.
(c) Let $S_a = \\left(\\sum_{i=1}^n a_i^p\\right)^{1/p}$ and $S_b = \\left(\\sum_{i=1}^n b_i^q\\right)^{1/q}$, and set $u_i = \\frac{a_i}{S_a}$, $v_i = \\frac{b_i}{S_b}$ [M1].
Applying Young's inequality to each pair $(u_i, v_i)$ and summing over $i = 1, \\dots, n$:
$\\frac{1}{S_a S_b}\\sum_{i=1}^n a_i b_i \\le \\frac{1}{p}\\sum_{i=1}^n \\frac{a_i^p}{S_a^p} + \\frac{1}{q}\\sum_{i=1}^n \\frac{b_i^q}{S_b^q} = \\frac{1}{p}(1) + \\frac{1}{q}(1) = 1$ [M1],
giving $\\sum_{i=1}^n a_i b_i \\le S_a S_b$ [A1].
Now apply Hölder's inequality with $p = 3$, $q = \\frac{3}{2}$, $(a_1, a_2, a_3) = (x, y, z)$, and $(b_1, b_2, b_3) = (1, 2, 3)$:
$x + 2y + 3z \\le (x^3 + y^3 + z^3)^{1/3}(1^{3/2} + 2^{3/2} + 3^{3/2})^{2/3} = (1 + 2\\sqrt{2} + 3\\sqrt{3})^{2/3}$ [M1].
Equality is attained when $x^3 : y^3 : z^3 = 1 : 2\\sqrt{2} : 3\\sqrt{3}$ with $x^3 + y^3 + z^3 = 1$, so the exact maximum is $(1 + 2\\sqrt{2} + 3\\sqrt{3})^{2/3}$ [A1].
**ECF:** Independent of proving Young's inequality in (b) since Young's inequality is stated in (b); similarly, the optimisation (last M1, A1) can earn full marks using the stated Hölder's inequality even if its proof was incomplete.`
      },
      {
        num: 4, marks: 12, topic: 'Analysis — Mean Value Theorem, Alternating Harmonic Series & Riemann Sums',
        prompt: `(a) [4m] Apply the Mean Value Theorem to $f(x) = \\ln x$ on $[n, n + 1]$ to prove that
$$\\frac{1}{n + 1} < \\ln\\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$$
for every positive integer $n$, and deduce that $\\left(1 + \\frac{1}{n}\\right)^n < e < \\left(1 + \\frac{1}{n}\\right)^{n+1}$.
(b) [4m] Prove that for all $t \\in [0, 1]$ and every positive integer $m$,
$$0 \\le \\frac{1}{1 + t} - \\sum_{k=0}^{2m-1} (-1)^k t^k = \\frac{t^{2m}}{1 + t} \\le t^{2m}.$$
Hence prove that $\\sum_{k=1}^{\\infty} \\frac{(-1)^{k-1}}{k} = \\ln 2$.
(c) [4m] Evaluate exactly:
$$\\text{(i) } \\lim_{n\\to\\infty} \\sum_{k=1}^n \\frac{1}{n + k}, \\qquad \\text{(ii) } \\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{k=1}^n \\ln\\left(1 + \\frac{k}{n}\\right).$$`,
        solution: `(a) Since $f(x) = \\ln x$ is continuous on $[n, n + 1]$ and differentiable on $(n, n + 1)$, the MVT guarantees $\\exists c \\in (n, n + 1)$ such that $\\frac{\\ln(n + 1) - \\ln n}{(n + 1) - n} = f'(c) = \\frac{1}{c}$ [M1].
Because $n < c < n + 1$, $\\frac{1}{n + 1} < \\frac{1}{c} < \\frac{1}{n}$, giving $\\frac{1}{n + 1} < \\ln\\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$ [A1].
From $\\ln(1 + 1/n) < 1/n$: $n\\ln(1 + 1/n) < 1 \\implies (1 + 1/n)^n < e$ [M1].
From $1/(n + 1) < \\ln(1 + 1/n)$: $1 < (n + 1)\\ln(1 + 1/n) \\implies e < (1 + 1/n)^{n+1}$ [A1].
(b) By the finite geometric sum with ratio $-t$: $\\sum_{k=0}^{2m-1}(-t)^k = \\frac{1 - (-t)^{2m}}{1 + t} = \\frac{1 - t^{2m}}{1 + t}$ [M1].
Subtracting from $\\frac{1}{1 + t}$ yields $\\frac{t^{2m}}{1 + t}$; for $t \\in [0, 1]$, $1 + t \\ge 1$, so $0 \\le \\frac{t^{2m}}{1 + t} \\le t^{2m}$ [A1].
Integrating over $[0, 1]$: $0 \\le \\ln 2 - \\sum_{k=1}^{2m} \\frac{(-1)^{k-1}}{k} \\le \\int_0^1 t^{2m}\\,dt = \\frac{1}{2m + 1}$ [M1].
As $m \\to \\infty$, $\\frac{1}{2m+1} \\to 0$ (and the odd partial sums $S_{2m+1} = S_{2m} + \\frac{1}{2m+1}$ also converge to $\\ln 2$), so by the Squeeze Theorem $\\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{k} = \\ln 2$ [A1].
**ECF:** Independent of (a); the integration and Squeeze Theorem deduction (last M1, A1) may use the given inequality even if the geometric-sum proof was incomplete.
(c) (i) $\\sum_{k=1}^n \\frac{1}{n + k} = \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + k/n} \\to \\int_0^1 \\frac{1}{1 + x}\\,dx$ [M1] $= \\big[\\ln(1 + x)\\big]_0^1 = \\ln 2$ [A1].
(ii) $\\frac{1}{n}\\sum_{k=1}^n \\ln\\left(1 + \\frac{k}{n}\\right) \\to \\int_0^1 \\ln(1 + x)\\,dx = \\big[(1 + x)\\ln(1 + x) - x\\big]_0^1$ [M1] $= 2\\ln 2 - 1 = \\ln\\frac{4}{e}$ [A1].
**ECF:** Independent of (a)–(b); (c)(i) and (c)(ii) are independent of each other.`
      },
      {
        num: 5, marks: 13, topic: 'Combinatorics — Non-Consecutive Subsets, Fibonacci & Lucas Identities',
        prompt: `The Fibonacci sequence is defined by $F_1 = 1$, $F_2 = 1$, and $F_{k+2} = F_{k+1} + F_k$ for all $k \\ge 1$.
(a) [4m] Let $a_n$ be the number of subsets of $\\{1, 2, \\dots, n\\}$ containing no two consecutive integers (including the empty set). Prove that $a_n = F_{n+2}$ for all $n \\ge 1$.
(b) [4m] Find the number of $k$-element subsets of $\\{1, 2, \\dots, n\\}$ containing no two consecutive integers, and hence prove that for all $n \\ge 1$,
$$F_{n+2} = \\sum_{k=0}^{\\lfloor (n+1)/2 \\rfloor} \\binom{n + 1 - k}{k}.$$
(c) [5m] Now arrange $\\{1, 2, \\dots, n\\}$ ($n \\ge 3$) in a circle so that $1$ and $n$ are also considered consecutive, and let $L_n$ be the number of subsets containing no two circularly consecutive integers. Prove that $L_n = F_{n+1} + F_{n-1}$. Furthermore, give a combinatorial proof that $F_{m+n} = F_m F_{n+1} + F_{m-1} F_n$ for all integers $m \\ge 2, n \\ge 1$, and deduce that $F_{2n} = F_n L_n$ for all $n \\ge 3$.`,
        solution: `(a) Check base cases: for $n = 1$, valid subsets are $\\emptyset, \\{1\\} \\implies a_1 = 2 = F_3$; for $n = 2$, $\\emptyset, \\{1\\}, \\{2\\} \\implies a_2 = 3 = F_4$ [B1].
For $n \\ge 3$, partition the valid subsets of $\\{1, \\dots, n\\}$ by whether $n$ is included:
- If $n$ is excluded, we choose any valid subset of $\\{1, \\dots, n - 1\\}$: $a_{n-1}$ subsets [M1].
- If $n$ is included, $n - 1$ must be excluded, so we choose any valid subset of $\\{1, \\dots, n - 2\\}$: $a_{n-2}$ subsets [M1].
Thus $a_n = a_{n-1} + a_{n-2}$ with $a_1 = F_3, a_2 = F_4$, so $a_n = F_{n+2}$ for all $n \\ge 1$ [A1].
(b) A $k$-element non-consecutive subset $1 \\le x_1 < x_2 < \\dots < x_k \\le n$ satisfies $x_{i+1} - x_i \\ge 2$ [M1].
Define the map $y_i = x_i - (i - 1)$ for $1 \\le i \\le k$. Then $1 \\le y_1 < y_2 < \\dots < y_k \\le n - k + 1$, giving a bijection with arbitrary $k$-element subsets of $\\{1, 2, \\dots, n + 1 - k\\}$ [M1].
Hence there are $\\binom{n + 1 - k}{k}$ such subsets (non-zero for $0 \\le k \\le \\lfloor (n+1)/2 \\rfloor$) [A1].
Summing over all possible subset sizes $k$ equals $a_n = F_{n+2}$, yielding $F_{n+2} = \\sum_{k=0}^{\\lfloor (n+1)/2 \\rfloor} \\binom{n + 1 - k}{k}$ [A1].
**ECF:** Independent of proving (a) since $a_n = F_{n+2}$ is stated in (a) (stars-and-bars gap counting is equally valid for the first M1, M1, A1).
(c) Partition circularly non-consecutive subsets of $\\{1, \\dots, n\\}$ ($n \\ge 3$) by whether $n$ is included [M1]:
- If $n$ is excluded, any linearly non-consecutive subset of $\\{1, \\dots, n - 1\\}$ works: $a_{n-1} = F_{n+1}$ subsets.
- If $n$ is included, both $1$ and $n - 1$ are excluded, leaving any linearly non-consecutive subset of $\\{2, \\dots, n - 2\\}$ ($n - 3$ elements, with $a_0 = 1 = F_2$): $a_{n-3} = F_{n-1}$ subsets.
Thus $L_n = F_{n+1} + F_{n-1}$ [A1].
Next, note $F_{k+1}$ counts tilings of a $1 \\times k$ strip using $1 \\times 1$ squares and $1 \\times 2$ dominoes (equivalently, non-consecutive subsets of $\\{1, \\dots, k-1\\}$). Consider tilings of a $1 \\times (m + n - 1)$ strip ($F_{m+n}$ tilings) split after cell $m - 1$:
- If no domino crosses between cells $m - 1$ and $m$, we independently tile a $1 \\times (m - 1)$ strip ($F_m$ ways) and a $1 \\times n$ strip ($F_{n+1}$ ways): $F_m F_{n+1}$ tilings [M1].
- If a domino covers cells $m - 1$ and $m$, we independently tile the left $1 \\times (m - 2)$ strip ($F_{m-1}$ ways) and the right $1 \\times (n - 1)$ strip ($F_n$ ways): $F_{m-1} F_n$ tilings [A1].
Thus $F_{m+n} = F_m F_{n+1} + F_{m-1} F_n$. Setting $m = n$ ($n \\ge 3$) gives $F_{2n} = F_n F_{n+1} + F_{n-1} F_n = F_n(F_{n+1} + F_{n-1}) = F_n L_n$ [A1].
**ECF:** Independent of proving (a)–(b) since $a_n = F_{n+2}$ is given in (a); the final deduction $F_{2n} = F_n L_n$ (last A1) may use the stated formulas for $L_n$ and $F_{m+n}$ even if an earlier proof in (c) was incomplete.`
      },
      {
        num: 6, marks: 18, topic: 'Reading a Short Mathematical Text — Zeckendorf’s Theorem & Fibonacci Nim',
        prompt: `**Read the following mathematical text carefully and answer the questions that follow.**

> **Zeckendorf Representations and Fibonacci Nim**
>
> Recall the Fibonacci sequence $F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, F_6 = 8, \\dots$, defined by $F_{k+2} = F_{k+1} + F_k$ for $k \\ge 1$. A **Zeckendorf representation** of a positive integer $N$ is a sum of distinct, non-consecutive Fibonacci numbers with indices at least $2$:
> $$N = F_{k_1} + F_{k_2} + \\dots + F_{k_r}, \\quad \\text{where } 2 \\le k_1 < k_2 < \\dots < k_r \\text{ and } k_{i+1} - k_i \\ge 2 \\text{ for all } 1 \\le i < r.$$
> (Note that $F_1 = 1$ is excluded to avoid duplicating $F_2 = 1$.) The **greedy algorithm** constructs a sum by repeatedly subtracting the largest Fibonacci number not exceeding the remaining value.
>
> Zeckendorf representations govern a two-player impartial game called **Fibonacci Nim**. Starting with a single pile of $N \\ge 2$ stones:
> 1. On the first move, Player 1 must remove at least $1$ stone and at most $N - 1$ stones.
> 2. On every subsequent move, if the previous player removed $m$ stones, the current player must remove at least $1$ stone and at most $2m$ stones (and cannot take more stones than remain).
> 3. The player who removes the last stone wins.

(a) [3m] Find the Zeckendorf representations of $N = 50$ and $N = 100$.
(b) [4m] Prove by strong induction on $N$ that every positive integer $N$ has at least one Zeckendorf representation (justifying why the greedy algorithm never selects two consecutive Fibonacci numbers).
(c) [5m] Prove **Lemma 1**: for every integer $m \\ge 2$, the sum of any set of non-consecutive Fibonacci numbers (indices $\\ge 2$) whose largest index is at most $m$ is strictly less than $F_{m+1}$. Hence prove that the Zeckendorf representation of every positive integer $N$ is **unique**.
(d) [6m] Let $N = F_{k_1} + F_{k_2} + \\dots + F_{k_r}$ ($2 \\le k_1 < \\dots < k_r$) be the Zeckendorf representation of $N \\ge 2$, and denote its smallest term by $s(N) = F_{k_1}$.
(i) Prove that $F_{k_{i+1}} > 2F_{k_i}$ for all $1 \\le i < r$.
(ii) Consider a general game position $(N, M)$ where $N \\ge 1$ stones remain and the current player may remove at most $M \\ge 1$ stones. Prove by strong induction on $N$ that the current player has a winning strategy if and only if $M \\ge s(N)$, and hence deduce that in Fibonacci Nim starting with $N \\ge 2$ stones, Player 1 wins if and only if $N$ is **not** a Fibonacci number.`,
        solution: `(a) Listing Fibonacci numbers: $F_2=1, F_3=2, F_4=3, F_5=5, F_6=8, F_7=13, F_8=21, F_9=34, F_{10}=55, F_{11}=89$.
$50 = 34 + 13 + 3 = F_9 + F_7 + F_4$ [A1].
$100 = 89 + 8 + 3 = F_{11} + F_6 + F_4$ [A1]. (Both have index gaps $\\ge 2$ and all indices $\\ge 2$ [B1].)
(b) Base case $N = 1 = F_2$ is a valid Zeckendorf representation [B1].
Inductive hypothesis: assume every integer $1 \\le t < N$ has a Zeckendorf representation. Let $F_k$ ($k \\ge 2$) be the largest Fibonacci number with $F_k \\le N$, so $F_k \\le N < F_{k+1}$ [M1].
If $N = F_k$, done. Otherwise $1 \\le N - F_k < F_{k+1} - F_k = F_{k-1}$ [M1].
By the inductive hypothesis, $N - F_k$ has a Zeckendorf representation; every term in it is $\\le N - F_k < F_{k-1}$, so its largest index is at most $k - 2$. Appending $F_k$ preserves index gap $\\ge 2$, giving a valid Zeckendorf representation of $N$ [A1].
**ECF:** Independent of (a).
(c) **Lemma 1** by strong induction on $m \\ge 2$: for $m = 2$, max sum is $F_2 = 1 < 2 = F_3$; for $m = 3$, max sum is $F_3 = 2 < 3 = F_4$ [B1].
For $m \\ge 4$, split into two cases: any valid sum with largest index $\\le m$ either excludes $F_m$ (so by IH its sum is $< F_m < F_{m+1}$) or includes $F_m$ and excludes $F_{m-1}$ [M1], in which case remaining terms have indices $\\le m - 2$ and sum $< F_{m-1}$ by IH, giving total $< F_m + F_{m-1} = F_{m+1}$ [A1].
**Uniqueness**: suppose $N$ has two distinct Zeckendorf representations. Cancel all common terms on both sides [M1]. Let $F_m$ be the largest remaining Fibonacci number appearing in either side (say the LHS). Then $\\text{LHS} \\ge F_m$, whereas all remaining terms on the RHS have indices $\\le m - 1$, so by Lemma 1 $\\text{RHS} < F_m$, a contradiction. Hence the representation is unique [A1].
**ECF:** Independent of (a)–(b); the Uniqueness proof (last M1, A1) can earn full marks using the stated Lemma 1 even if the proof of Lemma 1 was incomplete.
(d) (i) Since $k_{i+1} \\ge k_i + 2$ and $k_i \\ge 2$, $F_{k_{i+1}} \\ge F_{k_i + 2} = F_{k_i + 1} + F_{k_i}$. For $k_i = 2$, $F_3 = 2 > 1 = F_2$; for $k_i \\ge 3$, $F_{k_i + 1} > F_{k_i}$. In all cases $F_{k_i + 1} > F_{k_i}$, so $F_{k_{i+1}} > 2F_{k_i}$ [A1].
(ii) Base case $N = 1$: $s(1) = 1 \\le M$ always, and the current player takes $1$ stone and wins.
Inductive step for $N \\ge 2$:
- **Case 1 ($M \\ge s(N) = F_{k_1}$)**: if $N = F_{k_1}$, take all $N$ stones and win. Otherwise $r \\ge 2$; take $m = F_{k_1} \\le M$ stones, leaving $N' = F_{k_2} + \\dots + F_{k_r} < N$ with $s(N') = F_{k_2}$ [M1]. The opponent's maximum move is $M' = 2F_{k_1} < F_{k_2} = s(N')$ by (i), so by strong induction the opponent loses [A1].
- **Case 2 ($M < s(N) = F_{k_1}$)**: any legal move $1 \\le m \\le M < F_{k_1}$ leaves $N' = (F_{k_1} - m) + F_{k_2} + \\dots + F_{k_r}$. Since $F_{k_1} - m < F_{k_1}$, its Zeckendorf representation uses only indices $\\le k_1 - 1$, which are non-consecutive with $k_2 \\ge k_1 + 2$; thus $s(N') = s(F_{k_1} - m)$. We claim $s(F_b - m) \\le 2m$ for any $b \\ge 3$ and $1 \\le m < F_b$: if $F_b - m < F_{b-1}$, then $m > F_{b-2}$ while $s(F_b - m) \\le F_{b-2} < m < 2m$; if $F_b - m = F_{b-1}$, then $m = F_{b-2}$ and $2F_{b-2} \\ge F_{b-1} = s(F_b - m)$; if $F_b - m > F_{b-1}$, its largest term is $F_{b-1}$ so $s(F_b - m) = s(F_{b-2} - m) \\le 2m$ by induction on $b$ [M1]. Hence the opponent faces $M' = 2m \\ge s(N')$ and wins by strong induction [A1].
Finally, on the first move of Fibonacci Nim, $M = N - 1$. Thus Player 1 wins iff $N - 1 \\ge s(N)$, which holds iff $s(N) < N$, i.e. iff $N$ is **not** a Fibonacci number (when $N = F_m$, $s(N) = N > N - 1$, so Player 2 wins) [B1].
**ECF:** Independent of proving (b)–(c) since existence and uniqueness are given; in (d)(ii), students may cite the stated inequality from (d)(i) even if (d)(i) was not proved, and B1 for the final deduction is awarded independently if the student correctly applies $M = N - 1$ to the stated criterion $M \\ge s(N)$.`
      }
    ]
  },

  'exam-h3-9820-p2': {
    moduleId: 'exam-h3-9820-p2',
    pillar: 'h3math',
    code: '9820 Paper 2 (100m)',
    title: 'H3 Mathematics — Master Challenge (16 Olympiad Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 6, topic: 'Subset Sums & Divisibility',
        prompt: `Prove that given any $n$ integers $a_1, a_2, \\dots, a_n$, there exists a non-empty contiguous subarray $a_i + a_{i+1} + \\dots + a_j$ that is divisible by $n$.`,
        solution: `Define the $n$ prefix sums $S_k = a_1 + a_2 + \\dots + a_k$ for $k = 1, 2, \\dots, n$ [B1].
Consider the remainders of $S_1, S_2, \\dots, S_n$ upon division by $n$ [M1].
Case 1: If $S_k \\equiv 0 \\pmod n$ for some $k \\in \\{1, \\dots, n\\}$, then the non-empty contiguous subarray $a_1 + \\dots + a_k$ is divisible by $n$ [B1].
Case 2: Otherwise, all $n$ prefix sums take values in the $n - 1$ non-zero residue classes $\\{1, 2, \\dots, n - 1\\} \\pmod n$ [M1].
By the Pigeonhole Principle, there exist $1 \\le i < j \\le n$ such that $S_j \\equiv S_i \\pmod n$ [M1].
Hence $S_j - S_i = a_{i+1} + a_{i+2} + \\dots + a_j$ is a non-empty contiguous subarray divisible by $n$ [A1].`
      },
      {
        num: 2, marks: 8, topic: 'General Mean Inequality',
        prompt: `Prove that for any positive real numbers $x_1, x_2, \\dots, x_n$ ($n \\ge 1$), $\\frac{x_1 + x_2 + \\dots + x_n}{n} \\ge (x_1 x_2 \\cdots x_n)^{1/n}$, with equality if and only if $x_1 = x_2 = \\dots = x_n$.`,
        solution: `Use Cauchy's forward-backward induction. Base cases: $n = 1$ holds trivially ($x_1 = x_1$) [B1]; for $n = 2$, $(\\sqrt{x_1} - \\sqrt{x_2})^2 \\ge 0 \\implies \\frac{x_1 + x_2}{2} \\ge \\sqrt{x_1 x_2}$ with equality iff $x_1 = x_2$ [B1].
Forward step ($n = 2^k \\implies n = 2^{k+1}$): assume the inequality holds for $m = 2^k$. Splitting $2m$ positive reals into two groups of $m$ and applying the $n = 2$ case then the $m$-variable IH gives
$\\frac{1}{2m}\\sum_{i=1}^{2m} x_i = \\frac{1}{2}\\left(\\frac{1}{m}\\sum_{i=1}^m x_i + \\frac{1}{m}\\sum_{i=m+1}^{2m} x_i\\right) \\ge \\sqrt{\\left(\\frac{1}{m}\\sum_{i=1}^m x_i\\right)\\left(\\frac{1}{m}\\sum_{i=m+1}^{2m} x_i\\right)}$ [M1]
$\\ge \\sqrt{(x_1\\cdots x_m)^{1/m}(x_{m+1}\\cdots x_{2m})^{1/m}} = (x_1\\cdots x_{2m})^{1/(2m)}$, establishing the result for all $n = 2^k$ [A1].
Backward step ($n \\implies n - 1$): given $x_1, \\dots, x_{n-1} > 0$, set $A = \\frac{x_1 + \\dots + x_{n-1}}{n - 1}$ and apply the $n$-variable inequality to $x_1, \\dots, x_{n-1}, A$ [M1]:
$\\frac{(n - 1)A + A}{n} = A \\ge (x_1\\cdots x_{n-1} A)^{1/n} \\implies A^n \\ge x_1\\cdots x_{n-1} A \\implies A^{n-1} \\ge x_1\\cdots x_{n-1}$, so $A \\ge (x_1\\cdots x_{n-1})^{1/(n-1)}$ [A1].
For equality: tracing the forward step, equality at $n = 2^k$ forces every pair and both halves to be equal, hence all $2^k$ variables are equal [M1]; in the backward step, equality forces $x_1 = \\dots = x_{n-1} = A$, so equality holds iff $x_1 = x_2 = \\dots = x_n$ [A1].`
      },
      {
        num: 3, marks: 5, topic: 'Board Process & Parity',
        prompt: `The numbers $1, 2, \\dots, 2027$ are written on a board. Each move erases any two numbers $a, b$ and writes $|a - b|$. Prove that the single final number remaining on the board must be even.`,
        solution: `Let $S$ denote the sum of all numbers currently on the board. Initially, $S_0 = 1 + 2 + \\dots + 2027 = \\frac{2027 \\times 2028}{2} = 2027 \\times 1014$ [B1], which is even [M1].
In each move, erasing $a$ and $b$ and writing $|a - b|$ changes the sum by $\\Delta S = |a - b| - (a + b) = -2\\min(a, b)$ [M1].
Since $-2\\min(a, b)$ is always an even integer, the parity of $S$ (i.e. $S \\bmod 2$) is invariant under every move [A1].
Because $S_0$ is even and $2026$ moves leave a single number equal to the final sum $S_{\\text{final}}$, that final number must be even [A1].`
      },
      {
        num: 4, marks: 6, topic: 'Definite Integral Evaluation',
        prompt: `Prove that $\\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx = \\frac{\\pi^2}{4}$.`,
        solution: `Let $I = \\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx$. Apply the substitution $u = \\pi - x$, so $dx = -du$, $\\sin(\\pi - u) = \\sin u$, and $\\cos(\\pi - u) = -\\cos u$ [M1].
Then $I = \\int_0^\\pi \\frac{(\\pi - u)\\sin u}{1 + \\cos^2 u}\\,du = \\pi\\int_0^\\pi \\frac{\\sin x}{1 + \\cos^2 x}\\,dx - I$ [M1].
Hence $2I = \\pi\\int_0^\\pi \\frac{\\sin x}{1 + \\cos^2 x}\\,dx$ [A1].
Substituting $t = \\cos x$ ($dt = -\\sin x\\,dx$, limits $x = 0 \\to t = 1$, $x = \\pi \\to t = -1$):
$2I = \\pi\\int_{-1}^1 \\frac{dt}{1 + t^2} = \\pi\\big[\\tan^{-1} t\\big]_{-1}^1$ [M1] $= \\pi\\left(\\frac{\\pi}{4} - \\left(-\\frac{\\pi}{4}\\right)\\right) = \\frac{\\pi^2}{2}$ [A1].
Dividing by $2$ gives $I = \\frac{\\pi^2}{4}$ [A1].`
      },
      {
        num: 5, marks: 7, topic: 'Lattice Paths',
        prompt: `(a) [5m] Prove that the number of lattice paths from $(0, 0)$ to $(n, n)$ using only steps Right $(1, 0)$ and Up $(0, 1)$ that never cross above the diagonal $y = x$ is $\\frac{1}{n+1}\\binom{2n}{n}$.\n(b) [2m] Hence evaluate the number of such paths from $(0, 0)$ to $(6, 6)$.`,
        solution: `(a) The total number of unrestricted lattice paths from $(0, 0)$ to $(n, n)$ is $\\binom{2n}{n}$ (choosing $n$ Right steps among $2n$ steps) [B1].
A path is invalid iff it touches or crosses the line $y = x + 1$ at least once [M1].
For any invalid path, let $P$ be its first point on $y = x + 1$, and reflect the portion of the path after $P$ across $y = x + 1$ (swapping Right and Up steps) [M1].
This gives a bijection between invalid paths from $(0, 0)$ to $(n, n)$ and all lattice paths from $(0, 0)$ to $(n - 1, n + 1)$ (every such path starts below and ends above $y = x + 1$, so it has a unique first hit $P$), of which there are $\\binom{2n}{n - 1}$ [A1].
Thus the number of valid paths is $\\binom{2n}{n} - \\binom{2n}{n - 1} = \\binom{2n}{n}\\left(1 - \\frac{n}{n + 1}\\right) = \\frac{1}{n + 1}\\binom{2n}{n}$ [A1].
(b) Substituting $n = 6$: $\\frac{1}{7}\\binom{12}{6} = \\frac{1}{7}\\cdot\\frac{12 \\times 11 \\times 10 \\times 9 \\times 8 \\times 7}{720}$ [M1] $= \\frac{924}{7} = 132$ [A1].
**ECF:** Independent of proving (a) since the formula $\\frac{1}{n+1}\\binom{2n}{n}$ is given in (a).`
      },
      {
        num: 6, marks: 7, topic: 'Primes in Arithmetic Progressions',
        prompt: `(a) [5m] Prove that there are infinitely many primes of the form $4k + 3$.\n(b) [2m] Explain why the exact same argument fails for primes of the form $4k + 1$.`,
        solution: `(a) Assume for contradiction that there are only finitely many primes of the form $4k + 3$, say $p_1, p_2, \\dots, p_m$ (with $p_1 = 3$) [B1].
Define $N = 4p_1 p_2 \\cdots p_m - 1$ (so $N \\ge 11 > 1$ and $N \\equiv 3 \\pmod 4$) [M1].
Since $N$ is odd, every prime factor of $N$ is odd, hence congruent to either $1$ or $3 \\pmod 4$ [M1].
If every prime factor of $N$ were $\\equiv 1 \\pmod 4$, then their product $N$ would be $\\equiv 1 \\pmod 4$, contradicting $N \\equiv 3 \\pmod 4$; thus $N$ has at least one prime factor $q \\equiv 3 \\pmod 4$ [M1].
However, $N \\equiv -1 \\pmod{p_i}$ for each $i = 1, \\dots, m$, so $q \\notin \\{p_1, \\dots, p_m\\}$, contradiction. Hence there are infinitely many primes of the form $4k + 3$ [A1].
(b) Attempting the analogous construction $M = 4p_1\\cdots p_m + 1 \\equiv 1 \\pmod 4$ fails because $M$ need not have a prime factor $\\equiv 1 \\pmod 4$ [B1]: an even number of primes $\\equiv 3 \\pmod 4$ multiply to give $1 \\pmod 4$ (since $3 \\times 3 \\equiv 1 \\pmod 4$, e.g. $4(5) + 1 = 21 = 3 \\times 7$) [B1].
**ECF:** Independent of (a); award both B1 marks for identifying the closure issue with products of $3 \\pmod 4$ primes.`
      },
      {
        num: 7, marks: 7, topic: 'Trigonometric Product',
        prompt: `Prove that for every integer $n \\ge 2$, $\\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}$.`,
        solution: `The $n$-th roots of unity are $\\omega^k = e^{2k\\pi i/n}$ for $k = 0, 1, \\dots, n - 1$, so $z^n - 1 = (z - 1)\\prod_{k=1}^{n-1}(z - e^{2k\\pi i/n})$ [M1].
Dividing by $z - 1$ for $z \\neq 1$ gives $1 + z + z^2 + \\dots + z^{n-1} = \\prod_{k=1}^{n-1}(z - e^{2k\\pi i/n})$ [A1].
Both sides are polynomials (hence continuous), so setting $z = 1$ yields $n = \\prod_{k=1}^{n-1}(1 - e^{2k\\pi i/n})$ [M1].
Taking moduli of both sides gives $n = \\prod_{k=1}^{n-1} |1 - e^{2k\\pi i/n}|$ [M1].
For each $1 \\le k \\le n - 1$, factor out $e^{k\\pi i/n}$: $|1 - e^{2k\\pi i/n}| = |e^{k\\pi i/n}(e^{-k\\pi i/n} - e^{k\\pi i/n})| = |-2i\\sin(k\\pi/n)| = 2\\sin\\!\\left(\\frac{k\\pi}{n}\\right)$ [M1], since $0 < \\frac{k\\pi}{n} < \\pi$ implies $\\sin(k\\pi/n) > 0$ [A1].
Substituting back gives $n = 2^{n-1}\\prod_{k=1}^{n-1}\\sin\\!\\left(\\frac{k\\pi}{n}\\right)$, hence $\\prod_{k=1}^{n-1}\\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}$ [A1].`
      },
      {
        num: 8, marks: 6, topic: 'Constrained Inequalities',
        prompt: `(a) [3m] Real numbers $a, b, c$ satisfy $a + b + c = 1$. Prove that $a^2 + b^2 + c^2 \\ge \\frac{1}{3}$ and $ab + bc + ca \\le \\frac{1}{3}$.\n(b) [3m] Independently, find the maximum value of $a + 2b + 3c$ given $a^2 + b^2 + c^2 = 14$.`,
        solution: `(a) By Cauchy-Schwarz: $(a^2 + b^2 + c^2)(1^2 + 1^2 + 1^2) \\ge (a + b + c)^2 = 1^2 = 1$ [M1], hence $a^2 + b^2 + c^2 \\ge \\frac{1}{3}$ [A1].
Using $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$: $2(ab + bc + ca) = 1 - (a^2 + b^2 + c^2) \\le 1 - \\frac{1}{3} = \\frac{2}{3} \\implies ab + bc + ca \\le \\frac{1}{3}$ [A1].
(b) By Cauchy-Schwarz: $(a + 2b + 3c)^2 \\le (1^2 + 2^2 + 3^2)(a^2 + b^2 + c^2) = 14 \\times 14 = 196$ [M1], so $a + 2b + 3c \\le 14$ [A1].
Equality is attained at $(a, b, c) = (1, 2, 3)$ (since $1^2 + 2^2 + 3^2 = 14$ and $1 + 4 + 9 = 14$), confirming the maximum value is $14$ [B1].
**ECF:** Independent of (a).`
      },
      {
        num: 9, marks: 6, topic: 'Improper Integral Convergence',
        prompt: `Determine all real values of $p$ for which $\\int_0^1 x^p \\ln x\\,dx$ converges, and compute its exact value when convergent.`,
        solution: `For $0 < \\epsilon < 1$, consider $I(\\epsilon) = \\int_\\epsilon^1 x^p \\ln x\\,dx$.
Case 1 ($p \\neq -1$): integrating by parts with $u = \\ln x$, $dv = x^p\\,dx$ gives
$I(\\epsilon) = \\left[\\frac{x^{p+1}}{p+1}\\ln x\\right]_\\epsilon^1 - \\int_\\epsilon^1 \\frac{x^p}{p+1}\\,dx$ [M1] $= \\left[\\frac{x^{p+1}}{p+1}\\ln x - \\frac{x^{p+1}}{(p+1)^2}\\right]_\\epsilon^1 = -\\frac{1}{(p+1)^2} - \\frac{\\epsilon^{p+1}\\ln\\epsilon}{p+1} + \\frac{\\epsilon^{p+1}}{(p+1)^2}$ [M1].
As $\\epsilon \\to 0^+$: if $p > -1$, then $p + 1 > 0$, so $\\epsilon^{p+1} \\to 0$ and $\\epsilon^{p+1}\\ln\\epsilon \\to 0$ (by L'Hôpital's rule or substitution $\\epsilon = e^{-t}$), giving convergence to $-\\frac{1}{(p+1)^2}$ [A1].
If $p < -1$, then $p + 1 < 0$, so $\\epsilon^{p+1} \\to +\\infty$ and $\\frac{\\epsilon^{p+1}}{(p+1)^2}(1 - (p+1)\\ln\\epsilon) \\to -\\infty$, hence the integral diverges [M1].
Case 2 ($p = -1$): $I(\\epsilon) = \\int_\\epsilon^1 \\frac{\\ln x}{x}\\,dx = \\left[\\frac{1}{2}(\\ln x)^2\\right]_\\epsilon^1 = -\\frac{1}{2}(\\ln\\epsilon)^2 \\to -\\infty$ as $\\epsilon \\to 0^+$, so it diverges [A1].
Conclusion: the integral converges if and only if $p > -1$, with exact value $-\\frac{1}{(p+1)^2}$ [B1].`
      },
      {
        num: 10, marks: 6, topic: 'Critique & Generalise',
        prompt: `A student writes: "Let $S = 1 + 2 + 4 + 8 + \\dots$. Then $2S = 2 + 4 + 8 + \\dots = S - 1$, so $S = -1$."\n(a) [2m] Explain precisely why this algebra is invalid in $\\mathbb{R}$.\n(b) [4m] Starting from the valid finite geometric sum $S_n(x) = \\sum_{k=0}^n x^k$, derive $\\sum_{k=1}^\\infty k x^{k-1} = \\frac{1}{(1-x)^2}$ for $|x| < 1$.`,
        solution: `(a) Writing $2S = S - 1$ and subtracting $S$ from both sides implicitly assumes that $S$ converges to a finite real number [B1].
In fact, the partial sums $S_n = 2^{n+1} - 1 \\to +\\infty$, so the series diverges and $\\infty - \\infty$ is undefined in $\\mathbb{R}$ [B1].
(b) For $x \\neq 1$, the finite geometric sum is $S_n(x) = \\sum_{k=0}^n x^k = \\frac{1 - x^{n+1}}{1 - x}$ [B1].
Differentiating this finite identity term-by-term with respect to $x$ gives
$\\sum_{k=1}^n k x^{k-1} = \\frac{-(n + 1)x^n(1 - x) + (1 - x^{n+1})}{(1 - x)^2} = \\frac{1 - (n + 1)x^n + n x^{n+1}}{(1 - x)^2}$ [M1].
For $|x| < 1$, we have $x^n \\to 0$ and $n x^n \\to 0$ as $n \\to \\infty$ [M1].
Taking $n \\to \\infty$ therefore yields $\\sum_{k=1}^\\infty k x^{k-1} = \\frac{1}{(1 - x)^2}$ for all $|x| < 1$ [A1].
**ECF:** Independent of (a).`
      },
      {
        num: 11, marks: 6, topic: 'Number Theory & Diophantine Equations',
        prompt: `(a) [3m] Prove that for every integer $n$, $n^2 + n + 1$ is never divisible by $5$.\n(b) [3m] Find all pairs of integers $(x, y)$ satisfying $xy - 2x - 3y = 1$.`,
        solution: `(a) Check all $5$ residue classes of $n \\pmod 5$ [M1]:
- $n \\equiv 0 \\implies n^2 + n + 1 \\equiv 1$;
- $n \\equiv 1 \\implies n^2 + n + 1 \\equiv 3$;
- $n \\equiv 2 \\implies n^2 + n + 1 \\equiv 7 \\equiv 2$;
- $n \\equiv 3 \\implies n^2 + n + 1 \\equiv 13 \\equiv 3$;
- $n \\equiv 4 \\implies n^2 + n + 1 \\equiv 21 \\equiv 1 \\pmod 5$ [A1].
Since $0 \\pmod 5$ never appears, $n^2 + n + 1$ is never divisible by $5$ [A1].
(b) Add $6$ to both sides to factorise (Simon's Favourite Factoring Trick): $xy - 2x - 3y + 6 = 7 \\implies (x - 3)(y - 2) = 7$ [M1].
Since $x, y \\in \\mathbb{Z}$ and $7$ is prime, the factor pairs are $(x - 3, y - 2) \\in \\{(1, 7), (7, 1), (-1, -7), (-7, -1)\\}$ [M1].
Adding $(3, 2)$ gives all $4$ integer solutions: $(4, 9), (10, 3), (2, -5), (-4, 1)$ [A1].
**ECF:** Independent of (a).`
      },
      {
        num: 12, marks: 6, topic: 'Recursive Sequence & Convergence',
        prompt: `A sequence is defined by $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$ for all $n \\ge 1$.\n(a) [4m] Prove that $a_n < 2$ and $a_{n+1} > a_n$ for all $n \\ge 1$.\n(b) [2m] Deduce that $\\lim_{n\\to\\infty} a_n$ exists and find its exact value.`,
        solution: `(a) Prove $0 < a_n < 2$ by induction: base case $a_1 = \\sqrt{2} < 2$ holds [B1].
Assume $a_k < 2$; then $a_{k+1} = \\sqrt{2 + a_k} < \\sqrt{2 + 2} = 2$, so $a_n < 2$ for all $n \\ge 1$ [M1].
Next, for any $n \\ge 1$: $a_{n+1}^2 - a_n^2 = (2 + a_n) - a_n^2 = (2 - a_n)(a_n + 1)$ [M1].
Since $0 < a_n < 2$, both factors are strictly positive, so $a_{n+1}^2 > a_n^2$ and (as $a_n > 0$) $a_{n+1} > a_n$ for all $n \\ge 1$ [A1].
(b) Because $\\{a_n\\}$ is strictly increasing and bounded above by $2$, the Monotone Convergence Theorem guarantees that $L = \\lim_{n\\to\\infty} a_n$ exists with $L \\ge \\sqrt{2} > 0$ [M1].
Taking $n \\to \\infty$ in $a_{n+1}^2 = 2 + a_n$ gives $L^2 = 2 + L \\implies (L - 2)(L + 1) = 0$; rejecting $L = -1 < 0$ yields $L = 2$ [A1].
**ECF:** Independent of proving (a) since both $a_n < 2$ and $a_{n+1} > a_n$ are stated in (a).`
      },
      {
        num: 13, marks: 7, topic: 'Board Tiling & Structure',
        prompt: `(a) [3m] Two diagonally opposite corner squares are removed from an $8 \\times 8$ chessboard. Prove that the remaining $62$ squares cannot be tiled by $31$ non-overlapping $2 \\times 1$ dominoes.\n(b) [4m] Suppose instead that one black square and one white square are removed anywhere from the $8 \\times 8$ chessboard. Prove that the remaining $62$ squares can always be tiled by $31$ non-overlapping $2 \\times 1$ dominoes.`,
        solution: `(a) Colour the $8 \\times 8$ board in standard alternating chessboard colours ($32$ black, $32$ white). Diagonally opposite corners have the same colour [B1].
Removing them leaves $32$ squares of one colour and $30$ of the other [M1].
Every $2 \\times 1$ domino covers exactly $1$ black and $1$ white square, so $31$ dominoes must cover $31$ black and $31$ white squares; hence no tiling is possible [A1].
(b) Construct a closed Hamiltonian cycle visiting all $64$ squares of the $8 \\times 8$ board (for example, travel down column $1$, then snake horizontally back and forth across columns $2$ to $8$ row by row from row $8$ up to row $1$, returning to $(1, 1)$) [M1].
Adjacent squares along this cycle alternate between black and white [M1].
Removing one black square and one white square cuts the cycle into either one path (if they were adjacent) or two disjoint paths, and because each path starts and ends on opposite colours (the neighbours of the removed black and white squares), every remaining path has an even number of squares [M1].
Pairing consecutive squares along each even-length path places $31$ non-overlapping $2 \\times 1$ dominoes covering all $62$ remaining squares [A1].
**ECF:** Independent of (a).`
      },
      {
        num: 14, marks: 5, topic: 'Polynomial Remainders',
        prompt: `Find the remainder when $x^{2027} + 2x^{2026} + 3$ is divided by $x^2 + x + 1$.`,
        solution: `Write $x^{2027} + 2x^{2026} + 3 = Q(x)(x^2 + x + 1) + ax + b$, where $a, b \\in \\mathbb{R}$ [B1].
Let $\\omega = e^{2\\pi i/3}$ be a root of $x^2 + x + 1 = 0$, so $\\omega^2 + \\omega + 1 = 0$ and $\\omega^3 = 1$ [M1].
Since $2025 = 3 \\times 675$, we have $\\omega^{2027} = \\omega^2$ and $\\omega^{2026} = \\omega$ [M1].
Substituting $x = \\omega$ gives $a\\omega + b = \\omega^2 + 2\\omega + 3 = (-\\omega - 1) + 2\\omega + 3 = \\omega + 2$ [A1].
Since $a, b \\in \\mathbb{R}$ and $\\omega \\notin \\mathbb{R}$, equating coefficients (or real and imaginary parts) gives $a = 1, b = 2$, so the remainder is $x + 2$ [A1].`
      },
      {
        num: 15, marks: 6, topic: 'Symmetric Three-Variable Inequality',
        prompt: `Prove that for all positive real numbers $a, b, c$, $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and determine all cases of equality.`,
        solution: `Let $S = \\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b}$. Add $3 = 1 + 1 + 1$ to $S$:
$S + 3 = \\frac{a + b + c}{b + c} + \\frac{a + b + c}{c + a} + \\frac{a + b + c}{a + b} = (a + b + c)\\left(\\frac{1}{b + c} + \\frac{1}{c + a} + \\frac{1}{a + b}\\right)$ [M1].
Note that $(b + c) + (c + a) + (a + b) = 2(a + b + c)$, so
$S + 3 = \\frac{1}{2}\\big((b + c) + (c + a) + (a + b)\\big)\\left(\\frac{1}{b + c} + \\frac{1}{c + a} + \\frac{1}{a + b}\\right)$ [M1].
Applying Cauchy-Schwarz (or AM-HM) to the three positive numbers $b + c, c + a, a + b$:
$\\big((b + c) + (c + a) + (a + b)\\big)\\left(\\frac{1}{b + c} + \\frac{1}{c + a} + \\frac{1}{a + b}\\right) \\ge (1 + 1 + 1)^2 = 9$ [M1].
Thus $S + 3 \\ge \\frac{9}{2}$ [A1], which gives $S \\ge \\frac{3}{2}$ [A1].
Equality holds in Cauchy-Schwarz iff $b + c = c + a = a + b$, i.e. if and only if $a = b = c$ [B1].`
      },
      {
        num: 16, marks: 6, topic: 'Continuous & Differentiable Fixed Points',
        prompt: `Let $f: [0, 1] \\to [0, 1]$ be a continuous function.\n(a) [3m] Prove that there exists at least one $c \\in [0, 1]$ such that $f(c) = c$.\n(b) [3m] Suppose in addition that $f$ is differentiable on $(0, 1)$ with $f'(x) \\neq 1$ for all $x \\in (0, 1)$. Prove that $c$ is unique.`,
        solution: `(a) Define $g(x) = f(x) - x$ on $[0, 1]$; since $f$ and $x$ are continuous on $[0, 1]$, $g$ is continuous on $[0, 1]$ [B1].
Because $f([0, 1]) \\subseteq [0, 1]$, we have $g(0) = f(0) \\ge 0$ and $g(1) = f(1) - 1 \\le 0$ [M1].
If $g(0) = 0$ or $g(1) = 0$ we are done; otherwise $g(0) > 0 > g(1)$, so by the Intermediate Value Theorem there exists $c \\in (0, 1)$ with $g(c) = 0$, i.e. $f(c) = c$ [A1].
(b) Suppose for contradiction that there exist two distinct fixed points $c_1 < c_2$ in $[0, 1]$, so $g(c_1) = g(c_2) = 0$ [M1].
Since $g$ is continuous on $[c_1, c_2]$ and differentiable on $(c_1, c_2)$, Rolle's Theorem guarantees $\\xi \\in (c_1, c_2) \\subseteq (0, 1)$ such that $g'(\\xi) = 0$ [M1].
This implies $f'(\\xi) - 1 = 0 \\implies f'(\\xi) = 1$, contradicting $f'(x) \\neq 1$ for all $x \\in (0, 1)$; hence $c$ is unique [A1].
**ECF:** Independent of proving (a) since existence of $c$ is established in (a).`
      }
    ]
  }
};
