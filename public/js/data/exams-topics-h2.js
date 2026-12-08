// 22 Topic-Specific Mastery Exams for 2027 GCE A-Level H2 Mathematics (Syllabus 9758)
// 2 full papers (Exam A: Standard & Applied; Exam B: Non-Routine & Synthesis) for each of the 11 topics.
// Each paper: 6 questions (7–10 marks each), 50 marks total, 90 minutes.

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
        num: 1, marks: 7, topic: 'Rational Inequalities & Substitution',
        prompt: `(a) [4m] Without using a calculator, solve the inequality $\\frac{x^2 - 2x - 8}{x - 1} \\ge 0$.\n(b) [3m] Hence solve $\\frac{e^{2t} - 2e^t - 8}{e^t - 1} \\ge 0$.`,
        solution: `(a) Factorise numerator: $\\frac{(x - 4)(x + 2)}{x - 1} \\ge 0$. Critical values $x = -2, 1, 4$. Sign chart gives $-2 \\le x < 1$ or $x \\ge 4$.\n(b) Let $x = e^t > 0$. From (a), $0 < e^t < 1$ or $e^t \\ge 4$, so $t < 0$ or $t \\ge \\ln 4$.`
      },
      {
        num: 2, marks: 8, topic: 'Inverse Functions & Domain Restriction',
        prompt: `The function $f$ is defined by $f(x) = x^2 - 6x + 11$ for $x \\in \\mathbb{R},\\; x \\ge k$.\n(a) [2m] State the least value of $k$ such that $f^{-1}$ exists.\n(b) [3m] Using this value of $k$, find $f^{-1}(x)$ and state its domain.\n(c) [3m] Solve the equation $f(x) = f^{-1}(x)$ exactly.`,
        solution: `(a) $f(x) = (x - 3)^2 + 2$, turning point at $x = 3$, so least $k = 3$.\n(b) $y = (x - 3)^2 + 2 \\implies x = 3 + \\sqrt{y - 2}$ (since $x \\ge 3$). Thus $f^{-1}(x) = 3 + \\sqrt{x - 2}$ with domain $D_{f^{-1}} = R_f = [2, \\infty)$.\n(c) Since $f$ is strictly increasing on $[3, \\infty)$, $f(x) = f^{-1}(x) \\iff f(x) = x \\implies x^2 - 7x + 11 = 0 \\implies x = \\frac{7 + \\sqrt{5}}{2}$ (reject $\\frac{7 - \\sqrt{5}}{2} < 3$).`
      },
      {
        num: 3, marks: 8, topic: 'Composite Functions & Range',
        prompt: `Functions $f$ and $g$ are defined by $f(x) = \\frac{2x + 1}{x - 2}$ ($x \\in \\mathbb{R},\\; x > 2$) and $g(x) = \\ln(x - 1)$ ($x \\in \\mathbb{R},\\; x > 1$).\n(a) [3m] Find the range of $f$ and explain why the composite function $gf$ exists.\n(b) [2m] Find an expression for $gf(x)$ and state its exact range.\n(c) [3m] Explain why $fg$ does not exist.`,
        solution: `(a) $f(x) = 2 + \\frac{5}{x - 2}$. For $x > 2$, $\\frac{5}{x - 2} > 0$, so $R_f = (2, \\infty)$. Since $R_f = (2, \\infty) \\subseteq (1, \\infty) = D_g$, $gf$ exists.\n(b) $gf(x) = \\ln\\!\\left(\\frac{2x + 1}{x - 2} - 1\\right) = \\ln\\!\\left(\\frac{x + 3}{x - 2}\\right)$. As $f(x)$ covers $(2, \\infty)$, $f(x) - 1$ covers $(1, \\infty)$, so $R_{gf} = (\\ln 1, \\infty) = (0, \\infty)$.\n(c) $R_g = \\mathbb{R}$, which is NOT a subset of $D_f = (2, \\infty)$ (e.g., $g(2) = 0 \\notin D_f$), so $fg$ does not exist.`
      },
      {
        num: 4, marks: 9, topic: 'Rational Curve Sketching & Asymptotes',
        prompt: `The curve $C$ has equation $y = \\frac{x^2 - 2x + 5}{x - 1}$.\n(a) [4m] Express $y$ in the form $ax + b + \\frac{c}{x - 1}$ and state the equations of all asymptotes of $C$.\n(b) [3m] Find the exact coordinates of the stationary points of $C$ algebraically.\n(c) [2m] Deduce the range of values of $k$ for which $\\frac{x^2 - 2x + 5}{x - 1} = k$ has no real roots.`,
        solution: `(a) $y = \\frac{(x - 1)^2 + 4}{x - 1} = x - 1 + \\frac{4}{x - 1}$. Asymptotes: vertical $x = 1$, oblique $y = x - 1$.\n(b) $\\frac{dy}{dx} = 1 - \\frac{4}{(x - 1)^2} = 0 \\implies (x - 1)^2 = 4 \\implies x = 3$ or $x = -1$. Points: $(3, 4)$ (local min) and $(-1, -4)$ (local max).\n(c) No real roots when the horizontal line $y = k$ lies strictly between the local max and local min: $-4 < k < 4$.`
      },
      {
        num: 5, marks: 9, topic: 'Graph Transformations & Derived Graphs',
        prompt: `A curve $y = f(x)$ has a vertical asymptote $x = 2$, a horizontal asymptote $y = -1$, an $x$-intercept at $(4, 0)$, and a single local maximum at $(6, 2)$.\n(a) [4m] Describe a sequence of transformations that maps $y = f(x)$ onto $y = 3f(2x - 1) + 4$.\n(b) [5m] For the derived curve $y = \\frac{1}{f(x)}$, state the equations of all asymptotes, the coordinates of any axial intercepts that can be determined, and the coordinates and nature of its stationary point.`,
        solution: `(a) 1. Translate $1$ unit in the $+x$ direction ($f(x-1)$); 2. Scale parallel to the $x$-axis by factor $\\frac{1}{2}$ ($f(2x-1)$); 3. Scale parallel to the $y$-axis by factor $3$ ($3f(2x-1)$); 4. Translate $4$ units in the $+y$ direction ($3f(2x-1)+4$).\n(b) Vertical asymptote at $x = 4$ (where $f(x) = 0$); horizontal asymptote $y = -1$ (since $1/(-1) = -1$); curve approaches $(2, 0)$ (removable point/hole at $x = 2$ where $f \\to \\pm\\infty$); local minimum at $(6, \\frac{1}{2})$ (since $f(6) = 2 > 0$ is a local max).`
      },
      {
        num: 6, marks: 9, topic: 'Conics & Modulus Inequalities',
        prompt: `(a) [4m] Sketch the ellipse $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{4} = 1$, stating its centre and the coordinates of its four vertices.\n(b) [5m] Solve the inequality $|2x - 3| < x + 1$ algebraically, and state the set of integer solutions.`,
        solution: `(a) Centre $(2, -1)$, semi-major axis $a = 3$ (horizontal), semi-minor axis $b = 2$ (vertical). Vertices: $(-1, -1), (5, -1), (2, 1), (2, -3)$.\n(b) Requires $x + 1 > 0 \\implies x > -1$, and $-(x + 1) < 2x - 3 < x + 1$. Left: $-x - 1 < 2x - 3 \\implies 3x > 2 \\implies x > \\frac{2}{3}$. Right: $2x - 3 < x + 1 \\implies x < 4$. Combined: $\\frac{2}{3} < x < 4$. Integer solutions: $\\{1, 2, 3\\}$.`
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
        num: 1, marks: 7, topic: 'Decreasing Function & Off-Diagonal $f(x) = f^{-1}(x)$',
        prompt: `The function $f$ is defined by $f(x) = \\frac{3 - x}{x + 1}$ for $x \\in \\mathbb{R},\\; x > -1$.\n(a) [3m] Show that $f$ is self-inverse, i.e. $f^{-1}(x) = f(x)$ for all $x > -1$.\n(b) [4m] Explain why the equation $f(x) = f^{-1}(x)$ has infinitely many solutions here, and find the unique point where $y = f(x)$ intersects $y = x$.`,
        solution: `(a) Let $y = \\frac{3 - x}{x + 1}$. Then $xy + y = 3 - x \\implies x(y + 1) = 3 - y \\implies x = \\frac{3 - y}{y + 1}$. Since $f(x) = -1 + \\frac{4}{x+1}$, $R_f = (-1, \\infty) = D_f$, so $f^{-1}(x) = f(x)$.\n(b) Because $f$ is self-inverse, $f(x) = f^{-1}(x)$ is an identity satisfied by EVERY $x > -1$ (its graph is symmetric about $y = x$ and strictly decreasing). Intersecting with $y = x$: $x^2 + 2x - 3 = 0 \\implies (x + 3)(x - 1) = 0 \\implies x = 1$ (since $x > -1$), giving $(1, 1)$.`
      },
      {
        num: 2, marks: 8, topic: 'Piecewise Function, Composite & Inverse',
        prompt: `The function $f$ is defined on $[0, 4]$ by\n$$f(x) = \\begin{cases} x^2, & 0 \\le x \\le 2, \\\\ 8 - 2x, & 2 < x \\le 4. \\end{cases}$$\n(a) [3m] Explain why $f^{-1}$ does not exist on $[0, 4]$, and find $f(f(x))$ for $x \\in (2, 4]$.\n(b) [5m] Solve $f(f(x)) = 1$ for $x \\in [0, 4]$.`,
        solution: `(a) $f(0) = 0$ and $f(4) = 0$ (not one-to-one, fails horizontal line test). For $2 < x \\le 4$, $f(x) = 8 - 2x \\in [0, 4)$. If $3 \\le x \\le 4$, $f(x) \\in [0, 2]$, so $f(f(x)) = (8 - 2x)^2$. If $2 < x < 3$, $f(x) \\in (2, 4)$, so $f(f(x)) = 8 - 2(8 - 2x) = 4x - 8$.\n(b) Let $u = f(x)$. Then $f(u) = 1 \\implies u^2 = 1$ ($u \\in [0,2]$) giving $u = 1$, OR $8 - 2u = 1$ ($u \\in (2,4]$) giving $u = 3.5$. Now solve $f(x) = 1$: $x = 1$ or $8 - 2x = 1 \\implies x = 3.5$. Solve $f(x) = 3.5$: $x^2 = 3.5 \\implies x = \\sqrt{3.5}$ or $8 - 2x = 3.5 \\implies x = 2.25$. Solutions: $x \\in \\{1, \\sqrt{3.5}, 2.25, 3.5\\}$.`
      },
      {
        num: 3, marks: 8, topic: 'Parametric Curve & Cartesian Equivalence',
        prompt: `A curve $C$ is defined parametrically by $x = t + \\frac{1}{t}$ and $y = t - \\frac{1}{t}$ for $t > 0$.\n(a) [4m] Find the Cartesian equation of $C$ and state the exact region of the $(x, y)$-plane that $C$ occupies.\n(b) [4m] Sketch $C$, clearly indicating its vertex, symmetry, and asymptotes.`,
        solution: `(a) $x^2 - y^2 = \\left(t + \\frac{1}{t}\\right)^2 - \\left(t - \\frac{1}{t}\\right)^2 = 4$, so $\\frac{x^2}{4} - \\frac{y^2}{4} = 1$. Since $t > 0$, by AM-GM $x = t + \\frac{1}{t} \\ge 2$ while $y \\in \\mathbb{R}$, so $C$ is ONLY the right branch ($x \\ge 2$) of the rectangular hyperbola.\n(b) Vertex at $(2, 0)$, symmetric about the $x$-axis, oblique asymptotes $y = x$ and $y = -x$ as $x \\to +\\infty$.`
      },
      {
        num: 4, marks: 9, topic: 'Rational Curve with Parameter $a$',
        prompt: `Consider the curve $C_a$ with equation $y = \\frac{x^2 + ax + 4}{x}$, where $a \\in \\mathbb{R}$.\n(a) [3m] Show that the $x$-coordinates of the stationary points of $C_a$ are independent of $a$, and find their coordinates in terms of $a$.\n(b) [3m] Find the range of values of $a$ for which $C_a$ does not intersect the $x$-axis.\n(c) [3m] Sketch $y = |f(x)|$ when $a = -5$, labelling all axial intercepts, asymptotes, and turning points.`,
        solution: `(a) $y = x + a + \\frac{4}{x} \\implies \\frac{dy}{dx} = 1 - \\frac{4}{x^2} = 0 \\implies x = \\pm 2$ (independent of $a$). Stationary points: $(2, a + 4)$ (min) and $(-2, a - 4)$ (max).\n(b) No $x$-intercepts $\\iff x^2 + ax + 4 = 0$ has $\\Delta = a^2 - 16 < 0 \\iff -4 < a < 4$.\n(c) For $a = -5$: $y = \\frac{(x - 1)(x - 4)}{x}$ has $x$-intercepts $1, 4$, vertical asymptote $x = 0$, oblique asymptote $y = x - 5$, min $(2, -1)$, max $(-2, -9)$. Reflecting $y < 0$ upward gives $y = |f(x)|$ with sharp cusps at $(1, 0), (4, 0)$, local max at $(2, 1)$, local min at $(-2, 9)$, and asymptotes $x = 0$, $y = x - 5$ ($x \\to +\\infty$), $y = 5 - x$ ($x \\to -\\infty$).`
      },
      {
        num: 5, marks: 9, topic: 'Modulus & Rational Inequality Synthesis',
        prompt: `(a) [5m] Solve the inequality $\\frac{|x - 2|}{x + 1} \\le 2$ algebraically.\n(b) [4m] Hence deduce the solution set of $\\frac{|x^2 - 2|}{x^2 + 1} \\le 2$ and explain your reasoning clearly.`,
        solution: `(a) Case 1 ($x < -1$): LHS $\\le 0 < 2$, so ALL $x < -1$ satisfy the inequality. Case 2 ($x > -1$): multiply by $x + 1 > 0$ to get $|x - 2| \\le 2x + 2 \\iff -(2x + 2) \\le x - 2 \\le 2x + 2$. Left: $-2x - 2 \\le x - 2 \\implies 3x \\ge 0 \\implies x \\ge 0$. Right: $x - 2 \\le 2x + 2 \\implies x \\ge -4$. Combined: $x < -1$ or $x \\ge 0$.\n(b) Replace $x$ by $x^2$. Since $x^2 \\ge 0$ for all $x \\in \\mathbb{R}$, every real $x$ falls into the $x^2 \\ge 0$ branch, so the solution set is $x \\in \\mathbb{R}$.`
      },
      {
        num: 6, marks: 9, topic: 'Non-Commutative Transformations & Derived Graph $y = f(|x|)$',
        prompt: `The curve $y = g(x)$ is obtained from $y = \\ln x$ ($x > 0$) by translating $2$ units in the $-x$ direction, scaling parallel to the $x$-axis by factor $\\frac{1}{2}$, and then reflecting in the $y$-axis.\n(a) [4m] Find the equation of $y = g(x)$ and state its domain and asymptote.\n(b) [5m] Sketch $y = g(|x|)$, clearly labelling its domain, axial intercepts, and asymptotes, and explain why $g(|x|)$ is an even function.`,
        solution: `(a) Step 1: $\\ln(x + 2)$. Step 2: $\\ln(2x + 2)$. Step 3 (reflect in $y$-axis, $x \\mapsto -x$): $g(x) = \\ln(2 - 2x)$. Domain: $2 - 2x > 0 \\implies x < 1$. Vertical asymptote: $x = 1$.\n(b) $g(|x|) = \\ln(2 - 2|x|)$. Domain: $|x| < 1 \\implies -1 < x < 1$. Since $g(|-x|) = g(|x|)$, it is symmetric about the $y$-axis (even). $y$-intercept $(0, \\ln 2)$; $x$-intercepts when $2 - 2|x| = 1 \\implies (\\pm \\frac{1}{2}, 0)$; vertical asymptotes $x = -1$ and $x = 1$; sharp peak at $(0, \\ln 2)$.`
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
        num: 1, marks: 7, topic: 'Sum $S_n$ to General Term $u_n$',
        prompt: `The sum of the first $n$ terms of a series is given by $S_n = 3n^2 - 5n + 2$ for $n \\ge 1$.\n(a) [4m] Find $u_1$ and a simplified expression for $u_n$ for $n \\ge 2$.\n(b) [3m] Explain whether the sequence $\\{u_n\\}_{n \\ge 1}$ is an arithmetic progression.`,
        solution: `(a) $u_1 = S_1 = 3 - 5 + 2 = 0$. For $n \\ge 2$: $u_n = S_n - S_{n-1} = (3n^2 - 5n + 2) - (3(n-1)^2 - 5(n-1) + 2) = 6n - 8$.\n(b) At $n = 1$, $6(1) - 8 = -2 \\neq 0 = u_1$. Since $u_2 - u_1 = 4 - 0 = 4$ whereas $u_3 - u_2 = 10 - 4 = 6$, the full sequence from $n = 1$ is NOT an AP (though it is an AP from $n = 2$ onwards).`
      },
      {
        num: 2, marks: 8, topic: 'Arithmetic Progression Simultaneous Equations',
        prompt: `In an arithmetic progression, the 5th term is $19$ and the sum of the first 12 terms is $282$.\n(a) [4m] Find the first term $a$ and common difference $d$.\n(b) [4m] Find the least integer $n$ such that the sum of the first $n$ terms exceeds $2000$.`,
        solution: `(a) $a + 4d = 19$ and $6(2a + 11d) = 282 \\implies 2a + 11d = 47$. Subtracting $2(a + 4d) = 38$ gives $3d = 9 \\implies d = 3$, $a = 7$.\n(b) $S_n = \\frac{n}{2}(14 + 3(n-1)) = \\frac{n(3n + 11)}{2} > 2000 \\implies 3n^2 + 11n - 4000 > 0$. Positive root $n = \\frac{-11 + \\sqrt{121 + 48000}}{6} \\approx 34.73$, so least $n = 35$.`
      },
      {
        num: 3, marks: 8, topic: 'Geometric Progression & Infinite Convergence',
        prompt: `A geometric progression has first term $a$ and common ratio $r$. Given that $u_2 = 12$ and $S_\\infty = 54$.\n(a) [5m] Find the two possible values of $r$ and the corresponding values of $a$.\n(b) [3m] For the progression with the smaller value of $r$, find the exact sum of all odd-numbered terms $u_1 + u_3 + u_5 + \\dots$.`,
        solution: `(a) $ar = 12$ and $\\frac{a}{1 - r} = 54 \\implies 54r(1 - r) = 12 \\implies 9r^2 - 9r + 2 = 0 \\implies (3r - 1)(3r - 2) = 0$. Both satisfy $|r| < 1$: $r = \\frac{1}{3}, a = 36$ or $r = \\frac{2}{3}, a = 18$.\n(b) For $r = \\frac{1}{3}, a = 36$: odd terms form a GP with first term $36$ and common ratio $r^2 = \\frac{1}{9}$. Sum $= \\frac{36}{1 - 1/9} = \\frac{81}{2}$.`
      },
      {
        num: 4, marks: 9, topic: 'Mixed AP & GP Relationship',
        prompt: `Three distinct non-zero numbers $x, y, z$ form an arithmetic progression in that order, while $x, z, y$ form a geometric progression in that order.\n(a) [5m] Find the exact common ratio $r$ of the geometric progression.\n(b) [4m] Given that $x = 16$, find the sum of the first 10 terms of the geometric progression.`,
        solution: `(a) AP: $2y = x + z$. GP: $z = xr, y = xr^2$. Substituting: $2xr^2 = x + xr \\implies 2r^2 - r - 1 = 0$ (since $x \\neq 0$) $\\implies (2r + 1)(r - 1) = 0$. Since numbers are distinct, $r \\neq 1$, so $r = -\\frac{1}{2}$.\n(b) $S_{10} = \\frac{16(1 - (-1/2)^{10})}{1 - (-1/2)} = \\frac{32}{3}\\left(1 - \\frac{1}{1024}\\right) = \\frac{32}{3}\\cdot\\frac{1023}{1024} = \\frac{341}{32}$.`
      },
      {
        num: 5, marks: 9, topic: 'Sigma Notation & Linearity',
        prompt: `(a) [4m] Evaluate $\\sum_{r=1}^{20} \\left(4r - 3 + 2\\cdot 3^{r-1}\\right)$ in exact form.\n(b) [5m] Show that $\\sum_{r=n+1}^{2n} (2r - 1) = 3n^2$, and hence find $\\sum_{r=11}^{20} (2r - 1)$.`,
        solution: `(a) AP part: $\\sum_{r=1}^{20}(4r - 3) = \\frac{20}{2}(1 + 77) = 780$. GP part: $2\\cdot\\frac{3^{20} - 1}{3 - 1} = 3^{20} - 1$. Total $= 3^{20} + 779$.\n(b) $\\sum_{r=1}^{2n}(2r - 1) - \\sum_{r=1}^{n}(2r - 1) = (2n)^2 - n^2 = 3n^2$. Setting $n = 10$ gives $\\sum_{r=11}^{20}(2r - 1) = 3(10)^2 = 300$.`
      },
      {
        num: 6, marks: 9, topic: 'Financial Modelling (Compound Savings)',
        prompt: `At the start of each month, Maya deposits $\\$500$ into an investment account that pays $0.4\\%$ compound interest at the end of every month.\n(a) [5m] Show that at the end of $n$ months, the total value $V_n$ in the account is $125500(1.004^n - 1)$.\n(b) [4m] Find the minimum number of complete months needed for Maya's account balance to first exceed $\\$25\\,000$.`,
        solution: `(a) $V_n = 500(1.004^n + 1.004^{n-1} + \\dots + 1.004) = 500(1.004)\\frac{1.004^n - 1}{1.004 - 1} = \\frac{502}{0.004}(1.004^n - 1) = 125500(1.004^n - 1)$.\n(b) $125500(1.004^n - 1) > 25000 \\implies 1.004^n > 1 + \\frac{25000}{125500} = \\frac{301}{251} \\implies n > \\frac{\\ln(301/251)}{\\ln 1.004} \\approx 45.47$. Minimum complete months $= 46$.`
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
        num: 1, marks: 7, topic: 'Linear Recurrence & Limit Behaviour',
        prompt: `A sequence is defined by $u_1 = 2$ and $u_{n+1} = 0.6u_n + 8$ for $n \\ge 1$.\n(a) [3m] Assuming $u_n \\to L$ as $n \\to \\infty$, find the exact value of $L$.\n(b) [4m] Let $v_n = u_n - L$. Prove that $\\{v_n\\}$ is a geometric progression, and hence express $u_n$ explicitly in terms of $n$.`,
        solution: `(a) $L = 0.6L + 8 \\implies 0.4L = 8 \\implies L = 20$.\n(b) $v_{n+1} = u_{n+1} - 20 = 0.6u_n - 12 = 0.6(u_n - 20) = 0.6v_n$, so $\\{v_n\\}$ is a GP with $r = 0.6$ and $v_1 = 2 - 20 = -18$. Thus $v_n = -18(0.6)^{n-1}$ and $u_n = 20 - 18(0.6)^{n-1}$.`
      },
      {
        num: 2, marks: 8, topic: 'Method of Differences (Telescoping Sum)',
        prompt: `(a) [3m] Express $\\frac{2}{r(r + 2)}$ in partial fractions.\n(b) [5m] Hence find $\\sum_{r=1}^n \\frac{2}{r(r + 2)}$ in simplified form, and deduce the exact value of $\\sum_{r=1}^\\infty \\frac{2}{r(r + 2)}$.`,
        solution: `(a) $\\frac{2}{r(r + 2)} = \\frac{1}{r} - \\frac{1}{r + 2}$.\n(b) Telescoping: $(1 - \\frac{1}{3}) + (\\frac{1}{2} - \\frac{1}{4}) + (\\frac{1}{3} - \\frac{1}{5}) + \\dots + (\\frac{1}{n-1} - \\frac{1}{n+1}) + (\\frac{1}{n} - \\frac{1}{n+2}) = 1 + \\frac{1}{2} - \\frac{1}{n + 1} - \\frac{1}{n + 2} = \\frac{3}{2} - \\frac{2n + 3}{(n + 1)(n + 2)}$. As $n \\to \\infty$, sum $\\to \\frac{3}{2}$.`
      },
      {
        num: 3, marks: 8, topic: 'Logarithmic Transformation of GP to AP',
        prompt: `A sequence of positive numbers $\\{a_n\\}$ satisfies $a_n = 3\\cdot 2^{2n - 1}$.\n(a) [3m] Show that $\\ln a_1, \\ln a_2, \\ln a_3, \\dots$ forms an arithmetic progression and state its exact common difference.\n(b) [5m] Find the exact product $P_n = a_1 a_2 \\cdots a_n$ in the form $3^p 2^q$, where $p, q$ are expressions in $n$.`,
        solution: `(a) $\\ln a_n = \\ln 3 + (2n - 1)\\ln 2$. Thus $\\ln a_{n+1} - \\ln a_n = 2\\ln 2$ (constant), so it is an AP with common difference $2\\ln 2$.\n(b) $\\ln P_n = \\sum_{r=1}^n (\\ln 3 + (2r - 1)\\ln 2) = n\\ln 3 + n^2\\ln 2 = \\ln(3^n \\cdot 2^{n^2})$. Therefore $P_n = 3^n 2^{n^2}$.`
      },
      {
        num: 4, marks: 9, topic: 'Loan Amortisation & Final Payment',
        prompt: `Kai borrows $\\$120\\,000$ at $0.5\\%$ interest compounded monthly. At the end of each month (immediately after interest is added), he repays $\\$1000$.\n(a) [5m] Show that the balance owed after $n$ months is $B_n = 200\\,000 - 80\\,000(1.005)^n$.\n(b) [4m] Find how many full payments of $\\$1000$ Kai makes, and calculate the exact amount of his smaller final payment to the nearest cent.`,
        solution: `(a) $B_n = 120000(1.005)^n - 1000\\frac{1.005^n - 1}{0.005} = 120000(1.005)^n - 200000(1.005^n - 1) = 200000 - 80000(1.005)^n$.\n(b) Set $B_n \\le 0 \\implies 1.005^n \\ge 2.5 \\implies n \\ge \\frac{\\ln 2.5}{\\ln 1.005} \\approx 183.71$. So he makes $183$ full payments of $\\$1000$. Balance after 183 months: $B_{183} = 200000 - 80000(1.005)^{183} \\approx \\$708.13$. With one month's interest, final payment $= 708.13 \\times 1.005 \\approx \\$711.67$.`
      },
      {
        num: 5, marks: 9, topic: 'Nested Geometric Figures & Infinite Series',
        prompt: `Square $Q_1$ has side length $s_1 = 8\\text{ cm}$. Square $Q_{n+1}$ is formed by joining points that divide each side of $Q_n$ in the ratio $1 : 3$ cyclically.\n(a) [4m] Show that the side lengths $\\{s_n\\}$ form a GP with common ratio $r = \\frac{\\sqrt{10}}{4}$.\n(b) [5m] Find the exact total perimeter and exact total area of all squares $Q_1, Q_2, Q_3, \\dots$ combined.`,
        solution: `(a) Each corner forms a right triangle with legs $\\frac{1}{4}s_n$ and $\\frac{3}{4}s_n$. By Pythagoras, $s_{n+1} = \\sqrt{(\\frac{1}{4})^2 + (\\frac{3}{4})^2}\\,s_n = \\frac{\\sqrt{10}}{4}s_n$.\n(b) Perimeter GP: $P_1 = 32$, $r = \\frac{\\sqrt{10}}{4} < 1$, so $P_\\infty = \\frac{32}{1 - \\sqrt{10}/4} = \\frac{128}{4 - \\sqrt{10}} = \\frac{64(4 + \\sqrt{10})}{3}\\text{ cm}$. Area GP: $A_1 = 64$, ratio $r^2 = \\frac{10}{16} = \\frac{5}{8}$, so $A_\\infty = \\frac{64}{1 - 5/8} = \\frac{512}{3}\\text{ cm}^2$.`
      },
      {
        num: 6, marks: 9, topic: 'Non-Linear Recurrence & Convergence Analysis',
        prompt: `A sequence satisfies $u_1 = 1$ and $u_{n+1} = \\frac{4u_n + 3}{u_n + 2}$ for $n \\ge 1$.\n(a) [3m] Find the possible limit(s) $L$ if $\\{u_n\\}$ converges, and state which limit applies given $u_n > 0$ for all $n$.\n(b) [6m] Let $w_n = \\frac{u_n - 3}{u_n + 1}$. Prove that $\\{w_n\\}$ is a geometric progression, find $w_n$, and deduce that $u_n = \\frac{3 - (1/5)^{n-1}}{1 + (1/5)^{n-1}}$? Check the exact sign carefully!`,
        solution: `(a) $L = \\frac{4L + 3}{L + 2} \\implies L^2 - 2L - 3 = 0 \\implies (L - 3)(L + 1) = 0$. Since $u_n > 0$, $L = 3$.\n(b) $w_{n+1} = \\frac{\\frac{4u_n+3}{u_n+2} - 3}{\\frac{4u_n+3}{u_n+2} + 1} = \\frac{u_n - 3}{5u_n + 5} = \\frac{1}{5}w_n$. With $w_1 = \\frac{1 - 3}{1 + 1} = -1$, we have $w_n = -(1/5)^{n-1}$. Solving $\\frac{u_n - 3}{u_n + 1} = -(1/5)^{n-1}$ gives $u_n = \\frac{3 - (1/5)^{n-1}}{1 + (1/5)^{n-1}}$, which is exact and converges to $3$!`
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
        num: 1, marks: 7, topic: 'Ratio Theorem & Triangle Area',
        prompt: `Relative to origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a} = (2, -1, 2)^\\top$ and $\\mathbf{b} = (1, 2, -2)^\\top$.\n(a) [3m] Point $P$ divides $AB$ internally in the ratio $1 : 2$. Find $\\overrightarrow{OP}$.\n(b) [4m] Find the exact area of $\\triangle OAB$ and the exact length of projection of $\\mathbf{a}$ onto $\\mathbf{b}$.`,
        solution: `(a) $\\overrightarrow{OP} = \\frac{2\\mathbf{a} + \\mathbf{b}}{3} = \\frac{1}{3}(5, 0, 2)^\\top$.\n(b) $\\mathbf{a} \\times \\mathbf{b} = (-2, 6, 5)^\\top$, so Area $= \\frac{1}{2}\\sqrt{4 + 36 + 25} = \\frac{\\sqrt{65}}{2}$. Length of projection $= \\frac{|\\mathbf{a}\\cdot\\mathbf{b}|}{|\\mathbf{b}|} = \\frac{|2 - 2 - 4|}{3} = \\frac{4}{3}$.`
      },
      {
        num: 2, marks: 8, topic: 'Foot of Perpendicular & Reflection in a Line',
        prompt: `Line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ and point $P$ is $(5, -1, 4)$.\n(a) [5m] Find the coordinates of the foot of the perpendicular $F$ from $P$ to $l$, and the exact shortest distance from $P$ to $l$.\n(b) [3m] Find the coordinates of $P'$, the reflection of $P$ in $l$.`,
        solution: `(a) $\\overrightarrow{PF} = (-4 + 2\\lambda, 1 - \\lambda, -2 + 2\\lambda)^\\top$. Setting $\\overrightarrow{PF}\\cdot(2, -1, 2)^\\top = 0$ gives $9\\lambda = 13 \\implies \\lambda = \\frac{13}{9}$, so $F = (\\frac{35}{9}, -\\frac{13}{9}, \\frac{44}{9})$. Then $\\overrightarrow{PF} = \\frac{2}{9}(-5, -2, 4)^\\top$, giving shortest distance $= \\frac{2}{9}\\sqrt{45} = \\frac{2\\sqrt{5}}{3}$.\n(b) $\\overrightarrow{OP'} = 2\\overrightarrow{OF} - \\overrightarrow{OP} = (\\frac{25}{9}, -\\frac{17}{9}, \\frac{52}{9})^\\top$.`
      },
      {
        num: 3, marks: 8, topic: 'Plane Equation & Foot of Perpendicular to Plane',
        prompt: `Points $A(1, 0, 1)$, $B(2, 1, 0)$, and $C(0, 2, 1)$ lie on plane $\\pi$.\n(a) [4m] Find a Cartesian equation of $\\pi$.\n(b) [4m] Find the coordinates of the foot of the perpendicular from $Q(5, 4, 7)$ to $\\pi$, and hence the perpendicular distance from $Q$ to $\\pi$.`,
        solution: `(a) $\\overrightarrow{AB} = (1, 1, -1)^\\top$, $\\overrightarrow{AC} = (-1, 2, 0)^\\top$. Normal $\\mathbf{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC} = (2, 1, 3)^\\top$. Using $A(1,0,1)$: $2x + y + 3z = 5$.\n(b) Line through $Q$ parallel to $\\mathbf{n}$: $(5 + 2t, 4 + t, 7 + 3t)$. Plug into $\\pi$: $2(5 + 2t) + (4 + t) + 3(7 + 3t) = 5 \\implies 35 + 14t = 5 \\implies t = -\\frac{15}{7}$. Foot $F = (\\frac{5}{7}, \\frac{13}{7}, \\frac{4}{7})$. Distance $= |t||\\mathbf{n}| = \\frac{15}{7}\\sqrt{14}$.`
      },
      {
        num: 4, marks: 9, topic: 'Line-Plane Intersection & Acute Angle',
        prompt: `Line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ intersects plane $\\pi: 2x + y + z = 7$ at point $M$.\n(a) [3m] Find the coordinates of $M$.\n(b) [3m] Find the acute angle between $l$ and $\\pi$ to $0.1^\\circ$.\n(c) [3m] Find a vector equation of the line of projection of $l$ onto $\\pi$.`,
        solution: `(a) $2(1 + \\lambda) + (2 - \\lambda) + (-1 + 2\\lambda) = 7 \\implies 3 + 3\\lambda = 7 \\implies \\lambda = \\frac{4}{3}$, so $M = (\\frac{7}{3}, \\frac{2}{3}, \\frac{5}{3})$.\n(b) $\\sin\\theta = \\frac{|(1, -1, 2)\\cdot(2, 1, 1)|}{\\sqrt{6}\\sqrt{6}} = \\frac{|2 - 1 + 2|}{6} = \\frac{1}{2} \\implies \\theta = 30.0^\\circ$.\n(c) Take $A(1, 2, -1) \\in l$. Foot $F$ of $A$ on $\\pi$: $(1 + 2t, 2 + t, -1 + t)$ gives $2(1+2t) + (2+t) + (-1+t) = 7 \\implies 6t = 4 \\implies t = \\frac{2}{3}$, so $F = (\\frac{7}{3}, \\frac{8}{3}, -\\frac{1}{3})$. Direction $\\overrightarrow{MF} = (0, 2, -2)^\\top \\parallel (0, 1, -1)^\\top$. Projection line: $\\mathbf{r} = (\\frac{7}{3}, \\frac{2}{3}, \\frac{5}{3})^\\top + \\mu(0, 1, -1)^\\top$.`
      },
      {
        num: 5, marks: 9, topic: 'Intersection of Two Planes & Angle Between Planes',
        prompt: `Planes $\\pi_1: x - y + 2z = 5$ and $\\pi_2: 2x + y - z = 4$ intersect in line $l$.\n(a) [5m] Find a vector equation of $l$.\n(b) [4m] Find the acute angle between $\\pi_1$ and $\\pi_2$ to $0.1^\\circ$, and find the Cartesian equation of the plane $\\pi_3$ perpendicular to $l$ that passes through $(1, -2, 3)$.`,
        solution: `(a) $\\mathbf{d} = (1, -1, 2)^\\top \\times (2, 1, -1)^\\top = (-1, 5, 3)^\\top$. Set $z = 0$: $x - y = 5$ and $2x + y = 4 \\implies x = 3, y = -2$. Line $l: \\mathbf{r} = (3, -2, 0)^\\top + \\lambda(-1, 5, 3)^\\top$.\n(b) $\\cos\\theta = \\frac{|(1,-1,2)\\cdot(2,1,-1)|}{\\sqrt{6}\\sqrt{6}} = \\frac{|-1|}{6} = \\frac{1}{6} \\implies \\theta = 80.4^\\circ$. Plane $\\pi_3$ has normal $\\mathbf{d} = (-1, 5, 3)^\\top$: $-x + 5y + 3z = -1 - 10 + 9 = -2$, i.e. $x - 5y - 3z = 2$.`
      },
      {
        num: 6, marks: 9, topic: 'Skew Lines vs Intersecting Lines',
        prompt: `Two lines are given by $l_1: \\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix}$ and $l_2: \\mathbf{r} = \\begin{pmatrix} 4 \\\\ -1 \\\\ k \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$.\n(a) [5m] Find the value of $k$ for which $l_1$ and $l_2$ intersect, and find the point of intersection.\n(b) [4m] When $k = 5$, prove that $l_1$ and $l_2$ are skew.`,
        solution: `(a) Equating $x, y$: $2 + \\lambda = 4 + 2\\mu \\implies \\lambda - 2\\mu = 2$, and $1 - 2\\lambda = -1 + \\mu \\implies 2\\lambda + \\mu = 2$. Solving gives $5\\lambda = 6 \\implies \\lambda = \\frac{6}{5}, \\mu = -\\frac{2}{5}$. Equating $z$: $3 + \\frac{6}{5} = k + \\frac{2}{5} \\implies k = \\frac{19}{5}$. Intersection: $(\\frac{16}{5}, -\\frac{7}{5}, \\frac{21}{5})$.\n(b) Direction vectors $(1,-2,1)^\\top$ and $(2,1,-1)^\\top$ are not parallel. From (a), $x, y$ uniquely force $\\lambda = \\frac{6}{5}, \\mu = -\\frac{2}{5}$, giving $z_1 = \\frac{21}{5} \\neq \\frac{27}{5} = z_2$ when $k = 5$. Thus non-parallel and non-intersecting $\\implies$ skew.`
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
        num: 1, marks: 7, topic: 'Abstract Vector Identities & Geometry',
        prompt: `Non-zero vectors $\\mathbf{a}$ and $\\mathbf{b}$ satisfy $|\\mathbf{a}| = 3$, $|\\mathbf{b}| = 4$, and $|\\mathbf{a} + \\mathbf{b}| = \\sqrt{37}$.\n(a) [3m] Find the exact angle between $\\mathbf{a}$ and $\\mathbf{b}$.\n(b) [4m] Find the exact value of $|(2\\mathbf{a} - \\mathbf{b}) \\times (\\mathbf{a} + 3\\mathbf{b})|$.`,
        solution: `(a) $|\\mathbf{a} + \\mathbf{b}|^2 = 9 + 16 + 2\\mathbf{a}\\cdot\\mathbf{b} = 37 \\implies \\mathbf{a}\\cdot\\mathbf{b} = 6$. Thus $\\cos\\theta = \\frac{6}{12} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$ ($60^\\circ$).\n(b) $(2\\mathbf{a} - \\mathbf{b}) \\times (\\mathbf{a} + 3\\mathbf{b}) = 6(\\mathbf{a}\\times\\mathbf{b}) - (\\mathbf{b}\\times\\mathbf{a}) = 7(\\mathbf{a}\\times\\mathbf{b})$. Magnitude $= 7|\\mathbf{a}||\\mathbf{b}|\\sin 60^\\circ = 7(12)\\frac{\\sqrt{3}}{2} = 42\\sqrt{3}$.`
      },
      {
        num: 2, marks: 8, topic: 'Shortest Distance Between Skew Lines',
        prompt: `Lines $l_1: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $l_2: \\mathbf{r} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\mu \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$ are skew.\n(a) [4m] Find a unit vector $\\hat{\\mathbf{n}}$ perpendicular to both $l_1$ and $l_2$, and hence find the exact shortest distance between $l_1$ and $l_2$.\n(b) [4m] Find the exact coordinates of the points $P \\in l_1$ and $Q \\in l_2$ that achieve this shortest distance.`,
        solution: `(a) $\\mathbf{n} = (1,1,0)^\\top \\times (0,1,1)^\\top = (1, -1, 1)^\\top$, so $\\hat{\\mathbf{n}} = \\frac{1}{\\sqrt{3}}(1, -1, 1)^\\top$. Taking $A(1,0,0) \\in l_1, B(0,1,3) \\in l_2$, $\\overrightarrow{AB} = (-1, 1, 3)^\\top$, so shortest distance $= |\\overrightarrow{AB}\\cdot\\hat{\\mathbf{n}}| = \\frac{|-1 - 1 + 3|}{\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$.\n(b) $\\overrightarrow{PQ} = (-1-\\lambda, 1+\\mu-\\lambda, 3+\\mu)^\\top$. Setting $\\overrightarrow{PQ}\\cdot(1,1,0)^\\top = 0$ gives $\\mu = 2\\lambda$; setting $\\overrightarrow{PQ}\\cdot(0,1,1)^\\top = 0$ gives $4 + 2\\mu - \\lambda = 0 \\implies \\lambda = -\\frac{4}{3}, \\mu = -\\frac{8}{3}$. Thus $P(-\\frac{1}{3}, -\\frac{4}{3}, 0)$ and $Q(0, -\\frac{5}{3}, \\frac{1}{3})$.`
      },
      {
        num: 3, marks: 8, topic: 'Reflection of a Line in a Plane',
        prompt: `Line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}$ meets plane $\\pi: x + y + z = 6$ at point $M$.\n(a) [3m] Find the coordinates of $M$.\n(b) [5m] Find a vector equation of the reflection $l'$ of line $l$ in the plane $\\pi$.`,
        solution: `(a) $(1 + \\lambda) + 1 + (1 + 2\\lambda) = 6 \\implies 3 + 3\\lambda = 6 \\implies \\lambda = 1$, so $M = (2, 1, 3)$.\n(b) Reflect $A(1, 1, 1) \\in l$ in $\\pi$: line $(1+t, 1+t, 1+t)$ meets $\\pi$ when $3 + 3t = 6 \\implies t = 1$, so foot $F = (2, 2, 2)$ and reflection $A' = 2F - A = (3, 3, 3)$. Direction of $l'$ is $\\overrightarrow{MA'} = (1, 2, 0)^\\top$. Thus $l': \\mathbf{r} = (2, 1, 3)^\\top + \\mu(1, 2, 0)^\\top$.`
      },
      {
        num: 4, marks: 9, topic: 'Parallel Planes & Plane Containing a Line',
        prompt: `Plane $\\pi_1$ has equation $2x - y + 2z = 5$.\n(a) [4m] Find the Cartesian equations of the two planes parallel to $\\pi_1$ that are at a perpendicular distance of $4$ units from $\\pi_1$.\n(b) [5m] Plane $\\pi_2$ contains the line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and is perpendicular to $\\pi_1$. Find the Cartesian equation of $\\pi_2$.`,
        solution: `(a) $|\\mathbf{n}| = \\sqrt{4 + 1 + 4} = 3$. Distance $= \\frac{|d - 5|}{3} = 4 \\implies |d - 5| = 12 \\implies d = 17$ or $d = -7$. Planes: $2x - y + 2z = 17$ and $2x - y + 2z = -7$.\n(b) Normal $\\mathbf{n}_2$ is perpendicular to both $\\mathbf{n}_1 = (2,-1,2)^\\top$ and $\\mathbf{d} = (1,2,-1)^\\top$: $\\mathbf{n}_2 = (2,-1,2)^\\top \\times (1,2,-1)^\\top = (-3, 4, 5)^\\top$. Passing through $(1,0,1)$: $-3x + 4y + 5z = -3 + 5 = 2$, i.e. $3x - 4y - 5z = -2$.`
      },
      {
        num: 5, marks: 9, topic: 'System of 3 Planes & Geometric Interpretation',
        prompt: `Consider the three planes:\n$$\\pi_1: x + y + z = 3, \\quad \\pi_2: 2x - y + z = 4, \\quad \\pi_3: x + 4y + kz = m.$$\n(a) [4m] Find the exact values of $k$ and $m$ for which the three planes intersect in a common line.\n(b) [5m] Describe the geometric configuration of the three planes when (i) $k = 2, m = 1$, and (ii) $k \\neq 2$.`,
        solution: `(a) Line of intersection of $\\pi_1, \\pi_2$: $\\mathbf{d} = (1,1,1)\\times(2,-1,1) = (2, 1, -3)^\\top$. Point with $z = 0$: $x + y = 3, 2x - y = 4 \\implies (\\frac{7}{3}, \\frac{2}{3}, 0)$. For $\\pi_3$ to contain this line: $(1,4,k)\\cdot(2,1,-3) = 0 \\implies 6 - 3k = 0 \\implies k = 2$, and $\\frac{7}{3} + \\frac{8}{3} + 0 = m \\implies m = 5$.\n(b) (i) When $k = 2, m = 1 \\neq 5$, no two planes are parallel, yet they have no common point — they form a **triangular prism** (three parallel lines of pairwise intersection). (ii) When $k \\neq 2$, the normals are linearly independent, so the three planes intersect at a **unique point**.`
      },
      {
        num: 6, marks: 9, topic: '3D Applied Geometry (Drone Flight Path)',
        prompt: `A flat rooftop lies on the plane $\\pi: x + 2y + 2z = 24$ (units in metres). A drone flies along the straight path $\\mathbf{r}(t) = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ for $t \\ge 0$ (where $t$ is in seconds).\n(a) [3m] Show that the drone approaches the rooftop perpendicularly and find the time $t$ when it lands on $\\pi$.\n(b) [3m] Find the speed of the drone and the exact distance it travels before landing.\n(c) [3m] A sensor is mounted at $S(6, 5, 4)$ on the rooftop. Verify $S \\in \\pi$ and find the exact distance from the landing point to $S$.`,
        solution: `(a) Direction $(1,2,2)^\\top$ is parallel to plane normal $(1,2,2)^\\top$, so it approaches perpendicularly. Landing: $(2+t) + 2(1+2t) + 2(1+2t) = 24 \\implies 6 + 9t = 24 \\implies t = 2\\text{ s}$.\n(b) Speed $= |(1,2,2)^\\top| = 3\\text{ m/s}$; distance $= 3 \\times 2 = 6\\text{ m}$.\n(c) Check $S$: $6 + 2(5) + 2(4) = 24 \\implies S \\in \\pi$. Landing point $L = (4, 5, 5)$. Distance $LS = |(2, 0, -1)^\\top| = \\sqrt{5}\\text{ m}$.`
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
        num: 1, marks: 7, topic: 'Cartesian Arithmetic, Modulus & Principal Argument',
        prompt: `Given $z_1 = 3 - 4i$ and $z_2 = -1 + 2i$,\n(a) [4m] express $\\frac{z_1}{z_2}$ in the form $a + bi$ where $a, b \\in \\mathbb{R}$.\n(b) [3m] Find the exact modulus and principal argument (in radians to 3 s.f.) of $w = -2 - 2\\sqrt{3}\\,i$.`,
        solution: `(a) $\\frac{3 - 4i}{-1 + 2i} \\cdot \\frac{-1 - 2i}{-1 - 2i} = \\frac{-3 - 6i + 4i - 8}{1 + 4} = \\frac{-11 - 2i}{5} = -\\frac{11}{5} - \\frac{2}{5}i$.\n(b) $|w| = \\sqrt{4 + 12} = 4$. Point $(-2, -2\\sqrt{3})$ lies in Quadrant III, reference angle $\\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$, so $\\arg(w) = -\\pi + \\frac{\\pi}{3} = -\\frac{2\\pi}{3} \\approx -2.09\\text{ rad}$.`
      },
      {
        num: 2, marks: 8, topic: 'Complex Equations with Conjugates',
        prompt: `Find all complex numbers $z = x + iy$ ($x, y \\in \\mathbb{R}$) satisfying:\n(a) [4m] $2z + i z^* = 5 + 4i$,\n(b) [4m] $z^2 = 5 - 12i$.`,
        solution: `(a) $2(x + iy) + i(x - iy) = (2x + y) + i(x + 2y) = 5 + 4i$. Solving $2x + y = 5$ and $x + 2y = 4$ gives $x = 2, y = 1$, so $z = 2 + i$.\n(b) $(x^2 - y^2) + 2xyi = 5 - 12i \\implies x^2 - y^2 = 5$ and $xy = -6$. Also $x^2 + y^2 = |5 - 12i| = 13$, so $x^2 = 9, y^2 = 4$. Since $xy < 0$, $z = 3 - 2i$ or $z = -3 + 2i$.`
      },
      {
        num: 3, marks: 8, topic: 'Conjugate Root Theorem (Cubic)',
        prompt: `The cubic polynomial $P(z) = z^3 + az^2 + bz + 26$, where $a, b \\in \\mathbb{R}$, has $z = 3 + 2i$ as a root.\n(a) [3m] State another root of $P(z) = 0$ and find the real quadratic factor of $P(z)$.\n(b) [5m] Find the third root of $P(z) = 0$ and the exact values of $a$ and $b$.`,
        solution: `(a) Real coefficients $\\implies 3 - 2i$ is also a root. Quadratic factor: $(z - 3)^2 + 4 = z^2 - 6z + 13$.\n(b) $P(z) = (z^2 - 6z + 13)(z + c)$. Comparing constant terms: $13c = 26 \\implies c = 2$, so third root is $z = -2$. Expanding: $z^3 - 4z^2 + z + 26$, giving $a = -4, b = 1$.`
      },
      {
        num: 4, marks: 9, topic: 'Quartic Equation with Real Coefficients',
        prompt: `The equation $z^4 - 6z^3 + 18z^2 - 30z + 25 = 0$ has a root $z = 1 + 2i$.\n(a) [5m] Find all four roots of the equation in Cartesian form.\n(b) [4m] Plot all four roots on an Argand diagram and show that they are the vertices of an isosceles trapezium.`,
        solution: `(a) $1 - 2i$ is also a root, giving real factor $(z - 1)^2 + 4 = z^2 - 2z + 5$. Dividing: $z^4 - 6z^3 + 18z^2 - 30z + 25 = (z^2 - 2z + 5)(z^2 - 4z + 5)$. Roots of $z^2 - 4z + 5 = 0$ are $2 \\pm i$. All four roots: $1 \\pm 2i,\\; 2 \\pm i$.\n(b) Points $A(1, 2), B(1, -2), C(2, -1), D(2, 1)$: vertical sides $AB$ (length $4$) and $CD$ (length $2$) are parallel; slant sides $AD = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$ and $BC = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ are equal, so $ABCD$ is an isosceles trapezium.`
      },
      {
        num: 5, marks: 9, topic: 'Argand Geometry & Multiplication by $i$',
        prompt: `On an Argand diagram, points $A$ and $B$ represent the complex numbers $z_1 = 2 + 3i$ and $z_2 = i z_1$.\n(a) [3m] Express $z_2$ in Cartesian form and describe the geometric transformation mapping $A$ to $B$.\n(b) [3m] Show that $\\triangle OAB$ is a right-angled isosceles triangle and find its exact area.\n(c) [3m] Find the complex number $z_3$ represented by point $C$ such that $OACB$ is a square.`,
        solution: `(a) $z_2 = i(2 + 3i) = -3 + 2i$. Multiplication by $i$ rotates $A$ by $90^\\circ$ anticlockwise about the origin $O$.\n(b) $|z_1| = |z_2| = \\sqrt{13}$ and $(2)( -3) + (3)(2) = 0$ (perpendicular), so right-angled isosceles. Area $= \\frac{1}{2}(\\sqrt{13})^2 = \\frac{13}{2}$.\n(c) $z_3 = z_1 + z_2 = (2 - 3) + (3 + 2)i = -1 + 5i$.`
      },
      {
        num: 6, marks: 9, topic: 'Quadratic with Complex Coefficients',
        prompt: `(a) [5m] Solve the quadratic equation $z^2 - (3 + i)z + (2 + 2i) = 0$, giving your answers in Cartesian form.\n(b) [4m] Explain why the two roots in (a) are NOT complex conjugates of each other, and verify that their sum and product match the coefficients of the quadratic.`,
        solution: `(a) Discriminant $\\Delta = (3 + i)^2 - 4(2 + 2i) = (8 + 6i) - (8 + 8i) = -2i = (1 - i)^2$. Thus $z = \\frac{(3 + i) \\pm (1 - i)}{2}$, giving $z = 2$ or $z = 1 + i$.\n(b) The Conjugate Root Theorem requires ALL coefficients to be real; here the coefficients $-(3+i)$ and $2+2i$ are non-real. Sum $= 2 + (1 + i) = 3 + i$; product $= 2(1 + i) = 2 + 2i$.`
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
        num: 1, marks: 7, topic: 'Algebraic Proofs with Conjugates & Moduli',
        prompt: `Let $z, w \\in \\mathbb{C}$.\n(a) [3m] Prove using $u u^* = |u|^2$ that $|z + w|^2 + |z - w|^2 = 2(|z|^2 + |w|^2)$.\n(b) [4m] State the geometric interpretation of this identity on an Argand diagram, and use it to find $|z - w|$ given $|z| = 5$, $|w| = 7$, and $|z + w| = 10$.`,
        solution: `(a) $|z + w|^2 + |z - w|^2 = (z + w)(z^* + w^*) + (z - w)(z^* - w^*) = (zz^* + zw^* + wz^* + ww^*) + (zz^* - zw^* - wz^* + ww^*) = 2(|z|^2 + |w|^2)$.\n(b) Parallelogram Law: the sum of the squares of the two diagonals of a parallelogram equals the sum of the squares of its four sides. $|z - w|^2 = 2(25 + 49) - 100 = 48 \\implies |z - w| = 4\\sqrt{3}$.`
      },
      {
        num: 2, marks: 8, topic: 'Real/Imaginary Conditions on Rational Complex Expressions',
        prompt: `Let $z = x + iy$ ($x, y \\in \\mathbb{R}$, $z \\neq 1$) and $w = \\frac{z + 1}{z - 1}$.\n(a) [4m] Express $w$ in Cartesian form $u + iv$ in terms of $x$ and $y$.\n(b) [4m] Show that $w$ is purely imaginary (with $w \\neq 0$) if and only if $z$ lies on the unit circle $x^2 + y^2 = 1$ (excluding $z = \\pm 1$).`,
        solution: `(a) $w = \\frac{(x + 1 + iy)(x - 1 - iy)}{(x - 1)^2 + y^2} = \\frac{(x^2 + y^2 - 1) - 2yi}{(x - 1)^2 + y^2}$.\n(b) $w$ is purely imaginary and non-zero $\\iff \\text{Re}(w) = 0$ and $\\text{Im}(w) \\neq 0 \\iff x^2 + y^2 - 1 = 0$ and $y \\neq 0$ (which excludes $z = \\pm 1$).`
      },
      {
        num: 3, marks: 8, topic: 'Substitution to Solve Higher-Degree Polynomial',
        prompt: `(a) [4m] Find all roots of $w^4 + 4 = 0$ in Cartesian form by factoring $w^4 + 4 = (w^2 + 2)^2 - (2w)^2$.\n(b) [4m] Hence find all roots of $(2z - 1)^4 + 4 = 0$ in Cartesian form and find the exact area of the quadrilateral formed by these four roots on an Argand diagram.`,
        solution: `(a) $w^4 + 4 = (w^2 - 2w + 2)(w^2 + 2w + 2) = 0 \\implies w = 1 \\pm i$ or $w = -1 \\pm i$.\n(b) $2z - 1 = \\pm 1 \\pm i \\implies z = 1 \\pm \\frac{1}{2}i$ or $z = \\pm \\frac{1}{2}i$. These four points $(0, \\pm \\frac{1}{2})$ and $(1, \\pm \\frac{1}{2})$ form a $1 \\times 1$ square of area $1$.`
      },
      {
        num: 4, marks: 9, topic: 'Argand Geometry: Equilateral & Right-Angled Triangles',
        prompt: `Points $A, B, C$ on an Argand diagram represent $z_1 = 1 + i$, $z_2 = 5 + 3i$, and $z_3$ respectively.\n(a) [4m] Find the two possible complex numbers $z_3$ such that $\\triangle ABC$ is right-angled and isosceles with $\\angle BAC = 90^\\circ$.\n(b) [5m] If instead $z_4 = 3 + ki$ ($k \\in \\mathbb{R}$) makes $O, A, D$ (where $D$ represents $z_4$) satisfy $OA \\perp AD$, find the exact value of $k$ and the exact area of $\\triangle OAD$.`,
        solution: `(a) $\\overrightarrow{AB}$ corresponds to $z_2 - z_1 = 4 + 2i$. Rotating by $\\pm 90^\\circ$ (multiplying by $\\pm i$) gives $\\pm i(4 + 2i) = \\mp 2 \\pm 4i$. Thus $z_3 = (1 + i) + (-2 + 4i) = -1 + 5i$ or $z_3 = (1 + i) + (2 - 4i) = 3 - 3i$.\n(b) $\\overrightarrow{OA} = (1, 1)$, $\\overrightarrow{AD} = (2, k - 1)$. Perpendicularity: $1(2) + 1(k - 1) = 0 \\implies k = -1$. Then $OA = \\sqrt{2}$, $AD = \\sqrt{4 + 4} = 2\\sqrt{2}$, Area $= \\frac{1}{2}(\\sqrt{2})(2\\sqrt{2}) = 2$.`
      },
      {
        num: 5, marks: 9, topic: 'Complex Powers & Pattern Deduction (Cartesian Only)',
        prompt: `Let $z = \\frac{-1 + i\\sqrt{3}}{2}$.\n(a) [4m] Compute $z^2$ and $z^3$ in Cartesian form, and prove that $1 + z + z^2 = 0$.\n(b) [5m] Without using polar form, evaluate $z^{2027} + z^{2028} + z^{2029}$ and $(1 + z)^{10}$ in Cartesian form.`,
        solution: `(a) $z^2 = \\frac{1 - 3 - 2i\\sqrt{3}}{4} = \\frac{-1 - i\\sqrt{3}}{2} = z^*$. Then $z^3 = z \\cdot z^* = |z|^2 = \\frac{1 + 3}{4} = 1$. Also $1 + z + z^2 = 1 + \\frac{-1+i\\sqrt{3}}{2} + \\frac{-1-i\\sqrt{3}}{2} = 0$.\n(b) $z^{2027}(1 + z + z^2) = 0$. For $(1 + z)^{10}$: since $1 + z = -z^2$, $(1 + z)^{10} = (-z^2)^{10} = z^{20} = (z^3)^6 z^2 = z^2 = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$.`
      },
      {
        num: 6, marks: 9, topic: 'Real Polynomial Parameter & Locus-Free Argand Analysis',
        prompt: `The polynomial $P(z) = z^3 - 5z^2 + kz - 13$ has real coefficient $k$ and a non-real root $z_0 = 2 + bi$ ($b > 0$).\n(a) [5m] Find the exact values of $b$ and $k$, given that the real root of $P(z) = 0$ is $r = 1$.\n(b) [4m] For the three roots $r, z_0, z_0^*$, determine whether the triangle they form on the Argand diagram is acute-angled, right-angled, or obtuse-angled, and find its exact area.`,
        solution: `(a) $P(1) = 0 \\implies 1 - 5 + k - 13 = 0 \\implies k = 17$. Dividing $z^3 - 5z^2 + 17z - 13$ by $(z - 1)$ gives $z^2 - 4z + 13 = 0 \\implies z = 2 \\pm 3i$, so $b = 3$.\n(b) Vertices $R(1, 0), A(2, 3), B(2, -3)$. Side lengths: $AB = 6$, $RA = RB = \\sqrt{1^2 + 3^2} = \\sqrt{10}$. Since $RA^2 + RB^2 = 20 < 36 = AB^2$, $\\angle ARB$ is **obtuse** (triangle is obtuse-angled). Exact area $= \\frac{1}{2} \\times 6 \\times 1 = 3$.`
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
        num: 1, marks: 7, topic: 'Implicit Differentiation & Tangents',
        prompt: `A curve $C$ has equation $x^2 + 2xy - y^2 = 7$.\n(a) [4m] Find $\\frac{dy}{dx}$ in terms of $x$ and $y$, and hence find the equation of the tangent to $C$ at the point $(3, 1)$.\n(b) [3m] Find the exact coordinates of the points on $C$ where the tangent is parallel to the $x$-axis.`,
        solution: `(a) Differentiating implicitly: $2x + 2y + 2x\\frac{dy}{dx} - 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{x + y}{y - x}$. At $(3, 1)$: $\\frac{dy}{dx} = \\frac{4}{-2} = -2$. Tangent: $y - 1 = -2(x - 3) \\implies y = -2x + 7$.\n(b) Horizontal tangent $\\implies x + y = 0 \\implies y = -x$. Substitute into $C$: $x^2 - 2x^2 - x^2 = 7 \\implies -2x^2 = 7$, which has NO real solutions! Therefore $C$ has no points with horizontal tangents.`
      },
      {
        num: 2, marks: 8, topic: 'Maclaurin Series Expansion',
        prompt: `(a) [5m] Using standard series, expand $e^{2x}\\cos x$ in ascending powers of $x$ up to and including the term in $x^3$.\n(b) [3m] Hence find the exact value of $\\lim_{x \\to 0} \\frac{e^{2x}\\cos x - 1 - 2x}{x^2}$.`,
        solution: `(a) $e^{2x} = 1 + 2x + 2x^2 + \\frac{4}{3}x^3 + \\dots$ and $\\cos x = 1 - \\frac{1}{2}x^2 + \\dots$. Multiplying up to $x^3$: $1 + 2x + (2 - \\frac{1}{2})x^2 + (\\frac{4}{3} - 1)x^3 + \\dots = 1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{3}x^3 + \\dots$.\n(b) $\\frac{e^{2x}\\cos x - 1 - 2x}{x^2} = \\frac{3}{2} + \\frac{1}{3}x + \\dots \\to \\frac{3}{2}$ as $x \\to 0$.`
      },
      {
        num: 3, marks: 8, topic: 'Integration by Parts & Substitution',
        prompt: `(a) [4m] Find the exact value of $\\int_0^1 x e^{3x}\\,dx$.\n(b) [4m] Using the substitution $u = 1 + \\sqrt{x}$, find $\\int \\frac{1}{1 + \\sqrt{x}}\\,dx$ in terms of $x$.`,
        solution: `(a) Parts ($u = x, dv = e^{3x}dx$): $\\left[\\frac{x}{3}e^{3x}\\right]_0^1 - \\int_0^1 \\frac{1}{3}e^{3x}dx = \\frac{e^3}{3} - \\left[\\frac{e^{3x}}{9}\\right]_0^1 = \\frac{2e^3 + 1}{9}$.\n(b) $x = (u - 1)^2 \\implies dx = 2(u - 1)\\,du$. Integral $= \\int \\frac{2(u - 1)}{u}\\,du = \\int \\left(2 - \\frac{2}{u}\\right)du = 2u - 2\\ln|u| + C = 2\\sqrt{x} - 2\\ln(1 + \\sqrt{x}) + C'$ (absorbing constant $2$).`
      },
      {
        num: 4, marks: 9, topic: 'Connected Rates of Change & Optimisation',
        prompt: `An open-top cylindrical metal tank of radius $r\\text{ m}$ and height $h\\text{ m}$ is to have a fixed surface area of $27\\pi\\text{ m}^2$.\n(a) [5m] Express the volume $V$ in terms of $r$ only, and use differentiation to find the exact values of $r$ and $h$ that maximise $V$ (justifying that it is a maximum).\n(b) [4m] If instead a spherical balloon is inflated at a constant rate of $12\\pi\\text{ cm}^3/\\text{s}$, find the exact rate of increase of its surface area when its radius is $3\\text{ cm}$.`,
        solution: `(a) $\\pi r^2 + 2\\pi rh = 27\\pi \\implies h = \\frac{27 - r^2}{2r}$. Volume $V = \\pi r^2 h = \\frac{\\pi}{2}(27r - r^3)$. $\\frac{dV}{dr} = \\frac{\\pi}{2}(27 - 3r^2) = 0 \\implies r = 3\\text{ m}$, $h = \\frac{27 - 9}{6} = 3\\text{ m}$. $\\frac{d^2V}{dr^2} = -3\\pi r = -9\\pi < 0 \\implies$ maximum.\n(b) $V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$. At $r = 3$: $12\\pi = 36\\pi\\frac{dr}{dt} \\implies \\frac{dr}{dt} = \\frac{1}{3}\\text{ cm/s}$. Surface area $A = 4\\pi r^2 \\implies \\frac{dA}{dt} = 8\\pi r\\frac{dr}{dt} = 8\\pi(3)(\\frac{1}{3}) = 8\\pi\\text{ cm}^2/\\text{s}$.`
      },
      {
        num: 5, marks: 9, topic: 'Area & Volume of Revolution',
        prompt: `Region $R$ is enclosed by the curve $y = \\frac{2}{\\sqrt{1 + 4x^2}}$, the $x$-axis, the $y$-axis, and the line $x = \\frac{1}{2}$.\n(a) [5m] Find the exact volume of the solid formed when $R$ is rotated $2\\pi$ radians about the $x$-axis.\n(b) [4m] Find the exact volume formed when the region bounded by $y = e^x$, $y = 1$, $y = e$, and $x = 0$ is rotated $2\\pi$ radians about the $y$-axis.`,
        solution: `(a) $V_x = \\pi\\int_0^{1/2} \\frac{4}{1 + 4x^2}\\,dx = 2\\pi\\left[\\tan^{-1}(2x)\\right]_0^{1/2} = 2\\pi\\left(\\frac{\\pi}{4} - 0\\right) = \\frac{\\pi^2}{2}$.\n(b) $x = \\ln y$, so $V_y = \\pi\\int_1^e (\\ln y)^2\\,dy$. Using parts twice: $\\int (\\ln y)^2 dy = y(\\ln y)^2 - 2y\\ln y + 2y$. Evaluating from $1$ to $e$: $(e - 2e + 2e) - (0 - 0 + 2) = e - 2$. Thus $V_y = \\pi(e - 2)$.`
      },
      {
        num: 6, marks: 9, topic: 'Separable Differential Equation (Cooling Model)',
        prompt: `The temperature $\\theta$ (in $^\\circ\\text{C}$) of a hot metal rod placed in a room at $25^\\circ\\text{C}$ satisfies $\\frac{d\\theta}{dt} = -k(\\theta - 25)$, where $t$ is time in minutes and $k > 0$.\n(a) [4m] Given $\\theta(0) = 105$, solve the differential equation to express $\\theta$ in terms of $t$ and $k$.\n(b) [3m] Given that $\\theta = 65$ when $t = 10$, find the exact value of $k$.\n(c) [2m] Sketch the graph of $\\theta$ against $t$ for $t \\ge 0$ and state the physical meaning of the horizontal asymptote.`,
        solution: `(a) $\\int \\frac{d\\theta}{\\theta - 25} = \\int -k\\,dt \\implies \\ln|\\theta - 25| = -kt + C$. At $t = 0, \\theta = 105 \\implies e^C = 80$, so $\\theta = 25 + 80e^{-kt}$.\n(b) $65 = 25 + 80e^{-10k} \\implies e^{-10k} = \\frac{1}{2} \\implies k = \\frac{\\ln 2}{10}$.\n(c) Exponentially decaying curve starting at $(0, 105)$ and approaching horizontal asymptote $\\theta = 25$ from above; physically, the rod cools asymptotically towards room temperature $25^\\circ\\text{C}$.`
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
        num: 1, marks: 7, topic: 'Maclaurin Series via Differential Equation',
        prompt: `Given $y = \\ln(1 + \\sin x)$ for $-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$,\n(a) [3m] show that $e^y \\frac{dy}{dx} = \\cos x$.\n(b) [4m] By differentiating implicitly, find the Maclaurin series of $y$ up to and including the term in $x^3$.`,
        solution: `(a) $e^y = 1 + \\sin x \\implies e^y \\frac{dy}{dx} = \\cos x$.\n(b) Differentiating repeatedly: $e^y(y'' + (y')^2) = -\\sin x$; $e^y(y''' + 3y'y'' + (y')^3) = -\\cos x$. At $x = 0$: $y(0) = 0$, $y'(0) = 1$, $y''(0) + 1 = 0 \\implies y''(0) = -1$, $y'''(0) + 3(1)(-1) + 1 = -1 \\implies y'''(0) = 1$. Series: $y = x - \\frac{1}{2}x^2 + \\frac{1}{6}x^3 + \\dots$.`
      },
      {
        num: 2, marks: 8, topic: 'Parametric Second Derivative & Concavity',
        prompt: `A curve $C$ is defined parametrically by $x = t^2 + 2t$ and $y = t^3 - 3t$ for $t \\in \\mathbb{R}$.\n(a) [4m] Find $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ in terms of $t$.\n(b) [4m] Find the exact coordinates of all stationary points of $C$ and classify each using $\\frac{d^2y}{dx^2}$.`,
        solution: `(a) $\\frac{dx}{dt} = 2(t + 1)$, $\\frac{dy}{dt} = 3(t^2 - 1) = 3(t - 1)(t + 1)$. For $t \\neq -1$: $\\frac{dy}{dx} = \\frac{3}{2}(t - 1)$. Then $\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\!\\left(\\frac{3}{2}(t-1)\\right) \\div \\frac{dx}{dt} = \\frac{3}{4(t + 1)}$.\n(b) $\\frac{dy}{dx} = 0 \\implies t = 1$ (note $t = -1$ gives $dx/dt = dy/dt = 0$, a cusp, not a smooth stationary point). At $t = 1$: point $(3, -2)$ and $\\frac{d^2y}{dx^2} = \\frac{3}{8} > 0 \\implies$ local minimum at $(3, -2)$.`
      },
      {
        num: 3, marks: 8, topic: 'Partial Fractions & Improper Rational Integral',
        prompt: `(a) [4m] Express $\\frac{x^3 + 2x + 1}{(x - 1)(x^2 + 1)}$ in the form $A + \\frac{B}{x - 1} + \\frac{Cx + D}{x^2 + 1}$.\n(b) [4m] Hence evaluate $\\int_2^3 \\frac{x^3 + 2x + 1}{(x - 1)(x^2 + 1)}\\,dx$ in exact form.`,
        solution: `(a) Long division: $x^3 + 2x + 1 = 1(x^3 - x^2 + x - 1) + (x^2 + x + 2)$, so $A = 1$. Now $\\frac{x^2 + x + 2}{(x-1)(x^2+1)} = \\frac{B}{x-1} + \\frac{Cx+D}{x^2+1}$. Set $x = 1$: $4 = 2B \\implies B = 2$. Comparing $x^2$: $1 = B + C \\implies C = -1$. Comparing constant: $2 = B - D \\implies D = 0$. Result: $1 + \\frac{2}{x - 1} - \\frac{x}{x^2 + 1}$.\n(b) Integral $= \\left[x + 2\\ln|x - 1| - \\frac{1}{2}\\ln(x^2 + 1)\\right]_2^3 = (3 + 2\\ln 2 - \\frac{1}{2}\\ln 10) - (2 + 0 - \\frac{1}{2}\\ln 5) = 1 + 2\\ln 2 - \\frac{1}{2}\\ln 2 = 1 + \\frac{3}{2}\\ln 2$.`
      },
      {
        num: 4, marks: 9, topic: 'Integration by Parts Loop & Trigonometric Substitution',
        prompt: `(a) [5m] Find $\\int e^x \\sin 2x\\,dx$ using integration by parts twice.\n(b) [4m] Using the substitution $x = 2\\sec\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$), evaluate $\\int_{2\\sqrt{2}}^4 \\frac{1}{x^2\\sqrt{x^2 - 4}}\\,dx$ exactly.`,
        solution: `(a) Let $I = \\int e^x\\sin 2x\\,dx = e^x\\sin 2x - 2\\int e^x\\cos 2x\\,dx = e^x\\sin 2x - 2\\left(e^x\\cos 2x + 2I\\right)$. Thus $5I = e^x(\\sin 2x - 2\\cos 2x) + C \\implies I = \\frac{1}{5}e^x(\\sin 2x - 2\\cos 2x) + C'$.\n(b) $dx = 2\\sec\\theta\\tan\\theta\\,d\\theta$, $\\sqrt{x^2 - 4} = 2\\tan\\theta$. Limits: $x = 2\\sqrt{2} \\implies \\theta = \\frac{\\pi}{4}$; $x = 4 \\implies \\theta = \\frac{\\pi}{3}$. Integral $= \\int_{\\pi/4}^{\\pi/3} \\frac{2\\sec\\theta\\tan\\theta}{4\\sec^2\\theta \\cdot 2\\tan\\theta}\\,d\\theta = \\frac{1}{4}\\int_{\\pi/4}^{\\pi/3} \\cos\\theta\\,d\\theta = \\frac{1}{4}[\\sin\\theta]_{\\pi/4}^{\\pi/3} = \\frac{\\sqrt{3} - \\sqrt{2}}{8}$.`
      },
      {
        num: 5, marks: 9, topic: 'Parametric Area & Volume of Revolution',
        prompt: `Curve $C$ has parametric equations $x = t^2$, $y = t(3 - t)$ for $0 \\le t \\le 3$.\n(a) [4m] Find the exact area enclosed between $C$ and the $x$-axis.\n(b) [5m] Find the exact volume generated when this enclosed region is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) $y = 0$ at $t = 0$ ($x = 0$) and $t = 3$ ($x = 9$); $y \\ge 0$ on $[0, 3]$. $dx = 2t\\,dt$. Area $= \\int_0^3 t(3 - t)\\cdot 2t\\,dt = \\int_0^3 (6t^2 - 2t^3)\\,dt = \\left[2t^3 - \\frac{1}{2}t^4\\right]_0^3 = 54 - \\frac{81}{2} = \\frac{27}{2}$.\n(b) $V = \\pi\\int_0^3 y^2 \\frac{dx}{dt}\\,dt = 2\\pi\\int_0^3 t^3(9 - 6t + t^2)\\,dt = 2\\pi\\left[\\frac{9}{4}t^4 - \\frac{6}{5}t^5 + \\frac{1}{6}t^6\\right]_0^3 = 2\\pi\\left(\\frac{729}{4} - \\frac{1458}{5} + \\frac{729}{6}\\right) = 2\\pi\\cdot 729\\left(\\frac{15 - 24 + 10}{60}\\right) = \\frac{243\\pi}{10}$.`
      },
      {
        num: 6, marks: 9, topic: 'ODE via Substitution (Logistic / Bernoulli Reduction)',
        prompt: `A population $P(t)$ (in thousands) satisfies the logistic differential equation $\\frac{dP}{dt} = 0.2P(10 - P)$ with $P(0) = 2$.\n(a) [5m] Solve the differential equation using partial fractions to show that $P(t) = \\frac{10}{1 + 4e^{-2t}}$.\n(b) [4m] Find the exact time $t$ at which the population is growing most rapidly, and verify this rate of growth.`,
        solution: `(a) $\\frac{1}{P(10 - P)} = \\frac{1}{10}\\left(\\frac{1}{P} + \\frac{1}{10 - P}\\right)$. Integrating: $\\frac{1}{10}\\ln\\left|\\frac{P}{10 - P}\\right| = 0.2t + C \\implies \\frac{P}{10 - P} = Ae^{2t}$. At $t = 0, P = 2 \\implies A = \\frac{2}{8} = \\frac{1}{4}$. Solving for $P$: $4P = (10 - P)e^{2t} \\implies P(4 + e^{2t}) = 10e^{2t} \\implies P(t) = \\frac{10}{1 + 4e^{-2t}}$.\n(b) $\\frac{dP}{dt} = 0.2P(10 - P)$ is a downward parabola in $P$, maximised at $P = 5$. Setting $\\frac{10}{1 + 4e^{-2t}} = 5 \\implies 4e^{-2t} = 1 \\implies t = \\ln 2$. Max growth rate $= 0.2(5)(5) = 5$ thousand per unit time.`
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
        num: 1, marks: 7, topic: 'Permutations with Adjacent & Separated Objects',
        prompt: `Five boys and four girls are to be arranged in a straight row.\n(a) [3m] Find the number of arrangements in which all four girls stand together.\n(b) [4m] Find the number of arrangements in which no two girls stand next to each other.`,
        solution: `(a) Treat the 4 girls as 1 block: $6! \\times 4! = 720 \\times 24 = 17\\,280$.\n(b) Arrange the 5 boys first ($5!$ ways), creating $6$ gaps. Choose and arrange $4$ gaps for the girls: $5! \\times {}^6P_4 = 120 \\times 360 = 43\\,200$.`
      },
      {
        num: 2, marks: 8, topic: 'Circular Permutations & Identical Objects',
        prompt: `(a) [4m] Eight people, including Alice and Bob, sit around a circular table. Find the number of seating arrangements in which Alice and Bob do NOT sit next to each other.\n(b) [4m] Find the number of distinct 8-letter arrangements of the letters of the word PARALLEL in which the two A's are separated.`,
        solution: `(a) Total circular arrangements $= (8 - 1)! = 5040$. Together: $(7 - 1)! \\times 2! = 1440$. Not together $= 5040 - 1440 = 3600$.\n(b) Letters of PARALLEL: L(3), A(2), P, R, E (8 letters). Total $= \\frac{8!}{3!2!} = 3360$. With two A's together (treat AA as 1 block of 7 items with 3 L's): $\\frac{7!}{3!} = 840$. Separated $= 3360 - 840 = 2520$.`
      },
      {
        num: 3, marks: 8, topic: 'Combinations & Committee Selection',
        prompt: `A committee of 6 is to be chosen from 7 mathematicians and 5 physicists.\n(a) [4m] Find the number of committees containing at least 4 mathematicians.\n(b) [4m] Two specific physicists refuse to serve together on the same committee. Find the number of valid 6-person committees (with no other restriction).`,
        solution: `(a) Cases (M, P): $(4, 2): \\binom{7}{4}\\binom{5}{2} = 350$; $(5, 1): \\binom{7}{5}\\binom{5}{1} = 105$; $(6, 0): \\binom{7}{6}\\binom{5}{0} = 7$. Total $= 462$.\n(b) Total committees $= \\binom{12}{6} = 924$. Both feuding physicists included $= \\binom{10}{4} = 210$. Valid $= 924 - 210 = 714$.`
      },
      {
        num: 4, marks: 9, topic: 'Probability Laws & Independence',
        prompt: `Events $A$ and $B$ satisfy $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cup B) = 0.7$.\n(a) [3m] Find $P(A \\cap B)$ and prove that $A$ and $B$ are independent.\n(b) [3m] Find $P(A \\mid B')$.\n(c) [3m] A third event $C$ is mutually exclusive with $A$ and satisfies $P(C) = 0.3$ and $P(B \\cap C) = 0.12$. Find $P(A \\cup B \\cup C)$.`,
        solution: `(a) $P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2 = 0.5 \\times 0.4 = P(A)P(B)$, so $A$ and $B$ are independent.\n(b) $P(A \\mid B') = \\frac{P(A \\cap B')}{P(B')} = \\frac{0.5 - 0.2}{0.6} = 0.5$ (also equals $P(A)$ by independence).\n(c) Since $A \\cap C = \\emptyset$, $P(A \\cap B \\cap C) = 0$. By inclusion-exclusion: $P(A \\cup B \\cup C) = 0.5 + 0.4 + 0.3 - 0.2 - 0 - 0.12 + 0 = 0.88$.`
      },
      {
        num: 5, marks: 9, topic: 'Conditional Probability & Bayes Theorem',
        prompt: `A factory uses three machines $M_1, M_2, M_3$ producing $50\\%, 30\\%, 20\\%$ of total output respectively. Their defect rates are $2\\%, 3\\%, 5\\%$ respectively.\n(a) [4m] Find the probability that a randomly selected item is defective.\n(b) [5m] Given that a randomly selected item is defective, find the exact probability that it was produced by $M_3$.`,
        solution: `(a) $P(D) = 0.5(0.02) + 0.3(0.03) + 0.2(0.05) = 0.01 + 0.009 + 0.01 = 0.029$.\n(b) $P(M_3 \\mid D) = \\frac{0.2(0.05)}{0.029} = \\frac{0.01}{0.029} = \\frac{10}{29} \\approx 0.345$.`
      },
      {
        num: 6, marks: 9, topic: 'Probability Using Combinatorics (Without Replacement)',
        prompt: `A bag contains 5 red, 4 blue, and 3 green marbles. Four marbles are drawn at random without replacement.\n(a) [4m] Find the exact probability that all three colours are represented.\n(b) [5m] Given that all three colours are represented, find the exact probability that exactly two of the marbles are red.`,
        solution: `(a) Total ways $= \\binom{12}{4} = 495$. Colour counts $(2,1,1)$: 2R,1B,1G $= \\binom{5}{2}\\binom{4}{1}\\binom{3}{1} = 120$; 1R,2B,1G $= \\binom{5}{1}\\binom{4}{2}\\binom{3}{1} = 90$; 1R,1B,2G $= \\binom{5}{1}\\binom{4}{1}\\binom{3}{2} = 60$. Total $= 270$, so $P = \\frac{270}{495} = \\frac{6}{11}$.\n(b) $P(\\text{2R} \\mid \\text{all 3 colours}) = \\frac{120}{270} = \\frac{4}{9}$.`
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
        num: 1, marks: 7, topic: 'Codewords with Repeated Letters (Casework)',
        prompt: `Consider the 9 letters of the word COMMITTEE.\n(a) [3m] Find the number of 4-letter codewords consisting of 4 distinct letters.\n(b) [4m] Find the total number of distinct 4-letter codewords that can be formed from the letters of COMMITTEE.`,
        solution: `Letters of COMMITTEE: 3 pairs (M, T, E) and 3 singles (C, O, I), giving 6 distinct letters.\n(a) Choose and arrange 4 distinct letters from 6: $\\binom{6}{4}4! = 15 \\times 24 = 360$.\n(b) Case 1 (2 pairs): $\\binom{3}{2}\\frac{4!}{2!2!} = 18$. Case 2 (1 pair + 2 distinct singles from remaining 5 letters): $\\binom{3}{1}\\binom{5}{2}\\frac{4!}{2!} = 360$. Case 3 (4 distinct): $360$. Total $= 18 + 360 + 360 = 738$.`
      },
      {
        num: 2, marks: 8, topic: 'Grouping & Distribution into Teams',
        prompt: `Nine students are to be divided into three teams.\n(a) [4m] Find the number of ways to divide them into three labelled teams (Alpha, Beta, Gamma) of 3 students each.\n(b) [4m] Find the number of ways to divide them into three unlabelled teams of 3 students each, and find the probability that two specific twins end up in the SAME unlabelled team.`,
        solution: `(a) $\\binom{9}{3}\\binom{6}{3}\\binom{3}{3} = 84 \\times 20 \\times 1 = 1680$.\n(b) Unlabelled: $\\frac{1680}{3!} = 280$. Twins in same team: pick 1 partner for the twins ($\\binom{7}{1} = 7$), split remaining 6 into 2 unlabelled teams of 3 ($\\frac{1}{2}\\binom{6}{3} = 10$), giving $70$ ways. Probability $= \\frac{70}{280} = \\frac{1}{4}$ (or directly: once twin 1 is placed, 2 of the remaining 8 slots are in their team $\\implies \\frac{2}{8} = \\frac{1}{4}$).`
      },
      {
        num: 3, marks: 8, topic: 'Circular Table with Gender Alternation & Restrictions',
        prompt: `Four couples (4 men and 4 women) sit around a circular table.\n(a) [4m] Find the number of arrangements in which men and women alternate.\n(b) [4m] Find the number of arrangements in which every couple sits together (husband next to wife), and men and women still alternate.`,
        solution: `(a) Seat the 4 men around the circle in $(4 - 1)! = 6$ ways; place the 4 women in the 4 alternating gaps in $4! = 24$ ways. Total $= 6 \\times 24 = 144$.\n(b) Treat each couple as a block: $(4 - 1)! = 6$ circular arrangements of the 4 couples. To alternate genders around the circle, EVERY couple must share the same clockwise orientation (either all M-W clockwise or all W-M clockwise), giving $2$ choices! Total $= 6 \\times 2 = 12$.`
      },
      {
        num: 4, marks: 9, topic: 'Bounds on Intersection & Conditional Probability',
        prompt: `In a survey of students, $P(A) = 0.65$ and $P(B) = 0.55$, where $A$ is taking Economics and $B$ is taking Physics.\n(a) [4m] Find the least and greatest possible values of $P(A \\cap B)$ and $P(A \\cup B)$.\n(b) [5m] Given instead that $P(A \\mid B) = 2 P(A \\mid B')$, find the exact value of $P(A \\cap B)$.`,
        solution: `(a) Since $P(A \\cup B) \\le 1$, $P(A \\cap B) = 0.65 + 0.55 - P(A \\cup B) \\ge 0.20$. Also $P(A \\cap B) \\le \\min(0.65, 0.55) = 0.55$. Thus $0.20 \\le P(A \\cap B) \\le 0.55$ and $0.65 \\le P(A \\cup B) \\le 1$.\n(b) Let $x = P(A \\cap B)$. Then $P(A \\cap B') = 0.65 - x$, $P(B) = 0.55$, $P(B') = 0.45$. Equation: $\\frac{x}{0.55} = 2\\cdot\\frac{0.65 - x}{0.45} \\implies 0.45x = 1.1(0.65 - x) = 0.715 - 1.1x \\implies 1.55x = 0.715 \\implies x = \\frac{715}{1550} = \\frac{143}{310} \\approx 0.461$.`
      },
      {
        num: 5, marks: 9, topic: 'Sequential Game & Geometric Probability Series',
        prompt: `Players $A$ and $B$ take turns tossing a fair die, starting with $A$. The first player to roll a 6 wins. If a player rolls a 1, they get an immediate bonus roll; otherwise the turn passes to the other player.\n(a) [4m] Find the probability that $A$ wins on $A$'s very first turn (including any consecutive bonus rolls before passing the die).\n(b) [5m] Hence find the exact probability that $A$ wins the game.`,
        solution: `(a) On a single turn, $A$ wins immediately with prob $\\frac{1}{6}$, rolls a 1 and retries with prob $\\frac{1}{6}$, or passes turn with prob $\\frac{4}{6}$. Let $w$ be prob of winning on a single turn: $w = \\frac{1}{6} + \\frac{1}{6}w \\implies \\frac{5}{6}w = \\frac{1}{6} \\implies w = \\frac{1}{5}$.\n(b) Let $p$ be prob $A$ wins the whole game. Either $A$ wins on turn 1 ($w = \\frac{1}{5}$), or $A$ fails ($\\frac{4}{5}$) AND $B$ fails ($\\frac{4}{5}$) and game resets: $p = \\frac{1}{5} + \\left(\\frac{4}{5}\\right)^2 p \\implies \\frac{9}{25}p = \\frac{1}{5} \\implies p = \\frac{5}{9}$.`
      },
      {
        num: 6, marks: 9, topic: 'Bayesian Updating Across Multiple Tests',
        prompt: `A rare software bug affects $1\\%$ of servers. A diagnostic test detects the bug with probability $0.95$ when present, and gives a false positive with probability $0.05$ when absent. Repeated tests on the same server are conditionally independent given the server's true state.\n(a) [4m] Find the probability that a server actually has the bug given 1 positive test.\n(b) [5m] If the server tests positive TWICE in a row, find the updated probability that it has the bug (to 3 s.f.).`,
        solution: `(a) $P(B \\mid +) = \\frac{0.01(0.95)}{0.01(0.95) + 0.99(0.05)} = \\frac{0.0095}{0.0095 + 0.0495} = \\frac{95}{590} = \\frac{19}{118} \\approx 0.161$.\n(b) $P(B \\mid ++) = \\frac{0.01(0.95)^2}{0.01(0.95)^2 + 0.99(0.05)^2} = \\frac{0.009025}{0.009025 + 0.002475} = \\frac{9025}{11500} = \\frac{361}{460} \\approx 0.785$.`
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
        num: 1, marks: 7, topic: 'PMF Normalisation, Expectation & Variance',
        prompt: `A discrete random variable $X$ takes values $x \\in \\{1, 2, 3, 4\\}$ with $P(X = x) = k x^2$.\n(a) [3m] Find the exact value of $k$.\n(b) [4m] Find exact values of $E(X)$, $\\text{Var}(X)$, and $\\text{Var}(3X - 5)$.`,
        solution: `(a) $k(1 + 4 + 9 + 16) = 30k = 1 \\implies k = \\frac{1}{30}$.\n(b) $E(X) = \\frac{1(1) + 2(4) + 3(9) + 4(16)}{30} = \\frac{100}{30} = \\frac{10}{3}$. $E(X^2) = \\frac{1 + 16 + 81 + 256}{30} = \\frac{354}{30} = \\frac{59}{5}$. $\\text{Var}(X) = \\frac{59}{5} - \\frac{100}{9} = \\frac{31}{45}$. $\\text{Var}(3X - 5) = 9\\text{Var}(X) = \\frac{31}{5}$.`
      },
      {
        num: 2, marks: 8, topic: 'Binomial Model Conditions & Calculations',
        prompt: `In a large batch of seeds, $30\\%$ fail to germinate. A gardener plants $n = 15$ seeds independently.\n(a) [2m] State two assumptions needed to model the number of non-germinating seeds $X$ by a binomial distribution.\n(b) [3m] Find $P(X = 4)$ and $P(2 \\le X \\le 6)$ to 4 d.p.\n(c) [3m] Find $P(X \\ge 5 \\mid X \\ge 3)$ to 3 s.f.`,
        solution: `(a) Each seed fails independently of others; constant probability $p = 0.30$ of failing for every seed.\n(b) $X \\sim B(15, 0.3)$. $P(X = 4) = \\binom{15}{4}(0.3)^4(0.7)^{11} \\approx 0.2186$. $P(2 \\le X \\le 6) = P(X \\le 6) - P(X \\le 1) \\approx 0.8689 - 0.0353 = 0.8336$.\n(c) $P(X \\ge 5 \\mid X \\ge 3) = \\frac{P(X \\ge 5)}{P(X \\ge 3)} = \\frac{1 - P(X \\le 4)}{1 - P(X \\le 2)} \\approx \\frac{1 - 0.5155}{1 - 0.1268} = \\frac{0.4845}{0.8732} \\approx 0.555$.`
      },
      {
        num: 3, marks: 8, topic: 'Unknown $n$ or $p$ in Binomial Distribution',
        prompt: `(a) [4m] For $X \\sim B(n, 0.2)$, find the least value of $n$ such that $P(X \\ge 1) > 0.99$.\n(b) [4m] For $Y \\sim B(10, p)$, given that $P(Y = 2) = P(Y = 3)$, find the exact value of $p$.`,
        solution: `(a) $1 - (0.8)^n > 0.99 \\implies (0.8)^n < 0.01 \\implies n > \\frac{\\ln 0.01}{\\ln 0.8} \\approx 20.64$, so least $n = 21$.\n(b) $\\binom{10}{2}p^2(1-p)^8 = \\binom{10}{3}p^3(1-p)^7 \\implies 45(1 - p) = 120p \\implies 165p = 45 \\implies p = \\frac{3}{11}$.`
      },
      {
        num: 4, marks: 9, topic: 'Mode of a Binomial Distribution',
        prompt: `A random variable $X$ follows $B(18, 0.35)$.\n(a) [5m] By solving the inequality $\\frac{P(X = k)}{P(X = k - 1)} > 1$, find the mode of $X$.\n(b) [4m] Find $E(X)$, $\\text{Var}(X)$, and $P(|X - E(X)| < 2)$ to 3 s.f.`,
        solution: `(a) $\\frac{P(X = k)}{P(X = k - 1)} = \\frac{19 - k}{k} \\cdot \\frac{0.35}{0.65} = \\frac{7(19 - k)}{13k} > 1 \\implies 133 - 7k > 13k \\implies 20k < 133 \\implies k \\le 6$. Thus $P(X=k)$ increases up to $k = 6$ and decreases thereafter; mode is $6$.\n(b) $E(X) = 18(0.35) = 6.3$; $\\text{Var}(X) = 6.3(0.65) = 4.095$. $|X - 6.3| < 2 \\iff 4.3 < X < 8.3 \\iff X \\in \\{5, 6, 7, 8\\}$. $P(5 \\le X \\le 8) = P(X \\le 8) - P(X \\le 4) \\approx 0.8609 - 0.1886 = 0.672$.`
      },
      {
        num: 5, marks: 9, topic: 'Game Payoff & Fair Game Expectation',
        prompt: `A player pays $\\$c$ to draw 2 balls without replacement from a box containing 4 gold balls and 6 silver balls. The player wins $\\$10$ for each gold ball drawn.\n(a) [5m] Construct the probability distribution of the number of gold balls $G$ drawn, and find $E(G)$ and $\\text{Var}(G)$.\n(b) [4m] Find the entry fee $c$ that makes this game fair, and find the standard deviation of the player's net profit.`,
        solution: `(a) $P(G=0) = \\frac{\\binom{6}{2}}{\\binom{10}{2}} = \\frac{15}{45} = \\frac{1}{3}$; $P(G=1) = \\frac{4 \\times 6}{45} = \\frac{8}{15}$; $P(G=2) = \\frac{\\binom{4}{2}}{45} = \\frac{2}{15}$. $E(G) = \\frac{8}{15} + \\frac{4}{15} = \\frac{4}{5} = 0.8$. $E(G^2) = \\frac{8}{15} + \\frac{8}{15} = \\frac{16}{15}$. $\\text{Var}(G) = \\frac{16}{15} - \\frac{16}{25} = \\frac{32}{75}$.\n(b) Net profit $W = 10G - c$. Fair game: $E(W) = 10(0.8) - c = 0 \\implies c = \\$8$. $\\text{SD}(W) = 10\\sqrt{\\frac{32}{75}} = 10\\cdot\\frac{4\\sqrt{2}}{5\\sqrt{3}} = \\frac{8\\sqrt{6}}{3} \\approx \\$6.53$.`
      },
      {
        num: 6, marks: 9, topic: 'Two-Stage Binomial Problem (Batches of Items)',
        prompt: `A bakery packs 12 tarts per box. Each tart independently has probability $0.1$ of being cracked. A box is rejected if it contains at least 2 cracked tarts.\n(a) [4m] Find the probability $q$ that a single box is rejected (to 4 d.p.).\n(b) [5m] A quality inspector checks 20 independent boxes. Find the probability that at most 5 boxes are rejected, and find the expected number of accepted boxes.`,
        solution: `(a) $X \\sim B(12, 0.1)$. $q = P(X \\ge 2) = 1 - (0.9)^{12} - 12(0.1)(0.9)^{11} \\approx 1 - 0.28243 - 0.37657 = 0.3410$.\n(b) Let $R \\sim B(20, 0.3410)$ be rejected boxes. $P(R \\le 5) \\approx 0.268$. Expected accepted boxes $= 20(1 - 0.3410) = 13.18$.`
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
        num: 1, marks: 7, topic: 'Solving for Unknowns in PMF via $E(X)$ and $\\text{Var}(X)$',
        prompt: `A discrete random variable $X$ takes values $-1, 0, 1, 2$ with probabilities $a, b, 0.3, c$ respectively. Given that $E(X) = 0.5$ and $E(X^2) = 1.5$.\n(a) [5m] Find the exact values of $a, b,$ and $c$.\n(b) [2m] Find $P(X^2 = 1)$.`,
        solution: `(a) Equations: $a + b + c = 0.7$; $-a + 0.3 + 2c = 0.5 \\implies 2c - a = 0.2$; $a + 0.3 + 4c = 1.5 \\implies a + 4c = 1.2$. Adding the last two gives $6c = 1.4 \\implies c = \\frac{7}{30}$, then $a = 2c - 0.2 = \\frac{4}{15}$, and $b = 0.7 - a - c = \\frac{1}{5}$.\n(b) $P(X^2 = 1) = P(X = -1) + P(X = 1) = \\frac{4}{15} + \\frac{3}{10} = \\frac{17}{30}$.`
      },
      {
        num: 2, marks: 8, topic: 'Distribution of $\\max(X_1, X_2)$ for Two Independent DRVs',
        prompt: `Two fair 4-sided dice numbered $1, 2, 3, 4$ are rolled independently. Let $M$ be the larger of the two numbers (or the common value if equal).\n(a) [4m] Find the probability distribution of $M$ using $P(M \\le m) = (m/4)^2$.\n(b) [4m] Compute exact values of $E(M)$ and $\\text{Var}(M)$.`,
        solution: `(a) $P(M = m) = \\frac{m^2 - (m-1)^2}{16} = \\frac{2m - 1}{16}$ for $m = 1, 2, 3, 4$, giving $\\frac{1}{16}, \\frac{3}{16}, \\frac{5}{16}, \\frac{7}{16}$.\n(b) $E(M) = \\frac{1(1) + 2(3) + 3(5) + 4(7)}{16} = \\frac{50}{16} = \\frac{25}{8}$. $E(M^2) = \\frac{1 + 12 + 45 + 112}{16} = \\frac{170}{16} = \\frac{85}{8}$. $\\text{Var}(M) = \\frac{85}{8} - \\frac{625}{64} = \\frac{55}{64}$.`
      },
      {
        num: 3, marks: 8, topic: 'Linear Combination & Difference of Independent Binomials',
        prompt: `Independent random variables $X \\sim B(10, 0.4)$ and $Y \\sim B(10, 0.4)$ represent the number of goals scored by two teams in 10 penalty kicks.\n(a) [3m] Explain why $X + Y \\sim B(20, 0.4)$ and find $P(X + Y = 8)$ to 4 d.p.\n(b) [5m] Find $E(X - Y)$, $\\text{Var}(X - Y)$, and explain why $X - Y$ does NOT follow a binomial distribution.`,
        solution: `(a) Both count independent Bernoulli($0.4$) trials, so $X + Y$ counts successes in $10 + 10 = 20$ independent trials $\\implies B(20, 0.4)$. $P(X + Y = 8) = \\binom{20}{8}(0.4)^8(0.6)^{12} \\approx 0.1797$.\n(b) $E(X - Y) = 4 - 4 = 0$; $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y) = 2.4 + 2.4 = 4.8$. $X - Y$ cannot be binomial because it takes negative values (from $-10$ to $10$).`
      },
      {
        num: 4, marks: 9, topic: 'Binomial with Random Parameter (Mixture)',
        prompt: `A box contains 3 fair coins and 1 biased coin with $P(\\text{Head}) = 0.8$. One coin is picked at random and tossed $n = 6$ times. Let $H$ be the number of heads.\n(a) [4m] Find $P(H = 6)$ to 4 d.p.\n(b) [5m] Given that all 6 tosses are heads, find the probability that the biased coin was chosen.`,
        solution: `(a) $P(H = 6) = \\frac{3}{4}(0.5)^6 + \\frac{1}{4}(0.8)^6 = 0.75(0.015625) + 0.25(0.262144) = 0.01171875 + 0.065536 = 0.0773$.\n(b) $P(\\text{Biased} \\mid H = 6) = \\frac{0.065536}{0.07725475} \\approx 0.848$.`
      },
      {
        num: 5, marks: 9, topic: 'Binomial Identity & Expectation of $1/(X + 1)$',
        prompt: `Let $X \\sim B(n, p)$ with $0 < p < 1$.\n(a) [5m] Using the identity $\\frac{1}{k + 1}\\binom{n}{k} = \\frac{1}{n + 1}\\binom{n + 1}{k + 1}$, prove that\n$$E\\!\\left(\\frac{1}{X + 1}\\right) = \\frac{1 - (1 - p)^{n + 1}}{(n + 1)p}.$$\n(b) [4m] Verify this formula directly for $n = 2, p = 0.5$ and compare $E\\!\\left(\\frac{1}{X + 1}\\right)$ with $\\frac{1}{E(X) + 1}$.`,
        solution: `(a) $E\\!\\left(\\frac{1}{X+1}\\right) = \\sum_{k=0}^n \\frac{1}{k+1}\\binom{n}{k}p^k(1-p)^{n-k} = \\frac{1}{(n+1)p}\\sum_{k=0}^n \\binom{n+1}{k+1}p^{k+1}(1-p)^{(n+1)-(k+1)} = \\frac{1 - (1-p)^{n+1}}{(n+1)p}$.\n(b) For $n=2, p=0.5$: $X \\in \\{0,1,2\\}$ with probs $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{4}$. Direct: $1(\\frac{1}{4}) + \\frac{1}{2}(\\frac{1}{2}) + \\frac{1}{3}(\\frac{1}{4}) = \\frac{7}{12}$. Formula: $\\frac{1 - 1/8}{3(0.5)} = \\frac{7/8}{3/2} = \\frac{7}{12}$. Meanwhile $\\frac{1}{E(X)+1} = \\frac{1}{2} < \\frac{7}{12}$ (illustrating $E[g(X)] \\neq g(E[X])$).`
      },
      {
        num: 6, marks: 9, topic: 'Airline Overbooking Decision Analysis',
        prompt: `A regional flight has 18 seats. Each ticketed passenger independently shows up with probability $0.9$. The airline sells 20 tickets.\n(a) [4m] Find the probability that at least one passenger who shows up has to be bumped (denied boarding).\n(b) [5m] Each ticket yields $\\$150$ revenue, and each bumped passenger costs the airline $\\$600$ in compensation. Find the airline's expected net revenue from selling 20 tickets, and compare it with selling only 18 tickets.`,
        solution: `(a) Let $S \\sim B(20, 0.9)$ be show-ups. Bumping occurs if $S \\ge 19$: $P(S = 19) + P(S = 20) = 20(0.9)^{19}(0.1) + (0.9)^{20} \\approx 0.27017 + 0.12158 = 0.3917$.\n(b) Expected bumped passengers $= 1\\cdot P(S=19) + 2\\cdot P(S=20) \\approx 0.27017 + 2(0.12158) = 0.5133$. Expected net revenue $= 20(150) - 600(0.5133) \\approx 3000 - 308.0 = \\$2692$. Selling 18 tickets gives guaranteed $18(150) = \\$2700$, so selling 20 tickets actually lowers expected net revenue by $\\$8$!`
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
        num: 1, marks: 7, topic: 'Standardisation & Inverse Normal',
        prompt: `The heights of adult plants follow $H \\sim N(42, 5^2)\\text{ cm}$.\n(a) [3m] Find $P(38 < H < 50)$ to 4 d.p.\n(b) [4m] Find the value of $h$ such that $P(H > h) = 0.15$, and find the interquartile range of $H$.`,
        solution: `(a) $P\\!\\left(\\frac{38 - 42}{5} < Z < \\frac{50 - 42}{5}\\right) = P(-0.8 < Z < 1.6) = \\Phi(1.6) - \\Phi(-0.8) \\approx 0.9452 - 0.2119 = 0.7333$.\n(b) $\\frac{h - 42}{5} = \\Phi^{-1}(0.85) \\approx 1.0364 \\implies h \\approx 47.18\\text{ cm}$. $\\text{IQR} = 2(0.6745)(5) \\approx 6.74\\text{ cm}$.`
      },
      {
        num: 2, marks: 8, topic: 'Finding Unknown $\\mu$ and $\\sigma$',
        prompt: `Battery lifetimes follow $T \\sim N(\\mu, \\sigma^2)$ hours. It is known that $20\\%$ of batteries last less than $18$ hours, and $10\\%$ last more than $30$ hours.\n(a) [5m] Find $\\mu$ and $\\sigma$ to 2 d.p.\n(b) [3m] Find the probability that a randomly selected battery lasts between $20$ and $25$ hours.`,
        solution: `(a) $\\frac{18 - \\mu}{\\sigma} = -0.8416$ and $\\frac{30 - \\mu}{\\sigma} = 1.2816$. Subtracting: $\\frac{12}{\\sigma} = 2.1232 \\implies \\sigma \\approx 5.65\\text{ h}$, $\\mu = 18 + 0.8416(5.6518) \\approx 22.76\\text{ h}$.\n(b) $P(20 < T < 25) = P(-0.488 < Z < 0.397) \\approx 0.654 - 0.313 = 0.341$.`
      },
      {
        num: 3, marks: 8, topic: 'Linear Combination of Independent Normals',
        prompt: `Independent normal variables $X \\sim N(50, 16)$ and $Y \\sim N(30, 9)$ represent the masses (in g) of two components.\n(a) [4m] Find $P(X + Y > 88)$ to 4 d.p.\n(b) [4m] Find $P(X > 2Y - 5)$ to 4 d.p.`,
        solution: `(a) $X + Y \\sim N(80, 16 + 9) = N(80, 25)$. $P(X + Y > 88) = P(Z > \\frac{88 - 80}{5}) = P(Z > 1.6) \\approx 0.0548$.\n(b) Let $D = X - 2Y \\sim N(50 - 60, 16 + 4(9)) = N(-10, 52)$. $P(D > -5) = P(Z > \\frac{-5 - (-10)}{\\sqrt{52}}) = P(Z > 0.6934) \\approx 0.2440$.`
      },
      {
        num: 4, marks: 9, topic: 'Distinguishing $nX$ vs $X_1 + \\dots + X_n$',
        prompt: `The mass of a standard apple follows $A \\sim N(150, 12^2)\\text{ g}$.\n(a) [4m] Four apples are chosen independently at random. Find the probability that their total mass exceeds $640\\text{ g}$.\n(b) [5m] Explain clearly why $P(A_1 + A_2 + A_3 + A_4 > 640)$ differs from $P(4A > 640)$, and compute $P(4A > 640)$ to illustrate.`,
        solution: `(a) $T = A_1 + A_2 + A_3 + A_4 \\sim N(600, 4(144)) = N(600, 576)$, $\\text{SD} = 24$. $P(T > 640) = P(Z > \\frac{40}{24}) = P(Z > 1.667) \\approx 0.0478$.\n(b) $4A$ scales ONE random apple by 4 (perfectly correlated copies), giving $\\text{Var}(4A) = 16\\text{Var}(A) = 2304$ ($\\text{SD} = 48$, twice as large as independent sum $T$ where random fluctuations partially cancel). $P(4A > 640) = P(A > 160) = P(Z > \\frac{10}{12}) = P(Z > 0.833) \\approx 0.2023$.`
      },
      {
        num: 5, marks: 9, topic: 'Conditional Probability & Normal + Binomial Combination',
        prompt: `The diameter $D$ of ball bearings follows $N(10.0, 0.2^2)\\text{ mm}$. A bearing is acceptable if $9.7 \\le D \\le 10.3$.\n(a) [4m] Find the probability $p$ that a randomly chosen bearing is acceptable.\n(b) [5m] Ten independent bearings are inspected. Find the exact probability (to 4 d.p.) that at least 8 of them are acceptable.`,
        solution: `(a) $p = P(-1.5 \\le Z \\le 1.5) = 2\\Phi(1.5) - 1 \\approx 2(0.93319) - 1 = 0.8664$.\n(b) Let $Y \\sim B(10, 0.8664)$ be acceptable bearings. $P(Y \\ge 8) = 1 - P(Y \\le 7) \\approx 0.8588$.`
      },
      {
        num: 6, marks: 9, topic: 'Symmetry & Truncated Conditional Normal',
        prompt: `Scores on a standardised test follow $X \\sim N(70, 10^2)$.\n(a) [4m] Find the value of $a$ such that $P(|X - 70| < a) = 0.90$.\n(b) [5m] Given that a student scored above $75$, find the probability that they scored above $85$.`,
        solution: `(a) $P(|Z| < a/10) = 0.90 \\implies \\Phi(a/10) = 0.95 \\implies a/10 \\approx 1.6449 \\implies a \\approx 16.45$.\n(b) $P(X > 85 \\mid X > 75) = \\frac{P(X > 85)}{P(X > 75)} = \\frac{P(Z > 1.5)}{P(Z > 0.5)} \\approx \\frac{0.06681}{0.30854} \\approx 0.2165$.`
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
        num: 1, marks: 7, topic: 'Mean-Variance Relation & Coefficient of Variation',
        prompt: `A machine fills bottles with volume $V \\sim N(\\mu, \\sigma^2)\\text{ ml}$, where $\\sigma = 0.04\\mu$.\n(a) [4m] Show that $P(V < 0.95\\mu)$ is independent of $\\mu$, and evaluate it to 4 d.p.\n(b) [3m] Find the value of $\\mu$ so that at most $2\\%$ of bottles contain less than $500\\text{ ml}$.`,
        solution: `(a) $P(V < 0.95\\mu) = P\\!\\left(Z < \\frac{0.95\\mu - \\mu}{0.04\\mu}\\right) = P(Z < -1.25) \\approx 0.1056$ (independent of $\\mu$).\n(b) $\\frac{500 - \\mu}{0.04\\mu} \\le -2.0537 \\implies 500 \\le \\mu(1 - 0.08215) = 0.91785\\mu \\implies \\mu \\ge 544.75\\text{ ml}$.`
      },
      {
        num: 2, marks: 8, topic: 'Packaging Clearance (Difference of Sum & Box)',
        prompt: `A shipping carton has internal length $L \\sim N(62, 0.8^2)\\text{ cm}$. Five books of thickness $B_i \\sim N(12, 0.3^2)\\text{ cm}$ (independent) are placed side by side inside the carton.\n(a) [5m] Find the probability that the 5 books do NOT fit inside the carton.\n(b) [3m] Find the probability that the remaining gap $L - \\sum_{i=1}^5 B_i$ is between $1\\text{ cm}$ and $3\\text{ cm}$.`,
        solution: `(a) Let $G = L - \\sum_{i=1}^5 B_i$. Mean $= 62 - 60 = 2$; $\\text{Var}(G) = 0.8^2 + 5(0.3^2) = 0.64 + 0.45 = 1.09$, $\\text{SD} = \\sqrt{1.09} \\approx 1.044$. Do not fit $\\iff G < 0$: $P(Z < \\frac{-2}{\\sqrt{1.09}}) = P(Z < -1.9157) \\approx 0.0277$.\n(b) $P(1 < G < 3) = P(-0.9578 < Z < 0.9578) \\approx 2(0.8309) - 1 = 0.6618$.`
      },
      {
        num: 3, marks: 8, topic: 'Comparing Two Independent Normal Samples',
        prompt: `The times (in minutes) taken by two runners $A$ and $B$ to finish a 10 km race are independent with $T_A \\sim N(48, 3^2)$ and $T_B \\sim N(50, 4^2)$.\n(a) [4m] Find the probability that $B$ beats $A$ in a single race.\n(b) [4m] Find the probability that in 3 independent races, the average time of $A$ is at least $1$ minute faster than the average time of $B$.`,
        solution: `(a) $T_B - T_A \\sim N(2, 16 + 9) = N(2, 25)$. $P(T_B < T_A) = P(Z < \\frac{0 - 2}{5}) = P(Z < -0.4) \\approx 0.3446$.\n(b) $\\bar{T}_B - \\bar{T}_A \\sim N(2, \\frac{25}{3})$. $P(\\bar{T}_B - \\bar{T}_A \\ge 1) = P(Z \\ge \\frac{1 - 2}{\\sqrt{25/3}}) = P(Z \\ge -0.3464) \\approx 0.6355$.`
      },
      {
        num: 4, marks: 9, topic: 'Non-Negativity Critique of Normal Model',
        prompt: `A commuter's waiting time $W$ (in minutes) is proposed to be modelled by $W \\sim N(4, 2.5^2)$.\n(a) [3m] Compute $P(W < 0)$ under this model and explain why a Normal distribution is flawed here.\n(b) [6m] If the total daily commute is $C = W_1 + W_2 + T$, where $W_1, W_2 \\sim N(4, 1^2)$ and train ride $T \\sim N(25, 2^2)$ are independent, find the latest departure time from home so the commuter arrives by 08:30 with probability at least $0.99$.`,
        solution: `(a) $P(W < 0) = P(Z < -1.6) \\approx 0.0548$ ($5.5\\%$). Waiting time cannot be negative, so assigning $5.5\\%$ probability to $W < 0$ makes the Normal model unrealistic.\n(b) $C \\sim N(33, 1 + 1 + 4) = N(33, 6)$. Need $c$ such that $P(C \\le c) = 0.99 \\implies c = 33 + 2.3263\\sqrt{6} \\approx 38.70\\text{ min}$. Depart by 07:51 (about 38.7 min before 08:30).`
      },
      {
        num: 5, marks: 9, topic: 'Normal Ratio / Percentage Difference',
        prompt: `Independent variables $X \\sim N(100, 10^2)$ and $Y \\sim N(80, 8^2)$ represent the selling prices (in dollars) of two stocks.\n(a) [4m] Find $P(X > 1.2 Y)$.\n(b) [5m] Find the probability that the two stock prices differ by less than $\\$15$.`,
        solution: `(a) $X - 1.2Y \\sim N(100 - 96, 100 + 1.44(64)) = N(4, 192.16)$. $P(X - 1.2Y > 0) = P(Z > \\frac{-4}{\\sqrt{192.16}}) = P(Z > -0.2886) \\approx 0.6135$.\n(b) $D = X - Y \\sim N(20, 164)$, $\\text{SD} = \\sqrt{164} \\approx 12.806$. $P(|D| < 15) = P(-15 < D < 15) = P(\\frac{-35}{12.806} < Z < \\frac{-5}{12.806}) = P(-2.733 < Z < -0.390) \\approx 0.3481 - 0.0031 = 0.3450$.`
      },
      {
        num: 6, marks: 9, topic: 'Finding Unknown Sample Size in Linear Combination',
        prompt: `Packets of sugar have masses $S \\sim N(500, 8^2)\\text{ g}$. A crate of mass $C \\sim N(1200, 25^2)\\text{ g}$ holds $n$ independent packets.\n(a) [4m] Express the mean and variance of the total mass $W = C + \\sum_{i=1}^n S_i$ in terms of $n$.\n(b) [5m] Find the largest integer $n$ such that the probability of the loaded crate exceeding $10\\,000\\text{ g}$ is less than $0.05$.`,
        solution: `(a) $E(W) = 1200 + 500n$; $\\text{Var}(W) = 625 + 64n$.\n(b) Need $\\frac{10000 - (1200 + 500n)}{\\sqrt{625 + 64n}} > 1.6449$. Test $n = 17$: $\\frac{8800 - 8500}{\\sqrt{625 + 1088}} = \\frac{300}{41.39} = 7.25 > 1.6449$ (valid). Test $n = 18$: $8800 - 9000 = -200 < 0$ (probability $> 0.5$). Thus largest $n = 17$.`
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
        num: 1, marks: 7, topic: 'Population vs Sample & Random Sampling Concepts',
        prompt: `A university with $20\\,000$ undergraduates wants to estimate the mean weekly study hours $\\mu$.\n(a) [3m] Explain clearly what is meant by a **random sample** of size $n = 80$ in this context.\n(b) [4m] A student proposes surveying the first $80$ students who enter the central library on a Sunday morning. Identify two sources of bias in this method and explain how they would distort the estimate of $\\mu$.`,
        solution: `(a) Every undergraduate has an equal probability of being selected, and selections are made independently (every subset of $80$ students is equally likely to be chosen).\n(b) 1. Selection/voluntary bias: students visiting the library on Sunday morning tend to study much more than average, systematically overestimating $\\mu$. 2. Undercoverage: students who study at home or in dorms have zero probability of selection.`
      },
      {
        num: 2, marks: 8, topic: 'Unbiased Estimates from Summary Statistics',
        prompt: `A random sample of $n = 25$ measurements of reaction time $x$ (in ms) gave $\\sum x = 6250$ and $\\sum x^2 = 1\\,568\\,500$.\n(a) [5m] Calculate the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$.\n(b) [3m] Explain why dividing $\\sum(x - \\bar{x})^2$ by $n - 1$ instead of $n$ is required for an unbiased estimate of $\\sigma^2$.`,
        solution: `(a) $\\bar{x} = \\frac{6250}{25} = 250\\text{ ms}$. $s^2 = \\frac{1}{24}\\left(1568500 - \\frac{6250^2}{25}\\right) = \\frac{1}{24}(1568500 - 1562500) = \\frac{6000}{24} = 250\\text{ ms}^2$.\n(b) Deviations $(x_i - \\bar{x})$ are measured from the sample mean $\\bar{x}$ (which minimises the sum of squares) rather than the true mean $\\mu$, so $\\frac{1}{n}\\sum(x_i - \\bar{x})^2$ systematically underestimates $\\sigma^2$ by a factor of $\\frac{n-1}{n}$. Dividing by $n - 1$ corrects this bias so $E(S^2) = \\sigma^2$.`
      },
      {
        num: 3, marks: 8, topic: 'Coded Data & Unbiased Estimates',
        prompt: `The masses $x$ (in grams) of a random sample of $40$ parcels are coded using $y = x - 500$, giving $\\sum y = 120$ and $\\sum y^2 = 2310$.\n(a) [5m] Find the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$ of $X$.\n(b) [3m] State the effect on $\\bar{x}$ and $s^2$ if every parcel mass were converted from grams to kilograms ($w = x / 1000$).`,
        solution: `(a) $\\bar{y} = \\frac{120}{40} = 3 \\implies \\bar{x} = 500 + 3 = 503\\text{ g}$. Variance is shift-invariant: $s_x^2 = s_y^2 = \\frac{1}{39}\\left(2310 - \\frac{120^2}{40}\\right) = \\frac{1950}{39} = 50\\text{ g}^2$.\n(b) $\\bar{w} = \\frac{\\bar{x}}{1000} = 0.503\\text{ kg}$; $s_w^2 = \\frac{s_x^2}{1000^2} = 5 \\times 10^{-5}\\text{ kg}^2$.`
      },
      {
        num: 4, marks: 9, topic: 'Exact Distribution of $\\bar{X}$ from Normal Population',
        prompt: `The lengths of metal rods follow $X \\sim N(80, 1.5^2)\\text{ cm}$.\n(a) [4m] A random sample of $n = 9$ rods is taken. State the exact distribution of $\\bar{X}$ and find $P(79.2 < \\bar{X} < 80.6)$.\n(b) [5m] Find the smallest sample size $n$ such that $P(|\\bar{X} - 80| < 0.5) > 0.95$.`,
        solution: `(a) $\\bar{X} \\sim N(80, 1.5^2/9) = N(80, 0.25)$ ($\\text{SD} = 0.5$). $P(79.2 < \\bar{X} < 80.6) = P(-1.6 < Z < 1.2) = \\Phi(1.2) - \\Phi(-1.6) \\approx 0.8849 - 0.0548 = 0.8301$.\n(b) $P\\!\\left(|Z| < \\frac{0.5}{1.5/\\sqrt{n}}\\right) = P\\!\\left(|Z| < \\frac{\\sqrt{n}}{3}\\right) > 0.95 \\implies \\frac{\\sqrt{n}}{3} > 1.960 \\implies \\sqrt{n} > 5.88 \\implies n > 34.57$, so smallest $n = 35$.`
      },
      {
        num: 5, marks: 9, topic: 'Central Limit Theorem (Non-Normal Population)',
        prompt: `The waiting time $T$ (in minutes) at a clinic has mean $\\mu = 14$ and standard deviation $\\sigma = 6$, with an unknown right-skewed distribution.\n(a) [5m] A random sample of $n = 64$ patients is observed. State the approximate distribution of the sample mean $\\bar{T}$, naming the theorem used, and find $P(\\bar{T} > 15.2)$.\n(b) [4m] Explain why we CANNOT use the same method to find $P(T > 15.2)$ for a single patient, and find the approximate probability that the total waiting time of the 64 patients is less than $840$ minutes.`,
        solution: `(a) By the Central Limit Theorem (since $n = 64$ is large), $\\bar{T} \\approx N(14, 6^2/64) = N(14, 0.5625)$ ($\\text{SD} = 0.75$). $P(\\bar{T} > 15.2) = P(Z > \\frac{1.2}{0.75}) = P(Z > 1.6) \\approx 0.0548$.\n(b) CLT applies only to sample means/sums of large $n$, not to a single observation $T$ whose distribution is skewed and unknown. For total $S = 64\\bar{T}$, $S < 840 \\iff \\bar{T} < 13.125$: $P(Z < \\frac{-0.875}{0.75}) = P(Z < -1.167) \\approx 0.1217$.`
      },
      {
        num: 6, marks: 9, topic: 'CLT Applied to Discrete Uniform / Die Rolls',
        prompt: `A fair 6-sided die is rolled $n = 50$ times independently. Each roll $X_i$ has $E(X_i) = 3.5$ and $\\text{Var}(X_i) = \\frac{35}{12}$.\n(a) [5m] Using the Central Limit Theorem, estimate the probability that the sample mean $\\bar{X}$ of the 50 rolls lies between $3.2$ and $3.8$.\n(b) [4m] Estimate the value $c$ such that there is a $90\\%$ chance the sum of the 50 rolls is at most $c$.`,
        solution: `(a) $\\bar{X} \\approx N\\!\\left(3.5, \\frac{35}{600}\\right) = N(3.5, 0.05833)$, $\\text{SD} \\approx 0.2415$. $P(3.2 < \\bar{X} < 3.8) \\approx P(-1.242 < Z < 1.242) \\approx 2(0.8929) - 1 = 0.7858$.\n(b) Sum $S \\approx N(175, 50 \\cdot \\frac{35}{12}) = N(175, 145.833)$, $\\text{SD} \\approx 12.076$. $c \\approx 175 + 1.2816(12.076) \\approx 190.5$.`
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
        num: 1, marks: 7, topic: 'Pooling Two Samples for Unbiased Estimates',
        prompt: `Sample 1 of size $n_1 = 20$ has $\\bar{x}_1 = 15$ and unbiased variance $s_1^2 = 10$. Sample 2 of size $n_2 = 30$ from the same population has $\\bar{x}_2 = 20$ and unbiased variance $s_2^2 = 15$.\n(a) [3m] Find $\\sum x$ and $\\sum x^2$ for each sample separately.\n(b) [4m] Combine both samples into one sample of size $50$, and compute the unbiased estimates of $\\mu$ and $\\sigma^2$ from the combined sample.`,
        solution: `(a) Sample 1: $\\sum x_1 = 300$, $\\sum x_1^2 = 19(10) + 20(15^2) = 190 + 4500 = 4690$. Sample 2: $\\sum x_2 = 600$, $\\sum x_2^2 = 29(15) + 30(20^2) = 435 + 12000 = 12435$.\n(b) Combined: $N = 50$, $\\sum x = 900 \\implies \\bar{x} = 18$. $\\sum x^2 = 17125$. $s^2 = \\frac{1}{49}\\left(17125 - \\frac{900^2}{50}\\right) = \\frac{17125 - 16200}{49} = \\frac{925}{49} \\approx 18.88$.`
      },
      {
        num: 2, marks: 8, topic: 'Removing an Outlier & Updating Unbiased Estimates',
        prompt: `A sample of $n = 16$ observations has mean $\\bar{x} = 25$ and unbiased variance $s^2 = 25$. It is later discovered that one observation $x = 40$ was recorded in error and must be deleted.\n(a) [4m] Find the new sample mean $\\bar{x}_{\\text{new}}$ of the remaining $15$ observations.\n(b) [4m] Find the new unbiased variance estimate $s^2_{\\text{new}}$ of the remaining $15$ observations.`,
        solution: `(a) Original $\\sum x = 16(25) = 400$. After removing $40$: $\\sum x_{\\text{new}} = 360$, so $\\bar{x}_{\\text{new}} = \\frac{360}{15} = 24$.\n(b) Original $\\sum x^2 = 15(25) + 16(25^2) = 375 + 10000 = 10375$. New $\\sum x_{\\text{new}}^2 = 10375 - 40^2 = 8775$. Thus $s^2_{\\text{new}} = \\frac{1}{14}\\left(8775 - 15(24^2)\\right) = \\frac{8775 - 8640}{14} = \\frac{135}{14} \\approx 9.64$.`
      },
      {
        num: 3, marks: 8, topic: 'Difference of Two Large-Sample Means (CLT)',
        prompt: `Call durations at Center A have mean $6.2\\text{ min}$ and standard deviation $2.4\\text{ min}$; at Center B they have mean $5.5\\text{ min}$ and standard deviation $2.0\\text{ min}$. Neither distribution is Normal. Independent random samples of $n_A = 64$ calls from A and $n_B = 100$ calls from B are taken.\n(a) [5m] Find the approximate probability that $\\bar{X}_A$ exceeds $\\bar{X}_B$ by more than $1.0$ minute.\n(b) [3m] Explain clearly why CLT is valid here and where independence is used.`,
        solution: `(a) By CLT, $\\bar{X}_A \\approx N(6.2, \\frac{5.76}{64}) = N(6.2, 0.09)$ and $\\bar{X}_B \\approx N(5.5, \\frac{4}{100}) = N(5.5, 0.04)$. Since independent, $\\bar{X}_A - \\bar{X}_B \\approx N(0.7, 0.13)$, $\\text{SD} \\approx 0.3606$. $P(\\bar{X}_A - \\bar{X}_B > 1.0) = P(Z > \\frac{0.3}{0.3606}) = P(Z > 0.8321) \\approx 0.2027$.\n(b) Both $n_A = 64$ and $n_B = 100$ are large ($\\ge 30$), so CLT gives approximate normality of each sample mean; independence between samples ensures $\\text{Var}(\\bar{X}_A - \\bar{X}_B) = \\text{Var}(\\bar{X}_A) + \\text{Var}(\\bar{X}_B)$ and normality of their difference.`
      },
      {
        num: 4, marks: 9, topic: 'Unbiasedness Proof for Weighted Estimators',
        prompt: `Let $X_1, X_2, X_3$ be independent observations from a population with unknown mean $\\mu$ and variance $\\sigma^2$. Consider two estimators of $\\mu$:\n$$\\hat{\\mu}_1 = \\frac{X_1 + X_2 + X_3}{3}, \\qquad \\hat{\\mu}_2 = \\frac{1}{2}X_1 + \\frac{1}{4}X_2 + \\frac{1}{4}X_3.$$\n(a) [3m] Show that BOTH $\\hat{\\mu}_1$ and $\\hat{\\mu}_2$ are unbiased estimators of $\\mu$.\n(b) [6m] Compute $\\text{Var}(\\hat{\\mu}_1)$ and $\\text{Var}(\\hat{\\mu}_2)$ in terms of $\\sigma^2$, and explain which estimator is preferable and why.`,
        solution: `(a) $E(\\hat{\\mu}_1) = \\frac{3\\mu}{3} = \\mu$; $E(\\hat{\\mu}_2) = (\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{4})\\mu = \\mu$. Both are unbiased.\n(b) $\\text{Var}(\\hat{\\mu}_1) = \\frac{3\\sigma^2}{9} = \\frac{1}{3}\\sigma^2 \\approx 0.333\\sigma^2$. $\\text{Var}(\\hat{\\mu}_2) = (\\frac{1}{4} + \\frac{1}{16} + \\frac{1}{16})\\sigma^2 = \\frac{3}{8}\\sigma^2 = 0.375\\sigma^2$. $\\hat{\\mu}_1$ (equal weights / sample mean) is preferable because it has strictly smaller variance (higher precision / efficiency).`
      },
      {
        num: 5, marks: 9, topic: 'CLT for Non-Linear Decision Threshold (Elevator Load)',
        prompt: `Adult passenger weights at a mall have mean $68\\text{ kg}$ and standard deviation $12\\text{ kg}$ (non-Normal). A service lift has a maximum safe load of $2600\\text{ kg}$.\n(a) [5m] If $36$ random adults board the lift, estimate the probability that the lift is overloaded.\n(b) [4m] Find the maximum number of adults $n$ (assumed large enough for CLT) that can board so that the overload probability does not exceed $0.01$.`,
        solution: `(a) $S = \\sum_{i=1}^{36} X_i \\approx N(36 \\times 68, 36 \\times 144) = N(2448, 5184)$, $\\text{SD} = 72$. $P(S > 2600) \\approx P(Z > \\frac{152}{72}) = P(Z > 2.111) \\approx 0.0174$.\n(b) Need $\\frac{2600 - 68n}{12\\sqrt{n}} \\ge 2.3263$. Test $n = 35$: $\\frac{2600 - 2380}{12\\sqrt{35}} = \\frac{220}{70.99} = 3.10 > 2.3263$ (safe). Test $n = 36$: $z = 2.111 < 2.3263$ (unsafe). Maximum $n = 35$.`
      },
      {
        num: 6, marks: 9, topic: 'Combining Sample Means & Repeated Sampling Probability',
        prompt: `A machine produces bolts whose lengths have $\\mu = 50\\text{ mm}$ and $\\sigma = 1.2\\text{ mm}$ (unknown distribution). Every hour, a quality engineer takes a random sample of $n = 36$ bolts and flags the machine if $|\\bar{X} - 50| > 0.35\\text{ mm}$.\n(a) [4m] Estimate the probability $p$ that the machine is flagged in a single hour when operating normally.\n(b) [5m] Over an 8-hour shift (8 independent samples), estimate the probability that the machine is flagged at least twice.`,
        solution: `(a) By CLT, $\\bar{X} \\approx N(50, 1.44/36) = N(50, 0.04)$ ($\\text{SD} = 0.2$). $p = P(|Z| > \\frac{0.35}{0.2}) = 2P(Z > 1.75) \\approx 2(0.04006) = 0.0801$.\n(b) Let $F \\sim B(8, 0.0801)$ be flags in 8 hours. $P(F \\ge 2) = 1 - (0.9199)^8 - 8(0.0801)(0.9199)^7 \\approx 1 - 0.5130 - 0.3574 = 0.1296$.`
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
        num: 1, marks: 7, topic: 'One-Tailed $z$-Test (Normal, Known $\\sigma$)',
        prompt: `A beverage manufacturer claims its cans contain a mean volume of $330\\text{ ml}$. Volumes are known to follow a Normal distribution with $\\sigma = 4.5\\text{ ml}$. A consumer watchdog suspects the cans are underfilled and tests a random sample of $n = 25$ cans, finding $\\bar{x} = 328.1\\text{ ml}$.\n(a) [5m] Carry out an appropriate hypothesis test at the $5\\%$ level of significance, stating hypotheses, $p$-value, and conclusion in context.\n(b) [2m] State whether your conclusion would change at the $1\\%$ significance level.`,
        solution: `(a) $H_0: \\mu = 330$, $H_1: \\mu < 330$ (1-tail, $\\alpha = 0.05$). Under $H_0$, $\\bar{X} \\sim N(330, 4.5^2/25) = N(330, 0.81)$. $z = \\frac{328.1 - 330}{0.9} = -2.111$. $p$-value $= P(Z < -2.111) \\approx 0.0174 < 0.05$. Reject $H_0$: sufficient evidence at $5\\%$ level that mean volume is less than $330\\text{ ml}$.\n(b) At $1\\%$ level, $p = 0.0174 > 0.01$, so we would NOT reject $H_0$; conclusion changes.`
      },
      {
        num: 2, marks: 8, topic: 'Two-Tailed $z$-Test (Large Sample, Unknown $\\sigma$)',
        prompt: `A courier service claims its mean delivery time is $45\\text{ minutes}$. A random sample of $n = 50$ deliveries yields $\\sum x = 2340$ and $\\sum x^2 = 112\\,450$.\n(a) [3m] Compute unbiased estimates of the population mean and variance.\n(b) [5m] Test at the $5\\%$ significance level whether the true mean delivery time differs from $45\\text{ minutes}$, stating clearly where the Central Limit Theorem is used.`,
        solution: `(a) $\\bar{x} = \\frac{2340}{50} = 46.8$; $s^2 = \\frac{1}{49}\\left(112450 - \\frac{2340^2}{50}\\right) = \\frac{2938}{49} \\approx 59.959$.\n(b) $H_0: \\mu = 45$, $H_1: \\mu \\neq 45$ (2-tail, $\\alpha = 0.05$). By CLT ($n = 50$ large), $\\bar{X} \\approx N(45, s^2/50)$ under $H_0$. $z = \\frac{46.8 - 45}{\\sqrt{59.959/50}} = \\frac{1.8}{1.0951} = 1.644$. $p$-value $= 2P(Z > 1.644) \\approx 0.100 > 0.05$. Do NOT reject $H_0$: insufficient evidence that mean delivery time differs from $45$ min.`
      },
      {
        num: 3, marks: 8, topic: 'Critical Region in Terms of $\\bar{x}$',
        prompt: `The breaking strength of cables follows $N(\\mu, 12^2)\\text{ kN}$. A supplier claims $\\mu = 200\\text{ kN}$. An engineer tests $H_0: \\mu = 200$ against $H_1: \\mu < 200$ at the $2\\%$ significance level using a random sample of $n = 36$ cables.\n(a) [5m] Find the critical region for the sample mean $\\bar{x}$.\n(b) [3m] If the sample gives $\\sum(x - 200) = -162$, state your conclusion without recalculating a $z$-statistic.`,
        solution: `(a) Under $H_0$, $\\bar{X} \\sim N(200, 12^2/36) = N(200, 4)$ ($\\text{SD} = 2$). Critical $z$ for lower $2\\%$: $z_{\\text{crit}} = -2.0537$. Reject $H_0$ if $\\bar{x} \\le 200 - 2.0537(2) = 195.89\\text{ kN}$.\n(b) $\\bar{x} = 200 + \\frac{-162}{36} = 195.5 \\le 195.89$, which lies inside the critical region $\\implies$ reject $H_0$.`
      },
      {
        num: 4, marks: 9, topic: 'Interpreting Significance Level & $p$-Value',
        prompt: `A researcher tests $H_0: \\mu = 100$ against $H_1: \\mu > 100$ at the $5\\%$ significance level and obtains a $p$-value of $0.032$.\n(a) [3m] Explain in plain language what the $5\\%$ significance level represents in this test.\n(b) [3m] Explain precisely what the $p$-value of $0.032$ means.\n(c) [3m] A colleague claims: "A $p$-value of $0.032$ means there is a $3.2\\%$ probability that $H_0$ is true." Explain why this statement is incorrect.`,
        solution: `(a) The $5\\%$ significance level is the probability of wrongly rejecting $H_0$ (concluding $\\mu > 100$) when in fact $H_0$ ($\\mu = 100$) is true.\n(b) Assuming $H_0: \\mu = 100$ is true, $0.032$ is the probability of observing a sample mean at least as large as the one actually obtained purely by random chance.\n(c) $H_0$ is either true or false (not a random event with a probability here); the $p$-value is $P(\\text{data this extreme} \\mid H_0 \\text{ true})$, NOT $P(H_0 \\text{ true} \\mid \\text{data})$.`
      },
      {
        num: 5, marks: 9, topic: 'Coded Data Hypothesis Test',
        prompt: `A factory claims its packets of coffee have mean mass $250\\text{ g}$. A random sample of $n = 60$ packets is weighed, and $y = x - 250$ gives $\\sum y = -90$ and $\\sum y^2 = 1650$.\n(a) [4m] Find unbiased estimates of the population mean and variance of packet masses.\n(b) [5m] Test at the $1\\%$ significance level whether the mean mass is less than $250\\text{ g}$.`,
        solution: `(a) $\\bar{y} = -1.5 \\implies \\bar{x} = 248.5\\text{ g}$. $s^2 = \\frac{1}{59}\\left(1650 - \\frac{(-90)^2}{60}\\right) = \\frac{1515}{59} \\approx 25.678\\text{ g}^2$.\n(b) $H_0: \\mu = 250$, $H_1: \\mu < 250$ (1-tail, $\\alpha = 0.01$). By CLT, $z = \\frac{248.5 - 250}{\\sqrt{25.678/60}} = \\frac{-1.5}{0.6542} = -2.293$. $p$-value $= P(Z < -2.293) \\approx 0.0109 > 0.01$ (or compare $-2.293 > -2.326$). Do NOT reject $H_0$ at the $1\\%$ level.`
      },
      {
        num: 6, marks: 9, topic: 'Finding Unknown Parameter $\\mu_0$ for Borderline Rejection',
        prompt: `The reaction time of a sensor is Normally distributed with $\\sigma = 8\\text{ ms}$. A random sample of $n = 16$ sensors gives $\\bar{x} = 115\\text{ ms}$.\n(a) [5m] For a two-tailed test of $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$ at the $5\\%$ significance level, find the exact range of values of $\\mu_0$ for which $H_0$ would NOT be rejected.\n(b) [4m] If instead a one-tailed test $H_1: \\mu < \\mu_0$ is conducted at the $5\\%$ level, find the set of values of $\\mu_0$ for which $H_0$ WOULD be rejected.`,
        solution: `(a) Standard error $= \\frac{8}{\\sqrt{16}} = 2$. Do not reject $H_0 \\iff \\left|\\frac{115 - \\mu_0}{2}\\right| < 1.960 \\iff |115 - \\mu_0| < 3.92 \\implies 111.08 < \\mu_0 < 118.92$.\n(b) Reject $H_0$ ($H_1: \\mu < \\mu_0$) $\\iff \\frac{115 - \\mu_0}{2} \\le -1.6449 \\iff 115 - \\mu_0 \\le -3.29 \\implies \\mu_0 \\ge 118.29$.`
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
        num: 1, marks: 7, topic: 'Unknown $\\sigma$ Bound for Rejection',
        prompt: `Battery life is Normally distributed with unknown standard deviation $\\sigma$. A random sample of $n = 25$ batteries gives $\\bar{x} = 48.2\\text{ hours}$. An engineer tests $H_0: \\mu = 50$ against $H_1: \\mu < 50$ at the $5\\%$ significance level.\n(a) [5m] Assuming $\\sigma$ were known, find the range of values of $\\sigma$ for which $H_0$ would be rejected.\n(b) [2m] Explain why a smaller $\\sigma$ makes it easier to reject $H_0$ for the same observed $\\bar{x}$.`,
        solution: `(a) Reject $H_0 \\iff \\frac{48.2 - 50}{\\sigma / 5} \\le -1.6449 \\iff \\frac{-9}{\\sigma} \\le -1.6449 \\iff \\sigma \\le \\frac{9}{1.6449} \\approx 5.47\\text{ hours}$ (with $\\sigma > 0$).\n(b) Smaller $\\sigma$ means less random noise (smaller standard error $\\sigma/\\sqrt{n}$), so the same observed shortfall of $1.8$ hours represents more standard errors away from $\\mu_0$.`
      },
      {
        num: 2, marks: 8, topic: 'One-Tailed vs Two-Tailed Discrepancy',
        prompt: `A random sample of $n = 64$ observations from a population with $\\sigma = 10$ gives $\\bar{x} = 52.3$.\n(a) [4m] Test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ significance level, and also against $H_1: \\mu \\neq 50$ at the $5\\%$ level.\n(b) [4m] Explain why the two tests give different conclusions here, and state the rule governing when a one-tailed test is valid.`,
        solution: `(a) $z = \\frac{52.3 - 50}{10/8} = 1.84$. For 1-tail ($H_1: \\mu > 50$): $p = P(Z > 1.84) = 0.0329 < 0.05 \\implies$ reject $H_0$. For 2-tail ($H_1: \\mu \\neq 50$): $p = 2(0.0329) = 0.0658 > 0.05 \\implies$ do NOT reject $H_0$.\n(b) A two-tailed test splits the $5\\%$ rejection probability across both tails ($2.5\\%$ each, critical $|z| = 1.96$), requiring stronger evidence than a one-tailed test (critical $z = 1.645$). A one-tailed test must be chosen BEFORE seeing the data based on domain theory/claim direction, never after inspecting $\\bar{x}$.`
      },
      {
        num: 3, marks: 8, topic: 'Minimum Sample Size to Reject $H_0$',
        prompt: `A process has known $\\sigma = 6$. In a test of $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ at the $1\\%$ significance level, the sample mean is observed to be $\\bar{x} = 102.5$.\n(a) [5m] Find the least sample size $n$ for which this sample mean $\\bar{x} = 102.5$ would lead to rejecting $H_0$.\n(b) [3m] Explain why, when $n$ is large, we do not need to assume the underlying population is Normal.`,
        solution: `(a) Reject $H_0 \\iff \\frac{102.5 - 100}{6/\\sqrt{n}} \\ge 2.5758 \\iff \\sqrt{n} \\ge \\frac{6(2.5758)}{2.5} = 6.182 \\implies n \\ge 38.22$. Least integer $n = 39$.\n(b) By the Central Limit Theorem, for large $n$ ($n \\ge 30$), $\\bar{X}$ is approximately Normal regardless of the shape of the underlying population distribution.`
      },
      {
        num: 4, marks: 9, topic: 'Hypothesis Test on Paired Differences',
        prompt: `To test whether a new study app improves math test scores, $n = 40$ students take a test before and after using the app. Let $d = \\text{after} - \\text{before}$. The differences give $\\sum d = 140$ and $\\sum d^2 = 2490$.\n(a) [4m] Find unbiased estimates of the mean difference $\\mu_D$ and variance $\\sigma_D^2$.\n(b) [5m] Test at the $1\\%$ significance level whether the app increases mean scores, stating your conclusion clearly.`,
        solution: `(a) $\\bar{d} = \\frac{140}{40} = 3.5$; $s_d^2 = \\frac{1}{39}\\left(2490 - \\frac{140^2}{40}\\right) = \\frac{2000}{39} \\approx 51.282$.\n(b) $H_0: \\mu_D = 0$, $H_1: \\mu_D > 0$ (1-tail, $\\alpha = 0.01$). By CLT ($n = 40$ large), $z = \\frac{3.5 - 0}{\\sqrt{51.282/40}} = \\frac{3.5}{1.1323} = 3.091$. $p$-value $= P(Z > 3.091) \\approx 0.0010 < 0.01$. Reject $H_0$: strong evidence at $1\\%$ level that the app increases mean scores.`
      },
      {
        num: 5, marks: 9, topic: 'Finding $k$ in a Range of Significance Levels',
        prompt: `A random sample of $n = 36$ items from $N(\\mu, 9^2)$ has sample mean $\\bar{x} = 72.7$. A two-tailed test of $H_0: \\mu = 70$ vs $H_1: \\mu \\neq 70$ is performed at the $\\alpha\\%$ significance level.\n(a) [4m] Find the exact $p$-value of the test (to 4 d.p.).\n(b) [5m] State the set of values of $\\alpha$ for which $H_0$ is rejected, and explain what happens to the $p$-value if the same $\\bar{x} = 72.7$ had come from a sample of size $n = 144$ instead.`,
        solution: `(a) $z = \\frac{72.7 - 70}{9/6} = \\frac{2.7}{1.5} = 1.80$. $p$-value $= 2P(Z > 1.80) \\approx 2(0.03593) = 0.0719$.\n(b) Reject $H_0$ iff $\\alpha \\ge 7.19$ (i.e. significance level $\\ge 7.19\\%$). If $n = 144$ ($4\\times$ larger), standard error halves to $0.75$, so $z$ doubles to $3.60$ and $p$-value drops sharply to $2P(Z > 3.60) \\approx 0.00032$.`
      },
      {
        num: 6, marks: 9, topic: 'Critiquing a Flawed Test Procedure',
        prompt: `A factory manager wants to test whether the mean weight of widgets differs from $50\\text{ g}$. She weighs $n = 10$ widgets from a strongly right-skewed distribution (unknown $\\sigma$), computes $\\bar{x} = 52.1, s = 3.2$, calculates $z = \\frac{52.1 - 50}{3.2/\\sqrt{10}} = 2.075$, and rejects $H_0$ at the $5\\%$ level.\n(a) [5m] Identify TWO statistical flaws in the manager's procedure and explain why each invalidates her $z$-test.\n(b) [4m] Describe clearly what changes the manager must make so that a valid $z$-test can be conducted.`,
        solution: `(a) Flaw 1: Sample size $n = 10$ is too small for the Central Limit Theorem to apply to a strongly skewed population, so $\\bar{X}$ is NOT approximately Normal. Flaw 2: Population variance $\\sigma^2$ is unknown and estimated by $s^2$ from only $n = 10$ observations, making the normal $z$-approximation unreliable.\n(b) Collect a random sample of sufficiently large size (e.g. $n \\ge 30$ or larger given strong skewness) so that CLT justifies $\\bar{X} \\approx N(\\mu, \\sigma^2/n)$ and $s^2$ is a reliable estimate of $\\sigma^2$ for the large-sample $z$-test.`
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
        num: 1, marks: 7, topic: 'PMCC $r$ & Least-Squares Line from Summary Stats',
        prompt: `For $n = 10$ pairs of $(x, y)$ representing study hours ($x$) and exam score ($y$), summary statistics are:\n$$\\sum x = 50, \\quad \\sum y = 680, \\quad \\sum x^2 = 310, \\quad \\sum y^2 = 48\\,400, \\quad \\sum xy = 3700.$$\n(a) [4m] Calculate the product moment correlation coefficient $r$ to 4 d.p. and interpret its value in context.\n(b) [3m] Find the equation of the regression line of $y$ on $x$.`,
        solution: `(a) $S_{xx} = 310 - \\frac{50^2}{10} = 60$; $S_{yy} = 48400 - \\frac{680^2}{10} = 2160$; $S_{xy} = 3700 - \\frac{50(680)}{10} = 300$. $r = \\frac{300}{\\sqrt{60 \\times 2160}} = \\frac{300}{360} = \\frac{5}{6} \\approx 0.8333$. Strong positive linear correlation between study hours and exam score.\n(b) $b = \\frac{S_{xy}}{S_{xx}} = \\frac{300}{60} = 5$; $a = \\bar{y} - b\\bar{x} = 68 - 5(5) = 43$. Line: $y = 43 + 5x$.`
      },
      {
        num: 2, marks: 8, topic: 'Interpreting Slope, Intercept & Reliability of Predictions',
        prompt: `A regression line of monthly electricity bill $y$ (in dollars) on average daily air-con hours $x$ (observed for $2 \\le x \\le 10$) is $y = 42 + 11.5x$ with $r = 0.94$.\n(a) [3m] Interpret the gradient $11.5$ and the intercept $42$ in context.\n(b) [5m] Estimate $y$ when $x = 6$ and when $x = 20$. Comment on the reliability of each estimate.`,
        solution: `(a) Gradient $11.5$: each additional daily hour of air-con is associated with an estimated $\\$11.50$ increase in monthly bill. Intercept $42$: estimated baseline monthly bill is $\\$42$ when air-con is used $0$ hours/day (other appliances/fixed charges).\n(b) At $x = 6$: $\\hat{y} = 42 + 69 = \\$111$ (reliable: interpolation within $[2, 10]$ and strong $|r| = 0.94$). At $x = 20$: $\\hat{y} = \\$272$ (unreliable: severe extrapolation far outside $[2, 10]$; linear trend may not hold).`
      },
      {
        num: 3, marks: 8, topic: 'Linearisation of Exponential Model $y = a e^{bx}$',
        prompt: `Data $(t, P)$ for bacterial population $P$ at time $t$ is suspected to follow $P = a e^{bt}$. Taking natural logarithms gives a linear regression of $\\ln P$ on $t$: $\\ln P = 2.30 + 0.45t$ with $r = 0.996$.\n(a) [4m] Find the values of $a$ and $b$ (to 3 s.f.) and express $P$ in terms of $t$.\n(b) [4m] Estimate $P$ when $t = 4$ (assuming $t = 4$ is within the data range), and explain why comparing $|r|$ of $(t, \\ln P)$ against $(t, P)$ helps select the better model.`,
        solution: `(a) $\\ln a = 2.30 \\implies a = e^{2.30} \\approx 9.97$; $b = 0.45$. Thus $P = 9.97 e^{0.45t}$.\n(b) At $t = 4$: $P = e^{2.30 + 1.80} = e^{4.10} \\approx 60.3$. Comparing $|r|$ measures how closely the transformed points $(t, \\ln P)$ lie on a straight line compared to the raw points $(t, P)$; $|r|$ closer to $1$ indicates a better linear fit in that transformed space.`
      },
      {
        num: 4, marks: 9, topic: 'Properties of Least-Squares Line & Mean Point $(\\bar{x}, \\bar{y})$',
        prompt: `A dataset of $n = 8$ points has $\\bar{x} = 12$ and regression line of $y$ on $x$ given by $y = 4 + 2.5x$.\n(a) [3m] Find $\\bar{y}$ and explain the geometric property used.\n(b) [3m] If every $x$-value is doubled and every $y$-value is increased by $10$, state the exact effect on $r$ and find the new regression line of $y'$ on $x'$.\n(c) [3m] Explain why the regression line of $y$ on $x$ is chosen to minimise $\\sum(y_i - \\hat{y}_i)^2$ rather than horizontal residuals.`,
        solution: `(a) The regression line always passes through $(\\bar{x}, \\bar{y})$, so $\\bar{y} = 4 + 2.5(12) = 34$.\n(b) $r$ is invariant under positive linear scaling/shifting, so $r$ is unchanged. With $x' = 2x$ ($x = x'/2$) and $y' = y + 10$: $y' - 10 = 4 + 2.5(x'/2) \\implies y' = 14 + 1.25x'$.\n(c) We predict $y$ from a given $x$, so we minimise the sum of squared vertical prediction errors $(y_i - \\hat{y}_i)^2$ in the response variable $y$.`
      },
      {
        num: 5, marks: 9, topic: 'Scatter Diagram, Non-Linearity & Outliers',
        prompt: `(a) [4m] Give a concrete example of 5 points $(x, y)$ that have an exact deterministic relationship $y = x^2$ yet have $r = 0$, and explain what this shows about $r$.\n(b) [5m] A scatter diagram of $12$ data points shows a tight positive linear trend except for one extreme outlier far below the line at the largest $x$-value. State how removing this outlier will affect (i) $r$, and (ii) the gradient of the regression line of $y$ on $x$.`,
        solution: `(a) Points $(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)$: $\\bar{x} = 0$ and $\\sum xy = -8 - 1 + 0 + 1 + 8 = 0 \\implies r = 0$. This shows $r$ only measures LINEAR association; $r = 0$ does not mean no relationship exists.\n(b) (i) Removing the outlier brings the remaining points much closer to a straight line, so $r$ increases (closer to $1$). (ii) The low outlier at large $x$ was pulling the right end of the line downward, so removing it increases the gradient.`
      },
      {
        num: 6, marks: 9, topic: 'Linearisation of Power Model $y = a x^b$',
        prompt: `An engineer collects data on wind speed $v$ and turbine power $W$ and models it by $W = a v^b$.\n(a) [3m] Show how to transform $W = a v^b$ into a linear equation in $\\ln v$ and $\\ln W$.\n(b) [6m] Given that the regression line of $\\ln W$ on $\\ln v$ passes through $(2.0, 4.5)$ and $(3.0, 7.4)$, find the values of $a$ and $b$ (to 3 s.f.), and estimate $W$ when $v = 10$.`,
        solution: `(a) Taking $\\ln$ of both sides: $\\ln W = \\ln a + b\\ln v$, which is linear in $Y = \\ln W$ and $X = \\ln v$ with slope $b$ and intercept $\\ln a$.\n(b) Slope $b = \\frac{7.4 - 4.5}{3.0 - 2.0} = 2.90$. Intercept $\\ln a = 4.5 - 2.9(2.0) = -1.30 \\implies a = e^{-1.30} \\approx 0.273$. At $v = 10$: $W = 0.2725(10)^{2.90} \\approx 216$ (or $\\ln W = -1.30 + 2.90\\ln 10 \\approx 5.3775 \\implies W \\approx 216$).`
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
        num: 1, marks: 7, topic: 'Regression of $y$ on $x$ vs Regression of $x$ on $y$',
        prompt: `For a bivariate dataset, the regression line of $y$ on $x$ is $y = 2 + 0.8x$, and the regression line of $x$ on $y$ is $x = 1 + 0.45y$.\n(a) [4m] Find the exact coordinates of $(\\bar{x}, \\bar{y})$.\n(b) [3m] Using $r^2 = b_{yx} b_{xy}$, find the exact value of the product moment correlation coefficient $r$ (explaining the sign of $r$).`,
        solution: `(a) Both lines intersect at $(\\bar{x}, \\bar{y})$: substitute $y = 2 + 0.8x$ into $x = 1 + 0.45(2 + 0.8x) = 1.9 + 0.36x \\implies 0.64x = 1.9 \\implies \\bar{x} = \\frac{190}{64} = \\frac{95}{32} = 2.96875$; $\\bar{y} = 2 + 0.8(2.96875) = 4.375$.\n(b) $r^2 = (0.8)(0.45) = 0.36$. Since both gradients are positive, $r = +0.6$.`
      },
      {
        num: 2, marks: 8, topic: 'When to Use $y$ on $x$ vs $x$ on $y$ for Prediction',
        prompt: `In an experiment, a chemist sets controlled temperatures $T$ ($20^\\circ\\text{C}, 30^\\circ\\text{C}, \\dots, 80^\\circ\\text{C}$) and measures the resulting yield $Y$ (random variable). The regression line of $Y$ on $T$ is $Y = 12 + 0.75T$ with $r = 0.96$.\n(a) [4m] Estimate the temperature $T$ needed to achieve a yield of $Y = 54$, and explain why we use the $Y$-on-$T$ line rather than fitting a $T$-on-$Y$ line here.\n(b) [4m] If instead BOTH $X$ and $Y$ were random variables (e.g. height and weight), explain why we should fit $X$ on $Y$ to predict $X$ from $Y$.`,
        solution: `(a) $54 = 12 + 0.75T \\implies T = \\frac{42}{0.75} = 56^\\circ\\text{C}$. Because $T$ is a controlled (non-random, independent) variable set by the chemist, only $Y$ has random error, so the $Y$-on-$T$ line is the only valid regression line (valid to invert when $|r|$ is close to $1$).\n(b) When both $X$ and $Y$ are random variables, minimising horizontal errors $\\sum(x_i - \\hat{x}_i)^2$ gives a different line ($X$ on $Y$) that is optimal for predicting $X$ given $Y$.`
      },
      {
        num: 3, marks: 8, topic: 'Choosing Between Competing Non-Linear Models',
        prompt: `An analyst fits three models to positive data $(x, y)$ where $y$ increases at a decreasing rate as $x$ increases:\n- Model 1: $y = a + bx$ ($r_1 = 0.941$)\n- Model 2: $y = a + b\\ln x$ ($r_2 = 0.994$)\n- Model 3: $y = a + b x^2$ ($r_3 = 0.882$)\n(a) [4m] Explain, both from the shape of the scatter diagram and from the $r$-values, why Model 2 is the most suitable.\n(b) [4m] Given Model 2 yields $y = 5.2 + 8.4\\ln x$, find the predicted value of $x$ when $y = 22$, and explain why Model 3 is structurally inconsistent with the scatter shape.`,
        solution: `(a) $y = a + b\\ln x$ ($b > 0$) is concave down (increases at a decreasing rate), matching the scatter shape, and has $|r_2| = 0.994$ closest to $1$.\n(b) $5.2 + 8.4\\ln x = 22 \\implies \\ln x = \\frac{16.8}{8.4} = 2 \\implies x = e^2 \\approx 7.39$. Model 3 ($a + bx^2$ with $b > 0$) is concave up (increases at an INCREASING rate), contradicting the observed curve.`
      },
      {
        num: 4, marks: 9, topic: 'Effect of Adding a Point on $(\\bar{x}, \\bar{y})$ and $r$',
        prompt: `A dataset of $n = 9$ points has $\\sum x = 45, \\sum y = 90, \\sum x^2 = 285, \\sum y^2 = 1044, \\sum xy = 522$.\n(a) [4m] Calculate $r$ and the regression line of $y$ on $x$ for these $9$ points.\n(b) [5m] A 10th point $(5, 10)$ is added to the dataset. Without recomputing from scratch, explain what happens to $(\\bar{x}, \\bar{y})$, $S_{xx}, S_{yy}, S_{xy}$, $r$, and the regression line.`,
        solution: `(a) $\\bar{x} = 5, \\bar{y} = 10$. $S_{xx} = 285 - 225 = 60$; $S_{yy} = 1044 - 900 = 144$; $S_{xy} = 522 - 450 = 72$. $r = \\frac{72}{\\sqrt{60 \\times 144}} = \\frac{72}{12\\sqrt{60}} = \\frac{6}{2\\sqrt{15}} = \\frac{3}{\\sqrt{15}} \\approx 0.7746$. Line: $b = \\frac{72}{60} = 1.2$, $a = 10 - 1.2(5) = 4 \\implies y = 4 + 1.2x$.\n(b) The 10th point $(5, 10)$ IS literally $(\\bar{x}, \\bar{y})$! Adding $(\\bar{x}, \\bar{y})$ adds $0$ to $(x - \\bar{x})$ and $(y - \\bar{y})$, so $\\bar{x}, \\bar{y}, S_{xx}, S_{yy}, S_{xy}, r$, and the regression line are ALL completely unchanged!`
      },
      {
        num: 5, marks: 9, topic: 'Reciprocal Transformation $y = \\frac{1}{ax + b}$',
        prompt: `A chemical reaction rate $y$ and concentration $x$ are believed to satisfy $y = \\frac{1}{ax + b}$.\n(a) [3m] State the linearised form and identify the variables to regress.\n(b) [6m] For $n = 6$ observations, let $u = \\frac{1}{y}$. Given $\\sum x = 18$, $\\sum u = 30$, $\\sum x^2 = 74$, and $\\sum xu = 120$, find $a$ and $b$, and predict $y$ when $x = 4$.`,
        solution: `(a) $\\frac{1}{y} = ax + b$, so regress $u = \\frac{1}{y}$ on $x$ (slope $a$, intercept $b$).\n(b) $\\bar{x} = 3, \\bar{u} = 5$. $S_{xx} = 74 - \\frac{18^2}{6} = 20$; $S_{xu} = 120 - \\frac{18(30)}{6} = 30$. Thus $a = \\frac{30}{20} = 1.5$, $b = 5 - 1.5(3) = 0.5$. Model: $y = \\frac{1}{1.5x + 0.5}$. At $x = 4$: $y = \\frac{1}{6.5} = \\frac{2}{13} \\approx 0.154$.`
      },
      {
        num: 6, marks: 9, topic: 'Correlation vs Causation & Confounding Variable Analysis',
        prompt: `Across 30 coastal towns, monthly ice-cream sales $x$ (in thousands of dollars) and monthly drowning incidents $y$ have $r = 0.87$, with regression line $y = 1.2 + 0.18x$.\n(a) [3m] Explain why this strong correlation does NOT imply that banning ice cream would reduce drownings, naming a plausible confounding variable.\n(b) [3m] Compute the coefficient of determination $r^2$ and state what percentage of variation in $y$ is linearly associated with $x$.\n(c) [3m] Explain what would happen to $r$ if ice-cream sales were converted from thousands of dollars to single dollars ($x' = 1000x$) and drownings were negated ($y' = -y$).`,
        solution: `(a) Correlation does not imply causation; a confounding variable such as **ambient temperature / summer season** drives both higher ice-cream consumption and more people swimming.\n(b) $r^2 = (0.87)^2 = 0.7569$, meaning $75.7\\%$ of the variation in $y$ is linearly associated with $x$.\n(c) Scaling $x$ by $+1000$ leaves $r$ unchanged, while negating $y$ flips the sign of $r$, so $r' = -0.87$.`
      }
    ]
  }
};
