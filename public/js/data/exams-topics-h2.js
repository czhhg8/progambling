// 22 Topic-Specific Mastery Exams for 2027 GCE A-Level H2 Mathematics (Syllabus 9758)
// 2 full papers (Exam A: Standard & Applied; Exam B: Non-Routine & Synthesis) for each of the 11 topics.
// Each paper: 9–10 questions (4–7 marks each), 50 marks total, 90 minutes.

export const H2_TOPIC_EXAMS = {
  // =========================================================================
  // 1. 9758-1: Functions, Graphs & Inequalities
  // =========================================================================
  'h2-9758-func-graphs-a': {
    moduleId: 'h2-9758-func-graphs-a',
    baseModuleId: 'h2-9758-func-graphs',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-1 Exam A',
    title: 'Functions, Graphs & Inequalities — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Rational Inequalities & Substitution',
        prompt: `(a) [3m] Without using a calculator, solve the inequality $\\frac{x^2 - 2x - 8}{x - 1} \\ge 0$.\n(b) [2m] Hence solve $\\frac{e^{2t} - 2e^t - 8}{e^t - 1} \\ge 0$.`,
        solution: `(a) Factorise numerator: $\\frac{(x - 4)(x + 2)}{x - 1} \\ge 0$. Critical values $x = -2, 1, 4$. Sign chart gives $-2 \\le x < 1$ or $x \\ge 4$.\n(b) Let $x = e^t > 0$. From (a), $0 < e^t < 1$ or $e^t \\ge 4$, so $t < 0$ or $t \\ge \\ln 4$.`
      },
      {
        num: 2, marks: 6, topic: 'Inverse Functions & Domain Restriction',
        prompt: `The function $f$ is defined by $f(x) = x^2 - 6x + 11$ for $x \\in \\mathbb{R},\\; x \\ge k$.\n(a) [1m] State the least value of $k$ such that $f^{-1}$ exists.\n(b) [3m] Using this value of $k$, find $f^{-1}(x)$ and state its domain.\n(c) [2m] Solve the equation $f(x) = f^{-1}(x)$ exactly.`,
        solution: `(a) $f(x) = (x - 3)^2 + 2$, turning point at $x = 3$, so least $k = 3$.\n(b) $y = (x - 3)^2 + 2 \\implies x = 3 + \\sqrt{y - 2}$ (since $x \\ge 3$). Thus $f^{-1}(x) = 3 + \\sqrt{x - 2}$ with domain $D_{f^{-1}} = R_f = [2, \\infty)$.\n(c) Since $f$ is strictly increasing on $[3, \\infty)$, $f(x) = f^{-1}(x) \\iff f(x) = x \\implies x^2 - 7x + 11 = 0 \\implies x = \\frac{7 + \\sqrt{5}}{2}$ (reject $\\frac{7 - \\sqrt{5}}{2} < 3$).`
      },
      {
        num: 3, marks: 5, topic: 'Composite Functions & Range',
        prompt: `Functions $f$ and $g$ are defined by $f(x) = \\frac{2x + 1}{x - 2}$ ($x \\in \\mathbb{R},\\; x > 2$) and $g(x) = \\ln(x - 1)$ ($x \\in \\mathbb{R},\\; x > 1$).\n(a) [2m] Find the range of $f$ and explain why the composite function $gf$ exists.\n(b) [2m] Find an expression for $gf(x)$ and state its exact range.\n(c) [1m] Explain why $fg$ does not exist.`,
        solution: `(a) $f(x) = 2 + \\frac{5}{x - 2}$. For $x > 2$, $\\frac{5}{x - 2} > 0$, so $R_f = (2, \\infty)$. Since $R_f = (2, \\infty) \\subseteq (1, \\infty) = D_g$, $gf$ exists.\n(b) $gf(x) = \\ln\\!\\left(\\frac{2x + 1}{x - 2} - 1\\right) = \\ln\\!\\left(\\frac{x + 3}{x - 2}\\right)$. As $f(x)$ covers $(2, \\infty)$, $f(x) - 1$ covers $(1, \\infty)$, so $R_{gf} = (\\ln 1, \\infty) = (0, \\infty)$.\n(c) $R_g = \\mathbb{R}$, which is NOT a subset of $D_f = (2, \\infty)$ (e.g., $g(2) = 0 \\notin D_f$), so $fg$ does not exist.`
      },
      {
        num: 4, marks: 6, topic: 'Rational Curve Sketching & Asymptotes',
        prompt: `The curve $C$ has equation $y = \\frac{x^2 - 2x + 5}{x - 1}$.\n(a) [2m] Express $y$ in the form $ax + b + \\frac{c}{x - 1}$ and state the equations of all asymptotes of $C$.\n(b) [2m] Find the exact coordinates of the stationary points of $C$ algebraically.\n(c) [2m] Deduce the range of values of $k$ for which $\\frac{x^2 - 2x + 5}{x - 1} = k$ has no real roots.`,
        solution: `(a) $y = \\frac{(x - 1)^2 + 4}{x - 1} = x - 1 + \\frac{4}{x - 1}$. Asymptotes: vertical $x = 1$, oblique $y = x - 1$.\n(b) $\\frac{dy}{dx} = 1 - \\frac{4}{(x - 1)^2} = 0 \\implies (x - 1)^2 = 4 \\implies x = 3$ or $x = -1$. Points: $(3, 4)$ (local min) and $(-1, -4)$ (local max).\n(c) No real roots when the horizontal line $y = k$ lies strictly between the local max and local min: $-4 < k < 4$.`
      },
      {
        num: 5, marks: 6, topic: 'Graph Transformations & Derived Graphs',
        prompt: `A curve $y = f(x)$ has a vertical asymptote $x = 2$, a horizontal asymptote $y = -1$, an $x$-intercept at $(4, 0)$, and a single local maximum at $(6, 2)$.\n(a) [2m] Describe a sequence of transformations that maps $y = f(x)$ onto $y = 3f(2x - 1) + 4$.\n(b) [4m] For the derived curve $y = \\frac{1}{f(x)}$, state the equations of all asymptotes, the coordinates of any axial intercepts that can be determined, and the coordinates and nature of its stationary point.`,
        solution: `(a) 1. Translate $1$ unit in the $+x$ direction ($f(x-1)$); 2. Scale parallel to the $x$-axis by factor $\\frac{1}{2}$ ($f(2x-1)$); 3. Scale parallel to the $y$-axis by factor $3$ ($3f(2x-1)$); 4. Translate $4$ units in the $+y$ direction ($3f(2x-1)+4$).\n(b) Vertical asymptote at $x = 4$ (where $f(x) = 0$); horizontal asymptote $y = -1$ (since $1/(-1) = -1$); $x$-intercept at $(2, 0)$ (corresponding to the vertical asymptote $x = 2$ of $y = f(x)$; $y$-intercept cannot be determined as $f(0)$ is not given); local minimum at $(6, \\frac{1}{2})$ (since $f(6) = 2 > 0$ is a local max).`
      },
      {
        num: 6, marks: 6, topic: 'Conics & Modulus Inequalities',
        prompt: `(a) [3m] Sketch the ellipse $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{4} = 1$, stating its centre and the coordinates of its four vertices.\n(b) [3m] Solve the inequality $|2x - 3| < x + 1$ algebraically, and state the set of integer solutions.`,
        solution: `(a) Centre $(2, -1)$, semi-major axis $a = 3$ (horizontal), semi-minor axis $b = 2$ (vertical). Vertices: $(-1, -1), (5, -1), (2, 1), (2, -3)$.\n(b) Requires $x + 1 > 0 \\implies x > -1$, and $-(x + 1) < 2x - 3 < x + 1$. Left: $-x - 1 < 2x - 3 \\implies 3x > 2 \\implies x > \\frac{2}{3}$. Right: $2x - 3 < x + 1 \\implies x < 4$. Combined: $\\frac{2}{3} < x < 4$. Integer solutions: $\\{1, 2, 3\\}$.`
      },
      {
        num: 7, marks: 5, topic: 'System of Linear Equations (GC Modelling)',
        prompt: `A bakery assembles three types of gift hampers: Classic, Deluxe, and Royal. Each Classic hamper contains $2$ cakes, $3$ tarts, and $1$ box of cookies; each Deluxe hamper contains $3$ cakes, $2$ tarts, and $2$ boxes of cookies; each Royal hamper contains $4$ cakes, $5$ tarts, and $3$ boxes of cookies. On a particular day, the bakery uses exactly $101$ cakes, $106$ tarts, and $66$ boxes of cookies.\n(a) [3m] Form a system of linear equations and find the number of hampers of each type assembled.\n(b) [2m] Given that Classic, Deluxe, and Royal hampers sell for $\\$35$, $\\$48$, and $\\$65$ respectively, find the total revenue.`,
        solution: `(a) Let $c, d, r$ be the numbers of Classic, Deluxe, and Royal hampers: $2c + 3d + 4r = 101$, $3c + 2d + 5r = 106$, $c + 2d + 3r = 66$. Solving gives $c = 12$, $d = 15$, $r = 8$.\n(b) Total revenue $= 12(35) + 15(48) + 8(65) = 420 + 720 + 520 = \\$1660$.`
      },
      {
        num: 8, marks: 5, topic: 'Hyperbola Sketching & Asymptotes',
        prompt: `The curve $H$ has equation $\\frac{(y - 1)^2}{4} - \\frac{(x + 2)^2}{9} = 1$.\n(a) [3m] State the coordinates of the centre and vertices of $H$, and find the equations of its two asymptotes.\n(b) [2m] Sketch $H$, clearly indicating its centre, vertices, and asymptotes.`,
        solution: `(a) Centre $(-2, 1)$. Transverse axis is vertical ($a = 2, b = 3$), so vertices are $(-2, 3)$ and $(-2, -1)$. Asymptotes: $y - 1 = \\pm\\frac{2}{3}(x + 2)$, i.e. $y = \\frac{2}{3}x + \\frac{7}{3}$ and $y = -\\frac{2}{3}x - \\frac{1}{3}$.\n(b) Two branches opening upwards from $(-2, 3)$ and downwards from $(-2, -1)$, approaching the two oblique asymptotes intersecting at $(-2, 1)$.`
      },
      {
        num: 9, marks: 6, topic: 'Derived Graph $y = f\'(x)$ from $y = f(x)$',
        prompt: `A smooth curve $y = f(x)$ is defined for $x > 0$. It has a vertical asymptote $x = 0$ (with $f(x) \\to +\\infty$ as $x \\to 0^+$), a horizontal asymptote $y = 3$ as $x \\to +\\infty$, $x$-intercepts at $(1, 0)$ and $(4, 0)$, a single local minimum at $(2, -1)$, and a single point of inflexion at $(3, -0.5)$ where the gradient is $0.8$.\n(a) [2m] State the equations of all asymptotes of the gradient curve $y = f'(x)$.\n(b) [4m] Sketch the curve $y = f'(x)$ for $x > 0$, clearly labelling its axial intercept, stationary point, and asymptotes.`,
        solution: `(a) Vertical asymptote $x = 0$ (since $f'(x) \\to -\\infty$ as $x \\to 0^+$) and horizontal asymptote $y = 0$ (since $f(x) \\to 3$ horizontally as $x \\to +\\infty$).\n(b) For $0 < x < 2$, $f$ is decreasing so $f'(x) < 0$, rising from $-\\infty$ to cross the $x$-axis at $(2, 0)$. For $x > 2$, $f'(x) > 0$, rising to a local maximum at $(3, 0.8)$ (corresponding to the point of inflexion) and then decreasing asymptotically towards $y = 0$ from above as $x \\to +\\infty$.`
      }
    ]
  },

  'h2-9758-func-graphs-b': {
    moduleId: 'h2-9758-func-graphs-b',
    baseModuleId: 'h2-9758-func-graphs',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-1 Exam B',
    title: 'Functions, Graphs & Inequalities — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Decreasing Function & Off-Diagonal $f(x) = f^{-1}(x)$',
        prompt: `The function $f$ is defined by $f(x) = \\frac{3 - x}{x + 1}$ for $x \\in \\mathbb{R},\\; x > -1$.\n(a) [2m] Show that $f$ is self-inverse, i.e. $f^{-1}(x) = f(x)$ for all $x > -1$.\n(b) [3m] Explain why the equation $f(x) = f^{-1}(x)$ has infinitely many solutions here, and find the unique point where $y = f(x)$ intersects $y = x$.`,
        solution: `(a) Let $y = \\frac{3 - x}{x + 1}$. Then $xy + y = 3 - x \\implies x(y + 1) = 3 - y \\implies x = \\frac{3 - y}{y + 1}$. Since $f(x) = -1 + \\frac{4}{x+1}$, $R_f = (-1, \\infty) = D_f$, so $f^{-1}(x) = f(x)$.\n(b) Because $f$ is self-inverse, $f(x) = f^{-1}(x)$ is an identity satisfied by EVERY $x > -1$ (its graph is symmetric about $y = x$ and strictly decreasing). Intersecting with $y = x$: $x^2 + 2x - 3 = 0 \\implies (x + 3)(x - 1) = 0 \\implies x = 1$ (since $x > -1$), giving $(1, 1)$.`
      },
      {
        num: 2, marks: 6, topic: 'Piecewise Function, Composite & Inverse',
        prompt: `The function $f$ is defined on $[0, 4]$ by\n$$f(x) = \\begin{cases} x^2, & 0 \\le x \\le 2, \\\\ 8 - 2x, & 2 < x \\le 4. \\end{cases}$$\n(a) [3m] Explain why $f^{-1}$ does not exist on $[0, 4]$, and find $f(f(x))$ for $x \\in (2, 4]$.\n(b) [3m] Solve $f(f(x)) = 1$ for $x \\in [0, 4]$.`,
        solution: `(a) $f(0) = 0$ and $f(4) = 0$ (not one-to-one, fails horizontal line test). For $2 < x \\le 4$, $f(x) = 8 - 2x \\in [0, 4)$. If $3 \\le x \\le 4$, $f(x) \\in [0, 2]$, so $f(f(x)) = (8 - 2x)^2$. If $2 < x < 3$, $f(x) \\in (2, 4)$, so $f(f(x)) = 8 - 2(8 - 2x) = 4x - 8$.\n(b) Let $u = f(x)$. Then $f(u) = 1 \\implies u^2 = 1$ ($u \\in [0,2]$) giving $u = 1$, OR $8 - 2u = 1$ ($u \\in (2,4]$) giving $u = 3.5$. Now solve $f(x) = 1$: $x = 1$ or $8 - 2x = 1 \\implies x = 3.5$. Solve $f(x) = 3.5$: $x^2 = 3.5 \\implies x = \\sqrt{3.5}$ or $8 - 2x = 3.5 \\implies x = 2.25$. Solutions: $x \\in \\{1, \\sqrt{3.5}, 2.25, 3.5\\}$.`
      },
      {
        num: 3, marks: 5, topic: 'Parametric Curve & Cartesian Equivalence',
        prompt: `A curve $C$ is defined parametrically by $x = t + \\frac{1}{t}$ and $y = t - \\frac{1}{t}$ for $t > 0$.\n(a) [3m] Find the Cartesian equation of $C$ and state the exact region of the $(x, y)$-plane that $C$ occupies.\n(b) [2m] Sketch $C$, clearly indicating its vertex, symmetry, and asymptotes.`,
        solution: `(a) $x^2 - y^2 = \\left(t + \\frac{1}{t}\\right)^2 - \\left(t - \\frac{1}{t}\\right)^2 = 4$, so $\\frac{x^2}{4} - \\frac{y^2}{4} = 1$. Since $t > 0$, by AM-GM $x = t + \\frac{1}{t} \\ge 2$ while $y \\in \\mathbb{R}$, so $C$ is ONLY the right branch ($x \\ge 2$) of the rectangular hyperbola.\n(b) Vertex at $(2, 0)$, symmetric about the $x$-axis, oblique asymptotes $y = x$ and $y = -x$ as $x \\to +\\infty$.`
      },
      {
        num: 4, marks: 7, topic: 'Rational Curve with Parameter $a$',
        prompt: `Consider the curve $C_a$ with equation $y = f(x) = \\frac{x^2 + ax + 4}{x}$, where $a \\in \\mathbb{R}$.\n(a) [2m] Show that the $x$-coordinates of the stationary points of $C_a$ are independent of $a$, and find their coordinates in terms of $a$.\n(b) [2m] Find the range of values of $a$ for which $C_a$ does not intersect the $x$-axis.\n(c) [3m] Sketch $y = |f(x)|$ when $a = -5$, labelling all axial intercepts, asymptotes, and turning points.`,
        solution: `(a) $y = x + a + \\frac{4}{x} \\implies \\frac{dy}{dx} = 1 - \\frac{4}{x^2} = 0 \\implies x = \\pm 2$ (independent of $a$). Stationary points: $(2, a + 4)$ (min) and $(-2, a - 4)$ (max).\n(b) No $x$-intercepts $\\iff x^2 + ax + 4 = 0$ has $\\Delta = a^2 - 16 < 0 \\iff -4 < a < 4$.\n(c) For $a = -5$: $y = \\frac{(x - 1)(x - 4)}{x}$ has $x$-intercepts $1, 4$, vertical asymptote $x = 0$, oblique asymptote $y = x - 5$, min $(2, -1)$, max $(-2, -9)$. Reflecting $y < 0$ upward gives $y = |f(x)|$ with sharp cusps at $(1, 0), (4, 0)$, local max at $(2, 1)$, local min at $(-2, 9)$, and asymptotes $x = 0$, $y = x - 5$ ($x \\to +\\infty$), $y = 5 - x$ ($x \\to -\\infty$).`
      },
      {
        num: 5, marks: 5, topic: 'Modulus & Rational Inequality Synthesis',
        prompt: `(a) [3m] Solve the inequality $\\frac{|x - 2|}{x + 1} \\le 2$ algebraically.\n(b) [2m] Hence deduce the solution set of $\\frac{|x^2 - 2|}{x^2 + 1} \\le 2$ and explain your reasoning clearly.`,
        solution: `(a) Case 1 ($x < -1$): LHS $\\le 0 < 2$, so ALL $x < -1$ satisfy the inequality. Case 2 ($x > -1$): multiply by $x + 1 > 0$ to get $|x - 2| \\le 2x + 2 \\iff -(2x + 2) \\le x - 2 \\le 2x + 2$. Left: $-2x - 2 \\le x - 2 \\implies 3x \\ge 0 \\implies x \\ge 0$. Right: $x - 2 \\le 2x + 2 \\implies x \\ge -4$. Combined: $x < -1$ or $x \\ge 0$.\n(b) Replace $x$ by $x^2$. Since $x^2 \\ge 0$ for all $x \\in \\mathbb{R}$, every real $x$ falls into the $x^2 \\ge 0$ branch, so the solution set is $x \\in \\mathbb{R}$.`
      },
      {
        num: 6, marks: 5, topic: 'Non-Commutative Transformations & Derived Graph $y = f(|x|)$',
        prompt: `The curve $y = g(x)$ is obtained from $y = \\ln x$ ($x > 0$) by translating $2$ units in the $-x$ direction, scaling parallel to the $x$-axis by factor $\\frac{1}{2}$, and then reflecting in the $y$-axis.\n(a) [2m] Find the equation of $y = g(x)$ and state its domain and asymptote.\n(b) [3m] Sketch $y = g(|x|)$, clearly labelling its domain, axial intercepts, and asymptotes, and explain why $g(|x|)$ is an even function.`,
        solution: `(a) Step 1: $\\ln(x + 2)$. Step 2: $\\ln(2x + 2)$. Step 3 (reflect in $y$-axis, $x \\mapsto -x$): $g(x) = \\ln(2 - 2x)$. Domain: $2 - 2x > 0 \\implies x < 1$. Vertical asymptote: $x = 1$.\n(b) $g(|x|) = \\ln(2 - 2|x|)$. Domain: $|x| < 1 \\implies -1 < x < 1$. Since $g(|-x|) = g(|x|)$, it is symmetric about the $y$-axis (even). $y$-intercept $(0, \\ln 2)$; $x$-intercepts when $2 - 2|x| = 1 \\implies (\\pm \\frac{1}{2}, 0)$; vertical asymptotes $x = -1$ and $x = 1$; sharp peak at $(0, \\ln 2)$.`
      },
      {
        num: 7, marks: 5, topic: 'Inverse Functions & Composite Existence',
        prompt: `Functions $f$ and $g$ are defined by $f(x) = \\sqrt{x + 3}$ for $x \\ge -3$, and $g(x) = x^2 - 4x$ for $x \\le k$.\n(a) [2m] Find the largest value of $k$ such that $g^{-1}$ exists, and state the range of $g$ for this value of $k$.\n(b) [3m] With $k = 2$, explain why $fg$ does not exist, and find $g^{-1}(x)$ together with its exact domain.`,
        solution: `(a) $g(x) = (x - 2)^2 - 4$, turning point at $x = 2$, so largest $k = 2$. For $x \\le 2$, $R_g = [-4, \\infty)$.\n(b) $D_f = [-3, \\infty)$. Since $R_g = [-4, \\infty) \\not\\subseteq [-3, \\infty)$ (e.g. $g(2) = -4 \\notin D_f$), $fg$ does not exist. Letting $y = (x - 2)^2 - 4$ with $x \\le 2$ gives $(x - 2)^2 = y + 4 \\implies x = 2 - \\sqrt{y + 4}$ (taking the negative root since $x \\le 2$). Thus $g^{-1}(x) = 2 - \\sqrt{x + 4}$ with domain $D_{g^{-1}} = R_g = [-4, \\infty)$.`
      },
      {
        num: 8, marks: 6, topic: 'Irrational Critical Values & Modulus Substitution',
        prompt: `(a) [3m] Without using a calculator, solve the inequality $\\frac{2x + 1}{x - 2} > x$ in exact form.\n(b) [3m] Hence solve $\\frac{2|x| + 1}{|x| - 2} > |x|$ in exact form.`,
        solution: `(a) $\\frac{2x + 1 - x(x - 2)}{x - 2} > 0 \\implies \\frac{x^2 - 4x - 1}{x - 2} < 0$. Roots of $x^2 - 4x - 1 = 0$ are $2 \\pm \\sqrt{5}$. Critical values: $2 - \\sqrt{5} < 2 < 2 + \\sqrt{5}$. Sign chart gives $x < 2 - \\sqrt{5}$ or $2 < x < 2 + \\sqrt{5}$.\n(b) Replace $x$ with $|x| \\ge 0$. Since $2 - \\sqrt{5} < 0$, $|x| < 2 - \\sqrt{5}$ has no solution. Thus $2 < |x| < 2 + \\sqrt{5}$, giving $2 < x < 2 + \\sqrt{5}$ or $-2 - \\sqrt{5} < x < -2$.`
      },
      {
        num: 9, marks: 6, topic: 'Derived Graph $y^2 = f(x)$ & Circle Intersection',
        prompt: `Consider the curve $C$ with equation $y^2 = \\frac{4}{x^2 + 1}$.\n(a) [3m] Sketch $C$, stating its symmetry, axial intercepts, and asymptote.\n(b) [3m] Find the exact set of values of $m$ ($m > 0$) such that the circle $x^2 + y^2 = m$ intersects $C$ at exactly four distinct points.`,
        solution: `(a) $y = \\pm\\frac{2}{\\sqrt{x^2 + 1}}$. Symmetric about both axes; $y$-intercepts $(0, 2)$ and $(0, -2)$ (turning points of upper/lower branches); no $x$-intercepts; horizontal asymptote $y = 0$ as $x \\to \\pm\\infty$.\n(b) Substituting $y^2 = m - x^2$ gives $(m - x^2)(x^2 + 1) = 4 \\implies u^2 + (1 - m)u + (4 - m) = 0$ where $u = x^2$. Each root $u > 0$ yields $4$ distinct intersection points $(\\pm\\sqrt{u}, \\pm\\frac{2}{\\sqrt{u+1}})$, while $u = 0$ yields $2$ points $(0, \\pm 2)$. For $m > 4$: product $4 - m < 0$ gives a unique $u > 0$ (4 points). For $m = 4$: $u = 0, 3$ (6 points). For $0 < m < 4$: $\\Delta = (1 - m)^2 - 4(4 - m) = (m + 5)(m - 3)$; at $m = 3$, double root $u = 1$ gives 4 points (tangency), while $3 < m < 4$ gives 8 points and $m < 3$ gives 0 points. Hence $m = 3$ or $m > 4$.`
      }
    ]
  },

  // =========================================================================
  // 2. 9758-2: Sequences & Series
  // =========================================================================
  'h2-9758-seq-series-a': {
    moduleId: 'h2-9758-seq-series-a',
    baseModuleId: 'h2-9758-seq-series',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-2 Exam A',
    title: 'Sequences & Series — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Sum $S_n$ to General Term $u_n$',
        prompt: `The sum of the first $n$ terms of a series is given by $S_n = 3n^2 - 5n + 2$ for $n \\ge 1$.\n(a) [3m] Find $u_1$ and a simplified expression for $u_n$ for $n \\ge 2$.\n(b) [2m] Explain whether the sequence $\\{u_n\\}_{n \\ge 1}$ is an arithmetic progression.`,
        solution: `(a) $u_1 = S_1 = 3 - 5 + 2 = 0$. For $n \\ge 2$: $u_n = S_n - S_{n-1} = (3n^2 - 5n + 2) - (3(n-1)^2 - 5(n-1) + 2) = 6n - 8$.\n(b) At $n = 1$, $6(1) - 8 = -2 \\neq 0 = u_1$. Since $u_2 - u_1 = 4 - 0 = 4$ whereas $u_3 - u_2 = 10 - 4 = 6$, the full sequence from $n = 1$ is NOT an AP (though it is an AP from $n = 2$ onwards).`
      },
      {
        num: 2, marks: 6, topic: 'Arithmetic Progression Simultaneous Equations',
        prompt: `In an arithmetic progression, the 5th term is $19$ and the sum of the first 12 terms is $282$.\n(a) [3m] Find the first term $a$ and common difference $d$.\n(b) [3m] Find the least integer $n$ such that the sum of the first $n$ terms exceeds $2000$.`,
        solution: `(a) $a + 4d = 19$ and $6(2a + 11d) = 282 \\implies 2a + 11d = 47$. Subtracting $2(a + 4d) = 38$ gives $3d = 9 \\implies d = 3$, $a = 7$.\n(b) $S_n = \\frac{n}{2}(14 + 3(n-1)) = \\frac{n(3n + 11)}{2} > 2000 \\implies 3n^2 + 11n - 4000 > 0$. Positive root $n = \\frac{-11 + \\sqrt{121 + 48000}}{6} \\approx 34.73$, so least $n = 35$.`
      },
      {
        num: 3, marks: 5, topic: 'Geometric Progression & Infinite Convergence',
        prompt: `A geometric progression has first term $a$ and common ratio $r$. Given that $u_2 = 12$ and $S_\\infty = 54$.\n(a) [3m] Find the two possible values of $r$ and the corresponding values of $a$.\n(b) [2m] For the progression with the smaller value of $r$, find the exact sum of all odd-numbered terms $u_1 + u_3 + u_5 + \\dots$.`,
        solution: `(a) $ar = 12$ and $\\frac{a}{1 - r} = 54 \\implies 54r(1 - r) = 12 \\implies 9r^2 - 9r + 2 = 0 \\implies (3r - 1)(3r - 2) = 0$. Both satisfy $|r| < 1$: $r = \\frac{1}{3}, a = 36$ or $r = \\frac{2}{3}, a = 18$.\n(b) For $r = \\frac{1}{3}, a = 36$: odd terms form a GP with first term $36$ and common ratio $r^2 = \\frac{1}{9}$. Sum $= \\frac{36}{1 - 1/9} = \\frac{81}{2}$.`
      },
      {
        num: 4, marks: 5, topic: 'Mixed AP & GP Relationship',
        prompt: `Three distinct non-zero numbers $x, y, z$ form an arithmetic progression in that order, while $x, z, y$ form a geometric progression in that order.\n(a) [3m] Find the exact common ratio $r$ of the geometric progression.\n(b) [2m] Given that $x = 16$, find the sum of the first 10 terms of the geometric progression.`,
        solution: `(a) AP: $2y = x + z$. GP: $z = xr, y = xr^2$. Substituting: $2xr^2 = x + xr \\implies 2r^2 - r - 1 = 0$ (since $x \\neq 0$) $\\implies (2r + 1)(r - 1) = 0$. Since numbers are distinct, $r \\neq 1$, so $r = -\\frac{1}{2}$.\n(b) $S_{10} = \\frac{16(1 - (-1/2)^{10})}{1 - (-1/2)} = \\frac{32}{3}\\left(1 - \\frac{1}{1024}\\right) = \\frac{32}{3}\\cdot\\frac{1023}{1024} = \\frac{341}{32}$.`
      },
      {
        num: 5, marks: 6, topic: 'Sigma Notation & Linearity',
        prompt: `(a) [3m] Evaluate $\\sum_{r=1}^{20} \\left(4r - 3 + 2\\cdot 3^{r-1}\\right)$ in exact form.\n(b) [3m] Show that $\\sum_{r=n+1}^{2n} (2r - 1) = 3n^2$, and hence find $\\sum_{r=11}^{20} (2r - 1)$.`,
        solution: `(a) AP part: $\\sum_{r=1}^{20}(4r - 3) = \\frac{20}{2}(1 + 77) = 780$. GP part: $2\\cdot\\frac{3^{20} - 1}{3 - 1} = 3^{20} - 1$. Total $= 3^{20} + 779$.\n(b) $\\sum_{r=1}^{2n}(2r - 1) - \\sum_{r=1}^{n}(2r - 1) = (2n)^2 - n^2 = 3n^2$. Setting $n = 10$ gives $\\sum_{r=11}^{20}(2r - 1) = 3(10)^2 = 300$.`
      },
      {
        num: 6, marks: 6, topic: 'Financial Modelling (Compound Savings)',
        prompt: `At the start of each month, Maya deposits $\\$500$ into an investment account that pays $0.4\\%$ compound interest at the end of every month.\n(a) [3m] Show that at the end of $n$ months, the total value $V_n$ in the account is $125500(1.004^n - 1)$.\n(b) [3m] Find the minimum number of complete months needed for Maya's account balance to first exceed $\\$25\\,000$.`,
        solution: `(a) $V_n = 500(1.004^n + 1.004^{n-1} + \\dots + 1.004) = 500(1.004)\\frac{1.004^n - 1}{1.004 - 1} = \\frac{502}{0.004}(1.004^n - 1) = 125500(1.004^n - 1)$.\n(b) $125500(1.004^n - 1) > 25000 \\implies 1.004^n > 1 + \\frac{25000}{125500} = \\frac{301}{251} \\implies n > \\frac{\\ln(301/251)}{\\ln 1.004} \\approx 45.51$. Minimum complete months $= 46$.`
      },
      {
        num: 7, marks: 5, topic: 'Method of Differences (Basic Telescoping)',
        prompt: `(a) [2m] Express $\\frac{1}{r(r + 1)}$ in partial fractions.\n(b) [3m] Hence find $\\sum_{r=1}^n \\frac{1}{r(r + 1)}$ in simplified form, and deduce the exact value of $\\sum_{r=10}^\\infty \\frac{1}{r(r + 1)}$.`,
        solution: `(a) $\\frac{1}{r(r + 1)} = \\frac{1}{r} - \\frac{1}{r + 1}$.\n(b) $\\sum_{r=1}^n \\left(\\frac{1}{r} - \\frac{1}{r + 1}\\right) = 1 - \\frac{1}{n + 1} = \\frac{n}{n + 1}$. As $n \\to \\infty$, $S_\\infty = 1$, so $\\sum_{r=10}^\\infty \\frac{1}{r(r + 1)} = S_\\infty - S_9 = 1 - \\frac{9}{10} = \\frac{1}{10}$.`
      },
      {
        num: 8, marks: 6, topic: 'Bouncing Ball Geometric Series',
        prompt: `A ball is dropped vertically from a height of $12\\text{ m}$ onto a flat floor. After each bounce, it rebounds to $\\frac{3}{4}$ of the height from which it fell.\n(a) [3m] Find the total vertical distance travelled by the ball when it hits the floor for the 6th time (to 2 d.p.).\n(b) [3m] Find the exact total distance travelled before it comes to rest, and the least number of bounces after which the rebound height is less than $0.5\\text{ m}$.`,
        solution: `(a) Distance $= 12 + 2\\cdot 12\\!\\left(\\frac{3}{4}\\right)\\frac{1 - (3/4)^5}{1 - 3/4} = 12 + 72\\left(1 - \\frac{243}{1024}\\right) = 12 + \\frac{7029}{128} \\approx 66.91\\text{ m}$.\n(b) Total distance $= 12 + 2\\cdot\\frac{9}{1 - 3/4} = 12 + 72 = 84\\text{ m}$. Rebound height: $12(0.75)^n < 0.5 \\implies (0.75)^n < \\frac{1}{24} \\implies n > \\frac{\\ln(1/24)}{\\ln 0.75} \\approx 11.05$, so least $n = 12$ bounces.`
      },
      {
        num: 9, marks: 6, topic: 'AP Maximum Sum & Negative Threshold',
        prompt: `An arithmetic progression has first term $a = 85$ and common difference $d = -4$.\n(a) [2m] Find the number of positive terms in the progression.\n(b) [2m] Find the maximum value of $S_n$, the sum of the first $n$ terms.\n(c) [2m] Find the least value of $n$ such that $S_n < 0$.`,
        solution: `(a) $u_n = 85 - 4(n - 1) = 89 - 4n > 0 \\implies n < 22.25$, so there are $22$ positive terms.\n(b) Maximum sum occurs at $n = 22$: $S_{22} = \\frac{22}{2}(2(85) + 21(-4)) = 11(86) = 946$.\n(c) $S_n = \\frac{n}{2}(170 - 4(n - 1)) = n(87 - 2n) < 0 \\implies n > 43.5$, so least $n = 44$.`
      }
    ]
  },

  'h2-9758-seq-series-b': {
    moduleId: 'h2-9758-seq-series-b',
    baseModuleId: 'h2-9758-seq-series',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-2 Exam B',
    title: 'Sequences & Series — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Linear Recurrence & Limit Behaviour',
        prompt: `A sequence is defined by $u_1 = 2$ and $u_{n+1} = 0.6u_n + 8$ for $n \\ge 1$.\n(a) [2m] Assuming $u_n \\to L$ as $n \\to \\infty$, find the exact value of $L$.\n(b) [3m] Let $v_n = u_n - L$. Prove that $\\{v_n\\}$ is a geometric progression, and hence express $u_n$ explicitly in terms of $n$.`,
        solution: `(a) $L = 0.6L + 8 \\implies 0.4L = 8 \\implies L = 20$.\n(b) $v_{n+1} = u_{n+1} - 20 = 0.6u_n - 12 = 0.6(u_n - 20) = 0.6v_n$, so $\\{v_n\\}$ is a GP with $r = 0.6$ and $v_1 = 2 - 20 = -18$. Thus $v_n = -18(0.6)^{n-1}$ and $u_n = 20 - 18(0.6)^{n-1}$.`
      },
      {
        num: 2, marks: 6, topic: 'Method of Differences (Telescoping Sum)',
        prompt: `(a) [2m] Express $\\frac{2}{r(r + 2)}$ in partial fractions.\n(b) [4m] Hence find $\\sum_{r=1}^n \\frac{2}{r(r + 2)}$ in simplified form, and deduce the exact value of $\\sum_{r=1}^\\infty \\frac{2}{r(r + 2)}$.`,
        solution: `(a) $\\frac{2}{r(r + 2)} = \\frac{1}{r} - \\frac{1}{r + 2}$.\n(b) Telescoping: $(1 - \\frac{1}{3}) + (\\frac{1}{2} - \\frac{1}{4}) + (\\frac{1}{3} - \\frac{1}{5}) + \\dots + (\\frac{1}{n-1} - \\frac{1}{n+1}) + (\\frac{1}{n} - \\frac{1}{n+2}) = 1 + \\frac{1}{2} - \\frac{1}{n + 1} - \\frac{1}{n + 2} = \\frac{3}{2} - \\frac{2n + 3}{(n + 1)(n + 2)}$. As $n \\to \\infty$, sum $\\to \\frac{3}{2}$.`
      },
      {
        num: 3, marks: 5, topic: 'Logarithmic Transformation of GP to AP',
        prompt: `A sequence of positive numbers $\\{a_n\\}$ satisfies $a_n = 3\\cdot 2^{2n - 1}$.\n(a) [2m] Show that $\\ln a_1, \\ln a_2, \\ln a_3, \\dots$ forms an arithmetic progression and state its exact common difference.\n(b) [3m] Find the exact product $P_n = a_1 a_2 \\cdots a_n$ in the form $3^p 2^q$, where $p, q$ are expressions in $n$.`,
        solution: `(a) $\\ln a_n = \\ln 3 + (2n - 1)\\ln 2$. Thus $\\ln a_{n+1} - \\ln a_n = 2\\ln 2$ (constant), so it is an AP with common difference $2\\ln 2$.\n(b) $\\ln P_n = \\sum_{r=1}^n (\\ln 3 + (2r - 1)\\ln 2) = n\\ln 3 + n^2\\ln 2 = \\ln(3^n \\cdot 2^{n^2})$. Therefore $P_n = 3^n 2^{n^2}$.`
      },
      {
        num: 4, marks: 6, topic: 'Loan Amortisation & Final Payment',
        prompt: `Kai borrows $\\$120\\,000$ at $0.5\\%$ interest compounded monthly. At the end of each month (immediately after interest is added), he repays $\\$1000$.\n(a) [3m] Show that the balance owed after $n$ months is $B_n = 200\\,000 - 80\\,000(1.005)^n$.\n(b) [3m] Find how many full payments of $\\$1000$ Kai makes, and calculate the exact amount of his smaller final payment to the nearest cent.`,
        solution: `(a) $B_n = 120000(1.005)^n - 1000\\frac{1.005^n - 1}{0.005} = 120000(1.005)^n - 200000(1.005^n - 1) = 200000 - 80000(1.005)^n$.\n(b) Set $B_n \\le 0 \\implies 1.005^n \\ge 2.5 \\implies n \\ge \\frac{\\ln 2.5}{\\ln 1.005} \\approx 183.72$. So he makes $183$ full payments of $\\$1000$. Balance after 183 months: $B_{183} = 200000 - 80000(1.005)^{183} \\approx \\$712.85$. With one month's interest, final payment $= 712.8536 \\times 1.005 \\approx \\$716.42$.`
      },
      {
        num: 5, marks: 6, topic: 'Nested Geometric Figures & Infinite Series',
        prompt: `Square $Q_1$ has side length $s_1 = 8\\text{ cm}$. Square $Q_{n+1}$ is formed by joining points that divide each side of $Q_n$ in the ratio $1 : 3$ cyclically.\n(a) [2m] Show that the side lengths $\\{s_n\\}$ form a GP with common ratio $r = \\frac{\\sqrt{10}}{4}$.\n(b) [4m] Find the exact total perimeter and exact total area of all squares $Q_1, Q_2, Q_3, \\dots$ combined.`,
        solution: `(a) Each corner forms a right triangle with legs $\\frac{1}{4}s_n$ and $\\frac{3}{4}s_n$. By Pythagoras, $s_{n+1} = \\sqrt{(\\frac{1}{4})^2 + (\\frac{3}{4})^2}\\,s_n = \\frac{\\sqrt{10}}{4}s_n$.\n(b) Perimeter GP: $P_1 = 32$, $r = \\frac{\\sqrt{10}}{4} < 1$, so $P_\\infty = \\frac{32}{1 - \\sqrt{10}/4} = \\frac{128}{4 - \\sqrt{10}} = \\frac{64(4 + \\sqrt{10})}{3}\\text{ cm}$. Area GP: $A_1 = 64$, ratio $r^2 = \\frac{10}{16} = \\frac{5}{8}$, so $A_\\infty = \\frac{64}{1 - 5/8} = \\frac{512}{3}\\text{ cm}^2$.`
      },
      {
        num: 6, marks: 6, topic: 'Non-Linear Recurrence & Convergence Analysis',
        prompt: `A sequence satisfies $u_1 = 1$ and $u_{n+1} = \\frac{4u_n + 3}{u_n + 2}$ for $n \\ge 1$.\n(a) [2m] Find the possible limit(s) $L$ if $\\{u_n\\}$ converges, and state which limit applies given $u_n > 0$ for all $n$.\n(b) [4m] Let $w_n = \\frac{u_n - 3}{u_n + 1}$. Prove that $\\{w_n\\}$ is a geometric progression, find $w_n$, and deduce that $u_n = \\frac{3 - (1/5)^{n-1}}{1 + (1/5)^{n-1}}$.`,
        solution: `(a) $L = \\frac{4L + 3}{L + 2} \\implies L^2 - 2L - 3 = 0 \\implies (L - 3)(L + 1) = 0$. Since $u_n > 0$, $L = 3$.\n(b) $w_{n+1} = \\frac{\\frac{4u_n+3}{u_n+2} - 3}{\\frac{4u_n+3}{u_n+2} + 1} = \\frac{u_n - 3}{5u_n + 5} = \\frac{1}{5}w_n$. With $w_1 = \\frac{1 - 3}{1 + 1} = -1$, we have $w_n = -(1/5)^{n-1}$. Solving $\\frac{u_n - 3}{u_n + 1} = -(1/5)^{n-1}$ gives $u_n = \\frac{3 - (1/5)^{n-1}}{1 + (1/5)^{n-1}}$, which is exact and converges to $3$!`
      },
      {
        num: 7, marks: 5, topic: 'Telescoping Sum with Factorials',
        prompt: `(a) [2m] Show that $\\frac{r}{(r + 1)!} = \\frac{1}{r!} - \\frac{1}{(r + 1)!}$ for all positive integers $r$.\n(b) [3m] Hence find $\\sum_{r=1}^n \\frac{r}{(r + 1)!}$ in terms of $n$, and deduce the exact value of $\\sum_{r=2}^\\infty \\frac{r - 1}{r!}$.`,
        solution: `(a) $\\frac{1}{r!} - \\frac{1}{(r + 1)!} = \\frac{(r + 1) - 1}{(r + 1)!} = \\frac{r}{(r + 1)!}$.\n(b) Telescoping: $\\sum_{r=1}^n \\left(\\frac{1}{r!} - \\frac{1}{(r + 1)!}\\right) = 1 - \\frac{1}{(n + 1)!}$. Re-indexing $k = r - 1$: $\\sum_{r=2}^\\infty \\frac{r - 1}{r!} = \\sum_{k=1}^\\infty \\frac{k}{(k + 1)!} = \\lim_{n \\to \\infty}\\!\\left(1 - \\frac{1}{(n + 1)!}\\right) = 1$.`
      },
      {
        num: 8, marks: 5, topic: 'Convergent GP with Trigonometric Ratio',
        prompt: `Consider the infinite series $1 + \\sin 2\\theta + \\sin^2 2\\theta + \\sin^3 2\\theta + \\dots$ for $0 < \\theta < \\frac{\\pi}{2}$.\n(a) [2m] State the exact set of values of $\\theta \\in (0, \\frac{\\pi}{2})$ for which the series converges.\n(b) [3m] Find the exact values of $\\theta \\in (0, \\frac{\\pi}{2})$ for which the sum to infinity equals $2$.`,
        solution: `(a) Converges iff $|\\sin 2\\theta| < 1$. For $0 < \\theta < \\frac{\\pi}{2}$, $0 < \\sin 2\\theta \\le 1$ with equality only at $\\theta = \\frac{\\pi}{4}$, so $0 < \\theta < \\frac{\\pi}{2},\\; \\theta \\neq \\frac{\\pi}{4}$.\n(b) $\\frac{1}{1 - \\sin 2\\theta} = 2 \\implies \\sin 2\\theta = \\frac{1}{2} \\implies 2\\theta = \\frac{\\pi}{6}$ or $\\frac{5\\pi}{6}$, giving $\\theta = \\frac{\\pi}{12}$ or $\\frac{5\\pi}{12}$.`
      },
      {
        num: 9, marks: 6, topic: 'Arithmetico-Geometric Series via Index Shift',
        prompt: `Let $S_n = \\sum_{r=1}^n r \\cdot 2^{r-1} = 1 + 2\\cdot 2 + 3\\cdot 2^2 + \\dots + n\\cdot 2^{n-1}$.\n(a) [4m] By considering $S_n - 2S_n$, prove that $S_n = (n - 1)2^n + 1$.\n(b) [2m] Hence evaluate $\\sum_{r=1}^{10} (2r + 1)2^{r-1}$ exactly.`,
        solution: `(a) $S_n - 2S_n = (1 + 2 + 2^2 + \\dots + 2^{n-1}) - n\\cdot 2^n = (2^n - 1) - n\\cdot 2^n = -(n - 1)2^n - 1$, so $S_n = (n - 1)2^n + 1$.\n(b) $\\sum_{r=1}^{10} (2r + 1)2^{r-1} = 2S_{10} + \\sum_{r=1}^{10} 2^{r-1} = 2(9\\cdot 2^{10} + 1) + (2^{10} - 1) = 19\\cdot 2^{10} + 1 = 19\\,457$.`
      }
    ]
  },

  // =========================================================================
  // 3. 9758-3: 3D Vectors & Geometry
  // =========================================================================
  'h2-9758-vectors-a': {
    moduleId: 'h2-9758-vectors-a',
    baseModuleId: 'h2-9758-vectors',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-3 Exam A',
    title: '3D Vectors & Geometry — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Ratio Theorem & Triangle Area',
        prompt: `Relative to origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a} = (2, -1, 2)^\\top$ and $\\mathbf{b} = (1, 2, -2)^\\top$.\n(a) [2m] Point $P$ divides $AB$ internally in the ratio $1 : 2$. Find $\\overrightarrow{OP}$.\n(b) [3m] Find the exact area of $\\triangle OAB$ and the exact length of projection of $\\mathbf{a}$ onto $\\mathbf{b}$.`,
        solution: `(a) $\\overrightarrow{OP} = \\frac{2\\mathbf{a} + \\mathbf{b}}{3} = \\frac{1}{3}(5, 0, 2)^\\top$.\n(b) $\\mathbf{a} \\times \\mathbf{b} = (-2, 6, 5)^\\top$, so Area $= \\frac{1}{2}\\sqrt{4 + 36 + 25} = \\frac{\\sqrt{65}}{2}$. Length of projection $= \\frac{|\\mathbf{a}\\cdot\\mathbf{b}|}{|\\mathbf{b}|} = \\frac{|2 - 2 - 4|}{3} = \\frac{4}{3}$.`
      },
      {
        num: 2, marks: 6, topic: 'Foot of Perpendicular & Reflection in a Line',
        prompt: `Line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ and point $P$ is $(5, -1, 4)$.\n(a) [4m] Find the coordinates of the foot of the perpendicular $F$ from $P$ to $l$, and the exact shortest distance from $P$ to $l$.\n(b) [2m] Find the coordinates of $P'$, the reflection of $P$ in $l$.`,
        solution: `(a) $\\overrightarrow{PF} = (-4 + 2\\lambda, 1 - \\lambda, -2 + 2\\lambda)^\\top$. Setting $\\overrightarrow{PF}\\cdot(2, -1, 2)^\\top = 0$ gives $9\\lambda = 13 \\implies \\lambda = \\frac{13}{9}$, so $F = (\\frac{35}{9}, -\\frac{13}{9}, \\frac{44}{9})$. Then $\\overrightarrow{PF} = \\frac{2}{9}(-5, -2, 4)^\\top$, giving shortest distance $= \\frac{2}{9}\\sqrt{45} = \\frac{2\\sqrt{5}}{3}$.\n(b) $\\overrightarrow{OP'} = 2\\overrightarrow{OF} - \\overrightarrow{OP} = (\\frac{25}{9}, -\\frac{17}{9}, \\frac{52}{9})^\\top$.`
      },
      {
        num: 3, marks: 6, topic: 'Plane Equation & Foot of Perpendicular to Plane',
        prompt: `Points $A(1, 0, 1)$, $B(2, 1, 0)$, and $C(0, 2, 1)$ lie on plane $\\pi$.\n(a) [3m] Find a Cartesian equation of $\\pi$.\n(b) [3m] Find the coordinates of the foot of the perpendicular from $Q(5, 4, 7)$ to $\\pi$, and hence the perpendicular distance from $Q$ to $\\pi$.`,
        solution: `(a) $\\overrightarrow{AB} = (1, 1, -1)^\\top$, $\\overrightarrow{AC} = (-1, 2, 0)^\\top$. Normal $\\mathbf{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC} = (2, 1, 3)^\\top$. Using $A(1,0,1)$: $2x + y + 3z = 5$.\n(b) Line through $Q$ parallel to $\\mathbf{n}$: $(5 + 2t, 4 + t, 7 + 3t)$. Plug into $\\pi$: $2(5 + 2t) + (4 + t) + 3(7 + 3t) = 5 \\implies 35 + 14t = 5 \\implies t = -\\frac{15}{7}$. Foot $F = (\\frac{5}{7}, \\frac{13}{7}, \\frac{4}{7})$. Distance $= |t||\\mathbf{n}| = \\frac{15}{7}\\sqrt{14}$.`
      },
      {
        num: 4, marks: 7, topic: 'Line-Plane Intersection & Acute Angle',
        prompt: `Line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ intersects plane $\\pi: 2x + y + z = 7$ at point $M$.\n(a) [2m] Find the coordinates of $M$.\n(b) [2m] Find the acute angle between $l$ and $\\pi$ to $0.1^\\circ$.\n(c) [3m] Find a vector equation of the line of projection of $l$ onto $\\pi$.`,
        solution: `(a) $2(1 + \\lambda) + (2 - \\lambda) + (-1 + 2\\lambda) = 7 \\implies 3 + 3\\lambda = 7 \\implies \\lambda = \\frac{4}{3}$, so $M = (\\frac{7}{3}, \\frac{2}{3}, \\frac{5}{3})$.\n(b) $\\sin\\theta = \\frac{|(1, -1, 2)\\cdot(2, 1, 1)|}{\\sqrt{6}\\sqrt{6}} = \\frac{|2 - 1 + 2|}{6} = \\frac{1}{2} \\implies \\theta = 30.0^\\circ$.\n(c) Take $A(1, 2, -1) \\in l$. Foot $F$ of $A$ on $\\pi$: $(1 + 2t, 2 + t, -1 + t)$ gives $2(1+2t) + (2+t) + (-1+t) = 7 \\implies 6t = 4 \\implies t = \\frac{2}{3}$, so $F = (\\frac{7}{3}, \\frac{8}{3}, -\\frac{1}{3})$. Direction $\\overrightarrow{MF} = (0, 2, -2)^\\top \\parallel (0, 1, -1)^\\top$. Projection line: $\\mathbf{r} = (\\frac{7}{3}, \\frac{2}{3}, \\frac{5}{3})^\\top + \\mu(0, 1, -1)^\\top$.`
      },
      {
        num: 5, marks: 6, topic: 'Intersection of Two Planes & Angle Between Planes',
        prompt: `Planes $\\pi_1: x - y + 2z = 5$ and $\\pi_2: 2x + y - z = 4$ intersect in line $l$.\n(a) [3m] Find a vector equation of $l$.\n(b) [3m] Find the acute angle between $\\pi_1$ and $\\pi_2$ to $0.1^\\circ$, and find the Cartesian equation of the plane $\\pi_3$ perpendicular to $l$ that passes through $(1, -2, 3)$.`,
        solution: `(a) $\\mathbf{d} = (1, -1, 2)^\\top \\times (2, 1, -1)^\\top = (-1, 5, 3)^\\top$. Set $z = 0$: $x - y = 5$ and $2x + y = 4 \\implies x = 3, y = -2$. Line $l: \\mathbf{r} = (3, -2, 0)^\\top + \\lambda(-1, 5, 3)^\\top$.\n(b) $\\cos\\theta = \\frac{|(1,-1,2)\\cdot(2,1,-1)|}{\\sqrt{6}\\sqrt{6}} = \\frac{|-1|}{6} = \\frac{1}{6} \\implies \\theta = 80.4^\\circ$. Plane $\\pi_3$ has normal $\\mathbf{d} = (-1, 5, 3)^\\top$: $-x + 5y + 3z = -1 - 10 + 9 = -2$, i.e. $x - 5y - 3z = 2$.`
      },
      {
        num: 6, marks: 5, topic: 'Skew Lines vs Intersecting Lines',
        prompt: `Two lines are given by $l_1: \\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix}$ and $l_2: \\mathbf{r} = \\begin{pmatrix} 4 \\\\ -1 \\\\ k \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$.\n(a) [3m] Find the value of $k$ for which $l_1$ and $l_2$ intersect, and find the point of intersection.\n(b) [2m] When $k = 5$, prove that $l_1$ and $l_2$ are skew.`,
        solution: `(a) Equating $x, y$: $2 + \\lambda = 4 + 2\\mu \\implies \\lambda - 2\\mu = 2$, and $1 - 2\\lambda = -1 + \\mu \\implies 2\\lambda + \\mu = 2$. Solving gives $5\\lambda = 6 \\implies \\lambda = \\frac{6}{5}, \\mu = -\\frac{2}{5}$. Equating $z$: $3 + \\frac{6}{5} = k + \\frac{2}{5} \\implies k = \\frac{19}{5}$. Intersection: $(\\frac{16}{5}, -\\frac{7}{5}, \\frac{21}{5})$.\n(b) Direction vectors $(1,-2,1)^\\top$ and $(2,1,-1)^\\top$ are not parallel. From (a), $x, y$ uniquely force $\\lambda = \\frac{6}{5}, \\mu = -\\frac{2}{5}$, giving $z_1 = \\frac{21}{5} \\neq \\frac{27}{5} = z_2$ when $k = 5$. Thus non-parallel and non-intersecting $\\implies$ skew.`
      },
      {
        num: 7, marks: 5, topic: 'Collinearity & Angle Between Vectors',
        prompt: `Relative to origin $O$, points $A, B, C$ have position vectors $\\mathbf{a} = (1, 2, -1)^\\top$, $\\mathbf{b} = (3, -2, 3)^\\top$, and $\\mathbf{c} = (6, -8, k)^\\top$.\n(a) [2m] Find the value of $k$ such that $A, B, C$ are collinear, and state the ratio $AB : BC$.\n(b) [3m] When $k = 5$, find the exact value of $\\cos\\angle BAC$.`,
        solution: `(a) $\\overrightarrow{AB} = (2, -4, 4)^\\top$ and $\\overrightarrow{AC} = (5, -10, k + 1)^\\top$. Collinear $\\implies \\overrightarrow{AC} = \\frac{5}{2}\\overrightarrow{AB} \\implies k + 1 = 10 \\implies k = 9$. Since $\\overrightarrow{BC} = (3, -6, 6)^\\top = \\frac{3}{2}\\overrightarrow{AB}$, $AB : BC = 2 : 3$.\n(b) For $k = 5$, $\\overrightarrow{AC} = (5, -10, 6)^\\top$, $|\\overrightarrow{AB}| = 6$, $|\\overrightarrow{AC}| = \\sqrt{161}$, and $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 10 + 40 + 24 = 74$. Thus $\\cos\\angle BAC = \\frac{74}{6\\sqrt{161}} = \\frac{37}{3\\sqrt{161}}$.`
      },
      {
        num: 8, marks: 5, topic: 'Parallel Planes & Reflection in a Plane',
        prompt: `Planes $\\pi_1$ and $\\pi_2$ have equations $2x - 2y + z = 6$ and $4x - 4y + 2z = -9$ respectively.\n(a) [2m] Explain why $\\pi_1$ and $\\pi_2$ are parallel, and find the exact perpendicular distance between them.\n(b) [3m] Find the coordinates of $P'$, the reflection of $P(1, 0, 1)$ in $\\pi_1$.`,
        solution: `(a) $\\pi_2$ can be rewritten as $2x - 2y + z = -\\frac{9}{2}$, which shares the same normal $(2, -2, 1)^\\top$ (magnitude $3$) as $\\pi_1$. Distance $= \\frac{|6 - (-9/2)|}{3} = \\frac{7}{2}$.\n(b) Line through $P$ normal to $\\pi_1$: $(1 + 2t, -2t, 1 + t)$. Substituting into $\\pi_1$: $2(1 + 2t) - 2(-2t) + (1 + t) = 6 \\implies 9t = 3 \\implies t = \\frac{1}{3}$. Foot $F = (\\frac{5}{3}, -\\frac{2}{3}, \\frac{4}{3})$, so $P' = 2F - P = (\\frac{7}{3}, -\\frac{4}{3}, \\frac{5}{3})$.`
      },
      {
        num: 9, marks: 5, topic: 'Line Parallel to a Plane & Perpendicular Plane',
        prompt: `Line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$ and plane $\\pi$ has equation $x - y + z = 7$.\n(a) [2m] Show that $l$ is parallel to $\\pi$ and does not lie in $\\pi$.\n(b) [3m] Find the exact perpendicular distance from $l$ to $\\pi$, and find the Cartesian equation of the plane containing $l$ and perpendicular to $\\pi$.`,
        solution: `(a) $(2, 1, -1)^\\top \\cdot (1, -1, 1)^\\top = 2 - 1 - 1 = 0$, so $l \\parallel \\pi$. Point $(1, -1, 2) \\in l$ gives $1 - (-1) + 2 = 4 \\neq 7$, so $l$ does not lie in $\\pi$.\n(b) Distance from $(1, -1, 2)$ to $\\pi$ is $\\frac{|4 - 7|}{\\sqrt{1 + 1 + 1}} = \\sqrt{3}$. Normal to required plane: $(2, 1, -1)^\\top \\times (1, -1, 1)^\\top = (0, -3, -3)^\\top \\parallel (0, 1, 1)^\\top$. Passing through $(1, -1, 2)$: $y + z = 1$.`
      }
    ]
  },

  'h2-9758-vectors-b': {
    moduleId: 'h2-9758-vectors-b',
    baseModuleId: 'h2-9758-vectors',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-3 Exam B',
    title: '3D Vectors & Geometry — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Abstract Vector Identities & Geometry',
        prompt: `Non-zero vectors $\\mathbf{a}$ and $\\mathbf{b}$ satisfy $|\\mathbf{a}| = 3$, $|\\mathbf{b}| = 4$, and $|\\mathbf{a} + \\mathbf{b}| = \\sqrt{37}$.\n(a) [2m] Find the exact angle between $\\mathbf{a}$ and $\\mathbf{b}$.\n(b) [3m] Find the exact value of $|(2\\mathbf{a} - \\mathbf{b}) \\times (\\mathbf{a} + 3\\mathbf{b})|$.`,
        solution: `(a) $|\\mathbf{a} + \\mathbf{b}|^2 = 9 + 16 + 2\\mathbf{a}\\cdot\\mathbf{b} = 37 \\implies \\mathbf{a}\\cdot\\mathbf{b} = 6$. Thus $\\cos\\theta = \\frac{6}{12} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$ ($60^\\circ$).\n(b) $(2\\mathbf{a} - \\mathbf{b}) \\times (\\mathbf{a} + 3\\mathbf{b}) = 6(\\mathbf{a}\\times\\mathbf{b}) - (\\mathbf{b}\\times\\mathbf{a}) = 7(\\mathbf{a}\\times\\mathbf{b})$. Magnitude $= 7|\\mathbf{a}||\\mathbf{b}|\\sin 60^\\circ = 7(12)\\frac{\\sqrt{3}}{2} = 42\\sqrt{3}$.`
      },
      {
        num: 2, marks: 6, topic: 'Shortest Distance Between Skew Lines',
        prompt: `Lines $l_1: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $l_2: \\mathbf{r} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\mu \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$ are skew.\n(a) [3m] Find a unit vector $\\hat{\\mathbf{n}}$ perpendicular to both $l_1$ and $l_2$, and hence find the exact shortest distance between $l_1$ and $l_2$.\n(b) [3m] Find the exact coordinates of the points $P \\in l_1$ and $Q \\in l_2$ that achieve this shortest distance.`,
        solution: `(a) $\\mathbf{n} = (1,1,0)^\\top \\times (0,1,1)^\\top = (1, -1, 1)^\\top$, so $\\hat{\\mathbf{n}} = \\frac{1}{\\sqrt{3}}(1, -1, 1)^\\top$. Taking $A(1,0,0) \\in l_1, B(0,1,3) \\in l_2$, $\\overrightarrow{AB} = (-1, 1, 3)^\\top$, so shortest distance $= |\\overrightarrow{AB}\\cdot\\hat{\\mathbf{n}}| = \\frac{|-1 - 1 + 3|}{\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$.\n(b) $\\overrightarrow{PQ} = (-1-\\lambda, 1+\\mu-\\lambda, 3+\\mu)^\\top$. Setting $\\overrightarrow{PQ}\\cdot(1,1,0)^\\top = 0$ gives $\\mu = 2\\lambda$; setting $\\overrightarrow{PQ}\\cdot(0,1,1)^\\top = 0$ gives $4 + 2\\mu - \\lambda = 0 \\implies \\lambda = -\\frac{4}{3}, \\mu = -\\frac{8}{3}$. Thus $P(-\\frac{1}{3}, -\\frac{4}{3}, 0)$ and $Q(0, -\\frac{5}{3}, \\frac{1}{3})$.`
      },
      {
        num: 3, marks: 6, topic: 'Reflection of a Line in a Plane',
        prompt: `Line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}$ meets plane $\\pi: x + y + z = 6$ at point $M$.\n(a) [2m] Find the coordinates of $M$.\n(b) [4m] Find a vector equation of the reflection $l'$ of line $l$ in the plane $\\pi$.`,
        solution: `(a) $(1 + \\lambda) + 1 + (1 + 2\\lambda) = 6 \\implies 3 + 3\\lambda = 6 \\implies \\lambda = 1$, so $M = (2, 1, 3)$.\n(b) Reflect $A(1, 1, 1) \\in l$ in $\\pi$: line $(1+t, 1+t, 1+t)$ meets $\\pi$ when $3 + 3t = 6 \\implies t = 1$, so foot $F = (2, 2, 2)$ and reflection $A' = 2F - A = (3, 3, 3)$. Direction of $l'$ is $\\overrightarrow{MA'} = (1, 2, 0)^\\top$. Thus $l': \\mathbf{r} = (2, 1, 3)^\\top + \\mu(1, 2, 0)^\\top$.`
      },
      {
        num: 4, marks: 6, topic: 'Parallel Planes & Plane Containing a Line',
        prompt: `Plane $\\pi_1$ has equation $2x - y + 2z = 5$.\n(a) [3m] Find the Cartesian equations of the two planes parallel to $\\pi_1$ that are at a perpendicular distance of $4$ units from $\\pi_1$.\n(b) [3m] Plane $\\pi_2$ contains the line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and is perpendicular to $\\pi_1$. Find the Cartesian equation of $\\pi_2$.`,
        solution: `(a) $|\\mathbf{n}| = \\sqrt{4 + 1 + 4} = 3$. Distance $= \\frac{|d - 5|}{3} = 4 \\implies |d - 5| = 12 \\implies d = 17$ or $d = -7$. Planes: $2x - y + 2z = 17$ and $2x - y + 2z = -7$.\n(b) Normal $\\mathbf{n}_2$ is perpendicular to both $\\mathbf{n}_1 = (2,-1,2)^\\top$ and $\\mathbf{d} = (1,2,-1)^\\top$: $\\mathbf{n}_2 = (2,-1,2)^\\top \\times (1,2,-1)^\\top = (-3, 4, 5)^\\top$. Passing through $(1,0,1)$: $-3x + 4y + 5z = -3 + 5 = 2$, i.e. $3x - 4y - 5z = -2$.`
      },
      {
        num: 5, marks: 6, topic: 'System of 3 Planes & Geometric Interpretation',
        prompt: `Consider the three planes:\n$$\\pi_1: x + y + z = 3, \\quad \\pi_2: 2x - y + z = 4, \\quad \\pi_3: x + 4y + kz = m.$$\n(a) [3m] Find the exact values of $k$ and $m$ for which the three planes intersect in a common line.\n(b) [3m] Describe the geometric configuration of the three planes when (i) $k = 2, m = 1$, and (ii) $k \\neq 2$.`,
        solution: `(a) Line of intersection of $\\pi_1, \\pi_2$: $\\mathbf{d} = (1,1,1)\\times(2,-1,1) = (2, 1, -3)^\\top$. Point with $z = 0$: $x + y = 3, 2x - y = 4 \\implies (\\frac{7}{3}, \\frac{2}{3}, 0)$. For $\\pi_3$ to contain this line: $(1,4,k)\\cdot(2,1,-3) = 0 \\implies 6 - 3k = 0 \\implies k = 2$, and $\\frac{7}{3} + \\frac{8}{3} + 0 = m \\implies m = 5$.\n(b) (i) When $k = 2, m = 1 \\neq 5$, no two planes are parallel, yet they have no common point — they form a **triangular prism** (three parallel lines of pairwise intersection). (ii) When $k \\neq 2$, the normals are linearly independent, so the three planes intersect at a **unique point**.`
      },
      {
        num: 6, marks: 6, topic: '3D Applied Geometry (Drone Flight Path)',
        prompt: `A flat rooftop lies on the plane $\\pi: x + 2y + 2z = 24$ (units in metres). A drone flies along the straight path $\\mathbf{r}(t) = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ for $t \\ge 0$ (where $t$ is in seconds).\n(a) [2m] Show that the drone approaches the rooftop perpendicularly and find the time $t$ when it lands on $\\pi$.\n(b) [2m] Find the speed of the drone and the exact distance it travels before landing.\n(c) [2m] A sensor is mounted at $S(6, 5, 4)$ on the rooftop. Verify $S \\in \\pi$ and find the exact distance from the landing point to $S$.`,
        solution: `(a) Direction $(1,2,2)^\\top$ is parallel to plane normal $(1,2,2)^\\top$, so it approaches perpendicularly. Landing: $(2+t) + 2(1+2t) + 2(1+2t) = 24 \\implies 6 + 9t = 24 \\implies t = 2\\text{ s}$.\n(b) Speed $= |(1,2,2)^\\top| = 3\\text{ m/s}$; distance $= 3 \\times 2 = 6\\text{ m}$.\n(c) Check $S$: $6 + 2(5) + 2(4) = 24 \\implies S \\in \\pi$. Landing point $L = (4, 5, 5)$. Distance $LS = |(2, 0, -1)^\\top| = \\sqrt{5}\\text{ m}$.`
      },
      {
        num: 7, marks: 5, topic: 'Abstract Vector Proof & Centroid Geometry',
        prompt: `Relative to origin $O$, points $A, B, C$ have non-zero position vectors $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ such that $\\mathbf{a} \\times \\mathbf{b} = \\mathbf{b} \\times \\mathbf{c} = \\mathbf{c} \\times \\mathbf{a} \\neq \\mathbf{0}$.\n(a) [3m] Show that $(\\mathbf{a} + \\mathbf{b} + \\mathbf{c}) \\times \\mathbf{a} = \\mathbf{0}$, and deduce that $\\mathbf{a} + \\mathbf{b} + \\mathbf{c} = \\mathbf{0}$.\n(b) [2m] State the geometric significance of $O$ in relation to $\\triangle ABC$.`,
        solution: `(a) $(\\mathbf{a} + \\mathbf{b} + \\mathbf{c}) \\times \\mathbf{a} = \\mathbf{0} + (\\mathbf{b} \\times \\mathbf{a}) + (\\mathbf{c} \\times \\mathbf{a}) = -(\\mathbf{a} \\times \\mathbf{b}) + (\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{0}$. Similarly $(\\mathbf{a} + \\mathbf{b} + \\mathbf{c}) \\times \\mathbf{b} = \\mathbf{0}$. Since $\\mathbf{a} \\times \\mathbf{b} \\neq \\mathbf{0}$, $\\mathbf{a}$ and $\\mathbf{b}$ are non-parallel, so the only vector parallel to both is $\\mathbf{0}$; hence $\\mathbf{a} + \\mathbf{b} + \\mathbf{c} = \\mathbf{0}$.\n(b) Since $\\frac{\\mathbf{a} + \\mathbf{b} + \\mathbf{c}}{3} = \\mathbf{0}$, $O$ is the **centroid** of $\\triangle ABC$ (and $\\triangle OAB, \\triangle OBC, \\triangle OCA$ have equal areas).`
      },
      {
        num: 8, marks: 5, topic: 'Points on a Line at Fixed Distance from a Plane',
        prompt: `Line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ and plane $\\pi$ has equation $2x + y - 2z = 5$.\n(a) [3m] Find the coordinates of the two points on $l$ whose perpendicular distance from $\\pi$ is $2$ units.\n(b) [2m] State the point of intersection of $l$ and $\\pi$, and explain why it is the midpoint of the two points found in (a).`,
        solution: `(a) General point $P(2 + \\lambda, 1 - \\lambda, 2\\lambda)$. Perpendicular distance to $\\pi$: $\\frac{|2(2 + \\lambda) + (1 - \\lambda) - 2(2\\lambda) - 5|}{\\sqrt{4 + 1 + 4}} = \\frac{|-3\\lambda|}{3} = |\\lambda|$. Setting $|\\lambda| = 2$ gives $\\lambda = 2$ or $-2$, yielding $(4, -1, 4)$ and $(0, 3, -4)$.\n(b) Intersection occurs at $|\\lambda| = 0 \\implies (2, 1, 0)$. Since the two points lie on $l$ at equal parameter offsets $\\lambda = \\pm 2$ on opposite sides of $\\pi$, their midpoint is $\\lambda = 0$, i.e. $(2, 1, 0)$.`
      },
      {
        num: 9, marks: 5, topic: 'Planes Equidistant from Two Intersecting Planes',
        prompt: `Two planes are given by $\\pi_1: x + 2y + 2z = 3$ and $\\pi_2: 2x - 2y + z = 6$.\n(a) [3m] Find the Cartesian equations of the two planes consisting of all points equidistant from $\\pi_1$ and $\\pi_2$.\n(b) [2m] Verify that the two planes found in (a) are perpendicular to each other.`,
        solution: `(a) Both normals have magnitude $3$. Equating perpendicular distances: $\\frac{|x + 2y + 2z - 3|}{3} = \\frac{|2x - 2y + z - 6|}{3} \\implies x + 2y + 2z - 3 = \\pm(2x - 2y + z - 6)$, giving $x - 4y - z = 3$ and $x + z = 3$.\n(b) Dot product of normals: $(1, -4, -1)^\\top \\cdot (1, 0, 1)^\\top = 1 + 0 - 1 = 0$, so the two planes are perpendicular.`
      }
    ]
  },

  // =========================================================================
  // 4. 9758-4: Complex Numbers (Cartesian & Argand ONLY — 2027 9758 Syllabus)
  // =========================================================================
  'h2-9758-complex-a': {
    moduleId: 'h2-9758-complex-a',
    baseModuleId: 'h2-9758-complex',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-4 Exam A',
    title: 'Complex Numbers (Cartesian & Argand) — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Cartesian Arithmetic, Modulus & Conjugates',
        prompt: `Given $z_1 = 3 - 4i$ and $z_2 = -1 + 2i$,\n(a) [3m] express $\\frac{z_1}{z_2}$ in the form $a + bi$ where $a, b \\in \\mathbb{R}$.\n(b) [2m] For $w = -2 - 2\\sqrt{3}\\,i$, find the exact values of $|w|$ and $w \\cdot w^*$, and express $\\frac{1}{w}$ in Cartesian form.`,
        solution: `(a) $\\frac{3 - 4i}{-1 + 2i} \\cdot \\frac{-1 - 2i}{-1 - 2i} = \\frac{-3 - 6i + 4i - 8}{1 + 4} = \\frac{-11 - 2i}{5} = -\\frac{11}{5} - \\frac{2}{5}i$.\n(b) $|w| = \\sqrt{(-2)^2 + (-2\\sqrt{3})^2} = \\sqrt{4 + 12} = 4$, so $w \\cdot w^* = |w|^2 = 16$. Thus $\\frac{1}{w} = \\frac{w^*}{|w|^2} = \\frac{-2 + 2\\sqrt{3}\\,i}{16} = -\\frac{1}{8} + \\frac{\\sqrt{3}}{8}i$.`
      },
      {
        num: 2, marks: 6, topic: 'Complex Equations with Conjugates',
        prompt: `Find all complex numbers $z = x + iy$ ($x, y \\in \\mathbb{R}$) satisfying:\n(a) [3m] $2z + i z^* = 5 + 4i$,\n(b) [3m] $z^2 = 5 - 12i$.`,
        solution: `(a) $2(x + iy) + i(x - iy) = (2x + y) + i(x + 2y) = 5 + 4i$. Solving $2x + y = 5$ and $x + 2y = 4$ gives $x = 2, y = 1$, so $z = 2 + i$.\n(b) $(x^2 - y^2) + 2xyi = 5 - 12i \\implies x^2 - y^2 = 5$ and $xy = -6$. Also $x^2 + y^2 = |5 - 12i| = 13$, so $x^2 = 9, y^2 = 4$. Since $xy < 0$, $z = 3 - 2i$ or $z = -3 + 2i$.`
      },
      {
        num: 3, marks: 5, topic: 'Conjugate Root Theorem (Cubic)',
        prompt: `The cubic polynomial $P(z) = z^3 + az^2 + bz + 26$, where $a, b \\in \\mathbb{R}$, has $z = 3 + 2i$ as a root.\n(a) [2m] State another root of $P(z) = 0$ and find the real quadratic factor of $P(z)$.\n(b) [3m] Find the third root of $P(z) = 0$ and the exact values of $a$ and $b$.`,
        solution: `(a) Real coefficients $\\implies 3 - 2i$ is also a root. Quadratic factor: $(z - 3)^2 + 4 = z^2 - 6z + 13$.\n(b) $P(z) = (z^2 - 6z + 13)(z + c)$. Comparing constant terms: $13c = 26 \\implies c = 2$, so third root is $z = -2$. Expanding: $z^3 - 4z^2 + z + 26$, giving $a = -4, b = 1$.`
      },
      {
        num: 4, marks: 6, topic: 'Quartic Equation with Real Coefficients',
        prompt: `The equation $z^4 - 6z^3 + 18z^2 - 30z + 25 = 0$ has a root $z = 1 + 2i$.\n(a) [3m] Find all four roots of the equation in Cartesian form.\n(b) [3m] Plot all four roots on an Argand diagram and show that they are the vertices of an isosceles trapezium.`,
        solution: `(a) $1 - 2i$ is also a root, giving real factor $(z - 1)^2 + 4 = z^2 - 2z + 5$. Dividing: $z^4 - 6z^3 + 18z^2 - 30z + 25 = (z^2 - 2z + 5)(z^2 - 4z + 5)$. Roots of $z^2 - 4z + 5 = 0$ are $2 \\pm i$. All four roots: $1 \\pm 2i,\\; 2 \\pm i$.\n(b) Points $A(1, 2), B(1, -2), C(2, -1), D(2, 1)$: vertical sides $AB$ (length $4$) and $CD$ (length $2$) are parallel; slant sides $AD = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$ and $BC = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ are equal, so $ABCD$ is an isosceles trapezium.`
      },
      {
        num: 5, marks: 6, topic: 'Argand Geometry & Multiplication by $i$',
        prompt: `On an Argand diagram, points $A$ and $B$ represent the complex numbers $z_1 = 2 + 3i$ and $z_2 = i z_1$.\n(a) [2m] Express $z_2$ in Cartesian form and describe the geometric transformation mapping $A$ to $B$.\n(b) [2m] Show that $\\triangle OAB$ is a right-angled isosceles triangle and find its exact area.\n(c) [2m] Find the complex number $z_3$ represented by point $C$ such that $OACB$ is a square.`,
        solution: `(a) $z_2 = i(2 + 3i) = -3 + 2i$. Multiplication by $i$ rotates $A$ by $90^\\circ$ anticlockwise about the origin $O$.\n(b) $|z_1| = |z_2| = \\sqrt{13}$ and $(2)( -3) + (3)(2) = 0$ (perpendicular), so right-angled isosceles. Area $= \\frac{1}{2}(\\sqrt{13})^2 = \\frac{13}{2}$.\n(c) $z_3 = z_1 + z_2 = (2 - 3) + (3 + 2)i = -1 + 5i$.`
      },
      {
        num: 6, marks: 5, topic: 'Quadratic with Complex Coefficients',
        prompt: `(a) [3m] Solve the quadratic equation $z^2 - (3 + i)z + (2 + 2i) = 0$, giving your answers in Cartesian form.\n(b) [2m] Explain why the two roots in (a) are NOT complex conjugates of each other, and verify that their sum and product match the coefficients of the quadratic.`,
        solution: `(a) Discriminant $\\Delta = (3 + i)^2 - 4(2 + 2i) = (8 + 6i) - (8 + 8i) = -2i = (1 - i)^2$. Thus $z = \\frac{(3 + i) \\pm (1 - i)}{2}$, giving $z = 2$ or $z = 1 + i$.\n(b) The Conjugate Root Theorem requires ALL coefficients to be real; here the coefficients $-(3+i)$ and $2+2i$ are non-real. Sum $= 2 + (1 + i) = 3 + i$; product $= 2(1 + i) = 2 + 2i$.`
      },
      {
        num: 7, marks: 5, topic: 'Simultaneous Linear Equations in $\\mathbb{C}$',
        prompt: `Complex numbers $z$ and $w$ satisfy the simultaneous equations\n$$z + 2w = 4 - 3i, \\qquad iz - w = -2 + 4i.$$\n(a) [4m] Find $z$ and $w$ in Cartesian form.\n(b) [1m] Verify that $|z| = |w|$.`,
        solution: `(a) From the second equation, $w = iz + 2 - 4i$. Substituting into the first: $z + 2(iz + 2 - 4i) = 4 - 3i \\implies (1 + 2i)z = 5i \\implies z = \\frac{5i(1 - 2i)}{5} = 2 + i$. Then $w = i(2 + i) + 2 - 4i = 1 - 2i$.\n(b) $|z| = \\sqrt{2^2 + 1^2} = \\sqrt{5}$ and $|w| = \\sqrt{1^2 + (-2)^2} = \\sqrt{5}$.`
      },
      {
        num: 8, marks: 6, topic: 'Conjugates & Modulus Identities',
        prompt: `Let $z = 1 + 2i$ and $w = 3 - i$.\n(a) [3m] Express $\\frac{z^* + w}{z - w^*}$ in Cartesian form.\n(b) [3m] Verify that $|zw| = |z||w|$ and find the exact value of $|z^3 w^2|$.`,
        solution: `(a) $z^* + w = (1 - 2i) + (3 - i) = 4 - 3i$; $z - w^* = (1 + 2i) - (3 + i) = -2 + i$. Thus $\\frac{4 - 3i}{-2 + i} = \\frac{(4 - 3i)(-2 - i)}{5} = -\\frac{11}{5} + \\frac{2}{5}i$.\n(b) $zw = (1 + 2i)(3 - i) = 5 + 5i \\implies |zw| = 5\\sqrt{2}$; $|z||w| = \\sqrt{5}\\sqrt{10} = 5\\sqrt{2}$. Finally $|z^3 w^2| = |z|^3 |w|^2 = 5\\sqrt{5} \\cdot 10 = 50\\sqrt{5}$.`
      },
      {
        num: 9, marks: 6, topic: 'Argand Quadrilateral & Right-Angle Geometry',
        prompt: `On an Argand diagram, points $A, B, C$ represent $z_1 = -1 + 3i$, $z_2 = 4 + i$, and $z_3 = 2 - 4i$ respectively.\n(a) [3m] Find the complex number $z_4$ represented by point $D$ such that $ABCD$ is a parallelogram (vertices in cyclic order).\n(b) [3m] Show that $ABCD$ is a square and find its exact area.`,
        solution: `(a) Midpoints of diagonals coincide: $z_1 + z_3 = z_2 + z_4 \\implies z_4 = (-1 + 3i) + (2 - 4i) - (4 + i) = -3 - 2i$.\n(b) $\\overrightarrow{BA} = z_1 - z_2 = -5 + 2i$ and $\\overrightarrow{BC} = z_3 - z_2 = -2 - 5i$. Since $|\\overrightarrow{BA}| = |\\overrightarrow{BC}| = \\sqrt{29}$ and $(-5)(-2) + (2)(-5) = 0$ ($BA \\perp BC$), parallelogram $ABCD$ is a square of area $(\\sqrt{29})^2 = 29$.`
      }
    ]
  },

  'h2-9758-complex-b': {
    moduleId: 'h2-9758-complex-b',
    baseModuleId: 'h2-9758-complex',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-4 Exam B',
    title: 'Complex Numbers (Cartesian & Argand) — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Algebraic Proofs with Conjugates & Moduli',
        prompt: `Let $z, w \\in \\mathbb{C}$.\n(a) [2m] Prove that $|z + w|^2 + |z - w|^2 = 2(|z|^2 + |w|^2)$.\n(b) [3m] State the geometric interpretation of this identity on an Argand diagram, and use it to find $|z - w|$ given $|z| = 5$, $|w| = 7$, and $|z + w| = 10$.`,
        solution: `(a) $|z + w|^2 + |z - w|^2 = (z + w)(z^* + w^*) + (z - w)(z^* - w^*) = (zz^* + zw^* + wz^* + ww^*) + (zz^* - zw^* - wz^* + ww^*) = 2(|z|^2 + |w|^2)$.\n(b) Parallelogram Law: the sum of the squares of the two diagonals of a parallelogram equals the sum of the squares of its four sides. $|z - w|^2 = 2(25 + 49) - 100 = 48 \\implies |z - w| = 4\\sqrt{3}$.`
      },
      {
        num: 2, marks: 6, topic: 'Real/Imaginary Conditions on Rational Complex Expressions',
        prompt: `Let $z = x + iy$ ($x, y \\in \\mathbb{R}$, $z \\neq 1$) and $w = \\frac{z + 1}{z - 1}$.\n(a) [3m] Express $w$ in Cartesian form $u + iv$ in terms of $x$ and $y$.\n(b) [3m] Show that $w$ is purely imaginary (with $w \\neq 0$) if and only if $z$ lies on the unit circle $x^2 + y^2 = 1$ (excluding $z = \\pm 1$).`,
        solution: `(a) $w = \\frac{(x + 1 + iy)(x - 1 - iy)}{(x - 1)^2 + y^2} = \\frac{(x^2 + y^2 - 1) - 2yi}{(x - 1)^2 + y^2}$.\n(b) $w$ is purely imaginary and non-zero $\\iff \\text{Re}(w) = 0$ and $\\text{Im}(w) \\neq 0 \\iff x^2 + y^2 - 1 = 0$ and $y \\neq 0$ (which excludes $z = \\pm 1$).`
      },
      {
        num: 3, marks: 6, topic: 'Substitution to Solve Higher-Degree Polynomial',
        prompt: `(a) [3m] Find all roots of $w^4 + 4 = 0$ in Cartesian form.\n(b) [3m] Hence find all roots of $(2z - 1)^4 + 4 = 0$ in Cartesian form and find the exact area of the quadrilateral formed by these four roots on an Argand diagram.`,
        solution: `(a) $w^4 + 4 = (w^2 - 2w + 2)(w^2 + 2w + 2) = 0 \\implies w = 1 \\pm i$ or $w = -1 \\pm i$.\n(b) $2z - 1 = \\pm 1 \\pm i \\implies z = 1 \\pm \\frac{1}{2}i$ or $z = \\pm \\frac{1}{2}i$. These four points $(0, \\pm \\frac{1}{2})$ and $(1, \\pm \\frac{1}{2})$ form a $1 \\times 1$ square of area $1$.`
      },
      {
        num: 4, marks: 6, topic: 'Argand Geometry: Equilateral & Right-Angled Triangles',
        prompt: `Points $A, B, C$ on an Argand diagram represent $z_1 = 1 + i$, $z_2 = 5 + 3i$, and $z_3$ respectively.\n(a) [3m] Find the two possible complex numbers $z_3$ such that $\\triangle ABC$ is right-angled and isosceles with $\\angle BAC = 90^\\circ$.\n(b) [3m] If instead $z_4 = 3 + ki$ ($k \\in \\mathbb{R}$) makes $O, A, D$ (where $D$ represents $z_4$) satisfy $OA \\perp AD$, find the exact value of $k$ and the exact area of $\\triangle OAD$.`,
        solution: `(a) $\\overrightarrow{AB}$ corresponds to $z_2 - z_1 = 4 + 2i$. Rotating by $\\pm 90^\\circ$ (multiplying by $\\pm i$) gives $\\pm i(4 + 2i) = \\mp 2 \\pm 4i$. Thus $z_3 = (1 + i) + (-2 + 4i) = -1 + 5i$ or $z_3 = (1 + i) + (2 - 4i) = 3 - 3i$.\n(b) $\\overrightarrow{OA} = (1, 1)$, $\\overrightarrow{AD} = (2, k - 1)$. Perpendicularity: $1(2) + 1(k - 1) = 0 \\implies k = -1$. Then $OA = \\sqrt{2}$, $AD = \\sqrt{4 + 4} = 2\\sqrt{2}$, Area $= \\frac{1}{2}(\\sqrt{2})(2\\sqrt{2}) = 2$.`
      },
      {
        num: 5, marks: 6, topic: 'Complex Powers & Pattern Deduction (Cartesian Only)',
        prompt: `Let $z = \\frac{-1 + i\\sqrt{3}}{2}$.\n(a) [3m] Compute $z^2$ and $z^3$ in Cartesian form, and prove that $1 + z + z^2 = 0$.\n(b) [3m] Hence evaluate $z^{2027} + z^{2028} + z^{2029}$ and $(1 + z)^{10}$ in Cartesian form.`,
        solution: `(a) $z^2 = \\frac{1 - 3 - 2i\\sqrt{3}}{4} = \\frac{-1 - i\\sqrt{3}}{2} = z^*$. Then $z^3 = z \\cdot z^* = |z|^2 = \\frac{1 + 3}{4} = 1$. Also $1 + z + z^2 = 1 + \\frac{-1+i\\sqrt{3}}{2} + \\frac{-1-i\\sqrt{3}}{2} = 0$.\n(b) $z^{2027}(1 + z + z^2) = 0$. For $(1 + z)^{10}$: since $1 + z = -z^2$, $(1 + z)^{10} = (-z^2)^{10} = z^{20} = (z^3)^6 z^2 = z^2 = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$.`
      },
      {
        num: 6, marks: 6, topic: 'Real Polynomial Parameter & Locus-Free Argand Analysis',
        prompt: `The polynomial $P(z) = z^3 - 5z^2 + kz - 13$ has real coefficient $k$ and a non-real root $z_0 = 2 + bi$ ($b > 0$).\n(a) [3m] Find the exact values of $b$ and $k$, given that the real root of $P(z) = 0$ is $r = 1$.\n(b) [3m] For the three roots $r, z_0, z_0^*$, determine whether the triangle they form on the Argand diagram is acute-angled, right-angled, or obtuse-angled, and find its exact area.`,
        solution: `(a) $P(1) = 0 \\implies 1 - 5 + k - 13 = 0 \\implies k = 17$. Dividing $z^3 - 5z^2 + 17z - 13$ by $(z - 1)$ gives $z^2 - 4z + 13 = 0 \\implies z = 2 \\pm 3i$, so $b = 3$.\n(b) Vertices $R(1, 0), A(2, 3), B(2, -3)$. Side lengths: $AB = 6$, $RA = RB = \\sqrt{1^2 + 3^2} = \\sqrt{10}$. Since $RA^2 + RB^2 = 20 < 36 = AB^2$, $\\angle ARB$ is **obtuse** (triangle is obtuse-angled). Exact area $= \\frac{1}{2} \\times 6 \\times 1 = 3$.`
      },
      {
        num: 7, marks: 5, topic: 'Cubic with Complex Coefficients',
        prompt: `The cubic equation $z^3 + (1 - 2i)z^2 + (a + bi)z + 12i = 0$, where $a, b \\in \\mathbb{R}$, has roots $z = 2i$ and $z = -3$.\n(a) [3m] Find the third root of the equation and the exact values of $a$ and $b$.\n(b) [2m] Explain why $z = -2i$ is NOT a root of this equation.`,
        solution: `(a) Let the third root be $r$. Sum of roots: $2i - 3 + r = -(1 - 2i) = -1 + 2i \\implies r = 2$ (check product: $2i(-3)(2) = -12i$, matching $+12i$). Pairwise sum: $a + bi = 2i(-3) + 2i(2) + (-3)(2) = -6 - 2i$, so $a = -6, b = -2$.\n(b) The Conjugate Root Theorem only applies when all polynomial coefficients are real; here the coefficients are non-real (and the three roots are $2i, -3, 2$).`
      },
      {
        num: 8, marks: 5, topic: 'Complex Square Roots & Quartic Reduction',
        prompt: `(a) [2m] Find the two square roots of $-7 + 24i$ in Cartesian form.\n(b) [3m] Hence solve $z^4 + 14z^2 + 625 = 0$, giving all four roots in Cartesian form.`,
        solution: `(a) $(x + iy)^2 = -7 + 24i \\implies x^2 - y^2 = -7, xy = 12, x^2 + y^2 = 25 \\implies x^2 = 9, y^2 = 16$. Since $xy > 0$, square roots are $3 + 4i$ and $-3 - 4i$.\n(b) $z^2 = \\frac{-14 \\pm \\sqrt{196 - 2500}}{2} = -7 \\pm 24i$. By (a), $z^2 = -7 + 24i \\implies z = \\pm(3 + 4i)$; by conjugation (real coefficients), $z^2 = -7 - 24i \\implies z = \\pm(3 - 4i)$. Roots: $3 \\pm 4i,\\; -3 \\pm 4i$.`
      },
      {
        num: 9, marks: 5, topic: 'Unit-Modulus Identity & Powers (Cartesian Only)',
        prompt: `Let $z$ be a non-real complex number with $|z| = 1$.\n(a) [2m] Show that $z^* = \\frac{1}{z}$ and hence prove that $z + \\frac{1}{z}$ is purely real.\n(b) [3m] Given further that $z + \\frac{1}{z} = 1$ and $\\text{Im}(z) > 0$, find $z$ in Cartesian form and evaluate $z^6 + \\frac{1}{z^6}$.`,
        solution: `(a) $z z^* = |z|^2 = 1 \\implies z^* = \\frac{1}{z}$. Thus $z + \\frac{1}{z} = z + z^* = 2\\text{Re}(z) \\in \\mathbb{R}$.\n(b) Let $z = x + iy$: $2x = 1 \\implies x = \\frac{1}{2}$, and $x^2 + y^2 = 1$ with $y > 0$ gives $y = \\frac{\\sqrt{3}}{2}$, so $z = \\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$. Since $z^2 - z + 1 = 0$, $(z + 1)(z^2 - z + 1) = z^3 + 1 = 0 \\implies z^3 = -1 \\implies z^6 = 1$, so $z^6 + \\frac{1}{z^6} = 2$.`
      }
    ]
  },

  // =========================================================================
  // 5. 9758-5: H2 Calculus & Differential Equations
  // =========================================================================
  'h2-9758-calculus-a': {
    moduleId: 'h2-9758-calculus-a',
    baseModuleId: 'h2-9758-calculus',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-5 Exam A',
    title: 'H2 Calculus & Differential Equations — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Implicit Differentiation & Tangents',
        prompt: `A curve $C$ has equation $x^2 + 2xy - y^2 = 14$.\n(a) [3m] Find $\\frac{dy}{dx}$ in terms of $x$ and $y$, and hence find the equation of the tangent to $C$ at the point $(3, 1)$.\n(b) [2m] Show that $C$ has no points where the tangent is parallel to the $x$-axis.`,
        solution: `(a) Differentiating implicitly: $2x + 2y + 2x\\frac{dy}{dx} - 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{x + y}{y - x}$. At $(3, 1)$ (check: $9 + 6 - 1 = 14 \\in C$): $\\frac{dy}{dx} = \\frac{4}{-2} = -2$. Tangent: $y - 1 = -2(x - 3) \\implies y = -2x + 7$.\n(b) Horizontal tangent $\\implies x + y = 0 \\implies y = -x$. Substitute into $C$: $x^2 - 2x^2 - x^2 = 14 \\implies -2x^2 = 14$, which has no real solutions. Therefore $C$ has no points with horizontal tangents.`
      },
      {
        num: 2, marks: 5, topic: 'Maclaurin Series Expansion',
        prompt: `(a) [3m] Expand $e^{2x}\\cos x$ in ascending powers of $x$ up to and including the term in $x^3$.\n(b) [2m] Hence find the exact value of $\\lim_{x \\to 0} \\frac{e^{2x}\\cos x - 1 - 2x}{x^2}$.`,
        solution: `(a) $e^{2x} = 1 + 2x + 2x^2 + \\frac{4}{3}x^3 + \\dots$ and $\\cos x = 1 - \\frac{1}{2}x^2 + \\dots$. Multiplying up to $x^3$: $1 + 2x + (2 - \\frac{1}{2})x^2 + (\\frac{4}{3} - 1)x^3 + \\dots = 1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{3}x^3 + \\dots$.\n(b) $\\frac{e^{2x}\\cos x - 1 - 2x}{x^2} = \\frac{3}{2} + \\frac{1}{3}x + \\dots \\to \\frac{3}{2}$ as $x \\to 0$.`
      },
      {
        num: 3, marks: 6, topic: 'Integration by Parts & Substitution',
        prompt: `(a) [3m] Find the exact value of $\\int_0^1 x e^{3x}\\,dx$.\n(b) [3m] Using the substitution $u = 1 + \\sqrt{x}$, find $\\int \\frac{1}{1 + \\sqrt{x}}\\,dx$ in terms of $x$.`,
        solution: `(a) Parts ($u = x, dv = e^{3x}dx$): $\\left[\\frac{x}{3}e^{3x}\\right]_0^1 - \\int_0^1 \\frac{1}{3}e^{3x}dx = \\frac{e^3}{3} - \\left[\\frac{e^{3x}}{9}\\right]_0^1 = \\frac{2e^3 + 1}{9}$.\n(b) $x = (u - 1)^2 \\implies dx = 2(u - 1)\\,du$. Integral $= \\int \\frac{2(u - 1)}{u}\\,du = \\int \\left(2 - \\frac{2}{u}\\right)du = 2u - 2\\ln|u| + C = 2\\sqrt{x} - 2\\ln(1 + \\sqrt{x}) + C'$ (absorbing constant $2$).`
      },
      {
        num: 4, marks: 7, topic: 'Connected Rates of Change & Optimisation',
        prompt: `An open-top cylindrical metal tank of radius $r\\text{ m}$ and height $h\\text{ m}$ is to have a fixed surface area of $27\\pi\\text{ m}^2$.\n(a) [4m] Express the volume $V$ in terms of $r$ only, and find the exact values of $r$ and $h$ that maximise $V$ (justifying that it is a maximum).\n(b) [3m] If instead a spherical balloon is inflated at a constant rate of $12\\pi\\text{ cm}^3/\\text{s}$, find the exact rate of increase of its surface area when its radius is $3\\text{ cm}$.`,
        solution: `(a) $\\pi r^2 + 2\\pi rh = 27\\pi \\implies h = \\frac{27 - r^2}{2r}$. Volume $V = \\pi r^2 h = \\frac{\\pi}{2}(27r - r^3)$. $\\frac{dV}{dr} = \\frac{\\pi}{2}(27 - 3r^2) = 0 \\implies r = 3\\text{ m}$, $h = \\frac{27 - 9}{6} = 3\\text{ m}$. $\\frac{d^2V}{dr^2} = -3\\pi r = -9\\pi < 0 \\implies$ maximum.\n(b) $V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$. At $r = 3$: $12\\pi = 36\\pi\\frac{dr}{dt} \\implies \\frac{dr}{dt} = \\frac{1}{3}\\text{ cm/s}$. Surface area $A = 4\\pi r^2 \\implies \\frac{dA}{dt} = 8\\pi r\\frac{dr}{dt} = 8\\pi(3)(\\frac{1}{3}) = 8\\pi\\text{ cm}^2/\\text{s}$.`
      },
      {
        num: 5, marks: 6, topic: 'Area & Volume of Revolution',
        prompt: `Region $R$ is enclosed by the curve $y = \\frac{2}{\\sqrt{1 + 4x^2}}$, the $x$-axis, the $y$-axis, and the line $x = \\frac{1}{2}$.\n(a) [3m] Find the exact volume of the solid formed when $R$ is rotated $2\\pi$ radians about the $x$-axis.\n(b) [3m] Find the exact volume formed when the region bounded by $y = e^x$, $y = 1$, $y = e$, and $x = 0$ is rotated $2\\pi$ radians about the $y$-axis.`,
        solution: `(a) $V_x = \\pi\\int_0^{1/2} \\frac{4}{1 + 4x^2}\\,dx = 2\\pi\\left[\\tan^{-1}(2x)\\right]_0^{1/2} = 2\\pi\\left(\\frac{\\pi}{4} - 0\\right) = \\frac{\\pi^2}{2}$.\n(b) $x = \\ln y$, so $V_y = \\pi\\int_1^e (\\ln y)^2\\,dy$. Using parts twice: $\\int (\\ln y)^2 dy = y(\\ln y)^2 - 2y\\ln y + 2y$. Evaluating from $1$ to $e$: $(e - 2e + 2e) - (0 - 0 + 2) = e - 2$. Thus $V_y = \\pi(e - 2)$.`
      },
      {
        num: 6, marks: 6, topic: 'Separable Differential Equation (Cooling Model)',
        prompt: `The temperature $\\theta$ (in $^\\circ\\text{C}$) of a hot metal rod placed in a room at $25^\\circ\\text{C}$ satisfies $\\frac{d\\theta}{dt} = -k(\\theta - 25)$, where $t$ is time in minutes and $k > 0$.\n(a) [3m] Given $\\theta(0) = 105$, solve the differential equation to express $\\theta$ in terms of $t$ and $k$.\n(b) [2m] Given that $\\theta = 65$ when $t = 10$, find the exact value of $k$.\n(c) [1m] Sketch the graph of $\\theta$ against $t$ for $t \\ge 0$ and state the physical meaning of the horizontal asymptote.`,
        solution: `(a) $\\int \\frac{d\\theta}{\\theta - 25} = \\int -k\\,dt \\implies \\ln|\\theta - 25| = -kt + C$. At $t = 0, \\theta = 105 \\implies e^C = 80$, so $\\theta = 25 + 80e^{-kt}$.\n(b) $65 = 25 + 80e^{-10k} \\implies e^{-10k} = \\frac{1}{2} \\implies k = \\frac{\\ln 2}{10}$.\n(c) Exponentially decaying curve starting at $(0, 105)$ and approaching horizontal asymptote $\\theta = 25$ from above; physically, the rod cools asymptotically towards room temperature $25^\\circ\\text{C}$.`
      },
      {
        num: 7, marks: 5, topic: 'MF27 Standard Forms & Trigonometric Integrals',
        prompt: `(a) [3m] Find $\\int \\frac{1}{\\sqrt{5 + 4x - x^2}}\\,dx$.\n(b) [2m] Evaluate $\\int_0^{\\pi/4} \\tan^2 x\\,dx$ in exact form.`,
        solution: `(a) Complete the square: $5 + 4x - x^2 = 9 - (x - 2)^2$. Using MF27: $\\int \\frac{1}{\\sqrt{3^2 - (x - 2)^2}}\\,dx = \\sin^{-1}\\!\\left(\\frac{x - 2}{3}\\right) + C$.\n(b) $\\int_0^{\\pi/4} (\\sec^2 x - 1)\\,dx = [\\tan x - x]_0^{\\pi/4} = 1 - \\frac{\\pi}{4}$.`
      },
      {
        num: 8, marks: 5, topic: 'Parametric Differentiation & Normal Line',
        prompt: `A curve $C$ has parametric equations $x = 2\\cos\\theta$, $y = 3\\sin\\theta$ for $0 \\le \\theta < 2\\pi$.\n(a) [2m] Find $\\frac{dy}{dx}$ in terms of $\\theta$.\n(b) [3m] Find the exact equation of the normal to $C$ at the point where $\\theta = \\frac{\\pi}{6}$, expressing your answer in the form $ax + by = c$.`,
        solution: `(a) $\\frac{dy}{dx} = \\frac{3\\cos\\theta}{-2\\sin\\theta} = -\\frac{3}{2}\\cot\\theta$.\n(b) At $\\theta = \\frac{\\pi}{6}$: $x = \\sqrt{3}, y = \\frac{3}{2}$, tangent gradient $= -\\frac{3\\sqrt{3}}{2}$, so normal gradient $= \\frac{2}{3\\sqrt{3}} = \\frac{2\\sqrt{3}}{9}$. Normal: $y - \\frac{3}{2} = \\frac{2\\sqrt{3}}{9}(x - \\sqrt{3}) \\implies 4\\sqrt{3}x - 18y = -15$.`
      },
      {
        num: 9, marks: 5, topic: 'Area Enclosed Between Two Curves',
        prompt: `(a) [2m] Find the $x$-coordinates of the points of intersection of the curves $y = 4 - x^2$ and $y = x^2 - 2x$.\n(b) [3m] Find the exact area of the finite region enclosed between the two curves.`,
        solution: `(a) $4 - x^2 = x^2 - 2x \\implies 2x^2 - 2x - 4 = 0 \\implies (x - 2)(x + 1) = 0$, so $x = -1$ and $x = 2$.\n(b) On $[-1, 2]$, $4 - x^2 \\ge x^2 - 2x$. Area $= \\int_{-1}^2 (4 + 2x - 2x^2)\\,dx = \\left[4x + x^2 - \\frac{2}{3}x^3\\right]_{-1}^2 = \\frac{20}{3} - \\left(-\\frac{7}{3}\\right) = 9$.`
      }
    ]
  },

  'h2-9758-calculus-b': {
    moduleId: 'h2-9758-calculus-b',
    baseModuleId: 'h2-9758-calculus',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-5 Exam B',
    title: 'H2 Calculus & Differential Equations — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Maclaurin Series via Differential Equation',
        prompt: `Given $y = \\ln(1 + \\sin x)$ for $-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$,\n(a) [2m] show that $e^y \\frac{dy}{dx} = \\cos x$.\n(b) [3m] Hence find the Maclaurin series of $y$ up to and including the term in $x^3$.`,
        solution: `(a) $e^y = 1 + \\sin x \\implies e^y \\frac{dy}{dx} = \\cos x$.\n(b) Differentiating repeatedly: $e^y(y'' + (y')^2) = -\\sin x$; $e^y(y''' + 3y'y'' + (y')^3) = -\\cos x$. At $x = 0$: $y(0) = 0$, $y'(0) = 1$, $y''(0) + 1 = 0 \\implies y''(0) = -1$, $y'''(0) + 3(1)(-1) + 1 = -1 \\implies y'''(0) = 1$. Series: $y = x - \\frac{1}{2}x^2 + \\frac{1}{6}x^3 + \\dots$.`
      },
      {
        num: 2, marks: 6, topic: 'Parametric Second Derivative & Concavity',
        prompt: `A curve $C$ is defined parametrically by $x = t^2 + 2t$ and $y = t^3 - 3t$ for $t \\in \\mathbb{R}$.\n(a) [3m] Find $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ in terms of $t$.\n(b) [3m] Find the exact coordinates of all stationary points of $C$ and determine their nature.`,
        solution: `(a) $\\frac{dx}{dt} = 2(t + 1)$, $\\frac{dy}{dt} = 3(t^2 - 1) = 3(t - 1)(t + 1)$. For $t \\neq -1$: $\\frac{dy}{dx} = \\frac{3}{2}(t - 1)$. Then $\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\!\\left(\\frac{3}{2}(t-1)\\right) \\div \\frac{dx}{dt} = \\frac{3}{4(t + 1)}$.\n(b) $\\frac{dy}{dx} = 0 \\implies t = 1$ (note $t = -1$ gives $dx/dt = dy/dt = 0$, a cusp, not a smooth stationary point). At $t = 1$: point $(3, -2)$ and $\\frac{d^2y}{dx^2} = \\frac{3}{8} > 0 \\implies$ local minimum at $(3, -2)$.`
      },
      {
        num: 3, marks: 6, topic: 'Partial Fractions & Improper Rational Integral',
        prompt: `(a) [3m] Express $\\frac{x^3 + 2x + 1}{(x - 1)(x^2 + 1)}$ in the form $A + \\frac{B}{x - 1} + \\frac{Cx + D}{x^2 + 1}$.\n(b) [3m] Hence evaluate $\\int_2^3 \\frac{x^3 + 2x + 1}{(x - 1)(x^2 + 1)}\\,dx$ in exact form.`,
        solution: `(a) Long division: $x^3 + 2x + 1 = 1(x^3 - x^2 + x - 1) + (x^2 + x + 2)$, so $A = 1$. Now $\\frac{x^2 + x + 2}{(x-1)(x^2+1)} = \\frac{B}{x-1} + \\frac{Cx+D}{x^2+1}$. Set $x = 1$: $4 = 2B \\implies B = 2$. Comparing $x^2$: $1 = B + C \\implies C = -1$. Comparing constant: $2 = B - D \\implies D = 0$. Result: $1 + \\frac{2}{x - 1} - \\frac{x}{x^2 + 1}$.\n(b) Integral $= \\left[x + 2\\ln|x - 1| - \\frac{1}{2}\\ln(x^2 + 1)\\right]_2^3 = (3 + 2\\ln 2 - \\frac{1}{2}\\ln 10) - (2 + 0 - \\frac{1}{2}\\ln 5) = 1 + 2\\ln 2 - \\frac{1}{2}\\ln 2 = 1 + \\frac{3}{2}\\ln 2$.`
      },
      {
        num: 4, marks: 6, topic: 'Integration by Parts Loop & Trigonometric Substitution',
        prompt: `(a) [3m] Find $\\int e^x \\sin 2x\\,dx$.\n(b) [3m] Using the substitution $x = 2\\sec\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$), evaluate $\\int_{2\\sqrt{2}}^4 \\frac{1}{x^2\\sqrt{x^2 - 4}}\\,dx$ exactly.`,
        solution: `(a) Let $I = \\int e^x\\sin 2x\\,dx = e^x\\sin 2x - 2\\int e^x\\cos 2x\\,dx = e^x\\sin 2x - 2\\left(e^x\\cos 2x + 2I\\right)$. Thus $5I = e^x(\\sin 2x - 2\\cos 2x) + C \\implies I = \\frac{1}{5}e^x(\\sin 2x - 2\\cos 2x) + C'$.\n(b) $dx = 2\\sec\\theta\\tan\\theta\\,d\\theta$, $\\sqrt{x^2 - 4} = 2\\tan\\theta$. Limits: $x = 2\\sqrt{2} \\implies \\theta = \\frac{\\pi}{4}$; $x = 4 \\implies \\theta = \\frac{\\pi}{3}$. Integral $= \\int_{\\pi/4}^{\\pi/3} \\frac{2\\sec\\theta\\tan\\theta}{4\\sec^2\\theta \\cdot 2\\tan\\theta}\\,d\\theta = \\frac{1}{4}\\int_{\\pi/4}^{\\pi/3} \\cos\\theta\\,d\\theta = \\frac{1}{4}[\\sin\\theta]_{\\pi/4}^{\\pi/3} = \\frac{\\sqrt{3} - \\sqrt{2}}{8}$.`
      },
      {
        num: 5, marks: 6, topic: 'Parametric Area & Volume of Revolution',
        prompt: `Curve $C$ has parametric equations $x = t^2$, $y = t(3 - t)$ for $0 \\le t \\le 3$. *(You may use the parametric area formula $\\int_{t_1}^{t_2} y\\frac{dx}{dt}\\,dt$ and volume about the $x$-axis $\\pi\\int_{t_1}^{t_2} y^2\\frac{dx}{dt}\\,dt$.)*\n(a) [3m] Find the exact area enclosed between $C$ and the $x$-axis.\n(b) [3m] Find the exact volume generated when this enclosed region is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) $y = 0$ at $t = 0$ ($x = 0$) and $t = 3$ ($x = 9$); $y \\ge 0$ on $[0, 3]$. $dx = 2t\\,dt$. Area $= \\int_0^3 t(3 - t)\\cdot 2t\\,dt = \\int_0^3 (6t^2 - 2t^3)\\,dt = \\left[2t^3 - \\frac{1}{2}t^4\\right]_0^3 = 54 - \\frac{81}{2} = \\frac{27}{2}$.\n(b) $V = \\pi\\int_0^3 y^2 \\frac{dx}{dt}\\,dt = 2\\pi\\int_0^3 t^3(9 - 6t + t^2)\\,dt = 2\\pi\\left[\\frac{9}{4}t^4 - \\frac{6}{5}t^5 + \\frac{1}{6}t^6\\right]_0^3 = 2\\pi\\left(\\frac{729}{4} - \\frac{1458}{5} + \\frac{729}{6}\\right) = 2\\pi\\cdot 729\\left(\\frac{15 - 24 + 10}{60}\\right) = \\frac{243\\pi}{10}$.`
      },
      {
        num: 6, marks: 6, topic: 'ODE via Substitution (Logistic / Bernoulli Reduction)',
        prompt: `A population $P(t)$ (in thousands) satisfies the logistic differential equation $\\frac{dP}{dt} = 0.2P(10 - P)$ with $P(0) = 2$.\n(a) [3m] Solve the differential equation to show that $P(t) = \\frac{10}{1 + 4e^{-2t}}$.\n(b) [3m] Find the exact time $t$ at which the population is growing most rapidly, and verify this rate of growth.`,
        solution: `(a) $\\frac{1}{P(10 - P)} = \\frac{1}{10}\\left(\\frac{1}{P} + \\frac{1}{10 - P}\\right)$. Integrating: $\\frac{1}{10}\\ln\\left|\\frac{P}{10 - P}\\right| = 0.2t + C \\implies \\frac{P}{10 - P} = Ae^{2t}$. At $t = 0, P = 2 \\implies A = \\frac{2}{8} = \\frac{1}{4}$. Solving for $P$: $4P = (10 - P)e^{2t} \\implies P(4 + e^{2t}) = 10e^{2t} \\implies P(t) = \\frac{10}{1 + 4e^{-2t}}$.\n(b) $\\frac{dP}{dt} = 0.2P(10 - P)$ is a downward parabola in $P$, maximised at $P = 5$. Setting $\\frac{10}{1 + 4e^{-2t}} = 5 \\implies 4e^{-2t} = 1 \\implies t = \\ln 2$. Max growth rate $= 0.2(5)(5) = 5$ thousand per unit time.`
      },
      {
        num: 7, marks: 5, topic: 'Homogeneous ODE via Given Substitution',
        prompt: `Consider the differential equation $\\frac{dy}{dx} = \\frac{y + x}{x}$ for $x > 0$, given that $y = 2$ when $x = 1$.\n(a) [3m] Using the substitution $y = ux$, reduce the differential equation to a separable equation in $u$ and $x$, and express $y$ in terms of $x$.\n(b) [2m] Find the exact coordinates of the stationary point of the solution curve and determine its nature.`,
        solution: `(a) $\\frac{dy}{dx} = u + x\\frac{du}{dx} = u + 1 \\implies \\frac{du}{dx} = \\frac{1}{x} \\implies u = \\ln x + C \\implies y = x(\\ln x + C)$. Using $y(1) = 2$ gives $C = 2$, so $y = x(\\ln x + 2)$.\n(b) $\\frac{dy}{dx} = \\ln x + 3 = 0 \\implies x = e^{-3}$, $y = -e^{-3}$. Since $\\frac{d^2y}{dx^2} = \\frac{1}{x} = e^3 > 0$, $(e^{-3}, -e^{-3})$ is a local minimum.`
      },
      {
        num: 8, marks: 5, topic: 'Inverse Trigonometric Integration by Parts',
        prompt: `(a) [3m] Find $\\int \\tan^{-1} x\\,dx$.\n(b) [2m] Hence evaluate $\\int_0^1 \\tan^{-1} x\\,dx$ in exact form.`,
        solution: `(a) Integrating by parts with $u = \\tan^{-1} x$, $dv = dx$: $x\\tan^{-1} x - \\int \\frac{x}{1 + x^2}\\,dx = x\\tan^{-1} x - \\frac{1}{2}\\ln(1 + x^2) + C$.\n(b) $\\left[x\\tan^{-1} x - \\frac{1}{2}\\ln(1 + x^2)\\right]_0^1 = \\frac{\\pi}{4} - \\frac{1}{2}\\ln 2$.`
      },
      {
        num: 9, marks: 5, topic: 'Inscribed Rectangle Optimisation & Inflexion Point',
        prompt: `A rectangle $ABCD$ has vertices $A, B$ on the $x$-axis and vertices $C, D$ on the curve $y = e^{-x^2/2}$, with $C$ at $(x, e^{-x^2/2})$ for $x > 0$.\n(a) [3m] Express the area $A$ of rectangle $ABCD$ in terms of $x$, and find the exact value of $x$ that maximises $A$, justifying that it is a maximum.\n(b) [2m] State the exact maximum area and show that at this value of $x$, $C$ is a point of inflexion of $y = e^{-x^2/2}$.`,
        solution: `(a) $A(x) = 2x e^{-x^2/2}$. $A'(x) = 2e^{-x^2/2}(1 - x^2) = 0 \\implies x = 1$ (since $x > 0$). For $0 < x < 1$, $A'(x) > 0$; for $x > 1$, $A'(x) < 0$ (or $A''(1) = -4e^{-1/2} < 0$), confirming a maximum.\n(b) Maximum area $= \\frac{2}{\\sqrt{e}}$. For $y = e^{-x^2/2}$, $y' = -xe^{-x^2/2}$ and $y'' = (x^2 - 1)e^{-x^2/2}$, which is $0$ at $x = 1$ and changes sign across $x = 1$, so $C(1, e^{-1/2})$ is a point of inflexion.`
      }
    ]
  },

  // =========================================================================
  // 6. 9758-6.1: Probability, Permutations & Combinations
  // =========================================================================
  'h2-9758-6-1-prob-a': {
    moduleId: 'h2-9758-6-1-prob-a',
    baseModuleId: 'h2-9758-6-1-prob',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.1 Exam A',
    title: 'Probability, Permutations & Combinations — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Permutations with Adjacent & Separated Objects',
        prompt: `Five boys and four girls are to be arranged in a straight row.\n(a) [2m] Find the number of arrangements in which all four girls stand together.\n(b) [3m] Find the number of arrangements in which no two girls stand next to each other.`,
        solution: `(a) Treat the 4 girls as 1 block: $6! \\times 4! = 720 \\times 24 = 17\\,280$.\n(b) Arrange the 5 boys first ($5!$ ways), creating $6$ gaps. Choose and arrange $4$ gaps for the girls: $5! \\times {}^6P_4 = 120 \\times 360 = 43\\,200$.`
      },
      {
        num: 2, marks: 5, topic: 'Circular Permutations & Identical Objects',
        prompt: `(a) [2m] Eight people, including Alice and Bob, sit around a circular table. Find the number of seating arrangements in which Alice and Bob do NOT sit next to each other.\n(b) [3m] Find the number of distinct 8-letter arrangements of the letters of the word PARALLEL in which the two A's are separated.`,
        solution: `(a) Total circular arrangements $= (8 - 1)! = 5040$. Together: $(7 - 1)! \\times 2! = 1440$. Not together $= 5040 - 1440 = 3600$.\n(b) Letters of PARALLEL: L(3), A(2), P, R, E (8 letters). Total $= \\frac{8!}{3!2!} = 3360$. With two A's together (treat AA as 1 block of 7 items with 3 L's): $\\frac{7!}{3!} = 840$. Separated $= 3360 - 840 = 2520$.`
      },
      {
        num: 3, marks: 6, topic: 'Combinations & Committee Selection',
        prompt: `A committee of 6 is to be chosen from 7 mathematicians and 5 physicists.\n(a) [3m] Find the number of committees containing at least 4 mathematicians.\n(b) [3m] Two specific physicists refuse to serve together on the same committee. Find the number of valid 6-person committees (with no other restriction).`,
        solution: `(a) Cases (M, P): $(4, 2): \\binom{7}{4}\\binom{5}{2} = 350$; $(5, 1): \\binom{7}{5}\\binom{5}{1} = 105$; $(6, 0): \\binom{7}{6}\\binom{5}{0} = 7$. Total $= 462$.\n(b) Total committees $= \\binom{12}{6} = 924$. Both feuding physicists included $= \\binom{10}{4} = 210$. Valid $= 924 - 210 = 714$.`
      },
      {
        num: 4, marks: 6, topic: 'Probability Laws & Independence',
        prompt: `Events $A$ and $B$ satisfy $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cup B) = 0.7$.\n(a) [2m] Find $P(A \\cap B)$ and prove that $A$ and $B$ are independent.\n(b) [2m] Find $P(A \\mid B')$.\n(c) [2m] A third event $C$ is mutually exclusive with $A$ and satisfies $P(C) = 0.3$ and $P(B \\cap C) = 0.12$. Find $P(A \\cup B \\cup C)$.`,
        solution: `(a) $P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2 = 0.5 \\times 0.4 = P(A)P(B)$, so $A$ and $B$ are independent.\n(b) $P(A \\mid B') = \\frac{P(A \\cap B')}{P(B')} = \\frac{0.5 - 0.2}{0.6} = 0.5$ (also equals $P(A)$ by independence).\n(c) Since $A \\cap C = \\emptyset$, $P(A \\cap B \\cap C) = 0$. By inclusion-exclusion: $P(A \\cup B \\cup C) = 0.5 + 0.4 + 0.3 - 0.2 - 0 - 0.12 + 0 = 0.88$.`
      },
      {
        num: 5, marks: 5, topic: 'Conditional Probability & Bayes Theorem',
        prompt: `A factory uses three machines $M_1, M_2, M_3$ producing $50\\%, 30\\%, 20\\%$ of total output respectively. Their defect rates are $2\\%, 3\\%, 5\\%$ respectively.\n(a) [2m] Find the probability that a randomly selected item is defective.\n(b) [3m] Given that a randomly selected item is defective, find the exact probability that it was produced by $M_3$.`,
        solution: `(a) $P(D) = 0.5(0.02) + 0.3(0.03) + 0.2(0.05) = 0.01 + 0.009 + 0.01 = 0.029$.\n(b) $P(M_3 \\mid D) = \\frac{0.2(0.05)}{0.029} = \\frac{0.01}{0.029} = \\frac{10}{29} \\approx 0.345$.`
      },
      {
        num: 6, marks: 6, topic: 'Probability Using Combinatorics (Without Replacement)',
        prompt: `A bag contains 5 red, 4 blue, and 3 green marbles. Four marbles are drawn at random without replacement.\n(a) [3m] Find the exact probability that all three colours are represented.\n(b) [3m] Given that all three colours are represented, find the exact probability that exactly two of the marbles are red.`,
        solution: `(a) Total ways $= \\binom{12}{4} = 495$. Colour counts $(2,1,1)$: 2R,1B,1G $= \\binom{5}{2}\\binom{4}{1}\\binom{3}{1} = 120$; 1R,2B,1G $= \\binom{5}{1}\\binom{4}{2}\\binom{3}{1} = 90$; 1R,1B,2G $= \\binom{5}{1}\\binom{4}{1}\\binom{3}{2} = 60$. Total $= 270$, so $P = \\frac{270}{495} = \\frac{6}{11}$.\n(b) $P(\\text{2R} \\mid \\text{all 3 colours}) = \\frac{120}{270} = \\frac{4}{9}$.`
      },
      {
        num: 7, marks: 5, topic: '4-Digit Integers with Parity & Magnitude Restrictions',
        prompt: `Four-digit integers are formed using digits from $\\{1, 2, 3, 4, 5, 6\\}$ without repetition.\n(a) [2m] Find how many such four-digit integers are even.\n(b) [3m] Find how many such four-digit integers are even AND greater than $4000$.`,
        solution: `(a) Last digit $\\in \\{2, 4, 6\\}$ ($3$ choices); remaining $3$ positions filled in \${}^5P_3 = 60$ ways. Total $= 3 \\times 60 = 180$.\n(b) Case 1 (starts with $5$): $1 \\times 3 \\times {}^4P_2 = 36$. Case 2 (starts with $4$ or $6$): $2 \\times 2 \\times {}^4P_2 = 48$. Total $= 36 + 48 = 84$.`
      },
      {
        num: 8, marks: 6, topic: 'Venn Diagram, Independence & Sampling Without Replacement',
        prompt: `In a college cohort of $200$ students, $120$ take Chemistry ($C$), $90$ take Economics ($E$), and $30$ take neither subject.\n(a) [3m] Find the number of students taking both subjects, and determine whether events $C$ and $E$ are independent.\n(b) [3m] Two students are chosen at random without replacement. Find the exact probability that both take Chemistry given that neither takes Economics.`,
        solution: `(a) $|C \\cup E| = 200 - 30 = 170 \\implies |C \\cap E| = 120 + 90 - 170 = 40$. $P(C \\cap E) = 0.20 \\neq 0.60 \\times 0.45 = 0.27 = P(C)P(E)$, so $C$ and $E$ are NOT independent.\n(b) $110$ students do not take Economics ($80$ take Chemistry only, $30$ take neither). Required probability $= \\frac{\\binom{80}{2}}{\\binom{110}{2}} = \\frac{80 \\times 79}{110 \\times 109} = \\frac{632}{1199}$.`
      },
      {
        num: 9, marks: 6, topic: 'Two-Stage Probability Tree & Transfer',
        prompt: `Box $A$ contains $3$ red and $5$ white balls. Box $B$ contains $4$ red and $2$ white balls.\n(a) [3m] A fair die is rolled: if the score is $1$ or $2$, a ball is drawn from Box $A$; otherwise a ball is drawn from Box $B$. Find the exact probability that the drawn ball is red.\n(b) [3m] If instead one ball is transferred at random from Box $A$ into Box $B$, and then a ball is drawn from Box $B$, find the exact probability that the ball drawn from Box $B$ is red.`,
        solution: `(a) $P(R) = \\frac{1}{3}\\cdot\\frac{3}{8} + \\frac{2}{3}\\cdot\\frac{4}{6} = \\frac{1}{8} + \\frac{4}{9} = \\frac{41}{72}$.\n(b) $P(R) = \\frac{3}{8}\\cdot\\frac{5}{7} + \\frac{5}{8}\\cdot\\frac{4}{7} = \\frac{15 + 20}{56} = \\frac{35}{56} = \\frac{5}{8}$.`
      }
    ]
  },

  'h2-9758-6-1-prob-b': {
    moduleId: 'h2-9758-6-1-prob-b',
    baseModuleId: 'h2-9758-6-1-prob',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.1 Exam B',
    title: 'Probability, Permutations & Combinations — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 6, topic: 'Codewords with Repeated Letters (Casework)',
        prompt: `Consider the 9 letters of the word COMMITTEE.\n(a) [2m] Find the number of 4-letter codewords consisting of 4 distinct letters.\n(b) [4m] Find the total number of distinct 4-letter codewords that can be formed from the letters of COMMITTEE.`,
        solution: `Letters of COMMITTEE: 3 pairs (M, T, E) and 3 singles (C, O, I), giving 6 distinct letters.\n(a) Choose and arrange 4 distinct letters from 6: $\\binom{6}{4}4! = 15 \\times 24 = 360$.\n(b) Case 1 (2 pairs): $\\binom{3}{2}\\frac{4!}{2!2!} = 18$. Case 2 (1 pair + 2 distinct singles from remaining 5 letters): $\\binom{3}{1}\\binom{5}{2}\\frac{4!}{2!} = 360$. Case 3 (4 distinct): $360$. Total $= 18 + 360 + 360 = 738$.`
      },
      {
        num: 2, marks: 6, topic: 'Grouping & Distribution into Teams',
        prompt: `Nine students are to be divided into three teams.\n(a) [2m] Find the number of ways to divide them into three labelled teams (Alpha, Beta, Gamma) of 3 students each.\n(b) [4m] Find the number of ways to divide them into three unlabelled teams of 3 students each, and find the probability that two specific twins end up in the SAME unlabelled team.`,
        solution: `(a) $\\binom{9}{3}\\binom{6}{3}\\binom{3}{3} = 84 \\times 20 \\times 1 = 1680$.\n(b) Unlabelled: $\\frac{1680}{3!} = 280$. Twins in same team: pick 1 partner for the twins ($\\binom{7}{1} = 7$), split remaining 6 into 2 unlabelled teams of 3 ($\\frac{1}{2}\\binom{6}{3} = 10$), giving $70$ ways. Probability $= \\frac{70}{280} = \\frac{1}{4}$ (or directly: once twin 1 is placed, 2 of the remaining 8 slots are in their team $\\implies \\frac{2}{8} = \\frac{1}{4}$).`
      },
      {
        num: 3, marks: 5, topic: 'Circular Table with Gender Alternation & Restrictions',
        prompt: `Four couples (4 men and 4 women) sit around a circular table.\n(a) [2m] Find the number of arrangements in which men and women alternate.\n(b) [3m] Find the number of arrangements in which every couple sits together (husband next to wife), and men and women still alternate.`,
        solution: `(a) Seat the 4 men around the circle in $(4 - 1)! = 6$ ways; place the 4 women in the 4 alternating gaps in $4! = 24$ ways. Total $= 6 \\times 24 = 144$.\n(b) Treat each couple as a block: $(4 - 1)! = 6$ circular arrangements of the 4 couples. To alternate genders around the circle, EVERY couple must share the same clockwise orientation (either all M-W clockwise or all W-M clockwise), giving $2$ choices! Total $= 6 \\times 2 = 12$.`
      },
      {
        num: 4, marks: 6, topic: 'Bounds on Intersection & Conditional Probability',
        prompt: `In a survey of students, $P(A) = 0.65$ and $P(B) = 0.55$, where $A$ is taking Economics and $B$ is taking Physics.\n(a) [3m] Find the least and greatest possible values of $P(A \\cap B)$ and $P(A \\cup B)$.\n(b) [3m] Given instead that $P(A \\mid B) = 2 P(A \\mid B')$, find the exact value of $P(A \\cap B)$.`,
        solution: `(a) Since $P(A \\cup B) \\le 1$, $P(A \\cap B) = 0.65 + 0.55 - P(A \\cup B) \\ge 0.20$. Also $P(A \\cap B) \\le \\min(0.65, 0.55) = 0.55$. Thus $0.20 \\le P(A \\cap B) \\le 0.55$ and $0.65 \\le P(A \\cup B) \\le 1$.\n(b) Let $x = P(A \\cap B)$. Then $P(A \\cap B') = 0.65 - x$, $P(B) = 0.55$, $P(B') = 0.45$. Equation: $\\frac{x}{0.55} = 2\\cdot\\frac{0.65 - x}{0.45} \\implies 0.45x = 1.1(0.65 - x) = 0.715 - 1.1x \\implies 1.55x = 0.715 \\implies x = \\frac{715}{1550} = \\frac{143}{310} \\approx 0.461$.`
      },
      {
        num: 5, marks: 6, topic: 'Sequential Game & Geometric Probability Series',
        prompt: `Players $A$ and $B$ take turns tossing a fair die, starting with $A$. The first player to roll a 6 wins. If a player rolls a 1, they get an immediate bonus roll; otherwise the turn passes to the other player.\n(a) [3m] Find the probability that $A$ wins on $A$'s very first turn (including any consecutive bonus rolls before passing the die).\n(b) [3m] Hence find the exact probability that $A$ wins the game.`,
        solution: `(a) On a single turn, $A$ wins immediately with prob $\\frac{1}{6}$, rolls a 1 and retries with prob $\\frac{1}{6}$, or passes turn with prob $\\frac{4}{6}$. Let $w$ be prob of winning on a single turn: $w = \\frac{1}{6} + \\frac{1}{6}w \\implies \\frac{5}{6}w = \\frac{1}{6} \\implies w = \\frac{1}{5}$.\n(b) Let $p$ be prob $A$ wins the whole game. Either $A$ wins on turn 1 ($w = \\frac{1}{5}$), or $A$ fails ($\\frac{4}{5}$) AND $B$ fails ($\\frac{4}{5}$) and game resets: $p = \\frac{1}{5} + \\left(\\frac{4}{5}\\right)^2 p \\implies \\frac{9}{25}p = \\frac{1}{5} \\implies p = \\frac{5}{9}$.`
      },
      {
        num: 6, marks: 6, topic: 'Bayesian Updating Across Multiple Tests',
        prompt: `A rare software bug affects $1\\%$ of servers. A diagnostic test detects the bug with probability $0.95$ when present, and gives a false positive with probability $0.05$ when absent. Repeated tests on the same server are conditionally independent given the server's true state.\n(a) [3m] Find the probability that a server actually has the bug given 1 positive test.\n(b) [3m] If the server tests positive TWICE in a row, find the updated probability that it has the bug (to 3 s.f.).`,
        solution: `(a) $P(B \\mid +) = \\frac{0.01(0.95)}{0.01(0.95) + 0.99(0.05)} = \\frac{0.0095}{0.0095 + 0.0495} = \\frac{95}{590} = \\frac{19}{118} \\approx 0.161$.\n(b) $P(B \\mid ++) = \\frac{0.01(0.95)^2}{0.01(0.95)^2 + 0.99(0.05)^2} = \\frac{0.009025}{0.009025 + 0.002475} = \\frac{9025}{11500} = \\frac{361}{460} \\approx 0.785$.`
      },
      {
        num: 7, marks: 5, topic: 'Circular Table with Opposite-Seat & Adjacency Restrictions',
        prompt: `Six people, including a host, a guest of honour, and a rival, sit around a circular table with $6$ equally spaced chairs (rotations considered identical).\n(a) [2m] Find the number of arrangements in which the host and the guest of honour sit directly opposite each other.\n(b) [3m] Find the number of arrangements in which the host and the guest of honour sit directly opposite each other AND the rival does NOT sit next to the host.`,
        solution: `(a) Fix the host ($1$ way); the guest of honour sits directly opposite ($1$ way); the remaining $4$ people sit in $4! = 24$ ways.\n(b) With host at seat $1$ and guest of honour at seat $4$, the rival cannot sit at seats $2$ or $6$, leaving $2$ choices (seats $3$ or $5$). The remaining $3$ people sit in $3! = 6$ ways. Total $= 2 \\times 6 = 12$.`
      },
      {
        num: 8, marks: 5, topic: 'Random Permutations & Relative Order Symmetry',
        prompt: `Ten distinct cards numbered $1$ to $10$ are placed at random in a straight row.\n(a) [2m] Find the exact probability that cards $1$ and $2$ are adjacent.\n(b) [3m] Find the exact probability that card $1$ appears to the left of card $2$, AND card $2$ appears to the left of card $3$ (not necessarily adjacent).`,
        solution: `(a) Treat $\\{1, 2\\}$ as a single block: $\\frac{9! \\times 2!}{10!} = \\frac{2}{10} = \\frac{1}{5}$.\n(b) By symmetry, all $3! = 6$ relative orderings of cards $1, 2, 3$ are equally likely, and only $1$ ordering has $1$ left of $2$ left of $3$; hence probability $= \\frac{1}{6}$ (equivalently $\\frac{\\binom{10}{3} \\cdot 7!}{10!} = \\frac{1}{6}$).`
      },
      {
        num: 9, marks: 5, topic: 'Pairwise Independence vs Mutual Independence',
        prompt: `Two fair coins are tossed independently. Define three events: $A$ is "first coin shows Head", $B$ is "second coin shows Head", and $C$ is "both coins show the same face".\n(a) [3m] Show that $A$ and $B$, $B$ and $C$, and $A$ and $C$ are each pairwise independent.\n(b) [2m] Compute $P(A \\cap B \\cap C)$ and explain why $A, B, C$ are NOT mutually independent.`,
        solution: `(a) $P(A) = P(B) = P(C) = \\frac{1}{2}$. $P(A \\cap B) = P(HH) = \\frac{1}{4} = P(A)P(B)$; $P(A \\cap C) = P(HH) = \\frac{1}{4} = P(A)P(C)$; $P(B \\cap C) = P(HH) = \\frac{1}{4} = P(B)P(C)$.\n(b) $P(A \\cap B \\cap C) = P(HH) = \\frac{1}{4} \\neq \\frac{1}{8} = P(A)P(B)P(C)$. Given $A$ and $B$ both occur, $C$ is guaranteed ($P(C \\mid A \\cap B) = 1 \\neq \\frac{1}{2}$), so they are not mutually independent.`
      }
    ]
  },

  // =========================================================================
  // 7. 9758-6.2: Discrete Random Variables & Binomial Distribution
  // =========================================================================
  'h2-9758-6-2-drv-binomial-a': {
    moduleId: 'h2-9758-6-2-drv-binomial-a',
    baseModuleId: 'h2-9758-6-2-drv-binomial',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.2 Exam A',
    title: 'Discrete Random Variables & Binomial — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'PMF Normalisation, Expectation & Variance',
        prompt: `A discrete random variable $X$ takes values $x \\in \\{1, 2, 3, 4\\}$ with $P(X = x) = k x^2$.\n(a) [2m] Find the exact value of $k$.\n(b) [3m] Find exact values of $E(X)$, $\\text{Var}(X)$, and $\\text{Var}(3X - 5)$.`,
        solution: `(a) $k(1 + 4 + 9 + 16) = 30k = 1 \\implies k = \\frac{1}{30}$.\n(b) $E(X) = \\frac{1(1) + 2(4) + 3(9) + 4(16)}{30} = \\frac{100}{30} = \\frac{10}{3}$. $E(X^2) = \\frac{1 + 16 + 81 + 256}{30} = \\frac{354}{30} = \\frac{59}{5}$. $\\text{Var}(X) = \\frac{59}{5} - \\frac{100}{9} = \\frac{31}{45}$. $\\text{Var}(3X - 5) = 9\\text{Var}(X) = \\frac{31}{5}$.`
      },
      {
        num: 2, marks: 6, topic: 'Binomial Model Conditions & Calculations',
        prompt: `In a large batch of seeds, $30\\%$ fail to germinate. A gardener plants $n = 15$ seeds independently.\n(a) [2m] State two assumptions needed to model the number of non-germinating seeds $X$ by a standard probability distribution, and identify this distribution.\n(b) [2m] Find $P(X = 4)$ and $P(2 \\le X \\le 6)$ to 4 d.p.\n(c) [2m] Find $P(X \\ge 5 \\mid X \\ge 3)$ to 3 s.f.`,
        solution: `(a) Each seed fails independently of others; constant probability $p = 0.30$ of failing for every seed. Thus $X \\sim B(15, 0.3)$.\n(b) $P(X = 4) = \\binom{15}{4}(0.3)^4(0.7)^{11} \\approx 0.2186$. $P(2 \\le X \\le 6) = P(X \\le 6) - P(X \\le 1) \\approx 0.8689 - 0.0353 = 0.8336$.\n(c) $P(X \\ge 5 \\mid X \\ge 3) = \\frac{P(X \\ge 5)}{P(X \\ge 3)} = \\frac{1 - P(X \\le 4)}{1 - P(X \\le 2)} \\approx \\frac{1 - 0.5155}{1 - 0.1268} = \\frac{0.4845}{0.8732} \\approx 0.555$.`
      },
      {
        num: 3, marks: 6, topic: 'Unknown $n$ or $p$ in Binomial Distribution',
        prompt: `(a) [3m] For $X \\sim B(n, 0.2)$, find the least value of $n$ such that $P(X \\ge 1) > 0.99$.\n(b) [3m] For $Y \\sim B(10, p)$, given that $P(Y = 2) = P(Y = 3)$, find the exact value of $p$.`,
        solution: `(a) $1 - (0.8)^n > 0.99 \\implies (0.8)^n < 0.01 \\implies n > \\frac{\\ln 0.01}{\\ln 0.8} \\approx 20.64$, so least $n = 21$.\n(b) $\\binom{10}{2}p^2(1-p)^8 = \\binom{10}{3}p^3(1-p)^7 \\implies 45(1 - p) = 120p \\implies 165p = 45 \\implies p = \\frac{3}{11}$.`
      },
      {
        num: 4, marks: 6, topic: 'Mode of a Binomial Distribution',
        prompt: `A random variable $X$ follows $B(18, 0.35)$.\n(a) [3m] Find the mode of $X$, showing your algebraic working clearly.\n(b) [3m] Find $E(X)$, $\\text{Var}(X)$, and $P(|X - E(X)| < 2)$ to 3 s.f.`,
        solution: `(a) $\\frac{P(X = k)}{P(X = k - 1)} = \\frac{19 - k}{k} \\cdot \\frac{0.35}{0.65} = \\frac{7(19 - k)}{13k} > 1 \\implies 133 - 7k > 13k \\implies 20k < 133 \\implies k \\le 6$. Thus $P(X=k)$ increases up to $k = 6$ and decreases thereafter; mode is $6$.\n(b) $E(X) = 18(0.35) = 6.3$; $\\text{Var}(X) = 6.3(0.65) = 4.095$. $|X - 6.3| < 2 \\iff 4.3 < X < 8.3 \\iff X \\in \\{5, 6, 7, 8\\}$. $P(5 \\le X \\le 8) = P(X \\le 8) - P(X \\le 4) \\approx 0.8609 - 0.1886 = 0.672$.`
      },
      {
        num: 5, marks: 6, topic: 'Game Payoff & Fair Game Expectation',
        prompt: `A player pays $\\$c$ to draw 2 balls without replacement from a box containing 4 gold balls and 6 silver balls. The player wins $\\$10$ for each gold ball drawn.\n(a) [3m] Construct the probability distribution of the number of gold balls $G$ drawn, and find $E(G)$ and $\\text{Var}(G)$.\n(b) [3m] Find the entry fee $c$ that makes this game fair, and find the standard deviation of the player's net profit.`,
        solution: `(a) $P(G=0) = \\frac{\\binom{6}{2}}{\\binom{10}{2}} = \\frac{15}{45} = \\frac{1}{3}$; $P(G=1) = \\frac{4 \\times 6}{45} = \\frac{8}{15}$; $P(G=2) = \\frac{\\binom{4}{2}}{45} = \\frac{2}{15}$. $E(G) = \\frac{8}{15} + \\frac{4}{15} = \\frac{4}{5} = 0.8$. $E(G^2) = \\frac{8}{15} + \\frac{8}{15} = \\frac{16}{15}$. $\\text{Var}(G) = \\frac{16}{15} - \\frac{16}{25} = \\frac{32}{75}$.\n(b) Net profit $W = 10G - c$. Fair game: $E(W) = 10(0.8) - c = 0 \\implies c = \\$8$. $\\text{SD}(W) = 10\\sqrt{\\frac{32}{75}} = 10\\cdot\\frac{4\\sqrt{2}}{5\\sqrt{3}} = \\frac{8\\sqrt{6}}{3} \\approx \\$6.53$.`
      },
      {
        num: 6, marks: 5, topic: 'Two-Stage Binomial Problem (Batches of Items)',
        prompt: `A bakery packs 12 tarts per box. Each tart independently has probability $0.1$ of being cracked. A box is rejected if it contains at least 2 cracked tarts.\n(a) [2m] Find the probability $q$ that a single box is rejected (to 4 d.p.).\n(b) [3m] A quality inspector checks 20 independent boxes. Find the probability that at most 5 boxes are rejected, and find the expected number of accepted boxes.`,
        solution: `(a) $X \\sim B(12, 0.1)$. $q = P(X \\ge 2) = 1 - (0.9)^{12} - 12(0.1)(0.9)^{11} \\approx 1 - 0.28243 - 0.37657 = 0.3410$.\n(b) Let $R \\sim B(20, 0.3410)$ be rejected boxes. $P(R \\le 5) \\approx 0.273$ ($0.2727$). Expected accepted boxes $= 20(1 - 0.3410) = 13.18$.`
      },
      {
        num: 7, marks: 5, topic: 'Cumulative Distribution Function to PMF',
        prompt: `A discrete random variable $X$ takes values in $\\{1, 2, 3, 4\\}$ with cumulative distribution function $F(x) = P(X \\le x) = \\frac{x(x + 1)}{20}$.\n(a) [2m] Find the probability distribution of $X$.\n(b) [3m] Find $E(X)$ and $\\text{Var}(2X - 1)$.`,
        solution: `(a) $F(1) = 0.1, F(2) = 0.3, F(3) = 0.6, F(4) = 1.0$, giving $P(X = 1) = 0.1$, $P(X = 2) = 0.2$, $P(X = 3) = 0.3$, $P(X = 4) = 0.4$.\n(b) $E(X) = 1(0.1) + 2(0.2) + 3(0.3) + 4(0.4) = 3$. $E(X^2) = 1(0.1) + 4(0.2) + 9(0.3) + 16(0.4) = 10$, so $\\text{Var}(X) = 10 - 9 = 1$. Hence $\\text{Var}(2X - 1) = 4\\text{Var}(X) = 4$.`
      },
      {
        num: 8, marks: 5, topic: 'Finding Parameters from Mean & Variance',
        prompt: `A random variable $X$ follows $B(n, p)$ with mean $4.8$ and variance $2.88$.\n(a) [3m] Find the exact values of $n$ and $p$.\n(b) [2m] Find $P(X = 5)$ and $P(X \\ge 2)$ to 4 d.p.`,
        solution: `(a) $np = 4.8$ and $np(1 - p) = 2.88 \\implies 1 - p = \\frac{2.88}{4.8} = 0.6 \\implies p = 0.4$ and $n = \\frac{4.8}{0.4} = 12$.\n(b) $P(X = 5) = \\binom{12}{5}(0.4)^5(0.6)^7 \\approx 0.2270$. $P(X \\ge 2) = 1 - (0.6)^{12} - 12(0.4)(0.6)^{11} \\approx 0.9804$.`
      },
      {
        num: 9, marks: 6, topic: 'Independent Observations of a Discrete Random Variable',
        prompt: `A discrete random variable $Y$ takes values $0, 1, 2$ with probabilities $0.5, 0.3, 0.2$ respectively. Two independent observations $Y_1$ and $Y_2$ are drawn from the distribution of $Y$.\n(a) [3m] Find the exact probabilities $P(Y_1 + Y_2 = 2)$ and $P(Y_1 = Y_2)$.\n(b) [3m] Find $E(Y_1 - 2Y_2)$ and $\\text{Var}(Y_1 - 2Y_2)$.`,
        solution: `(a) $P(Y_1 + Y_2 = 2) = 0.5(0.2) + 0.3(0.3) + 0.2(0.5) = 0.29$. $P(Y_1 = Y_2) = 0.5^2 + 0.3^2 + 0.2^2 = 0.38$.\n(b) $E(Y) = 0.3 + 0.4 = 0.7$, $E(Y^2) = 0.3 + 0.8 = 1.1 \\implies \\text{Var}(Y) = 1.1 - 0.49 = 0.61$. Thus $E(Y_1 - 2Y_2) = 0.7 - 1.4 = -0.7$ and $\\text{Var}(Y_1 - 2Y_2) = \\text{Var}(Y_1) + 4\\text{Var}(Y_2) = 5(0.61) = 3.05$.`
      }
    ]
  },

  'h2-9758-6-2-drv-binomial-b': {
    moduleId: 'h2-9758-6-2-drv-binomial-b',
    baseModuleId: 'h2-9758-6-2-drv-binomial',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.2 Exam B',
    title: 'Discrete Random Variables & Binomial — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Solving for Unknowns in PMF via $E(X)$ and $\\text{Var}(X)$',
        prompt: `A discrete random variable $X$ takes values $-1, 0, 1, 2$ with probabilities $a, b, 0.3, c$ respectively. Given that $E(X) = 0.5$ and $E(X^2) = 1.5$.\n(a) [4m] Find the exact values of $a, b,$ and $c$.\n(b) [1m] Find $P(X^2 = 1)$.`,
        solution: `(a) Equations: $a + b + c = 0.7$; $-a + 0.3 + 2c = 0.5 \\implies 2c - a = 0.2$; $a + 0.3 + 4c = 1.5 \\implies a + 4c = 1.2$. Adding the last two gives $6c = 1.4 \\implies c = \\frac{7}{30}$, then $a = 2c - 0.2 = \\frac{4}{15}$, and $b = 0.7 - a - c = \\frac{1}{5}$.\n(b) $P(X^2 = 1) = P(X = -1) + P(X = 1) = \\frac{4}{15} + \\frac{3}{10} = \\frac{17}{30}$.`
      },
      {
        num: 2, marks: 6, topic: 'Distribution of $\\max(X_1, X_2)$ for Two Independent DRVs',
        prompt: `Two fair 4-sided dice numbered $1, 2, 3, 4$ are rolled independently. Let $M$ be the larger of the two numbers (or the common value if equal).\n(a) [3m] Find the probability distribution of $M$.\n(b) [3m] Compute exact values of $E(M)$ and $\\text{Var}(M)$.`,
        solution: `(a) $P(M = m) = \\frac{m^2 - (m-1)^2}{16} = \\frac{2m - 1}{16}$ for $m = 1, 2, 3, 4$, giving $\\frac{1}{16}, \\frac{3}{16}, \\frac{5}{16}, \\frac{7}{16}$.\n(b) $E(M) = \\frac{1(1) + 2(3) + 3(5) + 4(7)}{16} = \\frac{50}{16} = \\frac{25}{8}$. $E(M^2) = \\frac{1 + 12 + 45 + 112}{16} = \\frac{170}{16} = \\frac{85}{8}$. $\\text{Var}(M) = \\frac{85}{8} - \\frac{625}{64} = \\frac{55}{64}$.`
      },
      {
        num: 3, marks: 5, topic: 'Linear Combination & Difference of Independent Binomials',
        prompt: `Independent random variables $X \\sim B(10, 0.4)$ and $Y \\sim B(10, 0.4)$ represent the number of goals scored by two teams in 10 penalty kicks.\n(a) [2m] Explain why $X + Y \\sim B(20, 0.4)$ and find $P(X + Y = 8)$ to 4 d.p.\n(b) [3m] Find $E(X - Y)$, $\\text{Var}(X - Y)$, and explain why $X - Y$ does NOT follow a binomial distribution.`,
        solution: `(a) Both count independent Bernoulli($0.4$) trials, so $X + Y$ counts successes in $10 + 10 = 20$ independent trials $\\implies B(20, 0.4)$. $P(X + Y = 8) = \\binom{20}{8}(0.4)^8(0.6)^{12} \\approx 0.1797$.\n(b) $E(X - Y) = 4 - 4 = 0$; $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y) = 2.4 + 2.4 = 4.8$. $X - Y$ cannot be binomial because it takes negative values (from $-10$ to $10$).`
      },
      {
        num: 4, marks: 6, topic: 'Binomial with Random Parameter (Mixture)',
        prompt: `A box contains 3 fair coins and 1 biased coin with $P(\\text{Head}) = 0.8$. One coin is picked at random and tossed $n = 6$ times. Let $H$ be the number of heads.\n(a) [3m] Find $P(H = 6)$ to 4 d.p.\n(b) [3m] Given that all 6 tosses are heads, find the probability that the biased coin was chosen.`,
        solution: `(a) $P(H = 6) = \\frac{3}{4}(0.5)^6 + \\frac{1}{4}(0.8)^6 = 0.75(0.015625) + 0.25(0.262144) = 0.01171875 + 0.065536 = 0.0773$.\n(b) $P(\\text{Biased} \\mid H = 6) = \\frac{0.065536}{0.07725475} \\approx 0.848$.`
      },
      {
        num: 5, marks: 6, topic: 'Binomial Identity & Expectation of $1/(X + 1)$',
        prompt: `Let $X \\sim B(n, p)$ with $0 < p < 1$.\n(a) [4m] Prove that\n$$E\\!\\left(\\frac{1}{X + 1}\\right) = \\frac{1 - (1 - p)^{n + 1}}{(n + 1)p}.$$\n(b) [2m] Verify this formula directly for $n = 2, p = 0.5$ and compare $E\\!\\left(\\frac{1}{X + 1}\\right)$ with $\\frac{1}{E(X) + 1}$.`,
        solution: `(a) $E\\!\\left(\\frac{1}{X+1}\\right) = \\sum_{k=0}^n \\frac{1}{k+1}\\binom{n}{k}p^k(1-p)^{n-k} = \\frac{1}{(n+1)p}\\sum_{k=0}^n \\binom{n+1}{k+1}p^{k+1}(1-p)^{(n+1)-(k+1)} = \\frac{1 - (1-p)^{n+1}}{(n+1)p}$.\n(b) For $n=2, p=0.5$: $X \\in \\{0,1,2\\}$ with probs $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{4}$. Direct: $1(\\frac{1}{4}) + \\frac{1}{2}(\\frac{1}{2}) + \\frac{1}{3}(\\frac{1}{4}) = \\frac{7}{12}$. Formula: $\\frac{1 - 1/8}{3(0.5)} = \\frac{7/8}{3/2} = \\frac{7}{12}$. Meanwhile $\\frac{1}{E(X)+1} = \\frac{1}{2} < \\frac{7}{12}$ (illustrating $E[g(X)] \\neq g(E[X])$).`
      },
      {
        num: 6, marks: 6, topic: 'Airline Overbooking Decision Analysis',
        prompt: `A regional flight has 18 seats. Each ticketed passenger independently shows up with probability $0.9$. The airline sells 20 tickets.\n(a) [3m] Find the probability that at least one passenger who shows up has to be bumped (denied boarding).\n(b) [3m] Each ticket yields $\\$150$ revenue, and each bumped passenger costs the airline $\\$600$ in compensation. Find the airline's expected net revenue from selling 20 tickets, and compare it with selling only 18 tickets.`,
        solution: `(a) Let $S \\sim B(20, 0.9)$ be show-ups. Bumping occurs if $S \\ge 19$: $P(S = 19) + P(S = 20) = 20(0.9)^{19}(0.1) + (0.9)^{20} \\approx 0.27017 + 0.12158 = 0.3917$.\n(b) Expected bumped passengers $= 1\\cdot P(S=19) + 2\\cdot P(S=20) \\approx 0.27017 + 2(0.12158) = 0.5133$. Expected net revenue $= 20(150) - 600(0.5133) \\approx 3000 - 308.0 = \\$2692$. Selling 18 tickets gives guaranteed $18(150) = \\$2700$, so selling 20 tickets actually lowers expected net revenue by $\\$8$!`
      },
      {
        num: 7, marks: 5, topic: 'Conditional Probability Given Fixed Sum of Independent Counts',
        prompt: `Two archers, Amy and Ben, each fire $4$ independent shots at a target. Each shot by either archer hits the bullseye with probability $0.6$. Let $A$ and $B$ be the numbers of bullseyes scored by Amy and Ben respectively.\n(a) [2m] State the distribution of $A + B$ and find $P(A + B = 5)$ to 4 d.p.\n(b) [3m] Given that they score a combined total of $5$ bullseyes, find the exact probability that Amy scored $3$ of them.`,
        solution: `(a) $A + B \\sim B(8, 0.6)$. $P(A + B = 5) = \\binom{8}{5}(0.6)^5(0.4)^3 \\approx 0.2787$.\n(b) $P(A = 3 \\mid A + B = 5) = \\frac{P(A = 3)P(B = 2)}{P(A + B = 5)} = \\frac{\\binom{4}{3}(0.6)^3(0.4) \\cdot \\binom{4}{2}(0.6)^2(0.4)^2}{\\binom{8}{5}(0.6)^5(0.4)^3} = \\frac{4 \\times 6}{56} = \\frac{3}{7}$.`
      },
      {
        num: 8, marks: 5, topic: 'Bimodal Condition for $B(n, p)$',
        prompt: `Let $X \\sim B(n, p)$ where $0 < p < 1$.\n(a) [2m] Show that $P(X = k) = P(X = k - 1)$ if and only if $k = (n + 1)p$.\n(b) [3m] When $n = 11$ and $p = \\frac{1}{3}$, deduce the two modes of $X$, and find the probability that $X$ takes one of its modal values (to 4 d.p.).`,
        solution: `(a) $\\frac{P(X = k)}{P(X = k - 1)} = \\frac{n - k + 1}{k}\\cdot\\frac{p}{1 - p} = 1 \\iff (n - k + 1)p = k(1 - p) \\iff k = (n + 1)p$.\n(b) $(11 + 1)\\!\\left(\\frac{1}{3}\\right) = 4$, so $P(X = 3) = P(X = 4)$ are the two modes. $P(X = 3 \\text{ or } 4) = 2\\binom{11}{3}\\!\\left(\\frac{1}{3}\\right)^3\\!\\left(\\frac{2}{3}\\right)^8 \\approx 0.4769$.`
      },
      {
        num: 9, marks: 6, topic: 'Distribution of $|X_1 - X_2|$ & Repeated Trials',
        prompt: `A fair 3-sided spinner numbered $1, 2, 3$ is spun twice independently, yielding outcomes $X_1$ and $X_2$. Let $D = |X_1 - X_2|$.\n(a) [3m] Construct the probability distribution of $D$ and find exact values of $E(D)$ and $\\text{Var}(D)$.\n(b) [3m] The experiment of spinning twice is repeated $10$ independent times. Find the probability that $D = 0$ occurs at least $4$ times (to 4 d.p.).`,
        solution: `(a) $P(D = 0) = \\frac{3}{9} = \\frac{1}{3}$, $P(D = 1) = \\frac{4}{9}$, $P(D = 2) = \\frac{2}{9}$. $E(D) = \\frac{4}{9} + \\frac{4}{9} = \\frac{8}{9}$. $E(D^2) = \\frac{4}{9} + \\frac{8}{9} = \\frac{4}{3}$, so $\\text{Var}(D) = \\frac{4}{3} - \\frac{64}{81} = \\frac{44}{81}$.\n(b) Let $N \\sim B(10, \\frac{1}{3})$ be the count of times $D = 0$. $P(N \\ge 4) = 1 - P(N \\le 3) \\approx 1 - 0.5593 = 0.4407$.`
      }
    ]
  },

  // =========================================================================
  // 8. 9758-6.3: Normal Distribution & Linear Combinations (NO Normal Approx to Binomial!)
  // =========================================================================
  'h2-9758-6-3-normal-a': {
    moduleId: 'h2-9758-6-3-normal-a',
    baseModuleId: 'h2-9758-6-3-normal',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.3 Exam A',
    title: 'Normal Distribution & Linear Combinations — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Standardisation & Inverse Normal',
        prompt: `The heights of adult plants follow $H \\sim N(42, 5^2)\\text{ cm}$.\n(a) [2m] Find $P(38 < H < 50)$ to 4 d.p.\n(b) [3m] Find the value of $h$ such that $P(H > h) = 0.15$, and find the interquartile range of $H$.`,
        solution: `(a) $P\\!\\left(\\frac{38 - 42}{5} < Z < \\frac{50 - 42}{5}\\right) = P(-0.8 < Z < 1.6) = \\Phi(1.6) - \\Phi(-0.8) \\approx 0.9452 - 0.2119 = 0.7333$.\n(b) $\\frac{h - 42}{5} = \\Phi^{-1}(0.85) \\approx 1.0364 \\implies h \\approx 47.18\\text{ cm}$. $\\text{IQR} = 2(0.6745)(5) \\approx 6.74\\text{ cm}$.`
      },
      {
        num: 2, marks: 6, topic: 'Finding Unknown $\\mu$ and $\\sigma$',
        prompt: `Battery lifetimes follow $T \\sim N(\\mu, \\sigma^2)$ hours. It is known that $20\\%$ of batteries last less than $18$ hours, and $10\\%$ last more than $30$ hours.\n(a) [4m] Find $\\mu$ and $\\sigma$ to 2 d.p.\n(b) [2m] Find the probability that a randomly selected battery lasts between $20$ and $25$ hours.`,
        solution: `(a) $\\frac{18 - \\mu}{\\sigma} = -0.8416$ and $\\frac{30 - \\mu}{\\sigma} = 1.2816$. Subtracting: $\\frac{12}{\\sigma} = 2.1232 \\implies \\sigma \\approx 5.65\\text{ h}$, $\\mu = 18 + 0.8416(5.6518) \\approx 22.76\\text{ h}$.\n(b) $P(20 < T < 25) = P(-0.488 < Z < 0.397) \\approx 0.654 - 0.313 = 0.341$.`
      },
      {
        num: 3, marks: 6, topic: 'Linear Combination of Independent Normals',
        prompt: `Independent normal variables $X \\sim N(50, 16)$ and $Y \\sim N(30, 9)$ represent the masses (in g) of two components.\n(a) [3m] Find $P(X + Y > 88)$ to 4 d.p.\n(b) [3m] Find $P(X > 2Y - 5)$ to 4 d.p.`,
        solution: `(a) $X + Y \\sim N(80, 16 + 9) = N(80, 25)$. $P(X + Y > 88) = P(Z > \\frac{88 - 80}{5}) = P(Z > 1.6) \\approx 0.0548$.\n(b) Let $D = X - 2Y \\sim N(50 - 60, 16 + 4(9)) = N(-10, 52)$. $P(D > -5) = P(Z > \\frac{-5 - (-10)}{\\sqrt{52}}) = P(Z > 0.6934) \\approx 0.2440$.`
      },
      {
        num: 4, marks: 6, topic: 'Distinguishing $nX$ vs $X_1 + \\dots + X_n$',
        prompt: `The mass of a standard apple follows $A \\sim N(150, 12^2)\\text{ g}$.\n(a) [3m] Four apples are chosen independently at random. Find the probability that their total mass exceeds $640\\text{ g}$.\n(b) [3m] Explain clearly why $P(A_1 + A_2 + A_3 + A_4 > 640)$ differs from $P(4A > 640)$, and compute $P(4A > 640)$ to illustrate.`,
        solution: `(a) $T = A_1 + A_2 + A_3 + A_4 \\sim N(600, 4(144)) = N(600, 576)$, $\\text{SD} = 24$. $P(T > 640) = P(Z > \\frac{40}{24}) = P(Z > 1.667) \\approx 0.0478$.\n(b) $4A$ scales ONE random apple by 4 (perfectly correlated copies), giving $\\text{Var}(4A) = 16\\text{Var}(A) = 2304$ ($\\text{SD} = 48$, twice as large as independent sum $T$ where random fluctuations partially cancel). $P(4A > 640) = P(A > 160) = P(Z > \\frac{10}{12}) = P(Z > 0.833) \\approx 0.2023$.`
      },
      {
        num: 5, marks: 5, topic: 'Conditional Probability & Normal + Binomial Combination',
        prompt: `The diameter $D$ of ball bearings follows $N(10.0, 0.2^2)\\text{ mm}$. A bearing is acceptable if $9.7 \\le D \\le 10.3$.\n(a) [2m] Find the probability $p$ that a randomly chosen bearing is acceptable.\n(b) [3m] Ten independent bearings are inspected. Find the probability (to 4 d.p.) that at least 8 of them are acceptable.`,
        solution: `(a) $p = P(-1.5 \\le Z \\le 1.5) = 2\\Phi(1.5) - 1 \\approx 2(0.93319) - 1 = 0.8664$.\n(b) Let $Y \\sim B(10, 0.86639)$ be acceptable bearings. $P(Y \\ge 8) = 1 - P(Y \\le 7) \\approx 0.8608$ ($0.8609$ using rounded $p = 0.8664$).`
      },
      {
        num: 6, marks: 5, topic: 'Symmetry & Truncated Conditional Normal',
        prompt: `Scores on a standardised test follow $X \\sim N(70, 10^2)$.\n(a) [2m] Find the value of $a$ such that $P(|X - 70| < a) = 0.90$.\n(b) [3m] Given that a student scored above $75$, find the probability that they scored above $85$.`,
        solution: `(a) $P(|Z| < a/10) = 0.90 \\implies \\Phi(a/10) = 0.95 \\implies a/10 \\approx 1.6449 \\implies a \\approx 16.45$.\n(b) $P(X > 85 \\mid X > 75) = \\frac{P(X > 85)}{P(X > 75)} = \\frac{P(Z > 1.5)}{P(Z > 0.5)} \\approx \\frac{0.06681}{0.30854} \\approx 0.2165$.`
      },
      {
        num: 7, marks: 5, topic: 'Symmetric Interval & Unknown $\\sigma$',
        prompt: `The masses of loaves of bread follow $M \\sim N(400, \\sigma^2)\\text{ g}$. It is known that $P(392 < M < 408) = 0.80$.\n(a) [3m] Find $\\sigma$ to 2 d.p.\n(b) [2m] Using your unrounded value of $\\sigma$, find $P(M > 410)$ to 4 d.p.`,
        solution: `(a) $P(|Z| < \\frac{8}{\\sigma}) = 0.80 \\implies \\Phi(\\frac{8}{\\sigma}) = 0.90 \\implies \\frac{8}{\\sigma} \\approx 1.2816 \\implies \\sigma \\approx 6.24\\text{ g}$ ($6.2424$).\n(b) $P(M > 410) = P(Z > \\frac{10}{6.2424}) = P(Z > 1.6019) \\approx 0.0546$.`
      },
      {
        num: 8, marks: 6, topic: 'Weighted Linear Combination & Cost Modelling',
        prompt: `The masses (in kg) of a randomly chosen mango and papaya are independent with $M \\sim N(0.45, 0.04^2)$ and $P \\sim N(1.20, 0.10^2)$. Mangoes sell at $\\$6/\\text{kg}$ and papayas at $\\$3/\\text{kg}$.\n(a) [3m] A customer buys $3$ mangoes and $2$ papayas. Find the mean and variance of the total cost $C$ (in dollars).\n(b) [3m] Find the probability that the total cost exceeds $\\$16.00$ (to 4 d.p.).`,
        solution: `(a) $C = 6(M_1 + M_2 + M_3) + 3(P_1 + P_2)$. $E(C) = 18(0.45) + 6(1.20) = \\$15.30$. $\\text{Var}(C) = 36(3)(0.0016) + 9(2)(0.01) = 0.1728 + 0.18 = 0.3528$.\n(b) $P(C > 16) = P\\!\\left(Z > \\frac{16 - 15.3}{\\sqrt{0.3528}}\\right) = P(Z > 1.1785) \\approx 0.1193$.`
      },
      {
        num: 9, marks: 6, topic: 'Difference & Multi-Day Average of Independent Normals',
        prompt: `The daily electricity usage (in kWh) of Household $A$ follows $A \\sim N(18, 2.5^2)$ and of Household $B$ follows $B \\sim N(16, 2^2)$, independently across households and days.\n(a) [3m] Find the probability that on a given day, Household $A$ uses at least $3\\text{ kWh}$ more than Household $B$ (to 4 d.p.).\n(b) [3m] Find the probability that over $5$ independent days, the mean daily usage of Household $A$ is less than $16.5\\text{ kWh}$ (to 4 d.p.).`,
        solution: `(a) $A - B \\sim N(2, 6.25 + 4) = N(2, 10.25)$. $P(A - B \\ge 3) = P(Z \\ge \\frac{1}{\\sqrt{10.25}}) = P(Z \\ge 0.3123) \\approx 0.3774$.\n(b) $\\bar{A}_5 \\sim N(18, 6.25/5) = N(18, 1.25)$. $P(\\bar{A}_5 < 16.5) = P(Z < \\frac{-1.5}{\\sqrt{1.25}}) = P(Z < -1.3416) \\approx 0.0899$.`
      }
    ]
  },

  'h2-9758-6-3-normal-b': {
    moduleId: 'h2-9758-6-3-normal-b',
    baseModuleId: 'h2-9758-6-3-normal',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.3 Exam B',
    title: 'Normal Distribution & Linear Combinations — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Mean-Variance Relation & Coefficient of Variation',
        prompt: `A machine fills bottles with volume $V \\sim N(\\mu, \\sigma^2)\\text{ ml}$, where $\\sigma = 0.04\\mu$.\n(a) [3m] Show that $P(V < 0.95\\mu)$ is independent of $\\mu$, and evaluate it to 4 d.p.\n(b) [2m] Find the value of $\\mu$ so that at most $2\\%$ of bottles contain less than $500\\text{ ml}$.`,
        solution: `(a) $P(V < 0.95\\mu) = P\\!\\left(Z < \\frac{0.95\\mu - \\mu}{0.04\\mu}\\right) = P(Z < -1.25) \\approx 0.1056$ (independent of $\\mu$).\n(b) $\\frac{500 - \\mu}{0.04\\mu} \\le -2.0537 \\implies 500 \\le \\mu(1 - 0.08215) = 0.91785\\mu \\implies \\mu \\ge 544.75\\text{ ml}$.`
      },
      {
        num: 2, marks: 5, topic: 'Packaging Clearance (Difference of Sum & Box)',
        prompt: `A shipping carton has internal length $L \\sim N(62, 0.8^2)\\text{ cm}$. Five books of thickness $B_i \\sim N(12, 0.3^2)\\text{ cm}$ (independent) are placed side by side inside the carton.\n(a) [3m] Find the probability that the 5 books do NOT fit inside the carton.\n(b) [2m] Find the probability that the remaining gap $L - \\sum_{i=1}^5 B_i$ is between $1\\text{ cm}$ and $3\\text{ cm}$.`,
        solution: `(a) Let $G = L - \\sum_{i=1}^5 B_i$. Mean $= 62 - 60 = 2$; $\\text{Var}(G) = 0.8^2 + 5(0.3^2) = 0.64 + 0.45 = 1.09$, $\\text{SD} = \\sqrt{1.09} \\approx 1.044$. Do not fit $\\iff G < 0$: $P(Z < \\frac{-2}{\\sqrt{1.09}}) = P(Z < -1.9157) \\approx 0.0277$.\n(b) $P(1 < G < 3) = P(-0.9578 < Z < 0.9578) \\approx 2(0.8309) - 1 = 0.6618$.`
      },
      {
        num: 3, marks: 6, topic: 'Comparing Two Independent Normal Samples',
        prompt: `The times (in minutes) taken by two runners $A$ and $B$ to finish a 10 km race are independent with $T_A \\sim N(48, 3^2)$ and $T_B \\sim N(50, 4^2)$.\n(a) [3m] Find the probability that $B$ beats $A$ in a single race.\n(b) [3m] Find the probability that in 3 independent races, the average time of $A$ is at least $1$ minute faster than the average time of $B$.`,
        solution: `(a) $T_B - T_A \\sim N(2, 16 + 9) = N(2, 25)$. $P(T_B < T_A) = P(Z < \\frac{0 - 2}{5}) = P(Z < -0.4) \\approx 0.3446$.\n(b) $\\bar{T}_B - \\bar{T}_A \\sim N(2, \\frac{25}{3})$. $P(\\bar{T}_B - \\bar{T}_A \\ge 1) = P(Z \\ge \\frac{1 - 2}{\\sqrt{25/3}}) = P(Z \\ge -0.3464) \\approx 0.6355$.`
      },
      {
        num: 4, marks: 6, topic: 'Non-Negativity Critique of Normal Model',
        prompt: `A commuter's waiting time $W$ (in minutes) is proposed to be modelled by $W \\sim N(4, 2.5^2)$.\n(a) [2m] Compute $P(W < 0)$ under this model and explain why a Normal distribution is flawed here.\n(b) [4m] If the total daily commute is $C = W_1 + W_2 + T$, where $W_1, W_2 \\sim N(4, 1^2)$ and train ride $T \\sim N(25, 2^2)$ are independent, find the latest departure time from home so the commuter arrives by 08:30 with probability at least $0.99$.`,
        solution: `(a) $P(W < 0) = P(Z < -1.6) \\approx 0.0548$ ($5.5\\%$). Waiting time cannot be negative, so assigning $5.5\\%$ probability to $W < 0$ makes the Normal model unrealistic.\n(b) $C \\sim N(33, 1 + 1 + 4) = N(33, 6)$. Need $c$ such that $P(C \\le c) = 0.99 \\implies c = 33 + 2.3263\\sqrt{6} \\approx 38.70\\text{ min}$. Depart by 07:51 (about 38.7 min before 08:30).`
      },
      {
        num: 5, marks: 6, topic: 'Normal Ratio / Percentage Difference',
        prompt: `Independent variables $X \\sim N(100, 10^2)$ and $Y \\sim N(80, 8^2)$ represent the selling prices (in dollars) of two stocks.\n(a) [3m] Find $P(X > 1.2 Y)$.\n(b) [3m] Find the probability that the two stock prices differ by less than $\\$15$.`,
        solution: `(a) $X - 1.2Y \\sim N(100 - 96, 100 + 1.44(64)) = N(4, 192.16)$. $P(X - 1.2Y > 0) = P(Z > \\frac{-4}{\\sqrt{192.16}}) = P(Z > -0.2886) \\approx 0.6135$.\n(b) $D = X - Y \\sim N(20, 164)$, $\\text{SD} = \\sqrt{164} \\approx 12.806$. $P(|D| < 15) = P(-15 < D < 15) = P(\\frac{-35}{12.806} < Z < \\frac{-5}{12.806}) = P(-2.733 < Z < -0.390) \\approx 0.3481 - 0.0031 = 0.3450$.`
      },
      {
        num: 6, marks: 6, topic: 'Finding Unknown Sample Size in Linear Combination',
        prompt: `Packets of sugar have masses $S \\sim N(500, 8^2)\\text{ g}$. A crate of mass $C \\sim N(1200, 25^2)\\text{ g}$ holds $n$ independent packets.\n(a) [2m] Express the mean and variance of the total mass $W = C + \\sum_{i=1}^n S_i$ in terms of $n$.\n(b) [4m] Find the largest integer $n$ such that the probability of the loaded crate exceeding $10\\,000\\text{ g}$ is less than $0.05$.`,
        solution: `(a) $E(W) = 1200 + 500n$; $\\text{Var}(W) = 625 + 64n$.\n(b) Need $\\frac{10000 - (1200 + 500n)}{\\sqrt{625 + 64n}} > 1.6449$. Test $n = 17$: $\\frac{8800 - 8500}{\\sqrt{625 + 1088}} = \\frac{300}{41.39} = 7.25 > 1.6449$ (valid). Test $n = 18$: $8800 - 9000 = -200 < 0$ (probability $> 0.5$). Thus largest $n = 17$.`
      },
      {
        num: 7, marks: 5, topic: 'Quality Grading & Conditional Normal Probability',
        prompt: `The diameter $X$ (in mm) of precision pins follows $N(20, 0.5^2)$. A pin is classified as Grade A if $|X - 20| \\le 0.4$, Grade B if $0.4 < |X - 20| \\le 0.8$, and rejected otherwise.\n(a) [2m] Find the probability that a randomly chosen pin is Grade B (to 4 d.p.).\n(b) [3m] Given that a pin is NOT rejected, find the probability that it is Grade A (to 4 d.p.).`,
        solution: `(a) $P(0.4 < |X - 20| \\le 0.8) = P(0.8 < |Z| \\le 1.6) = 2(\\Phi(1.6) - \\Phi(0.8)) \\approx 2(0.94520 - 0.78814) = 0.3141$.\n(b) $P(\\text{Grade A}) = 2\\Phi(0.8) - 1 \\approx 0.57629$; $P(\\text{not rejected}) = 2\\Phi(1.6) - 1 \\approx 0.89040$. Required probability $= \\frac{0.57629}{0.89040} \\approx 0.6472$.`
      },
      {
        num: 8, marks: 5, topic: 'Minimum of Independent Normal Variables',
        prompt: `The lifetimes (in thousands of hours) of identical LED bulbs follow $L \\sim N(12, 1.5^2)$ independently.\n(a) [3m] Three bulbs are installed in a fixture. Find the probability that the shortest-lived of the three bulbs lasts more than $11$ thousand hours (to 4 d.p.).\n(b) [2m] Explain why $\\min(L_1, L_2, L_3)$ does NOT follow a Normal distribution.`,
        solution: `(a) $\\min(L_1, L_2, L_3) > 11 \\iff$ all three exceed $11$. $P(L > 11) = P(Z > -\\frac{2}{3}) = \\Phi(\\frac{2}{3}) \\approx 0.74751$. By independence, $(0.74751)^3 \\approx 0.4177$.\n(b) The minimum is a non-linear function of $(L_1, L_2, L_3)$ and its distribution is left-skewed rather than symmetric; only linear combinations of independent Normals remain Normal.`
      },
      {
        num: 9, marks: 6, topic: 'Finding Unknown $\\mu$ in a Linear Combination',
        prompt: `The mass of a biscuit follows $B \\sim N(\\mu, 2^2)\\text{ g}$ and the mass of an empty tin follows $T \\sim N(150, 5^2)\\text{ g}$, all independent. A full tin contains $16$ biscuits.\n(a) [3m] Find $\\mu$ (to 2 d.p.) such that $95\\%$ of full tins have a total mass of at least $500\\text{ g}$.\n(b) [3m] Find the probability that two independently packed full tins differ in mass by more than $20\\text{ g}$ (to 4 d.p.).`,
        solution: `(a) $W = T + \\sum_{i=1}^{16} B_i \\sim N(150 + 16\\mu, 25 + 64) = N(150 + 16\\mu, 89)$. Setting $\\frac{500 - (150 + 16\\mu)}{\\sqrt{89}} = -1.6449 \\implies 16\\mu = 350 + 1.6449\\sqrt{89} \\approx 365.52 \\implies \\mu \\approx 22.84\\text{ g}$.\n(b) $W_1 - W_2 \\sim N(0, 178)$ (independent of $\\mu$). $P(|W_1 - W_2| > 20) = 2P(Z > \\frac{20}{\\sqrt{178}}) = 2P(Z > 1.4991) \\approx 0.1339$.`
      }
    ]
  },

  // =========================================================================
  // 9. 9758-6.4: Sampling, Unbiased Estimates & Central Limit Theorem
  // =========================================================================
  'h2-9758-6-4-sampling-a': {
    moduleId: 'h2-9758-6-4-sampling-a',
    baseModuleId: 'h2-9758-6-4-sampling',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.4 Exam A',
    title: 'Sampling, Unbiased Estimates & CLT — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Population vs Sample & Random Sampling Concepts',
        prompt: `A university with $20\\,000$ undergraduates wants to estimate the mean weekly study hours $\\mu$.\n(a) [2m] Explain clearly what is meant by a **random sample** of size $n = 80$ in this context.\n(b) [3m] A student proposes surveying the first $80$ students who enter the central library on a Sunday morning. Identify two sources of bias in this method and explain how they would distort the estimate of $\\mu$.`,
        solution: `(a) Every undergraduate has an equal probability of being selected, and selections are made independently (every subset of $80$ students is equally likely to be chosen).\n(b) 1. Selection/voluntary bias: students visiting the library on Sunday morning tend to study much more than average, systematically overestimating $\\mu$. 2. Undercoverage: students who study at home or in dorms have zero probability of selection.`
      },
      {
        num: 2, marks: 5, topic: 'Unbiased Estimates from Summary Statistics',
        prompt: `A random sample of $n = 25$ measurements of reaction time $x$ (in ms) gave $\\sum x = 6250$ and $\\sum x^2 = 1\\,568\\,500$.\n(a) [3m] Calculate the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$.\n(b) [2m] Explain why dividing $\\sum(x - \\bar{x})^2$ by $n - 1$ instead of $n$ is required for an unbiased estimate of $\\sigma^2$.`,
        solution: `(a) $\\bar{x} = \\frac{6250}{25} = 250\\text{ ms}$. $s^2 = \\frac{1}{24}\\left(1568500 - \\frac{6250^2}{25}\\right) = \\frac{1}{24}(1568500 - 1562500) = \\frac{6000}{24} = 250\\text{ ms}^2$.\n(b) Deviations $(x_i - \\bar{x})$ are measured from the sample mean $\\bar{x}$ (which minimises the sum of squares) rather than the true mean $\\mu$, so $\\frac{1}{n}\\sum(x_i - \\bar{x})^2$ systematically underestimates $\\sigma^2$ by a factor of $\\frac{n-1}{n}$. Dividing by $n - 1$ corrects this bias so $E(S^2) = \\sigma^2$.`
      },
      {
        num: 3, marks: 5, topic: 'Coded Data & Unbiased Estimates',
        prompt: `The masses $x$ (in grams) of a random sample of $40$ parcels are coded using $y = x - 500$, giving $\\sum y = 120$ and $\\sum y^2 = 2310$.\n(a) [3m] Find the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$ of $X$.\n(b) [2m] State the effect on $\\bar{x}$ and $s^2$ if every parcel mass were converted from grams to kilograms ($w = x / 1000$).`,
        solution: `(a) $\\bar{y} = \\frac{120}{40} = 3 \\implies \\bar{x} = 500 + 3 = 503\\text{ g}$. Variance is shift-invariant: $s_x^2 = s_y^2 = \\frac{1}{39}\\left(2310 - \\frac{120^2}{40}\\right) = \\frac{1950}{39} = 50\\text{ g}^2$.\n(b) $\\bar{w} = \\frac{\\bar{x}}{1000} = 0.503\\text{ kg}$; $s_w^2 = \\frac{s_x^2}{1000^2} = 5 \\times 10^{-5}\\text{ kg}^2$.`
      },
      {
        num: 4, marks: 6, topic: 'Exact Distribution of $\\bar{X}$ from Normal Population',
        prompt: `The lengths of metal rods follow $X \\sim N(80, 1.5^2)\\text{ cm}$.\n(a) [3m] A random sample of $n = 9$ rods is taken. State the exact distribution of $\\bar{X}$ and find $P(79.2 < \\bar{X} < 80.6)$.\n(b) [3m] Find the smallest sample size $n$ such that $P(|\\bar{X} - 80| < 0.5) > 0.95$.`,
        solution: `(a) $\\bar{X} \\sim N(80, 1.5^2/9) = N(80, 0.25)$ ($\\text{SD} = 0.5$). $P(79.2 < \\bar{X} < 80.6) = P(-1.6 < Z < 1.2) = \\Phi(1.2) - \\Phi(-1.6) \\approx 0.8849 - 0.0548 = 0.8301$.\n(b) $P\\!\\left(|Z| < \\frac{0.5}{1.5/\\sqrt{n}}\\right) = P\\!\\left(|Z| < \\frac{\\sqrt{n}}{3}\\right) > 0.95 \\implies \\frac{\\sqrt{n}}{3} > 1.960 \\implies \\sqrt{n} > 5.88 \\implies n > 34.57$, so smallest $n = 35$.`
      },
      {
        num: 5, marks: 6, topic: 'Central Limit Theorem (Non-Normal Population)',
        prompt: `The waiting time $T$ (in minutes) at a clinic has mean $\\mu = 14$ and standard deviation $\\sigma = 6$, with an unknown right-skewed distribution.\n(a) [3m] A random sample of $n = 64$ patients is observed. State the approximate distribution of the sample mean $\\bar{T}$, naming the theorem used, and find $P(\\bar{T} > 15.2)$.\n(b) [3m] Explain why we CANNOT use the same method to find $P(T > 15.2)$ for a single patient, and find the approximate probability that the total waiting time of the 64 patients is less than $840$ minutes.`,
        solution: `(a) By the Central Limit Theorem (since $n = 64$ is large), $\\bar{T} \\approx N(14, 6^2/64) = N(14, 0.5625)$ ($\\text{SD} = 0.75$). $P(\\bar{T} > 15.2) = P(Z > \\frac{1.2}{0.75}) = P(Z > 1.6) \\approx 0.0548$.\n(b) CLT applies only to sample means/sums of large $n$, not to a single observation $T$ whose distribution is skewed and unknown. For total $S = 64\\bar{T}$, $S < 840 \\iff \\bar{T} < 13.125$: $P(Z < \\frac{-0.875}{0.75}) = P(Z < -1.167) \\approx 0.1217$.`
      },
      {
        num: 6, marks: 6, topic: 'CLT Applied to Discrete Uniform / Die Rolls',
        prompt: `A fair 6-sided die is rolled $n = 50$ times independently. Each roll $X_i$ has $E(X_i) = 3.5$ and $\\text{Var}(X_i) = \\frac{35}{12}$.\n(a) [3m] Estimate the probability that the sample mean $\\bar{X}$ of the 50 rolls lies between $3.2$ and $3.8$, justifying the approximation used.\n(b) [3m] Estimate the value $c$ such that there is a $90\\%$ chance the sum of the 50 rolls is at most $c$.`,
        solution: `(a) $\\bar{X} \\approx N\\!\\left(3.5, \\frac{35}{600}\\right) = N(3.5, 0.05833)$, $\\text{SD} \\approx 0.2415$. $P(3.2 < \\bar{X} < 3.8) \\approx P(-1.242 < Z < 1.242) \\approx 2(0.8929) - 1 = 0.7858$.\n(b) Sum $S \\approx N(175, 50 \\cdot \\frac{35}{12}) = N(175, 145.833)$, $\\text{SD} \\approx 12.076$. $c \\approx 175 + 1.2816(12.076) \\approx 190.5$.`
      },
      {
        num: 7, marks: 5, topic: 'Sample Mean vs Single Observation Variability',
        prompt: `The volume of juice dispensed into a cup follows $V \\sim N(250, 8^2)\\text{ ml}$.\n(a) [2m] Find the probability that a single randomly chosen cup contains less than $246\\text{ ml}$ (to 4 d.p.).\n(b) [3m] A random sample of $16$ cups is taken. Find the probability that the sample mean volume is less than $246\\text{ ml}$ (to 4 d.p.), and explain why it is much smaller than in (a).`,
        solution: `(a) $P(V < 246) = P(Z < -0.5) \\approx 0.3085$.\n(b) $\\bar{V} \\sim N(250, 8^2/16) = N(250, 4)$ ($\\text{SD} = 2$). $P(\\bar{V} < 246) = P(Z < -2) \\approx 0.0228$. Averaging $16$ independent cups reduces the standard deviation by a factor of $\\sqrt{16} = 4$, concentrating $\\bar{V}$ much more tightly around $250\\text{ ml}$.`
      },
      {
        num: 8, marks: 6, topic: 'Unbiased Estimates from Frequency Data',
        prompt: `A random sample of $20$ households is surveyed on the number of pets $x$ owned, giving: $x = 0$ ($5$ households), $x = 1$ ($7$ households), $x = 2$ ($6$ households), and $x = 3$ ($2$ households).\n(a) [4m] Calculate $\\sum x$, $\\sum x^2$, and the unbiased estimates of the population mean and population variance.\n(b) [2m] Explain why a sample of $n = 20$ from this distribution is generally insufficient to assume $\\bar{X}$ is approximately Normal.`,
        solution: `(a) $\\sum x = 0(5) + 1(7) + 2(6) + 3(2) = 25 \\implies \\bar{x} = 1.25$. $\\sum x^2 = 0 + 7 + 24 + 18 = 49$. $s^2 = \\frac{1}{19}\\left(49 - \\frac{25^2}{20}\\right) = \\frac{17.75}{19} = \\frac{71}{76} \\approx 0.9342$.\n(b) The population distribution is discrete and skewed (not Normal), and $n = 20$ is not sufficiently large for the Central Limit Theorem to guarantee approximate normality of $\\bar{X}$.`
      },
      {
        num: 9, marks: 6, topic: 'Large-Sample Total & Load Capacity Design',
        prompt: `The mass $M$ (in kg) of a checked suitcase has mean $18.5\\text{ kg}$ and standard deviation $4.2\\text{ kg}$ (distribution unknown). A cargo container holds $49$ randomly selected suitcases.\n(a) [3m] Estimate the probability that the total mass of the $49$ suitcases exceeds $950\\text{ kg}$ (to 4 d.p.), naming the theorem used.\n(b) [3m] Find the minimum load capacity $W$ (to the nearest kg) so that the probability of $49$ suitcases exceeding $W$ is at most $0.01$.`,
        solution: `(a) By the Central Limit Theorem ($n = 49$ large), $S = \\sum_{i=1}^{49} M_i \\approx N(49 \\times 18.5, 49 \\times 4.2^2) = N(906.5, 864.36)$, $\\text{SD} = 29.4$. $P(S > 950) \\approx P(Z > \\frac{43.5}{29.4}) = P(Z > 1.4796) \\approx 0.0695$.\n(b) $W = 906.5 + 2.3263(29.4) \\approx 974.89 \\implies 975\\text{ kg}$.`
      }
    ]
  },

  'h2-9758-6-4-sampling-b': {
    moduleId: 'h2-9758-6-4-sampling-b',
    baseModuleId: 'h2-9758-6-4-sampling',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.4 Exam B',
    title: 'Sampling, Unbiased Estimates & CLT — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Pooling Two Samples for Unbiased Estimates',
        prompt: `Sample 1 of size $n_1 = 20$ has $\\bar{x}_1 = 15$ and unbiased variance $s_1^2 = 10$. Sample 2 of size $n_2 = 30$ from the same population has $\\bar{x}_2 = 20$ and unbiased variance $s_2^2 = 15$.\n(a) [2m] Find $\\sum x$ and $\\sum x^2$ for each sample separately.\n(b) [3m] Combine both samples into one sample of size $50$, and compute the unbiased estimates of $\\mu$ and $\\sigma^2$ from the combined sample.`,
        solution: `(a) Sample 1: $\\sum x_1 = 300$, $\\sum x_1^2 = 19(10) + 20(15^2) = 190 + 4500 = 4690$. Sample 2: $\\sum x_2 = 600$, $\\sum x_2^2 = 29(15) + 30(20^2) = 435 + 12000 = 12435$.\n(b) Combined: $N = 50$, $\\sum x = 900 \\implies \\bar{x} = 18$. $\\sum x^2 = 17125$. $s^2 = \\frac{1}{49}\\left(17125 - \\frac{900^2}{50}\\right) = \\frac{17125 - 16200}{49} = \\frac{925}{49} \\approx 18.88$.`
      },
      {
        num: 2, marks: 5, topic: 'Removing an Outlier & Updating Unbiased Estimates',
        prompt: `A sample of $n = 16$ observations has mean $\\bar{x} = 25$ and unbiased variance $s^2 = 25$. It is later discovered that one observation $x = 40$ was recorded in error and must be deleted.\n(a) [2m] Find the new sample mean $\\bar{x}_{\\text{new}}$ of the remaining $15$ observations.\n(b) [3m] Find the new unbiased variance estimate $s^2_{\\text{new}}$ of the remaining $15$ observations.`,
        solution: `(a) Original $\\sum x = 16(25) = 400$. After removing $40$: $\\sum x_{\\text{new}} = 360$, so $\\bar{x}_{\\text{new}} = \\frac{360}{15} = 24$.\n(b) Original $\\sum x^2 = 15(25) + 16(25^2) = 375 + 10000 = 10375$. New $\\sum x_{\\text{new}}^2 = 10375 - 40^2 = 8775$. Thus $s^2_{\\text{new}} = \\frac{1}{14}\\left(8775 - 15(24^2)\\right) = \\frac{8775 - 8640}{14} = \\frac{135}{14} \\approx 9.64$.`
      },
      {
        num: 3, marks: 6, topic: 'Difference of Two Large-Sample Means (CLT)',
        prompt: `Call durations at Center A have mean $6.2\\text{ min}$ and standard deviation $2.4\\text{ min}$; at Center B they have mean $5.5\\text{ min}$ and standard deviation $2.0\\text{ min}$. Neither distribution is Normal. Independent random samples of $n_A = 64$ calls from A and $n_B = 100$ calls from B are taken.\n(a) [4m] Find the approximate probability that $\\bar{X}_A$ exceeds $\\bar{X}_B$ by more than $1.0$ minute.\n(b) [2m] Justify the approximation used in part (a), explaining clearly where the sample sizes and independence are used.`,
        solution: `(a) By CLT, $\\bar{X}_A \\approx N(6.2, \\frac{5.76}{64}) = N(6.2, 0.09)$ and $\\bar{X}_B \\approx N(5.5, \\frac{4}{100}) = N(5.5, 0.04)$. Since independent, $\\bar{X}_A - \\bar{X}_B \\approx N(0.7, 0.13)$, $\\text{SD} \\approx 0.3606$. $P(\\bar{X}_A - \\bar{X}_B > 1.0) = P(Z > \\frac{0.3}{0.3606}) = P(Z > 0.8321) \\approx 0.2027$.\n(b) Both $n_A = 64$ and $n_B = 100$ are large ($\\ge 30$), so CLT gives approximate normality of each sample mean; independence between samples ensures $\\text{Var}(\\bar{X}_A - \\bar{X}_B) = \\text{Var}(\\bar{X}_A) + \\text{Var}(\\bar{X}_B)$ and normality of their difference.`
      },
      {
        num: 4, marks: 6, topic: 'Unbiasedness Proof for Weighted Estimators',
        prompt: `Let $X_1, X_2, X_3$ be independent observations from a population with unknown mean $\\mu$ and variance $\\sigma^2$. Consider two estimators of $\\mu$:\n$$\\hat{\\mu}_1 = \\frac{X_1 + X_2 + X_3}{3}, \\qquad \\hat{\\mu}_2 = \\frac{1}{2}X_1 + \\frac{1}{4}X_2 + \\frac{1}{4}X_3.$$\n(a) [2m] Show that BOTH $\\hat{\\mu}_1$ and $\\hat{\\mu}_2$ are unbiased estimators of $\\mu$.\n(b) [4m] Compute $\\text{Var}(\\hat{\\mu}_1)$ and $\\text{Var}(\\hat{\\mu}_2)$ in terms of $\\sigma^2$, and explain which estimator is preferable and why.`,
        solution: `(a) $E(\\hat{\\mu}_1) = \\frac{3\\mu}{3} = \\mu$; $E(\\hat{\\mu}_2) = (\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{4})\\mu = \\mu$. Both are unbiased.\n(b) $\\text{Var}(\\hat{\\mu}_1) = \\frac{3\\sigma^2}{9} = \\frac{1}{3}\\sigma^2 \\approx 0.333\\sigma^2$. $\\text{Var}(\\hat{\\mu}_2) = (\\frac{1}{4} + \\frac{1}{16} + \\frac{1}{16})\\sigma^2 = \\frac{3}{8}\\sigma^2 = 0.375\\sigma^2$. $\\hat{\\mu}_1$ (equal weights / sample mean) is preferable because it has strictly smaller variance (higher precision / efficiency).`
      },
      {
        num: 5, marks: 6, topic: 'CLT for Non-Linear Decision Threshold (Elevator Load)',
        prompt: `Adult passenger weights at a mall have mean $68\\text{ kg}$ and standard deviation $12\\text{ kg}$ (non-Normal). A service lift has a maximum safe load of $2600\\text{ kg}$.\n(a) [3m] If $36$ random adults board the lift, estimate the probability that the lift is overloaded.\n(b) [3m] Find the maximum number of adults $n$ (assumed sufficiently large for a normal approximation to apply) that can board so that the overload probability does not exceed $0.01$.`,
        solution: `(a) $S = \\sum_{i=1}^{36} X_i \\approx N(36 \\times 68, 36 \\times 144) = N(2448, 5184)$, $\\text{SD} = 72$. $P(S > 2600) \\approx P(Z > \\frac{152}{72}) = P(Z > 2.111) \\approx 0.0174$.\n(b) Need $\\frac{2600 - 68n}{12\\sqrt{n}} \\ge 2.3263$. Test $n = 35$: $\\frac{2600 - 2380}{12\\sqrt{35}} = \\frac{220}{70.99} = 3.10 > 2.3263$ (safe). Test $n = 36$: $z = 2.111 < 2.3263$ (unsafe). Maximum $n = 35$.`
      },
      {
        num: 6, marks: 6, topic: 'Combining Sample Means & Repeated Sampling Probability',
        prompt: `A machine produces bolts whose lengths have $\\mu = 50\\text{ mm}$ and $\\sigma = 1.2\\text{ mm}$ (unknown distribution). Every hour, a quality engineer takes a random sample of $n = 36$ bolts and flags the machine if $|\\bar{X} - 50| > 0.35\\text{ mm}$.\n(a) [3m] Estimate the probability $p$ that the machine is flagged in a single hour when operating normally.\n(b) [3m] Over an 8-hour shift (8 independent samples), estimate the probability that the machine is flagged at least twice.`,
        solution: `(a) By CLT, $\\bar{X} \\approx N(50, 1.44/36) = N(50, 0.04)$ ($\\text{SD} = 0.2$). $p = P(|Z| > \\frac{0.35}{0.2}) = 2P(Z > 1.75) \\approx 2(0.04006) = 0.0801$.\n(b) Let $F \\sim B(8, 0.0801)$ be flags in 8 hours. $P(F \\ge 2) = 1 - (0.9199)^8 - 8(0.0801)(0.9199)^7 \\approx 1 - 0.5128 - 0.3572 = 0.1300$ ($0.1301$ using unrounded $p = 0.08012$).`
      },
      {
        num: 7, marks: 5, topic: 'Linear Coding with Scaling & Unbiased Variance',
        prompt: `A random sample of $n = 30$ temperatures $x$ (in $^\\circ\\text{C}$) is transformed via $u = 2x - 50$, yielding $\\sum u = 120$ and $\\sum(u - \\bar{u})^2 = 464$.\n(a) [3m] Find the unbiased estimates of the population mean and population variance of $X$.\n(b) [2m] Find the exact value of $\\sum x^2$ for the original sample.`,
        solution: `(a) $\\bar{u} = \\frac{120}{30} = 4 \\implies 2\\bar{x} - 50 = 4 \\implies \\bar{x} = 27^\\circ\\text{C}$. $s_u^2 = \\frac{464}{29} = 16$; since $u = 2x - 50$, $s_x^2 = \\frac{s_u^2}{4} = 4\\;(^\\circ\\text{C})^2$.\n(b) $\\sum(x - \\bar{x})^2 = 29(4) = 116$, so $\\sum x^2 = 116 + 30(27^2) = 116 + 21870 = 21\\,986$.`
      },
      {
        num: 8, marks: 5, topic: 'Sample Size for Precision of $\\bar{X}$',
        prompt: `The daily spending $X$ (in dollars) of shoppers has unknown mean $\\mu$ and known standard deviation $\\sigma = 15$ (non-Normal distribution). A researcher plans to take a large random sample of size $n$.\n(a) [3m] Find the smallest sample size $n$ such that $P(|\\bar{X} - \\mu| \\le 3) \\ge 0.98$.\n(b) [2m] Explain why this calculation does not require knowing the value of $\\mu$.`,
        solution: `(a) By CLT, $P\\!\\left(|Z| \\le \\frac{3}{15/\\sqrt{n}}\\right) = P\\!\\left(|Z| \\le \\frac{\\sqrt{n}}{5}\\right) \\ge 0.98 \\implies \\frac{\\sqrt{n}}{5} \\ge 2.3263 \\implies n \\ge (11.6317)^2 \\approx 135.30$, so smallest $n = 136$.\n(b) The deviation $\\bar{X} - \\mu$ has mean $0$ and approximate variance $\\sigma^2/n$ independently of $\\mu$, so $\\mu$ cancels upon standardisation.`
      },
      {
        num: 9, marks: 6, topic: 'Appending an Observation & Unbiased Variance Formula',
        prompt: `A random sample of $n = 10$ observations has sample mean $\\bar{x} = 20$ and unbiased variance estimate $s^2 = 10$. One additional observation $x_{11} = k$ is appended to the sample.\n(a) [3m] Show that the new unbiased variance estimate of the $11$ observations is $s^2_{\\text{new}} = 9 + \\frac{1}{11}(k - 20)^2$.\n(b) [3m] Deduce the value of $k$ that minimises $s^2_{\\text{new}}$, and find the exact values of $k$ for which $s^2_{\\text{new}} = 10$.`,
        solution: `(a) Original $\\sum_{i=1}^{10}(x_i - 20)^2 = 9(10) = 90$. Let $d = k - 20$; new mean is $20 + \\frac{d}{11}$. New sum of squares $= (90 + d^2) - 11\\left(\\frac{d}{11}\\right)^2 = 90 + \\frac{10}{11}d^2$. Dividing by $11 - 1 = 10$ gives $s^2_{\\text{new}} = 9 + \\frac{1}{11}(k - 20)^2$.\n(b) Minimised at $k = 20$ (minimum $s^2_{\\text{new}} = 9$). Setting $9 + \\frac{1}{11}(k - 20)^2 = 10 \\implies (k - 20)^2 = 11 \\implies k = 20 \\pm \\sqrt{11}$.`
      }
    ]
  },

  // =========================================================================
  // 10. 9758-6.5: Hypothesis Testing (z-Tests for Population Mean — NO Type I/II terms!)
  // =========================================================================
  'h2-9758-6-5-hyptest-a': {
    moduleId: 'h2-9758-6-5-hyptest-a',
    baseModuleId: 'h2-9758-6-5-hyptest',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.5 Exam A',
    title: 'Hypothesis Testing (z-Tests) — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'One-Tailed $z$-Test (Normal, Known $\\sigma$)',
        prompt: `A beverage manufacturer claims its cans contain a mean volume of $330\\text{ ml}$. Volumes are known to follow a Normal distribution with $\\sigma = 4.5\\text{ ml}$. A consumer watchdog suspects the cans are underfilled and tests a random sample of $n = 25$ cans, finding $\\bar{x} = 328.1\\text{ ml}$.\n(a) [4m] Carry out an appropriate hypothesis test at the $5\\%$ level of significance, stating hypotheses, $p$-value, and conclusion in context.\n(b) [1m] State whether your conclusion would change at the $1\\%$ significance level.`,
        solution: `(a) $H_0: \\mu = 330$, $H_1: \\mu < 330$ (1-tail, $\\alpha = 0.05$). Under $H_0$, $\\bar{X} \\sim N(330, 4.5^2/25) = N(330, 0.81)$. $z = \\frac{328.1 - 330}{0.9} = -2.111$. $p$-value $= P(Z < -2.111) \\approx 0.0174 < 0.05$. Reject $H_0$: sufficient evidence at $5\\%$ level that mean volume is less than $330\\text{ ml}$.\n(b) At $1\\%$ level, $p = 0.0174 > 0.01$, so we would NOT reject $H_0$; conclusion changes.`
      },
      {
        num: 2, marks: 6, topic: 'Two-Tailed $z$-Test (Large Sample, Unknown $\\sigma$)',
        prompt: `A courier service claims its mean delivery time is $45\\text{ minutes}$. A random sample of $n = 50$ deliveries yields $\\sum x = 2340$ and $\\sum x^2 = 112\\,450$.\n(a) [2m] Compute unbiased estimates of the population mean and variance.\n(b) [4m] Test at the $5\\%$ significance level whether the true mean delivery time differs from $45\\text{ minutes}$, justifying any approximation or theorem used.`,
        solution: `(a) $\\bar{x} = \\frac{2340}{50} = 46.8$; $s^2 = \\frac{1}{49}\\left(112450 - \\frac{2340^2}{50}\\right) = \\frac{2938}{49} \\approx 59.959$.\n(b) $H_0: \\mu = 45$, $H_1: \\mu \\neq 45$ (2-tail, $\\alpha = 0.05$). By CLT ($n = 50$ large), $\\bar{X} \\approx N(45, s^2/50)$ under $H_0$. $z = \\frac{46.8 - 45}{\\sqrt{59.959/50}} = \\frac{1.8}{1.0951} = 1.644$. $p$-value $= 2P(Z > 1.644) \\approx 0.100 > 0.05$. Do NOT reject $H_0$: insufficient evidence that mean delivery time differs from $45$ min.`
      },
      {
        num: 3, marks: 5, topic: 'Critical Region in Terms of $\\bar{x}$',
        prompt: `The breaking strength of cables follows $N(\\mu, 12^2)\\text{ kN}$. A supplier claims $\\mu = 200\\text{ kN}$. An engineer tests $H_0: \\mu = 200$ against $H_1: \\mu < 200$ at the $2\\%$ significance level using a random sample of $n = 36$ cables.\n(a) [3m] Find the critical region for the sample mean $\\bar{x}$.\n(b) [2m] If the sample gives $\\sum(x - 200) = -162$, state your conclusion without recalculating a $z$-statistic.`,
        solution: `(a) Under $H_0$, $\\bar{X} \\sim N(200, 12^2/36) = N(200, 4)$ ($\\text{SD} = 2$). Critical $z$ for lower $2\\%$: $z_{\\text{crit}} = -2.0537$. Reject $H_0$ if $\\bar{x} \\le 200 - 2.0537(2) = 195.89\\text{ kN}$.\n(b) $\\bar{x} = 200 + \\frac{-162}{36} = 195.5 \\le 195.89$, which lies inside the critical region $\\implies$ reject $H_0$.`
      },
      {
        num: 4, marks: 6, topic: 'Interpreting Significance Level & $p$-Value',
        prompt: `A researcher tests $H_0: \\mu = 100$ against $H_1: \\mu > 100$ at the $5\\%$ significance level and obtains a $p$-value of $0.032$.\n(a) [2m] Explain in plain language what the $5\\%$ significance level represents in this test.\n(b) [2m] Explain precisely what the $p$-value of $0.032$ means.\n(c) [2m] A colleague claims: "A $p$-value of $0.032$ means there is a $3.2\\%$ probability that $H_0$ is true." Explain why this statement is incorrect.`,
        solution: `(a) The $5\\%$ significance level is the probability of wrongly rejecting $H_0$ (concluding $\\mu > 100$) when in fact $H_0$ ($\\mu = 100$) is true.\n(b) Assuming $H_0: \\mu = 100$ is true, $0.032$ is the probability of observing a sample mean at least as large as the one actually obtained purely by random chance.\n(c) $H_0$ is either true or false (not a random event with a probability here); the $p$-value is $P(\\text{data this extreme} \\mid H_0 \\text{ true})$, NOT $P(H_0 \\text{ true} \\mid \\text{data})$.`
      },
      {
        num: 5, marks: 6, topic: 'Coded Data Hypothesis Test',
        prompt: `A factory claims its packets of coffee have mean mass $250\\text{ g}$. A random sample of $n = 60$ packets is weighed, and $y = x - 250$ gives $\\sum y = -90$ and $\\sum y^2 = 1650$.\n(a) [2m] Find unbiased estimates of the population mean and variance of packet masses.\n(b) [4m] Test at the $1\\%$ significance level whether the mean mass is less than $250\\text{ g}$.`,
        solution: `(a) $\\bar{y} = -1.5 \\implies \\bar{x} = 248.5\\text{ g}$. $s^2 = \\frac{1}{59}\\left(1650 - \\frac{(-90)^2}{60}\\right) = \\frac{1515}{59} \\approx 25.678\\text{ g}^2$.\n(b) $H_0: \\mu = 250$, $H_1: \\mu < 250$ (1-tail, $\\alpha = 0.01$). By CLT, $z = \\frac{248.5 - 250}{\\sqrt{25.678/60}} = \\frac{-1.5}{0.6542} = -2.293$. $p$-value $= P(Z < -2.293) \\approx 0.0109 > 0.01$ (or compare $-2.293 > -2.326$). Do NOT reject $H_0$ at the $1\\%$ level.`
      },
      {
        num: 6, marks: 6, topic: 'Finding Unknown Parameter $\\mu_0$ for Borderline Rejection',
        prompt: `The reaction time of a sensor is Normally distributed with $\\sigma = 8\\text{ ms}$. A random sample of $n = 16$ sensors gives $\\bar{x} = 115\\text{ ms}$.\n(a) [3m] For a two-tailed test of $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$ at the $5\\%$ significance level, find the range of values of $\\mu_0$ for which $H_0$ would NOT be rejected.\n(b) [3m] If instead a one-tailed test $H_1: \\mu < \\mu_0$ is conducted at the $5\\%$ level, find the set of values of $\\mu_0$ for which $H_0$ WOULD be rejected.`,
        solution: `(a) Standard error $= \\frac{8}{\\sqrt{16}} = 2$. Do not reject $H_0 \\iff \\left|\\frac{115 - \\mu_0}{2}\\right| < 1.960 \\iff |115 - \\mu_0| < 3.92 \\implies 111.08 < \\mu_0 < 118.92$.\n(b) Reject $H_0$ ($H_1: \\mu < \\mu_0$) $\\iff \\frac{115 - \\mu_0}{2} \\le -1.6449 \\iff 115 - \\mu_0 \\le -3.29 \\implies \\mu_0 \\ge 118.29$.`
      },
      {
        num: 7, marks: 5, topic: 'Upper-Tailed $z$-Test & Normality Assumption',
        prompt: `The drying time of a paint is Normally distributed with standard deviation $6\\text{ minutes}$. A manufacturer claims the mean drying time is $40\\text{ minutes}$. A contractor suspects it takes longer and tests a random sample of $n = 16$ patches, finding $\\bar{x} = 43.0\\text{ minutes}$.\n(a) [4m] Carry out an appropriate hypothesis test at the $5\\%$ significance level, stating hypotheses, $p$-value, and conclusion in context.\n(b) [1m] State why the Normal distribution assumption for drying times is necessary in part (a).`,
        solution: `(a) $H_0: \\mu = 40$, $H_1: \\mu > 40$ ($\\alpha = 0.05$). Under $H_0$, $\\bar{X} \\sim N(40, 36/16) = N(40, 2.25)$. $z = \\frac{43.0 - 40}{1.5} = 2.00$; $p$-value $= P(Z > 2.00) \\approx 0.0228 < 0.05$. Reject $H_0$: sufficient evidence at $5\\%$ level that mean drying time exceeds $40$ minutes.\n(b) Since $n = 16$ is small, the Central Limit Theorem does not apply, so population normality is needed for $\\bar{X}$ to be Normal.`
      },
      {
        num: 8, marks: 5, topic: 'Two-Tailed Critical Region in Terms of $\\bar{x}$',
        prompt: `The mass of packets of tea follows $N(\\mu, 5^2)\\text{ g}$. A quality controller tests $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ at the $1\\%$ significance level using a random sample of $n = 25$ packets.\n(a) [3m] Find the critical region for the sample mean $\\bar{x}$ (to 2 d.p.).\n(b) [2m] State the conclusion if a sample of $25$ packets has total mass $2570\\text{ g}$.`,
        solution: `(a) $\\text{SE} = \\frac{5}{5} = 1$; two-tailed $1\\%$ critical values $z = \\pm 2.5758$. Reject $H_0$ if $\\bar{x} \\le 97.42$ or $\\bar{x} \\ge 102.58$.\n(b) $\\bar{x} = \\frac{2570}{25} = 102.8 > 102.58$, which lies in the critical region $\\implies$ reject $H_0$.`
      },
      {
        num: 9, marks: 6, topic: 'Large-Sample One-Tailed $z$-Test from Summary Statistics',
        prompt: `A school claims its students spend a mean of $2.5\\text{ hours}$ per day on homework. A random sample of $n = 80$ students gives $\\sum x = 184$ and $\\sum(x - \\bar{x})^2 = 63.2$.\n(a) [2m] Find unbiased estimates of the population mean and variance.\n(b) [4m] Test at the $5\\%$ significance level whether the mean homework time is less than $2.5\\text{ hours}$, justifying any approximation used.`,
        solution: `(a) $\\bar{x} = \\frac{184}{80} = 2.3\\text{ h}$; $s^2 = \\frac{63.2}{79} = 0.8\\text{ h}^2$.\n(b) $H_0: \\mu = 2.5$, $H_1: \\mu < 2.5$ ($\\alpha = 0.05$). By CLT ($n = 80$ large), $\\bar{X} \\approx N(2.5, 0.8/80) = N(2.5, 0.01)$ ($\\text{SE} = 0.1$). $z = \\frac{2.3 - 2.5}{0.1} = -2.00$; $p$-value $= P(Z < -2.00) \\approx 0.0228 < 0.05$. Reject $H_0$: sufficient evidence at $5\\%$ level that mean homework time is less than $2.5$ hours.`
      }
    ]
  },

  'h2-9758-6-5-hyptest-b': {
    moduleId: 'h2-9758-6-5-hyptest-b',
    baseModuleId: 'h2-9758-6-5-hyptest',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.5 Exam B',
    title: 'Hypothesis Testing (z-Tests) — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Unknown $\\sigma$ Bound for Rejection',
        prompt: `Battery life is Normally distributed with unknown standard deviation $\\sigma$. A random sample of $n = 25$ batteries gives $\\bar{x} = 48.2\\text{ hours}$. An engineer tests $H_0: \\mu = 50$ against $H_1: \\mu < 50$ at the $5\\%$ significance level.\n(a) [3m] Assuming $\\sigma$ were known, find the range of values of $\\sigma$ for which $H_0$ would be rejected.\n(b) [2m] Explain why a smaller $\\sigma$ makes it easier to reject $H_0$ for the same observed $\\bar{x}$.`,
        solution: `(a) Reject $H_0 \\iff \\frac{48.2 - 50}{\\sigma / 5} \\le -1.6449 \\iff \\frac{-9}{\\sigma} \\le -1.6449 \\iff \\sigma \\le \\frac{9}{1.6449} \\approx 5.47\\text{ hours}$ (with $\\sigma > 0$).\n(b) Smaller $\\sigma$ means less random noise (smaller standard error $\\sigma/\\sqrt{n}$), so the same observed shortfall of $1.8$ hours represents more standard errors away from $\\mu_0$.`
      },
      {
        num: 2, marks: 6, topic: 'One-Tailed vs Two-Tailed Discrepancy',
        prompt: `A random sample of $n = 64$ observations from a population with $\\sigma = 10$ gives $\\bar{x} = 52.3$.\n(a) [3m] Test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ significance level, and also against $H_1: \\mu \\neq 50$ at the $5\\%$ level.\n(b) [3m] Explain why the two tests give different conclusions here, and state the rule governing when a one-tailed test is valid.`,
        solution: `(a) $z = \\frac{52.3 - 50}{10/8} = 1.84$. For 1-tail ($H_1: \\mu > 50$): $p = P(Z > 1.84) = 0.0329 < 0.05 \\implies$ reject $H_0$. For 2-tail ($H_1: \\mu \\neq 50$): $p = 2(0.0329) = 0.0658 > 0.05 \\implies$ do NOT reject $H_0$.\n(b) A two-tailed test splits the $5\\%$ rejection probability across both tails ($2.5\\%$ each, critical $|z| = 1.96$), requiring stronger evidence than a one-tailed test (critical $z = 1.645$). A one-tailed test must be chosen BEFORE seeing the data based on domain theory/claim direction, never after inspecting $\\bar{x}$.`
      },
      {
        num: 3, marks: 5, topic: 'Minimum Sample Size to Reject $H_0$',
        prompt: `A process has known $\\sigma = 6$. In a test of $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ at the $1\\%$ significance level, the sample mean is observed to be $\\bar{x} = 102.5$.\n(a) [3m] Find the least sample size $n$ for which this sample mean $\\bar{x} = 102.5$ would lead to rejecting $H_0$.\n(b) [2m] Explain why, when $n$ is large, we do not need to assume the underlying population is Normal.`,
        solution: `(a) Reject $H_0 \\iff \\frac{102.5 - 100}{6/\\sqrt{n}} \\ge 2.5758 \\iff \\sqrt{n} \\ge \\frac{6(2.5758)}{2.5} = 6.182 \\implies n \\ge 38.22$. Least integer $n = 39$.\n(b) By the Central Limit Theorem, for large $n$ ($n \\ge 30$), $\\bar{X}$ is approximately Normal regardless of the shape of the underlying population distribution.`
      },
      {
        num: 4, marks: 6, topic: 'Hypothesis Test on Paired Differences',
        prompt: `To test whether a new study app improves math test scores, $n = 40$ students take a test before and after using the app. Let $d = \\text{after} - \\text{before}$. The differences give $\\sum d = 140$ and $\\sum d^2 = 2490$.\n(a) [2m] Find unbiased estimates of the mean difference $\\mu_D$ and variance $\\sigma_D^2$.\n(b) [4m] Test at the $1\\%$ significance level whether the app increases mean scores, stating your conclusion clearly.`,
        solution: `(a) $\\bar{d} = \\frac{140}{40} = 3.5$; $s_d^2 = \\frac{1}{39}\\left(2490 - \\frac{140^2}{40}\\right) = \\frac{2000}{39} \\approx 51.282$.\n(b) $H_0: \\mu_D = 0$, $H_1: \\mu_D > 0$ (1-tail, $\\alpha = 0.01$). By CLT ($n = 40$ large), $z = \\frac{3.5 - 0}{\\sqrt{51.282/40}} = \\frac{3.5}{1.1323} = 3.091$. $p$-value $= P(Z > 3.091) \\approx 0.0010 < 0.01$. Reject $H_0$: strong evidence at $1\\%$ level that the app increases mean scores.`
      },
      {
        num: 5, marks: 6, topic: 'Finding $k$ in a Range of Significance Levels',
        prompt: `A random sample of $n = 36$ items from $N(\\mu, 9^2)$ has sample mean $\\bar{x} = 72.7$. A two-tailed test of $H_0: \\mu = 70$ vs $H_1: \\mu \\neq 70$ is performed at the $\\alpha\\%$ significance level.\n(a) [2m] Find the exact $p$-value of the test (to 4 d.p.).\n(b) [4m] State the set of values of $\\alpha$ for which $H_0$ is rejected, and explain what happens to the $p$-value if the same $\\bar{x} = 72.7$ had come from a sample of size $n = 144$ instead.`,
        solution: `(a) $z = \\frac{72.7 - 70}{9/6} = \\frac{2.7}{1.5} = 1.80$. $p$-value $= 2P(Z > 1.80) \\approx 2(0.03593) = 0.0719$.\n(b) Reject $H_0$ iff $\\alpha \\ge 7.19$ (i.e. significance level $\\ge 7.19\\%$). If $n = 144$ ($4\\times$ larger), standard error halves to $0.75$, so $z$ doubles to $3.60$ and $p$-value drops sharply to $2P(Z > 3.60) \\approx 0.00032$.`
      },
      {
        num: 6, marks: 6, topic: 'Critiquing a Flawed Test Procedure',
        prompt: `A factory manager wants to test whether the mean weight of widgets differs from $50\\text{ g}$. She weighs $n = 10$ widgets from a strongly right-skewed distribution (unknown $\\sigma$), computes $\\bar{x} = 52.1, s = 3.2$, calculates $z = \\frac{52.1 - 50}{3.2/\\sqrt{10}} = 2.075$, and rejects $H_0$ at the $5\\%$ level.\n(a) [3m] Identify TWO statistical flaws in the manager's procedure and explain why each invalidates her $z$-test.\n(b) [3m] Describe clearly what changes the manager must make so that a valid $z$-test can be conducted.`,
        solution: `(a) Flaw 1: Sample size $n = 10$ is too small for the Central Limit Theorem to apply to a strongly skewed population, so $\\bar{X}$ is NOT approximately Normal. Flaw 2: Population variance $\\sigma^2$ is unknown and estimated by $s^2$ from only $n = 10$ observations, making the normal $z$-approximation unreliable.\n(b) Collect a random sample of sufficiently large size (e.g. $n \\ge 30$ or larger given strong skewness) so that CLT justifies $\\bar{X} \\approx N(\\mu, \\sigma^2/n)$ and $s^2$ is a reliable estimate of $\\sigma^2$ for the large-sample $z$-test.`
      },
      {
        num: 7, marks: 5, topic: 'Rejection Threshold in Terms of Sample Total $\\sum x$',
        prompt: `The lifetime of a brand of tyre is Normally distributed with standard deviation $4000\\text{ km}$. The manufacturer claims $\\mu = 60\\,000\\text{ km}$. A consumer group tests $H_0: \\mu = 60\\,000$ against $H_1: \\mu < 60\\,000$ at the $2.5\\%$ significance level using $n = 16$ tyres.\n(a) [3m] Find the largest value of the sample total $\\sum x$ (to the nearest km) for which $H_0$ is rejected.\n(b) [2m] Explain why a two-tailed test at the $5\\%$ significance level would have the exact same lower rejection bound for $\\sum x$.`,
        solution: `(a) $\\text{SE} = \\frac{4000}{4} = 1000$; lower $2.5\\%$ critical $z = -1.95996$. Critical $\\bar{x} \\le 60000 - 1000(1.95996) \\approx 58040.04 \\implies \\sum x = 16\\bar{x} \\le 928\\,640.6$, so largest integer total is $928\\,640\\text{ km}$.\n(b) A two-tailed $5\\%$ test allocates $2.5\\%$ to each tail, giving the identical lower critical $z$-value of $-1.9600$.`
      },
      {
        num: 8, marks: 5, topic: 'Hypothesis Test on Combined Samples',
        prompt: `A machine fills jars with mean mass $500\\text{ g}$ and known $\\sigma = 6\\text{ g}$ (Normal). A first sample of $n_1 = 20$ jars has mean $498.0\\text{ g}$, and a second independent sample of $n_2 = 16$ jars has mean $497.1\\text{ g}$.\n(a) [2m] Find the overall sample mean $\\bar{x}$ of all $36$ jars combined.\n(b) [3m] Test at the $2\\%$ significance level whether the machine is underfilling ($H_1: \\mu < 500$).`,
        solution: `(a) $\\bar{x} = \\frac{20(498.0) + 16(497.1)}{36} = \\frac{17913.6}{36} = 497.6\\text{ g}$.\n(b) $H_0: \\mu = 500$, $H_1: \\mu < 500$ ($\\alpha = 0.02$). $\\text{SE} = \\frac{6}{\\sqrt{36}} = 1$. $z = \\frac{497.6 - 500}{1} = -2.40$; $p$-value $= P(Z < -2.40) \\approx 0.0082 < 0.02$. Reject $H_0$: sufficient evidence at $2\\%$ level that the machine is underfilling.`
      },
      {
        num: 9, marks: 6, topic: 'Unbiased Variance Bound $s^2$ for Rejection',
        prompt: `A random sample of $n = 64$ observations from a population yields $\\bar{x} = 82.4$. A two-tailed test of $H_0: \\mu = 80$ against $H_1: \\mu \\neq 80$ is carried out at the $5\\%$ significance level.\n(a) [4m] Find the range of values of the unbiased variance estimate $s^2$ for which $H_0$ is rejected (to 2 d.p.).\n(b) [2m] Given that $s^2 = 90$, find the $p$-value of the test to 4 d.p.`,
        solution: `(a) By CLT ($n = 64$ large), reject $H_0 \\iff \\frac{82.4 - 80}{s / 8} \\ge 1.95996 \\iff s \\le \\frac{19.2}{1.95996} \\approx 9.7961 \\implies 0 < s^2 \\le 95.96$.\n(b) $z = \\frac{2.4}{\\sqrt{90/64}} = \\frac{19.2}{\\sqrt{90}} \\approx 2.0239$; $p$-value $= 2P(Z > 2.0239) \\approx 0.0430$.`
      }
    ]
  },

  // =========================================================================
  // 11. 9758-6.6: Correlation & Linear Regression
  // =========================================================================
  'h2-9758-6-6-regression-a': {
    moduleId: 'h2-9758-6-6-regression-a',
    baseModuleId: 'h2-9758-6-6-regression',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.6 Exam A',
    title: 'Correlation & Linear Regression — Exam A (Standard & Applied)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'PMCC $r$ & Least-Squares Line from Summary Stats',
        prompt: `For $n = 10$ pairs of $(x, y)$ representing study hours ($x$) and exam score ($y$), summary statistics are:\n$$\\sum x = 50, \\quad \\sum y = 680, \\quad \\sum x^2 = 310, \\quad \\sum y^2 = 48\\,400, \\quad \\sum xy = 3700.$$\n(a) [3m] Calculate the product moment correlation coefficient $r$ to 4 d.p. and interpret its value in context.\n(b) [2m] Find the equation of the regression line of $y$ on $x$.`,
        solution: `(a) $S_{xx} = 310 - \\frac{50^2}{10} = 60$; $S_{yy} = 48400 - \\frac{680^2}{10} = 2160$; $S_{xy} = 3700 - \\frac{50(680)}{10} = 300$. $r = \\frac{300}{\\sqrt{60 \\times 2160}} = \\frac{300}{360} = \\frac{5}{6} \\approx 0.8333$. Strong positive linear correlation between study hours and exam score.\n(b) $b = \\frac{S_{xy}}{S_{xx}} = \\frac{300}{60} = 5$; $a = \\bar{y} - b\\bar{x} = 68 - 5(5) = 43$. Line: $y = 43 + 5x$.`
      },
      {
        num: 2, marks: 5, topic: 'Interpreting Slope, Intercept & Reliability of Predictions',
        prompt: `A regression line of monthly electricity bill $y$ (in dollars) on average daily air-con hours $x$ (observed for $2 \\le x \\le 10$) is $y = 42 + 11.5x$ with $r = 0.94$.\n(a) [2m] Interpret the gradient $11.5$ and the intercept $42$ in context.\n(b) [3m] Estimate $y$ when $x = 6$ and when $x = 20$. Comment on the reliability of each estimate.`,
        solution: `(a) Gradient $11.5$: each additional daily hour of air-con is associated with an estimated $\\$11.50$ increase in monthly bill. Intercept $42$: estimated baseline monthly bill is $\\$42$ when air-con is used $0$ hours/day (other appliances/fixed charges).\n(b) At $x = 6$: $\\hat{y} = 42 + 69 = \\$111$ (reliable: interpolation within $[2, 10]$ and strong $|r| = 0.94$). At $x = 20$: $\\hat{y} = \\$272$ (unreliable: severe extrapolation far outside $[2, 10]$; linear trend may not hold).`
      },
      {
        num: 3, marks: 6, topic: 'Linearisation of Exponential Model $y = a e^{bx}$',
        prompt: `Data $(t, P)$ for bacterial population $P$ at time $t$ is suspected to follow $P = a e^{bt}$. Taking natural logarithms gives a linear regression of $\\ln P$ on $t$: $\\ln P = 2.30 + 0.45t$ with $r = 0.996$.\n(a) [3m] Find the values of $a$ and $b$ (to 3 s.f.) and express $P$ in terms of $t$.\n(b) [3m] Estimate $P$ when $t = 4$ (assuming $t = 4$ is within the data range), and explain why comparing $|r|$ of $(t, \\ln P)$ against $(t, P)$ helps select the better model.`,
        solution: `(a) $\\ln a = 2.30 \\implies a = e^{2.30} \\approx 9.97$; $b = 0.45$. Thus $P = 9.97 e^{0.45t}$.\n(b) At $t = 4$: $P = e^{2.30 + 1.80} = e^{4.10} \\approx 60.3$. Comparing $|r|$ measures how closely the transformed points $(t, \\ln P)$ lie on a straight line compared to the raw points $(t, P)$; $|r|$ closer to $1$ indicates a better linear fit in that transformed space.`
      },
      {
        num: 4, marks: 6, topic: 'Properties of Least-Squares Line & Mean Point $(\\bar{x}, \\bar{y})$',
        prompt: `A dataset of $n = 8$ points has $\\bar{x} = 12$ and regression line of $y$ on $x$ given by $y = 4 + 2.5x$.\n(a) [2m] Find $\\bar{y}$ and explain the geometric property used.\n(b) [2m] If every $x$-value is doubled and every $y$-value is increased by $10$, state the exact effect on $r$ and find the new regression line of $y'$ on $x'$.\n(c) [2m] Explain why the regression line of $y$ on $x$ is chosen to minimise $\\sum(y_i - \\hat{y}_i)^2$ rather than horizontal residuals.`,
        solution: `(a) The regression line always passes through $(\\bar{x}, \\bar{y})$, so $\\bar{y} = 4 + 2.5(12) = 34$.\n(b) $r$ is invariant under positive linear scaling/shifting, so $r$ is unchanged. With $x' = 2x$ ($x = x'/2$) and $y' = y + 10$: $y' - 10 = 4 + 2.5(x'/2) \\implies y' = 14 + 1.25x'$.\n(c) We predict $y$ from a given $x$, so we minimise the sum of squared vertical prediction errors $(y_i - \\hat{y}_i)^2$ in the response variable $y$.`
      },
      {
        num: 5, marks: 6, topic: 'Scatter Diagram, Non-Linearity & Outliers',
        prompt: `(a) [3m] Give a concrete example of 5 points $(x, y)$ that have an exact deterministic relationship $y = x^2$ yet have $r = 0$, and explain what this shows about $r$.\n(b) [3m] A scatter diagram of $12$ data points shows a tight positive linear trend except for one extreme outlier far below the line at the largest $x$-value. State how removing this outlier will affect (i) $r$, and (ii) the gradient of the regression line of $y$ on $x$.`,
        solution: `(a) Points $(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)$: $\\bar{x} = 0$ and $\\sum xy = -8 - 1 + 0 + 1 + 8 = 0 \\implies r = 0$. This shows $r$ only measures LINEAR association; $r = 0$ does not mean no relationship exists.\n(b) (i) Removing the outlier brings the remaining points much closer to a straight line, so $r$ increases (closer to $1$). (ii) The low outlier at large $x$ was pulling the right end of the line downward, so removing it increases the gradient.`
      },
      {
        num: 6, marks: 6, topic: 'Linearisation of Power Model $y = a x^b$',
        prompt: `An engineer collects data on wind speed $v$ and turbine power $W$ and models it by $W = a v^b$.\n(a) [2m] Show how to transform $W = a v^b$ into a linear equation in $\\ln v$ and $\\ln W$.\n(b) [4m] Given that the regression line of $\\ln W$ on $\\ln v$ passes through $(2.0, 4.5)$ and $(3.0, 7.4)$, find the values of $a$ and $b$ (to 3 s.f.), and estimate $W$ when $v = 10$.`,
        solution: `(a) Taking $\\ln$ of both sides: $\\ln W = \\ln a + b\\ln v$, which is linear in $Y = \\ln W$ and $X = \\ln v$ with slope $b$ and intercept $\\ln a$.\n(b) Slope $b = \\frac{7.4 - 4.5}{3.0 - 2.0} = 2.90$. Intercept $\\ln a = 4.5 - 2.9(2.0) = -1.30 \\implies a = e^{-1.30} \\approx 0.273$. At $v = 10$: $W = 0.2725(10)^{2.90} \\approx 216$ (or $\\ln W = -1.30 + 2.90\\ln 10 \\approx 5.3775 \\implies W \\approx 216$).`
      },
      {
        num: 7, marks: 5, topic: 'Direct Regression from Bivariate Table',
        prompt: `The age $x$ (in years) and resale value $y$ (in thousands of dollars) of $5$ used cars are $(1, 24), (2, 20), (3, 17), (4, 15), (5, 14)$.\n(a) [3m] Calculate the product moment correlation coefficient $r$ to 4 d.p.\n(b) [2m] Find the regression line of $y$ on $x$ and estimate the resale value of a $2.5$-year-old car.`,
        solution: `(a) $\\sum x = 15, \\sum y = 90, \\sum x^2 = 55, \\sum y^2 = 1686, \\sum xy = 245$. $S_{xx} = 10, S_{yy} = 66, S_{xy} = -25 \\implies r = \\frac{-25}{\\sqrt{660}} \\approx -0.9731$.\n(b) $b = \\frac{-25}{10} = -2.5$, $a = 18 - (-2.5)(3) = 25.5 \\implies y = 25.5 - 2.5x$. At $x = 2.5$: $y = 19.25$ ($\\$19\\,250$).`
      },
      {
        num: 8, marks: 5, topic: 'Quadratic Linearisation $d = a + bv^2$',
        prompt: `Braking distance $d$ (in metres) and speed $v$ (in m/s) are modelled by $d = a + bv^2$. For $n = 6$ trials with $u = v^2$, $\\sum u = 1800$, $\\sum d = 150$, $\\sum u^2 = 740\\,000$, and $\\sum ud = 57\\,000$.\n(a) [3m] Find the least-squares regression line of $d$ on $u$, stating the estimated values of $a$ and $b$.\n(b) [2m] Estimate the braking distance at $v = 20\\text{ m/s}$, and explain why $a$ may not have a literal physical meaning at $v = 0$.`,
        solution: `(a) $\\bar{u} = 300, \\bar{d} = 25$. $S_{uu} = 740000 - 540000 = 200000$; $S_{ud} = 57000 - 45000 = 12000$. Thus $b = \\frac{12000}{200000} = 0.06$, $a = 25 - 0.06(300) = 7$, giving $d = 7 + 0.06v^2$.\n(b) At $v = 20$: $d = 7 + 0.06(400) = 31\\text{ m}$. A stationary car ($v = 0$) has $0$ braking distance, so $a = 7$ is an extrapolated intercept outside the tested speed range.`
      },
      {
        num: 9, marks: 6, topic: 'Residuals & Sum of Squared Residuals',
        prompt: `Consider the $4$ data points $(1, 3), (2, 5), (3, 6), (4, 10)$.\n(a) [3m] Find the equation of the least-squares regression line of $y$ on $x$.\n(b) [3m] Compute the residual $e_i = y_i - \\hat{y}_i$ for each point, verify that $\\sum e_i = 0$, and find $\\sum e_i^2$.`,
        solution: `(a) $\\bar{x} = 2.5, \\bar{y} = 6$, $S_{xx} = 30 - 25 = 5$, $S_{xy} = 71 - 60 = 11$. Slope $b = \\frac{11}{5} = 2.2$, intercept $a = 6 - 2.2(2.5) = 0.5$, giving $y = 0.5 + 2.2x$.\n(b) Fitted values $\\hat{y}$: $2.7, 4.9, 7.1, 9.3$. Residuals $e_i$: $+0.3, +0.1, -1.1, +0.7$. Sum $= 0.3 + 0.1 - 1.1 + 0.7 = 0$. Sum of squared residuals $\\sum e_i^2 = 0.09 + 0.01 + 1.21 + 0.49 = 1.80$.`
      }
    ]
  },

  'h2-9758-6-6-regression-b': {
    moduleId: 'h2-9758-6-6-regression-b',
    baseModuleId: 'h2-9758-6-6-regression',
    pillar: 'h2math',
    examType: 'topic',
    code: '9758-6.6 Exam B',
    title: 'Correlation & Linear Regression — Exam B (Non-Routine & Synthesis)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Regression of $y$ on $x$ vs Regression of $x$ on $y$',
        prompt: `For a bivariate dataset, the regression line of $y$ on $x$ is $y = 2 + 0.8x$, and the regression line of $x$ on $y$ is $x = 1 + 0.45y$.\n(a) [3m] Find the exact coordinates of $(\\bar{x}, \\bar{y})$.\n(b) [2m] Use the appropriate regression line to estimate $x$ when $y = 6$, and explain briefly why the regression line of $x$ on $y$ differs from the rearranged regression line of $y$ on $x$.`,
        solution: `(a) Both lines intersect at $(\\bar{x}, \\bar{y})$: substitute $y = 2 + 0.8x$ into $x = 1 + 0.45(2 + 0.8x) = 1.9 + 0.36x \\implies 0.64x = 1.9 \\implies \\bar{x} = \\frac{190}{64} = \\frac{95}{32} = 2.96875$; $\\bar{y} = 2 + 0.8(2.96875) = 4.375$.\n(b) Using the $x$-on-$y$ line: $x = 1 + 0.45(6) = 3.7$. The two lines differ because the $y$-on-$x$ line minimises vertical squared residuals $\\sum(y_i - \\hat{y}_i)^2$, whereas the $x$-on-$y$ line minimises horizontal squared residuals $\\sum(x_i - \\hat{x}_i)^2$ (they coincide only when $|r| = 1$).`
      },
      {
        num: 2, marks: 5, topic: 'When to Use $y$ on $x$ vs $x$ on $y$ for Prediction',
        prompt: `In an experiment, a chemist sets controlled temperatures $T$ ($20^\\circ\\text{C}, 30^\\circ\\text{C}, \\dots, 80^\\circ\\text{C}$) and measures the resulting yield $Y$ (random variable). The regression line of $Y$ on $T$ is $Y = 12 + 0.75T$ with $r = 0.96$.\n(a) [3m] Estimate the temperature $T$ needed to achieve a yield of $Y = 54$, and explain why we use the $Y$-on-$T$ line rather than fitting a $T$-on-$Y$ line here.\n(b) [2m] If instead BOTH $X$ and $Y$ were random variables (e.g. height and weight), explain why we should fit $X$ on $Y$ to predict $X$ from $Y$.`,
        solution: `(a) $54 = 12 + 0.75T \\implies T = \\frac{42}{0.75} = 56^\\circ\\text{C}$. Because $T$ is a controlled (non-random, independent) variable set by the chemist, only $Y$ has random error, so the $Y$-on-$T$ line is the only valid regression line (valid to invert when $|r|$ is close to $1$).\n(b) When both $X$ and $Y$ are random variables, minimising horizontal errors $\\sum(x_i - \\hat{x}_i)^2$ gives a different line ($X$ on $Y$) that is optimal for predicting $X$ given $Y$.`
      },
      {
        num: 3, marks: 6, topic: 'Choosing Between Competing Non-Linear Models',
        prompt: `An analyst fits three models to positive data $(x, y)$ where $y$ increases at a decreasing rate as $x$ increases:\n- Model 1: $y = a + bx$ ($r_1 = 0.941$)\n- Model 2: $y = a + b\\ln x$ ($r_2 = 0.994$)\n- Model 3: $y = a + b x^2$ ($r_3 = 0.882$)\n(a) [3m] Explain, both from the shape of the scatter diagram and from the $r$-values, why Model 2 is the most suitable.\n(b) [3m] Given Model 2 yields $y = 5.2 + 8.4\\ln x$, find the predicted value of $x$ when $y = 22$, and explain why Model 3 is structurally inconsistent with the scatter shape.`,
        solution: `(a) $y = a + b\\ln x$ ($b > 0$) is concave down (increases at a decreasing rate), matching the scatter shape, and has $|r_2| = 0.994$ closest to $1$.\n(b) $5.2 + 8.4\\ln x = 22 \\implies \\ln x = \\frac{16.8}{8.4} = 2 \\implies x = e^2 \\approx 7.39$. Model 3 ($a + bx^2$ with $b > 0$) is concave up (increases at an INCREASING rate), contradicting the observed curve.`
      },
      {
        num: 4, marks: 6, topic: 'Effect of Adding a Point on $(\\bar{x}, \\bar{y})$ and $r$',
        prompt: `A dataset of $n = 9$ points has $\\sum x = 45, \\sum y = 90, \\sum x^2 = 285, \\sum y^2 = 1044, \\sum xy = 522$.\n(a) [3m] Calculate $r$ and the regression line of $y$ on $x$ for these $9$ points.\n(b) [3m] A 10th point $(5, 10)$ is added to the dataset. Without recomputing from scratch, explain what happens to $(\\bar{x}, \\bar{y})$, $S_{xx}, S_{yy}, S_{xy}$, $r$, and the regression line.`,
        solution: `(a) $\\bar{x} = 5, \\bar{y} = 10$. $S_{xx} = 285 - 225 = 60$; $S_{yy} = 1044 - 900 = 144$; $S_{xy} = 522 - 450 = 72$. $r = \\frac{72}{\\sqrt{60 \\times 144}} = \\frac{72}{12\\sqrt{60}} = \\frac{6}{2\\sqrt{15}} = \\frac{3}{\\sqrt{15}} \\approx 0.7746$. Line: $b = \\frac{72}{60} = 1.2$, $a = 10 - 1.2(5) = 4 \\implies y = 4 + 1.2x$.\n(b) The 10th point $(5, 10)$ IS literally $(\\bar{x}, \\bar{y})$! Adding $(\\bar{x}, \\bar{y})$ adds $0$ to $(x - \\bar{x})$ and $(y - \\bar{y})$, so $\\bar{x}, \\bar{y}, S_{xx}, S_{yy}, S_{xy}, r$, and the regression line are ALL completely unchanged!`
      },
      {
        num: 5, marks: 6, topic: 'Reciprocal Transformation $y = \\frac{1}{ax + b}$',
        prompt: `A chemical reaction rate $y$ and concentration $x$ are believed to satisfy $y = \\frac{1}{ax + b}$.\n(a) [2m] State the linearised form and identify the variables to regress.\n(b) [4m] For $n = 6$ observations, let $u = \\frac{1}{y}$. Given $\\sum x = 18$, $\\sum u = 30$, $\\sum x^2 = 74$, and $\\sum xu = 120$, find $a$ and $b$, and predict $y$ when $x = 4$.`,
        solution: `(a) $\\frac{1}{y} = ax + b$, so regress $u = \\frac{1}{y}$ on $x$ (slope $a$, intercept $b$).\n(b) $\\bar{x} = 3, \\bar{u} = 5$. $S_{xx} = 74 - \\frac{18^2}{6} = 20$; $S_{xu} = 120 - \\frac{18(30)}{6} = 30$. Thus $a = \\frac{30}{20} = 1.5$, $b = 5 - 1.5(3) = 0.5$. Model: $y = \\frac{1}{1.5x + 0.5}$. At $x = 4$: $y = \\frac{1}{6.5} = \\frac{2}{13} \\approx 0.154$.`
      },
      {
        num: 6, marks: 6, topic: 'Correlation vs Causation & Confounding Variable Analysis',
        prompt: `Across 30 coastal towns, monthly ice-cream sales $x$ (in thousands of dollars) and monthly drowning incidents $y$ have $r = 0.87$, with regression line $y = 1.2 + 0.18x$.\n(a) [2m] Explain why this strong correlation does NOT imply that banning ice cream would reduce drownings, naming a plausible confounding variable.\n(b) [2m] Compute the coefficient of determination $r^2$ and state what percentage of variation in $y$ is linearly associated with $x$.\n(c) [2m] Explain what would happen to $r$ if ice-cream sales were converted from thousands of dollars to single dollars ($x' = 1000x$) and drownings were negated ($y' = -y$).`,
        solution: `(a) Correlation does not imply causation; a confounding variable such as **ambient temperature / summer season** drives both higher ice-cream consumption and more people swimming.\n(b) $r^2 = (0.87)^2 = 0.7569$, meaning $75.7\\%$ of the variation in $y$ is linearly associated with $x$.\n(c) Scaling $x$ by $+1000$ leaves $r$ unchanged, while negating $y$ flips the sign of $r$, so $r' = -0.87$.`
      },
      {
        num: 7, marks: 5, topic: 'Recovering a Missing Value via $(\\bar{x}, \\bar{y})$',
        prompt: `Five data points $(x, y)$ are $(2, 5), (4, 9), (6, k), (8, 16), (10, 21)$. The least-squares regression line of $y$ on $x$ passes through $(6, 12.8)$.\n(a) [2m] Find the exact value of $k$.\n(b) [3m] Find the equation of the regression line of $y$ on $x$ and the value of $r$ to 4 d.p.`,
        solution: `(a) Since $\\bar{x} = 6$, $(6, 12.8)$ is $(\\bar{x}, \\bar{y})$, so $\\sum y = 5(12.8) = 64 \\implies 51 + k = 64 \\implies k = 13$.\n(b) $S_{xx} = 220 - 180 = 40$, $S_{xy} = 462 - 384 = 78$, $S_{yy} = 972 - 819.2 = 152.8$. Line: $b = \\frac{78}{40} = 1.95$, $a = 12.8 - 1.95(6) = 1.1 \\implies y = 1.1 + 1.95x$. $r = \\frac{78}{\\sqrt{40 \\times 152.8}} \\approx 0.9977$.`
      },
      {
        num: 8, marks: 5, topic: 'Computing $r$ and the $x$-on-$y$ Line from Summary Statistics',
        prompt: `For two random variables $X$ and $Y$, the regression line of $y$ on $x$ is $y = 30 - 1.6x$ with $\\bar{x} = 10$. Summary statistics for the dataset give $S_{xx} = 25$, $S_{yy} = 100$, and $S_{xy} = -40$.\n(a) [2m] Find $\\bar{y}$, the product moment correlation coefficient $r$, and the gradient $b'$ of the regression line of $x$ on $y$.\n(b) [3m] Find the equation of the regression line of $x$ on $y$, and use it to estimate $x$ when $y = 18$.`,
        solution: `(a) $\\bar{y} = 30 - 1.6(10) = 14$. $r = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} = \\frac{-40}{\\sqrt{25 \\times 100}} = -0.8$. Gradient of $x$ on $y$: $b' = \\frac{S_{xy}}{S_{yy}} = \\frac{-40}{100} = -0.4$.\n(b) Line passes through $(10, 14)$: $x - 10 = -0.4(y - 14) \\implies x = 15.6 - 0.4y$. At $y = 18$: $x = 15.6 - 7.2 = 8.4$.`
      },
      {
        num: 9, marks: 6, topic: 'Quantitative Impact of Removing an Erroneous Outlier',
        prompt: `For $n = 6$ points $(x, y)$, $\\sum x = 24$, $\\sum y = 47$, $\\sum x^2 = 136$, $\\sum y^2 = 479$, and $\\sum xy = 179$. One point $(9, 2)$ is identified as a data-entry error and removed.\n(a) [2m] Calculate the correlation coefficient $r$ before removing $(9, 2)$ (to 4 d.p.).\n(b) [4m] Recompute $r$ (to 4 d.p.) and the regression line of $y$ on $x$ for the remaining $5$ points, and comment on the impact of the erroneous point.`,
        solution: `(a) Before removal: $S_{xx} = 136 - \\frac{24^2}{6} = 40$, $S_{yy} = 479 - \\frac{47^2}{6} = \\frac{665}{6} \\approx 110.833$, $S_{xy} = 179 - \\frac{24(47)}{6} = -9$. Thus $r = \\frac{-9}{\\sqrt{40 \\times 665/6}} \\approx -0.1352$.\n(b) After removing $(9, 2)$: $n = 5$, $\\sum x = 15$, $\\sum y = 45$, $\\sum x^2 = 55$, $\\sum y^2 = 475$, $\\sum xy = 161$. $S_{xx} = 10$, $S_{yy} = 70$, $S_{xy} = 26 \\implies r = \\frac{26}{\\sqrt{700}} \\approx 0.9827$, line $y = 1.2 + 2.6x$. The single outlier $(9, 2)$ completely masked a very strong positive linear trend, flipping $r$ from $+0.9827$ to $-0.1352$.`
      }
    ]
  }
};
