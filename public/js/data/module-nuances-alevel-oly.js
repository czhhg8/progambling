export const NUANCES_ALEVEL_OLY = {
  // =========================================================================
  // H2 MATH (9758) — 11 MODULES
  // =========================================================================
  'h2-9758-func-graphs': [
    {
      title: 'When does $f(x) = f^{-1}(x)$ ONLY have solutions on $y = x$?',
      nuance: 'If $f$ is strictly increasing, then $a < b \\implies f(a) < f(b)$, so $f(a) = b$ and $f(b) = a$ is impossible for $a \\neq b$ — every solution to $f(x) = f^{-1}(x)$ MUST lie on $y = x$. However, if $f$ is strictly decreasing, symmetric off-diagonal pairs $(a, b)$ and $(b, a)$ with $a \\neq b$ can satisfy $f(a) = b$ and $f(b) = a$: for example, $f(x) = 1 - x^3$ crosses $y = x$ once, yet $(0, 1)$ and $(1, 0)$ both satisfy $f(x) = f^{-1}(x)$ (and involutions like $f(x) = \\frac{1}{x}$ or $f(x) = \\frac{3-x}{x+1}$ satisfy $f = f^{-1}$ everywhere!).'
    },
    {
      title: 'Can a curve cross its own horizontal asymptote?',
      nuance: 'Yes — finitely or even infinitely many times! A horizontal asymptote $y = c$ only describes the limit $\\lim_{x \\to \\pm\\infty} f(x) = c$, placing zero restriction on finite $x$. For example, $f(x) = \\frac{x}{x^2 + 1}$ crosses $y = 0$ at $x = 0$, and $f(x) = \\frac{\\sin x}{x}$ crosses $y = 0$ infinitely often; by contrast, a vertical asymptote $x = a$ cannot be crossed if $a \\notin D_f$.'
    },
    {
      title: 'Why $D_{gf} = D_f$ only conditionally, and $R_{gf} \\neq R_g$ in general',
      nuance: 'In H2 Math (9758), $gf$ is defined on $D_f$ ONLY when $R_f \\subseteq D_g$; if $R_f$ spills outside $D_g$, then $gf$ simply does NOT exist (9758 excludes restricting $D_f$ to force $gf$ to exist). Even when $gf$ exists, its range is $g(R_f) \\subseteq R_g$ — not all of $R_g$ — because $f$ may only feed a strict subset of $D_g$ into $g$ (e.g. $f(x) = x^2$ and $g(x) = e^x$ gives $R_{gf} = [1, \\infty) \\subsetneq (0, \\infty) = R_g$).'
    },
    {
      title: 'Non-commutativity of $x$-scaling and $x$-translation ($f(2x - 1)$ trap)',
      nuance: 'Because horizontal transformations act on the variable $x$ directly rather than the whole expression, scaling and translating do NOT commute. To turn $y = f(x)$ into $y = f(2x - 1)$, you can either (1) translate $+1$ in $x$ ($x \\mapsto x - 1$) THEN scale by $\\frac{1}{2}$ ($x \\mapsto 2x$), OR (2) scale by $\\frac{1}{2}$ THEN translate $+\\frac{1}{2}$ ($x \\mapsto x - \\frac{1}{2}$); scaling first and translating $+1$ instead gives $f(2(x - 1)) = f(2x - 2)$.'
    }
  ],

  'h2-9758-seq-series': [
    {
      title: 'Why $u_n = S_n - S_{n-1}$ only holds for $n \\ge 2$',
      nuance: 'The formula $u_n = S_n - S_{n-1}$ relies on $S_{n-1}$ being well-defined, which fails at $n = 1$ unless $S_0 = 0$. If $S_n = n^2 + 1$, then $S_n - S_{n-1} = 2n - 1$ for $n \\ge 2$, which would predict $u_1 = 1$, whereas actually $u_1 = S_1 = 2$ — always check whether $u_1 = S_1$ matches the $n \\ge 2$ formula before claiming a single closed form.'
    },
    {
      title: '$u_n \\to 0$ is necessary, NOT sufficient, for $\\sum u_n$ to converge',
      nuance: 'If $\\sum_{n=1}^{\\infty} u_n$ converges, then $u_n = S_n - S_{n-1} \\to S - S = 0$. The converse is famously false: the harmonic series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ has $u_n \\to 0$, yet grouping terms in powers of $2$ gives $\\frac{1}{3}+\\frac{1}{4} > \\frac{1}{2}$, $\\frac{1}{5}+\\cdots+\\frac{1}{8} > \\frac{1}{2}$, so the partial sums grow without bound.'
    },
    {
      title: 'Geometric series formula breaks at $r = 1$ and oscillates for $r < 0$',
      nuance: 'The closed form $S_n = \\frac{a(1 - r^n)}{1 - r}$ divides by $0$ when $r = 1$ (where $S_n = na$), so whenever $r$ depends on a parameter you must split the $r = 1$ case. Also, when $-1 < r < 0$, the series converges to $\\frac{a}{1-r}$ even though $S_n$ alternates above and below the limit — inequalities like $|S_n - S_\\infty| < \\varepsilon$ must use $|r|^n$, not $r^n$.'
    },
    {
      title: 'Solving $L = f(L)$ assumes convergence — it does NOT prove it',
      nuance: 'For a recurrence $u_{n+1} = f(u_n)$, replacing both $u_{n+1}$ and $u_n$ by $L$ only finds *candidate* limits assuming $u_n$ actually converges. For example, $u_{n+1} = 2u_n - 1$ with $u_1 = 2$ solves $L = 2L - 1 \\implies L = 1$, yet the terms are $2, 3, 5, 9, 17, \\dots \\to \\infty$! Always check numerically on your GC (or confirm the question states that the sequence converges) before accepting $L$.'
    }
  ],

  'h2-9758-vectors': [
    {
      title: 'No cancellation law for dot or cross products',
      nuance: 'From $\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{a} \\cdot \\mathbf{c}$ (with $\\mathbf{a} \\neq \\mathbf{0}$), you CANNOT deduce $\\mathbf{b} = \\mathbf{c}$ — you only get $\\mathbf{a} \\perp (\\mathbf{b} - \\mathbf{c})$, meaning $\\mathbf{b}$ and $\\mathbf{c}$ share the same projection onto $\\mathbf{a}$. Likewise, $\\mathbf{a} \\times \\mathbf{b} = \\mathbf{a} \\times \\mathbf{c}$ only implies $\\mathbf{b} - \\mathbf{c} = \\lambda \\mathbf{a}$ for some scalar $\\lambda$; you need BOTH equalities simultaneously (with $\\mathbf{a} \\neq \\mathbf{0}$) to force $\\mathbf{b} = \\mathbf{c}$.'
    },
    {
      title: 'Distinguishing intersecting, parallel, and skew lines in 3D',
      nuance: 'In 2D, any two non-parallel lines must intersect, but in 3D they can pass right over each other (**skew lines**). To classify two lines $\\mathbf{r} = \\mathbf{a}_1 + \\lambda \\mathbf{d}_1$ and $\\mathbf{r} = \\mathbf{a}_2 + \\mu \\mathbf{d}_2$, first check if $\\mathbf{d}_1 = k\\mathbf{d}_2$ (parallel or identical); if not, solve two coordinate equations for $(\\lambda, \\mu)$ and test the third — agreement gives the intersection point, while a contradiction proves they are skew!'
    },
    {
      title: 'Acute angle traps: lines vs planes vs line-to-plane',
      nuance: 'Reversing a direction vector $\\mathbf{d}$ or normal $\\mathbf{n}$ flips the sign of the dot product without changing the geometric line or plane, which is why the acute angle between two lines or two planes uses $|\\mathbf{u} \\cdot \\mathbf{v}|$ in $\\cos\\theta = \\frac{|\\mathbf{u}\\cdot\\mathbf{v}|}{|\\mathbf{u}||\\mathbf{v}|}$. For a line and a plane, however, $\\mathbf{d}$ and $\\mathbf{n}$ give the angle with the normal, so you need $\\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$ — forgetting $\\sin$ instead of $\\cos$ returns the complement $90^\\circ - \\theta$.'
    },
    {
      title: 'Plane distance trap: divide by $|\\mathbf{n}|$ and match normals for parallel planes',
      nuance: 'For a plane $\\mathbf{r} \\cdot \\mathbf{n} = d$, the perpendicular distance from the origin is $\\frac{|d|}{|\\mathbf{n}|}$ — NOT $|d|$ unless $\\mathbf{n}$ is already a unit vector! Likewise, to find the distance between two parallel planes like $2x - y + 2z = 5$ and $4x - 2y + 4z = 16$, you MUST first scale them to share the same normal ($2x - y + 2z = 8$) before taking $\\frac{|8 - 5|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = 1$.'
    }
  ],

  'h2-9758-complex': [
    {
      title: 'Conjugate Root Theorem ONLY holds when ALL coefficients are real',
      nuance: 'Students reflexively pair every complex root $z_0$ with $z_0^*$, but the proof takes conjugates of $\\sum a_k z^k = 0$ and uses $a_k^* = a_k$. If even one coefficient is non-real, the theorem fails: $z^2 - iz = z(z - i) = 0$ has roots $0$ and $i$, NOT $-i$.'
    },
    {
      title: 'Why $\\mathbb{C}$ cannot be ordered like $\\mathbb{R}$',
      nuance: 'No inequality $<$ on $\\mathbb{C}$ can satisfy the usual order axioms (where squares of non-zero numbers are positive). If $i > 0$, multiplying by $i$ gives $i^2 = -1 > 0$, a contradiction; if $i < 0$, then $-i > 0$ so $(-i)^2 = -1 > 0$, also a contradiction. Thus expressions like $z_1 < z_2$ are meaningless in $\\mathbb{C}$ — you can only compare real quantities such as $|z_1| < |z_2|$ or $\\operatorname{Re}(z_1) < \\operatorname{Re}(z_2)$.'
    },
    {
      title: 'Why $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ fails for negative reals',
      nuance: 'Using $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ blindly gives $-1 = i^2 = \\sqrt{-1}\\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$, an absurdity! The identity $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ holds only when at least one of $a, b \\in \\mathbb{R}$ is non-negative; for negative reals, always pull out $i$ first (writing $\\sqrt{-a} = i\\sqrt{a}$ for $a > 0$) before multiplying.'
    }
  ],

  'h2-9758-calculus': [
    {
      title: '$f\'(a) = 0$ is neither necessary nor sufficient for a local extremum',
      nuance: 'A local extremum can occur where $f\'(a)$ does not exist — e.g. $f(x) = |x|$ has a strict local minimum at $x = 0$ despite a sharp corner (and endpoints of a closed interval can also be extrema). Conversely, $f\'(a) = 0$ does not guarantee an extremum: $f(x) = x^3$ has $f\'(0) = 0$ at a stationary point of inflection.'
    },
    {
      title: 'Why $f\'\'(a) = 0$ is completely inconclusive',
      nuance: 'When $f\'(a) = 0$ and $f\'\'(a) = 0$, the second derivative test says nothing — do NOT automatically declare a point of inflection! At $x = 0$, $f(x) = x^4$ has a minimum, $f(x) = -x^4$ has a maximum, and $f(x) = x^3$ has an inflection, yet all three satisfy $f\'(0) = f\'\'(0) = 0$; you must fall back to the first-derivative sign test.'
    },
    {
      title: '$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ can have DIFFERENT constants on $x < 0$ and $x > 0$',
      nuance: 'Because $\\frac{1}{x}$ is undefined at $x = 0$, its domain $(-\\infty, 0) \\cup (0, \\infty)$ has two disconnected pieces. Any function equal to $\\ln(-x) + C_1$ for $x < 0$ and $\\ln(x) + C_2$ for $x > 0$ (with $C_1 \\neq C_2$) has derivative $\\frac{1}{x}$ everywhere on its domain — the single $+C$ theorem only holds on a connected interval.'
    },
    {
      title: 'Dividing by $y$ in separable ODEs can lose equilibrium solutions',
      nuance: 'When solving $\\frac{dy}{dx} = y(1 - y)$ by separating variables, dividing by $y(1 - y)$ implicitly assumes $y \\neq 0$ and $y \\neq 1$. That algebraic step can silently discard the constant (equilibrium) solutions $y \\equiv 0$ and $y \\equiv 1$; always check where the factor you divided by vanishes before writing the general solution.'
    }
  ],

  'h2-9758-6-1-prob': [
    {
      title: 'Mutually exclusive vs Independent: for non-zero probabilities, they are opposites!',
      nuance: 'Students often confuse the two, yet if $P(A) > 0$ and $P(B) > 0$, mutually exclusive events ($P(A \\cap B) = 0$) can NEVER be independent, because independence requires $P(A \\cap B) = P(A)P(B) > 0$. Intuitively, if $A$ and $B$ are mutually exclusive, knowing $A$ occurred tells you with 100% certainty that $B$ did NOT occur — maximal dependence!'
    },
    {
      title: 'Pairwise independence does NOT imply mutual independence',
      nuance: 'Toss two fair coins and let $A$ = "first coin H", $B$ = "second coin H", and $C$ = "coins match". Each pair is independent ($P(A\\cap B) = P(A\\cap C) = P(B\\cap C) = \\frac{1}{4} = \\frac{1}{2}\\cdot\\frac{1}{2}$), yet $P(A \\cap B \\cap C) = \\frac{1}{4} \\neq \\frac{1}{8} = P(A)P(B)P(C)$ because $A$ and $B$ together completely determine $C$.'
    },
    {
      title: 'The "choose at least 1" overcounting trap in P&C',
      nuance: 'To pick a committee of $3$ from $4$ women and $5$ men with at least $1$ woman, computing $\\binom{4}{1}\\binom{8}{2} = 112$ is WRONG (the true answer is $\\binom{9}{3} - \\binom{5}{3} = 74$). A committee with $2$ women $\\{W_1, W_2, M_1\\}$ gets counted twice — once with $W_1$ as the "guaranteed" woman and once with $W_2$ — and a $3$-woman committee gets counted three times; use the complement or disjoint cases instead.'
    }
  ],

  'h2-9758-6-2-drv-binomial': [
    {
      title: 'Why $\\operatorname{Var}(X_1 + X_2) \\neq \\operatorname{Var}(2X)$',
      nuance: 'Scaling a single random variable $X$ by $2$ doubles every deviation from the mean, so $\\operatorname{Var}(2X) = 4\\operatorname{Var}(X)$. Adding two independent copies $X_1 + X_2$ allows positive and negative deviations to partially cancel, giving $\\operatorname{Var}(X_1 + X_2) = \\operatorname{Var}(X_1) + \\operatorname{Var}(X_2) = 2\\operatorname{Var}(X)$ — never confuse $2X$ (one draw doubled) with $X_1 + X_2$ (two independent draws summed).'
    },
    {
      title: '$E(g(X)) \\neq g(E(X))$ unless $g$ is linear',
      nuance: 'Expectation only commutes with linear functions $g(x) = ax + b$. For nonlinear functions like $g(x) = x^2$ or $g(x) = 1/x$, $E(X^2) - [E(X)]^2 = \\operatorname{Var}(X) > 0$ for any non-constant $X$ (a special case of Jensen\'s inequality: $E(g(X)) \\ge g(E(X))$ whenever $g$ is convex).'
    },
    {
      title: 'When Binomial silently fails: sampling without replacement',
      nuance: 'A Binomial model $B(n, p)$ demands fixed $n$, independent trials, and constant success probability $p$. Drawing $5$ cards without replacement from a $52$-card deck breaks both independence and constant $p$ (the exact model is Hypergeometric), and Binomial is only a safe approximation when the sample size is tiny compared to the population (rule of thumb: $n < 0.05N$).'
    }
  ],

  'h2-9758-6-3-normal': [
    {
      title: '$P(X = c) = 0$ does NOT mean $X = c$ is impossible',
      nuance: 'For a continuous random variable $X \\sim N(\\mu, \\sigma^2)$, every single exact value $c$ has probability $0$ because a single point has zero width under the PDF curve — yet when you observe $X$, SOME exact value $c$ occurs! Probability $0$ means "measure zero", not "empty event", which is also why $P(X \\le c) = P(X < c)$ for continuous (but NOT discrete) distributions.'
    },
    {
      title: 'Sum of two Normals is Normal only if they are jointly Normal (e.g. independent)',
      nuance: 'If $X \\sim N(\\mu_1, \\sigma_1^2)$ and $Y \\sim N(\\mu_2, \\sigma_2^2)$ are independent, then $aX + bY$ is Normal. Without independence, this can fail dramatically: let $X \\sim N(0,1)$ and set $Y = X$ if $|X| > 1$ and $Y = -X$ if $|X| \\le 1$; then $Y \\sim N(0,1)$ marginally too, yet $X + Y = 0$ with positive probability $P(|X| \\le 1) \\approx 0.68$, so $X + Y$ is not even continuous!'
    },
    {
      title: 'Why variances ADD even when subtracting $aX - bY$',
      nuance: 'For independent $X$ and $Y$, $\\operatorname{Var}(aX - bY) = a^2\\operatorname{Var}(X) + (-b)^2\\operatorname{Var}(Y) = a^2\\sigma_X^2 + b^2\\sigma_Y^2$. Subtracting two noisy measurements does NOT cancel their uncertainty — if $X$ is unexpectedly high while $Y$ is unexpectedly low, the difference $X - Y$ swings even further from $\\mu_X - \\mu_Y$.'
    }
  ],

  'h2-9758-6-4-sampling': [
    {
      title: '$S^2$ is unbiased for $\\sigma^2$, yet $S = \\sqrt{S^2}$ is STILL biased for $\\sigma$',
      nuance: 'Bessel\'s correction (dividing by $n - 1$ instead of $n$) makes $E(S^2) = \\sigma^2$ exact because sample deviations around $\\bar{X}$ underestimate deviations around $\\mu$. However, because $\\sqrt{\\cdot}$ is strictly concave, Jensen\'s inequality gives $E(S) = E(\\sqrt{S^2}) < \\sqrt{E(S^2)} = \\sigma$ — taking the square root of an unbiased variance estimator slightly underestimates the standard deviation!'
    },
    {
      title: 'CLT applies to the sample mean $\\bar{X}$, NOT to the individual observations $X_i$',
      nuance: 'No matter how large $n$ gets, the histogram of your raw data $X_1, \\dots, X_n$ will mirror the skewed or bimodal population distribution — it does NOT become bell-shaped. The Central Limit Theorem says that the distribution of the *sample mean* $\\bar{X}$ (across repeated samples of size $n$) approaches $N(\\mu, \\sigma^2/n)$.'
    },
    {
      title: 'The $\\sqrt{n}$ law: halving the error costs FOUR times the sample size',
      nuance: 'Because $\\operatorname{SD}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}$ rather than $\\frac{\\sigma}{n}$, doubling the sample size only shrinks the standard error by a factor of $\\sqrt{2} \\approx 1.41$. To cut the margin of error in half, you must quadruple $n$ — a fundamental diminishing-returns barrier in statistics.'
    }
  ],

  'h2-9758-6-5-hyptest': [
    {
      title: '"Do not reject $H_0$" is NOT "accept $H_0$"',
      nuance: 'Failing to find sufficient evidence against $H_0$ does not prove $H_0$ is true — absence of evidence is not evidence of absence. A tiny sample size $n$ can easily fail to reject a genuinely false $H_0$ simply because the test has low statistical power.'
    },
    {
      title: 'A $p$-value is $P(\\text{data as extreme} \\mid H_0)$, NOT $P(H_0 \\text{ true} \\mid \\text{data})$',
      nuance: 'Confusing $P(E \\mid H_0)$ with $P(H_0 \\mid E)$ is the prosecutor\'s fallacy. A $p$-value of $0.03$ does NOT mean "there is a 3% chance $H_0$ is true" — $H_0$ is either true or false, and $0.03$ is the probability of observing a test statistic at least as extreme *assuming* $H_0$ holds.'
    },
    {
      title: 'Choosing a 1-tail vs 2-tail test AFTER seeing $\\bar{x}$ is invalid',
      nuance: 'Switching from a 2-tail test to a 1-tail test in the direction of the observed $\\bar{x}$ halves the $p$-value and secretly doubles your false-rejection probability (the true significance level) from $\\alpha$ to $2\\alpha$. The alternative hypothesis $H_1$ must be fixed from the research question *before* inspecting the sample data.'
    }
  ],

  'h2-9758-6-6-regression': [
    {
      title: '$r = 0$ only means zero LINEAR correlation, not independence',
      nuance: 'Pearson\'s $r$ measures strictly linear association. Points lying perfectly on $y = x^2$ for $x \\in \\{-2, -1, 0, 1, 2\\}$ follow a deterministic relationship with zero noise, yet symmetry forces $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = 0$, giving $r = 0$ — always inspect the scatter diagram!'
    },
    {
      title: 'The regression line of $y$ on $x$ is NOT the inverse of $x$ on $y$',
      nuance: 'Minimising vertical squared residuals $\\sum (y_i - \\hat{y}_i)^2$ gives slope $b_{yx} = r\\frac{s_y}{s_x}$, whereas minimising horizontal squared residuals gives $b_{xy} = r\\frac{s_x}{s_y}$. Thus the product of slopes is $b_{yx} b_{xy} = r^2 \\le 1$, so the two lines only coincide when $|r| = 1$ (otherwise they intersect at $(\\bar{x}, \\bar{y})$ at an acute angle).'
    },
    {
      title: 'High $|r|$ does NOT prove linearity (and extrapolating is hazardous)',
      nuance: 'A smooth, strictly increasing curve like $y = e^x$ over $[0, 3]$ or $y = x^2$ over $[1, 5]$ can easily produce $r > 0.96$ even though the true relationship is curved (Anscombe\'s quartet famously exhibits four wildly different datasets with identical $r = 0.816$ and identical regression lines). Even when a linear fit is good inside the data range, extrapolating outside can fail catastrophically.'
    }
  ],

  // =========================================================================
  // H2 FURTHER MATH (9649) — 8 MODULES
  // =========================================================================
  'fm-9649-complex-polar': [
    {
      title: '$\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$ only holds modulo $2\\pi$',
      nuance: 'For the principal argument $\\operatorname{Arg}(z) \\in (-\\pi, \\pi]$, adding arguments can spill outside $(-\\pi, \\pi]$: if $z_1 = z_2 = -1 + i$, then $\\operatorname{Arg}(z_1) = \\frac{3\\pi}{4}$, so $\\operatorname{Arg}(z_1) + \\operatorname{Arg}(z_2) = \\frac{3\\pi}{2}$, whereas $\\operatorname{Arg}(z_1 z_2) = \\operatorname{Arg}(-2i) = -\\frac{\\pi}{2}$. Always add or subtract $2\\pi$ to bring the result back into $(-\\pi, \\pi]$.'
    },
    {
      title: 'Polar curves can intersect at the pole $r = 0$ at DIFFERENT $\\theta$ values',
      nuance: 'Solving $r_1(\\theta) = r_2(\\theta)$ simultaneously only finds intersections that occur at the *same* angle $\\theta$. Two curves can both pass through the pole at different angles (e.g. $r = \\sin\\theta$ at $\\theta = 0$ and $r = \\cos\\theta$ at $\\theta = \\frac{\\pi}{2}$), or meet at $(r, \\theta)$ and $(-r, \\theta + \\pi)$ when negative $r$ is permitted — always check the pole and sketch the curves!'
    },
    {
      title: 'De Moivre\'s theorem for fractional powers is multi-valued',
      nuance: 'Writing $(\\cos\\theta + i\\sin\\theta)^{1/n} = \\cos\\frac{\\theta}{n} + i\\sin\\frac{\\theta}{n}$ finds only ONE of the $n$ distinct $n$-th roots. Because $\\theta$ is only defined up to $+2k\\pi$, you must replace $\\theta$ by $\\theta + 2k\\pi$ ($k = 0, 1, \\dots, n-1$) before dividing by $n$ to capture all $n$ equally spaced roots on the circle.'
    }
  ],

  'fm-9649-calc-num': [
    {
      title: 'Dropping absolute values in arc length can make a perimeter integrate to $0$',
      nuance: 'For the astroid $x = \\cos^3 t, y = \\sin^3 t$, the speed is $\\sqrt{9\\cos^4 t\\sin^2 t + 9\\sin^4 t\\cos^2 t} = 3|\\sin t \\cos t|$. Dropping the absolute value bars and integrating $3\\sin t\\cos t$ from $0$ to $2\\pi$ gives $0$ instead of $6$ — whenever $\\sqrt{u^2}$ appears in arc length or surface area, keep $|u|$ and split the interval at sign changes (or use symmetry on $[0, \\pi/2]$).'
    },
    {
      title: 'When Newton-Raphson cycles, diverges, or slows down',
      nuance: 'Newton-Raphson is not guaranteed to converge: for $f(x) = x^{1/3}$, the iteration gives $x_{n+1} = -2x_n$, diverging from EVERY non-zero starting point; and for $f(x) = x^3 - 2x + 2$, starting at $x_0 = 0$ traps you in the 2-cycle $0 \\leftrightarrow 1$. Even when it converges, at a repeated root (where $f(\\alpha) = f\'(\\alpha) = 0$) convergence degrades from quadratic to merely linear.'
    },
    {
      title: 'Why Simpson\'s rule is exact for cubics, not just quadratics',
      nuance: 'Simpson\'s rule fits a quadratic through three equally spaced points, so you might expect it to fail on degree-$3$ polynomials. By symmetry of the error term around the midpoint, the cubic contribution integrates to $0$, making Simpson\'s rule exact up to degree $3$ (with error proportional to $h^4 f^{(4)}(\\xi)$) — a "free" extra order of accuracy!'
    }
  ],

  'fm-9649-mvc': [
    {
      title: 'Existence of both $f_x(0,0)$ and $f_y(0,0)$ does NOT even imply continuity!',
      nuance: 'In 1D, differentiability implies continuity, but in 2D having both partial derivatives exist is far weaker. For $f(x, y) = \\frac{xy}{x^2 + y^2}$ (with $f(0,0) = 0$), along the axes $f(x, 0) = f(0, y) = 0$, so $f_x(0,0) = f_y(0,0) = 0$, yet along $y = x$ we have $f(x, x) = \\frac{1}{2} \\not\\to 0$ — $f$ is discontinuous at the origin.'
    },
    {
      title: 'When the Hessian discriminant $D = f_{xx}f_{yy} - f_{xy}^2 = 0$ is inconclusive',
      nuance: 'At a stationary point with $D = 0$, anything can happen: $f(x, y) = x^4 + y^4$ has a strict local minimum at $(0,0)$, $f(x, y) = -x^4 - y^4$ has a maximum, $f(x, y) = x^3 + y^3$ has a saddle, and $f(x, y) = x^2$ has a whole trough of non-isolated minima. You must inspect $f(x, y) - f(a, b)$ directly along test paths.'
    },
    {
      title: 'Gradient $\\nabla f$ is a 2D vector in the $xy$-plane, NOT the 3D surface normal',
      nuance: 'Students often mix up the 2D gradient $\\nabla f(a, b) = \\begin{pmatrix} f_x \\\\ f_y \\end{pmatrix}$ with the 3D surface normal $\\mathbf{n} = \\begin{pmatrix} f_x \\\\ f_y \\\\ -1 \\end{pmatrix}$. Remember: $\\nabla f$ lives flat in the $xy$-plane, pointing in the direction of steepest ascent and perpendicular to the 2D level curve $f(x, y) = c$, whereas $\\mathbf{n}$ sticks out of the 3D surface $z = f(x, y)$. Also always normalise $\\mathbf{u}$ to unit length before computing $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$!'
    }
  ],

  'fm-9649-linalg-rec-de': [
    {
      title: 'Matrix zero divisors: $AB = O$ does NOT imply $A = O$ or $B = O$',
      nuance: 'Non-zero matrices can multiply to the zero matrix — even a single non-zero matrix can satisfy $A^2 = O$ (nilpotent), such as $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Consequently, you can only cancel $A$ from $AB = AC$ when $A$ is invertible ($\\det A \\neq 0$).'
    },
    {
      title: 'Repeated eigenvalues do NOT automatically forbid diagonalisability',
      nuance: 'Distinct eigenvalues are sufficient for diagonalisability, NOT necessary. Both $I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ and $J = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ have repeated eigenvalue $\\lambda = 1$ (algebraic multiplicity $2$), yet $I$ is already diagonal (geometric multiplicity $2$) while $J$ has only a 1D eigenspace and cannot be diagonalised.'
    },
    {
      title: 'Resonance in non-homogeneous ODEs and recurrences',
      nuance: 'When choosing a particular integral (or particular solution) for $y\'\' + py\' + qy = g(x)$ or $u_{n+2} + pu_{n+1} + qu_n = g(n)$, if $g$ already solves the homogeneous equation, the naive trial vanishes upon substitution. You must multiply the trial by $x$ (or $n$) — or by $x^2$ ($n^2$) if it matches a *repeated* root of the auxiliary equation.'
    }
  ],

  'fm-9649-3-1-drv': [
    {
      title: 'Memorylessness of Geometric does NOT mean "you are due for a win"',
      nuance: 'For $X \\sim \\operatorname{Geo}(p)$, $P(X > m + n \\mid X > m) = P(X > n)$: after $m$ consecutive failures, the remaining wait has the exact same distribution as starting fresh. Thinking a string of tails makes heads "overdue" is the Gambler\'s Fallacy — and Geometric is the *only* discrete distribution with this memoryless property.'
    },
    {
      title: 'Sum of independent Poissons is Poisson, but their difference is NOT',
      nuance: 'If $X \\sim \\operatorname{Po}(\\lambda_1)$ and $Y \\sim \\operatorname{Po}(\\lambda_2)$ are independent, then $X + Y \\sim \\operatorname{Po}(\\lambda_1 + \\lambda_2)$. However, $X - Y$ can take negative integer values (and has mean $\\lambda_1 - \\lambda_2$ while its variance is $\\lambda_1 + \\lambda_2 \\neq \\text{mean}$), so $X - Y$ is NEVER Poisson — and $2X$ is not Poisson either because it only takes even values and has $\\operatorname{Var}(2X) = 4\\lambda_1 \\neq E(2X) = 2\\lambda_1$!'
    },
    {
      title: 'Why $E(X) = \\operatorname{Var}(X) = \\mu$ is a quick diagnostic for Poisson models',
      nuance: 'Every Poisson distribution satisfies mean $=$ variance $= \\mu$, and requires events to occur independently, singly, and at a constant average rate. If real-world events arrive in clusters (e.g. families entering a mall together) or rates vary over time (rush hour vs midnight), observed variance will typically far exceed the mean — signalling that a simple Poisson model is inappropriate.'
    }
  ],

  'fm-9649-3-2-crv': [
    {
      title: 'A probability density $f(x)$ CAN exceed $1$',
      nuance: 'Students often reject a PDF because $f(x) > 1$, confusing density with probability. Only the *integral* $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$ is constrained (along with $f(x) \\ge 0$): for $X \\sim U(0, 0.2)$, the density is $f(x) = 5$ on $(0, 0.2)$, and $f(x)$ can even be unbounded (e.g. $f(x) = \\frac{1}{2\\sqrt{x}}$ on $(0, 1)$).'
    },
    {
      title: 'Mean vs Median on skewed continuous distributions',
      nuance: 'For a symmetric distribution (when the mean exists), mean $=$ median, but right-skewed distributions pull the mean above the median. For $X \\sim \\operatorname{Exp}(\\lambda)$, the median is $\\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}$, strictly less than $E(X) = \\frac{1}{\\lambda}$ — over 63% of observations fall *below* the mean ($P(X < 1/\\lambda) = 1 - e^{-1} \\approx 0.632$).'
    },
    {
      title: 'Piecewise CDFs must be continuous: always carry forward the cumulative area!',
      nuance: 'Even when a piecewise PDF $f(x)$ has a jump at $x = c$, its CDF $F(x) = \\int_{-\\infty}^x f(t)\\,dt$ MUST be continuous and non-decreasing everywhere. The #1 exam mistake is writing $\\int_c^x f_2(t)\\,dt$ on the second interval while forgetting to add $F(c)$ from the first interval — always sanity-check that adjacent pieces agree at $x = c$ and that $F(x)$ reaches $1$ at the upper endpoint!'
    }
  ],

  'fm-9649-3-3-tests-ci': [
    {
      title: 'A 95% confidence interval does NOT mean "95% probability $\\mu$ is in this interval"',
      nuance: 'Once you compute a concrete interval like $[12.1, 14.7]$, the true population mean $\\mu$ is a fixed constant — it is either inside or outside (probability $1$ or $0$). The 95% confidence refers to the *procedure*: across repeated random samples, 95% of the randomly generated intervals will capture the fixed $\\mu$.'
    },
    {
      title: '$\\chi^2$ goodness-of-fit: merge $E_i < 5$ (not $O_i < 5$) and count estimated parameters',
      nuance: 'The validity of the $\\chi^2$ approximation depends on the *expected* frequencies $E_i \\ge 5$, NEVER the observed frequencies $O_i$ — a cell with $O_i = 0$ and $E_i = 7$ is totally fine! Also, the degrees of freedom are $\\nu = k - 1 - m$, where $k$ is the number of cells *after* merging and $m$ is the number of distribution parameters estimated from the sample data.'
    },
    {
      title: 'Paired $t$-test vs Two-sample $z$-test: when to pair vs treat as independent',
      nuance: 'Before-and-after measurements on the *same* subjects are NOT independent — they must be reduced to a single sample of differences $D_i = X_i - Y_i$ and tested with a **paired $t$-test** ($\\nu = n - 1$), which cancels out subject-to-subject variation. By contrast, two genuinely *independent* groups (with known variances or both large samples) are compared using a **two-sample $z$-test**.'
    }
  ],

  'fm-9649-3-4-nonparam': [
    {
      title: 'Wilcoxon Signed-Rank requires SYMMETRY, not just continuity',
      nuance: 'While Wilcoxon Signed-Rank is "distribution-free" (no Normality needed), it still assumes the underlying distribution of differences is symmetric about the hypothesised median $m_0$. If the data is noticeably skewed, the Sign test remains valid for the median, whereas Wilcoxon Signed-Rank can reject even when the true median equals $m_0$!'
    },
    {
      title: 'Zero differences are discarded — and reduce the effective sample size $n$!',
      nuance: 'In both the Sign test and the Wilcoxon Matched-Pair Signed-Rank test, any observation with $d_i = 0$ (or $x_i = m_0$) carries no sign information and is dropped completely, reducing the effective sample size $n$ BEFORE looking up Binomial probabilities or the MF27 Wilcoxon critical value and BEFORE checking $P + Q = \\frac{n(n+1)}{2}$. (Note: tied non-zero $|d_i|$ ranks are excluded in 9649.)'
    },
    {
      title: 'Why nonparametric tests aren\'t "free": lower efficiency when data IS Normal',
      nuance: 'When the population truly is Normal, the $t$-test is more powerful than the Sign test (the Sign test is only about $64\\%$ as data-efficient, needing roughly $57\\%$ more observations for the same power). Surprisingly, Wilcoxon Signed-Rank retains about $95\\%$ of the $t$-test\'s efficiency on Normal data and can actually *beat* the $t$-test when heavy tails or outliers are present!'
    }
  ],

  // =========================================================================
  // H3 MATH (9820) — 4 MODULES
  // =========================================================================
  'h3-9820-logic-proof': [
    {
      title: 'The "all horses are the same colour" flaw: checking enough base cases',
      nuance: 'The famous bogus induction claims any $n$ horses share a colour by overlapping subsets of size $n - 1$: $\\{H_1, \\dots, H_{n-1}\\}$ and $\\{H_2, \\dots, H_n\\}$. The inductive step secretly assumes those two subsets overlap — which requires $n - 2 \\ge 1$, i.e. $n \\ge 3$! Because the bridge from $n = 1$ to $n = 2$ is never established, checking only $n = 1$ leaves the entire chain broken.'
    },
    {
      title: 'Vacuous truth: why $P \\implies Q$ is TRUE whenever $P$ is false',
      nuance: 'In formal logic, $P \\implies Q$ is only falsified when $P$ is true and $Q$ is false (a counterexample). Thus "for every $x \\in \\emptyset$, $x^2 < 0$" is vacuously TRUE because no $x \\in \\emptyset$ can serve as a counterexample — this is why you should always verify your hypotheses aren\'t accidentally empty when stating a theorem.'
    },
    {
      title: 'Contrapositive vs Converse (and Strong vs Weak Induction)',
      nuance: 'The contrapositive $(\\neg Q \\implies \\neg P)$ is logically equivalent to $(P \\implies Q)$, whereas the converse $(Q \\implies P)$ is completely independent — proving "if $x = 2$ then $x^2 = 4$" does not prove "if $x^2 = 4$ then $x = 2$". Similarly, Strong Induction feels stronger than Weak Induction, yet they are logically equivalent (applying Weak Induction to $Q(n) \\equiv \\forall k \\le n, P(k)$ yields Strong Induction).'
    }
  ],

  'h3-9820-heuristics-nt': [
    {
      title: 'Modular cancellation requires $\\gcd(c, m) = 1$',
      nuance: 'From $ac \\equiv bc \\pmod m$, you CANNOT cancel $c$ freely: $2 \\cdot 3 \\equiv 2 \\cdot 6 \\pmod 6$, yet $3 \\not\\equiv 6 \\pmod 6$. The exact rule is $ac \\equiv bc \\pmod m \\iff a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}$, so dividing by $c$ preserves the modulus $m$ if and only if $\\gcd(c, m) = 1$.'
    },
    {
      title: 'Why Euclid\'s trick works for $4k + 3$ primes but FAILS for $4k + 1$ primes',
      nuance: 'Assuming finitely many $4k + 3$ primes $p_1, \\dots, p_r$, the number $N = 4p_1\\cdots p_r - 1 \\equiv 3 \\pmod 4$ cannot be a product of $4k + 1$ primes alone (since $(4a+1)(4b+1) \\equiv 1 \\pmod 4$), so $N$ must have a new $4k + 3$ prime factor. Replacing $-1$ with $+1$ fails because $N = 4p_1\\cdots p_r + 1 \\equiv 1 \\pmod 4$ CAN be a product of TWO $4k + 3$ primes (e.g. $4(5) + 1 = 21 = 3 \\times 7$)! Proving infinitely many $4k + 1$ primes needs $N = (2p_1\\cdots p_r)^2 + 1$ and quadratic reciprocity ($-1$ is a square mod $p \\iff p \\equiv 1 \\pmod 4$).'
    },
    {
      title: 'Limit algebra $\\lim(a_n + b_n) = \\lim a_n + \\lim b_n$ requires BOTH limits to exist',
      nuance: 'You can have $\\lim_{n\\to\\infty}(a_n + b_n)$ exist even when neither $\\lim a_n$ nor $\\lim b_n$ exists — e.g. $a_n = (-1)^n$ and $b_n = -(-1)^n$ give $a_n + b_n = 0$. Similarly, in recursive sequences, taking limits of $x_{n+1} = f(x_n)$ to solve $L = f(L)$ ONLY identifies *candidate* limits: you must separately prove convergence (e.g. Monotone Convergence Theorem) first!'
    }
  ],

  'h3-9820-ineq-calc': [
    {
      title: 'Why "WLOG $a \\le b \\le c$" is VALID for symmetric inequalities, INVALID for cyclic ones',
      nuance: 'If an inequality is *symmetric* (invariant under all $6$ permutations of $a, b, c$), you may freely assume $a \\le b \\le c$. If it is only *cyclic* (invariant under $(a, b, c) \\to (b, c, a)$, like $\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a}$), cyclic shifts preserve the orientation of $(a, b, c)$, so you can ONLY assume $a = \\max(a, b, c)$ — leaving TWO distinct orderings: $a \\ge b \\ge c$ and $a \\ge c \\ge b$!'
    },
    {
      title: 'AM-GM requires non-negative terms and a consistent equality case',
      nuance: 'Applying AM-GM to terms that can be negative is invalid (e.g. $x + \\frac{1}{x} \\ge 2$ fails for $x < 0$). Even when terms are positive, chaining multiple AM-GM inequalities can fail to be tight if their equality conditions conflict — always check whether there actually exists a point $(a, b, c)$ achieving equality simultaneously across every step.'
    },
    {
      title: 'Cauchy Principal Value $\\neq$ convergence of $\\int_{-\\infty}^{\\infty} f(x)\\,dx$',
      nuance: 'The improper integral $\\int_{-\\infty}^{\\infty} x\\,dx$ is defined as $\\lim_{A\\to-\\infty}\\int_A^0 x\\,dx + \\lim_{B\\to\\infty}\\int_0^B x\\,dx$, where $A$ and $B$ approach $\\pm\\infty$ *independently*. Both halves diverge, so $\\int_{-\\infty}^{\\infty} x\\,dx$ DIVERGES — even though the symmetric limit $\\lim_{R\\to\\infty}\\int_{-R}^{R} x\\,dx = 0$ exists (that is merely the Cauchy Principal Value).'
    }
  ],

  'h3-9820-comb-invest': [
    {
      title: 'Bijection proofs must verify well-definedness, injectivity, AND surjectivity',
      nuance: 'Defining a clever map $\\phi: A \\to B$ is only half a bijection proof: you must verify that $\\phi(a)$ actually lands inside $B$ (well-defined) and construct an explicit inverse $\\phi^{-1}: B \\to A$ (which simultaneously proves injectivity and surjectivity). Skipping the inverse check is the #1 way subtle edge-case failures sneak into combinatorial proofs.'
    },
    {
      title: 'PIE: alternating signs over intersections, and why $D_n / n! \\to 1/e$',
      nuance: 'In Principle of Inclusion-Exclusion, $|A_1 \\cup \\cdots \\cup A_n| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\cdots$ alternates signs because an element in $k \\ge 1$ sets gets counted $\\sum_{j=1}^k (-1)^{j-1}\\binom{k}{j} = 1 - (1-1)^k = 1$ time. For derangements $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$, the alternating tail decays so fast that $D_n$ is the nearest integer to $n!/e$ for every $n \\ge 1$ — the probability of no fixed points is essentially $1/e \\approx 36.8\\%$ whether $n = 10$ or $n = 10^9$!'
    },
    {
      title: 'Stars and Bars: non-negative vs strictly positive integer solutions',
      nuance: 'The number of solutions to $x_1 + \\cdots + x_k = n$ in *non-negative* integers ($x_i \\ge 0$) is $\\binom{n + k - 1}{k - 1}$, whereas in *positive* integers ($x_i \\ge 1$) it is $\\binom{n - 1}{k - 1}$. Upper bounds like $x_i \\le m$ cannot be handled by shifting variables alone — they require combining Stars and Bars with PIE.'
    }
  ],

  // =========================================================================
  // OLYMPIAD — 6 MODULES
  // =========================================================================
  'oly-nt': [
    {
      title: 'Lifting the Exponent (LTE) fails for $p = 2$ unless you handle $4 \\mid (x - y)$',
      nuance: 'For odd prime $p$ with $p \\mid (x - y)$ and $p \\nmid x, y$, $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$. For $p = 2$, this FAILS when $x - y \\equiv 2 \\pmod 4$ and $n$ is even: $v_2(3^2 - 1^2) = v_2(8) = 3 \\neq v_2(2) + v_2(2) = 2$! The corrected $p = 2$ formula for even $n$ is $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$ (and the standard formula holds for $p = 2$ if $4 \\mid (x - y)$ or $n$ is odd).'
    },
    {
      title: 'Coprimality conditions in Fermat\'s Little Theorem and Euler\'s Theorem',
      nuance: '$a^{p-1} \\equiv 1 \\pmod p$ requires $p \\nmid a$ (whereas $a^p \\equiv a \\pmod p$ holds for ALL integers $a$). More subtly, Euler\'s theorem $a^{\\varphi(n)} \\equiv 1 \\pmod n$ strictly requires $\\gcd(a, n) = 1$: for $a = 2, n = 6$, $\\varphi(6) = 2$, yet $2^2 = 4 \\not\\equiv 1 \\pmod 6$ — when $\\gcd(a, n) > 1$, split $n$ via CRT into coprime prime powers first.'
    },
    {
      title: 'Vieta Jumping must prove the new root is strictly POSITIVE (not $0$ or negative)',
      nuance: 'In Vieta Jumping (e.g. IMO 1988 P6), replacing a root $a$ of $x^2 - kbx + (b^2 - k) = 0$ by $a\' = kb - a = \\frac{b^2 - k}{a}$ guarantees $a\' \\in \\mathbb{Z}$ and $a\' < a$, which supposedly contradicts minimality of $a + b$. The subtle step students skip is proving $a\' > 0$! If $a\' = 0$, that actually *solves* the problem ($k = b^2$), whereas if $a\' < 0$ you must rule it out by plugging $x = a\'$ into the quadratic and checking signs.'
    }
  ],

  'oly-alg': [
    {
      title: 'Pointwise vs Global solutions in functional equations',
      nuance: 'Proving that for every $x$, $f(x) \\in \\{x, -x\\}$ (e.g. from $f(x)^2 = x^2$) does NOT mean "$f(x) = x$ for all $x$, or $f(x) = -x$ for all $x$"! Without an extra step, hybrid solutions like $f(x) = x$ for $x \\in \\mathbb{Q}$ and $f(x) = -x$ for $x \\notin \\mathbb{Q}$ remain alive — you must plug a supposed $a$ with $f(a) = a$ and $b$ with $f(b) = -b$ back into the original equation to force a contradiction.'
    },
    {
      title: 'Cauchy\'s equation $f(x + y) = f(x) + f(y)$ has wild discontinuous solutions over $\\mathbb{R}$',
      nuance: 'Over $\\mathbb{Q}$, $f(x + y) = f(x) + f(y)$ forces $f(x) = cx$ unconditionally. Over $\\mathbb{R}$, however, using a Hamel basis of $\\mathbb{R}$ over $\\mathbb{Q}$ produces infinitely many pathological solutions whose graphs are dense in the entire plane $\\mathbb{R}^2$! You can only conclude $f(x) = cx$ on $\\mathbb{R}$ if $f$ is continuous at a point, monotone on an interval, or bounded (above or below) on some interval.'
    },
    {
      title: 'Homogenising inequalities only works when the constraint matches the degree gap',
      nuance: 'To homogenise an inhomogeneous inequality like $a + b + c \\ge 3$ given $abc = 1$, you replace $3$ by $3(abc)^{1/3}$ so every term has degree $1$. You CANNOT blindly scale $(a, b, c) \\mapsto (ta, tb, tc)$ unless the inequality is *already* homogeneous, and whenever a constraint like $ab + bc + ca = 1$ is used, make sure the scaling factor $t > 0$ actually preserves the constraint.'
    }
  ],

  'oly-comb': [
    {
      title: 'The Extremal Principle requires proving an extremum actually EXISTS',
      nuance: 'Starting a proof with "consider the configuration minimising $S$" is invalid unless you justify existence: a finite non-empty set always has a minimum, and any non-empty subset of $\\mathbb{Z}_{\\ge 0}$ has a minimum (Well-Ordering Principle), but an infinite set of positive reals (like $(0, 1)$) or an infinite family of polygons may have NO minimum at all!'
    },
    {
      title: 'Hall\'s Marriage Theorem must be checked for EVERY subset $S$, not just singletons',
      nuance: 'A bipartite graph has a matching saturating $X$ iff $|N(S)| \\ge |S|$ for ALL subsets $S \\subseteq X$. Checking $|N(\\{x\\})| \\ge 1$ (every vertex has degree $\\ge 1$) and $|N(X)| \\ge |X|$ is not enough: if $x_1, x_2, x_3$ are all connected only to $\\{y_1, y_2\\}$, every singleton has $2$ neighbours, yet $S = \\{x_1, x_2, x_3\\}$ has $|N(S)| = 2 < 3 = |S|$.'
    },
    {
      title: 'Pigeonhole gives existence, never constructibility — and watch the "worst-case" boundary',
      nuance: 'With $n$ holes, $kn + 1$ pigeons guarantee a hole with at least $k + 1$ pigeons, NOT $kn$ pigeons (the boundary off-by-one is the most common error). Moreover, Pigeonhole is purely non-constructive: it guarantees a colliding pair exists (e.g. two subsets with equal sum) without giving an efficient way to locate them.'
    }
  ],

  'oly-geo': [
    {
      title: 'Directed angles mod $180^\\circ$ eliminate configuration casework',
      nuance: 'Ordinary angle chasing can silently break when a triangle is obtuse (circumcentre outside the triangle) or when four points change cyclic order along a circle: $\\angle APB = \\angle AQB$ switches to $\\angle APB + \\angle AQB = 180^\\circ$ when $P, Q$ lie on opposite arcs. Using directed angles modulo $180^\\circ$ unifies both into $\\measuredangle APB = \\measuredangle AQB$ — one proof covers every configuration at once!'
    },
    {
      title: 'Phantom points require proving UNIQUENESS of the intersection',
      nuance: 'In a phantom-point proof, you define $P\'$ to satisfy a desired property (e.g. the second intersection of line $AX$ with circumcircle $\\omega$) and then show $P\' = P$. Beware: if $P$ and $P\'$ are only shown to lie on the same two circles, they could be the *two distinct* intersection points of those circles — you must rule out the other intersection (often by showing $P\' \\neq A$).'
    },
    {
      title: 'Inversion maps circles through the centre of inversion to LINES, not circles',
      nuance: 'Under inversion centred at $O$, a circle NOT passing through $O$ maps to a circle not through $O$, whereas a circle PASSING through $O$ maps to a straight line not through $O$ (and vice versa). Also, the centre of a circle does NOT invert to the centre of the image circle — treating $O(C)^* = O(C^*)$ is a classic olympiad trap!'
    }
  ],

  'oly-rare': [
    {
      title: 'Formal power series do NOT need convergence — until you plug in a number',
      nuance: 'In combinatorics, $\\sum_{n=0}^{\\infty} n! x^n$ is a completely valid formal power series (you can add, multiply, and extract $[x^n]$ coefficients algebraically) even though its radius of convergence is $0$. Convergence ONLY matters when you evaluate the generating function at a numerical value $x = x_0$ (like setting $x = 1$ or using roots of unity filter).'
    },
    {
      title: 'The Probabilistic Method proves existence without constructing a single example',
      nuance: 'If a random variable $X$ on a finite probability space satisfies $E[X] \\ge c$, then there MUST exist at least one outcome $\\omega$ with $X(\\omega) \\ge c$ (and at least one with $X(\\omega) \\le c$). Linearity of expectation $E[\\sum X_i] = \\sum E[X_i]$ holds WITHOUT independence — making it devastatingly effective even when indicator variables are heavily entangled.'
    },
    {
      title: 'Invariants prove impossibility; Monovariants prove termination',
      nuance: 'An *invariant* stays constant under every allowed move — if the start state and target state have different invariant values, the target is unreachable. A *monovariant* strictly decreases (or increases) on every move — combined with a lower bound (e.g. a non-negative integer), it proves the process MUST terminate in finitely many steps, even if you cannot predict the exact ending state.'
    }
  ],

  'oly-smo': [
    {
      title: 'Extraneous roots when squaring or clearing denominators',
      nuance: 'Squaring $A = B$ yields $A^2 = B^2$, which is NOT an equivalence — it merges $A = B$ with the phantom branch $A = -B$. For example, squaring $\\sqrt{x + 2} = -x$ gives $x^2 - x - 2 = 0 \\implies x \\in \\{-1, 2\\}$, yet $x = 2$ fails because $\\sqrt{4} = +2 \\neq -2$; always substitute back into the *original* equation.'
    },
    {
      title: 'Telescoping with a step of $2$ leaves TWO boundary terms at each end',
      nuance: 'In SMO sums like $\\sum_{r=1}^{n} \\left(\\frac{1}{r} - \\frac{1}{r+2}\\right)$, the cancellation skips every other term: $r = 1$ cancels with $r = 3$, and $r = 2$ cancels with $r = 4$. Thus the sum equals $1 + \\frac{1}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}$ — writing only $1 - \\frac{1}{n+2}$ is one of the fastest ways to lose full marks on a telescoping question.'
    },
    {
      title: 'Floor function is NOT additive: $\\lfloor x + y \\rfloor$ can jump by $+1$',
      nuance: 'Writing $x = \\lfloor x \\rfloor + \\{x\\}$ with fractional parts $\\{x\\}, \\{y\\} \\in [0, 1)$, we get $\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor$, which equals either $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ (if $\\{x\\} + \\{y\\} < 1$) or $\\lfloor x \\rfloor + \\lfloor y \\rfloor + 1$ (if $\\{x\\} + \\{y\\} \\ge 1$). Similarly, $\\lfloor -x \\rfloor = -\\lfloor x \\rfloor - 1$ for non-integers $x$, NOT $-\\lfloor x \\rfloor$!'
    }
  ]
};
