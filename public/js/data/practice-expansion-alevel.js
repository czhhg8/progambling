// 46 Expansion Practice Questions for Singapore GCE A-Level Mathematics
// 23 topics × 2 questions: 1 crisp 4–5m fluency/core question (technical/intermediate) + 1 rich 8–9m synthesis question (prelim).
// Covers 11 H2 Math (9758), 8 H2 Further Math (9649), and 4 H3 Math (9820) topics.
// Strictly 2027 SEAB 9758/9649/9820 compliant with atomic [B1]/[M1]/[A1] mark tags and explicit ECF rules.

export const PRACTICE_EXPANSION_ALEVEL = [
  // =========================================================================
  // H2 MATHEMATICS (9758) — 11 TOPICS × 2 = 22 QUESTIONS
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. 9758-1: Functions, Graphs & Inequalities
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-1-1',
    pillar: 'h2math',
    moduleCode: '9758-1',
    courseName: 'Functions, Graphs & Inequalities',
    tier: 'intermediate',
    marks: 5,
    question: `(a) [3m] Without using a calculator, solve the inequality $\\frac{2x - 8}{x - 3} < 4 - x$.\n(b) [2m] Hence solve the inequality $\\frac{2|x| - 8}{|x| - 3} < 4 - |x|$.`,
    rubric: 'Combine rational inequality over a common denominator, factorise and sign-test critical values, then deduce the modulus inequality.',
    modelSolution: `(a) Rearrange to one side: $\\frac{2x - 8 - (4 - x)(x - 3)}{x - 3} < 0 \\iff \\frac{x^2 - 5x + 4}{x - 3} < 0$ [M1].\nFactorising gives $\\frac{(x - 1)(x - 4)}{x - 3} < 0$, with critical values $x = 1, 3, 4$ ($x \\neq 3$) [M1].\nSign-testing the four intervals yields $x < 1$ or $3 < x < 4$ [A1].\n\n(b) Replacing $x$ with $|x|$ (and noting $|x| \\ge 0$) gives $0 \\le |x| < 1$ or $3 < |x| < 4$ [M1].\nSolving both inequalities gives $-1 < x < 1$, $-4 < x < -3$, or $3 < x < 4$ [A1].\n**ECF:** Follow through from your solution set in (a): award M1 ft for substituting $|x|$ and restricting to $|x| \\ge 0$, and A1 ft for splitting into symmetric $x$-intervals accurately.`
  },
  {
    id: 'pe-9758-1-2',
    pillar: 'h2math',
    moduleCode: '9758-1',
    courseName: 'Functions, Graphs & Inequalities',
    tier: 'prelim',
    marks: 9,
    question: `Functions $f$ and $h$ are defined by\n$$f(x) = \\frac{2x + 5}{x + 1} \\quad (x \\in \\mathbb{R},\\; x > -1), \\qquad h(x) = \\sqrt{4x - 7} \\quad \\left(x \\in \\mathbb{R},\\; x \\ge \\frac{7}{4}\\right).$$\n(a) [2m] Express $f(x)$ in the form $A + \\frac{B}{x + 1}$, where $A$ and $B$ are constants, and state the range of $f$.\n(b) [2m] Find $f^{-1}(x)$ and state its domain.\n(c) [2m] Explain why the composite function $hf$ exists, and find the exact range of $hf$.\n(d) [3m] The graph of $y = f(x)$ undergoes a reflection in the $x$-axis, followed by a translation of $4$ units in the positive $y$-direction, to form the curve $y = p(x)$. Find the exact set of values of $c$ for which the line $y = c$ intersects the curve $y = |p(x)|$ at two distinct points.`,
    rubric: 'Rewrite rational function to identify range and inverse, verify composite existence and range, and analyse modulus transformation intersections.',
    modelSolution: `(a) $f(x) = \\frac{2(x + 1) + 3}{x + 1} = 2 + \\frac{3}{x + 1}$ [M1].\nAs $x > -1$, $\\frac{3}{x + 1} > 0$, so the range is $R_f = (2, \\infty)$ [A1].\n\n(b) Let $y = 2 + \\frac{3}{x + 1} \\implies x + 1 = \\frac{3}{y - 2} \\implies x = \\frac{3}{y - 2} - 1 = \\frac{5 - y}{y - 2}$ [M1].\nThus $f^{-1}(x) = \\frac{5 - x}{x - 2}$ with domain $D_{f^{-1}} = R_f = (2, \\infty)$ [A1].\n**ECF:** Follow through from your $A, B$ and $R_f$ in (a): award M1 ft for isolating $x$ and A1 ft for $f^{-1}(x)$ with $D_{f^{-1}} = R_f$.\n\n(c) Since $R_f = (2, \\infty) \\subseteq \\left[\\frac{7}{4}, \\infty\\right) = D_h$, the composite function $hf$ exists [B1].\nAs $u = f(x)$ varies over $(2, \\infty)$, $4u - 7$ varies over $(1, \\infty)$, so $R_{hf} = (1, \\infty)$ [A1].\n**ECF:** Follow through from your $R_f$ in (a): award B1 ft for checking $R_f \\subseteq [7/4, \\infty)$ and A1 ft for the exact image of $R_f$ under $h$.\n\n(d) Reflecting $y = f(x)$ in the $x$-axis gives $y = -f(x)$; translating $4$ units in the positive $y$-direction gives $p(x) = 4 - f(x) = 2 - \\frac{3}{x + 1}$ for $x > -1$ [M1].\nThus $p(x)$ strictly increases from $-\\infty$ to its horizontal asymptote $y = 2$, crossing the $x$-axis at $x = \\frac{1}{2}$. Reflecting the portion below the $x$-axis produces $y = |p(x)|$, which decreases from $\\infty$ to $0$ on $\\left(-1, \\frac{1}{2}\\right]$ and increases from $0$ towards the asymptote $y = 2$ on $\\left[\\frac{1}{2}, \\infty\\right)$ [M1].\nHence $y = c$ intersects $y = |p(x)|$ at two distinct points if and only if $0 < c < 2$ [A1].\n**ECF:** Follow through from your $A, B$ in (a): award M1 ft for $p(x) = 4 - f(x)$, M1 ft for identifying the horizontal asymptote and $x$-intercept of $|p(x)|$, and A1 ft for the open interval of $c$.`
  },

  // -------------------------------------------------------------------------
  // 2. 9758-2: Sequences & Series
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-2-1',
    pillar: 'h2math',
    moduleCode: '9758-2',
    courseName: 'Sequences & Series',
    tier: 'technical',
    marks: 4,
    question: `An arithmetic progression has first term $a$ and non-zero common difference $d$. Its $2$nd, $5$th, and $14$th terms are the first three consecutive terms of a geometric progression.\n(a) [2m] Show that $d = 2a$.\n(b) [2m] Given that the sum of the first $10$ terms of the arithmetic progression is $400$, find the exact value of the $5$th term of the geometric progression.`,
    rubric: 'Equate consecutive GP ratios from AP terms to relate d and a, solve S_10 = 400, and compute the 5th GP term.',
    modelSolution: `(a) The $2$nd, $5$th, and $14$th terms of the AP are $a + d$, $a + 4d$, and $a + 13d$. Since they form a GP, $(a + 4d)^2 = (a + d)(a + 13d)$ [M1].\nExpanding: $a^2 + 8ad + 16d^2 = a^2 + 14ad + 13d^2 \\implies 3d^2 = 6ad$. Since $d \\neq 0$, dividing by $3d$ gives $d = 2a$ [A1].\n\n(b) Using $S_{10} = \\frac{10}{2}(2a + 9d) = 400$ and $d = 2a$: $5(20a) = 400 \\implies a = 4$ and $d = 8$ [M1].\nThe GP has first term $a + d = 12$ and second term $a + 4d = 36$, so common ratio $r = 3$. Its $5$th term is $12(3^4) = 972$ [A1].\n**ECF:** Uses the given relation $d = 2a$ from (a); no ECF needed.`
  },
  {
    id: 'pe-9758-2-2',
    pillar: 'h2math',
    moduleCode: '9758-2',
    courseName: 'Sequences & Series',
    tier: 'prelim',
    marks: 8,
    question: `A student takes a study loan of $20\\,000$ dollars on 1 January 2027. Compound interest of $0.4\\%$ is added to the outstanding balance at the end of each month, immediately followed by a fixed repayment of $R$ dollars (with the first repayment made on 31 January 2027).\n(a) [3m] Show that the outstanding balance immediately after the $n$th repayment is\n$$20\\,000(1.004)^n - 250R\\left(1.004^n - 1\\right) \\text{ dollars}.$$\n(b) [2m] Find the value of $R$, correct to 2 decimal places, required to clear the loan in exactly $48$ monthly repayments.\n(c) [3m] Suppose instead that the student repays $500$ dollars at the end of each month until a final smaller repayment clears the loan. Find the number of full $500$-dollar repayments made, and calculate the amount of the final repayment to the nearest cent.`,
    rubric: 'Derive loan balance via GP summation, solve for 48-month repayment R, and determine the number of full 500-dollar repayments plus final balance.',
    modelSolution: `(a) Let $B_n$ be the balance after the $n$th repayment. Then $B_1 = 20\\,000(1.004) - R$, $B_2 = 20\\,000(1.004)^2 - R(1.004 + 1)$, and in general\n$$B_n = 20\\,000(1.004)^n - R\\left(1 + 1.004 + 1.004^2 + \\dots + 1.004^{n-1}\\right)$$ [M1].\nSumming the geometric series gives $B_n = 20\\,000(1.004)^n - R\\cdot\\frac{1.004^n - 1}{1.004 - 1}$ [M1]\n$= 20\\,000(1.004)^n - 250R\\left(1.004^n - 1\\right)$ dollars [A1].\n\n(b) Setting $B_{48} = 0$ gives $250R\\left(1.004^{48} - 1\\right) = 20\\,000(1.004)^{48}$ [M1].\nSolving: $R = \\frac{80(1.004)^{48}}{1.004^{48} - 1} = 458.78$ dollars (2 d.p.) [A1].\n**ECF:** Uses the given expression in (a); no ECF needed.\n\n(c) With $R = 500$, $B_n \\le 0 \\iff 20\\,000(1.004)^n - 125\\,000\\left(1.004^n - 1\\right) \\le 0 \\iff 105\\,000(1.004)^n \\ge 125\\,000 \\iff 1.004^n \\ge \\frac{25}{21}$ [M1].\nTaking logarithms: $n \\ge \\frac{\\ln(25/21)}{\\ln(1.004)} = 43.6755$, so $43$ full $500$-dollar repayments are made [A1].\nAfter $43$ repayments, the balance is $B_{43} = 20\\,000(1.004)^{43} - 125\\,000(1.004^{43} - 1) = 336.6050$ dollars. Adding one final month of interest gives the $44$th and final repayment $336.6050 \\times 1.004 = 337.95$ dollars (nearest cent) [A1].\n**ECF:** Uses the given expression in (a); independent of (b).`
  },

  // -------------------------------------------------------------------------
  // 3. 9758-3: 3D Vectors & Geometry
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-3-1',
    pillar: 'h2math',
    moduleCode: '9758-3',
    courseName: '3D Vectors & Geometry',
    tier: 'intermediate',
    marks: 5,
    question: `Relative to the origin $O$, the points $A$, $B$, and $C$ have coordinates $(2, -1, 3)$, $(4, 1, 2)$, and $(5, 3, -1)$ respectively.\n(a) [2m] Find the exact area of triangle $ABC$.\n(b) [3m] Find the coordinates of the foot of the perpendicular $N$ from $C$ to the line $AB$.`,
    rubric: 'Compute triangle area using half the magnitude of AB x AC, then project AC onto AB to locate the foot of the perpendicular.',
    modelSolution: `(a) $\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $\\overrightarrow{AC} = \\begin{pmatrix} 3 \\\\ 4 \\\\ -4 \\end{pmatrix}$, so $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{pmatrix} -4 \\\\ 5 \\\\ 2 \\end{pmatrix}$ [M1].\nArea of $\\triangle ABC = \\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}| = \\frac{1}{2}\\sqrt{(-4)^2 + 5^2 + 2^2} = \\frac{1}{2}\\sqrt{45} = \\frac{3\\sqrt{5}}{2}$ [A1].\n\n(b) Since $N$ lies on line $AB$, $\\overrightarrow{ON} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 2 \\\\ -1 \\end{pmatrix}$ for some $\\lambda \\in \\mathbb{R}$, giving $\\overrightarrow{CN} = \\begin{pmatrix} 2\\lambda - 3 \\\\ 2\\lambda - 4 \\\\ 4 - \\lambda \\end{pmatrix}$ [M1].\nUsing $\\overrightarrow{CN} \\cdot \\overrightarrow{AB} = 0$: $2(2\\lambda - 3) + 2(2\\lambda - 4) - 1(4 - \\lambda) = 0 \\implies 9\\lambda - 18 = 0 \\implies \\lambda = 2$ [M1].\nSubstituting $\\lambda = 2$ gives $N(6, 3, 1)$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'pe-9758-3-2',
    pillar: 'h2math',
    moduleCode: '9758-3',
    courseName: '3D Vectors & Geometry',
    tier: 'prelim',
    marks: 9,
    question: `The plane $\\Pi_1$ has Cartesian equation $2x - y + 2z = 5$, and the line $l$ has vector equation\n$$\\mathbf{r} = \\begin{pmatrix} 5 \\\\ 2 \\\\ 3 \\end{pmatrix} + t \\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix}, \\quad t \\in \\mathbb{R}.$$\n(a) [2m] Find the coordinates of the point of intersection $P$ of $l$ and $\\Pi_1$.\n(b) [3m] Find a Cartesian equation of the plane $\\Pi_2$ that contains $l$ and is perpendicular to $\\Pi_1$.\n(c) [4m] Find a vector equation of the reflection $l'$ of the line $l$ in the plane $\\Pi_1$.`,
    rubric: 'Intersect line and plane, form normal of perpendicular plane via cross product, and reflect a second point on l across Pi_1 to construct l\'.',
    modelSolution: `(a) Substituting $(5 + 3t, 2 + t, 3 + 2t)$ into $2x - y + 2z = 5$ gives $2(5 + 3t) - (2 + t) + 2(3 + 2t) = 5 \\implies 9t + 14 = 5 \\implies t = -1$ [M1].\nHence $P$ has coordinates $(2, 1, 1)$ [A1].\n\n(b) Since $\\Pi_2$ contains $l$ and is perpendicular to $\\Pi_1$, a normal to $\\Pi_2$ is parallel to $\\mathbf{d} \\times \\mathbf{n}_1 = \\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -2 \\\\ -5 \\end{pmatrix}$ [M1].\nUsing the point $P(2, 1, 1)$ on $\\Pi_2$: $\\mathbf{r} \\cdot \\begin{pmatrix} 4 \\\\ -2 \\\\ -5 \\end{pmatrix} = 4(2) - 2(1) - 5(1) = 1$ [M1],\nso a Cartesian equation of $\\Pi_2$ is $4x - 2y - 5z = 1$ [A1].\n**ECF:** Follow through from your $P$ in (a) (or using $(5, 2, 3)$ directly): award M1 for $\\mathbf{d} \\times \\mathbf{n}_1$, M1 ft for evaluating $\\mathbf{n}_2 \\cdot \\overrightarrow{OP}$, and A1 ft for the Cartesian equation.\n\n(c) Choose $Q(5, 2, 3)$ on $l$. The line through $Q$ perpendicular to $\\Pi_1$ is $\\mathbf{r} = \\begin{pmatrix} 5 + 2s \\\\ 2 - s \\\\ 3 + 2s \\end{pmatrix}$.\nSubstituting into $\\Pi_1$: $2(5 + 2s) - (2 - s) + 2(3 + 2s) = 5 \\implies 9s + 14 = 5 \\implies s = -1$ [M1].\nThe foot of the perpendicular is $M(3, 3, 1)$, so the reflection of $Q$ in $\\Pi_1$ is $Q' = 2M - Q = (1, 4, -1)$ [M1].\nSince $P(2, 1, 1)$ lies on $\\Pi_1$, $l'$ passes through $P$ and $Q'$ with direction $\\overrightarrow{PQ'} = \\begin{pmatrix} -1 \\\\ 3 \\\\ -2 \\end{pmatrix}$ [M1].\nHence $l': \\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\mu \\begin{pmatrix} -1 \\\\ 3 \\\\ -2 \\end{pmatrix}$, $\\mu \\in \\mathbb{R}$ [A1].\n**ECF:** Follow through from your $P$ in (a): award M1 for finding $M$, M1 for $Q' = 2M - Q$, M1 ft for $\\overrightarrow{PQ'}$, and A1 ft for the vector equation of $l'$.`
  },

  // -------------------------------------------------------------------------
  // 4. 9758-4: Complex Numbers (Cartesian & Argand)
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-4-1',
    pillar: 'h2math',
    moduleCode: '9758-4',
    courseName: 'Complex Numbers (Cartesian & Argand)',
    tier: 'technical',
    marks: 4,
    question: `(a) [2m] Find the real numbers $x$ and $y$, with $x > 0$, such that $(x + yi)^2 = -5 + 12i$.\n(b) [2m] Hence solve the equation $z^2 - (2 + 4i)z + (2 - 8i) = 0$, giving your answers in the form $a + bi$, where $a, b \\in \\mathbb{R}$.`,
    rubric: 'Equate real and imaginary parts to compute a complex square root, then apply the quadratic formula.',
    modelSolution: `(a) Expanding gives $(x^2 - y^2) + 2xyi = -5 + 12i$, so $x^2 - y^2 = -5$ and $xy = 6$ [M1].\nSubstituting $y = \\frac{6}{x}$ gives $x^4 + 5x^2 - 36 = 0 \\implies (x^2 + 9)(x^2 - 4) = 0$. Since $x > 0$, $x = 2$ and $y = 3$ [A1].\n\n(b) By the quadratic formula, $z = \\frac{(2 + 4i) \\pm \\sqrt{(2 + 4i)^2 - 4(2 - 8i)}}{2} = \\frac{(2 + 4i) \\pm \\sqrt{-20 + 48i}}{2} = \\frac{(2 + 4i) \\pm 2\\sqrt{-5 + 12i}}{2}$ [M1].\nUsing $\\sqrt{-5 + 12i} = 2 + 3i$ from (a) gives $z = (1 + 2i) \\pm (2 + 3i)$, so $z = 3 + 5i$ or $z = -1 - i$ [A1].\n**ECF:** Follow through from your $(x, y)$ in (a): award M1 for simplifying the discriminant to $4(-5 + 12i)$ and A1 ft for $(1 + 2i) \\pm (x + yi)$.`
  },
  {
    id: 'pe-9758-4-2',
    pillar: 'h2math',
    moduleCode: '9758-4',
    courseName: 'Complex Numbers (Cartesian & Argand)',
    tier: 'prelim',
    marks: 8,
    question: `The polynomial $P(z) = z^4 - 6z^3 + kz^2 - 30z + 25$, where $k$ is a real constant, has a root $z_1 = 1 + 2i$.\n(a) [3m] Find the value of $k$ and all remaining roots of $P(z) = 0$.\n(b) [2m] The four roots of $P(z) = 0$ are represented by points $A, B, C, D$ in the Argand diagram. Show that $ABCD$ is an isosceles trapezium and find its exact area.\n(c) [3m] Hence solve the equation $(2w + i)^4 - 6(2w + i)^3 + k(2w + i)^2 - 30(2w + i) + 25 = 0$, and deduce the exact area of the quadrilateral formed by its roots in the Argand diagram.`,
    rubric: 'Apply Conjugate Root Theorem and polynomial factorisation, compute Argand trapezium area, and deduce transformed roots and scaled area.',
    modelSolution: `(a) Since $P(z)$ has real coefficients, $z_2 = 1 - 2i$ is also a root, giving quadratic factor $(z - 1 - 2i)(z - 1 + 2i) = z^2 - 2z + 5$ [M1].\nWriting $P(z) = (z^2 - 2z + 5)(z^2 + bz + 5)$ and matching the $z^3$ coefficient gives $b - 2 = -6 \\implies b = -4$. Matching the $z^2$ coefficient gives $k = 5 + 8 + 5 = 18$ [M1].\nSolving $z^2 - 4z + 5 = 0$ gives the remaining roots $z = 2 + i$ and $z = 2 - i$ (together with $1 - 2i$) [A1].\n\n(b) Plot $A(1, 2)$, $B(2, 1)$, $C(2, -1)$, $D(1, -2)$. Segments $AD$ (on $x = 1$, length $4$) and $BC$ (on $x = 2$, length $2$) are parallel, while $|AB| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2} = |CD|$ [B1].\nThus $ABCD$ is an isosceles trapezium of height $2 - 1 = 1$, with exact area $\\frac{1}{2}(4 + 2)(1) = 3$ [A1].\n**ECF:** Follow through from your four roots in (a): award B1 ft for verifying one pair of parallel sides and equal non-parallel sides, and A1 ft for the area.\n\n(c) Letting $z = 2w + i$ gives $w = \\frac{z - i}{2}$ [M1].\nSubstituting the four roots $z \\in \\{1 \\pm 2i,\\; 2 \\pm i\\}$ yields $w = \\frac{1 + i}{2},\\; \\frac{1 - 3i}{2},\\; 1,\\; 1 - i$ [A1].\nGeometrically, $w = \\frac{1}{2}(z - i)$ translates the Argand quadrilateral by $-i$ (preserving area) and scales all lengths by $\\frac{1}{2}$, so the new area is $\\left(\\frac{1}{2}\\right)^2 \\times 3 = \\frac{3}{4}$ [A1].\n**ECF:** Follow through from your roots in (a) and area $S$ in (b): award M1 for $w = \\frac{z - i}{2}$, A1 ft for all four $w$-values, and A1 ft for $\\frac{S}{4}$.`
  },

  // -------------------------------------------------------------------------
  // 5. 9758-5: H2 Calculus & Differential Equations
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-5-1',
    pillar: 'h2math',
    moduleCode: '9758-5',
    courseName: 'H2 Calculus & Differential Equations',
    tier: 'intermediate',
    marks: 5,
    question: `(a) [3m] Find the exact value of $\\int_0^1 x \\tan^{-1} x\\,dx$.\n(b) [2m] The region bounded by the curve $y = \\sqrt{x \\tan^{-1} x}$, the $x$-axis, and the line $x = 1$ is rotated through $2\\pi$ radians about the $x$-axis. Find the exact volume of the solid formed.`,
    rubric: 'Integrate x arctan(x) by parts using algebraic division of x^2/(1+x^2), then apply the disc volume formula.',
    modelSolution: `(a) Integrate by parts with $u = \\tan^{-1} x$ ($du = \\frac{1}{1 + x^2}\\,dx$) and $dv = x\\,dx$ ($v = \\frac{x^2}{2}$):\n$$\\int_0^1 x \\tan^{-1} x\\,dx = \\left[\\frac{x^2}{2}\\tan^{-1} x\\right]_0^1 - \\frac{1}{2}\\int_0^1 \\frac{x^2}{1 + x^2}\\,dx$$ [M1].\nWriting $\\frac{x^2}{1 + x^2} = 1 - \\frac{1}{1 + x^2}$ gives $\\frac{\\pi}{8} - \\frac{1}{2}\\left[x - \\tan^{-1} x\\right]_0^1$ [M1]\n$= \\frac{\\pi}{8} - \\frac{1}{2}\\left(1 - \\frac{\\pi}{4}\\right) = \\frac{\\pi}{4} - \\frac{1}{2}$ [A1].\n\n(b) The volume of revolution about the $x$-axis is $V = \\pi \\int_0^1 y^2\\,dx = \\pi \\int_0^1 x \\tan^{-1} x\\,dx$ [M1]\n$= \\pi\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right) = \\frac{\\pi^2}{4} - \\frac{\\pi}{2}$ [A1].\n**ECF:** Follow through from your integral value $I$ in (a): award M1 for $V = \\pi \\int_0^1 y^2\\,dx$ and A1 ft for $\\pi I$.`
  },
  {
    id: 'pe-9758-5-2',
    pillar: 'h2math',
    moduleCode: '9758-5',
    courseName: 'H2 Calculus & Differential Equations',
    tier: 'prelim',
    marks: 9,
    question: `Variables $x$ and $y$ satisfy the differential equation\n$$\\frac{dy}{dx} = (1 + y^2)e^{-x},$$\nwith $y = 0$ when $x = 0$.\n(a) [4m] Find the Maclaurin series for $y$ up to and including the term in $x^3$.\n(b) [3m] Solve the differential equation to express $y$ explicitly in terms of $x$.\n(c) [2m] State the limiting value of $y$ as $x \\to \\infty$, and use your series in (a) to approximate $\\tan\\left(1 - e^{-0.1}\\right)$ correct to 5 decimal places.`,
    rubric: 'Differentiate the ODE repeatedly for the cubic Maclaurin series, separate variables for the exact arctan solution, and evaluate the limit and approximation.',
    modelSolution: `(a) At $x = 0$, $y(0) = 0$ and $y'(0) = (1 + 0)e^0 = 1$ [B1].\nDifferentiating $y' = (1 + y^2)e^{-x}$ gives $y'' = 2yy'e^{-x} - (1 + y^2)e^{-x} = 2yy'e^{-x} - y'$, so $y''(0) = 0 - 1 = -1$ [M1].\nDifferentiating again: $y''' = 2(y')^2 e^{-x} + 2yy''e^{-x} - 2yy'e^{-x} - y''$, so $y'''(0) = 2(1)^2 + 0 - 0 - (-1) = 3$ [M1].\nHence $y = x - \\frac{1}{2}x^2 + \\frac{3}{3!}x^3 + \\dots = x - \\frac{1}{2}x^2 + \\frac{1}{2}x^3 + \\dots$ [A1].\n\n(b) Separating variables: $\\int \\frac{1}{1 + y^2}\\,dy = \\int e^{-x}\\,dx \\implies \\tan^{-1} y = -e^{-x} + C$ [M1].\nUsing $y(0) = 0$ gives $0 = -1 + C \\implies C = 1$ [M1].\nThus $y = \\tan(1 - e^{-x})$ [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) As $x \\to \\infty$, $e^{-x} \\to 0$, so $y \\to \\tan 1$ (valid since $1 < \\frac{\\pi}{2}$) [B1].\nSubstituting $x = 0.1$ into the Maclaurin series from (a) gives $\\tan(1 - e^{-0.1}) \\approx 0.1 - \\frac{1}{2}(0.1)^2 + \\frac{1}{2}(0.1)^3 = 0.09550$ (5 d.p.) [A1].\n**ECF:** Follow through from your explicit $y(x)$ in (b) and series in (a): award B1 ft for the limit as $x \\to \\infty$ and A1 ft for evaluating your series at $x = 0.1$ to 5 d.p.`
  },

  // -------------------------------------------------------------------------
  // 6. 9758-6.1: Probability, Permutations & Combinations
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.1-1',
    pillar: 'h2math',
    moduleCode: '9758-6.1',
    courseName: 'Probability, Permutations & Combinations',
    tier: 'technical',
    marks: 4,
    question: `All $8$ letters of the word \`GEOMETRY\` are arranged in a row.\n(a) [2m] Find the number of arrangements in which the two \`E\`s are not adjacent.\n(b) [2m] Find the number of arrangements in which no two vowels (\`E\`, \`E\`, \`O\`) are adjacent.`,
    rubric: 'Use complement counting for non-adjacent identical letters, and slotting into consonant gaps for separated vowels.',
    modelSolution: `(a) Total arrangements of the $8$ letters (with two \`E\`s) $= \\frac{8!}{2!} = 20\\,160$; treating \`EE\` as a single unit gives $7! = 5040$ adjacent arrangements [M1].\nNumber of arrangements with the two \`E\`s not adjacent $= 20\\,160 - 5040 = 15\\,120$ [A1].\n\n(b) Arrange the $5$ distinct consonants (\`G, M, T, R, Y\`) in $5! = 120$ ways, creating $6$ gaps. Choose $3$ gaps for the vowels and arrange \`E, E, O\` in $\\binom{6}{3} \\times \\frac{3!}{2!} = 60$ ways [M1].\nTotal arrangements $= 120 \\times 60 = 7200$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'pe-9758-6.1-2',
    pillar: 'h2math',
    moduleCode: '9758-6.1',
    courseName: 'Probability, Permutations & Combinations',
    tier: 'prelim',
    marks: 8,
    question: `A warehouse security system uses two independent sensors, $A$ and $B$. When an intrusion occurs, sensor $A$ triggers with probability $0.85$ and sensor $B$ triggers with probability $0.75$. When no intrusion occurs, sensor $A$ gives a false alarm with probability $0.04$ and sensor $B$ gives a false alarm with probability $0.05$, independently. On any given night, an intrusion occurs with probability $0.02$.\n(a) [2m] Find the probability that at least one sensor triggers on a given night, given that an intrusion occurs.\n(b) [3m] Find the probability that at least one sensor triggers on a randomly chosen night.\n(c) [3m] Given that both sensors triggered on a particular night, find the probability that an intrusion actually occurred, giving your answer correct to 4 significant figures.`,
    rubric: 'Apply complement rule for independent sensors, law of total probability, and Bayes theorem for posterior intrusion probability.',
    modelSolution: `(a) Given an intrusion ($I$), $A$ and $B$ act independently, so $P(A \\cup B \\mid I) = 1 - P(A' \\mid I)P(B' \\mid I) = 1 - (0.15)(0.25)$ [M1]\n$= 0.9625$ [A1].\n\n(b) Given no intrusion ($I'$), $P(A \\cup B \\mid I') = 1 - (0.96)(0.95) = 0.088$ [M1].\nBy the law of total probability, $P(A \\cup B) = P(I)P(A \\cup B \\mid I) + P(I')P(A \\cup B \\mid I') = (0.02)(0.9625) + (0.98)(0.088)$ [M1]\n$= 0.01925 + 0.08624 = 0.10549$ [A1].\n**ECF:** Follow through from your $P(A \\cup B \\mid I)$ in (a): award M1 for $P(A \\cup B \\mid I')$, M1 ft for total probability combination, and A1 ft for the final probability.\n\n(c) $P(I \\cap A \\cap B) = (0.02)(0.85)(0.75) = 0.01275$ [M1].\n$P(A \\cap B) = 0.01275 + (0.98)(0.04)(0.05) = 0.01275 + 0.00196 = 0.01471$ [M1].\nHence $P(I \\mid A \\cap B) = \\frac{0.01275}{0.01471} = 0.8668$ (4 s.f.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 7. 9758-6.2: Discrete Random Variables & Binomial Distribution
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.2-1',
    pillar: 'h2math',
    moduleCode: '9758-6.2',
    courseName: 'Discrete Random Variables & Binomial Distribution',
    tier: 'intermediate',
    marks: 5,
    question: `A discrete random variable $X$ has probability distribution given by\n$$P(X = x) = k(4 - x) \\quad \\text{for } x = 1, 2, 3, \\qquad P(X = 4) = 2k,$$\nwhere $k$ is a constant.\n(a) [2m] Find the exact values of $k$ and $E(X)$.\n(b) [3m] Find the exact value of $\\text{Var}(3X - 2)$.`,
    rubric: 'Normalise probability mass function to find k, compute E(X) and E(X^2), and apply variance scaling Var(3X - 2) = 9 Var(X).',
    modelSolution: `(a) Summing probabilities to $1$: $k(3 + 2 + 1) + 2k = 8k = 1 \\implies k = \\frac{1}{8}$ [B1].\n$E(X) = 1\\left(\\frac{3}{8}\\right) + 2\\left(\\frac{2}{8}\\right) + 3\\left(\\frac{1}{8}\\right) + 4\\left(\\frac{2}{8}\\right) = \\frac{18}{8} = \\frac{9}{4}$ [A1].\n\n(b) $E(X^2) = 1\\left(\\frac{3}{8}\\right) + 4\\left(\\frac{2}{8}\\right) + 9\\left(\\frac{1}{8}\\right) + 16\\left(\\frac{2}{8}\\right) = \\frac{52}{8} = \\frac{13}{2}$ [M1].\n$\\text{Var}(X) = E(X^2) - [E(X)]^2 = \\frac{13}{2} - \\frac{81}{16} = \\frac{23}{16}$ [M1].\nHence $\\text{Var}(3X - 2) = 9\\text{Var}(X) = \\frac{207}{16}$ (or $12.9375$) [A1].\n**ECF:** Follow through from your $k$ and $E(X)$ in (a): award M1 ft for $E(X^2)$, M1 ft for $\\text{Var}(X)$, and A1 ft for $9\\text{Var}(X)$.`
  },
  {
    id: 'pe-9758-6.2-2',
    pillar: 'h2math',
    moduleCode: '9758-6.2',
    courseName: 'Discrete Random Variables & Binomial Distribution',
    tier: 'prelim',
    marks: 8,
    question: `A bakery packs pastries into boxes of $12$. Each pastry independently has a constant probability $0.15$ of having a cracked glaze.\n(a) [2m] Find the probability (to 4 decimal places) that a randomly chosen box contains at most $2$ pastries with a cracked glaze.\n(b) [3m] A box is rejected if it contains more than $2$ pastries with a cracked glaze. In a batch of $20$ independently packed boxes, find the probability (to 4 decimal places) that at least $4$ boxes are rejected.\n(c) [3m] On another production line, each pastry independently has an unknown probability $p$ of having a cracked glaze. Given that a box of $12$ pastries has probability $0.85$ of containing at least one pastry with a cracked glaze, find $p$ (to 4 decimal places), and calculate the expected total number of cracked-glaze pastries in $20$ such boxes (to 1 decimal place).`,
    rubric: 'Model cracked pastries and rejected boxes as nested Binomial variables, then solve the complementary probability equation for unknown p.',
    modelSolution: `(a) Let $X$ be the number of cracked-glaze pastries in a box; then $X \\sim B(12, 0.15)$ [M1].\n$P(X \\le 2) = 0.7358$ (4 d.p.) [A1].\n\n(b) Rejection probability per box is $q = P(X > 2) = 1 - 0.735818 = 0.264182$ [B1].\nLet $Y \\sim B(20, 0.264182)$ be the number of rejected boxes in a batch of $20$ [M1].\n$P(Y \\ge 4) = 1 - P(Y \\le 3) = 1 - 0.184940 = 0.8151$ (4 d.p.) [A1].\n**ECF:** Follow through from your $P(X \\le 2)$ in (a): award B1 ft for $q = 1 - P(X \\le 2)$, M1 ft for $Y \\sim B(20, q)$, and A1 ft for $P(Y \\ge 4)$ to 4 d.p.\n\n(c) $P(\\text{at least } 1 \\text{ cracked}) = 1 - (1 - p)^{12} = 0.85 \\implies (1 - p)^{12} = 0.15$ [M1].\nSolving gives $p = 1 - 0.15^{1/12} = 0.1462$ (4 d.p.) [A1].\nIn $20$ boxes ($240$ pastries), expected cracked-glaze pastries $= 240 \\times 0.146230 = 35.1$ (1 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 8. 9758-6.3: Normal Distribution & Linear Combinations
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.3-1',
    pillar: 'h2math',
    moduleCode: '9758-6.3',
    courseName: 'Normal Distribution & Linear Combinations',
    tier: 'technical',
    marks: 4,
    question: `A continuous random variable $X$ follows $N(\\mu, \\sigma^2)$ with $P(X > 85) = 0.11507$ and $P(X < 59) = 0.08076$.\n(a) [3m] Find the values of $\\mu$ and $\\sigma$ to the nearest integer.\n(b) [1m] Using these integer values, find $P(65 < X < 80)$ correct to 4 decimal places.`,
    rubric: 'Standardise upper and lower tail probabilities to solve linear equations for mu and sigma, then compute an interval probability.',
    modelSolution: `(a) Standardising: $\\frac{85 - \\mu}{\\sigma} = \\Phi^{-1}(1 - 0.11507) = 1.2000$ and $\\frac{59 - \\mu}{\\sigma} = \\Phi^{-1}(0.08076) = -1.4000$ [M1].\nSubtracting gives $\\frac{26}{\\sigma} = 2.6000 \\implies \\sigma = 10$ [M1].\nSubstituting back: $\\mu = 85 - 1.2(10) = 73$ [A1].\n\n(b) With $X \\sim N(73, 10^2)$, $P(65 < X < 80) = P(-0.8 < Z < 0.7) = 0.5462$ (4 d.p.) [A1].\n**ECF:** Follow through from your integer $\\mu$ and $\\sigma > 0$ in (a): award A1 ft for $P(65 < X < 80)$ to 4 d.p.`
  },
  {
    id: 'pe-9758-6.3-2',
    pillar: 'h2math',
    moduleCode: '9758-6.3',
    courseName: 'Normal Distribution & Linear Combinations',
    tier: 'prelim',
    marks: 9,
    question: `A ceramics studio produces mugs with mass $M \\sim N(310, 12^2)\\text{ g}$ and coasters with mass $C \\sim N(80, 4^2)\\text{ g}$, independently.\n(a) [3m] Find the probability (to 4 decimal places) that the total mass of $3$ randomly chosen mugs exceeds $950\\text{ g}$.\n(b) [3m] Find the probability (to 4 decimal places) that the mass of one randomly chosen mug exceeds $4$ times the mass of one randomly chosen coaster by more than $5\\text{ g}$.\n(c) [3m] A gift set consists of $2$ independent mugs, $2$ independent coasters, and a rigid box of fixed mass $50\\text{ g}$. Find the mass $k$ (to 2 decimal places) such that $95\\%$ of gift sets weigh less than $k\\text{ g}$.`,
    rubric: 'Distinguish sum of independent variables from scalar multiples in Normal linear combinations and compute a 95th percentile.',
    modelSolution: `(a) Let $S = M_1 + M_2 + M_3$. By independence, $E(S) = 3(310) = 930$ and $\\text{Var}(S) = 3(12^2) = 432$, so $S \\sim N(930, 432)$ [M1].\nStandardising: $P(S > 950) = P\\left(Z > \\frac{20}{\\sqrt{432}}\\right)$ [M1]\n$= 0.1680$ (4 d.p.) [A1].\n\n(b) Let $D = M - 4C$. Then $E(D) = 310 - 4(80) = -10$ and $\\text{Var}(D) = 12^2 + 4^2(4^2) = 144 + 256 = 400$, so $D \\sim N(-10, 20^2)$ [M1].\n$P(M > 4C + 5) = P(D > 5) = P\\left(Z > \\frac{5 - (-10)}{20}\\right) = P(Z > 0.75)$ [M1]\n$= 0.2266$ (4 d.p.) [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) Let $T = M_1 + M_2 + C_1 + C_2 + 50$. Then $E(T) = 620 + 160 + 50 = 830$ and $\\text{Var}(T) = 2(12^2) + 2(4^2) = 320$, so $T \\sim N(830, 320)$ [M1].\nRequire $P(T < k) = 0.95 \\implies \\frac{k - 830}{\\sqrt{320}} = \\Phi^{-1}(0.95) = 1.64485$ [M1].\nHence $k = 830 + 1.64485\\sqrt{320} = 859.42\\text{ g}$ (2 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 9. 9758-6.4: Sampling, Unbiased Estimates & Central Limit Theorem
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.4-1',
    pillar: 'h2math',
    moduleCode: '9758-6.4',
    courseName: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    tier: 'technical',
    marks: 4,
    question: `A random sample of $60$ observations of a variable $X$ is summarised using $w = x - 50$, giving $\\sum w = 90$ and $\\sum w^2 = 1433$.\n(a) [2m] Calculate an unbiased estimate of the population mean $\\mu$.\n(b) [2m] Calculate the exact unbiased estimate of the population variance $\\sigma^2$.`,
    rubric: 'Uncode sample mean from shifted data and compute exact unbiased variance s^2 with divisor n - 1 = 59.',
    modelSolution: `(a) $\\bar{w} = \\frac{90}{60} = 1.5$ [M1].\nHence the unbiased estimate of $\\mu$ is $\\bar{x} = 50 + 1.5 = 51.5$ [A1].\n\n(b) Since shifting leaves variance unchanged, $s_x^2 = s_w^2 = \\frac{1}{59}\\left(1433 - \\frac{90^2}{60}\\right)$ [M1]\n$= \\frac{1433 - 135}{59} = \\frac{1298}{59} = 22$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'pe-9758-6.4-2',
    pillar: 'h2math',
    moduleCode: '9758-6.4',
    courseName: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    tier: 'prelim',
    marks: 9,
    question: `The delivery time $T_A$ (in minutes) at Branch A of a courier service has a right-skewed distribution with mean $32.0$ and standard deviation $6.0$.\n(a) [3m] Estimate the probability (to 4 decimal places) that the mean delivery time of a random sample of $36$ orders from Branch A lies between $30.5$ and $33.2$ minutes, justifying your method.\n(b) [3m] At an independent Branch B, delivery times $T_B$ follow an unknown distribution with mean $30.5$ and standard deviation $5.6$ minutes. Random samples of $36$ orders from Branch A and $64$ orders from Branch B are taken. Estimate the probability (to 4 decimal places) that Branch A's sample mean exceeds Branch B's sample mean by more than $3.0$ minutes.\n(c) [3m] Find the least sample size $n$ at Branch A such that the probability that the sample mean delivery time lies within $1.0$ minute of $32.0$ is at least $0.95$.`,
    rubric: 'Justify CLT for large samples, evaluate interval and two-sample difference probabilities, and solve for minimum sample size.',
    modelSolution: `(a) Since $n = 36$ is large, by the Central Limit Theorem $\\bar{T}_A \\sim N\\left(32.0, \\frac{6.0^2}{36}\\right) = N(32.0, 1)$ approximately [B1].\n$P(30.5 < \\bar{T}_A < 33.2) \\approx P(-1.5 < Z < 1.2)$ [M1]\n$= 0.8181$ (4 d.p.) [A1].\n\n(b) Since $n_B = 64$ is also large, by CLT $\\bar{T}_B \\sim N\\left(30.5, \\frac{5.6^2}{64}\\right) = N(30.5, 0.49)$ approximately, independent of $\\bar{T}_A$ [B1].\nThus $\\bar{T}_A - \\bar{T}_B \\sim N(32.0 - 30.5,\\; 1 + 0.49) = N(1.5, 1.49)$ approximately [M1].\n$P(\\bar{T}_A - \\bar{T}_B > 3.0) \\approx P\\left(Z > \\frac{1.5}{\\sqrt{1.49}}\\right) = 0.1096$ (4 d.p.) [A1].\n**ECF:** Follow through from your distribution of $\\bar{T}_A$ in (a): award B1 for $\\bar{T}_B$ via CLT, M1 ft for $\\bar{T}_A - \\bar{T}_B$, and A1 ft for the tail probability to 4 d.p.\n\n(c) By CLT for large $n$, $\\bar{T}_A \\sim N\\left(32.0, \\frac{36}{n}\\right)$ approximately. Require $P(|\\bar{T}_A - 32.0| \\le 1.0) \\ge 0.95 \\iff P\\left(|Z| \\le \\frac{\\sqrt{n}}{6}\\right) \\ge 0.95$ [M1].\nThus $\\frac{\\sqrt{n}}{6} \\ge \\Phi^{-1}(0.975) = 1.95996 \\implies n \\ge (11.7598)^2 = 138.29$ [M1].\nHence the least sample size is $n = 139$ [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 10. 9758-6.5: Hypothesis Testing (z-Tests)
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.5-1',
    pillar: 'h2math',
    moduleCode: '9758-6.5',
    courseName: 'Hypothesis Testing (z-Tests)',
    tier: 'technical',
    marks: 4,
    question: `A tea manufacturer claims that the mean mass of loose tea in its pouches is $18.0\\text{ g}$. A consumer watchdog weighs a random sample of $50$ pouches and obtains a sample mean of $17.4\\text{ g}$ and an unbiased variance estimate of $4.5\\text{ g}^2$. Carry out a hypothesis test at the $5\\%$ significance level to determine whether there is sufficient evidence that the mean mass is less than $18.0\\text{ g}$.`,
    rubric: 'State one-tailed hypotheses, compute large-sample z-statistic using s^2 and CLT, find p-value, and conclude in context.',
    modelSolution: `Let $\\mu$ be the population mean mass (in g) of tea in a pouch. Test $H_0: \\mu = 18.0$ against $H_1: \\mu < 18.0$ (1-tailed, $\\alpha = 0.05$) [B1].\nUnder $H_0$, since $n = 50$ is large, by CLT $\\bar{X} \\sim N\\left(18.0, \\frac{4.5}{50}\\right) = N(18.0, 0.09)$ approximately, giving test statistic $z = \\frac{17.4 - 18.0}{0.3} = -2.0000$ [M1].\nThe $p$-value is $P(Z < -2.0) = 0.0228$ (4 d.p.) [A1].\nSince $0.0228 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the mean mass is less than $18.0\\text{ g}$ [A1].`
  },
  {
    id: 'pe-9758-6.5-2',
    pillar: 'h2math',
    moduleCode: '9758-6.5',
    courseName: 'Hypothesis Testing (z-Tests)',
    tier: 'prelim',
    marks: 9,
    question: `The operating life $L$ (in hours) of a rechargeable sensor battery is modelled by $N(\\mu, 1.8^2)$, where historically $\\mu = 24.0\\text{ hours}$.\n(a) [3m] Following a firmware update, an engineer tests a random sample of $9$ batteries. Find the set of values of the sample mean $\\bar{l}$ (to 2 decimal places) for which there is sufficient evidence at the $5\\%$ significance level that the mean operating life differs from $24.0\\text{ hours}$.\n(b) [4m] Suppose instead that the population variance after the update is unknown, and a new random sample of $50$ batteries yields $\\sum (l - 24) = -30$ and $\\sum (l - 24)^2 = 165$. Test at the $2\\%$ significance level whether the mean operating life has decreased from $24.0\\text{ hours}$.\n(c) [2m] State the range of significance levels $\\alpha\\%$ (giving the boundary to 2 decimal places) at which $H_0$ in (b) would not be rejected, and explain whether a normality assumption on $L$ was required in (b).`,
    rubric: 'Find two-tailed critical region for small known-variance sample, run large-sample one-tailed test from coded sums, and interpret p-value and CLT.',
    modelSolution: `(a) Test $H_0: \\mu = 24.0$ against $H_1: \\mu \\neq 24.0$ ($\\alpha = 0.05$). Under $H_0$, $\\bar{L} \\sim N\\left(24.0, \\frac{1.8^2}{9}\\right) = N(24.0, 0.36)$ [M1].\nReject $H_0$ iff $\\left|\\frac{\\bar{l} - 24.0}{0.6}\\right| > \\Phi^{-1}(0.975) = 1.95996$ [M1],\ngiving $\\bar{l} < 22.82$ or $\\bar{l} > 25.18$ (2 d.p.) [A1].\n\n(b) From the coded sums: $\\bar{l} = 24 + \\frac{-30}{50} = 23.4\\text{ hours}$ and $s^2 = \\frac{1}{49}\\left(165 - \\frac{(-30)^2}{50}\\right) = \\frac{147}{49} = 3\\text{ hours}^2$ [B1].\nTest $H_0: \\mu = 24.0$ against $H_1: \\mu < 24.0$ (1-tailed, $\\alpha = 0.02$) [B1].\nBy CLT ($n = 50$ large), under $H_0$, $z = \\frac{23.4 - 24.0}{\\sqrt{3/50}} = -2.4495$, giving $p$-value $= P(Z < -2.4495) = 0.00715$ (5 d.p.) [M1].\nSince $0.00715 < 0.02$, we reject $H_0$: there is sufficient evidence at the $2\\%$ significance level that the mean operating life has decreased [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) $H_0$ is not rejected whenever $\\frac{\\alpha}{100} \\le p\\text{-value} = 0.00715$, i.e. $0 < \\alpha \\le 0.71$ (to 2 d.p.) [A1].\nNo normality assumption on $L$ was required in (b) because $n = 50$ is large, so $\\bar{L}$ is approximately normal by the Central Limit Theorem [B1].\n**ECF:** Follow through from your $p$-value in (b): award A1 ft for $\\alpha\\% \\le p$-value to 2 d.p. and B1 for the CLT justification.`
  },

  // -------------------------------------------------------------------------
  // 11. 9758-6.6: Correlation & Linear Regression
  // -------------------------------------------------------------------------
  {
    id: 'pe-9758-6.6-1',
    pillar: 'h2math',
    moduleCode: '9758-6.6',
    courseName: 'Correlation & Linear Regression',
    tier: 'technical',
    marks: 4,
    question: `Six pairs of measurements $(x, y)$ are recorded:\n$$(2, 14.1),\\; (4, 11.8),\\; (6, 9.5),\\; (8, 7.4),\\; (10, 5.0),\\; (12, 2.8).$$\n(a) [2m] Calculate the product moment correlation coefficient $r$ (to 4 decimal places) and the equation of the regression line of $y$ on $x$ (coefficients to 4 significant figures).\n(b) [2m] Use your regression line to estimate $y$ when $x = 7$ (to 2 decimal places), and comment on the reliability of this estimate.`,
    rubric: 'Compute r and y-on-x regression line via GC, interpolate at x = 7, and justify reliability via range and |r|.',
    modelSolution: `(a) From GC: $r = -0.9999$ (4 d.p.) [B1],\nand the regression line of $y$ on $x$ is $y = 16.33 - 1.129x$ (4 s.f.) [B1].\n\n(b) When $x = 7$, $\\hat{y} = 16.3333 - 1.12857(7) = 8.43$ (2 d.p.) [A1].\nThe estimate is reliable because $x = 7$ lies within the observed data range $[2, 12]$ (interpolation) and $|r| = 0.9999$ is very close to $1$, indicating a strong linear relationship [B1].\n**ECF:** Follow through from your regression line in (a): award A1 ft for substituting $x = 7$ accurately and B1 for the interpolation and $|r|$ justification.`
  },
  {
    id: 'pe-9758-6.6-2',
    pillar: 'h2math',
    moduleCode: '9758-6.6',
    courseName: 'Correlation & Linear Regression',
    tier: 'prelim',
    marks: 8,
    question: `A physicist measures the pressure $y$ (in kPa) of a gas sample at six different volumes $x$ (in litres):\n$$(x, y) = (1, 24.2),\\; (2, 14.1),\\; (3, 10.6),\\; (4, 8.9),\\; (5, 8.0),\\; (6, 7.3).$$\n(a) [2m] Calculate the product moment correlation coefficient between $x$ and $y$, and between $\\frac{1}{x}$ and $y$ (both to 4 decimal places), and state with justification which model fits the data better.\n(b) [2m] Using the better model, find the regression equation of $y$ on $\\frac{1}{x}$, giving coefficients to 4 significant figures.\n(c) [2m] Use your equation in (b) to estimate the pressure when $x = 2.5\\text{ litres}$ and the volume when $y = 12.0\\text{ kPa}$ (both to 2 decimal places).\n(d) [2m] Explain why the model in (b) should not be used to estimate the pressure when $x = 0.1\\text{ litres}$, and interpret the constant term in your regression equation.`,
    rubric: 'Compare linear vs reciprocal correlation, fit y on 1/x regression, compute forward/inverse predictions, and interpret extrapolation and asymptote.',
    modelSolution: `(a) From GC: between $x$ and $y$, $r_1 = -0.8773$; between $\\frac{1}{x}$ and $y$, $r_2 = 1.0000$ [B1].\nSince $|r_2| = 1.0000$ is much closer to $1$ than $|r_1| = 0.8773$, the reciprocal model ($y$ linear in $\\frac{1}{x}$) fits the data much better [B1].\n\n(b) Transform to $u = \\frac{1}{x}$ and perform least-squares linear regression of $y$ on $u$ via GC [M1], obtaining $y = 3.887 + \\frac{20.32}{x}$ (4 s.f.) [A1].\n**ECF:** Independent of (a) since $y$ on $\\frac{1}{x}$ is specified here.\n\n(c) When $x = 2.5$: $\\hat{y} = 3.8866 + \\frac{20.3185}{2.5} = 12.01\\text{ kPa}$ (2 d.p.) [A1].\nWhen $y = 12.0$: $12.0 = 3.8866 + \\frac{20.3185}{x} \\implies x = \\frac{20.3185}{8.1134} = 2.50\\text{ litres}$ (2 d.p.) [A1].\n**ECF:** Follow through from your $y = a + b/x$ in (b): award A1 ft for $a + b/2.5$ and A1 ft for $b/(12.0 - a)$ to 2 d.p.\n\n(d) $x = 0.1$ lies far outside the observed range $[1, 6]$ (so $\\frac{1}{x} = 10$ is far outside $[\\frac{1}{6}, 1]$), making the prediction an unreliable extrapolation where the physical relationship may break down [B1].\nThe constant term $3.887\\text{ kPa}$ represents the limiting (asymptotic) background pressure approached as the volume $x$ becomes very large ($x \\to \\infty$) [B1].\n**ECF:** Follow through from your constant term $a$ in (b) for the interpretation; no other ECF needed.`
  },

  // =========================================================================
  // H2 FURTHER MATHEMATICS (9649) — 8 TOPICS × 2 = 16 QUESTIONS
  // =========================================================================

  // -------------------------------------------------------------------------
  // 12. 9649-1: Polar Complex Numbers, de Moivre & Polar Curves
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-1-1',
    pillar: 'h2fm',
    moduleCode: '9649-1',
    courseName: 'Polar Complex Numbers, de Moivre & Polar Curves',
    tier: 'technical',
    marks: 4,
    question: `(a) [2m] Express $z = -1 + \\sqrt{3}\\,i$ in the exponential form $r e^{i\\theta}$, where $r > 0$ and $-\\pi < \\theta \\le \\pi$.\n(b) [2m] Hence find the exact Cartesian form of $z^5$.`,
    rubric: 'Convert z to modulus-argument exponential form and apply de Moivre theorem to evaluate z^5.',
    modelSolution: `(a) $r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = 2$ [B1].\nSince $z$ lies in the second quadrant, $\\theta = \\pi - \\tan^{-1}(\\sqrt{3}) = \\frac{2\\pi}{3}$, so $z = 2e^{i\\frac{2\\pi}{3}}$ [A1].\n\n(b) By de Moivre's theorem, $z^5 = 2^5 e^{i\\frac{10\\pi}{3}} = 32 e^{-i\\frac{2\\pi}{3}}$ [M1]\n$= 32\\left(-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i\\right) = -16 - 16\\sqrt{3}\\,i$ [A1].\n**ECF:** Follow through from your $r$ and $\\theta$ in (a): award M1 ft for $r^5 e^{i(5\\theta)}$ and A1 ft for converting to exact Cartesian form.`
  },
  {
    id: 'pe-9649-1-2',
    pillar: 'h2fm',
    moduleCode: '9649-1',
    courseName: 'Polar Complex Numbers, de Moivre & Polar Curves',
    tier: 'prelim',
    marks: 9,
    question: `A curve $C$ has polar equation $r = 2 + \\cos\\theta$ for $0 \\le \\theta < 2\\pi$.\n(a) [3m] Find the exact area enclosed by $C$.\n(b) [4m] Find the exact value of $\\theta \\in [0, \\pi]$ at which the tangent to $C$ is parallel to the initial line.\n(c) [2m] The half-lines $\\theta = \\frac{\\pi}{3}$ and $\\theta = \\frac{4\\pi}{3}$ intersect $C$ at $P$ and $Q$ respectively. Find the exact length of the chord $PQ$.`,
    rubric: 'Integrate polar area using double-angle identity, solve dy/dtheta = 0 with dx/dtheta != 0 for horizontal tangent, and sum opposite polar radii.',
    modelSolution: `(a) Since $r = 2 + \\cos\\theta > 0$ for all $\\theta$, the enclosed area is $A = \\frac{1}{2}\\int_0^{2\\pi} (2 + \\cos\\theta)^2\\,d\\theta = \\frac{1}{2}\\int_0^{2\\pi} \\left(4 + 4\\cos\\theta + \\frac{1 + \\cos 2\\theta}{2}\\right)d\\theta$ [M1].\nIntegrating: $A = \\frac{1}{2}\\left[\\frac{9}{2}\\theta + 4\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^{2\\pi}$ [M1]\n$= \\frac{1}{2}(9\\pi) = \\frac{9\\pi}{2}$ [A1].\n\n(b) In Cartesian coordinates, $y = r\\sin\\theta = 2\\sin\\theta + \\sin\\theta\\cos\\theta = 2\\sin\\theta + \\frac{1}{2}\\sin 2\\theta$ [M1].\nDifferentiating: $\\frac{dy}{d\\theta} = 2\\cos\\theta + \\cos 2\\theta = 2\\cos^2\\theta + 2\\cos\\theta - 1 = 0$ [M1].\nSolving the quadratic in $\\cos\\theta$ gives $\\cos\\theta = \\frac{-2 \\pm \\sqrt{12}}{4} = \\frac{-1 \\pm \\sqrt{3}}{2}$ [M1].\nSince $-1 \\le \\cos\\theta \\le 1$, reject $\\frac{-1 - \\sqrt{3}}{2} < -1$; at $\\theta = \\cos^{-1}\\left(\\frac{\\sqrt{3} - 1}{2}\\right) \\in (0, \\pi)$, $\\frac{dx}{d\\theta} = -2\\sin\\theta(1 + \\cos\\theta) \\neq 0$, so this is the unique exact value [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) At $\\theta = \\frac{\\pi}{3}$, $r_P = 2 + \\frac{1}{2} = \\frac{5}{2}$; at $\\theta = \\frac{4\\pi}{3}$, $r_Q = 2 - \\frac{1}{2} = \\frac{3}{2}$ [M1].\nSince $\\frac{4\\pi}{3} - \\frac{\\pi}{3} = \\pi$, $P$, the pole $O$, and $Q$ are collinear with $O$ between $P$ and $Q$, so $PQ = r_P + r_Q = \\frac{5}{2} + \\frac{3}{2} = 4$ [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 13. 9649-2: Integral Geometry & Numerical Methods
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-2-1',
    pillar: 'h2fm',
    moduleCode: '9649-2',
    courseName: 'Integral Geometry & Numerical Methods',
    tier: 'intermediate',
    marks: 5,
    question: `A curve $C$ has equation $y = \\frac{1}{3}(x^2 + 2)^{3/2}$ for $0 \\le x \\le 3$.\n(a) [3m] Find the exact arc length of $C$.\n(b) [2m] Find the exact surface area generated when $C$ is rotated through $2\\pi$ radians about the $y$-axis.`,
    rubric: 'Simplify 1 + (dy/dx)^2 into a perfect square to integrate exact arc length and surface area of revolution about the y-axis.',
    modelSolution: `(a) $\\frac{dy}{dx} = x(x^2 + 2)^{1/2}$, so $1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + x^2(x^2 + 2) = x^4 + 2x^2 + 1 = (x^2 + 1)^2$ [M1].\nThus arc length $s = \\int_0^3 (x^2 + 1)\\,dx = \\left[\\frac{x^3}{3} + x\\right]_0^3$ [M1]\n$= 9 + 3 = 12$ [A1].\n\n(b) Surface area about the $y$-axis: $S = 2\\pi \\int_0^3 x\\sqrt{1 + (y')^2}\\,dx = 2\\pi \\int_0^3 x(x^2 + 1)\\,dx = 2\\pi\\left[\\frac{x^4}{4} + \\frac{x^2}{2}\\right]_0^3$ [M1]\n$= 2\\pi\\left(\\frac{81}{4} + \\frac{9}{2}\\right) = \\frac{99\\pi}{2}$ [A1].\n**ECF:** Follow through from your $\\sqrt{1 + (y')^2}$ in (a): award M1 ft for $2\\pi \\int_0^3 x\\sqrt{1 + (y')^2}\\,dx$ and A1 ft for exact evaluation.`
  },
  {
    id: 'pe-9649-2-2',
    pillar: 'h2fm',
    moduleCode: '9649-2',
    courseName: 'Integral Geometry & Numerical Methods',
    tier: 'prelim',
    marks: 8,
    question: `The equation $f(x) = x^3 - 3x + 1 = 0$ has a unique root $\\alpha$ in the interval $(0, 1)$.\n(a) [2m] Verify that $\\alpha \\in (0.3, 0.4)$, and perform two iterations of the Newton-Raphson method starting from $x_0 = 0.35$ to estimate $\\alpha$ to 6 decimal places.\n(b) [3m] Consider the fixed-point iteration $x_{n+1} = g(x_n)$ where $g(x) = \\frac{x^3 + 1}{3}$. Explain why this iteration converges to $\\alpha$ from any starting value near $\\alpha$, and justify whether the convergence is staircase or cobweb.\n(c) [3m] Use Simpson's rule with $4$ equal sub-intervals to estimate the arc length $\\int_0^1 \\sqrt{1 + x^4}\\,dx$ of the curve $y = g(x)$ from $x = 0$ to $x = 1$, giving your answer to 5 decimal places.`,
    rubric: 'Apply IVT and Newton-Raphson, analyse fixed-point convergence via g\'(alpha), and evaluate arc length integral via Simpson rule.',
    modelSolution: `(a) $f(0.3) = 0.127 > 0$ and $f(0.4) = -0.136 < 0$; since $f$ is continuous, $\\alpha \\in (0.3, 0.4)$ by sign change [B1].\nUsing $x_{n+1} = x_n - \\frac{x_n^3 - 3x_n + 1}{3x_n^2 - 3}$ with $x_0 = 0.35$: $x_1 = 0.347293$ and $x_2 = 0.347296$ (6 d.p.) [A1].\n\n(b) $g(\\alpha) = \\alpha \\iff \\alpha^3 - 3\\alpha + 1 = 0$, so $\\alpha$ is a fixed point of $g$ [B1].\nDifferentiating: $g'(x) = x^2$. Near $\\alpha \\approx 0.3473$, $|g'(\\alpha)| = \\alpha^2 \\approx 0.1206 < 1$, so the iteration converges locally to $\\alpha$ [M1].\nSince $0 < g'(\\alpha) < 1$, successive iterates approach $\\alpha$ monotonically from one side, giving staircase convergence [A1].\n**ECF:** Follow through from your $\\alpha$ in (a): award B1 for fixed-point equivalence, M1 for $g'(x) = x^2$ and $|g'(\\alpha)| < 1$, and A1 for staircase convergence justified by $g'(\\alpha) > 0$.\n\n(c) With $n = 4$ strips on $[0, 1]$, $h = 0.25$. Letting $h(x) = \\sqrt{1 + x^4}$:\n$h(0) = 1$, $h(0.25) = 1.001951$, $h(0.5) = 1.030776$, $h(0.75) = 1.147347$, $h(1) = 1.414214$ [M1].\nBy Simpson's rule: $\\int_0^1 \\sqrt{1 + x^4}\\,dx \\approx \\frac{0.25}{3}\\left[1 + 4(1.001951 + 1.147347) + 2(1.030776) + 1.414214\\right]$ [M1]\n$= 1.08941$ (5 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 14. 9649-3: Multivariable Calculus (Functions of Two Variables)
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-3-1',
    pillar: 'h2fm',
    moduleCode: '9649-3',
    courseName: 'Multivariable Calculus (Functions of Two Variables)',
    tier: 'intermediate',
    marks: 5,
    question: `A surface is defined by $z = f(x, y) = e^{2x}\\sin(x - 3y)$.\n(a) [3m] Find $\\frac{\\partial z}{\\partial x}$, $\\frac{\\partial z}{\\partial y}$, and $\\frac{\\partial^2 z}{\\partial x\\,\\partial y}$.\n(b) [2m] Find the equation of the tangent plane to the surface at the origin $(0, 0, 0)$.`,
    rubric: 'Compute first-order and mixed second-order partial derivatives via product and chain rules, then form the tangent plane.',
    modelSolution: `(a) $\\frac{\\partial z}{\\partial x} = e^{2x}\\left[2\\sin(x - 3y) + \\cos(x - 3y)\\right]$ [A1].\n$\\frac{\\partial z}{\\partial y} = -3e^{2x}\\cos(x - 3y)$ [A1].\n$\\frac{\\partial^2 z}{\\partial x\\,\\partial y} = \\frac{\\partial}{\\partial x}\\left(-3e^{2x}\\cos(x - 3y)\\right) = -3e^{2x}\\left[2\\cos(x - 3y) - \\sin(x - 3y)\\right]$ [A1].\n\n(b) At $(0, 0, 0)$: $f_x(0, 0) = 1$ and $f_y(0, 0) = -3$ [M1].\nThe tangent plane is $z - 0 = 1(x - 0) - 3(y - 0)$, i.e. $z = x - 3y$ [A1].\n**ECF:** Follow through from your $f_x$ and $f_y$ in (a): award M1 ft for evaluating $f_x(0, 0)$ and $f_y(0, 0)$, and A1 ft for $z = f_x(0,0)x + f_y(0,0)y$.`
  },
  {
    id: 'pe-9649-3-2',
    pillar: 'h2fm',
    moduleCode: '9649-3',
    courseName: 'Multivariable Calculus (Functions of Two Variables)',
    tier: 'prelim',
    marks: 9,
    question: `A function of two variables is defined by $f(x, y) = x^3 + y^3 - 3xy + 4$ for $x, y \\in \\mathbb{R}$.\n(a) [3m] Find the coordinates of all stationary points of $f$.\n(b) [4m] Determine the nature of each stationary point.\n(c) [2m] Use the linear approximation (total differential) at $(2, 1)$ to estimate the value of $f(2.03, 0.98)$.`,
    rubric: 'Solve simultaneous partial derivative equations for stationary points, classify via Hessian discriminant D = f_xx f_yy - f_xy^2, and apply linear approximation.',
    modelSolution: `(a) $f_x = 3x^2 - 3y = 0 \\implies y = x^2$ and $f_y = 3y^2 - 3x = 0 \\implies x = y^2$ [M1].\nSubstituting gives $x^4 - x = 0 \\implies x(x - 1)(x^2 + x + 1) = 0$, so $x = 0$ or $x = 1$ [M1].\nHence the stationary points are $(0, 0)$ and $(1, 1)$ [A1].\n\n(b) Second partial derivatives: $f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = -3$ [B1].\nThe discriminant is $D = f_{xx}f_{yy} - f_{xy}^2 = 36xy - 9$ [M1].\nAt $(0, 0)$: $D = -9 < 0$, so $(0, 0)$ is a saddle point [A1].\nAt $(1, 1)$: $D = 27 > 0$ and $f_{xx}(1, 1) = 6 > 0$, so $(1, 1)$ is a local minimum [A1].\n**ECF:** Follow through from your stationary points in (a): award B1 for $f_{xx}, f_{yy}, f_{xy}$, M1 for $D = f_{xx}f_{yy} - f_{xy}^2$, and A1 ft + A1 ft for classifying each point correctly.\n\n(c) At $(2, 1)$: $f(2, 1) = 8 + 1 - 6 + 4 = 7$, $f_x(2, 1) = 12 - 3 = 9$, and $f_y(2, 1) = 3 - 6 = -3$ [M1].\nWith $\\delta x = 0.03$ and $\\delta y = -0.02$: $f(2.03, 0.98) \\approx 7 + 9(0.03) + (-3)(-0.02) = 7.33$ [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 15. 9649-4: Linear Algebra, Recurrence Relations & Further DEs
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-4-1',
    pillar: 'h2fm',
    moduleCode: '9649-4',
    courseName: 'Linear Algebra, Recurrence Relations & Further DEs',
    tier: 'intermediate',
    marks: 5,
    question: `Consider the second-order differential equation\n$$\\frac{d^2y}{dx^2} - 4\\frac{dy}{dx} + 4y = 6e^{2x}.$$\n(a) [3m] Find the general solution of the differential equation.\n(b) [2m] Find the particular solution satisfying $y = 1$ and $\\frac{dy}{dx} = 5$ when $x = 0$.`,
    rubric: 'Solve repeated-root auxiliary equation, construct resonant particular integral Cx^2 e^(2x), and apply initial conditions.',
    modelSolution: `(a) Auxiliary equation: $m^2 - 4m + 4 = (m - 2)^2 = 0 \\implies m = 2$ (repeated), giving complementary function $y_c = (A + Bx)e^{2x}$ [B1].\nSince $e^{2x}$ and $xe^{2x}$ appear in $y_c$, try particular integral $y_p = Cx^2 e^{2x}$. Differentiating gives $y_p' = C(2x + 2x^2)e^{2x}$ and $y_p'' = C(2 + 8x + 4x^2)e^{2x}$, so $y_p'' - 4y_p' + 4y_p = 2Ce^{2x} = 6e^{2x} \\implies C = 3$ [M1].\nHence the general solution is $y = (A + Bx + 3x^2)e^{2x}$ [A1].\n\n(b) At $x = 0$, $y(0) = A = 1$ [B1].\nDifferentiating: $y' = (B + 6x)e^{2x} + 2(1 + Bx + 3x^2)e^{2x}$, so $y'(0) = B + 2 = 5 \\implies B = 3$, giving $y = (1 + 3x + 3x^2)e^{2x}$ [A1].\n**ECF:** Follow through from your general solution in (a): award B1 ft for finding $A$ from $y(0) = 1$ and A1 ft for finding $B$ from $y'(0) = 5$.`
  },
  {
    id: 'pe-9649-4-2',
    pillar: 'h2fm',
    moduleCode: '9649-4',
    courseName: 'Linear Algebra, Recurrence Relations & Further DEs',
    tier: 'prelim',
    marks: 9,
    question: `Let $\\mathbf{A} = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}$.\n(a) [4m] Find the eigenvalues and corresponding eigenvectors of $\\mathbf{A}$, and write $\\mathbf{A} = \\mathbf{P}\\mathbf{D}\\mathbf{P}^{-1}$, where $\\mathbf{D}$ is a diagonal matrix.\n(b) [3m] Two sequences $\\{x_n\\}$ and $\\{y_n\\}$ satisfy the coupled recurrence relations\n$$x_{n+1} = 4x_n - 2y_n, \\qquad y_{n+1} = x_n + y_n \\quad (n \\ge 0),$$\nwith $x_0 = 5$ and $y_0 = 3$. Find closed-form expressions for $x_n$ and $y_n$ in terms of $n$.\n(c) [2m] Evaluate $\\lim_{n \\to \\infty} \\frac{x_n}{y_n}$, and explain its geometric significance in relation to the eigenvectors of $\\mathbf{A}$.`,
    rubric: 'Diagonalise 2x2 matrix via eigen-decomposition, solve coupled linear recurrence via A^n = P D^n P^-1, and interpret the limiting ratio via the dominant eigenvector.',
    modelSolution: `(a) Characteristic equation: $\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (4 - \\lambda)(1 - \\lambda) + 2 = \\lambda^2 - 5\\lambda + 6 = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = 3$ [M1].\nFor $\\lambda_1 = 2$: $(2, -2)$ gives eigenvector $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$; for $\\lambda_2 = 3$: $(1, -2)$ gives $\\mathbf{v}_2 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ [M1].\nThus $\\mathbf{P} = \\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix}$ and $\\mathbf{D} = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ [A1],\nwith $\\mathbf{P}^{-1} = \\begin{pmatrix} -1 & 2 \\\\ 1 & -1 \\end{pmatrix}$ so $\\mathbf{A} = \\mathbf{P}\\mathbf{D}\\mathbf{P}^{-1}$ [A1].\n\n(b) Writing $\\mathbf{u}_{n+1} = \\mathbf{A}\\mathbf{u}_n$ gives $\\mathbf{u}_n = \\mathbf{A}^n \\mathbf{u}_0 = \\mathbf{P}\\mathbf{D}^n\\mathbf{P}^{-1}\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$ [M1].\nFirst compute $\\mathbf{P}^{-1}\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} -5 + 6 \\\\ 5 - 3 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$, so $\\mathbf{u}_n = \\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} 2^n \\\\ 2(3^n) \\end{pmatrix}$ [M1]\n$= \\begin{pmatrix} 2^n + 4(3^n) \\\\ 2^n + 2(3^n) \\end{pmatrix}$, hence $x_n = 2^n + 4(3^n)$ and $y_n = 2^n + 2(3^n)$ [A1].\n**ECF:** Follow through from your $\\mathbf{P}, \\mathbf{D}, \\mathbf{P}^{-1}$ in (a): award M1 for $\\mathbf{P}\\mathbf{D}^n\\mathbf{P}^{-1}\\mathbf{u}_0$, M1 ft for multiplying $\\mathbf{D}^n\\mathbf{P}^{-1}\\mathbf{u}_0$, and A1 ft for both closed forms.\n\n(c) Dividing numerator and denominator by $3^n$: $\\lim_{n \\to \\infty} \\frac{x_n}{y_n} = \\lim_{n \\to \\infty} \\frac{(2/3)^n + 4}{(2/3)^n + 2} = 2$ [A1].\nGeometrically, as $n \\to \\infty$ the state vector $\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$ aligns with the dominant eigenvector $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ corresponding to the larger eigenvalue $\\lambda = 3$, whose slope/component ratio is $\\frac{2}{1} = 2$ [B1].\n**ECF:** Follow through from your $x_n, y_n$ in (b): award A1 ft for the limit and B1 for linking it to the dominant eigenvector.`
  },

  // -------------------------------------------------------------------------
  // 16. 9649-3.1: Further Discrete RVs: Poisson & Geometric
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-3.1-1',
    pillar: 'h2fm',
    moduleCode: '9649-3.1',
    courseName: 'Further Discrete RVs: Poisson & Geometric',
    tier: 'technical',
    marks: 4,
    question: `Calls arrive at a technical helpline randomly and independently at a constant average rate of $2.4$ calls per $10$-minute period.\n(a) [2m] Find the probability (to 4 decimal places) that at least $3$ calls arrive in a randomly chosen $10$-minute period.\n(b) [2m] Find the probability (to 4 decimal places) that exactly $4$ calls arrive in a $20$-minute period, given that at least $1$ call arrives in the first $10$ minutes.`,
    rubric: 'Identify Poisson model for random independent arrivals, compute upper tail, and apply conditional probability across two independent 10-minute intervals.',
    modelSolution: `(a) Let $X$ be the number of calls in $10$ minutes; then $X \\sim \\text{Po}(2.4)$ [M1].\n$P(X \\ge 3) = 1 - P(X \\le 2) = 1 - 0.569709 = 0.4303$ (4 d.p.) [A1].\n\n(b) Let $X_1, X_2 \\sim \\text{Po}(2.4)$ independently for the two $10$-minute periods, so $X_1 + X_2 \\sim \\text{Po}(4.8)$. Then\n$$P(X_1 + X_2 = 4 \\mid X_1 \\ge 1) = \\frac{P(X_1 + X_2 = 4) - P(X_1 = 0)P(X_2 = 4)}{1 - P(X_1 = 0)}$$ [M1]\n$= \\frac{0.182029 - (0.090718)(0.125408)}{1 - 0.090718} = \\frac{0.170652}{0.909282} = 0.1877$ (4 d.p.) [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'pe-9649-3.1-2',
    pillar: 'h2fm',
    moduleCode: '9649-3.1',
    courseName: 'Further Discrete RVs: Poisson & Geometric',
    tier: 'prelim',
    marks: 8,
    question: `An archer shoots arrows independently at a target, hitting it with constant probability $0.3$ on each shot.\n(a) [2m] Find the probability (to 4 decimal places) that the archer achieves her first hit on the $4$th arrow, and state the expected number of arrows needed for the first hit.\n(b) [3m] Find the probability (to 4 decimal places) that the archer needs more than $6$ arrows to achieve her first hit, given that her first $2$ arrows miss.\n(c) [3m] Separately, surface defects on fibreglass sheets occur randomly and independently at a constant average rate of $1.5$ per square metre. Sheets of area $2\\text{ m}^2$ are inspected one by one, and a sheet with no defects is graded Premium. Find the probability (to 4 decimal places) that the $5$th sheet inspected is the first Premium sheet.`,
    rubric: 'Model waiting time to first success with Geometric distribution, apply memoryless property, and nest Poisson zero-defect probability inside a Geometric trial.',
    modelSolution: `(a) Let $N$ be the number of arrows until the first hit; then $N \\sim \\text{Geo}(0.3)$.\n$P(N = 4) = (0.7)^3(0.3) = 0.1029$ (4 d.p.) [A1].\n$E(N) = \\frac{1}{0.3} = \\frac{10}{3}$ (or $3.33$) [B1].\n\n(b) Require $P(N > 6 \\mid N > 2) = \\frac{P(N > 6)}{P(N > 2)}$ [M1]\n$= \\frac{0.7^6}{0.7^2} = 0.7^4$ (illustrating the memoryless property) [M1]\n$= 0.2401$ (4 d.p.) [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) Let $D$ be the number of defects on a $2\\text{ m}^2$ sheet; then $D \\sim \\text{Po}(3.0)$, so $p = P(D = 0) = e^{-3} = 0.049787$ [M1].\nLet $M \\sim \\text{Geo}(p)$ be the number of sheets inspected until the first Premium sheet [M1].\n$P(M = 5) = (1 - e^{-3})^4 e^{-3} = 0.0406$ (4 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 17. 9649-3.2: Continuous RVs, PDF/CDF, Uniform & Exponential
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-3.2-1',
    pillar: 'h2fm',
    moduleCode: '9649-3.2',
    courseName: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    tier: 'intermediate',
    marks: 5,
    question: `A continuous random variable $X$ has probability density function\n$$f(x) = \\begin{cases} k(3x - x^2), & 0 \\le x \\le 3, \\\\ 0, & \\text{otherwise}, \\end{cases}$$\nwhere $k$ is a constant.\n(a) [2m] Show that $k = \\frac{2}{9}$, and state the value of $E(X)$ by symmetry.\n(b) [3m] Find the exact values of $\\text{Var}(X)$ and $P(X > 2)$.`,
    rubric: 'Integrate PDF to normalise k, deduce E(X) from symmetry about x = 1.5, and integrate for Var(X) and upper-tail probability.',
    modelSolution: `(a) $\\int_0^3 k(3x - x^2)\\,dx = k\\left[\\frac{3}{2}x^2 - \\frac{1}{3}x^3\\right]_0^3 = k\\left(\\frac{27}{2} - 9\\right) = \\frac{9}{2}k = 1 \\implies k = \\frac{2}{9}$ [M1].\nSince $f(x) = \\frac{2}{9}x(3 - x)$ is symmetric about $x = \\frac{3}{2}$, $E(X) = \\frac{3}{2}$ [B1].\n\n(b) $E(X^2) = \\frac{2}{9}\\int_0^3 (3x^3 - x^4)\\,dx = \\frac{2}{9}\\left[\\frac{3}{4}x^4 - \\frac{1}{5}x^5\\right]_0^3 = \\frac{2}{9}\\left(\\frac{243}{4} - \\frac{243}{5}\\right) = \\frac{27}{10}$ [M1].\nThus $\\text{Var}(X) = \\frac{27}{10} - \\left(\\frac{3}{2}\\right)^2 = \\frac{27}{10} - \\frac{9}{4} = \\frac{9}{20}$ [A1].\n$P(X > 2) = \\frac{2}{9}\\int_2^3 (3x - x^2)\\,dx = \\frac{2}{9}\\left[\\frac{3}{2}x^2 - \\frac{1}{3}x^3\\right]_2^3 = \\frac{2}{9}\\left(\\frac{9}{2} - \\frac{10}{3}\\right) = \\frac{7}{27}$ [A1].\n**ECF:** Uses the given $k = \\frac{2}{9}$ from (a); if $E(X)$ in (a) differed, award A1 ft for $\\frac{27}{10} - [E(X)]^2$.`
  },
  {
    id: 'pe-9649-3.2-2',
    pillar: 'h2fm',
    moduleCode: '9649-3.2',
    courseName: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    tier: 'prelim',
    marks: 8,
    question: `The operating lifetime $T$ (in thousands of hours) of an LED driver has cumulative distribution function\n$$F(t) = \\begin{cases} 1 - e^{-0.4t}, & t \\ge 0, \\\\ 0, & t < 0. \\end{cases}$$\n(a) [2m] Find the median lifetime $m$ in exact form, and state the mean and variance of $T$.\n(b) [3m] Given that a driver has already operated for $3000$ hours without failure, find the probability (to 4 decimal places) that it lasts for at least another $2000$ hours, and name the property of $T$ illustrated.\n(c) [3m] Find the probability density function of $Y = T^2$ for $y > 0$, and evaluate $P(Y \\le 4)$ correct to 4 decimal places.`,
    rubric: 'Extract Exponential median/mean/variance from CDF, verify memoryless conditional survival, and derive transformed PDF of Y = T^2 via CDF method.',
    modelSolution: `(a) Setting $F(m) = 0.5$ gives $1 - e^{-0.4m} = 0.5 \\implies e^{-0.4m} = 0.5 \\implies m = \\frac{\\ln 2}{0.4} = \\frac{5}{2}\\ln 2$ (approx. $1.73$ thousand hours) [A1].\nRecognising $T \\sim \\text{Exp}(0.4)$, $E(T) = \\frac{1}{0.4} = 2.5$ and $\\text{Var}(T) = \\frac{1}{0.4^2} = 6.25$ [B1].\n\n(b) $P(T \\ge 5 \\mid T \\ge 3) = \\frac{P(T \\ge 5)}{P(T \\ge 3)} = \\frac{e^{-0.4(5)}}{e^{-0.4(3)}} = e^{-0.8}$ [M1]\n$= 0.4493$ (4 d.p.) [A1].\nSince $P(T \\ge 5 \\mid T \\ge 3) = P(T \\ge 2)$, this illustrates the memoryless property of the exponential distribution [B1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) For $y > 0$, the CDF of $Y = T^2$ is $G(y) = P(T^2 \\le y) = P(T \\le \\sqrt{y}) = 1 - e^{-0.4\\sqrt{y}}$ [M1].\nDifferentiating gives the PDF $g(y) = G'(y) = 0.4 e^{-0.4\\sqrt{y}} \\cdot \\frac{1}{2\\sqrt{y}} = \\frac{0.2}{\\sqrt{y}}e^{-0.4\\sqrt{y}}$ for $y > 0$ (and $0$ otherwise) [A1].\n$P(Y \\le 4) = G(4) = 1 - e^{-0.4(2)} = 1 - e^{-0.8} = 0.5507$ (4 d.p.) [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 18. 9649-3.3: Hypothesis Testing (t, Chi-Squared) & Confidence Intervals
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-3.3-1',
    pillar: 'h2fm',
    moduleCode: '9649-3.3',
    courseName: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals',
    tier: 'intermediate',
    marks: 5,
    question: `A random sample of $10$ alloy rods from a normally distributed population has tensile strengths (in MPa) with sample mean $\\bar{x} = 412.5$ and unbiased variance estimate $s^2 = 36.0$.\n(a) [3m] Construct a $95\\%$ confidence interval for the population mean tensile strength $\\mu$, giving endpoints to 2 decimal places.\n(b) [2m] Using your confidence interval in (a), state with justification the conclusion of a two-tailed test of $H_0: \\mu = 416.0$ against $H_1: \\mu \\neq 416.0$ at the $5\\%$ significance level.`,
    rubric: 'Use t-distribution with df = 9 for small normal sample with unknown variance to form 95% CI, then invert CI for 5% two-tailed test.',
    modelSolution: `(a) Since the population is normal with unknown variance and $n = 10$, use $t$-distribution with $\\nu = 9$: $t_{9, 0.025} = 2.2622$ [B1].\nThe $95\\%$ CI is $\\bar{x} \\pm t_{9, 0.025}\\frac{s}{\\sqrt{n}} = 412.5 \\pm 2.2622\\sqrt{\\frac{36.0}{10}}$ [M1]\n$= (408.21,\\; 416.79)\\text{ MPa}$ (2 d.p.) [A1].\n\n(b) Since the hypothesised value $\\mu_0 = 416.0$ lies inside the $95\\%$ confidence interval $(408.21, 416.79)$ [M1],\nwe do not reject $H_0$: there is insufficient evidence at the $5\\%$ significance level that the population mean tensile strength differs from $416.0\\text{ MPa}$ [A1].\n**ECF:** Follow through from your CI in (a): award M1 ft for checking whether $416.0$ lies inside your CI and A1 ft for the matching contextual conclusion.`
  },
  {
    id: 'pe-9649-3.3-2',
    pillar: 'h2fm',
    moduleCode: '9649-3.3',
    courseName: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals',
    tier: 'prelim',
    marks: 8,
    question: `A transport researcher surveys $200$ commuters and classifies each by commute mode and arrival punctuality:\n- MRT: $68$ On-time, $12$ Late (total $80$)\n- Bus: $48$ On-time, $22$ Late (total $70$)\n- Car: $34$ On-time, $16$ Late (total $50$)\n(a) [6m] Test at the $5\\%$ significance level whether arrival punctuality is independent of commute mode.\n(b) [2m] Identify which commute mode contributes most to the test statistic in (a), and describe the direction of the association observed for that mode.`,
    rubric: 'Compute expected frequencies for a 2x3 contingency table, evaluate chi-squared statistic with df = 2, conclude at 5%, and interpret largest cell contributions.',
    modelSolution: `(a) $H_0$: Arrival punctuality is independent of commute mode; $H_1$: Arrival punctuality is not independent of commute mode ($\\alpha = 0.05$) [B1].\nRow totals: On-time $= 150$, Late $= 50$; column totals: $80, 70, 50$; grand total $N = 200$.\nExpected frequencies $E_{ij} = \\frac{R_i C_j}{200}$: On-time $(60,\\; 52.5,\\; 37.5)$ and Late $(20,\\; 17.5,\\; 12.5)$ (all $E_{ij} \\ge 5$, so no pooling is needed) [M1].\nDegrees of freedom $\\nu = (2 - 1)(3 - 1) = 2$ [B1].\nTest statistic $\\chi^2 = \\sum \\frac{(O - E)^2}{E} = \\frac{8^2}{60} + \\frac{(-4.5)^2}{52.5} + \\frac{(-3.5)^2}{37.5} + \\frac{(-8)^2}{20} + \\frac{4.5^2}{17.5} + \\frac{3.5^2}{12.5}$ [M1]\n$= 1.0667 + 0.3857 + 0.3267 + 3.2000 + 1.1571 + 0.9800 = 7.116$ (3 d.p., $p$-value $= 0.0285$) [A1].\nSince $7.116 > \\chi^2_{2, 0.05} = 5.991$ (or $p = 0.0285 < 0.05$), reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that arrival punctuality is not independent of commute mode [A1].\n\n(b) MRT contributes most to the test statistic ($1.0667 + 3.2000 = 4.2667$, over half of the total) [B1].\nFor MRT, observed On-time ($68$) exceeds expected ($60$) and observed Late ($12$) is well below expected ($20$), indicating that MRT commuters are notably more punctual than expected under independence [B1].\n**ECF:** Follow through from your cell contributions in (a): award B1 ft for identifying the largest contributing mode and B1 ft for comparing its $O$ vs $E$ accurately.`
  },

  // -------------------------------------------------------------------------
  // 19. 9649-3.4: Non-Parametric Tests: Sign & Wilcoxon Signed-Rank
  // -------------------------------------------------------------------------
  {
    id: 'pe-9649-3.4-1',
    pillar: 'h2fm',
    moduleCode: '9649-3.4',
    courseName: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    tier: 'technical',
    marks: 4,
    question: `A beverage company claims that the median sugar content of its bottled tea is $18.0\\text{ g}$. A random sample of $12$ bottles gives the following sugar contents (in g):\n$$16.2,\\; 17.5,\\; 19.1,\\; 15.8,\\; 17.9,\\; 16.4,\\; 20.3,\\; 17.1,\\; 16.8,\\; 15.5,\\; 17.4,\\; 16.0.$$\nWithout assuming symmetry of the underlying distribution, carry out a test at the $5\\%$ significance level to determine whether the median sugar content is less than $18.0\\text{ g}$.`,
    rubric: 'Select Sign test since symmetry is not assumed, count signs relative to 18.0, compute exact Binomial p-value, and conclude in context.',
    modelSolution: `Let $m$ be the population median sugar content (in g). Test $H_0: m = 18.0$ against $H_1: m < 18.0$ (1-tailed, $\\alpha = 0.05$) using a sign test (no symmetry assumed) [B1].\nComparing each value with $18.0$ gives $2$ positive signs ($19.1, 20.3$) and $10$ negative signs [M1].\nUnder $H_0$, let $S \\sim B(12, 0.5)$ be the number of positive signs; the $p$-value is $P(S \\le 2) = \\frac{1 + 12 + 66}{4096} = 0.0193$ (4 d.p.) [A1].\nSince $0.0193 < 0.05$, we reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the median sugar content is less than $18.0\\text{ g}$ [A1].`
  },
  {
    id: 'pe-9649-3.4-2',
    pillar: 'h2fm',
    moduleCode: '9649-3.4',
    courseName: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    tier: 'prelim',
    marks: 8,
    question: `A sprint coach records the $100\\text{ m}$ times (in seconds) of $9$ athletes before and after a strength programme. The differences $d = \\text{After} - \\text{Before}$, assumed to be drawn from a continuous symmetric distribution, are:\n$$-0.42,\\; +0.11,\\; -0.35,\\; -0.18,\\; +0.26,\\; -0.51,\\; -0.07,\\; -0.29,\\; -0.60.$$\n(a) [5m] Carry out a suitable non-parametric test at the $5\\%$ significance level to determine whether the strength programme reduces sprint times.\n(b) [3m] Explain why the test you used in (a) makes better use of the sample data than a non-parametric test that does not require the symmetry assumption, and state the stronger distributional assumption required to use a parametric paired test instead.`,
    rubric: 'Execute untied Wilcoxon matched-pair signed-rank test against critical value 8, and contrast information usage and normality assumptions.',
    modelSolution: `(a) Let $m_d$ be the population median of $d = \\text{After} - \\text{Before}$. Test $H_0: m_d = 0$ against $H_1: m_d < 0$ (1-tailed, $\\alpha = 0.05$) using a Wilcoxon matched-pair signed-rank test [B1].\nRanking $|d|$ from smallest to largest (all $9$ values distinct, no ties or zeros):\n$0.07 (-1)$, $0.11 (+2)$, $0.18 (-3)$, $0.26 (+4)$, $0.29 (-5)$, $0.35 (-6)$, $0.42 (-7)$, $0.51 (-8)$, $0.60 (-9)$ [M1].\nSum of positive ranks: $W_+ = 2 + 4 = 6$ (and $W_- = 39$, check $6 + 39 = 45$) [A1].\nFor $n = 9$ at the $5\\%$ 1-tailed level, the critical value is $8$ (exact $p$-value $= \\frac{14}{512} = 0.0273$) [B1].\nSince $W_+ = 6 \\le 8$ (and $0.0273 < 0.05$), reject $H_0$: there is sufficient evidence at the $5\\%$ significance level that the strength programme reduces sprint times [A1].\n\n(b) A sign test uses only the signs ($+$ or $-$) of the differences, discarding their magnitudes [B1].\nThe Wilcoxon signed-rank test incorporates both signs and relative magnitudes (ranks) of the differences, making better use of the sample information when symmetry holds [B1].\nTo use a parametric paired $t$-test instead, the population of differences $d$ would need to be normally distributed (not merely symmetric) [B1].\n**ECF:** Conceptual comparison independent of calculations in (a); no ECF needed.`
  },

  // =========================================================================
  // H3 MATHEMATICS (9820) — 4 TOPICS × 2 = 8 QUESTIONS
  // =========================================================================

  // -------------------------------------------------------------------------
  // 20. 9820-1: Mathematical Statements, Proof & Reasoning Principles
  // -------------------------------------------------------------------------
  {
    id: 'pe-9820-1-1',
    pillar: 'h3math',
    moduleCode: '9820-1',
    courseName: 'Mathematical Statements, Proof & Reasoning Principles',
    tier: 'technical',
    marks: 4,
    question: `Consider the statement $P$: "For any integer $n$, if $n^2 + 2n$ is odd, then $n$ is odd."\n(a) [2m] State the contrapositive of $P$.\n(b) [2m] Prove $P$ by proving its contrapositive.`,
    rubric: 'Formulate logical contrapositive accurately and execute direct parity proof for even n.',
    modelSolution: `(a) Negating both hypothesis and conclusion and reversing the implication [B1], the contrapositive of $P$ is: "For any integer $n$, if $n$ is even, then $n^2 + 2n$ is even" [B1].\n\n(b) Suppose $n$ is an even integer, so $n = 2k$ for some integer $k$ [M1].\nThen $n^2 + 2n = (2k)^2 + 2(2k) = 4k^2 + 4k = 2(2k^2 + 2k)$, which is even since $2k^2 + 2k \\in \\mathbb{Z}$. Since the contrapositive is true, the logically equivalent statement $P$ holds [A1].\n**ECF:** Follow through from your contrapositive in (a) only if it is logically equivalent to $P$; award M1 for writing $n = 2k$ and A1 for completing the parity proof and concluding $P$.`
  },
  {
    id: 'pe-9820-1-2',
    pillar: 'h3math',
    moduleCode: '9820-1',
    courseName: 'Mathematical Statements, Proof & Reasoning Principles',
    tier: 'prelim',
    marks: 8,
    question: `A sequence $\\{a_n\\}$ is defined by $a_1 = 3$, $a_2 = 7$, and\n$$a_{n+2} = 5a_{n+1} - 6a_n \\quad \\text{for all integers } n \\ge 1.$$\n(a) [4m] Prove that $a_n = 2^n + 3^{n-1}$ for all positive integers $n$.\n(b) [4m] Hence prove that $\\gcd(a_n, 6) = 1$ for every integer $n \\ge 2$, and explain why the conclusion fails when $n = 1$.`,
    rubric: 'Execute strong mathematical induction with two base cases, then prove coprimality with 6 via prime divisibility arguments.',
    modelSolution: `(a) Let $P(n)$ be the statement $a_n = 2^n + 3^{n-1}$.\nBase cases: for $n = 1$, $2^1 + 3^0 = 3 = a_1$; for $n = 2$, $2^2 + 3^1 = 7 = a_2$. Both $P(1)$ and $P(2)$ hold [B1].\nInductive hypothesis: assume $P(k)$ and $P(k + 1)$ hold for some integer $k \\ge 1$, i.e. $a_k = 2^k + 3^{k-1}$ and $a_{k+1} = 2^{k+1} + 3^k$ [M1].\nInductive step: $a_{k+2} = 5(2^{k+1} + 3^k) - 6(2^k + 3^{k-1}) = (10 - 6)2^k + (15 - 6)3^{k-1}$ [M1]\n$= 4(2^k) + 9(3^{k-1}) = 2^{k+2} + 3^{k+1}$, so $P(k + 2)$ holds. By strong mathematical induction, $P(n)$ is true for all integers $n \\ge 1$ [A1].\n\n(b) For any integer $n \\ge 2$, $2^n$ is even while $3^{n-1}$ is odd, so $a_n = 2^n + 3^{n-1}$ is odd; hence $2 \\nmid a_n$ [M1].\nSimilarly, since $n - 1 \\ge 1$, $3 \\mid 3^{n-1}$ whereas $3 \\nmid 2^n$, so $3 \\nmid a_n$ [M1].\nSince the only prime divisors of $6$ are $2$ and $3$, $a_n$ and $6$ share no common prime factor, so $\\gcd(a_n, 6) = 1$ for all $n \\ge 2$ [A1].\nWhen $n = 1$, $3^{n-1} = 3^0 = 1$ is not divisible by $3$, and indeed $a_1 = 3$ satisfies $\\gcd(a_1, 6) = 3 \\neq 1$ [B1].\n**ECF:** Uses the given closed form from (a); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 21. 9820-2: Problem-Solving Heuristics, Modular Arithmetic & Limits
  // -------------------------------------------------------------------------
  {
    id: 'pe-9820-2-1',
    pillar: 'h3math',
    moduleCode: '9820-2',
    courseName: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    tier: 'intermediate',
    marks: 5,
    question: `(a) [3m] Use the Euclidean algorithm to find $\\gcd(247, 91)$, and express it in the form $247x + 91y$ for integers $x$ and $y$.\n(b) [2m] Hence find the smallest positive integer $t$ satisfying $91t \\equiv 26 \\pmod{247}$.`,
    rubric: 'Run Euclidean algorithm and Bezout back-substitution, then scale the linear combination to solve the linear congruence.',
    modelSolution: `(a) Euclidean algorithm: $247 = 2(91) + 65$, $91 = 1(65) + 26$, $65 = 2(26) + 13$, $26 = 2(13) + 0$, so $\\gcd(247, 91) = 13$ [M1].\nBack-substituting: $13 = 65 - 2(26) = 65 - 2(91 - 65) = 3(65) - 2(91)$ [M1]\n$= 3(247 - 2 \\cdot 91) - 2(91) = 3(247) - 8(91)$, so $x = 3$ and $y = -8$ [A1].\n\n(b) Multiplying $3(247) - 8(91) = 13$ by $2$ gives $91(-16) \\equiv 26 \\pmod{247}$ [M1].\nDividing the congruence by $\\gcd(91, 247) = 13$ yields $t \\equiv -16 \\equiv 3 \\pmod{19}$, so the smallest positive integer is $t = 3$ [A1].\n**ECF:** Follow through from your $(x, y)$ and $d = \\gcd(247, 91)$ in (a): award M1 ft for scaling by $26/d$ and A1 ft for reducing modulo $247/d$.`
  },
  {
    id: 'pe-9820-2-2',
    pillar: 'h3math',
    moduleCode: '9820-2',
    courseName: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    tier: 'prelim',
    marks: 9,
    question: `A sequence $\\{x_n\\}$ is defined by $x_1 = 1$ and $x_{n+1} = \\sqrt{2 + x_n}$ for all integers $n \\ge 1$.\n(a) [3m] Prove that $1 \\le x_n < 2$ and $x_{n+1} > x_n$ for all integers $n \\ge 1$.\n(b) [2m] Deduce that $\\lim_{n \\to \\infty} x_n$ exists, and find its exact value.\n(c) [4m] Evaluate $\\lim_{x \\to 0} \\frac{e^x - 1 - x - \\frac{1}{2}x^2}{x - \\sin x}$ in exact form.`,
    rubric: 'Prove boundedness and monotonicity by induction, apply Monotone Convergence Theorem for limit, and evaluate 0/0 limit via repeated L\'Hopital rule.',
    modelSolution: `(a) First prove $1 \\le x_n < 2$ by induction: $x_1 = 1 \\in [1, 2)$. If $1 \\le x_k < 2$, then $3 \\le 2 + x_k < 4 \\implies 1 < \\sqrt{3} \\le x_{k+1} < 2$, completing the induction [M1].\nFor monotonicity, note $x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(1 + x_n)$ [M1].\nSince $1 \\le x_n < 2$, both factors are strictly positive, so $x_{n+1}^2 > x_n^2$ and (as $x_n > 0$) $x_{n+1} > x_n$ for all $n \\ge 1$ [A1].\n\n(b) Since $\\{x_n\\}$ is strictly increasing and bounded above by $2$, $\\lim_{n \\to \\infty} x_n = L$ exists by the Monotone Convergence Theorem, with $1 < L \\le 2$ [B1].\nTaking limits in $x_{n+1}^2 = 2 + x_n$ gives $L^2 - L - 2 = (L - 2)(L + 1) = 0$; rejecting $L = -1 < 0$ yields $L = 2$ [A1].\n**ECF:** Uses the properties established in (a); no ECF needed.\n\n(c) The limit is of the indeterminate form $\\frac{0}{0}$. Applying L'H\\^opital's rule once: $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{1 - \\cos x}$ (still $\\frac{0}{0}$) [M1].\nApplying L'H\\^opital's rule a second time: $\\lim_{x \\to 0} \\frac{e^x - 1}{\\sin x}$ (still $\\frac{0}{0}$) [M1].\nApplying L'H\\^opital's rule a third time: $\\lim_{x \\to 0} \\frac{e^x}{\\cos x}$ [M1]\n$= \\frac{1}{1} = 1$ [A1].\n**ECF:** Independent of (a) and (b); no ECF needed.`
  },

  // -------------------------------------------------------------------------
  // 22. 9820-3: Inequalities, Method of Differences, Reduction & Improper Integrals
  // -------------------------------------------------------------------------
  {
    id: 'pe-9820-3-1',
    pillar: 'h3math',
    moduleCode: '9820-3',
    courseName: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    tier: 'intermediate',
    marks: 5,
    question: `(a) [3m] Express $\\frac{2r + 1}{r^2(r + 1)^2}$ in the form $\\frac{A}{r^2} + \\frac{B}{(r + 1)^2}$, and hence find $\\sum_{r=1}^{n} \\frac{2r + 1}{r^2(r + 1)^2}$ in simplified form.\n(b) [2m] Deduce the value of $\\sum_{r=1}^{\\infty} \\frac{2r + 1}{r^2(r + 1)^2}$, and prove that $\\sum_{r=2}^{\\infty} \\frac{1}{r^3} < \\frac{1}{4}$.`,
    rubric: 'Telescope sum via Method of Differences, take limit as n -> infinity, and bound sum of 1/r^3 from r = 2 by termwise comparison.',
    modelSolution: `(a) Observe $\\frac{1}{r^2} - \\frac{1}{(r + 1)^2} = \\frac{(r + 1)^2 - r^2}{r^2(r + 1)^2} = \\frac{2r + 1}{r^2(r + 1)^2}$, so $A = 1$ and $B = -1$ [B1].\nBy the method of differences:\n$$\\sum_{r=1}^{n} \\left(\\frac{1}{r^2} - \\frac{1}{(r + 1)^2}\\right) = \\left(1 - \\frac{1}{4}\\right) + \\left(\\frac{1}{4} - \\frac{1}{9}\\right) + \\dots + \\left(\\frac{1}{n^2} - \\frac{1}{(n + 1)^2}\\right)$$ [M1]\n$= 1 - \\frac{1}{(n + 1)^2} = \\frac{n(n + 2)}{(n + 1)^2}$ [A1].\n\n(b) Letting $n \\to \\infty$ gives $\\sum_{r=1}^{\\infty} \\frac{2r + 1}{r^2(r + 1)^2} = 1$, so $\\sum_{r=2}^{\\infty} \\frac{2r + 1}{r^2(r + 1)^2} = 1 - \\frac{3}{4} = \\frac{1}{4}$ [B1].\nFor every integer $r \\ge 2$, $r(2r + 1) - (r + 1)^2 = r^2 - r - 1 > 0$, so $\\frac{1}{r^3} < \\frac{2r + 1}{r^2(r + 1)^2}$. Summing from $r = 2$ to $\\infty$ yields $\\sum_{r=2}^{\\infty} \\frac{1}{r^3} < \\frac{1}{4}$ [A1].\n**ECF:** Follow through from your sum in (a): award B1 ft for the infinite sum and A1 for the termwise inequality and conclusion.`
  },
  {
    id: 'pe-9820-3-2',
    pillar: 'h3math',
    moduleCode: '9820-3',
    courseName: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    tier: 'prelim',
    marks: 9,
    question: `For each integer $n \\ge 0$, define the improper integral\n$$I_n = \\int_0^{\\infty} x^n e^{-2x}\\,dx.$$\n(a) [2m] Evaluate $I_0$ directly using the limit definition of an improper integral.\n(b) [4m] Establish the reduction formula $I_n = \\frac{n}{2} I_{n-1}$ for all integers $n \\ge 1$, justifying the behaviour of the boundary term as $x \\to \\infty$.\n(c) [3m] Deduce a closed-form expression for $I_n$ in terms of $n$, and find the exact value of $\\int_0^{\\infty} (2x^3 - 3x^2 + 4)e^{-2x}\\,dx$.`,
    rubric: 'Evaluate improper integral via limit, derive reduction formula by parts with exponential dominance limit, and apply closed form to polynomial-exponential integral.',
    modelSolution: `(a) $I_0 = \\lim_{R \\to \\infty} \\int_0^R e^{-2x}\\,dx = \\lim_{R \\to \\infty} \\left[-\\frac{1}{2}e^{-2x}\\right]_0^R = \\lim_{R \\to \\infty} \\left(\\frac{1}{2} - \\frac{1}{2}e^{-2R}\\right)$ [M1]\n$= \\frac{1}{2}$ [A1].\n\n(b) For $n \\ge 1$, integrate by parts on $[0, R]$ with $u = x^n$ ($du = nx^{n-1}\\,dx$) and $dv = e^{-2x}\\,dx$ ($v = -\\frac{1}{2}e^{-2x}$):\n$$\\int_0^R x^n e^{-2x}\\,dx = \\left[-\\frac{1}{2}x^n e^{-2x}\\right]_0^R + \\frac{n}{2}\\int_0^R x^{n-1} e^{-2x}\\,dx$$ [M1].\nAt $x = 0$, the boundary term is $0$ (since $n \\ge 1$). As $R \\to \\infty$, applying L'H\\^opital's rule $n$ times to $\\frac{R^n}{e^{2R}}$ [M1] gives $\\lim_{R \\to \\infty} \\frac{n!}{2^n e^{2R}} = 0$ [A1].\nTaking $R \\to \\infty$ therefore gives $I_n = \\frac{n}{2}I_{n-1}$ [A1].\n**ECF:** Independent of (a); no ECF needed.\n\n(c) Iterating $I_n = \\frac{n}{2}I_{n-1}$ down to $I_0 = \\frac{1}{2}$ gives $I_n = \\frac{n}{2}\\cdot\\frac{n-1}{2}\\cdots\\frac{1}{2}\\cdot I_0 = \\frac{n!}{2^{n+1}}$ [M1].\nThus $I_0 = \\frac{1}{2}$, $I_2 = \\frac{2!}{8} = \\frac{1}{4}$, and $I_3 = \\frac{3!}{16} = \\frac{3}{8}$ [M1].\nBy linearity, $\\int_0^{\\infty} (2x^3 - 3x^2 + 4)e^{-2x}\\,dx = 2I_3 - 3I_2 + 4I_0 = \\frac{3}{4} - \\frac{3}{4} + 2 = 2$ [A1].\n**ECF:** Follow through from your $I_0$ in (a): award M1 ft for $I_n = \\frac{n!}{2^n}I_0$, M1 ft for evaluating $I_2, I_3$, and A1 ft for $2I_3 - 3I_2 + 4I_0$.`
  },

  // -------------------------------------------------------------------------
  // 23. 9820-4: Bijection Principle, Inclusion-Exclusion & Mathematical Texts
  // -------------------------------------------------------------------------
  {
    id: 'pe-9820-4-1',
    pillar: 'h3math',
    moduleCode: '9820-4',
    courseName: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    tier: 'technical',
    marks: 4,
    question: `(a) [2m] Find the number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 = 12$.\n(b) [2m] Find the number of integer solutions to $x_1 + x_2 + x_3 + x_4 = 12$ satisfying $x_1 \\ge 2$, $x_2 \\ge 1$, $x_3 \\ge 0$, and $x_4 \\ge 3$.`,
    rubric: 'Apply stars-and-bars bijection for non-negative integer compositions, then shift variables to enforce lower bounds.',
    modelSolution: `(a) By the bijection with arrangements of $12$ identical objects and $3$ dividers, the number of non-negative integer solutions is $\\binom{12 + 4 - 1}{4 - 1} = \\binom{15}{3}$ [M1]\n$= 455$ [A1].\n\n(b) Define the bijection $y_1 = x_1 - 2$, $y_2 = x_2 - 1$, $y_3 = x_3$, $y_4 = x_4 - 3$, where each $y_i \\ge 0$ and $y_1 + y_2 + y_3 + y_4 = 12 - 6 = 6$ [M1].\nHence the number of solutions is $\\binom{6 + 4 - 1}{3} = \\binom{9}{3} = 84$ [A1].\n**ECF:** Independent of (a); no ECF needed.`
  },
  {
    id: 'pe-9820-4-2',
    pillar: 'h3math',
    moduleCode: '9820-4',
    courseName: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    tier: 'prelim',
    marks: 8,
    question: `(a) [4m] Find the number of integers in $\\{1, 2, \\dots, 600\\}$ that are divisible by none of $2$, $3$, or $5$.\n(b) [4m] Five distinct letters are placed into $5$ addressed envelopes, one letter per envelope. Find the number of ways in which no letter is placed in its own correctly addressed envelope, and deduce the number of ways in which exactly $2$ letters are placed in their correctly addressed envelopes.`,
    rubric: 'Apply Principle of Inclusion-Exclusion to three divisibility sets and to 5-element derangements, then count permutations with 2 fixed points.',
    modelSolution: `(a) Let $A_2, A_3, A_5$ be the subsets of $\\{1, \\dots, 600\\}$ divisible by $2, 3, 5$ respectively. Then $|A_2| = 300$, $|A_3| = 200$, $|A_5| = 120$ [B1],\n$|A_2 \\cap A_3| = 100$, $|A_2 \\cap A_5| = 60$, $|A_3 \\cap A_5| = 40$, and $|A_2 \\cap A_3 \\cap A_5| = 20$ [M1].\nBy the Principle of Inclusion-Exclusion, the number divisible by none of $2, 3, 5$ is\n$$600 - (300 + 200 + 120) + (100 + 60 + 40) - 20$$ [M1]\n$= 600 - 620 + 200 - 20 = 160$ [A1].\n\n(b) Let $E_i$ be the set of placements where letter $i$ enters envelope $i$. By PIE, the number of derangements $D_5$ is\n$$D_5 = 5! - \\binom{5}{1}4! + \\binom{5}{2}3! - \\binom{5}{3}2! + \\binom{5}{4}1! - \\binom{5}{5}0!$$ [M1]\n$= 120 - 120 + 60 - 20 + 5 - 1 = 44$ [A1].\nFor exactly $2$ letters in their own envelopes, choose which $2$ letters are fixed in $\\binom{5}{2} = 10$ ways and derange the remaining $3$ letters in $D_3 = 3! - \\binom{3}{1}2! + \\binom{3}{2}1! - \\binom{3}{3}0! = 2$ ways [M1],\ngiving $10 \\times 2 = 20$ ways [A1].\n**ECF:** Independent of (a); no ECF needed.`
  }
];
