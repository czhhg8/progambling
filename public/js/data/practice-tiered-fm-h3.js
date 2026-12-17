// Tiered Practice Bank — H2 Further Mathematics (9649) & H3 Mathematics (9820)
// 12 Topics × 3 Tiers (technical / intermediate / prelim) = 36 original questions
// Strict 2027 SEAB 9649 / 9820 syllabus compliance, atomic [B1]/[M1]/[A1] mark schemes, explicit ECF rules.

export const TIERED_PRACTICE_FM_H3 = [
  // =========================================================================
  // 1. 9649-1 — Polar Complex Numbers, de Moivre & Polar Curves
  // =========================================================================
  {
    id: 'tp-9649-1-tech',
    pillar: 'h2fm',
    moduleCode: '9649-1',
    courseName: 'Polar Complex Numbers, de Moivre & Polar Curves',
    tier: 'technical',
    marks: 4,
    question: `Solve the equation $z^4 + 4 = 0$, expressing all roots in exponential form $re^{i\\theta}$ with $r > 0$ and $-\\pi < \\theta \\le \\pi$. Hence express $z^4 + 4$ as a product of two quadratic factors with real coefficients.`,
    rubric: 'Convert -4 to polar form, extract 4 fourth roots in (-pi, pi], and pair conjugate roots into real quadratics.',
    modelSolution: `Write $z^4 = -4 = 4e^{i(\\pi + 2k\\pi)}$ for $k \\in \\mathbb{Z}$ [M1]. Taking fourth roots gives $z = \\sqrt{2}e^{i\\left(\\frac{\\pi}{4} + \\frac{k\\pi}{2}\\right)}$ for $k = -2, -1, 0, 1$, yielding the four roots $\\sqrt{2}e^{i\\pi/4}$, $\\sqrt{2}e^{-i\\pi/4}$, $\\sqrt{2}e^{i3\\pi/4}$ and $\\sqrt{2}e^{-i3\\pi/4}$ [A1]. Pairing complex conjugate roots: $(z - \\sqrt{2}e^{i\\pi/4})(z - \\sqrt{2}e^{-i\\pi/4}) = z^2 - 2\\sqrt{2}\\cos\\left(\\frac{\\pi}{4}\\right)z + 2 = z^2 - 2z + 2$, and similarly $(z - \\sqrt{2}e^{i3\\pi/4})(z - \\sqrt{2}e^{-i3\\pi/4}) = z^2 + 2z + 2$ [M1]. Therefore $z^4 + 4 = (z^2 - 2z + 2)(z^2 + 2z + 2)$ [A1].`
  },
  {
    id: 'tp-9649-1-int',
    pillar: 'h2fm',
    moduleCode: '9649-1',
    courseName: 'Polar Complex Numbers, de Moivre & Polar Curves',
    tier: 'intermediate',
    marks: 7,
    question: `(a) [3m] Express $\\cos 5\\theta$ as a polynomial in $\\cos\\theta$.\n(b) [4m] Hence find the exact roots of $16x^4 - 20x^2 + 5 = 0$ in trigonometric form, and deduce the exact value of $\\cos\\frac{\\pi}{10}\\cos\\frac{3\\pi}{10}$.`,
    rubric: 'Apply de Moivre + binomial expansion for cos 5theta; solve cos 5theta = 0 excluding cos theta = 0; use Vieta root product.',
    modelSolution: `(a) Using de Moivre's theorem, $\\cos 5\\theta = \\operatorname{Re}\\left((\\cos\\theta + i\\sin\\theta)^5\\right) = \\cos^5\\theta - 10\\cos^3\\theta\\sin^2\\theta + 5\\cos\\theta\\sin^4\\theta$ [M1]. Substituting $\\sin^2\\theta = 1 - \\cos^2\\theta$ gives $\\cos^5\\theta - 10\\cos^3\\theta(1 - \\cos^2\\theta) + 5\\cos\\theta(1 - 2\\cos^2\\theta + \\cos^4\\theta)$ [M1], which simplifies to $\\cos 5\\theta = 16\\cos^5\\theta - 20\\cos^3\\theta + 5\\cos\\theta$ [A1].\n(b) Setting $\\cos 5\\theta = 0$ gives $\\cos\\theta(16\\cos^4\\theta - 20\\cos^2\\theta + 5) = 0$. The solutions to $\\cos 5\\theta = 0$ in $(0, \\pi)$ are $\\theta = \\frac{\\pi}{10}, \\frac{3\\pi}{10}, \\frac{\\pi}{2}, \\frac{7\\pi}{10}, \\frac{9\\pi}{10}$ [M1]. Excluding $\\theta = \\frac{\\pi}{2}$ (where $\\cos\\theta = 0$), the four distinct roots of $16x^4 - 20x^2 + 5 = 0$ are $x = \\cos\\frac{\\pi}{10}, \\cos\\frac{3\\pi}{10}, \\cos\\frac{7\\pi}{10}, \\cos\\frac{9\\pi}{10}$ (equivalently $\\pm\\cos\\frac{\\pi}{10}, \\pm\\cos\\frac{3\\pi}{10}$) [A1]. Using the product of roots, $\\left(\\cos\\frac{\\pi}{10}\\right)\\left(\\cos\\frac{3\\pi}{10}\\right)\\left(-\\cos\\frac{3\\pi}{10}\\right)\\left(-\\cos\\frac{\\pi}{10}\\right) = \\frac{5}{16}$, so $\\left(\\cos\\frac{\\pi}{10}\\cos\\frac{3\\pi}{10}\\right)^2 = \\frac{5}{16}$ [M1]. Since $\\cos\\frac{\\pi}{10} > 0$ and $\\cos\\frac{3\\pi}{10} > 0$, we obtain $\\cos\\frac{\\pi}{10}\\cos\\frac{3\\pi}{10} = \\frac{\\sqrt{5}}{4}$ [A1]. **ECF:** FT student's degree-5 polynomial from (a) if it factors as $\\cos\\theta(16\\cos^4\\theta + b\\cos^2\\theta + c)$ for M1 on setting $\\cos 5\\theta = 0$; the given quartic $16x^4 - 20x^2 + 5 = 0$ may be used directly for the root product M1 and final A1.`
  },
  {
    id: 'tp-9649-1-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-1',
    courseName: 'Polar Complex Numbers, de Moivre & Polar Curves',
    tier: 'prelim',
    marks: 10,
    question: `A polar curve $C$ has equation $r = 2a\\cos 2\\theta$ for $-\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{4}$, where $a > 0$ is a constant.\n(a) [3m] Find the exact polar coordinates of the points on $C$ where the tangent is parallel to the initial line.\n(b) [4m] Find the exact area of the region lying inside $C$ and outside the circle $r = a$.\n(c) [3m] At the point of intersection of $C$ and the circle $r = a$ in the first quadrant, find the exact acute angle between the tangents to the two curves.`,
    rubric: 'Set dy/dtheta = 0 on r = 2a cos 2theta; compute polar difference area on [-pi/6, pi/6]; find tangent gradients at theta = pi/6 and acute angle.',
    modelSolution: `(a) Since $y = r\\sin\\theta = 2a\\cos 2\\theta\\sin\\theta = 2a(\\sin\\theta - 2\\sin^3\\theta)$, differentiating gives $\\frac{dy}{d\\theta} = 2a\\cos\\theta(1 - 6\\sin^2\\theta)$ [M1]. On $\\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$, $\\cos\\theta > 0$, so $\\frac{dy}{d\\theta} = 0 \\implies \\sin\\theta = \\pm\\frac{1}{\\sqrt{6}}$ (both within $\\left[-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right]$, and $\\frac{dx}{d\\theta} \\neq 0$) [M1]. Then $\\cos 2\\theta = 1 - 2\\sin^2\\theta = \\frac{2}{3}$, giving $r = \\frac{4a}{3}$; the points are $\\left(\\frac{4a}{3}, \\arcsin\\frac{1}{\\sqrt{6}}\\right)$ and $\\left(\\frac{4a}{3}, -\\arcsin\\frac{1}{\\sqrt{6}}\\right)$ [A1].\n(b) Intersections of $r = 2a\\cos 2\\theta$ and $r = a$ satisfy $\\cos 2\\theta = \\frac{1}{2} \\implies \\theta = \\pm\\frac{\\pi}{6}$ [B1]. Using symmetry about the initial line, the required area is $A = 2\\cdot\\frac{1}{2}\\int_0^{\\pi/6}\\left(4a^2\\cos^2 2\\theta - a^2\\right)d\\theta$ [M1] $= a^2\\int_0^{\\pi/6}\\left(1 + 2\\cos 4\\theta\\right)d\\theta = a^2\\left[\\theta + \\frac{1}{2}\\sin 4\\theta\\right]_0^{\\pi/6}$ [M1] $= a^2\\left(\\frac{\\pi}{6} + \\frac{\\sqrt{3}}{4}\\right)$ [A1]. **ECF:** Independent of (a); FT student's Q1 intersection angle $\\theta_0 \\in \\left(0, \\frac{\\pi}{4}\\right)$ for the area integral setup M1 and integration M1.\n(c) At $\\theta = \\frac{\\pi}{6}$, for $C$: $\\frac{dx}{d\\theta} = 2a(-2\\sin 2\\theta\\cos\\theta - \\cos 2\\theta\\sin\\theta) = 2a\\left(-\\frac{3}{2} - \\frac{1}{4}\\right) = -\\frac{7a}{2}$ and $\\frac{dy}{d\\theta} = 2a(-2\\sin 2\\theta\\sin\\theta + \\cos 2\\theta\\cos\\theta) = 2a\\left(-\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{4}\\right) = -\\frac{\\sqrt{3}a}{2}$, so $m_1 = \\frac{dy}{dx} = \\frac{\\sqrt{3}}{7}$ [M1]. For the circle $r = a$ at $\\theta = \\frac{\\pi}{6}$, the tangent is perpendicular to the radius vector of gradient $\\frac{1}{\\sqrt{3}}$, so $m_2 = -\\sqrt{3}$ [M1]. Hence $\\tan\\alpha = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| = \\left|\\frac{\\frac{\\sqrt{3}}{7} + \\sqrt{3}}{1 - \\frac{3}{7}}\\right| = 2\\sqrt{3}$, giving acute angle $\\alpha = \\arctan(2\\sqrt{3})$ [A1]. **ECF:** FT student's Q1 intersection angle $\\theta_0$ from (b) for both M1 marks on computing $m_1$ and $m_2$ (or $\\tan\\psi = \\frac{r}{dr/d\\theta}$).`
  },

  // =========================================================================
  // 2. 9649-2 — Integral Geometry & Numerical Methods
  // =========================================================================
  {
    id: 'tp-9649-2-tech',
    pillar: 'h2fm',
    moduleCode: '9649-2',
    courseName: 'Integral Geometry & Numerical Methods',
    tier: 'technical',
    marks: 4,
    question: `Find the exact arc length of the curve $y = \\frac{1}{3}(x^2 + 2)^{3/2}$ from $x = 0$ to $x = 3$.`,
    rubric: 'Differentiate y, simplify 1 + (dy/dx)^2 to a perfect square (x^2 + 1)^2, and integrate from 0 to 3.',
    modelSolution: `Differentiating gives $\\frac{dy}{dx} = \\frac{1}{3}\\cdot\\frac{3}{2}(x^2 + 2)^{1/2}(2x) = x\\sqrt{x^2 + 2}$ [M1]. Then $1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + x^2(x^2 + 2) = x^4 + 2x^2 + 1 = (x^2 + 1)^2$ [M1]. Since $x^2 + 1 > 0$, the arc length is $L = \\int_0^3 (x^2 + 1)\\,dx = \\left[\\frac{x^3}{3} + x\\right]_0^3$ [M1] $= 9 + 3 = 12$ [A1].`
  },
  {
    id: 'tp-9649-2-int',
    pillar: 'h2fm',
    moduleCode: '9649-2',
    courseName: 'Integral Geometry & Numerical Methods',
    tier: 'intermediate',
    marks: 6,
    question: `Consider the equation $f(x) = x^3 - 3x - 1 = 0$.\n(a) [3m] Show that $f(x) = 0$ has a root $\\alpha \\in (1.8, 2)$, and explain why the fixed-point iteration $x_{n+1} = \\frac{x_n^3 - 1}{3}$ fails to converge to $\\alpha$ for starting values near $\\alpha$.\n(b) [3m] Show that the rearranged iteration $x_{n+1} = (3x_n + 1)^{1/3}$ converges to $\\alpha$ for any starting value $x_0 \\in [1.8, 2]$. Starting with $x_0 = 2$, compute $x_1$ and $x_2$ to $5$ decimal places, and state whether the convergence is monotonic or oscillatory.`,
    rubric: 'Sign change on (1.8, 2) + |g1\'(x)| > 1 divergence; verify 0 < g2\'(x) < 1 on [1.8, 2] for monotonic convergence and compute x1, x2.',
    modelSolution: `(a) $f$ is continuous on $[1.8, 2]$, with $f(1.8) = 5.832 - 5.4 - 1 = -0.568 < 0$ and $f(2) = 8 - 6 - 1 = 1 > 0$; by the Intermediate Value Theorem there is a root $\\alpha \\in (1.8, 2)$ [B1]. For $g_1(x) = \\frac{x^3 - 1}{3}$, we have $g_1'(x) = x^2$ [M1]. For all $x \\in (1.8, 2)$, $|g_1'(x)| = x^2 > 3.24 > 1$, so the iteration diverges away from $\\alpha$ [A1].\n(b) Let $g_2(x) = (3x + 1)^{1/3}$, so $g_2'(x) = (3x + 1)^{-2/3}$ [M1]. For $x \\in [1.8, 2]$, $3x + 1 \\in [6.4, 7]$, so $0 < g_2'(x) \\le 6.4^{-2/3} \\approx 0.2901 < 1$; since $g_2([1.8, 2]) \\subseteq [1.8, 2]$ (as $g_2(1.8) \\approx 1.8566$ and $g_2(2) \\approx 1.9129$), the iteration converges monotonically (staircase convergence) to $\\alpha$ [A1]. With $x_0 = 2$: $x_1 = 7^{1/3} \\approx 1.91293$ and $x_2 = (3x_1 + 1)^{1/3} \\approx 1.88884$, with monotonic convergence [A1]. **ECF:** Independent of (a); allow M1 for correct derivative $g_2'(x)$ even if the mapping into $[1.8, 2]$ was omitted, and award A1 for accurate $x_1, x_2$ and stating monotonic convergence.`
  },
  {
    id: 'tp-9649-2-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-2',
    courseName: 'Integral Geometry & Numerical Methods',
    tier: 'prelim',
    marks: 10,
    question: `A curve $C$ is defined by $y = \\frac{x^3}{6} + \\frac{1}{2x}$ for $1 \\le x \\le 2$.\n(a) [3m] Find the exact arc length $L$ of $C$.\n(b) [4m] Find the exact surface area generated when $C$ is rotated through $2\\pi$ radians about the $x$-axis.\n(c) [3m] Use Simpson's Rule with $4$ equal subintervals to estimate $L$ to $5$ decimal places, and prove that the Trapezium Rule with $4$ equal subintervals would strictly overestimate $L$.`,
    rubric: 'Simplify ds to (x^2/2 + 1/(2x^2)) dx for L = 17/12; integrate 2pi y ds for S = 47pi/16; apply Simpson\'s Rule (4 strips) and prove convexity of integrand.',
    modelSolution: `(a) $\\frac{dy}{dx} = \\frac{x^2}{2} - \\frac{1}{2x^2}$, so $1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + \\frac{x^4}{4} - \\frac{1}{2} + \\frac{1}{4x^4} = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$ [M1]. Hence $L = \\int_1^2 \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)dx = \\left[\\frac{x^3}{6} - \\frac{1}{2x}\\right]_1^2$ [M1] $= \\left(\\frac{4}{3} - \\frac{1}{4}\\right) - \\left(\\frac{1}{6} - \\frac{1}{2}\\right) = \\frac{17}{12}$ [A1].\n(b) The surface area is $S = 2\\pi\\int_1^2 y\\sqrt{1 + (y')^2}\\,dx = 2\\pi\\int_1^2 \\left(\\frac{x^3}{6} + \\frac{1}{2x}\\right)\\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)dx$ [M1]. Expanding the integrand gives $2\\pi\\int_1^2 \\left(\\frac{x^5}{12} + \\frac{x}{3} + \\frac{1}{4x^3}\\right)dx$ [M1] $= 2\\pi\\left[\\frac{x^6}{72} + \\frac{x^2}{6} - \\frac{1}{8x^2}\\right]_1^2$ [M1] $= 2\\pi\\left[\\left(\\frac{64}{72} + \\frac{4}{6} - \\frac{1}{32}\\right) - \\left(\\frac{1}{72} + \\frac{1}{6} - \\frac{1}{8}\\right)\\right] = 2\\pi\\left(\\frac{7}{8} + \\frac{1}{2} + \\frac{3}{32}\\right) = \\frac{47\\pi}{16}$ [A1]. **ECF:** FT student's expression for $\\sqrt{1 + (y')^2}$ from (a) for the first two M1 marks provided it integrates cleanly.\n(c) Let $g(x) = \\frac{x^2}{2} + \\frac{1}{2x^2}$ with $h = \\frac{2 - 1}{4} = 0.25$. The ordinates are $g(1) = 1$, $g(1.25) = 1.10125$, $g(1.5) = \\frac{97}{72} \\approx 1.347222$, $g(1.75) \\approx 1.694515$, $g(2) = 2.125$. Simpson's Rule gives $L \\approx \\frac{0.25}{3}\\left[g(1) + 4g(1.25) + 2g(1.5) + 4g(1.75) + g(2)\\right]$ [M1] $\\approx 1.41688$ (to $5$ d.p.) [A1]. Differentiating twice, $g''(x) = 1 + \\frac{3}{x^4} > 0$ for all $x \\in [1, 2]$, so $g$ is strictly convex (concave upward) on $[1, 2]$; every secant chord lies strictly above the curve, so the Trapezium Rule strictly overestimates $L$ [A1]. **ECF:** FT student's integrand $g(x)$ from (a) for Simpson's Rule M1 if evaluated at $x = 1, 1.25, 1.5, 1.75, 2$.`
  },

  // =========================================================================
  // 3. 9649-3 — Multivariable Calculus (Functions of Two Variables)
  // =========================================================================
  {
    id: 'tp-9649-3-tech',
    pillar: 'h2fm',
    moduleCode: '9649-3',
    courseName: 'Multivariable Calculus (Functions of Two Variables)',
    tier: 'technical',
    marks: 4,
    question: `Find the Cartesian equation of the tangent plane to the surface $z = x^2 y - 3xy^2 + 4$ at the point $(2, 1, 2)$. Hence estimate the value of $z$ when $x = 2.02$ and $y = 0.99$.`,
    rubric: 'Compute partial derivatives zx and zy at (2, 1), form the tangent plane equation, and apply linear approximation.',
    modelSolution: `Computing first partial derivatives: $z_x = 2xy - 3y^2$ and $z_y = x^2 - 6xy$ [M1]. At $(2, 1)$, $z_x(2, 1) = 4 - 3 = 1$ and $z_y(2, 1) = 4 - 12 = -8$ [A1]. The tangent plane is $z - 2 = 1(x - 2) - 8(y - 1)$, which simplifies to $x - 8y - z + 8 = 0$ [A1]. Using linear approximation with $\\Delta x = 0.02$ and $\\Delta y = -0.01$: $z(2.02, 0.99) \\approx 2 + 1(0.02) - 8(-0.01) = 2.10$ [A1].`
  },
  {
    id: 'tp-9649-3-int',
    pillar: 'h2fm',
    moduleCode: '9649-3',
    courseName: 'Multivariable Calculus (Functions of Two Variables)',
    tier: 'intermediate',
    marks: 6,
    question: `Consider the function $f(x, y) = x^3 + y^3 - 3xy$ for $(x, y) \\in \\mathbb{R}^2$.\n(a) [3m] Find the coordinates of all stationary points of $f$.\n(b) [3m] Classify each stationary point, and determine whether $f$ has a global minimum on $\\mathbb{R}^2$.`,
    rubric: 'Solve fx = fy = 0 for (0, 0) and (1, 1); apply second-derivative Hessian test; show unboundedness along y = 0.',
    modelSolution: `(a) Setting first partial derivatives to zero: $f_x = 3x^2 - 3y = 0 \\implies y = x^2$, and $f_y = 3y^2 - 3x = 0 \\implies y^2 = x$ [M1]. Substituting gives $x^4 - x = 0 \\implies x(x - 1)(x^2 + x + 1) = 0$ [M1]. Since $x^2 + x + 1 > 0$ for all $x \\in \\mathbb{R}$, the real solutions are $x = 0$ and $x = 1$, giving stationary points $(0, 0)$ and $(1, 1)$ [A1].\n(b) The second partial derivatives are $f_{xx} = 6x$, $f_{yy} = 6y$ and $f_{xy} = -3$, so the discriminant is $D = f_{xx}f_{yy} - f_{xy}^2 = 36xy - 9$ [M1]. At $(0, 0)$, $D = -9 < 0$, so $(0, 0)$ is a saddle point; at $(1, 1)$, $D = 27 > 0$ and $f_{xx} = 6 > 0$, so $(1, 1)$ is a local minimum [A1]. However, $f$ has no global minimum on $\\mathbb{R}^2$: along the line $y = 0$, $f(x, 0) = x^3 \\to -\\infty$ as $x \\to -\\infty$ [B1]. **ECF:** FT student's stationary points from (a) for M1 (computing $D$) and A1 (correct classification consistent with their points).`
  },
  {
    id: 'tp-9649-3-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-3',
    courseName: 'Multivariable Calculus (Functions of Two Variables)',
    tier: 'prelim',
    marks: 10,
    question: `Let $u(x, y)$ be a twice continuously differentiable function, and introduce polar coordinates $x = r\\cos\\theta$, $y = r\\sin\\theta$ ($r > 0$).\n(a) [3m] Express $\\frac{\\partial u}{\\partial r}$ and $\\frac{\\partial u}{\\partial \\theta}$ in terms of $r, \\theta, \\frac{\\partial u}{\\partial x}$ and $\\frac{\\partial u}{\\partial y}$, and deduce that $\\left(\\frac{\\partial u}{\\partial x}\\right)^2 + \\left(\\frac{\\partial u}{\\partial y}\\right)^2 = \\left(\\frac{\\partial u}{\\partial r}\\right)^2 + \\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial \\theta}\\right)^2$.\n(b) [4m] Suppose $u = r^n\\cos(n\\theta)$ for a positive integer $n$. Find $\\frac{\\partial u}{\\partial r}$, $\\frac{\\partial^2 u}{\\partial r^2}$ and $\\frac{\\partial^2 u}{\\partial \\theta^2}$, and verify that $\\frac{\\partial^2 u}{\\partial r^2} + \\frac{1}{r}\\frac{\\partial u}{\\partial r} + \\frac{1}{r^2}\\frac{\\partial^2 u}{\\partial \\theta^2} = 0$.\n(c) [3m] In the case $n = 2$, express $u$ in Cartesian form, and find the exact absolute maximum and absolute minimum values of $g(x, y) = u(x, y) + 2x$ on the closed disc $x^2 + y^2 \\le 4$, stating the points where each is attained.`,
    rubric: 'Apply multivariable chain rule in polar form; verify polar Laplace equation for r^n cos(n theta); optimise g = x^2 - y^2 + 2x on interior and boundary of x^2 + y^2 <= 4.',
    modelSolution: `(a) Using the multivariable chain rule, $u_r = u_x\\frac{\\partial x}{\\partial r} + u_y\\frac{\\partial y}{\\partial r} = u_x\\cos\\theta + u_y\\sin\\theta$ [M1], and $u_\\theta = u_x\\frac{\\partial x}{\\partial \\theta} + u_y\\frac{\\partial y}{\\partial \\theta} = -r\\sin\\theta\\,u_x + r\\cos\\theta\\,u_y$ [M1]. Squaring and adding $u_r^2 + \\frac{1}{r^2}u_\\theta^2 = (u_x\\cos\\theta + u_y\\sin\\theta)^2 + (-u_x\\sin\\theta + u_y\\cos\\theta)^2 = u_x^2(\\cos^2\\theta + \\sin^2\\theta) + u_y^2(\\sin^2\\theta + \\cos^2\\theta) = u_x^2 + u_y^2$ [A1].\n(b) Differentiating $u = r^n\\cos(n\\theta)$ partially: $u_r = nr^{n-1}\\cos(n\\theta)$ [B1], $u_{rr} = n(n-1)r^{n-2}\\cos(n\\theta)$ [B1], and $u_\\theta = -nr^n\\sin(n\\theta) \\implies u_{\\theta\\theta} = -n^2 r^n\\cos(n\\theta)$ [M1]. Substituting into the expression gives $u_{rr} + \\frac{1}{r}u_r + \\frac{1}{r^2}u_{\\theta\\theta} = \\left[n(n-1) + n - n^2\\right]r^{n-2}\\cos(n\\theta) = 0$ [A1]. **ECF:** Independent of (a); FT student's $u_r$ for $u_{rr}$ if differentiated correctly.\n(c) For $n = 2$, $u = r^2\\cos 2\\theta = r^2(\\cos^2\\theta - \\sin^2\\theta) = x^2 - y^2$, so $g(x, y) = x^2 - y^2 + 2x$ [B1]. Interior stationary points satisfy $g_x = 2x + 2 = 0$ and $g_y = -2y = 0$, giving $(-1, 0)$ inside the disc with $g(-1, 0) = -1$ [M1]. On the boundary $x^2 + y^2 = 4$, $y^2 = 4 - x^2$ ($x \\in [-2, 2]$), so $g = 2x^2 + 2x - 4 = 2\\left(x + \\frac{1}{2}\\right)^2 - \\frac{9}{2}$. Checking endpoints and critical point on $[-2, 2]$: $g(2, 0) = 8$, $g(-2, 0) = 0$, and $g\\left(-\\frac{1}{2}, \\pm\\frac{\\sqrt{15}}{2}\\right) = -\\frac{9}{2}$. Comparing interior and boundary values, the absolute maximum is $8$ at $(2, 0)$ and the absolute minimum is $-\\frac{9}{2}$ at $\\left(-\\frac{1}{2}, \\pm\\frac{\\sqrt{15}}{2}\\right)$ [A1]. **ECF:** Independent of (a)–(b); FT student's Cartesian $u(x, y)$ for M1 on interior/boundary critical point setup.`
  },

  // =========================================================================
  // 4. 9649-4 — Linear Algebra, Recurrence Relations & Further DEs
  // =========================================================================
  {
    id: 'tp-9649-4-tech',
    pillar: 'h2fm',
    moduleCode: '9649-4',
    courseName: 'Linear Algebra, Recurrence Relations & Further DEs',
    tier: 'technical',
    marks: 4,
    question: `Solve the recurrence relation $u_{n+2} - 5u_{n+1} + 6u_n = 4^n$ for integers $n \\ge 0$, given that $u_0 = 1$ and $u_1 = 4$.`,
    rubric: 'Solve auxiliary quadratic, find particular solution k 4^n, and determine constants from u0 and u1.',
    modelSolution: `The auxiliary equation $r^2 - 5r + 6 = 0$ has roots $r = 2, 3$, so the complementary solution is $u_n^{(c)} = A\\cdot 2^n + B\\cdot 3^n$ [M1]. Trying a particular solution $u_n^{(p)} = k\\cdot 4^n$ gives $k(16 - 20 + 6)4^n = 4^n \\implies 2k = 1 \\implies k = \\frac{1}{2}$ [M1]. Thus $u_n = A\\cdot 2^n + B\\cdot 3^n + \\frac{1}{2}\\cdot 4^n$. Using $u_0 = 1$ and $u_1 = 4$ gives $A + B = \\frac{1}{2}$ and $2A + 3B = 2$ [M1]. Solving yields $A = -\\frac{1}{2}$ and $B = 1$, so $u_n = -\\frac{1}{2}\\cdot 2^n + 3^n + \\frac{1}{2}\\cdot 4^n$ [A1].`
  },
  {
    id: 'tp-9649-4-int',
    pillar: 'h2fm',
    moduleCode: '9649-4',
    courseName: 'Linear Algebra, Recurrence Relations & Further DEs',
    tier: 'intermediate',
    marks: 7,
    question: `(a) [4m] Find the general solution of the differential equation $\\frac{d^2y}{dx^2} - 4\\frac{dy}{dx} + 4y = 6e^{2x} + 8x$.\n(b) [3m] Find the particular solution satisfying $y(0) = 1$ and $y'(0) = 0$, and state the equation of the oblique asymptote of this solution curve as $x \\to -\\infty$.`,
    rubric: 'Handle repeated root r = 2 with x^2 e^{2x} trial PI + linear PI; apply ICs for A = -1, B = 0; deduce oblique asymptote y = 2x + 2 as x -> -infinity.',
    modelSolution: `(a) The auxiliary equation $m^2 - 4m + 4 = 0$ has repeated root $m = 2$, giving complementary function $y_c = (A + Bx)e^{2x}$ [B1]. For the particular integral, since $e^{2x}$ and $xe^{2x}$ are in $y_c$, try $y_p = Cx^2 e^{2x} + px + q$ [M1]. Computing $y_p' = (2Cx^2 + 2Cx)e^{2x} + p$ and $y_p'' = (4Cx^2 + 8Cx + 2C)e^{2x}$, substitution gives $2Ce^{2x} + 4px + (4q - 4p) = 6e^{2x} + 8x$ [M1]. Equating coefficients yields $C = 3$, $p = 2$ and $q = 2$, so the general solution is $y = (A + Bx + 3x^2)e^{2x} + 2x + 2$ [A1].\n(b) From $y(0) = 1$: $A + 2 = 1 \\implies A = -1$ [M1]. Differentiating gives $y'(x) = (2A + B + (2B + 6)x + 6x^2)e^{2x} + 2$; from $y'(0) = 0$: $2(-1) + B + 2 = 0 \\implies B = 0$, so $y = (3x^2 - 1)e^{2x} + 2x + 2$ [A1]. As $x \\to -\\infty$, $(3x^2 - 1)e^{2x} \\to 0$, so the oblique asymptote is $y = 2x + 2$ [B1]. **ECF:** FT student's general solution from (a) for M1 (applying $y(0)=1, y'(0)=0$) and B1 (linear part $px + q$ as oblique asymptote if exponential part vanishes as $x \\to -\\infty$).`
  },
  {
    id: 'tp-9649-4-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-4',
    courseName: 'Linear Algebra, Recurrence Relations & Further DEs',
    tier: 'prelim',
    marks: 10,
    question: `Let $A = \\begin{pmatrix} 5 & -2 \\\\ 3 & 0 \\end{pmatrix}$.\n(a) [3m] Find the eigenvalues and corresponding eigenvectors of $A$, and write down matrices $P$ and $D$ such that $A = PDP^{-1}$.\n(b) [4m] Two sequences $\\{x_n\\}$ and $\\{y_n\\}$ satisfy $x_{n+1} = 5x_n - 2y_n$ and $y_{n+1} = 3x_n$ for all integers $n \\ge 0$, with $x_0 = 4$ and $y_0 = 5$. Find exact closed-form expressions for $x_n$ and $y_n$ in terms of $n$.\n(c) [3m] Find $\\lim_{n\\to\\infty} \\frac{x_n}{y_n}$ for the sequence in (b). Determine the set of all non-zero initial vectors $\\begin{pmatrix} x_0 \\\\ y_0 \\end{pmatrix}$ for which $\\lim_{n\\to\\infty} \\frac{x_n}{y_n}$ takes a different value, stating that value and interpreting both limits geometrically in terms of invariant lines of $A$.`,
    rubric: 'Diagonalise A with eigenvalues 2 and 3; solve coupled recurrence via P D^n P^{-1} u0; analyse dominant eigenline y = x vs subdominant eigenline 3x = 2y.',
    modelSolution: `(a) $\\det(A - \\lambda I) = \\lambda^2 - 5\\lambda + 6 = (\\lambda - 2)(\\lambda - 3) = 0$, giving eigenvalues $\\lambda_1 = 2$ and $\\lambda_2 = 3$ [M1]. For $\\lambda_1 = 2$, $(A - 2I)\\mathbf{v} = \\mathbf{0}$ gives $3x - 2y = 0$, so $\\mathbf{v}_1 = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$; for $\\lambda_2 = 3$, $(A - 3I)\\mathbf{v} = \\mathbf{0}$ gives $x - y = 0$, so $\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ [A1]. Hence $P = \\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix}$ and $D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ (with columns matched to eigenvalues) [A1].\n(b) Writing $\\mathbf{u}_n = \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$, we have $\\mathbf{u}_n = A^n\\mathbf{u}_0 = PD^nP^{-1}\\mathbf{u}_0$ [M1]. Computing $P^{-1} = \\frac{1}{-1}\\begin{pmatrix} 1 & -1 \\\\ -3 & 2 \\end{pmatrix} = \\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix}$ [M1], we get $P^{-1}\\mathbf{u}_0 = \\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ [M1]. Thus $\\mathbf{u}_n = \\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix}\\begin{pmatrix} 2^n \\\\ 2\\cdot 3^n \\end{pmatrix} = \\begin{pmatrix} 2^{n+1} + 2\\cdot 3^n \\\\ 3\\cdot 2^n + 2\\cdot 3^n \\end{pmatrix}$, so $x_n = 2^{n+1} + 2\\cdot 3^n$ and $y_n = 3\\cdot 2^n + 2\\cdot 3^n$ [A1]. **ECF:** FT student's invertible $P$ and diagonal $D$ from (a) for all three M1 marks.\n(c) Dividing numerator and denominator by $3^n$, $\\lim_{n\\to\\infty}\\frac{x_n}{y_n} = \\lim_{n\\to\\infty}\\frac{2(2/3)^n + 2}{3(2/3)^n + 2} = 1$ [B1]. For a general initial vector $\\mathbf{u}_0 = c_1\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} + c_2\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, $\\mathbf{u}_n = c_1 2^n\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} + c_2 3^n\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$; if $c_2 \\neq 0$ the limit is $1$, whereas if $c_2 = 0$ and $c_1 \\neq 0$ (i.e., $\\mathbf{u}_0 = k\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ for $k \\in \\mathbb{R}\\setminus\\{0\\}$), the limit is $\\frac{2}{3}$ [M1]. Geometrically, $y = x$ and $3x - 2y = 0$ are the two invariant lines of $A$ through the origin; trajectories starting on the invariant line $3x - 2y = 0$ remain on it with constant ratio $\\frac{2}{3}$, while all other trajectories are pulled asymptotically toward the dominant invariant line $y = x$ (corresponding to the larger eigenvalue $3$) [A1]. **ECF:** FT student's expressions for $x_n, y_n$ from (b) for B1, and FT student's eigenvectors from (a) for M1 and A1.`
  },

  // =========================================================================
  // 5. 9649-3.1 — Further Discrete RVs: Poisson & Geometric
  // =========================================================================
  {
    id: 'tp-9649-3.1-tech',
    pillar: 'h2fm',
    moduleCode: '9649-3.1',
    courseName: 'Further Discrete RVs: Poisson & Geometric',
    tier: 'technical',
    marks: 3,
    question: `Calls arrive at a support desk independently and at a constant average rate of $2.4$ calls per $10$-minute interval. Find the probability that in a randomly chosen $15$-minute interval, at least $3$ calls arrive, giving your answer to $4$ decimal places.`,
    rubric: 'Scale rate to lambda = 3.6 for 15 minutes, identify Po(3.6), and compute 1 - P(X <= 2) = 0.6973.',
    modelSolution: `Let $X$ be the number of calls arriving in a $15$-minute interval. Scaling the rate gives $\\lambda = 2.4 \\times \\frac{15}{10} = 3.6$, so $X \\sim \\operatorname{Po}(3.6)$ [M1]. Then $P(X \\ge 3) = 1 - P(X \\le 2) = 1 - e^{-3.6}\\left(1 + 3.6 + \\frac{3.6^2}{2!}\\right)$ [M1] $= 1 - 11.08e^{-3.6} \\approx 0.6973$ (to $4$ d.p.) [A1].`
  },
  {
    id: 'tp-9649-3.1-int',
    pillar: 'h2fm',
    moduleCode: '9649-3.1',
    courseName: 'Further Discrete RVs: Poisson & Geometric',
    tier: 'intermediate',
    marks: 6,
    question: `A quality inspector tests microchips one by one independently; each chip has a constant probability $p$ ($0 < p < 1$) of being defective. Let $N$ be the number of chips tested up to and including the first defective chip.\n(a) [2m] Given that $P(N > 3) = 0.512$, find the exact value of $p$.\n(b) [2m] Find the exact probability that the inspector tests more than $5$ chips given that the first $2$ chips tested are not defective.\n(c) [2m] Find the exact value of $\\operatorname{Var}(2N - 3)$.`,
    rubric: 'Identify N ~ Geo(p), solve (1-p)^3 = 0.512 for p = 0.2; apply memorylessness for P(N > 5 | N > 2) = 0.512; compute 4 Var(N) = 80.',
    modelSolution: `(a) Here $N \\sim \\operatorname{Geo}(p)$, so $P(N > 3) = (1 - p)^3 = 0.512$ [M1]. Taking cube roots gives $1 - p = 0.8 \\implies p = 0.2$ [A1].\n(b) Using the memoryless property (or conditional probability), $P(N > 5 \\mid N > 2) = \\frac{P(N > 5)}{P(N > 2)} = \\frac{(1 - p)^5}{(1 - p)^2} = (1 - p)^3$ [M1] $= 0.512$ [A1]. **ECF:** Independent of (a) if using the given $P(N > 3) = 0.512$, or FT student's $p \\in (0, 1)$ from (a) for $(1 - p)^3$.\n(c) For $N \\sim \\operatorname{Geo}(0.2)$, $\\operatorname{Var}(N) = \\frac{1 - p}{p^2} = \\frac{0.8}{0.04} = 20$ [M1]. Hence $\\operatorname{Var}(2N - 3) = 2^2\\operatorname{Var}(N) = 4(20) = 80$ [A1]. **ECF:** FT student's $p \\in (0, 1)$ from (a) for M1 ($\\frac{1-p}{p^2}$) and A1 ($4\\operatorname{Var}(N)$).`
  },
  {
    id: 'tp-9649-3.1-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-3.1',
    courseName: 'Further Discrete RVs: Poisson & Geometric',
    tier: 'prelim',
    marks: 9,
    question: `Two independent automated scanners $A$ and $B$ detect server anomalies independently at constant average rates of $1.5$ per hour and $\\lambda$ per hour respectively.\n(a) [3m] In a randomly chosen $2$-hour window, the probability that scanner $A$ detects exactly $2$ anomalies and scanner $B$ detects none is $\\frac{9}{2}e^{-5}$. Find the exact value of $\\lambda$.\n(b) [3m] Given that the two scanners together detect a total of $3$ anomalies in a $1$-hour window, find the exact probability that scanner $A$ detected at least $2$ of them.\n(c) [3m] The system triggers an alert in any $1$-hour window in which the combined number of anomalies detected by $A$ and $B$ is at least $4$. Consecutive $1$-hour windows are monitored independently. Find the expected number of $1$-hour windows monitored up to and including the first alert, giving your answer to $3$ significant figures.`,
    rubric: 'Solve independent Po(3) and Po(2lambda) product for lambda = 1; compute conditional probability P(A1 >= 2 | A1 + B1 = 3) = 81/125; model alert waiting time as Geo(p) with E(W) = 1/p.',
    modelSolution: `(a) In a $2$-hour window, $A_2 \\sim \\operatorname{Po}(3)$ and $B_2 \\sim \\operatorname{Po}(2\\lambda)$ independently [M1]. Thus $P(A_2 = 2)P(B_2 = 0) = \\frac{3^2 e^{-3}}{2!}\\cdot e^{-2\\lambda} = \\frac{9}{2}e^{-(3 + 2\\lambda)}$ [M1]. Equating to $\\frac{9}{2}e^{-5}$ gives $3 + 2\\lambda = 5 \\implies \\lambda = 1$ [A1].\n(b) In a $1$-hour window, $A_1 \\sim \\operatorname{Po}(1.5)$, $B_1 \\sim \\operatorname{Po}(1)$, and $T = A_1 + B_1 \\sim \\operatorname{Po}(2.5)$ [M1]. Then $P(A_1 \\ge 2 \\mid T = 3) = \\frac{P(A_1 = 2)P(B_1 = 1) + P(A_1 = 3)P(B_1 = 0)}{P(T = 3)}$ [M1] $= \\frac{\\frac{1.5^2 e^{-1.5}}{2}\\cdot e^{-1} + \\frac{1.5^3 e^{-1.5}}{6}\\cdot e^{-1}}{\\frac{2.5^3 e^{-2.5}}{6}} = \\frac{3(1.5)^2(1) + 1.5^3}{2.5^3} = \\frac{10.125}{15.625} = \\frac{81}{125}$ (or $0.648$) [A1]. **ECF:** FT student's $\\lambda > 0$ from (a) for both M1 marks on $T \\sim \\operatorname{Po}(1.5 + \\lambda)$ and the conditional ratio.\n(c) The alert probability in one $1$-hour window is $p = P(T \\ge 4) = 1 - P(T \\le 3) = 1 - e^{-2.5}\\left(1 + 2.5 + \\frac{2.5^2}{2} + \\frac{2.5^3}{6}\\right) \\approx 0.242424$ [M1]. Letting $W$ be the number of windows up to and including the first alert, $W \\sim \\operatorname{Geo}(p)$ [M1], so $E(W) = \\frac{1}{p} \\approx \\frac{1}{0.242424} \\approx 4.13$ (to $3$ s.f.) [A1]. **ECF:** FT student's combined rate $1.5 + \\lambda$ from (a)/(b) for both M1 marks and consistent $1/p$.`
  },

  // =========================================================================
  // 6. 9649-3.2 — Continuous RVs, PDF/CDF, Uniform & Exponential
  // =========================================================================
  {
    id: 'tp-9649-3.2-tech',
    pillar: 'h2fm',
    moduleCode: '9649-3.2',
    courseName: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    tier: 'technical',
    marks: 4,
    question: `A continuous random variable $X$ has probability density function\n$$f(x) = \\begin{cases} k(2x - x^2), & 0 \\le x \\le 2, \\\\ 0, & \\text{otherwise.} \\end{cases}$$\nFind the exact value of $k$ and the exact value of $\\operatorname{Var}(X)$.`,
    rubric: 'Integrate f(x) = 1 for k = 3/4; find E(X) = 1 by symmetry, E(X^2) = 6/5, and Var(X) = 1/5.',
    modelSolution: `Using $\\int_0^2 k(2x - x^2)\\,dx = 1$: $k\\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = k\\left(4 - \\frac{8}{3}\\right) = \\frac{4k}{3} = 1 \\implies k = \\frac{3}{4}$ [M1]. Since $f(x) = \\frac{3}{4}x(2 - x)$ is symmetric about $x = 1$, $E(X) = 1$ [B1]. Next, $E(X^2) = \\frac{3}{4}\\int_0^2 (2x^3 - x^4)\\,dx = \\frac{3}{4}\\left[\\frac{x^4}{2} - \\frac{x^5}{5}\\right]_0^2 = \\frac{3}{4}\\left(8 - \\frac{32}{5}\\right) = \\frac{6}{5}$ [M1]. Therefore $\\operatorname{Var}(X) = E(X^2) - (E(X))^2 = \\frac{6}{5} - 1 = \\frac{1}{5}$ [A1].`
  },
  {
    id: 'tp-9649-3.2-int',
    pillar: 'h2fm',
    moduleCode: '9649-3.2',
    courseName: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    tier: 'intermediate',
    marks: 6,
    question: `The waiting time $T$ (in minutes) between consecutive ferry arrivals has probability density function $f(t) = \\lambda e^{-\\lambda t}$ for $t \\ge 0$, and $0$ otherwise, where $\\lambda > 0$ is a constant.\n(a) [2m] Given that the median waiting time is $5\\ln 2$ minutes, find the exact value of $\\lambda$.\n(b) [2m] Find the exact probability that a commuter who has already waited $3$ minutes will wait more than $8$ minutes in total.\n(c) [2m] Define $Y = e^{-T/5}$. Find the probability density function of $Y$, stating its support clearly.`,
    rubric: 'Solve F(5 ln 2) = 1/2 for lambda = 1/5; apply memorylessness for e^{-1}; use CDF transform to show Y ~ U(0, 1).',
    modelSolution: `(a) The CDF is $F_T(t) = 1 - e^{-\\lambda t}$ for $t \\ge 0$. Setting $F_T(5\\ln 2) = \\frac{1}{2}$ gives $1 - e^{-5\\lambda\\ln 2} = \\frac{1}{2} \\implies 5\\lambda\\ln 2 = \\ln 2$ [M1], hence $\\lambda = \\frac{1}{5}$ [A1].\n(b) Since $T \\sim \\operatorname{Exp}(1/5)$, the memoryless property (or conditional probability) gives $P(T > 8 \\mid T > 3) = \\frac{e^{-8/5}}{e^{-3/5}} = e^{-5/5}$ [M1] $= e^{-1}$ [A1]. **ECF:** FT student's $\\lambda > 0$ from (a) for $e^{-5\\lambda}$.\n(c) Since $T \\ge 0$, $Y = e^{-T/5}$ takes values in $(0, 1]$. For $0 < y \\le 1$: $F_Y(y) = P(e^{-T/5} \\le y) = P(T \\ge -5\\ln y) = e^{-\\frac{1}{5}(-5\\ln y)} = y$ [M1]. Differentiating gives $f_Y(y) = 1$ for $0 < y < 1$, and $0$ otherwise (so $Y \\sim U(0, 1)$) [A1]. **ECF:** FT student's $\\lambda > 0$ from (a) for $F_Y(y) = y^{5\\lambda}$ and $f_Y(y) = 5\\lambda y^{5\\lambda - 1}$ on $(0, 1)$.`
  },
  {
    id: 'tp-9649-3.2-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-3.2',
    courseName: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    tier: 'prelim',
    marks: 9,
    question: `A rod of length $4\\text{ m}$ is cut at a point whose distance $X$ (in metres) from one end is equally likely to take any value in $[0, 4]$. The two resulting pieces form adjacent sides of a rectangle of area $A = X(4 - X)\\text{ m}^2$.\n(a) [3m] Find the exact cumulative distribution function $F_A(a)$ of $A$, stating all intervals clearly.\n(b) [3m] Deduce the probability density function $f_A(a)$ of $A$, and find the exact median and mean of $A$.\n(c) [3m] Three such rods are cut independently. Find the exact probability that at least two of the resulting rectangles have area exceeding $3\\text{ m}^2$, and explain why the median of $A$ is strictly greater than its mean.`,
    rubric: 'Transform X ~ U(0, 4) to A = 4 - (X - 2)^2 for CDF and PDF; find median 3 and mean 8/3; use B(3, 1/2) and negative-skewness explanation.',
    modelSolution: `(a) Here $X \\sim U(0, 4)$ and $A = 4 - (X - 2)^2 \\in [0, 4]$. For $0 \\le a \\le 4$: $F_A(a) = P(A \\le a) = P((X - 2)^2 \\ge 4 - a) = P(|X - 2| \\ge \\sqrt{4 - a})$ [M1]. Since $|X - 2| \\le 2$, the favourable intervals are $[0, 2 - \\sqrt{4 - a}]$ and $[2 + \\sqrt{4 - a}, 4]$ of total length $4 - 2\\sqrt{4 - a}$, giving $F_A(a) = \\frac{4 - 2\\sqrt{4 - a}}{4} = 1 - \\frac{1}{2}\\sqrt{4 - a}$ [M1]. Complete piecewise CDF: $F_A(a) = 0$ for $a < 0$, $1 - \\frac{1}{2}\\sqrt{4 - a}$ for $0 \\le a \\le 4$, and $1$ for $a > 4$ [A1].\n(b) Differentiating $F_A(a)$ gives $f_A(a) = \\frac{1}{4\\sqrt{4 - a}}$ for $0 \\le a < 4$, and $0$ otherwise [B1]. For the median $m$: $1 - \\frac{1}{2}\\sqrt{4 - m} = \\frac{1}{2} \\implies \\sqrt{4 - m} = 1 \\implies m = 3$ [A1]. For the mean: $E(A) = E(4X - X^2) = 4E(X) - (\\operatorname{Var}(X) + (E(X))^2) = 4(2) - \\left(\\frac{16}{12} + 4\\right) = \\frac{8}{3}$ [A1]. **ECF:** FT student's $F_A(a)$ from (a) for B1 (differentiation) and A1 (solving $F_A(m) = \\frac{1}{2}$); $E(A) = \\frac{8}{3}$ is independent of (a).\n(c) Since $m = 3$, $P(A > 3) = \\frac{1}{2}$. Let $W$ be the number of rectangles (out of $3$) with $A > 3$, so $W \\sim B\\left(3, \\frac{1}{2}\\right)$ [M1]. Then $P(W \\ge 2) = \\binom{3}{2}\\left(\\frac{1}{2}\\right)^3 + \\left(\\frac{1}{2}\\right)^3 = \\frac{4}{8} = \\frac{1}{2}$ [A1]. Because $f_A(a) = \\frac{1}{4\\sqrt{4 - a}}$ is strictly increasing on $[0, 4)$ and concentrates probability mass near $4$ with a long left tail toward $0$, the distribution of $A$ is negatively skewed, pulling the mean below the median [B1]. **ECF:** FT student's $p = 1 - F_A(3)$ from (a) for M1 ($W \\sim B(3, p)$) and A1 ($3p^2(1-p) + p^3$).`
  },

  // =========================================================================
  // 7. 9649-3.3 — Hypothesis Testing (t, Chi-Squared) & Confidence Intervals
  // =========================================================================
  {
    id: 'tp-9649-3.3-tech',
    pillar: 'h2fm',
    moduleCode: '9649-3.3',
    courseName: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals',
    tier: 'technical',
    marks: 4,
    question: `A random sample of $10$ precision bolts has lengths $x$ (in mm) summarised by $\\sum x = 502.0$ and $\\sum x^2 = 25204.0$. Calculate a $95\\%$ confidence interval for the population mean bolt length $\\mu$ (giving endpoints to $2$ decimal places), and state one assumption about the population required for your interval to be valid.`,
    rubric: 'Compute x-bar = 50.2 and unbiased s^2 = 0.4; apply t(9, 0.025) = 2.2622 for (49.75, 50.65); state normality assumption.',
    modelSolution: `The sample mean is $\\bar{x} = \\frac{502.0}{10} = 50.2$, and the unbiased estimate of population variance is $s^2 = \\frac{1}{9}\\left(25204.0 - \\frac{502.0^2}{10}\\right) = \\frac{3.6}{9} = 0.4$ [M1]. With $\\nu = 10 - 1 = 9$ degrees of freedom, the critical value is $t_{9, 0.025} = 2.2622$ [B1]. The $95\\%$ confidence interval is $50.2 \\pm 2.2622\\sqrt{\\frac{0.4}{10}} = 50.2 \\pm 0.4524 = (49.75, 50.65)$ (to $2$ d.p.) [A1]. Required assumption: the population of bolt lengths is normally distributed [B1].`
  },
  {
    id: 'tp-9649-3.3-int',
    pillar: 'h2fm',
    moduleCode: '9649-3.3',
    courseName: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals',
    tier: 'intermediate',
    marks: 7,
    question: `Eight athletes each run a $400\\text{ m}$ sprint before ($x$) and after ($y$) a $6$-week training block. Letting $d = x - y$ denote the reduction in sprint time (in seconds), the sample satisfies $\\sum d = 4.8$ and $\\sum d^2 = 5.68$.\n(a) [5m] Test at the $5\\%$ significance level whether the training block reduces the mean $400\\text{ m}$ sprint time, stating clearly any assumption required for your test to be valid.\n(b) [2m] Explain why analysing the paired differences $d$ is preferable to treating the before and after sprint times as two independent samples.`,
    rubric: 'Conduct 1-tailed paired t-test (nu = 7, t = 2.683 > 1.895, reject H0) stating normality of differences; explain elimination of between-athlete variability.',
    modelSolution: `(a) Let $\\mu_D$ be the population mean reduction in sprint time. Hypotheses: $H_0: \\mu_D = 0$ versus $H_1: \\mu_D > 0$ (one-tailed, $\\alpha = 0.05$) [B1]. Required assumption: the population of differences $D$ is normally distributed [B1]. Sample statistics: $\\bar{d} = \\frac{4.8}{8} = 0.6$ and $s_d^2 = \\frac{1}{7}\\left(5.68 - \\frac{4.8^2}{8}\\right) = \\frac{2.80}{7} = 0.4$ [M1]. Under $H_0$, $T = \\frac{\\bar{D}}{S_D/\\sqrt{8}} \\sim t_7$; the test statistic is $t_{\\text{calc}} = \\frac{0.6}{\\sqrt{0.4/8}} = \\frac{0.6}{\\sqrt{0.05}} \\approx 2.683$ [A1]. Since $t_{\\text{calc}} = 2.683 > t_{7, 0.05} = 1.895$ (equivalently $p\\text{-value} \\approx 0.0156 < 0.05$), we reject $H_0$: there is sufficient evidence at the $5\\%$ level that the training block reduces mean sprint time [A1].\n(b) Each athlete's before and after times are naturally dependent (correlated), violating the independence assumption of a two-sample test [B1]. Pairing eliminates between-athlete variation in baseline speed, reducing the error variance and making the test more sensitive to the training effect [B1]. **ECF:** Independent of (a).`
  },
  {
    id: 'tp-9649-3.3-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-3.3',
    courseName: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals',
    tier: 'prelim',
    marks: 10,
    question: `A logistics hub records the number of damaged parcels per delivery van across $100$ randomly selected vans:\n\n| Damaged parcels ($x$) | $0$ | $1$ | $2$ | $3$ | $\\ge 4$ |\n| :--- | :---: | :---: | :---: | :---: | :---: |\n| Number of vans ($O$) | $30$ | $35$ | $23$ | $9$ | $3$ |\n\n(a) [2m] The hub manager proposes that damaged parcels occur independently and at a constant average rate $\\mu$ per van. Treating the "$\\ge 4$" category as $4$ damaged parcels, calculate an estimate $\\hat{\\mu}$ of $\\mu$.\n(b) [6m] Test the manager's model at the $5\\%$ significance level, combining adjacent categories where necessary so that every expected frequency is at least $5$.\n(c) [2m] Explain why the test in (b) has $2$ degrees of freedom rather than $4$, and state one practical limitation of treating the "$\\ge 4$" category as $4$ when estimating $\\mu$.`,
    rubric: 'Estimate mu = 1.2; run chi-squared GoF against Po(1.2) merging x=3 and >=4 (nu = 2, chi^2 = 0.117 < 5.991, do not reject H0); explain df = 4 - 1 - 1 and underestimation bias.',
    modelSolution: `(a) $\\hat{\\mu} = \\frac{0(30) + 1(35) + 2(23) + 3(9) + 4(3)}{100} = \\frac{120}{100}$ [M1] $= 1.2$ [A1].\n(b) $H_0$: The number of damaged parcels per van follows a Poisson distribution (with unknown mean $\\mu$) versus $H_1$: It does not follow a Poisson distribution [B1]. Using $\\hat{\\mu} = 1.2$, the expected frequencies $E_x = 100\\cdot\\frac{1.2^x e^{-1.2}}{x!}$ are $E_0 = 30.119$, $E_1 = 36.143$, $E_2 = 21.686$, $E_3 = 8.674$, and $E_{\\ge 4} = 100 - 96.623 = 3.377$ [M1]. Since $E_{\\ge 4} = 3.377 < 5$, combine $x = 3$ and $x \\ge 4$ into "$\\ge 3$" with $O_{\\ge 3} = 12$ and $E_{\\ge 3} = 12.051 \\ge 5$ [M1]. The test statistic is $\\chi^2_{\\text{calc}} = \\frac{(30 - 30.119)^2}{30.119} + \\frac{(35 - 36.143)^2}{36.143} + \\frac{(23 - 21.686)^2}{21.686} + \\frac{(12 - 12.051)^2}{12.051}$ [M1] $\\approx 0.0005 + 0.0361 + 0.0796 + 0.0002 = 0.1165$ (or $0.117$ to $3$ s.f.) [A1]. With $\\nu = 4 - 1 - 1 = 2$ degrees of freedom, the $5\\%$ critical value is $\\chi^2_{2, 0.05} = 5.991$. Since $0.1165 < 5.991$, do not reject $H_0$: there is insufficient evidence at the $5\\%$ level to reject the manager's model [A1]. **ECF:** FT student's $\\hat{\\mu} > 0$ from (a) for all three M1 marks on expected frequencies, class merging, and $\\chi^2_{\\text{calc}}$ setup.\n(c) After merging the last two classes there are $4$ categories; we lose $1$ degree of freedom because the total frequency is fixed at $100$, and $1$ more because $\\mu$ was estimated from the sample, leaving $\\nu = 4 - 1 - 1 = 2$ [B1]. Treating "$\\ge 4$" as $4$ will underestimate $\\mu$ if any vans had $5$ or more damaged parcels [B1]. **ECF:** Independent of (a)–(b).`
  },

  // =========================================================================
  // 8. 9649-3.4 — Non-Parametric Tests: Sign & Wilcoxon Signed-Rank
  // =========================================================================
  {
    id: 'tp-9649-3.4-tech',
    pillar: 'h2fm',
    moduleCode: '9649-3.4',
    courseName: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    tier: 'technical',
    marks: 4,
    question: `A botanist claims that the median height of a rare orchid species is $24.0\\text{ cm}$. A random sample of $12$ orchids has heights (in cm):\n$$21.4,\\; 22.8,\\; 24.0,\\; 25.1,\\; 26.3,\\; 27.0,\\; 27.5,\\; 28.2,\\; 29.1,\\; 30.4,\\; 31.0,\\; 33.6.$$\nWithout assuming that the population distribution is symmetric, test at the $5\\%$ significance level whether the median height exceeds $24.0\\text{ cm}$.`,
    rubric: 'Conduct 1-tailed Sign test discarding tie 24.0 (n = 11, S+ = 9), compute exact p-value 67/2048 = 0.0327 < 0.05, reject H0.',
    modelSolution: `Let $m$ be the population median height. Hypotheses: $H_0: m = 24.0$ versus $H_1: m > 24.0$ (one-tailed, $\\alpha = 0.05$) [B1]. Discarding the observation equal to $24.0$ leaves $n = 11$ non-zero differences: $2$ negative ($21.4, 22.8$) and $9$ positive, so $S_+ = 9$ [M1]. Under $H_0$, $S_+ \\sim B(11, 0.5)$, giving $p\\text{-value} = P(S_+ \\ge 9) = \\frac{\\binom{11}{9} + \\binom{11}{10} + \\binom{11}{11}}{2^{11}} = \\frac{67}{2048} \\approx 0.0327$ [A1]. Since $0.0327 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ level that the median orchid height exceeds $24.0\\text{ cm}$ [A1].`
  },
  {
    id: 'tp-9649-3.4-int',
    pillar: 'h2fm',
    moduleCode: '9649-3.4',
    courseName: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    tier: 'intermediate',
    marks: 7,
    question: `A sleep clinic measures the reaction time (in ms) of $9$ volunteers under two lighting conditions, $A$ and $B$. The paired differences $d = t_A - t_B$ are:\n$$-18,\\; -7,\\; 4,\\; 11,\\; 15,\\; 23,\\; 29,\\; 34,\\; 41.$$\n(a) [5m] Assuming the population of differences is symmetric, test at the $5\\%$ significance level whether there is a difference in median reaction time between the two lighting conditions.\n(b) [2m] State what conclusion would be reached if you used a test that does not assume symmetry of the differences, justifying your answer with a calculation.`,
    rubric: 'Conduct 2-tailed Wilcoxon signed-rank test (n = 9, W- = 7 > critical value 5, do not reject H0); compare with 2-tailed Sign test (p = 0.1797 > 0.05).',
    modelSolution: `(a) Let $m_D$ be the population median of $t_A - t_B$. Hypotheses: $H_0: m_D = 0$ versus $H_1: m_D \\neq 0$ (two-tailed, $\\alpha = 0.05$) [B1]. Ranking the $9$ distinct absolute differences $|d_i|$ in ascending order: $4(1), 7(2), 11(3), 15(4), 18(5), 23(6), 29(7), 34(8), 41(9)$ [M1]. The negative differences $-7$ and $-18$ have ranks $2$ and $5$, so $W_- = 2 + 5 = 7$ and $W_+ = 45 - 7 = 38$, giving test statistic $T = \\min(W_+, W_-) = 7$ [A1]. For a two-tailed Wilcoxon signed-rank test with $n = 9$ at $\\alpha = 0.05$, the critical value is $5$ (equivalently two-tailed $p\\text{-value} = 0.0742$) [B1]. Since $T = 7 > 5$, do not reject $H_0$: there is insufficient evidence at the $5\\%$ level of a difference in median reaction time [A1].\n(b) Using the two-tailed Sign test with $n = 9$, there are $7$ positive and $2$ negative differences, so under $H_0$, $S_+ \\sim B(9, 0.5)$ and $p\\text{-value} = 2P(S_+ \\ge 7) = 2\\cdot\\frac{\\binom{9}{7} + \\binom{9}{8} + \\binom{9}{9}}{2^9} = \\frac{92}{512} \\approx 0.1797$ [M1]. Since $0.1797 > 0.05$, we again do not reject $H_0$ (with even weaker evidence, as magnitude information is discarded) [A1]. **ECF:** Independent of (a).`
  },
  {
    id: 'tp-9649-3.4-prelim',
    pillar: 'h2fm',
    moduleCode: '9649-3.4',
    courseName: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    tier: 'prelim',
    marks: 9,
    question: `A consumer agency tests $30$ matched pairs of batteries (Brand $X$ and Brand $Y$) in identical devices. The differences $d_i = x_i - y_i$ (in minutes of battery life) are all non-zero with strictly distinct absolute values. The sum of the ranks of the positive differences is $W_+ = 328$.\n(a) [2m] Assuming the population of differences is symmetric about $0$ under the null hypothesis, show that $\\operatorname{E}(W_+) = \\frac{n(n+1)}{4}$, and verify that for $n = 30$, $\\operatorname{E}(W_+) = 232.5$ and $\\operatorname{Var}(W_+) = \\frac{n(n+1)(2n+1)}{24} = 2363.75$.\n(b) [4m] Carry out a two-tailed test at the $5\\%$ significance level to determine whether there is a difference in median battery life between the two brands, using an appropriate continuous approximation with continuity correction.\n(c) [3m] Explain why the continuity correction was decisive in (b), and state two distinct conditions under which a paired parametric test would be preferred over this non-parametric test.`,
    rubric: 'Derive E(W+) = n(n+1)/4 via indicator RVs; run normal-approx Wilcoxon with CC (z = 1.954 < 1.960, do not reject H0); contrast with z_noCC = 1.964 and state paired t-test advantages.',
    modelSolution: `(a) Write $W_+ = \\sum_{k=1}^n k I_k$, where $I_k = 1$ if rank $k$ has a positive sign and $0$ otherwise. Under $H_0$ (symmetry about $0$), $P(I_k = 1) = \\frac{1}{2}$, so $\\operatorname{E}(W_+) = \\sum_{k=1}^n k\\cdot\\frac{1}{2} = \\frac{n(n+1)}{4}$ [M1]. Substituting $n = 30$: $\\operatorname{E}(W_+) = \\frac{30 \\times 31}{4} = 232.5$ and $\\operatorname{Var}(W_+) = \\frac{30 \\times 31 \\times 61}{24} = 2363.75$ [A1].\n(b) Hypotheses: $H_0: m_D = 0$ versus $H_1: m_D \\neq 0$ (two-tailed, $\\alpha = 0.05$) [B1]. Since $n = 30$ is large, under $H_0$, $W_+ \\approx N(232.5, 2363.75)$ [M1]. Applying continuity correction: $z_{\\text{calc}} = \\frac{(328 - 0.5) - 232.5}{\\sqrt{2363.75}} = \\frac{95}{48.6184} \\approx 1.954$ [A1]. Since $|z_{\\text{calc}}| = 1.954 < 1.960$ (equivalently two-tailed $p\\text{-value} \\approx 0.0507 > 0.05$), do not reject $H_0$: there is insufficient evidence at the $5\\%$ level of a difference in median battery life [A1]. **ECF:** The given mean $232.5$ and variance $2363.75$ from (a) may be used directly even if (a) was incomplete.\n(c) Without the continuity correction, $z = \\frac{328 - 232.5}{\\sqrt{2363.75}} \\approx 1.964 > 1.960$, which would reverse the decision to reject $H_0$ [B1]. A paired $t$-test would be preferred when: (1) the population of differences is known to be normally distributed, since using actual magnitudes rather than ranks yields greater statistical sensitivity [B1]; and (2) the sample contains many zero differences or tied absolute differences, which reduce effective sample size or complicate rank assignment [B1]. **ECF:** Independent of (a); FT student's $z$ comparison from (b) for the first B1 if consistent.`
  },

  // =========================================================================
  // 9. 9820-1 — Mathematical Statements, Proof & Reasoning Principles
  // =========================================================================
  {
    id: 'tp-9820-1-tech',
    pillar: 'h3math',
    moduleCode: '9820-1',
    courseName: 'Mathematical Statements, Proof & Reasoning Principles',
    tier: 'technical',
    marks: 4,
    question: `Prove that for every integer $n$, if $n^3 + 5$ is odd, then $n$ is even. State clearly the logical equivalence underlying your method of proof.`,
    rubric: 'State contrapositive equivalence, assume n = 2k + 1 is odd, expand n^3 + 5 as 2(4k^3 + 6k^2 + 3k + 3), and conclude.',
    modelSolution: `Let $P(n)$ be "$n^3 + 5$ is odd" and $Q(n)$ be "$n$ is even". The implication $P(n) \\implies Q(n)$ is logically equivalent to its contrapositive $\\neg Q(n) \\implies \\neg P(n)$: if $n$ is odd, then $n^3 + 5$ is even [B1]. Suppose $n$ is odd, so $n = 2k + 1$ for some $k \\in \\mathbb{Z}$ [M1]. Then $n^3 + 5 = (2k + 1)^3 + 5 = 8k^3 + 12k^2 + 6k + 6 = 2(4k^3 + 6k^2 + 3k + 3)$ [M1]. Since $4k^3 + 6k^2 + 3k + 3 \\in \\mathbb{Z}$, $n^3 + 5$ is even; hence the original implication holds for all $n \\in \\mathbb{Z}$ [A1].`
  },
  {
    id: 'tp-9820-1-int',
    pillar: 'h3math',
    moduleCode: '9820-1',
    courseName: 'Mathematical Statements, Proof & Reasoning Principles',
    tier: 'intermediate',
    marks: 6,
    question: `A sequence $\\{a_n\\}$ is defined by $a_1 = 1$, $a_2 = 3$, and $a_{n+2} = 3a_{n+1} - 2a_n$ for all integers $n \\ge 1$.\n(a) [4m] Prove that $a_n = 2^n - 1$ for all positive integers $n$.\n(b) [2m] Write down the logical negation of the quantified statement\n$$\\forall M \\in \\mathbb{R},\\; \\exists N \\in \\mathbb{Z}^+ \\text{ such that } \\forall n \\ge N,\\; a_n > M,$$\nand prove that the original statement is true.`,
    rubric: 'Use strong induction with two base cases n = 1, 2; negate alternating quantifiers accurately and give explicit N in terms of M.',
    modelSolution: `(a) Let $P(n)$ be the statement $a_n = 2^n - 1$. Base cases: for $n = 1$, $2^1 - 1 = 1 = a_1$; for $n = 2$, $2^2 - 1 = 3 = a_2$, so $P(1)$ and $P(2)$ hold [B1]. Assume for strong induction that $P(j)$ holds for all integers $1 \\le j \\le k$ for some $k \\ge 2$ [M1]. Then $a_{k+1} = 3a_k - 2a_{k-1} = 3(2^k - 1) - 2(2^{k-1} - 1)$ [M1] $= 3\\cdot 2^k - 3 - 2^k + 2 = 2\\cdot 2^k - 1 = 2^{k+1} - 1$, so $P(k+1)$ holds; by strong induction, $P(n)$ holds for all $n \\in \\mathbb{Z}^+$ [A1].\n(b) The logical negation is: $\\exists M \\in \\mathbb{R}$ such that $\\forall N \\in \\mathbb{Z}^+$, $\\exists n \\ge N$ with $a_n \\le M$ [B1]. For any $M \\in \\mathbb{R}$, note that $2^n - 1 \\ge n$ for all $n \\in \\mathbb{Z}^+$; choosing $N = \\max(1, \\lfloor M \\rfloor + 1) \\in \\mathbb{Z}^+$, every $n \\ge N$ satisfies $a_n = 2^n - 1 \\ge n \\ge \\lfloor M \\rfloor + 1 > M$, so the original statement is true [A1]. **ECF:** The given formula $a_n = 2^n - 1$ from (a) may be used directly in (b) even if (a) was not proved.`
  },
  {
    id: 'tp-9820-1-prelim',
    pillar: 'h3math',
    moduleCode: '9820-1',
    courseName: 'Mathematical Statements, Proof & Reasoning Principles',
    tier: 'prelim',
    marks: 10,
    question: `(a) [3m] Prove that $\\log_2 3$ is irrational.\n(b) [4m] Prove that for every positive integer $N$, there exist positive integers $m$ and $n$ with $1 \\le n \\le N$ such that $|n\\log_2 3 - m| < \\frac{1}{N}$.\n(c) [3m] Deduce that for every real number $\\varepsilon > 0$, there exist positive integers $p$ and $q$ such that $0 < \\left|\\frac{3^q}{2^p} - 1\\right| < \\varepsilon$.`,
    rubric: 'Contradiction via parity of 2^p = 3^q; Dirichlet approximation via Pigeonhole Principle on N+1 fractional parts; exponentiate base 2 and bound by 2^{1/N} - 1 < epsilon.',
    modelSolution: `(a) Suppose for contradiction that $\\log_2 3 = \\frac{p}{q}$ for some $p, q \\in \\mathbb{Z}^+$ [M1]. Rearranging gives $2^p = 3^q$ [M1]. Since $p \\ge 1$, $2^p$ is even whereas $3^q$ is odd, a contradiction; hence $\\log_2 3$ is irrational [A1].\n(b) Consider the $N + 1$ fractional parts $\\{k\\log_2 3\\} = k\\log_2 3 - \\lfloor k\\log_2 3\\rfloor \\in [0, 1)$ for $k = 0, 1, \\dots, N$ [M1]. Partition $[0, 1)$ into the $N$ half-open subintervals $\\left[\\frac{j}{N}, \\frac{j+1}{N}\\right)$ for $j = 0, 1, \\dots, N - 1$ [M1]. By the Pigeonhole Principle, two distinct indices $0 \\le k_1 < k_2 \\le N$ lie in the same subinterval, so $\\left|\\{k_2\\log_2 3\\} - \\{k_1\\log_2 3\\}\\right| < \\frac{1}{N}$ [M1]. Setting $n = k_2 - k_1$ ($1 \\le n \\le N$) and $m = \\lfloor k_2\\log_2 3\\rfloor - \\lfloor k_1\\log_2 3\\rfloor$ (with $m \\ge 1$ since $k_2 > k_1$ and $\\log_2 3 > 1$) yields $|n\\log_2 3 - m| < \\frac{1}{N}$ [A1]. **ECF:** Independent of (a).\n(c) Given $\\varepsilon > 0$, choose a positive integer $N$ large enough that $2^{1/N} - 1 < \\varepsilon$ (e.g. $N > \\frac{1}{\\log_2(1 + \\varepsilon)}$) [M1]. Taking $q = n$ and $p = m$ from (b), $|q\\log_2 3 - p| < \\frac{1}{N} \\implies 2^{-1/N} < \\frac{3^q}{2^p} < 2^{1/N}$ [M1]. Since $\\log_2 3$ is irrational, $\\frac{3^q}{2^p} \\neq 1$, and because $1 - 2^{-1/N} < 2^{1/N} - 1 < \\varepsilon$, we conclude $0 < \\left|\\frac{3^q}{2^p} - 1\\right| < \\varepsilon$ [A1]. **ECF:** The given results of (a) and (b) may be used directly in (c) even if (a) or (b) was not proved.`
  },

  // =========================================================================
  // 10. 9820-2 — Problem-Solving Heuristics, Modular Arithmetic & Limits
  // =========================================================================
  {
    id: 'tp-9820-2-tech',
    pillar: 'h3math',
    moduleCode: '9820-2',
    courseName: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    tier: 'technical',
    marks: 4,
    question: `Find the remainder when $7^{2027}$ is divided by $13$, and find the last two digits of $3^{41}$.`,
    rubric: 'Use Fermat\'s Little Theorem mod 13 (remainder 2) and Euler\'s theorem / order mod 100 (last two digits 03).',
    modelSolution: `Since $13$ is prime and $\\gcd(7, 13) = 1$, Fermat's Little Theorem gives $7^{12} \\equiv 1 \\pmod{13}$ [M1]. Writing $2027 = 12 \\times 168 + 11$, we have $7^{2027} \\equiv 7^{11} \\pmod{13}$; multiplying by $2$ gives $2 \\cdot 7^{11} \\equiv 14 \\cdot 7^{10} \\equiv 7^{10}$, or directly $7 \\cdot 2 = 14 \\equiv 1 \\pmod{13} \\implies 7^{11} \\equiv 7^{-1} \\equiv 2 \\pmod{13}$, so the remainder is $2$ [A1]. For $3^{41} \\pmod{100}$, observe $3^4 = 81 \\implies 3^{20} = (1 + 80)^5 \\equiv 1 + 5(80) \\equiv 1 \\pmod{100}$ (or $\\phi(100) = 40 \\implies 3^{40} \\equiv 1 \\pmod{100}$) [M1]. Hence $3^{41} \\equiv 3 \\pmod{100}$, so the last two digits are $03$ [A1].`
  },
  {
    id: 'tp-9820-2-int',
    pillar: 'h3math',
    moduleCode: '9820-2',
    courseName: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    tier: 'intermediate',
    marks: 6,
    question: `(a) [3m] Find all integers $x$ satisfying the simultaneous congruences\n$$3x \\equiv 5 \\pmod{11} \\quad \\text{and} \\quad x \\equiv 3 \\pmod{7}.$$\n(b) [3m] Determine all possible remainders when the square of an integer is divided by $7$, and deduce that the Diophantine equation $y^2 = 77k + 31$ has no integer solutions $(y, k)$.`,
    rubric: 'Solve 3x = 5 (mod 11) -> x = 9 (mod 11), combine with x = 3 (mod 7) for x = 31 (mod 77); check quadratic residues mod 7 (0, 1, 2, 4) to rule out y^2 = 77k + 31.',
    modelSolution: `(a) Multiplying $3x \\equiv 5 \\pmod{11}$ by $4$ (since $4 \\times 3 = 12 \\equiv 1 \\pmod{11}$) gives $x \\equiv 20 \\equiv 9 \\pmod{11}$ [M1]. Write $x = 11m + 9$ ($m \\in \\mathbb{Z}$); substituting into $x \\equiv 3 \\pmod{7}$ gives $4m + 2 \\equiv 3 \\pmod{7} \\implies 4m \\equiv 1 \\equiv 8 \\pmod{7} \\implies m \\equiv 2 \\pmod{7}$ [M1]. Writing $m = 7t + 2$ yields $x = 77t + 31$ for $t \\in \\mathbb{Z}$ [A1].\n(b) Testing $n \\equiv 0, \\pm 1, \\pm 2, \\pm 3 \\pmod{7}$ gives $n^2 \\equiv 0, 1, 4, 2 \\pmod{7}$ respectively, so the only possible remainders are $0, 1, 2, 4$ [M1]. Reducing $y^2 = 77k + 31$ modulo $7$ gives $y^2 \\equiv 31 \\equiv 3 \\pmod{7}$ [M1]. Since $3 \\notin \\{0, 1, 2, 4\\}$, no integer solutions $(y, k)$ exist [A1]. **ECF:** Independent of (a); students who recognize $77k + 31 \\equiv 3 \\pmod 7$ directly from (a) receive full credit.`
  },
  {
    id: 'tp-9820-2-prelim',
    pillar: 'h3math',
    moduleCode: '9820-2',
    courseName: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    tier: 'prelim',
    marks: 10,
    question: `A sequence $\\{x_n\\}$ is defined recursively by $x_1 = 1$ and $x_{n+1} = \\sqrt{2 + x_n}$ for all integers $n \\ge 1$.\n(a) [3m] Prove that $1 \\le x_n < 2$ for all $n \\ge 1$, and show that $\\{x_n\\}$ is strictly increasing.\n(b) [2m] Deduce that $\\lim_{n\\to\\infty} x_n$ exists and find its exact value.\n(c) [5m] Prove that $x_n = 2\\cos\\left(\\frac{\\pi}{3\\cdot 2^{n-1}}\\right)$ for all $n \\ge 1$, and hence evaluate $\\lim_{n\\to\\infty} 4^n(2 - x_n)$.`,
    rubric: 'Prove boundedness and monotonicity via induction; apply Monotone Convergence Theorem for L = 2; prove trig closed form and evaluate limit 4pi^2/9.',
    modelSolution: `(a) Induction for $1 \\le x_n < 2$: base $x_1 = 1 \\in [1, 2)$. Assuming $1 \\le x_k < 2$, we have $3 \\le 2 + x_k < 4 \\implies 1 < \\sqrt{3} \\le x_{k+1} < 2$, completing the induction [M1]. For monotonicity, $x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(x_n + 1) > 0$ since $1 \\le x_n < 2$ [M1]. As $x_{n+1}, x_n > 0$, this implies $x_{n+1} > x_n$ for all $n \\ge 1$, so $\\{x_n\\}$ is strictly increasing [A1].\n(b) Since $\\{x_n\\}$ is strictly increasing and bounded above by $2$, the Monotone Convergence Theorem guarantees that $L = \\lim_{n\\to\\infty} x_n$ exists with $L \\in (1, 2]$ [B1]. Taking limits in $x_{n+1} = \\sqrt{2 + x_n}$ gives $L = \\sqrt{2 + L} \\implies L^2 - L - 2 = (L - 2)(L + 1) = 0$; since $L > 0$, $L = 2$ [A1]. **ECF:** The boundedness and monotonicity stated in (a) may be cited in (b) even if (a) was incomplete.\n(c) Base case $n = 1$: $2\\cos\\left(\\frac{\\pi}{3}\\right) = 1 = x_1$ [B1]. Assume $x_k = 2\\cos\\left(\\frac{\\pi}{3\\cdot 2^{k-1}}\\right)$ for some $k \\ge 1$. Then $x_{k+1} = \\sqrt{2 + 2\\cos\\left(\\frac{\\pi}{3\\cdot 2^{k-1}}\\right)} = \\sqrt{4\\cos^2\\left(\\frac{\\pi}{3\\cdot 2^k}\\right)} = 2\\cos\\left(\\frac{\\pi}{3\\cdot 2^k}\\right)$ (positive since $0 < \\frac{\\pi}{3\\cdot 2^k} < \\frac{\\pi}{2}$), completing the induction [M1]. Now $2 - x_n = 2\\left(1 - \\cos\\frac{\\pi}{3\\cdot 2^{n-1}}\\right) = 4\\sin^2\\left(\\frac{\\pi}{3\\cdot 2^n}\\right)$ [M1]. Multiplying by $4^n$ gives $4^n(2 - x_n) = 4^{n+1}\\sin^2\\left(\\frac{\\pi}{3\\cdot 2^n}\\right) = \\frac{4\\pi^2}{9}\\left(\\frac{\\sin\\left(\\frac{\\pi}{3\\cdot 2^n}\\right)}{\\frac{\\pi}{3\\cdot 2^n}}\\right)^2$ [M1]. Since $\\frac{\\pi}{3\\cdot 2^n} \\to 0$ and $\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$, the limit is $\\frac{4\\pi^2}{9}$ [A1]. **ECF:** Independent of (a)–(b); the given trigonometric formula in (c) may be used directly for the limit evaluation M1M1A1 even if the induction was not completed.`
  },

  // =========================================================================
  // 11. 9820-3 — Inequalities, Method of Differences, Reduction & Improper Integrals
  // =========================================================================
  {
    id: 'tp-9820-3-tech',
    pillar: 'h3math',
    moduleCode: '9820-3',
    courseName: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    tier: 'technical',
    marks: 4,
    question: `Let $a, b, c$ be positive real numbers such that $a + b + c = 1$. Prove that\n$$\\frac{1}{a} + \\frac{4}{b} + \\frac{9}{c} \\ge 36,$$\nand find the exact values of $a, b, c$ for which equality holds.`,
    rubric: 'Apply Cauchy-Schwarz to (sqrt(a), sqrt(b), sqrt(c)) and (1/sqrt(a), 2/sqrt(b), 3/sqrt(c)); solve proportionality condition for a=1/6, b=1/3, c=1/2.',
    modelSolution: `Applying the Cauchy-Schwarz inequality to $\\left(\\sqrt{a}, \\sqrt{b}, \\sqrt{c}\\right)$ and $\\left(\\frac{1}{\\sqrt{a}}, \\frac{2}{\\sqrt{b}}, \\frac{3}{\\sqrt{c}}\\right)$ gives $(a + b + c)\\left(\\frac{1}{a} + \\frac{4}{b} + \\frac{9}{c}\\right) \\ge (1 + 2 + 3)^2 = 36$ [M1]. Since $a + b + c = 1$, it follows that $\\frac{1}{a} + \\frac{4}{b} + \\frac{9}{c} \\ge 36$ [A1]. Equality holds if and only if $\\frac{1/\\sqrt{a}}{\\sqrt{a}} = \\frac{2/\\sqrt{b}}{\\sqrt{b}} = \\frac{3/\\sqrt{c}}{\\sqrt{c}}$, i.e., $a : b : c = 1 : 2 : 3$ [M1]. Combining with $a + b + c = 1$ yields $a = \\frac{1}{6}$, $b = \\frac{1}{3}$, and $c = \\frac{1}{2}$ [A1].`
  },
  {
    id: 'tp-9820-3-int',
    pillar: 'h3math',
    moduleCode: '9820-3',
    courseName: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    tier: 'intermediate',
    marks: 7,
    question: `(a) [2m] Verify that $\\frac{r^2 + r - 1}{(r + 2)!} = \\frac{r}{(r + 1)!} - \\frac{r + 1}{(r + 2)!}$ for every positive integer $r$.\n(b) [3m] Hence find $\\sum_{r=1}^{n} \\frac{r^2 + r - 1}{(r + 2)!}$ in closed form, and deduce the exact value of $\\sum_{r=1}^{\\infty} \\frac{r^2 + r - 1}{(r + 2)!}$.\n(c) [2m] Given that $e = \\sum_{k=0}^{\\infty} \\frac{1}{k!}$, deduce the exact value of $\\sum_{r=1}^{\\infty} \\frac{r^2 + r}{(r + 2)!}$.`,
    rubric: 'Combine fractions over (r+2)!; telescope sum to 1/2 - (n+1)/(n+2)! -> 1/2; split numerator to get 1/2 + (e - 5/2) = e - 2.',
    modelSolution: `(a) Putting over the common denominator $(r + 2)!$: $\\frac{r}{(r + 1)!} - \\frac{r + 1}{(r + 2)!} = \\frac{r(r + 2) - (r + 1)}{(r + 2)!}$ [M1] $= \\frac{r^2 + 2r - r - 1}{(r + 2)!} = \\frac{r^2 + r - 1}{(r + 2)!}$ [A1].\n(b) Using the method of differences, $\\sum_{r=1}^{n} \\frac{r^2 + r - 1}{(r + 2)!} = \\sum_{r=1}^{n} \\left(\\frac{r}{(r + 1)!} - \\frac{r + 1}{(r + 2)!}\\right)$ [M1] $= \\frac{1}{2!} - \\frac{n + 1}{(n + 2)!} = \\frac{1}{2} - \\frac{n + 1}{(n + 2)!}$ [A1]. Since $0 < \\frac{n + 1}{(n + 2)!} < \\frac{1}{n!} \\to 0$ as $n \\to \\infty$, the infinite sum is $\\frac{1}{2}$ [A1]. **ECF:** The given identity in (a) may be used directly in (b) even if (a) was not verified.\n(c) Splitting the summand: $\\sum_{r=1}^{\\infty} \\frac{r^2 + r}{(r + 2)!} = \\sum_{r=1}^{\\infty} \\frac{r^2 + r - 1}{(r + 2)!} + \\sum_{r=1}^{\\infty} \\frac{1}{(r + 2)!}$ [M1] $= \\frac{1}{2} + \\left(e - \\frac{1}{0!} - \\frac{1}{1!} - \\frac{1}{2!}\\right) = \\frac{1}{2} + e - \\frac{5}{2} = e - 2$ [A1]. **ECF:** FT student's infinite sum $S$ from (b) for $S + e - \\frac{5}{2}$.`
  },
  {
    id: 'tp-9820-3-prelim',
    pillar: 'h3math',
    moduleCode: '9820-3',
    courseName: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    tier: 'prelim',
    marks: 10,
    question: `For every positive integer $n$, define the improper integral\n$$I_n = \\int_0^{\\infty} \\frac{1}{(1 + x^2)^n}\\,dx.$$\n(a) [3m] Evaluate $I_1$ from the definition of an improper integral, and explain why $I_n$ converges for every integer $n \\ge 1$.\n(b) [4m] Prove that $I_{n+1} = \\frac{2n - 1}{2n}I_n$ for all integers $n \\ge 1$.\n(c) [3m] Deduce a closed-form expression for $I_n$ in terms of factorials and $\\pi$, and hence evaluate $\\int_0^{\\infty} \\frac{x^2}{(1 + x^2)^4}\\,dx$.`,
    rubric: 'Evaluate I1 = pi/2 as limit and use comparison test for convergence; integrate I_n by parts for reduction formula; derive factorial closed form and evaluate I3 - I4 = pi/32.',
    modelSolution: `(a) $I_1 = \\lim_{R\\to\\infty} \\int_0^R \\frac{1}{1 + x^2}\\,dx = \\lim_{R\\to\\infty} \\left[\\arctan x\\right]_0^R$ [M1] $= \\lim_{R\\to\\infty} \\arctan R = \\frac{\\pi}{2}$ [A1]. For any integer $n \\ge 1$ and $x \\ge 0$, $1 + x^2 \\ge 1 \\implies 0 < \\frac{1}{(1 + x^2)^n} \\le \\frac{1}{1 + x^2}$; since $I_1$ converges, $I_n$ converges by the comparison test [B1].\n(b) Integrating $I_n = \\int_0^{\\infty} 1\\cdot (1 + x^2)^{-n}\\,dx$ by parts with $u = (1 + x^2)^{-n}$ and $\\frac{dv}{dx} = 1$: $I_n = \\left[\\frac{x}{(1 + x^2)^n}\\right]_0^{\\infty} + 2n\\int_0^{\\infty} \\frac{x^2}{(1 + x^2)^{n+1}}\\,dx$ [M1]. Since $n \\ge 1$, $\\lim_{R\\to\\infty} \\frac{R}{(1 + R^2)^n} = 0$, so the boundary term vanishes [B1]. Writing $x^2 = (1 + x^2) - 1$ gives $I_n = 2n\\int_0^{\\infty} \\left(\\frac{1}{(1 + x^2)^n} - \\frac{1}{(1 + x^2)^{n+1}}\\right)dx = 2n(I_n - I_{n+1})$ [M1]. Rearranging yields $2nI_{n+1} = (2n - 1)I_n \\implies I_{n+1} = \\frac{2n - 1}{2n}I_n$ [A1]. **ECF:** Independent of (a).\n(c) Iterating the reduction formula down to $I_1 = \\frac{\\pi}{2}$: $I_n = \\frac{(2n - 3)(2n - 5)\\cdots 1}{(2n - 2)(2n - 4)\\cdots 2}\\cdot\\frac{\\pi}{2}$ [M1]. Multiplying numerator and denominator by $(2n - 2)(2n - 4)\\cdots 2 = 2^{n-1}(n - 1)!$ gives $I_n = \\frac{(2n - 2)!}{2^{2n - 2}((n - 1)!)^2}\\cdot\\frac{\\pi}{2}$ (valid for all $n \\ge 1$) [A1]. Finally, $\\int_0^{\\infty} \\frac{x^2}{(1 + x^2)^4}\\,dx = I_3 - I_4 = \\frac{3\\pi}{16} - \\frac{5\\pi}{32} = \\frac{\\pi}{32}$ [A1]. **ECF:** FT student's $I_1$ from (a) for the closed form and final integral; the given reduction formula in (b) may be used directly even if (b) was not proved.`
  },

  // =========================================================================
  // 12. 9820-4 — Bijection Principle, Inclusion-Exclusion & Mathematical Texts
  // =========================================================================
  {
    id: 'tp-9820-4-tech',
    pillar: 'h3math',
    moduleCode: '9820-4',
    courseName: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    tier: 'technical',
    marks: 4,
    question: `Find the number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 = 12$ satisfying $x_1 \\ge 2$ and $x_2 \\le 4$.`,
    rubric: 'Shift y1 = x1 - 2 >= 0 to sum 10, count C(13, 3) = 286, subtract x2 >= 5 violations C(8, 3) = 56, obtain 230.',
    modelSolution: `Let $y_1 = x_1 - 2 \\ge 0$; we seek non-negative integer solutions to $y_1 + x_2 + x_3 + x_4 = 10$ with $x_2 \\le 4$ [M1]. Without the upper bound on $x_2$, the number of solutions is $\\binom{10 + 4 - 1}{4 - 1} = \\binom{13}{3} = 286$ [B1]. Solutions violating $x_2 \\le 4$ satisfy $x_2 \\ge 5$; setting $y_2 = x_2 - 5 \\ge 0$ gives $y_1 + y_2 + x_3 + x_4 = 5$, which has $\\binom{5 + 4 - 1}{4 - 1} = \\binom{8}{3} = 56$ solutions [M1]. Subtracting gives $286 - 56 = 230$ valid solutions [A1].`
  },
  {
    id: 'tp-9820-4-int',
    pillar: 'h3math',
    moduleCode: '9820-4',
    courseName: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    tier: 'intermediate',
    marks: 6,
    question: `Six distinct letters are placed into six addressed envelopes, one letter per envelope.\n(a) [4m] Find the number of ways to place the letters so that no letter is placed in its own addressed envelope.\n(b) [2m] Find the number of ways to place the letters so that at least $2$ letters are placed in their own addressed envelopes.`,
    rubric: 'Apply PIE for D6 = 265; use complementary counting 6! - D6 - 6 D5 = 191.',
    modelSolution: `(a) Let $A_i$ be the set of placements where letter $i$ goes into envelope $i$ ($1 \\le i \\le 6$). For any $k$ distinct indices, $|A_{i_1} \\cap \\dots \\cap A_{i_k}| = (6 - k)!$ [M1]. Applying the Principle of Inclusion-Exclusion, the number of derangements is $D_6 = 6! - \\sum_{k=1}^{6} (-1)^{k-1}\\binom{6}{k}(6 - k)! = \\sum_{k=0}^{6} (-1)^k \\frac{6!}{k!}$ [M1] $= 720 - 720 + 360 - 120 + 30 - 6 + 1$ [M1] $= 265$ [A1].\n(b) The number of placements with exactly $1$ letter in its own envelope is $\\binom{6}{1}D_5 = 6 \\times 5!\\left(1 - 1 + \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24} - \\frac{1}{120}\\right) = 6 \\times 44 = 264$ [M1]. Subtracting the $0$-fixed and $1$-fixed cases from $6! = 720$ gives $720 - 265 - 264 = 191$ [A1]. **ECF:** FT student's $D_6$ from (a) for A1 ($720 - D_6 - 264$).`
  },
  {
    id: 'tp-9820-4-prelim',
    pillar: 'h3math',
    moduleCode: '9820-4',
    courseName: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    tier: 'prelim',
    marks: 10,
    question: `Read the following mathematical definition and answer the questions below.\n\nFor integers $n \\ge k \\ge 1$, the Stirling number of the second kind, denoted $S(n, k)$, is defined to be the number of ways to partition the set $\\{1, 2, \\dots, n\\}$ into $k$ non-empty unlabelled subsets (blocks).\n\n(a) [3m] Prove combinatorially that $S(n, k) = S(n - 1, k - 1) + k\\,S(n - 1, k)$ for all integers $n > k \\ge 2$.\n(b) [4m] Establish a bijection between surjective functions $f: \\{1, \\dots, n\\} \\to \\{1, \\dots, k\\}$ and ordered $k$-tuples of non-empty blocks partitioning $\\{1, \\dots, n\\}$ to show that the number of such surjections is $k!\\,S(n, k)$. Hence derive the explicit formula\n$$S(n, k) = \\frac{1}{k!}\\sum_{j=0}^{k} (-1)^j \\binom{k}{j} (k - j)^n.$$\n(c) [3m] Use the formula in (b) to compute $S(5, 3)$, and find the number of ways to assign $5$ distinct projects to $4$ distinct teams so that at most $1$ team receives no project.`,
    rubric: 'Case-split element n as singleton vs inserted into k blocks; biject surjections with ordered partitions + PIE; evaluate S(5, 3) = 25 and count 4! S(5, 4) + 4(3! S(5, 3)) = 840.',
    modelSolution: `(a) Consider the element $n$ in any partition of $\\{1, \\dots, n\\}$ into $k$ non-empty blocks. Case 1: $\\{n\\}$ forms a singleton block; the remaining $n - 1$ elements must be partitioned into $k - 1$ non-empty blocks, which can be done in $S(n - 1, k - 1)$ ways [M1]. Case 2: $n$ shares a block with at least one other element; first partition $\\{1, \\dots, n - 1\\}$ into $k$ non-empty blocks in $S(n - 1, k)$ ways, then choose which of the $k$ distinct non-empty blocks receives $n$ in $k$ ways, giving $k\\,S(n - 1, k)$ ways [M1]. Since the two cases are disjoint and exhaustive, $S(n, k) = S(n - 1, k - 1) + k\\,S(n - 1, k)$ [A1].\n(b) Map each surjection $f: \\{1, \\dots, n\\} \\to \\{1, \\dots, k\\}$ to the ordered $k$-tuple of preimages $(f^{-1}(1), f^{-1}(2), \\dots, f^{-1}(k))$; since $f$ is surjective, each block is non-empty and they partition $\\{1, \\dots, n\\}$, and conversely any ordered $k$-partition defines a unique surjection $f$ (mapping elements of the $i$-th block to $i$) [M1]. Each unlabelled $k$-partition can be ordered in $k!$ ways, so there are $k!\\,S(n, k)$ surjections [A1]. Independently, let $A_i$ be the set of functions $f: \\{1, \\dots, n\\} \\to \\{1, \\dots, k\\}$ missing output $i$. By PIE, the number of surjections is $\\sum_{j=0}^{k} (-1)^j \\binom{k}{j}(k - j)^n$ [M1]. Equating the two counts and dividing by $k!$ yields $S(n, k) = \\frac{1}{k!}\\sum_{j=0}^{k} (-1)^j \\binom{k}{j}(k - j)^n$ [A1]. **ECF:** Independent of (a).\n(c) Using (b): $S(5, 3) = \\frac{1}{3!}\\left[\\binom{3}{0}3^5 - \\binom{3}{1}2^5 + \\binom{3}{2}1^5 - 0\\right] = \\frac{1}{6}(243 - 96 + 3) = 25$ [A1]. Assigning $5$ distinct projects to $4$ distinct teams with at most $1$ empty team splits into: $0$ empty teams (surjections onto all $4$ teams), giving $4!\\,S(5, 4) = 24\\binom{5}{2} = 240$ ways; and exactly $1$ empty team, choosing the empty team in $\\binom{4}{1}$ ways and surjecting onto the remaining $3$ teams in $3!\\,S(5, 3)$ ways, giving $4 \\times 6 \\times 25 = 600$ ways [M1]. Total number of assignments $= 240 + 600 = 840$ [A1]. **ECF:** The given formula in (b) may be used directly in (c); FT student's $S(5, 3)$ for M1 ($240 + 24\\,S(5, 3)$) and A1.`
  }
];
