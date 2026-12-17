// Simple "Try It While Reading" Warm-Up Examples for All 23 A-Level Modules
// Covers H2 Math (9758), H2 Further Math (9649), and H3 Math (9820).
// Displayed inside every module read with a collapsible step-by-step solution.

export const ALEVEL_TRY_EXAMPLES = {
  // =========================================================================
  // H2 MATH (9758 — 11 TOPICS)
  // =========================================================================
  'h2-9758-func-graphs': [
    {
      title: 'Warm-Up 1: Composite Existence, Range & Inverse Function',
      problem: 'Let $f(x) = \\sqrt{x - 2}$ for $x \\ge 2$, and $g(x) = x^2 + 3$ for $x \\in \\mathbb{R}$. Explain why $fg$ exists, find $fg(x)$ and its range, and state $f^{-1}(x)$ with its domain.',
      solution: '- **Existence of $fg$**: $R_g = [3, \\infty)$ and $D_f = [2, \\infty)$. Since $R_g \\subseteq D_f$, the composite $fg$ exists.\n- **Rule & Range**: $fg(x) = \\sqrt{(x^2 + 3) - 2} = \\sqrt{x^2 + 1}$. As $x^2 + 1 \\ge 1$, we have $R_{fg} = [1, \\infty)$.\n- **Inverse of $f$**: Let $y = \\sqrt{x - 2} \\implies x = y^2 + 2$. Hence $f^{-1}(x) = x^2 + 2$ with domain $D_{f^{-1}} = R_f = [0, \\infty)$.'
    },
    {
      title: 'Warm-Up 2: Solving a Rational Inequality Without Cross-Multiplying',
      problem: 'Solve the inequality $\\frac{x^2 - x - 6}{x - 1} \\ge 0$ analytically.',
      solution: 'Factor the numerator: $\\frac{(x - 3)(x + 2)}{x - 1} \\ge 0$, with critical values $x = -2, 1, 3$ (and $x \\neq 1$).\nTesting the sign on each interval:\n- $x < -2$: $(-)(-)/(-) = -$\n- $-2 \\le x < 1$: $(-)(+)/(-) = +$\n- $1 < x < 3$: $(-)(+)/(+) = -$\n- $x \\ge 3$: $(+)(+)/(+) = +$\nHence the solution set is $-2 \\le x < 1$ or $x \\ge 3$.'
    }
  ],

  'h2-9758-seq-series': [
    {
      title: 'Warm-Up 1: Finding $u_n$ from $S_n$ & Proving an AP',
      problem: 'The sum of the first $n$ terms of a sequence is $S_n = 2n^2 + 3n$ for $n \\ge 1$. Find $u_n$ for all $n \\ge 1$ (checking $n = 1$ separately) and prove that the sequence is an AP.',
      solution: 'First, $u_1 = S_1 = 2(1)^2 + 3(1) = 5$.\nFor $n \\ge 2$:\n$$u_n = S_n - S_{n-1} = (2n^2 + 3n) - [2(n - 1)^2 + 3(n - 1)] = 4n + 1$$\nCheck $n = 1$: $4(1) + 1 = 5 = u_1$, so $u_n = 4n + 1$ holds for all $n \\ge 1$.\nSince $u_{n+1} - u_n = [4(n + 1) + 1] - (4n + 1) = 4$ is a constant independent of $n$, the sequence is an AP with common difference $4$.'
    },
    {
      title: 'Warm-Up 2: Convergent Geometric Progression',
      problem: 'A geometric progression has $u_1 + u_2 = 12$ and sum to infinity $S_\\infty = 16$. Find the possible values of the first term $a$ and common ratio $r$.',
      solution: 'We have $a(1 + r) = 12$ and $\\frac{a}{1 - r} = 16$ with $|r| < 1$.\nDividing the first equation by the second gives $(1 + r)(1 - r) = \\frac{12}{16} = \\frac{3}{4} \\implies 1 - r^2 = \\frac{3}{4} \\implies r = \\pm \\frac{1}{2}$ (both satisfy $|r| < 1$).\n- If $r = \\frac{1}{2}$, then $a = 16(1 - \\frac{1}{2}) = 8$.\n- If $r = -\\frac{1}{2}$, then $a = 16(1 + \\frac{1}{2}) = 24$.'
    }
  ],

  'h2-9758-vectors': [
    {
      title: 'Warm-Up 1: Foot of Perpendicular from a Point to a Line',
      problem: 'Find the foot of the perpendicular $F$ from $P(4, 3, 5)$ to the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix}$, and hence find the shortest distance from $P$ to the line.',
      solution: 'Since $F$ lies on the line, $\\overrightarrow{PF} = \\begin{pmatrix} 1 + \\lambda - 4 \\\\ 2\\lambda - 3 \\\\ 2 + \\lambda - 5 \\end{pmatrix} = \\begin{pmatrix} \\lambda - 3 \\\\ 2\\lambda - 3 \\\\ \\lambda - 3 \\end{pmatrix}$.\nSetting $\\overrightarrow{PF} \\cdot \\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix} = 0$ gives $(\\lambda - 3) + 2(2\\lambda - 3) + (\\lambda - 3) = 6\\lambda - 12 = 0 \\implies \\lambda = 2$.\nThus $F = (3, 4, 4)$, $\\overrightarrow{PF} = (-1, 1, -1)^\\top$, and the shortest distance is $|\\overrightarrow{PF}| = \\sqrt{(-1)^2 + 1^2 + (-1)^2} = \\sqrt{3}$.'
    },
    {
      title: 'Warm-Up 2: Acute Angle Between a Line and a Plane',
      problem: 'Find the acute angle $\\theta$ between the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$ and the plane $2x + y + 2z = 7$.',
      solution: 'Direction vector $\\mathbf{d} = (1, -2, 2)^\\top$ has $|\\mathbf{d}| = 3$; plane normal $\\mathbf{n} = (2, 1, 2)^\\top$ has $|\\mathbf{n}| = 3$.\nFor a line and a plane, use $\\sin\\theta$ (not $\\cos\\theta$):\n$$\\sin\\theta = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|} = \\frac{|2 - 2 + 4|}{3 \\times 3} = \\frac{4}{9}$$\nHence $\\theta = \\arcsin\\left(\\frac{4}{9}\\right) \\approx 26.4^\\circ$ ($0.461\\text{ rad}$).'
    }
  ],

  'h2-9758-complex': [
    {
      title: 'Warm-Up 1: Conjugate Root Theorem for Real Polynomials',
      problem: 'Given that $z = 1 + 2i$ is a root of $z^3 + a z^2 + b z + 15 = 0$ where $a, b \\in \\mathbb{R}$, find $a$, $b$, and all three roots of the equation.',
      solution: 'Since all coefficients are real, the conjugate $z = 1 - 2i$ is also a root.\nThe quadratic factor is $(z - (1 + 2i))(z - (1 - 2i)) = (z - 1)^2 + 4 = z^2 - 2z + 5$.\nComparing the leading and constant terms of $(z^2 - 2z + 5)(z + c) = z^3 + az^2 + bz + 15$ gives $5c = 15 \\implies c = 3$.\nExpanding $(z^2 - 2z + 5)(z + 3) = z^3 + z^2 - z + 15$, so $a = 1$, $b = -1$, and the roots are $1 + 2i, \\; 1 - 2i, \\; -3$.'
    },
    {
      title: 'Warm-Up 2: Cartesian Division, Modulus & Principal Argument',
      problem: 'Express $z = \\frac{-5 - 5i}{1 + 2i}$ in the form $x + iy$, and find the exact modulus $|z|$ and principal argument $\\arg(z) \\in (-\\pi, \\pi]$.',
      solution: 'Multiply numerator and denominator by the conjugate $1 - 2i$:\n$$z = \\frac{(-5 - 5i)(1 - 2i)}{1^2 + 2^2} = \\frac{-5 + 10i - 5i - 10}{5} = -3 + i$$\n(Notice $(-5i)(-2i) = 10i^2 = -10$, giving $-5 - 10 = -15$ in the real part.)\n- **Modulus**: $|z| = \\sqrt{(-3)^2 + 1^2} = \\sqrt{10}$.\n- **Principal Argument**: $(-3, 1)$ lies in Quadrant II, so $\\arg(z) = \\pi - \\tan^{-1}\\left(\\frac{1}{3}\\right) \\approx 2.82\\text{ rad}$.'
    }
  ],

  'h2-9758-calculus': [
    {
      title: 'Warm-Up 1: Definite Integration by Parts (Logarithmic Integrand)',
      problem: 'Evaluate $\\int_1^e x \\ln x\\,dx$ exactly.',
      solution: 'Choose $u = \\ln x$ ($\\frac{du}{dx} = \\frac{1}{x}$) and $\\frac{dv}{dx} = x$ ($v = \\frac{1}{2}x^2$) by LIATE:\n$$\\int_1^e x \\ln x\\,dx = \\left[\\frac{1}{2}x^2 \\ln x\\right]_1^e - \\int_1^e \\frac{1}{2}x\\,dx = \\frac{1}{2}e^2 - \\left[\\frac{1}{4}x^2\\right]_1^e$$\n$$= \\frac{1}{2}e^2 - \\left(\\frac{1}{4}e^2 - \\frac{1}{4}\\right) = \\frac{e^2 + 1}{4}$$'
    },
    {
      title: 'Warm-Up 2: First-Order Separable Differential Equation',
      problem: 'Find the particular solution to $\\frac{dy}{dx} = 2x y^2$ given that $y = \\frac{1}{3}$ when $x = 0$.',
      solution: 'Separate variables and integrate:\n$$\\int y^{-2}\\,dy = \\int 2x\\,dx \\implies -\\frac{1}{y} = x^2 + C$$\nSubstituting $x = 0, y = \\frac{1}{3}$ gives $-3 = 0 + C \\implies C = -3$.\nThus $-\\frac{1}{y} = x^2 - 3$, giving $y = \\frac{1}{3 - x^2}$.'
    }
  ],

  'h2-9758-6-1-prob': [
    {
      title: 'Warm-Up 1: Slotting Method for Non-Adjacent Arrangements',
      problem: 'In how many ways can 5 boys and 3 girls stand in a row so that no two girls are next to each other?',
      solution: 'First arrange the 5 boys in $5! = 120$ ways, creating 6 gaps (before, between, and after the boys).\nPlace the 3 girls into 3 of these 6 gaps in ${}^6P_3 = 6 \\times 5 \\times 4 = 120$ ways.\nTotal arrangements $= 120 \\times 120 = 14\\,400$.'
    },
    {
      title: 'Warm-Up 2: Conditional Probability & Independence Test',
      problem: 'Events $A$ and $B$ satisfy $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cup B) = 0.7$. Find $P(A \\mid B)$ and determine whether $A$ and $B$ are independent.',
      solution: 'First find the intersection: $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.4 + 0.5 - 0.7 = 0.2$.\nThen $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.5} = 0.4$.\nSince $P(A \\mid B) = 0.4 = P(A)$ (equivalently $P(A \\cap B) = P(A)P(B)$), $A$ and $B$ are **independent**.'
    }
  ],

  'h2-9758-6-2-drv-binomial': [
    {
      title: 'Warm-Up 1: Expectation & Variance of a Linear Transformation',
      problem: 'A discrete random variable $X$ has $E(X) = 3$ and $\\operatorname{Var}(X) = 4$. Find $E(2X - 5)$, $\\operatorname{Var}(2X - 5)$, and $E(X^2)$.',
      solution: '- $E(2X - 5) = 2E(X) - 5 = 2(3) - 5 = 1$.\n- $\\operatorname{Var}(2X - 5) = 2^2 \\operatorname{Var}(X) = 4(4) = 16$ (shifting by $-5$ does not affect variance).\n- $E(X^2) = \\operatorname{Var}(X) + [E(X)]^2 = 4 + 3^2 = 13$.'
    },
    {
      title: 'Warm-Up 2: Binomial "At Least One" & Minimum Sample Size',
      problem: 'Let $X \\sim B(n, 0.2)$. Find the least integer $n$ such that $P(X \\ge 1) > 0.95$.',
      solution: 'Use the complement: $P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.8)^n > 0.95 \\implies (0.8)^n < 0.05$.\nTaking natural logs (reversing the inequality since $\\ln 0.8 < 0$):\n$$n > \\frac{\\ln 0.05}{\\ln 0.8} \\approx 13.43$$\nHence the least integer value is $n = 14$.'
    }
  ],

  'h2-9758-6-3-normal': [
    {
      title: 'Warm-Up 1: Recovering an Unknown Mean via Standardisation',
      problem: 'Given $X \\sim N(\\mu, 4^2)$ and $P(X > 26) = 0.0668$, find $\\mu$ (using $\\Phi(1.5) = 0.9332$).',
      solution: 'Since $P(X \\le 26) = 1 - 0.0668 = 0.9332 = \\Phi(1.5)$, standardising gives:\n$$\\frac{26 - \\mu}{4} = 1.5 \\implies 26 - \\mu = 6 \\implies \\mu = 20$$'
    },
    {
      title: 'Warm-Up 2: Linear Combination of Independent Normal RVs',
      problem: 'Independent random variables satisfy $X \\sim N(50, 3^2)$ and $Y \\sim N(20, 2^2)$. Find the distribution of $D = X - 2Y$ and calculate $P(D > 0)$.',
      solution: 'Since $X$ and $Y$ are independent Normal RVs, $D = X - 2Y$ is also Normal with:\n- $E(D) = 50 - 2(20) = 10$\n- $\\operatorname{Var}(D) = \\operatorname{Var}(X) + (-2)^2\\operatorname{Var}(Y) = 9 + 4(4) = 25 = 5^2$ (variances always **add**!)\nThus $D \\sim N(10, 5^2)$, and $P(D > 0) = P\\left(Z > \\frac{0 - 10}{5}\\right) = P(Z > -2) = \\Phi(2) \\approx 0.9772$.'
    }
  ],

  'h2-9758-6-4-sampling': [
    {
      title: 'Warm-Up 1: Unbiased Estimates from Coded Summary Data',
      problem: 'A random sample of $n = 12$ observations yields $\\sum (x - 10) = 24$ and $\\sum (x - 10)^2 = 156$. Calculate unbiased estimates of the population mean $\\mu$ and variance $\\sigma^2$.',
      solution: '- **Mean**: $\\bar{x} = 10 + \\frac{24}{12} = 12$.\n- **Variance** (translation-invariant, using denominator $n - 1 = 11$):\n$$s^2 = \\frac{1}{11}\\left[156 - \\frac{24^2}{12}\\right] = \\frac{156 - 48}{11} = \\frac{108}{11} \\approx 9.82$$'
    },
    {
      title: 'Warm-Up 2: Applying the Central Limit Theorem',
      problem: 'A population with an unknown distribution has mean $\\mu = 12$ and variance $\\sigma^2 = 9$. A random sample of size $n = 36$ is drawn. Approximate $P(\\bar{X} > 12.75)$.',
      solution: 'Since $n = 36$ is sufficiently large, by the Central Limit Theorem:\n$$\\bar{X} \\sim N\\left(12, \\frac{9}{36}\\right) = N(12, 0.5^2) \\text{ approximately}$$\nStandardising: $P(\\bar{X} > 12.75) \\approx P\\left(Z > \\frac{12.75 - 12}{0.5}\\right) = P(Z > 1.5) = 1 - 0.9332 = 0.0668$.'
    }
  ],

  'h2-9758-6-5-hyptest': [
    {
      title: 'Warm-Up 1: One-Tailed z-Test for a Population Mean',
      problem: 'A bottling machine has target mean $500\\text{ ml}$ and known $\\sigma = 8\\text{ ml}$. A sample of $n = 64$ bottles gives $\\bar{x} = 498.1\\text{ ml}$. Test at the $5\\%$ level of significance whether the machine is underfilling.',
      solution: '- **Hypotheses**: $H_0: \\mu = 500$ vs $H_1: \\mu < 500$ (1-tailed).\n- **Test Statistic**: Under $H_0$, $\\bar{X} \\sim N(500, 8^2/64) = N(500, 1^2)$, so $z_{\\text{test}} = \\frac{498.1 - 500}{1} = -1.90$.\n- **Decision**: At $\\alpha = 0.05$, the left-tailed critical value is $-1.645$ (and $p\\text{-value} = 0.0287 < 0.05$). Since $-1.90 < -1.645$, reject $H_0$.\n- **Conclusion**: There is sufficient evidence at the $5\\%$ level of significance that the machine is underfilling.'
    },
    {
      title: 'Warm-Up 2: Finding the Critical Region for the Sample Mean',
      problem: 'For a normal population with known $\\sigma = 10$ and sample size $n = 25$, find the critical region for $\\bar{x}$ when testing $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ at the $5\\%$ significance level.',
      solution: 'Under $H_0$, $\\bar{X} \\sim N(100, 10^2/25) = N(100, 2^2)$.\nFor a 2-tailed $5\\%$ test, reject $H_0$ when $|z| > 1.96$:\n$$\\left|\\frac{\\bar{x} - 100}{2}\\right| > 1.96 \\implies \\bar{x} < 96.08 \\text{ or } \\bar{x} > 103.92$$'
    }
  ],

  'h2-9758-6-6-regression': [
    {
      title: 'Warm-Up 1: Regression Line, Interpolation & Extrapolation',
      problem: 'A dataset with $x \\in [1, 8]$ has $\\bar{x} = 4$, $\\bar{y} = 10$, strong linear correlation ($r = 0.98$), and regression gradient $b = 1.5$ for $y$ on $x$. Find the regression equation, estimate $y$ at $x = 6$ and $x = 20$, and comment on reliability.',
      solution: 'The regression line passes through $(\\bar{x}, \\bar{y}) = (4, 10)$, so $a = 10 - 1.5(4) = 4$, giving $y = 4 + 1.5x$.\n- At $x = 6$: $y = 13$ (**reliable** — $r = 0.98$ is close to $1$ and $x = 6$ lies within $[1, 8]$, i.e. interpolation).\n- At $x = 20$: $y = 34$ (**unreliable** — extrapolation far outside $[1, 8]$, where the linear relationship may no longer hold).'
    },
    {
      title: 'Warm-Up 2: Linearising an Exponential Relationship',
      problem: 'Variables $x$ and $y$ follow $y = a e^{bx}$. Show how to linearise this model, and find $a$ and $b$ if the fitted line of $\\ln y$ on $x$ is $\\ln y = 1.2 + 0.5x$.',
      solution: 'Taking natural logarithms on both sides gives $\\ln y = \\ln a + b x$, which is linear in $x$ and $\\ln y$.\nComparing coefficients with $\\ln y = 1.2 + 0.5x$:\n- $b = 0.5$\n- $\\ln a = 1.2 \\implies a = e^{1.2} \\approx 3.32$'
    }
  ],

  // =========================================================================
  // H2 FURTHER MATH (9649 — 8 TOPICS)
  // =========================================================================
  'fm-9649-complex-polar': [
    {
      title: 'Warm-Up 1: Complex Fourth Roots in Exponential Form',
      problem: 'Solve $z^4 = -8 + 8\\sqrt{3}\\,i$, giving all roots in the form $r e^{i\\theta}$ where $r > 0$ and $-\\pi < \\theta \\le \\pi$.',
      solution: 'Convert RHS to exponential form: $|-8 + 8\\sqrt{3}\\,i| = \\sqrt{64 + 192} = 16$ and $\\arg(-8 + 8\\sqrt{3}\\,i) = \\frac{2\\pi}{3}$.\nThus $z^4 = 16 e^{i(\\frac{2\\pi}{3} + 2k\\pi)} \\implies z = 2 e^{i(\\frac{\\pi}{6} + \\frac{k\\pi}{2})}$.\nChoosing $k = -2, -1, 0, 1$ so that $-\\pi < \\theta \\le \\pi$ yields:\n$$z = 2e^{-i\\frac{5\\pi}{6}},\\; 2e^{-i\\frac{\\pi}{3}},\\; 2e^{i\\frac{\\pi}{6}},\\; 2e^{i\\frac{2\\pi}{3}}$$'
    },
    {
      title: 'Warm-Up 2: Area Enclosed by One Loop of a Polar Curve',
      problem: 'Find the exact area enclosed by one loop of the polar curve $r = 2\\cos 2\\theta$.',
      solution: 'One complete loop is traced for $-\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{4}$ (since $r = 0$ at $\\theta = \\pm \\frac{\\pi}{4}$).\nUsing $A = \\frac{1}{2}\\int r^2\\,d\\theta$ and $\\cos^2(2\\theta) = \\frac{1 + \\cos 4\\theta}{2}$:\n$$A = \\frac{1}{2}\\int_{-\\pi/4}^{\\pi/4} 4\\cos^2(2\\theta)\\,d\\theta = \\int_{-\\pi/4}^{\\pi/4} (1 + \\cos 4\\theta)\\,d\\theta = \\left[\\theta + \\frac{1}{4}\\sin 4\\theta\\right]_{-\\pi/4}^{\\pi/4} = \\frac{\\pi}{2}$$'
    }
  ],

  'fm-9649-calc-num': [
    {
      title: 'Warm-Up 1: Volume of Revolution by Cylindrical Shells',
      problem: 'The region bounded by $y = x - x^2$ and the $x$-axis ($0 \\le x \\le 1$) is rotated $2\\pi$ radians about the $y$-axis. Find the exact volume generated using cylindrical shells.',
      solution: 'Each vertical strip at $x$ has radius $x$ and height $y = x - x^2$:\n$$V = 2\\pi \\int_0^1 x(x - x^2)\\,dx = 2\\pi \\int_0^1 (x^2 - x^3)\\,dx = 2\\pi \\left[\\frac{x^3}{3} - \\frac{x^4}{4}\\right]_0^1 = 2\\pi\\left(\\frac{1}{12}\\right) = \\frac{\\pi}{6}$$'
    },
    {
      title: 'Warm-Up 2: Newton-Raphson Iteration & Failure Condition',
      problem: 'Apply one iteration of the Newton-Raphson method to $f(x) = x^3 - 3x - 1 = 0$ starting from $x_0 = 2$. Explain briefly why $x_0 = 1$ cannot be used.',
      solution: 'We have $f\'(x) = 3x^2 - 3$. At $x_0 = 2$: $f(2) = 1$ and $f\'(2) = 9$, so:\n$$x_1 = 2 - \\frac{f(2)}{f\'(2)} = 2 - \\frac{1}{9} = \\frac{17}{9} \\approx 1.889$$\nAt $x_0 = 1$, $f\'(1) = 0$ (a stationary point with a horizontal tangent), causing division by zero in the Newton-Raphson formula.'
    }
  ],

  'fm-9649-mvc': [
    {
      title: 'Warm-Up 1: Tangent Plane & Linear Approximation',
      problem: 'Find the equation of the tangent plane to $z = f(x, y) = x^2 + 3xy - y^2$ at $(1, 2, 3)$, and use it to estimate $f(1.02, 1.99)$.',
      solution: 'Compute partial derivatives: $f_x = 2x + 3y$ and $f_y = 3x - 2y$.\nAt $(1, 2)$: $f_x(1, 2) = 8$ and $f_y(1, 2) = -1$.\n- **Tangent plane**: $z - 3 = 8(x - 1) - (y - 2) \\implies z = 8x - y - 3$.\n- **Linear approximation**: $f(1.02, 1.99) \\approx 3 + 8(0.02) - (-0.01) = 3.17$.'
    },
    {
      title: 'Warm-Up 2: Classifying Stationary Points via the Second-Derivative Test',
      problem: 'Find and classify all stationary points of $f(x, y) = 2x^3 - 6xy + 3y^2$.',
      solution: 'Set $f_x = 6x^2 - 6y = 0 \\implies y = x^2$ and $f_y = -6x + 6y = 0 \\implies y = x$.\nSubstituting gives $x^2 = x \\implies x = 0$ or $x = 1$, yielding stationary points $(0, 0)$ and $(1, 1)$.\nWith $f_{xx} = 12x$, $f_{yy} = 6$, $f_{xy} = -6$, the discriminant is $D = f_{xx}f_{yy} - (f_{xy})^2 = 72x - 36$:\n- At $(0, 0)$: $D = -36 < 0 \\implies$ **saddle point**.\n- At $(1, 1)$: $D = 36 > 0$ and $f_{xx} = 12 > 0 \\implies$ **local minimum** ($f(1, 1) = -1$).'
    }
  ],

  'fm-9649-linalg-rec-de': [
    {
      title: 'Warm-Up 1: Eigenvalues, Eigenvectors & Diagonalisation',
      problem: 'Find the eigenvalues and corresponding eigenvectors of $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$, and write $A = P D P^{-1}$.',
      solution: 'Characteristic equation: $\\det(A - \\lambda I) = (1 - \\lambda)^2 - 4 = \\lambda^2 - 2\\lambda - 3 = (\\lambda - 3)(\\lambda + 1) = 0$.\n- For $\\lambda_1 = 3$: $(A - 3I)\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$.\n- For $\\lambda_2 = -1$: $(A + I)\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$.\nHence $A = P D P^{-1}$ with $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ and $D = \\begin{pmatrix} 3 & 0 \\\\ 0 & -1 \\end{pmatrix}$.'
    },
    {
      title: 'Warm-Up 2: Improved Euler (Heun’s) Method',
      problem: 'Use one step of the Improved Euler method with step size $h = 0.2$ on $\\frac{dy}{dx} = y - x$, $y(0) = 2$, to approximate $y(0.2)$.',
      solution: 'Let $f(x, y) = y - x$. Starting at $(x_0, y_0) = (0, 2)$:\n- Initial slope: $k_1 = f(0, 2) = 2$.\n- Euler predictor: $y_1^* = 2 + 0.2(2) = 2.4$.\n- Predicted end slope: $k_2 = f(0.2, 2.4) = 2.4 - 0.2 = 2.2$.\n- Corrector: $y_1 = 2 + \\frac{0.2}{2}(k_1 + k_2) = 2 + 0.1(4.2) = 2.42$.'
    }
  ],

  'fm-9649-3-1-drv': [
    {
      title: 'Warm-Up 1: Geometric Distribution & Memoryless Property',
      problem: 'If $X \\sim \\operatorname{Geo}(0.25)$, find $P(X > 4)$ and verify the memoryless property $P(X > 7 \\mid X > 3) = P(X > 4)$.',
      solution: 'For $X \\sim \\operatorname{Geo}(p)$, $P(X > k) = (1 - p)^k$ (first $k$ trials all fail).\n- $P(X > 4) = 0.75^4 = \\frac{81}{256} \\approx 0.3164$.\n- $P(X > 7 \\mid X > 3) = \\frac{P(X > 7)}{P(X > 3)} = \\frac{0.75^7}{0.75^3} = 0.75^4 = P(X > 4)$.'
    },
    {
      title: 'Warm-Up 2: Sum of Independent Poissons & Conditional Probability',
      problem: 'Let $X \\sim \\operatorname{Po}(3)$ and $Y \\sim \\operatorname{Po}(5)$ be independent. Find $P(X + Y = 2)$ and $P(X = 1 \\mid X + Y = 2)$.',
      solution: 'By additivity of independent Poisson RVs, $X + Y \\sim \\operatorname{Po}(3 + 5) = \\operatorname{Po}(8)$:\n- $P(X + Y = 2) = \\frac{e^{-8} 8^2}{2!} = 32 e^{-8} \\approx 0.01073$.\n- $P(X = 1 \\mid X + Y = 2) = \\frac{P(X = 1)P(Y = 1)}{P(X + Y = 2)} = \\frac{(3e^{-3})(5e^{-5})}{32e^{-8}} = \\frac{15}{32} = 0.46875$.'
    }
  ],

  'fm-9649-3-2-crv': [
    {
      title: 'Warm-Up 1: PDF Normalisation, CDF & Median',
      problem: 'A continuous random variable $X$ has PDF $f(x) = k x(2 - x)$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $k$, the CDF $F(x)$ on $[0, 2]$, and the median $m$.',
      solution: '- **Normalise**: $\\int_0^2 k(2x - x^2)\\,dx = k\\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = \\frac{4}{3}k = 1 \\implies k = \\frac{3}{4}$.\n- **CDF**: For $0 \\le x \\le 2$, $F(x) = \\int_0^x \\frac{3}{4}(2t - t^2)\\,dt = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$.\n- **Median**: By symmetry of $f(x)$ about $x = 1$ (and checking $F(1) = \\frac{3}{4} - \\frac{1}{4} = \\frac{1}{2}$), $m = 1$.'
    },
    {
      title: 'Warm-Up 2: Exponential Waiting Time & Exact Median',
      problem: 'The waiting time $T$ (in minutes) follows an Exponential distribution with mean $10$. Find $P(T > 15)$ and the exact median waiting time.',
      solution: 'Since $E(T) = \\frac{1}{\\lambda} = 10$, we have $\\lambda = 0.1$ and $P(T > t) = e^{-0.1t}$.\n- $P(T > 15) = e^{-1.5} \\approx 0.2231$.\n- Median $m$ satisfies $e^{-0.1m} = 0.5 \\implies m = 10\\ln 2 \\approx 6.93\\text{ min}$ (notice median $<$ mean due to right-skewness).'
    }
  ],

  'fm-9649-3-3-tests-ci': [
    {
      title: 'Warm-Up 1: Small-Sample t-Confidence Interval',
      problem: 'A random sample of $n = 9$ observations from a normal population gives $\\bar{x} = 52.0$ and unbiased $s = 3.0$. Construct a $95\\%$ confidence interval for $\\mu$ (given $t_{8, 0.025} = 2.306$).',
      solution: 'With $\\sigma$ unknown and $n = 9$, use the $t$-distribution with $\\nu = n - 1 = 8$ degrees of freedom:\n$$\\bar{x} \\pm t_{8, 0.025}\\frac{s}{\\sqrt{n}} = 52.0 \\pm 2.306\\left(\\frac{3.0}{\\sqrt{9}}\\right) = 52.0 \\pm 2.306 = (49.69,\\; 54.31)$$'
    },
    {
      title: 'Warm-Up 2: Chi-Square Goodness-of-Fit Test',
      problem: 'A 4-sided die is rolled 80 times, yielding observed counts $(14, 24, 18, 24)$. Test at the $5\\%$ significance level whether the die is fair (given $\\chi^2_{3, 0.05} = 7.815$).',
      solution: 'Under $H_0$ (die is fair), each expected count is $E_i = 80 / 4 = 20$, with $\\nu = 4 - 1 = 3$ degrees of freedom:\n$$\\chi^2_{\\text{test}} = \\frac{(14-20)^2 + (24-20)^2 + (18-20)^2 + (24-20)^2}{20} = \\frac{36 + 16 + 4 + 16}{20} = 3.60$$\nSince $3.60 < 7.815$, do not reject $H_0$; there is insufficient evidence at the $5\\%$ level that the die is biased.'
    }
  ],

  'fm-9649-3-4-nonparam': [
    {
      title: 'Warm-Up 1: One-Sample Sign Test for the Median',
      problem: 'Test $H_0: m = 50$ against $H_1: m > 50$ at the $5\\%$ level using the Sign Test on the sample $\\{47, 53, 55, 51, 49, 58, 54, 60\\}$.',
      solution: 'Recording the signs of $x_i - 50$ gives $(-, +, +, +, -, +, +, +)$: $6$ pluses and $2$ minuses ($n = 8$).\nUnder $H_0$, the number of positive signs $S \\sim B(8, 0.5)$.\n$$p\\text{-value} = P(S \\ge 6) = \\frac{\\binom{8}{6} + \\binom{8}{7} + \\binom{8}{8}}{256} = \\frac{28 + 8 + 1}{256} = \\frac{37}{256} \\approx 0.1445$$\nSince $0.1445 > 0.05$, do not reject $H_0$.'
    },
    {
      title: 'Warm-Up 2: Wilcoxon Matched-Pair Signed-Rank Test (No Ties)',
      problem: 'Six matched pairs give symmetric differences $d_i = x_i - y_i$: $\\{-1.5, +2.0, +4.5, +1.0, +6.0, -0.4\\}$. Compute $P$ and $Q$ to test $H_0: m_D = 0$ vs $H_1: m_D > 0$ at the $5\\%$ level (critical value $T_{\\text{crit}} = 2$ for $n = 6$, 1-tailed).',
      solution: 'There are no zero differences ($n = 6$). Ranking $|d_i|$ from smallest to largest (all distinct, no ties):\n- $|-0.4| \\to 1\\,(-)$, $|+1.0| \\to 2\\,(+)$, $|-1.5| \\to 3\\,(-)$, $|+2.0| \\to 4\\,(+)$, $|+4.5| \\to 5\\,(+)$, $|+6.0| \\to 6\\,(+)$.\nHence $P = 2 + 4 + 5 + 6 = 17$ and $Q = 1 + 3 = 4$ (check: $17 + 4 = 21 = \\frac{6 \\times 7}{2}$).\nFor $H_1: m_D > 0$, we expect small negative-rank sum $Q$, so the test statistic is $Q = 4$. Since $4 > 2$, do not reject $H_0$.'
    }
  ],

  // =========================================================================
  // H3 MATH (9820 — 4 TOPICS)
  // =========================================================================
  'h3-9820-logic-proof': [
    {
      title: 'Warm-Up 1: Pigeonhole Principle & Divisibility',
      problem: 'Prove that among any $n + 1$ integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two distinct integers such that one divides the other.',
      solution: 'Every integer $k \\in \\{1, 2, \\dots, 2n\\}$ can be written uniquely as $k = 2^a m$, where $a \\ge 0$ and $m \\in \\{1, 3, 5, \\dots, 2n - 1\\}$ is its odd part.\nThere are only $n$ possible odd parts (pigeonholes), but $n + 1$ chosen numbers (pigeons).\nBy the Pigeonhole Principle, two distinct chosen numbers share the same odd part: $2^{a_1} m$ and $2^{a_2} m$ with $a_1 < a_2$. Then $2^{a_1} m \\mid 2^{a_2} m$.'
    },
    {
      title: 'Warm-Up 2: Proof by Contradiction (Irrationality)',
      problem: 'Prove that $\\log_2 3$ is irrational.',
      solution: 'Suppose for contradiction that $\\log_2 3 = \\frac{p}{q}$ for some integers $p, q$. Since $\\log_2 3 > 0$, we may take $p, q \\in \\mathbb{Z}^+$.\nThen $2^{p/q} = 3 \\implies 2^p = 3^q$.\nSince $p, q \\ge 1$, the left-hand side $2^p$ is even while the right-hand side $3^q$ is odd — a contradiction.\nTherefore, $\\log_2 3$ is irrational.'
    }
  ],

  'h3-9820-heuristics-nt': [
    {
      title: 'Warm-Up 1: Modular Arithmetic & Fermat’s Little Theorem',
      problem: 'Find the remainder when $3^{100}$ is divided by $7$.',
      solution: 'Since $7$ is prime and $\\gcd(3, 7) = 1$, Fermat’s Little Theorem gives $3^6 \\equiv 1 \\pmod{7}$.\nWrite $100 = 6(16) + 4$. Then:\n$$3^{100} = (3^6)^{16} \\cdot 3^4 \\equiv 1^{16} \\cdot 81 = 81 \\equiv 4 \\pmod{7}$$\nThus the remainder is $4$.'
    },
    {
      title: 'Warm-Up 2: Squeeze Theorem with the Floor Function',
      problem: 'For any real number $x$, evaluate $\\lim_{n \\to \\infty} \\frac{\\lfloor x \\rfloor + \\lfloor 2x \\rfloor + \\dots + \\lfloor nx \\rfloor}{n^2}$.',
      solution: 'For every $k \\in \\{1, \\dots, n\\}$, the floor function satisfies $kx - 1 < \\lfloor kx \\rfloor \\le kx$.\nSumming from $k = 1$ to $n$ gives $x\\frac{n(n+1)}{2} - n < \\sum_{k=1}^n \\lfloor kx \\rfloor \\le x\\frac{n(n+1)}{2}$.\nDividing by $n^2$:\n$$\\frac{x}{2}\\left(1 + \\frac{1}{n}\\right) - \\frac{1}{n} < \\frac{1}{n^2}\\sum_{k=1}^n \\lfloor kx \\rfloor \\le \\frac{x}{2}\\left(1 + \\frac{1}{n}\\right)$$\nAs $n \\to \\infty$, both outer bounds tend to $\\frac{x}{2}$. By the Squeeze Theorem, the limit is $\\frac{x}{2}$.'
    }
  ],

  'h3-9820-ineq-calc': [
    {
      title: 'Warm-Up 1: AM-GM / Cauchy-Schwarz Inequality',
      problem: 'For positive real numbers $a, b, c$, prove that $(a + b + c)\\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right) \\ge 9$, and state when equality holds.',
      solution: 'By AM-GM on positive reals:\n$$a + b + c \\ge 3\\sqrt[3]{abc} \\quad \\text{and} \\quad \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge 3\\sqrt[3]{\\frac{1}{abc}}$$\nMultiplying both positive inequalities yields $(a + b + c)\\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right) \\ge 9$ (equivalently, apply Cauchy-Schwarz to $(\\sqrt{a}, \\sqrt{b}, \\sqrt{c})$ and $(1/\\sqrt{a}, 1/\\sqrt{b}, 1/\\sqrt{c})$).\nEquality holds if and only if $a = b = c$.'
    },
    {
      title: 'Warm-Up 2: Symmetry Substitution (King’s Property)',
      problem: 'For any $n > 0$, evaluate $I = \\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx$.',
      solution: 'Substitute $u = \\frac{\\pi}{2} - x$ ($du = -dx$, $\\sin x = \\cos u$, $\\cos x = \\sin u$):\n$$I = \\int_0^{\\pi/2} \\frac{\\cos^n u}{\\cos^n u + \\sin^n u}\\,du$$\nAdding the two expressions for $I$:\n$$2I = \\int_0^{\\pi/2} \\frac{\\sin^n x + \\cos^n x}{\\sin^n x + \\cos^n x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$$'
    }
  ],

  'h3-9820-comb-invest': [
    {
      title: 'Warm-Up 1: Stars & Bars with Lower Bounds',
      problem: 'Find the number of integer solutions to $x_1 + x_2 + x_3 + x_4 = 15$ subject to $x_1 \\ge 2$, $x_2 \\ge 1$, $x_3 \\ge 0$, and $x_4 \\ge 3$.',
      solution: 'Shift variables to non-negative integers: let $y_1 = x_1 - 2$, $y_2 = x_2 - 1$, $y_3 = x_3$, $y_4 = x_4 - 3$ (all $y_i \\ge 0$).\nThe equation becomes $y_1 + y_2 + y_3 + y_4 = 15 - (2 + 1 + 0 + 3) = 9$.\nBy Stars & Bars, the number of solutions is $\\binom{9 + 4 - 1}{4 - 1} = \\binom{12}{3} = 220$.'
    },
    {
      title: 'Warm-Up 2: Principle of Inclusion-Exclusion (Derangements)',
      problem: 'In how many ways can 4 distinct letters be placed into 4 matching envelopes so that no letter ends up in its own envelope?',
      solution: 'Let $A_i$ be the set of placements where letter $i$ is in its own envelope. Total placements $= 4! = 24$.\nBy Inclusion-Exclusion, the number of derangements $D_4$ is:\n$$D_4 = 4! - \\binom{4}{1}3! + \\binom{4}{2}2! - \\binom{4}{3}1! + \\binom{4}{4}0! = 24 - 24 + 12 - 4 + 1 = 9$$'
    }
  ]
};
