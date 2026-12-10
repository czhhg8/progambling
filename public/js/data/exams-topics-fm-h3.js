// 24 Topic-Specific Creative / Olympiad Mastery Exams for H2 Further Mathematics (9649) & H3 Mathematics (9820)
// 12 Topics × 2 Papers (Exam A & Exam B) = 24 Exams | Each Exam: 9–10 Creative Questions (4–7 marks each) = 50 Marks, 90 Mins

export const FM_H3_TOPIC_EXAMS = {
  // =========================================================================
  // 1. fm-9649-complex-polar — Polar Complex Numbers, de Moivre & Polar Curves
  // =========================================================================
  'fm-9649-complex-polar-a': {
    moduleId: 'fm-9649-complex-polar-a',
    baseModuleId: 'fm-9649-complex-polar',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-1 Exam A',
    title: 'Polar Complex Numbers, de Moivre & Polar Curves — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Roots of Unity & Cyclotomic Products',
        prompt: `Let $\\omega = e^{2\\pi i/7}$.\n(a) [2m] Express $1 + \\omega + \\omega^2 + \\dots + \\omega^6$ and factorise $z^7 - 1$ into $(z-1)$ and three real quadratic factors.\n(b) [3m] Hence prove that $\\sin\\frac{\\pi}{7}\\sin\\frac{2\\pi}{7}\\sin\\frac{3\\pi}{7} = \\frac{\\sqrt{7}}{8}$.`,
        solution: `(a) $\\sum_{k=0}^6 \\omega^k = \\frac{\\omega^7 - 1}{\\omega - 1} = 0$. Pairing conjugates $\\omega^k$ and $\\omega^{7-k}$ gives $z^7 - 1 = (z-1)\\prod_{k=1}^3 \\left(z^2 - 2z\\cos\\frac{2k\\pi}{7} + 1\\right)$.\n(b) As $z \\to 1$, $\\frac{z^7 - 1}{z - 1} \\to 7$, so $\\prod_{k=1}^3 \\left(2 - 2\\cos\\frac{2k\\pi}{7}\\right) = 7$. Since $2 - 2\\cos\\frac{2k\\pi}{7} = 4\\sin^2\\frac{k\\pi}{7}$, we get $64\\prod_{k=1}^3 \\sin^2\\frac{k\\pi}{7} = 7$. All three sines are positive, hence $\\sin\\frac{\\pi}{7}\\sin\\frac{2\\pi}{7}\\sin\\frac{3\\pi}{7} = \\frac{\\sqrt{7}}{8}$.`
      },
      {
        num: 2, marks: 6, topic: 'de Moivre Trigonometric Summation',
        prompt: `(a) [3m] Evaluate the weighted sum $S_n = \\sum_{k=1}^{n} 2^{-k}\\sin(k\\theta)$ in closed form for $\\theta \\in (0, \\pi)$.\n(b) [3m] Deduce $\\sum_{k=1}^{\\infty} 2^{-k}\\sin(k\\theta)$ and find the exact maximum value of this infinite sum as $\\theta$ varies over $(0, \\pi)$.`,
        solution: `(a) Let $z = \\frac{1}{2}e^{i\\theta}$. Then $S_n = \\operatorname{Im}\\sum_{k=1}^n z^k = \\operatorname{Im}\\frac{z(1 - z^n)}{1 - z}$. Multiply numerator and denominator by $1 - \\bar{z} = 1 - \\frac{1}{2}e^{-i\\theta}$, whose modulus squared is $\\frac{5}{4} - \\cos\\theta$. Expanding $z(1-z^n)(1-\\bar{z}) = z - |z|^2 - z^{n+1} + |z|^2 z^n$ and taking imaginary parts gives $S_n = \\frac{\\frac{1}{2}\\sin\\theta - 2^{-n-1}\\sin((n+1)\\theta) + 2^{-n-2}\\sin(n\\theta)}{\\frac{5}{4} - \\cos\\theta}$.\n(b) As $n \\to \\infty$, $2^{-n} \\to 0$, so $S_\\infty(\\theta) = \\frac{2\\sin\\theta}{5 - 4\\cos\\theta}$. Differentiating: $S_\\infty'(\\theta) = 0 \\iff 2\\cos\\theta(5 - 4\\cos\\theta) - 2\\sin\\theta(4\\sin\\theta) = 0 \\iff 10\\cos\\theta - 8 = 0 \\iff \\cos\\theta = \\frac{4}{5}$, $\\sin\\theta = \\frac{3}{5}$. Maximum value is $\\frac{6/5}{5 - 16/5} = \\frac{2}{3}$.`
      },
      {
        num: 3, marks: 6, topic: 'Complex Loci & Inversion Geometry',
        prompt: `Let $w = \\frac{z - 1}{z + 1}$ for $z \\in \\mathbb{C} \\setminus \\{-1\\}$.\n(a) [3m] Prove that $|w| < 1 \\iff \\operatorname{Re}(z) > 0$, and describe the image in the $w$-plane of the circle $|z| = 1$ (excluding $z = -1$).\n(b) [3m] Find the Cartesian equation of the locus in the $z$-plane corresponding to $\\arg(w) = \\frac{\\pi}{4}$, carefully specifying which portion of the curve is included.`,
        solution: `(a) $|w| < 1 \\iff |z-1|^2 < |z+1|^2 \\iff (x-1)^2 + y^2 < (x+1)^2 + y^2 \\iff -2x < 2x \\iff x > 0$. If $|z| = 1$ ($z = e^{i\\theta}, \\theta \\neq \\pi$), $w = \\frac{e^{i\\theta/2} - e^{-i\\theta/2}}{e^{i\\theta/2} + e^{-i\\theta/2}} = i\\tan(\\theta/2)$, which sweeps the entire imaginary axis $\\operatorname{Re}(w) = 0$.\n(b) $\\arg(z-1) - \\arg(z+1) = \\frac{\\pi}{4}$ is the major circular arc in the upper half-plane ($y > 0$) with chord from $(-1, 0)$ to $(1, 0)$ subtending angle $\\frac{\\pi}{4}$ at the circumference, hence central angle $\\frac{\\pi}{2}$. Centre is $(0, 1)$ and radius is $\\sqrt{2}$: $x^2 + (y - 1)^2 = 2$ with $y > 0$.`
      },
      {
        num: 4, marks: 6, topic: 'Polar Curve Tangents & Orthogonal Trajectories',
        prompt: `The cardioid $C$ has polar equation $r = a(1 + \\cos\\theta)$ for $a > 0$, $0 \\le \\theta < 2\\pi$.\n(a) [3m] Show that the angle $\\psi$ between the radius vector and the tangent line at any point $(r, \\theta)$ on $C$ ($\\theta \\neq \\pi$) satisfies $\\tan\\psi = -\\cot(\\theta/2)$, and deduce $\\psi = \\frac{\\pi + \\theta}{2}$ for $\\theta \\in (0, \\pi)$.\n(b) [3m] Prove that the reflected cardioid $r = b(1 - \\cos\\theta)$ ($b > 0$) intersects $C$ orthogonally at every point of intersection away from the pole.`,
        solution: `(a) $\\tan\\psi = \\frac{r}{dr/d\\theta} = \\frac{a(1+\\cos\\theta)}{-a\\sin\\theta} = \\frac{2\\cos^2(\\theta/2)}{-2\\sin(\\theta/2)\\cos(\\theta/2)} = -\\cot(\\theta/2) = \\tan\\!\\left(\\frac{\\pi}{2} + \\frac{\\theta}{2}\\right)$. For $\\theta \\in (0, \\pi)$, $\\frac{\\pi + \\theta}{2} \\in (\\frac{\\pi}{2}, \\pi)$, so $\\psi_1 = \\frac{\\pi + \\theta}{2}$.\n(b) For $r = b(1 - \\cos\\theta)$, $\\tan\\psi_2 = \\frac{1 - \\cos\\theta}{\\sin\\theta} = \\tan(\\theta/2)$. Thus $\\tan\\psi_1 \\tan\\psi_2 = (-\\cot(\\theta/2))(\\tan(\\theta/2)) = -1$. Since both curves share the same radius vector at any non-pole intersection, the angle between their tangents is $|\\psi_1 - \\psi_2| = \\frac{\\pi}{2}$, proving orthogonality.`
      },
      {
        num: 5, marks: 5, topic: 'Polar Area & Sectorial Optimisation',
        prompt: `Consider the polar curve $r = 2 + \\cos 2\\theta$ for $0 \\le \\theta < 2\\pi$.\n(a) [2m] Find the exact total area enclosed by the curve.\n(b) [3m] A ray from the pole at angle $\\alpha \\in [0, \\pi/2]$ and a perpendicular ray at angle $\\alpha + \\pi/2$ cut the curve at $P$ and $Q$ respectively. Prove that $OP + OQ$ is constant, and find the exact maximum and minimum possible areas of $\\triangle OPQ$.`,
        solution: `(a) $A = \\frac{1}{2}\\int_0^{2\\pi} (2 + \\cos 2\\theta)^2\\,d\\theta = \\frac{1}{2}\\int_0^{2\\pi} \\left(4 + 4\\cos 2\\theta + \\frac{1 + \\cos 4\\theta}{2}\\right)d\\theta = \\frac{1}{2} \\cdot 2\\pi \\cdot \\frac{9}{2} = \\frac{9\\pi}{2}$.\n(b) $OP = 2 + \\cos 2\\alpha$ and $OQ = 2 + \\cos(2\\alpha + \\pi) = 2 - \\cos 2\\alpha$, so $OP + OQ = 4$ (constant). Since $\\angle POQ = \\pi/2$, $\\text{Area}(\\triangle OPQ) = \\frac{1}{2}(2+\\cos 2\\alpha)(2-\\cos 2\\alpha) = \\frac{1}{2}(4 - \\cos^2 2\\alpha)$. As $\\cos^2 2\\alpha \\in [0, 1]$, the maximum area is $2$ (at $\\alpha = \\pi/4$) and the minimum area is $\\frac{3}{2}$ (at $\\alpha = 0, \\pi/2$).`
      },
      {
        num: 6, marks: 6, topic: 'Chebyshev Polynomials via de Moivre',
        prompt: `(a) [3m] Express $\\cos 5\\theta$ as a polynomial $T_5(\\cos\\theta)$ of degree 5 in $\\cos\\theta$.\n(b) [3m] Hence find the exact roots of $16x^5 - 20x^3 + 5x - 1 = 0$, and deduce the exact value of $\\cos\\frac{2\\pi}{5} + \\cos\\frac{4\\pi}{5}$ and $\\cos\\frac{2\\pi}{5}\\cos\\frac{4\\pi}{5}$.`,
        solution: `(a) $\\cos 5\\theta = \\operatorname{Re}(\\cos\\theta + i\\sin\\theta)^5 = c^5 - 10c^3s^2 + 5cs^4 = c^5 - 10c^3(1-c^2) + 5c(1-c^2)^2 = 16c^5 - 20c^3 + 5c$, where $c = \\cos\\theta$.\n(b) $T_5(\\cos\\theta) = 1 \\iff \\cos 5\\theta = 1 \\iff \\theta = \\frac{2k\\pi}{5}$. Distinct values of $\\cos\\theta$ are $1, \\cos\\frac{2\\pi}{5}, \\cos\\frac{4\\pi}{5}$. Since $16x^5 - 20x^3 + 5x - 1 = (x - 1)(4x^2 + 2x - 1)^2$, the roots are $x = 1$ (simple) and $x = \\cos\\frac{2\\pi}{5}, \\cos\\frac{4\\pi}{5}$ (each double). From $4x^2 + 2x - 1 = 0$, $\\cos\\frac{2\\pi}{5} + \\cos\\frac{4\\pi}{5} = -\\frac{1}{2}$ and $\\cos\\frac{2\\pi}{5}\\cos\\frac{4\\pi}{5} = -\\frac{1}{4}$.`
      },
      {
        num: 7, marks: 5, topic: 'Equilateral Triangle Criterion in $\\mathbb{C}$',
        prompt: `Let $z_1, z_2, z_3 \\in \\mathbb{C}$ represent the vertices of a triangle in the Argand plane.\n(a) [3m] Prove that $\\triangle z_1 z_2 z_3$ is equilateral if and only if $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$.\n(b) [2m] Hence show that if $z_1, z_2, z_3$ are the distinct roots of $z^3 + az^2 + bz + c = 0$, they form an equilateral triangle if and only if $a^2 = 3b$.`,
        solution: `(a) The triangle is equilateral iff $z_3 - z_1$ is obtained by rotating $z_2 - z_1$ by $\\pm\\frac{\\pi}{3}$, i.e. $w = \\frac{z_3 - z_1}{z_2 - z_1} = e^{\\pm i\\pi/3}$, which are precisely the roots of $w^2 - w + 1 = 0$. Clearing denominators: $(z_3 - z_1)^2 - (z_3 - z_1)(z_2 - z_1) + (z_2 - z_1)^2 = 0$, which expands and simplifies to $z_1^2 + z_2^2 + z_3^2 - z_1 z_2 - z_2 z_3 - z_3 z_1 = 0$.\n(b) By Vieta's formulas, $z_1 + z_2 + z_3 = -a$ and $z_1 z_2 + z_2 z_3 + z_3 z_1 = b$. Thus $z_1^2 + z_2^2 + z_3^2 - (z_1 z_2 + z_2 z_3 + z_3 z_1) = (z_1 + z_2 + z_3)^2 - 3(z_1 z_2 + z_2 z_3 + z_3 z_1) = a^2 - 3b = 0 \\iff a^2 = 3b$.`
      },
      {
        num: 8, marks: 5, topic: 'Limaçon Inner Loop Area',
        prompt: `Consider the polar curve $r = 1 + 2\\cos\\theta$ for $0 \\le \\theta < 2\\pi$ (where $r < 0$ is plotted in the opposite direction $\\theta + \\pi$).\n(a) [2m] Find the values of $\\theta \\in [0, 2\\pi)$ at which the curve passes through the pole, and state the range of $\\theta$ that traces the inner loop.\n(b) [3m] Find the exact area enclosed by the inner loop.`,
        solution: `(a) $r = 0 \\iff \\cos\\theta = -\\frac{1}{2} \\iff \\theta = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$. The inner loop corresponds to $r \\le 0$, i.e. $\\frac{2\\pi}{3} \\le \\theta \\le \\frac{4\\pi}{3}$.\n(b) By symmetry across the initial line: $A = 2\\cdot\\frac{1}{2}\\int_{2\\pi/3}^{\\pi} (1 + 2\\cos\\theta)^2\\,d\\theta = \\int_{2\\pi/3}^{\\pi} (3 + 4\\cos\\theta + 2\\cos 2\\theta)\\,d\\theta = \\left[3\\theta + 4\\sin\\theta + \\sin 2\\theta\\right]_{2\\pi/3}^{\\pi} = 3\\pi - \\left(2\\pi + 2\\sqrt{3} - \\frac{\\sqrt{3}}{2}\\right) = \\pi - \\frac{3\\sqrt{3}}{2}$.`
      },
      {
        num: 9, marks: 6, topic: 'Conchoid Asymptote & Horizontal Tangent',
        prompt: `A polar curve $C$ has equation $r = a\\sec\\theta - b$, where $0 < a < b$ and $-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$.\n(a) [3m] Show that $x = a$ is a vertical asymptote of $C$, and derive the Cartesian equation of $C$ in polynomial form.\n(b) [3m] When $b = 8a$, find the exact angle $\\theta \\in (0, \\frac{\\pi}{2})$ at which the tangent to $C$ is horizontal, and find the exact Cartesian coordinates of this point.`,
        solution: `(a) $x = r\\cos\\theta = a - b\\cos\\theta$ and $y = r\\sin\\theta = a\\tan\\theta - b\\sin\\theta$. As $\\theta \\to \\pm\\frac{\\pi}{2}$, $\\cos\\theta \\to 0$ so $x \\to a$ while $|y| \\to \\infty$, giving the vertical asymptote $x = a$. Since $x - a = -b\\cos\\theta = -\\frac{bx}{r}$, squaring gives $(x - a)^2(x^2 + y^2) = b^2 x^2$.\n(b) Horizontal tangent requires $\\frac{dy}{d\\theta} = 0$ with $\\frac{dx}{d\\theta} \\neq 0$. Here $\\frac{dy}{d\\theta} = a\\sec^2\\theta - b\\cos\\theta = 0 \\iff \\cos^3\\theta = \\frac{a}{b} = \\frac{1}{8} \\iff \\cos\\theta = \\frac{1}{2} \\iff \\theta = \\frac{\\pi}{3}$ (and $\\frac{dx}{d\\theta} = b\\sin\\frac{\\pi}{3} \\neq 0$). At $\\theta = \\frac{\\pi}{3}$, $r = 2a - 8a = -6a$, giving $(x, y) = (-3a, -3\\sqrt{3}a)$.`
      }
    ]
  },

  'fm-9649-complex-polar-b': {
    moduleId: 'fm-9649-complex-polar-b',
    baseModuleId: 'fm-9649-complex-polar',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-1 Exam B',
    title: 'Polar Complex Numbers, de Moivre & Polar Curves — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Regular Polygon & Complex Geometry',
        prompt: `Let $z_0, z_1, \\dots, z_{n-1}$ be the vertices of a regular $n$-gon inscribed in the unit circle $|z| = 1$ with $z_k = e^{2k\\pi i/n}$.\n(a) [2m] Show that for any point $P$ on the unit circle represented by $w = e^{i\\phi}$, $\\sum_{k=0}^{n-1} |w - z_k|^2 = 2n$.\n(b) [3m] Prove that the product of the $n-1$ chord lengths from $z_0 = 1$ to all other vertices is $\\prod_{k=1}^{n-1} |1 - z_k| = n$.`,
        solution: `(a) $|w - z_k|^2 = (w - z_k)(\\bar{w} - \\bar{z}_k) = 2 - w\\bar{z}_k - \\bar{w}z_k$. Summing over $k = 0, \\dots, n-1$, $\\sum z_k = 0$ and $\\sum \\bar{z}_k = 0$, leaving $\\sum_{k=0}^{n-1} 2 = 2n$.\n(b) Since $z^n - 1 = (z - 1)\\prod_{k=1}^{n-1}(z - z_k)$, we have $\\prod_{k=1}^{n-1}(z - z_k) = 1 + z + \\dots + z^{n-1}$. Setting $z = 1$ and taking moduli gives $\\prod_{k=1}^{n-1}|1 - z_k| = |n| = n$.`
      },
      {
        num: 2, marks: 6, topic: 'Powers of Sine & Integrals via de Moivre',
        prompt: `(a) [3m] Prove that $\\sin^6\\theta = \\frac{1}{32}(10 - 15\\cos 2\\theta + 6\\cos 4\\theta - \\cos 6\\theta)$.\n(b) [3m] Hence evaluate $\\int_0^{\\pi/2} \\sin^6\\theta\\,d\\theta$ and find the exact value of $\\int_0^{\\pi/2} (1 + 2\\cos 2\\theta)\\sin^6\\theta\\,d\\theta$.`,
        solution: `(a) $(2i\\sin\\theta)^6 = -64\\sin^6\\theta = (z - z^{-1})^6 = (z^6+z^{-6}) - 6(z^4+z^{-4}) + 15(z^2+z^{-2}) - 20 = 2\\cos 6\\theta - 12\\cos 4\\theta + 30\\cos 2\\theta - 20$. Dividing by $-64$ yields the identity.\n(b) $\\int_0^{\\pi/2} \\cos(2k\\theta)\\,d\\theta = 0$ for integer $k \\ge 1$, so $\\int_0^{\\pi/2}\\sin^6\\theta\\,d\\theta = \\frac{10}{32}\\cdot\\frac{\\pi}{2} = \\frac{5\\pi}{32}$. For the second integral, orthogonality of $\\cos 2\\theta$ with $\\cos 4\\theta, \\cos 6\\theta, 1$ on $[0, \\pi/2]$ leaves $\\frac{5\\pi}{32} + \\frac{2}{32}(-15)\\int_0^{\\pi/2}\\cos^2 2\\theta\\,d\\theta = \\frac{5\\pi}{32} - \\frac{30}{32}\\cdot\\frac{\\pi}{4} = -\\frac{5\\pi}{64}$.`
      },
      {
        num: 3, marks: 5, topic: 'Lemniscate Polar Area & Maximum Height',
        prompt: `The lemniscate of Bernoulli has polar equation $r^2 = a^2\\cos 2\\theta$ ($a > 0$, $-\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{4}$ for the right loop).\n(a) [2m] Find the exact area of both loops combined.\n(b) [3m] Find the exact maximum $y$-coordinate attained on the right loop and the angle $\\theta$ at which it occurs.`,
        solution: `(a) By symmetry, total area $= 4 \\cdot \\frac{1}{2}\\int_0^{\\pi/4} a^2\\cos 2\\theta\\,d\\theta = 2a^2\\left[\\frac{1}{2}\\sin 2\\theta\\right]_0^{\\pi/4} = a^2$.\n(b) $y^2 = r^2\\sin^2\\theta = a^2\\cos 2\\theta \\sin^2\\theta = a^2(1 - 2\\sin^2\\theta)\\sin^2\\theta$. Let $u = \\sin^2\\theta \\in [0, \\frac{1}{2}]$. Then $y^2 = a^2(u - 2u^2)$, which is maximised at $u = \\frac{1}{4}$, giving $\\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}$, and $y_{\\max} = a\\sqrt{\\frac{1}{4} - \\frac{1}{8}} = \\frac{a}{2\\sqrt{2}}$.`
      },
      {
        num: 4, marks: 6, topic: 'Intersection of Polar Curves & Common Area',
        prompt: `Curves $C_1: r = 2\\cos\\theta$ and $C_2: r = 2 - 2\\cos\\theta$ are drawn on the same polar plane for $0 \\le \\theta < 2\\pi$.\n(a) [2m] Find all points of intersection of $C_1$ and $C_2$, including the pole (stating the respective angles at which each curve passes through the pole).\n(b) [4m] Find the exact area of the region lying strictly inside BOTH $C_1$ and $C_2$.`,
        solution: `(a) $2\\cos\\theta = 2 - 2\\cos\\theta \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$, giving $(1, \\frac{\\pi}{3})$ and $(1, \\frac{5\\pi}{3})$. Both also pass through the pole: $C_1$ at $\\theta = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ and $C_2$ at $\\theta = 0$.\n(b) By symmetry across the initial line, $A = 2\\left[\\frac{1}{2}\\int_0^{\\pi/3} (2-2\\cos\\theta)^2\\,d\\theta + \\frac{1}{2}\\int_{\\pi/3}^{\\pi/2} (2\\cos\\theta)^2\\,d\\theta\\right]$. First integral: $\\int_0^{\\pi/3}(6 - 8\\cos\\theta + 2\\cos 2\\theta)\\,d\\theta = 2\\pi - 4\\sqrt{3} + \\frac{\\sqrt{3}}{2} = 2\\pi - \\frac{7\\sqrt{3}}{2}$. Second integral: $\\int_{\\pi/3}^{\\pi/2}(2 + 2\\cos 2\\theta)\\,d\\theta = \\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}$. Total area $= \\frac{7\\pi}{3} - 4\\sqrt{3}$.`
      },
      {
        num: 5, marks: 6, topic: 'Complex Equation with Exponential & Roots',
        prompt: `Consider the equation $(z + i)^n = (z - i)^n$, where $n \\ge 2$ is an integer.\n(a) [3m] Prove that all solutions $z$ are strictly real, and express all $n - 1$ solutions explicitly in terms of $\\cot$.\n(b) [3m] For $n = 5$, expand $(z+i)^5 = (z-i)^5$ directly and hence deduce the exact value of $\\cot^2\\frac{\\pi}{5} + \\cot^2\\frac{2\\pi}{5}$.`,
        solution: `(a) Taking moduli: $|z + i| = |z - i|$, which is the perpendicular bisector of $i$ and $-i$, i.e. the real axis $\\operatorname{Im}(z) = 0$. Setting $\\frac{z+i}{z-i} = e^{2k\\pi i/n}$ ($k = 1, \\dots, n-1$, since $k=0$ gives $i=-i$ impossible) yields $z = i\\frac{e^{2k\\pi i/n} + 1}{e^{2k\\pi i/n} - 1} = i\\frac{\\cos(k\\pi/n)}{i\\sin(k\\pi/n)} = \\cot\\frac{k\\pi}{n}$.\n(b) For $n = 5$: expanding $(z+i)^5 - (z-i)^5 = 0$ gives $10iz^4 - 20iz^2 + 2i = 0 \\implies 5z^4 - 10z^2 + 1 = 0$. Its roots are $\\pm\\cot\\frac{\\pi}{5}, \\pm\\cot\\frac{2\\pi}{5}$, so $z^2$ satisfies $5u^2 - 10u + 1 = 0$. By Vieta's formulas, $\\cot^2\\frac{\\pi}{5} + \\cot^2\\frac{2\\pi}{5} = \\frac{10}{5} = 2$.`
      },
      {
        num: 6, marks: 6, topic: 'Spiral Polar Curve & Tangential Geometry',
        prompt: `The logarithmic spiral has polar equation $r = e^{k\\theta}$ ($k > 0$, $\\theta \\in \\mathbb{R}$).\n(a) [2m] Prove that the angle $\\psi$ between the radius vector and the tangent is constant everywhere on the spiral.\n(b) [4m] Let $A_m$ be the area swept by the radius vector from $\\theta = 2m\\pi$ to $\\theta = 2(m+1)\\pi$, minus the area of the previous turn from $\\theta = 2(m-1)\\pi$ to $2m\\pi$ (the $m$-th annular band). Show that $A_m$ forms a geometric progression and find its common ratio and exact sum $\\sum_{j=0}^{\\infty} A_{-j}$ as the spiral winds inward to the pole from $\\theta = 2\\pi$.`,
        solution: `(a) $\\tan\\psi = \\frac{r}{dr/d\\theta} = \\frac{e^{k\\theta}}{ke^{k\\theta}} = \\frac{1}{k}$ (constant), so $\\psi = \\arctan(1/k)$.\n(b) The sector area for turn $m$ is $S_m = \\frac{1}{2}\\int_{2m\\pi}^{2(m+1)\\pi} e^{2k\\theta}\\,d\\theta = \\frac{1}{4k}e^{4mk\\pi}(e^{4k\\pi} - 1)$. Then $A_m = S_m - S_{m-1} = \\frac{(e^{4k\\pi}-1)^2}{4k}e^{4(m-1)k\\pi}$, a GP with common ratio $e^{4k\\pi}$. Winding inward ($j = 0, 1, 2, \\dots$ for $m = -j$, so $A_0 + A_{-1} + \\dots$), the bands telescope to $S_0 = \\frac{e^{4k\\pi} - 1}{4k}$ (the area inside the turn $\\theta \\in [0, 2\\pi]$ down to the pole).`
      },
      {
        num: 7, marks: 5, topic: 'Apollonius Circle in the Argand Plane',
        prompt: `Consider the locus of $z = x + iy$ in the Argand plane satisfying $|z - 3| = 2|z + 3|$.\n(a) [3m] Prove that the locus is a circle, stating its exact centre and radius.\n(b) [2m] Find the exact maximum and minimum values of $|z - 5i|$ as $z$ varies on this locus.`,
        solution: `(a) Squaring: $(x - 3)^2 + y^2 = 4[(x + 3)^2 + y^2] \\implies 3x^2 + 30x + 3y^2 + 27 = 0 \\implies (x + 5)^2 + y^2 = 16$, a circle with centre $(-5, 0)$ and radius $4$.\n(b) Distance from centre $(-5, 0)$ to $(0, 5)$ is $\\sqrt{(-5)^2 + 5^2} = 5\\sqrt{2} > 4$. Hence $\\max |z - 5i| = 5\\sqrt{2} + 4$ and $\\min |z - 5i| = 5\\sqrt{2} - 4$.`
      },
      {
        num: 8, marks: 5, topic: 'Three-Petalled Rose & Circular Overlap',
        prompt: `Consider the polar curve $r = a\\sin 3\\theta$ ($a > 0$, $0 \\le \\theta < \\pi$).\n(a) [2m] Explain why the entire curve is traced once as $\\theta$ increases from $0$ to $\\pi$, and state the equations of the tangent lines to the curve at the pole.\n(b) [3m] Find the exact total area of all three petals, and find the exact area of the region lying inside BOTH the circle $r = \\frac{a}{2}$ and the single petal $0 \\le \\theta \\le \\frac{\\pi}{3}$.`,
        solution: `(a) Replacing $\\theta$ by $\\theta + \\pi$ gives $r(\\theta + \\pi) = -a\\sin 3\\theta = -r(\\theta)$, which plots the exact same point in the opposite ray; thus $0 \\le \\theta < \\pi$ traces all three petals once. Tangents at the pole occur where $r = 0$, i.e. $\\theta = 0, \\frac{\\pi}{3}, \\frac{2\\pi}{3}$.\n(b) Total area $= 3\\cdot\\frac{1}{2}\\int_0^{\\pi/3} a^2\\sin^2 3\\theta\\,d\\theta = \\frac{3a^2}{4}\\int_0^{\\pi/3}(1 - \\cos 6\\theta)\\,d\\theta = \\frac{\\pi a^2}{4}$. Inside $r = a/2$ and the petal $0 \\le \\theta \\le \\pi/3$: $a\\sin 3\\theta = \\frac{a}{2} \\implies \\theta = \\frac{\\pi}{18}, \\frac{5\\pi}{18}$. By symmetry about $\\theta = \\frac{\\pi}{6}$: $A = 2\\left[\\frac{1}{2}\\int_0^{\\pi/18} a^2\\sin^2 3\\theta\\,d\\theta + \\frac{1}{2}\\int_{\\pi/18}^{\\pi/6} \\frac{a^2}{4}\\,d\\theta\\right] = \\frac{a^2}{2}\\left[\\theta - \\frac{\\sin 6\\theta}{6}\\right]_0^{\\pi/18} + \\frac{a^2}{4}\\cdot\\frac{\\pi}{9} = \\frac{\\pi a^2}{18} - \\frac{\\sqrt{3}a^2}{24}$.`
      },
      {
        num: 9, marks: 6, topic: 'Factorisation of $z^8 + 1$ & Exact Trigonometric Products',
        prompt: `Consider the polynomial equation $z^8 + 1 = 0$.\n(a) [3m] Express all $8$ roots in exponential form and hence factorise $z^8 + 1$ into four real quadratic factors.\n(b) [3m] By substituting $z = i$ into your factorisation, prove that $\\cos\\frac{\\pi}{8}\\cos\\frac{3\\pi}{8} = \\frac{\\sqrt{2}}{4}$, and by substituting $z = 1$, deduce $\\sin\\frac{\\pi}{8}\\sin\\frac{3\\pi}{8}$.`,
        solution: `(a) $z^8 = e^{i\\pi(2k+1)} \\implies z = e^{\\pm i\\pi/8}, e^{\\pm 3i\\pi/8}, e^{\\pm 5i\\pi/8}, e^{\\pm 7i\\pi/8}$. Pairing conjugates and using $\\cos\\frac{7\\pi}{8} = -\\cos\\frac{\\pi}{8}$ and $\\cos\\frac{5\\pi}{8} = -\\cos\\frac{3\\pi}{8}$: $z^8 + 1 = \\left(z^2 - 2z\\cos\\frac{\\pi}{8} + 1\\right)\\left(z^2 + 2z\\cos\\frac{\\pi}{8} + 1\\right)\\left(z^2 - 2z\\cos\\frac{3\\pi}{8} + 1\\right)\\left(z^2 + 2z\\cos\\frac{3\\pi}{8} + 1\\right)$.\n(b) Note $(z^2 - 2cz + 1)(z^2 + 2cz + 1) = (z^2 + 1)^2 - 4c^2 z^2$. At $z = i$: $i^8 + 1 = 2 = \\left(4\\cos^2\\frac{\\pi}{8}\\right)\\left(4\\cos^2\\frac{3\\pi}{8}\\right) = 16\\cos^2\\frac{\\pi}{8}\\cos^2\\frac{3\\pi}{8}$. Since both cosines are positive, $\\cos\\frac{\\pi}{8}\\cos\\frac{3\\pi}{8} = \\frac{\\sqrt{2}}{4}$. At $z = 1$: $2 = 4(1 - \\cos^2\\frac{\\pi}{8})\\cdot 4(1 - \\cos^2\\frac{3\\pi}{8}) = 16\\sin^2\\frac{\\pi}{8}\\sin^2\\frac{3\\pi}{8} \\implies \\sin\\frac{\\pi}{8}\\sin\\frac{3\\pi}{8} = \\frac{\\sqrt{2}}{4}$.`
      }
    ]
  },

  // =========================================================================
  // 2. fm-9649-calc-num — Integral Geometry & Numerical Methods
  // =========================================================================
  'fm-9649-calc-num-a': {
    moduleId: 'fm-9649-calc-num-a',
    baseModuleId: 'fm-9649-calc-num',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-2 Exam A',
    title: 'Integral Geometry & Numerical Methods — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Arc Length of an Astroid',
        prompt: `The astroid $C$ is defined parametrically by $x = a\\cos^3 t$, $y = a\\sin^3 t$ ($a > 0$, $0 \\le t < 2\\pi$).\n(a) [3m] Find the exact total perimeter of $C$.\n(b) [2m] Explain why naively integrating $\\int_0^{2\\pi} \\sqrt{(x')^2 + (y')^2}\\,dt$ without absolute values would give $0$, and why taking symmetry on $[0, \\pi/2]$ avoids this trap.`,
        solution: `(a) $x'(t) = -3a\\cos^2 t\\sin t$, $y'(t) = 3a\\sin^2 t\\cos t$. Thus $(x')^2 + (y')^2 = 9a^2\\sin^2 t\\cos^2 t(\\cos^2 t + \\sin^2 t) = 9a^2\\sin^2 t\\cos^2 t$. On $[0, \\pi/2]$, $\\sin t\\cos t \\ge 0$, so $L = 4\\int_0^{\\pi/2} 3a\\sin t\\cos t\\,dt = 6a\\left[\\sin^2 t\\right]_0^{\\pi/2} = 6a$.\n(b) $\\sqrt{\\sin^2 t\\cos^2 t} = |\\sin t\\cos t| = \\frac{1}{2}|\\sin 2t|$. Dropping the absolute value integrates $\\frac{1}{2}\\sin 2t$ over $[0, 2\\pi]$, whose positive and negative lobes cancel to $0$. On $[0, \\pi/2]$, $\\sin 2t \\ge 0$.`
      },
      {
        num: 2, marks: 6, topic: 'Surface Area of Revolution — Gabriel\'s Torus',
        prompt: `A circle $(x - R)^2 + y^2 = r^2$ ($0 < r < R$) is rotated $2\\pi$ radians about the $y$-axis to form a torus.\n(a) [3m] Parameterise the circle as $x = R + r\\cos\\theta, y = r\\sin\\theta$ ($0 \\le \\theta < 2\\pi$) and prove that the surface area of the torus is $4\\pi^2 Rr$.\n(b) [3m] Prove that the volume of the torus is $2\\pi^2 Rr^2$.`,
        solution: `(a) $ds = \\sqrt{(-r\\sin\\theta)^2 + (r\\cos\\theta)^2}\\,d\\theta = r\\,d\\theta$. Surface area $S = \\int_0^{2\\pi} 2\\pi x\\,ds = 2\\pi r\\int_0^{2\\pi} (R + r\\cos\\theta)\\,d\\theta = 2\\pi r(2\\pi R + 0) = 4\\pi^2 Rr$.\n(b) By cylindrical shells about the $y$-axis: $V = \\int_{R-r}^{R+r} 2\\pi x \\cdot 2\\sqrt{r^2 - (x-R)^2}\\,dx$. Let $x - R = r\\sin u$: $V = 4\\pi\\int_{-\\pi/2}^{\\pi/2} (R + r\\sin u)(r^2\\cos^2 u)\\,du = 4\\pi R r^2 \\cdot \\frac{\\pi}{2} + 0 = 2\\pi^2 Rr^2$.`
      },
      {
        num: 3, marks: 5, topic: 'Cylindrical Shells vs Discs & Volume Invariance',
        prompt: `Let $R$ be the region bounded by $y = e^{-x^2}$, $y = 0$, $x = 0$, and $x = \\sqrt{\\ln 2}$.\n(a) [2m] Find the exact volume generated when $R$ is rotated $2\\pi$ radians about the $y$-axis.\n(b) [3m] Find the exact value of $c > 0$ such that rotating $R$ about the line $x = -c$ produces a volume equal to $3$ times the volume in (a), leaving your answer in terms of $\\int_0^{\\sqrt{\\ln 2}} e^{-x^2}\\,dx = I$.`,
        solution: `(a) By cylindrical shells: $V_0 = 2\\pi\\int_0^{\\sqrt{\\ln 2}} x e^{-x^2}\\,dx = \\pi\\left[-e^{-x^2}\\right]_0^{\\sqrt{\\ln 2}} = \\pi\\left(1 - \\frac{1}{2}\\right) = \\frac{\\pi}{2}$.\n(b) Rotating about $x = -c$ gives shell radius $x + c$, so $V_c = 2\\pi\\int_0^{\\sqrt{\\ln 2}} (x + c)e^{-x^2}\\,dx = V_0 + 2\\pi c I$. Setting $V_c = 3V_0$ gives $2\\pi c I = 2V_0 = \\pi \\implies c = \\frac{1}{2I}$.`
      },
      {
        num: 4, marks: 6, topic: 'Newton-Raphson & Order of Convergence',
        prompt: `Consider finding the positive root $\\alpha$ of $f(x) = x^3 - x - 1 = 0$ via Newton-Raphson $x_{n+1} = g(x_n) = x_n - \\frac{f(x_n)}{f'(x_n)}$.\n(a) [2m] Show that $\\alpha \\in (1.3, 1.4)$ and write $x_{n+1}$ as a single simplified fraction in $x_n$.\n(b) [4m] Let $e_n = x_n - \\alpha$ be the error. Assuming $f'(\\alpha) \\neq 0$, prove that $e_{n+1} \\approx \\frac{f''(\\alpha)}{2f'(\\alpha)}e_n^2$ for small $e_n$, and explain why convergence degrades to linear if $\\alpha$ is a double root.`,
        solution: `(a) $f(1.3) = -0.103 < 0$, $f(1.4) = 0.344 > 0$; by IVT, $\\alpha \\in (1.3, 1.4)$. $x_{n+1} = x_n - \\frac{x_n^3 - x_n - 1}{3x_n^2 - 1} = \\frac{2x_n^3 + 1}{3x_n^2 - 1}$.\n(b) $0 = f(\\alpha) = f(x_n) - e_n f'(x_n) + \\frac{1}{2}e_n^2 f''(\\xi)$. Dividing by $f'(x_n)$: $e_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)} - \\alpha = \\frac{f''(\\xi)}{2f'(x_n)}e_n^2 \\approx \\frac{f''(\\alpha)}{2f'(\\alpha)}e_n^2$. If $\\alpha$ is a double root, $f(x) = (x-\\alpha)^2 h(x)$ with $h(\\alpha) \\neq 0$, so $x_{n+1} - \\alpha = e_n - \\frac{e_n^2 h(x_n)}{2e_n h(x_n) + e_n^2 h'(x_n)} \\approx \\frac{1}{2}e_n$, which is only linear (factor $\\frac{1}{2}$).`
      },
      {
        num: 5, marks: 6, topic: 'Simpson\'s Rule Exactness & Error Analysis',
        prompt: `(a) [3m] Prove that Simpson's Rule on $[-h, h]$ integrates every cubic polynomial $P(x) = a + bx + cx^2 + dx^3$ exactly.\n(b) [3m] Apply Simpson's Rule with $4$ subintervals ($n = 4$) to $I = \\int_0^1 \\frac{1}{1+x^2}\\,dx$ to estimate $\\pi$, and explain why the Trapezium Rule with the same step size underestimates $\\int_0^{1/\\sqrt{3}} \\frac{1}{1+x^2}\\,dx$ yet overestimates $\\int_{1/\\sqrt{3}}^1 \\frac{1}{1+x^2}\\,dx$.`,
        solution: `(a) By linearity, check $1, x, x^2, x^3$ on $[-h, h]$: odd powers $x, x^3$ give $0$ in both exact integral and Simpson $\\frac{h}{3}[f(-h)+4f(0)+f(h)]$. For $1$: exact $2h$, Simpson $\\frac{h}{3}(1+4+1) = 2h$. For $x^2$: exact $\\frac{2}{3}h^3$, Simpson $\\frac{h}{3}(h^2 + 0 + h^2) = \\frac{2}{3}h^3$.\n(b) $h = 0.25$, $f(x) = (1+x^2)^{-1}$: $S_4 = \\frac{0.25}{3}\\left[1 + 4\\cdot\\frac{16}{17} + 2\\cdot\\frac{4}{5} + 4\\cdot\\frac{16}{25} + \\frac{1}{2}\\right] \\approx 0.785392$, giving $\\pi \\approx 4S_4 \\approx 3.14157$. Since $f''(x) = \\frac{6x^2 - 2}{(1+x^2)^3}$, $f'' < 0$ (concave down) on $(0, 1/\\sqrt{3})$ so Trapezium underestimates; $f'' > 0$ (concave up) on $(1/\\sqrt{3}, 1)$ so Trapezium overestimates.`
      },
      {
        num: 6, marks: 6, topic: 'Catenary Arc Length & Surface Area Duality',
        prompt: `A hanging cable follows the catenary $y = c\\cosh(x/c)$ for $x \\in [-a, a]$ ($c, a > 0$).\n(a) [3m] Prove that the arc length $L$ of the cable satisfies $L = 2c\\sinh(a/c)$ and that the area $A$ under the curve on $[-a, a]$ satisfies $A = cL$.\n(b) [3m] The curve is rotated $2\\pi$ radians about the $x$-axis. Show that the surface area $S$ satisfies $S = \\pi\\left(2ac + c^2\\sinh\\frac{2a}{c}\\right)$, and prove that $S = \\pi(2ac + L\\sqrt{c^2 + L^2/4})$.`,
        solution: `(a) $y' = \\sinh(x/c) \\implies \\sqrt{1+(y')^2} = \\cosh(x/c)$. Thus $L = \\int_{-a}^a \\cosh(x/c)\\,dx = 2c\\sinh(a/c)$. Area $A = \\int_{-a}^a c\\cosh(x/c)\\,dx = cL$.\n(b) $S = 2\\pi\\int_{-a}^a c\\cosh(x/c)\\cdot\\cosh(x/c)\\,dx = 2\\pi c\\int_{-a}^a \\frac{1 + \\cosh(2x/c)}{2}\\,dx = \\pi c\\left[x + \\frac{c}{2}\\sinh\\frac{2x}{c}\\right]_{-a}^a = \\pi\\left(2ac + c^2\\sinh\\frac{2a}{c}\\right)$. Since $c^2\\sinh(2a/c) = 2c^2\\sinh(a/c)\\cosh(a/c) = c(2c\\sinh(a/c))\\sqrt{1 + \\sinh^2(a/c)} = L\\sqrt{c^2 + L^2/4}$, the identity follows.`
      },
      {
        num: 7, marks: 5, topic: 'Mean Value & Root-Mean-Square of a Curve',
        prompt: `A curve is given by $y = \\sec x$ for $0 \\le x \\le \\frac{\\pi}{3}$.\n(a) [2m] Find the exact mean value of $y$ on $[0, \\frac{\\pi}{3}]$.\n(b) [3m] Find the exact root-mean-square (RMS) value of $y$ on $[0, \\frac{\\pi}{3}]$, and verify numerically that $\\text{RMS} > \\text{mean}$.`,
        solution: `(a) $\\text{Mean} = \\frac{3}{\\pi}\\int_0^{\\pi/3} \\sec x\\,dx = \\frac{3}{\\pi}\\left[\\ln(\\sec x + \\tan x)\\right]_0^{\\pi/3} = \\frac{3}{\\pi}\\ln(2 + \\sqrt{3}) \\approx 1.258$.\n(b) $\\text{RMS} = \\sqrt{\\frac{3}{\\pi}\\int_0^{\\pi/3} \\sec^2 x\\,dx} = \\sqrt{\\frac{3}{\\pi}[\\tan x]_0^{\\pi/3}} = \\sqrt{\\frac{3\\sqrt{3}}{\\pi}} \\approx 1.286 > 1.258$ (strictly greater since $y$ is non-constant).`
      },
      {
        num: 8, marks: 5, topic: 'Linear Interpolation (Regula Falsi) & One-Sided Stagnation',
        prompt: `The equation $f(x) = e^x - 4x = 0$ has a root $\\alpha \\in (0, 1)$.\n(a) [3m] Perform ONE step of linear interpolation on $[0, 1]$ to obtain an approximation $x_1$ to $\\alpha$ (to 4 decimal places), and determine the new bracketing interval containing $\\alpha$.\n(b) [2m] Using the convexity of $f$, explain geometrically why every subsequent linear interpolation step keeps one endpoint permanently fixed while approaching $\\alpha$ from the other side.`,
        solution: `(a) $f(0) = 1 > 0$, $f(1) = e - 4 \\approx -1.2817 < 0$. $x_1 = \\frac{0\\cdot f(1) - 1\\cdot f(0)}{f(1) - f(0)} = \\frac{1}{5 - e} \\approx 0.4383$. Since $f(0.4383) \\approx 1.5501 - 1.7531 = -0.2030 < 0$, the new bracket is $[0, 0.4383]$.\n(b) $f''(x) = e^x > 0$ on $[0, 1]$ (strictly convex), so every secant chord lies strictly above the curve $y = f(x)$ and crosses the $x$-axis to the right of $\\alpha$ (where $f < 0$). Hence the left endpoint $0$ remains permanently fixed while iterates approach $\\alpha$ strictly from the right.`
      },
      {
        num: 9, marks: 6, topic: 'Polar Arc Length of a Cardioid & Bisection',
        prompt: `The cardioid has polar equation $r = a(1 - \\cos\\theta)$ ($a > 0$, $0 \\le \\theta \\le 2\\pi$).\n(a) [4m] Prove that the exact total perimeter of the cardioid is $8a$.\n(b) [2m] Find the exact angle $\\phi \\in (0, \\pi)$ that divides the upper half of the cardioid into two arcs of equal length $2a$.`,
        solution: `(a) $r^2 + (dr/d\\theta)^2 = a^2[(1 - \\cos\\theta)^2 + \\sin^2\\theta] = 2a^2(1 - \\cos\\theta) = 4a^2\\sin^2(\\theta/2)$. On $[0, \\pi]$, $\\sin(\\theta/2) \\ge 0$, so by symmetry $L = 2\\int_0^{\\pi} 2a\\sin(\\theta/2)\\,d\\theta = 4a\\left[-2\\cos(\\theta/2)\\right]_0^{\\pi} = 8a$.\n(b) Setting $\\int_0^\\phi 2a\\sin(\\theta/2)\\,d\\theta = 4a(1 - \\cos(\\phi/2)) = 2a$ gives $\\cos(\\phi/2) = \\frac{1}{2} \\implies \\frac{\\phi}{2} = \\frac{\\pi}{3} \\implies \\phi = \\frac{2\\pi}{3}$.`
      }
    ]
  },

  'fm-9649-calc-num-b': {
    moduleId: 'fm-9649-calc-num-b',
    baseModuleId: 'fm-9649-calc-num',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-2 Exam B',
    title: 'Integral Geometry & Numerical Methods — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Archimedes Hat-Box Theorem (Spherical Zone)',
        prompt: `The semicircle $y = \\sqrt{R^2 - x^2}$ ($-R \\le x \\le R$) is rotated about the $x$-axis.\n(a) [3m] Prove that the surface area of the spherical zone between $x = a$ and $x = b$ ($-R \\le a < b \\le R$) equals $2\\pi R(b - a)$, depending ONLY on the width $b - a$ and not on the position of the slice.\n(b) [2m] Deduce the surface area of a spherical cap of height $h$, and compare it with the lateral area of the circumscribing cylinder of height $h$.`,
        solution: `(a) $y' = \\frac{-x}{\\sqrt{R^2 - x^2}}$, so $y\\sqrt{1 + (y')^2} = \\sqrt{R^2 - x^2}\\cdot\\frac{R}{\\sqrt{R^2 - x^2}} = R$. Therefore $S = 2\\pi\\int_a^b R\\,dx = 2\\pi R(b - a)$.\n(b) Setting $a = R - h, b = R$ gives $S_{\\text{cap}} = 2\\pi Rh$, which is identical to the lateral surface area $2\\pi Rh$ of the circumscribing cylinder of radius $R$ and height $h$.`
      },
      {
        num: 2, marks: 6, topic: 'Fixed-Point Iteration & Contraction Design',
        prompt: `The equation $x^3 + 4x^2 - 10 = 0$ has a unique root $\\alpha \\in (1, 2)$.\n(a) [3m] Determine whether each of the two fixed-point rearrangements $g_1(x) = \\frac{10}{x^2 + 4x}$ and $g_2(x) = \\sqrt{\\frac{10}{x + 4}}$ converges locally near $\\alpha \\approx 1.365$, justifying your conclusions.\n(b) [3m] Design a relaxation parameter $\\lambda$ so that $h(x) = x + \\lambda(x^3 + 4x^2 - 10)$ has superlinear ($h'(\\alpha) = 0$) convergence at $\\alpha$, and identify which standard numerical method this matches.`,
        solution: `(a) $g_1'(x) = \\frac{-10(2x+4)}{(x^2+4x)^2}$; at $x \\approx 1.365$, $|g_1'(\\alpha)| \\approx \\frac{67.3}{53.6} \\approx 1.26 > 1$, so $g_1$ diverges. $g_2'(x) = -\\frac{\\sqrt{10}}{2(x+4)^{3/2}}$; at $x \\approx 1.365$, $|g_2'(\\alpha)| \\approx 0.128 < 1$, so $g_2$ converges linearly.\n(b) $h'(\\alpha) = 1 + \\lambda f'(\\alpha) = 0 \\implies \\lambda = -\\frac{1}{f'(\\alpha)} = -\\frac{1}{3\\alpha^2 + 8\\alpha}$. Replacing constant $\\lambda$ by $-1/f'(x_n)$ yields Newton-Raphson's method.`
      },
      {
        num: 3, marks: 6, topic: 'Arc Length of a Cycloid & Parametric Surface',
        prompt: `One arch of a cycloid is given by $x = a(t - \\sin t)$, $y = a(1 - \\cos t)$ for $0 \\le t \\le 2\\pi$ ($a > 0$).\n(a) [3m] Show that the arc length of one full arch is $8a$.\n(b) [3m] Find the exact surface area formed when one arch is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) $ds = a\\sqrt{(1-\\cos t)^2 + \\sin^2 t}\\,dt = a\\sqrt{2 - 2\\cos t}\\,dt = 2a\\sin(t/2)\\,dt$ (since $\\sin(t/2) \\ge 0$ on $[0, 2\\pi]$). $L = \\int_0^{2\\pi} 2a\\sin(t/2)\\,dt = \\left[-4a\\cos(t/2)\\right]_0^{2\\pi} = 8a$.\n(b) $S = 2\\pi\\int_0^{2\\pi} a(1 - \\cos t) \\cdot 2a\\sin(t/2)\\,dt = 8\\pi a^2\\int_0^{2\\pi} \\sin^3(t/2)\\,dt$. Let $u = t/2$: $16\\pi a^2\\int_0^{\\pi} (1 - \\cos^2 u)\\sin u\\,du = 16\\pi a^2\\left[-\\cos u + \\frac{1}{3}\\cos^3 u\\right]_0^\\pi = \\frac{64\\pi a^2}{3}$.`
      },
      {
        num: 4, marks: 6, topic: 'Shell Volume of an Implicit / Inverse Region',
        prompt: `Let $f(x) = x^3 + x$ for $x \\ge 0$, and let $R$ be the region bounded by $y = f(x)$, the $y$-axis, and the horizontal line $y = 10$.\n(a) [3m] Without finding an explicit formula for $f^{-1}(y)$, find the exact volume when $R$ is rotated $2\\pi$ radians about the $y$-axis.\n(b) [3m] Find the exact volume when $R$ is rotated $2\\pi$ radians about the $x$-axis.`,
        solution: `(a) Note $f(2) = 10$. The region $R$ lies above $y = x^3 + x$ and below $y = 10$ for $x \\in [0, 2]$. By cylindrical shells about the $y$-axis: $V_y = 2\\pi\\int_0^2 x(10 - x^3 - x)\\,dx = 2\\pi\\left[5x^2 - \\frac{x^5}{5} - \\frac{x^3}{3}\\right]_0^2 = 2\\pi\\left(20 - \\frac{32}{5} - \\frac{8}{3}\\right) = \\frac{328\\pi}{15}$.\n(b) Rotating about the $x$-axis (washer method): $V_x = \\pi\\int_0^2 \\left(10^2 - (x^3 + x)^2\\right)dx = \\pi\\int_0^2 (100 - x^6 - 2x^4 - x^2)\\,dx = \\pi\\left[100x - \\frac{x^7}{7} - \\frac{2x^5}{5} - \\frac{x^3}{3}\\right]_0^2 = \\pi\\left(200 - \\frac{128}{7} - \\frac{64}{5} - \\frac{8}{3}\\right) = \\frac{17456\\pi}{105}$.`
      },
      {
        num: 5, marks: 6, topic: 'Richardson Extrapolation from Trapezium to Simpson',
        prompt: `For a smooth function $f$ on $[a, b]$, the Trapezium Rule with $n$ subintervals (step $h = \\frac{b-a}{n}$) has error expansion $T_n = I + C_1 h^2 + C_2 h^4 + \\dots$.\n(a) [3m] Eliminate the $O(h^2)$ error term using $T_n$ and $T_{2n}$, and prove that the resulting linear combination $\\frac{4T_{2n} - T_n}{3}$ is algebraically identical to Simpson's Rule $S_{2n}$.\n(b) [3m] Given $T_4 = 1.8961$ and $T_8 = 1.9742$ for $I = \\int_0^\\pi \\sin x\\,dx = 2$, compute $S_8$ via Richardson extrapolation, verify its accuracy, and estimate the ratio of errors $\\frac{I - T_4}{I - T_8}$.`,
        solution: `(a) $4T_{2n} - T_n = 4(I + C_1(h/2)^2 + O(h^4)) - (I + C_1 h^2 + O(h^4)) = 3I + O(h^4)$, so $\\frac{4T_{2n}-T_n}{3} = I + O(h^4)$. Comparing weights on $x_0, x_1, \\dots, x_{2n}$: endpoints get $\\frac{4(h/4) - h/2}{3} = \\frac{h/2}{3} = \\frac{h_{2n}}{3}$; odd nodes (only in $T_{2n}$) get $\\frac{4(h/2)}{3} = \\frac{4h_{2n}}{3}$; interior even nodes get $\\frac{4(h/2) - h}{3} = \\frac{2h_{2n}}{3}$, matching Simpson's weights $(1, 4, 2, 4, \\dots, 1)$.\n(b) $S_8 = \\frac{4(1.9742) - 1.8961}{3} = 2.00023$ (error $\\approx 2.3\\times 10^{-4}$). Ratio $\\frac{2 - 1.8961}{2 - 1.9742} = \\frac{0.1039}{0.0258} \\approx 4.03 \\approx 2^2$, confirming $O(h^2)$ convergence.`
      },
      {
        num: 6, marks: 6, topic: 'Secant-like Iteration & Root Multiplicity',
        prompt: `Consider the polynomial $f(x) = x^4 - 4x^3 + 6x^2 - 4x + 1 - \\epsilon$ where $\\epsilon > 0$ is very small (e.g. $\\epsilon = 10^{-8}$).\n(a) [2m] Rewrite $f(x)$ in factored form and find all real roots explicitly in terms of $\\epsilon$.\n(b) [4m] Explain why both the bisection method on $[0, 2]$ and standard Newton-Raphson starting at $x_0 = 2$ face severe numerical challenges as $\\epsilon \\to 0^+$. Specifically, compute the first Newton step from $x_0 = 2$ when $\\epsilon = 0$, and show that for $\\epsilon = 0$, $x_n - 1 = (3/4)^n (x_0 - 1)$.`,
        solution: `(a) $f(x) = (x - 1)^4 - \\epsilon = 0 \\implies x = 1 \\pm \\epsilon^{1/4}$ (for $\\epsilon = 10^{-8}$, roots are $0.99$ and $1.01$).\n(b) On $[0, 2]$, $f(0) = 1 - \\epsilon > 0$ and $f(2) = 1 - \\epsilon > 0$, so bisection cannot even start on $[0, 2]$ because there is no sign change! For Newton-Raphson at $\\epsilon = 0$: $f(x) = (x-1)^4, f'(x) = 4(x-1)^3$, so $x_{n+1} - 1 = (x_n - 1) - \\frac{(x_n - 1)^4}{4(x_n - 1)^3} = \\frac{3}{4}(x_n - 1)$. By induction, $x_n - 1 = (3/4)^n (x_0 - 1)$: convergence is slow linear (ratio $3/4$) instead of quadratic, and near $x = 1$ for tiny $\\epsilon$, $f'(x) \\approx 0$ causes catastrophic cancellation and slow steps.`
      },
      {
        num: 7, marks: 5, topic: 'Gabriel\'s Horn — Finite Volume, Infinite Surface Area',
        prompt: `The curve $y = \\frac{1}{x}$ for $1 \\le x \\le b$ ($b > 1$) is rotated $2\\pi$ radians about the $x$-axis.\n(a) [2m] Find the exact volume $V(b)$ enclosed, and evaluate $\\lim_{b\\to\\infty} V(b)$.\n(b) [3m] Prove that the curved surface area $S(b)$ satisfies $S(b) > 2\\pi\\ln b$, and deduce $\\lim_{b\\to\\infty} S(b)$.`,
        solution: `(a) $V(b) = \\pi\\int_1^b \\frac{1}{x^2}\\,dx = \\pi\\left(1 - \\frac{1}{b}\\right) \\to \\pi$ as $b \\to \\infty$.\n(b) $S(b) = 2\\pi\\int_1^b \\frac{1}{x}\\sqrt{1 + \\frac{1}{x^4}}\\,dx > 2\\pi\\int_1^b \\frac{1}{x}\\,dx = 2\\pi\\ln b$. As $b \\to \\infty$, $2\\pi\\ln b \\to \\infty$, so $\\lim_{b\\to\\infty} S(b) = \\infty$.`
      },
      {
        num: 8, marks: 5, topic: 'Simpson\'s Rule Error Bound & Step-Size Scaling',
        prompt: `For a four-times differentiable function $f$ on $[a, b]$, the error of Simpson's Rule with $n$ (even) subintervals satisfies $|E_S| \\le \\frac{(b-a)^5}{180 n^4}\\max_{x \\in [a, b]} |f^{(4)}(x)|$.\n(a) [3m] For $I = \\int_0^1 e^{-x}\\,dx$, find the smallest even integer $n$ guaranteed by this bound to achieve $|E_S| < 10^{-5}$.\n(b) [2m] If the step size $h$ is halved, by what factor does this error bound decrease? Compare this with the corresponding factor for the Trapezium Rule.`,
        solution: `(a) $f^{(4)}(x) = e^{-x}$ achieves its maximum value $1$ on $[0, 1]$ at $x = 0$. Requiring $\\frac{1}{180 n^4} < 10^{-5} \\implies n^4 > \\frac{100000}{180} \\approx 555.56 \\implies n > 4.855$. The smallest even integer is $n = 6$ ($6^4 = 1296 > 555.56$).\n(b) Since $|E_S| = O(h^4)$, halving $h$ reduces the error bound by a factor of $2^4 = 16$, compared with $2^2 = 4$ for the $O(h^2)$ Trapezium Rule.`
      },
      {
        num: 9, marks: 5, topic: 'Semicubical Parabola Arc Length & Shell Volume',
        prompt: `Consider the curve $y = x^{3/2}$ for $0 \\le x \\le 4$.\n(a) [3m] Find the exact arc length of the curve on $[0, 4]$.\n(b) [2m] The region bounded by $y = x^{3/2}$, $y = 0$, and $x = 4$ is rotated $2\\pi$ radians about the $y$-axis. Find the exact volume generated.`,
        solution: `(a) $y' = \\frac{3}{2}x^{1/2}$, so $1 + (y')^2 = 1 + \\frac{9}{4}x$. Thus $L = \\int_0^4 \\sqrt{1 + \\frac{9}{4}x}\\,dx = \\frac{4}{9}\\cdot\\frac{2}{3}\\left[\\left(1 + \\frac{9}{4}x\\right)^{3/2}\\right]_0^4 = \\frac{8}{27}(10\\sqrt{10} - 1)$.\n(b) By cylindrical shells: $V = 2\\pi\\int_0^4 x \\cdot x^{3/2}\\,dx = 2\\pi\\left[\\frac{2}{7}x^{7/2}\\right]_0^4 = \\frac{4\\pi}{7}\\cdot 128 = \\frac{512\\pi}{7}$.`
      }
    ]
  },

  // =========================================================================
  // 3. fm-9649-mvc — Multivariable Calculus (Functions of Two Variables, no Jacobian/Lagrange)
  // =========================================================================
  'fm-9649-mvc-a': {
    moduleId: 'fm-9649-mvc-a',
    baseModuleId: 'fm-9649-mvc',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3 Exam A',
    title: 'Multivariable Calculus (Functions of Two Variables) — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Tangent Planes & Normal Intersections',
        prompt: `A smooth surface $S$ has equation $z = f(x, y) = \\frac{k}{xy}$ ($x > 0, y > 0, k > 0$).\n(a) [3m] Find the equation of the tangent plane to $S$ at a general point $(a, b, c)$ on $S$.\n(b) [2m] Prove that the volume of the tetrahedron bounded by this tangent plane and the three coordinate planes $x = 0, y = 0, z = 0$ is independent of the chosen point $(a, b, c)$, and find this constant volume in terms of $k$.`,
        solution: `(a) $f_x = -\\frac{k}{x^2 y} = -\\frac{c}{a}$ and $f_y = -\\frac{k}{xy^2} = -\\frac{c}{b}$ at $(a, b, c)$ since $abc = k$. Tangent plane: $z - c = -\\frac{c}{a}(x - a) - \\frac{c}{b}(y - b)$, which simplifies to $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 3$.\n(b) The axis intercepts are $3a, 3b, 3c$. Volume of tetrahedron $= \\frac{1}{6}(3a)(3b)(3c) = \\frac{9}{2}abc = \\frac{9}{2}k$, independent of $(a, b, c)$.`
      },
      {
        num: 2, marks: 6, topic: '2D Chain Rule & Wave / Transport PDEs',
        prompt: `Let $u(x, y)$ be a twice continuously differentiable function. Introduce new variables $s = x + y$ and $t = x - y$, and write $u(x, y) = w(s, t)$.\n(a) [3m] Prove that $u_{xx} - u_{yy} = 4w_{st}$.\n(b) [3m] Hence find the general solution $u(x, y)$ to the PDE $u_{xx} - u_{yy} = 4(x^2 - y^2)$ subject to $u(x, 0) = 0$ and $u_y(x, 0) = 0$ for all $x \\in \\mathbb{R}$.`,
        solution: `(a) By chain rule: $u_x = w_s + w_t$, $u_y = w_s - w_t$. Differentiating again: $u_{xx} = w_{ss} + 2w_{st} + w_{tt}$ and $u_{yy} = w_{ss} - 2w_{st} + w_{tt}$. Subtracting gives $u_{xx} - u_{yy} = 4w_{st}$.\n(b) Since $x^2 - y^2 = st$, $4w_{st} = 4st \\implies w_{st} = st \\implies w(s, t) = \\frac{1}{4}s^2 t^2 + F(s) + G(t)$, so $u(x, y) = \\frac{1}{4}(x^2 - y^2)^2 + F(x+y) + G(x-y)$. At $y = 0$: $u(x,0) = \\frac{1}{4}x^4 + F(x) + G(x) = 0$ and $u_y(x,0) = F'(x) - G'(x) = 0 \\implies F(x) - G(x) = C$. Thus $F(x) = -\\frac{1}{8}x^4 + \\frac{C}{2}$, $G(x) = -\\frac{1}{8}x^4 - \\frac{C}{2}$, giving $u(x, y) = \\frac{1}{4}(x^2-y^2)^2 - \\frac{1}{8}(x+y)^4 - \\frac{1}{8}(x-y)^4 = -2x^2 y^2$.`
      },
      {
        num: 3, marks: 6, topic: 'Classification of Stationary Points & Hessian Test',
        prompt: `Consider $f(x, y) = x^3 + y^3 - 3axy$, where $a > 0$ is a constant.\n(a) [3m] Find all stationary points of $f(x, y)$ in terms of $a$.\n(b) [3m] Classify every stationary point of $f$, and explain geometrically why $f$ has no global maximum or global minimum on $\\mathbb{R}^2$.`,
        solution: `(a) $f_x = 3x^2 - 3ay = 0 \\implies y = x^2/a$; $f_y = 3y^2 - 3ax = 0 \\implies x^4/a^2 - ax = 0 \\implies x(x^3 - a^3) = 0$. Stationary points: $(0, 0)$ and $(a, a)$.\n(b) $f_{xx} = 6x, f_{yy} = 6y, f_{xy} = -3a$, so $D = 36xy - 9a^2$. At $(0, 0)$: $D = -9a^2 < 0 \\implies$ saddle point. At $(a, a)$: $D = 27a^2 > 0$ and $f_{xx} = 6a > 0 \\implies$ strict local minimum ($f(a,a) = -a^3$). Along $y = 0$, $f(x, 0) = x^3 \\to \\pm\\infty$ as $x \\to \\pm\\infty$, so no global extrema exist.`
      },
      {
        num: 4, marks: 6, topic: 'Euler\'s Theorem for Homogeneous Functions',
        prompt: `A smooth function $f(x, y)$ is called homogeneous of degree $n$ if $f(tx, ty) = t^n f(x, y)$ for all $t > 0$ and all $(x, y)$ in its domain.\n(a) [2m] Differentiate $f(tx, ty) = t^n f(x, y)$ with respect to $t$ and set $t = 1$ to prove Euler's identity: $x f_x + y f_y = n f$.\n(b) [4m] Differentiate again to prove $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n - 1)f$, and use this to evaluate $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy}$ at $(x, y)$ for $u(x, y) = \\arctan\\!\\left(\\frac{x^3 + y^3}{x - y}\\right)$ ($x \\neq y$).`,
        solution: `(a) $\\frac{d}{dt}f(tx, ty) = x f_x(tx, ty) + y f_y(tx, ty) = n t^{n-1} f(x, y)$. Setting $t = 1$ gives $x f_x + y f_y = n f$.\n(b) Differentiating $x f_x(tx,ty) + y f_y(tx,ty) = n t^{n-1} f(x,y)$ w.r.t. $t$ and setting $t = 1$ yields $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$. For $u$, let $z = \\tan u = \\frac{x^3 + y^3}{x - y}$, which is homogeneous of degree $2$. By (a): $x z_x + y z_y = 2z \\implies (x u_x + y u_y)\\sec^2 u = 2\\tan u \\implies x u_x + y u_y = \\sin 2u$. Applying $x\\partial_x + y\\partial_y$ to both sides: $x u_x + x^2 u_{xx} + xy u_{xy} + y u_y + xy u_{xy} + y^2 u_{yy} = 2\\cos(2u)(x u_x + y u_y) = 2\\cos 2u \\sin 2u$, so $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = \\sin 2u(2\\cos 2u - 1)$.`
      },
      {
        num: 5, marks: 6, topic: 'Directional Derivatives, Gradient & Steepest Descent',
        prompt: `The temperature on a metal plate is $T(x, y) = 100 e^{-(x^2 + 2y^2)/4}$.\n(a) [3m] At the point $P(1, 1)$, find the exact rate of change of $T$ in the direction towards the point $Q(4, -3)$, and find the unit vector in the direction of steepest increase.\n(b) [3m] A heat-seeking bug starts at $(1, 1)$ and always moves in the direction of $\\nabla T$. Set up a differential equation $\\frac{dy}{dx}$ for its path and find the exact Cartesian equation of its trajectory.`,
        solution: `(a) $\\nabla T = T\\cdot\\left(-\\frac{x}{2}, -y\\right)$. At $P(1, 1)$, $T(1,1) = 100e^{-3/4}$ and $\\nabla T(1,1) = 100e^{-3/4}(-\\frac{1}{2}, -1)$. Unit vector towards $Q$: $\\mathbf{u} = \\frac{(3, -4)}{5}$. Directional derivative $D_{\\mathbf{u}} T = 100e^{-3/4}\\frac{-3/2 + 4}{5} = 50e^{-3/4}$. Steepest increase unit vector: $\\frac{(-1, -2)}{\\sqrt{5}}$.\n(b) Moving along $\\nabla T$ means $\\frac{dy}{dx} = \\frac{T_y}{T_x} = \\frac{-y}{-x/2} = \\frac{2y}{x}$. Separating variables: $\\frac{dy}{y} = \\frac{2\\,dx}{x} \\implies \\ln|y| = 2\\ln|x| + C \\implies y = kx^2$. Passing through $(1, 1)$ gives $k = 1$, so the trajectory is the parabola $y = x^2$ (for $0 < x \\le 1$, heading to $(0, 0)$).`
      },
      {
        num: 6, marks: 6, topic: 'Constrained Optimisation on a Boundary (Direct Substitution)',
        prompt: `Find the global maximum and global minimum values of $f(x, y) = x^2 + 2y^2 - 2x$ on the closed disc $D = \\{(x, y) : x^2 + y^2 \\le 4\\}$ without using Lagrange multipliers.\n(a) [2m] Find and classify any stationary points of $f$ in the interior $x^2 + y^2 < 4$.\n(b) [4m] Optimise $f$ along the boundary circle $x^2 + y^2 = 4$, and state the exact global maximum and minimum values of $f$ on $D$ together with all points where they occur.`,
        solution: `(a) $f_x = 2x - 2 = 0 \\implies x = 1$; $f_y = 4y = 0 \\implies y = 0$. Since $1^2 + 0^2 = 1 < 4$, $(1, 0)$ is in the interior with $f(1, 0) = -1$ ($D = 8 > 0, f_{xx} = 2 > 0$, local min).\n(b) On $x^2 + y^2 = 4$ ($x \\in [-2, 2]$), $g(x) = x^2 + 2(4 - x^2) - 2x = 8 - 2x - x^2 = 9 - (x + 1)^2$. Maximum of $g(x)$ on $[-2, 2]$ is $9$ at $x = -1$, giving $y = \\pm\\sqrt{3}$. Minimum of $g(x)$ on $[-2, 2]$ is at endpoint $x = 2$, giving $g(2) = 0$ at $(2, 0)$ (and $g(-2) = 8$). Comparing interior and boundary: global maximum is $9$ at $(-1, \\sqrt{3})$ and $(-1, -\\sqrt{3})$; global minimum is $-1$ at $(1, 0)$.`
      },
      {
        num: 7, marks: 5, topic: 'Mixed Partial Symmetry & Existence of a Potential Function',
        prompt: `Consider two pairs of smooth functions on $\\mathbb{R}^2$:\n  (i) $P(x, y) = 2xy + \\cos y$, $Q(x, y) = x^2 - x\\sin y + 3y^2$;\n  (ii) $R(x, y) = x^2 y$, $S(x, y) = xy^2$.\n(a) [3m] Find a twice continuously differentiable function $f(x, y)$ such that $f_x = P$, $f_y = Q$, and $f(0, 0) = 1$.\n(b) [2m] Prove that NO twice continuously differentiable function $g(x, y)$ satisfies both $g_x = R$ and $g_y = S$ on $\\mathbb{R}^2$.`,
        solution: `(a) Integrating $f_x = 2xy + \\cos y$ w.r.t. $x$: $f(x, y) = x^2 y + x\\cos y + h(y)$. Then $f_y = x^2 - x\\sin y + h'(y) = x^2 - x\\sin y + 3y^2 \\implies h'(y) = 3y^2 \\implies h(y) = y^3 + C$. From $f(0, 0) = 1$, $C = 1$, so $f(x, y) = x^2 y + x\\cos y + y^3 + 1$.\n(b) If such a $g$ existed, symmetry of mixed partial derivatives (Clairaut's theorem) would require $g_{xy} = g_{yx}$, i.e. $R_y = S_x$. Here $R_y = x^2$ whereas $S_x = y^2$, which are not identically equal on $\\mathbb{R}^2$ — contradiction.`
      },
      {
        num: 8, marks: 5, topic: 'Tangent Plane Approximation & Convexity Error Sign',
        prompt: `Let $f(x, y) = \\sqrt{x^2 + y^2 + 6}$.\n(a) [3m] Find the equation of the tangent plane to $z = f(x, y)$ at $(1, 3, f(1, 3))$, and use it to estimate $\\sqrt{(1.04)^2 + (2.97)^2 + 6}$.\n(b) [2m] Compute the exact value of $f(1.04, 2.97)$ to $5$ decimal places, and justify geometrically why the linear approximation is a slight underestimate.`,
        solution: `(a) $f(1, 3) = \\sqrt{16} = 4$. $f_x = \\frac{x}{z} = \\frac{1}{4}$ and $f_y = \\frac{y}{z} = \\frac{3}{4}$ at $(1, 3, 4)$. Tangent plane: $z = 4 + \\frac{1}{4}(x - 1) + \\frac{3}{4}(y - 3)$. Estimate: $4 + \\frac{1}{4}(0.04) + \\frac{3}{4}(-0.03) = 4 + 0.01 - 0.0225 = 3.9875$.\n(b) Exact value: $\\sqrt{1.0816 + 8.8209 + 6} = \\sqrt{15.9025} \\approx 3.98779$. Since $z = \\sqrt{x^2 + y^2 + 6}$ is the upper sheet of a two-sheeted hyperboloid ($f_{xx} = \\frac{y^2+6}{z^3} > 0$, $D = \\frac{6}{z^4} > 0$), the surface is strictly convex and lies strictly above every tangent plane.`
      },
      {
        num: 9, marks: 5, topic: 'Chain Rule Along a Spiral Trajectory',
        prompt: `A particle moves along the curve $x(t) = e^t\\cos t$, $y(t) = e^t\\sin t$ ($t \\ge 0$) in a scalar field $V(x, y) = \\ln(x^2 + y^2) + \\arctan\\!\\left(\\frac{y}{x}\\right)$ (defined for $x > 0$).\n(a) [3m] Use the multivariable chain rule to compute $\\frac{dV}{dt}$ at $t = 0$.\n(b) [2m] Express $V(x(t), y(t))$ directly as a function of $t$ for $0 \\le t < \\frac{\\pi}{2}$, and verify that $\\frac{dV}{dt}$ is constant throughout this interval.`,
        solution: `(a) $V_x = \\frac{2x - y}{x^2 + y^2}$, $V_y = \\frac{2y + x}{x^2 + y^2}$. At $t = 0$: $(x, y) = (1, 0)$, $x'(0) = 1$, $y'(0) = 1$, so $V_x(1, 0) = 2$ and $V_y(1, 0) = 1$. Hence $\\frac{dV}{dt}\\big|_{t=0} = 2(1) + 1(1) = 3$.\n(b) For $0 \\le t < \\frac{\\pi}{2}$: $x^2 + y^2 = e^{2t}$ and $\\frac{y}{x} = \\tan t$, so $V(x(t), y(t)) = \\ln(e^{2t}) + t = 3t$, confirming $\\frac{dV}{dt} = 3$ identically.`
      }
    ]
  },

  'fm-9649-mvc-b': {
    moduleId: 'fm-9649-mvc-b',
    baseModuleId: 'fm-9649-mvc',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3 Exam B',
    title: 'Multivariable Calculus (Functions of Two Variables) — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Polar Laplacian Transformation',
        prompt: `Let $u(x, y)$ be twice continuously differentiable, and let $x = r\\cos\\theta$, $y = r\\sin\\theta$ ($r > 0$).\n(a) [3m] Express $u_r$ and $u_\\theta$ in terms of $u_x, u_y$, and invert the linear system to express $u_x, u_y$ in terms of $u_r, u_\\theta$.\n(b) [2m] Prove that $u_x^2 + u_y^2 = u_r^2 + \\frac{1}{r^2}u_\\theta^2$.`,
        solution: `(a) $u_r = u_x\\cos\\theta + u_y\\sin\\theta$, $\\frac{1}{r}u_\\theta = -u_x\\sin\\theta + u_y\\cos\\theta$. Since the transformation matrix is orthogonal (rotation by $\\theta$), inverting gives $u_x = u_r\\cos\\theta - \\frac{1}{r}u_\\theta\\sin\\theta$ and $u_y = u_r\\sin\\theta + \\frac{1}{r}u_\\theta\\cos\\theta$.\n(b) Squaring and adding: $u_x^2 + u_y^2 = u_r^2(\\cos^2\\theta + \\sin^2\\theta) + \\frac{1}{r^2}u_\\theta^2(\\sin^2\\theta + \\cos^2\\theta) + 0 = u_r^2 + \\frac{1}{r^2}u_\\theta^2$.`
      },
      {
        num: 2, marks: 6, topic: 'Implicit Differentiation & Surface Normals',
        prompt: `A surface $S$ is defined implicitly by $x^3 + y^3 + z^3 - 3xyz = 1$.\n(a) [3m] Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ in terms of $x, y, z$, stating the condition for these partial derivatives to exist.\n(b) [3m] Find all points on $S$ where the tangent plane is horizontal (parallel to the $xy$-plane).`,
        solution: `(a) Differentiating w.r.t. $x$: $3x^2 + 3z^2 z_x - 3yz - 3xy z_x = 0 \\implies z_x = \\frac{yz - x^2}{z^2 - xy}$. By symmetry, $z_y = \\frac{xz - y^2}{z^2 - xy}$, valid whenever $z^2 \\neq xy$.\n(b) Horizontal tangent plane requires $z_x = z_y = 0$ and $z^2 \\neq xy$, so $x^2 = yz$ and $y^2 = xz$. Multiplying: $x^2 y^2 = xyz^2 \\implies xy(xy - z^2) = 0$. Since $z^2 \\neq xy$, we must have $xy = 0$. If $x = 0$, $y^2 = 0 \\implies y = 0$, and the surface equation gives $z^3 = 1 \\implies z = 1$ (valid since $z^2 = 1 \\neq 0$). Thus the unique point is $(0, 0, 1)$.`
      },
      {
        num: 3, marks: 5, topic: 'Linear Approximation & Propagated Relative Error',
        prompt: `The period $T$ of a physical pendulum depends on its length $L$ and gravity $g$ via $T(L, g) = 2\\pi\\sqrt{\\frac{L}{g}}$.\n(a) [2m] Express the approximate percentage error $\\frac{\\Delta T}{T}$ in terms of $\\frac{\\Delta L}{L}$ and $\\frac{\\Delta g}{g}$.\n(b) [3m] If $L$ is measured with a maximum error of $\\pm 0.6\\%$ and $g$ is measured with a maximum error of $\\pm 0.4\\%$, find the maximum possible percentage error in $T$, and determine whether $T$ is more sensitive to a $1\\%$ error in $L$ or in $g$ — or equally sensitive.`,
        solution: `(a) $\\ln T = \\ln(2\\pi) + \\frac{1}{2}\\ln L - \\frac{1}{2}\\ln g \\implies \\frac{dT}{T} = \\frac{1}{2}\\frac{dL}{L} - \\frac{1}{2}\\frac{dg}{g}$. Thus $\\frac{\\Delta T}{T} \\approx \\frac{1}{2}\\frac{\\Delta L}{L} - \\frac{1}{2}\\frac{\\Delta g}{g}$.\n(b) Worst-case magnitude: $\\left|\\frac{\\Delta T}{T}\\right| \\le \\frac{1}{2}(0.6\\%) + \\frac{1}{2}(0.4\\%) = 0.5\\%$. Since both partial elasticities have magnitude $\\frac{1}{2}$, $T$ is equally sensitive to a $1\\%$ relative error in $L$ or in $g$.`
      },
      {
        num: 4, marks: 6, topic: 'Degenerate Hessian & Direct Local Analysis',
        prompt: `Consider the three surfaces near the origin $(0, 0)$:\n(i) $f(x, y) = x^4 + y^4 - 2x^2 y^2$,\n(ii) $g(x, y) = x^2 - 2xy^2 + y^4 - y^5$,\n(iii) $h(x, y) = x^2 + y^4$.\n(a) [2m] Show that $(0, 0)$ is a stationary point of all three functions and that the Hessian determinant $D = 0$ at $(0, 0)$ for each.\n(b) [4m] Classify $(0, 0)$ for each of $f, g, h$ (strict local min, non-strict local min, or saddle) by direct algebraic analysis along curves through the origin.`,
        solution: `(a) For all three, first partials vanish at $(0,0)$. For $f$, all second partials are $0 \\implies D = 0$. For $g$ and $h$, $z_{xx} = 2, z_{xy} = 0, z_{yy} = 0 \\implies D = 2\\cdot 0 - 0 = 0$.\n(b) (i) $f(x, y) = (x^2 - y^2)^2 \\ge 0 = f(0,0)$ everywhere, with $f = 0$ along $y = \\pm x$: non-strict local (and global) minimum.\n(ii) $g(x, y) = (x - y^2)^2 - y^5$. Along $y = 0$, $g(x, 0) = x^2 > 0$. Along the parabola $x = y^2$, $g(y^2, y) = -y^5$, which takes both positive (for $y < 0$) and negative (for $y > 0$) values arbitrarily close to $(0, 0)$: saddle point!\n(iii) $h(x, y) = x^2 + y^4 > 0$ for all $(x, y) \\neq (0, 0)$: strict local (and global) minimum.`
      },
      {
        num: 5, marks: 6, topic: 'Level Curves, Orthogonality & Exact Differentials',
        prompt: `Let $f(x, y) = x^3 - 3xy^2$ and $g(x, y) = 3x^2 y - y^3$.\n(a) [3m] Prove that $\\nabla f \\cdot \\nabla g = 0$ at every point $(x, y) \\in \\mathbb{R}^2$, and explain geometrically what this implies about the level curves $f(x, y) = c_1$ and $g(x, y) = c_2$.\n(b) [3m] Prove that both $f$ and $g$ satisfy Laplace's equation $u_{xx} + u_{yy} = 0$, and show that $f$ cannot have any local maximum or local minimum anywhere on $\\mathbb{R}^2$.`,
        solution: `(a) $\\nabla f = (3x^2 - 3y^2, -6xy)$ and $\\nabla g = (6xy, 3x^2 - 3y^2)$. Dot product $= 18xy(x^2-y^2) - 18xy(x^2-y^2) = 0$. Since gradients are normal to level curves, every level curve of $f$ intersects every level curve of $g$ orthogonally (away from $(0,0)$).\n(b) $f_{xx} = 6x, f_{yy} = -6x \\implies f_{xx} + f_{yy} = 0$ (similarly $g_{xx} + g_{yy} = 6y - 6y = 0$). For any stationary point of $f$, $f_{xx} = -f_{yy}$, so $D = f_{xx}f_{yy} - f_{xy}^2 = -f_{xx}^2 - f_{xy}^2 \\le 0$. The only stationary point is $(0,0)$, where $f(r\\cos\\theta, r\\sin\\theta) = r^3\\cos 3\\theta$ changes sign around the origin, so $(0,0)$ is a monkey saddle — no local extrema exist.`
      },
      {
        num: 6, marks: 6, topic: 'Shortest Distance to a Curve via Two-Variable Optimisation',
        prompt: `Let $S$ be the surface $z^2 = 1 + x^2 + y^2$ (a two-sheeted hyperboloid), and let $P(2, 0, 0)$ be a point in $\\mathbb{R}^3$.\n(a) [3m] Write the squared distance $F(x, y)$ from $P$ to a point $(x, y, z) \\in S$ solely as a function of $(x, y)$, and find all stationary points of $F(x, y)$.\n(b) [3m] Verify that your stationary point gives the global minimum of $F(x, y)$, and hence find the exact shortest distance from $P(2, 0, 0)$ to $S$ and the closest points on $S$.`,
        solution: `(a) $F(x, y) = (x - 2)^2 + y^2 + z^2 = (x - 2)^2 + y^2 + (1 + x^2 + y^2) = 2x^2 - 4x + 2y^2 + 5$. Setting partials to $0$: $F_x = 4x - 4 = 0 \\implies x = 1$; $F_y = 4y = 0 \\implies y = 0$. Unique stationary point $(1, 0)$.\n(b) Completing the square: $F(x, y) = 2(x - 1)^2 + 2y^2 + 3 \\ge 3$, with equality iff $(x, y) = (1, 0)$. Hence the global minimum squared distance is $3$, shortest distance is $\\sqrt{3}$, achieved at $(1, 0, \\sqrt{2})$ and $(1, 0, -\\sqrt{2})$.`
      },
      {
        num: 7, marks: 5, topic: 'Optimal Open-Top Tank Design (Two-Variable Extrema)',
        prompt: `An open-top rectangular tank of fixed volume $V = 64\\text{ m}^3$ has base dimensions $x \\times y$ and height $z$ ($x, y, z > 0$). The base material costs twice as much per square metre as the side-wall material.\n(a) [3m] Express the total material cost $C(x, y)$ (taking side-wall cost as $1$ unit per $\\text{m}^2$) in terms of $x$ and $y$, and find the unique stationary point.\n(b) [2m] Use the second-derivative test to verify that this stationary point is a strict local minimum, and state the optimal dimensions $(x, y, z)$.`,
        solution: `(a) $z = \\frac{64}{xy}$, so $C(x, y) = 2xy + 2(x + y)\\frac{64}{xy} = 2xy + \\frac{128}{y} + \\frac{128}{x}$. Setting $C_x = 2y - \\frac{128}{x^2} = 0$ and $C_y = 2x - \\frac{128}{y^2} = 0$ gives $x^2 y = xy^2 = 64 \\implies x = y = 4$.\n(b) At $(4, 4)$: $C_{xx} = \\frac{256}{x^3} = 4 > 0$, $C_{yy} = \\frac{256}{y^3} = 4$, $C_{xy} = 2$. Thus $D = 16 - 4 = 12 > 0$, confirming a strict local minimum at $(x, y, z) = (4, 4, 4)$.`
      },
      {
        num: 8, marks: 5, topic: 'Gradient, Steepest Ascent & Zero-Rate Directions',
        prompt: `Let $f(x, y) = x^2 y - y^3$.\n(a) [3m] At the point $P(2, 1)$, find $\\nabla f(2, 1)$ and the exact maximum possible rate of change of $f$ at $P$.\n(b) [2m] Find the two unit vectors $\\mathbf{u}$ at $P(2, 1)$ along which the directional derivative $D_{\\mathbf{u}} f(2, 1) = 0$, and describe their geometric relationship to the level curve $f(x, y) = 3$.`,
        solution: `(a) $f_x = 2xy$, $f_y = x^2 - 3y^2$, so $\\nabla f(2, 1) = (4, 1)$. Maximum rate of change is $\\|\\nabla f(2, 1)\\| = \\sqrt{4^2 + 1^2} = \\sqrt{17}$.\n(b) $D_{\\mathbf{u}} f = (4, 1)\\cdot\\mathbf{u} = 0 \\implies \\mathbf{u} = \\pm\\frac{1}{\\sqrt{17}}(1, -4)$. These unit vectors are tangent to the level curve $f(x, y) = 3$ at $(2, 1)$ (orthogonal to $\\nabla f$).`
      },
      {
        num: 9, marks: 6, topic: 'First-Order Transport PDE via Change of Variables',
        prompt: `Let $u(x, t)$ be a continuously differentiable function satisfying the first-order PDE $u_t + c u_x = 0$, where $c > 0$ is a constant.\n(a) [3m] Introduce new variables $\\xi = x - ct$ and $\\eta = t$, and write $u(x, t) = v(\\xi, \\eta)$. Prove that the PDE transforms into $v_\\eta = 0$.\n(b) [3m] Deduce the general solution $u(x, t)$, find the unique solution satisfying $u(x, 0) = \\frac{1}{1 + x^2}$ for all $x \\in \\mathbb{R}$, and describe geometrically how this profile evolves as $t$ increases.`,
        solution: `(a) By chain rule: $u_x = v_\\xi\\cdot 1 + v_\\eta\\cdot 0 = v_\\xi$, and $u_t = v_\\xi(-c) + v_\\eta\\cdot 1 = -c v_\\xi + v_\\eta$. Substituting gives $u_t + c u_x = v_\\eta = 0$.\n(b) $v_\\eta = 0 \\implies v(\\xi, \\eta) = F(\\xi)$, so $u(x, t) = F(x - ct)$ for any differentiable function $F$. Setting $t = 0$: $F(x) = \\frac{1}{1 + x^2}$, hence $u(x, t) = \\frac{1}{1 + (x - ct)^2}$. As $t$ increases, the pulse translates rigidly in the positive $x$-direction at constant speed $c$.`
      }
    ]
  },

  // =========================================================================
  // 4. fm-9649-linalg-rec-de — Linear Algebra, Recurrence Relations & Further DEs
  // =========================================================================
  'fm-9649-linalg-rec-de-a': {
    moduleId: 'fm-9649-linalg-rec-de-a',
    baseModuleId: 'fm-9649-linalg-rec-de',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-4 Exam A',
    title: 'Linear Algebra, Recurrence Relations & Further DEs — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Eigenvalues, Diagonalisation & Matrix Powers',
        prompt: `Let $A = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}$.\n(a) [3m] Find the eigenvalues and eigenvectors of $A$, and write $A = P D P^{-1}$.\n(b) [2m] Hence find a closed-form expression for $A^n$, and prove that $\\lim_{n\\to\\infty} \\frac{1}{3^n} A^n$ exists and is a rank-1 projection (up to a scalar multiple).`,
        solution: `(a) Characteristic polynomial $(4-\\lambda)(1-\\lambda) + 2 = \\lambda^2 - 5\\lambda + 6 = (\\lambda - 3)(\\lambda - 2) = 0$. For $\\lambda = 3$: $\\mathbf{v}_1 = (2, 1)^\\top$. For $\\lambda = 2$: $\\mathbf{v}_2 = (1, 1)^\\top$. So $P = \\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, $P^{-1} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$, $D = \\operatorname{diag}(3, 2)$.\n(b) $A^n = P\\operatorname{diag}(3^n, 2^n)P^{-1} = \\begin{pmatrix} 2\\cdot 3^n - 2^n & -2\\cdot 3^n + 2\\cdot 2^n \\\\ 3^n - 2^n & -3^n + 2\\cdot 2^n \\end{pmatrix}$. Dividing by $3^n$ and letting $n \\to \\infty$ (since $(2/3)^n \\to 0$) gives $L = \\begin{pmatrix} 2 & -2 \\\\ 1 & -1 \\end{pmatrix}$. Note $L^2 = \\begin{pmatrix} 2 & -2 \\\\ 1 & -1 \\end{pmatrix} = L$, so $L$ is literally an idempotent (oblique projection) of rank $1$.`
      },
      {
        num: 2, marks: 6, topic: 'Vector Spaces, Null Space & Column Space Geometry',
        prompt: `Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be the linear transformation represented by $M = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 4 & -2 \\\\ -1 & -2 & 1 \\end{pmatrix}$.\n(a) [3m] Find bases for the range (column space) $\\operatorname{Im}(T)$ and the kernel (null space) $\\ker(T)$, and verify the Rank-Nullity Theorem.\n(b) [3m] Determine all vectors $\\mathbf{b} = (b_1, b_2, b_3)^\\top$ for which $M\\mathbf{x} = \\mathbf{b}$ is consistent, and prove that $M^2 = kM$ for a constant $k$ to be found. Deduce all eigenvalues of $M$ without expanding $\\det(M - \\lambda I)$.`,
        solution: `(a) All rows are multiples of $(1, 2, -1)$, so $\\operatorname{rank}(M) = 1$. $\\operatorname{Im}(T) = \\operatorname{span}\\{(1, 2, -1)^\\top\\}$ (dim 1). $\\ker(T)$: $x + 2y - z = 0 \\implies$ basis $\\{(-2, 1, 0)^\\top, (1, 0, 1)^\\top\\}$ (dim 2). Rank + Nullity $= 1 + 2 = 3$.\n(b) Consistent iff $\\mathbf{b} \\in \\operatorname{Im}(T)$, i.e. $b_2 = 2b_1$ and $b_3 = -b_1$. Notice $M = \\mathbf{u}\\mathbf{v}^\\top$ with $\\mathbf{u} = (1, 2, -1)^\\top$ and $\\mathbf{v} = (1, 2, -1)^\\top$, so $M^2 = \\mathbf{u}(\\mathbf{v}^\\top\\mathbf{u})\\mathbf{v}^\\top = (1 + 4 + 1)M = 6M$ ($k = 6$). Since $M\\mathbf{x} = \\lambda\\mathbf{x} \\implies M^2\\mathbf{x} = 6M\\mathbf{x} \\implies \\lambda(\\lambda - 6) = 0$, the eigenvalues are $\\lambda = 0$ (multiplicity 2, from $\\ker(T)$) and $\\lambda = 6$ (multiplicity 1, eigenvector $\\mathbf{u}$).`
      },
      {
        num: 3, marks: 6, topic: 'Non-Homogeneous Second-Order Recurrence & Long-Term Behaviour',
        prompt: `A sequence $(u_n)$ satisfies $u_{n+2} - 4u_{n+1} + 4u_n = 2^n$ for $n \\ge 0$, with $u_0 = 1$ and $u_1 = 2$.\n(a) [4m] Solve the recurrence relation completely to obtain an explicit formula for $u_n$.\n(b) [2m] Explain why a trial particular solution of the form $A\\cdot 2^n$ or $An\\cdot 2^n$ fails, and compute $\\lim_{n\\to\\infty} \\frac{u_n}{n^2 2^n}$.`,
        solution: `(a) Auxiliary equation $r^2 - 4r + 4 = (r - 2)^2 = 0$ has double root $r = 2$, so homogeneous solution is $u_n^{(h)} = (A + Bn)2^n$. Because $2$ is a root of multiplicity 2, try $u_n^{(p)} = C n^2 2^n$. Substituting: $C[(n+2)^2 2^{n+2} - 4(n+1)^2 2^{n+1} + 4n^2 2^n] = 2^n \\implies C\\cdot 2^n[4(n^2+4n+4) - 8(n^2+2n+1) + 4n^2] = 2^n \\implies 8C = 1 \\implies C = \\frac{1}{8}$. Thus $u_n = \\left(A + Bn + \\frac{1}{8}n^2\\right)2^n$. From $u_0 = 1 \\implies A = 1$; $u_1 = (1 + B + \\frac{1}{8})2 = 2 \\implies B = -\\frac{1}{8}$. Hence $u_n = \\left(1 - \\frac{n}{8} + \\frac{n^2}{8}\\right)2^n$.\n(b) Both $2^n$ and $n2^n$ lie in the homogeneous solution space (annihilated by the LHS operator), so resonance forces multiplication by $n^2$. Clearly $\\lim_{n\\to\\infty} \\frac{u_n}{n^2 2^n} = \\frac{1}{8}$.`
      },
      {
        num: 4, marks: 6, topic: 'Logistic Differential Equation with Constant Harvesting',
        prompt: `A fish population $P(t)$ (in thousands) obeys the harvested logistic model $\\frac{dP}{dt} = P(4 - P) - h$, where $h > 0$ is the constant harvesting rate.\n(a) [2m] Find the critical harvesting threshold $h_c$ above which the population collapses to extinction regardless of $P(0)$, and classify the equilibrium points when $0 < h < h_c$.\n(b) [4m] Set $h = 3$. Solve the differential equation explicitly given $P(0) = 2$, and find the exact time $t$ at which $P(t) = 2.5$.`,
        solution: `(a) $f(P) = -P^2 + 4P - h = 4 - h - (P - 2)^2$. For $h > 4$, $f(P) < 0$ for all $P$, so $P(t) \\to 0$ in finite time; thus $h_c = 4$. For $0 < h < 4$, equilibria are $P_\\pm = 2 \\pm \\sqrt{4 - h}$: $P_-$ is unstable (tipping point) and $P_+$ is asymptotically stable.\n(b) For $h = 3$: $\\frac{dP}{dt} = -(P - 1)(P - 3)$. Separating variables: $\\left(\\frac{1}{P - 1} - \\frac{1}{P - 3}\\right)dP = 2\\,dt \\implies \\ln\\left|\\frac{P - 1}{3 - P}\\right| = 2t + C$. At $t = 0, P = 2$: $\\ln(1) = 0 \\implies C = 0$. Since $1 < P < 3$, $\\frac{P - 1}{3 - P} = e^{2t} \\implies P(t) = \\frac{3e^{2t} + 1}{e^{2t} + 1}$. Setting $P = 2.5$: $\\frac{1.5}{0.5} = 3 = e^{2t} \\implies t = \\frac{1}{2}\\ln 3$.`
      },
      {
        num: 5, marks: 6, topic: 'Second-Order Linear ODE with Resonance & Reduction',
        prompt: `Consider the forced oscillator ODE $y'' + 2y' + 5y = 10\\cos t$ with $y(0) = 0$ and $y'(0) = 0$.\n(a) [4m] Find the exact solution $y(t)$.\n(b) [2m] Identify the transient part and steady-state part of $y(t)$, and express the steady-state oscillation in the form $R\\cos(t - \\alpha)$ ($R > 0, 0 < \\alpha < \\frac{\\pi}{2}$).`,
        solution: `(a) Characteristic equation $r^2 + 2r + 5 = 0 \\implies r = -1 \\pm 2i$, so $y_h = e^{-t}(A\\cos 2t + B\\sin 2t)$. Try $y_p = C\\cos t + D\\sin t$: $(-C + 2D + 5C)\\cos t + (-D - 2C + 5D)\\sin t = 10\\cos t \\implies 4C + 2D = 10, -2C + 4D = 0 \\implies C = 2, D = 1$. General solution: $y(t) = e^{-t}(A\\cos 2t + B\\sin 2t) + 2\\cos t + \\sin t$. $y(0) = 0 \\implies A = -2$. $y'(0) = -A + 2B + 1 = 0 \\implies 2 + 2B + 1 = 0 \\implies B = -\\frac{3}{2}$. Thus $y(t) = -e^{-t}\\left(2\\cos 2t + \\frac{3}{2}\\sin 2t\\right) + 2\\cos t + \\sin t$.\n(b) Transient: $-e^{-t}(2\\cos 2t + \\frac{3}{2}\\sin 2t) \\to 0$ as $t \\to \\infty$. Steady-state: $2\\cos t + \\sin t = \\sqrt{5}\\cos(t - \\alpha)$ where $\\alpha = \\arctan(1/2)$.`
      },
      {
        num: 6, marks: 5, topic: 'Euler vs Improved Euler (Heun) Error Analysis',
        prompt: `Consider the IVP $\\frac{dy}{dt} = y$, $y(0) = 1$, with exact solution $y(t) = e^t$, solved on $[0, 1]$ with uniform step size $h = \\frac{1}{n}$.\n(a) [2m] Find closed-form expressions for the numerical approximations $y_n^{(\\text{E})}$ (Euler's method) and $y_n^{(\\text{IE})}$ (Improved Euler / Heun's method) at $t = 1$ in terms of $n$.\n(b) [3m] Prove that the global error at $t = 1$ is $O(h)$ for Euler's method and $O(h^2)$ for Improved Euler, finding the leading error coefficient in both cases.`,
        solution: `(a) Euler: $y_{k+1} = (1 + h)y_k \\implies y_n^{(\\text{E})} = (1 + h)^n = (1 + 1/n)^n$. Improved Euler: $k_1 = y_k, k_2 = y_k + h y_k = (1+h)y_k$, so $y_{k+1} = y_k + \\frac{h}{2}(k_1 + k_2) = \\left(1 + h + \\frac{h^2}{2}\\right)y_k \\implies y_n^{(\\text{IE})} = \\left(1 + \\frac{1}{n} + \\frac{1}{2n^2}\\right)^n$.\n(b) For Euler: $n\\ln(1 + h) = \\frac{1}{h}(h - \\frac{h^2}{2} + O(h^3)) = 1 - \\frac{h}{2} + O(h^2)$, so $y_n^{(\\text{E})} = e\\cdot e^{-h/2 + O(h^2)} = e - \\frac{e}{2}h + O(h^2)$ (leading error $\\frac{e}{2}h$). For Improved Euler: $\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\dots$ with $u = h + \\frac{h^2}{2}$ gives $u - \\frac{u^2}{2} + \\frac{u^3}{3} = h + \\frac{h^2}{2} - \\frac{1}{2}(h^2 + h^3) + \\frac{h^3}{3} + O(h^4) = h - \\frac{h^3}{6} + O(h^4)$. Multiplying by $n = 1/h$ gives $1 - \\frac{h^2}{6} + O(h^3)$, so $y_n^{(\\text{IE})} = e - \\frac{e}{6}h^2 + O(h^3)$ (leading error $\\frac{e}{6}h^2$).`
      },
      {
        num: 7, marks: 5, topic: 'Characteristic Equation Reduction & Matrix Powers',
        prompt: `Let $B = \\begin{pmatrix} 3 & -1 \\\\ 2 & 0 \\end{pmatrix}$.\n(a) [2m] Find the characteristic polynomial of $B$, and verify directly that $B^2 - 3B + 2I = O$.\n(b) [3m] Using this matrix relation (without computing determinants or adjugates), express $B^{-1}$ and $B^4$ as linear combinations of $B$ and $I$, and hence write down $B^4$ explicitly.`,
        solution: `(a) $\\det(B - \\lambda I) = (3 - \\lambda)(-\\lambda) + 2 = \\lambda^2 - 3\\lambda + 2$. Direct check: $B^2 = \\begin{pmatrix}7 & -3\\\\6 & -2\\end{pmatrix} = 3\\begin{pmatrix}3 & -1\\\\2 & 0\\end{pmatrix} - 2\\begin{pmatrix}1 & 0\\\\0 & 1\\end{pmatrix} = 3B - 2I$.\n(b) $B(3I - B) = 2I \\implies B^{-1} = \\frac{1}{2}(3I - B)$. Repeatedly substituting $B^2 = 3B - 2I$: $B^3 = 3B^2 - 2B = 7B - 6I$, and $B^4 = 7B^2 - 6B = 15B - 14I = \\begin{pmatrix} 31 & -15 \\\\ 30 & -14 \\end{pmatrix}$.`
      },
      {
        num: 8, marks: 5, topic: 'Subspace Dimension, Basis & Orthogonal Complement in $\\mathbb{R}^4$',
        prompt: `Let $W = \\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3\\} \\subseteq \\mathbb{R}^4$, where $\\mathbf{v}_1 = (1, 1, 0, 1)^\\top$, $\\mathbf{v}_2 = (1, 0, 1, -1)^\\top$, and $\\mathbf{v}_3 = (3, 1, 2, -1)^\\top$.\n(a) [3m] Find $\\dim(W)$ and a basis for $W$, expressing any linearly dependent vector in terms of your basis.\n(b) [2m] Find a basis for the subspace of all vectors $\\mathbf{u} \\in \\mathbb{R}^4$ orthogonal to every vector in $W$.`,
        solution: `(a) Observe $\\mathbf{v}_3 = \\mathbf{v}_1 + 2\\mathbf{v}_2$, while $\\mathbf{v}_1, \\mathbf{v}_2$ are not scalar multiples. Thus $\\dim(W) = 2$ with basis $\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$.\n(b) Orthogonality requires $u_1 + u_2 + u_4 = 0$ and $u_1 + u_3 - u_4 = 0$. Setting free parameters $u_3 = s, u_4 = t$ gives $u_1 = t - s$ and $u_2 = s - 2t$. Basis: $\\{(-1, 1, 1, 0)^\\top, (1, -2, 0, 1)^\\top\\}$.`
      },
      {
        num: 9, marks: 6, topic: 'Homogeneous First-Order ODE via Substitution',
        prompt: `Consider the first-order differential equation $x\\frac{dy}{dx} = y + \\sqrt{x^2 + y^2}$ for $x > 0$, subject to $y(1) = 0$.\n(a) [4m] Use the substitution $y = ux$ to solve the initial value problem explicitly for $y(x)$.\n(b) [2m] Verify that your solution satisfies the original differential equation for all $x > 0$, and identify the geometric shape of the solution curve.`,
        solution: `(a) With $y = ux$, $y' = u + x u'$. Substituting (using $x > 0$ so $\\sqrt{x^2 + u^2 x^2} = x\\sqrt{1 + u^2}$): $x(u + x u') = ux + x\\sqrt{1 + u^2} \\implies \\frac{du}{\\sqrt{1 + u^2}} = \\frac{dx}{x} \\implies \\ln\\!\\left(u + \\sqrt{1 + u^2}\\right) = \\ln x + C$. From $y(1) = 0 \\implies u(1) = 0$, $C = 0$. Hence $u + \\sqrt{1 + u^2} = x \\implies 1 + u^2 = (x - u)^2 = x^2 - 2ux + u^2 \\implies u = \\frac{x^2 - 1}{2x}$, giving $y(x) = \\frac{x^2 - 1}{2}$.\n(b) LHS $= x y' = x^2$. RHS $= \\frac{x^2 - 1}{2} + \\sqrt{x^2 + \\frac{(x^2 - 1)^2}{4}} = \\frac{x^2 - 1}{2} + \\frac{x^2 + 1}{2} = x^2$. The solution curve is the right branch of a parabola.`
      }
    ]
  },

  'fm-9649-linalg-rec-de-b': {
    moduleId: 'fm-9649-linalg-rec-de-b',
    baseModuleId: 'fm-9649-linalg-rec-de',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-4 Exam B',
    title: 'Linear Algebra, Recurrence Relations & Further DEs — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Coupled Linear Recurrence via Diagonalisation',
        prompt: `Two competing species have populations $(x_n, y_n)$ evolving via $x_{n+1} = 0.8x_n + 0.3y_n$ and $y_{n+1} = 0.2x_n + 0.7y_n$ with $x_0 = 100, y_0 = 0$.\n(a) [3m] Write this as $\\mathbf{v}_{n+1} = M\\mathbf{v}_n$ and find closed-form formulas for $x_n$ and $y_n$.\n(b) [2m] Prove that $x_n + y_n = 100$ for all $n \\ge 0$ directly from the columns of $M$, and find $\\lim_{n\\to\\infty}(x_n, y_n)$.`,
        solution: `(a) $M = \\begin{pmatrix}0.8 & 0.3\\\\0.2 & 0.7\\end{pmatrix}$. $\\operatorname{tr}(M) = 1.5, \\det(M) = 0.50$, so eigenvalues are $\\lambda_1 = 1$ with $\\mathbf{u}_1 = (3, 2)^\\top$ and $\\lambda_2 = 0.5$ with $\\mathbf{u}_2 = (1, -1)^\\top$. Express $(100, 0)^\\top = 20(3, 2)^\\top + 40(1, -1)^\\top$. Thus $x_n = 60 + 40(0.5)^n$ and $y_n = 40 - 40(0.5)^n$.\n(b) Every column of $M$ sums to $1$, so $(1, 1)M = (1, 1)$, meaning $x_{n+1} + y_{n+1} = x_n + y_n = 100$. As $n \\to \\infty$, $(x_n, y_n) \\to (60, 40)$.`
      },
      {
        num: 2, marks: 6, topic: 'Nonlinear Recurrence Linearisation (Riccati Type)',
        prompt: `A sequence $(x_n)$ is defined by $x_0 = 2$ and $x_{n+1} = \\frac{3x_n + 2}{x_n + 4}$ for $n \\ge 0$.\n(a) [2m] Find the two fixed points $\\alpha > 0$ and $\\beta < 0$ of the recurrence.\n(b) [4m] Define $y_n = \\frac{x_n - \\alpha}{x_n - \\beta}$. Prove that $(y_n)$ is a geometric progression, and hence find an explicit formula for $x_n$ and $\\lim_{n\\to\\infty} x_n$.`,
        solution: `(a) $x = \\frac{3x+2}{x+4} \\implies x^2 + x - 2 = (x-1)(x+2) = 0$, so $\\alpha = 1, \\beta = -2$.\n(b) $x_{n+1} - 1 = \\frac{2(x_n - 1)}{x_n + 4}$ and $x_{n+1} + 2 = \\frac{5(x_n + 2)}{x_n + 4}$. Dividing gives $y_{n+1} = \\frac{2}{5}y_n$. Since $y_0 = \\frac{2-1}{2+2} = \\frac{1}{4}$, $y_n = \\frac{1}{4}(2/5)^n$. Solving $\\frac{x_n - 1}{x_n + 2} = y_n$ gives $x_n = \\frac{1 + 2y_n}{1 - y_n} = \\frac{4\\cdot 5^n + 2\\cdot 2^n}{4\\cdot 5^n - 2^n} \\to 1$ as $n \\to \\infty$.`
      },
      {
        num: 3, marks: 6, topic: 'Integrating Factor & Bernoulli Differential Equation',
        prompt: `Consider the nonlinear first-order ODE $x\\frac{dy}{dx} + y = x^2 y^2 \\ln x$ for $x > 0$, with $y(1) = 1$.\n(a) [4m] Use the substitution $u = y^{-1}$ to transform this ODE into a first-order linear ODE, and solve it explicitly for $y(x)$.\n(b) [2m] Determine the behaviour of $y(x)$ as $x \\to \\infty$ and check whether $y(x)$ blows up for any $x > 1$.`,
        solution: `(a) Divide by $xy^2$: $y^{-2}\\frac{dy}{dx} + \\frac{1}{x}y^{-1} = x\\ln x$. With $u = y^{-1}$, $-\\frac{du}{dx} + \\frac{1}{x}u = x\\ln x \\implies \\frac{du}{dx} - \\frac{1}{x}u = -x\\ln x$. Integrating factor $\\mu(x) = \\frac{1}{x}$: $\\frac{d}{dx}\\left(\\frac{u}{x}\\right) = -\\ln x \\implies \\frac{u}{x} = -x\\ln x + x + C$. At $x = 1, u = 1$: $1 = 1 + C \\implies C = 0$. Thus $u = x^2(1 - \\ln x)$, so $y(x) = \\frac{1}{x^2(1 - \\ln x)}$.\n(b) At $x = e$, $1 - \\ln x = 0$, so $y(x)$ has a vertical asymptote (blows up to $+\\infty$ as $x \\to e^-$)! For $x > e$, $y(x) < 0$ and $y(x) \\to 0^-$ as $x \\to \\infty$.`
      },
      {
        num: 4, marks: 6, topic: 'Geometric Linear Transformations in $\\mathbb{R}^2$ & Invariant Lines',
        prompt: `Let $R_\\theta$ be anticlockwise rotation about the origin by $\\theta$, and $F_\\alpha$ be reflection in the line $y = x\\tan\\alpha$.\n(a) [3m] Write down the $2 \\times 2$ matrices for $R_\\theta$ and $F_\\alpha$ (in terms of $2\\alpha$), and prove algebraically that $F_\\beta F_\\alpha = R_{2(\\beta - \\alpha)}$.\n(b) [3m] A shear $S = \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$ ($k \\neq 0$) is applied to $\\mathbb{R}^2$. Find all invariant lines through the origin (lines mapped onto themselves) and prove that $S$ is NOT diagonalisable over $\\mathbb{R}$.`,
        solution: `(a) $R_\\theta = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{pmatrix}$, $F_\\alpha = \\begin{pmatrix}\\cos 2\\alpha & \\sin 2\\alpha\\\\\\sin 2\\alpha & -\\cos 2\\alpha\\end{pmatrix}$. Multiplying $F_\\beta F_\\alpha$ using $\\cos(A-B)$ and $\\sin(A-B)$ yields $\\begin{pmatrix}\\cos 2(\\beta-\\alpha) & -\\sin 2(\\beta-\\alpha)\\\\\\sin 2(\\beta-\\alpha) & \\cos 2(\\beta-\\alpha)\\end{pmatrix} = R_{2(\\beta-\\alpha)}$.\n(b) Characteristic equation $(1-\\lambda)^2 = 0 \\implies \\lambda = 1$ (algebraic multiplicity 2). Solving $(S - I)\\mathbf{v} = \\mathbf{0}$ gives $ky = 0 \\implies y = 0$ (since $k \\neq 0$). Thus the only eigenspace is $\\operatorname{span}\\{(1, 0)^\\top\\}$ (geometric multiplicity 1), so the only invariant line through the origin is the $x$-axis $y = 0$. Since geometric multiplicity $1 < 2$, $S$ has no eigenbasis and is not diagonalisable.`
      },
      {
        num: 5, marks: 6, topic: 'Cauchy-Euler Substitution into Second-Order ODE',
        prompt: `Consider the variable-coefficient ODE $x^2\\frac{d^2y}{dx^2} - 3x\\frac{dy}{dx} + 4y = x^2\\ln x$ for $x > 0$.\n(a) [3m] Using the substitution $x = e^t$ ($t = \\ln x$), prove that $x\\frac{dy}{dx} = \\frac{dy}{dt}$ and $x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{dt^2} - \\frac{dy}{dt}$, and transform the ODE into a constant-coefficient ODE in $t$.\n(b) [3m] Solve the transformed ODE completely and express the general solution $y(x)$ in terms of $x$.`,
        solution: `(a) $\\frac{dy}{dx} = \\frac{1}{x}\\frac{dy}{dt} \\implies x\\frac{dy}{dx} = \\frac{dy}{dt}$. Differentiating again: $\\frac{d^2y}{dx^2} = -\\frac{1}{x^2}\\frac{dy}{dt} + \\frac{1}{x^2}\\frac{d^2y}{dt^2} \\implies x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{dt^2} - \\frac{dy}{dt}$. Substituting gives $\\frac{d^2y}{dt^2} - 4\\frac{dy}{dt} + 4y = t e^{2t}$.\n(b) Homogeneous: $(r - 2)^2 = 0 \\implies y_h = (A + Bt)e^{2t}$. Since $e^{2t}$ and $te^{2t}$ are homogeneous solutions, try $y_p = (Ct^3 + Dt^2)e^{2t}$. Using $(D - 2)^2(f e^{2t}) = e^{2t} f''(t)$, we need $f''(t) = t \\implies f(t) = \\frac{1}{6}t^3$. Thus $y = \\left(A + Bt + \\frac{1}{6}t^3\\right)e^{2t} = x^2\\left(A + B\\ln x + \\frac{1}{6}(\\ln x)^3\\right)$.`
      },
      {
        num: 6, marks: 5, topic: 'Improved Euler on a Stiff Decay & Stability Threshold',
        prompt: `Consider the decay ODE $\\frac{dy}{dt} = -\\lambda y$ ($\\lambda > 0$), $y(0) = 1$, integrated with step size $h > 0$.\n(a) [2m] Show that Euler's method produces $y_{n+1} = (1 - \\lambda h)y_n$, and find the exact range of $h$ for which (i) $y_n \\to 0$ monotonically without oscillating, and (ii) $|y_n| \\to 0$ (numerical stability).\n(b) [3m] Show that Improved Euler produces $y_{n+1} = \\left(1 - \\lambda h + \\frac{1}{2}(\\lambda h)^2\\right)y_n$, prove that the amplification factor is ALWAYS strictly positive for every $h > 0$, and find the exact stability range of $h$ for which $|y_n| \\to 0$.`,
        solution: `(a) Euler: $y_{n+1} = y_n + h(-\\lambda y_n) = (1 - \\lambda h)y_n$. Monotone decay requires $0 < 1 - \\lambda h < 1 \\implies 0 < h < \\frac{1}{\\lambda}$. Stability requires $|1 - \\lambda h| < 1 \\implies 0 < h < \\frac{2}{\\lambda}$.\n(b) Improved Euler: $k_1 = -\\lambda y_n$, $k_2 = -\\lambda(y_n - \\lambda h y_n) = -\\lambda(1 - \\lambda h)y_n$, so $y_{n+1} = y_n + \\frac{h}{2}(k_1 + k_2) = \\left(1 - \\lambda h + \\frac{1}{2}\\lambda^2 h^2\\right)y_n$. Completing the square: $R(z) = 1 - z + \\frac{1}{2}z^2 = \\frac{1}{2}(z - 1)^2 + \\frac{1}{2} \\ge \\frac{1}{2} > 0$ for all $z = \\lambda h > 0$ (never oscillates in sign!). Stability requires $R(z) < 1 \\iff \\frac{1}{2}z^2 - z < 0 \\iff 0 < z < 2 \\iff 0 < h < \\frac{2}{\\lambda}$.`
      },
      {
        num: 7, marks: 5, topic: 'Image of the Unit Circle & Principal Axes Under a Linear Map',
        prompt: `A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ has matrix $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.\n(a) [3m] Find the Cartesian equation of the image of the unit circle $x^2 + y^2 = 1$ under $T$, and identify its geometric shape.\n(b) [2m] Using eigenvalues of $A$, determine the lengths of the semi-major and semi-minor axes of this image and the exact area it encloses.`,
        solution: `(a) $A^{-1} = \\frac{1}{3}\\begin{pmatrix}2 & -1\\\\-1 & 2\\end{pmatrix}$. Writing $(u, v)^\\top = A(x, y)^\\top$ gives $x = \\frac{2u - v}{3}, y = \\frac{-u + 2v}{3}$. Substituting into $x^2 + y^2 = 1$: $(2u - v)^2 + (-u + 2v)^2 = 9 \\implies 5u^2 - 8uv + 5v^2 = 9$, which is an ellipse.\n(b) Symmetric $A$ has eigenvalues $\\lambda_1 = 3$ (along $(1, 1)^\\top$) and $\\lambda_2 = 1$ (along $(1, -1)^\\top$). Thus the unit circle stretches by orthogonal factors $3$ and $1$: semi-major axis $= 3$, semi-minor axis $= 1$, area $= |\\det A|\\cdot\\pi = 3\\pi$.`
      },
      {
        num: 8, marks: 5, topic: 'Critical Damping Transition in a Second-Order Oscillator',
        prompt: `A mechanical system satisfies $y'' + 2ky' + 9y = 0$ with $y(0) = 1$ and $y'(0) = 0$, where $k > 0$ is the damping constant.\n(a) [2m] State the critical value $k_c$ separating underdamped oscillation from overdamped decay, and solve the IVP when $k = k_c$.\n(b) [3m] Prove that for $k = k_c$, $y(t) > 0$ for all $t \\ge 0$, whereas for any $0 < k < k_c$, $y(t)$ crosses $0$ infinitely many times.`,
        solution: `(a) Auxiliary equation $r^2 + 2kr + 9 = 0$ has discriminant $4(k^2 - 9) = 0 \\implies k_c = 3$. For $k = 3$: $y(t) = (A + Bt)e^{-3t}$. $y(0) = 1 \\implies A = 1$; $y'(0) = B - 3A = 0 \\implies B = 3$. Thus $y(t) = (1 + 3t)e^{-3t}$.\n(b) For $k = 3$ and $t \\ge 0$, $1 + 3t \\ge 1 > 0$ and $e^{-3t} > 0$, so $y(t) > 0$ always. For $0 < k < 3$, $r = -k \\pm i\\omega$ with $\\omega = \\sqrt{9 - k^2} > 0$, giving $y(t) = e^{-kt}\\left(\\cos\\omega t + \\frac{k}{\\omega}\\sin\\omega t\\right) = \\frac{3}{\\omega}e^{-kt}\\cos(\\omega t - \\phi)$, which vanishes whenever $\\omega t - \\phi = \\left(m + \\frac{1}{2}\\right)\\pi$ ($m \\in \\mathbb{Z}_{\\ge 0}$), infinitely many times.`
      },
      {
        num: 9, marks: 6, topic: 'Periodic Second-Order Recurrence with Complex Roots',
        prompt: `A sequence $(a_n)$ satisfies $a_{n+2} - a_{n+1} + a_n = 0$ for all $n \\ge 0$, with $a_0 = 2$ and $a_1 = 1$.\n(a) [4m] Solve the recurrence relation to express $a_n$ in real closed form.\n(b) [2m] Prove that $(a_n)$ is periodic with period $6$, and hence evaluate $\\sum_{n=0}^{2027} a_n$ exactly.`,
        solution: `(a) Auxiliary equation $r^2 - r + 1 = 0 \\implies r = \\frac{1 \\pm i\\sqrt{3}}{2} = e^{\\pm i\\pi/3}$. General real solution: $a_n = A\\cos\\frac{n\\pi}{3} + B\\sin\\frac{n\\pi}{3}$. From $a_0 = 2 \\implies A = 2$; $a_1 = 2\\cdot\\frac{1}{2} + B\\frac{\\sqrt{3}}{2} = 1 \\implies B = 0$. Hence $a_n = 2\\cos\\frac{n\\pi}{3}$.\n(b) $a_{n+6} = 2\\cos\\!\\left(\\frac{n\\pi}{3} + 2\\pi\\right) = a_n$ (period $6$: $2, 1, -1, -2, -1, 1$). One full period sums to $2 + 1 - 1 - 2 - 1 + 1 = 0$. Since there are $2028 = 6 \\times 338$ terms from $n = 0$ to $n = 2027$, $\\sum_{n=0}^{2027} a_n = 0$.`
      }
    ]
  },

  // =========================================================================
  // 5. fm-9649-3-1-drv — Further Discrete RVs: Poisson & Geometric
  // =========================================================================
  'fm-9649-3-1-drv-a': {
    moduleId: 'fm-9649-3-1-drv-a',
    baseModuleId: 'fm-9649-3-1-drv',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.1 Exam A',
    title: 'Further Discrete RVs: Poisson & Geometric — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Poisson Conditioning Produces Binomial',
        prompt: `Emails arrive from two independent servers independently and singly at constant average rates of $\\lambda_1$ and $\\lambda_2$ per hour respectively. Let $X$ and $Y$ be the numbers of emails arriving from the two servers in one hour.\n(a) [3m] Prove from first principles that the conditional distribution of $X$ given $X + Y = n$ is $\\operatorname{B}\\!\\left(n, \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}\\right)$.\n(b) [2m] Given $\\lambda_1 = 3, \\lambda_2 = 5$, and that a total of $10$ emails arrived in an hour, find $\\mathbb{E}[X \\mid X + Y = 10]$ and $\\operatorname{Var}(X \\mid X + Y = 10)$.`,
        solution: `(a) Since $X + Y \\sim \\operatorname{Po}(\\lambda_1 + \\lambda_2)$, for $0 \\le k \\le n$: $P(X = k \\mid X + Y = n) = \\frac{P(X = k)P(Y = n - k)}{P(X + Y = n)} = \\frac{(e^{-\\lambda_1}\\lambda_1^k / k!)(e^{-\\lambda_2}\\lambda_2^{n-k} / (n-k)!)}{e^{-(\\lambda_1+\\lambda_2)}(\\lambda_1+\\lambda_2)^n / n!} = \\binom{n}{k}\\left(\\frac{\\lambda_1}{\\lambda_1+\\lambda_2}\\right)^k\\left(\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\right)^{n-k}$, which is $\\operatorname{B}(n, p)$ with $p = \\frac{\\lambda_1}{\\lambda_1+\\lambda_2}$.\n(b) $p = \\frac{3}{8}$, $n = 10$: $\\mathbb{E}[X \\mid X+Y=10] = 10\\cdot\\frac{3}{8} = 3.75$; $\\operatorname{Var}(X \\mid X+Y=10) = 10\\cdot\\frac{3}{8}\\cdot\\frac{5}{8} = \\frac{75}{32} = 2.34375$.`
      },
      {
        num: 2, marks: 5, topic: 'Minimum & Difference of Two Geometric RVs',
        prompt: `Let $X \\sim \\operatorname{Geo}(p_1)$ and $Y \\sim \\operatorname{Geo}(p_2)$ be independent geometric random variables (taking values $1, 2, 3, \\dots$).\n(a) [2m] Prove that $M = \\min(X, Y)$ follows a Geometric distribution and find its parameter.\n(b) [3m] Find the exact probability $P(X = Y)$ and $P(X < Y)$ in simplified form in terms of $p_1, p_2$ (with $q_i = 1 - p_i$).`,
        solution: `(a) $P(M > k) = P(X > k, Y > k) = P(X > k)P(Y > k) = q_1^k q_2^k = (q_1 q_2)^k$. Hence $M \\sim \\operatorname{Geo}(1 - q_1 q_2) = \\operatorname{Geo}(p_1 + p_2 - p_1 p_2)$.\n(b) $P(X = Y) = \\sum_{k=1}^\\infty p_1 q_1^{k-1} p_2 q_2^{k-1} = \\frac{p_1 p_2}{1 - q_1 q_2}$. Similarly, $P(X < Y) = \\sum_{k=1}^\\infty P(X = k)P(Y > k) = \\sum_{k=1}^\\infty p_1 q_1^{k-1} q_2^k = \\frac{p_1 q_2}{1 - q_1 q_2}$.`
      },
      {
        num: 3, marks: 6, topic: 'Zero-Truncated Poisson & Expectation of Reciprocal',
        prompt: `Let $X \\sim \\operatorname{Po}(\\lambda)$ with $\\lambda > 0$.\n(a) [3m] Prove that $\\mathbb{E}\\!\\left[\\frac{1}{X + 1}\\right] = \\frac{1 - e^{-\\lambda}}{\\lambda}$.\n(b) [3m] A detector only records events when at least $1$ particle arrives (i.e. $Y$ has the distribution of $X \\mid X \\ge 1$). Find $\\mathbb{E}[Y]$ and prove that $\\mathbb{E}[Y] > \\lambda$ for all $\\lambda > 0$.`,
        solution: `(a) $\\mathbb{E}[(X+1)^{-1}] = \\sum_{k=0}^\\infty \\frac{1}{k+1}\\frac{e^{-\\lambda}\\lambda^k}{k!} = \\frac{e^{-\\lambda}}{\\lambda}\\sum_{k=0}^\\infty \\frac{\\lambda^{k+1}}{(k+1)!} = \\frac{e^{-\\lambda}}{\\lambda}(e^\\lambda - 1) = \\frac{1 - e^{-\\lambda}}{\\lambda}$.\n(b) $P(Y = k) = \\frac{P(X = k)}{1 - e^{-\\lambda}}$ for $k \\ge 1$. Thus $\\mathbb{E}[Y] = \\frac{\\sum_{k=1}^\\infty k P(X = k)}{1 - e^{-\\lambda}} = \\frac{\\mathbb{E}[X]}{1 - e^{-\\lambda}} = \\frac{\\lambda}{1 - e^{-\\lambda}}$. Since $0 < 1 - e^{-\\lambda} < 1$ for all $\\lambda > 0$, $\\mathbb{E}[Y] > \\lambda$.`
      },
      {
        num: 4, marks: 6, topic: 'Memoryless Property & Characterisation of Geometric',
        prompt: `Let $X$ be a positive integer-valued discrete random variable ($X \\in \\{1, 2, 3, \\dots\\}$) with $P(X = 1) = p \\in (0, 1)$.\n(a) [3m] Prove that if $X$ satisfies the memoryless property $P(X > m + n \\mid X > m) = P(X > n)$ for all integers $m, n \\ge 1$, then $X$ MUST follow $\\operatorname{Geo}(p)$.\n(b) [3m] A player rolls a fair die until seeing a $6$ (requiring $X$ rolls). Given that the first $4$ rolls were NOT $6$, find $\\mathbb{E}[X \\mid X > 4]$ and $P(X \\text{ is even} \\mid X > 4)$.`,
        solution: `(a) Let $S(k) = P(X > k)$. Memorylessness gives $S(m + n) = S(m)S(n)$ for all $m, n \\ge 1$. By induction, $S(n) = [S(1)]^n = (1 - p)^n$ for all $n \\ge 1$ (and $S(0) = 1$). Therefore $P(X = k) = S(k-1) - S(k) = (1-p)^{k-1}p$, which is uniquely $\\operatorname{Geo}(p)$.\n(b) By memorylessness, $X - 4 \\mid (X > 4) \\sim \\operatorname{Geo}(1/6)$. Thus $\\mathbb{E}[X \\mid X > 4] = 4 + 6 = 10$. Since $X$ is even $\\iff X - 4$ is even, $P(X \\text{ even} \\mid X > 4) = \\sum_{k=1}^\\infty (5/6)^{2k-1}(1/6) = \\frac{5/36}{1 - 25/36} = \\frac{5}{11}$.`
      },
      {
        num: 5, marks: 6, topic: 'Poisson Thinning & Random Sum',
        prompt: `Customers enter a shop independently and singly at a constant average rate of $\\lambda = 12$ per hour. Independently of one another, each customer buys a coffee with probability $p = 0.4$, buys only a pastry with probability $0.35$, or leaves without buying anything with probability $0.25$.\n(a) [3m] Let $C$ be the number of coffee buyers in 1 hour. Prove from first principles that $C$ follows a Poisson distribution with mean $\\lambda p$.\n(b) [3m] Let $B$ be the number of pastry-only buyers in 1 hour. Are $C$ and $B$ independent? Prove your answer by computing $P(C = c, B = b)$, and find $P(C + B \\ge 2)$.`,
        solution: `(a) $P(C = c) = \\sum_{n=c}^\\infty P(N = n)P(C = c \\mid N = n) = \\sum_{n=c}^\\infty \\frac{e^{-\\lambda}\\lambda^n}{n!}\\binom{n}{c}p^c(1-p)^{n-c} = \\frac{e^{-\\lambda}(\\lambda p)^c}{c!}\\sum_{m=0}^\\infty \\frac{(\\lambda(1-p))^m}{m!} = \\frac{e^{-\\lambda p}(\\lambda p)^c}{c!}$, so $C \\sim \\operatorname{Po}(\\lambda p)$.\n(b) Yes, $C$ and $B$ are independent! Summing over $k = n - c - b \\ge 0$ (non-buyers, prob $r = 0.25$): $P(C = c, B = b) = \\sum_{k=0}^\\infty \\frac{e^{-\\lambda}\\lambda^{c+b+k}}{(c+b+k)!}\\frac{(c+b+k)!}{c!b!k!}p^c q^b r^k = \\frac{e^{-\\lambda p}(\\lambda p)^c}{c!}\\cdot\\frac{e^{-\\lambda q}(\\lambda q)^b}{b!} = P(C=c)P(B=b)$. Here $C + B \\sim \\operatorname{Po}(12\\times 0.75) = \\operatorname{Po}(9)$, so $P(C + B \\ge 2) = 1 - e^{-9}(1 + 9) = 1 - 10e^{-9} \\approx 0.9988$.`
      },
      {
        num: 6, marks: 6, topic: 'Coupon Collector Problem via Geometric RVs',
        prompt: `A cereal brand puts 1 of $n$ distinct collectible cards uniformly at random in each box.\n(a) [3m] Let $T$ be the number of boxes bought until all $n$ distinct cards are collected. Prove that $\\mathbb{E}[T] = n H_n$ and $\\operatorname{Var}(T) = n^2 \\sum_{k=1}^n \\frac{1}{k^2} - n H_n$, where $H_n = \\sum_{k=1}^n \\frac{1}{k}$.\n(b) [3m] For $n = 4$, compute exact $\\mathbb{E}[T]$ and $\\operatorname{Var}(T)$, and find the exact probability that all $4$ cards are collected in AT MOST $5$ boxes.`,
        solution: `(a) After collecting $i - 1$ distinct cards, each new box yields an unseen card with probability $p_i = \\frac{n - i + 1}{n}$. Thus $X_i \\sim \\operatorname{Geo}(p_i)$ independently. $\\mathbb{E}[T] = \\sum_{i=1}^n \\frac{n}{n-i+1} = n H_n$. $\\operatorname{Var}(T) = \\sum_{i=1}^n \\frac{1 - p_i}{p_i^2} = \\sum_{k=1}^n \\left(\\frac{n^2}{k^2} - \\frac{n}{k}\\right) = n^2\\sum_{k=1}^n \\frac{1}{k^2} - n H_n$.\n(b) For $n = 4$: $H_4 = \\frac{25}{12}$, so $\\mathbb{E}[T] = \\frac{25}{3}$. $\\sum_{k=1}^4 \\frac{1}{k^2} = \\frac{205}{144}$, so $\\operatorname{Var}(T) = 16\\cdot\\frac{205}{144} - \\frac{25}{3} = \\frac{205 - 75}{9} = \\frac{130}{9}$. For $P(T \\le 5)$, count sequences of 5 boxes containing all 4 cards (surjections of 5 boxes onto 4 cards): choose the card appearing twice ($4$ ways), choose its 2 positions ($\\binom{5}{2} = 10$), and arrange the remaining 3 cards ($3! = 6$), giving $240$ sequences out of $4^5 = 1024$. Thus $P(T \\le 5) = \\frac{240}{1024} = \\frac{15}{64}$.`
      },
      {
        num: 7, marks: 5, topic: 'Factorial Moments & Third Central Moment of Poisson',
        prompt: `Let $X \\sim \\operatorname{Po}(\\lambda)$ with $\\lambda > 0$.\n(a) [3m] Prove from first principles that $\\mathbb{E}[X(X - 1)(X - 2)] = \\lambda^3$.\n(b) [2m] Deduce $\\mathbb{E}[X^3]$ in terms of $\\lambda$, and hence prove that $\\mathbb{E}[(X - \\lambda)^3] = \\lambda$.`,
        solution: `(a) $\\mathbb{E}[X(X-1)(X-2)] = \\sum_{k=3}^\\infty k(k-1)(k-2)\\frac{e^{-\\lambda}\\lambda^k}{k!} = \\lambda^3 e^{-\\lambda}\\sum_{m=0}^\\infty \\frac{\\lambda^m}{m!} = \\lambda^3$.\n(b) Since $X(X-1)(X-2) = X^3 - 3X^2 + 2X$, $\\mathbb{E}[X^3] = \\lambda^3 + 3(\\lambda^2 + \\lambda) - 2\\lambda = \\lambda^3 + 3\\lambda^2 + \\lambda$. Then $\\mathbb{E}[(X - \\lambda)^3] = \\mathbb{E}[X^3] - 3\\lambda\\mathbb{E}[X^2] + 3\\lambda^2\\mathbb{E}[X] - \\lambda^3 = (\\lambda^3 + 3\\lambda^2 + \\lambda) - 3\\lambda(\\lambda^2 + \\lambda) + 3\\lambda^3 - \\lambda^3 = \\lambda$.`
      },
      {
        num: 8, marks: 5, topic: 'Expected Waiting Time for Two Consecutive Heads',
        prompt: `A biased coin lands Heads with probability $p \\in (0, 1)$ and Tails with probability $q = 1 - p$ on each independent toss. Let $N$ be the total number of tosses until TWO CONSECUTIVE Heads appear for the first time.\n(a) [3m] By conditioning on the outcome of the first toss (and the second toss if the first is Heads), prove that $\\mathbb{E}[N] = \\frac{1 + p}{p^2}$.\n(b) [2m] Evaluate $\\mathbb{E}[N]$ for a fair coin ($p = \\frac{1}{2}$), and compare it with the expected number of tosses to obtain two (not necessarily consecutive) Heads.`,
        solution: `(a) Let $\\mu = \\mathbb{E}[N]$. First toss T (prob $q$) resets: $1 + \\mu$. First two HT (prob $pq$) resets: $2 + \\mu$. First two HH (prob $p^2$): $2$. Thus $\\mu = q(1 + \\mu) + pq(2 + \\mu) + 2p^2$. Since $q + pq = 1 - p^2$, we get $p^2 \\mu = (1 - p) + 2p(1 - p) + 2p^2 = 1 + p \\implies \\mu = \\frac{1 + p}{p^2}$.\n(b) For $p = \\frac{1}{2}$, $\\mathbb{E}[N] = \\frac{3/2}{1/4} = 6$, compared with $2 + 2 = 4$ for two (not necessarily consecutive) Heads.`
      },
      {
        num: 9, marks: 6, topic: 'Multi-Period Traffic Counts & Waiting Until a Quiet Interval',
        prompt: `On a bridge, vehicles pass a sensor independently and singly at a constant average rate of $3$ vehicles per minute.\n(a) [2m] Find the exact probability that at most $2$ vehicles pass the sensor in a $2$-minute period.\n(b) [4m] Suppose $5$ independent non-overlapping $2$-minute periods are monitored. Find the probability (to $4$ s.f.) that MORE than $2$ vehicles pass in at least $4$ of these $5$ periods, and find the expected number of $2$-minute periods that must be monitored until the FIRST period with at most $2$ vehicles occurs.`,
        solution: `(a) In $2$ minutes, count $X \\sim \\operatorname{Po}(6)$, so $p_0 = P(X \\le 2) = e^{-6}(1 + 6 + 18) = 25e^{-6} \\approx 0.06197$.\n(b) Let $Y \\sim \\operatorname{B}(5, 1 - p_0)$ be the number of periods with $X > 2$. $P(Y \\ge 4) = (1 - p_0)^5 + 5 p_0 (1 - p_0)^4 = (1 - 25e^{-6})^4(1 + 100e^{-6}) \\approx 0.9661$. The number of periods until the first quiet period follows $\\operatorname{Geo}(p_0)$, with expected value $\\frac{1}{p_0} = \\frac{e^6}{25} \\approx 16.14$.`
      }
    ]
  },

  'fm-9649-3-1-drv-b': {
    moduleId: 'fm-9649-3-1-drv-b',
    baseModuleId: 'fm-9649-3-1-drv',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.1 Exam B',
    title: 'Further Discrete RVs: Poisson & Geometric — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Mode & Parity of a Poisson Distribution',
        prompt: `Let $X \\sim \\operatorname{Po}(\\lambda)$ with $\\lambda > 0$.\n(a) [3m] Find the mode(s) of $X$ for both non-integer and integer values of $\\lambda$, showing your reasoning clearly.\n(b) [2m] Prove that $P(X \\text{ is even}) = \\frac{1 + e^{-2\\lambda}}{2}$, and explain why $P(X \\text{ is even}) > P(X \\text{ is odd})$ for EVERY $\\lambda > 0$.`,
        solution: `(a) $\\frac{P(X = k)}{P(X = k-1)} = \\frac{\\lambda}{k}$. This exceeds $1$ for $k < \\lambda$, equals $1$ if $k = \\lambda$, and is $< 1$ for $k > \\lambda$. Hence if $\\lambda \\notin \\mathbb{Z}$, the unique mode is $\\lfloor \\lambda \\rfloor$; if $\\lambda \\in \\mathbb{Z}^+$, it is bimodal at $\\lambda - 1$ and $\\lambda$.\n(b) $e^{\\lambda} + e^{-\\lambda} = 2\\sum_{m=0}^\\infty \\frac{\\lambda^{2m}}{(2m)!}$, so $P(X \\text{ even}) = e^{-\\lambda}\\cdot\\frac{e^{\\lambda} + e^{-\\lambda}}{2} = \\frac{1 + e^{-2\\lambda}}{2}$. Since $e^{-2\\lambda} > 0$, $P(X \\text{ even}) > \\frac{1}{2} > P(X \\text{ odd})$ for every $\\lambda > 0$.`
      },
      {
        num: 2, marks: 5, topic: 'Exact Poisson Limit of Binomial Distribution',
        prompt: `Let $X_n \\sim \\operatorname{B}(n, p_n)$ where $n p_n = \\lambda > 0$ is fixed as $n \\to \\infty$.\n(a) [3m] Prove rigorously from the Binomial PMF that $\\lim_{n\\to\\infty} P(X_n = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$ for every fixed integer $k \\ge 0$.\n(b) [2m] Compare $\\operatorname{Var}(X_n)$ with $\\operatorname{Var}(X)$ where $X \\sim \\operatorname{Po}(\\lambda)$, and determine the smallest $n$ such that $\\frac{\\operatorname{Var}(X_n)}{\\operatorname{Var}(X)} \\ge 0.99$ when $\\lambda = 4$.`,
        solution: `(a) $P(X_n = k) = \\frac{n(n-1)\\cdots(n-k+1)}{k!}\\left(\\frac{\\lambda}{n}\\right)^k\\left(1 - \\frac{\\lambda}{n}\\right)^{n-k} = \\frac{\\lambda^k}{k!}\\prod_{j=0}^{k-1}\\left(1 - \\frac{j}{n}\\right)\\cdot\\left(1 - \\frac{\\lambda}{n}\\right)^n\\left(1 - \\frac{\\lambda}{n}\\right)^{-k}$. As $n \\to \\infty$, the finite product $\\to 1$, $(1 - \\lambda/n)^{-k} \\to 1$, and $(1 - \\lambda/n)^n \\to e^{-\\lambda}$, giving $\\frac{e^{-\\lambda}\\lambda^k}{k!}$.\n(b) $\\operatorname{Var}(X_n) = np_n(1 - p_n) = \\lambda(1 - \\lambda/n) < \\lambda = \\operatorname{Var}(X)$. Ratio $1 - \\frac{4}{n} \\ge 0.99 \\implies \\frac{4}{n} \\le 0.01 \\implies n \\ge 400$.`
      },
      {
        num: 3, marks: 6, topic: 'Sum of Two Independent Geometric RVs & Conditioning',
        prompt: `Let $X_1, X_2 \\stackrel{\\text{iid}}{\\sim} \\operatorname{Geo}(p)$ (taking values $1, 2, 3, \\dots$) and let $S = X_1 + X_2$.\n(a) [3m] Find the PMF of $S$, $P(S = s)$ for $s \\ge 2$, and verify directly that $\\sum_{s=2}^\\infty P(S = s) = 1$.\n(b) [3m] Prove that the conditional distribution of $X_1$ given $S = s$ is Discrete Uniform on $\\{1, 2, \\dots, s - 1\\}$, independent of $p$!`,
        solution: `(a) $P(S = s) = \\sum_{k=1}^{s-1} P(X_1 = k)P(X_2 = s - k) = \\sum_{k=1}^{s-1} p q^{k-1} p q^{s-k-1} = (s - 1)p^2 q^{s-2}$ for $s \\ge 2$ (where $q = 1 - p$). Sum: $p^2 \\sum_{m=1}^\\infty m q^{m-1} = p^2 \\cdot \\frac{1}{(1-q)^2} = 1$.\n(b) For $1 \\le k \\le s - 1$: $P(X_1 = k \\mid S = s) = \\frac{p q^{k-1} \\cdot p q^{s-k-1}}{(s - 1)p^2 q^{s-2}} = \\frac{1}{s - 1}$, which is uniform on $\\{1, \\dots, s - 1\\}$ and completely independent of $p$.`
      },
      {
        num: 4, marks: 6, topic: 'Compound Poisson-Geometric Model (Random Waiting)',
        prompt: `At a call centre, calls arrive independently and singly at a constant average rate of $2$ calls/min. Each call is independently resolved on the first attempt with probability $p = \\frac{1}{3}$, and otherwise escalated. A supervisor monitors calls until the FIRST escalated call arrives.\n(a) [3m] Let $N$ be the total number of calls received up to and including the first escalated call. Identify the distribution of $N$ (with its parameter), and find $\\mathbb{E}[N]$ and $P(N \\ge 4)$.\n(b) [3m] In a fixed 3-minute window, find the exact probability that at least $2$ escalated calls AND at least $1$ resolved call arrive.`,
        solution: `(a) Escalation probability is $q = 1 - p = \\frac{2}{3}$, so $N \\sim \\operatorname{Geo}(2/3)$. $\\mathbb{E}[N] = \\frac{3}{2} = 1.5$. $P(N \\ge 4) = (1/3)^3 = \\frac{1}{27}$.\n(b) In 3 minutes, total calls $\\sim \\operatorname{Po}(6)$. By Poisson thinning, escalated calls $E \\sim \\operatorname{Po}(4)$ and resolved calls $R \\sim \\operatorname{Po}(2)$ are INDEPENDENT! Thus $P(E \\ge 2, R \\ge 1) = P(E \\ge 2)P(R \\ge 1) = (1 - 5e^{-4})(1 - e^{-2}) \\approx 0.9084 \\times 0.8647 \\approx 0.7855$.`
      },
      {
        num: 5, marks: 6, topic: 'Optimal Stocking Policy Under Poisson Demand',
        prompt: `A bakery makes $k$ artisanal loaves each morning ($k \\in \\mathbb{Z}^+$). Daily demand $D \\sim \\operatorname{Po}(\\lambda)$. Each loaf costs $c$ to bake and sells for $s > c$; unsold loaves are discarded.\n(a) [3m] Let $G(k)$ be the expected profit when baking $k$ loaves. Show that the marginal expected gain of baking the $(k+1)$-th loaf is $G(k+1) - G(k) = s P(D \\ge k + 1) - c$.\n(b) [3m] Hence show that the optimal stock $k^*$ is the largest integer $k$ satisfying $P(D \\ge k) \\ge \\frac{c}{s}$. For $\\lambda = 3$, $c = 4$, $s = 10$, find the exact optimal $k^*$.`,
        solution: `(a) Baking the $(k+1)$-th loaf always costs $c$, and yields revenue $s$ if and only if demand $D \\ge k + 1$. Thus the incremental random profit is $s\\mathbf{1}_{\\{D \\ge k+1\\}} - c$, whose expectation is $G(k+1) - G(k) = s P(D \\ge k + 1) - c$.\n(b) Since $P(D \\ge k+1)$ is strictly decreasing in $k$, $G(k)$ increases as long as $P(D \\ge k+1) \\ge c/s$ and decreases afterwards. Thus $k^*$ is the largest integer with $P(D \\ge k) \\ge c/s = 0.4$. For $D \\sim \\operatorname{Po}(3)$: $P(D \\ge 3) = 1 - e^{-3}(1 + 3 + 4.5) = 1 - 8.5e^{-3} \\approx 0.5768 \\ge 0.4$; $P(D \\ge 4) = 1 - 13e^{-3} \\approx 0.3528 < 0.4$. Hence $k^* = 3$.`
      },
      {
        num: 6, marks: 6, topic: 'Generating Moments & Variance of a Truncated Geometric',
        prompt: `A game consists of up to $m$ independent trials, each succeeding with probability $p \\in (0, 1)$ (and $q = 1 - p$). You stop at the first success OR after $m$ trials, whichever comes first. Let $Y$ be the number of trials performed (and let $X$ be the number of trials until the first success if there were no cap $m$).\n(a) [3m] Prove that $\\mathbb{E}[Y] = \\frac{1 - q^m}{p}$.\n(b) [3m] Find $P(Y = m)$ and show that as $m \\to \\infty$, $\\mathbb{E}[Y] \\to \\frac{1}{p}$. If $p = 0.2$, find the smallest cap $m$ such that $\\mathbb{E}[Y]$ is at least $95\\%$ of the uncapped mean $\\mathbb{E}[X]$.`,
        solution: `(a) For $0 \\le k \\le m - 1$, $P(Y > k) = P(X > k) = q^k$. For $k \\ge m$, $P(Y > k) = 0$. Therefore $\\mathbb{E}[Y] = \\sum_{k=0}^{m-1} q^k = \\frac{1 - q^m}{1 - q} = \\frac{1 - q^m}{p}$.\n(b) $P(Y = m) = P(X \\ge m) = q^{m-1}$. As $m \\to \\infty$, $q^m \\to 0$ so $\\mathbb{E}[Y] \\to \\frac{1}{p}$. We need $\\frac{\\mathbb{E}[Y]}{\\mathbb{E}[X]} = 1 - q^m \\ge 0.95 \\implies 0.8^m \\le 0.05 \\implies m \\ge \\frac{\\ln 0.05}{\\ln 0.8} \\approx 13.43$, so $m = 14$.`
      },
      {
        num: 7, marks: 5, topic: 'First-Principles Variance of a Geometric Random Variable',
        prompt: `Let $X \\sim \\operatorname{Geo}(p)$ (taking values $1, 2, 3, \\dots$) with $p \\in (0, 1)$ and $q = 1 - p$.\n(a) [3m] By differentiating $\\sum_{k=0}^\\infty q^k = \\frac{1}{1 - q}$ twice, prove from first principles that $\\mathbb{E}[X(X - 1)] = \\frac{2q}{p^2}$.\n(b) [2m] Deduce that $\\operatorname{Var}(X) = \\frac{q}{p^2}$, and prove that $\\operatorname{Var}(X) > \\mathbb{E}[X]$ if and only if $p < \\frac{1}{2}$.`,
        solution: `(a) Differentiating twice gives $\\sum_{k=2}^\\infty k(k-1)q^{k-2} = \\frac{2}{(1 - q)^3} = \\frac{2}{p^3}$. Thus $\\mathbb{E}[X(X-1)] = pq\\sum_{k=2}^\\infty k(k-1)q^{k-2} = \\frac{2q}{p^2}$.\n(b) $\\operatorname{Var}(X) = \\mathbb{E}[X(X-1)] + \\mathbb{E}[X] - (\\mathbb{E}[X])^2 = \\frac{2q}{p^2} + \\frac{1}{p} - \\frac{1}{p^2} = \\frac{2q + p - 1}{p^2} = \\frac{q}{p^2}$. Comparing: $\\frac{q}{p^2} > \\frac{1}{p} \\iff 1 - p > p \\iff p < \\frac{1}{2}$.`
      },
      {
        num: 8, marks: 5, topic: 'Combining Independent Radioactive Emission Streams',
        prompt: `Two independent radioactive sources A and B emit particles independently and singly at constant average rates of $2.5$ and $1.5$ particles per second respectively.\n(a) [2m] Find the exact probability that a total of $3$ particles are detected in $1$ second, and given that $3$ particles were detected, find the exact probability that ALL $3$ came from source A.\n(b) [3m] Find the smallest integer duration $T$ (in seconds) such that the probability of detecting at least $1$ particle from A AND at least $1$ particle from B in $T$ seconds exceeds $0.90$.`,
        solution: `(a) Total count $N \\sim \\operatorname{Po}(4)$, so $P(N = 3) = \\frac{4^3 e^{-4}}{3!} = \\frac{32}{3}e^{-4} \\approx 0.1954$. Given $N = 3$, $A \\mid N=3 \\sim \\operatorname{B}(3, 2.5/4) = \\operatorname{B}(3, 5/8)$, so $P(A = 3 \\mid N = 3) = \\left(\\frac{5}{8}\\right)^3 = \\frac{125}{512}$.\n(b) $P(A_T \\ge 1, B_T \\ge 1) = (1 - e^{-2.5T})(1 - e^{-1.5T})$. For $T = 1$: $0.9179 \\times 0.7769 \\approx 0.713 < 0.90$. For $T = 2$: $(1 - e^{-5})(1 - e^{-3}) \\approx 0.9438 > 0.90$. Smallest integer duration is $T = 2$ seconds.`
      },
      {
        num: 9, marks: 6, topic: 'Conditioning a Waiting Time on Divisibility',
        prompt: `A fair six-sided die is rolled repeatedly until the first $6$ appears, requiring $X$ rolls.\n(a) [3m] Find the exact probability that $X$ is a multiple of $3$.\n(b) [3m] Given that $X$ is a multiple of $3$, find the exact conditional expectation $\\mathbb{E}[X \\mid X \\text{ is a multiple of } 3]$.`,
        solution: `(a) With $p = \\frac{1}{6}, q = \\frac{5}{6}$: $P(3 \\mid X) = \\sum_{k=1}^\\infty p q^{3k-1} = \\frac{p q^2}{1 - q^3} = \\frac{(1/6)(25/36)}{1 - 125/216} = \\frac{25}{91}$.\n(b) For $k \\ge 1$, $P(X = 3k \\mid 3 \\mid X) = \\frac{p q^{3k-1}}{p q^2/(1 - q^3)} = (1 - q^3)(q^3)^{k-1}$, so $X/3 \\mid (3 \\mid X) \\sim \\operatorname{Geo}(1 - q^3)$ with $1 - q^3 = \\frac{91}{216}$. Hence $\\mathbb{E}[X \\mid 3 \\mid X] = 3\\cdot\\frac{216}{91} = \\frac{648}{91}$.`
      }
    ]
  },

  // =========================================================================
  // 6. fm-9649-3-2-crv — Continuous RVs, PDF/CDF, Uniform & Exponential
  // =========================================================================
  'fm-9649-3-2-crv-a': {
    moduleId: 'fm-9649-3-2-crv-a',
    baseModuleId: 'fm-9649-3-2-crv',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.2 Exam A',
    title: 'Continuous RVs, PDF/CDF, Uniform & Exponential — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Probability Integral Transform & Inverse CDF Sampling',
        prompt: `Let $X$ be a continuous random variable with strictly increasing continuous CDF $F_X(x)$ on $\\mathbb{R}$.\n(a) [2m] Prove that the random variable $U = F_X(X)$ follows the continuous uniform distribution $U(0, 1)$.\n(b) [3m] Conversely, if $U \\sim U(0, 1)$, find an explicit function $g(U)$ such that $Y = g(U)$ follows $\\operatorname{Exp}(\\lambda)$, and verify your answer by finding the CDF of $Y$.`,
        solution: `(a) For any $u \\in (0, 1)$, $F_U(u) = P(F_X(X) \\le u) = P(X \\le F_X^{-1}(u)) = F_X(F_X^{-1}(u)) = u$, which is the CDF of $U(0, 1)$.\n(b) Set $u = 1 - e^{-\\lambda y} \\implies y = -\\frac{1}{\\lambda}\\ln(1 - u)$. (Or simply $Y = -\\frac{1}{\\lambda}\\ln U$ since $1 - U \\sim U(0,1)$.) Check for $y > 0$: $P(-\\frac{1}{\\lambda}\\ln U \\le y) = P(U \\ge e^{-\\lambda y}) = 1 - e^{-\\lambda y}$, which is $\\operatorname{Exp}(\\lambda)$.`
      },
      {
        num: 2, marks: 6, topic: 'Competing Exponential Clocks & Memorylessness',
        prompt: `Two independent lightbulbs have lifetimes $T_1 \\sim \\operatorname{Exp}(\\lambda_1)$ and $T_2 \\sim \\operatorname{Exp}(\\lambda_2)$.\n(a) [3m] Find the distribution of $W = \\min(T_1, T_2)$ and prove that $P(T_1 < T_2) = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$.\n(b) [3m] Find the exact expected value of $M = \\max(T_1, T_2)$ by two distinct methods, verifying that both methods agree.`,
        solution: `(a) $P(W > t) = P(T_1 > t)P(T_2 > t) = e^{-(\\lambda_1+\\lambda_2)t} \\implies W \\sim \\operatorname{Exp}(\\lambda_1 + \\lambda_2)$. $P(T_1 < T_2) = \\int_0^\\infty \\lambda_1 e^{-\\lambda_1 t} e^{-\\lambda_2 t}\\,dt = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$.\n(b) Method 1: $\\mathbb{E}[M] = \\mathbb{E}[T_1] + \\mathbb{E}[T_2] - \\mathbb{E}[W] = \\frac{1}{\\lambda_1} + \\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_1 + \\lambda_2}$. Method 2: $P(M > t) = 1 - (1 - e^{-\\lambda_1 t})(1 - e^{-\\lambda_2 t}) = e^{-\\lambda_1 t} + e^{-\\lambda_2 t} - e^{-(\\lambda_1+\\lambda_2)t}$, whose integral over $(0, \\infty)$ is $\\frac{1}{\\lambda_1} + \\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_1 + \\lambda_2}$.`
      },
      {
        num: 3, marks: 6, topic: 'Piecewise PDF, Median, Mode & Nonlinear Transformation',
        prompt: `A continuous random variable $X$ has PDF $f(x) = k(1 - x^2)$ for $-1 \\le x \\le 1$, and $0$ otherwise.\n(a) [2m] Find $k$, $\\mathbb{E}[X]$, and $\\operatorname{Var}(X)$.\n(b) [4m] Let $Y = X^2$. Find the exact CDF $F_Y(y)$ and PDF $f_Y(y)$ for $0 < y < 1$, and hence find $\\mathbb{E}[Y]$ and the exact median of $Y$ (to 3 s.f. or as a root of a cubic).`,
        solution: `(a) $\\int_{-1}^1 k(1 - x^2)\\,dx = \\frac{4}{3}k = 1 \\implies k = \\frac{3}{4}$. By symmetry $\\mathbb{E}[X] = 0$. $\\operatorname{Var}(X) = \\mathbb{E}[X^2] = \\frac{3}{4}\\int_{-1}^1 (x^2 - x^4)\\,dx = \\frac{3}{4}\\left(\\frac{2}{3} - \\frac{2}{5}\\right) = \\frac{1}{5}$.\n(b) For $0 < y < 1$: $F_Y(y) = P(-\\sqrt{y} \\le X \\le \\sqrt{y}) = 2\\int_0^{\\sqrt{y}} \\frac{3}{4}(1 - x^2)\\,dx = \\frac{3}{2}\\sqrt{y} - \\frac{1}{2}y^{3/2}$. Differentiating: $f_Y(y) = \\frac{3}{4}(y^{-1/2} - y^{1/2})$ for $0 < y < 1$. $\\mathbb{E}[Y] = \\mathbb{E}[X^2] = \\frac{1}{5}$. Median $m$ satisfies $\\frac{3}{2}u - \\frac{1}{2}u^3 = \\frac{1}{2}$ where $u = \\sqrt{m}$, i.e. $u^3 - 3u + 1 = 0 \\implies u \\approx 0.3473 \\implies m = u^2 \\approx 0.121$.`
      },
      {
        num: 4, marks: 6, topic: 'Order Statistics of Uniform Random Variables',
        prompt: `Let $U_1, U_2, \\dots, U_n \\stackrel{\\text{iid}}{\\sim} U(0, 1)$, and define $X_{(1)} = \\min(U_1, \\dots, U_n)$ and $X_{(n)} = \\max(U_1, \\dots, U_n)$.\n(a) [3m] Find the exact PDFs of $X_{(n)}$ and $X_{(1)}$, and prove that $\\mathbb{E}[X_{(n)}] = \\frac{n}{n + 1}$ and $\\mathbb{E}[X_{(1)}] = \\frac{1}{n + 1}$.\n(b) [3m] Hence find the expected range $\\mathbb{E}[X_{(n)} - X_{(1)}]$, and find $\\operatorname{Var}(X_{(n)})$ explicitly in terms of $n$.`,
        solution: `(a) $F_{X_{(n)}}(x) = P(\\text{all } U_i \\le x) = x^n \\implies f_{X_{(n)}}(x) = n x^{n-1}$ on $(0, 1)$. $\\mathbb{E}[X_{(n)}] = \\int_0^1 n x^n\\,dx = \\frac{n}{n+1}$. Similarly $F_{X_{(1)}}(x) = 1 - (1-x)^n \\implies f_{X_{(1)}}(x) = n(1-x)^{n-1}$, and by symmetry $X_{(1)} \\stackrel{d}{=} 1 - X_{(n)}$, so $\\mathbb{E}[X_{(1)}] = \\frac{1}{n+1}$.\n(b) $\\mathbb{E}[X_{(n)} - X_{(1)}] = \\frac{n - 1}{n + 1}$. $\\mathbb{E}[X_{(n)}^2] = \\int_0^1 n x^{n+1}\\,dx = \\frac{n}{n+2}$, so $\\operatorname{Var}(X_{(n)}) = \\frac{n}{n+2} - \\frac{n^2}{(n+1)^2} = \\frac{n}{(n+1)^2(n+2)}$.`
      },
      {
        num: 5, marks: 6, topic: 'Geometric Probability: Broken Stick & Triangle Inequality',
        prompt: `A stick of length $1$ is broken at two independent points $X, Y \\sim U(0, 1)$, producing three pieces.\n(a) [3m] Prove that the probability that the three pieces can form a non-degenerate triangle is $\\frac{1}{4}$.\n(b) [3m] Now suppose instead the stick is broken at $X \\sim U(0, 1)$, and then the LONGER piece is broken uniformly at random. Find the exact probability that the resulting three pieces can form a triangle.`,
        solution: `(a) A triangle forms iff every piece has length $< \\frac{1}{2}$. For $X < Y$, this requires $X < \\frac{1}{2}$, $Y > \\frac{1}{2}$, and $Y - X < \\frac{1}{2}$ — a right triangle of legs $\\frac{1}{2}, \\frac{1}{2}$, area $\\frac{1}{8}$. By symmetry for $Y < X$, another area $\\frac{1}{8}$. Total probability $= \\frac{1}{4}$.\n(b) By symmetry assume $X > \\frac{1}{2}$ (conditional on $X \\in (\\frac{1}{2}, 1)$, $X \\sim U(\\frac{1}{2}, 1)$). The shorter piece is $1 - X < \\frac{1}{2}$. Breaking the longer piece $[0, X]$ at $Z \\sim U(0, X)$ gives lengths $Z, X - Z, 1 - X$. We need $Z < \\frac{1}{2}$ and $X - Z < \\frac{1}{2}$, i.e. $X - \\frac{1}{2} < Z < \\frac{1}{2}$, an interval of length $1 - X$. Conditional prob $= \\frac{1 - X}{X}$. Integrating over $X \\sim U(\\frac{1}{2}, 1)$ (PDF $2$): $\\int_{1/2}^1 2\\left(\\frac{1}{x} - 1\\right)dx = 2[\\ln x - x]_{1/2}^1 = 2\\ln 2 - 1 \\approx 0.3863$.`
      },
      {
        num: 6, marks: 5, topic: 'Poisson-Exponential Duality & Waiting Time Paradox',
        prompt: `Buses arrive at a stop independently and singly at a constant average rate of $\\lambda = \\frac{1}{10}$ per minute (mean headway $10$ minutes).\n(a) [2m] Derive the distribution of the inter-arrival time $T$ between consecutive buses from first principles.\n(b) [3m] A passenger arrives at a random time $t_0$ (long after the process began). Find the expected time until the NEXT bus and the expected time since the PREVIOUS bus, and hence explain the "Inspection Paradox": why the expected length of the bus interval the passenger lands in is $20$ minutes rather than $10$ minutes.`,
        solution: `(a) $P(T > t) = P(0 \\text{ arrivals in } (0, t]) = e^{-\\lambda t}$ for $t \\ge 0$. Thus $F_T(t) = 1 - e^{-\\lambda t}$, which is $\\operatorname{Exp}(\\lambda)$.\n(b) By memorylessness looking forward, time until next bus $R \\sim \\operatorname{Exp}(1/10)$ has $\\mathbb{E}[R] = 10$ min. By time-reversibility of the Poisson process looking backward, time since previous bus $A \\sim \\operatorname{Exp}(1/10)$ has $\\mathbb{E}[A] = 10$ min (independent of $R$). Thus the total interval containing $t_0$ has length $L = A + R$ with $\\mathbb{E}[L] = 20$ min! Intuitively, a random arrival is length-biased: it is proportionally more likely to land inside a longer headway than a short one.`
      },
      {
        num: 7, marks: 5, topic: 'Triangular PDF, Interquartile Range & Conditional Tail',
        prompt: `A continuous random variable $X$ has PDF $f(x) = cx$ for $0 \\le x \\le 2$, $f(x) = c(4 - x)$ for $2 < x \\le 4$, and $0$ otherwise.\n(a) [2m] Find the constant $c$ and the complete CDF $F(x)$ for all $x \\in \\mathbb{R}$.\n(b) [3m] Find the exact interquartile range (IQR) of $X$, and compute $P(X > 3 \\mid X > 1)$.`,
        solution: `(a) Total area of the triangle is $\\frac{1}{2}(4)(2c) = 4c = 1 \\implies c = \\frac{1}{4}$. CDF: $F(x) = 0$ ($x < 0$), $\\frac{x^2}{8}$ ($0 \\le x \\le 2$), $1 - \\frac{(4 - x)^2}{8}$ ($2 < x \\le 4$), and $1$ ($x > 4$).\n(b) $Q_1$: $\\frac{q_1^2}{8} = \\frac{1}{4} \\implies q_1 = \\sqrt{2}$. By symmetry about $2$, $q_3 = 4 - \\sqrt{2}$, so $\\text{IQR} = 4 - 2\\sqrt{2}$. $P(X > 3 \\mid X > 1) = \\frac{P(X > 3)}{P(X > 1)} = \\frac{1/8}{7/8} = \\frac{1}{7}$.`
      },
      {
        num: 8, marks: 5, topic: 'Continuous Memorylessness Characterises Exponential',
        prompt: `Let $T > 0$ be a continuous lifetime with strictly positive, differentiable survival function $S(t) = P(T > t)$ on $[0, \\infty)$ satisfying $S(0) = 1$ and $S'(0) = -\\lambda < 0$.\n(a) [3m] Prove that if $P(T > s + t \\mid T > s) = P(T > t)$ for all $s, t \\ge 0$, then $S'(s) = -\\lambda S(s)$ for all $s \\ge 0$, and deduce that $T \\sim \\operatorname{Exp}(\\lambda)$.\n(b) [2m] A component's lifetime (in hours) follows $\\operatorname{Exp}(0.02)$. Given it has already survived $40$ hours, find the exact probability it survives at least another $50$ hours, and state its conditional expected total lifetime.`,
        solution: `(a) Memorylessness gives $S(s + t) = S(s)S(t)$. Differentiating w.r.t. $t$ and setting $t = 0$: $S'(s) = S(s)S'(0) = -\\lambda S(s)$. Integrating with $S(0) = 1$ yields $S(s) = e^{-\\lambda s}$, so $T \\sim \\operatorname{Exp}(\\lambda)$.\n(b) $P(T > 90 \\mid T > 40) = P(T > 50) = e^{-0.02(50)} = e^{-1}$. Expected total lifetime $= 40 + \\frac{1}{0.02} = 90$ hours.`
      },
      {
        num: 9, marks: 6, topic: 'Reciprocal Transformation of a Uniform Random Variable',
        prompt: `Let $X \\sim U(0, 1)$ and define $Y = \\frac{1}{X}$.\n(a) [3m] Derive the exact CDF $F_Y(y)$ and PDF $f_Y(y)$ of $Y$, carefully specifying the support.\n(b) [3m] Prove that $\\mathbb{E}[Y]$ does NOT exist, yet the median $m_Y$ of $Y$ is finite and satisfies $m_Y = \\frac{1}{m_X}$ (where $m_X$ is the median of $X$).`,
        solution: `(a) Since $X \\in (0, 1)$, $Y \\in (1, \\infty)$. For $y > 1$: $F_Y(y) = P(1/X \\le y) = P(X \\ge 1/y) = 1 - \\frac{1}{y}$ ($0$ for $y \\le 1$). Differentiating gives $f_Y(y) = \\frac{1}{y^2}$ for $y > 1$ ($0$ otherwise).\n(b) $\\mathbb{E}[Y] = \\int_1^\\infty y\\cdot\\frac{1}{y^2}\\,dy = [\\ln y]_1^\\infty = \\infty$ (diverges). Median: $1 - \\frac{1}{m_Y} = \\frac{1}{2} \\implies m_Y = 2 = \\frac{1}{1/2} = \\frac{1}{m_X}$.`
      }
    ]
  },

  'fm-9649-3-2-crv-b': {
    moduleId: 'fm-9649-3-2-crv-b',
    baseModuleId: 'fm-9649-3-2-crv',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.2 Exam B',
    title: 'Continuous RVs, PDF/CDF, Uniform & Exponential — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Tail-Integral Expectation Identity & Pareto Distribution',
        prompt: `A continuous non-negative random variable $X \\ge 0$ has PDF $f(x)$ and survival function $S(x) = P(X > x) = 1 - F(x)$.\n(a) [2m] Assuming $x S(x) \\to 0$ as $x \\to \\infty$, prove that $\\mathbb{E}[X] = \\int_0^\\infty S(x)\\,dx$.\n(b) [3m] A Pareto random variable has $S(x) = x^{-\\alpha}$ for $x \\ge 1$ ($S(x) = 1$ for $0 \\le x < 1$), where $\\alpha > 0$. Determine the exact range of $\\alpha$ for which (i) $\\mathbb{E}[X]$ is finite, and (ii) $\\operatorname{Var}(X)$ is finite, giving their closed-form values when finite.`,
        solution: `(a) $\\int_0^\\infty S(x)\\,dx = [x S(x)]_0^\\infty - \\int_0^\\infty x(-f(x))\\,dx = 0 + \\int_0^\\infty x f(x)\\,dx = \\mathbb{E}[X]$.\n(b) $\\mathbb{E}[X] = \\int_0^1 1\\,dx + \\int_1^\\infty x^{-\\alpha}\\,dx = 1 + \\frac{1}{\\alpha - 1} = \\frac{\\alpha}{\\alpha - 1}$, finite iff $\\alpha > 1$. PDF is $f(x) = \\alpha x^{-\\alpha-1}$ ($x \\ge 1$), so $\\mathbb{E}[X^2] = \\int_1^\\infty \\alpha x^{1-\\alpha}\\,dx = \\frac{\\alpha}{\\alpha - 2}$, finite iff $\\alpha > 2$. Then $\\operatorname{Var}(X) = \\frac{\\alpha}{\\alpha - 2} - \\frac{\\alpha^2}{(\\alpha - 1)^2} = \\frac{\\alpha}{(\\alpha - 1)^2(\\alpha - 2)}$.`
      },
      {
        num: 2, marks: 5, topic: 'Sum of Two Independent Uniform RVs (Triangular Law)',
        prompt: `Let $X, Y \\stackrel{\\text{iid}}{\\sim} U(0, 1)$, and let $S = X + Y$.\n(a) [3m] Derive the exact CDF $F_S(s)$ and PDF $f_S(s)$ for $0 \\le s \\le 2$.\n(b) [2m] Find $P(|X - Y| \\le \\frac{1}{2})$ and compute $\\mathbb{E}[|X - Y|]$ directly from the distribution of $|X - Y|$.`,
        solution: `(a) For $0 \\le s \\le 1$: $F_S(s) = \\frac{1}{2}s^2 \\implies f_S(s) = s$. For $1 < s \\le 2$: $F_S(s) = 1 - \\frac{1}{2}(2 - s)^2 \\implies f_S(s) = 2 - s$.\n(b) Let $D = |X - Y|$. For $d \\in [0, 1]$, $P(D > d) = (1 - d)^2$ (two corner triangles of leg $1-d$), so $F_D(d) = 1 - (1 - d)^2$. Thus $P(D \\le \\frac{1}{2}) = 1 - \\frac{1}{4} = \\frac{3}{4}$, and $\\mathbb{E}[D] = \\int_0^1 (1 - d)^2\\,dd = \\frac{1}{3}$.`
      },
      {
        num: 3, marks: 6, topic: 'Hazard Rate & Characterisation of Exponential',
        prompt: `For a positive continuous lifetime $T > 0$ with PDF $f(t)$ and survival function $S(t) = 1 - F(t)$, the hazard (failure) rate is defined by $h(t) = \\frac{f(t)}{S(t)}$.\n(a) [3m] Prove that $S(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right)$, and deduce that $T \\sim \\operatorname{Exp}(\\lambda)$ if and only if $h(t)$ is constant ($h(t) = \\lambda$).\n(b) [3m] A machine part wears out with linearly increasing hazard rate $h(t) = kt$ ($k > 0, t > 0$). Find its PDF $f(t)$, median lifetime $m$, and exact mean $\\mathbb{E}[T]$ (given $\\int_0^\\infty e^{-u^2}\\,du = \\frac{\\sqrt{\\pi}}{2}$).`,
        solution: `(a) Since $S'(t) = -f(t)$, $h(t) = -\\frac{S'(t)}{S(t)} = -\\frac{d}{dt}\\ln S(t)$. Integrating from $0$ to $t$ with $S(0) = 1$ gives $\\ln S(t) = -\\int_0^t h(u)\\,du \\implies S(t) = \\exp(-\\int_0^t h(u)\\,du)$. Constant $h(t) = \\lambda \\iff S(t) = e^{-\\lambda t} \\iff T \\sim \\operatorname{Exp}(\\lambda)$.\n(b) $S(t) = e^{-kt^2/2}$, so $f(t) = k t e^{-kt^2/2}$ ($t > 0$, Rayleigh distribution). Median: $e^{-km^2/2} = \\frac{1}{2} \\implies m = \\sqrt{\\frac{2\\ln 2}{k}}$. Mean: $\\mathbb{E}[T] = \\int_0^\\infty e^{-kt^2/2}\\,dt = \\sqrt{\\frac{2}{k}}\\int_0^\\infty e^{-u^2}\\,du = \\sqrt{\\frac{\\pi}{2k}}$.`
      },
      {
        num: 4, marks: 6, topic: 'Truncated Exponential & Conditional Expectation',
        prompt: `Let $X \\sim \\operatorname{Exp}(\\lambda)$ with $\\lambda > 0$. A sensor can only measure values up to a ceiling $c > 0$, so it records $Y = \\min(X, c)$ (censored) or alternatively we condition on $X \\le c$.\n(a) [3m] Compute $\\mathbb{E}[X \\mid X \\le c]$ explicitly in terms of $\\lambda$ and $c$, and verify its limit as $c \\to 0^+$ (explaining intuitively why it approaches $c/2$!).\n(b) [3m] Compute $\\mathbb{E}[\\min(X, c)]$ and prove that $\\mathbb{E}[\\min(X, c)] = \\frac{1 - e^{-\\lambda c}}{\\lambda}$.`,
        solution: `(a) $\\mathbb{E}[X \\mid X \\le c] = \\frac{\\int_0^c x\\lambda e^{-\\lambda x}\\,dx}{1 - e^{-\\lambda c}} = \\frac{[-x e^{-\\lambda x}]_0^c + \\int_0^c e^{-\\lambda x}\\,dx}{1 - e^{-\\lambda c}} = \\frac{1 - (1 + \\lambda c)e^{-\\lambda c}}{\\lambda(1 - e^{-\\lambda c})}$. As $c \\to 0^+$, Taylor expanding $e^{-\\lambda c} = 1 - \\lambda c + \\frac{\\lambda^2 c^2}{2} - \\dots$ gives $\\frac{\\frac{1}{2}\\lambda^2 c^2 + O(c^3)}{\\lambda(\\lambda c + O(c^2))} \\to \\frac{c}{2}$ — on a tiny interval $[0, c]$, the PDF is nearly flat (Uniform), whose mean is $c/2$!\n(b) Using tail-integral: $P(\\min(X, c) > t) = e^{-\\lambda t}$ for $0 \\le t < c$ and $0$ for $t \\ge c$. Therefore $\\mathbb{E}[\\min(X, c)] = \\int_0^c e^{-\\lambda t}\\,dt = \\frac{1 - e^{-\\lambda c}}{\\lambda}$.`
      },
      {
        num: 5, marks: 6, topic: 'Transformation of a Uniform Angle (Cauchy Surprise)',
        prompt: `A laser mounted at $(0, 1)$ aims downward at a random angle $\\Theta \\sim U\\!\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ measured from the negative $y$-axis, hitting the $x$-axis at $X = \\tan\\Theta$.\n(a) [3m] Derive the exact CDF $F_X(x)$ and PDF $f_X(x)$ for $x \\in \\mathbb{R}$, and find the exact interquartile range (IQR) of $X$.\n(b) [3m] Prove that $\\mathbb{E}[|X|] = \\infty$, so the mean of $X$ does NOT exist, even though $f_X(x)$ is perfectly symmetric around $0$.`,
        solution: `(a) $F_X(x) = P(\\tan\\Theta \\le x) = P(\\Theta \\le \\arctan x) = \\frac{\\arctan x + \\pi/2}{\\pi} = \\frac{1}{2} + \\frac{1}{\\pi}\\arctan x$. Differentiating: $f_X(x) = \\frac{1}{\\pi(1 + x^2)}$ for $x \\in \\mathbb{R}$ (standard Cauchy). $Q_1$: $\\arctan x = -\\frac{\\pi}{4} \\implies x = -1$; $Q_3$: $x = 1$. Thus $\\text{IQR} = 1 - (-1) = 2$.\n(b) $\\mathbb{E}[|X|] = 2\\int_0^\\infty \\frac{x}{\\pi(1 + x^2)}\\,dx = \\frac{1}{\\pi}\\left[\\ln(1 + x^2)\\right]_0^\\infty = \\infty$. Because $\\mathbb{E}[|X|]$ diverges, $\\mathbb{E}[X]$ is undefined (the tails decay too slowly at $O(x^{-2})$).`
      },
      {
        num: 6, marks: 6, topic: 'Median Minimises Mean Absolute Deviation',
        prompt: `Let $X$ be a continuous random variable with positive PDF $f(x)$ on $\\mathbb{R}$ and finite mean $\\mu$. Define $g(a) = \\mathbb{E}[|X - a|]$ for $a \\in \\mathbb{R}$.\n(a) [3m] Prove that $g'(a) = 2F(a) - 1$, and deduce that $g(a)$ is uniquely minimised when $a$ is the median $m$ of $X$.\n(b) [3m] For $X \\sim \\operatorname{Exp}(1)$, compare $\\mathbb{E}[|X - m|]$ (about the median) with $\\mathbb{E}[|X - \\mu|]$ (about the mean), proving strictly that $\\mathbb{E}[|X - m|] < \\mathbb{E}[|X - \\mu|]$.`,
        solution: `(a) $g(a) = \\int_{-\\infty}^a (a - x)f(x)\\,dx + \\int_a^\\infty (x - a)f(x)\\,dx$. Differentiating w.r.t. $a$: $g'(a) = \\int_{-\\infty}^a f(x)\\,dx - \\int_a^\\infty f(x)\\,dx = F(a) - (1 - F(a)) = 2F(a) - 1$. Since $g''(a) = 2f(a) > 0$, $g$ is strictly convex and uniquely minimised at $F(a) = \\frac{1}{2}$, i.e. $a = m$.\n(b) For $\\operatorname{Exp}(1)$, $F(x) = 1 - e^{-x}$, $\\mu = 1$, $m = \\ln 2$. In general, $g(a) = a - 1 + 2\\int_a^\\infty (x - a)e^{-x}\\,dx = a - 1 + 2e^{-a}$. At $a = m = \\ln 2$: $g(\\ln 2) = \\ln 2 - 1 + 2(\\frac{1}{2}) = \\ln 2 \\approx 0.6931$. At $a = \\mu = 1$: $g(1) = 2e^{-1} \\approx 0.7358$. Clearly $\\ln 2 < 2/e$.`
      },
      {
        num: 7, marks: 5, topic: 'Mean Minimises Mean Squared Error',
        prompt: `Let $X$ be a continuous random variable with finite mean $\\mu$ and finite variance $\\sigma^2 > 0$. Define $h(a) = \\mathbb{E}[(X - a)^2]$ for $a \\in \\mathbb{R}$.\n(a) [3m] Prove algebraically (without differentiation) that $h(a) = \\sigma^2 + (\\mu - a)^2$, and deduce the unique minimiser and minimum value of $h(a)$.\n(b) [2m] For $X \\sim U(0, 6)$, evaluate $h(3)$ and $h(4)$ directly from the identity in (a).`,
        solution: `(a) $(X - a)^2 = [(X - \\mu) + (\\mu - a)]^2 = (X - \\mu)^2 + 2(\\mu - a)(X - \\mu) + (\\mu - a)^2$. Taking expectations and using $\\mathbb{E}[X - \\mu] = 0$ yields $h(a) = \\sigma^2 + (\\mu - a)^2 \\ge \\sigma^2$, uniquely minimised at $a = \\mu$ with minimum value $\\sigma^2$.\n(b) For $X \\sim U(0, 6)$: $\\mu = 3, \\sigma^2 = \\frac{6^2}{12} = 3$. Thus $h(3) = 3$ and $h(4) = 3 + (3 - 4)^2 = 4$.`
      },
      {
        num: 8, marks: 5, topic: 'Series vs Parallel Reliability of Exponential Components',
        prompt: `A system uses two identical independent components with lifetimes $T_1, T_2 \\stackrel{\\text{iid}}{\\sim} \\operatorname{Exp}(\\lambda)$ ($\\lambda > 0$).\n(a) [2m] In a **series** configuration (lifetime $S = \\min(T_1, T_2)$), find $P(S > t)$ and $\\mathbb{E}[S]$.\n(b) [3m] In a **parallel** configuration (lifetime $P = \\max(T_1, T_2)$), find the PDF of $P$, compute $\\mathbb{E}[P]$, and prove that $\\frac{\\mathbb{E}[P]}{\\mathbb{E}[S]} = 3$ regardless of $\\lambda$.`,
        solution: `(a) $P(S > t) = P(T_1 > t)P(T_2 > t) = e^{-2\\lambda t}$, so $S \\sim \\operatorname{Exp}(2\\lambda)$ and $\\mathbb{E}[S] = \\frac{1}{2\\lambda}$.\n(b) $F_P(t) = P(T_1 \\le t)P(T_2 \\le t) = (1 - e^{-\\lambda t})^2$, so $f_P(t) = 2\\lambda e^{-\\lambda t}(1 - e^{-\\lambda t})$ ($t \\ge 0$). $\\mathbb{E}[P] = \\mathbb{E}[T_1] + \\mathbb{E}[T_2] - \\mathbb{E}[S] = \\frac{2}{\\lambda} - \\frac{1}{2\\lambda} = \\frac{3}{2\\lambda}$. Hence $\\frac{\\mathbb{E}[P]}{\\mathbb{E}[S]} = 3$.`
      },
      {
        num: 9, marks: 6, topic: 'Geometric Probability: The Café Meeting Problem',
        prompt: `Alice and Bob independently arrive at a café at uniformly random times $X, Y \\stackrel{\\text{iid}}{\\sim} U(0, 60)$ (minutes past noon). Each waits at most $w$ minutes ($0 < w < 60$) before leaving if the other has not yet arrived.\n(a) [3m] Prove geometrically that the probability they meet is $1 - \\left(1 - \\frac{w}{60}\\right)^2$.\n(b) [3m] Find the exact value of $w$ for which they meet with probability $\\frac{3}{4}$. Then, for $w = 15$, find the exact conditional probability that Alice arrived by 12:15 pm ($X \\le 15$) given that they DO meet.`,
        solution: `(a) They fail to meet iff $|X - Y| > w$, which corresponds to two congruent right triangles of leg $60 - w$ in the $60 \\times 60$ square, total area $(60 - w)^2$. Hence $P(|X - Y| \\le w) = 1 - \\left(\\frac{60 - w}{60}\\right)^2 = 1 - \\left(1 - \\frac{w}{60}\\right)^2$.\n(b) $1 - (1 - w/60)^2 = \\frac{3}{4} \\implies 1 - \\frac{w}{60} = \\frac{1}{2} \\implies w = 30$ min. For $w = 15$: meeting area $= 3600 - 45^2 = 1575$. Meeting with $X \\le 15$ requires $0 \\le x \\le 15$ and $0 \\le y \\le x + 15$, area $= \\int_0^{15}(x + 15)\\,dx = 337.5$. Conditional probability $= \\frac{337.5}{1575} = \\frac{3}{14}$.`
      }
    ]
  },

  // =========================================================================
  // 7. fm-9649-3-3-tests-ci — Hypothesis Testing (t, chi^2) & Confidence Intervals (no Yates)
  // =========================================================================
  'fm-9649-3-3-tests-ci-a': {
    moduleId: 'fm-9649-3-3-tests-ci-a',
    baseModuleId: 'fm-9649-3-3-tests-ci',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.3 Exam A',
    title: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Duality of Two-Sided t-Test & Confidence Interval',
        prompt: `A random sample of size $n = 16$ from $N(\\mu, \\sigma^2)$ yields $\\bar{x} = 24.5$ and unbiased sample variance $s^2 = 16.0$.\n(a) [3m] Construct an exact $95\\%$ confidence interval for $\\mu$ (given $t_{15, 0.025} = 2.131$), and prove generally that $H_0: \\mu = \\mu_0$ is rejected at the $\\alpha$ significance level (two-tailed) IF AND ONLY IF $\\mu_0$ lies outside the $(1 - \\alpha)$ confidence interval.\n(b) [2m] Without computing a new test statistic, state the decision for testing $H_0: \\mu = 22.0$ vs $H_1: \\mu \\neq 22.0$ at the $5\\%$ level, and find the range of $\\mu_0$ that would NOT be rejected.`,
        solution: `(a) $\\text{SE} = \\frac{s}{\\sqrt{n}} = \\frac{4}{4} = 1$. $95\\%$ CI: $24.5 \\pm 2.131(1) = [22.369, 26.631]$. General proof: We fail to reject $H_0$ iff $\\left|\\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}\\right| \\le t_{n-1, \\alpha/2} \\iff \\bar{x} - t_{n-1,\\alpha/2}\\frac{s}{\\sqrt{n}} \\le \\mu_0 \\le \\bar{x} + t_{n-1,\\alpha/2}\\frac{s}{\\sqrt{n}} \\iff \\mu_0 \\in \\text{CI}_{1-\\alpha}$.\n(b) Since $22.0 \\notin [22.369, 26.631]$, reject $H_0$ at the $5\\%$ level. Any $\\mu_0 \\in [22.369, 26.631]$ is not rejected.`
      },
      {
        num: 2, marks: 6, topic: 'Paired vs Unpaired Two-Sample t-Test Power',
        prompt: `To test a new training regimen, $n = 10$ athletes are timed before ($X_i$) and after ($Y_i$). Let $D_i = X_i - Y_i$. Suppose $\\bar{x} = 12.40, s_X^2 = 1.00$, $\\bar{y} = 11.90, s_Y^2 = 1.00$, and the sample variance of the differences is $s_D^2 = 0.25$.\n(a) [3m] Perform an appropriate hypothesis test at the $1\\%$ level to determine whether the training regimen reduces athletes' times, justifying your choice of test and stating any assumptions required (critical values: $t_{9, 0.01} = 2.821$, $t_{18, 0.01} = 2.552$).\n(b) [3m] Suppose a researcher ignores the pairing and treats the before/after times as two independent samples, applying a pooled two-sample $t$-test ($t_{18, 0.01} = 2.552$). Compute the pooled $t$-statistic, compare conclusions, and prove mathematically why pairing is vastly more powerful whenever $\\operatorname{Cov}(X, Y) > 0$.`,
        solution: `(a) $\\bar{d} = 0.50$, $s_D = 0.50$, $t_{\\text{paired}} = \\frac{0.50}{0.50/\\sqrt{10}} = \\sqrt{10} \\approx 3.162 > 2.821 \\implies$ reject $H_0$ at $1\\%$ level (strong evidence of improvement).\n(b) Pooled $s_p^2 = 1.00$, $t_{\\text{pooled}} = \\frac{0.50}{1.00\\sqrt{2/10}} = \\frac{0.50}{0.4472} \\approx 1.118 < 2.552 \\implies$ fail to reject $H_0$! Why: $\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y) - 2\\operatorname{Cov}(X, Y)$. Positive athlete-to-athlete correlation ($\\operatorname{Cov} > 0$) cancels out baseline variability in $D_i$, shrinking SE dramatically.`
      },
      {
        num: 3, marks: 6, topic: 'Chi-Squared Goodness-of-Fit & Degrees of Freedom',
        prompt: `A researcher records the number of defects $X$ per circuit board across $N = 100$ boards: $0$ defects ($30$), $1$ defect ($38$), $2$ defects ($20$), $3$ defects ($9$), $\\ge 4$ defects ($3$). She wishes to test whether defects occur independently and singly at a constant average rate per board, estimating the mean rate from the sample as $\\hat{\\lambda} = 1.20$.\n(a) [3m] Identify the appropriate model for $X$, compute the expected frequencies for $0, 1, 2, 3, \\ge 4$ (using $e^{-1.2} \\approx 0.3012$), decide whether any classes must be pooled so that all $E_i \\ge 5$, and state the exact degrees of freedom $\\nu$.\n(b) [3m] Perform an appropriate hypothesis test at the $5\\%$ level (critical values: $\\chi^2_{2, 0.05} = 5.991$, $\\chi^2_{1, 0.05} = 3.841$). Explain why estimating $\\lambda$ from the sample reduces $\\nu$ by $1$.`,
        solution: `(a) $E_0 = 30.12$, $E_1 = 36.14$, $E_2 = 21.69$, $E_3 = 8.67$, $E_{\\ge 4} = 100 - 96.62 = 3.38 < 5$. Pool $3$ and $\\ge 4$ into $\\ge 3$: $O_{\\ge 3} = 12$, $E_{\\ge 3} = 12.05$. Now $k = 4$ classes, $1$ total constraint ($\\sum E_i = 100$), and $1$ estimated parameter ($\\hat{\\lambda}$), so $\\nu = 4 - 1 - 1 = 2$.\n(b) $\\chi^2 = \\frac{(30-30.12)^2}{30.12} + \\frac{(38-36.14)^2}{36.14} + \\frac{(20-21.69)^2}{21.69} + \\frac{(12-12.05)^2}{12.05} \\approx 0.0005 + 0.0957 + 0.1317 + 0.0002 = 0.228 < 5.991$. Do not reject $H_0$; Poisson model fits very well. Estimating $\\hat{\\lambda}$ imposes one extra linear constraint on the residuals ($\\sum x_i O_i = \\sum x_i E_i$), reducing independent degrees of freedom by $1$.`
      },
      {
        num: 4, marks: 6, topic: 'Chi-Squared Independence in a $2 \\times 2$ Table (No Yates)',
        prompt: `Consider a general $2 \\times 2$ contingency table with observed counts $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ and grand total $N = a + b + c + d$ (without Yates' continuity correction).\n(a) [3m] Prove algebraically that the Pearson $\\chi^2$ test statistic for independence simplifies to the closed-form identity $\\chi^2 = \\frac{N(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)}$.\n(b) [3m] Suppose every cell count is multiplied by a factor $k > 1$ (keeping all row/column proportions identical). Show how $\\chi^2$ scales with $k$, and explain the statistical implication: why a tiny, practically negligible association will still yield a "statistically significant" $p$-value if $N$ is sufficiently large.`,
        solution: `(a) Let $R_1 = a+b, R_2 = c+d, C_1 = a+c, C_2 = b+d$. Notice $a - E_{11} = a - \\frac{(a+b)(a+c)}{N} = \\frac{a(a+b+c+d) - (a^2+ab+ac+bc)}{N} = \\frac{ad - bc}{N}$. Similarly, all four cells have $|O_{ij} - E_{ij}| = \\frac{|ad - bc|}{N}$. Thus $\\chi^2 = \\frac{(ad-bc)^2}{N^2}\\left(\\frac{N}{R_1 C_1} + \\frac{N}{R_1 C_2} + \\frac{N}{R_2 C_1} + \\frac{N}{R_2 C_2}\\right) = \\frac{(ad-bc)^2}{N}\\cdot\\frac{R_2 C_2 + R_2 C_1 + R_1 C_2 + R_1 C_1}{R_1 R_2 C_1 C_2} = \\frac{N(ad-bc)^2}{R_1 R_2 C_1 C_2}$.\n(b) Scaling $(a,b,c,d) \\mapsto (ka, kb, kc, kd)$ multiplies numerator by $k \\cdot k^4 = k^5$ and denominator by $k^4$, so $\\chi^2_{\\text{new}} = k\\chi^2$. Thus $\\chi^2 \\propto N$: even a minuscule departure from independence ($ad \\neq bc$) will push $\\chi^2$ past any fixed critical value for large enough $N$.`
      },
      {
        num: 5, marks: 6, topic: 'Optimal Sample Size & Conservative Proportion CI',
        prompt: `A pollster wants to estimate an unknown population proportion $p \\in (0, 1)$ using a $95\\%$ confidence interval $\\hat{p} \\pm z_{0.025}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$ (with $z_{0.025} = 1.96$).\n(a) [3m] Prove that for any $\\hat{p} \\in [0, 1]$, the half-width $E \\le \\frac{z_{0.025}}{2\\sqrt{n}}$, and find the minimum sample size $n$ guaranteed to achieve $E \\le 0.02$ regardless of $p$.\n(b) [3m] Suppose prior pilot data guarantees $p \\le 0.15$. What minimum sample size $n$ ensures $E \\le 0.02$? Now suppose two independent polls of equal size $m$ are run to estimate $p_1 - p_2$ with $95\\%$ margin of error at most $0.02$ (worst case); prove that $m$ must be TWICE the single-poll $n$ from part (a).`,
        solution: `(a) $\\hat{p}(1 - \\hat{p}) = \\frac{1}{4} - (\\hat{p} - \\frac{1}{2})^2 \\le \\frac{1}{4}$, so $\\sqrt{\\hat{p}(1-\\hat{p})} \\le \\frac{1}{2}$ and $E \\le \\frac{z_{0.025}}{2\\sqrt{n}}$. Setting $\\frac{1.96}{2\\sqrt{n}} \\le 0.02 \\implies \\sqrt{n} \\ge 49 \\implies n \\ge 2401$.\n(b) On $[0, 0.15]$, $p(1-p)$ is strictly increasing, maximised at $p = 0.15$: $1.96\\sqrt{\\frac{0.15\\times 0.85}{n}} \\le 0.02 \\implies n \\ge \\frac{1.96^2 \\times 0.1275}{0.0004} = 1224.51 \\implies n = 1225$. For $p_1 - p_2$: $\\operatorname{Var}(\\hat{p}_1 - \\hat{p}_2) = \\frac{p_1(1-p_1) + p_2(1-p_2)}{m} \\le \\frac{1/4 + 1/4}{m} = \\frac{1}{2m}$. Setting $1.96\\sqrt{\\frac{1}{2m}} \\le 0.02 \\implies m \\ge \\frac{1.96^2}{2(0.02)^2} = 2\\cdot 2401 = 4802$ per group.`
      },
      {
        num: 6, marks: 5, topic: 'Pooled Variance Properties & Two-Sample Design',
        prompt: `Two independent normal populations $N(\\mu_1, \\sigma^2)$ and $N(\\mu_2, \\sigma^2)$ share a common unknown variance $\\sigma^2$. A total budget allows $N = n_1 + n_2$ observations (with $N$ even).\n(a) [2m] Prove that the pooled estimator $s_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$ is unbiased for $\\sigma^2$, and explain why $s_p^2$ always lies between $\\min(s_1^2, s_2^2)$ and $\\max(s_1^2, s_2^2)$.\n(b) [3m] Prove that the variance of $\\bar{X}_1 - \\bar{X}_2$, namely $\\sigma^2\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)$, is uniquely minimised when $n_1 = n_2 = \\frac{N}{2}$ (balanced design), and calculate the percentage increase in CI width for $\\mu_1 - \\mu_2$ if one uses an unbalanced split $n_1 = 0.2N, n_2 = 0.8N$ instead of $0.5N, 0.5N$ (for large $N$).`,
        solution: `(a) Since $\\mathbb{E}[s_1^2] = \\mathbb{E}[s_2^2] = \\sigma^2$, by linearity $\\mathbb{E}[s_p^2] = \\frac{(n_1-1)\\sigma^2 + (n_2-1)\\sigma^2}{n_1 + n_2 - 2} = \\sigma^2$. Moreover $s_p^2 = w s_1^2 + (1-w)s_2^2$ is a convex combination with $w = \\frac{n_1-1}{n_1+n_2-2} \\in (0, 1)$, so it lies strictly between $\\min(s_1^2, s_2^2)$ and $\\max(s_1^2, s_2^2)$.\n(b) $\\frac{1}{n_1} + \\frac{1}{n_2} = \\frac{N}{n_1(N - n_1)}$. Since $n_1(N - n_1) = \\frac{N^2}{4} - (n_1 - \\frac{N}{2})^2$ is uniquely maximised at $n_1 = n_2 = \\frac{N}{2}$, the variance is minimised at $\\frac{4\\sigma^2}{N}$. For $0.2N, 0.8N$: $\\frac{1}{0.2N} + \\frac{1}{0.8N} = \\frac{6.25}{N}$. Width scales with standard error $\\sqrt{\\text{Var}}$: ratio $= \\sqrt{\\frac{6.25}{4}} = \\frac{2.5}{2} = 1.25$, a $25\\%$ wider confidence interval!`
      },
      {
        num: 7, marks: 5, topic: 'Recovering Summary Statistics & Frequentist CI Interpretation',
        prompt: `A random sample of $n = 20$ measurements from $N(\\mu, \\sigma^2)$ produces a $90\\%$ confidence interval for $\\mu$ of $[41.2, 48.8]$ (with $t_{19, 0.05} = 1.729$).\n(a) [3m] Recover $\\bar{x}$ and $s$ (to $3$ s.f.) from this interval, and construct the corresponding $99\\%$ confidence interval for $\\mu$ ($t_{19, 0.005} = 2.861$).\n(b) [2m] A student remarks: "There is a $90\\%$ probability that $\\mu$ lies in $[41.2, 48.8]$." Explain why this statement is statistically incorrect and give the correct interpretation.`,
        solution: `(a) $\\bar{x} = \\frac{41.2 + 48.8}{2} = 45.0$. Half-width $3.8 = 1.729\\frac{s}{\\sqrt{20}} \\implies \\frac{s}{\\sqrt{20}} \\approx 2.1978 \\implies s \\approx 9.83$. $99\\%$ CI: $45.0 \\pm 2.861(2.1978) = [38.71, 51.29]$.\n(b) $\\mu$ is a fixed unknown constant, not a random variable, so the realised interval $[41.2, 48.8]$ either contains $\\mu$ or does not. Correctly: if repeated independent samples of size $20$ are drawn, approximately $90\\%$ of the resulting confidence intervals will contain $\\mu$.`
      },
      {
        num: 8, marks: 5, topic: 'Goodness-of-Fit Test for a Genetic Ratio',
        prompt: `A genetic model predicts four phenotypes in the ratio $9 : 3 : 3 : 1$. In an experiment of $N = 160$ offspring, the observed counts are $98, 26, 22, 14$.\n(a) [3m] Perform an appropriate hypothesis test at the $5\\%$ significance level to assess whether the data are consistent with the $9 : 3 : 3 : 1$ model (critical value: $\\chi^2_{3, 0.05} = 7.815$).\n(b) [2m] Explain why $\\nu = 3$ here (and not $4$), and verify that no class pooling is required.`,
        solution: `(a) Expected counts: $E = (90, 30, 30, 10)$. $\\chi^2 = \\frac{8^2}{90} + \\frac{(-4)^2}{30} + \\frac{(-8)^2}{30} + \\frac{4^2}{10} = \\frac{64}{90} + \\frac{16}{30} + \\frac{64}{30} + 1.6 \\approx 4.98 < 7.815$. Do not reject $H_0$; the data are consistent with the $9:3:3:1$ ratio.\n(b) There are $4$ classes and $1$ constraint ($\\sum E_i = 160$, no estimated parameters), giving $\\nu = 4 - 1 = 3$. Every expected frequency is $\\ge 10 \\ge 5$, so no pooling is needed.`
      },
      {
        num: 9, marks: 6, topic: 'Two-Sample Proportion Test vs Unpooled Confidence Interval',
        prompt: `In a clinical trial, $42$ out of $100$ patients on Drug A recovered within $3$ days, compared with $28$ out of $100$ patients on Drug B.\n(a) [3m] Conduct a two-tailed hypothesis test at the $5\\%$ significance level ($z_{0.025} = 1.96$) for $H_0: p_A = p_B$ vs $H_1: p_A \\neq p_B$.\n(b) [3m] Construct a $95\\%$ confidence interval for $p_A - p_B$, and explain why the hypothesis test uses a pooled proportion $\\hat{p}$ in its standard error whereas the confidence interval uses $\\hat{p}_A$ and $\\hat{p}_B$ separately.`,
        solution: `(a) $\\hat{p}_A = 0.42$, $\\hat{p}_B = 0.28$, pooled $\\hat{p} = \\frac{70}{200} = 0.35$. $\\text{SE}_{\\text{pooled}} = \\sqrt{0.35(0.65)(\\frac{1}{100} + \\frac{1}{100})} \\approx 0.06745$. $z = \\frac{0.42 - 0.28}{0.06745} \\approx 2.076 > 1.96 \\implies$ reject $H_0$ at $5\\%$ level.\n(b) Unpooled $\\text{SE} = \\sqrt{\\frac{0.42(0.58)}{100} + \\frac{0.28(0.72)}{100}} \\approx 0.06672$. $95\\%$ CI: $0.14 \\pm 1.96(0.06672) = [0.0092, 0.2708]$. Under $H_0: p_A = p_B$, both samples estimate the same $p$, so pooling gives the best variance estimate; the CI does not assume $p_A = p_B$, so separate proportions are used.`
      }
    ]
  },

  'fm-9649-3-3-tests-ci-b': {
    moduleId: 'fm-9649-3-3-tests-ci-b',
    baseModuleId: 'fm-9649-3-3-tests-ci',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.3 Exam B',
    title: 'Hypothesis Testing (t, Chi-Squared) & Confidence Intervals — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Type I, Type II Errors & Power of a One-Sample Test',
        prompt: `Let $X_1, \\dots, X_{25} \\stackrel{\\text{iid}}{\\sim} N(\\mu, 10^2)$. We test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ significance level ($z_{0.05} = 1.645$).\n(a) [2m] Find the critical region in terms of $\\bar{X}$.\n(b) [3m] Compute the exact power of the test ($1 - \\beta$) when the true mean is $\\mu = 54$, and find the smallest sample size $n$ required so that the power at $\\mu = 54$ is at least $0.90$ ($z_{0.10} = 1.282$).`,
        solution: `(a) $\\text{SE} = \\frac{10}{\\sqrt{25}} = 2$. Reject $H_0$ if $\\bar{X} > 50 + 1.645(2) = 53.29$.\n(b) Under $\\mu = 54$, $\\bar{X} \\sim N(54, 2^2)$, so $\\text{Power} = P(\\bar{X} > 53.29) = P\\!\\left(Z > \\frac{53.29 - 54}{2}\\right) = P(Z > -0.355) = \\Phi(0.355) \\approx 0.6387$. For power $\\ge 0.90$: $50 + 1.645\\frac{10}{\\sqrt{n}} \\le 54 - 1.282\\frac{10}{\\sqrt{n}} \\implies \\frac{29.27}{\\sqrt{n}} \\le 4 \\implies \\sqrt{n} \\ge 7.3175 \\implies n \\ge 54$.`
      },
      {
        num: 2, marks: 5, topic: 'Chi-Squared Test of Homogeneity vs Independence',
        prompt: `Three factories A, B, C produce items that are classified as Pass or Fail: Factory A ($90$ Pass, $10$ Fail), Factory B ($80$ Pass, $20$ Fail), Factory C ($70$ Pass, $30$ Fail).\n(a) [3m] Perform an appropriate hypothesis test at the $1\\%$ level to determine whether the failure rate is homogeneous across the three factories, justifying your choice of test (critical value: $\\chi^2_{2, 0.01} = 9.210$).\n(b) [2m] Identify which cell(s) contribute most to the test statistic, and explain the conceptual difference in sampling design between a test of homogeneity and a test of independence, even though both use the identical test formula.`,
        solution: `(a) Row totals: $100, 100, 100$; Col totals: $240$ Pass, $60$ Fail; $N = 300$. Expected counts for every factory: $80$ Pass, $20$ Fail. $\\chi^2 = \\frac{10^2}{80} + \\frac{(-10)^2}{20} + 0 + 0 + \\frac{(-10)^2}{80} + \\frac{10^2}{20} = 1.25 + 5 + 1.25 + 5 = 12.50$. With $\\nu = (3-1)(2-1) = 2$, $12.50 > 9.210 \\implies$ reject $H_0$ at $1\\%$ level.\n(b) The Fail cells of A ($5.0$) and C ($5.0$) contribute $80\\%$ of $\\chi^2$. In homogeneity, row totals ($100$ per factory) are fixed in advance and we compare conditional distributions; in independence, only $N = 300$ is fixed and both classifications are random.`
      },
      {
        num: 3, marks: 6, topic: 'One-Sample t-Test on Transformed Data & Assumptions',
        prompt: `A sample of $n = 8$ waiting times (in seconds) is recorded: $2, 3, 4, 5, 6, 8, 12, 40$.\n(a) [3m] Compute $\\bar{x}$ and $s$, and construct a $95\\%$ confidence interval for the population mean $\\mu$ ($t_{7, 0.025} = 2.365$).\n(b) [3m] Notice that the lower bound of your $95\\%$ CI is NEGATIVE, even though waiting times cannot be negative! Explain mathematically why this happens here, which assumption of the interval is violated, and suggest an appropriate remedy.`,
        solution: `(a) $\\sum x_i = 80 \\implies \\bar{x} = 10$. $\\sum (x_i - 10)^2 = 64+49+36+25+16+4+4+900 = 1098 \\implies s^2 = \\frac{1098}{7} \\approx 156.86$, $s \\approx 12.524$. $\\text{SE} = \\frac{12.524}{\\sqrt{8}} \\approx 4.428$. $95\\%$ CI: $10 \\pm 2.365(4.428) = [-0.47, 20.47]$.\n(b) The outlier $40$ creates severe right-skewness, inflating $s$ massively so that $t\\cdot\\text{SE} > \\bar{x}$. The $t$-interval assumes the underlying population is Normal (symmetric on $\\mathbb{R}$) when $n = 8$ is small (too small for CLT). Remedy: log-transform $\\ln X$ before applying a $t$-interval, or use a non-parametric test/interval for the median.`
      },
      {
        num: 4, marks: 6, topic: 'Chi-Squared Goodness-of-Fit for a Continuous Uniform Distribution',
        prompt: `A pseudo-random number generator outputs $N = 200$ numbers in $[0, 1)$. To test whether the output follows $U(0, 1)$, the interval is partitioned into $5$ equal bins $[0, 0.2), [0.2, 0.4), \\dots, [0.8, 1)$ with observed counts $48, 35, 42, 29, 46$.\n(a) [3m] Conduct an appropriate hypothesis test at the $5\\%$ level to assess whether the output is consistent with $U(0, 1)$, justifying your choice of test (critical value: $\\chi^2_{4, 0.05} = 9.488$).\n(b) [3m] Suppose a buggy generator outputs the deterministic sequence $0.1, 0.3, 0.5, 0.7, 0.9$ repeated $40$ times ($N = 200$). Compute its test statistic for the same $5$ bins, explain why a $p$-value of $1.000$ (or a test statistic of $0$) can actually indicate FALSIFIED or non-random data, and explain how a two-tailed check detects "too good to be true" fits.`,
        solution: `(a) $E_i = 40$ for all $5$ bins, $\\nu = 5 - 1 = 4$. $\\chi^2 = \\frac{8^2 + (-5)^2 + 2^2 + (-11)^2 + 6^2}{40} = \\frac{64+25+4+121+36}{40} = \\frac{250}{40} = 6.25 < 9.488$. Do not reject $H_0$; consistent with $U(0, 1)$.\n(b) The deterministic sequence puts exactly $40$ values in each bin, giving $\\chi^2 = 0$! Under genuine random sampling from $U(0, 1)$, $\\chi^2 \\sim \\chi^2_4$ has $\\mathbb{E}[\\chi^2] = 4$, and $P(\\chi^2_4 < 0.01)$ is tiny ($< 10^{-4}$). An extraordinarily small $\\chi^2$ (left tail of $\\chi^2_\\nu$) is evidence of over-regularity, lack of independence, or data fabrication (as in R. A. Fisher's critique of Mendel's pea data).`
      },
      {
        num: 5, marks: 6, topic: 'Pooled Two-Sample t-Test with Missing Summary Data',
        prompt: `Two independent samples from normal populations with equal variance $\\sigma^2$ have sizes $n_1 = 12, n_2 = 15$, means $\\bar{x}_1 = 78.4, \\bar{x}_2 = 74.0$, and corrected sums of squares $S_{xx,1} = \\sum (x_{1i} - \\bar{x}_1)^2 = 220$ and $S_{xx,2} = \\sum (x_{2j} - \\bar{x}_2)^2 = 280$.\n(a) [3m] Compute the pooled variance $s_p^2$, construct a $95\\%$ confidence interval for $\\mu_1 - \\mu_2$ ($t_{25, 0.025} = 2.060$), and test $H_0: \\mu_1 = \\mu_2$ vs $H_1: \\mu_1 \\neq \\mu_2$ at the $5\\%$ level.\n(b) [3m] Suppose a student mistakenly computes the combined variance of all $27$ observations pooled around the grand mean $\\bar{x}_{\\text{all}}$ instead of $s_p^2$. Prove that this combined sum of squares ALWAYS equals $S_{xx,1} + S_{xx,2} + \\frac{n_1 n_2}{n_1 + n_2}(\\bar{x}_1 - \\bar{x}_2)^2 \\ge S_{xx,1} + S_{xx,2}$, making the mistaken test overly conservative.`,
        solution: `(a) $s_p^2 = \\frac{220 + 280}{12 + 15 - 2} = \\frac{500}{25} = 20$. $\\text{SE} = \\sqrt{20\\left(\\frac{1}{12} + \\frac{1}{15}\\right)} = \\sqrt{20\\cdot\\frac{9}{60}} = \\sqrt{3} \\approx 1.732$. $95\\%$ CI: $4.4 \\pm 2.060(1.732) = [0.832, 7.968]$. Since $0 \\notin \\text{CI}$ (or $t = \\frac{4.4}{\\sqrt{3}} \\approx 2.540 > 2.060$), reject $H_0$ at $5\\%$ level.\n(b) By parallel axis / ANOVA identity: $\\sum_{i}(x_{1i} - \\bar{x}_{\\text{all}})^2 = S_{xx,1} + n_1(\\bar{x}_1 - \\bar{x}_{\\text{all}})^2$ and similarly for group 2. Since $\\bar{x}_1 - \\bar{x}_{\\text{all}} = \\frac{n_2}{n_1+n_2}(\\bar{x}_1 - \\bar{x}_2)$ and $\\bar{x}_2 - \\bar{x}_{\\text{all}} = -\\frac{n_1}{n_1+n_2}(\\bar{x}_1 - \\bar{x}_2)$, summing gives $S_{xx,1} + S_{xx,2} + \\frac{n_1 n_2}{n_1 + n_2}(\\bar{x}_1 - \\bar{x}_2)^2$. Inflating the denominator shrinks $|t|$, reducing power.`
      },
      {
        num: 6, marks: 6, topic: 'Multiple Testing & Confidence Interval Coverage Paradox',
        prompt: `A lab independently constructs $k$ separate $95\\%$ confidence intervals for $k$ distinct parameters $\\mu_1, \\dots, \\mu_k$.\n(a) [3m] Find the exact probability that AT LEAST ONE of the $k$ intervals fails to contain its true parameter when $k = 20$, and find the smallest $k$ such that this probability exceeds $0.50$.\n(b) [3m] To ensure that ALL $k = 10$ intervals simultaneously cover their true parameters with probability at least $0.95$, use the Bonferroni inequality $P(\\bigcup_{i=1}^k A_i) \\le \\sum_{i=1}^k P(A_i)$ to determine the individual confidence level required for each interval, and compare the exact Šidák level $1 - (0.95)^{1/10}$ with the Bonferroni level $\\frac{0.05}{10}$.`,
        solution: `(a) $P(\\text{at least one misses}) = 1 - 0.95^k$. For $k = 20$: $1 - 0.95^{20} \\approx 1 - 0.3585 = 0.6415$. For $> 0.50$: $0.95^k < 0.50 \\implies k > \\frac{\\ln 0.5}{\\ln 0.95} \\approx 13.51 \\implies k = 14$.\n(b) Let $A_i$ be the event that CI $i$ misses $\\mu_i$, with $P(A_i) = \\alpha_{\\text{ind}}$. By Bonferroni, $P(\\bigcup A_i) \\le 10\\alpha_{\\text{ind}} = 0.05 \\implies \\alpha_{\\text{ind}} = 0.005$, so each interval needs $99.5\\%$ confidence. Exact Šidák: $\\alpha_{\\text{ind}} = 1 - 0.95^{1/10} \\approx 0.005116$ ($99.488\\%$ confidence), showing Bonferroni is slightly conservative and very tight.`
      },
      {
        num: 7, marks: 5, topic: 'Small-Sample One-Sample t-Test & Heavy-Tail Rationale',
        prompt: `A precision cutter produces rods whose lengths are normally distributed with unknown mean $\\mu$ and unknown variance $\\sigma^2$. A sample of $n = 6$ rods has lengths (in mm): $50.4, 49.8, 50.6, 50.2, 50.5, 50.3$.\n(a) [3m] Conduct an appropriate hypothesis test at the $5\\%$ level to determine whether the mean length differs from $50.0\\text{ mm}$ ($t_{5, 0.025} = 2.571$).\n(b) [2m] Explain why a $z$-test is invalid here even though the population is Normal, and describe the behaviour of $t_{\\nu, 0.025}$ as $\\nu \\to \\infty$.`,
        solution: `(a) $\\bar{x} = 50.3$, $\\sum (x_i - \\bar{x})^2 = 0.40$, so $s^2 = \\frac{0.40}{5} = 0.08$, $\\text{SE} = \\sqrt{0.08/6} \\approx 0.1155$. $t = \\frac{50.3 - 50.0}{\\sqrt{0.08/6}} = 1.5\\sqrt{3} \\approx 2.598 > 2.571 \\implies$ reject $H_0$ at $5\\%$ level.\n(b) Because $\\sigma^2$ is unknown and $n = 6$ is small, estimating $\\sigma$ by random $s$ introduces extra sampling variability (heavier tails than $N(0, 1)$). As $\\nu \\to \\infty$, $t_{\\nu, 0.025} \\to z_{0.025} = 1.960$.`
      },
      {
        num: 8, marks: 5, topic: 'Contingency Table Independence & Dominant Cell Contribution',
        prompt: `A survey of $N = 120$ commuters records transport mode against arrival status: Bus ($32$ On-Time, $18$ Late), MRT ($44$ On-Time, $6$ Late), Car ($14$ On-Time, $6$ Late).\n(a) [3m] Compute all expected frequencies under independence, verify that all $E_i \\ge 5$, and calculate the exact Pearson $\\chi^2$ test statistic.\n(b) [2m] Complete the test at the $5\\%$ level ($\\chi^2_{2, 0.05} = 5.991$), and identify which transport mode departs most strongly from the overall on-time rate.`,
        solution: `(a) Row totals: $50, 50, 20$; column totals: $90$ On-Time ($75\\%$), $30$ Late ($25\\%$). Expected counts: Bus $(37.5, 12.5)$, MRT $(37.5, 12.5)$, Car $(15, 5)$ — all $\\ge 5$. $\\chi^2 = \\frac{(-5.5)^2}{37.5} + \\frac{5.5^2}{12.5} + \\frac{6.5^2}{37.5} + \\frac{(-6.5)^2}{12.5} + \\frac{(-1)^2}{15} + \\frac{1^2}{5} = \\frac{242}{75} + \\frac{338}{75} + \\frac{20}{75} = 8$ exactly.\n(b) With $\\nu = (3-1)(2-1) = 2$, $8 > 5.991 \\implies$ reject $H_0$ at $5\\%$ level. MRT contributes $4.507$ (over half of $\\chi^2$), with a much higher on-time rate ($88\\%$ vs $75\\%$).`
      },
      {
        num: 9, marks: 6, topic: 'Confidence Interval Width, Sample Size & Reverse Confidence Level',
        prompt: `A battery manufacturer estimates mean lifetime $\\mu$ (with known $\\sigma = 12$ hours) using a confidence interval of total width at most $6$ hours.\n(a) [2m] Find the smallest sample size $n$ required for a $95\\%$ confidence interval ($z_{0.025} = 1.96$).\n(b) [4m] Suppose instead a fixed sample of $n = 64$ batteries produces a confidence interval of width $6$ hours. Find the exact confidence level of this interval (to $3$ s.f., given $\\Phi(2) = 0.97725$), and prove generally that halving the width at a fixed confidence level requires quadrupling the sample size.`,
        solution: `(a) Half-width $E \\le 3$: $1.96\\frac{12}{\\sqrt{n}} \\le 3 \\implies \\sqrt{n} \\ge 7.84 \\implies n \\ge 61.47$, so $n = 62$.\n(b) For $n = 64$: $z_{\\alpha/2}\\frac{12}{8} = 3 \\implies z_{\\alpha/2} = 2.00$. Confidence level $= 2\\Phi(2) - 1 = 2(0.97725) - 1 = 0.9545 \\approx 95.5\\%$. In general, $W(n) = \\frac{2 z_{\\alpha/2}\\sigma}{\\sqrt{n}}$, so $W(n') = \\frac{1}{2}W(n) \\iff \\frac{1}{\\sqrt{n'}} = \\frac{1}{2\\sqrt{n}} \\iff n' = 4n$.`
      }
    ]
  },

  // =========================================================================
  // 8. fm-9649-3-4-nonparam — Non-Parametric Tests: Sign & Wilcoxon Signed-Rank (no tied ranks)
  // =========================================================================
  'fm-9649-3-4-nonparam-a': {
    moduleId: 'fm-9649-3-4-nonparam-a',
    baseModuleId: 'fm-9649-3-4-nonparam',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.4 Exam A',
    title: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Exact Distribution of Wilcoxon Signed-Rank Statistic',
        prompt: `Consider a Wilcoxon signed-rank test on $n = 6$ observations with no zeros and no tied ranks, under $H_0: m = m_0$ (symmetric distribution).\n(a) [3m] Let $W^+$ be the sum of the ranks of positive differences. Explain why under $H_0$, $W^+ = \\sum_{k=1}^6 k I_k$ where $I_k \\stackrel{\\text{iid}}{\\sim} \\operatorname{Bernoulli}(1/2)$, and list all subsets of $\\{1, 2, 3, 4, 5, 6\\}$ summing to $\\le 2$ to compute the exact probability $P(W^+ \\le 2)$.\n(b) [2m] Hence find the exact two-tailed $p$-value if the observed statistic is $T = \\min(W^+, W^-) = 1$, and determine whether it is possible to reject $H_0$ at the $1\\%$ two-tailed level when $n = 6$.`,
        solution: `(a) Under $H_0$ (symmetry around $m_0$), each rank $k \\in \\{1, \\dots, 6\\}$ is independently equally likely to carry a $+$ or $-$ sign, giving $2^6 = 64$ equally likely sign assignments. Subsets summing to $\\le 2$: $\\emptyset$ (sum 0), $\\{1\\}$ (sum 1), $\\{2\\}$ (sum 2) — $3$ subsets. Thus $P(W^+ \\le 2) = \\frac{3}{64} = 0.046875$.\n(b) For $T = 1$, $P(T \\le 1) = P(W^+ \\le 1) + P(W^- \\le 1) = \\frac{2}{64} + \\frac{2}{64} = \\frac{4}{64} = \\frac{1}{16} = 0.0625$. Even for the most extreme outcome $T = 0$, the two-tailed $p$-value is $\\frac{2}{64} = 0.03125 > 0.01$, so it is IMPOSSIBLE to reject $H_0$ at the $1\\%$ two-tailed level when $n = 6$!`
      },
      {
        num: 2, marks: 5, topic: 'Mean & Variance of Wilcoxon Signed-Rank from First Principles',
        prompt: `Under $H_0$ (no zeros, no ties), the Wilcoxon signed-rank sum for sample size $n$ is $W^+ = \\sum_{k=1}^n k I_k$, where $I_1, \\dots, I_n \\stackrel{\\text{iid}}{\\sim} \\operatorname{Bernoulli}(1/2)$.\n(a) [3m] Prove from first principles that $\\mathbb{E}[W^+] = \\frac{n(n+1)}{4}$ and $\\operatorname{Var}(W^+) = \\frac{n(n+1)(2n+1)}{24}$.\n(b) [2m] Prove that $W^+ + W^- = \\frac{n(n+1)}{2}$, deduce $\\operatorname{Cov}(W^+, W^-)$, and explain why the normal approximation to $W^+$ uses a continuity correction of $\\pm 0.5$.`,
        solution: `(a) $\\mathbb{E}[I_k] = \\frac{1}{2}$, $\\operatorname{Var}(I_k) = \\frac{1}{4}$. Thus $\\mathbb{E}[W^+] = \\frac{1}{2}\\sum_{k=1}^n k = \\frac{n(n+1)}{4}$. By independence of $I_k$, $\\operatorname{Var}(W^+) = \\sum_{k=1}^n k^2 \\operatorname{Var}(I_k) = \\frac{1}{4}\\cdot\\frac{n(n+1)(2n+1)}{6} = \\frac{n(n+1)(2n+1)}{24}$.\n(b) Every rank $1, \\dots, n$ goes to either $W^+$ or $W^-$, so $W^+ + W^- = \\frac{n(n+1)}{2}$ (constant). Hence $W^- = c - W^+$, giving $\\operatorname{Cov}(W^+, W^-) = -\\operatorname{Var}(W^+) = -\\frac{n(n+1)(2n+1)}{24}$. Since $W^+$ takes consecutive integer values $0, 1, 2, \\dots, \\frac{n(n+1)}{2}$, approximating a discrete integer-valued distribution by a continuous normal requires $\\pm 0.5$ continuity correction.`
      },
      {
        num: 3, marks: 6, topic: 'Sign Test vs Wilcoxon Test: When They Disagree!',
        prompt: `A sample of $n = 8$ differences from a hypothesised median $m_0 = 0$ is observed: $-1, -2, -3, -4, -5, +10, +25, +60$ (all distinct magnitudes, no ties).\n(a) [3m] Perform BOTH a one-tailed Sign test and a one-tailed Wilcoxon signed-rank test for $H_0: m = 0$ vs $H_1: m > 0$ at the $5\\%$ level (compute $S^+$, $W^+$, $W^-$, and compare each with its null expectation $\\mathbb{E}[S^+] = 4$, $\\mathbb{E}[W^+] = 18$).\n(b) [3m] Explain why the Sign test and Wilcoxon test point in OPPOSITE directions on this dataset, and identify which assumption of the Wilcoxon test is clearly violated here.`,
        solution: `(a) Sign test: $S^+ = 3$ positive out of $8$. Under $H_0$, $S^+ \\sim \\operatorname{B}(8, 0.5)$, $P(S^+ \\ge 3) = 1 - \\frac{1+8+28}{256} = \\frac{219}{256} \\approx 0.855$ (points BELOW $0$, definitely do not reject). Wilcoxon: ranks of $|d_i|$ are $1,2,3,4,5$ (negative) and $6,7,8$ (positive), so $W^- = 15, W^+ = 21$. Since $\\mathbb{E}[W^+] = 18$, $W^+ = 21 > 18$ (points ABOVE $0$! Exact $P(W^- \\le 15)$ is $> 0.30$, still not significant at $5\\%$, but opposite side of $H_0$!).\n(b) The Sign test uses ONLY signs (5 negatives vs 3 positives $\\implies$ sample median $= -1.5 < 0$). The Wilcoxon test weights by rank magnitude, so the three large positive outliers push $W^+ > 18$. This happens because the dataset is strongly RIGHT-SKEWED, violating Wilcoxon's symmetry assumption!`
      },
      {
        num: 4, marks: 6, topic: 'Minimum Sample Size for Exact Sign Test Significance',
        prompt: `Consider a Sign test on $n$ non-zero observations for $H_0: m = m_0$.\n(a) [3m] Find the smallest sample size $n$ for which it is POSSIBLE to reject $H_0$ at the $1\\%$ significance level for (i) a one-tailed test, and (ii) a two-tailed test.\n(b) [3m] Suppose $n = 12$ and we test $H_0: m = 50$ vs $H_1: m \\neq 50$ at the $5\\%$ level. Find the exact critical region for $S^+$ (the number of observations above $50$), and compute the EXACT actual Type I error rate (significance level) of this discrete test.`,
        solution: `(a) Most extreme outcome has probability $2^{-n}$ (one-tailed) or $2^{1-n}$ (two-tailed). (i) One-tailed: $2^{-n} \\le 0.01 \\implies 2^n \\ge 100 \\implies n = 7$ ($2^{-7} = 0.00781$). (ii) Two-tailed: $2^{1-n} \\le 0.01 \\implies 2^{n-1} \\ge 100 \\implies n = 8$ ($2^{-7} = 0.00781$).\n(b) For $S^+ \\sim \\operatorname{B}(12, 0.5)$ ($2^{12} = 4096$): $P(S^+ \\le 2) = \\frac{1 + 12 + 66}{4096} = \\frac{79}{4096} \\approx 0.01929 \\le 0.025$; $P(S^+ \\le 3) = \\frac{79 + 220}{4096} = \\frac{299}{4096} \\approx 0.0730 > 0.025$. Critical region: $S^+ \\le 2$ or $S^+ \\ge 10$. Actual Type I error $= 2 \\times \\frac{79}{4096} = \\frac{158}{4096} \\approx 0.03857$ (strictly less than $5\\%$ due to discreteness).`
      },
      {
        num: 5, marks: 6, topic: 'Large-Sample Wilcoxon Normal Approximation & Continuity Correction',
        prompt: `In a paired clinical study of $n = 25$ patients (no zero differences, no tied ranks), the sum of positive ranks is $W^+ = 248$. We test $H_0: m_D = 0$ vs $H_1: m_D > 0$ at the $1\\%$ significance level ($z_{0.01} = 2.326$).\n(a) [3m] Compute $\\mathbb{E}[W^+]$, $\\operatorname{Var}(W^+)$, and perform the normal approximation test WITH continuity correction. State your conclusion clearly.\n(b) [3m] Suppose a student omits the continuity correction. Does the conclusion change at the $1\\%$ level? Find the exact range of $W^+$ values for $n = 25$ where including vs omitting the continuity correction changes the decision at the $1\\%$ one-tailed level.`,
        solution: `(a) $\\mu = \\frac{25\\times 26}{4} = 162.5$; $\\sigma^2 = \\frac{25\\times 26\\times 51}{24} = 1381.25 \\implies \\sigma \\approx 37.165$. With CC: $z = \\frac{248 - 0.5 - 162.5}{37.165} = \\frac{85}{37.165} \\approx 2.287 < 2.326 \\implies$ do NOT reject $H_0$ at $1\\%$ level.\n(b) Without CC: $z = \\frac{248 - 162.5}{37.165} = \\frac{85.5}{37.165} \\approx 2.301 < 2.326$ (same decision here). Threshold without CC: $162.5 + 2.326(37.165) = 248.95 \\implies W^+ \\ge 249$. Threshold with CC: $W^+ - 0.5 \\ge 248.95 \\implies W^+ \\ge 249.45 \\implies W^+ \\ge 250$. Thus ONLY at $W^+ = 249$ does continuity correction flip the decision!`
      },
      {
        num: 6, marks: 6, topic: 'Paired Experiment & Handling Exact Zero Differences',
        prompt: `Ten students take a test before ($B$) and after ($A$) a workshop. Their score changes $d_i = A_i - B_i$ are: $+7, -2, +11, 0, +4, -1, +9, +15, 0, +6$.\n(a) [3m] Assuming the distribution of score changes $D$ is continuous and symmetric, explain how exact zero differences ($d_i = 0$) should be handled, and conduct the most powerful non-parametric hypothesis test at the $5\\%$ level to determine whether the workshop improves scores, computing the exact $p$-value from first principles.\n(b) [3m] Explain why discarding zeros is NOT equivalent to treating zeros as half-positive/half-negative, and explain why the symmetry assumption in part (a) is essential for your chosen test.`,
        solution: `(a) Discard the two exact zeros, reducing effective sample size to $n = 8$. Non-zero differences: $-1, -2, +4, +6, +7, +9, +11, +15$ (all distinct magnitudes, ranks $1$ to $8$). Negative ranks: $1, 2 \\implies W^- = 3$; $W^+ = 33$. Under $H_0$, $P(W^- \\le 3) = \\frac{\\#\\{\\emptyset, \\{1\\}, \\{2\\}, \\{3\\}, \\{1,2\\}\\}}{2^8} = \\frac{5}{256} \\approx 0.0195 < 0.05$. Reject $H_0$ at the $5\\%$ level.\n(b) Discarding zeros conditions on $D \\neq 0$ and tests whether the median of non-zero changes is $0$ (shrinking $n$); keeping zeros as ties would artificially dilute power or require tie adjustments. Assumption: the distribution of differences $D$ is continuous and SYMMETRIC about its median $m_D$.`
      },
      {
        num: 7, marks: 5, topic: 'Adapting the Sign Test to the Lower Quartile',
        prompt: `A quality engineer claims that the lower quartile $Q_1$ ($25\\text{th}$ percentile) of continuous response times $X$ is $10\\text{ ms}$. In a random sample of $n = 12$ independent measurements, $6$ are below $10\\text{ ms}$ and $6$ exceed $10\\text{ ms}$.\n(a) [3m] Explain how to adapt a sign-based test for $H_0: Q_1 = 10$ against $H_1: Q_1 < 10$, stating the exact null distribution of the number $S^-$ of observations below $10\\text{ ms}$.\n(b) [2m] Compute the exact $p$-value (to $4$ d.p.) for $S^- = 6$ and state your conclusion at the $5\\%$ level.`,
        solution: `(a) Under $H_0: Q_1 = 10$, $P(X < 10) = 0.25$, so $S^- \\sim \\operatorname{B}(12, 0.25)$. Under $H_1: Q_1 < 10$, more than $25\\%$ of the distribution lies below $10$, so we use an upper-tail test ($P(S^- \\ge 6)$).\n(b) $P(S^- \\ge 6) = 1 - P(S^- \\le 5) = \\frac{912718}{16777216} \\approx 0.0544 > 0.05$. Do not reject $H_0$ at the $5\\%$ level.`
      },
      {
        num: 8, marks: 5, topic: 'Minimum Sample Size for Exact Wilcoxon Significance',
        prompt: `Consider a Wilcoxon signed-rank test on $n$ non-zero, untied observations from a continuous symmetric distribution.\n(a) [3m] Find the smallest sample size $n$ for which it is POSSIBLE to reject $H_0$ at the $5\\%$ level for (i) a one-tailed test, and (ii) a two-tailed test.\n(b) [2m] Compare your answers with the corresponding minimum sample sizes for a Sign test at the $5\\%$ level, and explain why they are identical.`,
        solution: `(a) The most extreme outcome ($T = 0$, all signs identical) has probability $2^{-n}$ (one-tailed) or $2^{1-n}$ (two-tailed). (i) One-tailed: $2^{-n} \\le 0.05 \\implies n = 5$ ($1/32 = 0.03125$). (ii) Two-tailed: $2^{1-n} \\le 0.05 \\implies n = 6$ ($2/64 = 0.03125$).\n(b) These are identical to the Sign test ($n = 5$ and $n = 6$), because in both tests the single most extreme event is all $n$ observations lying on the same side of $m_0$, which has exact null probability $2^{-n}$.`
      },
      {
        num: 9, marks: 6, topic: 'Symmetry of Wilcoxon Null Distribution & Exact $n = 7$ Tail',
        prompt: `Under $H_0$ (no zeros, no ties), let $W^+$ be the Wilcoxon signed-rank sum for sample size $n$.\n(a) [3m] Prove that for every $n \\ge 1$, the null distribution of $W^+$ is symmetric about $\\frac{n(n+1)}{4}$, i.e. $P(W^+ = w) = P\\!\\left(W^+ = \\frac{n(n+1)}{2} - w\\right)$.\n(b) [3m] For $n = 7$, list all subsets of $\\{1, 2, \\dots, 7\\}$ summing to at most $4$ to compute $P(W^+ \\le 4)$, and hence find the exact two-tailed $p$-value when $W^+ = 25$.`,
        solution: `(a) Flipping every sign maps each subset $A \\subseteq \\{1, \\dots, n\\}$ bijectively to its complement $A^c$, whose rank sum is $\\frac{n(n+1)}{2} - \\sum_{k\\in A} k$. Since all $2^n$ subsets are equally likely under $H_0$, $P(W^+ = w) = P\\!\\left(W^+ = \\frac{n(n+1)}{2} - w\\right)$.\n(b) For $n = 7$ ($2^7 = 128$, max sum $28$), subsets summing to $\\le 4$: $\\emptyset$ (0), $\\{1\\}$ (1), $\\{2\\}$ (2), $\\{3\\}, \\{1,2\\}$ (3), $\\{4\\}, \\{1,3\\}$ (4) — $7$ subsets, so $P(W^+ \\le 4) = \\frac{7}{128}$. For $W^+ = 25$, $W^- = 28 - 25 = 3$; $P(W^+ \\ge 25) = P(W^+ \\le 3) = \\frac{5}{128}$, giving two-tailed $p$-value $= \\frac{10}{128} = \\frac{5}{64} = 0.078125$.`
      }
    ]
  },

  'fm-9649-3-4-nonparam-b': {
    moduleId: 'fm-9649-3-4-nonparam-b',
    baseModuleId: 'fm-9649-3-4-nonparam',
    pillar: 'h2fm',
    examType: 'topic',
    code: '9649-3.4 Exam B',
    title: 'Non-Parametric Tests: Sign & Wilcoxon Signed-Rank — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Monotone Transformation Invariance of the Sign Test',
        prompt: `Let $X_1, \\dots, X_n$ be a continuous sample and let $g: \\mathbb{R} \\to \\mathbb{R}$ be any strictly increasing function (e.g. $g(x) = \\ln x$ or $g(x) = x^3$).\n(a) [3m] Prove that the Sign test statistic for $H_0: m_X = m_0$ is IDENTICAL to the Sign test statistic for $H_0: m_{g(X)} = g(m_0)$.\n(b) [2m] Give an explicit 4-point numerical counterexample (with no ties) proving that the Wilcoxon signed-rank statistic is NOT invariant under the strictly increasing transformation $g(x) = x^3$ (or $e^x$).`,
        solution: `(a) Since $g$ is strictly increasing, $X_i > m_0 \\iff g(X_i) > g(m_0)$ and $X_i < m_0 \\iff g(X_i) < g(m_0)$. Thus every sign is preserved identically, so $S^+$ and the $p$-value are completely invariant.\n(b) Take $m_0 = 1$ and $X = \\{0.1, 0.5, 1.6, 2.2\\}$ with $g(x) = e^x$: $X - 1 = \\{-0.9, -0.5, +0.6, +1.2\\}$ has signed ranks $(-3, -1, +2, +4) \\implies W^- = 4, W^+ = 6$. After $g(x) = e^x$ ($g(1) = e \\approx 2.718$): $e^X - e \\approx \\{-1.613, -1.070, +2.235, +6.307\\}$ has signed ranks $(-2, -1, +3, +4) \\implies W^- = 3, W^+ = 7$! Nonlinear $g$ distorts symmetry and relative magnitudes $|g(x) - g(m_0)|$.`
      },
      {
        num: 2, marks: 5, topic: 'Non-Parametric Confidence Interval for Median via Sign Test',
        prompt: `Let $X_{(1)} < X_{(2)} < \\dots < X_{(n)}$ be the order statistics of a continuous random sample of size $n$ from a population with median $m$.\n(a) [3m] Prove that $P\\!\\left(X_{(r)} < m < X_{(n+1-r)}\\right) = \\sum_{k=r}^{n-r} \\binom{n}{k} 2^{-n}$ for $1 \\le r < \\frac{n+1}{2}$.\n(b) [2m] For $n = 10$, find the exact confidence level of the order-statistic interval $(X_{(2)}, X_{(9)})$, and explain why this interval is distribution-free (valid even for a Cauchy distribution with no mean!).`,
        solution: `(a) $X_{(r)} < m < X_{(n+1-r)}$ occurs iff at least $r$ observations are $< m$ and at least $r$ observations are $> m$, i.e. the number $S^-$ of observations below $m$ satisfies $r \\le S^- \\le n - r$. Since $P(X_i < m) = \\frac{1}{2}$ for any continuous distribution, $S^- \\sim \\operatorname{B}(n, 1/2)$, giving $P(r \\le S^- \\le n - r) = \\sum_{k=r}^{n-r} \\binom{n}{k}2^{-n}$.\n(b) For $n = 10, r = 2$: $1 - 2\\cdot\\frac{1 + 10}{1024} = 1 - \\frac{22}{1024} = \\frac{1002}{1024} \\approx 97.85\\%$. It relies ONLY on $P(X < m) = \\frac{1}{2}$ (continuity), requiring no normality, symmetry, or finite moments.`
      },
      {
        num: 3, marks: 6, topic: 'Exact Wilcoxon Distribution & Generating Function',
        prompt: `For a Wilcoxon signed-rank test of size $n$ (no ties) under $H_0$, consider the polynomial $P_n(x) = \\prod_{k=1}^n (1 + x^k)$.\n(a) [3m] Prove that the coefficient of $x^w$ in $P_n(x)$ equals the number of sign assignments yielding $W^+ = w$, so $P(W^+ = w) = \\frac{[x^w]P_n(x)}{2^n}$.\n(b) [3m] Expand $P_5(x)$ up to $x^5$ to find the exact probabilities $P(W^+ = w)$ for $w = 0, 1, 2, 3, 4, 5$, and hence find the exact critical value for a one-tailed Wilcoxon test at the $5\\%$ level when $n = 5$.`,
        solution: `(a) Expanding $\\prod_{k=1}^n (1 + x^k)$ chooses either $1$ ($I_k = 0$, negative sign) or $x^k$ ($I_k = 1$, positive sign) from each factor $k$. A term $x^w$ arises once for each subset of $\\{1, \\dots, n\\}$ summing to $w$, and all $2^n$ subsets are equally likely under $H_0$.\n(b) $(1+x)(1+x^2)(1+x^3)(1+x^4)(1+x^5) = 1 + x + x^2 + 2x^3 + 2x^4 + 3x^5 + \\dots$ (mod $x^6$). Dividing by $2^5 = 32$: $P(W^+ = 0) = \\frac{1}{32}$, $P(1) = \\frac{1}{32}$, $P(2) = \\frac{1}{32}$, $P(3) = \\frac{2}{32}$, $P(4) = \\frac{2}{32}$, $P(5) = \\frac{3}{32}$. Cumulative: $P(W^+ \\le 0) = \\frac{1}{32} = 0.03125 \\le 0.05$, while $P(W^+ \\le 1) = \\frac{2}{32} = 0.0625 > 0.05$. Critical value is $W^+ = 0$ (or $W^- = 0$).`
      },
      {
        num: 4, marks: 6, topic: 'Sign Test Normal Approximation & Power Comparison',
        prompt: `In a large consumer survey of $n = 100$ independent tasters comparing Recipe A vs Recipe B (with no ties), $62$ prefer Recipe A.\n(a) [3m] Conduct an appropriate two-tailed non-parametric hypothesis test at the $5\\%$ level to determine whether there is a difference in preference between the two recipes, using a normal approximation with continuity correction.\n(b) [3m] Suppose the true population preference for Recipe A is $p = 0.60$. Using the normal approximation (without continuity correction for simplicity), compute the approximate power of your $5\\%$ two-tailed test at $n = 100$, and explain why this test has lower power than the paired $t$-test when numerical preference differences are actually Normal.`,
        solution: `(a) Under $H_0$, $S \\sim \\operatorname{B}(100, 0.5) \\approx N(50, 25)$ ($\\sigma = 5$). With CC: $z = \\frac{62 - 0.5 - 50}{5} = \\frac{11.5}{5} = 2.30 > 1.96$. Reject $H_0$ at $5\\%$ level ($p \\approx 0.0214$).\n(b) Critical region (no CC): $S > 50 + 1.96(5) = 59.8$ or $S < 40.2$. Under $p = 0.60$, $S \\sim N(60, 24)$ ($\\sigma = \\sqrt{24} \\approx 4.899$). Power $\\approx P\\!\\left(Z > \\frac{59.8 - 60}{4.899}\\right) = P(Z > -0.041) \\approx 0.516$. When data are truly Normal, discarding magnitudes throws away Fisher information (asymptotic relative efficiency of Sign vs $t$ is $2/\\pi \\approx 63.7\\%$).`
      },
      {
        num: 5, marks: 6, topic: 'Outlier Robustness: Paired t-Test vs Wilcoxon Signed-Rank',
        prompt: `Seven machines have output increases $d_i$ after calibration: $+2, +3, +4, +5, +6, +8, -40$.\n(a) [2m] Perform a one-tailed paired $t$-test for $H_0: \\mu_D = 0$ vs $H_1: \\mu_D > 0$ at the $5\\%$ level ($t_{6, 0.05} = 1.943$).\n(b) [4m] Perform a one-tailed Wilcoxon signed-rank test for $H_0: m_D = 0$ vs $H_1: m_D > 0$ at the $5\\%$ level using exact probabilities, and compare the sensitivity of both tests to replacing $-40$ with $-4000$.`,
        solution: `(a) $\\bar{d} = \\frac{-12}{7} \\approx -1.714 < 0$! Without even computing $s_D$, $t < 0$, so the paired $t$-test fails to reject $H_0$ (it estimates a negative mean effect!).\n(b) Ranks of $|d_i|$: $+2(1), +3(2), +4(3), +5(4), +6(5), +8(6), -40(7)$, so $W^- = 7, W^+ = 21$. Exact $P(W^- \\le 7)$ for $n = 7$ ($2^7 = 128$): subsets summing to $\\le 7$: sum 0 (1), 1 (1), 2 (1), 3 (2), 4 (2), 5 (3), 6 (4), 7 (5) $\\implies 19$ subsets, so $p = \\frac{19}{128} \\approx 0.148 > 0.05$ (still do not reject, though $W^+ = 21 > 14$). Replacing $-40$ with $-4000$ leaves the Wilcoxon statistic $W^- = 7$ COMPLETELY UNCHANGED (bounded influence), whereas the $t$-statistic collapses further as $\\bar{d}$ plunges to $-567$.`
      },
      {
        num: 6, marks: 6, topic: 'Choosing Between Parametric & Non-Parametric Tests in Practice',
        prompt: `A researcher has $n = 12$ paired observations (no ties, no zeros) and wants to test whether the treatment has a positive effect.\n(a) [3m] Compare the exact assumptions, null hypotheses, and test statistics of: (i) Paired $t$-test, (ii) Wilcoxon signed-rank test, and (iii) Sign test.\n(b) [3m] For each of the following 3 scenarios, state which of the three tests is MOST appropriate and justify rigorously:\n  Scenario 1: Differences come from a symmetric heavy-tailed distribution (e.g. Cauchy/Laplace) with frequent extreme values.\n  Scenario 2: Differences are strongly right-skewed with no obvious transformation to symmetry.\n  Scenario 3: Differences are known from historical calibration to be Normal.`,
        solution: `(a) (i) Paired $t$: assumes $D_i \\stackrel{\\text{iid}}{\\sim} N(\\mu_D, \\sigma_D^2)$, tests $H_0: \\mu_D = 0$ via $t = \\frac{\\bar{d}}{s_D/\\sqrt{n}}$. (ii) Wilcoxon signed-rank: assumes $D_i$ are iid from a continuous SYMMETRIC distribution, tests $H_0: m_D = 0$ via $W^+$ (rank sum). (iii) Sign test: assumes only iid continuous (no symmetry needed), tests $H_0: m_D = 0$ via $S^+ \\sim \\operatorname{B}(n, 0.5)$.\n(b) Scenario 1: Wilcoxon signed-rank — symmetry holds (so Wilcoxon is valid and far more powerful than Sign), while heavy tails ruin the $t$-test. Scenario 2: Sign test — asymmetry violates both normality ($t$) and symmetry (Wilcoxon). Scenario 3: Paired $t$-test — uniformly most powerful unbiased test under normality.`
      },
      {
        num: 7, marks: 5, topic: 'Linear Transformation Invariance of Wilcoxon Signed-Rank',
        prompt: `Let $X_1, \\dots, X_n$ be a continuous sample with no ties or zeros relative to $m_0$, and define $Y_i = a X_i + b$ where $a, b \\in \\mathbb{R}$ are constants ($a \\neq 0$).\n(a) [3m] Prove that if $a > 0$, the Wilcoxon signed-rank statistic $W^+$ for testing $H_0: m_Y = a m_0 + b$ is identical to $W^+$ for testing $H_0: m_X = m_0$.\n(b) [2m] Describe what happens to $W^+$ and $W^-$ when $a < 0$, and state whether the conclusion of a two-tailed Wilcoxon test changes.`,
        solution: `(a) $Y_i - (a m_0 + b) = a(X_i - m_0)$. For $a > 0$, every sign is preserved and $|Y_i - (a m_0 + b)| = a|X_i - m_0|$ preserves the exact rank order of all magnitudes, so $W^+$ is unchanged.\n(b) For $a < 0$, every sign reverses while the rank order of magnitudes $|a||X_i - m_0|$ is preserved, so $W^+$ and $W^-$ swap roles. Thus $T = \\min(W^+, W^-)$ is unchanged and the two-tailed test conclusion is unaffected.`
      },
      {
        num: 8, marks: 5, topic: 'Large-Sample Paired Wilcoxon Test & Critical Threshold',
        prompt: `In a paired study of $n = 30$ users (no zeros, no ties), the sum of negative ranks is $W^- = 135$. We test $H_0: m_D = 0$ against $H_1: m_D \\neq 0$ at the $5\\%$ level ($z_{0.025} = 1.960$).\n(a) [3m] Compute $\\mathbb{E}[W^-]$ and $\\operatorname{Var}(W^-)$ under $H_0$, and carry out the normal approximation test with continuity correction.\n(b) [2m] Find the largest integer value of $T = \\min(W^+, W^-)$ for $n = 30$ that leads to rejection of $H_0$ at the $5\\%$ two-tailed level under this approximation.`,
        solution: `(a) $\\mu = \\frac{30 \\times 31}{4} = 232.5$, $\\sigma^2 = \\frac{30 \\times 31 \\times 61}{24} = 2363.75 \\implies \\sigma \\approx 48.618$. With CC: $z = \\frac{135 + 0.5 - 232.5}{48.618} = \\frac{-97}{48.618} \\approx -1.995$. Since $|-1.995| > 1.960$, reject $H_0$ at the $5\\%$ level.\n(b) Rejection requires $T + 0.5 < 232.5 - 1.960(48.618) = 137.21 \\implies T < 136.71$, so the largest integer is $T = 136$.`
      },
      {
        num: 9, marks: 6, topic: 'Exact Wilcoxon Test on Reaction Times & Power Contrast',
        prompt: `Nine volunteers record reaction time reductions $d_i$ (in ms) after drinking coffee: $+18, -4, +25, +12, -1, +30, +7, +21, -9$.\n(a) [4m] Assuming the distribution of reductions is continuous and symmetric, conduct an exact one-tailed rank test at the $5\\%$ level for $H_0: m_D = 0$ vs $H_1: m_D > 0$, computing the exact $p$-value from first principles.\n(b) [2m] Show that a one-tailed Sign test on the same $9$ observations fails to reject $H_0$ at the $5\\%$ level, and explain what information it discards.`,
        solution: `(a) Ranks of $|d_i|$: $-1(1), -4(2), +7(3), -9(4), +12(5), +18(6), +21(7), +25(8), +30(9)$, so $W^- = 1 + 2 + 4 = 7$ and $W^+ = 38$. Subsets of $\\{1, \\dots, 9\\}$ summing to $\\le 7$: sum 0 (1), 1 (1), 2 (1), 3 (2), 4 (2), 5 (3), 6 (4), 7 (5) $\\implies 19$ subsets out of $2^9 = 512$. Exact $p = \\frac{19}{512} \\approx 0.0371 < 0.05 \\implies$ reject $H_0$.\n(b) Sign test has $S^+ = 6$: $P(S^+ \\ge 6) = \\frac{84 + 36 + 9 + 1}{512} = \\frac{130}{512} \\approx 0.254 > 0.05$ (fail to reject). The Sign test ignores that the positive reductions are systematically much larger in magnitude than the three small negative ones.`
      }
    ]
  },

  // =========================================================================
  // 9. h3-9820-logic-proof — Mathematical Statements, Proof & Reasoning Principles
  // =========================================================================
  'h3-9820-logic-proof-a': {
    moduleId: 'h3-9820-logic-proof-a',
    baseModuleId: 'h3-9820-logic-proof',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-1 Exam A',
    title: 'Mathematical Statements, Proof & Reasoning Principles — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Quantifiers, Negation & Counterexamples',
        prompt: `Consider the statement $P$: "For every real number $x$, if $x^2 > 4$, then there exists a real number $y$ such that $y^2 + xy + 1 = 0$."\n(a) [2m] Express $P$ in formal quantifier notation, write its contrapositive, and write its logical negation $\\neg P$ (pushing $\\neg$ inside all quantifiers and implications).\n(b) [3m] Determine whether $P$ is TRUE or FALSE, giving a rigorous proof or explicit counterexample. Then determine the truth value if the condition $x^2 > 4$ is weakened to $x^2 \\ge 4$.`,
        solution: `(a) $P: \\forall x \\in \\mathbb{R},\\; (x^2 > 4 \\implies \\exists y \\in \\mathbb{R},\\; y^2 + xy + 1 = 0)$. Contrapositive: $\\forall x \\in \\mathbb{R},\\; ((\\forall y \\in \\mathbb{R},\\; y^2 + xy + 1 \\neq 0) \\implies x^2 \\le 4)$. Negation $\\neg P: \\exists x \\in \\mathbb{R},\\; (x^2 > 4 \\land \\forall y \\in \\mathbb{R},\\; y^2 + xy + 1 \\neq 0)$.\n(b) $P$ is TRUE: the quadratic $y^2 + xy + 1 = 0$ has discriminant $\\Delta = x^2 - 4$. If $x^2 > 4$, then $\\Delta > 0$, so $y = \\frac{-x + \\sqrt{x^2 - 4}}{2} \\in \\mathbb{R}$ exists. If weakened to $x^2 \\ge 4$, $P$ is STILL TRUE because $\\Delta = x^2 - 4 \\ge 0$ guarantees a real root ($y = \\mp 1$ when $x = \\pm 2$).`
      },
      {
        num: 2, marks: 6, topic: 'Proof by Contradiction & Irrationality',
        prompt: `(a) [3m] Prove that $\\sqrt{2} + \\sqrt{3} + \\sqrt{5}$ is irrational.\n(b) [3m] Prove that there exist irrational numbers $a$ and $b$ such that $a^b$ is rational. (Your proof may be non-constructive; clearly explain the case split!)`,
        solution: `(a) Suppose $r = \\sqrt{2} + \\sqrt{3} + \\sqrt{5} \\in \\mathbb{Q}$. Then $r - \\sqrt{5} = \\sqrt{2} + \\sqrt{3}$. Squaring: $r^2 - 2r\\sqrt{5} + 5 = 5 + 2\\sqrt{6} \\implies r^2 = 2(r\\sqrt{5} + \\sqrt{6})$. Squaring again: $r^4/4 = 5r^2 + 6 + 2r\\sqrt{30}$. Since $r > 0$ is rational, $\\sqrt{30} = \\frac{r^4/4 - 5r^2 - 6}{2r} \\in \\mathbb{Q}$, contradicting the irrationality of $\\sqrt{30}$ (as $30$ is not a perfect square).\n(b) Consider $x = \\sqrt{2}^{\\sqrt{2}}$. Case 1: $x \\in \\mathbb{Q}$; take $a = b = \\sqrt{2}$ (both irrational, $a^b = x \\in \\mathbb{Q}$). Case 2: $x \\notin \\mathbb{Q}$; take $a = \\sqrt{2}^{\\sqrt{2}}$ (irrational) and $b = \\sqrt{2}$ (irrational), then $a^b = (\\sqrt{2}^{\\sqrt{2}})^{\\sqrt{2}} = (\\sqrt{2})^2 = 2 \\in \\mathbb{Q}$.`
      },
      {
        num: 3, marks: 5, topic: 'Strong Induction & Frobenius Coin Problem',
        prompt: `(a) [3m] Prove that every integer $n \\ge 8$ can be expressed in the form $n = 3a + 5b$ for some non-negative integers $a, b \\in \\mathbb{Z}_{\\ge 0}$.\n(b) [2m] Explain why ordinary weak induction ($P(k) \\implies P(k+1)$) is awkward here without adding extra case-work, and prove that $n = 7$ cannot be written in this form.`,
        solution: `(a) Base cases: $8 = 3(1)+5(1)$, $9 = 3(3)+5(0)$, $10 = 3(0)+5(2)$. Inductive step: assume for some $k \\ge 10$ that all integers $m$ with $8 \\le m \\le k$ can be written as $3a + 5b$. For $k + 1$: since $k + 1 - 3 = k - 2 \\ge 8$, by the strong inductive hypothesis $k - 2 = 3a + 5b$ for some $a, b \\ge 0$. Hence $k + 1 = 3(a + 1) + 5b$ with $a + 1, b \\ge 0$. By strong induction, true for all $n \\ge 8$.\n(b) Weak induction must step $k \\to k+1$ by replacing one $5$ with two $3$s ($+1$, requiring $b \\ge 1$) or three $3$s with two $5$s ($+1$, requiring $a \\ge 3$, which is guaranteed when $b = 0$ and $k \\ge 8$). For $n = 7$: $b = 0 \\implies 3a = 7$ (no); $b = 1 \\implies 3a = 2$ (no); $b \\ge 2 \\implies 5b \\ge 10 > 7$.`
      },
      {
        num: 4, marks: 6, topic: 'Pigeonhole Principle in Number Theory & Geometry',
        prompt: `(a) [3m] Prove that among any $n + 1$ integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two distinct integers such that one divides the other.\n(b) [3m] Prove that if $5$ points are placed anywhere inside or on the boundary of a square of side length $2$, then at least two of the points are at distance at most $\\sqrt{2}$ from each other.`,
        solution: `(a) Write every integer $m \\in \\{1, \\dots, 2n\\}$ uniquely as $m = 2^k \\cdot d$ where $k \\ge 0$ and $d \\in \\{1, 3, 5, \\dots, 2n-1\\}$ is odd. There are only $n$ possible odd parts $d$ (pigeonholes), and $n + 1$ chosen integers (pigeons). By PHP, two distinct chosen integers share the same odd part $d$, say $2^{k_1} d$ and $2^{k_2} d$ with $k_1 < k_2$, so the smaller divides the larger.\n(b) Partition the $2 \\times 2$ square into $4$ congruent $1 \\times 1$ sub-squares (assigning shared edges arbitrarily). By PHP, at least $2$ of the $5$ points lie in the same $1 \\times 1$ sub-square. The maximum distance between any two points in a $1 \\times 1$ square is its diagonal $\\sqrt{1^2 + 1^2} = \\sqrt{2}$.`
      },
      {
        num: 5, marks: 6, topic: 'Invariants & Monovariants',
        prompt: `The numbers $1, 2, 3, \\dots, 2027$ are written on a blackboard. In each move, you erase any two numbers $a$ and $b$ and write $|a - b|$ on the board. This is repeated until only ONE number remains.\n(a) [3m] Prove that the final remaining number MUST be even.\n(b) [3m] Prove that the final number CANNOT exceed $2026$, and show explicitly that $0$ is achievable.`,
        solution: `(a) Let $S$ be the sum of all numbers on the board. Replacing $a, b$ by $|a - b|$ changes $S$ by $|a - b| - (a + b) = -2\\min(a, b)$, which is ALWAYS even! Thus the parity of $S$ is an invariant. Initially $S_0 = \\frac{2027 \\times 2028}{2} = 2027 \\times 1014$, which is EVEN. Therefore the final single number must be even.\n(b) Since $|a - b| \\le \\max(a, b)$, the maximum number on the board never increases, so the final number is $\\le 2027$; being even, it is $\\le 2026$. To achieve $0$: pair $(2,3) \\to 1$, $(4,5) \\to 1$, ..., $(2026, 2027) \\to 1$, producing $1013$ ones plus the original $1$, i.e. $1014$ (an even number of) ones! Pairing these ones off via $|1 - 1| = 0$ yields all zeros, leaving $0$.`
      },
      {
        num: 6, marks: 6, topic: 'Extremal Principle & Infinite Descent',
        prompt: `(a) [3m] Prove that the equation $x^3 + 2y^3 + 4z^3 = 0$ has NO non-trivial integer solutions $(x, y, z) \\neq (0, 0, 0)$.\n(b) [3m] On a plane, $n \\ge 3$ points are not all collinear. A line is called "ordinary" if it passes through EXACTLY two of the $n$ points. Prove Sylvester-Gallai's theorem: there exists at least one ordinary line.`,
        solution: `(a) Suppose a non-trivial integer solution exists; choose one minimising $|x| + |y| + |z| > 0$. From $x^3 = -2y^3 - 4z^3$, $2 \\mid x^3 \\implies 2 \\mid x$. Set $x = 2x_1$: $8x_1^3 + 2y^3 + 4z^3 = 0 \\implies y^3 + 2z^3 + 4x_1^3 = 0$. Similarly $2 \\mid y$ ($y = 2y_1$) and $2 \\mid z$ ($z = 2z_1$), giving a non-trivial solution $(x_1, y_1, z_1)$ with $|x_1|+|y_1|+|z_1| = \\frac{1}{2}(|x|+|y|+|z|)$, contradicting minimality!\n(b) Choose the pair $(P, \\ell)$ with $P \\notin \\ell$ minimising the perpendicular distance $d(P, \\ell) > 0$. Suppose for contradiction $\\ell$ contains $\\ge 3$ points. Let $H$ be the foot of the perpendicular from $P$ to $\\ell$. At least $2$ of the points on $\\ell$ lie on the same side of $H$ (allowing one to be $H$ itself), say $A, B$ with $H - A - B$ in that order ($A$ closer to $H$, possibly $A = H$). Consider line $\\ell' = PB$ and point $A \\notin \\ell'$. In right triangle $\\triangle PHB$, the altitude from $A$ to $PB$ is at most the altitude from $H$ to $PB$ (equality if $A = H$), which is strictly shorter than $PH = d(P, \\ell)$, contradicting minimality of $d(P, \\ell)$!`
      },
      {
        num: 7, marks: 5, topic: 'Equivalence Relations & Partitioning $\\mathbb{Z}$',
        prompt: `Define a relation $\\sim$ on $\\mathbb{Z}$ by $a \\sim b$ if and only if $a^2 - b^2$ is divisible by $3$.\n(a) [3m] Prove that $\\sim$ is an equivalence relation on $\\mathbb{Z}$.\n(b) [2m] Determine the exact number of distinct equivalence classes of $\\sim$, describing each class explicitly in terms of remainders modulo $3$.`,
        solution: `(a) Reflexive: $a^2 - a^2 = 0 = 3(0)$, so $a \\sim a$. Symmetric: $3 \\mid (a^2 - b^2) \\implies 3 \\mid (b^2 - a^2)$. Transitive: $3 \\mid (a^2 - b^2)$ and $3 \\mid (b^2 - c^2) \\implies 3 \\mid [(a^2 - b^2) + (b^2 - c^2)] = a^2 - c^2$.\n(b) Squares modulo $3$ are $0^2 \\equiv 0$ and $(\\pm 1)^2 \\equiv 1 \\pmod 3$. Thus there are exactly $2$ equivalence classes: $\\{x \\in \\mathbb{Z} : x \\equiv 0 \\pmod 3\\}$ and $\\{x \\in \\mathbb{Z} : x \\equiv 1 \\text{ or } 2 \\pmod 3\\}$.`
      },
      {
        num: 8, marks: 5, topic: 'Termination & Weighted Invariant in a Coin-Splitting Process',
        prompt: `A finite number of $N$ coins are placed in boxes labelled $1, 2, \\dots, m$. In each move, you may pick any box $k \\ge 2$ containing at least $1$ coin, remove $1$ coin from box $k$, and place $2$ coins into box $k - 1$.\n(a) [2m] Observe that the total number of coins increases by $1$ on every move. Explain why this alone does not establish termination.\n(b) [3m] Prove that no matter which legal moves are chosen, the process MUST terminate in finitely many moves, and find the exact final number of coins if all $N$ coins initially start in box $m$.`,
        solution: `(a) An increasing integer sequence only terminates if it is bounded above; without an upper bound, the coin count could grow indefinitely.\n(b) Let $c_k$ be the coin count in box $k$ and define the weight $W = \\sum_{k=1}^m 2^{k-1} c_k$. Each move replaces $2^{k-1}$ by $2\\cdot 2^{k-2} = 2^{k-1}$, so $W$ is INVARIANT! Since $2^{k-1} \\ge 1$ for all $k$, the total coin count $C = \\sum c_k \\le W$ is bounded above while strictly increasing by $1$ per move. Hence the process must terminate in at most $W - N$ moves. Starting with $N$ coins in box $m$, $W = N\\cdot 2^{m-1}$, and at termination all coins lie in box $1$, giving exactly $N\\cdot 2^{m-1}$ coins.`
      },
      {
        num: 9, marks: 6, topic: 'Existence Proofs on Circles & Subset Sums',
        prompt: `(a) [3m] Let $n \\ge 2$ be an integer. Prove that for any $n + 1$ distinct points placed on a circle of circumference $n$, there exist two distinct points whose shortest arc distance along the circle is strictly less than $1$.\n(b) [3m] Prove that among any $10$ distinct integers chosen from $\\{1, 2, \\dots, 100\\}$, there exist two disjoint non-empty subsets with the exact same sum.`,
        solution: `(a) Partition the circumference of length $n$ into $n$ half-open arcs $[0, 1), [1, 2), \\dots, [n - 1, n)$ of length $1$. By the Pigeonhole Principle, among $n + 1$ points, at least two distinct points lie in the same half-open arc $[k, k + 1)$, so their arc distance is strictly less than $1$.\n(b) The $10$ integers have $2^{10} - 1 = 1023$ non-empty subsets. Every non-empty subset has sum between $1$ and $100 + 99 + \\dots + 91 = 955$. Since $1023 > 955$, two distinct non-empty subsets $A, B$ share the same sum. Deleting $A \\cap B$ yields disjoint subsets $A \\setminus B$ and $B \\setminus A$ with equal sums; neither can be empty because all elements are positive (a proper subset has strictly smaller sum).`
      }
    ]
  },

  'h3-9820-logic-proof-b': {
    moduleId: 'h3-9820-logic-proof-b',
    baseModuleId: 'h3-9820-logic-proof',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-1 Exam B',
    title: 'Mathematical Statements, Proof & Reasoning Principles — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Necessary vs Sufficient Conditions & Equivalence',
        prompt: `Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a differentiable function. Consider the two statements:\n  (A) $f'(x) > 0$ for all $x \\in \\mathbb{R}$.\n  (B) $f$ is strictly increasing on $\\mathbb{R}$.\n(a) [3m] Determine whether (A) is sufficient for (B), necessary for (B), both, or neither — giving a proof for the valid implication and an explicit counterexample for any invalid implication.\n(b) [2m] Construct a smooth function $g: \\mathbb{R} \\to \\mathbb{R}$ that is strictly increasing on $\\mathbb{R}$ yet has INFINITELY MANY stationary points ($g'(x) = 0$).`,
        solution: `(a) (A) is SUFFICIENT for (B) (by Mean Value Theorem: for $a < b$, $f(b) - f(a) = f'(c)(b-a) > 0$), but NOT NECESSARY for (B). Counterexample: $f(x) = x^3$ is strictly increasing on $\\mathbb{R}$, yet $f'(0) = 0$.\n(b) Take $g(x) = x + \\sin x$. Then $g'(x) = 1 + \\cos x \\ge 0$ everywhere, vanishing ONLY at isolated points $x = (2k+1)\\pi$ ($k \\in \\mathbb{Z}$). Since $g'$ is not identically zero on any open interval, $g$ is strictly increasing on $\\mathbb{R}$ with infinitely many stationary points.`
      },
      {
        num: 2, marks: 6, topic: 'Backward-Forward (Cauchy) Induction',
        prompt: `Let $P(n)$ be the AM-GM inequality: for all positive reals $x_1, \\dots, x_n > 0$, $\\frac{x_1 + \\dots + x_n}{n} \\ge (x_1 \\cdots x_n)^{1/n}$.\n(a) [3m] Prove $P(2)$ directly, and prove the forward doubling step $P(k) \\implies P(2k)$ to establish $P(2^m)$ for all $m \\ge 1$.\n(b) [3m] Prove the backward step $P(n) \\implies P(n - 1)$ by setting $x_n = \\frac{x_1 + \\dots + x_{n-1}}{n-1}$, and explain why (a) and (b) together prove $P(n)$ for ALL integers $n \\ge 1$.`,
        solution: `(a) $P(2)$: $(\\sqrt{x_1} - \\sqrt{x_2})^2 \\ge 0 \\implies \\frac{x_1+x_2}{2} \\ge \\sqrt{x_1 x_2}$. Forward step: given $x_1, \\dots, x_{2k} > 0$, apply $P(k)$ to the $k$ pairs $\\frac{x_{2i-1} + x_{2i}}{2}$: $\\frac{1}{2k}\\sum_{j=1}^{2k} x_j = \\frac{1}{k}\\sum_{i=1}^k \\frac{x_{2i-1}+x_{2i}}{2} \\ge \\left(\\prod_{i=1}^k \\frac{x_{2i-1}+x_{2i}}{2}\\right)^{1/k} \\ge \\left(\\prod_{i=1}^k \\sqrt{x_{2i-1}x_{2i}}\\right)^{1/k} = (x_1\\cdots x_{2k})^{1/(2k)}$.\n(b) Let $A = \\frac{x_1 + \\dots + x_{n-1}}{n-1}$ and set $x_n = A$. Applying $P(n)$: $\\frac{(n-1)A + A}{n} = A \\ge (x_1\\cdots x_{n-1} A)^{1/n} \\implies A^n \\ge x_1\\cdots x_{n-1} A \\implies A^{n-1} \\ge x_1\\cdots x_{n-1} \\implies A \\ge (x_1\\cdots x_{n-1})^{1/(n-1)}$. For any $n \\ge 1$, pick $2^m \\ge n$; $P(2^m)$ holds by (a), and applying (b) $2^m - n$ times gives $P(n)$.`
      },
      {
        num: 3, marks: 6, topic: 'Pigeonhole Principle & Modular Sums',
        prompt: `(a) [3m] Let $a_1, a_2, \\dots, a_n$ be any $n$ integers (not necessarily distinct). Prove that there exists a non-empty contiguous block $a_i + a_{i+1} + \\dots + a_j$ ($1 \\le i \\le j \\le n$) that is divisible by $n$.\n(b) [3m] Prove that for any odd integer $m > 1$ with $\\gcd(m, 10) = 1$, there exists a positive multiple of $m$ whose decimal representation consists ENTIRELY of the digit $1$ (a repunit $11\\dots 1$).`,
        solution: `(a) Consider the $n + 1$ prefix sums $S_0 = 0, S_1 = a_1, S_2 = a_1 + a_2, \\dots, S_n = a_1 + \\dots + a_n$. There are only $n$ possible remainders modulo $n$. By PHP, there exist $0 \\le r < s \\le n$ with $S_r \\equiv S_s \\pmod n$. Then $S_s - S_r = a_{r+1} + \\dots + a_s$ is divisible by $n$.\n(b) Consider the $m + 1$ repunits $R_1 = 1, R_2 = 11, \\dots, R_{m+1} = 11\\dots 1$. By PHP, two have the same remainder mod $m$, say $R_j \\equiv R_i \\pmod m$ ($j > i$). Then $R_j - R_i = R_{j-i} \\cdot 10^i$ is divisible by $m$. Since $\\gcd(m, 10) = 1$, $m \\mid R_{j-i}$.`
      },
      {
        num: 4, marks: 6, topic: 'Colouring Invariants & Chessboard Tiling',
        prompt: `(a) [2m] An $8 \\times 8$ chessboard has two opposite corner squares removed. Prove that the remaining $62$ squares cannot be tiled by $1 \\times 2$ dominoes.\n(b) [4m] Now consider a $10 \\times 10$ board. Prove that it CANNOT be tiled by $1 \\times 4$ tetrominoes.`,
        solution: `(a) Standard black-white chequerboard colouring: opposite corners share the same colour (say white), leaving $32$ black and $30$ white squares. Every $1 \\times 2$ domino covers exactly $1$ black and $1$ white square, so any tiled region must have equal numbers of black and white squares — contradiction.\n(b) Colour cell $(r, c)$ ($1 \\le r, c \\le 10$) with colour $(r + c) \\bmod 4 \\in \\{0, 1, 2, 3\\}$. Every horizontal or vertical $1 \\times 4$ tile covers $4$ consecutive values of $r + c$, hence exactly ONE cell of each colour! On a $10 \\times 10$ board, count colour $0$ ($r + c \\equiv 0 \\pmod 4$): the $10 \\times 10$ board splits into an $8 \\times 8$ (equal colours), two $2 \\times 8$ strips (equal colours), and a $2 \\times 2$ corner with sums $r+c \\in \\{2, 3, 3, 4\\}$ — containing TWO cells of colour $3$, ONE of colour $2$, ONE of colour $0$, and ZERO of colour $1$! Thus the $4$ colours are NOT equally represented ($25, 24, 25, 26$), so tiling is impossible.`
      },
      {
        num: 5, marks: 6, topic: 'Graph-Theoretic Reasoning & Ramsey $R(3, 3) = 6$',
        prompt: `At a party of $6$ people, every pair of people are either mutual friends or mutual strangers.\n(a) [3m] Prove that there must exist either $3$ mutual friends OR $3$ mutual strangers.\n(b) [3m] Show by an explicit construction on $5$ people that this conclusion FAILS when there are only $5$ people, and prove that in ANY group of $n \\ge 2$ people, at least two people have the exact same number of friends within the group.`,
        solution: `(a) Pick any person $A$. The remaining $5$ people are partitioned into two groups: $A$'s friends and $A$'s strangers. By PHP, one group has at least $\\lceil 5/2 \\rceil = 3$ people. WLOG suppose $B, C, D$ are all friends of $A$. If any pair among $\\{B, C, D\\}$ are friends (say $B, C$), then $\\{A, B, C\\}$ are $3$ mutual friends. Otherwise, no pair among $\\{B, C, D\\}$ are friends, so $\\{B, C, D\\}$ are $3$ mutual strangers!\n(b) For $5$ people arranged in a pentagon $C_5$, let edges of the pentagon be friendships and diagonals be strangers: neither the 5-cycle nor its complement (also a 5-cycle) contains a triangle. For degrees in any group of $n \\ge 2$: possible friend counts are $\\{0, 1, \\dots, n - 1\\}$, but $0$ and $n - 1$ cannot BOTH occur simultaneously (if someone knows everyone, nobody knows $0$ people). Thus at most $n - 1$ distinct friend counts exist for $n$ people; by PHP, two people share the same count.`
      },
      {
        num: 6, marks: 5, topic: 'Proof by Contrapositive & Functional Equations',
        prompt: `A function $f: \\mathbb{Z}^+ \\to \\mathbb{Z}^+$ satisfies $f(f(n)) < f(n + 1)$ for every $n \\in \\mathbb{Z}^+$.\n(a) [3m] Prove that $f(n) \\ge n$ for all $n \\in \\mathbb{Z}^+$.\n(b) [2m] Deduce that $f(n) = n$ is the UNIQUE function satisfying this inequality!`,
        solution: `(a) Base case $k = 1$: $f(n) \\in \\mathbb{Z}^+ \\implies f(n) \\ge 1$ for all $n \\ge 1$. Inductive step: assume $f(m) \\ge k$ for all $m \\ge k$. We want $f(n) \\ge k + 1$ for all $n \\ge k + 1$. Take any $n \\ge k + 1$, so $n - 1 \\ge k$. By IH, $f(n - 1) \\ge k$. Applying IH again to $m = f(n - 1) \\ge k$ gives $f(f(n - 1)) \\ge k$. Using the given strict inequality: $f(n) > f(f(n - 1)) \\ge k$. Since $f(n)$ is an integer, $f(n) \\ge k + 1$. Setting $k = n$ yields $f(n) \\ge n$ for all $n \\ge 1$.\n(b) By (a), $f(m) \\ge m$ for all $m$, so $f(f(n)) \\ge f(n)$. Combined with $f(f(n)) < f(n+1)$, we get $f(n) < f(n+1)$ for all $n$, so $f$ is strictly increasing. Now suppose for contradiction $f(n) > n$ for some $n$, i.e. $f(n) \\ge n + 1$. Since $f$ is strictly increasing, $f(f(n)) \\ge f(n + 1)$, contradicting $f(f(n)) < f(n + 1)$! Hence $f(n) = n$ for all $n \\in \\mathbb{Z}^+$.`
      },
      {
        num: 7, marks: 5, topic: 'Quantifier Order & Domain Restriction',
        prompt: `Consider the two statements:\n  $S_1$: $\\forall x \\in \\mathbb{R},\\; \\exists y \\in \\mathbb{R} \\text{ such that } x + y = xy$.\n  $S_2$: $\\exists y \\in \\mathbb{R} \\text{ such that } \\forall x \\in \\mathbb{R},\\; x + y = xy$.\n(a) [3m] Determine the truth value of BOTH $S_1$ and $S_2$, giving a rigorous justification or explicit counterexample for each.\n(b) [2m] Write the negation $\\neg S_1$ in simplified quantifier form, and find the largest subset $D \\subseteq \\mathbb{R}$ on which $\\forall x \\in D,\\; \\exists y \\in \\mathbb{R},\\; x + y = xy$ is TRUE.`,
        solution: `(a) Rewrite as $y(x - 1) = x$. $S_1$ is FALSE: for $x = 1$, $0 = 1$ has no solution $y \\in \\mathbb{R}$. $S_2$ is also FALSE (if a universal $y$ existed, it would have to work at $x = 1$, impossible).\n(b) $\\neg S_1$: $\\exists x \\in \\mathbb{R},\\; \\forall y \\in \\mathbb{R},\\; x + y \\neq xy$. Largest subset $D = \\mathbb{R} \\setminus \\{1\\}$ (for every $x \\neq 1$, $y = \\frac{x}{x - 1} \\in \\mathbb{R}$ satisfies the equation).`
      },
      {
        num: 8, marks: 5, topic: 'Round-Robin Tournaments: Kings & Directed Paths',
        prompt: `In a round-robin tournament of $n \\ge 2$ players, every pair of players plays exactly one match with no draws.\n(a) [3m] Prove that there exists a player $A$ such that for every other player $B$, either $A$ defeated $B$ directly OR there is a third player $C$ such that $A$ defeated $C$ and $C$ defeated $B$.\n(b) [2m] Prove that all $n$ players can always be ordered $P_1, P_2, \\dots, P_n$ so that $P_i$ defeated $P_{i+1}$ for every $i = 1, 2, \\dots, n - 1$.`,
        solution: `(a) Choose a player $A$ with the maximum number of wins. Suppose for contradiction some player $B$ was neither defeated by $A$ nor defeated by anyone $A$ defeated. Then $B$ defeated $A$ AND $B$ defeated every player $A$ defeated, giving $B$ strictly more wins than $A$ — contradiction!\n(b) Induction on $n$: $n = 2$ is trivial. Given an ordering $P_1 \\to \\dots \\to P_k$ of $k$ players, add player $Q$. If $Q$ defeated $P_1$, put $Q$ first; if $P_k$ defeated $Q$, put $Q$ last. Otherwise $P_1$ beat $Q$ and $Q$ beat $P_k$, so there exists $i$ with $P_i$ beating $Q$ and $Q$ beating $P_{i+1}$; inserting $Q$ between $P_i$ and $P_{i+1}$ extends the ordering.`
      },
      {
        num: 9, marks: 6, topic: 'Irrationality of $\\log_2 3$ & Parity Descent',
        prompt: `(a) [3m] Prove that $\\log_2 3$ is irrational.\n(b) [3m] Prove that the equation $x^2 + y^2 + z^2 = 2xyz$ has NO solutions in positive integers $(x, y, z)$.`,
        solution: `(a) Suppose $\\log_2 3 = \\frac{p}{q}$ with $p, q \\in \\mathbb{Z}^+$. Then $2^p = 3^q$, which is impossible since the LHS is even while the RHS is odd.\n(b) Suppose positive integers $(x, y, z)$ satisfy $x^2 + y^2 + z^2 = 2xyz$. We prove by induction on $m \\ge 1$ that $2^m$ divides $x, y, z$. For $m = 1$: since $2xyz$ is even, either all three of $x, y, z$ are even or two are odd and one is even; in the latter case $x^2 + y^2 + z^2 \\equiv 2 \\pmod 4$ while $4 \\mid 2xyz$, contradiction — hence $2 \\mid x, y, z$. Assuming $x = 2^m a, y = 2^m b, z = 2^m c$, substituting gives $a^2 + b^2 + c^2 = 2^{m+1} abc \\equiv 0 \\pmod 4$ (as $m \\ge 1$). Since squares mod $4$ are $0$ or $1$, $a, b, c$ must all be even, so $2^{m+1} \\mid x, y, z$. No positive integer is divisible by $2^m$ for all $m \\ge 1$ — contradiction.`
      }
    ]
  },

  // =========================================================================
  // 10. h3-9820-heuristics-nt — Problem-Solving Heuristics, Modular Arithmetic & Limits
  // =========================================================================
  'h3-9820-heuristics-nt-a': {
    moduleId: 'h3-9820-heuristics-nt-a',
    baseModuleId: 'h3-9820-heuristics-nt',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-2 Exam A',
    title: 'Problem-Solving Heuristics, Modular Arithmetic & Limits — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Modular Obstructions & Diophantine Equations',
        prompt: `(a) [2m] Determine all possible remainders of $x^2 \\pmod 8$ and $x^3 \\pmod 9$ for $x \\in \\mathbb{Z}$.\n(b) [3m] Hence prove that neither $x^2 + y^2 + z^2 = 8007$ nor $a^3 + b^3 + c^3 = 9004$ has any integer solutions.`,
        solution: `(a) Squares mod $8$: $0, 1, 4$. Cubes mod $9$: $0, 1, -1$ (i.e. $0, 1, 8$).\n(b) Sum of any three elements of $\\{0, 1, 4\\} \\pmod 8$ can take values $0, 1, 2, 3, 4, 5, 6$ — NEVER $7 \\pmod 8$. Since $8007 \\equiv 7 \\pmod 8$, no integer solution exists. Sum of any three elements of $\\{-1, 0, 1\\} \\pmod 9$ lies in $\\{-3, -2, -1, 0, 1, 2, 3\\} \\pmod 9$ — NEVER $4$ or $5 \\pmod 9$. Since $9004 \\equiv 4 \\pmod 9$, no integer solution exists.`
      },
      {
        num: 2, marks: 6, topic: 'Fermat\'s Little Theorem & Order Modulo a Prime',
        prompt: `(a) [3m] Find the exact remainder when $3^{2027} + 5^{2027}$ is divided by $13$.\n(b) [3m] Let $p$ be an odd prime. Prove that if $q$ is a prime divisor of $2^p - 1$, then $q \\equiv 1 \\pmod{2p}$.`,
        solution: `(a) By Fermat's Little Theorem, $a^{12} \\equiv 1 \\pmod{13}$ for $13 \\nmid a$. Since $2027 = 12(168) + 11$, $3^{2027} \\equiv 3^{11} \\equiv 3^{-1} \\equiv 9 \\pmod{13}$ (as $3\\cdot 9 = 27 \\equiv 1$). Similarly $5^{2027} \\equiv 5^{11} \\equiv 5^{-1} \\equiv 8 \\pmod{13}$ (as $5\\cdot 8 = 40 \\equiv 1$). Sum $\\equiv 9 + 8 = 17 \\equiv 4 \\pmod{13}$.\n(b) Let $d = \\operatorname{ord}_q(2)$. Since $2^p \\equiv 1 \\pmod q$, $d \\mid p$. Since $p$ is prime and $2^1 - 1 = 1 \\not\\equiv 0 \\pmod q$, $d = p$. By Fermat's Little Theorem, $2^{q-1} \\equiv 1 \\pmod q$, so $p = d \\mid (q - 1)$. Also $q$ must be odd (since $2^p - 1$ is odd), so $2 \\mid (q - 1)$. As $\\gcd(2, p) = 1$, $2p \\mid (q - 1) \\implies q \\equiv 1 \\pmod{2p}$.`
      },
      {
        num: 3, marks: 6, topic: 'Chinese Remainder Theorem & Simultaneous Congruences',
        prompt: `(a) [3m] Find the smallest positive integer $x$ satisfying simultaneously: $x \\equiv 2 \\pmod 5$, $x \\equiv 3 \\pmod 7$, and $x \\equiv 4 \\pmod 9$.\n(b) [3m] Prove that for ANY positive integer $k$, there exist $k$ consecutive positive integers such that EVERY ONE of them is divisible by the square of a prime (so none is square-free).`,
        solution: `(a) From $x \\equiv 4 \\pmod 9$, try $x = 9t + 4$. $9t + 4 \\equiv 3 \\pmod 7 \\implies 2t \\equiv 6 \\implies t \\equiv 3 \\pmod 7$, so $t = 7s + 3 \\implies x = 63s + 31$. Now $63s + 31 \\equiv 2 \\pmod 5 \\implies 3s + 1 \\equiv 2 \\implies 3s \\equiv 1 \\implies s \\equiv 2 \\pmod 5$. Smallest $s = 2 \\implies x = 157$ (check: $157 = 5(31)+2 = 7(22)+3 = 9(17)+4$).\n(b) Choose $k$ distinct primes $p_1, p_2, \\dots, p_k$. The moduli $p_1^2, p_2^2, \\dots, p_k^2$ are pairwise coprime. By the Chinese Remainder Theorem, the system $N + i \\equiv 0 \\pmod{p_i^2}$ ($i = 1, \\dots, k$) has a positive integer solution $N$. Then $N + 1, N + 2, \\dots, N + k$ are $k$ consecutive integers each divisible by $p_i^2$.`
      },
      {
        num: 4, marks: 6, topic: 'Monotone Convergence & Nested Radical Limits',
        prompt: `Define the sequence $(a_n)$ by $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$ for $n \\ge 1$.\n(a) [3m] Prove that $0 < a_n < 2$ and $a_n < a_{n+1}$ for all $n \\ge 1$, and hence deduce the exact value of $\\lim_{n\\to\\infty} a_n$.\n(b) [3m] Prove that $a_n = 2\\cos\\!\\left(\\frac{\\pi}{2^{n+1}}\\right)$ for all $n \\ge 1$, and use this to evaluate $\\lim_{n\\to\\infty} 4^n (2 - a_n)$ exactly.`,
        solution: `(a) Boundedness: $a_1 = \\sqrt{2} < 2$; if $a_k < 2$, then $a_{k+1} = \\sqrt{2 + a_k} < \\sqrt{4} = 2$. Monotonicity: $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$, so $a_{n+1} > a_n$. By Monotone Convergence Theorem, $L = \\lim a_n$ exists and satisfies $L = \\sqrt{2 + L} \\implies L^2 - L - 2 = 0 \\implies L = 2$ (since $L > 0$).\n(b) Base: $2\\cos(\\pi/4) = \\sqrt{2} = a_1$. Step: $a_{k+1} = \\sqrt{2 + 2\\cos(\\pi/2^{k+1})} = \\sqrt{4\\cos^2(\\pi/2^{k+2})} = 2\\cos(\\pi/2^{k+2})$. Then $4^n(2 - a_n) = 4^n \\cdot 2\\left(1 - \\cos\\frac{\\pi}{2^{n+1}}\\right) = 4^{n+1}\\sin^2\\!\\left(\\frac{\\pi}{2^{n+2}}\\right) = \\frac{\\pi^2}{4}\\left(\\frac{\\sin(\\pi/2^{n+2})}{\\pi/2^{n+2}}\\right)^2 \\to \\frac{\\pi^2}{4}$.`
      },
      {
        num: 5, marks: 6, topic: 'Squeeze Theorem & Riemann Sum Limits',
        prompt: `(a) [3m] Evaluate $\\lim_{n\\to\\infty} \\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\dots + \\frac{1}{2n}\\right)$ and $\\lim_{n\\to\\infty} \\left(\\frac{(2n)!}{n!\\, n^n}\\right)^{1/n}$ exactly.\n(b) [3m] Prove that $\\lim_{n\\to\\infty} \\frac{n!}{n^n} = 0$ and $\\lim_{n\\to\\infty} \\left(1 + \\frac{1}{n^2}\\right)^n = 1$.`,
        solution: `(a) $\\sum_{k=1}^n \\frac{1}{n + k} = \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + k/n} \\to \\int_0^1 \\frac{dx}{1 + x} = \\ln 2$. For the second, take $\\ln$: $\\frac{1}{n}\\sum_{k=1}^n \\ln\\!\\left(1 + \\frac{k}{n}\\right) \\to \\int_0^1 \\ln(1+x)\\,dx = [(1+x)\\ln(1+x) - x]_0^1 = 2\\ln 2 - 1 = \\ln(4/e)$, so the limit is $\\frac{4}{e}$.\n(b) For $n \\ge 1$, $0 < \\frac{n!}{n^n} = \\frac{1}{n}\\cdot\\frac{2}{n}\\cdots\\frac{n}{n} \\le \\frac{1}{n}\\cdot 1^{n-1} = \\frac{1}{n} \\to 0$, so by Squeeze Theorem $\\frac{n!}{n^n} \\to 0$. For $(1 + 1/n^2)^n$: $1 \\le (1 + 1/n^2)^n = \\left[(1 + 1/n^2)^{n^2}\\right]^{1/n} < e^{1/n} \\to 1$, so by Squeeze Theorem the limit is $1$.`
      },
      {
        num: 6, marks: 5, topic: 'Symmetry, Parity & Game-Strategy Heuristics',
        prompt: `Two players, Alice and Bob, play a game on a circular table with an unlimited supply of identical circular coins. They take turns placing one coin flat on the table without overlapping any previously placed coin. The first player unable to place a coin loses. Alice goes first.\n(a) [3m] Devise an explicit winning strategy for Alice (assuming the table is large enough to hold at least one coin) and prove rigorously that it always wins.\n(b) [2m] Now suppose the game is played on a $1 \\times n$ strip of squares ($n \\ge 1$), where players take turns shading either $1$ square OR $2$ adjacent unshaded squares; the last player to move wins. Prove that Alice still has a winning strategy for EVERY $n \\ge 1$.`,
        solution: `(a) Strategy-copying (central symmetry): Alice places her first coin dead-centre on the circular table. Whenever Bob places a coin at position $\\mathbf{v}$ (relative to the centre), Alice places her coin at the diametrically opposite position $-\\mathbf{v}$. Because the table and Alice's first coin are centrally symmetric about the origin, $-\\mathbf{v}$ is guaranteed to be inside the table and non-overlapping with all prior coins (and disjoint from $\\mathbf{v}$ itself since the centre coin already excludes the disc of radius $2r$, so $|\\mathbf{v} - (-\\mathbf{v})| = 2|\\mathbf{v}| \\ge 4r > 2r$). Since the table is finite, Bob must eventually run out of moves.\n(b) Again by central symmetry: if $n$ is odd, Alice shades the single centre square; if $n$ is even, Alice shades the two central adjacent squares! In both cases, the remaining unshaded squares consist of two identical disjoint strips of equal length. Thereafter, whenever Bob makes any move in one strip, Alice mirrors it in the other strip, guaranteeing she always has a legal move and wins.`
      },
      {
        num: 7, marks: 5, topic: 'Prime Powers in Factorials & Trailing Zeros',
        prompt: `For a prime $p$ and positive integer $n$, let $v_p(n!)$ denote the highest exponent $e$ such that $p^e \\mid n!$.\n(a) [3m] Justify why $v_p(n!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor$, and find the exact number of trailing zeros in $1000!$.\n(b) [2m] Prove that $\\binom{2n}{n}$ is even for every integer $n \\ge 1$, and determine the exact value of $v_2\\!\\left(\\binom{16}{8}\\right)$.`,
        solution: `(a) Among $1, 2, \\dots, n$, there are $\\lfloor n/p \\rfloor$ multiples of $p$ (each contributing at least one factor of $p$), $\\lfloor n/p^2 \\rfloor$ multiples of $p^2$ (contributing a second factor), and so on, yielding $v_p(n!) = \\sum_{k=1}^\\infty \\lfloor n/p^k \\rfloor$. Trailing zeros equal $\\min(v_2(1000!), v_5(1000!)) = v_5(1000!) = 200 + 40 + 8 + 1 = 249$.\n(b) $\\binom{2n}{n} = \\binom{2n-1}{n-1} + \\binom{2n-1}{n} = 2\\binom{2n-1}{n-1}$, which is even. For $n = 8$: $v_2(16!) = 8 + 4 + 2 + 1 = 15$ and $v_2(8!) = 4 + 2 + 1 = 7$, so $v_2\\!\\left(\\binom{16}{8}\\right) = 15 - 2(7) = 1$.`
      },
      {
        num: 8, marks: 5, topic: 'Divisibility Rules & Simultaneous Digit Constraints',
        prompt: `(a) [2m] Let $N = \\sum_{k=0}^m d_k 10^k$ be the base-$10$ representation of a positive integer. Prove that $N \\equiv \\sum_{k=0}^m (-1)^k d_k \\pmod{11}$.\n(b) [3m] Find ALL pairs of digits $(a, b)$ ($a, b \\in \\{0, 1, \\dots, 9\\}$) such that the $6$-digit integer $5a37b4$ is divisible by $36$, and identify which of these are also divisible by $11$.`,
        solution: `(a) Since $10 \\equiv -1 \\pmod{11}$, $10^k \\equiv (-1)^k \\pmod{11}$, so $N = \\sum_{k=0}^m d_k 10^k \\equiv \\sum_{k=0}^m (-1)^k d_k \\pmod{11}$.\n(b) $36 = 4 \\times 9$ with $\\gcd(4, 9) = 1$. Divisibility by $4$ requires $4 \\mid (10b + 4) \\iff b \\in \\{0, 2, 4, 6, 8\\}$. Divisibility by $9$ requires $5 + a + 3 + 7 + b + 4 = 19 + a + b \\equiv 0 \\pmod 9 \\iff a + b \\in \\{8, 17\\}$. This yields $6$ pairs: $(8, 0), (6, 2), (4, 4), (2, 6), (0, 8), (9, 8)$. Divisibility by $11$ requires $(4 + 7 + a) - (b + 3 + 5) = a - b + 3 \\equiv 0 \\pmod{11} \\iff a - b \\in \\{-3, 8\\}$. Only $(a, b) = (8, 0)$ (giving $583704$) satisfies this.`
      },
      {
        num: 9, marks: 6, topic: 'Babylonian Square-Root Sequence & Quadratic Error Decay',
        prompt: `A sequence $(x_n)$ is defined by $x_1 = 2$ and $x_{n+1} = \\frac{1}{2}\\!\\left(x_n + \\frac{3}{x_n}\\right)$ for $n \\ge 1$.\n(a) [3m] Prove that $x_n \\ge \\sqrt{3}$ for all $n \\ge 1$ and that $(x_n)$ is decreasing, and deduce $\\lim_{n\\to\\infty} x_n$.\n(b) [3m] Prove that $0 \\le x_{n+1} - \\sqrt{3} \\le \\frac{(x_n - \\sqrt{3})^2}{2\\sqrt{3}}$ for all $n \\ge 1$, and use this bound to prove that $x_4$ approximates $\\sqrt{3}$ to within $10^{-6}$.`,
        solution: `(a) $x_{n+1} - \\sqrt{3} = \\frac{x_n^2 - 2\\sqrt{3}x_n + 3}{2x_n} = \\frac{(x_n - \\sqrt{3})^2}{2x_n} \\ge 0$, so $x_n \\ge \\sqrt{3}$ for all $n \\ge 1$ (as $x_1 = 2 > \\sqrt{3}$). Also $x_{n+1} - x_n = \\frac{3 - x_n^2}{2x_n} \\le 0$, so $(x_n)$ is decreasing and bounded below by $\\sqrt{3}$. By MCT, $L = \\lim x_n \\ge \\sqrt{3}$ satisfies $L = \\frac{1}{2}(L + 3/L) \\implies L = \\sqrt{3}$.\n(b) Since $x_n \\ge \\sqrt{3}$, $0 \\le x_{n+1} - \\sqrt{3} = \\frac{(x_n - \\sqrt{3})^2}{2x_n} \\le \\frac{(x_n - \\sqrt{3})^2}{2\\sqrt{3}}$. Using $e_1 = 2 - \\sqrt{3} < 0.3$ and $2\\sqrt{3} > 3$: $e_2 < \\frac{0.09}{3} = 0.03$, $e_3 < \\frac{0.0009}{3} = 3 \\times 10^{-4}$, and $e_4 < \\frac{9 \\times 10^{-8}}{3} = 3 \\times 10^{-8} < 10^{-6}$.`
      }
    ]
  },

  'h3-9820-heuristics-nt-b': {
    moduleId: 'h3-9820-heuristics-nt-b',
    baseModuleId: 'h3-9820-heuristics-nt',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-2 Exam B',
    title: 'Problem-Solving Heuristics, Modular Arithmetic & Limits — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Euclidean Algorithm & Linear Diophantine Solutions',
        prompt: `(a) [3m] Find $d = \\gcd(252, 198)$ and express $d$ as an integer linear combination $252x + 198y$.\n(b) [2m] Find ALL integer solutions $(x, y)$ to $252x + 198y = 54$, and determine the unique solution with $x > 0$ minimal.`,
        solution: `(a) $252 = 1(198) + 54$, $198 = 3(54) + 36$, $54 = 1(36) + 18$, $36 = 2(18) + 0$, so $d = 18$. Back-substituting: $18 = 54 - 36 = 54 - (198 - 3\\cdot 54) = 4(54) - 198 = 4(252 - 198) - 198 = 4(252) - 5(198)$.\n(b) Divide by $18$: $14x + 11y = 3$. Multiplying $14(4) + 11(-5) = 1$ by $3$ gives particular solution $(12, -15)$. General solution: $x = 12 + 11t$, $y = -15 - 14t$ ($t \\in \\mathbb{Z}$). Minimal $x > 0$ occurs at $t = -1$: $(x, y) = (1, -1)$.`
      },
      {
        num: 2, marks: 6, topic: 'Wilson\'s Theorem & Quadratic Residues Modulo $p$',
        prompt: `(a) [3m] Prove Wilson's Theorem: for any prime $p$, $(p - 1)! \\equiv -1 \\pmod p$.\n(b) [3m] Deduce that if $p \\equiv 1 \\pmod 4$, then $x = \\left(\\frac{p-1}{2}\\right)!$ satisfies $x^2 \\equiv -1 \\pmod p$ (so $-1$ is a quadratic residue mod $p$). Verify explicitly for $p = 13$.`,
        solution: `(a) For $p = 2$, $1! = 1 \\equiv -1 \\pmod 2$. For odd prime $p$, $a \\equiv a^{-1} \\pmod p \\iff a^2 \\equiv 1 \\pmod p \\iff p \\mid (a-1)(a+1) \\iff a \\equiv 1$ or $p - 1$. The remaining $p - 3$ elements of $\\{2, \\dots, p-2\\}$ pair up into distinct inverse pairs whose product is $1 \\pmod p$. Thus $(p - 1)! \\equiv 1 \\cdot (p - 1) \\equiv -1 \\pmod p$.\n(b) Pair $k$ with $p - k \\equiv -k \\pmod p$ for $k = 1, \\dots, \\frac{p-1}{2}$: $(p-1)! = \\prod_{k=1}^{(p-1)/2} k(p-k) \\equiv (-1)^{(p-1)/2}\\left[\\left(\\frac{p-1}{2}\\right)!\\right]^2 \\pmod p$. Since $p \\equiv 1 \\pmod 4$, $\\frac{p-1}{2}$ is even, so $(-1)^{(p-1)/2} = 1$, yielding $x^2 \\equiv (p-1)! \\equiv -1 \\pmod p$. For $p = 13$: $6! = 720 \\equiv 5 \\pmod{13}$, and $5^2 = 25 \\equiv -1 \\pmod{13}$.`
      },
      {
        num: 3, marks: 6, topic: 'Infinitude of Primes in Arithmetic Progressions',
        prompt: `(a) [3m] Prove that there are infinitely many primes of the form $4k + 3$ ($k \\in \\mathbb{Z}_{\\ge 0}$).\n(b) [3m] Explain why the naive Euclid product $N = 4p_1 p_2 \\cdots p_r + 1$ FAILS to prove there are infinitely many primes of the form $4k + 1$, and outline what extra number-theoretic fact (the converse of Q2(b)!) fixes the proof using $N = (2p_1 \\cdots p_r)^2 + 1$.`,
        solution: `(a) Suppose finitely many primes $p_1, \\dots, p_r$ are $\\equiv 3 \\pmod 4$ (with $p_1 = 3$). Consider $N = 4p_1 p_2 \\cdots p_r - 1 \\equiv 3 \\pmod 4$. Since $N > 1$ is odd, all its prime factors are odd. Not all prime factors can be $\\equiv 1 \\pmod 4$ (a product of $\\equiv 1$ is $\\equiv 1 \\pmod 4$). Thus $N$ has a prime divisor $q \\equiv 3 \\pmod 4$, which cannot be any $p_i$ (else $q \\mid 1$) — contradiction.\n(b) $4p_1\\cdots p_r + 1$ could be a product of an EVEN number of primes $\\equiv 3 \\pmod 4$ (e.g. $3 \\times 7 = 21 \\equiv 1 \\pmod 4$), yielding no new prime $\\equiv 1 \\pmod 4$. Using $N = (2p_1\\cdots p_r)^2 + 1$: any prime $q \\mid N$ is odd and satisfies $x^2 \\equiv -1 \\pmod q$, which forces $q \\equiv 1 \\pmod 4$ (by Fermat's Little Theorem: $(-1)^{(q-1)/2} \\equiv x^{q-1} \\equiv 1 \\pmod q$), and $q \\notin \\{p_1, \\dots, p_r\\}$.`
      },
      {
        num: 4, marks: 6, topic: 'Indeterminate Limits & Asymptotic Expansions',
        prompt: `(a) [3m] Evaluate $\\lim_{x\\to 0} \\frac{e^x - 1 - x - \\frac{1}{2}x^2}{x - \\sin x}$ exactly.\n(b) [3m] Evaluate $\\lim_{x\\to \\infty} \\left(\\sqrt{x^2 + 3x} - \\sqrt{x^2 - x}\\right)$ AND $\\lim_{x\\to 0^+} (\\cos x)^{1/x^2}$ rigorously.`,
        solution: `(a) Using Maclaurin series: numerator $= \\frac{x^3}{6} + O(x^4)$; denominator $= x - (x - \\frac{x^3}{6} + O(x^5)) = \\frac{x^3}{6} + O(x^5)$. Ratio $\\to \\frac{1/6}{1/6} = 1$.\n(b) Rationalising: $\\frac{(x^2+3x)-(x^2-x)}{\\sqrt{x^2+3x}+\\sqrt{x^2-x}} = \\frac{4x}{x(\\sqrt{1+3/x}+\\sqrt{1-1/x})} \\to \\frac{4}{1+1} = 2$. For $(\\cos x)^{1/x^2}$: take $\\ln$: $\\frac{\\ln(\\cos x)}{x^2} = \\frac{\\ln(1 - x^2/2 + O(x^4))}{x^2} = \\frac{-x^2/2 + O(x^4)}{x^2} \\to -\\frac{1}{2}$, so the limit is $e^{-1/2}$.`
      },
      {
        num: 5, marks: 6, topic: 'Lifting / Factoring Heuristic & Divisibility',
        prompt: `(a) [3m] Prove that for every integer $n \\ge 1$, $n^5 - n$ is divisible by $30$, and find the largest integer $M$ that divides $n^5 - n$ for EVERY integer $n$.\n(b) [3m] Find all positive integers $n$ such that $n^2 + 2$ divides $n^3 + 3n + 14$.`,
        solution: `(a) $n^5 - n = n(n-1)(n+1)(n^2+1)$. Product of 3 consecutive integers is divisible by $2$ and $3$ (hence $6$). By Fermat's Little Theorem, $n^5 \\equiv n \\pmod 5$. Since $\\gcd(6, 5) = 1$, $30 \\mid (n^5 - n)$. At $n = 2$, $2^5 - 2 = 30$, so $M = 30$ is maximal.\n(b) Polynomial division: $n^3 + 3n + 14 = n(n^2 + 2) + (n + 14)$. Thus $(n^2 + 2) \\mid (n + 14)$. Since $n \\ge 1$, $n + 14 > 0$, so $n^2 + 2 \\le n + 14 \\implies n^2 - n - 12 \\le 0 \\implies (n - 4)(n + 3) \\le 0 \\implies 1 \\le n \\le 4$. Check each: $n = 1$: $3 \\mid 15$ (YES); $n = 2$: $6 \\mid 16$ (NO); $n = 3$: $11 \\mid 17$ (NO); $n = 4$: $18 \\mid 18$ (YES). Solutions: $n = 1, 4$.`
      },
      {
        num: 6, marks: 5, topic: 'Working Backwards & Extreme-Case Heuristics on a Sequence',
        prompt: `A sequence $(x_n)$ satisfies $x_1 = 1$ and $x_{n+1} = x_n + \\frac{1}{x_n}$ for all $n \\ge 1$.\n(a) [3m] Prove that $x_n \\to \\infty$ as $n \\to \\infty$, and prove that $x_n > \\sqrt{2n - 1}$ for all $n \\ge 2$.\n(b) [2m] Prove further that $\\lim_{n\\to\\infty} \\frac{x_n}{\\sqrt{2n}} = 1$.`,
        solution: `(a) Clearly $x_n$ is strictly increasing ($x_{n+1} > x_n$). If $x_n$ were bounded above, it would converge to $L \\ge 1$, forcing $L = L + 1/L \\implies 1/L = 0$, contradiction; hence $x_n \\to \\infty$. Squaring: $x_{k+1}^2 = x_k^2 + 2 + \\frac{1}{x_k^2}$. Summing $k = 1$ to $n - 1$: $x_n^2 = 1 + 2(n - 1) + \\sum_{k=1}^{n-1} \\frac{1}{x_k^2} > 2n - 1$ for $n \\ge 2$, so $x_n > \\sqrt{2n - 1}$.\n(b) Using $x_k^2 \\ge 2k - 1$ for $k \\ge 1$, $\\sum_{k=1}^{n-1} \\frac{1}{x_k^2} \\le 1 + \\sum_{k=2}^{n-1} \\frac{1}{2k - 1} \\le 1 + \\frac{1}{2}\\ln(2n - 1)$ (via integral comparison). Thus $2n - 1 < x_n^2 \\le 2n + \\frac{1}{2}\\ln(2n - 1)$. Dividing by $2n$ and letting $n \\to \\infty$ (since $\\frac{\\ln(2n-1)}{2n} \\to 0$), Squeeze Theorem gives $\\frac{x_n^2}{2n} \\to 1 \\implies \\frac{x_n}{\\sqrt{2n}} \\to 1$.`
      },
      {
        num: 7, marks: 5, topic: 'Modular Cycling & Last Digits of High Powers',
        prompt: `(a) [3m] Find the exact last two digits of $7^{2027}$.\n(b) [2m] Prove that for every integer $n \\ge 1$, the last digit of $n^5$ is always identical to the last digit of $n$.`,
        solution: `(a) Modulo $100$: $7^1 \\equiv 7$, $7^2 \\equiv 49$, $7^3 \\equiv 43$, $7^4 = 2401 \\equiv 1 \\pmod{100}$. Since $2027 = 4(506) + 3$, $7^{2027} \\equiv 7^3 \\equiv 43 \\pmod{100}$, so the last two digits are $43$.\n(b) $n^5 - n = n(n - 1)(n + 1)(n^2 + 1)$ is divisible by $2$ (consecutive integers) and by $5$ (Fermat's Little Theorem), hence by $10$. Thus $n^5 \\equiv n \\pmod{10}$.`
      },
      {
        num: 8, marks: 5, topic: 'Factoring & Parity Obstructions in Diophantine Equations',
        prompt: `(a) [3m] Find ALL pairs of integers $(x, y)$ satisfying $xy - 3x - 2y = 5$.\n(b) [2m] Prove that the equation $x^2 - y^2 = 2026$ has NO integer solutions $(x, y)$.`,
        solution: `(a) Adding $6$ to both sides gives $(x - 2)(y - 3) = 11$. Since $11$ is prime, $(x - 2, y - 3) \\in \\{(1, 11), (11, 1), (-1, -11), (-11, -1)\\}$, giving $(x, y) \\in \\{(3, 14), (13, 4), (1, -8), (-9, 2)\\}$.\n(b) $x^2 - y^2 = (x - y)(x + y)$. Since $(x - y)$ and $(x + y)$ have the same parity, their product is either odd or divisible by $4$. However $2026 \\equiv 2 \\pmod 4$, so no integer solution exists.`
      },
      {
        num: 9, marks: 6, topic: 'Elementary Sequence Limits & $L^\\infty$ Norm Limit',
        prompt: `(a) [3m] Prove that $\\lim_{n\\to\\infty} n^{1/n} = 1$ without using L'Hôpital's Rule.\n(b) [3m] Evaluate $\\lim_{n\\to\\infty} (3^n + 5^n + 7^n)^{1/n}$ rigorously, and state and prove the corresponding limit for $(a_1^n + a_2^n + \\dots + a_k^n)^{1/n}$ where $a_1, \\dots, a_k > 0$.`,
        solution: `(a) For $n \\ge 2$, write $n^{1/n} = 1 + h_n$ ($h_n > 0$). By the Binomial Theorem, $n = (1 + h_n)^n > \\binom{n}{2}h_n^2 = \\frac{n(n-1)}{2}h_n^2$, so $0 < h_n < \\sqrt{\\frac{2}{n - 1}} \\to 0$. By the Squeeze Theorem, $n^{1/n} \\to 1$.\n(b) $7 = (7^n)^{1/n} < (3^n + 5^n + 7^n)^{1/n} < (3\\cdot 7^n)^{1/n} = 7\\cdot 3^{1/n} \\to 7$, so the limit is $7$. In general, let $M = \\max(a_1, \\dots, a_k)$: $M \\le \\left(\\sum_{i=1}^k a_i^n\\right)^{1/n} \\le M k^{1/n} \\to M$, so the limit is $\\max(a_1, \\dots, a_k)$.`
      }
    ]
  },

  // =========================================================================
  // 11. h3-9820-ineq-calc — Inequalities, Method of Differences, Reduction & Improper Integrals
  // =========================================================================
  'h3-9820-ineq-calc-a': {
    moduleId: 'h3-9820-ineq-calc-a',
    baseModuleId: 'h3-9820-ineq-calc',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-3 Exam A',
    title: 'Inequalities, Method of Differences, Reduction & Improper Integrals — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Cauchy-Schwarz & Nesbitt\'s Inequality',
        prompt: `(a) [3m] Let $a, b, c > 0$. Prove Nesbitt's inequality: $\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$, and state the equality condition.\n(b) [2m] Deduce that for all $a, b, c > 0$, $\\frac{a + b + c}{b + c} + \\frac{a + b + c}{c + a} + \\frac{a + b + c}{a + b} \\ge \\frac{9}{2}$.`,
        solution: `(a) Rewrite LHS $= \\frac{a^2}{ab + ac} + \\frac{b^2}{bc + ba} + \\frac{c^2}{ca + cb} \\ge \\frac{(a + b + c)^2}{2(ab + bc + ca)}$. Since $(a + b + c)^2 - 3(ab + bc + ca) = \\frac{1}{2}[(a-b)^2 + (b-c)^2 + (c-a)^2] \\ge 0$, we have $\\frac{(a+b+c)^2}{2(ab+bc+ca)} \\ge \\frac{3}{2}$. Equality holds iff $a = b = c$.\n(b) Adding $1$ to each of the three fractions in Nesbitt's inequality gives $\\frac{a+b+c}{b+c} + \\frac{a+b+c}{c+a} + \\frac{a+b+c}{a+b} = \\text{LHS} + 3 \\ge \\frac{3}{2} + 3 = \\frac{9}{2}$.`
      },
      {
        num: 2, marks: 6, topic: 'Weighted AM-GM & Optimising a Multivariable Expression',
        prompt: `(a) [3m] For $x, y, z > 0$ satisfying $x + y + z = 6$, find the exact maximum value of $x^2 y^3 z$ without using calculus, and determine the exact $(x, y, z)$ achieving it.\n(b) [3m] Prove that for all real numbers $a, b, c > 0$, $(a + b)(b + c)(c + a) \\ge 8abc$, and deduce that $(1 + a)(1 + b)(1 + c) \\ge 8$ whenever $abc = 1$.`,
        solution: `(a) Split $x + y + z = 6$ into $2$ copies of $\\frac{x}{2}$, $3$ copies of $\\frac{y}{3}$, and $1$ copy of $z$: by 6-variable AM-GM, $\\frac{\\frac{x}{2} + \\frac{x}{2} + \\frac{y}{3} + \\frac{y}{3} + \\frac{y}{3} + z}{6} \\ge \\left(\\frac{x^2}{4}\\cdot\\frac{y^3}{27}\\cdot z\\right)^{1/6}$. Since LHS $= 1$, $x^2 y^3 z \\le 4 \\cdot 27 = 108$. Equality iff $\\frac{x}{2} = \\frac{y}{3} = z = 1 \\implies (x, y, z) = (2, 3, 1)$.\n(b) By AM-GM, $a + b \\ge 2\\sqrt{ab}$, $b + c \\ge 2\\sqrt{bc}$, $c + a \\ge 2\\sqrt{ca}$. Multiplying yields $(a+b)(b+c)(c+a) \\ge 8abc$. For $abc = 1$, $1 + a \\ge 2\\sqrt{a}$ etc., so $(1+a)(1+b)(1+c) \\ge 8\\sqrt{abc} = 8$.`
      },
      {
        num: 3, marks: 6, topic: 'Creative Method of Differences (Telescoping Series)',
        prompt: `(a) [3m] Find a closed-form expression for $S_n = \\sum_{r=1}^n \\frac{r}{(r + 1)!}$, and state $\\lim_{n\\to\\infty} S_n$.\n(b) [3m] Prove that $\\arctan\\!\\left(\\frac{1}{2r^2}\\right) = \\arctan(2r + 1) - \\arctan(2r - 1)$ for all $r \\ge 1$, and hence evaluate $\\sum_{r=1}^\\infty \\arctan\\!\\left(\\frac{1}{2r^2}\\right)$ exactly.`,
        solution: `(a) $\\frac{r}{(r+1)!} = \\frac{(r+1) - 1}{(r+1)!} = \\frac{1}{r!} - \\frac{1}{(r+1)!}$. Telescoping: $S_n = \\frac{1}{1!} - \\frac{1}{(n+1)!} = 1 - \\frac{1}{(n+1)!} \\to 1$ as $n \\to \\infty$.\n(b) $\\tan(\\arctan(2r+1) - \\arctan(2r-1)) = \\frac{(2r+1) - (2r-1)}{1 + (2r+1)(2r-1)} = \\frac{2}{4r^2} = \\frac{1}{2r^2}$. Since both angles are in $(0, \\pi/2)$ with $2r+1 > 2r-1 > 0$, their difference lies in $(0, \\pi/2)$, proving the identity. Telescoping: $\\sum_{r=1}^n \\arctan\\!\\left(\\frac{1}{2r^2}\\right) = \\arctan(2n+1) - \\arctan(1) \\to \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$.`
      },
      {
        num: 4, marks: 6, topic: 'Reduction Formula & Wallis\' Product',
        prompt: `Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ for integers $n \\ge 0$.\n(a) [3m] Prove the reduction formula $I_n = \\frac{n - 1}{n} I_{n-2}$ for $n \\ge 2$, and deduce closed-form expressions for $I_{2k}$ and $I_{2k+1}$.\n(b) [3m] Prove that $\\lim_{k\\to\\infty} \\frac{I_{2k}}{I_{2k+1}} = 1$, and deduce Wallis' formula $\\frac{\\pi}{2} = \\lim_{k\\to\\infty} \\prod_{j=1}^k \\frac{(2j)^2}{(2j-1)(2j+1)}$.`,
        solution: `(a) Integrate by parts with $u = \\sin^{n-1} x, dv = \\sin x\\,dx$: $I_n = \\left[-\\sin^{n-1}x\\cos x\\right]_0^{\\pi/2} + (n-1)\\int_0^{\\pi/2} \\sin^{n-2}x(1 - \\sin^2 x)\\,dx = (n-1)(I_{n-2} - I_n) \\implies I_n = \\frac{n-1}{n}I_{n-2}$. With $I_0 = \\frac{\\pi}{2}$ and $I_1 = 1$: $I_{2k} = \\frac{(2k-1)!!}{(2k)!!}\\cdot\\frac{\\pi}{2}$ and $I_{2k+1} = \\frac{(2k)!!}{(2k+1)!!}$.\n(b) Since $0 \\le \\sin x \\le 1$ on $[0, \\pi/2]$, $I_{2k+1} \\le I_{2k} \\le I_{2k-1}$. Dividing by $I_{2k+1}$: $1 \\le \\frac{I_{2k}}{I_{2k+1}} \\le \\frac{I_{2k-1}}{I_{2k+1}} = \\frac{2k+1}{2k} \\to 1$. By Squeeze Theorem, $\\frac{I_{2k}}{I_{2k+1}} \\to 1$. Substituting the explicit products: $\\frac{\\pi}{2}\\cdot\\frac{(2k-1)!!(2k+1)!!}{((2k)!!)^2} \\to 1 \\implies \\frac{\\pi}{2} = \\lim_{k\\to\\infty} \\prod_{j=1}^k \\frac{(2j)^2}{(2j-1)(2j+1)}$.`
      },
      {
        num: 5, marks: 6, topic: 'Improper Integrals: Convergence Tests & Gamma Recurrence',
        prompt: `(a) [3m] Determine, with rigorous justification, whether the improper integral $\\int_0^\\infty \\frac{1}{\\sqrt{x}(1 + x)}\\,dx$ converges, and if so, evaluate it EXACTLY.\n(b) [3m] Define $\\Gamma(\\alpha) = \\int_0^\\infty x^{\\alpha - 1} e^{-x}\\,dx$ for $\\alpha > 0$. Prove that $\\Gamma(\\alpha + 1) = \\alpha\\Gamma(\\alpha)$, deduce $\\Gamma(n) = (n - 1)!$ for $n \\in \\mathbb{Z}^+$, and prove that $\\int_0^\\infty x^2 e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{4}$ given $\\Gamma(1/2) = \\sqrt{\\pi}$.`,
        solution: `(a) Split at $x = 1$: near $0$, integrand $\\sim x^{-1/2}$ ($p = 1/2 < 1$, converges); near $\\infty$, integrand $\\sim x^{-3/2}$ ($p = 3/2 > 1$, converges). Exact value via $u = \\sqrt{x}$ ($dx = 2u\\,du$): $\\int_0^\\infty \\frac{2u\\,du}{u(1 + u^2)} = 2\\left[\\arctan u\\right]_0^\\infty = 2\\cdot\\frac{\\pi}{2} = \\pi$.\n(b) Integration by parts ($u = x^\\alpha, dv = e^{-x}dx$): $\\Gamma(\\alpha + 1) = \\left[-x^\\alpha e^{-x}\\right]_0^\\infty + \\alpha\\int_0^\\infty x^{\\alpha - 1}e^{-x}\\,dx = 0 + \\alpha\\Gamma(\\alpha)$. Since $\\Gamma(1) = \\int_0^\\infty e^{-x}dx = 1$, induction gives $\\Gamma(n) = (n-1)!$. Let $t = x^2$ ($dx = \\frac{1}{2}t^{-1/2}dt$): $\\int_0^\\infty x^2 e^{-x^2}dx = \\frac{1}{2}\\int_0^\\infty t^{1/2}e^{-t}dt = \\frac{1}{2}\\Gamma(3/2) = \\frac{1}{2}\\cdot\\frac{1}{2}\\Gamma(1/2) = \\frac{\\sqrt{\\pi}}{4}$.`
      },
      {
        num: 6, marks: 5, topic: 'King\'s Property & Symmetry in Improper / Definite Integrals',
        prompt: `(a) [2m] Using the substitution $u = \\frac{1}{x}$, prove that $\\int_0^\\infty \\frac{\\ln x}{1 + x^2}\\,dx = 0$ (first verifying that the improper integral converges at both $0$ and $\\infty$).\n(b) [3m] Evaluate $J = \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$ and $K = \\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx$ exactly.`,
        solution: `(a) Near $0$, $|\\frac{\\ln x}{1+x^2}| \\le |\\ln x|$ which is integrable on $(0, 1]$; near $\\infty$, $\\frac{\\ln x}{1+x^2} < x^{-3/2}$ for large $x$, so it converges at both ends. Letting $x = 1/u$ ($dx = -du/u^2$): $I = \\int_\\infty^0 \\frac{-\\ln u}{1 + 1/u^2}\\left(-\\frac{du}{u^2}\\right) = -\\int_0^\\infty \\frac{\\ln u}{u^2 + 1}\\,du = -I \\implies I = 0$.\n(b) For $J$: let $u = \\frac{\\pi}{2} - x$, then $J = \\int_0^{\\pi/2} \\frac{\\cos^3 u}{\\cos^3 u + \\sin^3 u}\\,du$. Adding gives $2J = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies J = \\frac{\\pi}{4}$. For $K$: let $u = \\pi - x$, then $K = \\int_0^\\pi \\frac{(\\pi - u)\\sin u}{1 + \\cos^2 u}\\,du = \\pi\\int_0^\\pi \\frac{\\sin u}{1 + \\cos^2 u}\\,du - K$. Thus $2K = \\pi\\left[-\\arctan(\\cos u)\\right]_0^\\pi = \\pi\\left(\\frac{\\pi}{4} - (-\\frac{\\pi}{4})\\right) = \\frac{\\pi^2}{2} \\implies K = \\frac{\\pi^2}{4}$.`
      },
      {
        num: 7, marks: 5, topic: 'Reciprocal Sum Inequalities & Constrained Minimisation',
        prompt: `Let $a, b, c$ be positive real numbers.\n(a) [3m] Prove that $(a + b + c)\\!\\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right) \\ge 9$, stating the exact equality condition.\n(b) [2m] Find the exact minimum value of $\\frac{1}{x} + \\frac{4}{y} + \\frac{9}{z}$ for positive reals $x, y, z$ satisfying $x + y + z = 12$, and find the exact $(x, y, z)$ achieving this minimum.`,
        solution: `(a) By AM-GM (or Cauchy-Schwarz): $(a + b + c)\\!\\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right) \\ge 3(abc)^{1/3}\\cdot 3(abc)^{-1/3} = 9$, with equality iff $a = b = c$.\n(b) By Cauchy-Schwarz: $(x + y + z)\\!\\left(\\frac{1}{x} + \\frac{4}{y} + \\frac{9}{z}\\right) \\ge (1 + 2 + 3)^2 = 36$, so $\\frac{1}{x} + \\frac{4}{y} + \\frac{9}{z} \\ge \\frac{36}{12} = 3$. Equality holds iff $x : y : z = 1 : 2 : 3$, giving $(x, y, z) = (2, 4, 6)$.`
      },
      {
        num: 8, marks: 5, topic: 'Telescoping Product & Upper Bound on $\\sum k^{-2}$',
        prompt: `(a) [3m] Simplify the finite product $P_n = \\prod_{k=2}^n \\left(1 - \\frac{1}{k^2}\\right)$ into a closed-form expression in $n$, and find $\\lim_{n\\to\\infty} P_n$.\n(b) [2m] Prove that $\\sum_{k=1}^n \\frac{1}{k^2} < 2 - \\frac{1}{n}$ for every integer $n \\ge 2$.`,
        solution: `(a) $1 - \\frac{1}{k^2} = \\frac{(k - 1)(k + 1)}{k^2}$. Multiplying from $k = 2$ to $n$ telescopes to $P_n = \\frac{1}{2}\\cdot\\frac{n + 1}{n} = \\frac{n + 1}{2n} \\to \\frac{1}{2}$ as $n \\to \\infty$.\n(b) For $k \\ge 2$, $\\frac{1}{k^2} < \\frac{1}{k(k - 1)} = \\frac{1}{k - 1} - \\frac{1}{k}$. Summing from $k = 2$ to $n$ gives $\\sum_{k=2}^n \\frac{1}{k^2} < 1 - \\frac{1}{n}$, hence $\\sum_{k=1}^n \\frac{1}{k^2} < 2 - \\frac{1}{n}$.`
      },
      {
        num: 9, marks: 6, topic: 'Reduction Formula for $\\int_0^1 x^n e^{-x}\\,dx$ & Series for $e$',
        prompt: `For integers $n \\ge 0$, define $J_n = \\int_0^1 x^n e^{-x}\\,dx$.\n(a) [3m] Prove that $J_n = n J_{n-1} - e^{-1}$ for all $n \\ge 1$, and deduce by induction that $J_n = n!\\left(1 - e^{-1}\\sum_{k=0}^n \\frac{1}{k!}\\right)$.\n(b) [3m] Prove that $0 < J_n < \\frac{1}{n + 1}$ for all $n \\ge 0$, and deduce that $e = \\sum_{k=0}^\\infty \\frac{1}{k!}$.`,
        solution: `(a) Integrating by parts ($u = x^n, dv = e^{-x}dx$): $J_n = \\left[-x^n e^{-x}\\right]_0^1 + n\\int_0^1 x^{n-1}e^{-x}\\,dx = n J_{n-1} - e^{-1}$. Base $n = 0$: $J_0 = 1 - e^{-1}$. Inductive step: $J_n = n(n-1)!\\left(1 - e^{-1}\\sum_{k=0}^{n-1}\\frac{1}{k!}\\right) - e^{-1} = n!\\left(1 - e^{-1}\\sum_{k=0}^n \\frac{1}{k!}\\right)$.\n(b) On $(0, 1)$, $0 < e^{-x} < 1$, so $0 < J_n < \\int_0^1 x^n\\,dx = \\frac{1}{n + 1}$. Dividing by $n!$ gives $0 < 1 - e^{-1}\\sum_{k=0}^n \\frac{1}{k!} < \\frac{1}{(n + 1)!} \\to 0$ as $n \\to \\infty$, hence $\\sum_{k=0}^\\infty \\frac{1}{k!} = e$.`
      }
    ]
  },

  'h3-9820-ineq-calc-b': {
    moduleId: 'h3-9820-ineq-calc-b',
    baseModuleId: 'h3-9820-ineq-calc',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-3 Exam B',
    title: 'Inequalities, Method of Differences, Reduction & Improper Integrals — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Jensen\'s Inequality & Convexity',
        prompt: `A twice-differentiable function $f$ with $f''(x) > 0$ on $(a, b)$ is strictly convex, so Jensen's inequality states $f\\!\\left(\\frac{x_1 + \\dots + x_n}{n}\\right) \\le \\frac{f(x_1) + \\dots + f(x_n)}{n}$.\n(a) [3m] Prove the $n$-variable AM-GM inequality $\\frac{x_1 + \\dots + x_n}{n} \\ge (x_1 \\cdots x_n)^{1/n}$ for $x_1, \\dots, x_n > 0$ using a suitable convex function.\n(b) [2m] In any triangle $ABC$ ($A + B + C = \\pi$), prove that $\\sin A + \\sin B + \\sin C \\le \\frac{3\\sqrt{3}}{2}$, stating when equality holds.`,
        solution: `(a) $f(x) = -\\ln x$ has $f''(x) = \\frac{1}{x^2} > 0$, so $f$ is strictly convex. By Jensen: $-\\ln\\!\\left(\\frac{\\sum x_i}{n}\\right) \\le \\frac{1}{n}\\sum (-\\ln x_i) = -\\ln\\!\\left(\\prod x_i\\right)^{1/n}$. Negating and exponentiating yields $\\frac{\\sum x_i}{n} \\ge (\\prod x_i)^{1/n}$.\n(b) $(\\sin x)'' = -\\sin x < 0$ on $(0, \\pi)$, so $\\sin x$ is strictly concave. By Jensen: $\\frac{\\sin A + \\sin B + \\sin C}{3} \\le \\sin\\!\\left(\\frac{A + B + C}{3}\\right) = \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$, hence $\\sin A + \\sin B + \\sin C \\le \\frac{3\\sqrt{3}}{2}$, with equality iff $A = B = C = \\frac{\\pi}{3}$ (equilateral triangle).`
      },
      {
        num: 2, marks: 6, topic: 'Rearrangement Inequality & Chebyshev\'s Sum Inequality',
        prompt: `(a) [3m] State the Rearrangement Inequality for two sorted sequences $a_1 \\le a_2 \\le \\dots \\le a_n$ and $b_1 \\le b_2 \\le \\dots \\le b_n$, and hence prove that for any positive reals $a, b, c$, $\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a} \\ge a + b + c$.\n(b) [3m] Deduce Chebyshev's Sum Inequality: if $a_1 \\le \\dots \\le a_n$ and $b_1 \\le \\dots \\le b_n$, then $n\\sum_{i=1}^n a_i b_i \\ge \\left(\\sum_{i=1}^n a_i\\right)\\left(\\sum_{i=1}^n b_i\\right)$.`,
        solution: `(a) Rearrangement: $\\sum a_i b_{n+1-i} \\le \\sum a_i b_{\\sigma(i)} \\le \\sum a_i b_i$ for any permutation $\\sigma$. For $a, b, c > 0$, sort $(a, b, c)$ in non-decreasing order as $x_1 \\le x_2 \\le x_3$. Then $x_1^2 \\le x_2^2 \\le x_3^2$ and $\\frac{1}{x_1} \\ge \\frac{1}{x_2} \\ge \\frac{1}{x_3}$ are oppositely sorted. By Rearrangement, the opposite-order pairing $x_1^2\\cdot\\frac{1}{x_1} + x_2^2\\cdot\\frac{1}{x_2} + x_3^2\\cdot\\frac{1}{x_3} = x_1 + x_2 + x_3 = a + b + c$ is the MINIMUM over all permutations of $\\{1/x_i\\}$; since $\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a}$ is one such permutation pairing, $\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a} \\ge a + b + c$.\n(b) Apply Rearrangement to all $n$ cyclic shifts of $(b_1, \\dots, b_n)$: $\\sum_{i=1}^n a_i b_i \\ge \\sum_{i=1}^n a_i b_{i+k}$ (indices mod $n$) for each $k = 0, 1, \\dots, n - 1$. Summing all $n$ inequalities gives $n\\sum_{i=1}^n a_i b_i \\ge \\sum_{i=1}^n a_i \\sum_{j=1}^n b_j$.`
      },
      {
        num: 3, marks: 6, topic: 'Method of Differences with Square Roots & Bounding $\\sum k^{-1/2}$',
        prompt: `(a) [3m] Prove that for every integer $k \\ge 1$, $2(\\sqrt{k + 1} - \\sqrt{k}) < \\frac{1}{\\sqrt{k}} < 2(\\sqrt{k} - \\sqrt{k - 1})$.\n(b) [3m] Hence prove that the integer part $\\left\\lfloor \\sum_{k=1}^{10000} \\frac{1}{\\sqrt{k}} \\right\\rfloor$ is equal to $198$.`,
        solution: `(a) $\\frac{1}{\\sqrt{k+1} + \\sqrt{k}} < \\frac{1}{2\\sqrt{k}} < \\frac{1}{\\sqrt{k} + \\sqrt{k-1}}$. Multiplying by $2$ and rationalising denominators yields $2(\\sqrt{k+1} - \\sqrt{k}) < \\frac{1}{\\sqrt{k}} < 2(\\sqrt{k} - \\sqrt{k-1})$.\n(b) Telescoping $k = 1..10000$: lower bound $2(\\sqrt{10001} - 1) > 198$; upper bound $2(\\sqrt{10000} - 0) = 200$. Tightening upper bound by separating $k = 1$: $S = 1 + \\sum_{k=2}^{10000} \\frac{1}{\\sqrt{k}} < 1 + 2(\\sqrt{10000} - \\sqrt{1}) = 1 + 198 = 199$. Thus $198 < S < 199$, so $\\lfloor S \\rfloor = 198$ exactly!`
      },
      {
        num: 4, marks: 6, topic: 'Reduction Formula for $\\int_0^1 x^m (\\ln x)^n\\,dx$',
        prompt: `For integers $m \\ge 0$ and $n \\ge 0$, define the improper integral $I_{m, n} = \\int_0^1 x^m (\\ln x)^n\\,dx$.\n(a) [3m] Prove the reduction formula $I_{m, n} = -\\frac{n}{m + 1} I_{m, n-1}$ for $n \\ge 1$ (you may assume $\\lim_{x\\to 0^+} x^{m+1}(\\ln x)^n = 0$), and deduce the closed-form formula $I_{m, n} = \\frac{(-1)^n n!}{(m + 1)^{n+1}}$.\n(b) [3m] By expanding $x^{-x} = e^{-x\\ln x} = \\sum_{n=0}^\\infty \\frac{(-1)^n x^n (\\ln x)^n}{n!}$ and integrating term-by-term on $(0, 1)$, derive the Sophomore's Dream identity: $\\int_0^1 x^{-x}\\,dx = \\sum_{k=1}^\\infty \\frac{1}{k^k}$.`,
        solution: `(a) Set $u = (\\ln x)^n$, $dv = x^m\\,dx \\implies v = \\frac{x^{m+1}}{m+1}$. $I_{m, n} = \\left[\\frac{x^{m+1}(\\ln x)^n}{m+1}\\right]_0^1 - \\frac{n}{m+1}\\int_0^1 x^m(\\ln x)^{n-1}\\,dx = 0 - \\frac{n}{m+1}I_{m, n-1}$. Base case: $I_{m, 0} = \\int_0^1 x^m\\,dx = \\frac{1}{m+1}$. Inducting $n$ times gives $I_{m, n} = \\frac{(-1)^n n!}{(m+1)^{n+1}}$.\n(b) $\\int_0^1 x^{-x}\\,dx = \\sum_{n=0}^\\infty \\frac{(-1)^n}{n!} I_{n, n} = \\sum_{n=0}^\\infty \\frac{(-1)^n}{n!}\\cdot\\frac{(-1)^n n!}{(n+1)^{n+1}} = \\sum_{n=0}^\\infty \\frac{1}{(n+1)^{n+1}} = \\sum_{k=1}^\\infty \\frac{1}{k^k}$.`
      },
      {
        num: 5, marks: 6, topic: 'Improper Integral Convergence Parameter & Comparison',
        prompt: `(a) [3m] Find ALL real values of $p$ for which the improper integral $\\int_0^\\infty \\frac{x^p}{1 + x^3}\\,dx$ converges, justifying your conditions at BOTH $x \\to 0^+$ and $x \\to \\infty$.\n(b) [3m] Prove that the improper integral $\\int_1^\\infty \\frac{\\sin x}{x^2}\\,dx$ converges, and prove that $\\left|\\int_1^\\infty \\frac{\\sin x}{x^2}\\,dx\\right| < 1$.`,
        solution: `(a) Split at $x = 1$: on $(0, 1]$, $\\frac{x^p}{1+x^3} \\sim x^p$, which converges iff $p > -1$. On $[1, \\infty)$, $\\frac{x^p}{1+x^3} \\sim x^{p-3}$, which converges iff $3 - p > 1 \\iff p < 2$. Combining both: converges iff $-1 < p < 2$.\n(b) For all $x \\ge 1$, $\\left|\\frac{\\sin x}{x^2}\\right| \\le \\frac{1}{x^2}$. Since $\\int_1^\\infty \\frac{1}{x^2}\\,dx = 1$ converges, $\\int_1^\\infty \\frac{\\sin x}{x^2}\\,dx$ converges absolutely by the Comparison Test. Furthermore, since $|\\sin x| < 1$ almost everywhere on $[1, \\infty)$, $\\left|\\int_1^\\infty \\frac{\\sin x}{x^2}\\,dx\\right| \\le \\int_1^\\infty \\frac{|\\sin x|}{x^2}\\,dx < \\int_1^\\infty \\frac{1}{x^2}\\,dx = 1$.`
      },
      {
        num: 6, marks: 5, topic: 'Reduction Formula for $\\int_0^{\\pi/4} \\tan^n x\\,dx$ & Alternating Harmonic Series',
        prompt: `Let $T_n = \\int_0^{\\pi/4} \\tan^n x\\,dx$ for integers $n \\ge 0$.\n(a) [2m] Prove that $T_n + T_{n-2} = \\frac{1}{n - 1}$ for all $n \\ge 2$.\n(b) [3m] Prove that $0 \\le T_n \\le \\frac{1}{n + 1}$ (so $T_n \\to 0$), and hence deduce BOTH the Leibniz series $\\frac{\\pi}{4} = \\sum_{k=0}^\\infty \\frac{(-1)^k}{2k+1}$ AND the Mercator series $\\ln 2 = \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{k}$.`,
        solution: `(a) $T_n + T_{n-2} = \\int_0^{\\pi/4} \\tan^{n-2}x(\\tan^2 x + 1)\\,dx = \\int_0^{\\pi/4} \\tan^{n-2}x\\sec^2 x\\,dx = \\left[\\frac{\\tan^{n-1}x}{n-1}\\right]_0^{\\pi/4} = \\frac{1}{n-1}$.\n(b) On $[0, \\pi/4]$, $0 \\le \\tan x \\le 1 \\implies \\tan^n x \\le \\tan^n x\\sec^2 x$, so $0 \\le T_n \\le \\int_0^{\\pi/4}\\tan^n x\\sec^2 x\\,dx = \\frac{1}{n+1} \\to 0$. For even $n$: $T_0 = \\frac{\\pi}{4} = (T_0 + T_2) - (T_2 + T_4) + \\dots + (-1)^{m-1}(T_{2m-2}+T_{2m}) + (-1)^m T_{2m} = \\sum_{k=0}^{m-1} \\frac{(-1)^k}{2k+1} + (-1)^m T_{2m} \\to \\sum_{k=0}^\\infty \\frac{(-1)^k}{2k+1}$. For odd $n$: $T_1 = \\int_0^{\\pi/4}\\tan x\\,dx = \\frac{1}{2}\\ln 2 = (T_1+T_3) - (T_3+T_5) + \\dots = \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{2k}$, multiplying by $2$ gives $\\ln 2 = \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{k}$.`
      },
      {
        num: 7, marks: 5, topic: 'Symmetric Polynomial Inequalities & Cubic AM-GM',
        prompt: `Let $a, b, c$ be real numbers.\n(a) [3m] Prove that $a^2 + b^2 + c^2 \\ge ab + bc + ca$, and deduce that $a^3 + b^3 + c^3 \\ge 3abc$ whenever $a, b, c \\ge 0$.\n(b) [2m] Given $a, b, c > 0$ with $a + b + c = 3$, find the exact maximum value of $ab + bc + ca$ and the exact minimum value of $a^2 + b^2 + c^2$.`,
        solution: `(a) $a^2 + b^2 + c^2 - (ab + bc + ca) = \\frac{1}{2}[(a - b)^2 + (b - c)^2 + (c - a)^2] \\ge 0$. For $a, b, c \\ge 0$: $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) \\ge 0$.\n(b) $9 = (a + b + c)^2 = (a^2 + b^2 + c^2) + 2(ab + bc + ca) \\ge 3(ab + bc + ca) \\implies ab + bc + ca \\le 3$. Hence $a^2 + b^2 + c^2 = 9 - 2(ab + bc + ca) \\ge 3$. Both bounds are attained at $a = b = c = 1$.`
      },
      {
        num: 8, marks: 5, topic: 'Improper Integrals with Endpoint Singularities',
        prompt: `(a) [3m] Justify the convergence of the improper integral $\\int_0^1 \\frac{1}{\\sqrt{x(1 - x)}}\\,dx$ at BOTH endpoints and evaluate it exactly.\n(b) [2m] Prove that for every $a > 0$, $\\int_0^\\infty \\frac{dx}{(x^2 + a^2)^2} = \\frac{\\pi}{4a^3}$.`,
        solution: `(a) Near $0$, integrand $\\sim x^{-1/2}$ ($p = 1/2 < 1$, converges); near $1$, integrand $\\sim (1 - x)^{-1/2}$ ($p = 1/2 < 1$, converges). Substituting $x = \\sin^2\\theta$ ($dx = 2\\sin\\theta\\cos\\theta\\,d\\theta$, $\\theta \\in [0, \\pi/2]$) gives $\\int_0^{\\pi/2} 2\\,d\\theta = \\pi$.\n(b) Substituting $x = a\\tan\\theta$ ($dx = a\\sec^2\\theta\\,d\\theta$, $\\theta \\in [0, \\pi/2)$) gives $\\int_0^{\\pi/2} \\frac{a\\sec^2\\theta}{a^4\\sec^4\\theta}\\,d\\theta = \\frac{1}{a^3}\\int_0^{\\pi/2} \\cos^2\\theta\\,d\\theta = \\frac{\\pi}{4a^3}$.`
      },
      {
        num: 9, marks: 6, topic: 'Telescoping Rational Series with Cubic Denominators',
        prompt: `(a) [3m] Express $\\frac{1}{r(r + 1)(r + 2)}$ in the form $f(r) - f(r + 1)$ for a suitable rational function $f(r)$, and hence find a closed-form expression for $S_n = \\sum_{r=1}^n \\frac{1}{r(r + 1)(r + 2)}$.\n(b) [3m] Deduce $\\sum_{r=1}^\\infty \\frac{1}{r(r + 1)(r + 2)}$, and hence evaluate $\\sum_{r=1}^\\infty \\frac{2r + 1}{r(r + 1)(r + 2)}$ exactly.`,
        solution: `(a) With $f(r) = \\frac{1}{2r(r + 1)}$, $f(r) - f(r + 1) = \\frac{(r + 2) - r}{2r(r + 1)(r + 2)} = \\frac{1}{r(r + 1)(r + 2)}$. Telescoping: $S_n = f(1) - f(n + 1) = \\frac{1}{4} - \\frac{1}{2(n + 1)(n + 2)}$.\n(b) As $n \\to \\infty$, $S_n \\to \\frac{1}{4}$. Splitting $\\frac{2r + 1}{r(r + 1)(r + 2)} = \\frac{2}{(r + 1)(r + 2)} + \\frac{1}{r(r + 1)(r + 2)}$: the first sum telescopes as $2\\sum_{r=1}^\\infty\\left(\\frac{1}{r+1} - \\frac{1}{r+2}\\right) = 2\\cdot\\frac{1}{2} = 1$, so the total sum is $1 + \\frac{1}{4} = \\frac{5}{4}$.`
      }
    ]
  },

  // =========================================================================
  // 12. h3-9820-comb-invest — Bijection Principle, Inclusion-Exclusion & Mathematical Texts
  // =========================================================================
  'h3-9820-comb-invest-a': {
    moduleId: 'h3-9820-comb-invest-a',
    baseModuleId: 'h3-9820-comb-invest',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-4 Exam A',
    title: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts — Mastery Paper A',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Bijection Principle & Stars-and-Bars with Gaps',
        prompt: `(a) [3m] Find the number of $k$-element subsets of $\\{1, 2, \\dots, n\\}$ that contain NO two consecutive integers, justifying your formula.\n(b) [2m] Deduce the number of $k$-element subsets of a CIRCULAR arrangement of $n$ points $\\{1, 2, \\dots, n\\}$ (where $1$ and $n$ are adjacent) with no two adjacent points chosen ($2k \\le n$).`,
        solution: `(a) Map any valid subset $1 \\le a_1 < a_2 < \\dots < a_k \\le n$ (with $a_{i+1} - a_i \\ge 2$) to $b_i = a_i - (i - 1)$. Then $1 \\le b_1 < b_2 < \\dots < b_k \\le n - k + 1$ is an arbitrary $k$-subset of $\\{1, \\dots, n - k + 1\\}$. Inverse map $a_i = b_i + i - 1$ proves bijection! Count $= \\binom{n - k + 1}{k}$.\n(b) Case 1: $n$ is NOT chosen $\\implies$ valid $k$-subset of linear $\\{1, \\dots, n-1\\}$: $\\binom{n - k}{k}$. Case 2: $n$ IS chosen $\\implies$ neither $1$ nor $n-1$ can be chosen, leaving a valid $(k-1)$-subset of $\\{2, \\dots, n-2\\}$ (size $n-3$): $\\binom{n - k - 1}{k - 1}$. Total $= \\binom{n-k}{k} + \\binom{n-k-1}{k-1} = \\frac{n}{n-k}\\binom{n-k}{k}$.`
      },
      {
        num: 2, marks: 5, topic: 'Inclusion-Exclusion Principle & Derangements',
        prompt: `(a) [3m] Derive the exact formula for the number of derangements $D_n$ of $\\{1, 2, \\dots, n\\}$ (permutations with no fixed points), and compute $\\lim_{n\\to\\infty} \\frac{D_n}{n!}$.\n(b) [2m] In a gift exchange among $6$ people, find the exact number of permutations in which AT LEAST $2$ people receive their own gift.`,
        solution: `(a) Let $A_i$ be the set of permutations fixing $i$. For any $k$ indices, $|\\bigcap_{j=1}^k A_{i_j}| = (n - k)!$. By PIE: $D_n = n! - \\sum_{k=1}^n (-1)^{k-1}\\binom{n}{k}(n-k)! = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$. As $n \\to \\infty$, $\\frac{D_n}{n!} \\to e^{-1}$.\n(b) Total $= 6! = 720$. Exactly $0$ fixed points: $D_6 = 720(1 - 1 + \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24} - \\frac{1}{120} + \\frac{1}{720}) = 265$. Exactly $1$ fixed point: $\\binom{6}{1}D_5 = 6 \\times 44 = 264$. Thus at least $2$ fixed points $= 720 - 265 - 264 = 191$.`
      },
      {
        num: 3, marks: 6, topic: 'Catalan Bijection & Reflection Principle',
        prompt: `A lattice path from $(0, 0)$ to $(n, n)$ uses $n$ East steps $(1, 0)$ and $n$ North steps $(0, 1)$. A path is called "valid" if it never rises strictly above the diagonal $y = x$.\n(a) [4m] Prove that the number of invalid paths from $(0, 0)$ to $(n, n)$ equals the total number of lattice paths from $(0, 0)$ to $(n - 1, n + 1)$, and hence deduce $C_n = \\frac{1}{n + 1}\\binom{2n}{n}$.\n(b) [2m] Give a direct bijection between valid paths to $(n, n)$ and balanced strings of $n$ pairs of parentheses \`()\`, and compute $C_4$.`,
        solution: `(a) Any invalid path hits $y = x + 1$ for the first time at some point $P$. Swap E and N steps AFTER $P$: the remaining $(n - x_P)$ E-steps and $(n - y_P)$ N-steps become $(n - y_P)$ E-steps and $(n - x_P)$ N-steps. New endpoint: $(x_P + n - y_P, y_P + n - x_P) = (n - 1, n + 1)$ since $y_P - x_P = 1$. Every path to $(n-1, n+1)$ must cross $y = x + 1$, so reflecting after its first hit inverts the map! Hence invalid count $= \\binom{2n}{n-1}$, and $C_n = \\binom{2n}{n} - \\binom{2n}{n-1} = \\frac{1}{n+1}\\binom{2n}{n}$.\n(b) Map each E-step to \`(\` and each N-step to \`)\`. Staying on or below $y = x$ means at every prefix, $\\#(\\text{E}) \\ge \\#(\\text{N})$, i.e. $\\#\\text{'('} \\ge \\#\\text{')'}$, which is the exact definition of a balanced parenthesis string. $C_4 = \\frac{1}{5}\\binom{8}{4} = 14$.`
      },
      {
        num: 4, marks: 6, topic: 'Inclusion-Exclusion on Bounded Integer Compositions',
        prompt: `Find the exact number of integer solutions to $x_1 + x_2 + x_3 + x_4 = 20$ subject to:\n(a) [3m] $x_i \\ge 1$ for all $i = 1, 2, 3, 4$, and $x_1 \\le 6$.\n(b) [3m] $0 \\le x_i \\le 6$ for ALL $i = 1, 2, 3, 4$.`,
        solution: `(a) Let $y_i = x_i - 1 \\ge 0$, so $y_1 + y_2 + y_3 + y_4 = 16$ with $y_1 \\le 5$. Total without upper bound: $\\binom{16 + 3}{3} = \\binom{19}{3} = 969$. Violating $y_1 \\ge 6$: set $z_1 = y_1 - 6 \\ge 0$, $z_1 + y_2 + y_3 + y_4 = 10 \\implies \\binom{13}{3} = 286$. Valid count $= 969 - 286 = 683$.\n(b) Let $A_i$ be solutions to $x_1 + x_2 + x_3 + x_4 = 20$ ($x_j \\ge 0$) with $x_i \\ge 7$. Total $= \\binom{23}{3} = 1771$. $|A_i| = \\binom{16}{3} = 560$. $|A_i \\cap A_j| = \\binom{9}{3} = 84$. $|A_i \\cap A_j \\cap A_k| = 0$ (since $21 > 20$). By PIE: $1771 - 4(560) + 6(84) = 1771 - 2240 + 504 = 35$. (Cross-check via symmetry $u_i = 6 - x_i \\ge 0$: $u_1 + u_2 + u_3 + u_4 = 4 \\implies \\binom{7}{3} = 35$!)`
      },
      {
        num: 5, marks: 6, topic: 'Double Counting & Combinatorial Proofs of Identities',
        prompt: `Give purely combinatorial proofs of the following two identities (algebraic or inductive proofs receive 0 credit):\n(a) [3m] $\\sum_{k=1}^n k\\binom{n}{k} = n 2^{n-1}$ and $\\sum_{k=1}^n k^2\\binom{n}{k} = n(n+1)2^{n-2}$.\n(b) [3m] Vandermonde's Identity: $\\sum_{k=0}^r \\binom{m}{k}\\binom{n}{r - k} = \\binom{m + n}{r}$, and deduce $\\sum_{k=0}^n \\binom{n}{k}^2 = \\binom{2n}{n}$.`,
        solution: `(a) Count pairs $(C, p)$ where $C \\subseteq \\{1, \\dots, n\\}$ is a committee and $p \\in C$ is its president. Way 1: pick size $k$, choose $C$ in $\\binom{n}{k}$ ways, pick $p$ in $k$ ways $\\implies \\sum k\\binom{n}{k}$. Way 2: pick $p$ first ($n$ ways), then each of the other $n - 1$ people is either in or out of $C$ ($2^{n-1}$ ways) $\\implies n 2^{n-1}$. For $k^2$: count $(C, p, s)$ with president $p \\in C$ and secretary $s \\in C$ (allowing $p = s$). Way 1: $\\sum k^2\\binom{n}{k}$. Way 2: if $p = s$, $n\\cdot 2^{n-1}$ ways; if $p \\neq s$, $n(n-1)\\cdot 2^{n-2}$ ways. Sum $= (2n + n^2 - n)2^{n-2} = n(n+1)2^{n-2}$.\n(b) Choose a team of $r$ from $m$ men and $n$ women: RHS $= \\binom{m+n}{r}$. Partition by number $k$ of men chosen: $\\binom{m}{k}\\binom{n}{r-k}$, summing $k = 0..r$ gives LHS. Setting $m = n = r$ and using $\\binom{n}{n-k} = \\binom{n}{k}$ gives $\\sum_{k=0}^n \\binom{n}{k}^2 = \\binom{2n}{n}$.`
      },
      {
        num: 6, marks: 6, topic: 'Mathematical Text Analysis — Unseen Definition (Sperner Families)',
        prompt: `Read the following mathematical definition carefully:\n"A collection $\\mathcal{F}$ of subsets of $S = \\{1, 2, \\dots, n\\}$ is called an **antichain** (or Sperner family) if NO set in $\\mathcal{F}$ is a subset of another distinct set in $\\mathcal{F}$ (i.e. $A, B \\in \\mathcal{F}, A \\neq B \\implies A \\not\\subseteq B$)."\n(a) [2m] Explain why the collection $\\mathcal{F}_k$ of ALL $k$-element subsets of $S$ is an antichain, and state the size of the largest such $\\mathcal{F}_k$.\n(b) [4m] **LYM Inequality**: A maximal chain in $S$ is a sequence $\\emptyset = C_0 \\subset C_1 \\subset \\dots \\subset C_n = S$ with $|C_i| = i$. How many maximal chains exist in $S$? For a fixed set $A \\in \\mathcal{F}$ of size $|A| = k$, how many maximal chains pass through $A$? Since an antichain $\\mathcal{F}$ can intersect any maximal chain in AT MOST ONE set, deduce the LYM inequality $\\sum_{A \\in \\mathcal{F}} \\frac{1}{\\binom{n}{|A|}} \\le 1$, and hence prove Sperner's Theorem: $|\\mathcal{F}| \\le \\binom{n}{\\lfloor n/2 \\rfloor}$!`,
        solution: `(a) Two distinct sets of the same size $k$ cannot have one contained in the other. Largest size is $\\binom{n}{\\lfloor n/2 \\rfloor}$ (middle binomial coefficient).\n(b) A maximal chain adds elements of $S$ one at a time, corresponding bijectively to permutations of $S$, so there are $n!$ maximal chains. A maximal chain passes through $A$ ($|A| = k$) iff its first $k$ elements are a permutation of $A$ ($k!$ ways) and its last $n - k$ elements are a permutation of $S \\setminus A$ ($(n-k)!$ ways), giving $k!(n-k)!$ chains. Since no chain contains two distinct sets of $\\mathcal{F}$, these sets of chains are pairwise disjoint subsets of the $n!$ total chains! Thus $\\sum_{A \\in \\mathcal{F}} |A|!(n - |A|)! \\le n!$. Dividing by $n!$ gives $\\sum_{A \\in \\mathcal{F}} \\frac{1}{\\binom{n}{|A|}} \\le 1$. Since $\\binom{n}{|A|} \\le \\binom{n}{\\lfloor n/2 \\rfloor}$ for every $A$, $\\frac{|\\mathcal{F}|}{\\binom{n}{\\lfloor n/2 \\rfloor}} \\le \\sum_{A \\in \\mathcal{F}} \\frac{1}{\\binom{n}{|A|}} \\le 1 \\implies |\\mathcal{F}| \\le \\binom{n}{\\lfloor n/2 \\rfloor}$.`
      },
      {
        num: 7, marks: 5, topic: 'Combinatorial Proof of the Hockey-Stick Identity',
        prompt: `(a) [3m] Give a purely combinatorial proof of $\\sum_{j=r}^n \\binom{j}{r} = \\binom{n + 1}{r + 1}$ for integers $0 \\le r \\le n$.\n(b) [2m] Deduce a closed-form formula for $\\sum_{k=1}^n k(k + 1)$ and verify it directly for $n = 4$.`,
        solution: `(a) Count $(r + 1)$-element subsets of $\\{1, 2, \\dots, n + 1\\}$: total is $\\binom{n + 1}{r + 1}$. Partition these subsets by their largest element $j + 1 \\in \\{r + 1, \\dots, n + 1\\}$: once $j + 1$ is chosen, the remaining $r$ elements are chosen from $\\{1, \\dots, j\\}$ in $\\binom{j}{r}$ ways. Summing over $j = r, \\dots, n$ yields the identity.\n(b) Since $k(k + 1) = 2\\binom{k + 1}{2}$, $\\sum_{k=1}^n k(k + 1) = 2\\sum_{j=2}^{n+1} \\binom{j}{2} = 2\\binom{n + 2}{3} = \\frac{n(n + 1)(n + 2)}{3}$. For $n = 4$: $2 + 6 + 12 + 20 = 40 = \\frac{4 \\cdot 5 \\cdot 6}{3}$.`
      },
      {
        num: 8, marks: 5, topic: 'Constrained Shelf Arrangements & Complementary Counting',
        prompt: `Seven distinct books — $3$ mathematics volumes ($M_1, M_2, M_3$) and $4$ physics volumes ($P_1, P_2, P_3, P_4$) — are arranged in a row on a shelf.\n(a) [2m] Find the number of arrangements in which NO two mathematics volumes are adjacent.\n(b) [3m] Find the number of arrangements in which NO two mathematics volumes are adjacent AND $P_1, P_2$ are NOT adjacent.`,
        solution: `(a) Arrange the $4$ physics books in $4! = 24$ ways, creating $5$ gaps. Place the $3$ mathematics books in $3$ distinct gaps in $P(5, 3) = 60$ ways. Total $= 24 \\times 60 = 1440$.\n(b) Subtract from $1440$ those valid arrangements where $P_1, P_2$ ARE adjacent: treat $(P_1, P_2)$ as a single block ($2!$ internal orders), arrange the $3$ physics blocks in $3!$ ways ($2! \\cdot 3! = 12$), and place the $3$ mathematics books in $3$ of the $4$ remaining gaps in $P(4, 3) = 24$ ways, giving $12 \\times 24 = 288$. Valid count $= 1440 - 288 = 1152$.`
      },
      {
        num: 9, marks: 6, topic: 'Integer Compositions, Subsets & Odd-Part Fibonacci Bijection',
        prompt: `A **composition** of a positive integer $n$ is an ordered tuple of positive integers summing to $n$ (e.g. $3$ has $4$ compositions: $(3), (2, 1), (1, 2), (1, 1, 1)$).\n(a) [3m] Construct an explicit bijection between all compositions of $n$ and the subsets of $\\{1, 2, \\dots, n - 1\\}$, and deduce that $n$ has exactly $2^{n-1}$ compositions.\n(b) [3m] Prove that the number of compositions of $n$ using ONLY odd parts equals the Fibonacci number $F_n$ (where $F_1 = 1, F_2 = 1, F_{k+2} = F_{k+1} + F_k$).`,
        solution: `(a) Represent $n$ as $n$ dots in a line with $n - 1$ internal spaces labelled $1, \\dots, n - 1$. Placing dividers in any subset $S \\subseteq \\{1, \\dots, n - 1\\}$ splits the $n$ dots into a unique composition of $n$, and vice versa. Hence there are $|\\mathcal{P}(\\{1, \\dots, n - 1\\})| = 2^{n-1}$ compositions.\n(b) Let $c_n$ count odd-part compositions of $n$: $c_1 = 1 = F_1$ ($(1)$), $c_2 = 1 = F_2$ ($(1, 1)$). For $n \\ge 3$, partition by the last part $L$: if $L = 1$, deleting it gives a bijection with odd-part compositions of $n - 1$ ($c_{n-1}$); if $L \\ge 3$ (odd), replacing $L$ by $L - 2 \\ge 1$ (odd) gives a bijection with odd-part compositions of $n - 2$ ($c_{n-2}$). Thus $c_n = c_{n-1} + c_{n-2}$, so $c_n = F_n$.`
      }
    ]
  },

  'h3-9820-comb-invest-b': {
    moduleId: 'h3-9820-comb-invest-b',
    baseModuleId: 'h3-9820-comb-invest',
    pillar: 'h3math',
    examType: 'topic',
    code: '9820-4 Exam B',
    title: 'Bijection Principle, Inclusion-Exclusion & Mathematical Texts — Mastery Paper B',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 5, topic: 'Euler\'s Totient Function via Inclusion-Exclusion',
        prompt: `For a positive integer $n$, Euler's totient $\\varphi(n)$ counts integers $k \\in \\{1, 2, \\dots, n\\}$ with $\\gcd(k, n) = 1$.\n(a) [3m] Let $p_1, p_2, \\dots, p_r$ be the distinct prime factors of $n$. Prove that $\\varphi(n) = n\\prod_{i=1}^r \\left(1 - \\frac{1}{p_i}\\right)$.\n(b) [2m] Compute $\\varphi(360)$ and find the sum of all positive integers $\\le 360$ that are coprime to $360$.`,
        solution: `(a) For any subset $I \\subseteq \\{1, \\dots, r\\}$, $\\left|\\bigcap_{i \\in I} A_i\\right| = \\frac{n}{\\prod_{i\\in I} p_i}$. By PIE: $\\varphi(n) = n - \\sum \\frac{n}{p_i} + \\sum \\frac{n}{p_i p_j} - \\dots = n\\prod_{i=1}^r \\left(1 - \\frac{1}{p_i}\\right)$.\n(b) $360 = 2^3 \\cdot 3^2 \\cdot 5 \\implies \\varphi(360) = 360\\cdot\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{4}{5} = 96$. Pairing $k$ with $360 - k$ (both coprime to $360$), average is $180$, so sum $= 180 \\times 96 = 17280$.`
      },
      {
        num: 2, marks: 5, topic: 'Counting Surjections & Stirling Numbers of the Second Kind',
        prompt: `Let $A$ be a set of $m$ distinct balls and $B$ be a set of $n$ distinct boxes ($m \\ge n \\ge 1$).\n(a) [3m] Derive the exact formula for the number of surjective (onto) functions $f: A \\to B$ (every box receives at least one ball).\n(b) [2m] Evaluate this formula for $m = 5, n = 3$, and deduce the number of ways to partition $5$ distinct students into $3$ NON-EMPTY UNLABELLED study groups.`,
        solution: `(a) Let $E_i$ be the set of functions whose image misses box $i$. For any $k$ boxes, $|\\bigcap E_{i_j}| = (n - k)^m$. By PIE, the number of surjections is $\\sum_{k=0}^n (-1)^k \\binom{n}{k}(n - k)^m$.\n(b) For $m = 5, n = 3$: $3^5 - \\binom{3}{1}2^5 + \\binom{3}{2}1^5 = 243 - 96 + 3 = 150$ surjections. Dividing by $3! = 6$ for unlabelled groups gives $S(5, 3) = \\frac{150}{6} = 25$ partitions.`
      },
      {
        num: 3, marks: 6, topic: 'Bijections on Binary Strings & Fibonacci Numbers',
        prompt: `Let $a_n$ be the number of binary strings of length $n$ containing NO two consecutive \`1\`s.\n(a) [3m] Prove that $a_n = F_{n+2}$ (where $F_1 = F_2 = 1, F_{k+2} = F_{k+1} + F_k$), and prove directly that $a_n = \\sum_{k=0}^{\\lfloor(n+1)/2\\rfloor} \\binom{n + 1 - k}{k}$.\n(b) [3m] Give a direct combinatorial bijection showing that the number of ways to tile a $1 \\times (n + 1)$ strip using $1 \\times 1$ squares and $1 \\times 2$ dominoes ALSO equals $a_n$.`,
        solution: `(a) Conditioning on the first bit: starts with \`0\` ($a_{n-1}$ strings) or \`10\` ($a_{n-2}$ strings), with $a_1 = 2 = F_3, a_2 = 3 = F_4$, hence $a_n = F_{n+2}$. Partitioning by the number $k$ of \`1\`s: positions of the $k$ \`1\`s form a $k$-subset of $\\{1, \\dots, n\\}$ with no two consecutive elements, which by the shift bijection $b_i = p_i - (i-1)$ has count $\\binom{n + 1 - k}{k}$. Summing over $k$ yields the identity.\n(b) Given any valid binary string of length $n$, append a \`0\` at the end to get a length-$(n+1)$ string ending in \`0\` with no \`11\`. Now scan left-to-right: replace every \`10\` pair with a $1 \\times 2$ domino, and every remaining standalone \`0\` with a $1 \\times 1$ square! Reversing replaces domino $\\to$ \`10\`, square $\\to$ \`0\`, and drops the trailing \`0\`, establishing an exact bijection.`
      },
      {
        num: 4, marks: 6, topic: 'Involutions & Parity Bijections (Even vs Odd Subsets)',
        prompt: `(a) [3m] Construct an explicit involution (self-inverse bijection) on the power set $\\mathcal{P}(\\{1, 2, \\dots, n\\})$ ($n \\ge 1$) that maps every even-sized subset to an odd-sized subset, proving $\\sum_{k \\text{ even}} \\binom{n}{k} = \\sum_{k \\text{ odd}} \\binom{n}{k} = 2^{n-1}$.\n(b) [3m] Prove that for every positive integer $n$, the number of partitions of $n$ into ODD parts equals the number of partitions of $n$ into DISTINCT parts, and illustrate your correspondence on $n = 6$.`,
        solution: `(a) Fix element $1 \\in \\{1, \\dots, n\\}$ and define $\\Phi(A) = A \\triangle \\{1\\}$ (add $1$ if $1 \\notin A$, remove $1$ if $1 \\in A$). Clearly $\\Phi(\\Phi(A)) = A$ and $|\\Phi(A)| = |A| \\pm 1$ flips parity, pairing even subsets bijectively with odd subsets.\n(b) Given a partition into odd parts where odd integer $d$ appears $m_d$ times, write $m_d = \\sum 2^{j}$ uniquely in binary; replace the $m_d$ copies of $d$ by the parts $2^j d$ for each power of $2$ in the binary expansion of $m_d$. Every resulting part $2^j d$ is distinct (by unique factorisation into $2^j \\times \\text{odd}$) and the sum is preserved! Inverse: factor every distinct part as $2^j d$ ($d$ odd) and replace it with $2^j$ copies of $d$. For $n = 6$: odd partitions $\\{5+1, 3+3, 3+1+1+1, 1^6\\}$ map to distinct partitions $\\{5+1, 6, 3+2+1, 4+2\\}$ ($4$ each).`
      },
      {
        num: 5, marks: 6, topic: 'Circular Symmetry & Necklaces (Burnside Preview via Elementary PIE)',
        prompt: `Six beads are arranged in a circle to form a necklace (rotations are considered identical, reflections are distinct). Each bead is coloured Red, Blue, or Green.\n(a) [3m] Find the exact number of distinct necklaces, justifying your counting method carefully.\n(b) [3m] Verify that your answer matches $\\frac{1}{6}(3^6 + 3^1 + 3^2 + 3^3 + 3^2 + 3^1)$ (the average number of colourings fixed by each of the $6$ rotations), and explain why a colouring is fixed by rotation by $k$ steps iff beads at distance $\\gcd(6, k)$ have the same colour.`,
        solution: `(a) Period $d = 1$: all 6 same $\\implies 3$ linear colourings ($3/1 = 3$ necklaces). Period dividing $2$: pattern $ABABAB \\implies 3^2 = 9$; primitive period $2$: $9 - 3 = 6$ linear ($6/2 = 3$ necklaces). Period dividing $3$: pattern $ABCABC \\implies 3^3 = 27$; primitive period $3$: $27 - 3 = 24$ linear ($24/3 = 8$ necklaces). Primitive period $6$: $729 - 3 - 6 - 24 = 696$ linear ($696/6 = 116$ necklaces). Total distinct necklaces $= 3 + 3 + 8 + 116 = 130$.\n(b) Average $= \\frac{1}{6}(729 + 3 + 9 + 27 + 9 + 3) = \\frac{780}{6} = 130$! Rotating by $k$ steps partitions the $6$ positions into $\\gcd(6, k)$ disjoint cycles, and a colouring is invariant iff each cycle is monochromatic, giving $3^{\\gcd(6, k)}$ fixed colourings.`
      },
      {
        num: 6, marks: 6, topic: 'Mathematical Text Analysis — Unseen Theorem (Hall\'s Marriage Condition)',
        prompt: `Read the following mathematical text:\n"In a bipartite graph with left vertex set $X$ and right vertex set $Y$, for any subset $S \\subseteq X$, let $N(S) \\subseteq Y$ denote the set of all vertices in $Y$ adjacent to at least one vertex in $S$. A **matching covering $X$** is an injective map $f: X \\to Y$ such that $x$ is adjacent to $f(x)$ for every $x \\in X$. **Hall's Marriage Theorem** states that a matching covering $X$ exists IF AND ONLY IF $|N(S)| \\ge |S|$ for every subset $S \\subseteq X$."\n(a) [2m] Prove the "ONLY IF" ($\\implies$) direction in 2 lines.\n(b) [4m] **Application (Regular Bipartite Graphs & Latin Rectangles)**: Suppose every vertex in $X$ and every vertex in $Y$ has the exact same degree $d \\ge 1$ ($d$-regular bipartite graph). Prove that $|X| = |Y|$ and that Hall's condition $|N(S)| \\ge |S|$ always holds. Deduce that a $k \\times n$ Latin rectangle ($k < n$, each row a permutation of $\\{1, \\dots, n\\}$ with no column repeats) can ALWAYS be extended by one more row to a $(k+1) \\times n$ Latin rectangle.`,
        solution: `(a) If a matching $f: X \\to Y$ covers $X$, then for any $S \\subseteq X$, $f(S) \\subseteq N(S)$. Since $f$ is injective, $|N(S)| \\ge |f(S)| = |S|$.\n(b) Total edges $= d|X| = d|Y| \\implies |X| = |Y|$. For any $S \\subseteq X$, the number of edges leaving $S$ is $d|S|$. Every such edge lands in $N(S)$, and each vertex in $N(S)$ has total degree $d$, so at most $d|N(S)|$ edges can enter $N(S)$. Hence $d|S| \\le d|N(S)| \\implies |N(S)| \\ge |S|$ (since $d \\ge 1$), so Hall's Theorem guarantees a perfect matching! For a $k \\times n$ Latin rectangle: let $X = \\{\\text{columns } 1, \\dots, n\\}$ and $Y = \\{\\text{symbols } 1, \\dots, n\\}$; draw an edge $(c, s)$ iff symbol $s$ does NOT yet appear in column $c$. Each column is missing $n - k$ symbols (degree $d = n - k \\ge 1$), and each symbol has appeared $k$ times (in $k$ distinct columns), so each symbol is missing from $n - k$ columns (degree $n - k$). This $(n-k)$-regular bipartite graph has a perfect matching, which gives the valid $(k+1)$-th row!`
      },
      {
        num: 7, marks: 5, topic: 'Integer Solutions with Parity & Upper-Bound Constraints',
        prompt: `Find the exact number of non-negative integer solutions $(x_1, x_2, x_3, x_4)$ to $x_1 + x_2 + x_3 + x_4 = 16$ such that:\n(a) [2m] all four variables are even;\n(b) [3m] $x_1$ and $x_2$ are odd, $x_3$ and $x_4$ are even, and $x_1 \\le 7$.`,
        solution: `(a) Set $x_i = 2y_i$ ($y_i \\ge 0$): $y_1 + y_2 + y_3 + y_4 = 8$, giving $\\binom{8 + 3}{3} = \\binom{11}{3} = 165$.\n(b) Set $x_1 = 2y_1 + 1, x_2 = 2y_2 + 1, x_3 = 2y_3, x_4 = 2y_4$ ($y_i \\ge 0$): $y_1 + y_2 + y_3 + y_4 = 7$ with $y_1 \\le 3$. Total without upper bound is $\\binom{10}{3} = 120$. Solutions with $y_1 \\ge 4$ (set $z_1 = y_1 - 4 \\ge 0$) satisfy $z_1 + y_2 + y_3 + y_4 = 3$, count $\\binom{6}{3} = 20$. Valid count $= 120 - 20 = 100$.`
      },
      {
        num: 8, marks: 5, topic: 'Partial Derangements & Forbidden Positions',
        prompt: `Five distinct keys $K_1, K_2, K_3, K_4, K_5$ are placed into five locks $L_1, L_2, L_3, L_4, L_5$ (one key per lock).\n(a) [3m] Find the exact number of distributions in which NONE of $K_1, K_2, K_3$ is placed in its matching lock ($L_1, L_2, L_3$ respectively), while $K_4$ and $K_5$ have no restriction.\n(b) [2m] Compare your answer with the number of complete derangements $D_5$ of all $5$ keys, and verify why your answer is strictly larger.`,
        solution: `(a) Let $A_i$ be the set of distributions with $K_i$ in $L_i$ ($i = 1, 2, 3$). By Inclusion-Exclusion: $5! - \\binom{3}{1}4! + \\binom{3}{2}3! - \\binom{3}{3}2! = 120 - 72 + 18 - 2 = 64$.\n(b) Complete derangements: $D_5 = 5!(1 - 1 + \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24} - \\frac{1}{120}) = 44 < 64$, strictly smaller because part (a) permits $K_4 \\to L_4$ and/or $K_5 \\to L_5$.`
      },
      {
        num: 9, marks: 6, topic: 'Double Counting on Simple Graphs & Triangle-Free Edge Bound',
        prompt: `Let $G$ be a simple graph with $n$ vertices and $e$ edges, where $\\deg(v)$ denotes the number of edges incident to vertex $v$.\n(a) [3m] Prove by double counting that $\\sum_{v} \\deg(v) = 2e$, and deduce that the number of vertices of odd degree in ANY simple graph is even.\n(b) [3m] Prove that a league of $9$ teams CANNOT schedule matches so that every team plays exactly $5$ others. Then prove that any simple graph on $6$ vertices containing NO triangle ($K_3$) has at most $9$ edges, and construct an explicit example with $9$ edges.`,
        solution: `(a) Counting edge-endpoint incidences in two ways: each vertex $v$ contributes $\\deg(v)$, while each edge has exactly $2$ endpoints, giving $\\sum_v \\deg(v) = 2e$ (even). Since even-degree vertices contribute an even sum, the sum of odd degrees must also be even, forcing an even number of odd-degree vertices.\n(b) In a $9$-team league where every team plays $5$ matches, there would be $9$ vertices of odd degree $5$ — impossible! For a $K_3$-free graph on $6$ vertices: let $v$ have maximum degree $d$. Its $d$ neighbours have NO edges between them (else a triangle with $v$ forms), so every edge has at least one endpoint among the remaining $6 - d$ vertices. Since each of those $6 - d$ vertices has degree at most $d$, $e \\le d(6 - d) \\le 9$. Equality is achieved by the complete bipartite graph $K_{3, 3}$ (two groups of $3$ vertices with all $3 \\times 3 = 9$ edges between them).`
      }
    ]
  }
};
