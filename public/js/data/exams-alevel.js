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
        num: 1, marks: 9, topic: 'Pure: Functions (f & f⁻¹), Reflection Symmetry Area & Volume',
        prompt: `A function $f$ is defined by
$$f(x) = \\frac{1}{2}(x - 1)^2 + 1, \\quad x \\in \\mathbb{R},\\ x \\ge 1.$$
(a) [2m] Explain why $f^{-1}$ exists, and find $f^{-1}(x)$ in a similar form, stating its domain clearly.
(b) [2m] Solve the equation $f(x) = f^{-1}(x)$ exactly, justifying why the solutions satisfy $f(x) = x$.
(c) [3m] Sketch the graphs of $y = f(x)$, $y = f^{-1}(x)$, and $y = x$ on the same diagram for $x \\ge 1$, labelling their points of intersection. Hence use reflection symmetry in $y = x$ to find the exact area of the finite region $R$ enclosed by $y = f(x)$ and $y = f^{-1}(x)$.
(d) [2m] Find the exact volume of the solid generated when the region bounded by $y = f(x)$ and the line $y = x$ for $1 \\le x \\le 3$ is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) Since $f'(x) = x - 1 > 0$ for all $x > 1$, $f$ is strictly increasing (hence one-one) on $[1, \\infty)$, so $f^{-1}$ exists [B1].
Let $y = \\frac{1}{2}(x - 1)^2 + 1 \\implies (x - 1)^2 = 2(y - 1) \\implies x = 1 + \\sqrt{2(y - 1)}$ (taking the positive root since $x \\ge 1$). Since $R_f = [1, \\infty)$, $f^{-1}(x) = 1 + \\sqrt{2(x - 1)}$ for $x \\in \\mathbb{R},\\ x \\ge 1$ [A1].
(b) Because $f$ is strictly increasing on $[1, \\infty)$, any solution of $f(x) = f^{-1}(x)$ must lie on the line of reflection $y = x$ (if $f(x) > x$, then $f^{-1}(x) < x < f(x)$; similarly if $f(x) < x$) [B1].
Solving $\\frac{1}{2}(x - 1)^2 + 1 = x \\implies x^2 - 4x + 3 = (x - 1)(x - 3) = 0$ gives $x = 1$ or $x = 3$ (both in $[1, \\infty)$) [A1].
**ECF:** Independent of (a); award B1 for the strictly-increasing justification and A1 for solving $f(x) = x$ accurately.
(c) The graphs of $y = f(x)$ (convex upward branch) and $y = f^{-1}(x)$ (concave reflection in $y = x$) meet on $y = x$ at $(1, 1)$ and $(3, 3)$, with $f(x) < x < f^{-1}(x)$ on $(1, 3)$ [B1].
By symmetry about $y = x$, the enclosed area is $A = 2\\int_1^3 \\big(x - f(x)\\big)\\,dx = \\int_1^3 (-x^2 + 4x - 3)\\,dx$ [M1]
$= \\left[-\\frac{x^3}{3} + 2x^2 - 3x\\right]_1^3 = 0 - \\left(-\\frac{4}{3}\\right) = \\frac{4}{3}$ [A1].
**ECF:** Award M1, A1 FT for $2\\int_{x_1}^{x_2}|x - f(x)|\\,dx$ using the student's intersection abscissae from (b); B1 is awarded independently for a clear labelled sketch showing reflection symmetry.
(d) Since $x \\ge f(x) \\ge 1 > 0$ on $[1, 3]$, the volume is $V = \\pi\\int_1^3 \\Big(x^2 - [f(x)]^2\\Big)\\,dx = \\pi\\int_1^3 \\left(-\\frac{1}{4}x^4 + x^3 - \\frac{3}{2}x^2 + 3x - \\frac{9}{4}\\right)dx$ [M1]
$= \\pi\\left[-\\frac{x^5}{20} + \\frac{x^4}{4} - \\frac{x^3}{2} + \\frac{3x^2}{2} - \\frac{9x}{4}\\right]_1^3 = \\pi\\left(\\frac{27}{20} - \\left(-\\frac{21}{20}\\right)\\right) = \\frac{12\\pi}{5}$ [A1].
**ECF:** Independent of (a)–(c) since the limits $1 \\le x \\le 3$ are given; no FT if student integrates $[x - f(x)]^2$ instead of $x^2 - [f(x)]^2$.`
      },
      {
        num: 2, marks: 9, topic: 'Pure: Inequalities & Geometric Progression Convergence Domain',
        prompt: `Consider the infinite geometric series
$$1 + \\frac{x - 1}{2x + 1} + \\left(\\frac{x - 1}{2x + 1}\\right)^2 + \\dots, \\qquad x \\in \\mathbb{R},\\ x \\neq -\\frac{1}{2}.$$
(a) [3m] Solve the inequality $\\left|\\frac{x - 1}{2x + 1}\\right| < 1$ algebraically, and hence state the exact set of values of $x$ for which the geometric series converges.
(b) [3m] For $x$ in this convergence domain, show that the sum to infinity of the series is
$$S_\\infty(x) = 2 - \\frac{3}{x + 2},$$
and determine the exact range of possible values of $S_\\infty(x)$.
(c) [3m] Find the exact set of values of $x$ in the convergence domain for which $\\frac{1}{2} < S_\\infty(x) < 1$, and prove that these are precisely the values of $x$ in the convergence domain for which the series has strictly alternating signs.`,
        solution: `(a) For convergence of a geometric series, we require $|r| = \\left|\\frac{x - 1}{2x + 1}\\right| < 1 \\iff (x - 1)^2 < (2x + 1)^2$ (since $2x + 1 \\neq 0$) [M1].
Expanding: $x^2 - 2x + 1 < 4x^2 + 4x + 1 \\implies 3x^2 + 6x > 0 \\implies 3x(x + 2) > 0$ [M1].
Hence the convergence domain is $x < -2$ or $x > 0$, i.e., $(-\\infty, -2) \\cup (0, \\infty)$ [A1].
(b) For $x \\in (-\\infty, -2) \\cup (0, \\infty)$, $S_\\infty(x) = \\frac{1}{1 - \\frac{x - 1}{2x + 1}} = \\frac{2x + 1}{(2x + 1) - (x - 1)} = \\frac{2x + 1}{x + 2} = 2 - \\frac{3}{x + 2}$ [M1].
For $x < -2$, $x + 2 < 0 \\implies -\\frac{3}{x + 2} > 0$, so $S_\\infty(x)$ takes all values in $(2, \\infty)$ [A1].
For $x > 0$, $x + 2 > 2 \\implies 0 < \\frac{3}{x + 2} < \\frac{3}{2}$, so $S_\\infty(x)$ takes all values in $\\left(\\frac{1}{2}, 2\\right)$. Thus the exact range of $S_\\infty$ is $\\left(\\frac{1}{2}, 2\\right) \\cup (2, \\infty)$ [A1].
**ECF:** Allow M1 independently since $S_\\infty(x) = 2 - \\frac{3}{x + 2}$ is given; if the convergence domain in (a) was wrong (e.g. a single interval), award at most one A1 FT for mapping their domain accurately through $2 - \\frac{3}{x + 2}$.
(c) $\\frac{1}{2} < 2 - \\frac{3}{x + 2} < 1 \\iff 1 < \\frac{3}{x + 2} < \\frac{3}{2}$ [M1].
Since $\\frac{3}{x + 2} > 0$ implies $x + 2 > 0$, taking reciprocals reverses inequalities: $\\frac{2}{3} < \\frac{x + 2}{3} < 1 \\iff 2 < x + 2 < 3 \\iff 0 < x < 1$ (which lies inside $(0, \\infty)$) [A1].
The series has strictly alternating signs iff $r = \\frac{x - 1}{2x + 1} < 0 \\iff -\\frac{1}{2} < x < 1$. Intersecting with the convergence domain $(-\\infty, -2) \\cup (0, \\infty)$ yields precisely $0 < x < 1$ [A1].
**ECF:** Independent of (b) since $S_\\infty(x)$ is given in (b); for the final A1, allow FT if the student intersects $-\\frac{1}{2} < x < 1$ accurately with their convergence domain from (a).`
      },
      {
        num: 3, marks: 10, topic: 'Pure: Separable ODE, Implicit Maclaurin Series & Integral Approximation',
        prompt: `A function $y = f(x)$ satisfies the differential equation
$$(1 + x^2)\\frac{dy}{dx} = y(1 - y), \\qquad y(0) = \\frac{1}{2}.$$
(a) [4m] Solve the differential equation to express $y$ explicitly in terms of $x$, and state the exact limiting value of $y$ as $x \\to \\infty$.
(b) [4m] Find the Maclaurin series of $y$ up to and including the term in $x^3$.
(c) [2m] Use your series in (b) to estimate $\\int_0^{0.4} y\\,dx$ correct to $5$ decimal places, and determine whether this estimate is an overestimate or an underestimate by comparing it with the value obtained from your exact solution in (a) using a graphing calculator.`,
        solution: `(a) Separating variables and splitting into partial fractions:
$\\frac{1}{y(1 - y)}\\,dy = \\frac{1}{1 + x^2}\\,dx \\implies \\left(\\frac{1}{y} + \\frac{1}{1 - y}\\right)dy = \\frac{1}{1 + x^2}\\,dx$ [M1].
Integrating both sides: $\\ln\\left|\\frac{y}{1 - y}\\right| = \\tan^{-1} x + C$ [A1].
Substituting $x = 0, y = \\frac{1}{2}$ gives $\\ln 1 = 0 + C \\implies C = 0$. Since $y(0) = \\frac{1}{2} \\in (0, 1)$, $\\frac{y}{1 - y} = e^{\\tan^{-1} x} \\implies y = \\frac{e^{\\tan^{-1} x}}{1 + e^{\\tan^{-1} x}} = \\frac{1}{1 + e^{-\\tan^{-1} x}}$ [A1].
As $x \\to \\infty$, $\\tan^{-1} x \\to \\frac{\\pi}{2}$, so $y \\to \\frac{1}{1 + e^{-\\pi/2}}$ (or $\\frac{e^{\\pi/2}}{1 + e^{\\pi/2}}$) [A1].
(b) From $(1 + x^2)y' = y - y^2$ at $x = 0$ with $y(0) = \\frac{1}{2}$: $y'(0) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$ [B1].
Differentiating implicitly with respect to $x$: $(1 + x^2)y'' + 2xy' = (1 - 2y)y'$. At $x = 0$: $y''(0) + 0 = (1 - 1)\\left(\\frac{1}{4}\\right) = 0 \\implies y''(0) = 0$ [M1].
Differentiating again: $(1 + x^2)y''' + 4xy'' + 2y' = (1 - 2y)y'' - 2(y')^2$. At $x = 0$: $y'''(0) + 0 + 2\\left(\\frac{1}{4}\\right) = 0 - 2\\left(\\frac{1}{16}\\right) \\implies y'''(0) = -\\frac{5}{8}$ [M1].
Hence $y = \\frac{1}{2} + \\frac{1}{4}x + \\frac{0}{2!}x^2 + \\frac{-5/8}{3!}x^3 + \\dots = \\frac{1}{2} + \\frac{1}{4}x - \\frac{5}{48}x^3 + \\dots$ [A1].
**ECF:** Independent of (a) when differentiating the given ODE implicitly (standard-series expansion of the exact solution from (a) is equally valid and earns FT on the final A1 if consistent with a minor slip in (a)).
(c) $\\int_0^{0.4} y\\,dx \\approx \\int_0^{0.4}\\left(\\frac{1}{2} + \\frac{1}{4}x - \\frac{5}{48}x^3\\right)dx = \\left[\\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{5}{192}x^4\\right]_0^{0.4} = 0.2 + 0.02 - \\frac{1}{1500} \\approx 0.21933$ (5 d.p.) [A1].
Using a graphing calculator, $\\int_0^{0.4} \\frac{1}{1 + e^{-\\tan^{-1} x}}\\,dx \\approx 0.21938$ (5 d.p.). Since $0.21933 < 0.21938$, the Maclaurin estimate is an underestimate [A1].
**ECF:** Award first A1 FT for accurately integrating the student's cubic polynomial from (b) over $[0, 0.4]$ to $5$ d.p.; award second A1 FT for a correct overestimate/underestimate comparison against the GC integral of their explicit $y(x)$ from (a).`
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
        num: 9, marks: 11, topic: 'Stats: Unified Quality-Control Synthesis (Counting, CLT & Hypothesis Testing)',
        prompt: `A microelectronics factory manufactures silicon wafers in sealed trays of $12$ wafers. Historical quality records indicate that each wafer independently has a defect with probability $0.15$.
(a) [2m] A quality engineer inspects a single tray of $12$ wafers. Find the probability that at most $2$ wafers in the tray are defective, giving your answer correct to $4$ decimal places.
(b) [2m] A particular tray is found to contain exactly $3$ defective wafers and $9$ non-defective wafers, arranged in a single row of $12$ slots. Assuming wafers of the same defect status are indistinguishable, find the number of distinct arrangements in which no two defective wafers are adjacent.
(c) [3m] Over a production shift, $60$ independent trays are produced, and $\\bar{D}$ denotes the mean number of defective wafers per tray across these $60$ trays. Using an appropriate approximation (and stating the theorem that justifies it), find $P(\\bar{D} > 2.0)$ correct to $4$ decimal places.
(d) [4m] Following a calibration adjustment to the etching machine, engineers suspect that the mean number of defective wafers per tray has decreased below $1.8$. A random sample of $50$ trays is inspected, and the number of defective wafers $x$ in each tray is recorded, giving
$$\\sum x = 76, \\qquad \\sum x^2 = 178.$$
Carry out an appropriate test at the $5\\%$ significance level to determine whether there is sufficient evidence that the calibration adjustment reduced the mean number of defective wafers per tray, stating your hypotheses, unbiased estimates, test statistic, and $p$-value clearly.`,
        solution: `(a) Let $X$ be the number of defective wafers in a single tray; then $X \\sim B(12, 0.15)$ [B1].
$P(X \\le 2) = 0.85^{12} + 12(0.15)(0.85)^{11} + \\binom{12}{2}(0.15)^2(0.85)^{10} \\approx 0.7358$ [A1].
(b) Arrange the $9$ indistinguishable non-defective wafers in a row ($1$ way), creating $10$ gaps (including both ends) [M1].
Choose $3$ of these $10$ gaps for the $3$ indistinguishable defective wafers in $\\binom{10}{3} = 120$ ways [A1].
**ECF:** Independent of (a); no carry-forward applies.
(c) For each tray $X_i \\sim B(12, 0.15)$, $\\mu = E(X_i) = 12(0.15) = 1.8$ and $\\sigma^2 = \\text{Var}(X_i) = 12(0.15)(0.85) = 1.53$ [B1].
Since $n = 60$ is large, by the Central Limit Theorem, $\\bar{D} \\sim N\\left(1.8, \\frac{1.53}{60}\\right) = N(1.8, 0.0255)$ approximately [M1].
Hence $P(\\bar{D} > 2.0) = P\\left(Z > \\frac{2.0 - 1.8}{\\sqrt{0.0255}}\\right) = P(Z > 1.2524) \\approx 0.1052$ [A1].
**ECF:** Independent of (a)–(b); if $\\text{Var}(X_i)$ had an arithmetic slip, award M1 for invoking CLT with $\\text{Var}(\\bar{D}) = \\sigma^2/60$ and A1 FT for the resulting tail probability.
(d) Hypotheses: $H_0: \\mu = 1.8$ vs $H_1: \\mu < 1.8$ [B1].
Unbiased estimates: $\\bar{x} = \\frac{76}{50} = 1.52$ and $s^2 = \\frac{1}{49}\\left(178 - \\frac{76^2}{50}\\right) = \\frac{62.48}{49} \\approx 1.2751$ [M1].
Under $H_0$, by the Central Limit Theorem ($n = 50$ is large), $z = \\frac{1.52 - 1.8}{\\sqrt{1.275102/50}} \\approx \\frac{-0.28}{0.15969} \\approx -1.7534$, giving one-tailed $p$-value $= P(Z < -1.7534) \\approx 0.0398$ [A1].
Since $p = 0.0398 < 0.05$, we reject $H_0$ at the $5\\%$ significance level: there is sufficient evidence that the calibration adjustment reduced the mean number of defective wafers per tray [A1].
**ECF:** Independent of (a)–(c); if $\\bar{x}$ or $s^2$ has an arithmetic slip, award the final two A1 marks FT for computing $z = \\frac{\\bar{x} - 1.8}{s/\\sqrt{50}}$ and drawing a conclusion consistent with the resulting $p$-value against $0.05$.`
      },
      {
        num: 10, marks: 10, topic: 'Stats: Correlation, Linearisation, Prediction & Context Critique',
        prompt: `A clinical pharmacologist measures the plasma concentration $C$ (in $\\text{mg/L}$) of an intravenous analgesic at $7$ pre-selected times $t$ (in hours) after administration:
| $t$ (hours) | $1$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $C$ (mg/L) | $67.5$ | $55.4$ | $34.6$ | $22.9$ | $14.2$ | $9.5$ | $5.9$ |
(a) [2m] Sketch a scatter diagram of $C$ against $t$, and state two features of the diagram (or context) that show why a linear model $C = a + bt$ is inappropriate.
(b) [3m] Two non-linear models are proposed:
$$\\text{Model I: } C = p + \\frac{q}{t} \\qquad \\text{and} \\qquad \\text{Model II: } C = Ae^{bt}.$$
Compute the product-moment correlation coefficient $r_1$ between $\\frac{1}{t}$ and $C$, and the product-moment correlation coefficient $r_2$ between $t$ and $\\ln C$ (each to $4$ decimal places). Justify which model is more suitable.
(c) [2m] Using the more suitable model, find the equation of the least-squares regression line of $\\ln C$ on $t$ (giving coefficients to $4$ significant figures), express the fitted model in the form $C = Ae^{bt}$, and interpret the contextual meaning of $A$.
(d) [2m] Use your fitted model in (c) to estimate the plasma concentration at $t = 5$ hours and at $t = 24$ hours (each to $3$ significant figures), commenting on the reliability of each estimate in context.
(e) [1m] The pharmacologist wishes to estimate the time $t$ at which the plasma concentration falls to $15\\text{ mg/L}$. State whether the regression line of $\\ln C$ on $t$ or $t$ on $\\ln C$ should be used, giving a brief justification.`,
        solution: `(a) The scatter diagram shows $C$ decreasing with $t$ at a decreasing rate (a convex decreasing curve that flattens out as $t$ increases), so a straight line cannot capture the curvature [B1].
Moreover, a linear model with negative slope would eventually predict negative plasma concentrations for larger $t$, which is physically impossible [B1].
(b) For $(\\frac{1}{t}, C)$: $r_1 \\approx 0.9313$ [A1].
For $(t, \\ln C)$: $r_2 \\approx -0.9998$ [A1].
Since $|r_2| = 0.9998$ is much closer to $1$ than $|r_1| = 0.9313$, Model II ($C = Ae^{bt}$) provides a far stronger linear fit after transformation and is more suitable [B1].
**ECF:** Independent of (a); award B1 FT if the model choice is consistent with the student's computed $|r_1|$ and $|r_2|$.
(c) Least-squares regression of $\\ln C$ on $t$: $\\ln C = 4.443 - 0.2214t$, giving $A = e^{4.44297} \\approx 85.03$ and $b \\approx -0.2214$, i.e. $C = 85.03e^{-0.2214t}$ [A1].
In context, $A \\approx 85.0\\text{ mg/L}$ represents the estimated initial plasma concentration of the analgesic immediately after administration ($t = 0$) [B1].
**ECF:** Requires Model II from (b); award B1 independently for a clear contextual interpretation of $A$ as the estimated concentration at $t = 0$.
(d) At $t = 5$: $\\hat{C} = e^{4.44297 - 0.221386(5)} \\approx 28.1\\text{ mg/L}$; at $t = 24$: $\\hat{C} = e^{4.44297 - 0.221386(24)} \\approx 0.419\\text{ mg/L}$ [A1].
The estimate at $t = 5$ is reliable because $t = 5$ lies within the observed range $[1, 12]$ (interpolation) and $|r_2| \\approx 1$; the estimate at $t = 24$ is unreliable because $t = 24$ lies far outside $[1, 12]$ (extrapolation), where metabolic clearance dynamics may change [B1].
**ECF:** Award A1 FT for substituting $t = 5$ and $t = 24$ accurately into the student's fitted model from (c); B1 for the interpolation/extrapolation reliability critique is independent of (c).
(e) The regression line of $\\ln C$ on $t$ should be used (rearranged to solve for $t$), because $t$ is the controlled (non-random) independent variable pre-selected by the pharmacologist while $C$ is the measured response subject to random error [B1].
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
        num: 2, marks: 7, topic: 'Polar Curves & Complex Roots of Unity Synthesis',
        prompt: `(a) [2m] Solve the equation $z^6 + 64 = 0$, expressing all $6$ roots in exponential form $re^{i\\theta}$ with $-\\pi < \\theta \\le \\pi$.
(b) [2m] In the polar plane identified with the Argand diagram via $z = re^{i\\theta}$, show that the $6$ roots from (a) are precisely the points of intersection of the polar curve $C: r = 2 + \\cos 3\\theta$ ($0 \\le \\theta < 2\\pi$) and the circle $K: r = 2$. Hence find the exact area of the regular polygon whose vertices are these $6$ intersection points.
(c) [3m] Find the exact area of the finite region lying inside $C$ and outside $K$ between the two consecutive intersection points corresponding to $\\theta = -\\frac{\\pi}{6}$ and $\\theta = \\frac{\\pi}{6}$.`,
        solution: `(a) Write $z^6 = -64 = 64e^{i(\\pi + 2k\\pi)}$ for integers $k$, so $|z| = 64^{1/6} = 2$ and $\\theta = \\frac{(2k + 1)\\pi}{6}$ [M1].
Taking $-\\pi < \\theta \\le \\pi$ yields the $6$ roots $z = 2e^{\\pm i\\pi/6},\\ 2e^{\\pm i\\pi/2},\\ 2e^{\\pm 5i\\pi/6}$ [A1].
(b) Intersections of $C$ and $K$ satisfy $r = 2$ and $2 + \\cos 3\\theta = 2 \\iff \\cos 3\\theta = 0 \\iff 3\\theta = \\frac{\\pi}{2} + m\\pi \\iff \\theta = \\frac{(2m + 1)\\pi}{6}$ ($m \\in \\mathbb{Z}$), giving the exact same $6$ polar points $(2, \\theta)$ as the roots in (a) [B1].
The $6$ points form a regular hexagon inscribed in the circle of radius $2$, with area $6 \\times \\frac{1}{2}(2^2)\\sin\\frac{\\pi}{3} = 6\\sqrt{3}$ [A1].
**ECF:** Award B1 for verifying $\\cos 3\\theta = 0$ yields the same $6$ angles as (a); award A1 FT for $6 \\times \\frac{1}{2}r^2\\sin\\frac{\\pi}{3}$ using the student's modulus $r$ from (a) if $r \\neq 2$.
(c) For $\\theta \\in \\left(-\\frac{\\pi}{6}, \\frac{\\pi}{6}\\right)$, $\\cos 3\\theta > 0$ so $C$ lies outside $K$. By symmetry about $\\theta = 0$:
$\\text{Area} = \\frac{1}{2}\\int_{-\\pi/6}^{\\pi/6} \\Big((2 + \\cos 3\\theta)^2 - 2^2\\Big)\\,d\\theta = \\int_0^{\\pi/6} (4\\cos 3\\theta + \\cos^2 3\\theta)\\,d\\theta$ [M1].
Using $\\cos^2 3\\theta = \\frac{1 + \\cos 6\\theta}{2}$:
$\\text{Area} = \\int_0^{\\pi/6} \\left(4\\cos 3\\theta + \\frac{1}{2} + \\frac{1}{2}\\cos 6\\theta\\right)d\\theta = \\left[\\frac{4}{3}\\sin 3\\theta + \\frac{\\theta}{2} + \\frac{1}{12}\\sin 6\\theta\\right]_0^{\\pi/6}$ [M1]
$= \\frac{4}{3}(1) + \\frac{\\pi}{12} + 0 = \\frac{4}{3} + \\frac{\\pi}{12}$ [A1].
**ECF:** Independent of (a)–(b) since the boundary angles $\\theta = \\pm\\frac{\\pi}{6}$ and polar equations are given in (b)–(c).`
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
        num: 5, marks: 9, topic: 'Second-Order Linear Recurrence & Complex De Moivre Oscillation',
        prompt: `A discrete-time damped oscillator has displacement $u_n$ at step $n \\ge 0$ satisfying the second-order linear recurrence relation
$$4u_{n+2} - 2\\sqrt{3}\\,u_{n+1} + u_n = 0, \\qquad u_0 = 2, \\quad u_1 = \\sqrt{3}.$$
(a) [4m] Find the roots of the characteristic equation in exponential form $re^{i\\theta}$ ($r > 0$, $-\\pi < \\theta \\le \\pi$), and hence show that
$$u_n = 2^{2-n}\\cos\\left(\\frac{n\\pi}{6} - \\frac{\\pi}{3}\\right)$$
for all integers $n \\ge 0$.
(b) [2m] Determine all non-negative integers $n$ for which $u_n = 0$, and describe the long-term oscillatory behaviour of $u_n$ as $n \\to \\infty$.
(c) [3m] Express $u_n$ as the real part of a complex geometric sequence, and hence find the exact value of $\\sum_{n=0}^{\\infty} u_n$.`,
        solution: `(a) Characteristic equation: $4r^2 - 2\\sqrt{3}\\,r + 1 = 0 \\implies r = \\frac{2\\sqrt{3} \\pm \\sqrt{12 - 16}}{8} = \\frac{\\sqrt{3} \\pm i}{4} = \\frac{1}{2}e^{\\pm i\\pi/6}$ [A1].
Applying De Moivre's theorem to $r^n = 2^{-n}e^{\\pm in\\pi/6}$, the real general solution is $u_n = 2^{-n}\\left(C\\cos\\frac{n\\pi}{6} + D\\sin\\frac{n\\pi}{6}\\right)$ [M1].
Using $u_0 = 2 \\implies C = 2$; using $u_1 = \\frac{1}{2}\\left(2\\cdot\\frac{\\sqrt{3}}{2} + D\\cdot\\frac{1}{2}\\right) = \\frac{\\sqrt{3}}{2} + \\frac{D}{4} = \\sqrt{3} \\implies D = 2\\sqrt{3}$ [A1].
Combining via the $R$-formula: $u_n = 2^{-n}\\cdot 4\\left(\\frac{1}{2}\\cos\\frac{n\\pi}{6} + \\frac{\\sqrt{3}}{2}\\sin\\frac{n\\pi}{6}\\right) = 2^{2-n}\\cos\\left(\\frac{n\\pi}{6} - \\frac{\\pi}{3}\\right)$ [A1].
(b) $u_n = 0 \\iff \\cos\\left(\\frac{n\\pi}{6} - \\frac{\\pi}{3}\\right) = 0 \\iff \\frac{n\\pi}{6} - \\frac{\\pi}{3} = \\frac{\\pi}{2} + k\\pi \\iff n = 5 + 6k$ for all integers $k \\ge 0$ (i.e. $n = 5, 11, 17, \\dots$) [A1].
As $n \\to \\infty$, $u_n$ undergoes damped oscillation: the cosine factor oscillates with period $12$ while the amplitude $2^{2-n} \\to 0$, so $u_n \\to 0$ [B1].
**ECF:** Independent of (a) since the closed-form expression for $u_n$ is given in (a).
(c) Writing $w = \\frac{1}{2}e^{i\\pi/6}$ (with $|w| = \\frac{1}{2} < 1$), we have $u_n = \\operatorname{Re}\\left(4e^{-i\\pi/3}\\,w^n\\right)$ [M1].
Summing the convergent complex geometric series:
$\\sum_{n=0}^{\\infty} 4e^{-i\\pi/3}\\,w^n = \\frac{4e^{-i\\pi/3}}{1 - \\frac{1}{2}e^{i\\pi/6}} = \\frac{4\\left(\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i\\right)}{\\left(1 - \\frac{\\sqrt{3}}{4}\\right) - \\frac{1}{4}i} = \\frac{8(1 - \\sqrt{3}i)}{(4 - \\sqrt{3}) - i}$ [M1].
Multiplying numerator and denominator by $(4 - \\sqrt{3}) + i$ gives denominator $(4 - \\sqrt{3})^2 + 1 = 20 - 8\\sqrt{3} = 4(5 - 2\\sqrt{3})$ and real part of numerator $8\\big((4 - \\sqrt{3}) + \\sqrt{3}\\big) = 32$, so $\\sum_{n=0}^{\\infty} u_n = \\frac{32}{4(5 - 2\\sqrt{3})} = \\frac{8}{5 - 2\\sqrt{3}} = \\frac{8(5 + 2\\sqrt{3})}{13}$ [A1].
**ECF:** Independent of (a)–(b) since $u_n = 2^{2-n}\\cos\\left(\\frac{n\\pi}{6} - \\frac{\\pi}{3}\\right)$ is given in (a); award M1, M1, A1 for an equivalent valid complex-series evaluation.`
      },
      {
        num: 6, marks: 9, topic: 'Linear Algebra Diagonalisation & Coupled First-Order Matrix Recurrence',
        prompt: `Two linked ecological zones $A$ and $B$ hold populations $x_n$ and $y_n$ (in hundreds) at the end of year $n$, governed by the coupled recurrence system
$$\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = \\mathbf{M}\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}, \\qquad \\mathbf{M} = \\frac{1}{5}\\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}, \\qquad \\begin{pmatrix} x_0 \\\\ y_0 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 0 \\end{pmatrix}.$$
(a) [4m] Find the eigenvalues and corresponding eigenvectors of $\\mathbf{M}$, and express $\\mathbf{M}$ in the form $\\mathbf{P}\\mathbf{D}\\mathbf{P}^{-1}$ where $\\mathbf{D}$ is a diagonal matrix. State the Cartesian equations of the two invariant lines through the origin under the linear transformation represented by $\\mathbf{M}$.
(b) [3m] Express $\\begin{pmatrix} x_0 \\\\ y_0 \\end{pmatrix}$ as a linear combination of the eigenvectors of $\\mathbf{M}$, and hence derive closed-form expressions for $x_n$ and $y_n$ in terms of $n$.
(c) [2m] Explain geometrically, using your invariant lines in (a), why the point $(x_n, y_n)$ moves along the line $x + y = 9$ towards $(6, 3)$, and find the least positive integer $n$ such that $x_n - 6 < 0.01$.`,
        solution: `(a) Characteristic equation: $\\left(\\frac{4}{5} - \\lambda\\right)\\left(\\frac{3}{5} - \\lambda\\right) - \\frac{2}{25} = \\lambda^2 - \\frac{7}{5}\\lambda + \\frac{2}{5} = (\\lambda - 1)\\left(\\lambda - \\frac{2}{5}\\right) = 0 \\implies \\lambda_1 = 1,\\ \\lambda_2 = \\frac{2}{5}$ [A1].
