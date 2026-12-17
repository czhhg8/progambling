// 33 Tiered Practice Questions for Singapore GCE A-Level H2 Mathematics (Syllabus 9758)
// 11 topics × 3 tiers: technical (3–4m), intermediate (6–7m), prelim (9–10m).
// Strictly 2027 SEAB 9758 compliant with atomic [B1]/[M1]/[A1] mark tags and explicit ECF rules.

export const TIERED_PRACTICE_H2 = [
  // =========================================================================
  // 1. 9758-1: Functions, Graphs & Inequalities
  // =========================================================================
  {
    id: 'tp-9758-1-tech',
    pillar: 'h2math',
    moduleCode: '9758-1',
    courseName: 'Functions, Graphs & Inequalities',
    tier: 'technical',
    marks: 4,
    question: `(a) [3m] Without using a calculator, solve the inequality $\\frac{18}{x + 1} \\ge 8 - x$.\n(b) [1m] Hence solve the inequality $\\frac{18}{e^y + 1} \\ge 8 - e^y$, giving your answer in exact form.`,
    rubric: 'Combine rational inequality over a common denominator, sign-test critical values, and deduce the exponential inequality with positivity domain check.',
    modelSolution: `(a) Bring all terms to one side: $\\frac{18 - (8 - x)(x + 1)}{x + 1} \\ge 0 \\iff \\frac{x^2 - 7x + 10}{x + 1} \\ge 0$ [M1].\nFactorising the numerator gives $\\frac{(x - 2)(x - 5)}{x + 1} \\ge 0$, with critical values $x = -1, 2, 5$ ($x \\neq -1$) [M1].\nSign-testing the intervals gives $-1 < x \\le 2$ or $x \\ge 5$ [A1].\n\n(b) Replacing $x$ by $e^y$ (noting $e^y > 0 > -1$ for all $y \\in \\mathbb{R}$) gives $0 < e^y \\le 2$ or $e^y \\ge 5$, hence $y \\le \\ln 2$ or $y \\ge \\ln 5$ [A1].\n**ECF:** Follow through from your solution set in (a): award A1 ft for substituting $x = e^y$, enforcing $e^y > 0$, and taking natural logarithms accurately.`
  },
  {
    id: 'tp-9758-1-mid',
    pillar: 'h2math',
    moduleCode: '9758-1',
    courseName: 'Functions, Graphs & Inequalities',
    tier: 'intermediate',
    marks: 7,
    question: `Functions $f$ and $g$ are defined by\n$$f(x) = 3 + \\frac{4}{x - 1} \\quad (x \\in \\mathbb{R},\\; x > 1), \\qquad g(x) = (x - 5)^2 + 2 \\quad (x \\in \\mathbb{R}).$$\n(a) [3m] Explain why $f^{-1}$ exists, find $f^{-1}(x)$ in exact form, and state its domain.\n(b) [2m] Explain why the composite function $gf$ exists, and find the exact range of $gf$.\n(c) [2m] Solve the equation $f(x) = f^{-1}(x)$, giving your answer in exact form.`,
    rubric: 'Justify one-to-one property, invert rational function with domain, verify composite existence and range, and solve f(x) = f^-1(x) over the shared domain.',
    modelSolution: `(a) For $x > 1$, $f$ is strictly decreasing so any horizontal line $y = c$ intersects $y = f(x)$ at most once; thus $f$ is one-to-one and $f^{-1}$ exists [B1].\nLet $y = 3 + \\frac{4}{x - 1} \\implies y - 3 = \\frac{4}{x - 1} \\implies x = 1 + \\frac{4}{y - 3}$ [M1].\nHence $f^{-1}(x) = 1 + \\frac{4}{x - 3}$ with domain $D_{f^{-1}} = R_f = (3, \\infty)$ [A1].\n\n(b) Since $R_f = (3, \\infty) \\subseteq \\mathbb{R} = D_g$, the composite function $gf$ exists [B1].\nAs $u = f(x)$ varies over $(3, \\infty)$, $g(u) = (u - 5)^2 + 2$ attains its minimum value $2$ at $u = 5 \\in (3, \\infty)$ and increases without bound; hence $R_{gf} = [2, \\infty)$ [A1].\n**ECF:** Follow through from your $R_f$ in (a): award B1 ft for confirming $R_f \\subseteq \\mathbb{R}$ and A1 ft for finding the exact image of your $R_f$ under $g$.\n\n(c) Both $f(x)$ and $f^{-1}(x)$ are defined for $x > 3$. Solving $3 + \\frac{4}{x - 1} = 1 + \\frac{4}{x - 3}$ directly gives $2 = \\frac{4}{x - 3} - \\frac{4}{x - 1} = \\frac{8}{(x - 3)(x - 1)} \\implies (x - 3)(x - 1) = 4 \\implies x^2 - 4x - 1 = 0$ [M1].\nThus $x = 2 \\pm \\sqrt{5}$; rejecting $2 - \\sqrt{5} < 3$ leaves the unique solution $x = 2 + \\sqrt{5}$ [A1].\n**ECF:** Follow through from your $f^{-1}(x)$ and $D_{f^{-1}}$ in (a): award M1 ft for equating $f(x) = f^{-1}(x)$ and clearing denominators, and A1 ft for selecting all roots lying in $D_f \\cap D_{f^{-1}}$.`
  },
  {
    id: 'tp-9758-1-prelim',
    pillar: 'h2math',
    moduleCode: '9758-1',
    courseName: 'Functions, Graphs & Inequalities',
    tier: 'prelim',
    marks: 10,
    question: `A curve $C$ has equation $y = \\frac{x^2 + ax + 5}{x - 2}$, where $a$ is a real constant ($a \\neq -\\frac{9}{2}$).\n(a) [2m] Express $y$ in the form $x + p + \\frac{q}{x - 2}$, where $p$ and $q$ are in terms of $a$, and state the equations of the asymptotes of $C$.\n(b) [3m] Find the exact range of values of $a$ for which $C$ has two distinct stationary points, and state their $x$-coordinates in terms of $a$.\n(c) [2m] Taking $a = 0$, the curve $C$ undergoes a scaling parallel to the $x$-axis by factor $\\frac{1}{2}$, followed by a translation of $3$ units in the negative $y$-direction. Find the equations of the asymptotes of the transformed curve.\n(d) [3m] Still taking $a = 0$, determine the exact set of values of $m$ for which the line $y = mx + 2$ intersects $C$ at two distinct points.`,
    rubric: 'Perform algebraic division for oblique asymptote, analyse parametric stationary points, transform asymptotes, and solve line-curve discriminant inequality.',
    modelSolution: `(a) Dividing $x^2 + ax + 5$ by $x - 2$ gives $y = x + (a + 2) + \\frac{2a + 9}{x - 2}$ [M1].\nThe asymptotes of $C$ are the vertical line $x = 2$ and the oblique line $y = x + a + 2$ [A1].\n\n(b) Differentiating: $\\frac{dy}{dx} = 1 - \\frac{2a + 9}{(x - 2)^2}$ [M1].\nSetting $\\frac{dy}{dx} = 0$ gives $(x - 2)^2 = 2a + 9$. For two distinct real stationary points, we require $2a + 9 > 0 \\iff a > -\\frac{9}{2}$ [A1].\nThe $x$-coordinates of the stationary points are $x = 2 - \\sqrt{2a + 9}$ and $x = 2 + \\sqrt{2a + 9}$ [A1].\n**ECF:** Follow through from your $q$ in (a): award M1 ft for $\\frac{dy}{dx} = 1 - \\frac{q}{(x - 2)^2}$, A1 ft for $q > 0$, and A1 ft for $x = 2 \\pm \\sqrt{q}$.\n\n(c) When $a = 0$, the asymptotes of $C$ are $x = 2$ and $y = x + 2$.\nScaling parallel to the $x$-axis by factor $\\frac{1}{2}$ replaces $x$ by $2x$, transforming the asymptotes to $2x = 2 \\iff x = 1$ and $y = 2x + 2$ [M1].\nTranslating by $3$ units in the negative $y$-direction replaces $y$ by $y + 3$, giving the final asymptotes $x = 1$ and $y = 2x - 1$ [A1].\n**ECF:** Follow through from your asymptotes in (a) evaluated at $a = 0$: award M1 ft for replacing $x$ by $2x$ and A1 ft for shifting $y$ down by $3$.\n\n(d) Setting $\\frac{x^2 + 5}{x - 2} = mx + 2$ gives $x^2 + 5 = mx^2 + (2 - 2m)x - 4 \\iff (1 - m)x^2 + 2(m - 1)x + 9 = 0$ [M1].\nNote $x = 2$ is never a root (as $4 + 5 = 9 \\neq 0$), and when $m = 1$ the equation reduces to $9 = 0$ (no solutions). For $m \\neq 1$, two distinct real roots require $\\Delta = 4(m - 1)^2 - 36(1 - m) > 0 \\iff 4(m - 1)(m + 8) > 0$ [M1].\nHence $m < -8$ or $m > 1$ [A1].\n**ECF:** Independent of (a)–(c); no ECF needed.`
  },

  // =========================================================================
  // 2. 9758-2: Sequences & Series
  // =========================================================================
  {
    id: 'tp-9758-2-tech',
    pillar: 'h2math',
    moduleCode: '9758-2',
    courseName: 'Sequences & Series',
    tier: 'technical',
    marks: 4,
    question: `(a) [2m] Evaluate the infinite series $\\sum_{r=2}^{\\infty} \\frac{3^{r-1}}{5^r}$ in exact form.\n(b) [2m] Find the least integer $N \\ge 2$ such that $\\sum_{r=2}^{N} \\frac{3^{r-1}}{5^r}$ differs from the sum to infinity in (a) by less than $10^{-4}$.`,
    rubric: 'Identify first term and common ratio of convergent GP from sigma notation, compute sum to infinity, and solve logarithmic tail bound.',
    modelSolution: `(a) The series is a geometric progression with first term ($r = 2$) $a = \\frac{3}{25}$ and common ratio $R = \\frac{3}{5}$ (since $|R| < 1$, it converges) [M1].\nThus $\\sum_{r=2}^{\\infty} \\frac{3^{r-1}}{5^r} = \\frac{3/25}{1 - 3/5} = \\frac{3/25}{2/5} = \\frac{3}{10}$ [A1].\n\n(b) The difference is the tail $\\sum_{r=N+1}^{\\infty} \\frac{3^{r-1}}{5^r} = \\frac{3^N / 5^{N+1}}{1 - 3/5} = \\frac{1}{2}\\left(\\frac{3}{5}\\right)^N < 10^{-4} \\iff (0.6)^N < 2 \\times 10^{-4}$ [M1].\nTaking logarithms (reversing the inequality since $\\ln 0.6 < 0$): $N > \\frac{\\ln(0.0002)}{\\ln(0.6)} = 16.673$, so the least integer is $N = 17$ [A1].\n**ECF:** Follow through from your $a$ and $R \\in (0, 1)$ in (a): award M1 ft for setting $S_\\infty R^{N-1} < 10^{-4}$ and A1 ft for taking logs and rounding up to the least integer.`
  },
  {
    id: 'tp-9758-2-mid',
    pillar: 'h2math',
    moduleCode: '9758-2',
    courseName: 'Sequences & Series',
    tier: 'intermediate',
    marks: 6,
    question: `The sum of the first $n$ terms of a sequence $u_1, u_2, u_3, \\dots$ is given by $S_n = 3(2^n) + k$ for all positive integers $n$, where $k$ is a real constant.\n(a) [3m] Find $u_n$ for $n \\ge 2$ in terms of $n$, and determine whether your formula holds for $n = 1$, stating the exact value of $k$ for which the sequence is a geometric progression.\n(b) [3m] Taking this value of $k$, evaluate $\\sum_{r=1}^{2n} (-1)^r u_r$ in simplified form in terms of $n$.`,
    rubric: 'Derive u_n = S_n - S_{n-1} for n >= 2, check boundary condition at n = 1, and sum an alternating geometric series of 2n terms.',
    modelSolution: `(a) For $n \\ge 2$, $u_n = S_n - S_{n-1} = [3(2^n) + k] - [3(2^{n-1}) + k] = 3(2^{n-1})(2 - 1) = 3(2^{n-1})$ [M1].\nSince $u_1 = S_1 = 6 + k$ whereas the formula at $n = 1$ gives $3(2^0) = 3$, the formula holds for $n = 1$ if and only if $6 + k = 3 \\iff k = -3$ [M1].\nFor $n \\ge 2$, $\\frac{u_{n+1}}{u_n} = 2$ (constant), so the entire sequence is a geometric progression if and only if $\\frac{u_2}{u_1} = 2 \\iff \\frac{6}{6 + k} = 2 \\iff k = -3$ [A1].\n\n(b) With $k = -3$, $u_r = 3(2^{r-1})$ for all $r \\ge 1$, so $(-1)^r u_r = 3(-1)^r 2^{r-1}$ forms a GP with first term $-3$ ($r = 1$), common ratio $-2$, and $2n$ terms [M1].\nSumming: $\\sum_{r=1}^{2n} (-1)^r u_r = \\frac{-3\\left[(-2)^{2n} - 1\\right]}{-2 - 1}$ [M1]\n$= \\frac{-3(4^n - 1)}{-3} = 4^n - 1$ [A1].\n**ECF:** Follow through from your $u_n = A \\cdot R^{n-1}$ in (a): award M1 ft for identifying the alternating GP with first term $-A$ and ratio $-R$, M1 ft for applying the $2n$-term GP sum formula, and A1 ft for simplifying cleanly.`
  },
  {
    id: 'tp-9758-2-prelim',
    pillar: 'h2math',
    moduleCode: '9758-2',
    courseName: 'Sequences & Series',
    tier: 'prelim',
    marks: 9,
    question: `An engineer opens two savings accounts on 1 January 2027.\n- Account A receives an initial deposit of $1000$ dollars on 1 January 2027, and on the 1st of each subsequent month the deposit increases by a fixed amount $d$ dollars. Account A earns no interest.\n- Account B receives a fixed deposit of $P$ dollars on the 1st of each month starting 1 January 2027, earning compound interest at $0.5\\%$ per month, credited at the end of each month.\n(a) [2m] Express the total amount in Account A immediately after the $n$th deposit in terms of $n$ and $d$.\n(b) [3m] Show that the total amount in Account B immediately after the $n$th deposit (before interest for the $n$th month is credited) is $200P(1.005^n - 1)$ dollars.\n(c) [2m] Given that $P = 1200$ and both accounts hold the exact same total immediately after the $24$th deposit, find the value of $d$ correct to 2 decimal places.\n(d) [2m] Taking $P = 1200$ and $d = 23.62$, determine which account holds a greater total immediately after the $48$th deposit, and find the difference to the nearest dollar.`,
    rubric: 'Model linear deposits as an AP, compound deposits as a GP, equate 24-month totals to find d, and compare 48-month totals.',
    modelSolution: `(a) The monthly deposits into Account A form an AP with first term $1000$ and common difference $d$ [M1].\nImmediately after the $n$th deposit, the total is $A_n = \\frac{n}{2}[2000 + (n - 1)d]$ dollars [A1].\n\n(b) Immediately after the $n$th deposit, the $1$st deposit has earned $(n - 1)$ months of interest ($P(1.005)^{n-1}$), the $2$nd deposit has earned $(n - 2)$ months ($P(1.005)^{n-2}$), ..., and the $n$th deposit has earned $0$ months ($P$) [M1].\nThus $B_n = P(1 + 1.005 + 1.005^2 + \\dots + 1.005^{n-1}) = P\\cdot\\frac{1.005^n - 1}{1.005 - 1}$ [M1]\n$= 200P(1.005^n - 1)$ dollars [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) For $P = 1200$ and $n = 24$: $B_{24} = 240\\,000(1.005^{24} - 1) = 30\\,518.3463$ dollars [M1].\nSetting $A_{24} = 12(2000 + 23d) = 30\\,518.3463$ gives $2000 + 23d = 2543.1955 \\implies d = 23.62$ (2 d.p.) [A1].\n**ECF:** Uses the given expression in (b) and your $A_n$ from (a): award M1 for evaluating $B_{24}$ and setting $A_{24} = B_{24}$, and A1 ft for solving accurately for $d$ to 2 d.p.\n\n(d) At $n = 48$ with $P = 1200$ and $d = 23.62$: $A_{48} = 24(2000 + 47 \\times 23.62) = 74\\,643.36$ dollars and $B_{48} = 240\\,000(1.005^{48} - 1) = 64\\,917.40$ dollars [M1].\nHence Account A holds the greater total, by $74\\,643.36 - 64\\,917.40 = 9726$ dollars (nearest dollar) [A1].\n**ECF:** Independent of (c) since $d = 23.62$ is given here; if your $A_n$ in (a) differed, award M1 ft for evaluating your $A_{48}$ and $B_{48}$, and A1 ft for identifying the larger account and the difference to the nearest dollar.`
  },

  // =========================================================================
  // 3. 9758-3: 3D Vectors & Geometry
  // =========================================================================
  {
    id: 'tp-9758-3-tech',
    pillar: 'h2math',
    moduleCode: '9758-3',
    courseName: '3D Vectors & Geometry',
    tier: 'technical',
    marks: 4,
    question: `The line $l$ has vector equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$, where $\\lambda \\in \\mathbb{R}$, and the point $P$ has coordinates $(4, 2, -1)$.\n(a) [3m] Find the coordinates of the foot of the perpendicular $F$ from $P$ to $l$.\n(b) [1m] Hence find the exact shortest distance from $P$ to $l$.`,
    rubric: 'Parametrise F on l, apply orthogonality PF . d = 0 to solve for lambda, and compute |PF|.',
    modelSolution: `(a) Since $F$ lies on $l$, $\\overrightarrow{OF} = \\begin{pmatrix} 1 + 2\\lambda \\\\ -2 + \\lambda \\\\ 3 - 2\\lambda \\end{pmatrix}$ for some $\\lambda \\in \\mathbb{R}$, so $\\overrightarrow{PF} = \\overrightarrow{OF} - \\overrightarrow{OP} = \\begin{pmatrix} 2\\lambda - 3 \\\\ \\lambda - 4 \\\\ 4 - 2\\lambda \\end{pmatrix}$ [M1].\nUsing $\\overrightarrow{PF} \\cdot \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} = 0$: $2(2\\lambda - 3) + 1(\\lambda - 4) - 2(4 - 2\\lambda) = 0 \\implies 9\\lambda - 18 = 0 \\implies \\lambda = 2$ [M1].\nSubstituting $\\lambda = 2$ gives $F(5, 0, -1)$ [A1].\n\n(b) $\\overrightarrow{PF} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 0 \\end{pmatrix}$, so the shortest distance is $|\\overrightarrow{PF}| = \\sqrt{1^2 + (-2)^2 + 0^2} = \\sqrt{5}$ [A1].\n**ECF:** Follow through from your $F$ in (a): award A1 ft for computing $|\\overrightarrow{OF} - \\overrightarrow{OP}|$ in exact surd form.`
  },
  {
    id: 'tp-9758-3-mid',
    pillar: 'h2math',
    moduleCode: '9758-3',
    courseName: '3D Vectors & Geometry',
    tier: 'intermediate',
    marks: 7,
    question: `The points $A(1, 0, 2)$, $B(2, 2, 1)$, and $C(3, 1, 3)$ lie on the plane $\\Pi$.\n(a) [3m] Find a Cartesian equation of $\\Pi$.\n(b) [2m] Find the acute angle between $\\Pi$ and the line $l$ with equation $\\mathbf{r} = \\begin{pmatrix} 4 \\\\ 1 \\\\ -2 \\end{pmatrix} + t \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$, giving your answer correct to 1 decimal place.\n(c) [2m] Find the coordinates of the reflection of the point $Q(4, 1, -2)$ in the plane $\\Pi$.`,
    rubric: 'Construct plane normal via cross product, compute acute line-plane angle via sine formula, and reflect Q across the plane.',
    modelSolution: `(a) $\\overrightarrow{AB} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $\\overrightarrow{AC} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$. A normal vector is $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{pmatrix} 3 \\\\ -3 \\\\ -3 \\end{pmatrix} = 3\\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$ [M1].\nUsing $\\mathbf{n} = \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$ and $A(1, 0, 2)$: $\\mathbf{r} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix} = 1 - 0 - 2 = -1$ [M1],\nso a Cartesian equation of $\\Pi$ is $x - y - z = -1$ [A1].\n\n(b) Let $\\theta$ be the acute angle between $l$ and $\\Pi$. Then $\\sin\\theta = \\frac{\\left|\\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}\\right|}{\\sqrt{2^2 + 1^2 + (-2)^2}\\sqrt{1^2 + (-1)^2 + (-1)^2}} = \\frac{|2 - 1 + 2|}{3\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$ [M1].\nHence $\\theta = \\sin^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) = 35.3^\\circ$ (1 d.p.) [A1].\n**ECF:** Follow through from your normal $\\mathbf{n}$ in (a): award M1 ft for $\\sin\\theta = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$ and A1 ft for $\\theta$ to 1 d.p.\n\n(c) The normal line through $Q(4, 1, -2)$ is $\\mathbf{r} = \\begin{pmatrix} 4 + s \\\\ 1 - s \\\\ -2 - s \\end{pmatrix}$. Substituting into $x - y - z = -1$ gives $(4 + s) - (1 - s) - (-2 - s) = -1 \\implies 3s = -6 \\implies s = -2$ [M1].\nThe foot of the perpendicular is $N(2, 3, 0)$, so the reflection is $Q' = 2N - Q = (0, 5, 2)$ [A1].\n**ECF:** Follow through from your plane equation in (a): award M1 ft for solving for the foot $N$ along $\\mathbf{r} = \\overrightarrow{OQ} + s\\mathbf{n}$ and A1 ft for $Q' = 2N - Q$.`
  },
  {
    id: 'tp-9758-3-prelim',
    pillar: 'h2math',
    moduleCode: '9758-3',
    courseName: '3D Vectors & Geometry',
    tier: 'prelim',
    marks: 10,
    question: `The planes $\\Pi_1$ and $\\Pi_2$ have Cartesian equations $x + 2y - z = 5$ and $2x - y + z = 4$ respectively.\n(a) [3m] Find a vector equation of the line of intersection $l$ of $\\Pi_1$ and $\\Pi_2$.\n(b) [3m] A third plane $\\Pi_3$ has equation $ax + 3y - 2z = b$, where $a$ and $b$ are real constants. Find the exact values of $a$ and $b$ for which $\\Pi_3$ contains the entire line $l$.\n(c) [4m] Let $P$ be a variable point on $l$, and let $A(1, 1, 6)$ and $B(3, 2, 4)$ be two fixed points. Find the exact minimum area of triangle $PAB$, and state the coordinates of $P$ when this minimum occurs.`,
    rubric: 'Find line of intersection of two planes, impose line-in-plane conditions for a and b, and minimise triangle area |AP x AB|/2 by completing the square.',
    modelSolution: `(a) Direction of $l$: $\\mathbf{d} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -3 \\\\ -5 \\end{pmatrix}$ [M1].\nSetting $y = 0$ in both planes gives $x - z = 5$ and $2x + z = 4 \\implies x = 3,\\; z = -2$, so $(3, 0, -2)$ lies on $l$ [M1].\nHence $l: \\mathbf{r} = \\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -3 \\\\ -5 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$ [A1].\n\n(b) For $\\Pi_3$ to contain $l$, its normal $\\begin{pmatrix} a \\\\ 3 \\\\ -2 \\end{pmatrix}$ must be perpendicular to $\\mathbf{d}$: $a(1) + 3(-3) + (-2)(-5) = 0 \\implies a + 1 = 0 \\implies a = -1$ [M1].\nMoreover, the point $(3, 0, -2)$ on $l$ must satisfy $\\Pi_3$: $(-1)(3) + 3(0) - 2(-2) = b$ [M1],\ngiving $b = 1$ [A1].\n**ECF:** Follow through from your point $\\mathbf{p}_0$ and direction $\\mathbf{d}$ of $l$ in (a): award M1 ft for $\\mathbf{n}_3 \\cdot \\mathbf{d} = 0$, M1 ft for $\\mathbf{n}_3 \\cdot \\mathbf{p}_0 = b$, and A1 ft for both exact values.\n\n(c) $\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$ and $\\overrightarrow{AP} = \\begin{pmatrix} 2 + \\lambda \\\\ -1 - 3\\lambda \\\\ -8 - 5\\lambda \\end{pmatrix}$.\nComputing the cross product: $\\overrightarrow{AP} \\times \\overrightarrow{AB} = \\begin{pmatrix} (-1 - 3\\lambda)(-2) - (-8 - 5\\lambda)(1) \\\\ (-8 - 5\\lambda)(2) - (2 + \\lambda)(-2) \\\\ (2 + \\lambda)(1) - (-1 - 3\\lambda)(2) \\end{pmatrix} = \\begin{pmatrix} 10 + 11\\lambda \\\\ -12 - 8\\lambda \\\\ 4 + 7\\lambda \\end{pmatrix}$ [M1].\nThen $|\\overrightarrow{AP} \\times \\overrightarrow{AB}|^2 = (10 + 11\\lambda)^2 + (-12 - 8\\lambda)^2 + (4 + 7\\lambda)^2 = 234\\lambda^2 + 468\\lambda + 260$ [M1]\n$= 234(\\lambda + 1)^2 + 26$ [M1].\nThis is minimised when $\\lambda = -1$, giving $P(2, 3, 3)$ and exact minimum area $\\frac{1}{2}\\sqrt{26}$ [A1].\n**ECF:** Follow through from your line $l$ in (a): award M1 ft for forming $\\overrightarrow{AP} \\times \\overrightarrow{AB}$ in terms of $\\lambda$, M1 ft for expanding $|\\overrightarrow{AP} \\times \\overrightarrow{AB}|^2$, M1 ft for completing the square (or differentiating to find $\\lambda$), and A1 ft for both $P$ and $\\frac{1}{2}|\\overrightarrow{AP} \\times \\overrightarrow{AB}|_{\\min}$.`
  },

  // =========================================================================
  // 4. 9758-4: Complex Numbers (Cartesian & Argand)
  // =========================================================================
  {
    id: 'tp-9758-4-tech',
    pillar: 'h2math',
    moduleCode: '9758-4',
    courseName: 'Complex Numbers (Cartesian & Argand)',
    tier: 'technical',
    marks: 4,
    question: `(a) [2m] Express $z = \\frac{7 + i}{1 - 2i}$ in the Cartesian form $a + bi$, where $a, b \\in \\mathbb{R}$.\n(b) [2m] Solve the equation $z w^* = 5 + 5i$ for the complex number $w$, giving your answer in Cartesian form.`,
    rubric: 'Realise denominator for Cartesian division, divide to isolate conjugate w*, and conjugate to obtain w.',
    modelSolution: `(a) Multiply numerator and denominator by $1 + 2i$: $z = \\frac{(7 + i)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \\frac{7 + 14i + i - 2}{1 + 4}$ [M1]\n$= \\frac{5 + 15i}{5} = 1 + 3i$ [A1].\n\n(b) $w^* = \\frac{5 + 5i}{1 + 3i} = \\frac{(5 + 5i)(1 - 3i)}{1 + 9} = \\frac{20 - 10i}{10} = 2 - i$ [M1].\nTaking the complex conjugate gives $w = 2 + i$ [A1].\n**ECF:** Follow through from your non-zero $z$ in (a): award M1 ft for computing $w^* = \\frac{5 + 5i}{z}$ in Cartesian form and A1 ft for conjugating to obtain $w$.`
  },
  {
    id: 'tp-9758-4-mid',
    pillar: 'h2math',
    moduleCode: '9758-4',
    courseName: 'Complex Numbers (Cartesian & Argand)',
    tier: 'intermediate',
    marks: 6,
    question: `The polynomial $P(z)$ is given by $P(z) = z^4 - 4z^3 + 11z^2 - 14z + 10$.\n(a) [2m] Verify that $z = 1 + 2i$ is a root of $P(z) = 0$, and state another root of $P(z) = 0$, giving a reason.\n(b) [2m] Find all remaining roots of $P(z) = 0$ in Cartesian form.\n(c) [2m] Hence deduce all roots of the equation $10w^4 - 14w^3 + 11w^2 - 4w + 1 = 0$ in Cartesian form.`,
    rubric: 'Verify complex root, apply conjugate root theorem, factorise quartic into two real quadratics, and deduce reciprocal roots.',
    modelSolution: `(a) For $z = 1 + 2i$: $z^2 = -3 + 4i$, $z^3 = -11 - 2i$, $z^4 = -7 - 24i$.\nThus $P(1 + 2i) = (-7 - 24i) - 4(-11 - 2i) + 11(-3 + 4i) - 14(1 + 2i) + 10 = (-7 + 44 - 33 - 14 + 10) + (-24 + 8 + 44 - 28)i = 0$ [B1].\nSince $P(z)$ has real coefficients, complex roots occur in conjugate pairs; hence $z = 1 - 2i$ is also a root [B1].\n\n(b) The quadratic factor for $1 \\pm 2i$ is $(z - 1 - 2i)(z - 1 + 2i) = (z - 1)^2 + 4 = z^2 - 2z + 5$.\nComparing coefficients: $P(z) = (z^2 - 2z + 5)(z^2 - 2z + 2)$ [M1].\nSolving $z^2 - 2z + 2 = 0$ gives $(z - 1)^2 = -1 \\implies z = 1 + i$ and $z = 1 - i$ [A1].\n**ECF:** Independent of (a) since $1 + 2i$ is given; no ECF needed.\n\n(c) Note $w = 0$ is not a root. Dividing $10w^4 - 14w^3 + 11w^2 - 4w + 1 = 0$ by $w^4$ yields $\\left(\\frac{1}{w}\\right)^4 - 4\\left(\\frac{1}{w}\\right)^3 + 11\\left(\\frac{1}{w}\\right)^2 - 14\\left(\\frac{1}{w}\\right) + 10 = 0$, so $w = \\frac{1}{z}$ [M1].\nHence $w = \\frac{1}{1 \\pm 2i} = \\frac{1 \\mp 2i}{5}$ and $w = \\frac{1}{1 \\pm i} = \\frac{1 \\mp i}{2}$ [A1].\n**ECF:** Follow through from your remaining roots in (b): award M1 for identifying $w = \\frac{1}{z}$ and A1 ft for expressing all four reciprocals in Cartesian form.`
  },
  {
    id: 'tp-9758-4-prelim',
    pillar: 'h2math',
    moduleCode: '9758-4',
    courseName: 'Complex Numbers (Cartesian & Argand)',
    tier: 'prelim',
    marks: 9,
    question: `(a) [3m] Solve the quadratic equation $z^2 - (4 + 2i)z + (6 + 8i) = 0$, giving the roots $z_1$ and $z_2$ in Cartesian form.\n(b) [3m] On an Argand diagram, the points $A$ and $B$ represent $z_1$ and $z_2$ respectively, and $O$ is the origin. Show that $\\triangle OAB$ is a right-angled isosceles triangle, and find its exact area.\n(c) [3m] Find the complex number $z_3$ represented by the point $C$ such that $OACB$ is a square. Given that $z_3$ is a root of $z^3 + pz^2 + qz - 60 = 0$ where $p, q \\in \\mathbb{R}$, find the exact values of $p$ and $q$, and state the real root of this cubic.`,
    rubric: 'Solve complex-coefficient quadratic via Cartesian square root, prove right-isosceles Argand geometry, and reconstruct real cubic from square vertex.',
    modelSolution: `(a) Using the quadratic formula, the discriminant is $\\Delta = (4 + 2i)^2 - 4(6 + 8i) = (12 + 16i) - (24 + 32i) = -12 - 16i$ [M1].\nLet $(x + yi)^2 = -12 - 16i \\implies x^2 - y^2 = -12$ and $2xy = -16$, giving $x = 2, y = -4$ (or $-2, 4$), so $\\sqrt{\\Delta} = \\pm(2 - 4i)$ [M1].\nHence $z = \\frac{(4 + 2i) \\pm (2 - 4i)}{2}$, giving $z_1 = 3 - i$ and $z_2 = 1 + 3i$ [A1].\n\n(b) $OA = |z_1| = \\sqrt{3^2 + (-1)^2} = \\sqrt{10}$ and $OB = |z_2| = \\sqrt{1^2 + 3^2} = \\sqrt{10}$, so $OA = OB$ [B1].\nAlso $AB = |z_1 - z_2| = |2 - 4i| = \\sqrt{20}$. Since $OA^2 + OB^2 = 10 + 10 = 20 = AB^2$ (alternatively, $z_2 = i z_1$), $\\angle AOB = 90^\\circ$, so $\\triangle OAB$ is right-angled isosceles [M1].\nIts exact area is $\\frac{1}{2}(OA)(OB) = \\frac{1}{2}(\\sqrt{10})(\\sqrt{10}) = 5$ [A1].\n**ECF:** Follow through from your $z_1, z_2$ in (a) only if they form a right-angled isosceles triangle with $O$; otherwise award B1 ft for computing $|z_1|, |z_2|, |z_1 - z_2|$ accurately.\n\n(c) For $OACB$ to be a square, $\\overrightarrow{OC} = \\overrightarrow{OA} + \\overrightarrow{OB}$, so $z_3 = z_1 + z_2 = (3 - i) + (1 + 3i) = 4 + 2i$ [B1].\nSince $p, q \\in \\mathbb{R}$, $z_3^* = 4 - 2i$ is also a root, giving the real quadratic factor $(z - 4 - 2i)(z - 4 + 2i) = z^2 - 8z + 20$. Writing $z^3 + pz^2 + qz - 60 = (z^2 - 8z + 20)(z - r)$, comparing constants gives $-20r = -60 \\implies r = 3$ [M1].\nExpanding $(z^2 - 8z + 20)(z - 3) = z^3 - 11z^2 + 44z - 60$, so $p = -11$, $q = 44$, and the real root is $z = 3$ [A1].\n**ECF:** Follow through from your $z_1, z_2$ in (a): award B1 ft for $z_3 = z_1 + z_2$, M1 ft for forming $(z - z_3)(z - z_3^*)(z - r)$ and finding $r = \\frac{60}{|z_3|^2}$, and A1 ft for expanding to get $p$ and $q$.`
  },

  // =========================================================================
  // 5. 9758-5: H2 Calculus & Differential Equations
  // =========================================================================
  {
    id: 'tp-9758-5-tech',
    pillar: 'h2math',
    moduleCode: '9758-5',
    courseName: 'H2 Calculus & Differential Equations',
    tier: 'technical',
    marks: 4,
    question: `Evaluate $\\int_0^1 x \\tan^{-1} x \\, dx$ in exact form.`,
    rubric: 'Apply integration by parts with u = arctan x, split the resulting improper rational integrand, and evaluate exact limits.',
    modelSolution: `Integrate by parts with $u = \\tan^{-1} x$ ($\\frac{du}{dx} = \\frac{1}{1 + x^2}$) and $\\frac{dv}{dx} = x$ ($v = \\frac{1}{2}x^2$):\n$$\\int_0^1 x\\tan^{-1}x\\,dx = \\left[\\frac{1}{2}x^2\\tan^{-1}x\\right]_0^1 - \\frac{1}{2}\\int_0^1 \\frac{x^2}{1 + x^2}\\,dx$$ [M1].\nRewrite $\\frac{x^2}{1 + x^2} = 1 - \\frac{1}{1 + x^2}$ [M1].\nIntegrating: $\\left[\\frac{1}{2}x^2\\tan^{-1}x\\right]_0^1 - \\frac{1}{2}\\left[x - \\tan^{-1}x\\right]_0^1 = \\frac{1}{2}\\left(\\frac{\\pi}{4}\\right) - \\frac{1}{2}\\left(1 - \\frac{\\pi}{4}\\right)$ [M1]\n$= \\frac{\\pi}{4} - \\frac{1}{2}$ [A1].`
  },
  {
    id: 'tp-9758-5-mid',
    pillar: 'h2math',
    moduleCode: '9758-5',
    courseName: 'H2 Calculus & Differential Equations',
    tier: 'intermediate',
    marks: 7,
    question: `Given that $y = e^{\\tan^{-1} x}$,\n(a) [2m] show that $(1 + x^2)\\frac{d^2y}{dx^2} + (2x - 1)\\frac{dy}{dx} = 0$.\n(b) [3m] Hence find the Maclaurin series for $y$ up to and including the term in $x^3$.\n(c) [2m] Using your expansion from (b), estimate $\\int_0^{0.5} e^{\\tan^{-1} x} \\, dx$ correct to 4 decimal places.`,
    rubric: 'Differentiate implicitly to obtain the 2nd-order identity, differentiate once more for the Maclaurin series up to x^3, and integrate term-by-term.',
    modelSolution: `(a) Differentiating $y = e^{\\tan^{-1} x}$ gives $\\frac{dy}{dx} = \\frac{e^{\\tan^{-1} x}}{1 + x^2} = \\frac{y}{1 + x^2} \\implies (1 + x^2)\\frac{dy}{dx} = y$ [M1].\nDifferentiating with respect to $x$: $(1 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx} = \\frac{dy}{dx} \\implies (1 + x^2)\\frac{d^2y}{dx^2} + (2x - 1)\\frac{dy}{dx} = 0$ [A1].\n\n(b) Differentiating the identity in (a) with respect to $x$: $(1 + x^2)\\frac{d^3y}{dx^3} + (4x - 1)\\frac{d^2y}{dx^2} + 2\\frac{dy}{dx} = 0$ [M1].\nAt $x = 0$: $y(0) = 1$, $y'(0) = 1$, $y''(0) = y'(0) = 1$, and $y'''(0) = y''(0) - 2y'(0) = -1$ [M1].\nHence $y = 1 + x + \\frac{1}{2!}x^2 + \\frac{-1}{3!}x^3 + \\dots = 1 + x + \\frac{1}{2}x^2 - \\frac{1}{6}x^3 + \\dots$ [A1].\n**ECF:** Uses the given identity in (a), so full marks remain available even if (a) was not proved.\n\n(c) $\\int_0^{0.5} e^{\\tan^{-1} x}\\,dx \\approx \\int_0^{0.5} \\left(1 + x + \\frac{1}{2}x^2 - \\frac{1}{6}x^3\\right)dx = \\left[x + \\frac{1}{2}x^2 + \\frac{1}{6}x^3 - \\frac{1}{24}x^4\\right]_0^{0.5}$ [M1]\n$= 0.5 + 0.125 + \\frac{1}{48} - \\frac{1}{384} = \\frac{247}{384} \\approx 0.6432$ (4 d.p.) [A1].\n**ECF:** Follow through from your cubic Maclaurin polynomial in (b): award M1 ft for integrating term-by-term and A1 ft for evaluating from $0$ to $0.5$ to 4 d.p.`
  },
  {
    id: 'tp-9758-5-prelim',
    pillar: 'h2math',
    moduleCode: '9758-5',
    courseName: 'H2 Calculus & Differential Equations',
    tier: 'prelim',
    marks: 10,
    question: `Consider the differential equation\n$$\\frac{dy}{dx} = \\frac{y}{x} + \\frac{x}{y}, \\qquad x > 0,\\; y > 0.$$\n(a) [4m] Using the substitution $y = ux$, show that this differential equation reduces to $u\\frac{du}{dx} = \\frac{1}{x}$, and hence find $y$ explicitly in terms of $x$ given that $y = 2$ when $x = 1$.\n(b) [2m] State the largest possible domain of $x > 0$ for which your particular solution in (a) is real-valued, and find the exact equation of the tangent to the curve at $x = 1$.\n(c) [4m] The region $R$ is bounded by this curve, the $x$-axis, and the lines $x = 1$ and $x = e$. Find the exact volume of the solid of revolution formed when $R$ is rotated through $2\\pi$ radians about the $x$-axis.`,
    rubric: 'Transform homogeneous ODE via y = ux, solve initial-value problem, determine domain and tangent, and compute exact x-axis volume via integration by parts.',
    modelSolution: `(a) Differentiating $y = ux$ gives $\\frac{dy}{dx} = u + x\\frac{du}{dx}$. Substituting into the ODE: $u + x\\frac{du}{dx} = u + \\frac{1}{u} \\implies u\\frac{du}{dx} = \\frac{1}{x}$ [M1].\nSeparating variables and integrating: $\\int u\\,du = \\int \\frac{1}{x}\\,dx \\implies \\frac{1}{2}u^2 = \\ln x + c$ (since $x > 0$) [M1].\nSubstituting $u = \\frac{y}{x}$ gives $y^2 = 2x^2(\\ln x + c)$. At $x = 1, y = 2$: $4 = 2(0 + c) \\implies c = 2$ [M1].\nSince $y > 0$ and $x > 0$, $y = x\\sqrt{2\\ln x + 4}$ [A1].\n\n(b) Real values require $2\\ln x + 4 \\ge 0 \\iff \\ln x \\ge -2 \\iff x \\ge e^{-2}$ [B1].\nAt $(1, 2)$, $\\frac{dy}{dx} = \\frac{2}{1} + \\frac{1}{2} = \\frac{5}{2}$, so the tangent is $y - 2 = \\frac{5}{2}(x - 1) \\implies y = \\frac{5}{2}x - \\frac{1}{2}$ [B1].\n**ECF:** For the first B1 ft, follow through from your radicand in (a); the tangent equation at $(1, 2)$ uses the given ODE directly and is independent of (a).\n\n(c) Volume $V = \\pi\\int_1^e y^2\\,dx = \\pi\\int_1^e x^2(2\\ln x + 4)\\,dx = 2\\pi\\int_1^e x^2\\ln x\\,dx + 4\\pi\\int_1^e x^2\\,dx$ [M1].\nIntegrating $\\int_1^e x^2\\ln x\\,dx$ by parts ($u = \\ln x, dv = x^2\\,dx$): $\\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\frac{1}{3}\\int_1^e x^2\\,dx = \\frac{e^3}{3} - \\frac{e^3 - 1}{9} = \\frac{2e^3 + 1}{9}$ [M1].\nAlso $4\\pi\\int_1^e x^2\\,dx = \\frac{4\\pi(e^3 - 1)}{3} = \\frac{\\pi(12e^3 - 12)}{9}$ [M1].\nCombining gives $V = \\pi\\left(\\frac{4e^3 + 2}{9} + \\frac{12e^3 - 12}{9}\\right) = \\frac{\\pi(16e^3 - 10)}{9}$ [A1].\n**ECF:** Follow through from your $y^2 = 2x^2(\\ln x + c)$ in (a): award M1 ft for $\\pi\\int_1^e y^2\\,dx$, M1 for integrating $x^2\\ln x$ by parts, M1 ft for integrating $2cx^2$, and A1 ft for simplifying in exact form.`
  },

  // =========================================================================
  // 6. 9758-6.1: Probability, Permutations & Combinations
  // =========================================================================
  {
    id: 'tp-9758-6.1-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.1',
    courseName: 'Probability, Permutations & Combinations',
    tier: 'technical',
    marks: 4,
    question: `Eight distinct books — $3$ Mathematics, $3$ Physics, and $2$ Chemistry — are to be arranged in a single row on a shelf.\n(a) [2m] Find the number of arrangements in which all $3$ Mathematics books are together and the $2$ Chemistry books are not next to each other.\n(b) [2m] Find the number of arrangements in which no two Mathematics books are adjacent.`,
    rubric: 'Combine block grouping with slotting for simultaneous adjacency and separation constraints.',
    modelSolution: `(a) Group the $3$ Mathematics books as $1$ block. Arrange the $4$ units ($1$ Math block and $3$ Physics books) in $4!$ ways, with the $3$ Math books arranged internally in $3!$ ways [M1].\nThis creates $5$ slots for the $2$ Chemistry books, which can be placed in $\\binom{5}{2} \\times 2! = 20$ ways. Total $= 4! \\times 3! \\times 20 = 2880$ [A1].\n\n(b) Arrange the $5$ non-Mathematics books in $5! = 120$ ways, creating $6$ slots [M1].\nSlot the $3$ distinct Mathematics books in $\\binom{6}{3} \\times 3! = 120$ ways. Total $= 120 \\times 120 = 14\\,400$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'tp-9758-6.1-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.1',
    courseName: 'Probability, Permutations & Combinations',
    tier: 'intermediate',
    marks: 7,
    question: `Two events $A$ and $B$ satisfy $P(A) = 0.6$, $P(B \\mid A) = 0.35$, and $P(B \\mid A') = 0.25$.\n(a) [2m] Find $P(A \\cap B)$ and $P(B)$.\n(b) [2m] Find $P(A' \\mid B')$ as an exact fraction.\n(c) [3m] A third event $C$ is mutually exclusive of $B$, independent of $A$, and satisfies $P(A \\cup C) = 0.72$. Find $P(C)$ and $P(A' \\cap B' \\cap C')$.`,
    rubric: 'Apply law of total probability, Bayes/complement conditioning, and three-event inclusion-exclusion with mutual exclusivity and independence.',
    modelSolution: `(a) $P(A \\cap B) = P(A)P(B \\mid A) = 0.6 \\times 0.35 = 0.21$ [B1].\nBy total probability, $P(B) = P(A \\cap B) + P(A')P(B \\mid A') = 0.21 + 0.4(0.25) = 0.31$ [B1].\n\n(b) $P(A' \\cap B') = P(A')P(B' \\mid A') = 0.4(0.75) = 0.30$ and $P(B') = 1 - 0.31 = 0.69$ [M1].\nHence $P(A' \\mid B') = \\frac{0.30}{0.69} = \\frac{10}{23}$ [A1].\n**ECF:** Follow through from your $P(B) \\in (0, 1)$ in (a): award M1 ft for $\\frac{0.30}{1 - P(B)}$ and A1 ft for simplifying cleanly.\n\n(c) Since $A$ and $C$ are independent, $P(A \\cup C) = P(A) + P(C) - P(A)P(C) \\implies 0.72 = 0.6 + 0.4P(C) \\implies P(C) = 0.3$ [M1].\nSince $B$ and $C$ are mutually exclusive ($P(B \\cap C) = P(A \\cap B \\cap C) = 0$) and $P(A \\cap C) = 0.6(0.3) = 0.18$,\n$P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) = 0.6 + 0.31 + 0.3 - 0.21 - 0.18 = 0.82$ [M1].\nBy De Morgan's law, $P(A' \\cap B' \\cap C') = 1 - P(A \\cup B \\cup C) = 0.18$ [A1].\n**ECF:** Follow through from your $P(A \\cap B)$ and $P(B)$ in (a): award M1 for finding $P(C) = 0.3$, M1 ft for $P(A \\cup B \\cup C)$ using $P(B \\cap C) = 0$, and A1 ft for $1 - P(A \\cup B \\cup C)$ (provided it lies in $[0, 1]$).`
  },
  {
    id: 'tp-9758-6.1-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.1',
    courseName: 'Probability, Permutations & Combinations',
    tier: 'prelim',
    marks: 9,
    question: `A student council consists of $9$ distinct members: $4$ from Science (including the President), $3$ from Humanities (including the Vice-President), and $2$ from Arts.\n(a) [3m] All $9$ members are seated around a circular table with $9$ identical chairs. Find the number of seating arrangements in which the President and Vice-President sit together, and the $2$ Arts members are separated.\n(b) [3m] A subcommittee of $4$ members is selected at random from the $9$ members. Find the exact probability that the subcommittee includes at least $1$ member from each of the three faculties.\n(c) [3m] Given that the randomly selected subcommittee of $4$ includes at least $1$ member from each faculty, find the exact probability that both the President and Vice-President are selected.`,
    rubric: 'Combine circular grouping and slotting, partition committee counts across faculties, and evaluate conditional selection probability.',
    modelSolution: `(a) Group the President and Vice-President as $1$ block, giving $6$ non-Arts units ($1$ P–VP block, $3$ other Science, $2$ other Humanities). Arrange these $6$ units around the circular table in $(6 - 1)! = 5! = 120$ ways, with internal arrangement $2!$ for P and VP [M1].\nThese $6$ units create $6$ gaps around the circle; slot the $2$ distinct Arts members into $2$ gaps in $\\binom{6}{2} \\times 2! = 30$ ways [M1].\nTotal arrangements $= 120 \\times 2 \\times 30 = 7200$ [A1].\n\n(b) Total subcommittees of $4$ is $\\binom{9}{4} = 126$ [B1].\nPartitioning by faculty counts $(S, H, A)$ with at least $1$ from each:\n- $(2, 1, 1)$: $\\binom{4}{2}\\binom{3}{1}\\binom{2}{1} = 36$;\n- $(1, 2, 1)$: $\\binom{4}{1}\\binom{3}{2}\\binom{2}{1} = 24$;\n- $(1, 1, 2)$: $\\binom{4}{1}\\binom{3}{1}\\binom{2}{2} = 12$ [M1].\nTotal favourable $= 36 + 24 + 12 = 72$, so required probability $= \\frac{72}{126} = \\frac{4}{7}$ [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) If both the President (Science) and Vice-President (Humanities) are selected, Science and Humanities are already represented; the remaining $2$ members must be chosen from the other $7$ members ($5$ non-Arts, $2$ Arts) with at least $1$ from Arts [M1].\nNumber of such subcommittees $= \\binom{7}{2} - \\binom{5}{2} = 21 - 10 = 11$ [M1].\nHence the conditional probability is $\\frac{11}{72}$ [A1].\n**ECF:** Follow through from your favourable count $N$ in (b): award M1 for identifying the Arts requirement, M1 for obtaining $11$, and A1 ft for $\\frac{11}{N}$ simplified (provided $N \\ge 11$).`
  },

  // =========================================================================
  // 7. 9758-6.2: Discrete Random Variables & Binomial Distribution
  // =========================================================================
  {
    id: 'tp-9758-6.2-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.2',
    courseName: 'Discrete Random Variables & Binomial Distribution',
    tier: 'technical',
    marks: 4,
    question: `A discrete random variable $X$ takes values $1, 2, 3, 4$ with probability distribution $P(X = x) = k(5 - x)$ for $x = 1, 2, 3, 4$, where $k$ is a constant.\n(a) [1m] Find the exact value of $k$.\n(b) [3m] Hence calculate the exact values of $E(X)$ and $\\text{Var}(3 - 2X)$.`,
    rubric: 'Normalise probability distribution, compute E(X) and E(X^2), and apply variance scaling Var(a + bX) = b^2 Var(X).',
    modelSolution: `(a) $\\sum_{x=1}^4 P(X = x) = k(4 + 3 + 2 + 1) = 10k = 1 \\implies k = \\frac{1}{10}$ [B1].\n\n(b) $E(X) = 1(0.4) + 2(0.3) + 3(0.2) + 4(0.1) = 2$ [B1].\n$E(X^2) = 1(0.4) + 4(0.3) + 9(0.2) + 16(0.1) = 5$, so $\\text{Var}(X) = 5 - 2^2 = 1$ [M1].\nHence $\\text{Var}(3 - 2X) = (-2)^2 \\text{Var}(X) = 4$ [A1].\n**ECF:** Follow through from your $k > 0$ in (a): award B1 ft for $E(X)$, M1 ft for $E(X^2) - [E(X)]^2$, and A1 ft for $4\\,\\text{Var}(X)$.`
  },
  {
    id: 'tp-9758-6.2-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.2',
    courseName: 'Discrete Random Variables & Binomial Distribution',
    tier: 'intermediate',
    marks: 6,
    question: `In an archery club, each arrow shot by Mei hits the bullseye independently with constant probability $0.35$.\n(a) [2m] Mei shoots $12$ arrows in a round. Find the probability (to 4 decimal places) that she hits the bullseye at least $5$ times.\n(b) [2m] Find the probability (to 4 decimal places) that she hits the bullseye at most $6$ times, given that she hits the bullseye at least $3$ times in this round.\n(c) [2m] Mei now shoots $n$ independent arrows. Find the least integer $n$ such that the probability of hitting the bullseye at least once is greater than $0.99$.`,
    rubric: 'Identify Binomial model, compute upper-tail and conditional interval probabilities via GC, and solve complementary inequality for n.',
    modelSolution: `(a) Let $X$ be the number of bullseyes in $12$ shots; then $X \\sim B(12, 0.35)$ [M1].\n$P(X \\ge 5) = 1 - P(X \\le 4) = 1 - 0.583345 = 0.4167$ (4 d.p.) [A1].\n\n(b) $P(X \\le 6 \\mid X \\ge 3) = \\frac{P(3 \\le X \\le 6)}{P(X \\ge 3)} = \\frac{P(X \\le 6) - P(X \\le 2)}{1 - P(X \\le 2)}$ [M1]\n$= \\frac{0.915368 - 0.151288}{1 - 0.151288} = \\frac{0.764080}{0.848712} = 0.9003$ (4 d.p.) [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) For $n$ shots, $P(\\text{at least } 1 \\text{ bullseye}) = 1 - 0.65^n > 0.99 \\iff 0.65^n < 0.01$ [M1].\nTaking logarithms: $n > \\frac{\\ln 0.01}{\\ln 0.65} = 10.69$, so the least integer is $n = 11$ [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },
  {
    id: 'tp-9758-6.2-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.2',
    courseName: 'Discrete Random Variables & Binomial Distribution',
    tier: 'prelim',
    marks: 9,
    question: `A seed supplier states that each heirloom tomato seed germinates independently with constant probability $p$ ($0 < p < 1$).\n(a) [3m] Seeds are sold in packets of $10$. Given that the probability of a packet having exactly $9$ germinating seeds is $2.5$ times the probability of having all $10$ seeds germinate, find the exact value of $p$.\n(b) [3m] Using this value of $p$, a packet of $10$ seeds qualifies for a refund of $12$ dollars if fewer than $7$ seeds germinate; otherwise no refund is paid. Find the probability (to 5 decimal places) that a randomly chosen packet qualifies for a refund, and calculate the mean and standard deviation (to 2 decimal places) of the refund paid per packet.\n(c) [3m] A nursery purchases $25$ independent packets. Find the probability (to 4 decimal places) that at least $4$ packets qualify for a refund, given that at most $6$ packets qualify for a refund.`,
    rubric: 'Solve binomial probability ratio for p, derive two-point refund DRV mean and SD, and compute nested binomial conditional probability.',
    modelSolution: `(a) Let $X \\sim B(10, p)$ be the number of germinating seeds in a packet. Then $\\binom{10}{9}p^9(1 - p) = 2.5 p^{10}$ [M1].\nDividing by $p^9 > 0$ gives $10(1 - p) = 2.5p \\implies 12.5p = 10$ [M1],\nhence $p = 0.8$ [A1].\n\n(b) With $X \\sim B(10, 0.8)$, the refund probability is $q = P(X \\le 6) = 0.12087$ (5 d.p.) [B1].\nLet $R$ be the refund per packet ($R = 12$ with prob $q$, $R = 0$ with prob $1 - q$): $E(R) = 12(0.120874) = 1.45$ dollars (2 d.p.) [A1].\n$E(R^2) = 144q$, so $\\text{SD}(R) = \\sqrt{144q - (12q)^2} = 12\\sqrt{q(1 - q)} = 12\\sqrt{0.120874(0.879126)} = 3.91$ dollars (2 d.p.) [A1].\n**ECF:** Follow through from your $p \\in (0, 1)$ in (a): award B1 ft for $q = P(X \\le 6)$, A1 ft for $12q$, and A1 ft for $12\\sqrt{q(1 - q)}$ to 2 d.p.\n\n(c) Let $Y \\sim B(25, 0.120874)$ be the number of refunded packets among $25$ independent packets [B1].\n$P(4 \\le Y \\le 6) = P(Y \\le 6) - P(Y \\le 3) = 0.974838 - 0.642319 = 0.332519$ [M1].\nHence $P(Y \\ge 4 \\mid Y \\le 6) = \\frac{0.332519}{0.974838} = 0.3411$ (4 d.p.) [A1].\n**ECF:** Follow through from your $q \\in (0, 1)$ in (b): award B1 ft for $Y \\sim B(25, q)$, M1 ft for $P(4 \\le Y \\le 6)$, and A1 ft for $\\frac{P(4 \\le Y \\le 6)}{P(Y \\le 6)}$ to 4 d.p.`
  },

  // =========================================================================
  // 8. 9758-6.3: Normal Distribution & Linear Combinations
  // =========================================================================
  {
    id: 'tp-9758-6.3-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.3',
    courseName: 'Normal Distribution & Linear Combinations',
    tier: 'technical',
    marks: 4,
    question: `A continuous random variable $X$ satisfies $X \\sim N(\\mu, \\sigma^2)$ with $P(X > 72) = 0.15866$ and $P(X < 52) = 0.06681$.\n(a) [3m] Find the values of $\\mu$ and $\\sigma$ to the nearest integer.\n(b) [1m] Using these integer values, find $P(58 < X < 68)$ correct to 4 decimal places.`,
    rubric: 'Standardise two tail probabilities to solve simultaneous linear equations for mu and sigma, then evaluate an interval probability.',
    modelSolution: `(a) Standardising: $\\frac{72 - \\mu}{\\sigma} = \\Phi^{-1}(1 - 0.15866) = 1.0000$ and $\\frac{52 - \\mu}{\\sigma} = \\Phi^{-1}(0.06681) = -1.5000$ [M1].\nSubtracting gives $\\frac{20}{\\sigma} = 2.5000 \\implies \\sigma = 8$ [M1].\nSubstituting back: $\\mu = 72 - 1(8) = 64$ [A1].\n\n(b) With $X \\sim N(64, 8^2)$, $P(58 < X < 68) = P(-0.75 < Z < 0.50) = 0.4648$ (4 d.p.) [A1].\n**ECF:** Follow through from your integer $\\mu$ and $\\sigma > 0$ in (a): award A1 ft for $P(58 < X < 68)$ to 4 d.p.`
  },
  {
    id: 'tp-9758-6.3-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.3',
    courseName: 'Normal Distribution & Linear Combinations',
    tier: 'intermediate',
    marks: 6,
    question: `The masses (in grams) of apples $A$ and oranges $O$ are independent with $A \\sim N(150, 12^2)$ and $O \\sim N(210, 15^2)$.\n(a) [3m] Find the probability (to 4 decimal places) that the total mass of $4$ randomly chosen apples exceeds the total mass of $3$ randomly chosen oranges.\n(b) [3m] Find the probability (to 4 decimal places) that the mass of one randomly chosen orange differs from $1.5$ times the mass of one randomly chosen apple by less than $20\\text{ g}$.`,
    rubric: 'Distinguish sum of independent observations from scalar multiplication of a single variable in Normal linear combinations.',
    modelSolution: `(a) Let $D = (A_1 + A_2 + A_3 + A_4) - (O_1 + O_2 + O_3)$. By independence, $E(D) = 4(150) - 3(210) = -30$ [B1]\nand $\\text{Var}(D) = 4(12^2) + 3(15^2) = 576 + 675 = 1251$, so $D \\sim N(-30, 1251)$ [M1].\nHence $P(D > 0) = P\\left(Z > \\frac{30}{\\sqrt{1251}}\\right) = 0.1982$ (4 d.p.) [A1].\n\n(b) Let $W = O - 1.5A$. Then $E(W) = 210 - 1.5(150) = -15$ and $\\text{Var}(W) = 15^2 + (1.5)^2(12^2) = 225 + 324 = 549$, so $W \\sim N(-15, 549)$ [M1].\nRequire $P(|W| < 20) = P(-20 < W < 20) = P\\left(\\frac{-5}{\\sqrt{549}} < Z < \\frac{35}{\\sqrt{549}}\\right)$ [M1]\n$= 0.5169$ (4 d.p.) [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'tp-9758-6.3-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.3',
    courseName: 'Normal Distribution & Linear Combinations',
    tier: 'prelim',
    marks: 10,
    question: `A bakery produces sourdough loaves with mass $S \\sim N(520, \\sigma^2)\\text{ g}$ and baguettes with mass $B \\sim N(260, 10^2)\\text{ g}$, independently.\n(a) [3m] Given that $P(S > 2B + 15) = 0.27425$, find the value of $\\sigma$ to the nearest integer.\n(b) [3m] Using $\\sigma = 15$, a gift box contains $1$ sourdough loaf and $2$ independent baguettes. A box passes quality control if its total mass lies between $1010\\text{ g}$ and $1070\\text{ g}$. Find the probability (to 5 decimal places) that a randomly assembled box passes quality control.\n(c) [2m] A cafe orders $8$ independent gift boxes. Find the probability (to 4 decimal places) that at least $7$ boxes pass quality control.\n(d) [2m] Without evaluating both probabilities, explain why $P(S + B_1 + B_2 > 1070)$ is strictly smaller than $P(S + 2B > 1070)$.`,
    rubric: 'Solve for unknown sigma in S - 2B, compute box pass probability and multi-box upper tail, and compare variances conceptually.',
    modelSolution: `(a) Let $D = S - 2B \\sim N(520 - 520,\\; \\sigma^2 + 2^2(10^2)) = N(0, \\sigma^2 + 400)$ [M1].\nStandardising $P(D > 15) = 0.27425$ gives $\\frac{15}{\\sqrt{\\sigma^2 + 400}} = \\Phi^{-1}(1 - 0.27425) = 0.6000$ [M1].\nThus $\\sqrt{\\sigma^2 + 400} = 25 \\implies \\sigma^2 = 225 \\implies \\sigma = 15$ [A1].\n\n(b) Let $T = S + B_1 + B_2$. With $\\sigma = 15$: $E(T) = 520 + 2(260) = 1040$ and $\\text{Var}(T) = 15^2 + 2(10^2) = 425$ [M1],\nso $T \\sim N(1040, 425)$. Standardising: $P(1010 < T < 1070) = P\\left(|Z| < \\frac{30}{\\sqrt{425}}\\right)$ [M1]\n$= 0.85439$ (5 d.p.) [A1].\n**ECF:** Independent of (a) since $\\sigma = 15$ is given here.\n\n(c) Let $K \\sim B(8, 0.854390)$ be the number of passing boxes [M1].\n$P(K \\ge 7) = 8(0.854390)^7(0.145610) + (0.854390)^8 = 0.6711$ (4 d.p.) [A1].\n**ECF:** Follow through from your pass probability $p \\in (0, 1)$ in (b): award M1 ft for $K \\sim B(8, p)$ and A1 ft for $P(K \\ge 7)$ to 4 d.p.\n\n(d) Both $S + B_1 + B_2$ and $S + 2B$ are normal with the same mean $1040$, but $\\text{Var}(S + B_1 + B_2) = 425 < 625 = \\text{Var}(S + 2B)$ [B1].\nSince $1070 > 1040$ lies above the common mean, the smaller variance gives a larger positive $z$-score $\\frac{30}{\\sqrt{425}} > \\frac{30}{25}$, and therefore a strictly smaller upper-tail probability [B1].\n**ECF:** Conceptual comparison independent of numerical slips in (b)–(c); no ECF needed.`
  },

  // =========================================================================
  // 9. 9758-6.4: Sampling, Unbiased Estimates & Central Limit Theorem
  // =========================================================================
  {
    id: 'tp-9758-6.4-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.4',
    courseName: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    tier: 'technical',
    marks: 4,
    question: `For a random sample of $50$ observations of a variable $X$, the coded values $u = x - 120$ give $\\sum u = -75$ and $\\sum u^2 = 1350$.\n(a) [2m] Calculate an unbiased estimate of the population mean $\\mu$.\n(b) [2m] Calculate an unbiased estimate of the population variance $\\sigma^2$, giving your answer to 4 significant figures.`,
    rubric: 'Uncode sample mean and compute unbiased sample variance s^2 using divisor n - 1 = 49.',
    modelSolution: `(a) $\\bar{u} = \\frac{-75}{50} = -1.5$ [M1].\nUnbiased estimate of $\\mu$ is $\\bar{x} = 120 + (-1.5) = 118.5$ [A1].\n\n(b) Since shifting by a constant leaves variance unchanged, $s_x^2 = s_u^2 = \\frac{1}{49}\\left(1350 - \\frac{(-75)^2}{50}\\right)$ [M1]\n$= \\frac{1237.5}{49} = 25.26$ (4 s.f.) [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'tp-9758-6.4-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.4',
    courseName: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    tier: 'intermediate',
    marks: 6,
    question: `The waiting time $W$ (in minutes) at a bus interchange has a right-skewed distribution with mean $8.4$ and standard deviation $3.0$.\n(a) [3m] Estimate the probability (to 4 decimal places) that the mean waiting time of a random sample of $36$ commuters exceeds $9.2$ minutes, justifying your method.\n(b) [3m] Find the least sample size $n$ such that the probability that the sample mean waiting time lies within $0.5$ minutes of $8.4$ is at least $0.90$.`,
    rubric: 'Invoke Central Limit Theorem for large n = 36, compute upper-tail probability, and solve precision sample-size inequality.',
    modelSolution: `(a) Although $W$ is right-skewed, $n = 36$ is large, so by the Central Limit Theorem $\\bar{W} \\sim N\\left(8.4, \\frac{3.0^2}{36}\\right) = N(8.4, 0.25)$ approximately [B1].\nStandardising: $P(\\bar{W} > 9.2) \\approx P\\left(Z > \\frac{9.2 - 8.4}{0.5}\\right) = P(Z > 1.6)$ [M1]\n$= 0.0548$ (4 d.p.) [A1].\n\n(b) For large $n$, by CLT $\\bar{W} \\sim N\\left(8.4, \\frac{9}{n}\\right)$ approximately. Require $P(|\\bar{W} - 8.4| \\le 0.5) \\ge 0.90 \\iff P\\left(|Z| \\le \\frac{0.5\\sqrt{n}}{3.0}\\right) \\ge 0.90$ [M1].\nThus $\\frac{0.5\\sqrt{n}}{3.0} \\ge \\Phi^{-1}(0.95) = 1.64485 \\implies \\sqrt{n} \\ge 9.8691 \\implies n \\ge 97.40$ [M1].\nHence the least sample size is $n = 98$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'tp-9758-6.4-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.4',
    courseName: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    tier: 'prelim',
    marks: 9,
    question: `A logistics hub measures the loading time $T$ (in minutes) of cargo containers.\n(a) [3m] A random sample of $40$ containers yields $\\sum (t - 25) = 60$ and $\\sum (t - 25)^2 = 1065$. Calculate unbiased estimates of the population mean and population variance of $T$.\n(b) [3m] A second independent random sample of $20$ containers from the same hub has sample mean $25.0$ and unbiased variance estimate $22.0$. Combining all $60$ containers, calculate the combined unbiased estimates of the population mean and population variance (to 4 significant figures).\n(c) [3m] Suppose the true population of loading times at Hub A has mean $26.0$ and variance $25.0$, while an independent Hub B has mean $24.5$ and variance $20.0$ (neither population distribution is known). Independent random samples of $50$ containers from Hub A and $40$ containers from Hub B are timed. Estimate the probability (to 4 decimal places) that Hub A's sample mean exceeds Hub B's sample mean by at least $2.5$ minutes, justifying the distribution you use.`,
    rubric: 'Compute coded unbiased estimates, reconstruct raw sums to combine two samples, and apply CLT to difference of independent sample means.',
    modelSolution: `(a) $\\bar{t}_1 = 25 + \\frac{60}{40} = 26.5\\text{ min}$ [B1].\nUnbiased variance estimate: $s_1^2 = \\frac{1}{39}\\left(1065 - \\frac{60^2}{40}\\right)$ [M1]\n$= \\frac{975}{39} = 25\\text{ min}^2$ [A1].\n\n(b) Reconstruct raw sums: Sample 1 has $\\sum t_1 = 40(26.5) = 1060$ and $\\sum t_1^2 = 39(25) + \\frac{1060^2}{40} = 29\\,065$; Sample 2 has $\\sum t_2 = 20(25.0) = 500$ and $\\sum t_2^2 = 19(22.0) + \\frac{500^2}{20} = 12\\,918$ [M1].\nCombined ($n = 60$): $\\sum t = 1560$, $\\sum t^2 = 41\\,983$, giving unbiased mean estimate $\\bar{t} = \\frac{1560}{60} = 26.0\\text{ min}$ [B1],\nand unbiased variance estimate $s^2 = \\frac{1}{59}\\left(41\\,983 - \\frac{1560^2}{60}\\right) = \\frac{1423}{59} = 24.12$ (4 s.f.) [A1].\n**ECF:** Follow through from your $\\bar{t}_1$ and $s_1^2$ in (a): award M1 ft for reconstructing $\\sum t_1, \\sum t_1^2, \\sum t_2, \\sum t_2^2$, B1 ft for $\\frac{\\sum t}{60}$, and A1 ft for $\\frac{1}{59}\\left(\\sum t^2 - \\frac{(\\sum t)^2}{60}\\right)$ to 4 s.f.\n\n(c) Since $n_A = 50$ and $n_B = 40$ are both large, by the Central Limit Theorem $\\bar{T}_A \\sim N\\left(26.0, \\frac{25.0}{50}\\right)$ and $\\bar{T}_B \\sim N\\left(24.5, \\frac{20.0}{40}\\right)$ independently and approximately [B1].\nThus $\\bar{T}_A - \\bar{T}_B \\sim N(26.0 - 24.5,\\; 0.5 + 0.5) = N(1.5, 1.0)$ approximately [M1].\n$P(\\bar{T}_A - \\bar{T}_B \\ge 2.5) \\approx P\\left(Z \\ge \\frac{2.5 - 1.5}{1}\\right) = P(Z \\ge 1.0) = 0.1587$ (4 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // =========================================================================
  // 10. 9758-6.5: Hypothesis Testing (z-Tests)
  // =========================================================================
  {
    id: 'tp-9758-6.5-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.5',
    courseName: 'Hypothesis Testing (z-Tests)',
    tier: 'technical',
    marks: 4,
    question: `A coffee chain claims that its large latte contains a mean volume of $350\\text{ ml}$. A consumer group measures a random sample of $45$ large lattes and obtains a sample mean of $346.2\\text{ ml}$ and an unbiased variance estimate of $144\\text{ ml}^2$. Carry out a hypothesis test at the $2\\%$ significance level to determine whether there is sufficient evidence that the mean volume is less than $350\\text{ ml}$.`,
    rubric: 'State hypotheses, invoke CLT for large-sample z-statistic using s^2, compute p-value, and conclude in context.',
    modelSolution: `Let $\\mu$ be the population mean volume (in ml) of a large latte. Test $H_0: \\mu = 350$ against $H_1: \\mu < 350$ (1-tailed, $\\alpha = 0.02$) [B1].\nUnder $H_0$, since $n = 45$ is large, by CLT $\\bar{X} \\sim N\\left(350, \\frac{144}{45}\\right)$ approximately, giving test statistic $z = \\frac{346.2 - 350}{\\sqrt{144/45}} = -2.1243$ [M1].\nThe $p$-value is $P(Z < -2.1243) = 0.0168$ (4 d.p.) [A1].\nSince $0.0168 < 0.02$, we reject $H_0$: there is sufficient evidence at the $2\\%$ significance level that the mean volume of a large latte is less than $350\\text{ ml}$ [A1].`
  },
  {
    id: 'tp-9758-6.5-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.5',
    courseName: 'Hypothesis Testing (z-Tests)',
    tier: 'intermediate',
    marks: 7,
    question: `The nominal mass of a protein bar is $60\\text{ g}$. A quality auditor weighs a random sample of $50$ bars and records $u = x - 60$, obtaining $\\sum u = 45$ and $\\sum u^2 = 481.5$.\n(a) [4m] Test at the $5\\%$ significance level whether the mean mass of the protein bars differs from $60\\text{ g}$.\n(b) [2m] Determine the range of significance levels $\\alpha\\%$ (giving the boundary to 2 decimal places) for which $H_0$ would not be rejected based on this sample.\n(c) [1m] Explain what is meant by "at the $5\\%$ significance level" in the context of this test.`,
    rubric: 'Compute unbiased estimates from coded sums, perform 2-tailed z-test, relate p-value to alpha threshold, and interpret significance level in context.',
    modelSolution: `(a) $\\bar{x} = 60 + \\frac{45}{50} = 60.9\\text{ g}$ and $s^2 = \\frac{1}{49}\\left(481.5 - \\frac{45^2}{50}\\right) = \\frac{441}{49} = 9\\text{ g}^2$ [B1].\nLet $\\mu$ be the population mean mass. Test $H_0: \\mu = 60$ against $H_1: \\mu \\neq 60$ (2-tailed, $\\alpha = 0.05$) [B1].\nSince $n = 50$ is large, by CLT under $H_0$, $z = \\frac{60.9 - 60}{\\sqrt{9/50}} = 2.1213$, giving 2-tailed $p$-value $= 2P(Z > 2.1213) = 0.0339$ [M1].\nSince $0.0339 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the mean mass differs from $60\\text{ g}$ [A1].\n\n(b) $H_0$ is not rejected whenever the $p$-value $\\ge \\frac{\\alpha}{100}$ [M1].\nSince $p = 0.033895 \\approx 3.39\\%$, $H_0$ is not rejected for $0 < \\alpha \\le 3.38$ (or $0 < \\alpha < 3.39$ to 2 d.p.) [A1].\n**ECF:** Follow through from your $p$-value in (a): award M1 for the condition $\\alpha\\% \\le p$-value and A1 ft for your matching range of $\\alpha$ to 2 d.p.\n\n(c) There is a $0.05$ probability of concluding that the mean mass of the protein bars differs from $60\\text{ g}$ when in fact the true mean mass is $60\\text{ g}$ [B1].\n**ECF:** Conceptual definition independent of (a) and (b); no ECF needed.`
  },
  {
    id: 'tp-9758-6.5-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.5',
    courseName: 'Hypothesis Testing (z-Tests)',
    tier: 'prelim',
    marks: 10,
    question: `A manufacturer of carbon-fibre rods states that the breaking load $L$ (in kN) has distribution $N(\\mu, 2.4^2)$, where historically $\\mu = 40.0\\text{ kN}$. After a resin change, an engineer tests a random sample of $16$ rods.\n(a) [3m] Find the set of values of the sample mean $\\bar{l}$ (to 2 decimal places) for which there is sufficient evidence at the $1\\%$ significance level that the mean breaking load has increased.\n(b) [3m] Suppose instead that the population variance after the resin change is unknown, and a new random sample of $64$ rods gives $\\sum l = 2624$ and $\\sum (l - 41)^2 = 403.2$. Carry out a hypothesis test at the $5\\%$ significance level to determine whether the mean breaking load differs from $40.0\\text{ kN}$.\n(c) [2m] State whether any assumption about the distribution of $L$ is required for the test in (a) and for the test in (b), justifying each answer.\n(d) [2m] Using the sample of $64$ rods in (b), the engineer now tests $H_0: \\mu = \\mu_0$ against $H_1: \\mu < \\mu_0$ at the $5\\%$ significance level. Find the set of values of $\\mu_0$ (to 2 decimal places) for which $H_0$ is rejected.`,
    rubric: 'Derive critical region for sample mean, execute large-sample 2-tailed test, contrast small- vs large-sample normality assumptions, and invert test for mu_0.',
    modelSolution: `(a) Test $H_0: \\mu = 40.0$ against $H_1: \\mu > 40.0$ ($\\alpha = 0.01$). Under $H_0$, $\\bar{L} \\sim N\\left(40.0, \\frac{2.4^2}{16}\\right) = N(40.0, 0.36)$ [M1].\nReject $H_0$ iff $\\frac{\\bar{l} - 40.0}{0.6} > \\Phi^{-1}(0.99) = 2.32635$ [M1],\ngiving $\\bar{l} > 40.0 + 0.6(2.32635) = 41.40\\text{ kN}$ (2 d.p.) [A1].\n\n(b) Here $\\bar{l} = \\frac{2624}{64} = 41.0\\text{ kN}$ and $s^2 = \\frac{403.2}{63} = 6.4\\text{ kN}^2$ (since $\\bar{l} = 41$) [B1].\nTest $H_0: \\mu = 40.0$ against $H_1: \\mu \\neq 40.0$ ($\\alpha = 0.05$). By CLT ($n = 64$ large), $z = \\frac{41.0 - 40.0}{\\sqrt{6.4/64}} = \\sqrt{10} = 3.1623$, giving 2-tailed $p$-value $= 0.00157$ [M1].\nSince $0.00157 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the mean breaking load differs from $40.0\\text{ kN}$ [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) In (a), $n = 16$ is small, so $L$ after the resin change must be assumed to remain normally distributed (with known $\\sigma = 2.4$) for $\\bar{L}$ to follow an exact normal distribution [B1].\nIn (b), no assumption about the distribution of $L$ is required because $n = 64$ is large, so by the Central Limit Theorem $\\bar{L}$ is approximately normal [B1].\n**ECF:** Conceptual justification independent of numerical answers in (a)–(b); no ECF needed.\n\n(d) Under $H_0: \\mu = \\mu_0$, reject $H_0$ in favour of $H_1: \\mu < \\mu_0$ at $5\\%$ iff $\\frac{41.0 - \\mu_0}{\\sqrt{6.4/64}} < -1.64485$ [M1].\nSolving gives $\\mu_0 > 41.0 + 1.64485\\sqrt{0.1} = 41.52\\text{ kN}$ (2 d.p.) [A1].\n**ECF:** Follow through from your $\\bar{l}$ and $s^2$ in (b): award M1 ft for $\\frac{\\bar{l} - \\mu_0}{s/8} < -1.64485$ and A1 ft for $\\mu_0 > \\bar{l} + 1.64485\\frac{s}{8}$ to 2 d.p.`
  },

  // =========================================================================
  // 11. 9758-6.6: Correlation & Linear Regression
  // =========================================================================
  {
    id: 'tp-9758-6.6-tech',
    pillar: 'h2math',
    moduleCode: '9758-6.6',
    courseName: 'Correlation & Linear Regression',
    tier: 'technical',
    marks: 4,
    question: `Six pairs of measurements $(x, y)$ are recorded:\n$$(1, 5.2),\\; (2, 7.0),\\; (3, 9.1),\\; (4, 10.8),\\; (5, 13.0),\\; (6, 14.9).$$\n(a) [2m] Calculate the product moment correlation coefficient $r$ (to 4 decimal places) and the equation of the regression line of $y$ on $x$ (coefficients to 4 significant figures).\n(b) [2m] Use your regression line to estimate $y$ when $x = 3.5$ and when $x = 12$, and comment on the reliability of each estimate.`,
    rubric: 'Compute r and y-on-x regression line via GC, evaluate predictions, and contrast interpolation vs extrapolation reliability.',
    modelSolution: `(a) From GC: $r = 0.9996$ (4 d.p.) [B1],\nand the regression line of $y$ on $x$ is $y = 3.180 + 1.949x$ (4 s.f.) [B1].\n\n(b) When $x = 3.5$, $\\hat{y} = 3.180 + 1.94857(3.5) = 10.00$; when $x = 12$, $\\hat{y} = 3.180 + 1.94857(12) = 26.56$ [A1].\nThe estimate at $x = 3.5$ is reliable because $x = 3.5$ lies within the data range $[1, 6]$ (interpolation) and $|r| \\approx 1$; the estimate at $x = 12$ is unreliable because $x = 12$ lies far outside $[1, 6]$ (extrapolation), where the linear relationship may no longer hold [B1].\n**ECF:** Follow through from your regression line in (a): award A1 ft for substituting $x = 3.5$ and $x = 12$ accurately, and B1 for the interpolation/extrapolation reliability comments.`
  },
  {
    id: 'tp-9758-6.6-mid',
    pillar: 'h2math',
    moduleCode: '9758-6.6',
    courseName: 'Correlation & Linear Regression',
    tier: 'intermediate',
    marks: 6,
    question: `A biologist records the concentration $y$ (in mg/L) of a drug in the bloodstream $t$ hours after injection:\n$$(t, y) = (1, 48.0),\\; (2, 29.5),\\; (3, 18.2),\\; (4, 11.4),\\; (5, 7.1),\\; (6, 4.4).$$\n(a) [2m] Calculate the product moment correlation coefficient between $t$ and $y$, and between $t$ and $\\ln y$ (both to 4 decimal places), and explain which model is better supported by the data.\n(b) [2m] Using the better model, find the regression line of $\\ln y$ on $t$ and express $y$ in the form $y = A e^{kt}$, giving $A$ and $k$ to 3 significant figures.\n(c) [2m] Using your model in (b), estimate the drug concentration after $3.5$ hours and the time taken for the concentration to drop to $15\\text{ mg/L}$ (both to 2 decimal places).`,
    rubric: 'Compare linear vs log-linear r values, fit exponential regression y = A e^{kt}, and interpolate both forward and inverse predictions.',
    modelSolution: `(a) From GC: between $t$ and $y$, $r_1 = -0.9461$; between $t$ and $\\ln y$, $r_2 = -1.0000$ (more precisely $-0.99998$) [B1].\nSince $|r_2|$ is much closer to $1$ than $|r_1|$, the exponential model ($\\ln y$ linear in $t$) is better supported by the data [B1].\n\n(b) Regression line of $\\ln y$ on $t$: $\\ln y = 4.3409 - 0.47682t$ [M1].\nExponentiating gives $y = e^{4.3409} e^{-0.47682t} = 76.8 e^{-0.477t}$ (3 s.f.) [A1].\n**ECF:** Independent of (a) since the $\\ln y$ on $t$ model is specified here.\n\n(c) At $t = 3.5$: $\\hat{y} = 76.778 e^{-0.47682(3.5)} = 14.47\\text{ mg/L}$ (2 d.p.) [A1].\nWhen $y = 15$: $\\ln 15 = 4.3409 - 0.47682t \\implies t = \\frac{4.3409 - \\ln 15}{0.47682} = 3.42\\text{ hours}$ (2 d.p.) [A1].\n**ECF:** Follow through from your $\\ln y = a + kt$ in (b): award A1 ft for $e^{a + 3.5k}$ and A1 ft for $\\frac{\\ln 15 - a}{k}$ to 2 d.p.`
  },
  {
    id: 'tp-9758-6.6-prelim',
    pillar: 'h2math',
    moduleCode: '9758-6.6',
    courseName: 'Correlation & Linear Regression',
    tier: 'prelim',
    marks: 9,
    question: `A researcher records daily advertising spend $x$ (in hundreds of dollars) and daily online orders $y$ over $8$ days, obtaining $\\sum x = 40$, $\\sum y = 320$, $\\sum x^2 = 242$, $\\sum y^2 = 13\\,568$, and $\\sum xy = 1768$.\n(a) [3m] Calculate the product moment correlation coefficient $r$ (to 4 decimal places) and find the exact equation of the regression line of $y$ on $x$.\n(b) [2m] Find the exact equation of the regression line of $x$ on $y$, and explain why this line should be used (rather than rearranging the line in (a)) to estimate $x$ from a given $y$ when both $x$ and $y$ are random variables.\n(c) [2m] Advertising spend is converted to dollars via $X = 100x$ and net profit is computed via $P = 25y - 500$. Without recalculating sums of squares, state the value of the product moment correlation coefficient between $X$ and $P$, and find the exact equation of the regression line of $P$ on $X$.\n(d) [2m] A $9$th day is recorded with $x_9 = 5$ and $y_9 = 40$. State, with justification, the exact effect of including this $9$th point on the regression line of $y$ on $x$ and on the value of $r$.`,
    rubric: 'Compute r and both regression lines from summary sums, transform regression under positive linear coding, and prove centroid addition invariance.',
    modelSolution: `(a) $\\bar{x} = 5$, $\\bar{y} = 40$, $S_{xx} = 242 - \\frac{40^2}{8} = 42$, $S_{yy} = 13\\,568 - \\frac{320^2}{8} = 768$, and $S_{xy} = 1768 - \\frac{40(320)}{8} = 168$ [M1].\nThus $r = \\frac{168}{\\sqrt{42 \\times 768}} = \\frac{\\sqrt{14}}{4} = 0.9354$ (4 d.p.) [A1].\nSlope $b_{yx} = \\frac{168}{42} = 4$ and intercept $a_{yx} = 40 - 4(5) = 20$, giving $y = 4x + 20$ [A1].\n\n(b) Slope $b_{xy} = \\frac{168}{768} = \\frac{7}{32} = 0.21875$ and intercept $a_{xy} = 5 - \\frac{7}{32}(40) = -\\frac{15}{4} = -3.75$, giving $x = 0.21875y - 3.75$ [A1].\nThe $x$-on-$y$ line minimises the sum of squared horizontal residuals $\\sum(x_i - \\hat{x}_i)^2$ (errors in $x$), whereas the $y$-on-$x$ line minimises vertical residuals $\\sum(y_i - \\hat{y}_i)^2$; since $|r| \\neq 1$, the two lines are distinct [B1].\n**ECF:** Follow through from your $S_{xy}, S_{yy}$ in (a): award A1 ft for $x - 5 = \\frac{S_{xy}}{S_{yy}}(y - 40)$ and B1 for the residual-minimisation explanation.\n\n(c) Since both $X = 100x$ and $P = 25y - 500$ are positive linear transformations, $r$ is invariant: $r_{XP} = 0.9354$ [B1].\nSubstituting $x = \\frac{X}{100}$ and $y = \\frac{P + 500}{25}$ into $y = 4x + 20$ gives $\\frac{P + 500}{25} = \\frac{4X}{100} + 20 \\implies P = X$ [A1].\n**ECF:** Follow through from your $r$ and $y$-on-$x$ line in (a): award B1 ft for stating $r_{XP} = r$ and A1 ft for substituting $x = X/100$ and $y = (P + 500)/25$ accurately.\n\n(d) Notice $(x_9, y_9) = (5, 40) = (\\bar{x}, \\bar{y})$ is the exact centroid of the original $8$ points, so the new means remain $\\bar{x} = 5$ and $\\bar{y} = 40$ [B1].\nMoreover, $(x_9 - \\bar{x}) = 0$ and $(y_9 - \\bar{y}) = 0$ contribute $0$ to $S_{xx}, S_{yy}$, and $S_{xy}$, so both the regression line of $y$ on $x$ and the value of $r$ remain completely unchanged [B1].\n**ECF:** Conceptual invariance property independent of slips in (a)–(c); no ECF needed.`
  }
];
