// Official 2027 Singapore–Cambridge GCE A-Level Syllabi:
// - H2 Mathematics (Syllabus 9758): 11 Modules (5 Pure + 6 Stats)
// - H2 Further Mathematics (Syllabus 9649): 8 Modules (4 Pure + 4 Stats)
// - H3 Mathematics (Syllabus 9820): 4 Modules
// Every module begins with an "Explain Like I'm 5" (eli5) plain-English intuition before formal math.

export const H2_MATH_MODULES = [
  {
    id: 'h2-9758-func-graphs',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Pure Math',
    requirementSlot: 'Syllabus 9758 · Topic 1 (1.1–1.3)',
    code: '9758-1',
    title: 'Functions, Graphs & Inequalities',
    subtitle: 'Domain/Range, Inverses & Composites, Conics, Transformations, Parametrics & Rational/Modulus Inequalities',
    difficulty: 'H2 Core',
    readMinutes: 35,
    prerequisites: ['O-Level A-Math'],
    eli5:
      'A **function** is a vending machine: press one input button $x$ and it drops exactly one output $f(x)$. Its **inverse** $f^{-1}$ runs the machine in reverse — which only works if no two buttons drop the same snack (one-to-one!). **Graph transformations** stretch, flip, or slide the curve, and **rational inequalities** are solved by checking where the numerator and denominator change sign — never by blindly cross-multiplying!',
    summary:
      'Covers 9758 Topics 1.1–1.3: rigorous function existence conditions, conics & rational curve sketching, graph transformations, parametric curves, and algebraic/graphical inequalities.',
    sections: [
      {
        heading: '1.1 Functions, Inverses & Composites',
        body: `- **Existence of $f^{-1}$**: $f$ must be **one-to-one** (passes the horizontal line test on its domain $D_f$). If not, restrict $D_f$ (usually at a turning point). Graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in $y = x$, with $D_{f^{-1}} = R_f$ and $R_{f^{-1}} = D_f$.
- **Existence of $gf$**: $R_f \\subseteq D_g$ (range of inner function lies inside domain of outer function). Note: 9758 excludes $(fg)^{-1} = g^{-1}f^{-1}$ and restricting domains to make $gf$ exist.`,
        example: {
          title: 'Restricting Domain for $f^{-1}$ & Checking $gf$ Existence',
          problem: 'Let $f(x) = x^2 - 4x + 7$ for $x \\le k$, and $g(x) = \\ln(x - 2)$ for $x > 2$. Find the largest $k$ such that $f^{-1}$ exists, find $f^{-1}(x)$ with its domain, and show that $gf$ exists with its range.',
          solution: `Complete the square: $f(x) = (x - 2)^2 + 3$ (turning point at $x = 2$). For $f$ to be one-to-one, the largest value is $k = 2$, giving $R_f = [3, \\infty)$. Setting $y = (x - 2)^2 + 3$ with $x \\le 2$ yields $x = 2 - \\sqrt{y - 3}$, so $f^{-1}(x) = 2 - \\sqrt{x - 3}$ for $D_{f^{-1}} = [3, \\infty)$. Since $R_f = [3, \\infty) \\subseteq (2, \\infty) = D_g$, $gf$ exists, and $R_{gf} = g([3, \\infty)) = [\\ln 1, \\infty) = [0, \\infty)$.`
        }
      },
      {
        heading: '1.2 Conics, Rational Curves & Transformations',
        body: `Master symmetry, axial intercepts, turning points, and asymptotes for:
- **Conics**: Parabolas $y^2 = ax, x^2 = by$; Ellipses $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$; Hyperbolas $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ (asymptotes $y = \\pm \\frac{b}{a}x$).
- **Rational Functions**: $y = \\frac{ax+b}{cx+d}$ (horizontal + vertical asymptotes) and $y = \\frac{ax^2+bx+c}{dx+e}$ (divide to find **oblique asymptote** $y = px + q$).
- **Transformations**: $a f(x)$ (scale parallel to $y$-axis), $f(x)+a$ (translate $y$), $f(x+a)$ (translate $-a$ along $x$), $f(ax)$ (scale $1/a$ parallel to $x$-axis). Order matters when combining: to get $f(ax + b)$, either translate $-b$ along $x$ first then scale by $1/a$, OR scale by $1/a$ first then translate $-b/a$!
- **Derived Graphs**: $y = |f(x)|$ (reflect below $x$-axis upward), $y = f(|x|)$ (keep $x \\ge 0$ and mirror across $y$-axis), and $y = 1/f(x)$ (zeros of $f$ become vertical asymptotes; **vertical asymptotes of $f$ become closed $x$-intercepts** in 9758; horizontal asymptote $y = c \\neq 0 \\to y = 1/c$; max $\\leftrightarrow$ min; $y = \\pm 1$ invariant).`,
        example: {
          title: 'Oblique Asymptote & Turning Points of a Rational Curve',
          problem: 'Find the equations of all asymptotes and the exact coordinates of the stationary points of $y = \\frac{x^2 + 3x + 5}{x + 1}$.',
          solution: `Divide out: $y = \\frac{(x+1)(x+2) + 3}{x + 1} = x + 2 + \\frac{3}{x + 1}$. Thus the asymptotes are vertical $x = -1$ and oblique $y = x + 2$. Differentiating: $\\frac{dy}{dx} = 1 - \\frac{3}{(x+1)^2} = 0 \\implies (x+1)^2 = 3 \\implies x = -1 \\pm \\sqrt{3}$. Substituting gives stationary points $(-1 + \\sqrt{3},\\; 1 + 2\\sqrt{3})$ (minimum) and $(-1 - \\sqrt{3},\\; 1 - 2\\sqrt{3})$ (maximum).`
        }
      },
      {
        heading: '1.3 Equations & Inequalities',
        body: `- Solve $\\frac{f(x)}{g(x)} > 0$ (linear/quadratic $f, g$) by bringing everything to one side, factoring, and using a **sign chart** — NEVER cross-multiply by an expression whose sign is unknown!
- Modulus relations (for $b > 0$): $|x - a| < b \\iff a - b < x < a + b$; $|x - a| > b \\iff x < a - b$ or $x > a + b$.
- Parametric curves $x = x(t), y = y(t)$ and graphical GC inequality solving.`,
        example: {
          title: 'Sign-Chart Rational Inequality & Modulus Deduction',
          problem: 'Solve $\\frac{2x - 5}{x - 1} < 1$ algebraically, and hence solve $\\frac{2|x| - 5}{|x| - 1} < 1$.',
          solution: `Bring $1$ to the LHS (never cross-multiply!): $\\frac{2x - 5}{x - 1} - 1 < 0 \\implies \\frac{x - 4}{x - 1} < 0$. Critical values are $x = 1$ and $x = 4$; a sign chart gives $1 < x < 4$. Replacing $x$ with $|x|$ yields $1 < |x| < 4$, so $-4 < x < -1$ or $1 < x < 4$.`
        }
      }
    ],
    pitfalls: [
      'Cross-multiplying $\\frac{x-1}{x+2} > 1$ by $(x+2)$ loses the sign flip when $x + 2 < 0$ — always move $1$ to LHS and combine over $(x+2)$.',
      'Assuming $f(x) = f^{-1}(x)$ ONLY has solutions on $y = x$ — strictly decreasing functions can intersect their inverse OFF the line $y = x$!'
    ]
  },
  {
    id: 'h2-9758-seq-series',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Pure Math',
    requirementSlot: 'Syllabus 9758 · Topic 2 (2.1)',
    code: '9758-2',
    title: 'Sequences & Series',
    subtitle: 'General Term $u_n$ vs Sum $S_n$, Recurrences $u_{n+1}=f(u_n)$, AP, GP & Infinite Convergence',
    difficulty: 'H2 Core',
    readMinutes: 25,
    prerequisites: ['O-Level A-Math'],
    eli5:
      'A **sequence** is an ordered list of numbers ($u_1, u_2, u_3, \\dots$) and a **series** $S_n$ is their running total. An **AP** adds the same step $d$ each time (like climbing stairs), while a **GP** multiplies by the same ratio $r$ each time (like compound interest or a bouncing ball) — and if $|r| < 1$, the shrinking steps add up to a finite total $S_\\infty$!',
    summary:
      'Covers 9758 Topic 2.1: $u_n = S_n - S_{n-1}$, recurrence relations, Arithmetic & Geometric Progressions, and convergence of infinite geometric series.',
    sections: [
      {
        heading: '1. Sequences, Partial Sums & Recurrences',
        body: `For any series $S_n = \\sum_{r=1}^n u_r$:
$$u_1 = S_1, \\qquad u_n = S_n - S_{n-1} \\quad (n \\ge 2)$$
Always check whether your formula for $u_n$ also matches $n = 1$! For recurrences $u_{n+1} = f(u_n)$, if $u_n \\to L$ as $n \\to \\infty$ (verify convergence numerically on your GC first!), then $L$ must satisfy the fixed-point equation $L = f(L)$.`,
        example: {
          title: 'Deriving $u_n$ from $S_n$ with a Nonzero Constant Term',
          problem: 'The sum of the first $n$ terms of a series is $S_n = 3n^2 + 2n + 5$ for $n \\ge 1$. Find $u_n$ and determine whether the sequence is an AP.',
          solution: `First, $u_1 = S_1 = 3(1)^2 + 2(1) + 5 = 10$. For $n \\ge 2$, $u_n = S_n - S_{n-1} = (3n^2 + 2n + 5) - [3(n-1)^2 + 2(n-1) + 5] = 6n - 1$. At $n = 1$, $6(1) - 1 = 5 \\neq u_1$, so $u_1 = 10$ and $u_n = 6n - 1$ for $n \\ge 2$. Since $u_2 - u_1 = 11 - 10 = 1$ while $u_3 - u_2 = 17 - 11 = 6$, the sequence is NOT an AP.`
        }
      },
      {
        heading: '2. Arithmetic & Geometric Progressions (AP & GP)',
        body: `- **AP**: $u_n = a + (n-1)d$, $S_n = \\frac{n}{2}(2a + (n-1)d) = \\frac{n}{2}(a + l)$. Prove a sequence is AP by showing $u_{n+1} - u_n$ is a constant independent of $n$.
- **GP**: $u_n = ar^{n-1}$, $S_n = \\frac{a(1 - r^n)}{1 - r}$ ($r \\neq 1$). Prove GP by showing $u_{n+1}/u_n$ is constant.
- **Infinite GP**: converges iff $|r| < 1$, with sum to infinity $S_\\infty = \\frac{a}{1 - r}$.`,
        example: {
          title: 'Coupled AP & GP Convergence Condition',
          problem: 'Three distinct nonzero numbers $a, b, c$ form a GP with common ratio $r$, while $a, 2b, 3c$ form an AP. Find $r$ and express $S_\\infty$ of the GP in terms of $a$.',
          solution: `Write $b = ar$ and $c = ar^2$. Since $a, 2ar, 3ar^2$ is an AP, $2(2ar) = a + 3ar^2$. Dividing by $a \\neq 0$ gives $3r^2 - 4r + 1 = (3r - 1)(r - 1) = 0$. Since the three terms are distinct, $r \\neq 1$, hence $r = \\frac{1}{3}$. Because $|r| = \\frac{1}{3} < 1$, the infinite GP converges with $S_\\infty = \\frac{a}{1 - 1/3} = \\frac{3}{2}a$.`
        }
      },
      {
        heading: '3. Series Manipulation & Financial/Real-World Modelling',
        body: `Split sums via linearity $\\sum (\\alpha u_r + \\beta v_r) = \\alpha\\sum u_r + \\beta\\sum v_r$ and index shifts. Apply AP/GP directly to compound savings, loan amortization, and bouncing-ball total distance problems.`,
        example: {
          title: 'Monthly Compound Savings as a Geometric Series',
          problem: 'A student deposits $\\$200$ at the start of each month into an account paying $0.5\\%$ compound interest per month. Find a closed-form expression for the total balance at the end of $n$ months.',
          solution: `The 1st deposit grows for $n$ months to $200(1.005)^n$, the 2nd to $200(1.005)^{n-1}$, down to the $n$th deposit $200(1.005)^1$. Summing this GP with first term $200(1.005)$ and ratio $1.005$: $S_n = 200(1.005)\\frac{1.005^n - 1}{1.005 - 1} = 40200(1.005^n - 1)$.`
        }
      }
    ],
    pitfalls: [
      'Forgetting to check $n = 1$ separately when deriving $u_n = S_n - S_{n-1}$ (if $S_n$ has a nonzero constant term, $u_1$ will NOT follow the $n \\ge 2$ formula!).',
      'Using $S_\\infty = a/(1-r)$ without checking $|r| < 1$.'
    ]
  },
  {
    id: 'h2-9758-vectors',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Pure Math',
    requirementSlot: 'Syllabus 9758 · Topic 3 (3.1–3.3)',
    code: '9758-3',
    title: '3D Vectors & Geometry',
    subtitle: 'Ratio Theorem, Dot & Cross Products, Lines, Planes, Foot of Perpendicular & 3D Angles',
    difficulty: 'H2 Core',
    readMinutes: 35,
    prerequisites: ['O-Level Math Vectors'],
    eli5:
      'A **3D vector** is an arrow with direction and length. The **dot product** $\\mathbf{a}\\cdot\\mathbf{b}$ measures how much two arrows point the same way (and equals $0$ when they are perpendicular), while the **cross product** $\\mathbf{a}\\times\\mathbf{b}$ builds a brand-new arrow perpendicular to BOTH — whose length gives the area of their parallelogram! Lines are built from a point plus a direction, and planes from a point plus a perpendicular normal.',
    summary:
      'Covers 9758 Topics 3.1–3.3: Ratio Theorem, geometric meaning of $|\\mathbf{a}\\cdot\\hat{\\mathbf{n}}|$ and $|\\mathbf{a}\\times\\hat{\\mathbf{n}}|$, vector/Cartesian lines & planes, reflections, and 3D intersections.',
    sections: [
      {
        heading: '3.1 Ratio Theorem & Collinearity',
        body: `If $P$ divides $AB$ in ratio $\\lambda : \\mu$, then $\\overrightarrow{OP} = \\frac{\\mu\\mathbf{a} + \\lambda\\mathbf{b}}{\\lambda + \\mu}$. Three points $A, B, C$ are collinear iff $\\overrightarrow{AB} = k\\overrightarrow{AC}$ for some scalar $k$.`,
        example: {
          title: 'Proving Collinearity via the Ratio Theorem',
          problem: 'Points $A, B$ have position vectors $\\mathbf{a}, \\mathbf{b}$. $M$ divides $OA$ in ratio $2:1$, $N$ is the midpoint of $AB$, and $P$ lies on $OB$ produced with $OB = BP$. Show that $M, N, P$ are collinear and find $MN : NP$.',
          solution: `We have $\\overrightarrow{OM} = \\frac{2}{3}\\mathbf{a}$, $\\overrightarrow{ON} = \\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$, and $\\overrightarrow{OP} = 2\\mathbf{b}$. Then $\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM} = -\\frac{1}{6}\\mathbf{a} + \\frac{1}{2}\\mathbf{b} = \\frac{1}{6}(-\\mathbf{a} + 3\\mathbf{b})$, while $\\overrightarrow{NP} = \\overrightarrow{OP} - \\overrightarrow{ON} = -\\frac{1}{2}\\mathbf{a} + \\frac{3}{2}\\mathbf{b} = 3\\overrightarrow{MN}$. Since $\\overrightarrow{NP} = 3\\overrightarrow{MN}$ with common point $N$, $M, N, P$ are collinear and $MN : NP = 1 : 3$.`
        }
      },
      {
        heading: '3.2 Dot Product & Cross Product Geometry',
        body: `- **Dot Product**: $\\mathbf{a}\\cdot\\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$. Length of projection of $\\mathbf{a}$ onto unit vector $\\hat{\\mathbf{n}}$ is $|\\mathbf{a}\\cdot\\hat{\\mathbf{n}}|$; projection vector is $(\\mathbf{a}\\cdot\\hat{\\mathbf{n}})\\hat{\\mathbf{n}}$.
- **Cross Product**: $|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$ = area of parallelogram ($\\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|$ = triangle area). Perpendicular distance from point $A$ to line through $O$ in direction $\\hat{\\mathbf{n}}$ is $|\\mathbf{a}\\times\\hat{\\mathbf{n}}|$.`,
        example: {
          title: 'Triangle Area & Point-to-Line Distance via Cross Product',
          problem: 'Given $\\overrightarrow{OA} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ and $\\overrightarrow{OB} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -2 \\end{pmatrix}$, find the exact area of $\\triangle OAB$ and the perpendicular distance from $B$ to line $OA$.',
          solution: `Compute $\\overrightarrow{OA} \\times \\overrightarrow{OB} = \\begin{pmatrix} (-1)(-2) - 2(2) \\\\ 2(1) - 2(-2) \\\\ 2(2) - (-1)(1) \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 6 \\\\ 5 \\end{pmatrix}$, whose magnitude is $\\sqrt{4 + 36 + 25} = \\sqrt{65}$. Hence $\\text{Area}(\\triangle OAB) = \\frac{1}{2}\\sqrt{65}$. Since $|\\overrightarrow{OA}| = \\sqrt{4+1+4} = 3$, the perpendicular distance from $B$ to $OA$ is $|\\overrightarrow{OB} \\times \\widehat{OA}| = \\frac{\\sqrt{65}}{3}$.`
        }
      },
      {
        heading: '3.3 Lines, Planes, Feet of Perpendiculars & Angles',
        body: `- **Line**: $\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{d}$. **Plane**: $\\mathbf{r}\\cdot\\mathbf{n} = \\mathbf{a}\\cdot\\mathbf{n} = d$ (Cartesian $n_1 x + n_2 y + n_3 z = d$).
- **Foot of Perpendicular $F$**: For point $P$ to line, write $\\overrightarrow{OF} = \\mathbf{a} + \\lambda\\mathbf{d}$ and solve $\\overrightarrow{PF}\\cdot\\mathbf{d} = 0$. For point $P$ to plane, $\\overrightarrow{OF} = \\mathbf{p} + t\\mathbf{n}$ and plug into $\\mathbf{r}\\cdot\\mathbf{n} = d$. Reflection $P'$ satisfies $\\overrightarrow{OP'} = 2\\overrightarrow{OF} - \\overrightarrow{OP}$.
- **Acute Angles**: Line-Line $\\cos\\theta = \\frac{|\\mathbf{d}_1\\cdot\\mathbf{d}_2|}{|\\mathbf{d}_1||\\mathbf{d}_2|}$; Plane-Plane $\\cos\\theta = \\frac{|\\mathbf{n}_1\\cdot\\mathbf{n}_2|}{|\\mathbf{n}_1||\\mathbf{n}_2|}$; **Line-Plane** $\\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$ (note $\\sin$, not $\\cos$!).`,
        example: {
          title: 'Foot of Perpendicular, Reflection & Line-Plane Angle',
          problem: 'Find the foot of perpendicular $F$ and reflection $P\'$ of $P(6, 0, 3)$ in the plane $\\Pi: 2x - y + 2z = 9$. Also find the acute angle between $\\Pi$ and line $l: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$.',
          solution: `The normal is $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, so $\\overrightarrow{OF} = \\begin{pmatrix} 6+2t \\\\ -t \\\\ 3+2t \\end{pmatrix}$. Plugging into $\\Pi$: $2(6+2t) - (-t) + 2(3+2t) = 9 \\implies 18 + 9t = 9 \\implies t = -1$, giving $F(4, 1, 1)$. Then $\\overrightarrow{OP\'} = 2\\overrightarrow{OF} - \\overrightarrow{OP} = \\begin{pmatrix} 2 \\\\ 2 \\\\ -1 \\end{pmatrix}$. For line $l$ with $\\mathbf{d} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$: $\\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|} = \\frac{|2 - 2 + 4|}{3 \\times 3} = \\frac{4}{9} \\implies \\theta \\approx 26.4^\\circ$.`
        }
      }
    ],
    pitfalls: [
      'Using $\\cos\\theta$ instead of $\\sin\\theta$ for the angle between a line and a plane — the plane vector $\\mathbf{n}$ is *perpendicular* to the plane, so $\\cos^{-1}$ gives the complement $90^\\circ - \\theta$!',
      'Using $|\\mathbf{a}\\cdot\\mathbf{n}|$ without dividing by $|\\mathbf{n}|$ when finding perpendicular distance to a plane.'
    ]
  },
  {
    id: 'h2-9758-complex',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Pure Math',
    requirementSlot: 'Syllabus 9758 · Topic 4 (4.1)',
    code: '9758-4',
    title: 'Complex Numbers (Cartesian & Argand)',
    subtitle: 'Cartesian Operations, Modulus/Argument, Conjugates, Polynomial Roots & Argand Geometry',
    difficulty: 'H2 Core',
    readMinutes: 25,
    prerequisites: ['O-Level Quadratics'],
    eli5:
      'When $x^2 = -1$ has no answer on the real number line, we invent $i = \\sqrt{-1}$ and step *sideways* into a 2D map called the **Argand diagram**, where $z = x + iy$ is just the point $(x, y)$. Multiplying by $i$ rotates any arrow $90^\\circ$ anticlockwise, and for polynomials with real coefficients, non-real roots always arrive in mirror-image **conjugate pairs** $a \\pm bi$!',
    summary:
      'Covers 9758 Topic 4.1: Cartesian complex arithmetic, conjugates, conjugate root theorem for real polynomials, and geometric effects on the Argand diagram (polar/exponential form is in H2 FM 9649).',
    sections: [
      {
        heading: '1. Cartesian Arithmetic, Modulus, Argument & Conjugate',
        body: `For $z = x + iy$: modulus $|z| = \\sqrt{x^2 + y^2}$, principal argument $\\arg(z) \\in (-\\pi, \\pi]$ (watch the quadrant!), conjugate $z^* = x - iy$ satisfying $z z^* = |z|^2$. Divide complex numbers by multiplying numerator & denominator by the denominator’s conjugate. Equality: $a + bi = c + di \\iff a = c$ and $b = d$ (for real $a,b,c,d$).`,
        example: {
          title: 'Cartesian Division, Modulus & Quadrant-Aware Argument',
          problem: 'Express $z = \\frac{-6 - 2i}{1 + 2i}$ in the form $x + iy$, and find exact values of $|z|$ and $\\arg(z)$.',
          solution: `Multiply numerator and denominator by the conjugate $1 - 2i$: $z = \\frac{(-6 - 2i)(1 - 2i)}{1^2 + 2^2} = \\frac{-6 + 12i - 2i - 4}{5} = -2 + 2i$. Then $|z| = \\sqrt{(-2)^2 + 2^2} = 2\\sqrt{2}$. Plotting $(-2, 2)$ in Quadrant II gives basic acute angle $\\tan^{-1}(2/2) = \\frac{\\pi}{4}$, so $\\arg(z) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.`
        }
      },
      {
        heading: '2. Conjugate Root Theorem for Real Polynomials',
        body: `If $P(z) = a_n z^n + \\dots + a_0$ has **all real coefficients** and $z_0$ is a non-real root, then $z_0^*$ is ALSO a root! Their quadratic factor is real: $(z - z_0)(z - z_0^*) = z^2 - 2\\text{Re}(z_0)z + |z_0|^2$.`,
        example: {
          title: 'Factorising a Real Cubic Using Conjugate Roots',
          problem: 'The cubic $P(z) = z^3 - 5z^2 + az + b$ ($a, b \\in \\mathbb{R}$) has $z = 2 - i$ as a root. Find $a, b$ and all roots of $P(z) = 0$.',
          solution: `Because $P(z)$ has real coefficients, $z^* = 2 + i$ is also a root. Their product gives the real quadratic factor $(z - 2 + i)(z - 2 - i) = (z - 2)^2 + 1 = z^2 - 4z + 5$. Comparing the $z^2$ coefficient in $P(z) = (z^2 - 4z + 5)(z - c)$ gives $-4 - c = -5 \\implies c = 1$. Expanding $(z^2 - 4z + 5)(z - 1) = z^3 - 5z^2 + 9z - 5$, so $a = 9$, $b = -5$, and the roots are $1, 2 - i, 2 + i$.`
        }
      },
      {
        heading: '3. Argand Diagram Geometry',
        body: `Plot $z = x + iy$ as $(x, y)$:
- Conjugation $z^*$ = reflection in real axis; Negation $-z$ = $180^\\circ$ rotation about $O$.
- Addition/subtraction = parallelogram vector addition.
- Multiplication by $i$: $i(x + iy) = -y + ix$ rotates $90^\\circ$ anticlockwise about $O$ (so $O, z, iz$ form a right-angled isosceles triangle!).`,
        example: {
          title: 'Constructing a Square on the Argand Diagram via Multiplication by $i$',
          problem: 'Points $A$ and $B$ on the Argand diagram represent $z_1 = 3 + i$ and $z_2 = 1 + 4i$. Find the complex numbers representing $C$ and $D$ so that $ABCD$ is a square labelled anticlockwise.',
          solution: `The vector $\\overrightarrow{AB}$ represents $z_2 - z_1 = -2 + 3i$. Rotating $\\overrightarrow{AB}$ by $90^\\circ$ anticlockwise gives $\\overrightarrow{AD}$: $i(z_2 - z_1) = i(-2 + 3i) = -3 - 2i$. Hence $z_D = z_1 + (-3 - 2i) = -i$, and $z_C = z_2 + (-3 - 2i) = -2 + 2i$.`
        }
      }
    ],
    pitfalls: [
      'Applying the Conjugate Root Theorem when the polynomial has *complex* coefficients — it ONLY holds when all coefficients are real!',
      'Using $\\tan^{-1}(y/x)$ blindly for $\\arg(z)$ in Quadrants II and III — always sketch the Argand point and add/subtract $\\pi$.'
    ]
  },
  {
    id: 'h2-9758-calculus',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Pure Math',
    requirementSlot: 'Syllabus 9758 · Topic 5 (5.1–5.5)',
    code: '9758-5',
    title: 'H2 Calculus & Differential Equations',
    subtitle: 'Implicit/Parametric Diff, Maclaurin Series, Integration Techniques, Volumes & Separable ODEs',
    difficulty: 'H2 Core',
    readMinutes: 40,
    prerequisites: ['O-Level A-Math Calculus'],
    eli5:
      'Differentiation zooms in to find instantaneous slopes, even when $x$ and $y$ are tangled together (**implicit**) or driven by a hidden clock $t$ (**parametric**). **Maclaurin series** mimic curvy functions like $\\sin x$ or $e^x$ using simple polynomials near $x = 0$, **integration** adds up infinitely thin slices for areas and 3D volumes, and **differential equations** turn a rule about a *rate of change* back into the full curve!',
    summary:
      'Covers 9758 Topics 5.1–5.5: implicit/parametric calculus, Maclaurin expansions, standard integrals/by-parts/substitution, areas & volumes of revolution, and separable/substitution ODEs.',
    sections: [
      {
        heading: '5.1 Implicit & Parametric Differentiation, Rates & Extrema',
        body: `Implicit: differentiate $y$-terms with $\\frac{dy}{dx}$ by Chain Rule. Parametric: $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ (horizontal tangent when $dy/dt = 0, dx/dt \\neq 0$; vertical tangent when $dx/dt = 0, dy/dt \\neq 0$). Connected rates: $\\frac{dy}{dt} = \\frac{dy}{dx}\\frac{dx}{dt}$.`,
        example: {
          title: 'Parametric Tangents & Distinguishing Simultaneous Zeros',
          problem: 'A curve has parametric equations $x = t^2 - 2t$ and $y = t^3 - 3t$. Find $\\frac{dy}{dx}$ in terms of $t$ and locate all points with horizontal or vertical tangents.',
          solution: `$\\frac{dx}{dt} = 2(t - 1)$ and $\\frac{dy}{dt} = 3(t^2 - 1) = 3(t - 1)(t + 1)$, so $\\frac{dy}{dx} = \\frac{3(t + 1)}{2}$ for $t \\neq 1$. A horizontal tangent requires $\\frac{dy}{dt} = 0$ with $\\frac{dx}{dt} \\neq 0$, giving $t = -1$ and point $(3, 2)$. At $t = 1$, both derivatives vanish and $\\lim_{t\\to 1}\\frac{dy}{dx} = 3$, so there is NO vertical tangent.`
        }
      },
      {
        heading: '5.2 Maclaurin Series & Small-Angle Approximations',
        body: `Use MF27 standard series for $(1+x)^n$ ($|x|<1$), $e^x$, $\\sin x$, $\\cos x$, $\\ln(1+x)$ ($-1 < x \\le 1$), plus repeated implicit differentiation (e.g., $y^3 + y^2 + y = x^2 - 2x$) to find $f(0), f'(0), f''(0), \\dots$. Small angles: $\\sin x \\approx x, \\cos x \\approx 1 - \\frac{1}{2}x^2, \\tan x \\approx x$.`,
        example: {
          title: 'Maclaurin Series via Repeated Implicit Differentiation',
          problem: 'Given $y = \\ln(1 + \\sin x)$, show that $e^y\\frac{dy}{dx} = \\cos x$ and hence find the Maclaurin series of $y$ up to the $x^3$ term.',
          solution: `Rewrite $e^y = 1 + \\sin x$ and differentiate: $e^y y\' = \\cos x$. Differentiating twice more (using the product rule each time) gives $e^y y\'\' + e^y(y\')^2 = -\\sin x$ and $e^y y\'\'\' + 3e^y y\' y\'\' + e^y(y\')^3 = -\\cos x$. Evaluating at $x = 0$: $y(0) = 0$, $y\'(0) = 1$, $y\'\'(0) = -1$, and $y\'\'\'(0) + 3(1)(-1) + 1 = -1 \\implies y\'\'\'(0) = 1$. Thus $\\ln(1 + \\sin x) = x - \\frac{1}{2}x^2 + \\frac{1}{6}x^3 + \\dots$.`
        }
      },
      {
        heading: '5.3–5.4 Integration Techniques, Areas & Volumes of Revolution',
        body: `- Recognize $f'(x)[f(x)]^n$, $f'(x)e^{f(x)}$, $\\sin^2 x, \\cos^2 x, \\tan^2 x$, and MF27 inverse-trig / log forms $\\frac{1}{a^2+x^2}, \\frac{1}{\\sqrt{a^2-x^2}}, \\frac{1}{a^2-x^2}, \\frac{1}{x^2-a^2}$.
- **Integration by Parts** (LIATE rule): $\\int u\\,dv = uv - \\int v\\,du$.
- **Volumes**: about $x$-axis $V = \\pi\\int_a^b y^2 dx$; about $y$-axis $V = \\pi\\int_c^d x^2 dy$.`,
        example: {
          title: 'Integration by Parts & Volume of Revolution',
          problem: 'Evaluate $\\int_0^1 x e^{2x}\\,dx$ and hence find the exact volume generated when the region bounded by $y = \\sqrt{x}\\,e^x$, the $x$-axis, and $x = 1$ is rotated $2\\pi$ radians about the $x$-axis.',
          solution: `Set $u = x, \\frac{dv}{dx} = e^{2x} \\implies \\frac{du}{dx} = 1, v = \\frac{1}{2}e^{2x}$. Then $\\int_0^1 x e^{2x}\\,dx = \\left[\\frac{1}{2}x e^{2x}\\right]_0^1 - \\frac{1}{2}\\int_0^1 e^{2x}\\,dx = \\frac{1}{2}e^2 - \\left[\\frac{1}{4}e^{2x}\\right]_0^1 = \\frac{1}{4}(e^2 + 1)$. Rotating about the $x$-axis gives $V = \\pi\\int_0^1 y^2\\,dx = \\pi\\int_0^1 x e^{2x}\\,dx = \\frac{\\pi}{4}(e^2 + 1)$.`
        }
      },
      {
        heading: '5.5 Separable & Substitution Differential Equations',
        body: `Separate $\\frac{dy}{dx} = f(x)g(y) \\implies \\int \\frac{dy}{g(y)} = \\int f(x)dx + C$. When given a substitution (e.g., $u = y/x$ or $z = x + y$), express $\\frac{dy}{dx}$ in terms of $\\frac{du}{dx}$ cleanly before separating, then solve for $C$ using initial conditions and interpret long-term asymptotic behaviour.`,
        example: {
          title: 'Solving a Non-Separable ODE via Substitution',
          problem: 'Using the substitution $z = x + y$, solve the differential equation $\\frac{dy}{dx} = (x + y)^2$ given $y = 0$ when $x = 0$.',
          solution: `Differentiating $z = x + y$ gives $\\frac{dz}{dx} = 1 + \\frac{dy}{dx} = 1 + z^2$. Separating variables: $\\int \\frac{dz}{1 + z^2} = \\int dx \\implies \\tan^{-1} z = x + C$. Since $x = 0, y = 0 \\implies z = 0$, we get $C = 0$. Thus $z = \\tan x$, giving the particular solution $y = \\tan x - x$ for $-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$.`
        }
      }
    ],
    pitfalls: [
      'Forgetting to change limits of integration when performing a substitution on a definite integral.',
      'Forgetting $|\\cdot|$ when integrating $\\int \\frac{1}{y}dy = \\ln|y| + C$ or writing $y = A e^{kt}$ where $A = \\pm e^C$.'
    ]
  },
  {
    id: 'h2-9758-6-1-prob',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.1',
    requirementSlot: 'Syllabus 9758 · Topic 6.1',
    code: '9758-6.1',
    title: 'Probability, Permutations & Combinations',
    subtitle: 'Counting Principles, Line/Circle Arrangements, Restrictions, Venn/Tree Diagrams & Conditional Probability',
    difficulty: 'H2 Stats Core',
    readMinutes: 30,
    prerequisites: ['O-Level Probability'],
    eli5:
      'Counting is just answering "how many ways can I line up my LEGO minifigures?" If order matters (who sits in the front seat vs back seat), that is a **Permutation**. If order does NOT matter (picking 3 snacks to throw in your bag), that is a **Combination**. **Conditional probability** $P(A \\mid B)$ simply shrinks your universe: once you *know* $B$ happened, ignore everything outside $B$!',
    summary:
      'Covers 9758 Topic 6.1: addition & multiplication principles, $^nP_r$ & $^nC_r$, linear/circular arrangements with repetition & restrictions, mutually exclusive vs independent events, and conditional probability.',
    sections: [
      {
        heading: '1. Permutations, Combinations, Grouping & Slotting',
        body: `- **Addition Principle** (mutually exclusive cases: OR $\\to$ add) vs **Multiplication Principle** (sequential stages: AND $\\to$ multiply).
- Arrangements of $n$ objects with $r_1, r_2, \\dots$ identical repeats: $\\frac{n!}{r_1! r_2! \\cdots}$.
- **Circular arrangements** of $n$ distinct objects (rotations identical): $(n - 1)!$.
- **Grouping (Must be together)**: tie the $k$ objects into 1 super-block, arrange the blocks, then multiply by $k!$ internal arrangements.
- **Slotting (No two together)**: arrange the other $m$ objects first, then slot the $k$ separated objects into the $m + 1$ gaps (or $m$ gaps in a circle) using $^{m+1}P_k$ or $^{m+1}C_k$.`,
        example: {
          title: 'Arrangements with Identical Letters & Complementation',
          problem: 'Find the number of distinct 6-letter codewords formed using all the letters of BANANA such that the two Ns are not adjacent.',
          solution: `Total arrangements of BANANA (3 As, 2 Ns, 1 B) $= \\frac{6!}{3!\\,2!} = 60$. Treating the two Ns as one super-block NN, we arrange {NN, B, A, A, A} in $\\frac{5!}{3!} = 20$ ways. By complementation, the number of valid codewords with non-adjacent Ns is $60 - 20 = 40$.`
        }
      },
      {
        heading: '2. Probability Laws, Independence & Conditional Probability',
        body: `- $P(A') = 1 - P(A)$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.
- **Conditional Probability**: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$).
- **Mutually Exclusive**: $P(A \\cap B) = 0$ (cannot both happen).
- **Independent**: $P(A \\cap B) = P(A)P(B) \\iff P(A \\mid B) = P(A)$ (knowing $B$ does not change $A$'s chance).`,
        example: {
          title: 'Conditional Probability & Testing Independence',
          problem: 'In a class, $60\\%$ of students take Physics ($A$), $50\\%$ take Chemistry ($B$), and $80\\%$ take at least one of the two. Find $P(A \\cap B)$, $P(A \\mid B)$, and determine whether $A$ and $B$ are independent.',
          solution: `Using $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$: $0.8 = 0.6 + 0.5 - P(A \\cap B) \\implies P(A \\cap B) = 0.3$. Then $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.3}{0.5} = 0.6$. Since $P(A \\mid B) = 0.6 = P(A)$ (equivalently $P(A \\cap B) = 0.3 = 0.6 \\times 0.5 = P(A)P(B)$), events $A$ and $B$ are **independent**.`
        }
      }
    ],
    pitfalls: [
      'Confusing **mutually exclusive** ($P(A\\cap B) = 0$) with **independent** ($P(A\\cap B) = P(A)P(B)$) — two non-zero probability events that are mutually exclusive can NEVER be independent!',
      'Double-counting when using "at least one" by choosing 1 item first then choosing from the rest — always use **Complementation** ($\\text{Total} - \\text{None}$) or disjoint cases!'
    ]
  },
  {
    id: 'h2-9758-6-2-drv-binomial',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.2',
    requirementSlot: 'Syllabus 9758 · Topic 6.2',
    code: '9758-6.2',
    title: 'Discrete Random Variables & Binomial Distribution',
    subtitle: 'PMFs, Expectation, Variance, Linear Scaling & Binomial Model $B(n, p)$ Assumptions',
    difficulty: 'H2 Stats Core',
    readMinutes: 25,
    prerequisites: ['9758-6.1 Probability'],
    eli5:
      'A **discrete random variable** is just a scoreboard that attaches a number to a random game (like the score when you roll two dice). **Expectation** $\\mathbb{E}(X)$ is the long-run average score if you play 10,000 times, and **Variance** measures how wildly the scores bounce around that average. The **Binomial distribution** $B(n, p)$ is the king of yes/no checklists: flip the same coin $n$ times and count how many Heads you get!',
    summary:
      'Covers 9758 Topic 6.2: discrete probability distributions, $\\mathbb{E}(X)$, $\\text{Var}(X)$, and the Binomial model $B(n, p)$ with its 4 modelling conditions (excludes CDF of a DRV).',
    sections: [
      {
        heading: '1. Discrete Probability Distributions, Expectation & Variance',
        body: `A discrete RV $X$ has probabilities $p(x) = P(X = x) \\ge 0$ satisfying $\\sum_x p(x) = 1$.
- **Expectation**: $\\mathbb{E}(X) = \\sum_x x\\,P(X = x)$, and $\\mathbb{E}[g(X)] = \\sum_x g(x)\\,P(X = x)$.
- **Variance**: $\\text{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\mathbb{E}(X^2) - [\\mathbb{E}(X)]^2$.
- **Linear Scaling**: $\\mathbb{E}(aX + b) = a\\mathbb{E}(X) + b$ and $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ (shifting by $+b$ does NOT change spread!).`,
        example: {
          title: 'Finding a PMF Constant, $\\mathbb{E}(X)$, $\\text{Var}(X)$ & Linear Scaling',
          problem: 'A discrete random variable $X$ has $P(X = x) = kx$ for $x \\in \\{1, 2, 3, 4\\}$. Find $k$, $\\mathbb{E}(X)$, $\\text{Var}(X)$, and $\\text{Var}(5 - 2X)$.',
          solution: `From $\\sum P(X = x) = 1$: $k(1 + 2 + 3 + 4) = 10k = 1 \\implies k = 0.1$. Then $\\mathbb{E}(X) = 0.1(1^2 + 2^2 + 3^2 + 4^2) = 3.0$, and $\\mathbb{E}(X^2) = 0.1(1^3 + 2^3 + 3^3 + 4^3) = 10.0$. Thus $\\text{Var}(X) = 10.0 - 3.0^2 = 1.0$, and $\\text{Var}(5 - 2X) = (-2)^2\\text{Var}(X) = 4.0$.`
        }
      },
      {
        heading: '2. Binomial Distribution $X \\sim B(n, p)$ & Modelling Conditions',
        body: `$$P(X = r) = \\binom{n}{r} p^r (1 - p)^{n - r}, \\quad r = 0, 1, \\dots, n, \\qquad \\mathbb{E}(X) = np, \\quad \\text{Var}(X) = np(1 - p)$$
**4 Conditions for $B(n, p)$ to be a valid model (state IN CONTEXT!)**:
1. Fixed, finite number of trials $n$.
2. Only two mutually exclusive outcomes per trial (success / failure).
3. Constant probability of success $p$ on every trial.
4. Trials are **independent** of one another.`,
        example: {
          title: 'Finding Minimum Sample Size $n$ via GC Table',
          problem: 'Defective chips occur independently with probability $p = 0.08$. Find the least number of chips $n$ to inspect so that the probability of finding at least 2 defective chips exceeds $0.90$.',
          solution: `Let $X \\sim B(n, 0.08)$. We need $P(X \\ge 2) > 0.90 \\iff P(X \\le 1) < 0.10$, i.e. $(0.92)^n + n(0.08)(0.92)^{n-1} < 0.10$. Using GC table: at $n = 47$, $P(X \\le 1) = 0.1010 > 0.10$; at $n = 48$, $P(X \\le 1) = 0.0945 < 0.10$. Least $n = 48$.`
        }
      }
    ],
    pitfalls: [
      'Writing generic Binomial assumptions without tying them to the story — always state e.g. "each chip being defective is independent of other chips" and "constant probability $0.08$ for every chip".',
      'Confusing $P(X \\ge k) = 1 - P(X \\le k - 1)$ with $1 - P(X \\le k)$ when keying `binomcdf` into the GC!'
    ]
  },
  {
    id: 'h2-9758-6-3-normal',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.3',
    requirementSlot: 'Syllabus 9758 · Topic 6.3',
    code: '9758-6.3',
    title: 'Normal Distribution & Linear Combinations',
    subtitle: 'Continuous RVs, Standard Normal $Z$, Symmetry, Unknown Parameters & Independent $aX + bY$',
    difficulty: 'H2 Stats Core',
    readMinutes: 30,
    prerequisites: ['9758-6.2 Discrete RVs & Binomial'],
    eli5:
      'While Binomial counts jumps ($0, 1, 2, \\dots$), the **Normal distribution** measures smooth quantities like height, weight, or waiting time on a symmetric bell curve centered at $\\mu$ with width $\\sigma$. Because it is continuous, hitting ONE exact number like $170.0000\\dots\\text{ cm}$ has probability $0$ — only *intervals* have area! And when you add or subtract independent bell curves, **variances ALWAYS add** (never subtract), because combining two uncertain things makes the result MORE uncertain!',
    summary:
      'Covers 9758 Topic 6.3: continuous RV intuition, $N(\\mu, \\sigma^2)$, standardization $Z = (X-\\mu)/\\sigma$, symmetry, solving for unknown $\\mu, \\sigma, x_1$, and independent linear combinations $aX + bY$ (excludes Normal approx to Binomial).',
    sections: [
      {
        heading: '1. Standardisation, Symmetry & Finding Unknown Parameters',
        body: `If $X \\sim N(\\mu, \\sigma^2)$, then $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$.
- Continuity: $P(X = c) = 0$, so $P(X \\le c) = P(X < c)$.
- Symmetry about $\\mu$: $P(X > \\mu + k) = P(X < \\mu - k)$, and $P(|X - \\mu| < k) = 2P(X < \\mu + k) - 1$.
- Whenever $\\mu$ or $\\sigma$ is unknown, **standardize to $Z$** and use **invNorm** to obtain a linear equation $\\frac{x_1 - \\mu}{\\sigma} = z_1$. Two probability facts give simultaneous linear equations in $\\mu$ and $\\sigma$!`,
        example: {
          title: 'Solving for Unknown $\\mu$ and $\\sigma$ via Standardisation',
          problem: 'Bolt lengths $X \\sim N(\\mu, \\sigma^2)$ satisfy $P(X < 48) = 0.1587$ and $P(X > 56) = 0.0228$. Find $\\mu$ and $\\sigma$.',
          solution: `Standardising to $Z \\sim N(0, 1)$: $\\frac{48 - \\mu}{\\sigma} = \\Phi^{-1}(0.1587) \\approx -1.00$ and $\\frac{56 - \\mu}{\\sigma} = \\Phi^{-1}(0.9772) \\approx 2.00$. Thus $48 - \\mu = -\\sigma$ and $56 - \\mu = 2\\sigma$. Subtracting gives $8 = 3\\sigma \\implies \\sigma \\approx 2.67$, and $\\mu = 48 + 2.67 = 50.67$.`
        }
      },
      {
        heading: '2. Linear Combinations of Independent Normal RVs',
        body: `For independent $X \\sim N(\\mu_X, \\sigma_X^2)$ and $Y \\sim N(\\mu_Y, \\sigma_Y^2)$:
$$aX + bY + c \\sim N\\!\\left(a\\mu_X + b\\mu_Y + c,\\; a^2\\sigma_X^2 + b^2\\sigma_Y^2\\right)$$
**Golden Distinction**:
- $3X$ (scaling ONE randomly chosen item by 3): $\\text{Var}(3X) = 3^2\\sigma^2 = 9\\sigma^2$.
- $X_1 + X_2 + X_3$ (sum of THREE independent items): $\\text{Var}(X_1 + X_2 + X_3) = 3\\sigma^2$.`,
        example: {
          title: 'Comparing $X_1 + X_2 + X_3$ vs $2Y$',
          problem: 'Apples have $A \\sim N(180, 12^2)$ and oranges have $O \\sim N(210, 15^2)$ independently. Find $P(A_1 + A_2 + A_3 - 2O > 100)$.',
          solution: `Let $D = A_1 + A_2 + A_3 - 2O$. Then $\\mathbb{E}(D) = 3(180) - 2(210) = 120$ and $\\text{Var}(D) = 3(12^2) + (-2)^2(15^2) = 432 + 900 = 1332$. Thus $D \\sim N(120, 1332)$ and $P(D > 100) = P(Z > -20/\\sqrt{1332}) \\approx 0.708$.`
        }
      }
    ],
    pitfalls: [
      'Writing $N(\\mu, \\sigma)$ instead of $N(\\mu, \\sigma^2)$ — the second parameter in H2 Math notation is ALWAYS the **variance** $\\sigma^2$!',
      'Subtracting variances in $\\text{Var}(X - Y)$ — it is ALWAYS $\\text{Var}(X) + \\text{Var}(Y)$ because $(-1)^2 = +1$!'
    ]
  },
  {
    id: 'h2-9758-6-4-sampling',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.4',
    requirementSlot: 'Syllabus 9758 · Topic 6.4',
    code: '9758-6.4',
    title: 'Sampling, Unbiased Estimates & Central Limit Theorem',
    subtitle: 'Simple Random Sample, Distribution of $\\bar{X}$, CLT ($n \\ge 30$) & Coded Summary Data',
    difficulty: 'H2 Stats Core',
    readMinutes: 25,
    prerequisites: ['9758-6.3 Normal Distribution'],
    eli5:
      'You cannot weigh every apple in a 10-million-apple orchard (the **population**), so you weigh a random basket of 40 apples (a **sample**) and compute their average $\\bar{X}$. Even if individual apples have a weird, lopsided weight distribution, the **Central Limit Theorem (CLT)** is nature’s magic trick: the *average* $\\bar{X}$ of 30+ random apples ALWAYS forms a neat bell curve centered at the true orchard mean $\\mu$, just $\\sqrt{n}$ times skinnier!',
    summary:
      'Covers 9758 Topic 6.4: population vs simple random sample, $\\bar{X}$ as a random variable, exact Normal sampling vs CLT ($n \\ge 30$), and unbiased estimates $\\bar{x}$ and $s^2$ from raw or coded data.',
    sections: [
      {
        heading: '1. Sampling Distribution of $\\bar{X}$ & Central Limit Theorem',
        body: `For an i.i.d. random sample $X_1, \\dots, X_n$ from a population with mean $\\mu$ and variance $\\sigma^2$:
$$\\mathbb{E}(\\bar{X}) = \\mu, \\qquad \\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n}$$
- If the population is **Normal**: $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$ **exactly** for ANY sample size $n$ (no CLT needed!).
- If the population is **NOT Normal** (or unknown) AND $n$ is **sufficiently large** (e.g., $n \\ge 30$): by the **Central Limit Theorem**, $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$ **approximately**.`,
        example: {
          title: 'Applying the Central Limit Theorem to $\\bar{X}$',
          problem: 'Customer call durations have mean $6.4\\text{ min}$ and standard deviation $2.5\\text{ min}$ (distribution unknown). Find the approximate probability that the mean of 50 random calls exceeds $7.0\\text{ min}$, explaining why CLT is needed.',
          solution: `Since the population distribution is unknown and $n = 50$ is large, by the Central Limit Theorem $\\bar{X} \\sim N(6.4, 2.5^2/50) = N(6.4, 0.125)$ approximately. Therefore $P(\\bar{X} > 7.0) = P\\!\\left(Z > \\frac{7.0 - 6.4}{\\sqrt{0.125}}\\right) = P(Z > 1.697) \\approx 0.0448$.`
        }
      },
      {
        heading: '2. Unbiased Estimates $\\bar{x}$ and $s^2$ (Including Coded Data)',
        body: `From sample observations $x_1, \\dots, x_n$:
- Unbiased estimate of $\\mu$: $\\bar{x} = \\frac{\\sum x}{n}$.
- Unbiased estimate of $\\sigma^2$: $s^2 = \\frac{1}{n - 1}\\left(\\sum x^2 - \\frac{(\\sum x)^2}{n}\\right)$ (note the $n - 1$ denominator!).
- **Coded data** $y = x - a$: shifting by $-a$ shifts the mean ($\\bar{x} = a + \\bar{y}$) but leaves variance **unchanged**:
$$s^2 = \\frac{1}{n - 1}\\left(\\sum (x - a)^2 - \\frac{(\\sum (x - a))^2}{n}\\right)$$`,
        example: {
          title: 'Unbiased Estimates from Coded Summary Data',
          problem: 'A sample of $n = 50$ packets has $\\sum(x - 200) = 75$ and $\\sum(x - 200)^2 = 1650$. Find unbiased estimates of the population mean and variance.',
          solution: `$\\bar{x} = 200 + \\frac{75}{50} = 201.5$.\n$s^2 = \\frac{1}{49}\\left(1650 - \\frac{75^2}{50}\\right) = \\frac{1537.5}{49} \\approx 31.38$.`
        }
      }
    ],
    pitfalls: [
      'Dividing by $n$ instead of $n - 1$ when computing the unbiased estimate $s^2$ of population variance!',
      'Citing CLT when the population is ALREADY stated to be Normal — only cite CLT when the population distribution is non-Normal or unknown and $n$ is large.'
    ]
  },
  {
    id: 'h2-9758-6-5-hyptest',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.5',
    requirementSlot: 'Syllabus 9758 · Topic 6.5',
    code: '9758-6.5',
    title: 'Hypothesis Testing ($z$-Tests for Population Mean)',
    subtitle: 'Null/Alternative Hypotheses, 1-Tail vs 2-Tail Tests, Critical Region, $p$-Value & Contextual Conclusions',
    difficulty: 'H2 Stats Core',
    readMinutes: 30,
    prerequisites: ['9758-6.4 Sampling & CLT'],
    eli5:
      'Hypothesis testing is a **courtroom trial**. The default claim $H_0$ ("innocent until proven guilty") is what we assume is true. The **$p$-value** asks: "If $H_0$ were actually true, how shocked would we be to see data this extreme?" If the $p$-value is tiny (smaller than our surprise threshold $\\alpha$, like 5%), we reject $H_0$! If it is not tiny, we do NOT prove $H_0$ true — we just say "not enough evidence to reject $H_0$."',
    summary:
      'Covers 9758 Topic 6.5: formulating $H_0, H_1$, 1-tail/2-tail $z$-tests (Normal known $\\sigma^2$ or large sample via CLT), critical regions, $p$-values, and contextual interpretation (excludes Type I/II error terms & two-sample tests).',
    sections: [
      {
        heading: '1. The 5-Step H2 Hypothesis Testing Framework',
        body: `1. **Define $\\mu$** in context (e.g., "Let $\\mu$ be the population mean mass of packets in grams") and state hypotheses: $H_0: \\mu = \\mu_0$ vs $H_1: \\mu > \\mu_0$ (upper 1-tail), $\\mu < \\mu_0$ (lower 1-tail), or $\\mu \\neq \\mu_0$ (2-tail).
2. **Test Statistic & Distribution under $H_0$**:
   - Known $\\sigma^2$ from Normal pop (or large $n$): $Z = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$.
   - Unknown $\\sigma^2$, large $n$ (by CLT): $Z = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}} \\sim N(0, 1)$ approximately.
3. **Compute $p$-value** (or critical value $z_{\\text{crit}}$): remember to **double** the tail area for a 2-tail test!
4. **Decision Rule**: Reject $H_0$ at the $\\alpha$ level of significance iff $p\\text{-value} \\le \\alpha$ (or $z_{\\text{obs}}$ lies in the critical region).
5. **Conclusion IN CONTEXT**: "There is sufficient / insufficient evidence at the $5\\%$ level of significance to conclude that [restate $H_1$ in context]."`,
        example: {
          title: 'Full 5-Step 1-Tail $z$-Test with Unknown $\\sigma^2$',
          problem: 'A manufacturer claims mean battery life is $40\\text{ h}$. A random sample of 60 batteries gives $\\bar{x} = 38.8\\text{ h}$ and unbiased variance $s^2 = 25\\text{ h}^2$. Test at the $5\\%$ level whether the mean life is less than $40\\text{ h}$.',
          solution: `Let $\\mu$ be the population mean battery life (h). $H_0: \\mu = 40$ vs $H_1: \\mu < 40$ (1-tail). Under $H_0$, since $n = 60$ is large, by CLT $\\bar{X} \\sim N(40, 25/60)$ approx, giving $z_{\\text{obs}} = \\frac{38.8 - 40}{\\sqrt{25/60}} = -1.859$. Then $p\\text{-value} = P(Z < -1.859) \\approx 0.0315 \\le 0.05$. Reject $H_0$: there is sufficient evidence at the $5\\%$ significance level to conclude that the mean battery life is less than $40\\text{ h}$.`
        }
      },
      {
        heading: '2. Meaning of $p$-Value, Significance Level & Finding Unknown $\\bar{x}$ / $n$',
        body: `- **$p$-value**: the probability, assuming $H_0$ is true, of observing a test statistic at least as extreme as the sample value (in the direction of $H_1$).
- **Reverse questions**: given "the test rejects $H_0$ at 5% level", set $z_{\\text{obs}} > 1.6449$ (upper 1-tail) or $|z_{\\text{obs}}| > 1.9600$ (2-tail) to solve for the range of $\\bar{x}$ or minimum $n$.`,
        example: {
          title: 'Finding the Critical Region for $\\bar{x}$ in a 2-Tail Test',
          problem: 'Coffee volumes follow $X \\sim N(\\mu, 4^2)$. Testing $H_0: \\mu = 250$ vs $H_1: \\mu \\neq 250$ at the $5\\%$ level using $n = 16$ cups, find the set of sample means $\\bar{x}$ that leads to rejecting $H_0$.',
          solution: `Under $H_0$, since $X$ is Normal, $\\bar{X} \\sim N(250, 4^2/16) = N(250, 1)$ exactly. For a 2-tail $5\\%$ test, reject $H_0$ iff $|z_{\\text{obs}}| > 1.9600$, i.e. $|\\bar{x} - 250| > 1.9600$. Thus $H_0$ is rejected when $\\bar{x} < 248.04$ or $\\bar{x} > 251.96$.`
        }
      }
    ],
    pitfalls: [
      'Writing $H_0: \\bar{x} = 50$ instead of $H_0: \\mu = 50$ — hypotheses are ALWAYS about the **population parameter** $\\mu$, never the sample statistic $\\bar{x}$!',
      'Saying "we accept $H_0$" or "$H_0$ is proven true" — always write "do not reject $H_0$; insufficient evidence to conclude $H_1$".'
    ]
  },
  {
    id: 'h2-9758-6-6-regression',
    pillar: 'h2math',
    pillarLabel: 'H2 Math (9758) · Stats 6.6',
    requirementSlot: 'Syllabus 9758 · Topic 6.6',
    code: '9758-6.6',
    title: 'Correlation & Linear Regression',
    subtitle: 'Scatter Diagrams, PMCC $r$, Least-Squares Line, Interpolation/Extrapolation & Linearizing Transformations',
    difficulty: 'H2 Stats Core',
    readMinutes: 25,
    prerequisites: ['9758-1 Functions & Graphs'],
    eli5:
      'Plot two measurements on a graph (like study hours $x$ vs exam score $y$). The **correlation coefficient $r$** is a score from $-1$ to $+1$ measuring how tightly the dots hug a *straight line*. The **least-squares regression line** is the single straight line that minimizes the total squared vertical gaps to the dots. If the dots curve like a banana, we transform $x$ or $y$ (using $x^2, 1/x, \\ln x, \\ln y$) to straighten the banana first!',
    summary:
      'Covers 9758 Topic 6.6: scatter diagrams, interpreting product-moment correlation $r$, least-squares regression line, interpolation vs extrapolation, choosing the right regression line, and linearizing transformations.',
    sections: [
      {
        heading: '1. Scatter Diagrams & Product-Moment Correlation Coefficient $r$',
        body: `- Always inspect the **scatter diagram** first — $r$ only measures **linear** association! A perfect parabola $y = x^2$ symmetric around $0$ has $r = 0$.
- $r \\approx +1$: strong positive linear correlation; $r \\approx -1$: strong negative linear correlation; $r \\approx 0$: weak/no linear correlation.
- $r$ is **dimensionless** and invariant under positive linear rescaling $u = ax + b, v = cy + d$ ($a, c > 0$).`,
        example: {
          title: 'Non-Linear Association with $r = 0$ & Linear Rescaling of $r$',
          problem: '(a) Explain why the 5 points $(-2,4), (-1,1), (0,0), (1,1), (2,4)$ give $r = 0$ despite a perfect relationship. (b) If $r_{xy} = 0.85$, find $r_{uv}$ for $u = 3x + 5$ and $v = -2y + 1$.',
          solution: `(a) Here $\\bar{x} = 0$, $\\bar{y} = 2$, and $\\sum(x_i - \\bar{x})(y_i - \\bar{y}) = (-2)(2) + (-1)(-1) + 0 + (1)(-1) + (2)(2) = 0$, so $r = 0$. The points lie exactly on $y = x^2$, showing $r$ detects only *linear* correlation. (b) Rescaling $x$ by $+3$ preserves sign while rescaling $y$ by $-2$ flips the sign, so $r_{uv} = -0.85$.`
        }
      },
      {
        heading: '2. Least-Squares Regression, Prediction & Linearizing Models',
        body: `- **Regression line of $y$ on $x$** ($y = a + bx$): minimizes vertical squared residuals $\\sum (y_i - a - bx_i)^2$ and ALWAYS passes through the centroid $(\\bar{x}, \\bar{y})$.
- **Which line to use?** If $x$ is the controlled/independent variable (e.g., time, dosage), ALWAYS use the $y$-on-$x$ line (even when estimating $x$ from $y$!). If neither is controlled, use $y$-on-$x$ to predict $y$, and $x$-on-$y$ to predict $x$.
- **Reliability of prediction**: reliable iff (1) $|r|$ is close to $1$, AND (2) the value is **interpolated** within the observed data range (extrapolation is unreliable because the trend may change!).
- **Linearizing transformations**:
  - $y = a + bx^2 \\to$ regress $y$ on $x^2$; $y = a + b/x \\to$ regress $y$ on $1/x$.
  - $y = A e^{bx} \\to \\ln y = \\ln A + bx$; $y = A x^b \\to \\ln y = \\ln A + b\\ln x$. Compare $|r|$ values AND scatter curvature to justify the better model.`,
        example: {
          title: 'Choosing a Linearised Model & Judging Prediction Reliability',
          problem: 'In a controlled experiment with temperature $x \\in [20, 80]\\,^\\circ\\text{C}$ and reaction time $y$, regressing $y$ on $x$ gives $r = -0.92$, while $\\ln y = 4.20 - 0.03x$ gives $r = -0.996$. Estimate $y$ at $x = 50$ and comment on predicting $y$ at $x = 120$.',
          solution: `The exponential model $\\ln y = 4.20 - 0.03x$ is superior since $|r| = 0.996$ is much closer to $1$. At $x = 50$, $\\ln y = 4.20 - 1.50 = 2.70 \\implies y = e^{2.70} \\approx 14.9$; this is reliable because $|r| \\approx 1$ and $x = 50$ is interpolated within $[20, 80]$. Predicting at $x = 120$ is unreliable because it extrapolates beyond the observed range where the exponential trend may no longer hold.`
        }
      }
    ],
    pitfalls: [
      'Judging linearity by $|r|$ alone without checking the scatter diagram — a monotonic curved dataset can still have $r = 0.96$!',
      'Using the $x$-on-$y$ line when $x$ is the **controlled/independent** variable (like temperature set in an experiment) — you MUST use $y$-on-$x$ and rearrange for $x$!'
    ]
  }
];

