// 6 Brand-New, Harder, Creative 2027 GCE A-Level Mock Set B Papers:
// - H2 Math (9758) Paper 1B (11 Qs = 100m, 3 hrs, NO polar/exponential complex form)
// - H2 Math (9758) Paper 2B (4 Pure = 40m + 7 Stats = 60m, 11 Qs = 100m, 3 hrs)
// - H2 Further Math (9649) Paper 1B (10 Creative Pure Qs = 100m, 3 hrs)
// - H2 Further Math (9649) Paper 2B (5 Pure = 50m + 5 Stats = 50m, 10 Qs = 100m, 3 hrs)
// - H3 Math (9820) Paper 1B (8 Proof & Unfamiliar Text Qs = 80m, 3 hrs)
// - H3 Math (9820) Paper 2B (10 Olympiad Challenge Qs = 100m, 3 hrs)

export const ALEVEL_EXAMS_SET2 = {
  'exam-h2-9758-p1b': {
    moduleId: 'exam-h2-9758-p1b',
    pillar: 'h2math',
    examType: 'syllabus',
    code: '9758 Paper 1B',
    title: 'H2 Mathematics — Pure Mathematics Set B (11 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 7, topic: 'Inequalities & Substitutions',
        prompt: `(a) [4m] Solve the inequality $\\frac{x^2 - 3x - 2}{x + 2} \\ge 2$ algebraically without a calculator.\n(b) [3m] Hence solve (i) $\\frac{e^{2t} - 3e^t - 2}{e^t + 2} \\ge 2$ and (ii) $\\frac{|u|^2 - 3|u| - 2}{|u| + 2} \\ge 2$.`,
        solution: `(a) $\\frac{x^2 - 3x - 2 - 2(x + 2)}{x + 2} = \\frac{x^2 - 5x - 6}{x + 2} = \\frac{(x - 6)(x + 1)}{x + 2} \\ge 0 \\implies -2 < x \\le -1$ or $x \\ge 6$.\n(b) (i) Since $e^t > 0$, only $e^t \\ge 6 \\implies t \\ge \\ln 6$. (ii) Since $|u| \\ge 0$, $|u| \\ge 6 \\implies u \\le -6$ or $u \\ge 6$.`
      },
      {
        num: 2, marks: 8, topic: 'Functions, Self-Inverse & Composite Domains',
        prompt: `Let $f(x) = \\frac{2x + 3}{x - 2}$ for $x \\in \\mathbb{R}, x \\neq 2$, and $g(x) = \\sqrt{x - 1}$ for $x \\ge 1$.\n(a) [3m] Show that $f$ is self-inverse and hence evaluate $f^{2027}(5)$.\n(b) [5m] Find the largest domain of $g$ for which the composite function $fg$ exists, and determine the exact range of $fg$ on that domain.`,
        solution: `(a) $y(x - 2) = 2x + 3 \\implies x = \\frac{2y + 3}{y - 2} \\implies f^{-1}(x) = f(x)$, so $f^2(x) = x$. Hence $f^{2027}(5) = f(5) = \\frac{13}{3}$.\n(b) Need $R_g \\subseteq D_f = \\mathbb{R}\\setminus\\{2\\} \\implies \\sqrt{x - 1} \\neq 2 \\implies x \\neq 5$. Largest domain: $[1, 5) \\cup (5, \\infty)$. Writing $f(u) = 2 + \\frac{7}{u - 2}$ for $u \\in [0, 2) \\cup (2, \\infty)$ gives range $(-\\infty, -\\frac{3}{2}] \\cup (2, \\infty)$.`
      },
      {
        num: 3, marks: 8, topic: 'Curve Sketching & Derivative Graph',
        prompt: `The curve $C$ has equation $y = f(x) = \\frac{x^2 - 4x + 5}{x - 2}$.\n(a) [3m] Find the equations of all asymptotes and the coordinates of all stationary points of $C$.\n(b) [5m] Sketch the gradient graph $y = f'(x)$ on a clearly labelled diagram, stating its asymptotes, axial intercepts, and symmetry.`,
        solution: `(a) $f(x) = x - 2 + \\frac{1}{x - 2}$; asymptotes $x = 2$ and $y = x - 2$. $f'(x) = 1 - \\frac{1}{(x - 2)^2} = 0 \\implies$ local max $(1, -2)$ and local min $(3, 2)$.\n(b) $y = 1 - \\frac{1}{(x - 2)^2}$ has vertical asymptote $x = 2$ (both branches $\\to -\\infty$), horizontal asymptote $y = 1$ (approached from below), $x$-intercepts $(1, 0)$ and $(3, 0)$, $y$-intercept $(0, \\frac{3}{4})$, symmetric about $x = 2$.`
      },
      {
        num: 4, marks: 9, topic: 'Method of Differences & Series Convergence',
        prompt: `(a) [5m] Show that $\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\!\\left[\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right]$, and hence find $S_n = \\sum_{r=1}^n \\frac{1}{r(r+1)(r+2)}$ and $S_\\infty$.\n(b) [4m] Deduce $\\sum_{r=2}^{n+1} \\frac{1}{(r-1)r(r+1)}$ and find the least positive integer $n$ such that $S_\\infty - S_n < 10^{-4}$.`,
        solution: `(a) RHS $= \\frac{(r+2) - r}{2r(r+1)(r+2)} = \\text{LHS}$. Telescoping gives $S_n = \\frac{1}{2}\\!\\left[\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right] = \\frac{1}{4} - \\frac{1}{2(n+1)(n+2)}$; $S_\\infty = \\frac{1}{4}$.\n(b) Setting $k = r - 1$ gives $S_n$. $S_\\infty - S_n = \\frac{1}{2(n+1)(n+2)} < 10^{-4} \\implies (n+1)(n+2) > 5000$. Since $70 \\times 71 = 4970$ and $71 \\times 72 = 5112$, least $n = 70$.`
      },
      {
        num: 5, marks: 9, topic: 'Complex Numbers (Cartesian Form Only)',
        prompt: `(a) [4m] Find the square roots of $-5 + 12i$ in exact Cartesian form $a + bi$ ($a, b \\in \\mathbb{R}$).\n(b) [5m] Hence solve the quadratic equation $z^2 - (2 - i)z + (2 - 4i) = 0$, leaving your roots in exact Cartesian form.`,
        solution: `(a) $(a + bi)^2 = -5 + 12i \\implies a^2 - b^2 = -5, 2ab = 12$ and $a^2 + b^2 = \\sqrt{25 + 144} = 13 \\implies a^2 = 4, b^2 = 9$. Since $ab > 0$, square roots are $\\pm(2 + 3i)$.\n(b) Discriminant $\\Delta = (2 - i)^2 - 4(2 - 4i) = (3 - 4i) - (8 - 16i) = -5 + 12i$. Thus $z = \\frac{(2 - i) \\pm (2 + 3i)}{2} \\implies z = 2 + i$ or $z = -2i$.`
      },
      {
        num: 6, marks: 9, topic: 'Maclaurin Series & Implicit Differentiation',
        prompt: `Given that $y = e^{\\sin x}$:\n(a) [5m] Show that $\\frac{dy}{dx} = y\\cos x$, differentiate twice more to find $y(0), y'(0), y''(0), y'''(0)$, and write the Maclaurin expansion of $e^{\\sin x}$ up to the term in $x^3$.\n(b) [4m] Hence find the Maclaurin series of $\\frac{e^{\\sin x}}{1 - x}$ up to $x^3$, and use it to estimate $\\int_0^{0.2} \\frac{e^{\\sin x}}{1 - x}\\,dx$ to 4 decimal places.`,
        solution: `(a) $y(0) = 1$; $y' = y\\cos x \\implies y'(0) = 1$; $y'' = y'\\cos x - y\\sin x \\implies y''(0) = 1$; $y''' = y''\\cos x - 2y'\\sin x - y\\cos x \\implies y'''(0) = 1 - 0 - 1 = 0$. Hence $e^{\\sin x} = 1 + x + \\frac{1}{2}x^2 + 0\\cdot x^3 + \\dots$.\n(b) $(1 + x + \\frac{1}{2}x^2)(1 + x + x^2 + x^3) = 1 + 2x + \\frac{5}{2}x^2 + \\frac{5}{2}x^3 + \\dots$. Integrating on $[0, 0.2]$: $[x + x^2 + \\frac{5}{6}x^3 + \\frac{5}{8}x^4]_0^{0.2} = 0.2 + 0.04 + 0.00667 + 0.001 = 0.2477$.`
      },
      {
        num: 7, marks: 9, topic: 'Integration by Parts & Volume about y-Axis',
        prompt: `(a) [4m] Find the exact value of $\\int_0^1 x\\tan^{-1} x\\,dx$.\n(b) [5m] The region $R$ is bounded by the curve $y = \\ln x$, the $x$-axis, and the line $x = e$. Find the exact volume of the solid formed when $R$ is rotated $2\\pi$ radians about the $y$-axis.`,
        solution: `(a) By parts ($u = \\tan^{-1} x, dv = x\\,dx$): $\\left[\\frac{x^2}{2}\\tan^{-1} x\\right]_0^1 - \\frac{1}{2}\\int_0^1 \\frac{x^2}{1 + x^2}\\,dx = \\frac{\\pi}{8} - \\frac{1}{2}\\left[x - \\tan^{-1} x\\right]_0^1 = \\frac{\\pi}{4} - \\frac{1}{2}$.\n(b) $x = e^y$ for $y \\in [0, 1]$: $V = \\pi\\int_0^1 (e^2 - e^{2y})\\,dy = \\pi\\left[e^2 y - \\frac{1}{2}e^{2y}\\right]_0^1 = \\frac{\\pi}{2}(e^2 + 1)$.`
      },
      {
        num: 8, marks: 10, topic: 'Parametric Curves & Enclosed Loop Area',
        prompt: `A curve $C$ is defined parametrically by $x = t^2 + 1$, $y = t^3 - 3t$ for $t \\in \\mathbb{R}$.\n(a) [4m] Find the coordinates of the self-intersection point of $C$ and the exact acute angle between the two tangents at this point.\n(b) [6m] Find the exact area enclosed by the loop of $C$.`,
        solution: `(a) $t_1^2 + 1 = t_2^2 + 1 \\implies t_2 = -t_1$ ($t_1 > 0$); $t_1^3 - 3t_1 = -t_1^3 + 3t_1 \\implies t = \\pm\\sqrt{3}$, giving $(4, 0)$. $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t}$ gives slopes $\\pm\\sqrt{3}$ ($\\pm 60^\\circ$), so acute angle $= 60^\\circ$ ($\\frac{\\pi}{3}$).\n(b) Upper half of loop has $t \\in [-\\sqrt{3}, 0]$ ($y \\ge 0$). Area $= 2\\int_{t=0}^{t=-\\sqrt{3}} (t^3 - 3t)(2t)\\,dt = 2\\left[\\frac{2}{5}t^5 - 2t^3\\right]_0^{-\\sqrt{3}} = 2\\left(-\\frac{18\\sqrt{3}}{5} + 6\\sqrt{3}\\right) = \\frac{24\\sqrt{3}}{5}$.`
      },
      {
        num: 9, marks: 10, topic: '3D Vectors: Reflection of Point & Line in a Plane',
        prompt: `Plane $\\pi$ has equation $2x - y + 2z = 6$, and points $A(3, -1, 4)$ and $B(0, 2, 4)$ are given.\n(a) [5m] Find the foot of the perpendicular $F$ from $A$ to $\\pi$, and hence the coordinates of the reflection $A'$ of $A$ in $\\pi$.\n(b) [5m] Verify that $B$ lies on $\\pi$. Hence find a vector equation of the reflection $l'$ of the line $AB$ in $\\pi$, and find the exact acute angle between $AB$ and $\\pi$.`,
        solution: `(a) Normal line through $A$: $(3 + 2\\lambda, -1 - \\lambda, 4 + 2\\lambda)$. Sub into $\\pi$: $15 + 9\\lambda = 6 \\implies \\lambda = -1 \\implies F(1, 0, 2)$. $A' = 2F - A = (-1, 1, 0)$.\n(b) $2(0) - 2 + 2(4) = 6 \\implies B \\in \\pi$. $l'$ passes through $B$ and $A'$: $\\mathbf{r} = (0, 2, 4)^\\top + \\mu(1, 1, 4)^\\top$. $\\overrightarrow{BA} = (3, -3, 0)^\\top \\parallel (1, -1, 0)^\\top$; $\\sin\\alpha = \\frac{|(1,-1,0)\\cdot(2,-1,2)|}{\\sqrt{2}\\cdot 3} = \\frac{1}{\\sqrt{2}} \\implies \\alpha = 45^\\circ$ ($\\frac{\\pi}{4}$).`
      },
      {
        num: 10, marks: 10, topic: 'Differential Equations with Substitution',
        prompt: `Consider the differential equation $\\frac{dy}{dx} = \\frac{y}{x} + \\frac{x}{y}$ for $x > 0, y > 0$.\n(a) [6m] Using the substitution $y = ux$, reduce the equation to a separable ODE in $u$ and $x$, and express $y^2$ in terms of $x$ and an arbitrary constant.\n(b) [4m] Given $y(1) = 2$, find the particular solution $y(x)$, state the maximal interval $x > x_0$ on which $y(x)$ is real and positive, and justify that $y(x)$ is strictly increasing on this interval.`,
        solution: `(a) $u + x\\frac{du}{dx} = u + \\frac{1}{u} \\implies u\\,du = \\frac{dx}{x} \\implies \\frac{1}{2}u^2 = \\ln x + C \\implies y^2 = x^2(2\\ln x + A)$.\n(b) $y(1) = 2 \\implies A = 4 \\implies y(x) = x\\sqrt{2\\ln x + 4}$. Real and positive iff $2\\ln x + 4 > 0 \\implies x > e^{-2}$. Since $x > 0, y > 0$, $\\frac{dy}{dx} = \\frac{y}{x} + \\frac{x}{y} > 0$, so strictly increasing.`
      },
      {
        num: 11, marks: 11, topic: 'Real-World Application (Optimisation & Boundary Analysis)',
        prompt: `A submarine power cable connects a coastal station $A(0, 0)$ to an offshore rig $B(12, 4)$ (coordinates in km, shoreline along the $x$-axis). Laying cable along the shore costs \\$3 million/km, while underwater cable costs \\$5 million/km. The cable runs along the shore from $(0, 0)$ to $(x, 0)$ ($0 \\le x \\le 12$), then straight underwater to $B$.\n(a) [3m] Express the total cost $C(x)$ (in millions of dollars) in terms of $x$.\n(b) [5m] Use calculus to find the exact optimal $x$ and minimum total cost, verifying it is a minimum.\n(c) [3m] If the rig is relocated to $B'(2, 4)$, explain why the stationary point is no longer feasible and find the new exact minimum cost.`,
        solution: `(a) $C(x) = 3x + 5\\sqrt{(12 - x)^2 + 16}$.\n(b) $C'(x) = 3 - \\frac{5(12 - x)}{\\sqrt{(12 - x)^2 + 16}} = 0 \\implies 25(12 - x)^2 = 9(12 - x)^2 + 144 \\implies 12 - x = 3 \\implies x = 9\\text{ km}$. $C''(x) = \\frac{80}{((12-x)^2 + 16)^{3/2}} > 0$ (minimum). Min cost $= 27 + 25 = \\$52$ million.\n(c) Stationary point requires $2 - x = 3 \\implies x = -1 \\notin [0, 2]$; $C'(x) > 0$ on $[0, 2]$, so optimal $x = 0$ (straight underwater), cost $= 5\\sqrt{20} = 10\\sqrt{5} \\approx \\$22.36$ million.`
      }
    ]
  },

  'exam-h2-9758-p2b': {
    moduleId: 'exam-h2-9758-p2b',
    pillar: 'h2math',
    examType: 'syllabus',
    code: '9758 Paper 2B',
    title: 'H2 Mathematics — Pure (40m) + Stats (60m) Set B (11 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 9, topic: 'Pure: Implicit Differentiation (Folium of Descartes)',
        prompt: `A curve has equation $x^3 + y^3 = 6xy$.\n(a) [4m] Find $\\frac{dy}{dx}$ in terms of $x$ and $y$, and obtain the equation of the tangent at $(3, 3)$.\n(b) [5m] Find the exact coordinates of the point in the first quadrant where the tangent is parallel to the $x$-axis.`,
        solution: `(a) $3x^2 + 3y^2 y' = 6y + 6x y' \\implies \\frac{dy}{dx} = \\frac{2y - x^2}{y^2 - 2x}$. At $(3, 3)$, $y' = -1 \\implies x + y = 6$.\n(b) Horizontal tangent $\\implies 2y = x^2 \\implies y = \\frac{x^2}{2}$. Sub into curve: $x^3 + \\frac{x^6}{8} = 3x^3 \\implies x^3 = 16$ ($x > 0$) $\\implies (2^{4/3}, 2^{5/3})$.`
      },
      {
        num: 2, marks: 10, topic: 'Pure: Integration by Substitution',
        prompt: `(a) [6m] Using the substitution $u = \\sqrt{1 + e^x}$, find the exact value of $\\int_0^{\\ln 3} \\frac{1}{\\sqrt{1 + e^x}}\\,dx$.\n(b) [4m] Hence deduce the exact value of $\\int_0^{\\ln 3} \\sqrt{1 + e^x}\\,dx$.`,
        solution: `(a) $u^2 = 1 + e^x \\implies dx = \\frac{2u}{u^2 - 1}\\,du$; limits $u = \\sqrt{2}$ to $2$. $\\int_{\\sqrt{2}}^2 \\frac{2}{u^2 - 1}\\,du = \\left[\\ln\\frac{u - 1}{u + 1}\\right]_{\\sqrt{2}}^2 = -\\ln 3 + 2\\ln(\\sqrt{2} + 1)$.\n(b) $\\int_0^{\\ln 3} \\sqrt{1 + e^x}\\,dx = \\int_0^{\\ln 3} \\frac{1 + e^x}{\\sqrt{1 + e^x}}\\,dx = \\text{(a)} + \\left[2\\sqrt{1 + e^x}\\right]_0^{\\ln 3} = 4 - 2\\sqrt{2} - \\ln 3 + 2\\ln(\\sqrt{2} + 1)$.`
      },
      {
        num: 3, marks: 10, topic: 'Pure: 3D Vectors (Skew Lines & Shortest Distance)',
        prompt: `Lines $l_1$ and $l_2$ are given by $\\mathbf{r} = (1, 0, 2)^\\top + s(1, -1, 1)^\\top$ and $\\mathbf{r} = (0, 3, 1)^\\top + t(2, 1, -1)^\\top$.\n(a) [4m] Prove that $l_1$ and $l_2$ are skew lines.\n(b) [6m] Find the Cartesian equation of the plane $\\pi$ containing $l_1$ and parallel to $l_2$, and hence find the exact shortest distance between $l_1$ and $l_2$.`,
        solution: `(a) Directions $(1, -1, 1)$ and $(2, 1, -1)$ are not parallel. Equating $x, y$: $1 + s = 2t, -s = 3 + t \\implies t = -\\frac{2}{3}, s = -\\frac{7}{3}$, but $z_1 = -\\frac{1}{3} \\neq \\frac{5}{3} = z_2 \\implies$ skew.\n(b) $\\mathbf{n} = (1, -1, 1)\\times(2, 1, -1) = (0, 3, 3) \\parallel (0, 1, 1)$. Plane through $(1, 0, 2)$: $y + z = 2$. Shortest distance = dist from $(0, 3, 1)$ to $\\pi$: $\\frac{|3 + 1 - 2|}{\\sqrt{2}} = \\sqrt{2}$.`
      },
      {
        num: 4, marks: 11, topic: 'Pure: Complex Numbers (Cartesian Geometry)',
        prompt: `Consider the polynomial $P(z) = z^3 - 5z^2 + 11z - 15$.\n(a) [3m] Verify that $z = 3$ is a root and find the remaining two roots in exact Cartesian form.\n(b) [4m] The three roots are represented by points $A, B, C$ on an Argand diagram ($A$ on the real axis). Prove that $\\triangle ABC$ is right-angled isosceles.\n(c) [4m] Find the complex number $w$ such that $ABWC$ is a square, and express $\\frac{w}{1 + 2i}$ in Cartesian form.`,
        solution: `(a) $P(3) = 27 - 45 + 33 - 15 = 0$; $P(z) = (z - 3)(z^2 - 2z + 5) \\implies z = 1 \\pm 2i$.\n(b) $A(3, 0), B(1, 2), C(1, -2)$: $\\overrightarrow{BA} = (2, -2), \\overrightarrow{CA} = (2, 2) \\implies |BA| = |CA| = 2\\sqrt{2}$ and $\\overrightarrow{BA}\\cdot\\overrightarrow{CA} = 0$ ($\\angle BAC = 90^\\circ$).\n(c) Midpoint of $BC$ is $(1, 0) \\implies W = 2(1, 0) - (3, 0) = (-1, 0) \\implies w = -1$. $\\frac{-1}{1 + 2i} = -\\frac{1}{5} + \\frac{2}{5}i$.`
      },
      {
        num: 5, marks: 8, topic: 'Stats: Permutations & Combinations (Circular)',
        prompt: `Five mathematicians and four physicists are seated around a circular table of 9 chairs.\n(a) [3m] Find the number of seating arrangements in which no two physicists sit next to each other.\n(b) [5m] Find the number of seating arrangements in which two specific mathematicians $A$ and $B$ are separated by at least two people on both sides.`,
        solution: `(a) Seat 5 mathematicians in a circle: $(5 - 1)! = 24$. Place 4 physicists in the 5 gaps: $^5P_4 = 120$. Total $= 24 \\times 120 = 2880$.\n(b) Fix $A$ (1 way). Of the remaining 8 seats, 4 seats are within 2 positions of $A$, leaving 4 valid seats for $B$. Arrange remaining 7 people in $7! = 5040$ ways. Total $= 4 \\times 5040 = 20160$.`
      },
      {
        num: 6, marks: 8, topic: 'Stats: Conditional Probability & Bayes Theorem',
        prompt: `A rare disease affects $2\\%$ of a population. A diagnostic test has $P(+ \\mid D) = 0.95$ and false-positive rate $P(+ \\mid D') = 0.04$.\n(a) [4m] Find the probability that a randomly selected person who tests positive actually has the disease, to 4 s.f.\n(b) [4m] If a person takes two conditionally independent tests and both return positive, find $P(D \\mid ++)$ to 4 s.f.`,
        solution: `(a) $P(+) = 0.02(0.95) + 0.98(0.04) = 0.0582 \\implies P(D \\mid +) = \\frac{0.019}{0.0582} \\approx 0.3265$.\n(b) $P(D \\cap ++) = 0.02(0.95)^2 = 0.01805$; $P(D' \\cap ++) = 0.98(0.04)^2 = 0.001568 \\implies P(D \\mid ++) = \\frac{0.01805}{0.019618} \\approx 0.9201$.`
      },
      {
        num: 7, marks: 8, topic: 'Stats: Discrete Random Variables',
        prompt: `A biased 4-sided die has probability distribution $P(X = k) = ck$ for $k = 1, 2, 3, 4$.\n(a) [4m] Find the exact values of $c$, $\\mathbb{E}(X)$, and $\\text{Var}(X)$.\n(b) [4m] For two independent rolls $X_1, X_2$, find $\\mathbb{E}(3X_1 - 2X_2 + 5)$, $\\text{Var}(3X_1 - 2X_2 + 5)$, and $P(X_1 + X_2 = 6)$.`,
        solution: `(a) $c(1+2+3+4) = 1 \\implies c = \\frac{1}{10}$. $\\mathbb{E}(X) = \\frac{1+4+9+16}{10} = 3$; $\\mathbb{E}(X^2) = \\frac{1+8+27+64}{10} = 10 \\implies \\text{Var}(X) = 10 - 9 = 1$.\n(b) $\\mathbb{E} = 3(3) - 2(3) + 5 = 8$; $\\text{Var} = 9(1) + 4(1) = 13$; $P(X_1 + X_2 = 6) = \\frac{2\\cdot 4 + 3\\cdot 3 + 4\\cdot 2}{100} = \\frac{1}{4}$.`
      },
      {
        num: 8, marks: 8, topic: 'Stats: Binomial Distribution & Mode',
        prompt: `A random variable $X \\sim B(n, p)$ satisfies $\\mathbb{E}(X) = 12$ and $\\text{Var}(X) = 7.2$.\n(a) [4m] Determine $n$ and $p$.\n(b) [4m] Find the mode of $X$ algebraically using $\\frac{P(X = k)}{P(X = k - 1)} \\ge 1$, and compute $P(X \\ge 15)$ to 4 s.f.`,
        solution: `(a) $1 - p = \\frac{7.2}{12} = 0.6 \\implies p = 0.4$, $n = \\frac{12}{0.4} = 30$.\n(b) $\\frac{(31 - k)(0.4)}{k(0.6)} \\ge 1 \\implies 12.4 - 0.4k \\ge 0.6k \\implies k \\le 12.4 \\implies$ mode $= 12$. $P(X \\ge 15) = 1 - P(X \\le 14) \\approx 0.1754$.`
      },
      {
        num: 9, marks: 9, topic: 'Stats: Normal Linear Combinations',
        prompt: `The weights of apples $A \\sim N(180, 12^2)\\text{ g}$ and empty bags $B \\sim N(40, 5^2)\\text{ g}$ are independent.\n(a) [5m] Find the probability that a bag containing 6 independently chosen apples weighs more than $1150\\text{ g}$.\n(b) [4m] Find the probability that the weight of a randomly chosen apple exceeds $4.2$ times the weight of a randomly chosen empty bag.`,
        solution: `(a) $T = B + \\sum_{i=1}^6 A_i \\sim N(1120, 25 + 6\\cdot 144) = N(1120, 889)$. $P(T > 1150) = P\\!\\left(Z > \\frac{30}{\\sqrt{889}}\\right) = P(Z > 1.0062) \\approx 0.1572$.\n(b) $D = A - 4.2B \\sim N(12, 144 + 4.2^2\\cdot 25) = N(12, 585)$. $P(D > 0) = P\\!\\left(Z > -\\frac{12}{\\sqrt{585}}\\right) = P(Z > -0.4961) \\approx 0.6901$.`
      },
      {
        num: 10, marks: 9, topic: 'Stats: Hypothesis Testing & Central Limit Theorem',
        prompt: `A manufacturer claims its batteries have mean lifetime $\\mu = 500$ hours. A random sample of $n = 64$ batteries yields $\\sum(x - 500) = -384$ and $\\sum(x - 500)^2 = 16500$.\n(a) [4m] Compute unbiased estimates of the population mean and variance.\n(b) [5m] Perform a hypothesis test at the $1\\%$ significance level to determine whether the mean lifetime is less than $500$ hours, finding the $p$-value and explaining why the Central Limit Theorem is required.`,
        solution: `(a) $\\bar{x} = 500 - \\frac{384}{64} = 494$; $s^2 = \\frac{1}{63}\\!\\left(16500 - \\frac{(-384)^2}{64}\\right) = \\frac{14196}{63} \\approx 225.33$.\n(b) $H_0: \\mu = 500, H_1: \\mu < 500$. $z = \\frac{494 - 500}{\\sqrt{225.333/64}} \\approx -3.198$; $p\\text{-value} \\approx 0.000692 < 0.01 \\implies$ reject $H_0$. CLT is needed because the population distribution is unknown and $n = 64$ is large.`
      },
      {
        num: 11, marks: 10, topic: 'Stats: Correlation, Regression & Real-World Modelling',
        prompt: `Six paired measurements of wind speed $v$ (m/s) and turbine power output $P$ (kW) give $\\sum v = 42, \\sum v^2 = 322, \\sum P = 156, \\sum P^2 = 4588, \\sum vP = 1212$.\n(a) [4m] Calculate the product-moment correlation coefficient $r$ to 4 s.f. and find the exact least-squares regression line of $P$ on $v$.\n(b) [3m] Estimate $P$ when $v = 8.5\\text{ m/s}$, and explain why the $P$-intercept is physically meaningless.\n(c) [3m] Explain why the regression line of $v$ on $P$ should not be used to predict $P$ from $v$, and suggest how to linearise the physical cubic model $P = kv^3$.`,
        solution: `(a) $S_{vv} = 28, S_{PP} = 532, S_{vP} = 120 \\implies r = \\frac{120}{\\sqrt{28\\cdot 532}} \\approx 0.9832$; $b = \\frac{120}{28} = \\frac{30}{7}$, $a = 26 - \\frac{30}{7}(7) = -4 \\implies P = -4 + \\frac{30}{7}v$.\n(b) $P(8.5) \\approx 32.4\\text{ kW}$; at $v = 0$, power cannot be negative (turbines have a cut-in wind speed).\n(c) Regression of $v$ on $P$ minimises horizontal ($v$) squared residuals instead of vertical ($P$) ones. Linearise $P = kv^3$ by plotting $P$ against $v^3$ (or $\\ln P$ against $\\ln v$).`
      }
    ]
  },

  'exam-fm-9649-p1b': {
    moduleId: 'exam-fm-9649-p1b',
    pillar: 'h2fm',
    examType: 'syllabus',
    code: '9649 Paper 1B',
    title: 'H2 Further Math — Pure Creative Set B (10 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 9, topic: 'Complex Numbers: Binomial Trigonometric Sums',
        prompt: `(a) [5m] By expanding $(1 + e^{i\\theta})^n$ and factoring out $e^{i\\theta/2}$, prove that $\\sum_{k=0}^n \\binom{n}{k}\\cos(k\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\cos\\!\\left(\\frac{n\\theta}{2}\\right)$ and state the corresponding formula for $\\sum_{k=0}^n \\binom{n}{k}\\sin(k\\theta)$.\n(b) [4m] Hence compute the exact value of $\\sum_{k=0}^{12} \\binom{12}{k}\\cos\\!\\left(\\frac{k\\pi}{3}\\right)$.`,
        solution: `(a) $(1 + e^{i\\theta})^n = e^{in\\theta/2}(e^{-i\\theta/2} + e^{i\\theta/2})^n = (2\\cos(\\theta/2))^n e^{in\\theta/2}$. Taking real and imaginary parts yields the cosine sum and $2^n\\cos^n(\\theta/2)\\sin(n\\theta/2)$.\n(b) Set $n = 12, \\theta = \\frac{\\pi}{3}$: $(2\\cos\\frac{\\pi}{6})^{12}\\cos(2\\pi) = (\\sqrt{3})^{12}\\cdot 1 = 3^6 = 729$.`
      },
      {
        num: 2, marks: 9, topic: 'Polar Curves: Horizontal Tangents & Area',
        prompt: `Consider the cardioid $r = a(1 - \\cos\\theta)$ ($a > 0$, $0 \\le \\theta < 2\\pi$).\n(a) [5m] Find the exact polar coordinates of all points on the cardioid where the tangent is parallel to the initial line $\\theta = 0$ (including any cusp).\n(b) [4m] Compute the exact total area enclosed by the cardioid.`,
        solution: `(a) $y = a(\\sin\\theta - \\sin\\theta\\cos\\theta) \\implies \\frac{dy}{d\\theta} = a(\\cos\\theta - \\cos 2\\theta) = -a(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0$. Gives $(\\frac{3a}{2}, \\frac{2\\pi}{3})$, $(\\frac{3a}{2}, \\frac{4\\pi}{3})$, and cusp $(0, 0)$ (where $\\lim_{\\theta\\to 0} \\frac{dy/d\\theta}{dx/d\\theta} = 0$).\n(b) $A = \\frac{a^2}{2}\\int_0^{2\\pi}(1 - 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta = \\frac{3\\pi a^2}{2}$.`
      },
      {
        num: 3, marks: 10, topic: 'Cylindrical Shells & Surface Area of Revolution',
        prompt: `(a) [5m] Use the method of cylindrical shells to find the exact volume generated when the region under $y = \\sin x$ ($0 \\le x \\le \\pi$) is rotated $2\\pi$ radians about the $y$-axis.\n(b) [5m] Find the exact curved surface area generated when the arc $y = \\cosh x$ ($0 \\le x \\le 1$) is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) $V = 2\\pi\\int_0^\\pi x\\sin x\\,dx = 2\\pi\\left[-x\\cos x + \\sin x\\right]_0^\\pi = 2\\pi^2$.\n(b) $1 + (y')^2 = 1 + \\sinh^2 x = \\cosh^2 x \\implies S = 2\\pi\\int_0^1 \\cosh^2 x\\,dx = \\pi\\int_0^1 (1 + \\cosh 2x)\\,dx = \\pi\\!\\left(1 + \\frac{\\sinh 2}{2}\\right)$.`
      },
      {
        num: 4, marks: 10, topic: '2-Variable Calculus: Polar Chain Rule & Directional Derivative',
        prompt: `(a) [5m] Let $z = f(x, y)$ be differentiable and $x = r\\cos\\theta, y = r\\sin\\theta$. Prove via the multivariable chain rule that $\\left(\\frac{\\partial z}{\\partial x}\\right)^2 + \\left(\\frac{\\partial z}{\\partial y}\\right)^2 = \\left(\\frac{\\partial z}{\\partial r}\\right)^2 + \\frac{1}{r^2}\\left(\\frac{\\partial z}{\\partial \\theta}\\right)^2$.\n(b) [5m] For $f(x, y) = x^2 y - y^3$, find the equation of the tangent plane at $(2, 1, 3)$ and the directional derivative at $(2, 1)$ in the direction of $(3, -4)$.`,
        solution: `(a) $z_r = z_x\\cos\\theta + z_y\\sin\\theta$ and $\\frac{1}{r}z_\\theta = -z_x\\sin\\theta + z_y\\cos\\theta$. Squaring and adding cancels cross terms to give $z_x^2 + z_y^2$.\n(b) $f_x(2, 1) = 4, f_y(2, 1) = 1 \\implies$ tangent plane $4x + y - z = 6$. Unit direction $\\hat{\\mathbf{u}} = (\\frac{3}{5}, -\\frac{4}{5}) \\implies D_{\\hat{\\mathbf{u}}} f = \\frac{12 - 4}{5} = \\frac{8}{5}$.`
      },
      {
        num: 5, marks: 10, topic: '2nd-Order ODE: Repeated Root & Resonance',
        prompt: `Consider the initial value problem $\\frac{d^2 y}{dx^2} - 4\\frac{dy}{dx} + 4y = 6x e^{2x}$, with $y(0) = 1$ and $y'(0) = 3$.\n(a) [4m] Find the complementary function.\n(b) [6m] Explain why a trial particular integral of the form $(Cx + D)e^{2x}$ fails, determine the correct particular integral, and solve the IVP completely.`,
        solution: `(a) $(r - 2)^2 = 0 \\implies y_c = (A + Bx)e^{2x}$.\n(b) Both $e^{2x}$ and $xe^{2x}$ already solve the homogeneous ODE. Setting $y_p = u(x)e^{2x}$ gives $u''(x) = 6x \\implies u(x) = x^3$, so $y_p = x^3 e^{2x}$. General: $y = (A + Bx + x^3)e^{2x}$. $y(0) = 1 \\implies A = 1$; $y'(0) = 2A + B = 3 \\implies B = 1 \\implies y = (1 + x + x^3)e^{2x}$.`
      },
      {
        num: 6, marks: 10, topic: 'Non-Homogeneous 2nd-Order Recurrence Relation',
        prompt: `A sequence satisfies $u_{n+2} - 5u_{n+1} + 6u_n = 4^n$ for $n \\ge 0$, with $u_0 = 2$ and $u_1 = 5$.\n(a) [6m] Find the exact closed-form expression for $u_n$.\n(b) [4m] Hence find $\\sum_{k=0}^{n-1} u_k$ in closed form.`,
        solution: `(a) Characteristic $(r - 2)(r - 3) = 0 \\implies u_n^{(h)} = A\\cdot 2^n + B\\cdot 3^n$. Trial $u_n^{(p)} = c\\cdot 4^n \\implies c(16 - 20 + 6) = 1 \\implies c = \\frac{1}{2}$. From $u_0 = 2, u_1 = 5$: $A + B = \\frac{3}{2}, 2A + 3B = 3 \\implies A = \\frac{3}{2}, B = 0$. Thus $u_n = \\frac{3}{2}\\cdot 2^n + \\frac{1}{2}\\cdot 4^n$.\n(b) $\\sum_{k=0}^{n-1} u_k = \\frac{3}{2}(2^n - 1) + \\frac{1}{2}\\cdot\\frac{4^n - 1}{3} = \\frac{3}{2}\\cdot 2^n + \\frac{1}{6}\\cdot 4^n - \\frac{5}{3}$.`
      },
      {
        num: 7, marks: 10, topic: 'Matrices: Cayley-Hamilton & Matrix Powers',
        prompt: `Let $A = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}$.\n(a) [4m] Find the characteristic polynomial of $A$, verify the Cayley-Hamilton theorem directly, and express $A^{-1}$ as a linear combination of $A$ and $I$.\n(b) [6m] By writing $\\lambda^n = q(\\lambda)(\\lambda - 2)(\\lambda - 3) + a_n\\lambda + b_n$, find an explicit closed form for $A^n$ ($n \\in \\mathbb{Z}^+$) without inverting an eigenvector matrix.`,
        solution: `(a) $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$. Direct check: $A^2 = \\begin{pmatrix} 14 & -10 \\\\ 5 & -1 \\end{pmatrix} = 5A - 6I$. $A^{-1} = \\frac{1}{6}(5I - A) = \\frac{1}{6}\\begin{pmatrix} 1 & 2 \\\\ -1 & 4 \\end{pmatrix}$.\n(b) Setting $\\lambda = 2, 3$: $a_n = 3^n - 2^n$, $b_n = 3\\cdot 2^n - 2\\cdot 3^n$. By Cayley-Hamilton, $A^n = a_n A + b_n I = \\begin{pmatrix} 2\\cdot 3^n - 2^n & -2(3^n - 2^n) \\\\ 3^n - 2^n & 2\\cdot 2^n - 3^n \\end{pmatrix}$.`
      },
      {
        num: 8, marks: 10, topic: 'Linear Spaces: Orthogonal Projection in R^4',
        prompt: `Let $W = \\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\} \\subset \\mathbb{R}^4$, where $\\mathbf{v}_1 = (1, 1, 1, 1)^\\top$ and $\\mathbf{v}_2 = (1, -1, 1, -1)^\\top$.\n(a) [4m] Verify that $\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$ is an orthogonal basis of $W$ and construct an orthonormal basis $\\{\\mathbf{u}_1, \\mathbf{u}_2\\}$.\n(b) [6m] Compute the orthogonal projection $\\mathbf{p}$ of $\\mathbf{b} = (2, 0, 4, 2)^\\top$ onto $W$, verify $\\mathbf{b} - \\mathbf{p} \\perp W$, and state the exact shortest distance from $\\mathbf{b}$ to $W$.`,
        solution: `(a) $\\mathbf{v}_1\\cdot\\mathbf{v}_2 = 0$, $|\\mathbf{v}_1| = |\\mathbf{v}_2| = 2 \\implies \\mathbf{u}_1 = \\frac{1}{2}(1, 1, 1, 1)^\\top$, $\\mathbf{u}_2 = \\frac{1}{2}(1, -1, 1, -1)^\\top$.\n(b) $\\mathbf{p} = (\\mathbf{b}\\cdot\\mathbf{u}_1)\\mathbf{u}_1 + (\\mathbf{b}\\cdot\\mathbf{u}_2)\\mathbf{u}_2 = 4\\mathbf{u}_1 + 2\\mathbf{u}_2 = (3, 1, 3, 1)^\\top$. $\\mathbf{b} - \\mathbf{p} = (-1, -1, 1, 1)^\\top$ has zero dot product with $\\mathbf{v}_1, \\mathbf{v}_2$. Shortest distance $= |\\mathbf{b} - \\mathbf{p}| = 2$.`
      },
      {
        num: 9, marks: 11, topic: 'Numerical ODEs: Euler vs Improved Euler (Heun)',
        prompt: `Consider the IVP $\\frac{dy}{dx} = y - x$, $y(0) = 2$ on $[0, 0.4]$ with step size $h = 0.2$.\n(a) [3m] Solve the ODE analytically and compute the exact value of $y(0.4)$ to 5 decimal places.\n(b) [4m] Approximate $y(0.4)$ using Euler's method ($h = 0.2$).\n(c) [4m] Approximate $y(0.4)$ using Improved Euler (Heun's method) ($h = 0.2$) and explain why its error is dramatically smaller than Euler's.`,
        solution: `(a) Integrating factor $e^{-x}$ gives $y = x + 1 + e^x \\implies y(0.4) = 1.4 + e^{0.4} \\approx 2.89182$.\n(b) Euler: $y_1 = 2 + 0.2(2) = 2.4$; $y_2 = 2.4 + 0.2(2.4 - 0.2) = 2.84$ (error $0.05182$).\n(c) Heun: Step 1: $k_1 = 2, k_2 = 2.4 - 0.2 = 2.2 \\implies y_1 = 2.42$. Step 2: $k_1 = 2.22, \\tilde{y}_2 = 2.864, k_2 = 2.464 \\implies y_2 = 2.42 + 0.1(4.684) = 2.8884$ (error $0.00342$). Heun is globally $O(h^2)$ vs $O(h)$ for Euler.`
      },
      {
        num: 10, marks: 11, topic: 'Real-World Application: Logistic Harvesting & Tipping Point',
        prompt: `A fish population $P(t)$ (in thousands) under constant harvesting rate $H > 0$ obeys $\\frac{dP}{dt} = P(6 - P) - H$.\n(a) [4m] Find the maximum sustainable yield $H_{\\max}$, and for $H = 5$ find and classify both equilibrium populations.\n(b) [5m] For $H = 5$ and $P(0) = 2$, solve explicitly for $P(t)$.\n(c) [2m] Describe the long-term outcome if $H = 5$ and $P(0) = 0.8$.`,
        solution: `(a) $P(6 - P) = 9 - (P - 3)^2 \\implies H_{\\max} = 9$. For $H = 5$: $P^2 - 6P + 5 = 0 \\implies P = 1$ (unstable tipping point) and $P = 5$ (stable equilibrium).\n(b) $\\int \\frac{dP}{(5 - P)(P - 1)} = t \\implies \\frac{1}{4}\\ln\\frac{P - 1}{5 - P} = t + C$. At $t = 0, P = 2$: $\\frac{P - 1}{5 - P} = \\frac{1}{3}e^{4t} \\implies P(t) = \\frac{3 + 5e^{4t}}{3 + e^{4t}}$.\n(c) Since $P(0) < 1$, $\\frac{dP}{dt} < 0$ everywhere below $1$, so the population collapses to extinction ($P = 0$) in finite time.`
      }
    ]
  },

  'exam-fm-9649-p2b': {
    moduleId: 'exam-fm-9649-p2b',
    pillar: 'h2fm',
    examType: 'syllabus',
    code: '9649 Paper 2B',
    title: 'H2 Further Math — Pure (50m) + Stats (50m) Set B (10 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 9, topic: 'Pure: Complex Loci (Apollonius Circle)',
        prompt: `A complex number $z$ satisfies $|z - 4| = 2|z - 1|$.\n(a) [5m] Prove algebraically that the locus of $z$ on the Argand diagram is a circle, stating its exact centre and radius.\n(b) [4m] Hence find the exact maximum and minimum values of $|z - (3 + 4i)|$ for $z$ on this locus.`,
        solution: `(a) $(x - 4)^2 + y^2 = 4[(x - 1)^2 + y^2] \\implies 3x^2 + 3y^2 = 12 \\implies x^2 + y^2 = 4$: circle centre $O(0, 0)$, radius $2$.\n(b) Distance from $O$ to $(3, 4)$ is $5$; triangle inequality gives $\\min = 5 - 2 = 3$, $\\max = 5 + 2 = 7$.`
      },
      {
        num: 2, marks: 10, topic: 'Pure: Matrix Induction & Non-Diagonalisability',
        prompt: `Let $M = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$.\n(a) [6m] Prove by mathematical induction that $M^n = \\begin{pmatrix} 1 & n & \\frac{n(n-1)}{2} \\\\ 0 & 1 & n \\\\ 0 & 0 & 1 \\end{pmatrix}$ for all $n \\in \\mathbb{Z}^+$.\n(b) [4m] Explain rigorously why $M$ is not diagonalisable over $\\mathbb{R}$ even though all its eigenvalues are real.`,
        solution: `(a) Base $n = 1$ holds. Assuming true for $k$, $M^{k+1} = M^k M$ has $(1, 2)$ entry $k + 1$, $(2, 3)$ entry $k + 1$, and $(1, 3)$ entry $k + \\frac{k(k-1)}{2} = \\frac{k(k+1)}{2}$.\n(b) Only eigenvalue is $\\lambda = 1$ (algebraic multiplicity 3), but $\\text{Null}(M - I) = \\text{Span}\\{(1, 0, 0)^\\top\\}$ has dimension $1 < 3$, so no basis of 3 eigenvectors exists.`
      },
      {
        num: 3, marks: 10, topic: 'Pure: 2-Variable Stationary Points & Global Extrema',
        prompt: `Let $f(x, y) = x^3 + y^3 - 3xy$.\n(a) [6m] Find all stationary points of $f$ and classify each using the Hessian discriminant $D = f_{xx}f_{yy} - f_{xy}^2$.\n(b) [4m] Determine, with rigorous justification, whether $f$ attains a global minimum on $\\mathbb{R}^2$.`,
        solution: `(a) $f_x = 3x^2 - 3y = 0, f_y = 3y^2 - 3x = 0 \\implies (0, 0)$ and $(1, 1)$. $D = 36xy - 9$. At $(0, 0)$: $D = -9 < 0$ (saddle). At $(1, 1)$: $D = 27 > 0, f_{xx} = 6 > 0$ (local min, $f(1, 1) = -1$).\n(b) No global minimum: along $y = 0$, $f(x, 0) = x^3 \\to -\\infty$ as $x \\to -\\infty$.`
      },
      {
        num: 4, marks: 10, topic: 'Pure: Simpson Rule & Error Bound',
        prompt: `Consider $I = \\int_0^1 \\frac{1}{1 + x^2}\\,dx = \\frac{\\pi}{4}$.\n(a) [5m] Approximate $I$ using Simpson's Rule with $n = 4$ strips ($h = 0.25$) to 6 decimal places, and deduce an approximation to $\\pi$.\n(b) [5m] Given that $\\left|\\frac{d^4}{dx^4}\\!\\left(\\frac{1}{1+x^2}\\right)\\right| \\le 24$ on $[0, 1]$, use $|E_S| \\le \\frac{(b-a)h^4}{180}M_4$ to find the smallest even integer $n$ guaranteeing $|E_S| < 10^{-6}$.`,
        solution: `(a) Ordinates: $1, \\frac{16}{17}, \\frac{4}{5}, \\frac{16}{25}, \\frac{1}{2}$. $S_4 = \\frac{1}{12}\\!\\left[1.5 + 4(\\frac{16}{17} + \\frac{16}{25}) + 2(0.8)\\right] \\approx 0.785392 \\implies \\pi \\approx 3.141569$.\n(b) $\\frac{24}{180 n^4} < 10^{-6} \\implies n^4 > 133333.3 \\implies n > 19.11 \\implies$ smallest even $n = 20$.`
      },
      {
        num: 5, marks: 11, topic: 'Pure: Coupled 2x2 ODE System & Phase Portrait',
        prompt: `Solve the coupled system $\\dot{x} = 2x + y$, $\\dot{y} = x + 2y$ with $x(0) = 4, y(0) = 0$.\n(a) [5m] Express as $\\dot{\\mathbf{v}} = A\\mathbf{v}$, find the eigenvalues and eigenvectors of $A$, and write the general solution.\n(b) [3m] Apply the initial conditions to find $x(t)$ and $y(t)$ explicitly.\n(c) [3m] Prove that $x(t)^2 - y(t)^2 = 16e^{4t}$ and describe the trajectory in the $(x, y)$-plane as $t \\to \\infty$.`,
        solution: `(a) Eigenvalues $\\lambda_1 = 3$ with $(1, 1)^\\top$, $\\lambda_2 = 1$ with $(1, -1)^\\top \\implies \\mathbf{v}(t) = c_1 e^{3t}(1, 1)^\\top + c_2 e^t(1, -1)^\\top$.\n(b) $c_1 + c_2 = 4, c_1 - c_2 = 0 \\implies c_1 = c_2 = 2 \\implies x(t) = 2e^{3t} + 2e^t$, $y(t) = 2e^{3t} - 2e^t$.\n(c) $(x+y)(x-y) = (4e^{3t})(4e^t) = 16e^{4t}$; trajectory starts at $(4, 0)$ and grows asymptotically along the ray $y = x$ in the first quadrant.`
      },
      {
        num: 6, marks: 9, topic: 'Stats: Poisson Conditioning & Geometric Distribution',
        prompt: `(a) [4m] Requests arrive at a server as a Poisson process of rate $2.5$/min. Given that exactly 4 requests arrived in a 2-minute interval, find the exact probability that 3 of them arrived in the first minute.\n(b) [5m] A fair 6-sided die is rolled repeatedly until the first 6 appears ($N \\sim \\text{Geo}(1/6)$). Find $\\mathbb{E}(N)$, $\\text{Var}(N)$, and the exact probability that $N$ is even.`,
        solution: `(a) $X, Y \\sim \\text{Po}(2.5)$ independent $\\implies X \\mid (X + Y = 4) \\sim B(4, 0.5) \\implies \\binom{4}{3}(0.5)^4 = \\frac{1}{4}$.\n(b) $\\mathbb{E}(N) = 6$, $\\text{Var}(N) = \\frac{5/6}{1/36} = 30$. $P(N\\text{ even}) = \\sum_{k=1}^\\infty (\\frac{5}{6})^{2k-1}\\frac{1}{6} = \\frac{5/36}{1 - 25/36} = \\frac{5}{11}$.`
      },
      {
        num: 7, marks: 10, topic: 'Stats: Piecewise PDF, CDF & Transformation',
        prompt: `A continuous RV $X$ has PDF $f(x) = kx$ for $0 \\le x \\le 1$, $f(x) = k(2 - x)$ for $1 < x \\le 2$, and $0$ otherwise.\n(a) [3m] Find $k$ and the piecewise CDF $F(x)$.\n(b) [3m] Determine the exact interquartile range (IQR) of $X$.\n(c) [4m] Let $Y = X^2$. Derive the piecewise PDF $g(y)$ of $Y$ on $[0, 4]$.`,
        solution: `(a) Triangular area $\\frac{1}{2}(2)(k) = 1 \\implies k = 1$. $F(x) = \\frac{1}{2}x^2$ on $[0, 1]$, $1 - \\frac{1}{2}(2-x)^2$ on $(1, 2]$ ($0$ below, $1$ above).\n(b) $Q_1 = \\frac{1}{\\sqrt{2}}$, by symmetry $Q_3 = 2 - \\frac{1}{\\sqrt{2}} \\implies \\text{IQR} = 2 - \\sqrt{2}$.\n(c) $G(y) = F(\\sqrt{y}) \\implies g(y) = \\frac{1}{2\\sqrt{y}}f(\\sqrt{y})$: $g(y) = \\frac{1}{2}$ for $0 \\le y \\le 1$, and $g(y) = \\frac{1}{\\sqrt{y}} - \\frac{1}{2}$ for $1 < y \\le 4$ ($0$ otherwise).`
      },
      {
        num: 8, marks: 10, topic: 'Stats: Two-Sample Pooled t-Test & Confidence Interval',
        prompt: `Two algorithms $A$ and $B$ are timed on independent tasks (assume Normal with equal variances): $n_A = 8, \\bar{x}_A = 42.5, s_A^2 = 14.0$; $n_B = 10, \\bar{x}_B = 38.0, s_B^2 = 18.0$.\n(a) [4m] Compute the pooled variance estimate $s_p^2$ and state the degrees of freedom.\n(b) [6m] Test $H_0: \\mu_A = \\mu_B$ against $H_1: \\mu_A \\neq \\mu_B$ at the $5\\%$ significance level ($t_{16, 0.025} = 2.120$), and construct a $95\\%$ confidence interval for $\\mu_A - \\mu_B$.`,
        solution: `(a) $s_p^2 = \\frac{7(14.0) + 9(18.0)}{16} = \\frac{260}{16} = 16.25$, $\\text{df} = 16$.\n(b) $SE = \\sqrt{16.25(\\frac{1}{8} + \\frac{1}{10})} \\approx 1.9121$; $t = \\frac{4.5}{1.9121} \\approx 2.353 > 2.120 \\implies$ reject $H_0$. $95\\%$ CI: $4.5 \\pm 2.120(1.9121) = [0.446, 8.554]$.`
      },
      {
        num: 9, marks: 10, topic: 'Stats: Chi-Squared Test of Independence',
        prompt: `A survey of 100 students records Preferred Study Mode (Video, Textbook, Practice) by Stream: Science $[24, 12, 24]$ (total 60); Arts $[16, 18, 6]$ (total 40).\n(a) [6m] Compute the expected frequencies, degrees of freedom, and $\\chi^2$ test statistic, and test independence at the $1\\%$ significance level ($\\chi^2_{2, 0.01} = 9.210$).\n(b) [4m] Identify which cells contribute most to $\\chi^2$, and state the minimum expected-frequency rule for the test's validity.`,
        solution: `(a) Expected: Science $[24, 18, 18]$, Arts $[16, 12, 12]$. $\\text{df} = (2-1)(3-1) = 2$. $\\chi^2 = 0 + 2 + 2 + 0 + 3 + 3 = 10.0 > 9.210 \\implies$ reject $H_0$ (evidence of association).\n(b) Arts-Textbook and Arts-Practice each contribute $3.0$. Validity requires all expected counts $E_{ij} \\ge 5$ (otherwise merge categories).`
      },
      {
        num: 10, marks: 11, topic: 'Stats: Sign Test vs Wilcoxon Signed-Rank (Zero & Ties)',
        prompt: `Ten patients record blood pressure drops after a dietary intervention: $+5, -2, +8, 0, +4, +11, -3, +4, +9, +1$.\n(a) [3m] Explain how the zero observation is handled in both the Sign Test and the Wilcoxon Signed-Rank Test.\n(b) [4m] Perform a 1-tail Sign Test of $H_0: m = 0$ vs $H_1: m > 0$ at $5\\%$ significance.\n(c) [4m] Perform a 1-tail Wilcoxon Signed-Rank Test at $5\\%$ significance (critical $T \\le 8$), showing clearly how tied ranks are assigned.`,
        solution: `(a) Discard the zero observation, reducing effective sample size to $n = 9$ in both tests.\n(b) 7 positive out of 9: $P(B(9, 0.5) \\ge 7) = \\frac{36 + 9 + 1}{512} \\approx 0.0898 > 0.05 \\implies$ do not reject $H_0$.\n(c) Signed ranks of magnitudes: $+1(1), -2(2), -3(3), +4(4.5), +4(4.5), +5(6), +8(7), +9(8), +11(9)$. Negative rank sum $T^- = 2 + 3 = 5 \\le 8 \\implies$ REJECT $H_0$.`
      }
    ]
  },

  'exam-h3-9820-p1b': {
    moduleId: 'exam-h3-9820-p1b',
    pillar: 'h3math',
    examType: 'syllabus',
    code: '9820 Paper 1B',
    title: 'H3 Mathematics — Proof & Unfamiliar Text Set B (8 Qs · 80 Marks)',
    durationMins: 180,
    totalMarks: 80,
    questions: [
      {
        num: 1, marks: 8, topic: 'Pigeonhole Principle in Number Theory',
        prompt: `(a) [4m] Prove that among any 52 integers, there exist two whose sum or difference is divisible by 100.\n(b) [4m] Show that 51 integers is not sufficient by constructing an explicit counterexample and justifying why it works.`,
        solution: `(a) Partition residues mod 100 into 51 buckets: $\\{0\\}, \\{50\\}, \\{1, 99\\}, \\{2, 98\\}, \\dots, \\{49, 51\\}$. By PHP, 2 of 52 integers lie in the same bucket: equal residues give $100 \\mid (a - b)$; complementary residues give $100 \\mid (a + b)$.\n(b) $\\{0, 1, 2, \\dots, 50\\}$ has 51 integers; any two distinct elements have difference in $[1, 50]$ and sum in $[1, 99]$, neither divisible by 100.`
      },
      {
        num: 2, marks: 9, topic: 'Strong Induction & Algebraic Integers',
        prompt: `Let $a_n = (3 + \\sqrt{5})^n + (3 - \\sqrt{5})^n$ for $n \\in \\mathbb{Z}^+$.\n(a) [5m] Prove that $a_{n+2} = 6a_{n+1} - 4a_n$, and hence prove by strong induction that $a_n$ is an integer divisible by $2^n$ for all $n \\ge 1$.\n(b) [4m] Deduce that $\\lfloor (3 + \\sqrt{5})^n \\rfloor$ is an odd integer for every $n \\ge 1$.`,
        solution: `(a) $3 \\pm \\sqrt{5}$ are roots of $t^2 - 6t + 4 = 0 \\implies a_{n+2} = 6a_{n+1} - 4a_n$. Base: $a_1 = 6$ ($2^1 \\mid 6$), $a_2 = 28$ ($2^2 \\mid 28$). Step: $2^{k+1} \\mid a_{k+1}$ and $2^k \\mid a_k \\implies 2^{k+2} \\mid (6a_{k+1} - 4a_k)$.\n(b) Since $0 < 3 - \\sqrt{5} < 1$, $0 < (3 - \\sqrt{5})^n < 1$, so $\\lfloor (3 + \\sqrt{5})^n \\rfloor = a_n - 1$, which is odd since $2 \\mid a_n$.`
      },
      {
        num: 3, marks: 9, topic: 'Inequalities (Nesbitt & Cauchy-Schwarz)',
        prompt: `Let $a, b, c$ be positive real numbers.\n(a) [5m] Prove Nesbitt's inequality: $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and state all equality cases.\n(b) [4m] Prove that $\\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b} \\ge \\frac{a + b + c}{2}$.`,
        solution: `(a) Adding 3: $(a+b+c)\\sum\\frac{1}{b+c} = \\frac{1}{2}\\left(\\sum(b+c)\\right)\\left(\\sum\\frac{1}{b+c}\\right) \\ge \\frac{9}{2}$ by Cauchy-Schwarz; subtract 3 to get $\\ge \\frac{3}{2}$. Equality iff $a = b = c$.\n(b) By Cauchy-Schwarz (Engel form): $\\sum \\frac{a^2}{b+c} \\ge \\frac{(a+b+c)^2}{(b+c)+(c+a)+(a+b)} = \\frac{a+b+c}{2}$.`
      },
      {
        num: 4, marks: 10, topic: 'Combinatorics: Bijection & Hockey-Stick Identity',
        prompt: `(a) [5m] Give a purely combinatorial proof (without algebra or induction) of the Hockey-Stick Identity: $\\sum_{i=r}^n \\binom{i}{r} = \\binom{n + 1}{r + 1}$ ($0 \\le r \\le n$).\n(b) [5m] Hence find the exact number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 \\le 10$.`,
        solution: `(a) RHS counts $(r + 1)$-element subsets of $\\{1, 2, \\dots, n + 1\\}$. Partitioning by the largest element $i + 1$ ($r \\le i \\le n$), there are $\\binom{i}{r}$ ways to choose the remaining $r$ elements from $\\{1, \\dots, i\\}$. Summing over $i$ yields LHS.\n(b) For fixed sum $k \\in [0, 10]$, stars-and-bars gives $\\binom{k+3}{3}$. By Hockey-Stick: $\\sum_{k=0}^{10} \\binom{k+3}{3} = \\binom{14}{4} = 1001$.`
      },
      {
        num: 5, marks: 10, topic: 'Reduction Formula & Wallis Limit',
        prompt: `Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ for integers $n \\ge 0$.\n(a) [4m] Prove that $I_n = \\frac{n - 1}{n} I_{n - 2}$ for all $n \\ge 2$.\n(b) [3m] Evaluate $I_6$ and $I_7$ exactly.\n(c) [3m] Prove that $I_{2n+1} \\le I_{2n} \\le I_{2n-1}$ and deduce $\\lim_{n\\to\\infty} \\frac{I_{2n+1}}{I_{2n}} = 1$.`,
        solution: `(a) By parts ($u = \\sin^{n-1}x, dv = \\sin x\\,dx$): $I_n = (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x(1 - \\sin^2 x)\\,dx = (n-1)(I_{n-2} - I_n) \\implies I_n = \\frac{n-1}{n}I_{n-2}$.\n(b) $I_6 = \\frac{5\\cdot 3\\cdot 1}{6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{5\\pi}{32}$; $I_7 = \\frac{6\\cdot 4\\cdot 2}{7\\cdot 5\\cdot 3} = \\frac{16}{35}$.\n(c) $0 \\le \\sin x \\le 1$ on $[0, \\pi/2] \\implies I_{2n+1} \\le I_{2n} \\le I_{2n-1}$. Thus $\\frac{2n}{2n+1} = \\frac{I_{2n+1}}{I_{2n-1}} \\le \\frac{I_{2n+1}}{I_{2n}} \\le 1 \\implies$ limit $= 1$ by Squeeze Theorem.`
      },
      {
        num: 6, marks: 10, topic: 'Qualitative ODE Analysis & Monotone Convergence',
        prompt: `A differentiable function $f: [0, \\infty) \\to \\mathbb{R}$ satisfies $f(0) = 0$ and $f'(x) = \\frac{1}{1 + x^2 + f(x)^2}$ for all $x \\ge 0$.\n(a) [3m] Prove that $f$ is strictly increasing and $0 < f(x) < x$ for all $x > 0$.\n(b) [4m] Prove that $f(x) < \\frac{\\pi}{2}$ for all $x \\ge 0$, and deduce that $\\lim_{x\\to\\infty} f(x)$ exists.\n(c) [3m] Prove that $f$ is strictly concave on $(0, \\infty)$.`,
        solution: `(a) $f'(x) > 0 \\implies$ strictly increasing, so $f(x) > 0$ for $x > 0$. Also $f'(x) < 1$ on $(0, \\infty) \\implies$ by MVT, $f(x) = f'(c)x < x$.\n(b) $f'(t) \\le \\frac{1}{1 + t^2} \\implies f(x) = \\int_0^x f'(t)\\,dt \\le \\tan^{-1} x < \\frac{\\pi}{2}$. Strictly increasing and bounded above $\\implies$ limit exists.\n(c) $f''(x) = -\\frac{2x + 2f(x)f'(x)}{(1 + x^2 + f(x)^2)^2} < 0$ for $x > 0$ since $x, f(x), f'(x) > 0$.`
      },
      {
        num: 7, marks: 10, topic: 'Functional Equations',
        prompt: `(a) [4m] Find all functions $f: \\mathbb{R}\\setminus\\{0\\} \\to \\mathbb{R}$ such that $f(x) + 2f(1/x) = 3x$ for all $x \\neq 0$.\n(b) [6m] Find all differentiable functions $g: \\mathbb{R} \\to \\mathbb{R}$ satisfying $g(x + y) = g(x) + g(y) + 2xy$ for all $x, y \\in \\mathbb{R}$ and $g(1) = 1$.`,
        solution: `(a) Replace $x \\mapsto 1/x$: $f(1/x) + 2f(x) = 3/x$. Eliminate $f(1/x)$: $3f(x) = \\frac{6}{x} - 3x \\implies f(x) = \\frac{2}{x} - x$ (verify by substitution!).\n(b) Let $h(x) = g(x) - x^2 \\implies h(x + y) = h(x) + h(y)$ and $h(0) = 0, h(1) = 0$. Differentiating w.r.t. $y$ at $y = 0$: $h'(x) = h'(0) = k \\implies h(x) = kx$. $h(1) = 0 \\implies k = 0 \\implies g(x) = x^2$.`
      },
      {
        num: 8, marks: 14, topic: 'H3 Mathematical Text Reading: Ordinary Generating Functions',
        prompt: `**READ THIS TEXT:** Given a sequence $(a_0, a_1, a_2, \\dots)$, its *ordinary generating function* (OGF) is the formal power series $A(x) = \\sum_{n=0}^\\infty a_n x^n$. Sequence operations correspond to algebra on OGFs: (1) Right-shift: $x A(x) = \\sum_{n=1}^\\infty a_{n-1} x^n$; (2) Cauchy product: $A(x)B(x) = \\sum_{n=0}^\\infty c_n x^n$ where $c_n = \\sum_{k=0}^n a_k b_{n-k}$; (3) Geometric series: $\\frac{1}{1 - rx} = \\sum_{n=0}^\\infty r^n x^n$.\n(a) [4m] Let $a_0 = 1$ and $a_n = 2a_{n-1} + 1$ ($n \\ge 1$). Multiply by $x^n$ and sum over $n \\ge 1$ to show $A(x) = \\frac{1}{(1 - 2x)(1 - x)}$, and extract $a_n$ via partial fractions.\n(b) [5m] Apply the Cauchy product to $(1 + x)^m(1 + x)^n = (1 + x)^{m+n}$ to prove Vandermonde's Identity: $\\sum_{k=0}^r \\binom{m}{k}\\binom{n}{r - k} = \\binom{m + n}{r}$.\n(c) [5m] Write the OGF $P(x)$ for the number of ways to make $n$ cents using unlimited 1-cent, 2-cent, and 5-cent coins, and extract the coefficient of $x^7$ (number of ways to make 7 cents).`,
        solution: `(a) $A(x) - 1 = 2x A(x) + \\frac{x}{1 - x} \\implies (1 - 2x)A(x) = \\frac{1}{1 - x} \\implies A(x) = \\frac{2}{1 - 2x} - \\frac{1}{1 - x} \\implies a_n = 2^{n+1} - 1$.\n(b) LHS $= \\left(\\sum \\binom{m}{k}x^k\\right)\\left(\\sum \\binom{n}{j}x^j\\right)$; its $x^r$ coefficient is $\\sum_{k=0}^r \\binom{m}{k}\\binom{n}{r-k}$, which equals the $x^r$ coefficient $\\binom{m+n}{r}$ of RHS.\n(c) $P(x) = \\frac{1}{(1 - x)(1 - x^2)(1 - x^5)}$. Up to $x^7$, $(1 + x^2 + x^4 + x^6)(1 + x^5) = 1 + x^2 + x^4 + x^5 + x^6 + x^7 + \\dots$; multiplying by $\\frac{1}{1 - x}$ sums all coefficients up to $x^7$: $[x^7]P(x) = 6$.`
      }
    ]
  },

  'exam-h3-9820-p2b': {
    moduleId: 'exam-h3-9820-p2b',
    pillar: 'h3math',
    examType: 'syllabus',
    code: '9820 Paper 2B',
    title: 'H3 Mathematics — Olympiad Challenge Set B (10 Qs · 100 Marks)',
    durationMins: 180,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 10, topic: 'Number Theory: Divisibility & Multiplicative Order',
        prompt: `(a) [4m] Prove that for every prime $p \\ge 5$, $24 \\mid (p^2 - 1)$.\n(b) [6m] Prove that there is no integer $n > 1$ such that $n \\mid (2^n - 1)$.`,
        solution: `(a) $p$ is odd $\\implies p-1, p+1$ are consecutive evens, so $8 \\mid (p^2-1)$; $p \\not\\equiv 0 \\pmod 3 \\implies 3 \\mid (p^2-1)$; $\\gcd(8, 3) = 1 \\implies 24 \\mid (p^2-1)$.\n(b) Suppose $n > 1$ divides $2^n - 1$ ($n$ odd). Let $p$ be the smallest prime factor of $n$, and $d = \\text{ord}_p(2)$. Then $d \\mid n$ and $d \\mid (p - 1)$ (FLT), so $d \\mid \\gcd(n, p - 1) = 1 \\implies 2 \\equiv 1 \\pmod p$, contradiction.`
      },
      {
        num: 2, marks: 10, topic: 'Graph Theory: Handshaking & Mantel Theorem',
        prompt: `(a) [4m] Prove that in any finite simple graph, the number of vertices of odd degree is even.\n(b) [6m] Prove by induction on $n$ that a simple graph on $n$ vertices containing no triangle ($K_3$) has at most $\\lfloor n^2/4 \\rfloor$ edges.`,
        solution: `(a) $\\sum_v \\deg(v) = 2|E|$ is even, so the sum of odd degrees is even, requiring an even number of odd-degree vertices.\n(b) Base $n = 1, 2$ clear. For $n \\ge 3$, if $|E| > 0$, pick edge $uv$. No triangle $\\implies$ each vertex in $V\\setminus\\{u, v\\}$ connects to at most one of $u, v$ ($\\le n - 2$ edges). By IH, $V\\setminus\\{u, v\\}$ has $\\le \\lfloor(n-2)^2/4\\rfloor$ edges. Total $\\le 1 + (n-2) + \\lfloor(n-2)^2/4\\rfloor = \\lfloor n^2/4 \\rfloor$.`
      },
      {
        num: 3, marks: 10, topic: 'Cyclic Inequalities (AM-GM & Cauchy-Schwarz)',
        prompt: `For positive real numbers $a, b, c$, prove that:\n(a) [5m] $a^3 + b^3 + c^3 \\ge a^2 b + b^2 c + c^2 a$.\n(b) [5m] $\\frac{a^3}{b} + \\frac{b^3}{c} + \\frac{c^3}{a} \\ge ab + bc + ca$.`,
        solution: `(a) By AM-GM, $\\frac{a^3 + a^3 + b^3}{3} \\ge a^2 b$; summing cyclically yields $a^3 + b^3 + c^3 \\ge a^2 b + b^2 c + c^2 a$.\n(b) By AM-GM, $\\frac{a^3}{b} + ab \\ge 2a^2$. Summing cyclically gives $\\sum\\frac{a^3}{b} + \\sum ab \\ge 2(a^2 + b^2 + c^2) \\ge 2(ab + bc + ca) \\implies \\sum\\frac{a^3}{b} \\ge \\sum ab$.`
      },
      {
        num: 4, marks: 10, topic: 'Coloring Invariant & Tromino Tiling',
        prompt: `(a) [5m] Prove that a $10 \\times 10$ chessboard cannot be tiled by $1 \\times 4$ tetrominoes.\n(b) [5m] Prove by induction on $n$ that any $2^n \\times 2^n$ board with one arbitrary square removed can be tiled by L-shaped trominoes.`,
        solution: `(a) Partition the $10\\times 10$ board into $5\\times 5 = 25$ blocks of $2\\times 2$ colored in a checkerboard pattern: 13 black blocks (52 cells) and 12 white blocks (48 cells). Every $1\\times 4$ tile covers 2 black and 2 white cells, contradicting $52 \\neq 48$.\n(b) Base $n = 1$ is one L-tromino. Divide $2^{n+1}\\times 2^{n+1}$ into four $2^n\\times 2^n$ quadrants; place one L-tromino at the centre covering one corner of each of the 3 intact quadrants, then tile all 4 quadrants by IH.`
      },
      {
        num: 5, marks: 10, topic: 'Symmetry Integrals (King Property)',
        prompt: `(a) [4m] Evaluate $I = \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$ exactly.\n(b) [6m] Evaluate $J = \\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$ exactly.`,
        solution: `(a) Sub $x \\mapsto \\frac{\\pi}{2} - x$: $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.\n(b) Sub $x \\mapsto \\frac{\\pi}{4} - x$: $1 + \\tan(\\frac{\\pi}{4} - x) = 1 + \\frac{1 - \\tan x}{1 + \\tan x} = \\frac{2}{1 + \\tan x}$. Adding gives $2J = \\int_0^{\\pi/4} \\ln 2\\,dx = \\frac{\\pi}{4}\\ln 2 \\implies J = \\frac{\\pi}{8}\\ln 2$.`
      },
      {
        num: 6, marks: 10, topic: 'Integer Polynomials & Divisibility Cycle',
        prompt: `(a) [5m] Let $P(x)$ be a polynomial with integer coefficients. Prove that $(a - b) \\mid (P(a) - P(b))$ for all distinct integers $a, b$.\n(b) [5m] Prove that there is no integer-coefficient polynomial $P(x)$ such that $P(a) = b$, $P(b) = c$, and $P(c) = a$ for three distinct integers $a, b, c$.`,
        solution: `(a) $P(a) - P(b) = \\sum c_k(a^k - b^k)$, and $(a - b) \\mid (a^k - b^k)$ for every $k \\ge 1$.\n(b) By (a), $|a - b| \\mid |b - c| \\mid |c - a| \\mid |a - b| \\implies |a - b| = |b - c| = |c - a| = d > 0$. Then $(a - b) + (b - c) + (c - a) = 0$ is a sum of three terms $\\pm d$, which can never equal $0$ ($\\pm 3d$ or $\\pm d$), contradiction.`
      },
      {
        num: 7, marks: 10, topic: 'Recursive Sequences & Trigonometric Closed Form',
        prompt: `Define $(a_n)$ by $a_1 = 1$ and $a_{n+1} = \\sqrt{2 + a_n}$ for $n \\ge 1$.\n(a) [4m] Prove by induction that $a_n < 2$ and $a_n < a_{n+1}$ for all $n \\ge 1$.\n(b) [3m] Prove that $\\lim_{n\\to\\infty} a_n$ exists and determine its exact value.\n(c) [3m] Prove by induction that $a_n = 2\\cos\\!\\left(\\frac{\\pi}{3\\cdot 2^{n-1}}\\right)$ for all $n \\ge 1$.`,
        solution: `(a) $a_1 = 1 < 2$; if $a_k < 2$, $a_{k+1} = \\sqrt{2 + a_k} < 2$. $a_{n+1}^2 - a_n^2 = (2 - a_n)(1 + a_n) > 0 \\implies a_{n+1} > a_n$.\n(b) Monotone increasing and bounded above $\\implies$ limit $L$ exists; $L = \\sqrt{2 + L}, L > 0 \\implies L = 2$.\n(c) Base $n = 1$: $2\\cos(\\pi/3) = 1$. Step: $\\sqrt{2 + 2\\cos\\theta} = 2\\cos(\\theta/2)$ for $\\theta \\in (0, \\pi)$.`
      },
      {
        num: 8, marks: 10, topic: 'Roots of Unity & Quadratic Gauss Sum',
        prompt: `Let $\\omega = e^{2\\pi i/7}$, $\\alpha = \\omega + \\omega^2 + \\omega^4$, and $\\beta = \\omega^3 + \\omega^5 + \\omega^6$.\n(a) [4m] Prove that $1 + \\omega + \\omega^2 + \\dots + \\omega^6 = 0$, and find $\\alpha + \\beta$.\n(b) [6m] Compute $\\alpha\\beta$, find the quadratic equation with roots $\\alpha, \\beta$, and hence prove that $\\sin\\frac{2\\pi}{7} + \\sin\\frac{4\\pi}{7} + \\sin\\frac{8\\pi}{7} = \\frac{\\sqrt{7}}{2}$.`,
        solution: `(a) $\\frac{\\omega^7 - 1}{\\omega - 1} = 0 \\implies \\alpha + \\beta = -1$.\n(b) Expanding $\\alpha\\beta = 3 + (\\omega + \\dots + \\omega^6) = 2$. Quadratic $t^2 + t + 2 = 0 \\implies \\alpha, \\beta = \\frac{-1 \\pm i\\sqrt{7}}{2}$. Since $\\text{Im}(\\alpha) = \\sin\\frac{2\\pi}{7} + \\sin\\frac{4\\pi}{7} - \\sin\\frac{\\pi}{7} > 0$, $\\text{Im}(\\alpha) = \\frac{\\sqrt{7}}{2}$.`
      },
      {
        num: 9, marks: 10, topic: 'Inclusion-Exclusion & Surjective Functions',
        prompt: `(a) [6m] Use the Principle of Inclusion-Exclusion to prove that the number of surjective functions from an $m$-element set to an $n$-element set ($m \\ge n$) is $\\sum_{k=0}^n (-1)^k \\binom{n}{k}(n - k)^m$.\n(b) [4m] Hence compute the number of ways to distribute 5 distinct prizes to 3 distinct students so every student receives at least one prize, and explain why the sum equals $0$ when $m < n$.`,
        solution: `(a) Total functions $n^m$. Let $A_i$ be functions omitting element $i$; $|A_{i_1}\\cap\\dots\\cap A_{i_k}| = (n-k)^m$. PIE gives $|(\\bigcup A_i)^c| = \\sum_{k=0}^n (-1)^k \\binom{n}{k}(n-k)^m$.\n(b) $3^5 - 3(2^5) + 3(1^5) = 243 - 96 + 3 = 150$. When $m < n$, no surjection exists, so the formula counts $0$.`
      },
      {
        num: 10, marks: 10, topic: 'Rolle Theorem & Exact Root Counting',
        prompt: `(a) [5m] Prove using Rolle's Theorem that if a twice-differentiable function $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $f''(x) > 0$ for all $x \\in \\mathbb{R}$, then $f(x) = 0$ has at most two real roots.\n(b) [5m] Hence determine the exact number of real roots of $e^x = 3x + 1$, rigorously justifying both existence and upper bound.`,
        solution: `(a) Suppose 3 roots $x_1 < x_2 < x_3$. By Rolle's Theorem, $f'$ has roots $c_1 \\in (x_1, x_2)$ and $c_2 \\in (x_2, x_3)$; applying Rolle's Theorem to $f'$ gives $d \\in (c_1, c_2)$ with $f''(d) = 0$, contradicting $f'' > 0$.\n(b) Let $f(x) = e^x - 3x - 1$: $f''(x) = e^x > 0 \\implies$ at most 2 roots. $f(0) = 0$ is one root; $f(1) = e - 4 < 0$ and $f(2) = e^2 - 7 > 0 \\implies$ by IVT a second root lies in $(1, 2)$. Hence exactly 2 real roots.`
      }
    ]
  }
};
