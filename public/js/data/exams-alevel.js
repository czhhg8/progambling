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
    title: 'H2 Mathematics — Pure (40m) + Prob & Stats (60m) (16 Qs · 100m)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 6, topic: 'Pure: Connected Rates',
        prompt: `An inverted cone of height $12\\text{ cm}$ and base radius $4\\text{ cm}$ is filled with water at $6\\text{ cm}^3/\\text{s}$.\n(a) [3m] Find the exact rate of rise of the water level $h$ when $h = 6\\text{ cm}$.\n(b) [3m] Find the exact rate of increase of the wetted curved surface area when $h = 6\\text{ cm}$.`,
        solution: `(a) $r = h/3 \\implies V = \\frac{\\pi}{27}h^3 \\implies \\frac{dh}{dt} = \\frac{6}{\\frac{\\pi}{9}(36)} = \\frac{3}{2\\pi}\\text{ cm/s}$.\n(b) $S = \\pi r \\sqrt{r^2+h^2} = \\frac{\\pi\\sqrt{10}}{9}h^2 \\implies \\frac{dS}{dt} = \\frac{2\\pi\\sqrt{10}}{9}(6)\\left(\\frac{3}{2\\pi}\\right) = 2\\sqrt{10}\\text{ cm}^2/\\text{s}$.`
      },
      {
        num: 2, marks: 6, topic: 'Pure: Integration by Substitution',
        prompt: `(a) [4m] Using the substitution $x = 2\\sin\\theta$, evaluate $\\int_0^{\\sqrt{3}} \\frac{x^2}{\\sqrt{4 - x^2}}\\,dx$ exactly.\n(b) [2m] Deduce the exact value of $\\int_0^{\\sqrt{3}} \\sqrt{4 - x^2}\\,dx$.`,
        solution: `(a) $\\int_0^{\\pi/3} 4\\sin^2\\theta\\,d\\theta = \\int_0^{\\pi/3} (2 - 2\\cos 2\\theta)\\,d\\theta = \\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}$.\n(b) $\\int_0^{\\sqrt{3}} \\frac{4 - x^2}{\\sqrt{4 - x^2}}\\,dx = 4\\left[\\sin^{-1}\\frac{x}{2}\\right]_0^{\\sqrt{3}} - \\left(\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{2\\pi}{3} + \\frac{\\sqrt{3}}{2}$.`
      },
      {
        num: 3, marks: 5, topic: 'Pure: Vectors Ratio & Area',
        prompt: `Triangle $OAB$ has $\\overrightarrow{OA} = \\mathbf{a}$, $\\overrightarrow{OB} = \\mathbf{b}$, $|\\mathbf{a}| = 4$, $|\\mathbf{b}| = 5$, and $\\angle AOB = 60^\\circ$. Point $M$ divides $AB$ in the ratio $1:3$.\n(a) [3m] Find the exact value of $|\\overrightarrow{OM}|$.\n(b) [2m] Find the exact area of $\\triangle OAM$.`,
        solution: `(a) $\\overrightarrow{OM} = \\frac{3}{4}\\mathbf{a} + \\frac{1}{4}\\mathbf{b}$; $|\\overrightarrow{OM}|^2 = 9 + \\frac{25}{16} + \\frac{3}{8}(10) = \\frac{229}{16} \\implies |\\overrightarrow{OM}| = \\frac{\\sqrt{229}}{4}$.\n(b) Area $\\triangle OAM = \\frac{1}{4}\\left(\\frac{1}{2}\\cdot 4\\cdot 5\\sin 60^\\circ\\right) = \\frac{5\\sqrt{3}}{4}$.`
      },
      {
        num: 4, marks: 5, topic: 'Pure: Complex Geometry',
        prompt: `Given $w = 1 + i\\sqrt{3}$,\n(a) [2m] compute $w^3$ in Cartesian form and deduce $w^{12}$.\n(b) [3m] On an Argand diagram, points $A$ and $B$ represent $w$ and $w^2$ respectively. Find the exact lengths $|w|$, $|w^2|$, and $|w^2 - w|$, and hence classify $\\triangle OAB$.`,
        solution: `(a) $w^3 = -8 \\implies w^{12} = (-8)^4 = 4096$.\n(b) $|w|=2, |w^2|=4, |w^2-w|=|w||w-1|=2\\sqrt{3}$. Since $2^2 + (2\\sqrt{3})^2 = 4^2$, $\\triangle OAB$ is right-angled at $A$.`
      },
      {
        num: 5, marks: 6, topic: 'Pure: Systems of Linear Equations',
        prompt: `A bakery sells three gift boxes containing macarons, tarts, and brownies. Box A ($4$ macarons, $2$ tarts, $1$ brownie) costs $\\$23$; Box B ($2$ macarons, $3$ tarts, $2$ brownies) costs $\\$24$; Box C ($6$ macarons, $1$ tart, $3$ brownies) costs $\\$31$.\n(a) [2m] Form a system of linear equations and find the unit price of each item.\n(b) [2m] A Deluxe Box containing $k$ macarons, $2$ tarts, and $k - 1$ brownies costs $\\$35$. Find $k$.\n(c) [2m] If macaron prices rise by $10\\%$ while brownie prices fall by $10\\%$, find the new cost of Box C.`,
        solution: `(a) Solving $4m+2t+b=23$, $2m+3t+2b=24$, $6m+t+3b=31$ gives $m = \\$3, t = \\$4, b = \\$3$.\n(b) $3k + 8 + 3(k-1) = 35 \\implies 6k = 30 \\implies k = 5$.\n(c) New cost $= 6(3.30) + 4.00 + 3(2.70) = \\$31.90$.`
      },
      {
        num: 6, marks: 6, topic: 'Pure: AP & GP Combined',
        prompt: `The $1\\text{st}$, $4\\text{th}$, and $10\\text{th}$ terms of a non-constant arithmetic progression (with common difference $d \\neq 0$) form the first three consecutive terms of a geometric progression.\n(a) [3m] Show that the common ratio of the geometric progression is $2$, and express $d$ in terms of the first term $a$.\n(b) [3m] Given that the sum of the first $20$ terms of the arithmetic progression is $500$, find $a$ and the sum of the first $10$ terms of the geometric progression.`,
        solution: `(a) $(a+3d)^2 = a(a+9d) \\implies 9d^2 = 3ad \\implies d = a/3$ ($d \\neq 0$), so $r = \\frac{a+3d}{a} = 2$.\n(b) $10(2a + 19\\cdot\\frac{a}{3}) = 500 \\implies \\frac{250}{3}a = 500 \\implies a = 6$. GP sum $= 6(2^{10} - 1) = 6138$.`
      },
      {
        num: 7, marks: 6, topic: 'Pure: Differential Equations',
        prompt: `Consider the differential equation $(1 + x^2)\\frac{dy}{dx} = 2xy + 2x$, with $y = 2$ when $x = 0$.\n(a) [4m] Solve the differential equation, expressing $y$ explicitly in terms of $x$.\n(b) [2m] Sketch the solution curve for $x \\in \\mathbb{R}$, stating the coordinates of its turning point.`,
        solution: `(a) $\\int \\frac{dy}{y+1} = \\int \\frac{2x}{1+x^2}\\,dx \\implies y + 1 = A(1 + x^2)$. At $(0, 2)$, $A = 3 \\implies y = 3x^2 + 2$.\n(b) Upward-opening parabola with minimum turning point at $(0, 2)$.`
      },
      {
        num: 8, marks: 6, topic: 'Stats: P&C with Restrictions',
        prompt: `Five-letter codewords are formed from the letters of \`PROBABILITY\`.\n(a) [3m] Find the number of codewords containing exactly two \`B\`s and at most one \`I\`.\n(b) [1m] Deduce the number of codewords containing either exactly two \`B\`s or exactly two \`I\`s, but not both.\n(c) [2m] Find the number of codewords in which all 5 letters are distinct.`,
        solution: `(a) Letters: B(2), I(2), and 7 singles. Choose 3 from 8 distinct types (7 singles + I) and permute: $\\binom{8}{3}\\frac{5!}{2!} = 3360$.\n(b) By symmetry, $2 \\times 3360 = 6720$.\n(c) Choose 5 from 9 distinct letter types and permute: $\\binom{9}{5}5! = 15120$.`
      },
      {
        num: 9, marks: 6, topic: 'Stats: Conditional Probability',
        prompt: `Events $A$ and $B$ satisfy $P(A) = 0.4$, $P(B \\mid A) = 0.3$, and $P(B \\mid A') = 0.2$.\n(a) [2m] Find $P(B)$.\n(b) [2m] Find $P(A \\mid B)$.\n(c) [1m] State, with justification, whether $A$ and $B$ are independent.\n(d) [1m] Find $P(A \\cup B)$.`,
        solution: `(a) $P(B) = 0.4(0.3) + 0.6(0.2) = 0.24$.\n(b) $P(A \\mid B) = 0.12/0.24 = 0.5$.\n(c) Since $P(A \\mid B) = 0.5 \\neq 0.4 = P(A)$, $A$ and $B$ are NOT independent.\n(d) $P(A \\cup B) = 0.4 + 0.24 - 0.12 = 0.52$.`
      },
      {
        num: 10, marks: 6, topic: 'Stats: Binomial Distribution',
        prompt: `In a large production batch of microchips, $8\\%$ are defective. A box contains $25$ randomly selected chips.\n(a) [2m] Find the probability that a box contains at least $3$ defective chips.\n(b) [3m] Find the smallest number of boxes $k$ such that the probability of at least one box having $3$ or more defective chips exceeds $0.95$.\n(c) [1m] State one assumption required for the probability model in (a) to be valid.`,
        solution: `(a) $X \\sim B(25, 0.08) \\implies P(X \\ge 3) = 1 - P(X \\le 2) \\approx 0.3232$.\n(b) $1 - (1 - 0.3232)^k > 0.95 \\implies k > 7.67 \\implies k = 8$.\n(c) Each chip is defective independently of all other chips (with constant probability $0.08$).`
      },
      {
        num: 11, marks: 7, topic: 'Stats: Discrete Random Variables',
        prompt: `A discrete random variable $X$ takes values $1, 2, 3, 4$ with $P(X = x) = \\frac{kx}{10}$ for $x = 1, 2, 3$ and $P(X = 4) = 0.4$.\n(a) [2m] Find the exact value of $k$.\n(b) [3m] Compute $\\mathbb{E}(X)$ and $\\text{Var}(X)$ exactly.\n(c) [2m] Deduce $\\mathbb{E}(2X - 5)$ and $\\text{Var}(2X - 5)$.`,
        solution: `(a) $0.6k + 0.4 = 1 \\implies k = 1$.\n(b) $\\mathbb{E}(X) = 1(0.1)+2(0.2)+3(0.3)+4(0.4) = 3$; $\\mathbb{E}(X^2) = 1(0.1)+4(0.2)+9(0.3)+16(0.4) = 10 \\implies \\text{Var}(X) = 10 - 9 = 1$.\n(c) $\\mathbb{E}(2X-5) = 1$; $\\text{Var}(2X-5) = 4\\text{Var}(X) = 4$.`
      },
      {
        num: 12, marks: 6, topic: 'Stats: Normal Distribution',
        prompt: `Exam scores follow $X \\sim N(\\mu, \\sigma^2)$ with $P(X > 80) = 0.10$ and $P(X < 50) = 0.25$.\n(a) [4m] Find $\\mu$ and $\\sigma$ to 2 decimal places.\n(b) [2m] Find $P(|X - \\mu| < 10)$.`,
        solution: `(a) $80 - \\mu = 1.2816\\sigma$, $50 - \\mu = -0.6745\\sigma \\implies \\sigma \\approx 15.34, \\mu \\approx 60.34$.\n(b) $P(|Z| < 10/15.34) \\approx 0.486$.`
      },
      {
        num: 13, marks: 7, topic: 'Stats: Hypothesis Testing (Known Variance)',
        prompt: `Coffee cups filled by a machine have volume $X \\sim N(\\mu, 6^2)\\text{ ml}$, claimed to have mean $\\mu = 250\\text{ ml}$. A random sample of $n = 16$ cups gives $\\bar{x} = 247.2\\text{ ml}$.\n(a) [4m] Carry out a 2-tail test of the claim at the $5\\%$ significance level.\n(b) [2m] Find the range of values of $\\bar{x}$ that would lead to rejecting $H_0$.\n(c) [1m] State what is meant by the "$5\\%$ significance level" in this context.`,
        solution: `(a) $H_0: \\mu = 250$, $H_1: \\mu \\neq 250$; $z = \\frac{247.2 - 250}{6/4} = -1.867$, $|z| < 1.96$ ($p = 0.0620 > 0.05$) $\\implies$ do not reject $H_0$.\n(b) Reject iff $\\bar{x} \\le 247.06$ or $\\bar{x} \\ge 252.94$.\n(c) There is a $0.05$ probability of wrongly rejecting the true mean of $250\\text{ ml}$.`
      },
      {
        num: 14, marks: 7, topic: 'Stats: Hypothesis Testing (Large Sample)',
        prompt: `A battery manufacturer claims the mean lifespan of a new cell is at least $500\\text{ hours}$. A consumer group tests a random sample of $n = 64$ cells and obtains $\\sum x = 31\\,680$ and $\\sum (x - \\bar{x})^2 = 25\\,200$.\n(a) [2m] Calculate unbiased estimates of the population mean and variance.\n(b) [4m] Test the manufacturer's claim at the $5\\%$ significance level.\n(c) [1m] State why no assumption about the population distribution of lifespans is needed for the test in (b).`,
        solution: `(a) $\\bar{x} = 495$, $s^2 = \\frac{25200}{63} = 400$ ($s = 20$).\n(b) $H_0: \\mu = 500$, $H_1: \\mu < 500$; $z = \\frac{495 - 500}{20/8} = -2.00$, $p = 0.0228 < 0.05 \\implies$ reject $H_0$; sufficient evidence that mean lifespan is below $500\\text{ hours}$.\n(c) Since $n = 64$ is large, $\\bar{X}$ is approximately Normal by the Central Limit Theorem.`
      },
      {
        num: 15, marks: 5, topic: 'Stats: Correlation & Linearisation',
        prompt: `Bivariate data $(x, y)$ is suspected to follow $y = a e^{bx}$ rather than a linear model $y = c + dx$.\n(a) [2m] Explain how to linearise $y = a e^{bx}$.\n(b) [2m] Explain how comparing $|r|$ of $(x, \\ln y)$ against $(x, y)$ assesses which model fits better.\n(c) [1m] Explain why predicting $y$ far outside the observed $x$-range is unreliable.`,
        solution: `(a) Take natural logs to obtain $\\ln y = \\ln a + bx$, which is linear in $x$ and $\\ln y$.\n(b) The model whose linearised variables have $|r|$ closer to $1$ exhibits a stronger linear fit to the data.\n(c) Extrapolation assumes the exponential relationship continues unchanged beyond the observed data range, which may not hold.`
      },
      {
        num: 16, marks: 10, topic: 'Stats: Real-World Application (Sampling + Linear Combos)',
        prompt: `A drone delivers packages whose individual weights follow $W \\sim N(1.8, 0.25^2)\\text{ kg}$. The drone's maximum payload is $10\\text{ kg}$.\n(a) [3m] Find the probability that $5$ independent packages exceed $10\\text{ kg}$.\n(b) [3m] A random sample of $36$ deliveries has sample mean $\\bar{W}$. Find $P(1.75 < \\bar{W} < 1.85)$.\n(c) [4m] Calculate the probability that $5$ identical copies of a single randomly chosen item ($5W$) exceed $10\\text{ kg}$, and explain why this differs from (a).`,
        solution: `(a) $\\sum_{i=1}^5 W_i \\sim N(9, 5\\cdot 0.0625) = N(9, 0.3125) \\implies P(>10) = P(Z > 1.789) \\approx 0.0368$.\n(b) $\\bar{W} \\sim N(1.8, 0.25^2/36) \\implies P(|Z| < 1.2) \\approx 0.770$.\n(c) $5W \\sim N(9, 25\\cdot 0.0625) = N(9, 1.5625) \\implies P(5W > 10) = P(Z > 0.8) \\approx 0.212$. Variance is $5\\times$ larger because identical copies have no cancellation of independent fluctuations.`
      }
    ]
  },

  'exam-fm-9649-p1': {
    moduleId: 'exam-fm-9649-p1',
    pillar: 'h2fm',
    code: '9649 Paper 1',
    title: 'H2 Further Math — Creative Pure Math (15 Non-Routine Qs · 100m)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 6, topic: 'de Moivre & Root Sums',
        prompt: `(a) [2m] Solve $z^5 = -1$ in exponential form and plot all 5 roots on an Argand diagram.\n(b) [2m] Deduce the exact value of $\\cos\\frac{\\pi}{5} + \\cos\\frac{3\\pi}{5}$.\n(c) [2m] Find the exact value of $\\cos\\frac{\\pi}{5}\\cos\\frac{3\\pi}{5}$.`,
        solution: `(a) Roots $e^{i(2k+1)\\pi/5}$ ($k = 0,1,2,3,4$) on unit circle.\n(b) Sum of roots $= 0 \\implies -1 + 2(\\cos\\frac{\\pi}{5}+\\cos\\frac{3\\pi}{5}) = 0 \\implies \\frac{1}{2}$.\n(c) Pairing conjugate quadratics gives product $= -\\frac{1}{4}$.`
      },
      {
        num: 2, marks: 6, topic: 'Complex Loci Optimisation',
        prompt: `A complex number $z$ satisfies $|z - (3 + 4i)| \\le 2$. Find the exact maximum and minimum values of\n(a) [2m] $|z|$,\n(b) [4m] $\\arg(z)$.`,
        solution: `Circle centre $(3,4)$ (dist $5$ from $O$), radius $2$.\n(a) $|z| \\in [3, 7]$.\n(b) Tangent half-angle $\\sin\\alpha = 2/5$, centre angle $\\tan^{-1}(4/3)$, so $\\arg(z) \\in [\\tan^{-1}(4/3) - \\sin^{-1}(2/5),\\; \\tan^{-1}(4/3) + \\sin^{-1}(2/5)]$.`
      },
      {
        num: 3, marks: 6, topic: 'Polar Curve Intersection & Area',
        prompt: `(a) [2m] Find the polar coordinates of the points of intersection of the circle $r = 3\\cos\\theta$ and the cardioid $r = 1 + \\cos\\theta$.\n(b) [4m] Find the exact area of the region lying **inside** $r = 3\\cos\\theta$ and **outside** $r = 1 + \\cos\\theta$.`,
        solution: `(a) $3\\cos\\theta = 1+\\cos\\theta \\implies \\theta = \\pm\\pi/3$, giving $(3/2, \\pi/3)$ and $(3/2, -\\pi/3)$ (plus the pole).\n(b) Area $= 2\\cdot\\frac{1}{2}\\int_0^{\\pi/3}[9\\cos^2\\theta - (1+\\cos\\theta)^2]d\\theta = \\int_0^{\\pi/3}(8\\cos^2\\theta - 2\\cos\\theta - 1)d\\theta = \\pi$.`
      },
      {
        num: 4, marks: 6, topic: 'Arc Length & Surface Area',
        prompt: `Consider the curve $y = \\frac{1}{3}(x^2 + 2)^{3/2}$ on $[0, 1]$.\n(a) [2m] Show that $1 + (y')^2 = (x^2 + 1)^2$.\n(b) [2m] Compute the exact arc length of the curve on $[0, 1]$.\n(c) [2m] Compute the exact surface area generated when this arc is revolved $2\\pi$ radians about the $y$-axis.`,
        solution: `(a) $y' = x\\sqrt{x^2+2} \\implies 1 + (y')^2 = x^4 + 2x^2 + 1 = (x^2+1)^2$.\n(b) Arc length $= \\int_0^1 (x^2+1)\\,dx = \\frac{4}{3}$.\n(c) Surface area $= 2\\pi\\int_0^1 x(x^2+1)\\,dx = \\frac{3\\pi}{2}$.`
      },
      {
        num: 5, marks: 7, topic: '2-Variable Surface & Gradient',
        prompt: `Let $f(x, y) = e^{x - y}(x^2 - 2y^2)$.\n(a) [3m] Find all stationary points of $f$.\n(b) [2m] Classify each stationary point.\n(c) [2m] Find the unit direction of steepest ascent at $(1, 1)$.`,
        solution: `(a) $f_x = e^{x-y}(x^2 - 2y^2 + 2x)=0$, $f_y = e^{x-y}(-x^2 + 2y^2 - 4y)=0 \\implies x = 2y$, giving $(0,0)$ and $(-4, -2)$.\n(b) At $(0,0)$, $D = -8 < 0$ (saddle); at $(-4,-2)$, $f_{xx} = -6e^{-2} < 0$ and $D = 8e^{-4} > 0$ (local max).\n(c) At $(1,1)$, $\\nabla f = (1, -3) \\implies \\hat{\\mathbf{u}} = \\frac{1}{\\sqrt{10}}(1, -3)$.`
      },
      {
        num: 6, marks: 6, topic: '2nd-Order ODE with Substitution',
        prompt: `Consider the differential equation $x y'' + 2y' + x y = 0$ for $x > 0$.\n(a) [3m] Using $u = xy$, transform the equation into a constant-coefficient ODE in $u$ and hence find the general solution $y(x)$.\n(b) [3m] Given that $y(\\pi/2) = 2/\\pi$ and $y(x)$ remains bounded as $x \\to 0^+$, find the particular solution and $\\lim_{x\\to 0^+} y(x)$.`,
        solution: `(a) $u'' = xy'' + 2y' \\implies u'' + u = 0 \\implies y = \\frac{A\\cos x + B\\sin x}{x}$.\n(b) Boundedness as $x \\to 0^+$ forces $A = 0$; $y(\\pi/2) = \\frac{2B}{\\pi} = \\frac{2}{\\pi} \\implies B = 1 \\implies y = \\frac{\\sin x}{x} \\to 1$.`
      },
      {
        num: 7, marks: 7, topic: 'Logistic Harvesting & Bifurcation',
        prompt: `A pest population $P(t)$ obeys $\\frac{dP}{dt} = rP(1 - P/K) - hP$ (proportional harvesting, $r, K, h > 0$).\n(a) [2m] Find the exact threshold $h_c$ for eradication.\n(b) [3m] Solve for $P(t)$ explicitly when $h < r$, given $P(0) = P_0 > 0$.\n(c) [2m] Compare the stability of equilibria here with that of constant harvesting.`,
        solution: `(a) $\\frac{dP}{dt} = (r - h)P\\left(1 - \\frac{P}{K^*}\\right)$ where $K^* = K(1 - h/r)$: eradication iff $h \\ge r$ ($h_c = r$).\n(b) Separating variables gives $P(t) = \\frac{K^*}{1 + \\left(\\frac{K^*}{P_0} - 1\\right)e^{-(r-h)t}}$.\n(c) Unlike constant harvesting, there is no unstable positive tipping point — $K^*$ is globally stable for all $P_0 > 0$.`
      },
      {
        num: 8, marks: 6, topic: 'Matrix Diagonalisation & Coupled System',
        prompt: `Two interacting populations satisfy $x_{n+1} = 3x_n - y_n$ and $y_{n+1} = 2x_n$, with $(x_0, y_0) = (3, 4)$.\n(a) [4m] Find exact closed-form expressions for $x_n$ and $y_n$ for all $n \\ge 0$.\n(b) [2m] Deduce $\\lim_{n\\to\\infty} x_n / y_n$.`,
        solution: `(a) Eigenvalues $1, 2$; eigenvectors $(1,2)^\\top, (1,1)^\\top$. $\\mathbf{v}_0 = 1(1,2)^\\top + 2(1,1)^\\top \\implies (x_n, y_n) = (1 + 2^{n+1},\\; 2 + 2^{n+1})$.\n(b) $\\lim_{n\\to\\infty} \\frac{1 + 2^{n+1}}{2 + 2^{n+1}} = 1$.`
      },
      {
        num: 9, marks: 6, topic: 'Abstract Linear Spaces & Rank-Nullity',
        prompt: `Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be $T(x,y,z) = (x + 2y - z,\\; 2x + 4y - 2z,\\; -x - 2y + z)$.\n(a) [3m] Find bases for $\\text{Range}(T)$ and $\\text{Null}(T)$.\n(b) [1m] Verify the Rank-Nullity theorem for $T$.\n(c) [2m] Describe the image of the unit cube $[0, 1]^3$ under $T$ geometrically.`,
        solution: `(a) $\\text{Range}(T) = \\text{Span}\\{(1, 2, -1)^\\top\\}$; $\\text{Null}(T) = \\text{Span}\\{(-2,1,0)^\\top, (1,0,1)^\\top\\}$.\n(b) $\\text{rank}(T) + \\text{nullity}(T) = 1 + 2 = 3 = \\dim(\\mathbb{R}^3)$.\n(c) The unit cube collapses onto the line segment $\\{t(1, 2, -1)^\\top : -1 \\le t \\le 3\\}$.`
      },
      {
        num: 10, marks: 7, topic: 'Conic Sections (Hyperbola Tangents)',
        prompt: `The hyperbola $H$ has equation $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ($a, b > 0$).\n(a) [3m] Show that the tangent to $H$ at $P(a\\sec\\theta, b\\tan\\theta)$ has equation $\\frac{x\\sec\\theta}{a} - \\frac{y\\tan\\theta}{b} = 1$.\n(b) [4m] This tangent meets the asymptotes $y = \\pm\\frac{b}{a}x$ at points $Q$ and $R$. Prove that $P$ is the midpoint of $QR$ and that the area of $\\triangle OQR$ is independent of $\\theta$, finding this exact area.`,
        solution: `(a) Differentiating gives $\\frac{dy}{dx} = \\frac{b^2 x}{a^2 y} = \\frac{b\\sec\\theta}{a\\tan\\theta}$; simplifying $y - b\\tan\\theta = \\frac{b\\sec\\theta}{a\\tan\\theta}(x - a\\sec\\theta)$ yields $\\frac{x\\sec\\theta}{a} - \\frac{y\\tan\\theta}{b} = 1$.\n(b) $Q = (a(\\sec\\theta+\\tan\\theta),\\; b(\\sec\\theta+\\tan\\theta))$ and $R = (a(\\sec\\theta-\\tan\\theta),\\; -b(\\sec\\theta-\\tan\\theta))$. Midpoint is $(a\\sec\\theta, b\\tan\\theta) = P$, and $\\text{Area}(\\triangle OQR) = \\frac{1}{2}|x_Q y_R - x_R y_Q| = ab(\\sec^2\\theta - \\tan^2\\theta) = ab$.`
      },
      {
        num: 11, marks: 7, topic: 'Reduction Formula',
        prompt: `Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ for integers $n \\ge 0$.\n(a) [4m] Show that $n I_n = (n - 1) I_{n-2}$ for all integers $n \\ge 2$.\n(b) [3m] Hence evaluate $I_6$ and $\\int_0^{\\pi/2} \\sin^4 x \\cos^2 x\\,dx$ exactly.`,
        solution: `(a) Parts ($u = \\sin^{n-1}x, dv = \\sin x\\,dx$): $I_n = (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x(1-\\sin^2 x)\\,dx = (n-1)(I_{n-2} - I_n) \\implies n I_n = (n-1)I_{n-2}$.\n(b) $I_0 = \\frac{\\pi}{2}, I_2 = \\frac{\\pi}{4}, I_4 = \\frac{3\\pi}{16}, I_6 = \\frac{5\\pi}{32}$; $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx = I_4 - I_6 = \\frac{\\pi}{32}$.`
      },
      {
        num: 12, marks: 7, topic: 'Complex Mappings',
        prompt: `Consider the transformation $w = \\frac{z - 1}{z + 1}$ ($z \\neq -1$).\n(a) [3m] Find the image of the imaginary axis $\\text{Re}(z) = 0$ in the $w$-plane.\n(b) [4m] Find the image of the right half-plane $\\text{Re}(z) > 0$ and the image of the circle $|z| = 1$ ($z \\neq -1$) in the $w$-plane.`,
        solution: `(a) For $z = iy$, $|w| = \\frac{|iy-1|}{|iy+1|} = 1$ with $w \\neq 1$: the unit circle $|w|=1$ excluding $w=1$.\n(b) $\\text{Re}(z) > 0 \\iff |z-1| < |z+1| \\iff |w| < 1$ (open unit disc). Since $z = \\frac{1+w}{1-w}$, $|z|=1 \\iff |1+w| = |1-w| \\iff \\text{Re}(w) = 0$ (the imaginary axis).`
      },
      {
        num: 13, marks: 6, topic: 'Symmetric Matrices & Geometry',
        prompt: `A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ has matrix $M = \\begin{pmatrix} 5 & -2 \\\\ -2 & 2 \\end{pmatrix}$.\n(a) [3m] Find the eigenvalues and unit eigenvectors of $M$, verifying that the eigenvectors are orthogonal.\n(b) [3m] Hence describe the geometric image of the unit circle $x^2 + y^2 = 1$ under $T$, stating the exact lengths of its semi-axes.`,
        solution: `(a) $\\lambda^2 - 7\\lambda + 6 = 0 \\implies \\lambda = 6, 1$; unit eigenvectors $\\mathbf{u}_1 = \\frac{1}{\\sqrt{5}}(2, -1)^\\top$, $\\mathbf{u}_2 = \\frac{1}{\\sqrt{5}}(1, 2)^\\top$, with $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.\n(b) An ellipse centred at the origin with semi-major axis $6$ along $\\mathbf{u}_1$ and semi-minor axis $1$ along $\\mathbf{u}_2$.`
      },
      {
        num: 14, marks: 7, topic: 'Linear Operators on Polynomial Spaces',
        prompt: `Let $\\mathcal{P}_2$ be the real vector space of polynomials of degree at most $2$, and define $L: \\mathcal{P}_2 \\to \\mathcal{P}_2$ by $L(p(x)) = p(x) + x p'(x)$.\n(a) [3m] Find the matrix $A$ of $L$ with respect to the standard basis $\\{1, x, x^2\\}$.\n(b) [2m] Explain why $L$ is invertible and find $L^{-1}(3 - 4x + 9x^2)$.\n(c) [2m] Find all non-zero polynomials $p \\in \\mathcal{P}_2$ such that $L(p) = 2p$.`,
        solution: `(a) $L(1)=1, L(x)=2x, L(x^2)=3x^2 \\implies A = \\text{diag}(1, 2, 3)$.\n(b) $\\det(A) = 6 \\neq 0 \\implies$ invertible; $L^{-1}(3 - 4x + 9x^2) = 3 - 2x + 3x^2$.\n(c) Eigenspace for $\\lambda = 2$: $p(x) = cx$ ($c \\in \\mathbb{R} \\setminus \\{0\\}$).`
      },
      {
        num: 15, marks: 10, topic: 'Real-World Application (Forced Damped Oscillator)',
        prompt: `A damped harmonic oscillator with external forcing satisfies $\\ddot{x} + 2\\zeta\\omega_0 \\dot{x} + \\omega_0^2 x = F_0\\cos(\\omega t)$ ($0 < \\zeta < 1$, $\\omega_0 > 0$).\n(a) [5m] Show that the steady-state particular integral has amplitude $A(\\omega) = \\frac{F_0}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\zeta\\omega_0\\omega)^2}}$.\n(b) [3m] For $0 < \\zeta < 1/\\sqrt{2}$, find the exact forcing frequency $\\omega_{\\text{res}}$ maximising $A(\\omega)$.\n(c) [2m] Deduce the maximum amplitude $A(\\omega_{\\text{res}})$ and state the behaviour of $A(\\omega)$ when $\\zeta \\ge 1/\\sqrt{2}$.`,
        solution: `(a) Trial $\\text{Re}(Ce^{i\\omega t})$: $C = \\frac{F_0}{(\\omega_0^2 - \\omega^2) + 2i\\zeta\\omega_0\\omega} \\implies |C| = A(\\omega)$.\n(b) Minimise denominator in $u = \\omega^2$: $u = \\omega_0^2(1 - 2\\zeta^2) \\implies \\omega_{\\text{res}} = \\omega_0\\sqrt{1 - 2\\zeta^2}$.\n(c) $A(\\omega_{\\text{res}}) = \\frac{F_0}{2\\zeta\\omega_0^2\\sqrt{1 - \\zeta^2}}$. For $\\zeta \\ge 1/\\sqrt{2}$, $A(\\omega)$ is strictly decreasing for $\\omega \\ge 0$ (no resonance peak).`
      }
    ]
  },

  'exam-fm-9649-p2': {
    moduleId: 'exam-fm-9649-p2',
    pillar: 'h2fm',
    code: '9649 Paper 2',
    title: 'H2 Further Math — Pure (50m) + Further Stats (50m) (16 Creative Qs · 100m)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 7, topic: 'Pure: 2nd-Order Recurrence & Golden Ratio',
        prompt: `The Fibonacci sequence satisfies $u_{n+2} - u_{n+1} - u_n = 0$ with $u_0 = 0, u_1 = 1$.\n(a) [3m] Solve for $u_n$ in closed form.\n(b) [2m] Prove that $\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = \\phi = \\frac{1+\\sqrt{5}}{2}$.\n(c) [2m] Prove Cassini's identity: $u_{n+1}u_{n-1} - u_n^2 = (-1)^n$ for $n \\ge 1$.`,
        solution: `(a) $u_n = \\frac{\\phi^n - \\psi^n}{\\sqrt{5}}$ where $\\psi = \\frac{1-\\sqrt{5}}{2}$.\n(b) Since $|\\psi/\\phi| < 1$, $\\frac{u_{n+1}}{u_n} \\to \\phi$.\n(c) $\\det\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}^n = \\det\\begin{pmatrix}u_{n+1}&u_n\\\\u_n&u_{n-1}\\end{pmatrix} = (-1)^n$.`
      },
      {
        num: 2, marks: 6, topic: 'Pure: Numerical Failure & Fixed-Point Analysis',
        prompt: `(a) [2m] For $f(x) = x^{1/3}$, show that Newton-Raphson starting from any $x_0 \\neq 0$ produces $x_{n+1} = -2x_n$ and diverges.\n(b) [4m] Construct a convergent fixed-point scheme $x_{n+1} = F(x_n)$ for $x^3 + x - 1 = 0$ on $[0, 1]$ and prove $|F'(x)| < 1$ on $[0, 1]$.`,
        solution: `(a) $x_{n+1} = x_n - \\frac{x_n^{1/3}}{\\frac{1}{3}x_n^{-2/3}} = -2x_n \\implies |x_n| = 2^n|x_0| \\to \\infty$.\n(b) $F(x) = \\frac{1}{1+x^2}$ satisfies $|F'(x)| = \\frac{2x}{(1+x^2)^2} \\le \\frac{3\\sqrt{3}}{8} < 0.65 < 1$ on $[0, 1]$.`
      },
      {
        num: 3, marks: 5, topic: 'Pure: Simpson’s Rule & Exactness',
        prompt: `(a) [3m] Prove that Simpson’s Rule on $[-h, h]$ integrates every cubic polynomial $ax^3 + bx^2 + cx + d$ **exactly**.\n(b) [2m] Show that it is not exact for $f(x) = x^4$ by computing the exact error in terms of $h$.`,
        solution: `(a) Exact $\\int_{-h}^h (ax^3+bx^2+cx+d)\\,dx = \\frac{2}{3}bh^3 + 2dh$; Simpson gives $\\frac{h}{3}[(2bh^2+2d) + 4d] = \\frac{2}{3}bh^3 + 2dh$.\n(b) For $x^4$: exact $= \\frac{2}{5}h^5$, Simpson $= \\frac{2}{3}h^5$, error $= \\frac{4}{15}h^5$.`
      },
      {
        num: 4, marks: 6, topic: 'Pure: 3×3 RREF Geometric Interpretation',
        prompt: `Consider the system $x + y + z = 2$, $2x + 3y + z = 5$, $x + 2y + az = b$.\n(a) [3m] Reduce the augmented matrix to row-echelon form.\n(b) [3m] Find all values of $a, b$ for which the three planes intersect in (i) a unique point, (ii) a common line, (iii) a triangular prism.`,
        solution: `(a) Row 3 reduces to $(0, 0, a \\mid b - 3)$.\n(b) (i) Unique point: $a \\neq 0$; (ii) common line: $a = 0, b = 3$; (iii) triangular prism (inconsistent, no two planes parallel): $a = 0, b \\neq 3$.`
      },
      {
        num: 5, marks: 6, topic: 'Pure: 2-Var Quadratic Approximation',
        prompt: `(a) [4m] Find the quadratic Taylor approximation of $f(x, y) = \\ln(1 + x + 2y)$ around $(0, 0)$.\n(b) [2m] Use it to estimate $\\ln(1.12)$ at $(0.02, 0.05)$ and compare with the exact value to 4 d.p.`,
        solution: `(a) $f(0,0)=0, f_x=1, f_y=2, f_{xx}=-1, f_{xy}=-2, f_{yy}=-4 \\implies Q(x,y) = (x+2y) - \\frac{1}{2}(x+2y)^2$.\n(b) At $(0.02, 0.05)$: $0.12 - 0.0072 = 0.1128$ (exact $\\ln(1.12) \\approx 0.1133$, error $0.0005$).`
      },
      {
        num: 6, marks: 7, topic: 'Pure: Euler’s Method & Error Analysis',
        prompt: `Consider the initial value problem $\\frac{dy}{dx} = x + y$, $y(0) = 1$.\n(a) [3m] Use Euler's method with step size $h = 0.2$ to estimate $y(0.6)$.\n(b) [3m] Find the exact solution $y(x)$ and compute the percentage error at $x = 0.6$ to 2 d.p.\n(c) [1m] Explain geometrically why Euler's method underestimates $y(0.6)$.`,
        solution: `(a) $y_1 = 1.2$, $y_2 = 1.2 + 0.2(1.4) = 1.48$, $y_3 = 1.48 + 0.2(1.88) = 1.856$.\n(b) Integrating factor $e^{-x}$ gives $y = 2e^x - x - 1$; $y(0.6) = 2e^{0.6} - 1.6 \\approx 2.0442$, percentage error $\\approx 9.21\\%$.\n(c) Since $y'' = 2e^x > 0$, the solution curve is strictly concave upwards, so tangent segments lie below the curve.`
      },
      {
        num: 7, marks: 7, topic: 'Pure: Non-Homogeneous Recurrence',
        prompt: `A sequence satisfies $u_{n+1} = 3u_n + 2^n$ for $n \\ge 0$, with $u_0 = 4$.\n(a) [4m] Find a closed-form expression for $u_n$ in terms of $n$.\n(b) [3m] Hence find the exact value of $\\sum_{k=0}^{n-1} u_k$ in terms of $n$.`,
        solution: `(a) Particular $u_n^{(p)} = -2^n$; general $u_n = A\\cdot 3^n - 2^n$; $u_0 = 4 \\implies u_n = 5\\cdot 3^n - 2^n$.\n(b) $\\sum_{k=0}^{n-1} u_k = 5\\frac{3^n - 1}{2} - (2^n - 1) = \\frac{5\\cdot 3^n - 2^{n+1} - 3}{2}$.`
      },
      {
        num: 8, marks: 6, topic: 'Pure: Polar Inner Loop Area',
        prompt: `A curve has polar equation $r = 1 + 2\\cos\\theta$ for $-\\pi < \\theta \\le \\pi$.\n(a) [2m] Find the exact values of $\\theta$ at which the curve passes through the pole $O$.\n(b) [4m] Find the exact area of the inner loop of the curve.`,
        solution: `(a) $1 + 2\\cos\\theta = 0 \\implies \\theta = \\pm \\frac{2\\pi}{3}$.\n(b) Area $= 2\\cdot\\frac{1}{2}\\int_{2\\pi/3}^{\\pi} (1 + 2\\cos\\theta)^2\\,d\\theta = \\left[3\\theta + 4\\sin\\theta + \\sin 2\\theta\\right]_{2\\pi/3}^{\\pi} = \\pi - \\frac{3\\sqrt{3}}{2}$.`
      },
      {
        num: 9, marks: 6, topic: 'Stats: Geometric & Poisson',
        prompt: `(a) [3m] Prove the memoryless property of $X \\sim \\text{Geo}(p)$: $P(X > m + n \\mid X > m) = P(X > n)$.\n(b) [3m] Independent errors occur randomly at constant average rates of $1.2$/page (typos) and $0.8$/page (formatting). Find the probability that a 3-page report has at most 4 total errors.`,
        solution: `(a) $(1-p)^{m+n}/(1-p)^m = (1-p)^n = P(X > n)$.\n(b) Total $Y \\sim \\text{Po}(3(1.2+0.8)) = \\text{Po}(6) \\implies P(Y \\le 4) \\approx 0.2851$.`
      },
      {
        num: 10, marks: 6, topic: 'Stats: Continuous RV Transformation',
        prompt: `Wait time $T \\sim \\text{Exp}(\\lambda)$ with $\\lambda = 0.5$. Let $Y = \\min(T, 4)$ be the capped waiting time.\n(a) [4m] Compute $\\mathbb{E}(Y)$ exactly.\n(b) [2m] Explain why $Y$ is neither purely discrete nor purely continuous, stating $P(Y = 4)$.`,
        solution: `(a) $\\mathbb{E}[\\min(T, 4)] = \\int_0^4 t\\lambda e^{-\\lambda t}\\,dt + 4 e^{-4\\lambda} = 2(1 - e^{-2}) \\approx 1.7293$.\n(b) $Y$ has a continuous density on $[0, 4)$ together with a discrete point mass $P(Y = 4) = P(T \\ge 4) = e^{-2}$.`
      },
      {
        num: 11, marks: 6, topic: 'Stats: Paired $t$-Test & CI Duality',
        prompt: `Eight athletes recorded sprint times before and after training. Assuming the differences $d = \\text{Before} - \\text{After}$ follow a Normal distribution, the sample yields $\\sum d = 1.60$ and $\\sum d^2 = 0.68$.\n(a) [4m] Construct a $95\\%$ confidence interval for the mean improvement $\\mu_D$.\n(b) [2m] Hence conclude a 2-tail test of $H_0: \\mu_D = 0$ at the $5\\%$ significance level.`,
        solution: `(a) $\\bar{d} = 0.20, s_d^2 = \\frac{1}{7}(0.68 - 0.32) = 0.05143 \\implies 0.20 \\pm 2.365\\sqrt{0.05143/8} = [0.010, 0.390]$.\n(b) Since $0 \\notin [0.010, 0.390]$, reject $H_0$ at the $5\\%$ level.`
      },
      {
        num: 12, marks: 6, topic: 'Stats: $\\chi^2$ Goodness-of-Fit',
        prompt: `A 6-sided die is rolled $120$ times, yielding observed counts $[14, 24, 18, 26, 15, 23]$ for faces $1$ to $6$.\n(a) [5m] Carry out an appropriate statistical test at the $5\\%$ significance level for whether the die is fair.\n(b) [1m] State how the degrees of freedom change if one instead tests goodness of fit to a 1-parameter distribution whose mean is estimated from the sample.`,
        solution: `(a) $E_i = 20$; $\\chi^2 = \\frac{36+16+4+36+25+9}{20} = 6.30 < 11.07$ ($\\nu = 5$) $\\implies$ do not reject fairness.\n(b) Estimating 1 parameter reduces the degrees of freedom by $1$ to $k - 2$.`
      },
      {
        num: 13, marks: 7, topic: 'Stats: Non-Parametric Tests',
        prompt: `Nine paired differences are $+1.2, -0.4, +3.5, +0.9, -2.1, +4.0, +0.2, +2.8, +1.7$.\n(a) [3m] Carry out a non-parametric 1-tail test of $H_0: m = 0$ against $H_1: m > 0$ at the $5\\%$ significance level that makes no assumption about symmetry.\n(b) [3m] Carry out a second non-parametric 1-tail test at the $5\\%$ level assuming the differences are symmetrically distributed.\n(c) [1m] Explain briefly why the two tests reach different conclusions.`,
        solution: `(a) Sign test: $S = 7$ positives out of $9$, $P(B(9,0.5) \\ge 7) = 0.0898 > 0.05 \\implies$ do not reject $H_0$.\n(b) Wilcoxon signed-rank: negatives $-0.4$ (rank 2), $-2.1$ (rank 6) $\\implies T^- = 8 \\le 8$ (5% critical value) $\\implies$ reject $H_0$.\n(c) Wilcoxon incorporates the relative magnitudes of the differences via ranks, giving higher statistical power.`
      },
      {
        num: 14, marks: 7, topic: 'Stats: Continuous PDF & Transformation',
        prompt: `A continuous random variable $X$ has probability density function $f(x) = kx(2 - x)$ for $0 \\le x \\le 2$, and $0$ otherwise.\n(a) [2m] Show that $k = \\frac{3}{4}$.\n(b) [2m] State the median of $X$ by symmetry and find $\\text{Var}(X)$ exactly.\n(c) [3m] Find the probability density function of $Y = X^2$ for $0 \\le y \\le 4$.`,
        solution: `(a) $\\int_0^2 x(2-x)\\,dx = \\frac{4}{3} \\implies k = \\frac{3}{4}$.\n(b) Median $= \\mathbb{E}(X) = 1$; $\\mathbb{E}(X^2) = \\frac{3}{4}\\int_0^2(2x^3-x^4)\\,dx = \\frac{6}{5} \\implies \\text{Var}(X) = \\frac{1}{5}$.\n(c) $F_Y(y) = F_X(\\sqrt{y}) \\implies f_Y(y) = f_X(\\sqrt{y})\\cdot\\frac{1}{2\\sqrt{y}} = \\frac{3}{8}(2 - \\sqrt{y})$ for $0 \\le y \\le 4$.`
      },
      {
        num: 15, marks: 6, topic: 'Stats: Contingency Table Test',
        prompt: `A survey of $200$ commuters records preferred transport mode across age groups: Under 30 (Train $72$, Bus $28$); 30 and above (Train $48$, Bus $52$).\n(a) [4m] Carry out a test of independence between age group and preferred transport mode at the $1\\%$ significance level (without Yates' correction).\n(b) [2m] Comment on what the result implies about commuter preferences across the two age groups.`,
        solution: `(a) Expected counts: Under 30 ($60, 40$), 30+ ($60, 40$). $\\chi^2 = \\frac{144}{60}+\\frac{144}{40}+\\frac{144}{60}+\\frac{144}{40} = 12.0 > 6.635$ ($\\nu = 1$) $\\implies$ reject $H_0$.\n(b) Strong evidence of association: younger commuters prefer Train noticeably more than older commuters.`
      },
      {
        num: 16, marks: 6, topic: 'Stats: Two-Sample Comparison',
        prompt: `Two fertilisers A and B are tested on independent random plots of crops, with yields assumed Normal and having equal population variances. Fertiliser A ($n_1 = 6$) gives $\\bar{x}_1 = 42.5, s_1^2 = 12.0$; Fertiliser B ($n_2 = 8$) gives $\\bar{x}_2 = 38.0, s_2^2 = 16.0$.\n(a) [2m] Compute the pooled unbiased estimate of the common variance $s_p^2$.\n(b) [4m] Test at the $5\\%$ significance level whether Fertiliser A produces a higher mean yield than Fertiliser B.`,
        solution: `(a) $s_p^2 = \\frac{5(12) + 7(16)}{12} = \\frac{43}{3} \\approx 14.33$.\n(b) $H_0: \\mu_A = \\mu_B$, $H_1: \\mu_A > \\mu_B$; $t = \\frac{42.5 - 38.0}{\\sqrt{\\frac{43}{3}(\\frac{1}{6}+\\frac{1}{8})}} \\approx 2.201 > 1.782$ ($t_{12, 0.05}$) $\\implies$ reject $H_0$.`
      }
    ]
  },

  'exam-h3-9820-p1': {
    moduleId: 'exam-h3-9820-p1',
    pillar: 'h3math',
    code: '9820 Paper 1 (80m)',
    title: 'H3 Mathematics — Official-Style Proof & Text Paper (12 Qs · 80 Marks)',
    durationMins: 180,
    totalMarks: 80,
    questions: [
      {
        num: 1, marks: 5, topic: 'Geometry & Existence',
        prompt: `Five points are placed inside or on the boundary of an equilateral triangle of side length $2$. Prove that there exist two points whose distance apart is at most $1$.`,
        solution: `Connect midpoints of the 3 sides to partition the triangle into $4$ congruent equilateral sub-triangles of side length $1$. By Pigeonhole, 2 of the 5 points lie in the same sub-triangle, whose maximum diameter is $1$.`
      },
      {
        num: 2, marks: 6, topic: 'Number Theory & Modular Invariants',
        prompt: `(a) [4m] Prove that for every positive integer $n$, the number $n^5 - n$ is divisible by $30$.\n(b) [2m] Hence prove that for any integers $a, b, c$, $30 \\mid (a^5 + b^5 + c^5) \\iff 30 \\mid (a + b + c)$.`,
        solution: `(a) $n^5 - n = n(n-1)(n+1)(n^2+1)$ is divisible by 2 and 3 (3 consecutive integers), and by 5 (check $n \\equiv 0, \\pm 1, \\pm 2 \\pmod 5$: $n^2+1 \\equiv 0$ when $n \\equiv \\pm 2$). Since $\\gcd(2,3,5)=1$, $30 \\mid (n^5 - n)$.\n(b) $a^5+b^5+c^5 \\equiv a+b+c \\pmod{30}$.`
      },
      {
        num: 3, marks: 6, topic: 'Cyclic Inequality',
        prompt: `Given positive real numbers $x, y, z$ with $xyz = 1$, prove that $\\frac{1}{x^3(y+z)} + \\frac{1}{y^3(z+x)} + \\frac{1}{z^3(x+y)} \\ge \\frac{3}{2}$, and find all equality cases.`,
        solution: `Set $a = 1/x, b = 1/y, c = 1/z$ ($abc = 1$). Term becomes $\\frac{a^2}{b+c}$. By Cauchy-Schwarz (Engel): $\\sum\\frac{a^2}{b+c} \\ge \\frac{(a+b+c)^2}{2(a+b+c)} = \\frac{a+b+c}{2} \\ge \\frac{3(abc)^{1/3}}{2} = \\frac{3}{2}$ (AM-GM). Equality iff $x=y=z=1$.`
      },
      {
        num: 4, marks: 6, topic: 'Series & Limits',
        prompt: `(a) [3m] Show that $\\tan^{-1}\\!\\left(\\frac{1}{2r^2}\\right) = \\tan^{-1}(2r + 1) - \\tan^{-1}(2r - 1)$ for all positive integers $r$.\n(b) [3m] Hence evaluate $\\sum_{r=1}^\\infty \\tan^{-1}\\!\\left(\\frac{1}{2r^2}\\right)$ exactly.`,
        solution: `(a) $\\tan(\\tan^{-1}(2r+1) - \\tan^{-1}(2r-1)) = \\frac{2}{1 + (4r^2 - 1)} = \\frac{1}{2r^2}$ (both sides in $(0, \\pi/2)$).\n(b) Telescoping gives $\\tan^{-1}(2n+1) - \\tan^{-1}(1) \\to \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$.`
      },
      {
        num: 5, marks: 7, topic: 'Reduction Formula & Improper Integral',
        prompt: `Let $J_n = \\int_0^\\infty x^n e^{-x}\\,dx$ ($n \\in \\mathbb{Z}_{\\ge 0}$).\n(a) [4m] Prove rigorously (using explicit limits) that $J_n = n J_{n-1}$ for $n \\ge 1$, and deduce $J_n = n!$.\n(b) [3m] Hence evaluate $\\int_0^1 (\\ln x)^4\\,dx$.`,
        solution: `(a) Parts on $[0, R]$: $[-x^n e^{-x}]_0^R + n\\int_0^R x^{n-1}e^{-x}\\,dx$; since $R^n/e^R \\to 0$, $J_n = n J_{n-1} = n!$.\n(b) Sub $t = -\\ln x$: $\\int_0^1 (\\ln x)^4\\,dx = \\int_0^\\infty t^4 e^{-t}\\,dt = 4! = 24$.`
      },
      {
        num: 6, marks: 7, topic: 'Derangements',
        prompt: `(a) [4m] Prove that the number of derangements of $n$ distinct objects is $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$.\n(b) [3m] Give a combinatorial proof that $D_n = (n-1)(D_{n-1} + D_{n-2})$ for $n \\ge 3$.`,
        solution: `(a) PIE over $A_i = \\{\\text{fixed } i\\}$ gives $n! - \\sum_{k=1}^n (-1)^{k-1}\\binom{n}{k}(n-k)!$.\n(b) Element $1$ goes to $j$ ($n-1$ choices); either $j \\to 1$ ($D_{n-2}$ ways) or $j \\not\\to 1$ ($D_{n-1}$ ways).`
      },
      {
        num: 7, marks: 6, topic: 'Functional Equation',
        prompt: `Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that $f(x + y) + f(x - y) = 2f(x)\\cos y$ for all $x, y \\in \\mathbb{R}$, given $f(0) = 1$ and $f(\\pi/2) = 2$.`,
        solution: `Set $x = 0$: $f(y) + f(-y) = 2\\cos y$. Set $x = \\pi/2$: $f(\\pi/2+y) + f(\\pi/2-y) = 4\\cos y$. Setting $y = \\pi/2 - x$ in the original equation and combining gives $f(x) = \\cos x + 2\\sin x$ (verify by direct substitution).`
      },
      {
        num: 8, marks: 6, topic: 'Binomial Identities & Double Counting',
        prompt: `(a) [3m] Prove algebraically that $\\sum_{k=1}^n k\\binom{n}{k} = n 2^{n-1}$ for every integer $n \\ge 1$.\n(b) [3m] Give a combinatorial proof of the same identity.`,
        solution: `(a) Differentiate $(1+x)^n = \\sum_{k=0}^n \\binom{n}{k}x^k$ and set $x = 1$.\n(b) Count ways to choose a non-empty committee with a designated chair from $n$ people: either pick size $k$ and chair ($\\sum k\\binom{n}{k}$), or pick the chair first ($n$ ways) and any subset of the remaining $n-1$ people ($2^{n-1}$ ways).`
      },
      {
        num: 9, marks: 6, topic: 'Irrationality & Diophantine Impossibility',
        prompt: `(a) [3m] Prove that $\\log_2 3$ is irrational.\n(b) [3m] Prove that there do not exist integers $a, b$ such that $a^2 - 4b = 3$.`,
        solution: `(a) Suppose $\\log_2 3 = p/q$ ($p,q \\in \\mathbb{Z}^+$); then $2^p = 3^q$, impossible since LHS is even and RHS is odd.\n(b) Modulo $4$, $a^2 \\equiv 0 \\text{ or } 1 \\pmod 4$, whereas $4b + 3 \\equiv 3 \\pmod 4$, contradiction.`
      },
      {
        num: 10, marks: 6, topic: 'Calculus & Inequalities',
        prompt: `(a) [4m] Prove that $e^x \\ge 1 + x$ for all $x \\in \\mathbb{R}$, with equality if and only if $x = 0$.\n(b) [2m] Deduce that $\\left(1 + \\frac{1}{n}\\right)^n < e$ for all positive integers $n$.`,
        solution: `(a) Let $g(x) = e^x - 1 - x$; $g'(x) = e^x - 1 < 0$ for $x < 0$ and $> 0$ for $x > 0$, so $g$ has unique global minimum $g(0) = 0$.\n(b) Setting $x = 1/n > 0$ gives $1 + 1/n < e^{1/n}$; raising to the $n$-th power gives $(1 + 1/n)^n < e$.`
      },
      {
        num: 11, marks: 7, topic: 'Graph Parity & Counting',
        prompt: `At a conference of $n \\ge 2$ mathematicians, some pairs shake hands (no pair shakes hands more than once).\n(a) [3m] Prove that the number of mathematicians who shake hands an odd number of times is even.\n(b) [4m] Prove that there exist at least two mathematicians who have shaken hands with the exact same number of people.`,
        solution: `(a) Sum of all handshake counts equals $2E$ (even), so the number of odd terms must be even.\n(b) Possible counts lie in $\\{0, 1, \\dots, n-1\\}$, but $0$ and $n-1$ cannot both occur simultaneously. Thus $n$ people take at most $n-1$ distinct values, so at least two match.`
      },
      {
        num: 12, marks: 12, topic: 'H3 Mathematical Text Reading: Continued Fractions',
        prompt: `**READ THIS TEXT:** A finite simple continued fraction $[a_0; a_1, \\dots, a_n]$ ($a_0 \\in \\mathbb{Z}, a_i \\in \\mathbb{Z}^+$) denotes $a_0 + \\cfrac{1}{a_1 + \\cfrac{1}{\\ddots + 1/a_n}}$. Its $k$-th convergent $p_k / q_k$ satisfies $p_k = a_k p_{k-1} + p_{k-2}$ and $q_k = a_k q_{k-1} + q_{k-2}$ ($p_{-1}=1, q_{-1}=0, p_0=a_0, q_0=1$).\n(a) [3m] Express $43/19$ as a continued fraction and list all convergents.\n(b) [5m] Prove that $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ for all $k \\ge 0$.\n(c) [4m] Deduce that every convergent $p_k/q_k$ is in lowest terms ($\\gcd(p_k, q_k) = 1$), and use (b) to find an integer solution to $43x - 19y = 1$.`,
        solution: `(a) $[2; 3, 1, 4]$; convergents $2/1, 7/3, 9/4, 43/19$.\n(b) Induction: $p_{k+1}q_k - p_k q_{k+1} = (a_{k+1}p_k + p_{k-1})q_k - p_k(a_{k+1}q_k + q_{k-1}) = -(p_k q_{k-1} - p_{k-1}q_k) = (-1)^k$.\n(c) Any common divisor of $p_k, q_k$ divides $\\pm 1$, so $\\gcd = 1$. From $43(4) - 19(9) = 172 - 171 = 1$, $(x, y) = (4, 9)$.`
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
        solution: `Consider prefix sums $S_k = a_1 + \\dots + a_k$ ($k=1..n$) mod $n$. If some $S_k \\equiv 0$, done; otherwise $n$ sums take only $n-1$ non-zero remainders, so $S_j \\equiv S_i \\implies n \\mid (S_j - S_i)$.`
      },
      {
        num: 2, marks: 8, topic: 'General Mean Inequality',
        prompt: `Prove that for any positive real numbers $x_1, x_2, \\dots, x_n$ ($n \\ge 1$), $\\frac{x_1 + x_2 + \\dots + x_n}{n} \\ge (x_1 x_2 \\cdots x_n)^{1/n}$, with equality if and only if $x_1 = x_2 = \\dots = x_n$.`,
        solution: `Forward step on powers of $2$: pair $2^k$ terms into $2^{k-1}$ pairs. Backward step: plugging $x_n = A_{n-1}$ into the $n$-variable inequality gives $A_{n-1} \\ge (x_1\\cdots x_{n-1} A_{n-1})^{1/n} \\implies A_{n-1}^{n-1} \\ge x_1\\cdots x_{n-1}$. Equality holds iff all terms are equal.`
      },
      {
        num: 3, marks: 5, topic: 'Board Process & Parity',
        prompt: `The numbers $1, 2, \\dots, 2027$ are written on a board. Each move erases any two numbers $a, b$ and writes $|a - b|$. Prove that the single final number remaining on the board must be even.`,
        solution: `Initial sum is $\\frac{2027\\times 2028}{2} = 2027 \\times 1014$ (even). Replacing $a, b$ by $|a-b|$ reduces the sum by $a + b - |a - b| = 2\\min(a, b)$ (always even), so parity is invariant — the final number must be even.`
      },
      {
        num: 4, marks: 6, topic: 'Definite Integral Evaluation',
        prompt: `Prove that $\\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx = \\frac{\\pi^2}{4}$.`,
        solution: `Sub $u = \\pi - x$: $2I = \\pi\\int_0^\\pi \\frac{\\sin x}{1+\\cos^2 x}\\,dx = \\pi[-\\tan^{-1}(\\cos x)]_0^\\pi = \\pi(\\frac{\\pi}{4} + \\frac{\\pi}{4}) = \\frac{\\pi^2}{2} \\implies I = \\frac{\\pi^2}{4}$.`
      },
      {
        num: 5, marks: 7, topic: 'Lattice Paths',
        prompt: `(a) [5m] Prove that the number of lattice paths from $(0, 0)$ to $(n, n)$ using only steps Right $(1, 0)$ and Up $(0, 1)$ that never cross above the diagonal $y = x$ is $\\frac{1}{n+1}\\binom{2n}{n}$.\n(b) [2m] Hence evaluate the number of such paths from $(0, 0)$ to $(6, 6)$.`,
        solution: `(a) Total paths $\\binom{2n}{n}$. Every bad path hits $y = x + 1$; reflect the tail after the first hit across $y = x + 1$ for a bijection with paths from $(0,0)$ to $(n-1, n+1)$ ($\\binom{2n}{n-1}$). Good paths $= \\binom{2n}{n} - \\binom{2n}{n-1} = \\frac{1}{n+1}\\binom{2n}{n}$.\n(b) At $n = 6$, $\\frac{1}{7}\\binom{12}{6} = 132$.`
      },
      {
        num: 6, marks: 7, topic: 'Primes in Arithmetic Progressions',
        prompt: `(a) [5m] Prove that there are infinitely many primes of the form $4k + 3$.\n(b) [2m] Explain why the exact same argument fails for primes of the form $4k + 1$.`,
        solution: `(a) Assume finitely many $p_1, \\dots, p_m$; consider $N = 4p_1\\cdots p_m - 1 \\equiv 3 \\pmod 4$. Since a product of $1 \\pmod 4$ primes is $1 \\pmod 4$, $N$ must have a prime factor $q \\equiv 3 \\pmod 4$ not in the list.\n(b) For $4k+1$, $4P + 1$ can factor into an even number of $3 \\pmod 4$ primes ($3\\times 3 \\equiv 1 \\pmod 4$).`
      },
      {
        num: 7, marks: 7, topic: 'Trigonometric Product',
        prompt: `Prove that for every integer $n \\ge 2$, $\\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}$.`,
        solution: `$\\lim_{z\\to 1}\\frac{z^n-1}{z-1} = n = \\prod_{k=1}^{n-1}(1 - e^{2k\\pi i/n})$. Taking moduli: $|1 - e^{2k\\pi i/n}| = 2\\sin(k\\pi/n)$, giving $n = 2^{n-1}\\prod_{k=1}^{n-1}\\sin(k\\pi/n)$.`
      },
      {
        num: 8, marks: 6, topic: 'Constrained Inequalities',
        prompt: `(a) [3m] Real numbers $a, b, c$ satisfy $a + b + c = 1$. Prove that $a^2 + b^2 + c^2 \\ge \\frac{1}{3}$ and $ab + bc + ca \\le \\frac{1}{3}$.\n(b) [3m] Independently, find the maximum value of $a + 2b + 3c$ given $a^2 + b^2 + c^2 = 14$.`,
        solution: `(a) Cauchy-Schwarz: $(a^2+b^2+c^2)(1+1+1) \\ge (a+b+c)^2 = 1 \\implies a^2+b^2+c^2 \\ge 1/3$, and $2(ab+bc+ca) = 1 - (a^2+b^2+c^2) \\le 2/3$.\n(b) $(a+2b+3c)^2 \\le (1^2+2^2+3^2)(a^2+b^2+c^2) = 14^2 \\implies \\max = 14$ (attained at $(1, 2, 3)$).`
      },
      {
        num: 9, marks: 6, topic: 'Improper Integral Convergence',
        prompt: `Determine all real values of $p$ for which $\\int_0^1 x^p \\ln x\\,dx$ converges, and compute its exact value when convergent.`,
        solution: `By parts on $[\\epsilon, 1]$ ($p \\neq -1$): $\\left[\\frac{x^{p+1}}{p+1}\\ln x - \\frac{x^{p+1}}{(p+1)^2}\\right]_\\epsilon^1$. Since $\\epsilon^{p+1}\\ln\\epsilon \\to 0 \\iff p > -1$, the integral converges iff $p > -1$ with exact value $-\\frac{1}{(p+1)^2}$ (and diverges for $p = -1$ via $\\frac{1}{2}(\\ln x)^2$).`
      },
      {
        num: 10, marks: 6, topic: 'Critique & Generalise',
        prompt: `A student writes: "Let $S = 1 + 2 + 4 + 8 + \\dots$. Then $2S = 2 + 4 + 8 + \\dots = S - 1$, so $S = -1$."\n(a) [2m] Explain precisely why this algebra is invalid in $\\mathbb{R}$.\n(b) [4m] Starting from the valid finite geometric sum $S_n(x) = \\sum_{k=0}^n x^k$, derive $\\sum_{k=1}^\\infty k x^{k-1} = \\frac{1}{(1-x)^2}$ for $|x| < 1$.`,
        solution: `(a) Manipulating $2S = S - 1$ assumes $S$ is a finite real number; the series diverges to $+\\infty$.\n(b) Differentiating $\\frac{1 - x^{n+1}}{1-x}$ and letting $n\\to\\infty$ for $|x|<1$ (using $n x^n \\to 0$) gives $\\frac{1}{(1-x)^2}$.`
      },
      {
        num: 11, marks: 6, topic: 'Number Theory & Diophantine Equations',
        prompt: `(a) [3m] Prove that for every integer $n$, $n^2 + n + 1$ is never divisible by $5$.\n(b) [3m] Find all pairs of integers $(x, y)$ satisfying $xy - 2x - 3y = 1$.`,
        solution: `(a) Checking $n \\equiv 0,1,2,3,4 \\pmod 5$ gives $n^2+n+1 \\equiv 1,3,2,3,1 \\pmod 5$, never $0$.\n(b) $(x - 3)(y - 2) = 7 \\implies (x-3, y-2) \\in \\{(1,7),(7,1),(-1,-7),(-7,-1)\\}$, giving $(4,9), (10,3), (2,-5), (-4,1)$.`
      },
      {
        num: 12, marks: 6, topic: 'Recursive Sequence & Convergence',
        prompt: `A sequence is defined by $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$ for all $n \\ge 1$.\n(a) [4m] Prove that $a_n < 2$ and $a_{n+1} > a_n$ for all $n \\ge 1$.\n(b) [2m] Deduce that $\\lim_{n\\to\\infty} a_n$ exists and find its exact value.`,
        solution: `(a) Induction gives $a_n < 2$; then $a_{n+1}^2 - a_n^2 = (2 - a_n)(a_n + 1) > 0 \\implies a_{n+1} > a_n$.\n(b) Bounded above and strictly increasing $\\implies$ converges to $L > 0$ with $L^2 = 2 + L \\implies L = 2$.`
      },
      {
        num: 13, marks: 7, topic: 'Board Tiling & Structure',
        prompt: `(a) [3m] Two diagonally opposite corner squares are removed from an $8 \\times 8$ chessboard. Prove that the remaining $62$ squares cannot be tiled by $31$ non-overlapping $2 \\times 1$ dominoes.\n(b) [4m] Suppose instead that one black square and one white square are removed anywhere from the $8 \\times 8$ chessboard. Prove that the remaining $62$ squares can always be tiled by $31$ non-overlapping $2 \\times 1$ dominoes.`,
        solution: `(a) Opposite corners share a colour, leaving $32$ squares of one colour and $30$ of the other, whereas each domino covers $1$ black and $1$ white.\n(b) Construct a closed Hamiltonian cycle visiting all $64$ squares (alternating colours). Removing one black and one white square splits the cycle into one or two paths of even length, each directly tileable by dominoes.`
      },
      {
        num: 14, marks: 5, topic: 'Polynomial Remainders',
        prompt: `Find the remainder when $x^{2027} + 2x^{2026} + 3$ is divided by $x^2 + x + 1$.`,
        solution: `Let $\\omega = e^{2\\pi i/3}$ ($\\omega^3 = 1, \\omega^2+\\omega+1=0$). Since $2025 = 3\\times 675$, $\\omega^{2027} + 2\\omega^{2026} + 3 = \\omega^2 + 2\\omega + 3 = (-\\omega - 1) + 2\\omega + 3 = \\omega + 2$. Matching $a\\omega + b = \\omega + 2$ gives remainder $x + 2$.`
      },
      {
        num: 15, marks: 6, topic: 'Symmetric Three-Variable Inequality',
        prompt: `Prove that for all positive real numbers $a, b, c$, $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and determine all cases of equality.`,
        solution: `Add $3$ to LHS: $(a+b+c)\\sum\\frac{1}{b+c} = \\frac{1}{2}\\left(\\sum(b+c)\\right)\\left(\\sum\\frac{1}{b+c}\\right) \\ge \\frac{9}{2}$ by Cauchy-Schwarz (or AM-HM). Subtracting $3$ gives $\\ge \\frac{3}{2}$, with equality iff $a = b = c$.`
      },
      {
        num: 16, marks: 6, topic: 'Continuous & Differentiable Fixed Points',
        prompt: `Let $f: [0, 1] \\to [0, 1]$ be a continuous function.\n(a) [3m] Prove that there exists at least one $c \\in [0, 1]$ such that $f(c) = c$.\n(b) [3m] Suppose in addition that $f$ is differentiable on $(0, 1)$ with $f'(x) \\neq 1$ for all $x \\in (0, 1)$. Prove that $c$ is unique.`,
        solution: `(a) Set $g(x) = f(x) - x$; $g(0) = f(0) \\ge 0$ and $g(1) = f(1) - 1 \\le 0$. By IVT, $\\exists c \\in [0, 1]$ with $g(c) = 0$.\n(b) If $g(c_1) = g(c_2) = 0$ ($c_1 < c_2$), Rolle's Theorem gives $\\xi \\in (c_1, c_2)$ with $g'(\\xi) = 0 \\implies f'(\\xi) = 1$, contradiction.`
      }
    ]
  }
};