export const H2_FM_MODULES = [
  {
    id: 'fm-9649-complex-polar',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Pure',
    requirementSlot: 'Syllabus 9649 · Topics 1.1–1.2',
    code: '9649-1',
    title: 'Polar Complex Numbers, de Moivre & Polar Curves',
    subtitle: 'Exponential Form $re^{i\\theta}$, Loci, de Moivre’s Theorem, $n$th Roots, Trig Identities & Polar Calculus',
    difficulty: 'H2 FM Creative',
    readMinutes: 40,
    prerequisites: ['9758-4 Complex Numbers'],
    eli5:
      'Instead of giving directions as "walk $x$ east, $y$ north", **polar form** $re^{i\\theta}$ says "face angle $\\theta$ and walk distance $r$." Suddenly, multiplying complex numbers just multiplies lengths and *adds angles*, and taking an $n$th power (**de Moivre’s Theorem**) simply spins the angle $n$ times faster — turning messy algebra and $n$th roots into symmetric regular polygons!',
    summary:
      'Covers 9649 Topics 1.1–1.2: polar/exponential form $re^{i\\theta}$, complex loci, de Moivre’s Theorem & $n$th roots of unity, trig power/multiple-angle identities, and polar curve area & arc length.',
    sections: [
      {
        heading: '1.1 Polar/Exponential Form, Loci & de Moivre’s Theorem',
        body: `$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ ($r > 0, -\\pi < \\theta \\le \\pi$).
- Multiplication scales by $r_1 r_2$ and rotates by $\\theta_1 + \\theta_2$; division scales by $r_1/r_2$ and rotates by $\\theta_1 - \\theta_2$.
- **Loci**: $|z - c| \\le r$ (closed disk), $|z - a| = |z - b|$ (perpendicular bisector of $AB$), $\\arg(z - a) = \\alpha$ (half-line from $a$, excluding $a$).
- **de Moivre’s Theorem**: $(re^{i\\theta})^n = r^n e^{in\\theta}$. Solve $z^n = w = Re^{i\\phi}$ via $z_k = R^{1/n} e^{i(\\phi + 2k\\pi)/n}$ ($k = 0, \\dots, n-1$), forming vertices of a regular $n$-gon!
- **Trig Identities**: for $z = e^{i\\theta}$ ($|z| = 1$), use $z + z^{-1} = 2\\cos\\theta$, $z - z^{-1} = 2i\\sin\\theta$, and $\\text{Re}/\\text{Im}$ of $(\\cos\\theta + i\\sin\\theta)^n$.`,
        example: {
          title: 'Exact Value of $\\cos\\frac{2\\pi}{5}$ via 5th Roots of Unity',
          problem: 'Using the roots of $z^5 = 1$ and $z + z^{-1} = 2\\cos\\theta$, prove that $\\cos\\frac{2\\pi}{5} = \\frac{\\sqrt{5} - 1}{4}$.',
          solution: `Let $\\omega = e^{i2\\pi/5}$. Since $\\omega^5 - 1 = (\\omega - 1)(\\omega^4 + \\omega^3 + \\omega^2 + \\omega + 1) = 0$ and $\\omega \\neq 1$, divide by $\\omega^2$: $(\\omega^2 + \\omega^{-2}) + (\\omega + \\omega^{-1}) + 1 = 0$. Setting $u = \\omega + \\omega^{-1} = 2\\cos\\frac{2\\pi}{5}$, note that $u^2 = (\\omega + \\omega^{-1})^2 = \\omega^2 + 2 + \\omega^{-2}$, so $\\omega^2 + \\omega^{-2} = u^2 - 2$. Substituting gives $u^2 + u - 1 = 0 \\implies u = \\frac{-1 \\pm \\sqrt{5}}{2}$. Because $0 < \\frac{2\\pi}{5} < \\frac{\\pi}{2}$, $\\cos\\frac{2\\pi}{5} > 0$, hence $\\cos\\frac{2\\pi}{5} = \\frac{\\sqrt{5} - 1}{4}$.`
        }
      },
      {
        heading: '1.2 Polar Curves, Sector Area & Polar Arc Length',
        body: `Sketch polar curves $r = f(\\theta) \\ge 0$ (cardioids, limaçons, rose curves, spirals) using symmetry ($\\theta \\to -\\theta$ about initial line, $\\theta \\to \\pi - \\theta$ about $\\theta = \\pi/2$) and tangents at the pole ($r = 0$).
- **Sector Area**: $A = \\frac{1}{2}\\int_\\alpha^\\beta r^2\\,d\\theta$.
- **Polar Arc Length**: $L = \\int_\\alpha^\\beta \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$.`,
        example: {
          title: 'Exact Area & Arc Length of the Cardioid $r = a(1 + \\cos\\theta)$',
          problem: 'Find the exact total area enclosed by, and total arc length of, the cardioid $r = a(1 + \\cos\\theta)$ ($a > 0$, $-\\pi < \\theta \\le \\pi$).',
          solution: `By symmetry about the initial line: $A = 2\\cdot\\frac{1}{2}\\int_0^\\pi a^2(1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta = a^2\\int_0^\\pi \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)d\\theta = \\frac{3\\pi}{2}a^2$. For arc length, $r^2 + (r\')^2 = a^2[(1+\\cos\\theta)^2 + \\sin^2\\theta] = 2a^2(1 + \\cos\\theta) = 4a^2\\cos^2(\\theta/2)$. On $[0, \\pi]$, $\\cos(\\theta/2) \\ge 0$, so $L = 2\\int_0^\\pi 2a\\cos(\\theta/2)\\,d\\theta = 8a\\left[\\sin(\\theta/2)\\right]_0^\\pi = 8a$.`
        }
      }
    ],
    pitfalls: [
      'Forgetting that $\\arg(z - a) = \\alpha$ is a **half-line** starting at $a$ (NOT a full line through $a$), and $a$ itself is excluded.',
      'Integrating polar area over an interval where $r(\\theta) < 0$ or overlapping petals twice — always sketch and find exact pole angles first!'
    ]
  },
  {
    id: 'fm-9649-calc-num',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Pure',
    requirementSlot: 'Syllabus 9649 · Topics 1.3 & 2.3 (Roots/Quadrature)',
    code: '9649-2',
    title: 'Integral Geometry & Numerical Methods',
    subtitle: 'Arc Length, Shells, Surface Area of Revolution, Root-Finding & Numerical Quadrature (Trapezium / Simpson’s)',
    difficulty: 'H2 FM Creative',
    readMinutes: 35,
    prerequisites: ['9758-5 Calculus'],
    eli5:
      'Think of **arc length** as laying a tiny string along a curve and adding up its straight-line Pythagorean pieces, **cylindrical shells** as peeling an onion into thin concentric tubes to find a 3D volume, and **surface area** as painting the outside of those ribbons. When an equation or integral has no neat exact formula, **numerical methods** home in on roots step by step (like sliding down tangents in Newton-Raphson) or approximate areas using trapeziums and parabolas!',
    summary:
      'Covers 9649 Topics 1.3 & 2.3 (Roots & Quadrature): Cartesian arc length, cylindrical shells, surface area of revolution, root-finding (Linear Interpolation, Newton-Raphson, Fixed-Point Iteration), and Trapezium & Simpson’s Rules.',
    sections: [
      {
        heading: '1.3 Arc Length, Cylindrical Shells & Surface Area of Revolution',
        body: `- **Arc Length**: Cartesian $L = \\int_a^b \\sqrt{1 + (dy/dx)^2}\\,dx$; Parametric $L = \\int_{t_1}^{t_2} \\sqrt{(dx/dt)^2 + (dy/dt)^2}\\,dt$.
- **Shell Method** (revolving around $y$-axis): $V = 2\\pi\\int_a^b x y\\,dx$ (often dramatically simpler than slicing discs when $x$ is hard to isolate!).
- **Surface Area of Revolution**: about $x$-axis $S = 2\\pi\\int_a^b y\\sqrt{1 + (dy/dx)^2}\\,dx$; about $y$-axis $S = 2\\pi\\int_a^b x\\sqrt{1 + (dy/dx)^2}\\,dx$.`,
        example: {
          title: 'Why Cylindrical Shells Beat Discs: Rotating $y = \\sin(x^2)$',
          problem: 'Find the exact volume generated when the region bounded by $y = \\sin(x^2)$, the $x$-axis, and $0 \\le x \\le \\sqrt{\\pi}$ is rotated $2\\pi$ radians about the $y$-axis.',
          solution: `The disc method requires inverting $y = \\sin(x^2)$ into two branches of $x = \\sqrt{\\sin^{-1} y}$, which has no elementary antiderivative. Using cylindrical shells instead: $V = 2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx$. Substituting $u = x^2$ ($du = 2x\\,dx$) transforms this immediately to $V = \\pi\\int_0^\\pi \\sin u\\,du = \\pi[-\\cos u]_0^\\pi = 2\\pi$.`
        }
      },
      {
        heading: '2.3 Numerical Root-Finding & Quadrature (Trapezium & Simpson’s)',
        body: `- **Root-Finding & Failure Analysis**:
  - **Linear Interpolation** (false position): draw the chord between sign-change brackets $[a, b]$ to get $x_1 = \\frac{a f(b) - b f(a)}{f(b) - f(a)}$, then keep whichever half still brackets a sign change.
  - **Newton-Raphson**: $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (quadratically convergent near simple roots; fails when $f'(x_n) \\approx 0$, at inflection overshoots, or in 2-cycles).
  - **Fixed-Point Iteration** $x_{n+1} = F(x_n)$: converges locally to $\\alpha$ iff $|F'(\\alpha)| < 1$ (staircase for $0 < F'(\\alpha) < 1$, cobweb for $-1 < F'(\\alpha) < 0$).
- **Numerical Integration**:
  - **Trapezium Rule**: $\\frac{h}{2}[y_0 + y_n + 2(y_1 + \\dots + y_{n-1})]$ (overestimates concave-up curves, underestimates concave-down).
  - **Simpson’s Rule** ($n$ **even**): $\\frac{h}{3}[y_0 + y_n + 4(y_1 + y_3 + \\dots + y_{n-1}) + 2(y_2 + y_4 + \\dots + y_{n-2})]$ — exact for polynomials up to degree 3!`,
        example: {
          title: 'Fixed-Point Convergence Diagnostic & Simpson’s Rule Accuracy',
          problem: '(a) The equation $x^3 - 3x + 1 = 0$ has a root $\\alpha \\approx 0.347$. Determine which of $F_1(x) = \\frac{x^3 + 1}{3}$ or $F_2(x) = (3x - 1)^{1/3}$ converges locally to $\\alpha$. (b) Use Simpson’s Rule with $n = 2$ to approximate $\\int_0^1 \\frac{1}{1 + x^2}\\,dx = \\frac{\\pi}{4}$.',
          solution: `(a) $F_1\'(\\alpha) = \\alpha^2 \\approx 0.121 \\in (0, 1)$, so $x_{n+1} = F_1(x_n)$ converges monotonically (staircase) to $\\alpha$; conversely $F_2\'(\\alpha) = (3\\alpha - 1)^{-2/3} \\approx 8.29 > 1$, so $F_2$ diverges! (b) With $n = 2, h = 0.5$: $y_0 = 1, y_1 = 0.8, y_2 = 0.5 \\implies \\int_0^1 \\frac{dx}{1+x^2} \\approx \\frac{0.5}{3}[1 + 0.5 + 4(0.8)] = \\frac{4.7}{6} \\approx 0.7833$ (within $0.3\\%$ of $\\frac{\\pi}{4} \\approx 0.7854$ using just 2 subintervals!).`
        }
      }
    ],
    pitfalls: [
      'Applying Simpson’s Rule with an ODD number of subintervals — Simpson’s requires an EVEN number of intervals (odd number of ordinates).',
      'Rearranging $f(x) = 0$ into $x = F(x)$ with $|F\'(\\alpha)| > 1$, which diverges away from the root!'
    ]
  },
  {
    id: 'fm-9649-mvc',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Pure',
    requirementSlot: 'Syllabus 9649 · Topic 1.4',
    code: '9649-3',
    title: 'Multivariable Calculus (Functions of Two Variables)',
    subtitle: 'Surfaces $z=f(x,y)$, Partial Derivatives, Tangent/Normal Planes, Gradient, Directional Derivatives, Quadratic Approx & Extrema',
    difficulty: 'H2 FM Creative',
    readMinutes: 35,
    prerequisites: ['9758-3 Vectors', '9758-5 Calculus'],
    eli5:
      'Imagine hiking on a 3D mountain whose height at map coordinate $(x, y)$ is $z = f(x, y)$. A **partial derivative** $f_x$ or $f_y$ is just the slope if you walk strictly East or strictly North. The **gradient** $\\nabla f$ is a compass pointing straight uphill in the steepest direction, the **tangent plane** is a flat sheet resting on the hill at your feet, and a **saddle point** is a mountain pass — curving up along one ridge and down into the valley across the other!',
    summary:
      'Dedicated coverage of 9649 Topic 1.4: surfaces $z = f(x, y)$, 1st- and 2nd-order partial derivatives, tangent & normal planes, local linearisation, directional derivatives & gradient, quadratic approximations, and unconstrained local extrema & saddle points (excludes Jacobian, Lagrange multipliers, and constrained optimisation).',
    sections: [
      {
        heading: '1. Surfaces, Partial Derivatives, Tangent Planes & Local Linearisation',
        body: `- Hold $y$ constant to differentiate w.r.t. $x$ ($f_x$), and hold $x$ constant for $f_y$; for smooth functions, mixed partials are equal ($f_{xy} = f_{yx}$).
- **Tangent Plane & Local Linearisation** at $(a, b, f(a, b))$:
$$z \\approx f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$$
- **Normal Vector** to the surface $z - f(x, y) = 0$ at $(a, b)$ is $\\mathbf{n} = \\begin{pmatrix} f_x(a, b) \\\\ f_y(a, b) \\\\ -1 \\end{pmatrix}$, giving the normal line $\\mathbf{r} = \\begin{pmatrix} a \\\\ b \\\\ f(a,b) \\end{pmatrix} + \\lambda\\mathbf{n}$.`,
        example: {
          title: 'Tangent Plane, Normal Line & Local Linearisation of a Surface',
          problem: 'For $z = f(x, y) = x^2 y + 2e^{x - y}$, find the tangent plane and normal line at $(1, 1, 3)$, and use local linearisation to estimate $f(1.02, 0.97)$.',
          solution: `Compute $f_x = 2xy + 2e^{x-y}$ and $f_y = x^2 - 2e^{x-y}$. At $(1, 1)$: $f_x(1, 1) = 4$ and $f_y(1, 1) = -1$. The tangent plane is $z - 3 = 4(x - 1) - (y - 1)$, i.e. $4x - y - z = 0$, and the normal line is $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\lambda\\begin{pmatrix} 4 \\\\ -1 \\\\ -1 \\end{pmatrix}$. Local linearisation gives $f(1.02, 0.97) \\approx 3 + 4(0.02) - 1(-0.03) = 3.11$.`
        }
      },
      {
        heading: '2. Gradient Vector & Directional Derivatives',
        body: `- **Gradient**: $\\nabla f(a, b) = \\begin{pmatrix} f_x(a, b) \\\\ f_y(a, b) \\end{pmatrix}$ points in the direction of **steepest ascent**, perpendicular to the level curve $f(x, y) = c$.
- **Directional Derivative** in unit direction $\\mathbf{u}$ ($|\\mathbf{u}| = 1$):
$$D_{\\mathbf{u}} f(a, b) = \\nabla f(a, b) \\cdot \\mathbf{u} = |\\nabla f|\\cos\\theta$$
Maximum rate of increase is $|\\nabla f|$ (along $+\\nabla f$); maximum rate of decrease is $-|\\nabla f|$ (along $-\\nabla f$); zero rate of change occurs tangent to the level curve.`,
        example: {
          title: 'Directional Derivative, Steepest Ascent & Level-Curve Tangent',
          problem: 'A hillside has height $h(x, y) = 100 - x^2 - 2xy - 3y^2$. At $(1, 2)$, find: (a) $D_{\\mathbf{u}} h$ in the direction of $\\mathbf{v} = \\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$; (b) the maximum rate of ascent; (c) a unit tangent vector to the level curve.',
          solution: `$\\nabla h(x, y) = \\begin{pmatrix} -2x - 2y \\\\ -2x - 6y \\end{pmatrix}$, so $\\nabla h(1, 2) = \\begin{pmatrix} -6 \\\\ -14 \\end{pmatrix}$. (a) Normalise $\\mathbf{u} = \\frac{1}{5}\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$: $D_{\\mathbf{u}} h = \\nabla h \\cdot \\mathbf{u} = \\frac{-18 + 56}{5} = 7.6$. (b) Maximum rate of ascent is $|\\nabla h(1, 2)| = \\sqrt{36 + 196} = 2\\sqrt{58}$. (c) Tangent vectors are orthogonal to $\\nabla h$: $\\mathbf{w} = \\pm\\frac{1}{\\sqrt{58}}\\begin{pmatrix} 7 \\\\ -3 \\end{pmatrix}$.`
        }
      },
      {
        heading: '3. Quadratic Approximations, Critical Points & Saddle Classification',
        body: `- **2nd-Order Taylor (Quadratic) Approximation** near $(a, b)$:
$$f(a+h, b+k) \\approx f(a,b) + f_x h + f_y k + \\frac{1}{2}\\left(f_{xx} h^2 + 2 f_{xy} hk + f_{yy} k^2\\right)$$
- **Critical Points**: solve $f_x(x, y) = 0$ and $f_y(x, y) = 0$ simultaneously.
- **Second Derivative Test**: compute discriminant $D = f_{xx} f_{yy} - f_{xy}^2$ at each critical point:
  - $D > 0$ and $f_{xx} > 0 \\implies$ **local minimum**;
  - $D > 0$ and $f_{xx} < 0 \\implies$ **local maximum**;
  - $D < 0 \\implies$ **saddle point**;
  - $D = 0 \\implies$ **inconclusive** (test values along explicit paths like $y = 0, y = mx, y = x^2$).`,
        example: {
          title: 'Classifying Critical Points & Quadratic Approximation of $x^3 + y^3 - 3xy$',
          problem: 'Find and classify all critical points of $f(x, y) = x^3 + y^3 - 3xy$, and write its quadratic approximation near the local minimum.',
          solution: `Setting $f_x = 3x^2 - 3y = 0$ and $f_y = 3y^2 - 3x = 0$ gives $y = x^2$ and $x(x^3 - 1) = 0$, yielding $(0, 0)$ and $(1, 1)$. Here $f_{xx} = 6x, f_{yy} = 6y, f_{xy} = -3$, so $D = 36xy - 9$. At $(0, 0)$, $D = -9 < 0 \\implies$ **saddle point**. At $(1, 1)$, $D = 27 > 0$ and $f_{xx} = 6 > 0 \\implies$ **local minimum** $f(1, 1) = -1$. Setting $h = x - 1, k = y - 1$: $f(1+h, 1+k) \\approx -1 + 3(h^2 - hk + k^2) = -1 + 3\\left[(h - \\frac{k}{2})^2 + \\frac{3}{4}k^2\\right]$, visually confirming the local minimum!`
        }
      }
    ],
    pitfalls: [
      'Forgetting to normalize direction vector $\\mathbf{u}$ to unit length before computing $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$.',
      'Assuming $D = 0$ means a saddle point — e.g., $z = x^4 + y^4$ has $D = 0$ at $(0, 0)$ yet is a strict local minimum, while $z = x^3 - 3xy^2$ is a saddle!'
    ]
  },
  {
    id: 'fm-9649-linalg-rec-de',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Pure',
    requirementSlot: 'Syllabus 9649 · Topics 2.2, 2.1, 1.5 & 2.3 (DEs)',
    code: '9649-4',
    title: 'Linear Algebra, Recurrence Relations & Further DEs',
    subtitle: 'Matrices, Diagonalisation & Linear Spaces, 1st/2nd-Order Recurrences, Linear ODEs, Logistic Harvesting & Euler / Improved Euler',
    difficulty: 'H2 FM Creative',
    readMinutes: 50,
    prerequisites: ['9758-2 Sequences', '9758-3 Vectors', '9758-5.5 ODEs'],
    eli5:
      'A **matrix** is a machine that stretches, rotates, or shears space; its **eigenvectors** are the special directions that only get stretched (never rotated!), letting us compute huge powers $M^k$ effortlessly via diagonalisation. **Recurrence relations** step forward one tick at a time ($u_n \\to u_{n+1}$), while **differential equations** flow smoothly in continuous time — and **Euler / Improved Euler** bridge the two by turning any smooth ODE into tiny discrete steps!',
    summary:
      'Unifies discrete and continuous linear dynamics across 9649 Topics 2.2, 2.1, 1.5 & 2.3 (DEs): $3\\times 3$ matrices, RREF, linear spaces, eigenvalues & $M = QDQ^{-1}$, 1st/2nd-order recurrences, integrating factors, 2nd-order ODEs, logistic harvesting, and Euler / Improved Euler numerical ODE solvers.',
    sections: [
      {
        heading: '2.2 Matrices, Eigenvalues, Diagonalisation & Linear Spaces',
        body: `- **Systems & Geometry**: row-reduce augmented matrices (up to $3\\times 3$ systems) to RREF (interpret 3-plane intersections: unique point, line, prism, parallel planes). For linear transformation $T(\\mathbf{x}) = M\\mathbf{x}$, columns of $M$ are images of standard basis vectors; $|\\det M|$ scales area/volume.
- **Eigenvalues & Diagonalisation**: solve $\\det(M - \\lambda I) = 0$ for real $\\lambda$ and $(M - \\lambda I)\\mathbf{v} = \\mathbf{0}$. With $n$ linearly independent eigenvectors as columns of $Q$, $M = QDQ^{-1} \\implies M^k = Q D^k Q^{-1}$ (solving coupled linear recurrences directly!).
- **Linear Spaces**: verify subspace axioms over $\\mathbb{R}$; master linear independence, span, basis, dimension, **Column Space (Range Space)**, **Row Space**, **Null Space**, and **Rank-Nullity**: $\\text{rank}(M) + \\dim(\\text{Null}(M)) = n$.`,
        example: {
          title: 'Diagonalising $M = QDQ^{-1}$ for Closed-Form $M^k$ & Rank-Nullity',
          problem: 'Diagonalise $M = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ to find a closed-form expression for $M^k$, and verify the Rank-Nullity Theorem for $M - 5I$.',
          solution: `$\\det(M - \\lambda I) = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$, giving $\\lambda_1 = 5$ with $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\lambda_2 = 2$ with $\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$. With $Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}$ and $Q^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}$, $M^k = Q D^k Q^{-1} = \\frac{1}{3}\\begin{pmatrix} 2\\cdot 5^k + 2^k & 5^k - 2^k \\\\ 2\\cdot 5^k - 2^{k+1} & 5^k + 2^{k+1} \\end{pmatrix}$. For $M - 5I = \\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}$, $\\text{rank} = 1$ and $\\text{Null}(M - 5I) = \\text{span}\\{\\mathbf{v}_1\\}$ has dimension $1$, confirming $1 + 1 = 2$.`
        }
      },
      {
        heading: '2.1 First- & Second-Order Recurrence Relations',
        body: `- **1st-Order** $u_n = a u_{n-1} + b$ ($a \\neq 1$): shift by fixed point $L = b/(1-a)$ to obtain $u_n = L + (u_0 - L)a^n$; converges to $L$ iff $|a| < 1$.
- **2nd-Order Homogeneous** $u_{n+2} + p u_{n+1} + q u_n = 0$: characteristic equation $\\lambda^2 + p\\lambda + q = 0$ (the exact eigenvalues of its $2\\times 2$ companion matrix!):
  - Distinct real $\\lambda_1, \\lambda_2$: $A\\lambda_1^n + B\\lambda_2^n$.
  - Repeated $\\lambda$: $(A + Bn)\\lambda^n$.
  - Complex $re^{\\pm i\\theta}$: $r^n(A\\cos n\\theta + B\\sin n\\theta)$.
- Transform nonlinear recurrences via given substitutions (e.g., $v_n = 1/u_n$ or $v_n = \\ln u_n$).`,
        example: {
          title: 'Linearising a Nonlinear Recurrence & Repeated-Root 2nd-Order Recurrence',
          problem: '(a) Solve $u_{n+1} = \\frac{u_n}{2u_n + 1}$ ($u_0 = 1$) via $v_n = \\frac{1}{u_n}$. (b) Solve $a_{n+2} - 4a_{n+1} + 4a_n = 0$ with $a_0 = 1, a_1 = 4$.',
          solution: `(a) Taking reciprocals: $v_{n+1} = \\frac{2u_n + 1}{u_n} = v_n + 2$, an AP with $v_0 = 1 \\implies v_n = 2n + 1$, so $u_n = \\frac{1}{2n + 1} \\to 0$. (b) Characteristic equation $(\\lambda - 2)^2 = 0$ has repeated root $\\lambda = 2$, so $a_n = (A + Bn)2^n$. Using $a_0 = 1 \\implies A = 1$ and $a_1 = 2(1 + B) = 4 \\implies B = 1$, hence $a_n = (n + 1)2^n$.`
        }
      },
      {
        heading: '1.5 Further Differential Equations & Logistic Harvesting',
        body: `- **1st-Order Linear**: $\\frac{dy}{dx} + p(x)y = q(x) \\implies$ multiply by integrating factor $I(x) = e^{\\int p(x)dx}$ so $\\frac{d}{dx}(I(x)y) = I(x)q(x)$.
- **2nd-Order Linear** $y'' + ay' + by = f(x)$: general solution $= y_{\\text{CF}} + y_{\\text{PI}}$ from auxiliary equation $m^2 + am + b = 0$ (distinct real, repeated $(A+Bx)e^{mx}$, or complex $e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$). **Resonance Rule**: if trial $y_{\\text{PI}}$ duplicates a term in $y_{\\text{CF}}$, multiply trial by $x$ (or $x^2$).
- **Logistic Model with Harvesting**: $\\frac{dP}{dt} = rP\\left(1 - \\frac{P}{K}\\right) - h$. Classify equilibria via phase line; critical sustainable harvesting threshold is $h_{\\max} = \\frac{rK}{4}$.`,
        example: {
          title: 'Double Resonance in a 2nd-Order ODE & Critical Harvesting Threshold',
          problem: '(a) Find the general solution of $y\'\' - 4y\' + 4y = 6e^{2x}$. (b) Find the maximum sustainable harvesting rate $h_{\\max}$ for $\\frac{dP}{dt} = 0.2P\\left(1 - \\frac{P}{100}\\right) - h$.',
          solution: `(a) Auxiliary $(m - 2)^2 = 0$ gives $y_{\\text{CF}} = (A + Bx)e^{2x}$. Because both $e^{2x}$ and $xe^{2x}$ already appear in $y_{\\text{CF}}$, try $y_{\\text{PI}} = Cx^2 e^{2x}$. Substituting into the LHS, the $x^2 e^{2x}$ and $xe^{2x}$ terms cancel cleanly, leaving $2Ce^{2x} = 6e^{2x} \\implies C = 3$, so $y = (A + Bx + 3x^2)e^{2x}$. (b) Here $r = 0.2, K = 100$, so $h_{\\max} = \\frac{rK}{4} = 5$; for $h > 5$, $\\frac{dP}{dt} < 0$ for all $P$, causing extinction.`
        }
      },
      {
        heading: '2.3 Numerical Methods for Differential Equations (Euler & Improved Euler)',
        body: `Discretize $\\frac{dy}{dx} = f(x, y)$ with step size $h$ into a recurrence relation:
- **Euler Method**: $y_{n+1} = y_n + h f(x_n, y_n)$ (1st-order local tangent step; error $O(h)$).
- **Improved Euler (Heun’s Method)**: predictor $u_{n+1} = y_n + h f(x_n, y_n)$, corrector
$$y_{n+1} = y_n + \\frac{h}{2}\\Big[f(x_n, y_n) + f(x_{n+1}, u_{n+1})\\Big]$$
Averaging the start-of-step and predicted end-of-step slopes reduces global error to $O(h^2)$.`,
        example: {
          title: 'Comparing Euler vs Improved Euler Error on $\\frac{dy}{dx} = x + y$',
          problem: 'Given $\\frac{dy}{dx} = x + y$ with $y(0) = 1$, estimate $y(0.2)$ in one step ($h = 0.2$) using (a) Euler and (b) Improved Euler, and compare with the exact solution $y = 2e^x - x - 1$.',
          solution: `Exact value: $y(0.2) = 2e^{0.2} - 1.2 \\approx 1.2428$. (a) Euler: $f(0, 1) = 1 \\implies y_1 = 1 + 0.2(1) = 1.2000$ (error $0.0428$). (b) Improved Euler: predictor $u_1 = 1.2$, $f(0.2, 1.2) = 1.4 \\implies y_1 = 1 + \\frac{0.2}{2}(1 + 1.4) = 1.2400$ (error $0.0028$, over $15\\times$ more accurate!).`
        }
      }
    ],
    pitfalls: [
      'Writing $M^k = Q^{-1} D^k Q$ backwards — verify $M\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i \\iff MQ = QD \\iff M = QDQ^{-1}$.',
      'Forgetting the Resonance Rule ($\\times x$) in $y_{\\text{PI}}$ when $f(x)$ duplicates a term in $y_{\\text{CF}}$, or forgetting that composition of transformations $A$ then $B$ has matrix $BA$.'
    ]
  },
  {
    id: 'fm-9649-3-1-drv',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Stats 3.1',
    requirementSlot: 'Syllabus 9649 · Topic 3.1',
    code: '9649-3.1',
    title: 'Further Discrete RVs: Poisson & Geometric',
    subtitle: 'Poisson $\\text{Po}(\\mu)$ Model & Additive Property, Geometric $\\text{Geo}(p)$ & Memorylessness',
    difficulty: 'H2 FM Stats',
    readMinutes: 25,
    prerequisites: ['9758-6.2 Discrete RVs & Binomial'],
    eli5:
      '**Poisson** counts how many random events happen in a fixed window of time or space — like raindrops hitting a paving tile in 1 minute, or typos on a page. **Geometric** asks the flip-side question for repeated trials: "How many tries do I need until my VERY FIRST success?" (like rolling a die until you finally see a 6!).',
    summary:
      'Covers 9649 Topic 3.1: Poisson $\\text{Po}(\\mu)$ and Geometric $\\text{Geo}(p)$ models, modelling assumptions, exact mean/variance, additive property of independent Poissons, and conditional/memoryless problems.',
    sections: [
      {
        heading: '1. Poisson Distribution $\\text{Po}(\\mu)$ & Additive Property',
        body: `$$P(X = k) = e^{-\\mu}\\frac{\\mu^k}{k!}, \\quad k = 0, 1, 2, \\dots, \\qquad \\mathbb{E}(X) = \\text{Var}(X) = \\mu$$
- **Conditions for Poisson**: events occur **independently**, **singly** (not simultaneously), at a **constant average rate** over continuous time/space.
- **Rate Scaling**: if rate is $\\lambda$ per minute, then in $t$ minutes $X_t \\sim \\text{Po}(\\lambda t)$.
- **Additive Property**: if $X \\sim \\text{Po}(\\mu_1)$ and $Y \\sim \\text{Po}(\\mu_2)$ are **independent**, then $X + Y \\sim \\text{Po}(\\mu_1 + \\mu_2)$! (Note: $X - Y$ and $2X$ are NOT Poisson!)`,
        example: {
          title: 'Rate Scaling & Combining Independent Poisson Streams',
          problem: 'Dine-in and takeaway customers arrive independently as $\\text{Po}(4)$ and $\\text{Po}(2)$ per hour respectively. In a 30-minute window, find the probability that (a) at least 2 total customers arrive; (b) exactly 2 dine-in and 1 takeaway arrive.',
          solution: `Scaling to $0.5\\text{ h}$: $D \\sim \\text{Po}(2)$ and $T \\sim \\text{Po}(1)$ independently, so $D + T \\sim \\text{Po}(3)$. (a) $P(D + T \\ge 2) = 1 - e^{-3}(1 + 3) = 1 - 4e^{-3} \\approx 0.801$. (b) By independence, $P(D = 2)P(T = 1) = \\left(e^{-2}\\frac{2^2}{2!}\\right)(e^{-1}) = 2e^{-3} \\approx 0.0996$.`
        }
      },
      {
        heading: '2. Geometric Distribution $\\text{Geo}(p)$ & Memorylessness',
        body: `Number of independent Bernoulli($p$) trials up to and including the **first success**:
$$P(X = k) = (1 - p)^{k - 1}p, \\quad k = 1, 2, 3, \\dots, \\qquad P(X > k) = (1 - p)^k$$
$$\\mathbb{E}(X) = \\frac{1}{p}, \\qquad \\text{Var}(X) = \\frac{1 - p}{p^2}$$
- **Memoryless Property**: $P(X > m + n \\mid X > m) = P(X > n) = (1 - p)^n$ — past failures do not make the next trial any more likely to succeed!`,
        example: {
          title: 'Geometric Waiting Trials & Memoryless Property',
          problem: 'An archer hits the bullseye independently with probability $0.2$ on each shot. Let $X$ be the number of shots up to and including the first bullseye. Find (a) $P(X = 4)$, (b) $P(X > 5)$, and (c) $P(X > 9 \\mid X > 4)$.',
          solution: `Here $X \\sim \\text{Geo}(0.2)$. (a) Three misses followed by a hit: $P(X = 4) = (0.8)^3(0.2) = 0.1024$. (b) Five consecutive misses: $P(X > 5) = (0.8)^5 = 0.32768$. (c) By the memoryless property, $P(X > 9 \\mid X > 4) = P(X > 5) = (0.8)^5 = 0.32768$ — the first 4 misses do not change the chance of 5 more misses.`
        }
      }
    ],
    pitfalls: [
      'Thinking $2X$ is Poisson when $X \\sim \\text{Po}(\\mu)$ — $2X$ only takes even values and has $\\text{Var}(2X) = 4\\mu \\neq \\mathbb{E}(2X) = 2\\mu$!',
      'Using $\\text{Geo}(p)$ starting at $0$ instead of $1$ — in 9649 notation, $\\text{Geo}(p)$ counts **trials including the first success** ($k \\ge 1$, mean $1/p$).'
    ]
  },
  {
    id: 'fm-9649-3-2-crv',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Stats 3.2',
    requirementSlot: 'Syllabus 9649 · Topic 3.2',
    code: '9649-3.2',
    title: 'Continuous RVs, PDF/CDF, Uniform & Exponential',
    subtitle: 'Piecewise PDFs, CDF $F(x)$, Median/Mode, $\\mathbb{E}[g(X)]$, Uniform & Poisson–Exponential Duality',
    difficulty: 'H2 FM Stats',
    readMinutes: 30,
    prerequisites: ['9758-5 Calculus', '9649-3.1 Poisson & Geometric'],
    eli5:
      'A **PDF** $f(x)$ is a smooth hill whose total area underneath equals $1$ — taller regions mean denser probability. The **CDF** $F(x)$ is the running total area accumulated from $-\\infty$ up to $x$ (so differentiating $F$ gives $f$ back!). The **Exponential** distribution is the continuous twin of Poisson: if buses arrive at a Poisson rate $\\lambda$, the **waiting time** until the next bus is Exponential with rate $\\lambda$!',
    summary:
      'Covers 9649 Topic 3.2: piecewise PDFs, CDF $F(x)$ and $F\'(x)=f(x)$, median & mode, $\\mathbb{E}[g(X)] = \\int g(x)f(x)dx$, Uniform $U(a, b)$, Exponential $\\text{Exp}(\\lambda)$, and the Poisson–Exponential link.',
    sections: [
      {
        heading: '1. Piecewise PDF, CDF, Median, Mode & $\\mathbb{E}[g(X)]$',
        body: `- **Valid PDF**: $f(x) \\ge 0$ everywhere and $\\int_{-\\infty}^\\infty f(x)\\,dx = 1$.
- **CDF**: $F(x) = P(X \\le x) = \\int_{-\\infty}^x f(t)\\,dt$, and $f(x) = F'(x)$. For piecewise PDFs, **carry forward** the accumulated probability from earlier pieces!
- **Median $m$**: solve $F(m) = 0.5$ (first locate which piece crosses $0.5$!). **Mode**: value of $x$ maximizing $f(x)$ (check endpoints and stationary points!).
- **Expectation & Variance**: $\\mathbb{E}[g(X)] = \\int_{-\\infty}^\\infty g(x)f(x)\\,dx$; $\\text{Var}(X) = \\mathbb{E}(X^2) - [\\mathbb{E}(X)]^2$.`,
        example: {
          title: 'Piecewise Triangular PDF: Carrying Forward the CDF & Finding $\\text{Var}(X)$',
          problem: 'A continuous RV $X$ has PDF $f(x) = kx$ on $[0, 1]$, $f(x) = k(2 - x)$ on $(1, 2]$, and $0$ otherwise. Find $k$, the piecewise CDF $F(x)$, the median, and $\\text{Var}(X)$.',
          solution: `Total area $= \\frac{1}{2}(2)(k) = 1 \\implies k = 1$. For $0 \\le x \\le 1$, $F(x) = \\int_0^x t\\,dt = \\frac{1}{2}x^2$. For $1 < x \\le 2$, carry forward $F(1) = \\frac{1}{2}$: $F(x) = \\frac{1}{2} + \\int_1^x (2 - t)\\,dt = 2x - \\frac{1}{2}x^2 - 1$ (with $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 2$). By symmetry, median $= \\mathbb{E}(X) = 1$. Finally, $\\mathbb{E}(X^2) = \\int_0^1 x^3 dx + \\int_1^2 x^2(2 - x)dx = \\frac{7}{6}$, so $\\text{Var}(X) = \\frac{7}{6} - 1^2 = \\frac{1}{6}$.`
        }
      },
      {
        heading: '2. Uniform, Exponential & The Poisson–Exponential Link',
        body: `- **Uniform $X \\sim U(a, b)$**: $f(x) = \\frac{1}{b-a}$ on $[a, b]$; $\\mathbb{E}(X) = \\frac{a+b}{2}$, $\\text{Var}(X) = \\frac{(b-a)^2}{12}$.
- **Exponential $T \\sim \\text{Exp}(\\lambda)$**: $f(t) = \\lambda e^{-\\lambda t}$ ($t \\ge 0$), $F(t) = 1 - e^{-\\lambda t}$, $P(T > t) = e^{-\\lambda t}$, $\\mathbb{E}(T) = \\frac{1}{\\lambda}$, $\\text{Var}(T) = \\frac{1}{\\lambda^2}$.
- **Poisson–Exponential Duality**: If events occur as a Poisson process at rate $\\lambda$, then waiting time $T > t \\iff$ zero events occur in $[0, t]$, so $P(T > t) = P(\\text{Po}(\\lambda t) = 0) = e^{-\\lambda t} \\implies T \\sim \\text{Exp}(\\lambda)$! Also memoryless: $P(T > s + t \\mid T > s) = P(T > t)$.`,
        example: {
          title: 'Memorylessness & Competing Exponential Waiting Times',
          problem: 'Buses on a route arrive as a Poisson process at rate $0.2\\text{ min}^{-1}$. (a) Given you have waited $10\\text{ min}$, find the probability your total wait exceeds $15\\text{ min}$. (b) If 3 independent bus routes each have rate $0.2\\text{ min}^{-1}$, find the probability no bus arrives in the next $5\\text{ min}$.',
          solution: `Waiting time $T \\sim \\text{Exp}(0.2)$. (a) By memorylessness, $P(T > 15 \\mid T > 10) = P(T > 5) = e^{-0.2(5)} = e^{-1} \\approx 0.368$. (b) Let $M = \\min(T_1, T_2, T_3)$. Then $P(M > 5) = P(T_1 > 5)P(T_2 > 5)P(T_3 > 5) = (e^{-1})^3 = e^{-3} \\approx 0.0498$ (equivalently $M \\sim \\text{Exp}(0.6)$!).`
        }
      }
    ],
    pitfalls: [
      'Forgetting to add the cumulative area from previous intervals when integrating the second piece of a piecewise PDF to form $F(x)$!',
      'Confusing the **mode** (maximum of $f(x)$) with the **median** ($F(m) = 0.5$) or **mean** ($\\int x f(x)dx$) on skewed PDFs.'
    ]
  },
  {
    id: 'fm-9649-3-3-tests-ci',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Stats 3.3',
    requirementSlot: 'Syllabus 9649 · Topic 3.3',
    code: '9649-3.3',
    title: 'Hypothesis Testing ($t$, $\\chi^2$) & Confidence Intervals',
    subtitle: '1-Sample & Paired $t$-Tests, 2-Sample $z$-Test, $\\chi^2$ Goodness-of-Fit & Independence, CIs for $\\mu$ & $p$',
    difficulty: 'H2 FM Stats',
    readMinutes: 35,
    prerequisites: ['9758-6.5 Hypothesis Testing'],
    eli5:
      'When your sample is small ($n < 30$) and you don’t know the true population spread $\\sigma$, estimating $\\sigma$ with $s$ adds extra wiggle room — so the Normal bell curve stretches into a thicker-tailed **$t$-distribution**. **$\\chi^2$ tests** check whether observed category counts match what a theory predicted (goodness-of-fit) or whether two traits in a table are linked (independence). And a **95% Confidence Interval** is a fishing net: if you repeat the sampling process 100 times, about 95 of those nets will trap the true unknown $\\mu$!',
    summary:
      'Covers 9649 Topic 3.3: 1-sample & paired $t$-tests, 2-sample $z$-tests, $\\chi^2$ goodness-of-fit & contingency-table independence (no Yates\' correction), CI–hypothesis test duality, and CIs for $\\mu$ and proportion $p$.',
    sections: [
      {
        heading: '1. Small-Sample $t$-Test, Paired $t$-Test & 2-Sample $z$-Test',
        body: `- **1-Sample $t$-test** (small $n$, Normal pop, unknown $\\sigma^2$): $T = \\frac{\\bar{X} - \\mu_0}{S/\\sqrt{n}} \\sim t_{n-1}$.
- **Paired $t$-test** (matched pairs, e.g., before/after on same subjects): form $D_i = X_i - Y_i$, assume $D \\sim N(\\mu_D, \\sigma_D^2)$, test $H_0: \\mu_D = d_0$ using $T = \\frac{\\bar{D} - d_0}{S_D/\\sqrt{n}} \\sim t_{n-1}$.
- **2-Sample $z$-test** (independent samples, known variances or both large $n_1, n_2$):
$$Z = \\frac{(\\bar{X}_1 - \\bar{X}_2) - (\\mu_1 - \\mu_2)}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}} \\sim N(0, 1)$$`,
        example: {
          title: 'Paired $t$-Test for Before-and-After Sprint Times',
          problem: 'Six athletes record sprint reductions $d_i = \\text{before} - \\text{after}$ (s): $0.4, 0.2, 0.5, -0.1, 0.3, 0.5$. Assuming $D \\sim N(\\mu_D, \\sigma_D^2)$, test at the $5\\%$ level whether training reduces sprint time.',
          solution: `Here $n = 6$, $\\bar{d} = 0.3$, and $s_D^2 = \\frac{1}{5}(0.80 - 1.8^2/6) = 0.052$. Test $H_0: \\mu_D = 0$ vs $H_1: \\mu_D > 0$ (1-tail, $\\nu = 5$): $t_{\\text{obs}} = \\frac{0.3}{\\sqrt{0.052/6}} \\approx 3.223$. Since $t_{\\text{obs}} = 3.223 > t_{5, 0.05} = 2.015$ ($p \\approx 0.0117 < 0.05$), reject $H_0$: sufficient evidence at the $5\\%$ level that training reduces sprint time.`
        }
      },
      {
        heading: '2. $\\chi^2$ Goodness-of-Fit & Independence Tests',
        body: `Test statistic: $\\chi^2_{\\text{calc}} = \\sum \\frac{(O_i - E_i)^2}{E_i}$ (upper-tail test ONLY! Reject $H_0$ if $\\chi^2_{\\text{calc}} \\ge \\chi^2_{\\nu, \\alpha}$).
- **Rule of 5**: if any expected frequency $E_i < 5$, **merge adjacent classes** BEFORE computing $\\chi^2$ and count $k$ AFTER merging!
- **Goodness-of-fit**: $\\nu = k - 1 - m$, where $m$ is the number of parameters estimated from the sample (e.g., $m = 1$ if $\\hat{\\mu} = \\bar{x}$ was estimated for a Poisson fit!).
- **Contingency table** ($r \\times c$): $E_{ij} = \\frac{R_i C_j}{N}$, $\\nu = (r - 1)(c - 1)$ (Yates' correction excluded!).`,
        example: {
          title: '$\\chi^2$ Poisson Goodness-of-Fit with Cell Merging & Estimated Parameter',
          problem: 'Call counts $0, 1, 2, 3, \\ge 4$ in $100$ intervals have observed frequencies $38, 36, 18, 6, 2$ and sample mean $\\hat{\\mu} = 1.0$. Test at the $5\\%$ level whether the data follow a Poisson distribution.',
          solution: `Expected frequencies $E_k = 100e^{-1}/k!$: $36.79, 36.79, 18.39, 6.13, 1.90$. Since $E_{\\ge 4} = 1.90 < 5$, merge $k = 3$ and $k \\ge 4$ into one class ($O = 8, E = 8.03$), leaving $k = 4$ classes. Because $m = 1$ parameter ($\\mu$) was estimated, $\\nu = 4 - 1 - 1 = 2$. Then $\\chi^2_{\\text{calc}} = \\frac{(38-36.79)^2}{36.79} + \\frac{(36-36.79)^2}{36.79} + \\frac{(18-18.39)^2}{18.39} + \\frac{(8-8.03)^2}{8.03} \\approx 0.065 < \\chi^2_{2, 0.05} = 5.991$. Do not reject $H_0$; Poisson fits well.`
        }
      },
      {
        heading: '3. Confidence Intervals for $\\mu$ and $p$ & Duality with Tests',
        body: `- **CI for $\\mu$**: $\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ (known $\\sigma$ or large $n$ using $s$), OR $\\bar{x} \\pm t_{n-1, \\alpha/2}\\frac{s}{\\sqrt{n}}$ (small $n$, Normal pop, unknown $\\sigma$).
- **Large-sample CI for proportion $p$**: $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$ (valid when $n\\hat{p} > 5$ and $n(1-\\hat{p}) > 5$).
- **Duality**: A $(1 - \\alpha)$ 2-sided CI rejects $H_0: \\mu = \\mu_0$ at significance level $\\alpha$ (2-tail) **if and only if** $\\mu_0$ lies OUTSIDE the interval!`,
        example: {
          title: 'Proportion Confidence Interval & Duality with a 2-Tail Test',
          problem: 'In a random poll of $n = 400$ voters, $228$ support Proposal A. Construct a $95\\%$ CI for the true proportion $p$, and use CI–test duality to test $H_0: p = 0.50$ vs $H_1: p \\neq 0.50$ at the $5\\%$ level.',
          solution: `$\\hat{p} = \\frac{228}{400} = 0.57$ (valid since $n\\hat{p} = 228 > 5$ and $n(1-\\hat{p}) = 172 > 5$). Standard error $= \\sqrt{\\frac{0.57 \\times 0.43}{400}} \\approx 0.02475$, giving $95\\%$ CI: $0.57 \\pm 1.9600(0.02475) = [0.521,\\; 0.619]$. Because $p_0 = 0.50$ lies OUTSIDE $[0.521, 0.619]$, reject $H_0$ at the $5\\%$ (2-tail) significance level.`
        }
      }
    ],
    pitfalls: [
      'Forgetting to merge cells with $E_i < 5$ in a $\\chi^2$ test, or forgetting to subtract $m$ estimated parameters from the degrees of freedom $\\nu = k - 1 - m$!',
      'Interpreting a 95% CI $[a, b]$ as "there is a 95% probability that $\\mu$ lies in $[a, b]$" — $\\mu$ is a fixed constant! Say: "95% of intervals constructed this way will contain the true population mean $\\mu$."'
    ]
  },
  {
    id: 'fm-9649-3-4-nonparam',
    pillar: 'h2fm',
    pillarLabel: 'H2 Further Math (9649) · Stats 3.4',
    requirementSlot: 'Syllabus 9649 · Topic 3.4',
    code: '9649-3.4',
    title: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank',
    subtitle: 'Testing Population Median (Sign Test), Paired Differences (Wilcoxon), & Parametric vs Non-Parametric Trade-offs',
    difficulty: 'H2 FM Stats',
    readMinutes: 25,
    prerequisites: ['9758-6.2 Binomial', '9649-3.3 t-Tests'],
    eli5:
      'What if your data is small AND super lopsided (like incomes with one billionaire outlier), so the bell curve is completely wrong? **Non-parametric tests** throw away the bell-curve assumption! The **Sign Test** only asks "is each value above ($+$) or below ($-$) the claimed median?" — just like counting coin flips! The **Wilcoxon Signed-Rank Test** is smarter: it ranks *how far* each difference is from $0$ (1st, 2nd, 3rd…) while still ignoring wild outliers!',
    summary:
      'Covers 9649 Topic 3.4: Sign Test for a population median, Wilcoxon Matched-Pair Signed-Rank Test for identical paired populations (excluding tied ranks), and advantages/disadvantages of non-parametric tests.',
    sections: [
      {
        heading: '1. Sign Test for a Population Median $m$',
        body: `- **Hypotheses**: $H_0: m = m_0$ vs $H_1: m > m_0$ (or $< m_0$ or $\\neq m_0$).
- **Procedure**: Compute signs of $x_i - m_0$. **Discard any exact zeros** ($x_i = m_0$) and reduce effective sample size to $n$. Let $S$ = number of $+$ signs (or $-$ signs). Under $H_0$, $S \\sim B(n, 0.5)$!
- Compute exact Binomial $p$-value (double for 2-tail test) and compare with $\\alpha$. Requires **NO normality and NO symmetry**!`,
        example: {
          title: 'Sign Test with Exact Zero Differences Discarded',
          problem: 'Ten clinic waiting times (min) are $12, 18, 15, 22, 19, 15, 25, 17, 21, 28$. Test at the $5\\%$ level whether the population median exceeds $15\\text{ min}$.',
          solution: `$H_0: m = 15$ vs $H_1: m > 15$ (1-tail). Signs of $x_i - 15$ are $-, +, 0, +, +, 0, +, +, +, +$. Discarding the two zeros reduces the sample to $n = 8$ with $S = 7$ positive signs. Under $H_0$, $S \\sim B(8, 0.5)$, so $p\\text{-value} = P(S \\ge 7) = \\frac{\\binom{8}{7} + \\binom{8}{8}}{2^8} = \\frac{9}{256} \\approx 0.0352 \\le 0.05$. Reject $H_0$: sufficient evidence at the $5\\%$ level that the median exceeds $15\\text{ min}$.`
        }
      },
      {
        heading: '2. Wilcoxon Matched-Pair Signed-Rank Test',
        body: `- **Use case**: Paired data $(x_i, y_i)$ testing $H_0$: the two sampled populations have identical probability distributions (median difference $m_D = 0$). **Requires symmetric distribution of differences $d_i = x_i - y_i$!**
- **Procedure**:
  1. Compute $d_i = x_i - y_i$, discard any $d_i = 0$ (reducing sample size to $n$).
  2. Rank $|d_i|$ from $1$ (smallest) to $n$ (largest). (Tied ranks are excluded in 9649.)
  3. Sum ranks of positive differences ($P$) and negative differences ($Q$); check $P + Q = \\frac{n(n+1)}{2}$.
  4. Test statistic $T = \\min(P, Q)$ (2-tail) or $P$ / $Q$ according to $H_1$; reject $H_0$ if $T \\le T_{\\text{crit}}$ from MF27 table (or use Normal approximation $\\mu_T = \\frac{n(n+1)}{4}, \\sigma_T^2 = \\frac{n(n+1)(2n+1)}{24}$ with continuity correction for large $n$).`,
        example: {
          title: '2-Tail Wilcoxon Signed-Rank Test (Distinct Non-Zero Ranks)',
          problem: 'Eight matched pairs give differences $d_i = x_i - y_i$: $+4.2, -1.5, +6.8, 0, +2.3, -0.7, +5.1, +8.4$. Assuming a symmetric difference distribution, perform a 2-tail Wilcoxon Signed-Rank Test at the $5\\%$ level.',
          solution: `Discard $d_4 = 0 \\implies n = 7$. Ranking $|d_i|$ from smallest to largest (no ties): $|-0.7|\\to 1(-), |-1.5|\\to 2(-), |2.3|\\to 3(+), |4.2|\\to 4(+), |5.1|\\to 5(+), |6.8|\\to 6(+), |8.4|\\to 7(+)$. Thus $P = 25, Q = 3$ (check $25 + 3 = 28 = \\frac{7\\times 8}{2}$) and $T = \\min(P, Q) = 3$. Since $T = 3 > T_{\\text{crit}} = 2$ (MF27, $n = 7$, 2-tail $5\\%$), do not reject $H_0$.`
        }
      },
      {
        heading: '3. Advantages & Disadvantages of Non-Parametric Tests',
        body: `- **Advantages**: Valid without assuming Normality (robust to skewed distributions and outliers); simple to compute; applicable to ordinal/ranked data.
- **Disadvantages**: **Less powerful** (higher chance of failing to reject a false $H_0$) than a parametric $t$-test when the data truly ARE Normal, because converting raw values to signs/ranks discards exact magnitude information.`,
        example: {
          title: 'Selecting the Most Powerful Valid Test Across Three Small Samples',
          problem: 'For three small samples ($n = 9$), choose and justify the best test: (A) Normal paired differences; (B) symmetric paired differences with extreme outliers; (C) strongly right-skewed single sample testing the median.',
          solution: `(A) **Paired $t$-test**: uses exact magnitudes and achieves maximum statistical power when Normality holds. (B) **Wilcoxon Signed-Rank Test**: valid under symmetry without Normality, resists outliers, and retains more power than the Sign Test via ranks. (C) **Sign Test**: the only valid choice when both Normality and symmetry fail, trading off lower power for minimal assumptions.`
        }
      }
    ],
    pitfalls: [
      'Forgetting to **discard zero differences** ($d_i = 0$) and reduce $n$ before running either the Sign Test or Wilcoxon Signed-Rank Test!',
      'Using Wilcoxon Signed-Rank when the difference distribution is clearly **skewed** — Wilcoxon requires symmetry, whereas Sign Test does not.'
    ]
  }
];

