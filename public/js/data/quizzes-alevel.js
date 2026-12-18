// 63 Open-Ended Practice Questions for 2027 H2 Math (9758), H2 Further Math (9649), and H3 Math (9820)
// H2 FM & H3 Math questions are intentionally non-routine, creative, and require abstraction.

import { QDIAG_DRILL_1D } from './question-diagrams.js';

export const ALEVEL_DRILLS = [
  // ==================== H2 MATH (9758) — 28 Questions ====================
  {
    id: 'al-h2-1a', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    marks: 6,
    question: `The function $f$ is defined by $f(x) = x^2 - 4x + 5$ for $x \\ge k$.\n(i) [3m] State the smallest value of $k$ such that $f^{-1}$ exists, and using this value of $k$, derive $f^{-1}(x)$ and state its exact domain.\n(ii) [3m] Hence solve $f(x) = f^{-1}(x)$ exactly, and deduce the exact solution to $f(2t + 1) = f^{-1}(2t + 1)$.`,
    rubric: 'Complete square for smallest k = 2, invert f with domain [1, infinity), solve f(x) = x on [2, infinity), and deduce t.',
    modelSolution: `(i) $f(x) = (x - 2)^2 + 1$ has turning point at $x = 2$, so the smallest value is $k = 2$ [B1].\nLet $y = (x - 2)^2 + 1 \\implies x = 2 + \\sqrt{y - 1}$ (taking the $+$ root since $x \\ge 2$) [M1].\nHence $f^{-1}(x) = 2 + \\sqrt{x - 1}$ with domain $D_{f^{-1}} = R_f = [1, \\infty)$ [A1].\n\n(ii) Since $f$ is strictly increasing on $[2, \\infty)$, $f(x) = f^{-1}(x) \\iff f(x) = x \\implies x^2 - 5x + 5 = 0 \\implies x = \\frac{5 \\pm \\sqrt{5}}{2}$ [M1].\nRejecting $\\frac{5 - \\sqrt{5}}{2} \\approx 1.38 < 2$ gives the unique solution $x = \\frac{5 + \\sqrt{5}}{2}$ [A1].\nSetting $2t + 1 = \\frac{5 + \\sqrt{5}}{2}$ gives $t = \\frac{3 + \\sqrt{5}}{4}$ [A1].\n**ECF:** Follow through from your unique solution $x_0$ in (ii): award A1 ft for solving $2t + 1 = x_0$ accurately.`
  },
  {
    id: 'al-h2-1b', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    marks: 4,
    question: `(i) [3m] Without using a calculator, solve the inequality $\\frac{x^2 - 3x + 2}{x + 1} \\ge x - 2$.\n(ii) [1m] Hence deduce the exact solution set to $\\frac{e^{2t} - 3e^t + 2}{e^t + 1} \\ge e^t - 2$.`,
    rubric: 'Combine over common denominator (x+1), sign-test critical values for -1 < x <= 2, and substitute x = e^t > 0.',
    modelSolution: `(i) Move $(x - 2)$ to LHS: $\\frac{(x^2 - 3x + 2) - (x - 2)(x + 1)}{x + 1} \\ge 0 \\iff \\frac{-2x + 4}{x + 1} \\ge 0$ [M1].\nSimplifying gives $\\frac{x - 2}{x + 1} \\le 0$ with critical values $x = -1, 2$ ($x \\neq -1$) [M1].\nSign-testing gives $-1 < x \\le 2$ [A1].\n\n(ii) Setting $x = e^t > 0$ gives $0 < e^t \\le 2$, hence $t \\le \\ln 2$ [A1].\n**ECF:** Follow through from your solution set in (i): award A1 ft for substituting $x = e^t$, enforcing $e^t > 0$, and taking natural logarithms.`
  },
  {
    id: 'al-h2-1c', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    marks: 5,
    question: `A curve has equation $y = \\frac{x^2 + ax + b}{x - 1}$ with oblique asymptote $y = x + 3$ and a stationary point at $x = 3$. Find $a$ and $b$, and hence find the exact coordinates of both stationary points of the curve.`,
    rubric: 'Divide to match oblique asymptote a = 2, differentiate and set y\'(3) = 0 for b = 1, and find both stationary points.',
    modelSolution: `Dividing gives $y = x + (a + 1) + \\frac{a + b + 1}{x - 1}$ [M1].\nMatching the oblique asymptote $y = x + 3$ gives $a + 1 = 3 \\implies a = 2$ [A1].\nDifferentiating: $\\frac{dy}{dx} = 1 - \\frac{b + 3}{(x - 1)^2}$ [M1].\nSetting $\\frac{dy}{dx} = 0$ at $x = 3$ gives $1 - \\frac{b + 3}{4} = 0 \\implies b = 1$ [A1].\nThen $(x - 1)^2 = 4 \\implies x = 3$ or $x = -1$, giving stationary points $(3, 8)$ and $(-1, 0)$ [A1].`
  },
  {
    id: 'al-h2-1d', pillar: 'h2math', moduleCode: '9758-1', courseName: 'Functions, Graphs & Inequalities',
    marks: 6,
    diagramSvg: QDIAG_DRILL_1D,
    question: `The diagram below shows the graph of $y = f(x)$, which has vertical asymptote $x = 3$ and horizontal asymptote $y = -2$ as $x \\to \\pm\\infty$. The curve crosses the axes at $(0, -1)$, $(1, 0)$, and $(2.5, 0)$, and has a local maximum at $(2, 2)$.\n(i) [4m] Sketch the graph of $y = \\frac{1}{f(x)}$, stating clearly the equations of all asymptotes, axial intercepts, and turning points.\n(ii) [2m] Hence deduce the exact set of values of $k$ ($k \\neq 0$) for which $\\frac{1}{f(x)} = k$ has (a) no real roots, and (b) exactly $1$ real root.`,
    rubric: 'Sketch reciprocal graph with VAs x=1, 2.5, HA y=-1/2, y-int (0,-1), x-int (3,0), local min (2,1/2), and deduce root counts for y = k.',
    modelSolution: `(i) For $y = \\frac{1}{f(x)}$: the $x$-intercepts $(1, 0)$ and $(2.5, 0)$ become vertical asymptotes $x = 1$ and $x = 2.5$ [B1].\nThe horizontal asymptote $y = -2$ becomes $y = -\\frac{1}{2}$ (approached from below as $x \\to -\\infty$ and from above as $x \\to +\\infty$) [B1].\nThe $y$-intercept remains $(0, -1)$, and the local maximum $(2, 2)$ becomes a local minimum at $\\left(2, \\frac{1}{2}\\right)$ [B1].\nThe vertical asymptote $x = 3$ (where $f(x) \\to -\\infty$ on both sides) becomes the $x$-intercept $(3, 0)$ approached from below, with all four branches drawn cleanly [B1].\n\n(ii) Cutting $y = \\frac{1}{f(x)}$ with $y = k$ ($k \\neq 0$): (a) no real roots iff $0 < k < \\frac{1}{2}$ [B1];\n(b) exactly $1$ real root iff $k = -\\frac{1}{2}$ (cuts only on $(2.5, 3)$) or $k = \\frac{1}{2}$ (touches $\\left(2, \\frac{1}{2}\\right)$) [B1].\n**ECF:** Follow through from your local minimum $y$-coordinate and HA in (i) for both B1 marks in (ii).`
  },
  {
    id: 'al-h2-2a', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    marks: 6,
    question: `The sum of the first $n$ terms of a series is $S_n = 3(2^n) - 2n - 3$.\n(i) [3m] Find $u_n$ in terms of $n$, verifying explicitly that your formula holds for $n = 1$.\n(ii) [3m] Hence evaluate $\\sum_{r=1}^{n} u_{2r}$ in simplified form in terms of $n$.`,
    rubric: 'Derive u_n = S_n - S_{n-1} for n >= 2, verify at n = 1, and sum the even-indexed GP plus constant.',
    modelSolution: `(i) For $n \\ge 2$: $u_n = S_n - S_{n-1} = [3(2^n) - 2n - 3] - [3(2^{n-1}) - 2(n - 1) - 3]$ [M1]\n$= 3(2^{n-1}) - 2$ [A1].\nChecking $n = 1$: $u_1 = S_1 = 6 - 2 - 3 = 1$, and the formula gives $3(2^0) - 2 = 1$, so $u_n = 3(2^{n-1}) - 2$ holds for all $n \\ge 1$ [B1].\n\n(ii) Substituting $2r$ gives $u_{2r} = 3(2^{2r-1}) - 2 = 6(4^{r-1}) - 2$ [M1].\nSumming: $\\sum_{r=1}^{n} u_{2r} = 6\\cdot\\frac{4^n - 1}{4 - 1} - 2n$ [M1]\n$= 2(4^n) - 2n - 2$ [A1].\n**ECF:** Follow through from your $u_n = A\\cdot R^{n-1} + c$ in (i): award M1 ft for writing $u_{2r}$, M1 ft for summing the GP and constant, and A1 ft for simplifying.`
  },
  {
    id: 'al-h2-2b', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    marks: 4,
    question: `An AP has first term $a \\neq 0$ and common difference $d \\neq 0$. Its $1$st, $4$th, and $10$th terms form consecutive terms of a GP. Find the common ratio $r$ of the GP, and determine whether the infinite GP converges.`,
    rubric: 'Set up GP ratio equation for a, a+3d, a+9d, solve a = 3d, find r = 2, and conclude divergence.',
    modelSolution: `The three terms are $a$, $a + 3d$, and $a + 9d$; since they form a GP, $(a + 3d)^2 = a(a + 9d)$ [M1].\nExpanding gives $a^2 + 6ad + 9d^2 = a^2 + 9ad \\implies 9d^2 = 3ad \\implies a = 3d$ (as $d \\neq 0$) [M1].\nThus the common ratio is $r = \\frac{a + 3d}{a} = \\frac{6d}{3d} = 2$ [A1].\nSince $|r| = 2 \\ge 1$, the infinite GP diverges [B1].`
  },
  {
    id: 'al-h2-2c', pillar: 'h2math', moduleCode: '9758-2', courseName: 'Sequences & Series',
    marks: 5,
    question: `A sequence satisfies $u_{n+1} = \\frac{6}{5 - u_n}$ with $u_1 = 1$.\n(i) [2m] Assuming $u_n$ converges to a limit $L$, find the two possible values of $L$.\n(ii) [3m] Show that whenever $1 \\le u_k < 2$, we also have $1 \\le u_{k+1} < 2$, and hence deduce which limit $u_n$ attains.`,
    rubric: 'Solve L = 6/(5 - L) for L = 2 or 3, bound u_{k+1} on [3/2, 2), and deduce L = 2.',
    modelSolution: `(i) Taking limits gives $L = \\frac{6}{5 - L} \\implies L^2 - 5L + 6 = 0 \\implies (L - 2)(L - 3) = 0$ [M1],\nso $L = 2$ or $L = 3$ [A1].\n\n(ii) If $1 \\le u_k < 2$, then $3 < 5 - u_k \\le 4$ [M1].\nTaking reciprocals and multiplying by $6$ gives $\\frac{3}{2} \\le \\frac{6}{5 - u_k} < 2$, so $1 \\le u_{k+1} < 2$ [A1].\nSince $u_1 = 1 \\in [1, 2)$, repeating this step shows $1 \\le u_n < 2$ for all $n \\ge 1$, so $L \\le 2$, forcing $L = 2$ [A1].\n**ECF:** Follow through from your two candidate limits in (i) for the final A1 ft if exactly one lies in $[1, 2]$.`
  },
  {
    id: 'al-h2-3a', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    marks: 6,
    question: `Point $P(3, 1, -2)$ lies outside plane $\\pi: 2x - y + 2z = 10$.\n(i) [3m] Find the foot of the perpendicular $F$ from $P$ to $\\pi$, and hence find the reflection $P'$ of $P$ in $\\pi$.\n(ii) [3m] Point $Q(1, 3, 1)$ lies on the same side of $\\pi$ as $P$. Using $P'$, find the exact minimum value of $PR + RQ$ as $R$ varies over $\\pi$, and state the coordinates of $R$ where this minimum occurs.`,
    rubric: 'Find foot F and reflection P\' across plane, then use reflection symmetry |P\'Q| and intersection of P\'Q with plane.',
    modelSolution: `(i) Line $PF$ is $\\mathbf{r} = \\begin{pmatrix} 3 + 2t \\\\ 1 - t \\\\ -2 + 2t \\end{pmatrix}$. Substituting into $\\pi$: $2(3 + 2t) - (1 - t) + 2(-2 + 2t) = 10 \\implies 9t = 9 \\implies t = 1$ [M1].\nThus $F(5, 0, 0)$ [A1],\nand $P' = 2F - P = (7, -1, 2)$ [A1].\n\n(ii) By reflection symmetry, $PR + RQ = P'R + RQ \\ge |\\overrightarrow{P'Q}|$, where $\\overrightarrow{P'Q} = \\begin{pmatrix} -6 \\\\ 4 \\\\ -1 \\end{pmatrix}$, so the exact minimum is $\\sqrt{36 + 16 + 1} = \\sqrt{53}$ [B1].\nLine $P'Q$: $\\overrightarrow{OR} = \\begin{pmatrix} 7 - 6\\lambda \\\\ -1 + 4\\lambda \\\\ 2 - \\lambda \\end{pmatrix}$ meets $\\pi$ when $2(7 - 6\\lambda) - (-1 + 4\\lambda) + 2(2 - \\lambda) = 10 \\implies 19 - 18\\lambda = 10 \\implies \\lambda = \\frac{1}{2}$ [M1].\nHence $R\\left(4, 1, \\frac{3}{2}\\right)$ [A1].\n**ECF:** Follow through from your $P'$ in (i): award B1 ft for $|\\overrightarrow{P'Q}|$, M1 ft for intersecting line $P'Q$ with $\\pi$, and A1 ft for $R$.`
  },
  {
    id: 'al-h2-3b', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    marks: 4,
    question: `Line $l$ passes through $A(1, 0, 2)$ with direction $\\mathbf{d} = (1, 2, -1)^\\top$, and plane $\\pi$ has equation $\\mathbf{r}\\cdot(2, -1, 2)^\\top = 6$. Show whether $l$ lies in, is parallel to, or intersects $\\pi$, and find the exact acute angle between $l$ and $\\pi$.`,
    rubric: 'Compute d.n = -2 != 0 to show unique intersection, and compute acute angle via sin theta = |d.n|/(|d||n|).',
    modelSolution: `Compute $\\mathbf{d}\\cdot\\mathbf{n} = 1(2) + 2(-1) + (-1)(2) = -2$ [M1].\nSince $\\mathbf{d}\\cdot\\mathbf{n} \\neq 0$, line $l$ is not parallel to $\\pi$ and intersects $\\pi$ at a unique point [A1].\nLet $\\theta$ be the acute angle between $l$ and $\\pi$: $\\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|} = \\frac{2}{\\sqrt{6}\\cdot 3} = \\frac{\\sqrt{6}}{9}$ [M1].\nHence the exact acute angle is $\\theta = \\sin^{-1}\\left(\\frac{\\sqrt{6}}{9}\\right)$ (approx. $15.8^\\circ$) [A1].`
  },
  {
    id: 'al-h2-3c', pillar: 'h2math', moduleCode: '9758-3', courseName: '3D Vectors & Geometry',
    marks: 3,
    question: `Given non-zero vectors $\\mathbf{a}, \\mathbf{b}$ such that $|\\mathbf{a} + \\mathbf{b}| = |\\mathbf{a} - \\mathbf{b}|$, prove algebraically that $\\mathbf{a} \\perp \\mathbf{b}$, and interpret this result geometrically for a parallelogram.`,
    rubric: 'Square both sides via dot product to get a.b = 0 and state rectangle interpretation.',
    modelSolution: `Squaring both sides: $(\\mathbf{a} + \\mathbf{b})\\cdot(\\mathbf{a} + \\mathbf{b}) = (\\mathbf{a} - \\mathbf{b})\\cdot(\\mathbf{a} - \\mathbf{b}) \\implies |\\mathbf{a}|^2 + 2\\mathbf{a}\\cdot\\mathbf{b} + |\\mathbf{b}|^2 = |\\mathbf{a}|^2 - 2\\mathbf{a}\\cdot\\mathbf{b} + |\\mathbf{b}|^2$ [M1].\nSimplifying gives $4\\mathbf{a}\\cdot\\mathbf{b} = 0 \\implies \\mathbf{a}\\cdot\\mathbf{b} = 0$; since $\\mathbf{a}, \\mathbf{b}$ are non-zero, $\\mathbf{a} \\perp \\mathbf{b}$ [A1].\nGeometrically, a parallelogram whose diagonals $|\\mathbf{a} + \\mathbf{b}|$ and $|\\mathbf{a} - \\mathbf{b}|$ have equal length is a rectangle [B1].`
  },
  {
    id: 'al-h2-4a', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    marks: 4,
    question: `The cubic equation $z^3 + az^2 + bz - 26 = 0$ ($a, b \\in \\mathbb{R}$) has $z = 3 - 2i$ as one root. Find the other two roots and the exact values of $a$ and $b$.`,
    rubric: 'Apply conjugate root theorem, form real quadratic factor, deduce third root from constant term, and expand for a, b.',
    modelSolution: `Since $a, b \\in \\mathbb{R}$, complex roots occur in conjugate pairs, so $z = 3 + 2i$ is also a root [B1].\nThe real quadratic factor is $(z - 3 + 2i)(z - 3 - 2i) = (z - 3)^2 + 4 = z^2 - 6z + 13$ [M1].\nWriting $z^3 + az^2 + bz - 26 = (z - r)(z^2 - 6z + 13)$ and comparing constants gives $-13r = -26 \\implies r = 2$ (third root $z = 2$) [A1].\nExpanding $(z - 2)(z^2 - 6z + 13) = z^3 - 8z^2 + 25z - 26$, so $a = -8$ and $b = 25$ [A1].`
  },
  {
    id: 'al-h2-4b', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    marks: 4,
    question: `Solve the simultaneous equations $z + 2w = 5 + i$ and $iz - w^* = -1 + 4i$ for complex numbers $z, w$ in Cartesian form $x + iy$.`,
    rubric: 'Eliminate z, write w = u + iv, equate real and imaginary parts, and solve for w and z.',
    modelSolution: `Substitute $z = 5 + i - 2w$ into the second equation: $i(5 + i - 2w) - w^* = -1 + 4i \\implies 2iw + w^* = i$ [M1].\nLet $w = u + iv$ ($u, v \\in \\mathbb{R}$): $2i(u + iv) + (u - iv) = (u - 2v) + i(2u - v) = i$ [M1].\nEquating real and imaginary parts gives $u - 2v = 0$ and $2u - v = 1 \\implies v = \\frac{1}{3}, u = \\frac{2}{3}$, so $w = \\frac{2}{3} + \\frac{1}{3}i$ [A1].\nSubstituting back gives $z = 5 + i - 2\\left(\\frac{2}{3} + \\frac{1}{3}i\\right) = \\frac{11}{3} + \\frac{1}{3}i$ [A1].`
  },
  {
    id: 'al-h2-4c', pillar: 'h2math', moduleCode: '9758-4', courseName: 'Complex Numbers (Cartesian)',
    marks: 4,
    question: `Points $A, B, C, D$ on an Argand diagram represent complex numbers such that $z_A = 2 + i$, $z_B = 5 + 3i$, and $ABCD$ is a square labelled anticlockwise. Find the complex numbers representing $C$ and $D$.`,
    rubric: 'Compute side vector AB, rotate 90 degrees anticlockwise via multiplication by i for AD, and find z_D and z_C.',
    modelSolution: `The side vector $\\overrightarrow{AB}$ represents $z_B - z_A = (5 + 3i) - (2 + i) = 3 + 2i$ [B1].\nSince $ABCD$ is labelled anticlockwise, rotating $\\overrightarrow{AB}$ by $90^\\circ$ anticlockwise gives $\\overrightarrow{AD} = i(3 + 2i) = -2 + 3i$ [M1].\nHence $z_D = z_A + (-2 + 3i) = (2 + i) + (-2 + 3i) = 4i$ [A1],\nand $z_C = z_B + (-2 + 3i) = (5 + 3i) + (-2 + 3i) = 3 + 6i$ [A1].`
  },
  {
    id: 'al-h2-5a', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    marks: 6,
    question: `Given that $y^3 + y = x^2 - 2x$ with $y(0) = 0$:\n(i) [4m] By implicit differentiation, find the Maclaurin series of $y$ up to and including the $x^3$ term.\n(ii) [2m] Hence deduce the exact value of $\\lim_{x \\to 0} \\frac{y + 2x - x^2}{x^3}$.`,
    rubric: 'Differentiate implicitly three times, evaluate derivatives at (0, 0), assemble Maclaurin series, and deduce limit.',
    modelSolution: `(i) Differentiating once: $(3y^2 + 1)y' = 2x - 2$; at $(0, 0)$, $y'(0) = -2$ [M1].\nDifferentiating a second time: $(3y^2 + 1)y'' + 6y(y')^2 = 2$; at $(0, 0)$, $y''(0) = 2$ [M1].\nDifferentiating a third time: $(3y^2 + 1)y''' + 18yy'y'' + 6(y')^3 = 0$; at $(0, 0)$, $y'''(0) + 6(-2)^3 = 0 \\implies y'''(0) = 48$ [M1].\nHence $y = -2x + \\frac{2}{2!}x^2 + \\frac{48}{3!}x^3 + \\dots = -2x + x^2 + 8x^3 + \\dots$ [A1].\n\n(ii) Substituting the Maclaurin expansion gives $\\frac{y + 2x - x^2}{x^3} = \\frac{8x^3 + O(x^4)}{x^3} = 8 + O(x)$ [M1],\nso $\\lim_{x \\to 0} \\frac{y + 2x - x^2}{x^3} = 8$ [A1].\n**ECF:** Follow through from your $x^3$ coefficient $c_3$ in (i) (provided your $x$ and $x^2$ terms match $-2x + x^2$): award M1 ft and A1 ft for $c_3$.`
  },
  {
    id: 'al-h2-5b', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    marks: 5,
    question: `Using the substitution $u = y/x$, solve the differential equation $x\\frac{dy}{dx} = y + x e^{y/x}$ ($x > 0$) given that $y = 0$ when $x = 1$.`,
    rubric: 'Substitute y = ux, separate variables, integrate, apply initial condition (1, 0), and express y explicitly.',
    modelSolution: `Set $y = ux$, so $\\frac{dy}{dx} = u + x\\frac{du}{dx}$ [M1].\nSubstituting into the ODE gives $x\\left(u + x\\frac{du}{dx}\\right) = ux + xe^u \\implies e^{-u}\\frac{du}{dx} = \\frac{1}{x}$ [M1].\nIntegrating both sides (with $x > 0$): $-e^{-u} = \\ln x + C$ [M1].\nAt $x = 1, y = 0$ ($u = 0$): $-1 = 0 + C \\implies C = -1$ [M1].\nThus $e^{-y/x} = 1 - \\ln x \\implies y = -x\\ln(1 - \\ln x)$ (for $0 < x < e$) [A1].`
  },
  {
    id: 'al-h2-5c', pillar: 'h2math', moduleCode: '9758-5', courseName: 'H2 Calculus & ODEs',
    marks: 4,
    question: `Evaluate the exact integral $\\int_0^1 x\\tan^{-1} x\\,dx$.`,
    rubric: 'Integrate by parts with u = arctan x, simplify rational integral, and evaluate exact limits.',
    modelSolution: `Integrate by parts with $u = \\tan^{-1}x$ ($\\frac{du}{dx} = \\frac{1}{1+x^2}$) and $\\frac{dv}{dx} = x$ ($v = \\frac{1}{2}(x^2 + 1)$ or $\\frac{1}{2}x^2$) [M1].\nUsing $v = \\frac{1}{2}(x^2 + 1)$: $\\int_0^1 x\\tan^{-1}x\\,dx = \\left[\\frac{x^2 + 1}{2}\\tan^{-1}x\\right]_0^1 - \\frac{1}{2}\\int_0^1 1\\,dx$ [M1].\nEvaluating: $\\left(1\\cdot\\frac{\\pi}{4} - 0\\right) - \\frac{1}{2}[x]_0^1$ [M1]\n$= \\frac{\\pi}{4} - \\frac{1}{2}$ [A1].`
  },
  {
    id: 'al-h2-6-1a', pillar: 'h2math', moduleCode: '9758-6.1', courseName: '6.1 Probability & P&C',
    marks: 4,
    question: `How many ways can $5$ men and $3$ women be seated at a round table such that no two women sit next to each other, and two particular men $A$ and $B$ must sit together?`,
    rubric: 'Group A and B as 1 block, arrange 4 male units circularly with internal 2!, and slot 3 women into 4 gaps.',
    modelSolution: `Tie $A$ and $B$ together as $1$ block (with $2!$ internal arrangements), forming $4$ male units [M1].\nArrange these $4$ units around a round table in $(4 - 1)! = 6$ ways, giving $6 \\times 2! = 12$ ways [M1].\nThere are $4$ valid gaps between the $4$ units (none between $A$ and $B$); slot the $3$ women into $4$ gaps in $^4P_3 = 24$ ways [M1].\nTotal arrangements $= 12 \\times 24 = 288$ [A1].`
  },
  {
    id: 'al-h2-6-1b', pillar: 'h2math', moduleCode: '9758-6.1', courseName: '6.1 Probability & P&C',
    marks: 5,
    question: `Events $A$ and $B$ satisfy $P(A) = 0.45$, $P(B \\mid A) = 0.6$, and $P(B \\mid A') = 0.2$. Find $P(A \\cap B)$, $P(B)$, $P(A \\mid B)$, and determine whether $A$ and $B$ are independent.`,
    rubric: 'Compute P(A intersect B), total probability P(B), Bayes P(A|B), and test independence.',
    modelSolution: `$P(A \\cap B) = P(A)P(B \\mid A) = 0.45 \\times 0.6 = 0.27$ [B1].\nBy total probability, $P(B) = P(A \\cap B) + P(A')P(B \\mid A') = 0.27 + 0.55(0.2)$ [M1] $= 0.38$ [A1].\n$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.27}{0.38} = \\frac{27}{38} \\approx 0.711$ [A1].\nSince $P(B \\mid A) = 0.6 \\neq 0.38 = P(B)$ (equivalently $P(A \\cap B) \\neq P(A)P(B)$), $A$ and $B$ are not independent [B1].`
  },
  {
    id: 'al-h2-6-2a', pillar: 'h2math', moduleCode: '9758-6.2', courseName: '6.2 Discrete RVs & Binomial',
    marks: 4,
    question: `A discrete random variable $X$ has $P(X = x) = k(x + 1)$ for $x \\in \\{0, 1, 2, 3\\}$. Find the exact values of $k$, $E(X)$, $\\text{Var}(X)$, and $\\text{Var}(3 - 2X)$.`,
    rubric: 'Normalise for k = 0.1, compute E(X) = 2, Var(X) = 1, and Var(3 - 2X) = 4.',
    modelSolution: `$\\sum_{x=0}^3 P(X = x) = k(1 + 2 + 3 + 4) = 10k = 1 \\implies k = \\frac{1}{10}$ [B1].\n$E(X) = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = 2$ [B1].\n$E(X^2) = 0(0.1) + 1(0.2) + 4(0.3) + 9(0.4) = 5$, so $\\text{Var}(X) = 5 - 2^2 = 1$ [A1].\nHence $\\text{Var}(3 - 2X) = (-2)^2\\text{Var}(X) = 4$ [A1].`
  },
  {
    id: 'al-h2-6-2b', pillar: 'h2math', moduleCode: '9758-6.2', courseName: '6.2 Discrete RVs & Binomial',
    marks: 5,
    question: `A candidate answers $n$ multiple-choice questions on a quiz, where the chance of answering a question correctly is $0.7$. Let $X$ be the number of questions answered correctly.\n(a) [3m] State two assumptions in context required to model $X$ with a standard discrete probability distribution, and identify that distribution.\n(b) [2m] Find the smallest integer $n$ such that $P(X \\ge 1) > 0.999$.`,
    rubric: 'State contextual independence and constant probability assumptions, identify B(n, 0.7), and solve 1 - 0.3^n > 0.999.',
    modelSolution: `(a) Assumptions in context: (1) whether each question is answered correctly is independent of all other questions [B1]; (2) the probability of answering any question correctly is a constant $0.7$ [B1].\nUnder these assumptions, $X \\sim B(n, 0.7)$ (Binomial distribution) [B1].\n\n(b) $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0.3^n > 0.999 \\iff 0.3^n < 0.001$ [M1].\nTaking logarithms: $n > \\frac{\\ln 0.001}{\\ln 0.3} \\approx 5.74$, so the smallest integer is $n = 6$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'al-h2-6-3a', pillar: 'h2math', moduleCode: '9758-6.3', courseName: '6.3 Normal Distribution',
    marks: 4,
    question: `Apples have mass $A \\sim N(180, 12^2)\\text{ g}$ and oranges have mass $O \\sim N(210, 15^2)\\text{ g}$, independently. Find the probability (to 3 significant figures) that the total mass of $3$ randomly chosen apples exceeds twice the mass of $1$ randomly chosen orange by more than $100\\text{ g}$.`,
    rubric: 'Form D = A1 + A2 + A3 - 2O ~ N(120, 1332) and compute P(D > 100) = 0.708.',
    modelSolution: `Let $D = A_1 + A_2 + A_3 - 2O$. By independence, $E(D) = 3(180) - 2(210) = 120$ [B1],\nand $\\text{Var}(D) = 3(12^2) + 2^2(15^2) = 432 + 900 = 1332$, so $D \\sim N(120, 1332)$ [M1].\nStandardising: $P(D > 100) = P\\left(Z > \\frac{100 - 120}{\\sqrt{1332}}\\right) = P(Z > -0.5480)$ [M1]\n$= 0.708$ (3 s.f.) [A1].`
  },
  {
    id: 'al-h2-6-3b', pillar: 'h2math', moduleCode: '9758-6.3', courseName: '6.3 Normal Distribution',
    marks: 4,
    question: `A Normal random variable $X \\sim N(\\mu, \\sigma^2)$ satisfies $P(X > 65) = 0.15$ and $P(X < 40) = 0.25$. Find $\\mu$ and $\\sigma$ to $3$ significant figures.`,
    rubric: 'Standardise both probabilities using inverse normal, subtract to find sigma = 14.6, and back-substitute for mu = 49.9.',
    modelSolution: `Standardising: $\\frac{65 - \\mu}{\\sigma} = \\Phi^{-1}(0.85) = 1.03643$ [M1],\nand $\\frac{40 - \\mu}{\\sigma} = \\Phi^{-1}(0.25) = -0.67449$ [M1].\nSubtracting gives $\\frac{25}{\\sigma} = 1.71092 \\implies \\sigma = 14.612 \\approx 14.6$ (3 s.f.) [A1].\nSubstituting back gives $\\mu = 65 - 1.03643(14.612) = 49.856 \\approx 49.9$ (3 s.f.) [A1].`
  },
  {
    id: 'al-h2-6-4a', pillar: 'h2math', moduleCode: '9758-6.4', courseName: '6.4 Sampling & CLT',
    marks: 4,
    question: `A skewed population has mean $\\mu = 12$ and variance $\\sigma^2 = 16$. Explain why we cannot find $P(X > 13)$ for a single observation, yet we can approximate $P(\\bar{X} > 13)$ for a random sample of size $n = 64$, and compute this probability to $4$ decimal places.`,
    rubric: 'Explain unknown single-X distribution, invoke CLT for n = 64, and evaluate P(Z > 2) = 0.0228.',
    modelSolution: `The exact distribution of a single observation $X$ is skewed and unknown, so $P(X > 13)$ cannot be determined [B1].\nFor $n = 64$ (large), by the Central Limit Theorem $\\bar{X} \\sim N\\left(12, \\frac{16}{64}\\right) = N(12, 0.25)$ approximately [B1].\nStandardising: $P(\\bar{X} > 13) \\approx P\\left(Z > \\frac{13 - 12}{0.5}\\right) = P(Z > 2)$ [M1]\n$= 0.0228$ (4 d.p.) [A1].`
  },
  {
    id: 'al-h2-6-4b', pillar: 'h2math', moduleCode: '9758-6.4', courseName: '6.4 Sampling & CLT',
    marks: 4,
    question: `A random sample of $n = 36$ observations has $\\sum(x - 100) = -54$ and $\\sum(x - 100)^2 = 420$. Compute unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$ (to $3$ significant figures).`,
    rubric: 'Uncode sample mean 98.5 and compute unbiased variance s^2 with divisor n - 1 = 35.',
    modelSolution: `Let $u = x - 100$. Then $\\bar{u} = \\frac{-54}{36} = -1.5$, so the unbiased estimate of $\\mu$ is $\\bar{x} = 100 - 1.5$ [M1] $= 98.5$ [A1].\nUnbiased estimate of $\\sigma^2$: $s^2 = \\frac{1}{35}\\left(420 - \\frac{(-54)^2}{36}\\right)$ [M1] $= \\frac{339}{35} \\approx 9.69$ (3 s.f.) [A1].`
  },
  {
    id: 'al-h2-6-5a', pillar: 'h2math', moduleCode: '9758-6.5', courseName: '6.5 Hypothesis Testing',
    marks: 6,
    question: `A factory claims mean battery life is $\\mu = 50\\text{ hr}$. A random sample of $n = 40$ batteries gives $\\sum(x - 50) = -72$ and $\\sum(x - 50)^2 = 1480$. Test at the $5\\%$ significance level whether the mean battery life is less than $50\\text{ hr}$, justifying your choice of test and any assumptions or theorems required.`,
    rubric: 'Compute unbiased estimates, state 1-tail hypotheses, justify large-sample z-test via CLT, compute z and p-value, and conclude in context.',
    modelSolution: `Unbiased estimates: $\\bar{x} = 50 + \\frac{-72}{40} = 48.2\\text{ hr}$ and $s^2 = \\frac{1}{39}\\left(1480 - \\frac{(-72)^2}{40}\\right) = 34.6256\\text{ hr}^2$ [B1].\nLet $\\mu$ be the population mean battery life. Test $H_0: \\mu = 50$ against $H_1: \\mu < 50$ (1-tailed, $\\alpha = 0.05$) [B1].\nSince the population distribution is unknown and $n = 40$ is large, by the Central Limit Theorem under $H_0$, $\\bar{X} \\sim N\\left(50, \\frac{34.6256}{40}\\right)$ approximately (so a $z$-test is valid with $s^2$ approximating $\\sigma^2$) [B1].\nTest statistic: $z = \\frac{48.2 - 50}{\\sqrt{34.6256/40}} = -1.935$ [M1],\ngiving $p$-value $= P(Z < -1.935) = 0.0265$ [A1].\nSince $0.0265 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the mean battery life is less than $50\\text{ hr}$ [A1].`
  },
  {
    id: 'al-h2-6-5b', pillar: 'h2math', moduleCode: '9758-6.5', courseName: '6.5 Hypothesis Testing',
    marks: 4,
    question: `Packet masses follow $N(\\mu, 4^2)$. A $2$-tailed test of $H_0: \\mu = 250$ versus $H_1: \\mu \\neq 250$ is conducted at the $1\\%$ significance level using $n = 16$ packets. Find the critical region for the sample mean $\\bar{x}$ (giving boundary values to $2$ decimal places).`,
    rubric: 'State exact distribution of X-bar under H0, find 2-tail 1% z-critical value 2.5758, and solve for critical region of x-bar.',
    modelSolution: `Under $H_0$, since the population is Normal with known $\\sigma = 4$, $\\bar{X} \\sim N\\left(250, \\frac{4^2}{16}\\right) = N(250, 1)$ exactly (no CLT required) [B1].\nFor a $2$-tailed $1\\%$ test, the critical $z$-values are $\\pm\\Phi^{-1}(0.995) = \\pm 2.5758$ [B1].\nReject $H_0$ iff $\\left|\\frac{\\bar{x} - 250}{1}\\right| \\ge 2.5758$ [M1],\ngiving the critical region $\\bar{x} \\le 247.42$ or $\\bar{x} \\ge 252.58$ (2 d.p.) [A1].`
  },
  {
    id: 'al-h2-6-6a', pillar: 'h2math', moduleCode: '9758-6.6', courseName: '6.6 Correlation & Regression',
    marks: 4,
    question: `A chemist measures reaction rate $y$ at controlled temperatures $x \\in [20, 60]$. Linear regression gives $r = 0.941$, while regressing $\\ln y$ on $x$ gives $r = 0.998$ with $\\ln y = 0.42 + 0.05x$.\n(a) [1m] Explain why the exponential model is better.\n(b) [3m] Estimate $x$ when $y = 20$ (to $3$ significant figures) and comment on the reliability of your estimate.`,
    rubric: 'Compare |r| values, use ln y on x since x is controlled to find x = 51.5, and justify interpolation reliability.',
    modelSolution: `(a) $|r| = 0.998$ is much closer to $1$ than $0.941$, indicating a much stronger linear relationship between $\\ln y$ and $x$ (matching exponential growth) [B1].\n\n(b) Since temperature $x$ is the controlled (independent) variable, we use the regression line of $\\ln y$ on $x$: $\\ln 20 = 0.42 + 0.05x$ [M1],\ngiving $x = \\frac{\\ln 20 - 0.42}{0.05} \\approx 51.5$ (3 s.f.) [A1].\nThe estimate is reliable because $|r| = 0.998$ is very close to $1$ and $x = 51.5$ lies within the data range $[20, 60]$ (interpolation) [B1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'al-h2-6-6b', pillar: 'h2math', moduleCode: '9758-6.6', courseName: '6.6 Correlation & Regression',
    marks: 4,
    question: `Give a concrete dataset of $5$ points $(x_i, y_i)$ with exact functional relationship $y = x^2$ whose product moment correlation coefficient is $r = 0$, verify that $r = 0$, and explain what this proves about interpreting $r$.`,
    rubric: 'Construct 5 symmetric points on y = x^2, show S_xy = 0 so r = 0, and explain that r measures only linear correlation.',
    modelSolution: `Choose $5$ symmetric points on $y = x^2$: $(-2, 4),\\; (-1, 1),\\; (0, 0),\\; (1, 1),\\; (2, 4)$ [B1].\nHere $\\bar{x} = 0$ and $\\bar{y} = 2$, so $S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y}) = (-2)(2) + (-1)(-1) + 0(-2) + (1)(-1) + (2)(2) = 0$ [M1].\nSince $S_{xy} = 0$ (while $S_{xx}, S_{yy} > 0$), $r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}} = 0$ [A1].\nThis proves that $r$ measures only the strength of a *linear* relationship; $r = 0$ does not imply there is no relationship (variables can still be deterministically related nonlinearly) [B1].`
  },

  // ==================== H2 FURTHER MATH (9649) — 23 Creative Questions ====================
  {
    id: 'al-fm-1a', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    marks: 5,
    question: `(i) [3m] Let $z = e^{i\\theta}$. Using $z + z^{-1} = 2\\cos\\theta$ and de Moivre's theorem, prove that $\\cos^4\\theta = \\frac{1}{8}(\\cos 4\\theta + 4\\cos 2\\theta + 3)$.\n(ii) [2m] Hence find the exact value of $\\int_0^{\\pi/4} \\cos^4\\theta\\,d\\theta$.`,
    rubric: 'Expand (z + z^-1)^4, pair reciprocal powers into cos 4theta and cos 2theta, and integrate term-by-term.',
    modelSolution: `(i) $(2\\cos\\theta)^4 = (z + z^{-1})^4 = z^4 + 4z^2 + 6 + 4z^{-2} + z^{-4}$ [M1]\n$= (z^4 + z^{-4}) + 4(z^2 + z^{-2}) + 6 = 2\\cos 4\\theta + 8\\cos 2\\theta + 6$ [M1].\nDividing by $16$ gives $\\cos^4\\theta = \\frac{1}{8}(\\cos 4\\theta + 4\\cos 2\\theta + 3)$ [A1].\n\n(ii) $\\int_0^{\\pi/4} \\cos^4\\theta\\,d\\theta = \\frac{1}{8}\\left[\\frac{1}{4}\\sin 4\\theta + 2\\sin 2\\theta + 3\\theta\\right]_0^{\\pi/4}$ [M1]\n$= \\frac{1}{8}\\left(0 + 2 + \\frac{3\\pi}{4}\\right) = \\frac{1}{4} + \\frac{3\\pi}{32}$ [A1].\n**ECF:** Uses the given identity in (i), so full marks remain available in (ii) even if (i) was not proved.`
  },
  {
    id: 'al-fm-1b', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    marks: 6,
    question: `(i) [3m] Solve the equation $z^4 = -8 + 8\\sqrt{3}i$, giving all four roots in exact exponential form $re^{i\\theta}$ where $r > 0$ and $-\\pi < \\theta \\le \\pi$.\n(ii) [3m] The four roots are plotted on an Argand diagram. State the geometrical shape they form, and find its exact perimeter and area.`,
    rubric: 'Convert to polar 16e^{i2pi/3}, extract four roots in (-pi, pi], identify square on |z| = 2, and find perimeter and area.',
    modelSolution: `(i) $|-8 + 8\\sqrt{3}i| = 16$ and $\\arg(-8 + 8\\sqrt{3}i) = \\frac{2\\pi}{3}$, so $z^4 = 16e^{i(2\\pi/3 + 2k\\pi)}$ ($k \\in \\mathbb{Z}$) [M1].\nTaking fourth roots gives $z = 2e^{i(\\pi/6 + k\\pi/2)}$ [M1].\nSetting $k = -2, -1, 0, 1$ yields $2e^{-i5\\pi/6}$, $2e^{-i\\pi/3}$, $2e^{i\\pi/6}$, and $2e^{i2\\pi/3}$ [A1].\n\n(ii) The four points lie equally spaced (at $\\frac{\\pi}{2}$ intervals) on the circle $|z| = 2$, so they form a square [B1].\nThe diagonal has length $4$, so each side has length $\\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$, giving perimeter $8\\sqrt{2}$ [A1],\nand area $(2\\sqrt{2})^2 = 8$ [A1].\n**ECF:** Follow through from your modulus $r$ in (i): award B1 for square, A1 ft for perimeter $4\\sqrt{2}\\,r$, and A1 ft for area $2r^2$.`
  },
  {
    id: 'al-fm-1c', pillar: 'h2fm', moduleCode: '9649-1', courseName: 'Polar Complex & Polar Curves',
    marks: 7,
    question: `A cardioid $C$ has polar equation $r = a(1 + \\cos\\theta)$ for $-\\pi < \\theta \\le \\pi$, where $a > 0$.\n(i) [3m] Find the exact total area enclosed by $C$.\n(ii) [4m] Find the exact area of the region lying inside $C$ and outside the circle $r = \\frac{3a}{2}$.`,
    rubric: 'Integrate polar area 1/2 int r^2 dtheta for total area 3pi a^2/2, find intersections at +-pi/3, and compute difference area.',
    modelSolution: `(i) By symmetry about the initial line, $\\text{Area} = 2\\cdot\\frac{1}{2}\\int_0^\\pi a^2(1 + \\cos\\theta)^2\\,d\\theta = a^2\\int_0^\\pi \\left(1 + 2\\cos\\theta + \\frac{1 + \\cos 2\\theta}{2}\\right)d\\theta$ [M1]\n$= a^2\\left[\\frac{3}{2}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^\\pi$ [M1]\n$= \\frac{3}{2}\\pi a^2$ [A1].\n\n(ii) Solving $a(1 + \\cos\\theta) = \\frac{3a}{2}$ gives $\\cos\\theta = \\frac{1}{2} \\implies \\theta = \\pm\\frac{\\pi}{3}$ [B1].\nBy symmetry, the required area is $2\\cdot\\frac{1}{2}\\int_0^{\\pi/3}\\left[a^2(1 + \\cos\\theta)^2 - \\frac{9a^2}{4}\\right]d\\theta = a^2\\int_0^{\\pi/3}\\left(-\\frac{3}{4} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)d\\theta$ [M1]\n$= a^2\\left[-\\frac{3}{4}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^{\\pi/3}$ [M1]\n$= a^2\\left(\\frac{9\\sqrt{3}}{8} - \\frac{\\pi}{4}\\right)$ [A1].\n**ECF:** Independent of (i); follow through from your Q1 intersection angle $\\theta_0 \\in (0, \\pi)$ for both M1 marks in (ii).`
  },
  {
    id: 'al-fm-2a', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    marks: 5,
    question: `A solid torus (doughnut) is formed by revolving the circle $(x - R)^2 + y^2 = r^2$ ($0 < r < R$) about the $y$-axis. Prove that its exact volume is $V = 2\\pi^2 R r^2$.`,
    rubric: 'Solve for outer and inner x(y), set up y-axis washer integral, simplify difference of squares, and evaluate semicircle integral.',
    modelSolution: `Solving for $x$ gives the outer and inner halves $x_+ = R + \\sqrt{r^2 - y^2}$ and $x_- = R - \\sqrt{r^2 - y^2}$ for $-r \\le y \\le r$ [B1].\nBy the washer method about the $y$-axis: $V = \\pi\\int_{-r}^r (x_+^2 - x_-^2)\\,dy$ [M1].\nExpanding $x_+^2 - x_-^2 = (R + \\sqrt{r^2 - y^2})^2 - (R - \\sqrt{r^2 - y^2})^2 = 4R\\sqrt{r^2 - y^2}$ [M1],\nso $V = 4\\pi R\\int_{-r}^r \\sqrt{r^2 - y^2}\\,dy$ [M1].\nSince $\\int_{-r}^r \\sqrt{r^2 - y^2}\\,dy = \\frac{1}{2}\\pi r^2$ (area of a semicircle of radius $r$, or via $y = r\\sin\\theta$), we obtain $V = 4\\pi R\\left(\\frac{1}{2}\\pi r^2\\right) = 2\\pi^2 R r^2$ [A1].`
  },
  {
    id: 'al-fm-2b', pillar: 'h2fm', moduleCode: '9649-3', courseName: 'Multivariable Calculus (MVC)',
    marks: 5,
    question: `Consider the surface $z = f(x, y) = x^3 - 3xy^2$. Show that $(0, 0)$ is a stationary point where the second-derivative test is inconclusive, and prove directly that $(0, 0)$ is neither a local maximum nor a local minimum.`,
    rubric: 'Compute first partials to verify stationary point at (0,0), show Hessian D = 0, and exhibit sign change along y = 0.',
    modelSolution: `First partial derivatives: $f_x = 3x^2 - 3y^2$ and $f_y = -6xy$ [M1].\nAt $(0, 0)$, $f_x(0, 0) = 0$ and $f_y(0, 0) = 0$, so $(0, 0)$ is a stationary point [A1].\nSecond partial derivatives: $f_{xx} = 6x$, $f_{yy} = -6x$, $f_{xy} = -6y$, all of which vanish at $(0, 0)$, giving $D = f_{xx}f_{yy} - f_{xy}^2 = 0$, so the second-derivative test is inconclusive [A1].\nAlong the line $y = 0$, $f(x, 0) = x^3$ [M1],\nwhich is strictly positive for $x > 0$ and strictly negative for $x < 0$ in every neighbourhood of $(0, 0)$ (while $f(0, 0) = 0$); hence $(0, 0)$ is neither a local maximum nor a local minimum (it is a saddle point) [A1].`
  },
  {
    id: 'al-fm-2c', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    marks: 4,
    question: `Find the exact surface area generated by revolving the curve $y = \\sqrt{2x}$ ($0 \\le x \\le \\frac{3}{2}$) through $2\\pi$ radians about the $x$-axis.`,
    rubric: 'Differentiate y, simplify y sqrt(1 + (y\')^2) = sqrt(2x + 1), integrate 2pi int sqrt(2x + 1) dx, and evaluate.',
    modelSolution: `Differentiating gives $\\frac{dy}{dx} = \\frac{1}{\\sqrt{2x}}$, so $y\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = \\sqrt{2x}\\sqrt{1 + \\frac{1}{2x}} = \\sqrt{2x + 1}$ [M1].\nThe surface area is $S = 2\\pi\\int_0^{3/2} \\sqrt{2x + 1}\\,dx$ [M1]\n$= 2\\pi\\left[\\frac{1}{3}(2x + 1)^{3/2}\\right]_0^{3/2}$ [M1]\n$= \\frac{2\\pi}{3}(4^{3/2} - 1^{3/2}) = \\frac{14\\pi}{3}$ [A1].`
  },
  {
    id: 'al-fm-3a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 6,
    question: `Solve the differential equation $\\frac{d^2y}{dx^2} + 4y = 8\\cos(2x)$ with $y(0) = 1$ and $y'(0) = 0$. Explain physically what happens to the amplitude of $y(x)$ as $x \\to \\infty$ and why.`,
    rubric: 'Find CF, use resonance PI x(C cos 2x + D sin 2x), apply initial conditions, and explain unbounded resonance growth.',
    modelSolution: `The auxiliary equation $m^2 + 4 = 0$ gives $m = \\pm 2i$, so the complementary function is $y_c = A\\cos 2x + B\\sin 2x$ [B1].\nSince $\\cos 2x$ appears in $y_c$, try $y_p = x(C\\cos 2x + D\\sin 2x)$ [M1].\nDifferentiating twice and substituting into $y_p'' + 4y_p = 8\\cos 2x$ gives $-4C\\sin 2x + 4D\\cos 2x = 8\\cos 2x \\implies C = 0, D = 2$, so $y = A\\cos 2x + B\\sin 2x + 2x\\sin 2x$ [M1].\nFrom $y(0) = 1$: $A = 1$; from $y'(0) = 2B = 0$: $B = 0$ [M1],\ngiving the particular solution $y = \\cos 2x + 2x\\sin 2x$ [A1].\nAs $x \\to \\infty$, the amplitude grows linearly without bound (as $2x$) because the driving frequency matches the system's natural frequency $\\omega = 2$ (resonance) [B1].`
  },
  {
    id: 'al-fm-3b', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 5,
    question: `A fish population obeys $\\frac{dP}{dt} = 0.2P\\left(1 - \\frac{P}{1000}\\right) - h$, where $h > 0$ is a constant harvesting rate.\n(i) [2m] Find the critical harvesting rate $h_c$ above which the population collapses.\n(ii) [3m] For $h = 32$, find both equilibrium points and classify their stability.`,
    rubric: 'Maximise logistic growth term at P = 500 for h_c = 50, solve dP/dt = 0 at h = 32, and sign-test stability.',
    modelSolution: `(i) The natural growth rate $g(P) = 0.2P\\left(1 - \\frac{P}{1000}\\right) = -\\frac{1}{5000}(P - 500)^2 + 50$ attains its maximum value of $50$ at $P = 500$ [M1].\nIf $h > 50$, then $\\frac{dP}{dt} < 0$ for all $P$, so the critical harvesting rate is $h_c = 50$ [A1].\n\n(ii) When $h = 32$, setting $\\frac{dP}{dt} = 0$ gives $0.2P - 0.0002P^2 - 32 = 0 \\iff P^2 - 1000P + 160\\,000 = 0 \\iff (P - 200)(P - 800) = 0$ [M1],\nso the equilibrium points are $P = 200$ and $P = 800$ [A1].\nSince $\\frac{dP}{dt} < 0$ on $(0, 200)$, $\\frac{dP}{dt} > 0$ on $(200, 800)$, and $\\frac{dP}{dt} < 0$ on $(800, \\infty)$, $P = 200$ is an unstable equilibrium (extinction threshold) and $P = 800$ is a stable equilibrium [A1].\n**ECF:** Independent of (i); no ECF needed.`
  },
  {
    id: 'al-fm-3c', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 5,
    question: `Using the substitution $x = e^t$, transform the differential equation $x^2\\frac{d^2y}{dx^2} - 3x\\frac{dy}{dx} + 4y = 0$ ($x > 0$) into a constant-coefficient differential equation in $t$, and hence find its general solution in terms of $x$.`,
    rubric: 'Apply chain rule for xy\' and x^2 y\'\', reduce to y_tt - 4y_t + 4y = 0, solve repeated root, and back-substitute t = ln x.',
    modelSolution: `With $x = e^t$ ($t = \\ln x$), the chain rule gives $\\frac{dy}{dx} = \\frac{1}{x}\\frac{dy}{dt} \\implies x\\frac{dy}{dx} = \\frac{dy}{dt}$ [M1],\nand $\\frac{d^2y}{dx^2} = \\frac{1}{x^2}\\left(\\frac{d^2y}{dt^2} - \\frac{dy}{dt}\\right) \\implies x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{dt^2} - \\frac{dy}{dt}$ [M1].\nSubstituting into the ODE gives $\\left(\\frac{d^2y}{dt^2} - \\frac{dy}{dt}\\right) - 3\\frac{dy}{dt} + 4y = 0 \\iff \\frac{d^2y}{dt^2} - 4\\frac{dy}{dt} + 4y = 0$ [A1].\nThe auxiliary equation $(m - 2)^2 = 0$ has repeated root $m = 2$, so $y = (A + Bt)e^{2t}$ [M1].\nSubstituting $t = \\ln x$ and $e^{2t} = x^2$ gives $y = (A + B\\ln x)x^2$ [A1].`
  },
  {
    id: 'al-fm-4a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 4,
    question: `Find an explicit closed-form expression for the sequence $u_{n+1} = \\frac{u_n}{1 + 3u_n}$ ($n \\ge 0$) with $u_0 = 1$, and determine $\\lim_{n\\to\\infty} n u_n$.`,
    rubric: 'Take reciprocals v_n = 1/u_n to form AP v_{n+1} = v_n + 3, invert for u_n, and evaluate limit 1/3.',
    modelSolution: `Since $u_0 = 1 > 0$, $u_n > 0$ for all $n \\ge 0$. Taking reciprocals gives $\\frac{1}{u_{n+1}} = \\frac{1 + 3u_n}{u_n} = \\frac{1}{u_n} + 3$ [M1].\nLetting $v_n = \\frac{1}{u_n}$, we have an AP with $v_0 = 1$ and common difference $3$, so $v_n = 1 + 3n$ [M1].\nHence $u_n = \\frac{1}{1 + 3n}$ [A1].\nTherefore $\\lim_{n\\to\\infty} n u_n = \\lim_{n\\to\\infty} \\frac{n}{1 + 3n} = \\lim_{n\\to\\infty} \\frac{1}{1/n + 3} = \\frac{1}{3}$ [A1].`
  },
  {
    id: 'al-fm-4b', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    marks: 4,
    question: `Consider solving $x^3 - 3x + 1 = 0$ via fixed-point iteration. Compare the two rearrangements $x_{n+1} = \\frac{1}{3}(x_n^3 + 1)$ and $x_{n+1} = (3x_n - 1)^{1/3}$ near the root $\\alpha \\approx 0.347$, proving which converges and which diverges.`,
    rubric: 'Differentiate both iteration functions, evaluate |F\'(alpha)| < 1 vs > 1, and conclude convergence/divergence.',
    modelSolution: `For $F_1(x) = \\frac{1}{3}(x^3 + 1)$, $F_1'(x) = x^2$ [M1].\nAt $\\alpha \\approx 0.347$, $|F_1'(\\alpha)| = \\alpha^2 \\approx 0.120 < 1$, so $x_{n+1} = \\frac{1}{3}(x_n^3 + 1)$ converges locally to $\\alpha$ [A1].\nFor $F_2(x) = (3x - 1)^{1/3}$, $F_2'(x) = (3x - 1)^{-2/3}$ [M1].\nSince $3\\alpha - 1 = \\alpha^3$, $|F_2'(\\alpha)| = (\\alpha^3)^{-2/3} = \\alpha^{-2} \\approx 8.30 > 1$, so $x_{n+1} = (3x_n - 1)^{1/3}$ diverges away from $\\alpha$ [A1].`
  },
  {
    id: 'al-fm-4c', pillar: 'h2fm', moduleCode: '9649-2', courseName: 'Integral Geometry & Numerical Methods',
    marks: 6,
    question: `Consider the initial-value problem $\\frac{dy}{dx} = x + y$ with $y(0) = 1$.\n(i) [3m] Using the Improved Euler method with step size $h = 0.1$, estimate $y(0.2)$ to $5$ decimal places.\n(ii) [3m] Solve the differential equation exactly using an integrating factor, and hence find the percentage error of your estimate in (i) to $2$ significant figures.`,
    rubric: 'Execute two Improved Euler steps to y2 = 1.24205, solve exact ODE via IF e^-x to y = 2e^x - x - 1, and compute 0.061% error.',
    modelSolution: `(i) With $f(x, y) = x + y$ and $h = 0.1$:\nStep 1 ($0 \\to 0.1$): $k_1 = 0 + 1 = 1$, predictor $u_1 = 1 + 0.1(1) = 1.1$, $k_2 = 0.1 + 1.1 = 1.2$, so $y_1 = 1 + 0.05(1 + 1.2) = 1.11$ [M1].\nStep 2 ($0.1 \\to 0.2$): $k_1 = 0.1 + 1.11 = 1.21$, predictor $u_2 = 1.11 + 0.1(1.21) = 1.231$, $k_2 = 0.2 + 1.231 = 1.431$ [M1],\nso $y_2 = 1.11 + 0.05(1.21 + 1.431) = 1.24205$ [A1].\n\n(ii) Rewriting $y' - y = x$, the integrating factor is $e^{\\int -1\\,dx} = e^{-x}$, giving $\\frac{d}{dx}(ye^{-x}) = xe^{-x}$ [M1].\nIntegrating by parts: $ye^{-x} = -(x + 1)e^{-x} + C$; using $y(0) = 1$ gives $C = 2$, so $y = 2e^x - x - 1$ [A1].\nExact $y(0.2) = 2e^{0.2} - 1.2 = 1.242806$, so the percentage error is $\\frac{|1.24205 - 1.242806|}{1.242806} \\times 100\\% = 0.061\\%$ (2 s.f.) [A1].\n**ECF:** Follow through from your $y_2$ in (i) for the final A1 ft percentage error.`
  },
  {
    id: 'al-fm-5a', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 6,
    question: `For the matrix $M = \\begin{pmatrix} 5 & -2 \\\\ 6 & -2 \\end{pmatrix}$, find an explicit formula for $M^n$ ($n \\in \\mathbb{Z}^+$), and determine $\\lim_{n\\to\\infty} 2^{-n} M^n$, commenting on the rank of the limiting matrix.`,
    rubric: 'Find eigenvalues 1, 2 and eigenvectors, diagonalise M^n = Q D^n Q^-1, take limit 2^-n M^n, and identify rank 1.',
    modelSolution: `$\\det(M - \\lambda I) = (5 - \\lambda)(-2 - \\lambda) + 12 = \\lambda^2 - 3\\lambda + 2 = (\\lambda - 1)(\\lambda - 2) = 0$, giving $\\lambda_1 = 1, \\lambda_2 = 2$ [M1].\nEigenvectors: $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ for $\\lambda_1 = 1$, and $\\mathbf{v}_2 = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ for $\\lambda_2 = 2$, so $Q = \\begin{pmatrix} 1 & 2 \\\\ 2 & 3 \\end{pmatrix}$ and $Q^{-1} = \\begin{pmatrix} -3 & 2 \\\\ 2 & -1 \\end{pmatrix}$ [A1].\nThus $M^n = Q\\begin{pmatrix} 1 & 0 \\\\ 0 & 2^n \\end{pmatrix}Q^{-1} = \\begin{pmatrix} 1 & 2^{n+1} \\\\ 2 & 3\\cdot 2^n \\end{pmatrix}\\begin{pmatrix} -3 & 2 \\\\ 2 & -1 \\end{pmatrix}$ [M1]\n$= \\begin{pmatrix} 4\\cdot 2^n - 3 & 2 - 2^{n+1} \\\\ 6\\cdot 2^n - 6 & 4 - 3\\cdot 2^n \\end{pmatrix}$ [A1].\nDividing by $2^n$ and letting $n \\to \\infty$: $\\lim_{n\\to\\infty} 2^{-n}M^n = \\begin{pmatrix} 4 & -2 \\\\ 6 & -3 \\end{pmatrix}$ [A1].\nSince the second column is $-\\frac{1}{2}$ times the first column (non-zero matrix with determinant $0$), the limiting matrix has rank $1$ [B1].`
  },
  {
    id: 'al-fm-5b', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 5,
    question: `Let $V = \\mathcal{P}_2(\\mathbb{R})$ be the real vector space of polynomials of degree $\\le 2$, and $W = \\{p \\in V : p(1) = 0 \\text{ and } p'(1) = 0\\}$. Prove that $W$ is a subspace of $V$, and find a basis and the dimension of $W$.`,
    rubric: 'Verify zero polynomial and linear closure in W, factorise p(x) = c(x - 1)^2, and state basis and dim(W) = 1.',
    modelSolution: `The zero polynomial $0(x) \\equiv 0$ satisfies $0(1) = 0$ and $0'(1) = 0$, so $0 \\in W$ ($W$ is non-empty) [B1].\nLet $p, q \\in W$ and $\\alpha, \\beta \\in \\mathbb{R}$. By linearity of evaluation and differentiation, $(\\alpha p + \\beta q)(1) = \\alpha p(1) + \\beta q(1) = 0$ and $(\\alpha p + \\beta q)'(1) = \\alpha p'(1) + \\beta q'(1) = 0$ [M1].\nHence $\\alpha p + \\beta q \\in W$, proving $W$ is a subspace of $V$ [A1].\nFor $p \\in \\mathcal{P}_2(\\mathbb{R})$, $p(1) = p'(1) = 0$ iff $(x - 1)^2$ divides $p(x)$, so $p(x) = c(x - 1)^2$ for $c \\in \\mathbb{R}$ [M1].\nSince $(x - 1)^2$ is non-zero and spans $W$, $\\{(x - 1)^2\\}$ is a basis for $W$ and $\\dim(W) = 1$ [A1].`
  },
  {
    id: 'al-fm-5c', pillar: 'h2fm', moduleCode: '9649-4', courseName: 'Linear Algebra, Recurrences & FDEs',
    marks: 4,
    question: `Find the $2\\times 2$ matrix representing reflection in the line $y = 2x$ in $\\mathbb{R}^2$, showing your derivation from first principles.`,
    rubric: 'Identify eigenvectors (1,2)^T (+1) and (-2,1)^T (-1), form Q D Q^-1, and compute reflection matrix.',
    modelSolution: `Every vector along the mirror line $y = 2x$ is fixed, so $M\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ (eigenvalue $+1$) [B1].\nEvery vector perpendicular to $y = 2x$ is reversed, so $M\\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix} = -\\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}$ (eigenvalue $-1$) [B1].\nSetting $Q = \\begin{pmatrix} 1 & -2 \\\\ 2 & 1 \\end{pmatrix}$ ($Q^{-1} = \\frac{1}{5}\\begin{pmatrix} 1 & 2 \\\\ -2 & 1 \\end{pmatrix}$), we have $M = Q\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}Q^{-1}$ [M1]\n$= \\frac{1}{5}\\begin{pmatrix} 1 & 2 \\\\ 2 & -1 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{5}\\begin{pmatrix} -3 & 4 \\\\ 4 & 3 \\end{pmatrix}$ [A1].`
  },
  {
    id: 'al-fm-3-1a', pillar: 'h2fm', moduleCode: '9649-3.1', courseName: '3.1 Poisson & Geometric RVs',
    marks: 5,
    question: `Calls arrive at a helpdesk independently and singly at a constant average rate of $3$ per $10$ minutes.\n(a) [2m] Find the exact probability of waiting more than $5$ minutes for the next call.\n(b) [3m] Given that $4$ calls arrived in a $10$-minute period, find the exact probability that all $4$ arrived in the first $5$ minutes.`,
    rubric: 'Model waiting time as Exp(0.3) or 0 arrivals in Po(1.5) for e^-1.5; compute conditional ratio of independent Po(1.5) variables to get 1/16.',
    modelSolution: `(a) Waiting more than $5$ minutes means $0$ calls arrive in $5$ minutes, where $N_5 \\sim \\operatorname{Po}(1.5)$ (equivalently $T \\sim \\operatorname{Exp}(0.3)$) [M1].\nThus $P(T > 5) = P(N_5 = 0) = e^{-1.5}$ (approx. $0.2231$) [A1].\n\n(b) Let $N_1 \\sim \\operatorname{Po}(1.5)$ and $N_2 \\sim \\operatorname{Po}(1.5)$ be the independent call counts in the first and second $5$-minute halves, with $N_{10} = N_1 + N_2 \\sim \\operatorname{Po}(3)$ [M1].\n$P(N_1 = 4 \\mid N_{10} = 4) = \\frac{P(N_1 = 4)P(N_2 = 0)}{P(N_{10} = 4)} = \\frac{\\left(\\frac{1.5^4 e^{-1.5}}{4!}\\right)e^{-1.5}}{\\frac{3^4 e^{-3}}{4!}}$ [M1]\n$= \\left(\\frac{1.5}{3}\\right)^4 = \\frac{1}{16}$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'al-fm-3-1b', pillar: 'h2fm', moduleCode: '9649-3.1', courseName: '3.1 Poisson & Geometric RVs',
    marks: 5,
    question: `Two players take turns rolling a fair $6$-sided die until someone rolls a $6$ (the first to roll a $6$ wins). Find the exact expected total number of rolls before the game ends, and the exact probability that Player 1 wins.`,
    rubric: 'Identify total rolls X ~ Geo(1/6) for E(X) = 6, sum infinite GP (or condition on first roll) for P(Player 1 wins) = 6/11.',
    modelSolution: `Let $X$ be the total number of rolls up to and including the first $6$; then $X \\sim \\operatorname{Geo}\\left(\\frac{1}{6}\\right)$ [M1],\nso $E(X) = \\frac{1}{1/6} = 6$ [A1].\nPlayer 1 wins on odd rolls ($X = 1, 3, 5, \\dots$), so $P(\\text{Player 1 wins}) = \\sum_{k=0}^\\infty \\left(\\frac{5}{6}\\right)^{2k}\\left(\\frac{1}{6}\\right)$ [M1]\n$= \\frac{1/6}{1 - 25/36}$ (alternatively, by conditioning on roll 1: $p = \\frac{1}{6} + \\frac{5}{6}(1 - p)$) [M1]\n$= \\frac{6}{11}$ [A1].`
  },
  {
    id: 'al-fm-3-2a', pillar: 'h2fm', moduleCode: '9649-3.2', courseName: '3.2 Continuous RVs, Uniform & Exp',
    marks: 6,
    question: `A continuous random variable $X$ has probability density function\n$$f(x) = \\begin{cases} kx, & 0 \\le x \\le 2, \\\\ k(4 - x), & 2 < x \\le 4, \\\\ 0, & \\text{otherwise.} \\end{cases}$$\nFind the exact value of $k$, the cumulative distribution function $F(x)$ for all $x \\in \\mathbb{R}$, the median of $X$, and $\\operatorname{Var}(X)$.`,
    rubric: 'Normalise triangular area for k = 1/4, integrate piecewise for CDF, deduce median = E(X) = 2 by symmetry, and compute Var(X) = 2/3.',
    modelSolution: `The area under the triangular PDF is $\\frac{1}{2}(4)(2k) = 4k = 1 \\implies k = \\frac{1}{4}$ [B1].\nIntegrating piecewise: for $0 \\le x \\le 2$, $F(x) = \\int_0^x \\frac{t}{4}\\,dt = \\frac{x^2}{8}$ [M1];\nfor $2 < x \\le 4$, $F(x) = \\frac{1}{2} + \\int_2^x \\frac{4 - t}{4}\\,dt = 1 - \\frac{(4 - x)^2}{8}$, with $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 4$ [A1].\nBy symmetry of $f(x)$ about $x = 2$, both the median and $E(X)$ equal $2$ [B1].\nLetting $u = |X - 2|$, $\\operatorname{Var}(X) = E[(X - 2)^2] = 2\\int_0^2 u^2\\cdot\\frac{2 - u}{4}\\,du = \\frac{1}{2}\\left[\\frac{2u^3}{3} - \\frac{u^4}{4}\\right]_0^2$ [M1]\n$= \\frac{1}{2}\\left(\\frac{16}{3} - 4\\right) = \\frac{2}{3}$ [A1].`
  },
  {
    id: 'al-fm-3-2b', pillar: 'h2fm', moduleCode: '9649-3.2', courseName: '3.2 Continuous RVs, Uniform & Exp',
    marks: 5,
    question: `Two independent Exponential lifetimes $T_1 \\sim \\operatorname{Exp}(\\lambda_1)$ and $T_2 \\sim \\operatorname{Exp}(\\lambda_2)$ ($\\lambda_1, \\lambda_2 > 0$) run in parallel. Prove that $M = \\min(T_1, T_2)$ also follows an Exponential distribution with parameter $\\lambda_1 + \\lambda_2$, and find its exact median.`,
    rubric: 'Use survival function P(M > t) = P(T1 > t)P(T2 > t), differentiate CDF to identify Exp(lambda1 + lambda2), and solve F(m) = 1/2.',
    modelSolution: `For any $t \\ge 0$, $M > t \\iff T_1 > t \\text{ and } T_2 > t$ [M1].\nBy independence, $P(M > t) = P(T_1 > t)P(T_2 > t) = e^{-\\lambda_1 t}e^{-\\lambda_2 t} = e^{-(\\lambda_1 + \\lambda_2)t}$ [M1].\nHence the CDF is $F_M(t) = 1 - e^{-(\\lambda_1 + \\lambda_2)t}$ for $t \\ge 0$ (and $0$ for $t < 0$), whose derivative is $f_M(t) = (\\lambda_1 + \\lambda_2)e^{-(\\lambda_1 + \\lambda_2)t}$ for $t \\ge 0$, proving $M \\sim \\operatorname{Exp}(\\lambda_1 + \\lambda_2)$ [A1].\nFor the median $m$: $1 - e^{-(\\lambda_1 + \\lambda_2)m} = \\frac{1}{2} \\implies e^{-(\\lambda_1 + \\lambda_2)m} = \\frac{1}{2}$ [M1],\ngiving $m = \\frac{\\ln 2}{\\lambda_1 + \\lambda_2}$ [A1].`
  },
  {
    id: 'al-fm-3-3a', pillar: 'h2fm', moduleCode: '9649-3.3', courseName: '3.3 t-Tests, Chi-Square & CIs',
    marks: 5,
    question: `A random sample of $n = 10$ resistors from a Normal population gives $\\bar{x} = 102.4\\,\\Omega$ and unbiased sample standard deviation $s = 3.2\\,\\Omega$.\n(a) [3m] Construct a $95\\%$ confidence interval for the population mean $\\mu$, giving endpoints to $2$ decimal places.\n(b) [2m] Hence, without performing a separate hypothesis test, state and justify the conclusion of a $2$-tailed test of $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ at the $5\\%$ significance level.`,
    rubric: 'Identify t_{9, 0.025} = 2.2622, compute 95% CI (100.11, 104.69), and reject H0 since 100 lies outside the CI.',
    modelSolution: `(a) Since the population is Normal with unknown $\\sigma$ and $n = 10$, use the $t$-distribution with $\\nu = 9$ degrees of freedom: $t_{9, 0.025} = 2.2622$ [B1].\nThe $95\\%$ confidence interval is $102.4 \\pm 2.2622\\left(\\frac{3.2}{\\sqrt{10}}\\right) = 102.4 \\pm 2.289$ [M1]\n$= (100.11, 104.69)$ (2 d.p.) [A1].\n\n(b) Since the hypothesised value $\\mu_0 = 100$ lies outside the $95\\%$ confidence interval $(100.11, 104.69)$ [B1],\nwe reject $H_0$ at the $5\\%$ significance level: there is sufficient evidence that the population mean resistance differs from $100\\,\\Omega$ [A1].\n**ECF:** Follow through from your confidence interval in (a): award B1 ft and A1 ft for a conclusion consistent with whether $100$ lies inside or outside your interval.`
  },
  {
    id: 'al-fm-3-3b', pillar: 'h2fm', moduleCode: '9649-3.3', courseName: '3.3 t-Tests, Chi-Square & CIs',
    marks: 5,
    question: `A genetics experiment records $4$ phenotypes with observed counts $(52, 21, 19, 8)$ out of $N = 100$ against a theoretical Mendelian ratio $9 : 3 : 3 : 1$. Carry out an appropriate statistical test at the $5\\%$ significance level to assess whether the data are consistent with this ratio, checking all necessary validity conditions.`,
    rubric: 'State hypotheses, compute expected counts (all >= 5), calculate chi-squared statistic 1.084, compare with chi^2_{3,0.05} = 7.815, and conclude.',
    modelSolution: `Hypotheses: $H_0$: The phenotype counts follow the $9:3:3:1$ ratio versus $H_1$: They do not follow the $9:3:3:1$ ratio ($\\alpha = 0.05$) [B1].\nExpected counts out of $100$: $E = \\left(\\frac{9}{16}, \\frac{3}{16}, \\frac{3}{16}, \\frac{1}{16}\\right)\\times 100 = (56.25, 18.75, 18.75, 6.25)$; all $E_i \\ge 5$, so no class merging is required [B1].\nTest statistic: $\\chi^2_{\\text{calc}} = \\frac{(52 - 56.25)^2}{56.25} + \\frac{(21 - 18.75)^2}{18.75} + \\frac{(19 - 18.75)^2}{18.75} + \\frac{(8 - 6.25)^2}{6.25}$ [M1]\n$= 0.3211 + 0.2700 + 0.0033 + 0.4900 = 1.084$ (3 d.p.) [A1].\nWith $\\nu = 4 - 1 = 3$ degrees of freedom, $\\chi^2_{3, 0.05} = 7.815$. Since $1.084 < 7.815$, do not reject $H_0$: there is insufficient evidence at the $5\\%$ level to reject the $9:3:3:1$ ratio [A1].`
  },
  {
    id: 'al-fm-3-4a', pillar: 'h2fm', moduleCode: '9649-3.4', courseName: '3.4 Non-Parametric Tests',
    marks: 6,
    question: `Compare the **Paired $t$-test**, **Wilcoxon Matched-Pair Signed-Rank test**, and **Sign test** for testing a before-versus-after drug effect on $n = 10$ patients. State the exact distributional assumption each test requires and when each should be chosen.`,
    rubric: 'State normality + full magnitude efficiency for paired t-test, symmetry + rank magnitudes for Wilcoxon, and no symmetry assumption + signs only for Sign test.',
    modelSolution: `- **Paired $t$-test**: assumes the population of paired differences $D_i$ is normally distributed [B1]. It uses the exact numerical magnitudes of all differences, giving the highest sensitivity when normality holds [B1].\n- **Wilcoxon Matched-Pair Signed-Rank test**: assumes the population of paired differences $D_i$ is symmetric (not necessarily Normal) [B1]. It retains both signs and rank magnitudes, making fuller use of the data than the Sign test when normality fails but symmetry is plausible [B1].\n- **Sign test**: requires no normality or symmetry assumption on $D_i$ [B1]. It uses only the signs ($+/-$) of non-zero differences, so it is the valid choice when the distribution of differences is clearly skewed [B1].`
  },
  {
    id: 'al-fm-3-4b', pillar: 'h2fm', moduleCode: '9649-3.4', courseName: '3.4 Non-Parametric Tests',
    marks: 5,
    question: `Seven paired differences ($\\text{After} - \\text{Before}$) are $+5.1,\\; +1.2,\\; 0,\\; +8.4,\\; -0.7,\\; +3.6,\\; +6.0$. Assuming the underlying distribution of differences is symmetric but not necessarily Normal, choose and carry out the most suitable test at the $5\\%$ significance level for whether the median difference is positive (you may use the $1$-tailed $5\\%$ critical value of $2$ for effective sample size $n = 6$ when rank magnitudes are used).`,
    rubric: 'Choose Wilcoxon signed-rank test, state 1-tail hypotheses, discard 0 for n = 6, rank |d_i|, compute W_- = 1 <= 2, and reject H0.',
    modelSolution: `Choose the **Wilcoxon Matched-Pair Signed-Rank test** (uses symmetry and rank magnitudes). Let $m_D$ be the population median difference; test $H_0: m_D = 0$ against $H_1: m_D > 0$ (1-tailed, $\\alpha = 0.05$) [B1].\nDiscard the zero difference, leaving effective sample size $n = 6$ [B1].\nRank $|d_i|$ in ascending order: $0.7(1,-),\\; 1.2(2,+),\\; 3.6(3,+),\\; 5.1(4,+),\\; 6.0(5,+),\\; 8.4(6,+)$ [M1].\nThe sum of negative ranks is $W_- = 1$ (and $W_+ = 20$), giving test statistic $T = W_- = 1$ [A1].\nSince $T = 1 \\le 2$ (the $1$-tailed $5\\%$ critical value for $n = 6$), we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the median difference is positive [A1].`
  },

  // ==================== H3 MATH (9820) — 12 Olympiad / Proof Questions ====================
  {
    id: 'al-h3-1a', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole', marks: 8,
    question: 'Prove that among any $n + 1$ distinct integers chosen from $\\{1, 2, \\dots, 2n\\}$, there MUST exist two integers such that one divides the other.',
    rubric: 'Write every integer uniquely as $2^k \\cdot m$ where $m$ is odd ($m \\in \\{1, 3, \\dots, 2n-1\\}$) (3m); Only $n$ possible odd parts $m$ for $n+1$ numbers $\\implies$ by Pigeonhole, two share the same $m$: $2^a m$ and $2^b m$ (3m); Smaller power divides larger power (2m).',
    modelSolution: `Factor every positive integer uniquely as $2^k \\cdot m$ [M1], where $k \\ge 0$ is an integer [B1] and $m$ is odd [B1].\nIn $\\{1, 2, \\dots, 2n\\}$, every odd part $m$ lies in $\\{1, 3, \\dots, 2n-1\\}$ [M1], so there are only $n$ possible odd parts (pigeonholes) [B1].\nBy the Pigeonhole Principle, among any $n+1$ distinct integers chosen, at least two must share the same odd part $m$ [M1]: write them as $2^a m$ and $2^b m$ with $a < b$ [A1].\nThen $2^b m = 2^{b-a}(2^a m)$, so $2^a m \\mid 2^b m$ [A1].`
  },
  {
    id: 'al-h3-1b', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole', marks: 8,
    question: 'Evaluate the exact integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{2027} x}{\\sin^{2027} x + \\cos^{2027} x}\\,dx$, and generalize your result to $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx$ (assuming the denominator is non-zero on $[a, b]$).',
    rubric: 'Substitute $u = \\pi/2 - x$ to get $I = \\int_0^{\\pi/2} \\frac{\\cos^{2027}u}{\\cos^{2027}u + \\sin^{2027}u}du$ (3m); Add both: $2I = \\int_0^{\\pi/2} 1\\,dx = \\pi/2 \\implies I = \\pi/4$ (3m); Generalization $= \\frac{b - a}{2}$ (2m).',
    modelSolution: `Substitute $u = \\frac{\\pi}{2} - x$ so $du = -dx$ and limits swap from $0, \\frac{\\pi}{2}$ to $\\frac{\\pi}{2}, 0$ [M1].\nUsing $\\sin(\\frac{\\pi}{2}-u) = \\cos u$ and $\\cos(\\frac{\\pi}{2}-u) = \\sin u$ [B1] gives $I = \\int_0^{\\pi/2} \\frac{\\cos^{2027}u}{\\cos^{2027}u + \\sin^{2027}u}\\,du$ [A1].\nAdding the two forms of $I$ gives $2I = \\int_0^{\\pi/2} \\frac{\\sin^{2027}x + \\cos^{2027}x}{\\sin^{2027}x + \\cos^{2027}x}\\,dx = \\int_0^{\\pi/2} 1\\,dx$ [M1], so $2I = \\frac{\\pi}{2}$ [A1] and $I = \\frac{\\pi}{4}$ [A1].\nIn general, substituting $u = a + b - x$ into $J = \\int_a^b \\frac{f(x)}{f(x)+f(a+b-x)}\\,dx$ gives $2J = \\int_a^b 1\\,dx = b - a$ [M1], hence $J = \\frac{b - a}{2}$ [A1].`
  },
  {
    id: 'al-h3-1c', pillar: 'h3math', moduleCode: '9820-1', courseName: 'Statements, Proofs & Pigeonhole', marks: 8,
    question: 'Give a purely combinatorial proof of the identity $\\sum_{k=0}^n k\\binom{n}{k} = n 2^{n-1}$ without using calculus or algebraic manipulation.',
    rubric: 'Count pairs (committee, chairperson) from $n$ people (2m); Method 1: pick size-$k$ committee $\\binom{n}{k}$ then chair in $k$ ways $\\implies \\sum k\\binom{n}{k}$ (3m); Method 2: pick chair first in $n$ ways, then any subset of remaining $n-1$ people in $2^{n-1}$ ways $\\implies n 2^{n-1}$ (3m).',
    modelSolution: `Count the number of ways to form a non-empty committee with one designated chairperson from a pool of $n$ distinct people [B1], noting the $k = 0$ term contributes $0$ [B1].\n- **Way 1**: First choose a committee of size $k$ ($1 \\le k \\le n$) in $\\binom{n}{k}$ ways [M1], then select $1$ of its $k$ members as chairperson in $k$ ways [M1]; summing over all $k$ gives $\\sum_{k=0}^n k\\binom{n}{k}$ [A1].\n- **Way 2**: First choose the chairperson from all $n$ people in $n$ ways [M1], then independently include or exclude each of the remaining $n-1$ people in $2^{n-1}$ ways [M1], giving $n 2^{n-1}$ total configurations; since both ways count the exact same set, $\\sum_{k=0}^n k\\binom{n}{k} = n 2^{n-1}$ [A1].`
  },
  {
    id: 'al-h3-2a', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits', marks: 8,
    question: 'Prove that there are NO integers $x, y$ satisfying $x^2 - 3y^2 = 2027$.',
    rubric: 'Reduce modulo 3: $2027 \\equiv 2 \\pmod 3$ (3m); Check all residues $x \\equiv 0, 1, 2 \\pmod 3 \\implies x^2 \\equiv 0, 1 \\pmod 3$ (3m); $x^2 - 3y^2 \\equiv x^2 \\not\\equiv 2 \\pmod 3$, contradiction (2m).',
    modelSolution: `Suppose for contradiction that integers $x, y$ satisfy $x^2 - 3y^2 = 2027$ [B1].\nReducing both sides modulo $3$, since $3y^2 \\equiv 0 \\pmod 3$, the LHS satisfies $x^2 - 3y^2 \\equiv x^2 \\pmod 3$ [M1].\nCheck all possible residues of $x \\pmod 3$: $x \\equiv 0 \\implies x^2 \\equiv 0$ [B1], $x \\equiv 1 \\implies x^2 \\equiv 1$ [B1], and $x \\equiv 2 \\implies x^2 \\equiv 4 \\equiv 1 \\pmod 3$ [B1].\nThus $x^2 \\equiv 0 \\text{ or } 1 \\pmod 3$ only [A1].\nOn the RHS, $2027 = 3(675) + 2 \\equiv 2 \\pmod 3$ [M1].\nThis contradicts $x^2 \\not\\equiv 2 \\pmod 3$, so no integer solutions $(x, y)$ exist [A1].`
  },
  {
    id: 'al-h3-2b', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits', marks: 8,
    question: 'Prove that the only integer solution to $x^3 + 2y^3 + 4z^3 = 0$ is $(0, 0, 0)$.',
    rubric: 'Assume nontrivial solution minimizing $|x|+|y|+|z|$ (2m); Mod 2: $x=2x_1 \\implies y=2y_1 \\implies z=2z_1$ (4m); $(x_1, y_1, z_1)$ is a strictly smaller nonzero solution — contradiction by Infinite Descent (2m).',
    modelSolution: `Clearly $(0, 0, 0)$ is a solution [B1]. Suppose for contradiction that a nonzero integer solution exists; by the Well-Ordering Principle, choose $(x, y, z) \\neq (0, 0, 0)$ minimizing $S = |x| + |y| + |z| > 0$ [M1].\nModulo $2$, $x^3 = -2y^3 - 4z^3$ is even, so $x$ is even: write $x = 2x_1$ [M1].\nSubstituting and dividing by $2$ gives $4x_1^3 + y^3 + 2z^3 = 0$ [A1], so $y^3$ is even and $y = 2y_1$ [M1].\nDividing by $2$ again gives $2x_1^3 + 4y_1^3 + z^3 = 0$ [A1], so $z^3$ is even and $z = 2z_1$, leaving $x_1^3 + 2y_1^3 + 4z_1^3 = 0$ [M1].\nThen $(x_1, y_1, z_1)$ is a nonzero solution with $|x_1| + |y_1| + |z_1| = \\frac{1}{2}S < S$, contradicting minimality (Infinite Descent); hence $(0, 0, 0)$ is the unique integer solution [A1].`
  },
  {
    id: 'al-h3-2c', pillar: 'h3math', moduleCode: '9820-2', courseName: 'Heuristics, Number Theory & Limits', marks: 8,
    question: 'Prove from first principles (without using Stirling’s formula or power series) that $\\lim_{n\\to\\infty} \\frac{2^n}{n!} = 0$.',
    rubric: 'For $n \\ge 4$, write $\\frac{2^n}{n!} = \\frac{2}{1}\\frac{2}{2}\\frac{2}{3}\\cdot\\frac{2}{4}\\cdots\\frac{2}{n}$ (3m); Bound each factor from $k=4$ onward by $\\frac{1}{2}$: $0 < \\frac{2^n}{n!} \\le \\frac{4}{3}(\\frac{1}{2})^{n-3}$ (3m); Squeeze Theorem $\\to 0$ (2m).',
    modelSolution: `Note that $\\frac{2^n}{n!} > 0$ for all positive integers $n$ [B1].\nFor $n \\ge 4$, expand $\\frac{2^n}{n!} = \\left(\\frac{2}{1}\\cdot\\frac{2}{2}\\cdot\\frac{2}{3}\\right)\\cdot\\frac{2}{4}\\cdot\\frac{2}{5}\\cdots\\frac{2}{n}$ [M1], where the leading product equals $\\frac{8}{6} = \\frac{4}{3}$ [A1].\nFor every integer $k \\ge 4$, $\\frac{2}{k} \\le \\frac{2}{4} = \\frac{1}{2}$ [M1].\nSince there are $n - 3$ such factors from $k = 4$ to $n$ [B1], we obtain $0 < \\frac{2^n}{n!} \\le \\frac{4}{3}\\left(\\frac{1}{2}\\right)^{n-3}$ [A1].\nSince $0 < \\frac{1}{2} < 1$, $\\lim_{n\\to\\infty} \\frac{4}{3}\\left(\\frac{1}{2}\\right)^{n-3} = 0$ [M1].\nBy the Squeeze Theorem, $\\lim_{n\\to\\infty} \\frac{2^n}{n!} = 0$ [A1].`
  },
  {
    id: 'al-h3-3a', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction', marks: 8,
    question: 'For positive real numbers $a, b, c$, prove Nesbitt’s Inequality: $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and state when equality holds.',
    rubric: 'Apply Cauchy-Schwarz (Engel form) directly: $\\sum \\frac{a^2}{a(b+c)} \\ge \\frac{(a+b+c)^2}{2(ab+bc+ca)}$ (4m); Use $(a+b+c)^2 \\ge 3(ab+bc+ca)$ to get $\\ge 3/2$ (3m); Equality iff $a = b = c$ (1m).',
    modelSolution: `Rewrite the LHS as $\\frac{a^2}{a(b+c)} + \\frac{b^2}{b(c+a)} + \\frac{c^2}{c(a+b)}$ with all denominators strictly positive [M1].\nBy Cauchy-Schwarz (Engel form) applied to $\\left(\\frac{a}{\\sqrt{a(b+c)}}, \\dots\\right)$ and $\\left(\\sqrt{a(b+c)}, \\dots\\right)$ [M1]:\n$$\\frac{a^2}{a(b+c)} + \\frac{b^2}{b(c+a)} + \\frac{c^2}{c(a+b)} \\ge \\frac{(a + b + c)^2}{a(b+c) + b(c+a) + c(a+b)}$$ [A1]\nSimplifying the denominator gives $2(ab + bc + ca)$ [B1].\nNow $(a - b)^2 + (b - c)^2 + (c - a)^2 \\ge 0$ [M1] expands to $2(a^2 + b^2 + c^2 - ab - bc - ca) \\ge 0$, so $(a + b + c)^2 \\ge 3(ab + bc + ca)$ [A1].\nDividing by $2(ab + bc + ca) > 0$ yields $\\frac{(a + b + c)^2}{2(ab + bc + ca)} \\ge \\frac{3}{2}$ [A1], with equality if and only if $a = b = c$ [B1].`
  },
  {
    id: 'al-h3-3b', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction', marks: 8,
    question: 'Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ ($n \\ge 0$). Derive $I_n = \\frac{n - 1}{n} I_{n - 2}$ for $n \\ge 2$, and use it to compute $I_6$ and $I_7$.',
    rubric: 'Parts: $u = \\sin^{n-1}x, dv = \\sin x\\,dx$ (3m); Replace $\\cos^2 x = 1 - \\sin^2 x$ to get $I_n = \\frac{n-1}{n}I_{n-2}$ (2m); Base cases and exact $I_6 = \\frac{5\\pi}{32}$, $I_7 = \\frac{16}{35}$ (3m).',
    modelSolution: `For $n \\ge 2$, integrate by parts with $u = \\sin^{n-1}x$ and $\\frac{dv}{dx} = \\sin x$ [M1]:\n$$I_n = \\left[-\\sin^{n-1}x\\cos x\\right]_0^{\\pi/2} + (n - 1)\\int_0^{\\pi/2} \\sin^{n-2}x\\cos^2 x\\,dx$$ [A1]\nThe boundary term vanishes at both $x = 0$ (since $n - 1 \\ge 1$) and $x = \\frac{\\pi}{2}$ [B1].\nReplacing $\\cos^2 x = 1 - \\sin^2 x$ gives $I_n = (n - 1)(I_{n-2} - I_n)$ [M1], so $nI_n = (n - 1)I_{n-2}$ and $I_n = \\frac{n - 1}{n}I_{n-2}$ [A1].\nBase values: $I_0 = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$ and $I_1 = \\int_0^{\\pi/2} \\sin x\\,dx = 1$ [B1].\nHence $I_6 = \\frac{5}{6}\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{5\\pi}{32}$ [A1] and $I_7 = \\frac{6}{7}\\cdot\\frac{4}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{16}{35}$ [A1].`
  },
  {
    id: 'al-h3-3c', pillar: 'h3math', moduleCode: '9820-3', courseName: 'Inequalities, Series & Reduction', marks: 8,
    question: 'Prove that $\\sum_{r=1}^n \\frac{1}{r(r+1)(r+2)} = \\frac{1}{4} - \\frac{1}{2(n+1)(n+2)}$ and deduce the exact sum to infinity.',
    rubric: 'Decompose $\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left(\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right)$ (3m); Telescope sum cleanly to $\\frac{1}{4} - \\frac{1}{2(n+1)(n+2)}$ (3m); Limit as $n\\to\\infty$ is $1/4$ (2m).',
    modelSolution: `Compute the difference $\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)} = \\frac{(r+2) - r}{r(r+1)(r+2)} = \\frac{2}{r(r+1)(r+2)}$ [M1], giving the identity $\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left(\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right)$ [A1].\nSumming from $r = 1$ to $n$ and writing out initial and final terms [M1]:\n$$\\frac{1}{2}\\left[\\left(\\frac{1}{1\\cdot 2} - \\frac{1}{2\\cdot 3}\\right) + \\left(\\frac{1}{2\\cdot 3} - \\frac{1}{3\\cdot 4}\\right) + \\dots + \\left(\\frac{1}{n(n+1)} - \\frac{1}{(n+1)(n+2)}\\right)\\right]$$ [M1]\nAll intermediate terms cancel by telescoping, leaving $\\frac{1}{2}\\left(\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right)$ [A1] $= \\frac{1}{4} - \\frac{1}{2(n+1)(n+2)}$ [A1].\nAs $n \\to \\infty$, $\\frac{1}{2(n+1)(n+2)} \\to 0$ [M1], so the sum to infinity is $\\frac{1}{4}$ [A1].`
  },
  {
    id: 'al-h3-4a', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation', marks: 8,
    question: 'Find the exact number of integer solutions to $x_1 + x_2 + x_3 = 15$ satisfying $1 \\le x_1 \\le 6$, $1 \\le x_2 \\le 6$, and $1 \\le x_3 \\le 6$.',
    rubric: 'Shift $y_i = x_i - 1 \\ge 0$: $y_1 + y_2 + y_3 = 12$ with $y_i \\le 5$ (2m); Total without upper bound $= \\binom{14}{2} = 91$; subtract 1-violation $3\\binom{8}{2} = 84$; add 2-violation $3\\binom{2}{2} = 3$ (4m); Answer $= 10$ (2m).',
    modelSolution: `Substitute $y_i = x_i - 1$ for $i = 1, 2, 3$ [M1], transforming the problem to $y_1 + y_2 + y_3 = 12$ with integers $0 \\le y_i \\le 5$ [A1].\nBy Stars and Bars, total non-negative solutions without upper bounds is $\\binom{12 + 3 - 1}{2} = \\binom{14}{2} = 91$ [M1].\nLet $A_i$ be the event $y_i \\ge 6$; setting $y_i' = y_i - 6 \\ge 0$ gives $|A_i| = \\binom{6 + 2}{2} = \\binom{8}{2} = 28$ [M1], so $\\sum |A_i| = 3(28) = 84$ [A1].\nFor two violations ($y_i, y_j \\ge 6$), $|A_i \\cap A_j| = \\binom{0 + 2}{2} = 1$, giving $\\sum |A_i \\cap A_j| = 3(1) = 3$ [M1], while $|A_1 \\cap A_2 \\cap A_3| = 0$ since $6 + 6 + 6 = 18 > 12$ [B1].\nBy the Principle of Inclusion-Exclusion, the exact count is $91 - 84 + 3 - 0 = 10$ [A1].`
  },
  {
    id: 'al-h3-4b', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation', marks: 8,
    question: 'How many 6-digit strictly increasing numbers (using digits $1$ to $9$, e.g. $124579$) exist, and how many 6-digit **non-decreasing** numbers (e.g. $112449$) exist? Justify both counts rigorously.',
    rubric: 'Strictly increasing: bijection with 6-element subsets of $\\{1..9\\} \\implies \\binom{9}{6} = 84$ (4m); Non-decreasing: Stars & Bars choosing 6 digits with repetition from 9 types $\\implies \\binom{14}{6} = 3003$ (4m).',
    modelSolution: `- **Strictly increasing**: Every $6$-element subset of $\\{1, 2, \\dots, 9\\}$ can be arranged in strictly increasing order in exactly one way [M1], and conversely every strictly increasing $6$-digit number uniquely determines a $6$-element subset [B1].\nThus this is a bijection, giving $\\binom{9}{6}$ [M1] $= 84$ numbers [A1].\n- **Non-decreasing**: A non-decreasing $6$-digit number is uniquely determined by the multiplicity $c_d \\ge 0$ of each digit $d \\in \\{1, \\dots, 9\\}$ [M1], yielding a bijection with non-negative integer solutions to $c_1 + c_2 + \\dots + c_9 = 6$ [B1].\nBy Stars and Bars, the count is $\\binom{6 + 9 - 1}{9 - 1} = \\binom{14}{8}$ [M1] $= 3003$ numbers [A1].`
  },
  {
    id: 'al-h3-4c', pillar: 'h3math', moduleCode: '9820-4', courseName: 'Bijection, PIE & Investigation', marks: 8,
    question: 'A student proves "All horses have the same colour" by induction: Base $n=1$ is true. Assuming any $k$ horses share one colour, given $k+1$ horses $\\{H_1, \\dots, H_{k+1}\\}$, the first $k$ share a colour and the last $k$ share a colour; since both groups overlap, all $k+1$ share one colour. Pinpoint the EXACT logical flaw!',
    rubric: 'Identify failure at the transition $k = 1 \\to k + 1 = 2$ (4m); Explain that for $k+1 = 2$, the two subsets $\\{H_1\\}$ and $\\{H_2\\}$ have EMPTY overlap ($\\{H_1\\} \\cap \\{H_2\\} = \\emptyset$), so the inductive step requires $k \\ge 2$ (4m).',
    modelSolution: `The base case $n = 1$ is genuinely true [B1], and the inductive step $P(k) \\implies P(k+1)$ is valid for all $k \\ge 2$ [B1].\nHowever, the inductive step relies on the overlap $\\{H_1, \\dots, H_k\\} \\cap \\{H_2, \\dots, H_{k+1}\\} = \\{H_2, \\dots, H_k\\}$ being non-empty [M1], which requires $k - 1 \\ge 1$, i.e. $k \\ge 2$ [A1].\nThe exact failure occurs at the transition $k = 1 \\to k + 1 = 2$ [B1]: for $2$ horses $\\{H_1, H_2\\}$, the first subset is $\\{H_1\\}$ and the last subset is $\\{H_2\\}$ [M1].\nTheir intersection is $\\{H_1\\} \\cap \\{H_2\\} = \\emptyset$ (empty) [A1], so no common horse links the colour of $H_1$ to $H_2$, breaking the induction chain at $n = 2$ [A1].`
  }
];