For $\\lambda_1 = 1$: $\\frac{1}{5}\\begin{pmatrix} -1 & 2 \\\\ 1 & -2 \\end{pmatrix}\\mathbf{v}_1 = \\mathbf{0} \\implies \\mathbf{v}_1 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$. For $\\lambda_2 = \\frac{2}{5}$: $\\frac{1}{5}\\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix}\\mathbf{v}_2 = \\mathbf{0} \\implies \\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ [A1].
Thus $\\mathbf{P} = \\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}$, $\\mathbf{D} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2/5 \\end{pmatrix}$, and $\\mathbf{P}^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}$ [A1].
The two invariant lines through the origin are spanned by $\\mathbf{v}_1$ and $\\mathbf{v}_2$, giving $y = \\frac{1}{2}x$ and $y = -x$ [B1].
(b) Solving $c_1\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + c_2\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 0 \\end{pmatrix}$ (or computing $\\mathbf{P}^{-1}\\begin{pmatrix} 9 \\\\ 0 \\end{pmatrix}$) yields $c_1 = 3$ and $c_2 = 3$, so $\\begin{pmatrix} 9 \\\\ 0 \\end{pmatrix} = 3\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + 3\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ [A1].
Since $\\mathbf{M}^n\\mathbf{v}_i = \\lambda_i^n\\mathbf{v}_i$ (equivalently $\\mathbf{P}\\mathbf{D}^n\\mathbf{P}^{-1}\\mathbf{v}_0$):
$\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix} = 3(1)^n\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + 3\\left(\\frac{2}{5}\\right)^n\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ [M1]
$\\implies x_n = 6 + 3\\left(\\frac{2}{5}\\right)^n$ and $y_n = 3 - 3\\left(\\frac{2}{5}\\right)^n$ [A1].
**ECF:** Award A1, M1, A1 FT for decomposing $\\begin{pmatrix} 9 \\\\ 0 \\end{pmatrix}$ and computing $\\mathbf{M}^n\\mathbf{v}_0$ accurately using the student's eigenvalues and eigenvectors from (a).
(c) Writing $\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 3 \\end{pmatrix} + 3\\left(\\frac{2}{5}\\right)^n\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$, the equilibrium $(6, 3)$ lies on the invariant line $y = \\frac{1}{2}x$ (fixed since $\\lambda_1 = 1$), while the displacement from $(6, 3)$ lies parallel to the second invariant line $y = -x$ (keeping $x_n + y_n = 9$ constant) and contracts by a factor of $\\frac{2}{5}$ each year [B1].
For $x_n - 6 < 0.01$: $3(0.4)^n < 0.01 \\iff (0.4)^n < \\frac{1}{300} \\iff n > \\frac{\\ln(1/300)}{\\ln(0.4)} \\approx 6.225$, so the least positive integer is $n = 7$ [A1].
**ECF:** Award B1 FT for a consistent geometric explanation using the student's invariant lines from (a) and closed form from (b); award A1 FT for solving $x_n - 6 < 0.01$ accurately from their $x_n$ in (b) (provided $x_n \\to 6$).`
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
        num: 8, marks: 9, topic: 'Arc Length, Simpson’s Rule & Geometric Chord Bounds',
        prompt: `Consider the arc $C$ of the curve $y = \\sin x$ for $0 \\le x \\le \\frac{\\pi}{2}$, with exact arc length $L$.
(a) [2m] Write down a definite integral representing $L$.
(b) [3m] Use Simpson's Rule with $4$ strips of equal width to estimate $L$, giving intermediate integrand values to $5$ decimal places and your final estimate to $4$ decimal places.
(c) Establish two-sided exact bounds for $L$ without evaluating the integral directly:
(i) [2m] Using the straight chord joining $(0, 0)$ and $\\left(\\frac{\\pi}{2}, 1\\right)$, show that $L > \\frac{\\sqrt{\\pi^2 + 4}}{2}$, explaining geometrically why the inequality is strict.
(ii) [2m] Prove that $\\sqrt{1 + u} \\le 1 + \\frac{1}{2}u$ for all $u \\ge 0$ (with strict inequality for $u > 0$), deduce that $L < \\frac{5\\pi}{8}$, and verify that your estimate in (b) lies strictly between these two bounds.`,
        solution: `(a) $\\frac{dy}{dx} = \\cos x$ [B1], so $L = \\int_0^{\\pi/2} \\sqrt{1 + \\cos^2 x}\\,dx$ [A1].
(b) With $n = 4$ strips, $h = \\frac{\\pi/2 - 0}{4} = \\frac{\\pi}{8}$. Let $g(x) = \\sqrt{1 + \\cos^2 x}$:
$g(0) = \\sqrt{2} \\approx 1.41421$, $g\\left(\\frac{\\pi}{8}\\right) \\approx 1.36145$, $g\\left(\\frac{\\pi}{4}\\right) = \\sqrt{1.5} \\approx 1.22474$, $g\\left(\\frac{3\\pi}{8}\\right) \\approx 1.07072$, $g\\left(\\frac{\\pi}{2}\\right) = 1.00000$ [M1].
Simpson's Rule: $L \\approx \\frac{\\pi/8}{3}\\Big[g(0) + 4g\\left(\\frac{\\pi}{8}\\right) + 2g\\left(\\frac{\\pi}{4}\\right) + 4g\\left(\\frac{3\\pi}{8}\\right) + g\\left(\\frac{\\pi}{2}\\right)\\Big]$ [M1]
$= \\frac{\\pi}{24}(14.59177) \\approx 1.9101$ (4 d.p.) [A1].
**ECF:** Allow M1, M1, A1 FT for applying Simpson's Rule accurately with $h = \\frac{\\pi}{8}$ to the student's arc-length integrand from (a) (provided it is of the form $\\sqrt{1 + [y'(x)]^2}$).
(c)(i) The Euclidean length of the straight chord joining $(0, 0)$ and $\\left(\\frac{\\pi}{2}, 1\\right)$ is $\\sqrt{\\left(\\frac{\\pi}{2}\\right)^2 + 1^2} = \\frac{\\sqrt{\\pi^2 + 4}}{2}$ [A1].
Since the straight line segment is the shortest path between two points and $y = \\sin x$ is strictly concave ($y'' = -\\sin x < 0$) rather than collinear on $\\left(0, \\frac{\\pi}{2}\\right)$, the arc length strictly exceeds the chord length: $L > \\frac{\\sqrt{\\pi^2 + 4}}{2}$ [B1].
**ECF:** Independent of (a)–(b).
(c)(ii) For $u \\ge 0$, $\\left(1 + \\frac{1}{2}u\\right)^2 = 1 + u + \\frac{1}{4}u^2 \\ge 1 + u$ (strictly greater for $u > 0$); taking positive square roots gives $\\sqrt{1 + u} \\le 1 + \\frac{1}{2}u$ [M1].
Setting $u = \\cos^2 x > 0$ on $\\left[0, \\frac{\\pi}{2}\\right)$: $L = \\int_0^{\\pi/2}\\sqrt{1 + \\cos^2 x}\\,dx < \\int_0^{\\pi/2}\\left(1 + \\frac{1}{2}\\cos^2 x\\right)dx = \\int_0^{\\pi/2}\\left(\\frac{5}{4} + \\frac{1}{4}\\cos 2x\\right)dx = \\frac{5\\pi}{8}$ [A1].
Numerically, $\\frac{\\sqrt{\\pi^2 + 4}}{2} \\approx 1.8621 < 1.9101 < 1.9635 \\approx \\frac{5\\pi}{8}$, confirming the Simpson's Rule estimate lies strictly between the bounds.
**ECF:** Independent of (b)–(c)(i); if the student's Simpson estimate in (b) had a minor slip, still award full marks in (c)(ii) for proving the inequality and comparing their estimate against $1.8621$ and $1.9635$.`
      },
      {
        num: 9, marks: 10, topic: 'Multivariable Calculus & Symmetric Hessian Eigenvalues Synthesis',
        prompt: `A surface $S$ is defined by $z = f(x, y) = x^3 - x^2 - 4xy + 2y^2$ for $(x, y) \\in \\mathbb{R}^2$.
(a) [3m] Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$, and determine the coordinates of both stationary points $O$ and $P$ of $S$.
(b) [3m] For a displacement $\\mathbf{h} = \\begin{pmatrix} h \\\\ k \\end{pmatrix}$ from $O(0, 0)$, express $f(h, k) - f(0, 0)$ in the form $\\frac{1}{2}\\mathbf{h}^\\top \\mathbf{H}_O \\mathbf{h} + h^3$, where $\\mathbf{H}_O$ is a $2 \\times 2$ symmetric matrix. Find the eigenvalues and corresponding orthogonal eigenvectors of $\\mathbf{H}_O$, and use these eigenvector directions to prove that $O(0, 0, 0)$ is a saddle point of $S$.
(c) [4m] Similarly, express $f(2 + h, 2 + k) - f(2, 2)$ in the form $\\frac{1}{2}\\mathbf{h}^\\top \\mathbf{H}_P \\mathbf{h} + h^3$ for a $2 \\times 2$ symmetric matrix $\\mathbf{H}_P$. Find the eigenvalues of $\\mathbf{H}_P$, and by writing $\\mathbf{h}$ in terms of an orthonormal eigenbasis of $\\mathbf{H}_P$, prove that $P(2, 2, -4)$ is a local minimum point of $S$.`,
        solution: `(a) $\\frac{\\partial f}{\\partial x} = 3x^2 - 2x - 4y$ and $\\frac{\\partial f}{\\partial y} = -4x + 4y$ [B1].
Setting both to $0$: $f_y = 0 \\implies y = x$; substituting into $f_x = 0$ gives $3x^2 - 6x = 3x(x - 2) = 0 \\implies x = 0$ or $x = 2$ [M1].
Thus the stationary points are $O(0, 0, 0)$ and $P(2, 2, -4)$ [A1].
(b) $f(h, k) - f(0, 0) = -h^2 - 4hk + 2k^2 + h^3 = \\frac{1}{2}\\mathbf{h}^\\top \\mathbf{H}_O \\mathbf{h} + h^3$ where $\\mathbf{H}_O = \\begin{pmatrix} -2 & -4 \\\\ -4 & 4 \\end{pmatrix}$ [B1].
Characteristic equation: $(-2 - \\lambda)(4 - \\lambda) - 16 = \\lambda^2 - 2\\lambda - 24 = (\\lambda - 6)(\\lambda + 4) = 0 \\implies \\lambda_1 = 6, \\lambda_2 = -4$, with orthogonal eigenvectors $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ and $\\mathbf{v}_2 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ [A1].
Along $\\mathbf{h} = t\\mathbf{v}_1 = (t, -2t)^\\top$: $f(t, -2t) = \\frac{1}{2}(6)(5t^2) + t^3 = 15t^2 + t^3 > 0$ for small $t \\neq 0$ (local minimum along $\\mathbf{v}_1$). Along $\\mathbf{h} = t\\mathbf{v}_2 = (2t, t)^\\top$: $f(2t, t) = \\frac{1}{2}(-4)(5t^2) + 8t^3 = -10t^2 + 8t^3 < 0$ for small $t \\neq 0$ (local maximum along $\\mathbf{v}_2$). Hence $O(0, 0, 0)$ is a saddle point [A1].
**ECF:** Independent of (a) since $O(0, 0)$ is given in (b); if an arithmetic slip occurs in one eigenvector, award B1 for $\\mathbf{H}_O$ and allow FT on the final A1 only if the student's eigenvalues have opposite signs and both directional sign tests are carried out consistently.
(c) Expanding $f(2 + h, 2 + k) - f(2, 2) = (8 + 12h + 6h^2 + h^3) - (4 + 4h + h^2) - (16 + 8h + 8k + 4hk) + (8 + 8k + 2k^2) + 4 = 5h^2 - 4hk + 2k^2 + h^3$ [M1].
Thus $\\mathbf{H}_P = \\begin{pmatrix} 10 & -4 \\\\ -4 & 4 \\end{pmatrix}$ [A1].
Characteristic equation: $(10 - \\lambda)(4 - \\lambda) - 16 = \\lambda^2 - 14\\lambda + 24 = (\\lambda - 12)(\\lambda - 2) = 0 \\implies \\lambda_1 = 12 > 0,\\ \\lambda_2 = 2 > 0$ [A1].
Since $\\mathbf{H}_P$ is symmetric, its unit eigenvectors $\\mathbf{u}_1, \\mathbf{u}_2$ form an orthonormal basis of $\\mathbb{R}^2$. Writing $\\mathbf{h} = c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2$ (with $c_1^2 + c_2^2 = \\|\\mathbf{h}\\|^2$), we have $\\frac{1}{2}\\mathbf{h}^\\top \\mathbf{H}_P \\mathbf{h} = 6c_1^2 + c_2^2 \\ge \\|\\mathbf{h}\\|^2$. Since $|h^3| \\le \\|\\mathbf{h}\\|^3$, for $0 < \\|\\mathbf{h}\\| < 1$ we obtain $f(2 + h, 2 + k) - f(2, 2) \\ge \\|\\mathbf{h}\\|^2(1 - \\|\\mathbf{h}\\|) > 0$, proving $P(2, 2, -4)$ is a strict local minimum [A1].
**ECF:** Independent of (a)–(b) since $P(2, 2, -4)$ is given in (c); if $\\mathbf{H}_P$ had a minor arithmetic slip yet remains symmetric with two positive eigenvalues, award the third A1 FT for its eigenvalues and the final A1 FT for the orthonormal eigenbasis bound $\\frac{1}{2}\\lambda_{\\min}\\|\\mathbf{h}\\|^2 - \\|\\mathbf{h}\\|^3 > 0$.`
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
        num: 2, marks: 10, topic: 'Pure — Conics & Symmetric Linear Transformation Synthesis',
        prompt: `A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ is represented by the symmetric matrix
$$\\mathbf{A} = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}.$$
(a) [3m] Find the eigenvalues $\\lambda_1 > \\lambda_2$ and corresponding unit eigenvectors $\\mathbf{u}_1, \\mathbf{u}_2$ of $\\mathbf{A}$, and verify that $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.
(b) [4m] Let $C$ be the unit circle $x^2 + y^2 = 1$, and let $E$ be the image of $C$ under $T$, where $\\mathbf{X} = \\begin{pmatrix} X \\\\ Y \\end{pmatrix} = \\mathbf{A}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$. Writing $\\mathbf{X} = u\\mathbf{u}_1 + v\\mathbf{u}_2$, show that $E$ is an ellipse with standard equation
$$\\frac{u^2}{36} + v^2 = 1$$
in the rotated $(u, v)$-axes, and find the Cartesian equation of $E$ in terms of $X$ and $Y$.
(c) [3m] Determine the exact eccentricity and the coordinates of the foci of $E$ in the $(X, Y)$-plane, and verify that the area enclosed by $E$ equals $|\\det\\mathbf{A}|$ times the area of $C$.`,
        solution: `(a) Characteristic equation: $(5 - \\lambda)(2 - \\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0 \\implies \\lambda_1 = 6,\\ \\lambda_2 = 1$ [A1].
For $\\lambda_1 = 6$: $\\begin{pmatrix} -1 & 2 \\\\ 2 & -4 \\end{pmatrix}\\mathbf{v}_1 = \\mathbf{0} \\implies \\mathbf{u}_1 = \\frac{1}{\\sqrt{5}}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$. For $\\lambda_2 = 1$: $\\begin{pmatrix} 4 & 2 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v}_2 = \\mathbf{0} \\implies \\mathbf{u}_2 = \\frac{1}{\\sqrt{5}}\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$ [A1].
Dot product: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{5}(2(-1) + 1(2)) = 0$ [B1].
(b) Since $\\{\\mathbf{u}_1, \\mathbf{u}_2\\}$ is an orthonormal basis of $\\mathbb{R}^2$, any point $\\mathbf{x} \\in C$ can be written as $\\mathbf{x} = p\\mathbf{u}_1 + q\\mathbf{u}_2$ with $p^2 + q^2 = \\|\\mathbf{x}\\|^2 = 1$. Then $\\mathbf{X} = \\mathbf{A}\\mathbf{x} = 6p\\mathbf{u}_1 + q\\mathbf{u}_2$, so $u = 6p$ and $v = q$ [M1].
Hence $\\frac{u^2}{36} + v^2 = p^2 + q^2 = 1$, which is an ellipse with semi-major axis $6$ along $\\mathbf{u}_1$ and semi-minor axis $1$ along $\\mathbf{u}_2$ [A1].
Next, $\\mathbf{A}^{-1} = \\frac{1}{6}\\begin{pmatrix} 2 & -2 \\\\ -2 & 5 \\end{pmatrix}$, so $\\mathbf{x} = \\mathbf{A}^{-1}\\mathbf{X} = \\frac{1}{6}\\begin{pmatrix} 2X - 2Y \\\\ -2X + 5Y \\end{pmatrix}$ and $x^2 + y^2 = 1$ gives $(2X - 2Y)^2 + (-2X + 5Y)^2 = 36$ [M1],
which simplifies to $8X^2 - 28XY + 29Y^2 = 36$ [A1].
**ECF:** Award first M1, A1 FT using the student's orthonormal eigenvectors and eigenvalues from (a) (substituting $u = \\mathbf{X}\\cdot\\mathbf{u}_1, v = \\mathbf{X}\\cdot\\mathbf{u}_2$ into $\\frac{u^2}{36} + v^2 = 1$ is equally valid for the second M1, A1).
(c) With $a = 6$ and $b = 1$, the eccentricity is $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{1}{36}} = \\frac{\\sqrt{35}}{6}$ [A1].
The focal distance is $c = \\sqrt{a^2 - b^2} = \\sqrt{35}$, so the foci in the $(X, Y)$-plane lie at $\\pm c\\mathbf{u}_1 = \\pm\\sqrt{35}\\cdot\\frac{1}{\\sqrt{5}}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = (2\\sqrt{7}, \\sqrt{7})$ and $(-2\\sqrt{7}, -\\sqrt{7})$ [A1].
The area enclosed by $E$ is $\\pi ab = 6\\pi$, which matches $|\\det\\mathbf{A}|\\cdot\\text{Area}(C) = |5(2) - 2(2)|\\cdot\\pi(1)^2 = 6\\pi$ [B1].
**ECF:** Independent of (b) since $\\frac{u^2}{36} + v^2 = 1$ is given in (b); award second A1 FT for $\\pm\\sqrt{35}\\,\\mathbf{u}_1$ using the student's unit eigenvector $\\mathbf{u}_1$ from (a).`
      },
      {
        num: 3, marks: 10, topic: 'Pure — Multivariable Tangent Plane, 3D Normal Distance & Conic Level Curves',
        prompt: `A surface $S$ in $\\mathbb{R}^3$ is defined by
$$z = f(x, y) = x^2 + 4y^2 - 4x + 8y + 5, \\qquad (x, y) \\in \\mathbb{R}^2.$$
(a) [3m] Find the unique stationary point $V$ of $S$, and prove that $V$ is a global minimum point of $S$.
(b) [4m] Find a Cartesian equation of the tangent plane $\\Pi$ to $S$ at the point $P(4, 0, 5)$. Hence find the exact shortest distance from $V$ to $\\Pi$, and determine the exact coordinates of the foot of the perpendicular from $V$ to $\\Pi$.
(c) [3m] Describe the family of level curves $f(x, y) = c$ for $c > -3$, proving that all such level curves share the same eccentricity. For the level curve passing through $(4, 0)$, find the exact coordinates of its foci and the Cartesian equation of its tangent line at $(4, 0)$.`,
        solution: `(a) Setting $f_x = 2x - 4 = 0 \\implies x = 2$ and $f_y = 8y + 8 = 0 \\implies y = -1$, with $z = f(2, -1) = 4 + 4 - 8 - 8 + 5 = -3$, gives the unique stationary point $V(2, -1, -3)$ [A1].
Completing the square: $f(x, y) = (x - 2)^2 + 4(y + 1)^2 - 3$ [M1].
Since $(x - 2)^2 \\ge 0$ and $4(y + 1)^2 \\ge 0$ for all $(x, y) \\in \\mathbb{R}^2$, we have $f(x, y) \\ge -3 = f(2, -1)$ everywhere, proving $V(2, -1, -3)$ is a global minimum point of $S$ [A1].
(b) At $P(4, 0, 5)$: $f_x(4, 0) = 4$ and $f_y(4, 0) = 8$, so the tangent plane $\\Pi$ is $z - 5 = 4(x - 4) + 8(y - 0)$, i.e. $4x + 8y - z = 11$ [A1].
Shortest distance from $V(2, -1, -3)$ to $\\Pi$: $d = \\frac{|4(2) + 8(-1) - (-3) - 11|}{\\sqrt{4^2 + 8^2 + (-1)^2}} = \\frac{|-8|}{9} = \\frac{8}{9}$ [A1].
The normal line through $V$ is $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ -1 \\\\ -3 \\end{pmatrix} + t\\begin{pmatrix} 4 \\\\ 8 \\\\ -1 \\end{pmatrix}$; intersecting with $\\Pi$ gives $4(2 + 4t) + 8(-1 + 8t) - (-3 - t) = 11 \\implies 81t = 8 \\implies t = \\frac{8}{81}$ [M1].
Hence the foot of the perpendicular is $F\\left(2 + \\frac{32}{81}, -1 + \\frac{64}{81}, -3 - \\frac{8}{81}\\right) = \\left(\\frac{194}{81}, -\\frac{17}{81}, -\\frac{251}{81}\\right)$ [A1].
**ECF:** Award first A1 independently of (a); award the remaining A1, M1, A1 FT for the shortest distance and foot of the perpendicular using the student's $V$ from (a) and plane $\\Pi$ from (b).
(c) For $c > -3$, $(x - 2)^2 + 4(y + 1)^2 = c + 3 \\iff \\frac{(x - 2)^2}{c + 3} + \\frac{(y + 1)^2}{(c + 3)/4} = 1$, a family of ellipses centred at $(2, -1)$ with semi-axes $a = \\sqrt{c + 3}$ and $b = \\frac{1}{2}\\sqrt{c + 3}$. Their eccentricity is $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$, independent of $c$ [A1].
For the level curve through $(4, 0)$, $c = f(4, 0) = 5$, so $a^2 = 8, b^2 = 2$, focal distance $\\sqrt{a^2 - b^2} = \\sqrt{6}$, and the foci are $(2 + \\sqrt{6}, -1)$ and $(2 - \\sqrt{6}, -1)$ [A1].
Intersecting the tangent plane $\\Pi: 4x + 8y - z = 11$ with the horizontal plane $z = 5$ (or differentiating the ellipse implicitly at $(4, 0)$) gives the tangent line $4x + 8y = 16$, i.e. $x + 2y = 4$ [A1].
**ECF:** Independent of (a)–(b) (the tangent line in the final A1 may be derived either from $\\Pi \\cap \\{z = 5\\}$ or directly from the level curve equation).`
      },
      {
        num: 4, marks: 10, topic: 'Pure — Second-Order Differential Equation & Fixed-Point Iteration Synthesis',
        prompt: `The deviation $y(t)$ of a damped control actuator at time $t \\ge 0$ satisfies the second-order differential equation
$$\\frac{d^2 y}{dt^2} + 2\\frac{dy}{dt} + y = t + 1,$$
subject to the initial conditions $y(0) = 3$ and $y'(0) = -2$.
(a) [5m] Solve the initial value problem to show that $y(t) = t - 1 + (4 + t)e^{-t}$.
(b) [2m] Show that $y(t)$ has a unique stationary point for $t > 0$ at $t = \\alpha \\in (1, 2)$, classify its nature, and show that $\\alpha$ satisfies the fixed-point equation $t = g(t)$ where $g(t) = \\ln(t + 3)$.
(c) [3m] Verify that $|g'(\\alpha)| < 1$ and state whether the iteration $t_{n+1} = g(t_n)$ produces a staircase or cobweb convergence. Starting from $t_0 = 1.5$, compute $t_1, t_2, t_3, t_4$ to $5$ decimal places, and hence state $\\alpha$ and the corresponding minimum value $y(\\alpha)$ correct to $4$ decimal places.`,
        solution: `(a) Auxiliary equation: $m^2 + 2m + 1 = (m + 1)^2 = 0 \\implies m = -1$ (repeated), so $y_c = (A + Bt)e^{-t}$ [B1].
Try particular integral $y_p = ct + d$: then $y_p' = c$, $y_p'' = 0$, giving $2c + ct + d = t + 1 \\implies c = 1$ and $d = -1$, so $y_p = t - 1$ [M1].
General solution: $y(t) = t - 1 + (A + Bt)e^{-t}$, with $y'(t) = 1 + (B - A - Bt)e^{-t}$ [M1].
Using $y(0) = 3 \\implies -1 + A = 3 \\implies A = 4$; using $y'(0) = -2 \\implies 1 + B - 4 = -2 \\implies B = 1$ [M1].
Hence $y(t) = t - 1 + (4 + t)e^{-t}$ [A1].
(b) Differentiating: $y'(t) = 1 - (3 + t)e^{-t}$ and $y''(t) = (2 + t)e^{-t} > 0$ for all $t \\ge 0$ [M1].
Since $y'(1) = 1 - 4e^{-1} \\approx -0.4715 < 0$, $y'(2) = 1 - 5e^{-2} \\approx 0.3233 > 0$, and $y''(t) > 0$ everywhere on $(0, \\infty)$, there is a unique stationary point $\\alpha \\in (1, 2)$ which is a strict local (and global) minimum. Setting $y'(\\alpha) = 0 \\iff e^\\alpha = \\alpha + 3 \\iff \\alpha = \\ln(\\alpha + 3) = g(\\alpha)$ [A1].
**ECF:** Independent of (a) since $y(t) = t - 1 + (4 + t)e^{-t}$ is given in (a).
(c) For all $t \\in (1, 2)$, $g'(t) = \\frac{1}{t + 3} \\in \\left(\\frac{1}{5}, \\frac{1}{4}\\right)$, so $0 < g'(\\alpha) < 1$ (specifically $g'(\\alpha) \\approx 0.2220$); thus $t_{n+1} = g(t_n)$ converges monotonically to $\\alpha$ via a staircase diagram [B1].
Starting from $t_0 = 1.5$: $t_1 = \\ln(4.5) \\approx 1.50408$, $t_2 \\approx 1.50498$, $t_3 \\approx 1.50518$, $t_4 \\approx 1.50523$ [A1].
Hence $\\alpha \\approx 1.5052$ (4 d.p.), and $y(\\alpha) = \\alpha - 1 + (4 + \\alpha)e^{-\\alpha} = \\alpha - 1 + \\frac{4 + \\alpha}{3 + \\alpha} \\approx 1.7272$ (4 d.p.) [A1].
**ECF:** Independent of (b) since $g(t) = \\ln(t + 3)$ and $\\alpha \\in (1, 2)$ are given in (b); if an arithmetic slip occurs in $t_4$, award the final A1 FT for substituting the student's $\\alpha$ accurately into $y(t)$.`
      },
      {
        num: 5, marks: 11, topic: 'Pure — 3D Plane Reflection Matrix, Geometric Eigenvalues & Rank-Nullity',
        prompt: `Let $\\Pi$ be the plane through the origin in $\\mathbb{R}^3$ with Cartesian equation $x - 2y + 2z = 0$, and let $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be the linear transformation representing reflection in $\\Pi$.
(a) [3m] Using a unit normal $\\hat{\\mathbf{n}}$ to $\\Pi$ and the reflection formula $T(\\mathbf{v}) = \\mathbf{v} - 2(\\mathbf{v}\\cdot\\hat{\\mathbf{n}})\\hat{\\mathbf{n}}$, show that the standard matrix representing $T$ is
$$\\mathbf{R} = \\frac{1}{9}\\begin{pmatrix} 7 & 4 & -4 \\\\ 4 & 1 & 8 \\\\ -4 & 8 & 1 \\end{pmatrix}.$$
(b) [4m] Without expanding a characteristic polynomial, use the geometry of reflection in $\\Pi$ to determine all eigenvalues of $\\mathbf{R}$ together with a basis for each eigenspace. Deduce the exact value of $\\det(\\mathbf{R})$ and state $\\mathbf{R}^n$ for any positive integer $n$.
(c) Let $P: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be the linear transformation represented by the matrix $\\mathbf{P} = \\frac{1}{2}(\\mathbf{I} + \\mathbf{R})$.
(i) [2m] Prove that $\\mathbf{P}^2 = \\mathbf{P}$, and describe $P$ geometrically.
(ii) [2m] State a basis for $\\text{im}(P)$ and a basis for $\\ker(P)$, and verify that the Rank-Nullity Theorem holds for $P$.`,
        solution: `(a) A normal to $\\Pi$ is $\\mathbf{n} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$ with $|\\mathbf{n}| = \\sqrt{1 + 4 + 4} = 3$, so $\\hat{\\mathbf{n}} = \\frac{1}{3}\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$ [B1].
In matrix form, $\\mathbf{R} = \\mathbf{I} - 2\\hat{\\mathbf{n}}\\hat{\\mathbf{n}}^\\top = \\mathbf{I} - \\frac{2}{9}\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}\\begin{pmatrix} 1 & -2 & 2 \\end{pmatrix}$ [M1]
$= \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} - \\frac{1}{9}\\begin{pmatrix} 2 & -4 & 4 \\\\ -4 & 8 & -8 \\\\ 4 & -8 & 8 \\end{pmatrix} = \\frac{1}{9}\\begin{pmatrix} 7 & 4 & -4 \\\\ 4 & 1 & 8 \\\\ -4 & 8 & 1 \\end{pmatrix}$ [A1].
(b) Every non-zero vector $\\mathbf{v} \\in \\Pi$ is fixed by reflection ($\\mathbf{R}\\mathbf{v} = \\mathbf{v}$), so $\\lambda = 1$ is an eigenvalue with $2$-dimensional eigenspace $\\Pi$; a basis is $\\left\\{\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}\\right\\}$ (any two linearly independent vectors satisfying $x - 2y + 2z = 0$) [A1].
Every non-zero multiple of $\\mathbf{n}$ is reversed by reflection ($\\mathbf{R}\\mathbf{n} = -\\mathbf{n}$), so $\\lambda = -1$ is an eigenvalue with $1$-dimensional eigenspace spanned by $\\left\\{\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}\\right\\}$ [A1].
Since $\\mathbf{R}$ is diagonalisable over $\\mathbb{R}^3$ with eigenvalues $1, 1, -1$, $\\det(\\mathbf{R}) = (1)(1)(-1) = -1$ (reflecting a $3$D solid preserves volume and reverses orientation) [B1].
Since reflecting twice returns every point to itself ($\\mathbf{R}^2 = \\mathbf{I}$), $\\mathbf{R}^n = \\mathbf{R}$ for odd $n \\ge 1$ and $\\mathbf{R}^n = \\mathbf{I}$ for even $n \\ge 2$ [B1].
**ECF:** Independent of (a) since $\\Pi$ and $\\mathbf{R}$ are given in (a); award each A1 and B1 independently.
(c)(i) Using $\\mathbf{R}^2 = \\mathbf{I}$: $\\mathbf{P}^2 = \\frac{1}{4}(\\mathbf{I} + \\mathbf{R})^2 = \\frac{1}{4}(\\mathbf{I} + 2\\mathbf{R} + \\mathbf{R}^2) = \\frac{1}{4}(2\\mathbf{I} + 2\\mathbf{R}) = \\frac{1}{2}(\\mathbf{I} + \\mathbf{R}) = \\mathbf{P}$ [A1].
Geometrically, $P(\\mathbf{v}) = \\frac{1}{2}(\\mathbf{v} + T(\\mathbf{v}))$ is the midpoint of $\\mathbf{v}$ and its reflection across $\\Pi$, so $P$ is the orthogonal projection onto the plane $\\Pi$ [B1].
**ECF:** Independent of (b); A1 requires using $\\mathbf{R}^2 = \\mathbf{I}$ (or direct matrix squaring), and B1 requires identifying orthogonal projection onto $\\Pi$.
(c)(ii) Since $P(\\mathbf{v}) = \\mathbf{v}$ for all $\\mathbf{v} \\in \\Pi$ and $P(\\mathbf{n}) = \\frac{1}{2}(\\mathbf{n} - \\mathbf{n}) = \\mathbf{0}$, a basis for $\\text{im}(P) = \\Pi$ is $\\left\\{\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}\\right\\}$ and a basis for $\\ker(P)$ is $\\left\\{\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}\\right\\}$ [A1].
Thus $\\text{rank}(P) = \\dim(\\text{im}(P)) = 2$ and $\\text{nullity}(P) = \\dim(\\ker(P)) = 1$, verifying $\\text{rank}(P) + \\text{nullity}(P) = 2 + 1 = 3 = \\dim(\\mathbb{R}^3)$ [B1].
**ECF:** Allow A1 FT for reusing the student's bases for $\\Pi$ and $\\text{span}\\{\\mathbf{n}\\}$ from (b), and B1 independently for stating $2 + 1 = 3 = \\dim(\\mathbb{R}^3)$.`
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
        prompt: `A battery engineer compares the discharge times (in hours) of two battery designs, Design $A$ and Design $B$, using two independent random samples:
- Design $A$: $n_A = 40$, $\\bar{x}_A = 14.6$, $s_A^2 = 2.40$
- Design $B$: $n_B = 50$, $\\bar{x}_B = 13.9$, $s_B^2 = 1.60$

(a) [4m] Carry out an appropriate hypothesis test at the $5\\%$ significance level to determine whether Design $A$ has a strictly greater mean discharge time than Design $B$.
(b) [2m] Construct a $95\\%$ confidence interval for $\\mu_A - \\mu_B$ (to $3$ decimal places), and explain how this interval relates to a two-tailed test of $H_0: \\mu_A = \\mu_B$ at the $5\\%$ significance level.
(c) [2m] State whether it is necessary to assume that individual discharge times follow normal distributions for the test in (a) to be valid, giving a clear reason.
(d) [1m] State one essential assumption about the two samples that is still required for the test and confidence interval to be valid.`,
        solution: `(a) Hypotheses: $H_0: \\mu_A = \\mu_B$ vs $H_1: \\mu_A > \\mu_B$ [B1].
Since $n_A = 40$ and $n_B = 50$ are both large, use a two-sample $z$-test with $\\text{SE} = \\sqrt{\\frac{2.40}{40} + \\frac{1.60}{50}} = \\sqrt{0.06 + 0.032} = \\sqrt{0.092} \\approx 0.3033$ [M1].
Test statistic: $z = \\frac{14.6 - 13.9}{0.303315} \\approx 2.308$, giving one-tailed $p$-value $= P(Z > 2.308) \\approx 0.0105$ (or critical value $z_{0.05} = 1.645$) [A1].
Since $p = 0.0105 < 0.05$ (or $2.308 > 1.645$), reject $H_0$: there is sufficient evidence at the $5\\%$ level that Design $A$ has a strictly greater mean discharge time than Design $B$ [A1].
(b) Using $z_{0.025} = 1.960$, the $95\\%$ CI is $0.7 \\pm 1.960(0.303315) = (0.106, 1.294)$ [A1].
Since $0$ lies outside $(0.106, 1.294)$, a two-tailed test of $H_0: \\mu_A = \\mu_B$ at the $5\\%$ significance level would also reject $H_0$ [B1].
**ECF:** Allow A1 FT for $0.7 \\pm 1.960 \\times \\text{SE}$ using the student's $\\text{SE}$ from (a), and B1 FT for a conclusion consistent with whether $0$ lies inside their interval.
(c) No [B1]. Because both sample sizes $n_A = 40$ and $n_B = 50$ are sufficiently large, by the Central Limit Theorem both $\\bar{X}_A$ and $\\bar{X}_B$ (and hence $\\bar{X}_A - \\bar{X}_B$) are approximately normally distributed regardless of the population distributions, and $s_A^2, s_B^2$ reliably estimate $\\sigma_A^2, \\sigma_B^2$ [B1].
**ECF:** Independent of (a)–(b).
(d) The two samples must be drawn randomly and independently of each other (with observations within each sample also independent) [B1].
**ECF:** Independent of (a)–(c).`
      },
      {
        num: 10, marks: 9, topic: 'Stats — Survival ODE, Continuous Lifetime Model & Fit Assessment',
        prompt: `An aerospace engineer models the operating lifetime $T$ (in thousands of hours) of a satellite gyroscope using its survival function $S(t) = P(T > t)$ for $t \\ge 0$, with $S(0) = 1$. Physical wear causes $S(t)$ to satisfy the differential equation
$$\\frac{dS}{dt} = -\\frac{1}{2}t\\,S \\qquad (t \\ge 0).$$
(a) [3m] Solve the differential equation for $S(t)$, and hence write down the cumulative distribution function $F(t)$, the probability density function $f(t)$, and the exact median lifetime $m$ of $T$.
(b) [6m] The lifetimes of $100$ randomly chosen gyroscopes are recorded and grouped as follows:
| Lifetime $t$ (thousands of hours) | $[0, 1)$ | $[1, 2)$ | $[2, 3)$ | $[3, 4)$ | $[4, \\infty)$ |
| --- | --- | --- | --- | --- | --- |
| Observed gyroscopes | $18$ | $45$ | $29$ | $6$ | $2$ |

Carry out an appropriate test at the $5\\%$ significance level to determine whether the model derived in (a) fits the observed lifetime data, showing clearly any necessary grouping of classes.`,
        solution: `(a) Separating variables: $\\int \\frac{1}{S}\\,dS = \\int -\\frac{1}{2}t\\,dt \\implies \\ln S = -\\frac{t^2}{4} + C$. Since $S(0) = 1$, $C = 0$, giving $S(t) = e^{-t^2/4}$ for $t \\ge 0$ [M1].
Thus $F(t) = 1 - e^{-t^2/4}$ and $f(t) = F'(t) = \\frac{1}{2}t e^{-t^2/4}$ for $t \\ge 0$ (and $0$ for $t < 0$) [A1].
For the median $m$: $S(m) = \\frac{1}{2} \\implies e^{-m^2/4} = \\frac{1}{2} \\implies m = 2\\sqrt{\\ln 2}$ ($\\approx 1.665$ thousand hours) [A1].
(b) Test $H_0$: $T$ follows the model $F(t) = 1 - e^{-t^2/4}$ ($t \\ge 0$) vs $H_1$: $T$ does not follow this model, using a $\\chi^2$ goodness-of-fit test [B1].
Expected frequencies $E_{[a, b)} = 100\\big(S(a) - S(b)\\big)$:
$E_{[0, 1)} = 100(1 - e^{-0.25}) \\approx 22.12$, $E_{[1, 2)} = 100(e^{-0.25} - e^{-1}) \\approx 41.09$, $E_{[2, 3)} = 100(e^{-1} - e^{-2.25}) \\approx 26.25$, $E_{[3, 4)} = 100(e^{-2.25} - e^{-4}) \\approx 8.71$, $E_{[4, \\infty)} = 100e^{-4} \\approx 1.83$ [M1].
Since $E_{[4, \\infty)} = 1.83 < 5$, pool $[3, 4)$ and $[4, \\infty)$ into $[3, \\infty)$ with $O_{[3, \\infty)} = 8$ and $E_{[3, \\infty)} = 100e^{-2.25} \\approx 10.54 \\ge 5$ [B1].
Test statistic: $\\chi^2_{\\text{calc}} = \\frac{(18 - 22.12)^2}{22.12} + \\frac{(45 - 41.09)^2}{41.09} + \\frac{(29 - 26.25)^2}{26.25} + \\frac{(8 - 10.54)^2}{10.54}$ [M1]
$= 0.767 + 0.372 + 0.289 + 0.612 \\approx 2.040$ [A1].
With $4$ combined classes and $0$ estimated parameters, $\\nu = 4 - 1 = 3$ and $\\chi^2_{3, 0.05} = 7.815$. Since $2.040 < 7.815$, do not reject $H_0$: there is insufficient evidence at the $5\\%$ level against the lifetime model [A1].
**ECF:** Allow M1, B1, M1, A1, A1 FT for computing $E_i = 100(S(a_i) - S(b_i))$ using the student's valid survival function $S(t)$ from (a) (with $S(0) = 1$, $S(\\infty) = 0$), pooling any class with $E_i < 5$, and testing against $\\chi^2_{k-1, 0.05}$.`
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
        num: 2, marks: 12, topic: 'Modular Arithmetic, Combinatorial Bijections & Pigeonhole Principle',
        prompt: `Let $p$ be an odd prime, and let $S = \\{1, 2, \\dots, p\\}$.
(a) [3m] Prove that $p$ divides $\\binom{p}{k}$ for every integer $k$ with $1 \\le k \\le p - 1$, and deduce that $2^p \\equiv 2 \\pmod{p}$.
(b) [5m] For each $k \\in \\{1, 2, \\dots, p - 1\\}$ and $r \\in \\{0, 1, \\dots, p - 1\\}$, let $N_{k, r}$ denote the number of $k$-element subsets of $S$ whose elements have sum congruent to $r \\pmod{p}$. Prove that
$$N_{k, 0} = N_{k, 1} = \\dots = N_{k, p-1} = \\frac{1}{p}\\binom{p}{k}.$$
Hence find exact expressions in terms of $p$ for $N_0$ and $N_r$ ($1 \\le r \\le p - 1$), where $N_r$ is the total number of subsets of $S$ (including the empty set, whose sum is $0$) with element sum congruent to $r \\pmod{p}$.
(c) [4m] Let $B \\subseteq S$ be any subset with $|B| = \\frac{p + 1}{2}$. Prove that for every integer $c$, there exist $x, y \\in B$ (not necessarily distinct) such that $x + y \\equiv c \\pmod{p}$. Show that $\\frac{p + 1}{2}$ cannot be reduced to $\\frac{p - 1}{2}$ by exhibiting a counterexample valid for every odd prime $p$.`,
        solution: `(a) Write $k\\binom{p}{k} = p\\binom{p - 1}{k - 1}$ [M1].
Since $p$ is prime and $1 \\le k \\le p - 1$, $\\gcd(p, k) = 1$, so by Euclid's lemma $p \\mid \\binom{p}{k}$ [A1].
Expanding $2^p = (1 + 1)^p = 2 + \\sum_{k=1}^{p-1}\\binom{p}{k} \\equiv 2 \\pmod{p}$ [A1].
(b) For a fixed $k \\in \\{1, \\dots, p - 1\\}$, define the cyclic shift map $f$ on $k$-element subsets $A \\subseteq S$ by replacing each $a \\in A$ with its unique representative in $S$ congruent to $a + 1 \\pmod{p}$ [M1].
Then $f$ is a bijection on the set of $k$-element subsets of $S$, and $\\sum_{x \\in f(A)} x \\equiv \\left(\\sum_{x \\in A} x\\right) + k \\pmod{p}$ [M1].
Thus $N_{k, r} = N_{k, (r+k)\\bmod p}$ for every $r$. Since $\\gcd(k, p) = 1$, repeatedly adding $k$ modulo $p$ visits all $p$ residue classes, so $N_{k, 0} = N_{k, 1} = \\dots = N_{k, p-1}$. Since $\\sum_{r=0}^{p-1} N_{k, r} = \\binom{p}{k}$, we obtain $N_{k, r} = \\frac{1}{p}\\binom{p}{k}$ [A1].
Now include $k = 0$ ($\\emptyset$, sum $0 \\equiv 0 \\pmod{p}$) and $k = p$ ($S$, sum $\\frac{p(p+1)}{2} \\equiv 0 \\pmod{p}$ since $p$ is odd) [M1]:
for $1 \\le r \\le p - 1$, $N_r = \\sum_{k=1}^{p-1}\\frac{1}{p}\\binom{p}{k} = \\frac{2^p - 2}{p}$; and for $r = 0$, $N_0 = 2 + \\frac{2^p - 2}{p} = \\frac{2^p + 2p - 2}{p}$ [A1].
**ECF:** Independent of proving (a) since $p \\mid \\binom{p}{k}$ and $2^p \\equiv 2 \\pmod{p}$ are stated in (a); similarly, the final M1, A1 for $N_0$ and $N_r$ can be earned using the given formula $N_{k, r} = \\frac{1}{p}\\binom{p}{k}$.
(c) Fix any integer $c$, and consider the two sets of residues modulo $p$: $U = \\{x \\bmod p : x \\in B\\}$ and $V = \\{(c - y) \\bmod p : y \\in B\\}$ [M1].
Since the elements of $B \\subseteq S$ are distinct modulo $p$ and $y \\mapsto c - y \\pmod{p}$ is a bijection on $\\mathbb{Z}_p$, we have $|U| = |V| = \\frac{p + 1}{2}$, so $|U| + |V| = p + 1 > p = |\\mathbb{Z}_p|$ [M1].
By the Pigeonhole Principle, $U \\cap V \\neq \\emptyset$, so there exist $x, y \\in B$ with $x \\equiv c - y \\pmod{p}$, i.e. $x + y \\equiv c \\pmod{p}$ [A1].
Counterexample for $|B| = \\frac{p - 1}{2}$: take $B = \\left\\{1, 2, \\dots, \\frac{p - 1}{2}\\right\\}$ and $c = 0$ (or $c = p$). For all $x, y \\in B$, $2 \\le x + y \\le p - 1$, so $x + y \\not\\equiv 0 \\pmod{p}$ [B1].
**ECF:** Independent of (a)–(b); the final B1 counterexample is independent of the Pigeonhole proof.`
      },
      {
        num: 3, marks: 13, topic: 'Improper Integrals, Reduction Formula & Cauchy-Schwarz / AM-GM Bounds',
        prompt: `For each integer $n \\ge 1$, define the improper integral
$$I_n = \\int_0^{\\infty} \\frac{1}{(1 + x^2)^n}\\,dx.$$
(a) [4m] Justify why $I_n$ converges for all integers $n \\ge 1$, evaluate $I_1$, and prove the reduction formula
$$I_{n+1} = \\frac{2n - 1}{2n}\\,I_n \\qquad (n \\ge 1).$$
(b) [5m] Let $J_n = \\int_0^{\\infty} \\frac{x}{(1 + x^2)^{n+1}}\\,dx$. Evaluate $J_n$ directly, and prove that for all integers $n \\ge 2$,
$$\\sqrt{\\frac{n + 1}{n(2n - 1)}} < I_n < \\frac{\\pi}{2\\sqrt{n}}.$$
(c) [4m] Prove that $I_{n+1} = \\frac{\\pi}{2 \\cdot 4^n}\\binom{2n}{n}$ for all integers $n \\ge 1$. Deduce that
$$\\frac{2 \\cdot 4^n}{\\pi}\\sqrt{\\frac{n + 2}{(n + 1)(2n + 1)}} < \\binom{2n}{n} < \\frac{4^n}{\\sqrt{n + 1}}$$
for all $n \\ge 1$, and hence find $\\lim_{n \\to \\infty} \\binom{2n}{n}^{1/n}$.`,
        solution: `(a) For all $x \\ge 0$ and $n \\ge 1$, $0 < \\frac{1}{(1 + x^2)^n} \\le \\frac{1}{1 + x^2}$, and $I_1 = \\lim_{R \\to \\infty}\\big[\\tan^{-1} x\\big]_0^R = \\frac{\\pi}{2}$ is finite; hence $I_n$ converges by the Comparison Test [B1] and $I_1 = \\frac{\\pi}{2}$ [A1].
Integrating $I_n$ by parts with $u = (1 + x^2)^{-n}$ and $dv = dx$:
$I_n = \\lim_{R \\to \\infty}\\left[\\frac{x}{(1 + x^2)^n}\\right]_0^R + 2n\\int_0^{\\infty}\\frac{x^2}{(1 + x^2)^{n+1}}\\,dx = 0 + 2n\\int_0^{\\infty}\\frac{(1 + x^2) - 1}{(1 + x^2)^{n+1}}\\,dx$ [M1]
$= 2n(I_n - I_{n+1}) \\implies 2nI_{n+1} = (2n - 1)I_n \\implies I_{n+1} = \\frac{2n - 1}{2n}\\,I_n$ [A1].
(b) First evaluate $J_n = \\int_0^{\\infty}\\frac{x}{(1 + x^2)^{n+1}}\\,dx = \\left[-\\frac{1}{2n(1 + x^2)^n}\\right]_0^{\\infty} = \\frac{1}{2n}$ [M1].
Applying the Cauchy-Schwarz inequality for integrals to $J_n = \\int_0^{\\infty} \\frac{1}{(1 + x^2)^{n/2}} \\cdot \\frac{x}{(1 + x^2)^{(n+2)/2}}\\,dx$ (strict since the two factors are not proportional):
$J_n^2 < \\left(\\int_0^{\\infty}\\frac{dx}{(1 + x^2)^n}\\right)\\left(\\int_0^{\\infty}\\frac{x^2\\,dx}{(1 + x^2)^{n+2}}\\right) = I_n(I_{n+1} - I_{n+2})$ [M1].
Using the reduction formula, $I_{n+1} - I_{n+2} = \\frac{1}{2(n + 1)}I_{n+1} = \\frac{2n - 1}{4n(n + 1)}I_n$, so $\\frac{1}{4n^2} < I_n^2 \\cdot \\frac{2n - 1}{4n(n + 1)} \\implies I_n > \\sqrt{\\frac{n + 1}{n(2n - 1)}}$ [A1].
For the upper bound ($n \\ge 2$, $x > 0$), applying AM-GM to $n - 1$ copies of $1$ and one copy of $1 + nx^2$ (or the Binomial Theorem) gives $1 + x^2 = \\frac{(n - 1)\\cdot 1 + (1 + nx^2)}{n} > (1 + nx^2)^{1/n}$, so $(1 + x^2)^n > 1 + nx^2$ [M1].
Therefore $I_n < \\int_0^{\\infty}\\frac{dx}{1 + nx^2} = \\frac{1}{\\sqrt{n}}\\lim_{R \\to \\infty}\\big[\\tan^{-1}(\\sqrt{n}\\,x)\\big]_0^R = \\frac{\\pi}{2\\sqrt{n}}$ [A1].
**ECF:** Independent of proving (a) since the reduction formula is given in (a); the lower-bound proof (first M1, M1, A1) and upper-bound proof (last M1, A1) are independent of each other.
(c) Iterating the reduction formula (or by mathematical induction):
$I_{n+1} = \\frac{(2n - 1)(2n - 3)\\cdots 1}{(2n)(2n - 2)\\cdots 2}\\cdot\\frac{\\pi}{2} = \\frac{(2n)!}{\\big(2^n n!\\big)^2}\\cdot\\frac{\\pi}{2}$ [M1] $= \\frac{\\pi}{2\\cdot 4^n}\\binom{2n}{n}$ [A1].
Applying the inequalities in (b) with $n$ replaced by $n + 1 \\ge 2$ and multiplying through by $\\frac{2\\cdot 4^n}{\\pi}$ yields
$\\frac{2\\cdot 4^n}{\\pi}\\sqrt{\\frac{n + 2}{(n + 1)(2n + 1)}} < \\binom{2n}{n} < \\frac{4^n}{\\sqrt{n + 1}}$ [A1].
Taking $n$-th roots gives $4\\left(\\frac{2}{\\pi}\\sqrt{\\frac{n + 2}{(n + 1)(2n + 1)}}\\right)^{1/n} < \\binom{2n}{n}^{1/n} < 4\\,(n + 1)^{-1/(2n)}$. Since $c^{1/n} \\to 1$ and $n^{1/n} \\to 1$ as $n \\to \\infty$, both outer expressions converge to $4$, so $\\lim_{n \\to \\infty}\\binom{2n}{n}^{1/n} = 4$ by the Squeeze Theorem [A1].
**ECF:** Independent of proving (a)–(b) since the reduction formula and inequalities are stated in (a) and (b); the Squeeze Theorem limit (last A1) may use the stated bounds on $\\binom{2n}{n}$ even if an earlier derivation was incomplete.`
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
