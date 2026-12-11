// 63 Open-Ended Practice Questions for 2027 H2 Math (9758), H2 Further Math (9649), and H3 Math (9820)
// H2 FM & H3 Math questions are intentionally non-routine, creative, and require abstraction.

import { QDIAG_DRILL_1D } from './question-diagrams.js';

export const ALEVEL_DRILLS = [
  // ==================== H2 MATH (9758) — 28 Questions ====================
  {
    id: 'al-h2-1a', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    question: `The function $f$ is defined by $f(x) = x^2 - 4x + 5$ for $x \\ge k$.\n(i) State the smallest value of $k$ such that $f^{-1}$ exists, and using this value of $k$, derive $f^{-1}(x)$ and state its exact domain.\n(ii) Hence solve $f(x) = f^{-1}(x)$ exactly, and deduce the exact solution to $f(2t + 1) = f^{-1}(2t + 1)$.`,
    rubric: '(i) Complete square $(x-2)^2 + 1 \\implies$ smallest $k = 2$; $f^{-1}(x) = 2 + \\sqrt{x - 1}$ with $D_{f^{-1}} = R_f = [1, \\infty)$ (5 pts); (ii) Since $f$ is strictly increasing on $[2, \\infty)$, $f(x) = x \\implies x = \\frac{5 + \\sqrt{5}}{2}$ (reject $\\frac{5 - \\sqrt{5}}{2} < 2$), then $2t + 1 = \\frac{5 + \\sqrt{5}}{2} \\implies t = \\frac{3 + \\sqrt{5}}{4}$ (5 pts).',
    modelSolution: `(i) $f(x) = (x - 2)^2 + 1$ has turning point at $x = 2$, so the smallest $k = 2$. For $x \\ge 2$, $f^{-1}(x) = 2 + \\sqrt{x - 1}$ with domain $D_{f^{-1}} = R_f = [1, \\infty)$.\n(ii) Since $f$ is strictly increasing on $[2, \\infty)$, $f(x) = f^{-1}(x) \\iff f(x) = x \\implies x^2 - 5x + 5 = 0 \\implies x = \\frac{5 \\pm \\sqrt{5}}{2}$. Rejecting $\\frac{5 - \\sqrt{5}}{2} \\approx 1.38 < 2$, the unique exact solution is $x = \\frac{5 + \\sqrt{5}}{2}$.\nSetting $2t + 1 = \\frac{5 + \\sqrt{5}}{2}$ gives $t = \\frac{3 + \\sqrt{5}}{4}$.`
  },
  {
    id: 'al-h2-1b', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    question: 'Without using a calculator, solve the inequality $\\frac{x^2 - 3x + 2}{x + 1} \\ge x - 2$. Hence deduce the exact solution set to $\\frac{e^{2t} - 3e^t + 2}{e^t + 1} \\ge e^t - 2$.',
    rubric: 'Combine over $(x+1)$ without cross-multiplying: $\\frac{-2x + 4}{x + 1} \\ge 0$ (4 pts); Sign chart giving $-1 < x \\le 2$ (3 pts); Substitute $x = e^t > 0$: $0 < e^t \\le 2 \\implies t \\le \\ln 2$ (3 pts).',
    modelSolution: `Move $(x-2)$ to LHS: $\\frac{(x^2 - 3x + 2) - (x - 2)(x + 1)}{x + 1} = \\frac{-2x + 4}{x + 1} \\ge 0 \\iff \\frac{x - 2}{x + 1} \\le 0 \\implies -1 < x \\le 2$.\nSetting $x = e^t > 0$ gives $0 < e^t \\le 2 \\implies t \\le \\ln 2$.`
  },
  {
    id: 'al-h2-1c', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    question: 'A curve has equation $y = \\frac{x^2 + ax + b}{x - 1}$ with oblique asymptote $y = x + 3$ and a stationary point at $x = 3$. Find $a$ and $b$, and hence find the exact coordinates of both stationary points of the curve.',
    rubric: 'Long division $x + (a+1) + \\frac{a+b+1}{x-1}$ gives $a + 1 = 3 \\implies a = 2$ (4 pts); $y\' = 1 - \\frac{3+b}{(x-1)^2} = 0$ at $x=3 \\implies 3+b = 4 \\implies b = 1$ (4 pts); Solve $(x-1)^2 = 4 \\implies$ stationary points $(3, 8)$ and $(-1, 0)$ (2 pts).',
    modelSolution: `Divide: $y = x + (a + 1) + \\frac{a + b + 1}{x - 1}$. Matching oblique asymptote $y = x + 3$ gives $a = 2$.\nDifferentiating: $y' = 1 - \\frac{b + 3}{(x - 1)^2} = 0$ at $x = 3 \\implies b + 3 = 4 \\implies b = 1$, so $y = x + 3 + \\frac{4}{x - 1}$.\nSetting $(x - 1)^2 = 4$ gives $x = 3$ or $x = -1$, so the two stationary points are $(3, 8)$ (local min) and $(-1, 0)$ (local max).`
  },
  {
    id: 'al-h2-1d', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    diagramSvg: QDIAG_DRILL_1D,
    question: `The diagram below shows the graph of $y = f(x)$, which has vertical asymptote $x = 3$ and horizontal asymptote $y = -2$ as $x \\to \\pm\\infty$. The curve crosses the axes at $(0, -1)$, $(1, 0)$, and $(2.5, 0)$, and has a local maximum at $(2, 2)$.\n(i) Sketch the graph of $y = \\frac{1}{f(x)}$, stating clearly the equations of all asymptotes, axial intercepts, and turning points.\n(ii) Hence deduce the exact set of values of $k$ for which $\\frac{1}{f(x)} = k$ has (a) no real roots, and (b) exactly $1$ real root.`,
    rubric: '(i) VAs $x = 1, x = 2.5$; closed $x$-intercept $(3, 0)$ approached from below; HA $y = -\\frac{1}{2}$; $y$-intercept $(0, -1)$; local minimum $(2, \\frac{1}{2})$ (6 pts); (ii) (a) $0 < k < \\frac{1}{2}$ (2 pts); (b) $k = -\\frac{1}{2}$, $k = 0$, or $k = \\frac{1}{2}$ (2 pts).',
    modelSolution: `(i) For $y = \\frac{1}{f(x)}$: $x$-intercepts $(1, 0)$ and $(2.5, 0)$ become vertical asymptotes $x = 1$ and $x = 2.5$; the vertical asymptote $x = 3$ (where $f(x) \\to -\\infty$ on both sides) becomes a closed $x$-intercept at $(3, 0)$ approached from below; horizontal asymptote is $y = -\\frac{1}{2}$ (approached from below as $x \\to -\\infty$ and from above as $x \\to +\\infty$); $y$-intercept remains $(0, -1)$; local maximum $(2, 2)$ becomes a local minimum at $\\left(2, \\frac{1}{2}\\right)$.\n(ii) Cutting $y = \\frac{1}{f(x)}$ with $y = k$: (a) no real roots iff $0 < k < \\frac{1}{2}$; (b) exactly $1$ real root iff $k = -\\frac{1}{2}$ (cuts only $(2.5, 3)$), $k = 0$ (at $(3, 0)$), or $k = \\frac{1}{2}$ (touches $\\left(2, \\frac{1}{2}\\right)$).`
  },
  {
    id: 'al-h2-2a', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    question: `The sum of the first $n$ terms of a series is $S_n = 3(2^n) - 2n - 3$.\n(i) Find $u_n$ in terms of $n$, verifying explicitly that your formula holds for $n = 1$.\n(ii) Hence evaluate $\\sum_{r=1}^{n} u_{2r}$ in simplified form in terms of $n$.`,
    rubric: '(i) $u_1 = S_1 = 1$, $u_n = S_n - S_{n-1} = 3(2^{n-1}) - 2$, verified at $n = 1$ (5 pts); (ii) $u_{2r} = 3(2^{2r-1}) - 2 = 6(4^{r-1}) - 2$; sum GP + constant $= 6\\cdot\\frac{4^n - 1}{3} - 2n = 2(4^n) - 2n - 2$ (5 pts).',
    modelSolution: `(i) $u_1 = S_1 = 6 - 2 - 3 = 1$. For $n \\ge 2$: $u_n = [3(2^n) - 2n - 3] - [3(2^{n-1}) - 2(n-1) - 3] = 3(2^{n-1}) - 2$. At $n = 1$, $3(2^0) - 2 = 1 = u_1$, so $u_n = 3\\cdot 2^{n-1} - 2$ for all $n \\ge 1$.\n(ii) $u_{2r} = 3\\cdot 2^{2r-1} - 2 = 6\\cdot 4^{r-1} - 2$. Summing from $r = 1$ to $n$: $\\sum_{r=1}^{n} u_{2r} = 6\\cdot\\frac{4^n - 1}{4 - 1} - 2n = 2(4^n) - 2n - 2$.`
  },
  {
    id: 'al-h2-2b', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    question: 'An AP has first term $a \\neq 0$ and common difference $d \\neq 0$. Its 1st, 4th, and 10th terms form consecutive terms of a GP. Find the common ratio $r$ of the GP, and determine whether the infinite GP converges.',
    rubric: 'Terms $a, a+3d, a+9d$ satisfy $(a+3d)^2 = a(a+9d)$ (4 pts); Solve $9d^2 = 3ad \\implies a = 3d$ (since $d \\neq 0$) (3 pts); Ratio $r = (a+3d)/a = 6d/3d = 2$, so $|r| = 2 \\ge 1 \\implies$ diverges! (3 pts).',
    modelSolution: `$(a + 3d)^2 = a(a + 9d) \\implies a^2 + 6ad + 9d^2 = a^2 + 9ad \\implies 9d^2 = 3ad \\implies a = 3d$.\nThus $r = \\frac{a + 3d}{a} = \\frac{6d}{3d} = 2$. Since $|r| = 2 \\ge 1$, the infinite GP diverges.`
  },
  {
    id: 'al-h2-2c', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    question: 'A sequence satisfies $u_{n+1} = \\frac{6}{5 - u_n}$ with $u_1 = 1$. Assuming $u_n$ converges to a limit $L$, find the two possible values of $L$. Then show that whenever $1 \\le u_k < 2$, we also have $1 \\le u_{k+1} < 2$, and hence deduce which limit $u_n$ attains.',
    rubric: 'Solve $L = 6/(5-L) \\implies L^2 - 5L + 6 = 0 \\implies L = 2$ or $3$ (4 pts); Invariant bound: $1 \\le u_k < 2 \\implies 3 < 5 - u_k \\le 4 \\implies 1.5 \\le u_{k+1} < 2$ (4 pts); Since $u_1 = 1 \\in [1, 2)$, every $u_n < 2$, so $L = 2$ (2 pts).',
    modelSolution: `$L = \\frac{6}{5-L} \\implies (L-2)(L-3) = 0 \\implies L = 2$ or $3$.\nIf $1 \\le u_k < 2$, then $3 < 5 - u_k \\le 4 \\implies \\frac{3}{2} \\le \\frac{6}{5 - u_k} < 2$, so $1 \\le u_{k+1} < 2$. Since $u_1 = 1 \\in [1, 2)$, repeating this step shows $1 \\le u_n < 2$ for all $n \\ge 1$, so $L \\le 2$, forcing $L = 2$.`
  },
  {
    id: 'al-h2-3a', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    question: `Point $P(3, 1, -2)$ lies outside plane $\\pi: 2x - y + 2z = 10$.\n(i) Find the foot of the perpendicular $F$ from $P$ to $\\pi$, and hence find the reflection $P'$ of $P$ in $\\pi$.\n(ii) Point $Q(1, 3, 1)$ lies on the same side of $\\pi$ as $P$. Using $P'$, find the exact minimum value of $PR + RQ$ as $R$ varies over $\\pi$, and state the coordinates of $R$ where this minimum occurs.`,
    rubric: '(i) Line $PF$: $(3+2t, 1-t, -2+2t)$ into $\\pi \\implies t = 1$, so $F(5, 0, 0)$ and $P\' = 2F - P = (7, -1, 2)$ (5 pts); (ii) Minimum $PR + RQ = |\\overrightarrow{P\'Q}| = |(-6, 4, -1)| = \\sqrt{53}$; line $P\'Q$ meets $\\pi$ at $\\lambda = \\frac{1}{2} \\implies R\\left(4, 1, \\frac{3}{2}\\right)$ (5 pts).',
    modelSolution: `(i) $\\overrightarrow{OF} = (3+2t, 1-t, -2+2t)^\\top$. Plugging into $2x - y + 2z = 10$: $2(3+2t) - (1-t) + 2(-2+2t) = 10 \\implies 9t = 9 \\implies t = 1$, giving $F(5, 0, 0)$ and $P' = 2F - P = (7, -1, 2)$.\n(ii) By reflection symmetry, $PR + RQ = P'R + RQ \\ge P'Q$ with equality when $R$ is the intersection of $P'Q$ with $\\pi$. Here $\\overrightarrow{P'Q} = (-6, 4, -1)^\\top$, so the minimum value is $|\\overrightarrow{P'Q}| = \\sqrt{36 + 16 + 1} = \\sqrt{53}$.\nSubstituting $\\overrightarrow{OR} = (7 - 6\\lambda, -1 + 4\\lambda, 2 - \\lambda)^\\top$ into $\\pi$ gives $2(7 - 6\\lambda) - (-1 + 4\\lambda) + 2(2 - \\lambda) = 10 \\implies 19 - 18\\lambda = 10 \\implies \\lambda = \\frac{1}{2}$, so $R\\left(4, 1, \\frac{3}{2}\\right)$.`
  },
  {
    id: 'al-h2-3b', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    question: 'Line $l$ passes through $A(1, 0, 2)$ with direction $\\mathbf{d} = (1, 2, -1)^\\top$, and plane $\\pi$ has equation $\\mathbf{r}\\cdot(2, -1, 2)^\\top = 6$. Find the exact acute angle between $l$ and $\\pi$, and show whether $l$ lies in, is parallel to, or intersects $\\pi$.',
    rubric: '$\\mathbf{d}\\cdot\\mathbf{n} = 2 - 2 - 2 = -2 \\neq 0 \\implies l$ intersects $\\pi$ at a unique point (4 pts); $\\sin\\theta = \\frac{|-2|}{\\sqrt{6}\\cdot 3} = \\frac{2}{3\\sqrt{6}} = \\frac{\\sqrt{6}}{9} \\implies \\theta = \\sin^{-1}(\\sqrt{6}/9) \\approx 15.8^\\circ$ (6 pts).',
    modelSolution: `$\\mathbf{d}\\cdot\\mathbf{n} = 1(2) + 2(-1) + (-1)(2) = -2 \\neq 0$, so $l$ intersects $\\pi$ uniquely.\nAcute angle $\\theta$ satisfies $\\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|} = \\frac{2}{\\sqrt{6}\\cdot 3} = \\frac{\\sqrt{6}}{9} \\implies \\theta = \\sin^{-1}\\left(\\frac{\\sqrt{6}}{9}\\right) \\approx 15.8^\\circ$.`
  },
  {
    id: 'al-h2-3c', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    question: 'Given non-zero vectors $\\mathbf{a}, \\mathbf{b}$ such that $|\\mathbf{a} + \\mathbf{b}| = |\\mathbf{a} - \\mathbf{b}|$, prove algebraically that $\\mathbf{a} \\perp \\mathbf{b}$, and interpret this result geometrically for a parallelogram.',
    rubric: 'Square both sides: $|\\mathbf{a}|^2 + 2\\mathbf{a}\\cdot\\mathbf{b} + |\\mathbf{b}|^2 = |\\mathbf{a}|^2 - 2\\mathbf{a}\\cdot\\mathbf{b} + |\\mathbf{b}|^2$ (5 pts); Simplify $4\\mathbf{a}\\cdot\\mathbf{b} = 0 \\implies \\mathbf{a}\\perp\\mathbf{b}$ (3 pts); Geometric meaning: a parallelogram with equal diagonals is a rectangle (2 pts).',
    modelSolution: `Squaring: $(\\mathbf{a}+\\mathbf{b})\\cdot(\\mathbf{a}+\\mathbf{b}) = (\\mathbf{a}-\\mathbf{b})\\cdot(\\mathbf{a}-\\mathbf{b}) \\implies 4\\mathbf{a}\\cdot\\mathbf{b} = 0 \\implies \\mathbf{a}\\perp\\mathbf{b}$.\nGeometrically, a parallelogram whose diagonals $|\\mathbf{a}+\\mathbf{b}|$ and $|\\mathbf{a}-\\mathbf{b}|$ have equal length must be a rectangle.`
  },
  {
    id: 'al-h2-4a', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    question: 'The cubic equation $z^3 + az^2 + bz - 26 = 0$ ($a, b \\in \\mathbb{R}$) has $z = 3 - 2i$ as one root. Find the other two roots and the exact values of $a$ and $b$.',
    rubric: 'Conjugate root $3 + 2i$ since $a,b \\in \\mathbb{R}$ (2 pts); Quadratic factor $(z-3)^2 + 4 = z^2 - 6z + 13$ (4 pts); Third root from product $= 26 / 13 = 2$, expand $(z-2)(z^2-6z+13)$ to get $a = -8, b = 25$ (4 pts).',
    modelSolution: `Since coefficients are real, $3 + 2i$ is also a root, giving real factor $(z - 3)^2 + 4 = z^2 - 6z + 13$.\nConstant term $-26$ forces third factor $(z - 2)$ (root $z = 2$). Expanding $(z - 2)(z^2 - 6z + 13) = z^3 - 8z^2 + 25z - 26$, so $a = -8, b = 25$.`
  },
  {
    id: 'al-h2-4b', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    question: 'Solve the simultaneous equations $z + 2w = 5 + i$ and $iz - w^* = -1 + 4i$ for complex numbers $z, w$ in Cartesian form $x + iy$.',
    rubric: 'Substitute $z = 5 + i - 2w$ into second eq: $i(5+i-2w) - w^* = -1 + 4i \\implies 2iw + w^* = i$ (4 pts); Write $w = u + iv$, equate real & imaginary parts: $u - 2v = 0$ and $2u - v = 1$ (4 pts); Solve $u = 2/3, v = 1/3 \\implies w = \\frac{2}{3} + \\frac{1}{3}i, z = \\frac{11}{3} + \\frac{1}{3}i$ (2 pts).',
    modelSolution: `Substitute $z = 5 + i - 2w$: $5i - 1 - 2iw - w^* = -1 + 4i \\implies 2iw + w^* = i$.\nLet $w = u + iv$: $(u - 2v) + i(2u - v) = i \\implies u = 2v$ and $3v = 1 \\implies v = 1/3, u = 2/3$. Thus $w = \\frac{2}{3} + \\frac{1}{3}i$ and $z = \\frac{11}{3} + \\frac{1}{3}i$.`
  },
  {
    id: 'al-h2-4c', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    question: 'Points $A, B, C, D$ on an Argand diagram represent complex numbers such that $z_A = 2 + i$, $z_B = 5 + 3i$, and $ABCD$ is a square labelled anticlockwise. Find the complex numbers representing $C$ and $D$.',
    rubric: 'Side vector $\\overrightarrow{AB} = z_B - z_A = 3 + 2i$ (3 pts); Rotate $90^\\circ$ anticlockwise: $\\overrightarrow{AD} = i(3 + 2i) = -2 + 3i$ (4 pts); $z_D = z_A + (-2+3i) = 4i$, $z_C = z_B + (-2+3i) = 3 + 6i$ (3 pts).',
    modelSolution: `$\\overrightarrow{AB} = 3 + 2i$. Rotating $90^\\circ$ anticlockwise gives $\\overrightarrow{AD} = i(3 + 2i) = -2 + 3i$.\nHence $z_D = (2 + i) + (-2 + 3i) = 4i$ and $z_C = (5 + 3i) + (-2 + 3i) = 3 + 6i$.`
  },
  {
    id: 'al-h2-5a', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    question: `Given that $y^3 + y = x^2 - 2x$ with $y(0) = 0$:\n(i) By implicit differentiation, find the Maclaurin series of $y$ up to and including the $x^3$ term.\n(ii) Hence deduce the exact value of $\\lim_{x \\to 0} \\frac{y + 2x - x^2}{x^3}$.`,
    rubric: '(i) 1st diff: $(3y^2+1)y\' = 2x - 2 \\implies y\'(0) = -2$; 2nd diff: $(3y^2+1)y\'\' + 6y(y\')^2 = 2 \\implies y\'\'(0) = 2$; 3rd diff: $(3y^2+1)y\'\'\' + 18yy\'y\'\' + 6(y\')^3 = 0 \\implies y\'\'\'(0) = 48$, giving $y = -2x + x^2 + 8x^3 + \\dots$ (7 pts); (ii) $\\lim_{x \\to 0} \\frac{y + 2x - x^2}{x^3} = 8$ (3 pts).',
    modelSolution: `(i) Differentiating successively:\n1. $(3y^2 + 1)y' = 2x - 2$. At $(0, 0)$: $y'(0) = -2$.\n2. $(3y^2 + 1)y'' + 6y(y')^2 = 2$. At $(0, 0)$: $y''(0) = 2$.\n3. $(3y^2 + 1)y''' + 18yy'y'' + 6(y')^3 = 0$. At $(0, 0)$: $y'''(0) + 6(-2)^3 = 0 \\implies y'''(0) = 48$.\nHence $y = -2x + \\frac{2}{2!}x^2 + \\frac{48}{3!}x^3 + \\dots = -2x + x^2 + 8x^3 + \\dots$.\n(ii) Using (i), $\\frac{y + 2x - x^2}{x^3} = 8 + O(x) \\to 8$ as $x \\to 0$.`
  },
  {
    id: 'al-h2-5b', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    question: 'Using the substitution $u = y/x$, solve the differential equation $x\\frac{dy}{dx} = y + x e^{y/x}$ given that $y = 0$ when $x = 1$.',
    rubric: '$y = ux \\implies \\frac{dy}{dx} = u + x\\frac{du}{dx}$ (3 pts); Substitute to get $x\\frac{du}{dx} = e^u \\implies \\int e^{-u}du = \\int \\frac{dx}{x}$ (4 pts); $-e^{-u} = \\ln|x| + C$, $C = -1 \\implies y = -x\\ln(1 - \\ln x)$ (3 pts).',
    modelSolution: `Set $y = ux \\implies x(u + x\\frac{du}{dx}) = ux + xe^u \\implies e^{-u}\\frac{du}{dx} = \\frac{1}{x}$.\nIntegrating: $-e^{-u} = \\ln|x| + C$. At $x=1, u=0$: $C = -1$, so $e^{-y/x} = 1 - \\ln x \\implies y = -x\\ln(1 - \\ln x)$.`
  },
  {
    id: 'al-h2-5c', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    question: 'Evaluate the exact integral $\\int_0^1 x\\tan^{-1} x\\,dx$.',
    rubric: 'Choose $u = \\tan^{-1} x, dv = x\\,dx \\implies v = \\frac{1}{2}(x^2 + 1)$ (clever constant $+1/2$!) or $\\frac{1}{2}x^2$ (4 pts); Evaluate $\\left[\\frac{x^2}{2}\\tan^{-1}x\\right]_0^1 - \\frac{1}{2}\\int_0^1 \\frac{x^2}{1+x^2}dx$ (4 pts); Final exact answer $\\frac{\\pi}{4} - \\frac{1}{2}$ (2 pts).',
    modelSolution: `Let $u = \\tan^{-1}x$, $v = \\frac{1}{2}(x^2 + 1)$: $\\left[\\frac{x^2+1}{2}\\tan^{-1}x\\right]_0^1 - \\frac{1}{2}\\int_0^1 1\\,dx = \\frac{\\pi}{4} - \\frac{1}{2}$.`
  },
  {
    id: 'al-h2-6-1a', pillar: 'h2math', moduleCode: '9758-6.1', courseName: '6.1 Probability & P&C',
    question: 'How many ways can 5 men and 3 women be seated at a round table such that NO two women sit next to each other, and two particular men A and B MUST sit together?',
    rubric: 'Group A & B as 1 unit (4 male units in circle: $(4-1)!\\times 2! = 12$) (4 pts); Identify 4 valid slots between the 4 male units (cannot split A and B!) (3 pts); Slot 3 women into 4 slots: $^4P_3 = 24$, total $= 12 \\times 24 = 288$ (3 pts).',
    modelSolution: `Tie A and B together ($2!$ internal orders) to form 4 male units around a circle: $(4 - 1)! \\times 2! = 12$ ways.\nThere are 4 gaps between these 4 units (none between A and B). Slot 3 women into 4 gaps in $^4P_3 = 24$ ways. Total $= 12 \\times 24 = 288$.`
  },
  {
    id: 'al-h2-6-1b', pillar: 'h2math', moduleCode: '9758-6.1', courseName: '6.1 Probability & P&C',
    question: 'Events $A$ and $B$ satisfy $P(A) = 0.45$, $P(B \\mid A) = 0.6$, and $P(B \\mid A\') = 0.2$. Find $P(A \\cap B)$, $P(B)$, $P(A \\mid B)$, and determine whether $A$ and $B$ are independent.',
    rubric: '$P(A\\cap B) = 0.45(0.6) = 0.27$ (2 pts); $P(B) = 0.27 + 0.55(0.2) = 0.38$ (3 pts); $P(A\\mid B) = 27/38 \\approx 0.711$ (3 pts); Not independent since $P(B\\mid A)=0.6 \\neq P(B)=0.38$ (2 pts).',
    modelSolution: `$P(A\\cap B) = 0.27$, $P(B) = 0.27 + 0.11 = 0.38$, $P(A\\mid B) = \\frac{27}{38} \\approx 0.711$. Since $P(B\\mid A) = 0.6 \\neq 0.38 = P(B)$, $A$ and $B$ are NOT independent.`
  },
  {
    id: 'al-h2-6-2a', pillar: 'h2math', moduleCode: '9758-6.2', courseName: '6.2 Discrete RVs & Binomial',
    question: 'A discrete RV $X$ has $P(X = x) = k(x + 1)$ for $x \\in \\{0, 1, 2, 3\\}$. Find $k$, $\\mathbb{E}(X)$, $\\text{Var}(X)$, and $\\text{Var}(3 - 2X)$.',
    rubric: '$k(1+2+3+4)=1 \\implies k=1/10$ (2 pts); $\\mathbb{E}(X) = 2.0$ (3 pts); $\\mathbb{E}(X^2) = 5.0 \\implies \\text{Var}(X) = 1.0$ (3 pts); $\\text{Var}(3-2X) = 4\\text{Var}(X) = 4$ (2 pts).',
    modelSolution: `$10k = 1 \\implies k = 0.1$. $\\mathbb{E}(X) = 0.1(0 + 2 + 6 + 12) = 2$. $\\mathbb{E}(X^2) = 0.1(0 + 2 + 12 + 36) = 5 \\implies \\text{Var}(X) = 5 - 4 = 1$, so $\\text{Var}(3 - 2X) = 4$.`
  },
  {
    id: 'al-h2-6-2b', pillar: 'h2math', moduleCode: '9758-6.2', courseName: '6.2 Discrete RVs & Binomial',
    question: 'A candidate answers $n$ multiple-choice questions on a quiz, where the chance of answering a question correctly is $0.7$. Let $X$ be the number of questions answered correctly. (a) State two assumptions in context required to model $X$ with a standard discrete probability distribution, and identify that distribution. (b) Find the smallest $n$ such that $P(X \\ge 1) > 0.999$.',
    rubric: 'Contextual assumptions: constant prob $0.7$ per question & independence between questions, giving $X \\sim B(n, 0.7)$ (4 pts); $1 - 0.3^n > 0.999 \\implies 0.3^n < 0.001$ (3 pts); $n > \\ln(0.001)/\\ln(0.3) \\approx 5.74 \\implies n = 6$ (3 pts).',
    modelSolution: `(a) Whether each question is answered correctly is independent of all other questions, and the probability of answering any question correctly is a constant $0.7$, so $X \\sim B(n, 0.7)$ (Binomial distribution).\n(b) $P(X \\ge 1) = 1 - 0.3^n > 0.999 \\implies 0.3^n < 0.001 \\implies n > 5.74 \\implies$ least $n = 6$.`
  },
  {
    id: 'al-h2-6-3a', pillar: 'h2math', moduleCode: '9758-6.3', courseName: '6.3 Normal Distribution',
    question: 'Apples have mass $A \\sim N(180, 12^2)$ and oranges have mass $O \\sim N(210, 15^2)$ (independent). Find the probability that the total mass of 3 randomly chosen apples exceeds twice the mass of 1 randomly chosen orange by more than 100 g.',
    rubric: 'Define $D = A_1 + A_2 + A_3 - 2O$ (4 pts); $\\mathbb{E}(D) = 540 - 420 = 120$, $\\text{Var}(D) = 3(12^2) + 2^2(15^2) = 432 + 900 = 1332$ (4 pts); $P(D > 100) = P(Z > -20/\\sqrt{1332}) \\approx P(Z > -0.548) \\approx 0.708$ (2 pts).',
    modelSolution: `$D = A_1 + A_2 + A_3 - 2O \\sim N(120, 3(144) + 4(225)) = N(120, 1332)$.\n$P(D > 100) = P\\left(Z > \\frac{100 - 120}{\\sqrt{1332}}\\right) \\approx P(Z > -0.5480) \\approx 0.708$.`
  },
  {
    id: 'al-h2-6-3b', pillar: 'h2math', moduleCode: '9758-6.3', courseName: '6.3 Normal Distribution',
    question: 'A Normal RV $X \\sim N(\\mu, \\sigma^2)$ satisfies $P(X > 65) = 0.15$ and $P(X < 40) = 0.25$. Find $\\mu$ and $\\sigma$ to 3 significant figures.',
    rubric: 'Standardize: $(65-\\mu)/\\sigma = 1.0364$ and $(40-\\mu)/\\sigma = -0.6745$ (5 pts); Subtract to get $25/\\sigma = 1.7109 \\implies \\sigma \\approx 14.6$ (3 pts); $\\mu \\approx 49.9$ (2 pts).',
    modelSolution: `$\\frac{65 - \\mu}{\\sigma} = 1.0364$, $\\frac{40 - \\mu}{\\sigma} = -0.6745 \\implies \\sigma = \\frac{25}{1.7109} \\approx 14.6$, $\\mu \\approx 49.9$.`
  },
  {
    id: 'al-h2-6-4a', pillar: 'h2math', moduleCode: '9758-6.4', courseName: '6.4 Sampling & CLT',
    question: 'A skewed population has mean $\\mu = 12$ and variance $\\sigma^2 = 16$. Explain why we CANNOT find $P(X > 13)$ for a single observation, yet we CAN approximate $P(\\bar{X} > 13)$ for a random sample of size $n = 64$, and compute this probability.',
    rubric: 'Single $X$ distribution is skewed/unknown (3 pts); By CLT ($n=64$ large), $\\bar{X} \\sim N(12, 16/64) = N(12, 0.25)$ approx (4 pts); $P(\\bar{X} > 13) = P(Z > 2) \\approx 0.0228$ (3 pts).',
    modelSolution: `The exact distribution of $X$ is unknown/skewed, so $P(X>13)$ cannot be found. For $n=64$ (large), by CLT $\\bar{X} \\sim N(12, 16/64) = N(12, 0.5^2)$ approximately, giving $P(\\bar{X} > 13) = P(Z > 2) \\approx 0.0228$.`
  },
  {
    id: 'al-h2-6-4b', pillar: 'h2math', moduleCode: '9758-6.4', courseName: '6.4 Sampling & CLT',
    question: 'A random sample of $n = 36$ observations has $\\sum(x - 100) = -54$ and $\\sum(x - 100)^2 = 420$. Compute unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$.',
    rubric: '$\\bar{x} = 100 - 54/36 = 98.5$ (4 pts); $s^2 = \\frac{1}{35}(420 - (-54)^2/36) = \\frac{339}{35} \\approx 9.69$ (6 pts).',
    modelSolution: `$\\bar{x} = 100 + \\frac{-54}{36} = 98.5$.\n$s^2 = \\frac{1}{35}\\left(420 - \\frac{(-54)^2}{36}\\right) = \\frac{339}{35} \\approx 9.69$.`
  },
  {
    id: 'al-h2-6-5a', pillar: 'h2math', moduleCode: '9758-6.5', courseName: '6.5 Hypothesis Testing',
    question: 'A factory claims mean battery life is $\\mu = 50$ hr. A random sample of $n = 40$ batteries gives $\\sum(x - 50) = -72$ and $\\sum(x - 50)^2 = 1480$. Test at the 5% significance level whether the mean battery life is less than 50 hr, justifying your choice of test and any assumptions or theorems required.',
    rubric: '$\\bar{x} = 50 - 72/40 = 48.2$, $s^2 = \\frac{1}{39}(1480 - 72^2/40) = 34.626$ (4 pts); $H_0: \\mu=50, H_1: \\mu < 50$; $z = \\frac{48.2 - 50}{\\sqrt{34.626/40}} \\approx -1.935$ (4 pts); $p$-value $\\approx 0.0265 < 0.05 \\implies$ reject $H_0$ in context; CLT needed since population distribution unknown and $n=40$ large (2 pts).',
    modelSolution: `$\\bar{x} = 48.2$, $s^2 = \\frac{1}{39}(1480 - 129.6) = 34.6256$.\nUnder $H_0: \\mu = 50$, by CLT ($n = 40$ large), $Z = \\frac{48.2 - 50}{\\sqrt{34.6256/40}} \\approx -1.935$, $p = 0.0265 < 0.05$. Reject $H_0$: sufficient evidence at 5% level that mean battery life is less than 50 hr.`
  },
  {
    id: 'al-h2-6-5b', pillar: 'h2math', moduleCode: '9758-6.5', courseName: '6.5 Hypothesis Testing',
    question: 'Packet masses follow $N(\\mu, 4^2)$. A 2-tail test of $H_0: \\mu = 250$ vs $H_1: \\mu \\neq 250$ is conducted at the $1\\%$ significance level using $n = 16$ packets. Find the exact critical region for the sample mean $\\bar{x}$.',
    rubric: 'Under $H_0$, $\\bar{X} \\sim N(250, 16/16) = N(250, 1)$ (exact, no CLT) (4 pts); 2-tail $1\\%$ critical $z = \\pm 2.5758$ (3 pts); Reject $H_0$ if $\\bar{x} \\le 247.42$ or $\\bar{x} \\ge 252.58$ (3 pts).',
    modelSolution: `Under $H_0$, $\\bar{X} \\sim N(250, 1)$. For a 2-tail 1% test, $|z| \\ge 2.5758$, so the critical region is $\\bar{x} \\le 247.42$ or $\\bar{x} \\ge 252.58$.`
  },
  {
    id: 'al-h2-6-6a', pillar: 'h2math', moduleCode: '9758-6.6', courseName: '6.6 Correlation & Regression',
    question: 'A chemist measures reaction rate $y$ at controlled temperatures $x \\in [20, 60]$. Linear regression gives $r = 0.941$, while regressing $\\ln y$ on $x$ gives $r = 0.998$ with $\\ln y = 0.42 + 0.05x$. (a) Explain why the exponential model is better. (b) Estimate $x$ when $y = 20$ and comment on reliability.',
    rubric: '$|r|=0.998$ closer to 1 + scatter curves upwards (exponential growth) (4 pts); Solve $\\ln 20 = 0.42 + 0.05x \\implies x \\approx 51.5$ (must use $\\ln y$-on-$x$ since $x$ is controlled!) (4 pts); Reliable: $|r|$ very close to 1 AND $x=51.5 \\in [20,60]$ (interpolation) (2 pts).',
    modelSolution: `(a) $|r|=0.998$ is much closer to 1 than $0.941$, matching exponential curvature.\n(b) Since $x$ is controlled, use $\\ln y = 0.42 + 0.05x$: $x = (\\ln 20 - 0.42)/0.05 \\approx 51.5$. Reliable because $|r| \\approx 1$ and $51.5 \\in [20, 60]$ (interpolation).`
  },
  {
    id: 'al-h2-6-6b', pillar: 'h2math', moduleCode: '9758-6.6', courseName: '6.6 Correlation & Regression',
    question: 'Give a concrete dataset of 5 points $(x_i, y_i)$ with exact functional relationship $y = x^2$ whose product-moment correlation coefficient is $r = 0$, and explain what this proves about interpreting $r$.',
    rubric: 'Symmetric points e.g. $(-2,4), (-1,1), (0,0), (1,1), (2,4)$ (5 pts); Show $\\sum(x-\\bar{x})(y-\\bar{y}) = 0 \\implies r = 0$ (3 pts); Proves $r$ ONLY measures *linear* correlation, not general dependence (2 pts).',
    modelSolution: `Take $(-2,4), (-1,1), (0,0), (1,1), (2,4)$: $\\bar{x}=0$, $\\bar{y}=2$, and $\\sum x_i(y_i - 2) = (-2)(2)+(-1)(-1)+0+(1)(-1)+(2)(2) = 0 \\implies r = 0$ despite exact quadratic dependence! Thus $r=0$ only means no *linear* relationship.`
  },

  // ==================== H2 FURTHER MATH (9649) — 23 Creative Questions ====================
  {
    id: 'al-fm-1a', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    question: `(i) Let $z = e^{i\\theta}$. Using $z + z^{-1} = 2\\cos\\theta$ and de Moivre's theorem, prove that $\\cos^4\\theta = \\frac{1}{8}(\\cos 4\\theta + 4\\cos 2\\theta + 3)$.\n(ii) Hence find the exact value of $\\int_0^{\\pi/4} \\cos^4\\theta\\,d\\theta$.`,
    rubric: '(i) $(2\\cos\\theta)^4 = (z + z^{-1})^4 = (z^4 + z^{-4}) + 4(z^2 + z^{-2}) + 6 = 2\\cos 4\\theta + 8\\cos 2\\theta + 6 \\implies \\cos^4\\theta = \\frac{1}{8}(\\cos 4\\theta + 4\\cos 2\\theta + 3)$ (5 pts); (ii) Integrate term-by-term: $\\frac{1}{8}\\left[\\frac{1}{4}\\sin 4\\theta + 2\\sin 2\\theta + 3\\theta\\right]_0^{\\pi/4} = \\frac{3\\pi}{32} + \\frac{1}{4}$ (5 pts).',
    modelSolution: `(i) $(2\\cos\\theta)^4 = (z + z^{-1})^4 = z^4 + 4z^2 + 6 + 4z^{-2} + z^{-4} = (z^4 + z^{-4}) + 4(z^2 + z^{-2}) + 6 = 2\\cos 4\\theta + 8\\cos 2\\theta + 6$. Dividing by $16$ gives $\\cos^4\\theta = \\frac{1}{8}(\\cos 4\\theta + 4\\cos 2\\theta + 3)$.\n(ii) $\\int_0^{\\pi/4} \\cos^4\\theta\\,d\\theta = \\frac{1}{8}\\left[\\frac{1}{4}\\sin 4\\theta + 2\\sin 2\\theta + 3\\theta\\right]_0^{\\pi/4} = \\frac{1}{8}\\left(0 + 2 + \\frac{3\\pi}{4}\\right) = \\frac{1}{4} + \\frac{3\\pi}{32}$.`
  },
  {
    id: 'al-fm-1b', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    question: `(i) Solve the equation $z^4 = -8 + 8\\sqrt{3}i$, giving all four roots in exact exponential form $re^{i\\theta}$ where $r > 0$ and $-\\pi < \\theta \\le \\pi$.\n(ii) The four roots are plotted on an Argand diagram. State the geometrical shape they form, and find its exact perimeter and area.`,
    rubric: '(i) $-8 + 8\\sqrt{3}i = 16e^{i2\\pi/3}$; fourth roots $2e^{i(\\pi/6 + k\\pi/2)}$ for $k = -2, -1, 0, 1$, i.e. $2e^{-i5\\pi/6}, 2e^{-i\\pi/3}, 2e^{i\\pi/6}, 2e^{i2\\pi/3}$ (6 pts); (ii) Square inscribed in circle of radius $2$: side $= 2\\sqrt{2}$, perimeter $= 8\\sqrt{2}$, area $= 8$ (4 pts).',
    modelSolution: `(i) $|-8 + 8\\sqrt{3}i| = 16$ and $\\arg(-8 + 8\\sqrt{3}i) = \\frac{2\\pi}{3}$, so $z^4 = 16e^{i(2\\pi/3 + 2k\\pi)}$. Taking fourth roots gives $z = 2e^{i(\\pi/6 + k\\pi/2)}$: for $k = -2, -1, 0, 1$, the four roots are $2e^{-i5\\pi/6}$, $2e^{-i\\pi/3}$, $2e^{i\\pi/6}$, and $2e^{i2\\pi/3}$.\n(ii) The four points lie equally spaced (at $\\frac{\\pi}{2}$ intervals) on the circle $|z| = 2$, forming a square of diagonal $4$ and side length $2\\sqrt{2}$. Hence perimeter $= 8\\sqrt{2}$ and area $= (2\\sqrt{2})^2 = 8$.`
  },
  {
    id: 'al-fm-1c', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    question: `A cardioid $C$ has polar equation $r = a(1 + \\cos\\theta)$ for $-\\pi < \\theta \\le \\pi$, where $a > 0$.\n(i) Find the exact total area enclosed by $C$.\n(ii) Find the exact area of the region lying inside $C$ and outside the circle $r = \\frac{3a}{2}$.`,
    rubric: '(i) Area $= 2\\cdot\\frac{1}{2}\\int_0^\\pi a^2(1+\\cos\\theta)^2\\,d\\theta = \\frac{3}{2}\\pi a^2$ (4 pts); (ii) Intersections: $a(1+\\cos\\theta) = \\frac{3a}{2} \\implies \\theta = \\pm\\frac{\\pi}{3}$ (2 pts); Area $= 2\\cdot\\frac{1}{2}\\int_0^{\\pi/3} \\left[a^2(1+\\cos\\theta)^2 - \\frac{9a^2}{4}\\right]d\\theta = a^2\\left(\\frac{9\\sqrt{3}}{8} - \\frac{\\pi}{4}\\right)$ (4 pts).',
    modelSolution: `(i) By symmetry, Area $= 2 \\cdot \\frac{1}{2}\\int_0^\\pi a^2(1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta = a^2\\left(\\pi + 0 + \\frac{\\pi}{2}\\right) = \\frac{3}{2}\\pi a^2$.\n(ii) Solving $a(1 + \\cos\\theta) = \\frac{3a}{2}$ gives $\\cos\\theta = \\frac{1}{2} \\implies \\theta = \\pm\\frac{\\pi}{3}$. By symmetry, the required area is:\n$$2 \\cdot \\frac{1}{2}\\int_0^{\\pi/3} \\left[a^2(1 + \\cos\\theta)^2 - \\frac{9a^2}{4}\\right]d\\theta = a^2\\int_0^{\\pi/3} \\left(-\\frac{3}{4} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)d\\theta = a^2\\left[-\\frac{3}{4}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^{\\pi/3} = a^2\\left(\\frac{9\\sqrt{3}}{8} - \\frac{\\pi}{4}\\right).$$`
  },
  {
    id: 'al-fm-2a', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    question: 'A solid torus (doughnut) is formed by revolving the circle $(x - R)^2 + y^2 = r^2$ ($0 < r < R$) about the $y$-axis. Prove that its exact volume is $V = 2\\pi^2 R r^2$.',
    rubric: 'Washer method: $x_{\\pm} = R \\pm \\sqrt{r^2 - y^2}$, $V = \\pi\\int_{-r}^r (x_+^2 - x_-^2)\\,dy = 4\\pi R\\int_{-r}^r \\sqrt{r^2 - y^2}\\,dy$ (or shell method $2\\pi\\int_{R-r}^{R+r} 2x\\sqrt{r^2-(x-R)^2}\\,dx$ with $u=x-R$) (7 pts); Recognize semicircle area $\\frac{1}{2}\\pi r^2 \\implies V = 2\\pi^2 R r^2$ (3 pts).',
    modelSolution: `Solving for $x$: $x_{\\pm} = R \\pm \\sqrt{r^2 - y^2}$. By washers about the $y$-axis:\n$V = \\pi\\int_{-r}^r \\left[(R + \\sqrt{r^2 - y^2})^2 - (R - \\sqrt{r^2 - y^2})^2\\right]dy = 4\\pi R\\int_{-r}^r \\sqrt{r^2 - y^2}\\,dy = 4\\pi R\\left(\\frac{1}{2}\\pi r^2\\right) = 2\\pi^2 R r^2$. (Alternatively, shells with $u = x - R$ give the same integral via odd-function symmetry.)`
  },
  {
    id: 'al-fm-2b', pillar: 'h2fm', moduleCode: '9649-3', courseName: 'Multivariable Calculus (MVC)',
    question: 'Consider the surface $z = f(x, y) = x^3 - 3xy^2$. Show that $(0, 0)$ is a critical point where the second-derivative test is inconclusive, and prove directly that $(0, 0)$ is neither a local maximum nor a local minimum.',
    rubric: '$f_x = 3x^2 - 3y^2 = 0, f_y = -6xy = 0 \\implies (0,0)$ only (3 pts); $f_{xx}=6x, f_{yy}=-6x, f_{xy}=-6y$ all vanish at $(0,0) \\implies D = 0$ (3 pts); Along $y = 0$, $f(x,0) = x^3$ changes sign from negative ($x<0$) to positive ($x>0$) arbitrarily close to $(0,0)$ (4 pts).',
    modelSolution: `At $(0,0)$, $f_x = f_y = 0$ and all second partials vanish, so $D = 0$ (test inconclusive).\nAlong the line $y = 0$, $f(x, 0) = x^3$, which takes strictly positive values for $x > 0$ and strictly negative values for $x < 0$ in every neighborhood of $(0,0)$. Hence $(0,0)$ is a saddle point.`
  },
  {
    id: 'al-fm-2c', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    question: 'Find the exact surface area generated by revolving the curve $y = \\sqrt{2x}$ ($0 \\le x \\le \\frac{3}{2}$) completely about the $x$-axis.',
    rubric: '$y\' = \\frac{1}{\\sqrt{2x}} \\implies y\\sqrt{1 + (y\')^2} = \\sqrt{2x}\\sqrt{1 + \\frac{1}{2x}} = \\sqrt{2x + 1}$ (4 pts); $S = 2\\pi\\int_0^{3/2} \\sqrt{2x + 1}\\,dx = 2\\pi\\left[\\frac{1}{3}(2x + 1)^{3/2}\\right]_0^{3/2}$ (4 pts); Final exact answer $\\frac{14\\pi}{3}$ (2 pts).',
    modelSolution: `$\\frac{dy}{dx} = \\frac{1}{\\sqrt{2x}}$, so $y\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = \\sqrt{2x}\\sqrt{1 + \\frac{1}{2x}} = \\sqrt{2x + 1}$.\nHence $S = 2\\pi\\int_0^{3/2} \\sqrt{2x + 1}\\,dx = 2\\pi\\left[\\frac{1}{3}(2x + 1)^{3/2}\\right]_0^{3/2} = \\frac{2\\pi}{3}(8 - 1) = \\frac{14\\pi}{3}$.`
  },
  {
    id: 'al-fm-3a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'Solve $y\'\' + 4y = 8\\cos(2x)$ with $y(0) = 1, y\'(0) = 0$. Explain physically what happens to the amplitude of $y(x)$ as $x \\to \\infty$ and why.',
    rubric: 'Auxiliary $m^2 + 4 = 0 \\implies y_{\\text{CF}} = A\\cos 2x + B\\sin 2x$ (3 pts); Resonance trial $y_{\\text{PI}} = x(C\\cos 2x + D\\sin 2x) \\implies C=0, D=2$ (4 pts); $y = \\cos 2x + 2x\\sin 2x$; amplitude grows linearly without bound (resonance!) (3 pts).',
    modelSolution: `$y_{\\text{CF}} = A\\cos 2x + B\\sin 2x$. Because $\\cos 2x$ duplicates CF, try $y_{\\text{PI}} = x(C\\cos 2x + D\\sin 2x)$: substituting gives $-4C\\sin 2x + 4D\\cos 2x = 8\\cos 2x \\implies C = 0, D = 2$.\nICs give $A = 1, B = 0 \\implies y = \\cos 2x + 2x\\sin 2x$. Amplitude grows unboundedly as $2x$ (resonance).`
  },
  {
    id: 'al-fm-3b', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'A fish population obeys $\\frac{dP}{dt} = 0.2 P\\left(1 - \\frac{P}{1000}\\right) - h$. Find the critical harvesting rate $h_c$ above which the population collapses, and for $h = 32$ find both equilibrium points and classify their stability.',
    rubric: 'Max of $0.2P(1-P/1000)$ at $P = 500$ gives $h_c = 50$ (4 pts); At $h = 32$: $P^2 - 1000P + 160000 = 0 \\implies P = 200, 800$ (3 pts); Sign of $dP/dt$: negative on $(0,200)$, positive on $(200,800)$, negative on $(800,\\infty) \\implies P=200$ unstable tipping point, $P=800$ stable (3 pts).',
    modelSolution: `$h_c = \\frac{rK}{4} = \\frac{0.2(1000)}{4} = 50$.\nAt $h = 32$: $0.0002(P - 200)(800 - P) = 0 \\implies P = 200$ (unstable threshold — below 200, fish go extinct!) and $P = 800$ (stable equilibrium).`
  },
  {
    id: 'al-fm-3c', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'Using the substitution $x = e^t$, transform the Cauchy-Euler ODE $x^2 y\'\' - 3x y\' + 4y = 0$ ($x > 0$) into a constant-coefficient ODE in $t$ and find its general solution in terms of $x$.',
    rubric: 'Chain rule: $xy\' = \\dot{y}$, $x^2 y\'\' = \\ddot{y} - \\dot{y}$ (4 pts); Substitute: $\\ddot{y} - 4\\dot{y} + 4y = 0$ (3 pts); Repeated root $m = 2 \\implies y = (A + Bt)e^{2t} = (A + B\\ln x)x^2$ (3 pts).',
    modelSolution: `With $t = \\ln x$, $\\frac{dy}{dx} = \\frac{1}{x}\\dot{y}$ and $x^2 y'' = \\ddot{y} - \\dot{y}$.\nODE becomes $\\ddot{y} - 4\\dot{y} + 4y = 0 \\implies (m - 2)^2 = 0 \\implies y = (A + B\\ln x)x^2$.`
  },
  {
    id: 'al-fm-4a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'Find an explicit closed-form expression for the sequence $u_{n+1} = \\frac{u_n}{1 + 3u_n}$ ($u_0 = 1$), and determine $\\lim_{n\\to\\infty} n u_n$.',
    rubric: 'Substitute $v_n = 1/u_n \\implies v_{n+1} = v_n + 3$ (AP!) (5 pts); $v_n = 1 + 3n \\implies u_n = \\frac{1}{1 + 3n}$ (3 pts); $\\lim_{n\\to\\infty} n u_n = \\frac{1}{3}$ (2 pts).',
    modelSolution: `Invert: $\\frac{1}{u_{n+1}} = \\frac{1}{u_n} + 3$. Letting $v_n = 1/u_n$ gives $v_n = v_0 + 3n = 1 + 3n$, so $u_n = \\frac{1}{1 + 3n}$ and $\\lim_{n\\to\\infty} n u_n = \\frac{1}{3}$.`
  },
  {
    id: 'al-fm-4b', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    question: 'Consider solving $x^3 - 3x + 1 = 0$ via fixed-point iteration. Compare the two rearrangements $x_{n+1} = \\frac{1}{3}(x_n^3 + 1)$ and $x_{n+1} = (3x_n - 1)^{1/3}$ near the root $\\alpha \\approx 0.347$, proving which converges and which diverges.',
    rubric: 'Check $|F\'(\\alpha)| < 1$: for $F_1(x) = \\frac{1}{3}(x^3+1)$, $F_1\'(\\alpha) = \\alpha^2 \\approx 0.12 < 1$ (converges!) (5 pts); For $F_2(x) = (3x-1)^{1/3}$, $F_2\'(\\alpha) = (3\\alpha - 1)^{-2/3} = (\\alpha^3)^{-2/3} = \\alpha^{-2} \\approx 8.3 > 1$ (diverges!) (5 pts).',
    modelSolution: `- $F_1'(x) = x^2 \\implies |F_1'(\\alpha)| \\approx 0.12 < 1$: **converges** smoothly.\n- $F_2'(x) = (3x - 1)^{-2/3} = \\alpha^{-2} \\approx 8.3 > 1$: **diverges** rapidly away from $\\alpha$.`
  },
  {
    id: 'al-fm-4c', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    question: `Consider the initial-value problem $\\frac{dy}{dx} = x + y$ with $y(0) = 1$.\n(i) Using the Improved Euler method with step size $h = 0.1$, estimate $y(0.2)$ to $5$ decimal places.\n(ii) Solve the differential equation exactly using an integrating factor, and hence find the percentage error of your estimate in (i).`,
    rubric: '(i) Step 1 ($0 \\to 0.1$): predictor $u_1 = 1.1$, corrector $y_1 = 1 + 0.05(1 + 1.2) = 1.11$; Step 2 ($0.1 \\to 0.2$): $u_2 = 1.11 + 0.1(1.21) = 1.231$, $y_2 = 1.11 + 0.05(1.21 + 1.431) = 1.24205$ (5 pts); (ii) Integrating factor $e^{-x}$ gives $y = 2e^x - x - 1$; exact $y(0.2) = 2e^{0.2} - 1.2 \\approx 1.24281$, error $\\approx 0.061\\%$ (5 pts).',
    modelSolution: `(i) With $f(x, y) = x + y$ and $h = 0.1$:\n- Step 1: $k_1 = 0 + 1 = 1$, $u_1 = 1 + 0.1(1) = 1.1$, $k_2 = 0.1 + 1.1 = 1.2 \\implies y_1 = 1 + 0.05(1 + 1.2) = 1.11$.\n- Step 2: $k_1 = 0.1 + 1.11 = 1.21$, $u_2 = 1.11 + 0.1(1.21) = 1.231$, $k_2 = 0.2 + 1.231 = 1.431 \\implies y_2 = 1.11 + 0.05(1.21 + 1.431) = 1.24205$.\n(ii) Rewriting $y' - y = x$ with integrating factor $e^{-x}$: $\\frac{d}{dx}(ye^{-x}) = xe^{-x} \\implies ye^{-x} = -(x + 1)e^{-x} + C$. Using $y(0) = 1$ gives $C = 2$, so $y = 2e^x - x - 1$.\nExact $y(0.2) = 2e^{0.2} - 1.2 \\approx 1.242806$, giving percentage error $\\frac{|1.24205 - 1.242806|}{1.242806} \\times 100\\% \\approx 0.061\\%$.`
  },
  {
    id: 'al-fm-5a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'For the matrix $M = \\begin{pmatrix} 5 & -2 \\\\ 6 & -2 \\end{pmatrix}$, find an explicit formula for $M^n$ ($n \\in \\mathbb{Z}^+$), and determine $\\lim_{n\\to\\infty} 2^{-n} M^n$, commenting on the rank of the limiting matrix.',
    rubric: '$\\det(M-\\lambda I) = \\lambda^2 - 3\\lambda + 2 = 0 \\implies \\lambda = 1, 2$ (3 pts); Eigenvectors $(1,2)^\\top$ for $1$, $(2,3)^\\top$ for $2$, $Q = \\begin{pmatrix}1&2\\\\2&3\\end{pmatrix}, Q^{-1} = \\begin{pmatrix}-3&2\\\\2&-1\\end{pmatrix}$ (4 pts); $M^n = \\begin{pmatrix}4\\cdot 2^n - 3 & 2 - 2\\cdot 2^n \\\\ 6\\cdot 2^n - 6 & 4 - 3\\cdot 2^n\\end{pmatrix}$, so $2^{-n}M^n \\to \\begin{pmatrix}4 & -2 \\\\ 6 & -3\\end{pmatrix}$ (rank 1!) (3 pts).',
    modelSolution: `Eigenvalues $\\lambda_1 = 1, \\lambda_2 = 2$; $Q = \\begin{pmatrix}1&2\\\\2&3\\end{pmatrix}$, $M^n = Q\\text{diag}(1, 2^n)Q^{-1} = \\begin{pmatrix}4\\cdot 2^n - 3 & 2 - 2^{n+1} \\\\ 6\\cdot 2^n - 6 & 4 - 3\\cdot 2^n\\end{pmatrix}$. Dividing by $2^n$ converges to the rank-1 matrix $\\begin{pmatrix}4&-2\\\\6&-3\\end{pmatrix}$.`
  },
  {
    id: 'al-fm-5b', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'Let $V = \\mathcal{P}_2(\\mathbb{R})$ be the real vector space of polynomials of degree $\\le 2$, and $W = \\{p \\in V : p(1) = 0 \\text{ and } p\'(1) = 0\\}$. Prove $W$ is a subspace of $V$ and find a basis and $\\dim(W)$.',
    rubric: 'Subspace check: $0 \\in W$, closure under $\\alpha p + \\beta q$ by linearity of evaluation & derivative (5 pts); $p(1)=p\'(1)=0 \\iff (x-1)^2 \\mid p(x) \\implies p(x) = c(x-1)^2$ (3 pts); Basis $\\{(x-1)^2\\}$, $\\dim(W) = 1$ (2 pts).',
    modelSolution: `Zero polynomial satisfies $0(1)=0'(1)=0$; if $p,q \\in W$, $(\\alpha p + \\beta q)(1) = 0$ and $(\\alpha p + \\beta q)'(1) = 0$, so $W$ is a subspace.\nAny quadratic with double root at $1$ is $c(x - 1)^2$, so $\\{(x-1)^2\\}$ is a basis and $\\dim(W) = 1$.`
  },
  {
    id: 'al-fm-5c', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    question: 'Find the $2\\times 2$ matrix representing reflection in the line $y = 2x$ in $\\mathbb{R}^2$, showing your derivation from first principles.',
    rubric: 'Vector $(1,2)^\\top$ along line has eigenvalue $+1$; perpendicular $(-2,1)^\\top$ has eigenvalue $-1$ (5 pts); $M = Q\\text{diag}(1,-1)Q^{-1} = \\frac{1}{5}\\begin{pmatrix}-3 & 4 \\\\ 4 & 3\\end{pmatrix}$ (5 pts).',
    modelSolution: `Along the mirror line, $M\\begin{pmatrix}1\\\\2\\end{pmatrix} = \\begin{pmatrix}1\\\\2\\end{pmatrix}$; perpendicular to it, $M\\begin{pmatrix}-2\\\\1\\end{pmatrix} = -\\begin{pmatrix}-2\\\\1\\end{pmatrix}$.\nThus $M = \\begin{pmatrix}1&-2\\\\2&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\frac{1}{5}\\begin{pmatrix}1&2\\\\-2&1\\end{pmatrix} = \\frac{1}{5}\\begin{pmatrix}-3&4\\\\4&3\\end{pmatrix}$.`
  },
  {
    id: 'al-fm-3-1a', pillar: 'h2fm', moduleCode: '9649-3.1', courseName: '3.1 Poisson & Geometric RVs',
    question: 'Calls arrive at a helpdesk independently and singly at a constant average rate of $3$ per 10 minutes. Find (a) the probability of waiting more than 5 minutes for the next call, and (b) given that 4 calls arrived in a 10-minute period, the probability that all 4 arrived in the first 5 minutes.',
    rubric: 'Rate $\\lambda = 0.3$/min $\\implies P(T > 5) = e^{-1.5} \\approx 0.2231$ (5 pts); Conditional on $N(10)=4$, each call lands in first 5 min independently with prob $1/2 \\implies (1/2)^4 = 1/16$ (5 pts).',
    modelSolution: `(a) $T \\sim \\text{Exp}(0.3) \\implies P(T > 5) = e^{-1.5} \\approx 0.2231$.\n(b) $\\frac{P(N_5 = 4)P(N_{5..10} = 0)}{P(N_{10} = 4)} = \\frac{(e^{-1.5}1.5^4/4!)(e^{-1.5})}{e^{-3}3^4/4!} = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$.`
  },
  {
    id: 'al-fm-3-1b', pillar: 'h2fm', moduleCode: '9649-3.1', courseName: '3.1 Poisson & Geometric RVs',
    question: 'Two players take turns rolling a fair 6-sided die until someone rolls a 6 (the first to roll a 6 wins). Find the exact probability that Player 1 wins and the expected total number of rolls before the game ends.',
    rubric: 'Total rolls $X \\sim \\text{Geo}(1/6) \\implies \\mathbb{E}(X) = 6$ (3 pts); Player 1 wins on odd rolls: $P = \\sum_{k=0}^\\infty (5/6)^{2k}(1/6) = \\frac{1/6}{1 - 25/36} = \\frac{6}{11}$ (or conditioning $p = \\frac{1}{6} + \\frac{5}{6}(1-p)$) (7 pts).',
    modelSolution: `Total rolls $X \\sim \\text{Geo}(1/6) \\implies \\mathbb{E}(X) = 6$.\nBy memorylessness, if Player 1 misses ($5/6$), Player 2 becomes "first player": $p = \\frac{1}{6} + \\frac{5}{6}(1 - p) \\implies \\frac{11}{6}p = 1 \\implies p = \\frac{6}{11}$.`
  },
  {
    id: 'al-fm-3-2a', pillar: 'h2fm', moduleCode: '9649-3.2', courseName: '3.2 Continuous RVs, Uniform & Exp',
    question: 'A continuous RV $X$ has piecewise PDF $f(x) = kx$ for $0 \\le x \\le 2$, $f(x) = k(4 - x)$ for $2 < x \\le 4$, and $0$ otherwise. Find $k$, the exact CDF $F(x)$, the median, and $\\text{Var}(X)$.',
    rubric: 'Area $= 4k = 1 \\implies k = 1/4$ (2 pts); $F(x) = x^2/8$ on $[0,2]$, $1 - (4-x)^2/8$ on $(2,4]$ (3 pts); Symmetry gives median $= \\mathbb{E}(X) = 2$ (2 pts); $\\mathbb{E}(X^2) = 14/3 \\implies \\text{Var}(X) = 2/3$ (3 pts).',
    modelSolution: `Triangle area $\\frac{1}{2}(4)(2k) = 1 \\implies k = \\frac{1}{4}$. Integrating piecewise gives $F(x) = 0$ for $x < 0$, $F(x) = \\frac{x^2}{8}$ for $0 \\le x \\le 2$, $F(x) = 1 - \\frac{(4 - x)^2}{8}$ for $2 < x \\le 4$, and $F(x) = 1$ for $x > 4$.\nBy symmetry, median $= \\mathbb{E}(X) = 2$, and $\\text{Var}(X) = \\mathbb{E}[(X-2)^2] = 2\\int_0^2 u^2\\cdot\\frac{2-u}{4}\\,du = \\frac{1}{2}\\left[\\frac{2u^3}{3} - \\frac{u^4}{4}\\right]_0^2 = \\frac{2}{3}$.`
  },
  {
    id: 'al-fm-3-2b', pillar: 'h2fm', moduleCode: '9649-3.2', courseName: '3.2 Continuous RVs, Uniform & Exp',
    question: 'Two independent Exponential lifetimes $T_1 \\sim \\text{Exp}(\\lambda_1)$ and $T_2 \\sim \\text{Exp}(\\lambda_2)$ run in parallel. Prove that $M = \\min(T_1, T_2)$ is ALSO Exponential with rate $\\lambda_1 + \\lambda_2$, and find its median.',
    rubric: '$P(M > t) = P(T_1 > t \\cap T_2 > t) = e^{-\\lambda_1 t} e^{-\\lambda_2 t} = e^{-(\\lambda_1+\\lambda_2)t}$ (6 pts); Differentiate $1 - e^{-(\\lambda_1+\\lambda_2)t} \\implies M \\sim \\text{Exp}(\\lambda_1+\\lambda_2)$ (2 pts); Median $= \\frac{\\ln 2}{\\lambda_1 + \\lambda_2}$ (2 pts).',
    modelSolution: `$P(M > t) = P(T_1 > t)P(T_2 > t) = e^{-(\\lambda_1 + \\lambda_2)t} \\implies M \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$.\nMedian solves $e^{-(\\lambda_1+\\lambda_2)m} = 0.5 \\implies m = \\frac{\\ln 2}{\\lambda_1 + \\lambda_2}$.`
  },
  {
    id: 'al-fm-3-3a', pillar: 'h2fm', moduleCode: '9649-3.3', courseName: '3.3 t-Tests, Chi-Square & CIs',
    question: 'A random sample of $n = 10$ resistors from a Normal population gives $\\bar{x} = 102.4\\,\\Omega$ and unbiased sample standard deviation $s = 3.2\\,\\Omega$. (a) Construct a 95% confidence interval for the population mean $\\mu$. (b) Hence, without performing a separate hypothesis test, state the conclusion of a 2-tail test of $H_0: \\mu = 100$ at the 5% significance level.',
    rubric: '$t_{9, 0.025} = 2.262$ (3 pts); CI $= 102.4 \\pm 2.262(3.2/\\sqrt{10}) = [100.11, 104.69]$ (4 pts); Since $100 \\notin [100.11, 104.69]$, reject $H_0$ at 5% 2-tail level! (3 pts).',
    modelSolution: `(a) $t_{9, 0.025} = 2.262 \\implies 102.4 \\pm 2.262\\frac{3.2}{\\sqrt{10}} = [100.11, 104.69]$.\n(b) Because $\\mu_0 = 100$ lies OUTSIDE the 95% CI, we reject $H_0: \\mu = 100$ at the 5% level (2-tail).`
  },
  {
    id: 'al-fm-3-3b', pillar: 'h2fm', moduleCode: '9649-3.3', courseName: '3.3 t-Tests, Chi-Square & CIs',
    question: 'A genetics experiment records 4 phenotypes with observed counts $(52, 21, 19, 8)$ out of $N = 100$ against a theoretical Mendelian ratio $9 : 3 : 3 : 1$. Carry out an appropriate statistical test at the 5% significance level to assess whether the data are consistent with this ratio, checking all necessary validity conditions.',
    rubric: 'Expected: $56.25, 18.75, 18.75, 6.25$ (all $\\ge 5$, no merging needed!) (3 pts); $\\chi^2 = \\frac{(-4.25)^2}{56.25} + \\frac{2.25^2}{18.75} + \\frac{0.25^2}{18.75} + \\frac{1.75^2}{6.25} = 1.084$ (4 pts); $\\nu = 4 - 1 = 3$, $\\chi^2_{3,0.05} = 7.815$; $1.084 < 7.815 \\implies$ do not reject $H_0$ (3 pts).',
    modelSolution: `Expected $= (56.25, 18.75, 18.75, 6.25)$ (all $\\ge 5$). $\\chi^2_{\\text{calc}} = 0.321 + 0.270 + 0.003 + 0.490 = 1.084 < 7.815$ ($\\nu = 3$). Do not reject $H_0$: data are consistent with the $9:3:3:1$ ratio.`
  },
  {
    id: 'al-fm-3-4a', pillar: 'h2fm', moduleCode: '9649-3.4', courseName: '3.4 Non-Parametric Tests',
    question: 'Compare the **Paired $t$-test**, **Wilcoxon Matched-Pair Signed-Rank test**, and **Sign test** for testing a before-vs-after drug effect on $n = 10$ patients. State the exact distributional assumption each test requires and when each should be chosen.',
    rubric: 'Paired $t$-test: differences $D_i$ normally distributed (uses exact numerical values; preferred when normality holds) (3 pts); Wilcoxon: $D_i$ symmetric (not necessarily Normal; uses both signs and rank magnitudes, retaining more information than Sign test) (4 pts); Sign test: NO symmetry or normality needed (uses only signs of non-zero differences; valid for skewed distributions) (3 pts).',
    modelSolution: `- **Paired $t$-test**: assumes $D_i \\sim N(\\mu_D, \\sigma_D^2)$; uses the exact numerical values of all differences, so it is preferred whenever normality holds.\n- **Wilcoxon Signed-Rank**: assumes $D_i$ follows a symmetric distribution (not necessarily Normal); retains both the signs and rank magnitudes of differences, making fuller use of the data than the Sign test.\n- **Sign Test**: requires NO normality or symmetry — valid for any continuous skewed differences, though it uses only the signs ($+/-$) and discards magnitude information.`
  },
  {
    id: 'al-fm-3-4b', pillar: 'h2fm', moduleCode: '9649-3.4', courseName: '3.4 Non-Parametric Tests',
    question: 'Seven paired differences (After $-$ Before) are $+5.1, +1.2, 0, +8.4, -0.7, +3.6, +6.0$. Assuming the underlying distribution of differences is symmetric but not necessarily Normal, choose and carry out the most suitable test at the 5% significance level for whether the median difference is positive (you may use the 1-tail 5% critical value of $2$ for effective sample size $n = 6$ when rank magnitudes are used).',
    rubric: 'Discard $0 \\implies n = 6$ (2 pts); Rank $|d_i|$: $0.7(1,-), 1.2(2,+), 3.6(3,+), 5.1(4,+), 6.0(5,+), 8.4(6,+)$ (4 pts); $Q = 1, P = 20$; $T = Q = 1 \\le 2 \\implies$ reject $H_0$ in context (4 pts).',
    modelSolution: `Discard $0$ so $n = 6$. Signed ranks: $-1, +2, +3, +4, +5, +6$. Negative rank sum $Q = 1 \\le 2$ (crit value). Reject $H_0$ at 5% level: sufficient evidence that median difference is positive.`
  },

  // ==================== H3 MATH (9820) — 12 Olympiad / Proof Questions ====================
  {
    id: 'al-h3-1a', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole',
    question: 'Prove that among any $n + 1$ distinct integers chosen from $\\{1, 2, \\dots, 2n\\}$, there MUST exist two integers such that one divides the other.',
    rubric: 'Write every integer uniquely as $2^k \\cdot m$ where $m$ is odd ($m \\in \\{1, 3, \\dots, 2n-1\\}$) (5 pts); Only $n$ possible odd parts $m$ for $n+1$ numbers $\\implies$ by Pigeonhole, two share the same $m$: $2^a m$ and $2^b m$ (3 pts); Smaller power divides larger power! (2 pts).',
    modelSolution: `Factor every integer as $2^k \\cdot m$ with $m$ odd. In $\\{1, 2, \\dots, 2n\\}$, there are only $n$ odd numbers $\\{1, 3, \\dots, 2n-1\\}$.\nBy the Pigeonhole Principle, among $n+1$ chosen numbers, two must share the exact same odd part $m$: say $2^a m$ and $2^b m$ with $a < b$. Then $2^a m \\mid 2^b m$.`
  },
  {
    id: 'al-h3-1b', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole',
    question: 'Evaluate the exact integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{2027} x}{\\sin^{2027} x + \\cos^{2027} x}\\,dx$, and generalize your result to $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx$ (assuming the denominator is non-zero on $[a, b]$).',
    rubric: 'Substitute $u = \\pi/2 - x$ to get $I = \\int_0^{\\pi/2} \\frac{\\cos^{2027}u}{\\cos^{2027}u + \\sin^{2027}u}du$ (5 pts); Add both: $2I = \\int_0^{\\pi/2} 1\\,dx = \\pi/2 \\implies I = \\pi/4$ (3 pts); Generalization $= \\frac{b - a}{2}$ (2 pts).',
    modelSolution: `Let $u = \\frac{\\pi}{2} - x$: $I = \\int_0^{\\pi/2} \\frac{\\cos^{2027}u}{\\cos^{2027}u + \\sin^{2027}u}du$. Adding both copies gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$. In general, $\\int_a^b \\frac{f(x)}{f(x)+f(a+b-x)}dx = \\frac{b - a}{2}$.`
  },
  {
    id: 'al-h3-1c', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole',
    question: 'Give a purely combinatorial proof of the identity $\\sum_{k=0}^n k\\binom{n}{k} = n 2^{n-1}$ without using calculus or algebraic manipulation.',
    rubric: 'Count pairs (committee, chairperson) from $n$ people (3 pts); Method 1: pick size-$k$ committee $\\binom{n}{k}$ then chair in $k$ ways $\\implies \\sum k\\binom{n}{k}$ (3 pts); Method 2: pick chair first in $n$ ways, then any subset of remaining $n-1$ people in $2^{n-1}$ ways $\\implies n 2^{n-1}$ (4 pts).',
    modelSolution: `Count the number of ways to form a non-empty committee with one designated chairperson from $n$ people:\n- **Way 1**: Choose a committee of size $k$ ($\\binom{n}{k}$ ways) and pick its chair ($k$ ways), summing over $k$ gives $\\sum_{k=0}^n k\\binom{n}{k}$.\n- **Way 2**: Choose the chairperson first ($n$ ways), then include or exclude each of the other $n-1$ people ($2^{n-1}$ ways). Both count the same set, so they are equal!`
  },
  {
    id: 'al-h3-2a', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits',
    question: 'Prove that there are NO integers $x, y$ satisfying $x^2 - 3y^2 = 2027$.',
    rubric: 'Reduce modulo 3 (or modulo 4): $2027 \\equiv 2 \\pmod 3$ (4 pts); Check all residues $x \\equiv 0, 1, 2 \\pmod 3 \\implies x^2 \\equiv 0, 1 \\pmod 3$ (4 pts); $x^2 - 3y^2 \\equiv x^2 \\not\\equiv 2 \\pmod 3$, contradiction! (2 pts).',
    modelSolution: `Take modulo 3: $x^2 - 3y^2 \\equiv x^2 \\pmod 3$, which can ONLY be $0$ or $1 \\pmod 3$.\nHowever, $2027 = 3(675) + 2 \\equiv 2 \\pmod 3$. Contradiction — no integer solutions exist!`
  },
  {
    id: 'al-h3-2b', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits',
    question: 'Prove that the only integer solution to $x^3 + 2y^3 + 4z^3 = 0$ is $(0, 0, 0)$.',
    rubric: 'Assume nontrivial solution minimizing $|x|+|y|+|z|$ (3 pts); Mod 2: $x$ even ($x=2x_1$) $\\implies 4x_1^3 + y^3 + 2z^3 = 0 \\implies y$ even ($y=2y_1$) $\\implies z$ even ($z=2z_1$) (5 pts); $(x_1, y_1, z_1)$ is a strictly smaller nonzero solution — contradiction by Infinite Descent! (2 pts).',
    modelSolution: `Suppose a nonzero solution exists with minimal $|x|+|y|+|z|$. Modulo 2, $x^3$ is even $\\implies x = 2x_1$. Dividing by 2 gives $4x_1^3 + y^3 + 2z^3 = 0 \\implies y = 2y_1$. Dividing by 2 gives $2x_1^3 + 4y_1^3 + z^3 = 0 \\implies z = 2z_1$. Then $(x_1, y_1, z_1)$ is a strictly smaller nonzero solution — impossible!`
  },
  {
    id: 'al-h3-2c', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits',
    question: 'Prove from first principles (without using Stirling’s formula or power series) that $\\lim_{n\\to\\infty} \\frac{2^n}{n!} = 0$.',
    rubric: 'For $n \\ge 4$, write $\\frac{2^n}{n!} = \\frac{2}{1}\\frac{2}{2}\\frac{2}{3}\\cdot\\frac{2}{4}\\cdots\\frac{2}{n}$ (4 pts); Bound each factor from $k=4$ onward by $\\frac{2}{4} = \\frac{1}{2}$ (or $\\frac{2}{3}$): $0 < \\frac{2^n}{n!} \\le \\frac{4}{3}\\left(\\frac{1}{2}\\right)^{n-3}$ (4 pts); Squeeze Theorem $\\to 0$ (2 pts).',
    modelSolution: `For $n \\ge 4$: $0 < \\frac{2^n}{n!} = \\frac{2\\cdot 2\\cdot 2}{1\\cdot 2\\cdot 3} \\cdot \\frac{2}{4}\\cdot \\frac{2}{5}\\cdots\\frac{2}{n} \\le \\frac{4}{3}\\left(\\frac{1}{2}\\right)^{n-3} \\to 0$ as $n\\to\\infty$. By the Squeeze Theorem, the limit is $0$.`
  },
  {
    id: 'al-h3-3a', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction',
    question: 'For positive real numbers $a, b, c$, prove Nesbitt’s Inequality: $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and state when equality holds.',
    rubric: 'Add 3 to LHS or apply Cauchy-Schwarz (Engel form) directly: $\\sum \\frac{a^2}{a(b+c)} \\ge \\frac{(a+b+c)^2}{2(ab+bc+ca)}$ (6 pts); Use $(a+b+c)^2 \\ge 3(ab+bc+ca)$ (from $(a-b)^2+(b-c)^2+(c-a)^2 \\ge 0$) to get $\\ge 3/2$ (3 pts); Equality iff $a = b = c$ (1 pt).',
    modelSolution: `By Cauchy-Schwarz (Engel form):
$$\\frac{a^2}{a(b+c)} + \\frac{b^2}{b(c+a)} + \\frac{c^2}{c(a+b)} \\ge \\frac{(a + b + c)^2}{2(ab + bc + ca)}$$
Since $(a-b)^2 + (b-c)^2 + (c-a)^2 \\ge 0 \\iff (a+b+c)^2 \\ge 3(ab+bc+ca)$, the RHS is $\\ge \\frac{3}{2}$, with equality iff $a = b = c$.`
  },
  {
    id: 'al-h3-3b', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction',
    question: 'Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ ($n \\ge 0$). Derive $I_n = \\frac{n - 1}{n} I_{n - 2}$ for $n \\ge 2$, and use it to compute $I_6$ and $I_7$.',
    rubric: 'Parts: $u = \\sin^{n-1}x, dv = \\sin x\\,dx \\implies [ -\\sin^{n-1}x\\cos x]_0^{\\pi/2} + (n-1)\\int \\sin^{n-2}x\\cos^2 x\\,dx$ (5 pts); Replace $\\cos^2 x = 1 - \\sin^2 x$ to get $I_n = (n-1)(I_{n-2} - I_n) \\implies I_n = \\frac{n-1}{n}I_{n-2}$ (3 pts); $I_6 = \\frac{5}{6}\\frac{3}{4}\\frac{1}{2}\\frac{\\pi}{2} = \\frac{5\\pi}{32}$, $I_7 = \\frac{6}{7}\\frac{4}{5}\\frac{2}{3}(1) = \\frac{16}{35}$ (2 pts).',
    modelSolution: `Integrating by parts with $u = \\sin^{n-1}x, dv = \\sin x\\,dx$: boundary term vanishes, leaving $I_n = (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x(1 - \\sin^2 x)dx = (n-1)(I_{n-2} - I_n) \\implies I_n = \\frac{n-1}{n}I_{n-2}$.\nWith $I_0 = \\pi/2, I_1 = 1$: $I_6 = \\frac{5\\pi}{32}$ and $I_7 = \\frac{16}{35}$.`
  },
  {
    id: 'al-h3-3c', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction',
    question: 'Prove that $\\sum_{r=1}^n \\frac{1}{r(r+1)(r+2)} = \\frac{1}{4} - \\frac{1}{2(n+1)(n+2)}$ and deduce the exact sum to infinity.',
    rubric: 'Decompose $\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left(\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right)$ (5 pts); Telescope sum cleanly to $\\frac{1}{2}\\left(\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right)$ (3 pts); Limit as $n\\to\\infty$ is $1/4$ (2 pts).',
    modelSolution: `Notice $\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)} = \\frac{2}{r(r+1)(r+2)}$. Telescoping from $r = 1$ to $n$ gives $\\frac{1}{2}\\left(\\frac{1}{1\\cdot 2} - \\frac{1}{(n+1)(n+2)}\\right) = \\frac{1}{4} - \\frac{1}{2(n+1)(n+2)} \\to \\frac{1}{4}$.`
  },
  {
    id: 'al-h3-4a', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation',
    question: 'Find the exact number of integer solutions to $x_1 + x_2 + x_3 = 15$ satisfying $1 \\le x_1 \\le 6$, $1 \\le x_2 \\le 6$, and $1 \\le x_3 \\le 6$.',
    rubric: 'Shift $y_i = x_i - 1 \\ge 0$: $y_1 + y_2 + y_3 = 12$ with $y_i \\le 5$ (3 pts); Total without upper bound $= \\binom{14}{2} = 91$; subtract 1-violation $3\\binom{8}{2} = 84$; add 2-violation $3\\binom{2}{2} = 3$ (5 pts); Answer $= 91 - 84 + 3 = 10$ (2 pts).',
    modelSolution: `Set $y_i = x_i - 1 \\in [0, 5]$ so $y_1 + y_2 + y_3 = 12$.\nBy PIE: $\\binom{12+2}{2} - 3\\binom{6+2}{2} + 3\\binom{0+2}{2} - 0 = 91 - 3(28) + 3(1) = 10$.`
  },
  {
    id: 'al-h3-4b', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation',
    question: 'How many 6-digit strictly increasing numbers (using digits $1$ to $9$, e.g. $124579$) exist, and how many 6-digit **non-decreasing** numbers (e.g. $112449$) exist? Justify both counts rigorously.',
    rubric: 'Strictly increasing: bijection with 6-element subsets of $\\{1..9\\} \\implies \\binom{9}{6} = 84$ (5 pts); Non-decreasing: Stars & Bars choosing 6 digits with repetition from 9 types $\\implies \\binom{6 + 9 - 1}{8} = \\binom{14}{6} = 3003$ (5 pts).',
    modelSolution: `- **Strictly increasing**: Every 6-element subset of $\\{1, \\dots, 9\\}$ sorts uniquely into one strictly increasing number $\\implies \\binom{9}{6} = 84$.\n- **Non-decreasing**: Bijection with $c_1 + \\dots + c_9 = 6$ ($c_d \\ge 0$ = count of digit $d$) $\\implies \\binom{6 + 9 - 1}{9 - 1} = \\binom{14}{8} = 3003$.`
  },
  {
    id: 'al-h3-4c', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation',
    question: 'A student proves "All horses have the same colour" by induction: Base $n=1$ is true. Assuming any $k$ horses share one colour, given $k+1$ horses $\\{H_1, \\dots, H_{k+1}\\}$, the first $k$ share a colour and the last $k$ share a colour; since both groups overlap, all $k+1$ share one colour. Pinpoint the EXACT logical flaw!',
    rubric: 'Identify failure at the transition $k = 1 \\to k + 1 = 2$ (6 pts); Explain that for $k+1 = 2$, the two subsets $\\{H_1\\}$ and $\\{H_2\\}$ have EMPTY overlap ($\\{H_1\\} \\cap \\{H_2\\} = \\emptyset$), so the inductive step requires $k \\ge 2$! (4 pts).',
    modelSolution: `The inductive step silently assumes the two subsets $\\{H_1, \\dots, H_k\\}$ and $\\{H_2, \\dots, H_{k+1}\\}$ overlap — which ONLY holds when $k \\ge 2$! For $k = 1 \\to 2$, the subsets $\\{H_1\\}$ and $\\{H_2\\}$ are completely disjoint, so the induction breaks at $n = 2$.`
  }
];