export const H3_MATH_MODULES = [
  {
    id: 'h3-9820-logic-proof',
    pillar: 'h3math',
    pillarLabel: 'H3 Math (9820) · Proof & Abstraction',
    requirementSlot: 'Syllabus 9820 · Topics 1 & 2',
    code: '9820-1',
    title: 'Mathematical Statements, Proof & Reasoning Principles',
    subtitle: 'Necessary/Sufficient, Quantifiers, Contradiction, Existence/Uniqueness, Induction, Pigeonhole & Symmetry',
    difficulty: 'H3 Olympiad/Proof',
    readMinutes: 40,
    prerequisites: ['H2 Math 9758'],
    eli5:
      'In H2 Math you are handed a recipe and asked to cook. In **H3 Math**, you are the chef inventing the recipe AND proving why it works for EVERY possible kitchen in the universe! **Pigeonhole** is just saying if 11 pigeons sleep in 10 holes, some hole has at least 2 pigeons — yet that tiny idea proves astonishing theorems in geometry and number theory!',
    summary:
      'Covers 9820 Topics 1 & 2: precision with quantifiers & necessary/sufficient conditions, all formal proof techniques, Pigeonhole Principle, Symmetry Principle, and combinatorial proof arguments.',
    sections: [
      {
        heading: '1. Logical Precision: Necessary vs Sufficient & Quantifiers',
        body: `- "$P$ is **sufficient** for $Q$" means $P \\implies Q$. "$P$ is **necessary** for $Q$" means $Q \\implies P$. "$P$ iff $Q$" requires proving BOTH directions!
- **Existence vs Uniqueness**: prove existence by construction, IVT, or Pigeonhole; prove uniqueness by assuming two objects $x_1, x_2$ satisfy the property and deducing $x_1 = x_2$.`,
        example: {
          title: 'Existence, Uniqueness & Necessary vs Sufficient Conditions',
          problem: '(a) Prove that $x^5 + x^3 + 2x - 1 = 0$ has a unique real root. (b) Explain why "$f\'(x) > 0$ for all $x$" is sufficient but NOT necessary for $f$ to be strictly increasing on $\\mathbb{R}$.',
          solution: `(a) Let $f(x) = x^5 + x^3 + 2x - 1$. **Existence**: $f$ is continuous with $f(0) = -1 < 0$ and $f(1) = 3 > 0$, so by IVT there exists $c \\in (0, 1)$ with $f(c) = 0$. **Uniqueness**: $f\'(x) = 5x^4 + 3x^2 + 2 \\ge 2 > 0$ everywhere, so $f$ is strictly increasing; if $x_1 < x_2$ both satisfied $f(x_1) = f(x_2) = 0$, this contradicts $f(x_1) < f(x_2)$. (b) Counterexample to necessity: $g(x) = x^3$ is strictly increasing on $\\mathbb{R}$, yet $g\'(0) = 0$.`
        }
      },
      {
        heading: '2. Pigeonhole Principle & Extremal / Symmetry Arguments',
        body: `- **Generalized Pigeonhole**: If $N$ objects are placed into $k$ boxes, some box contains at least $\\lceil N / k \\rceil$ objects. The creativity lies in *choosing the right boxes* (e.g., remainders mod $n$, sub-squares in geometry, or sums of subsets!).
- **Symmetry Principle**: Exploit invariance under variable swaps ($x \\leftrightarrow y$ or $t \\leftrightarrow a + b - t$ in King's integral property $\\int_a^b f(x)dx = \\int_a^b f(a+b-x)dx$) to collapse hard problems instantly.`,
        example: {
          title: 'Pigeonhole Divisibility in $\\{1, 2, \\dots, 2n\\}$',
          problem: 'Prove that among any $n + 1$ integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two distinct integers such that one divides the other.',
          solution: `Write every integer $m \\in \\{1, \\dots, 2n\\}$ uniquely as $m = 2^k d$, where $d \\in \\{1, 3, 5, \\dots, 2n - 1\\}$ is odd. There are only $n$ possible odd parts $d$ (our $n$ boxes). By the Pigeonhole Principle, among $n + 1$ chosen integers, two must share the same odd part $d$: $a = 2^r d$ and $b = 2^s d$ with $r < s$. Then $b = 2^{s-r}a$, so $a \\mid b$.`
        }
      },
      {
        heading: '3. Combinatorial Proofs (Double Counting) & Creative Induction',
        body: `Prove identities like $\\sum_{k=0}^n \\binom{n}{k}^2 = \\binom{2n}{n}$ by counting the same set in two different ways! In H3 Induction, watch for **Strong Induction**, **Backward Induction** (Cauchy’s AM-GM proof!), and **strengthening the inductive hypothesis** when the original claim is too weak to push from $k$ to $k+1$.`,
        example: {
          title: 'Strengthening the Inductive Hypothesis to Bound $\\sum \\frac{1}{r^2}$',
          problem: 'Prove that $\\sum_{r=1}^n \\frac{1}{r^2} < 2$ for every positive integer $n$.',
          solution: `Direct induction on $< 2$ fails because $2 + \\frac{1}{(k+1)^2} > 2$. Instead, prove the **stronger** claim $P(n): \\sum_{r=1}^n \\frac{1}{r^2} \\le 2 - \\frac{1}{n}$. Base $n = 1$: $1 \\le 2 - 1$ holds. Assuming $P(k)$: $\\sum_{r=1}^{k+1} \\frac{1}{r^2} \\le 2 - \\frac{1}{k} + \\frac{1}{(k+1)^2} < 2 - \\frac{1}{k} + \\frac{1}{k(k+1)} = 2 - \\frac{1}{k+1}$, proving $P(k+1)$. Hence $\\sum_{r=1}^n \\frac{1}{r^2} \\le 2 - \\frac{1}{n} < 2$ for all $n \\ge 1$.`
        }
      }
    ],
    pitfalls: [
      'Proving only one direction of an "if and only if" statement, or using a single example as a proof (examples only disprove universal statements!).',
      'Applying weak induction when $P(k+1)$ actually depends on $P(k-1)$ or all earlier cases.'
    ]
  },
  {
    id: 'h3-9820-heuristics-nt',
    pillar: 'h3math',
    pillarLabel: 'H3 Math (9820) · Heuristics & Number Theory',
    requirementSlot: 'Syllabus 9820 · Topics 3 & 4 (Number Theory & Limits)',
    code: '9820-2',
    title: 'Problem-Solving Heuristics, Modular Arithmetic & Limits',
    subtitle: 'Working Backwards, Invariants, Congruence mod $n$, Diophantine Arguments & Growth-Rate Limits',
    difficulty: 'H3 Olympiad/Proof',
    readMinutes: 40,
    prerequisites: ['H2 Math 9758'],
    eli5:
      '**Modular arithmetic** is just clock arithmetic: on a 12-hour clock, $10 + 5 = 3$. By checking a tricky integer equation on a small "clock" (like mod 3, mod 4, or mod 8), you can instantly prove an equation has **no integer solutions at all** — because squares on a 4-hour clock can ONLY land on $0$ or $1$, never $2$ or $3$!',
    summary:
      'Covers 9820 Topic 3 (Heuristics) and Topic 4 (Congruence, Modular Arithmetic & Limits): parity/mod invariants, Fermat-style patterns, solving simpler cases, and comparing polynomial/exponential/logarithmic growth.',
    sections: [
      {
        heading: '1. H3 Problem-Solving Heuristics',
        body: `When facing a completely unfamiliar problem:
1. **Solve small cases ($n=1,2,3,4$)** to uncover hidden patterns and formulate a conjecture.
2. **Work backwards** from the target inequality/equation (then write the final proof *forwards*!).
3. **Find an invariant / monovariant** (parity, sum mod $m$, or strictly decreasing positive integer — Infinite Descent!).`,
        example: {
          title: 'Parity Invariant on the Board $\\{1, 2, \\dots, 2027\\}$',
          problem: 'The integers $1, 2, \\dots, 2027$ are written on a board. In each move, erase any two numbers $a, b$ and write $|a - b|$. Prove that the final number left on the board must be even.',
          solution: `Track the parity of the sum $S$ of all numbers on the board. Replacing $a, b$ by $|a - b|$ changes $S$ by $|a - b| - (a + b) = -2\\min(a, b)$, which is ALWAYS even — so $S \\pmod 2$ is an invariant! Initially, $S_0 = \\frac{2027 \\times 2028}{2} = 2027 \\times 1014$ is even. After $2026$ moves, the single remaining number equals $S \\equiv S_0 \\equiv 0 \\pmod 2$, so it must be even.`
        }
      },
      {
        heading: '2. Congruence & Modular Arithmetic',
        body: `$a \\equiv b \\pmod m \\iff m \\mid (a - b)$. Preserves $+, -, \\times$, and integer powers!
- **Key Quadratic Residues**: $n^2 \\equiv 0, 1 \\pmod 3$; $n^2 \\equiv 0, 1 \\pmod 4$; $n^2 \\equiv 0, 1, 4 \\pmod 8$. Instantly kills Diophantine equations like $x^2 + y^2 = 4k + 3$!
- **Cancellation Caution**: $ca \\equiv cb \\pmod m \\implies a \\equiv b \\pmod{m / \\gcd(c, m)}$ (you can cancel $c$ freely ONLY when $\\gcd(c, m) = 1$!).`,
        example: {
          title: 'Killing a Diophantine Equation Modulo 3',
          problem: 'Prove that the equation $x^2 - 3y^2 = 2027$ has no integer solutions $(x, y)$.',
          solution: `Assume for contradiction that integers $x, y$ satisfy $x^2 - 3y^2 = 2027$. Reducing modulo $3$ gives $x^2 \\equiv 2027 \\equiv 2 + 0 + 2 + 7 = 11 \\equiv 2 \\pmod 3$. However, checking all residues $x \\equiv 0, 1, 2 \\pmod 3$ yields $x^2 \\equiv 0, 1, 1 \\pmod 3$ — never $2 \\pmod 3$! Contradiction, so no integer solutions exist.`
        }
      },
      {
        heading: '3. Limits & Growth-Rate Hierarchy',
        body: `For any $\\alpha > 0, \\beta > 0, c > 1$:
$$\\lim_{x\\to\\infty} \\frac{(\\ln x)^\\alpha}{x^\\beta} = 0, \\qquad \\lim_{x\\to\\infty} \\frac{x^\\beta}{c^x} = 0$$
Logarithms grow slower than every positive power, which grow slower than every exponential ($c > 1$), which grow slower than $n!$ and $n^n$.`,
        example: {
          title: 'Evaluating Limits via the Growth-Rate Hierarchy',
          problem: 'Evaluate (a) $\\lim_{n\\to\\infty} \\frac{n^{10} + 3^n(\\ln n)^5}{4^n + n!}$ and (b) $\\lim_{x\\to 0^+} x^x$.',
          solution: `(a) Divide numerator and denominator by $n!$: $\\frac{n^{10}/n! + 3^n(\\ln n)^5/n!}{4^n/n! + 1}$. Since $n!$ grows faster than any power or exponential and $(\\ln n)^5 < (4/3)^n$ for large $n$, we have $n^{10}/n! \\to 0$, $3^n(\\ln n)^5/n! < 4^n/n! \\to 0$, so the limit is $\\frac{0 + 0}{0 + 1} = 0$. (b) Write $x^x = e^{x\\ln x}$ and let $t = 1/x \\to \\infty$: $x\\ln x = -\\frac{\\ln t}{t} \\to 0$ by the log-vs-power hierarchy, hence $\\lim_{x\\to 0^+} x^x = e^0 = 1$.`
        }
      }
    ],
    pitfalls: [
      'Dividing both sides of a congruence $2x \\equiv 4 \\pmod 6$ by $2$ to get $x \\equiv 2 \\pmod 6$ — WRONG! It becomes $x \\equiv 2 \\pmod 3$ (missing $x \\equiv 5 \\pmod 6$).',
      'Presenting a "working backwards" scratchpad as a forward proof without verifying every implication is reversible.'
    ]
  },
  {
    id: 'h3-9820-ineq-calc',
    pillar: 'h3math',
    pillarLabel: 'H3 Math (9820) · Analysis & Inequalities',
    requirementSlot: 'Syllabus 9820 · Topic 4 (Inequalities, Series & Calculus)',
    code: '9820-3',
    title: 'Inequalities, Method of Differences, Reduction & Improper Integrals',
    subtitle: 'AM-GM, Cauchy-Schwarz, Triangle Inequality, Telescoping Sums, Reduction Formulae & Improper Integrals',
    difficulty: 'H3 Olympiad/Proof',
    readMinutes: 45,
    prerequisites: ['9758-5 Calculus'],
    eli5:
      'Inequalities like **AM-GM** and **Cauchy-Schwarz** are master keys that unlock optimization and bounds without ever taking a derivative! **Method of Differences** is like dominoes knocking each other out so only the first and last pieces survive, and a **Reduction Formula** peels down an ugly power integral like $\\int \\sin^{10} x\\,dx$ two steps at a time until it becomes trivial!',
    summary:
      'Covers 9820 Topic 4 Analysis & Calculus: AM-GM, Cauchy-Schwarz (and Engel/Titu form), Triangle Inequality, telescoping series, integration reduction formulae, and improper integrals.',
    sections: [
      {
        heading: '1. AM-GM, Cauchy-Schwarz & Triangle Inequalities',
        body: `- **AM-GM** ($x_i > 0$): $\\frac{x_1 + \\dots + x_n}{n} \\ge (x_1\\cdots x_n)^{1/n}$, equality iff $x_1 = \\dots = x_n$. Creative trick: split terms (e.g., $x^2 + \\frac{1}{2x} + \\frac{1}{2x}$) so variables cancel!
- **Cauchy-Schwarz**: $\\left(\\sum a_i^2\\right)\\left(\\sum b_i^2\\right) \\ge \\left(\\sum a_i b_i\\right)^2$, equality iff $\\mathbf{a} \\parallel \\mathbf{b}$. Engel/Titu form: $\\sum \\frac{u_i^2}{v_i} \\ge \\frac{(\\sum u_i)^2}{\\sum v_i}$ ($v_i > 0$).
- **Triangle Inequality**: $|a + b| \\le |a| + |b|$ and reverse $||a| - |b|| \\le |a - b|$ (works for $\\mathbb{R}, \\mathbb{C}, \\mathbb{R}^n$!).`,
        example: {
          title: 'Proving Nesbitt’s Inequality via Cauchy-Schwarz (Engel Form)',
          problem: 'For positive real numbers $a, b, c$, prove that $\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b} \\ge \\frac{3}{2}$, and state when equality holds.',
          solution: `Rewrite the LHS as $\\frac{a^2}{a(b+c)} + \\frac{b^2}{b(c+a)} + \\frac{c^2}{c(a+b)}$. By the Engel/Titu form of Cauchy-Schwarz: $\\text{LHS} \\ge \\frac{(a + b + c)^2}{2(ab + bc + ca)}$. Since $(a-b)^2 + (b-c)^2 + (c-a)^2 \\ge 0 \\iff a^2 + b^2 + c^2 \\ge ab + bc + ca \\iff (a + b + c)^2 \\ge 3(ab + bc + ca)$, we get $\\text{LHS} \\ge \\frac{3}{2}$, with equality iff $a = b = c$.`
        }
      },
      {
        heading: '2. Summation by Method of Differences',
        body: `Express $u_r = f(r) - f(r+1)$ (or $f(r) - f(r+2)$) so $\\sum_{r=1}^n u_r$ telescopes cleanly! Combine with partial fractions, trig product-to-sum, or factorial identities $r\\cdot r! = (r+1)! - r!$. Always check convergence as $n \\to \\infty$ via limits.`,
        example: {
          title: 'Factorial Telescoping Series & Infinite Limit',
          problem: 'Find $\\sum_{r=1}^n \\frac{r}{(r + 1)!}$ in closed form, and hence evaluate $\\sum_{r=1}^\\infty \\frac{r}{(r + 1)!}$.',
          solution: `Split the numerator as $r = (r + 1) - 1$: $\\frac{r}{(r + 1)!} = \\frac{1}{r!} - \\frac{1}{(r + 1)!}$. Summing from $r = 1$ to $n$, all intermediate terms cancel: $\\sum_{r=1}^n \\left(\\frac{1}{r!} - \\frac{1}{(r + 1)!}\\right) = \\frac{1}{1!} - \\frac{1}{(n + 1)!} = 1 - \\frac{1}{(n + 1)!}$. As $n \\to \\infty$, $\\frac{1}{(n + 1)!} \\to 0$, so the infinite sum equals $1$.`
        }
      },
      {
        heading: '3. Reduction Formulae & Improper Integrals',
        body: `Derive recurrence relations $I_n = \\alpha_n I_{n-1} + \\beta_n$ (or $I_{n-2}$) using Integration by Parts or trig identities (e.g., $\\int_0^{\\pi/2} \\sin^n x\\,dx$, $\\int x^n e^{-x}dx$). Evaluate improper integrals $\\int_a^\\infty f(x)dx$ and unbounded integrands rigorously as explicit limits.`,
        example: {
          title: 'Gamma-Function Reduction Formula & Rigorous Improper Limit',
          problem: 'For integer $n \\ge 0$, let $I_n = \\int_0^\\infty x^n e^{-x}\\,dx$. Prove rigorously that $I_n = n I_{n-1}$ for $n \\ge 1$, and deduce $I_n = n!$.',
          solution: `For $n \\ge 1$, integrate by parts on $[0, R]$ with $u = x^n, dv = e^{-x}dx$: $\\int_0^R x^n e^{-x}\\,dx = \\left[-x^n e^{-x}\\right]_0^R + n\\int_0^R x^{n-1}e^{-x}\\,dx = -\\frac{R^n}{e^R} + n\\int_0^R x^{n-1}e^{-x}\\,dx$. Taking $R \\to \\infty$, $\\lim_{R\\to\\infty} \\frac{R^n}{e^R} = 0$, giving $I_n = n I_{n-1}$. Since $I_0 = \\lim_{R\\to\\infty}(1 - e^{-R}) = 1$, induction yields $I_n = n!$.`
        }
      }
    ],
    pitfalls: [
      'Applying AM-GM to variables that can be negative or zero without checking positivity, or forgetting to state & verify the **equality condition** when finding a minimum/maximum!',
      'Using improper integral bounds without writing $\\lim_{R\\to\\infty}$ explicitly (H3 deducts rigor marks for plugging in $\\infty$ as a number).'
    ]
  },
  {
    id: 'h3-9820-comb-invest',
    pillar: 'h3math',
    pillarLabel: 'H3 Math (9820) · Combinatorics & Investigation',
    requirementSlot: 'Syllabus 9820 · Topics 4 (Counting) & 5 (Investigation)',
    code: '9820-4',
    title: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts',
    subtitle: 'Bijections, Stars & Bars, Derangements & PIE, Conjecturing, Generalising & Reading Unfamiliar Texts',
    difficulty: 'H3 Olympiad/Proof',
    readMinutes: 40,
    prerequisites: ['9758-6.1 P&C'],
    eli5:
      'To count a messy set, the **Bijection Principle** translates every weird object into a super simple object you already know how to count (like arranging stars and dividers!). And **Question 6 of H3 Math** hands you a brand-new mini math paper you have NEVER seen before — testing whether you can read new definitions cold, test tiny examples, spot a pattern, and prove a new theorem on the spot!',
    summary:
      'Covers 9820 Topic 4 (Bijection & Inclusion-Exclusion) and Topic 5 (Mathematical Investigation, Critiquing Solutions & Reading Unfamiliar Mathematical Texts).',
    sections: [
      {
        heading: '1. Bijection Principle & Indistinguishable Objects (Stars & Bars)',
        body: `If there is a bijection between finite sets $A$ and $B$, then $|A| = |B|$.
- Number of non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$ (distributing $n$ indistinguishable balls into $k$ distinguishable boxes): $\\binom{n + k - 1}{k - 1}$.
- Positive integer solutions ($x_i \\ge 1$): $\\binom{n - 1}{k - 1}$. Handle lower bounds $x_i \\ge a_i$ by shifting $y_i = x_i - a_i$; handle upper bounds $x_i \\le b_i$ by combining with Inclusion-Exclusion!`,
        example: {
          title: 'Stars & Bars with Both Lower and Upper Bounds',
          problem: 'Find the number of integer solutions to $x_1 + x_2 + x_3 = 15$ satisfying $x_1 \\ge 2$, $x_2 \\ge 1$, and $0 \\le x_3 \\le 4$.',
          solution: `Shift lower bounds via $y_1 = x_1 - 2 \\ge 0$, $y_2 = x_2 - 1 \\ge 0$, $y_3 = x_3 \\ge 0$, giving $y_1 + y_2 + y_3 = 12$ with $y_3 \\le 4$. Total non-negative solutions $= \\binom{12 + 3 - 1}{2} = \\binom{14}{2} = 91$. Violating solutions ($y_3 \\ge 5$): set $z_3 = y_3 - 5 \\ge 0$ to solve $y_1 + y_2 + z_3 = 7$, giving $\\binom{7 + 3 - 1}{2} = \\binom{9}{2} = 36$. Valid solutions $= 91 - 36 = 55$.`
        }
      },
      {
        heading: '2. Principle of Inclusion-Exclusion (PIE) & Derangements',
        body: `$$\\left|\\bigcup_{i=1}^n A_i\\right| = \\sum |A_i| - \\sum_{i<j}|A_i\\cap A_j| + \\sum_{i<j<k}|A_i\\cap A_j\\cap A_k| - \\dots + (-1)^{n-1}\\left|\\bigcap_{i=1}^n A_i\\right|$$
Classic applications: **Derangements** $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$, counting surjective functions $f: A \\to B$, and Euler's totient $\\phi(n)$.`,
        example: {
          title: 'Counting Surjective Functions via Inclusion-Exclusion',
          problem: 'Find the number of onto (surjective) functions from a 5-element set $A$ to a 3-element set $B = \\{1, 2, 3\\}$.',
          solution: `There are $3^5 = 243$ total functions $f: A \\to B$. Let $E_i$ be the set of functions whose range misses $i \\in B$. Then $|E_i| = 2^5 = 32$, $|E_i \\cap E_j| = 1^5 = 1$, and $|E_1 \\cap E_2 \\cap E_3| = 0$. By PIE, $|E_1 \\cup E_2 \\cup E_3| = \\binom{3}{1}32 - \\binom{3}{2}1 + 0 = 93$. Hence the number of surjections is $243 - 93 = 150$.`
        }
      },
      {
        heading: '3. Reading Mathematical Texts, Conjecturing & Critiquing Proofs',
        body: `H3 Paper Q6 (16–20 marks) introduces unfamiliar definitions (e.g., generating functions, continued fractions, Nim-sum/game theory, graph colouring, or Pell equations).
- **Strategy**: (1) Test the new definition on 2–3 tiny examples immediately; (2) Use exact notation from the text; (3) When asked to **critique a flawed proof**, pinpoint the *exact* invalid step AND give a concrete counterexample or fix!`,
        example: {
          title: 'Critiquing a Flawed Induction Proof ("All Horses Are the Same Colour")',
          problem: 'A student proves $P(n)$ ("all $n$ horses share one colour") by taking $\\{h_1, \\dots, h_{k+1}\\}$, applying $P(k)$ to $\\{h_1, \\dots, h_k\\}$ and $\\{h_2, \\dots, h_{k+1}\\}$, and concluding all $k+1$ match via their overlap. Identify the exact logical flaw.',
          solution: `The inductive step assumes the two subsets $\\{h_1, \\dots, h_k\\}$ and $\\{h_2, \\dots, h_{k+1}\\}$ have a non-empty intersection $\\{h_2, \\dots, h_k\\}$, which requires $k \\ge 2$. When $k = 1$ (proving $P(1) \\implies P(2)$), the subsets $\\{h_1\\}$ and $\\{h_2\\}$ are **disjoint**, so the chain breaks at $n = 2$! Concrete counterexample: one white horse and one black horse.`
        }
      }
    ],
    pitfalls: [
      'Applying Stars & Bars when objects are **distinguishable** (use $k^n$ or Stirling/PIE instead!).',
      'Miscounting sign flips in Inclusion-Exclusion when upper bounds overlap across 2 or 3 variables.'
    ]
  }
];

export const ALL_ALEVEL_MODULES = [...H2_MATH_MODULES, ...H2_FM_MODULES, ...H3_MATH_MODULES];
