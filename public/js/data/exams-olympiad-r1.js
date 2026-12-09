// 2 Authentic SMO Open Round 1 Style Integer-Answer Papers (pillar: 'olympiad', answerOnly: true)
//   - exam-oly-r1-a: SMO Open R1 A (25 Integer Qs x 1m = 25 Marks, 150 mins)
//   - exam-oly-r1-b: SMO Open R1 B (25 Integer Qs x 1m = 25 Marks, 150 mins)

export const OLYMPIAD_R1_EXAMS = {
  // =========================================================================
  // PAPER A — SMO Open Round 1 Style (25 Integer Qs · 25 Marks)
  // =========================================================================
  'exam-oly-r1-a': {
    moduleId: 'exam-oly-r1-a',
    pillar: 'olympiad',
    examType: 'syllabus',
    answerOnly: true,
    code: 'SMO Open R1 A',
    title: 'Olympiad Round 1 — Paper A (25 Integer Qs · 25 Marks)',
    durationMins: 150,
    totalMarks: 25,
    questions: [
      {
        num: 1,
        marks: 1,
        integerAnswer: 24,
        topic: 'Number Theory — Divisor Counting',
        prompt: `Find the number of positive integer divisors of $3600$ that are divisible by $6$.`,
        solution: `Factorise $3600 = 2^4 \\cdot 3^2 \\cdot 5^2$. A positive divisor $d = 2^a \\cdot 3^b \\cdot 5^c$ is divisible by $6 = 2^1 \\cdot 3^1$ if and only if $1 \\le a \\le 4$, $1 \\le b \\le 2$, and $0 \\le c \\le 2$.\nHence the number of such divisors is $4 \\times 2 \\times 3 = 24$.`
      },
      {
        num: 2,
        marks: 1,
        integerAnswer: 527,
        topic: 'Algebra — Symmetric Power Identities',
        prompt: `If $x$ is a real number satisfying $x + \\frac{1}{x} = 5$, find the value of $x^4 + \\frac{1}{x^4}$.`,
        solution: `Squaring both sides gives $x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = 25 - 2 = 23$.\nSquaring once more yields\n$$x^4 + \\frac{1}{x^4} = \\left(x^2 + \\frac{1}{x^2}\\right)^2 - 2 = 23^2 - 2 = 529 - 2 = 527.$$`
      },
      {
        num: 3,
        marks: 1,
        integerAnswer: 533,
        topic: 'Combinatorics — Inclusion-Exclusion',
        prompt: `Find the number of positive integers strictly less than $1000$ that are divisible by neither $3$ nor $5$.`,
        solution: `There are $999$ positive integers strictly less than $1000$. By Inclusion-Exclusion:\n- Multiples of $3$: $\\lfloor 999 / 3 \\rfloor = 333$.\n- Multiples of $5$: $\\lfloor 999 / 5 \\rfloor = 199$.\n- Multiples of $15$: $\\lfloor 999 / 15 \\rfloor = 66$.\nTherefore, the count is $999 - 333 - 199 + 66 = 533$.`
      },
      {
        num: 4,
        marks: 1,
        integerAnswer: 20,
        topic: 'Geometry — Polygon Diagonals',
        prompt: `A convex polygon has exactly $170$ diagonals. Find the number of sides of the polygon.`,
        solution: `A convex $n$-gon has $\\frac{n(n - 3)}{2}$ diagonals. Setting $\\frac{n(n - 3)}{2} = 170$ gives $n(n - 3) = 340$.\nSince $20 \\times 17 = 340$ and $n > 0$, we obtain $n = 20$.`
      },
      {
        num: 5,
        marks: 1,
        integerAnswer: 14,
        topic: 'Algebra — Radical Telescoping',
        prompt: `Evaluate the exact integer value of\n$$\\sum_{k=1}^{224} \\frac{1}{\\sqrt{k} + \\sqrt{k+1}}.$$`,
        solution: `Rationalising each denominator gives $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt{k}$.\nThe sum telescopes:\n$$\\sum_{k=1}^{224} (\\sqrt{k+1} - \\sqrt{k}) = \\sqrt{225} - \\sqrt{1} = 15 - 1 = 14.$$`
      },
      {
        num: 6,
        marks: 1,
        integerAnswer: 157,
        topic: 'Number Theory — Chinese Remainder Theorem',
        prompt: `Find the smallest positive integer $n$ that leaves remainders $2$, $3$, and $4$ when divided by $5$, $7$, and $9$ respectively.`,
        solution: `Observe that $2n + 1 \\equiv 5 \\equiv 0 \\pmod 5$, $2n + 1 \\equiv 7 \\equiv 0 \\pmod 7$, and $2n + 1 \\equiv 9 \\equiv 0 \\pmod 9$.\nSince $5$, $7$, and $9$ are pairwise coprime, $\\operatorname{lcm}(5, 7, 9) = 315$ divides $2n + 1$.\nThe smallest positive solution is $2n + 1 = 315$, which gives $n = 157$.`
      },
      {
        num: 7,
        marks: 1,
        integerAnswer: 49,
        topic: 'Algebra — Vieta Formulas & Polynomial Evaluation',
        prompt: `Let $r$, $s$, and $t$ be the three roots of $x^3 - 7x^2 + 11x - 3 = 0$. Find the value of\n$$(r + 1)(s + 1)(t + 1) + r^2 + s^2 + t^2.$$`,
        solution: `Let $P(x) = x^3 - 7x^2 + 11x - 3 = (x - r)(x - s)(x - t)$.\nEvaluating at $x = -1$ gives $P(-1) = (-1 - r)(-1 - s)(-1 - t) = -(r + 1)(s + 1)(t + 1)$, so\n$$(r + 1)(s + 1)(t + 1) = -P(-1) = -(-1 - 7 - 11 - 3) = 22.$$\nBy Vieta's formulas, $r + s + t = 7$ and $rs + st + tr = 11$, so\n$$r^2 + s^2 + t^2 = (r + s + t)^2 - 2(rs + st + tr) = 49 - 22 = 27.$$\nThus the total value is $22 + 27 = 49$.`
      },
      {
        num: 8,
        marks: 1,
        integerAnswer: 65,
        topic: 'Geometry — Perpendicular Chords & Power of a Point',
        prompt: `Two chords $AB$ and $CD$ of a circle intersect at an interior point $P$ such that $\\angle APC = 90^\\circ$, $AP = 4$, $PB = 12$, and $CP = 6$. Find the square of the radius of the circle.`,
        solution: `By Power of a Point, $AP \\cdot PB = CP \\cdot PD$, so $PD = \\frac{4 \\times 12}{6} = 8$.\nPlace $P$ at the origin with $A = (-4, 0)$, $B = (12, 0)$, $C = (0, 6)$, and $D = (0, -8)$.\nThe centre $O$ lies on the perpendicular bisectors of $AB$ ($x = \\frac{-4 + 12}{2} = 4$) and $CD$ ($y = \\frac{6 - 8}{2} = -1$), so $O = (4, -1)$.\nHence $R^2 = OA^2 = (-4 - 4)^2 + (0 - (-1))^2 = 64 + 1 = 65$.\n(Equivalently, $4R^2 = AP^2 + BP^2 + CP^2 + DP^2 = 16 + 144 + 36 + 64 = 260 \\implies R^2 = 65$.)`
      },
      {
        num: 9,
        marks: 1,
        integerAnswer: 64,
        topic: 'Combinatorics — Bounded Compositions',
        prompt: `Find the number of ordered triples of integers $(x_1, x_2, x_3)$ satisfying $x_1 + x_2 + x_3 = 20$ with $1 \\le x_1 \\le 8$, $1 \\le x_2 \\le 8$, and $x_3 \\ge 1$.`,
        solution: `Set $y_i = x_i - 1 \\ge 0$, so $y_1 + y_2 + y_3 = 17$ with $y_1 \\le 7$ and $y_2 \\le 7$.\nBy Stars and Bars with Inclusion-Exclusion:\n- Total non-negative solutions: $\\binom{17 + 2}{2} = \\binom{19}{2} = 171$.\n- Violating $y_1 \\ge 8$ (or $y_2 \\ge 8$): set $y_1' = y_1 - 8 \\ge 0$, giving $\\binom{9 + 2}{2} = \\binom{11}{2} = 55$ each.\n- Violating both $y_1 \\ge 8$ and $y_2 \\ge 8$: $\\binom{1 + 2}{2} = \\binom{3}{2} = 3$.\nHence the number of valid triples is $171 - 2(55) + 3 = 64$.`
      },
      {
        num: 10,
        marks: 1,
        integerAnswer: 140,
        topic: 'Floor Functions — Lattice Symmetry',
        prompt: `Evaluate the sum\n$$\\sum_{k=1}^{28} \\left\\lfloor \\frac{11k}{29} \\right\\rfloor.$$`,
        solution: `Since $\\gcd(11, 29) = 1$, $\\frac{11k}{29}$ is never an integer for $1 \\le k \\le 28$.\nFor each such $k$, $\\frac{11k}{29} + \\frac{11(29 - k)}{29} = 11$, so\n$$\\left\\lfloor \\frac{11k}{29} \\right\\rfloor + \\left\\lfloor \\frac{11(29 - k)}{29} \\right\\rfloor = 11 - 1 = 10.$$\nLet $S$ be the sum. Pairing $k$ with $29 - k$ gives $2S = 28 \\times 10 = 280$, hence $S = 140$.`
      },
      {
        num: 11,
        marks: 1,
        integerAnswer: 48,
        topic: 'Number Theory — Legendre Formula & Base Representation',
        prompt: `How many consecutive zeros appear at the end of the base-$12$ representation of $100!$?`,
        solution: `Since $12 = 2^2 \\cdot 3$, the number of trailing zeros in base $12$ is $\\min\\left(\\left\\lfloor \\frac{v_2(100!)}{2} \\right\\rfloor, v_3(100!)\\right)$.\nBy Legendre's formula:\n$$v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97 \\implies \\left\\lfloor \\frac{97}{2} \\right\\rfloor = 48,$$\n$$v_3(100!) = 33 + 11 + 3 + 1 = 48.$$\nThus the number of trailing zeros is $\\min(48, 48) = 48$.`
      },
      {
        num: 12,
        marks: 1,
        integerAnswer: 24,
        topic: 'Algebra — Logarithmic Systems',
        prompt: `Positive real numbers $a$, $b$, and $c$ satisfy\n$$\\log_2 a + \\log_4 b + \\log_4 c = 2,$$\n$$\\log_3 b + \\log_9 c + \\log_9 a = 2,$$\n$$\\log_4 c + \\log_{16} a + \\log_{16} b = 2.$$\nFind the value of $abc$.`,
        solution: `Using $\\log_{b^2} x = \\frac{1}{2}\\log_b x$, multiply each equation by $2$:\n- $\\log_2(a^2 bc) = 4 \\implies a^2 bc = 2^4 = 16$.\n- $\\log_3(b^2 ca) = 4 \\implies b^2 ca = 3^4 = 81$.\n- $\\log_4(c^2 ab) = 4 \\implies c^2 ab = 4^4 = 256$.\nMultiplying all three equations gives $(abc)^4 = 2^4 \\cdot 3^4 \\cdot 4^4 = 24^4$. Since $a, b, c > 0$, we obtain $abc = 24$.`
      },
      {
        num: 13,
        marks: 1,
        integerAnswer: 496,
        topic: 'Geometry — Cevians & Stewart Theorem',
        prompt: `In $\\triangle ABC$, $AB = 10$, $BC = 14$, and $CA = 12$. Point $D$ lies on side $BC$ such that $BD = 6$ and $DC = 8$. Find the value of $7 \\cdot AD^2$.`,
        solution: `By Stewart's Theorem on cevian $AD$ ($a = 14, b = 12, c = 10, m = 6, n = 8, d = AD$):\n$$a(d^2 + mn) = b^2 m + c^2 n \\implies 14(AD^2 + 48) = 144 \\cdot 6 + 100 \\cdot 8 = 864 + 800 = 1664.$$\nThus $14 \\cdot AD^2 = 1664 - 672 = 992$, so $7 \\cdot AD^2 = \\frac{992}{2} = 496$.`
      },
      {
        num: 14,
        marks: 1,
        integerAnswer: 18,
        topic: 'Combinatorics — Expected Waiting Time',
        prompt: `A fair coin is tossed repeatedly until the sequence of four consecutive outcomes $HHTH$ appears for the first time. Find the expected number of tosses.`,
        solution: `Let $E_0, E_1, E_2, E_3$ be the expected additional tosses given current matched prefix lengths $0$ (empty), $1$ ($H$), $2$ ($HH$), and $3$ ($HHT$).\n- $E_0 = 1 + \\frac{1}{2}E_1 + \\frac{1}{2}E_0 \\implies E_0 = 2 + E_1$.\n- $E_1 = 1 + \\frac{1}{2}E_2 + \\frac{1}{2}E_0$.\n- $E_2 = 1 + \\frac{1}{2}E_2 + \\frac{1}{2}E_3 \\implies E_2 = 2 + E_3$.\n- $E_3 = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_0 = 1 + \\frac{1}{2}E_0$.\nSubstituting backwards: $E_2 = 3 + \\frac{1}{2}E_0$, then $E_1 = 1 + \\frac{3}{2} + \\frac{1}{4}E_0 + \\frac{1}{2}E_0 = \\frac{5}{2} + \\frac{3}{4}E_0$, and $E_0 = \\frac{9}{2} + \\frac{3}{4}E_0 \\implies E_0 = 18$.\n(By Conway's algorithm, the self-overlaps of $HHTH$ are lengths $4$ and $1$, giving $2^4 + 2^1 = 18$.)`
      },
      {
        num: 15,
        marks: 1,
        integerAnswer: 9,
        topic: 'Trigonometry — Triple-Angle Polynomials',
        prompt: `Find the exact integer value of\n$$\\tan^2 10^\\circ + \\tan^2 50^\\circ + \\tan^2 70^\\circ.$$`,
        solution: `Consider $\\tan(3\\theta) = \\frac{1}{\\sqrt{3}}$. Its solutions in $(-90^\\circ, 90^\\circ)$ are $\\theta = 10^\\circ$, $70^\\circ$, and $-50^\\circ$.\nUsing $\\tan(3\\theta) = \\frac{3t - t^3}{1 - 3t^2}$ where $t = \\tan\\theta$, we get\n$$\\frac{3t - t^3}{1 - 3t^2} = \\frac{1}{\\sqrt{3}} \\implies t^3 - \\sqrt{3}\\,t^2 - 3t + \\frac{1}{\\sqrt{3}} = 0.$$\nThe three roots are $t_1 = \\tan 10^\\circ$, $t_2 = -\\tan 50^\\circ$, and $t_3 = \\tan 70^\\circ$.\nBy Vieta's formulas, $t_1 + t_2 + t_3 = \\sqrt{3}$ and $t_1 t_2 + t_2 t_3 + t_3 t_1 = -3$, so\n$$\\tan^2 10^\\circ + \\tan^2 50^\\circ + \\tan^2 70^\\circ = t_1^2 + t_2^2 + t_3^2 = (\\sqrt{3})^2 - 2(-3) = 9.$$`
      },
      {
        num: 16,
        marks: 1,
        integerAnswer: 30,
        topic: 'Number Theory — Diophantine Equations',
        prompt: `Find the number of ordered pairs of integers $(x, y)$ satisfying\n$$x^2 - y^2 + 6x - 4y = 2020.$$`,
        solution: `Complete the square in both variables:\n$$(x + 3)^2 - (y + 2)^2 = 2020 + 9 - 4 = 2025 = 3^4 \\cdot 5^2.$$\nLet $u = x + 3$ and $v = y + 2$, so $(u - v)(u + v) = 2025$.\nFor every integer divisor $d$ of $2025$ (positive or negative), both $d$ and $2025/d$ are odd, so\n$$u = \\frac{d + 2025/d}{2}, \\quad v = \\frac{2025/d - d}{2}$$\nproduce a unique integer pair $(x, y)$.\nSince $2025$ has $(4 + 1)(2 + 1) = 15$ positive divisors, it has $2 \\times 15 = 30$ integer divisors in total, yielding $30$ ordered pairs $(x, y)$.`
      },
      {
        num: 17,
        marks: 1,
        integerAnswer: 10,
        topic: 'Algebra — Functional Equations with Periodic Substitutions',
        prompt: `A function $f : \\mathbb{R} \\setminus \\{0, 1\\} \\to \\mathbb{R}$ satisfies\n$$f(x) + 2 f\\left(\\frac{1}{1 - x}\\right) = x$$\nfor all $x \\in \\mathbb{R} \\setminus \\{0, 1\\}$. Find the value of $15 \\cdot f(2)$.`,
        solution: `The map $g(x) = \\frac{1}{1 - x}$ cycles $2 \\mapsto -1 \\mapsto \\frac{1}{2} \\mapsto 2$.\nSubstituting $x = 2$, $x = -1$, and $x = \\frac{1}{2}$ yields the system:\n1. $f(2) + 2f(-1) = 2$\n2. $f(-1) + 2f\\left(\\frac{1}{2}\\right) = -1$\n3. $f\\left(\\frac{1}{2}\\right) + 2f(2) = \\frac{1}{2}$\nFrom (1) $- 2 \\times$(2) $+ 4 \\times$(3):\n$$(1 + 8)f(2) = 2 - 2(-1) + 4\\left(\\frac{1}{2}\\right) = 6 \\implies f(2) = \\frac{2}{3}.$$\nTherefore $15 \\cdot f(2) = 10$.`
      },
      {
        num: 18,
        marks: 1,
        integerAnswer: 117,
        topic: 'Geometry — Cyclic Quadrilaterals & Ptolemy Theorem',
        prompt: `In a cyclic quadrilateral $ABCD$, the side lengths are $AB = 7$, $BC = 24$, $CD = 15$, and $DA = 20$. Find the value of $5 \\cdot BD$.`,
        solution: `Notice that $AB^2 + BC^2 = 7^2 + 24^2 = 625 = 15^2 + 20^2 = CD^2 + DA^2$.\nSince $\\angle B + \\angle D = 180^\\circ$, the Law of Cosines on $\\triangle ABC$ and $\\triangle ADC$ gives\n$$AC^2 = 625 - 2(7)(24)\\cos B = 625 + 2(15)(20)\\cos B \\implies \\cos B = 0,$$\nso $\\angle B = \\angle D = 90^\\circ$ and $AC = 25$.\nBy Ptolemy's Theorem,\n$$AC \\cdot BD = AB \\cdot CD + BC \\cdot DA = 7 \\cdot 15 + 24 \\cdot 20 = 105 + 480 = 585.$$\nThus $BD = \\frac{585}{25} = \\frac{117}{5}$, so $5 \\cdot BD = 117$.`
      },
      {
        num: 19,
        marks: 1,
        integerAnswer: 264,
        topic: 'Combinatorics — Lattice Paths & Catalan Numbers',
        prompt: `Find the number of lattice paths from $(0, 0)$ to $(7, 7)$ using only steps of $(1, 0)$ and $(0, 1)$ that do not pass through any point $(k, k)$ for $k \\in \\{1, 2, 3, 4, 5, 6\\}$.`,
        solution: `Because each step increases $x$ or $y$ by $1$, a path cannot cross the diagonal $y = x$ without landing on an intermediate diagonal point $(k, k)$. Thus every valid path stays strictly above $y = x$ or strictly below $y = x$ between $(0, 0)$ and $(7, 7)$.\nA path staying strictly above $y = x$ must start with $(0, 1)$ to $(0, 1)$, end with $(1, 0)$ from $(6, 7)$ to $(7, 7)$, and travel from $(0, 1)$ to $(6, 7)$ staying on or above the line $y = x + 1$.\nThe number of such paths is the $6$th Catalan number:\n$$C_6 = \\frac{1}{7}\\binom{12}{6} = \\frac{924}{7} = 132.$$\nBy symmetry, there are also $132$ paths strictly below $y = x$, giving $2 \\times 132 = 264$ paths in total.`
      },
      {
        num: 20,
        marks: 1,
        integerAnswer: 2591,
        topic: 'Number Theory — Polynomial Division & Sum of Divisors',
        prompt: `Find the sum of all positive integers $n$ such that $\\frac{n^3 + 100}{n + 10}$ is an integer.`,
        solution: `By polynomial division,\n$$\\frac{n^3 + 100}{n + 10} = \\frac{(n^3 + 1000) - 900}{n + 10} = n^2 - 10n + 100 - \\frac{900}{n + 10}.$$\nThus $n + 10$ must be a positive divisor $d$ of $900 = 2^2 \\cdot 3^2 \\cdot 5^2$ with $d > 10$.\nThe total number of positive divisors of $900$ is $(2+1)(2+1)(2+1) = 27$, and their sum is\n$$\\sigma(900) = (1 + 2 + 4)(1 + 3 + 9)(1 + 5 + 25) = 7 \\cdot 13 \\cdot 31 = 2821.$$\nThe divisors of $900$ that are $\\le 10$ are $1, 2, 3, 4, 5, 6, 9, 10$ ($8$ divisors with sum $40$).\nHence there are $27 - 8 = 19$ valid divisors $d > 10$ with sum $2821 - 40 = 2781$, so\n$$\\sum n = \\sum (d - 10) = 2781 - 19 \\times 10 = 2591.$$`
      },
      {
        num: 21,
        marks: 1,
        integerAnswer: 2059,
        topic: 'Algebra — Roots of Unity & Cyclotomic Products',
        prompt: `Let $\\omega = e^{2\\pi i / 7}$. Find the exact integer value of\n$$\\prod_{k=1}^{6} (3 - 2\\omega^k).$$`,
        solution: `The six numbers $\\omega, \\omega^2, \\dots, \\omega^6$ are the roots of $\\frac{x^7 - 1}{x - 1} = \\prod_{k=1}^{6}(x - \\omega^k)$.\nFactor $2$ from each term and evaluate at $x = \\frac{3}{2}$:\n$$\\prod_{k=1}^{6} (3 - 2\\omega^k) = 2^6 \\prod_{k=1}^{6} \\left(\\frac{3}{2} - \\omega^k\\right) = 2^6 \\cdot \\frac{(3/2)^7 - 1}{3/2 - 1} = \\frac{3^7 - 2^7}{3 - 2} = 2187 - 128 = 2059.$$`
      },
      {
        num: 22,
        marks: 1,
        integerAnswer: 54,
        topic: 'Geometry — Mass Points & Area Ratios',
        prompt: `In $\\triangle ABC$ of area $330$, point $D$ lies on $BC$ such that $BD : DC = 2 : 3$, and point $E$ lies on $CA$ such that $CE : EA = 1 : 4$. Segments $AD$ and $BE$ intersect at $P$. Find the area of quadrilateral $CDPE$.`,
        solution: `Assign mass points: place mass $m_C = 4$ at $C$.\n- Since $CE : EA = 1 : 4$, balance on $CA$ requires $m_A = 1$.\n- Since $BD : DC = 2 : 3$, balance on $BC$ requires $m_B = 6$, giving $m_D = m_B + m_C = 10$.\nTherefore $AP : PD = m_D : m_A = 10 : 1$, so $\\frac{AP}{AD} = \\frac{10}{11}$.\nNow $[ADC] = \\frac{DC}{BC}[ABC] = \\frac{3}{5}(330) = 198$, and\n$$[APE] = \\frac{AP}{AD} \\cdot \\frac{AE}{AC} \\cdot [ADC] = \\frac{10}{11} \\cdot \\frac{4}{5} \\cdot 198 = 144.$$\nHence $[CDPE] = [ADC] - [APE] = 198 - 144 = 54$.`
      },
      {
        num: 23,
        marks: 1,
        integerAnswer: 18,
        topic: 'Algebra — Polynomial Interpolation',
        prompt: `Let $P(x)$ be a polynomial of degree $7$ such that $P(k) = \\frac{k}{k + 1}$ for $k = 0, 1, 2, 3, 4, 5, 6, 7$. Find the value of $10 \\cdot P(9)$.`,
        solution: `Define $Q(x) = (x + 1)P(x) - x$. Then $\\deg Q = 8$ and $Q(k) = 0$ for $k = 0, 1, \\dots, 7$, so\n$$Q(x) = c\\,x(x - 1)(x - 2)(x - 3)(x - 4)(x - 5)(x - 6)(x - 7).$$\nEvaluating at $x = -1$ gives $Q(-1) = 1 = c(-1)(-2)\\cdots(-8) = c \\cdot 8!$, hence $c = \\frac{1}{8!}$.\nNow evaluate at $x = 9$:\n$$Q(9) = 10P(9) - 9 = \\frac{9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2}{8!} = 9.$$\nThus $10 \\cdot P(9) = 9 + 9 = 18$.`
      },
      {
        num: 24,
        marks: 1,
        integerAnswer: 92,
        topic: 'Combinatorics — Symmetry & Burnside Lemma',
        prompt: `Each of the $6$ vertices of a regular hexagon is coloured red, blue, or green. Two colourings are considered identical if one can be obtained from the other by a rotation or reflection of the hexagon. Find the number of distinct colourings.`,
        solution: `The dihedral group $D_6$ of symmetries of the regular hexagon has $|D_6| = 12$ elements. We count colourings fixed by each symmetry:\n- Identity ($1$ element): $6$ cycles $\\implies 3^6 = 729$.\n- Rotations by $\\pm 60^\\circ$ ($2$ elements): $1$ cycle $\\implies 2 \\times 3^1 = 6$.\n- Rotations by $\\pm 120^\\circ$ ($2$ elements): $2$ cycles $\\implies 2 \\times 3^2 = 18$.\n- Rotation by $180^\\circ$ ($1$ element): $3$ cycles $\\implies 1 \\times 3^3 = 27$.\n- Reflections through opposite vertices ($3$ elements): $4$ cycles $\\implies 3 \\times 3^4 = 243$.\n- Reflections through midpoints of opposite edges ($3$ elements): $3$ cycles $\\implies 3 \\times 3^3 = 81$.\nBy Burnside's Lemma, the number of distinct colourings is\n$$\\frac{729 + 6 + 18 + 27 + 243 + 81}{12} = \\frac{1104}{12} = 92.$$`
      },
      {
        num: 25,
        marks: 1,
        integerAnswer: 89,
        topic: 'Geometry — Mutually Tangent Circles',
        prompt: `Three circles of radii $3$, $7$, and $14$ are mutually externally tangent to one another. A fourth smaller circle lies in the curvilinear triangular region bounded by the three circles and is externally tangent to all three of them. If the radius of the fourth circle is $\\frac{p}{q}$, where $p$ and $q$ are coprime positive integers, find $p + q$.`,
        solution: `Let the curvatures of the three circles be $k_1 = \\frac{1}{3}$, $k_2 = \\frac{1}{7}$, and $k_3 = \\frac{1}{14}$.\nBy Descartes' Circle Theorem, the curvature $k_4 = \\frac{1}{r_4}$ of the inner tangent circle satisfies\n$$k_4 = k_1 + k_2 + k_3 + 2\\sqrt{k_1 k_2 + k_2 k_3 + k_3 k_1}.$$\nExpressing over the common denominator $42$, we have $(k_1, k_2, k_3) = \\left(\\frac{14}{42}, \\frac{6}{42}, \\frac{3}{42}\\right)$, so\n$$k_1 + k_2 + k_3 = \\frac{23}{42},$$\n$$k_1 k_2 + k_2 k_3 + k_3 k_1 = \\frac{14 \\cdot 6 + 6 \\cdot 3 + 3 \\cdot 14}{42^2} = \\frac{84 + 18 + 42}{42^2} = \\frac{144}{42^2} = \\left(\\frac{12}{42}\\right)^2.$$\nHence $k_4 = \\frac{23 + 24}{42} = \\frac{47}{42}$, giving $r_4 = \\frac{42}{47}$. Since $\\gcd(42, 47) = 1$, $p + q = 42 + 47 = 89$.`
      }
    ]
  },

  // =========================================================================
  // PAPER B — SMO Open Round 1 Style (25 Integer Qs · 25 Marks)
  // =========================================================================
  'exam-oly-r1-b': {
    moduleId: 'exam-oly-r1-b',
    pillar: 'olympiad',
    examType: 'syllabus',
    answerOnly: true,
    code: 'SMO Open R1 B',
    title: 'Olympiad Round 1 — Paper B (25 Integer Qs · 25 Marks)',
    durationMins: 150,
    totalMarks: 25,
    questions: [
      {
        num: 1,
        marks: 1,
        integerAnswer: 2,
        topic: 'Number Theory — Modular Exponentiation',
        prompt: `Find the remainder when $2^{2026}$ is divided by $7$.`,
        solution: `Since $2^3 = 8 \\equiv 1 \\pmod 7$ and $2026 = 3 \\times 675 + 1$, we have\n$$2^{2026} = (2^3)^{675} \\cdot 2^1 \\equiv 1^{675} \\cdot 2 = 2 \\pmod 7.$$`
      },
      {
        num: 2,
        marks: 1,
        integerAnswer: 9,
        topic: 'Algebra — Absolute Value Equations',
        prompt: `Find the sum of all real solutions $x$ to the equation\n$$|2x - 5| + |2x - 13| = 12.$$`,
        solution: `Split into three intervals around $x = \\frac{5}{2}$ and $x = \\frac{13}{2}$:\n- For $\\frac{5}{2} \\le x \\le \\frac{13}{2}$: $(2x - 5) + (13 - 2x) = 8 \\neq 12$ (no solutions).\n- For $x > \\frac{13}{2}$: $(2x - 5) + (2x - 13) = 12 \\implies 4x = 30 \\implies x = \\frac{15}{2}$.\n- For $x < \\frac{5}{2}$: $(5 - 2x) + (13 - 2x) = 12 \\implies 4x = 6 \\implies x = \\frac{3}{2}$.\nThe sum of all real solutions is $\\frac{3}{2} + \\frac{15}{2} = 9$.`
      },
      {
        num: 3,
        marks: 1,
        integerAnswer: 150,
        topic: 'Geometry — Right Triangles',
        prompt: `A right-angled triangle has hypotenuse $25$ and perimeter $60$. Find its area.`,
        solution: `Let the legs be $a$ and $b$. Then $a + b = 60 - 25 = 35$ and $a^2 + b^2 = 25^2 = 625$.\nSquaring $a + b = 35$ gives $a^2 + 2ab + b^2 = 1225$, so $2ab = 1225 - 625 = 600$.\nTherefore, the area of the triangle is $\\frac{ab}{2} = \\frac{600}{4} = 150$.`
      },
      {
        num: 4,
        marks: 1,
        integerAnswer: 6720,
        topic: 'Combinatorics — Permutations with Relative Order',
        prompt: `Find the number of ways to arrange all $8$ letters of the word OLYMPIAD such that the three vowels A, I, and O appear in alphabetical order from left to right (not necessarily adjacent).`,
        solution: `All $8$ letters of OLYMPIAD are distinct, giving $8! = 40320$ total arrangements.\nBy symmetry, each of the $3! = 6$ relative orders of the vowels A, I, O occurs equally often.\nHence the number of valid arrangements is $\\frac{8!}{3!} = \\frac{40320}{6} = 6720$.`
      },
      {
        num: 5,
        marks: 1,
        integerAnswer: 144,
        topic: 'Algebra — Telescoping Series',
        prompt: `Evaluate the exact integer value of\n$$\\sum_{k=1}^{24} \\frac{150}{k(k + 1)}.$$`,
        solution: `Using partial fractions, $\\frac{1}{k(k + 1)} = \\frac{1}{k} - \\frac{1}{k + 1}$.\nThus the sum telescopes:\n$$150 \\sum_{k=1}^{24} \\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right) = 150\\left(1 - \\frac{1}{25}\\right) = 150 \\cdot \\frac{24}{25} = 144.$$`
      },
      {
        num: 6,
        marks: 1,
        integerAnswer: 95,
        topic: 'Number Theory — Divisibility Rules',
        prompt: `The five-digit positive integer $\\overline{4a7b2}$ (in base $10$, where $a$ and $b$ are digits from $0$ to $9$) is divisible by $36$. Find the maximum possible value of $10a + b$.`,
        solution: `Since $36 = 4 \\times 9$ with $\\gcd(4, 9) = 1$, the number must be divisible by both $4$ and $9$.\n- Divisibility by $4$: $\\overline{b2}$ is divisible by $4$, so $b \\in \\{1, 3, 5, 7, 9\\}$.\n- Divisibility by $9$: $4 + a + 7 + b + 2 = 13 + a + b \\equiv 0 \\pmod 9$, so $a + b \\in \\{5, 14\\}$.\nTo maximise $10a + b$, take $a = 9$, which forces $b = 5$ (valid since $5$ is odd).\nThus the maximum value of $10a + b$ is $95$ (corresponding to $49752 = 36 \\times 1382$).`
      },
      {
        num: 7,
        marks: 1,
        integerAnswer: 12,
        topic: 'Algebra — AM-GM Inequality',
        prompt: `Find the minimum possible value of $x^2 + \\frac{16}{x}$ over all positive real numbers $x$.`,
        solution: `Split $\\frac{16}{x} = \\frac{8}{x} + \\frac{8}{x}$ and apply AM-GM to three positive terms:\n$$x^2 + \\frac{8}{x} + \\frac{8}{x} \\ge 3\\sqrt[3]{x^2 \\cdot \\frac{8}{x} \\cdot \\frac{8}{x}} = 3\\sqrt[3]{64} = 12.$$\nEquality is attained when $x^2 = \\frac{8}{x}$, i.e., $x = 2$. Hence the minimum value is $12$.`
      },
      {
        num: 8,
        marks: 1,
        integerAnswer: 6,
        topic: 'Geometry — Heron Formula & Inradius',
        prompt: `A triangle has side lengths $17$, $25$, and $26$. Find the radius of its inscribed circle.`,
        solution: `The semiperimeter is $s = \\frac{17 + 25 + 26}{2} = 34$.\nBy Heron's formula, the area is\n$$K = \\sqrt{34(34 - 17)(34 - 25)(34 - 26)} = \\sqrt{34 \\cdot 17 \\cdot 9 \\cdot 8} = \\sqrt{17^2 \\cdot 9 \\cdot 16} = 17 \\cdot 3 \\cdot 4 = 204.$$\nTherefore the inradius is $r = \\frac{K}{s} = \\frac{204}{34} = 6$.`
      },
      {
        num: 9,
        marks: 1,
        integerAnswer: 264,
        topic: 'Combinatorics — Derangements',
        prompt: `Six students each bring one distinct gift to a party. Find the number of ways to distribute the six gifts (one to each student) so that exactly one student receives their own gift.`,
        solution: `There are $\\binom{6}{1} = 6$ ways to choose which student receives their own gift.\nThe remaining $5$ students must receive a derangement of their $5$ gifts. The number of derangements of $5$ objects is\n$$D_5 = 5!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!} - \\frac{1}{5!}\\right) = 60 - 20 + 5 - 1 = 44.$$\nHence there are $6 \\times 44 = 264$ valid distributions.`
      },
      {
        num: 10,
        marks: 1,
        integerAnswer: 33,
        topic: 'Floor Functions — Modular Casework',
        prompt: `Find the number of positive integers $n \\le 200$ satisfying\n$$\\left\\lfloor \\frac{n}{2} \\right\\rfloor + \\left\\lfloor \\frac{n}{3} \\right\\rfloor + \\left\\lfloor \\frac{n}{6} \\right\\rfloor = n - 2.$$`,
        solution: `Write $n = 6q + r$ with $0 \\le r \\le 5$. Then\n$$\\left\\lfloor \\frac{n}{2} \\right\\rfloor + \\left\\lfloor \\frac{n}{3} \\right\\rfloor + \\left\\lfloor \\frac{n}{6} \\right\\rfloor = 6q + \\left\\lfloor \\frac{r}{2} \\right\\rfloor + \\left\\lfloor \\frac{r}{3} \\right\\rfloor.$$\nWe need $r - \\left\\lfloor \\frac{r}{2} \\right\\rfloor - \\left\\lfloor \\frac{r}{3} \\right\\rfloor = 2$. Checking $r = 0, 1, 2, 3, 4, 5$ gives values $0, 1, 1, 1, 1, 2$ respectively.\nThus $n \\equiv 5 \\pmod 6$. The solutions in $[1, 200]$ are $5, 11, \\dots, 197 = 6(32) + 5$, giving $33$ integers.`
      },
      {
        num: 11,
        marks: 1,
        integerAnswer: 29,
        topic: 'Number Theory — Euler Theorem & Last Digits',
        prompt: `Find the integer formed by the last two digits of $3^{2026}$.`,
        solution: `We compute $3^{2026} \\pmod{100}$. By Euler's Theorem, $\\phi(100) = 40$ (and in fact $3^{20} = (3^4)^5 = 81^5 = (1 + 80)^5 \\equiv 1 + 5(80) \\equiv 1 \\pmod{100}$).\nSince $2026 = 20 \\times 101 + 6$, we obtain\n$$3^{2026} \\equiv 3^6 = 729 \\equiv 29 \\pmod{100}.$$`
      },
      {
        num: 12,
        marks: 1,
        integerAnswer: 338,
        topic: 'Algebra — Newton Sums',
        prompt: `Real numbers $x$, $y$, and $z$ satisfy $x + y + z = 6$, $x^2 + y^2 + z^2 = 26$, and $x^3 + y^3 + z^3 = 90$. Find the value of $x^4 + y^4 + z^4$.`,
        solution: `Let $p_k = x^k + y^k + z^k$ and let $e_1, e_2, e_3$ be the elementary symmetric polynomials.\n- $e_1 = p_1 = 6$.\n- $e_2 = \\frac{p_1^2 - p_2}{2} = \\frac{36 - 26}{2} = 5$.\n- By Newton's Sums, $p_3 = e_1 p_2 - e_2 p_1 + 3e_3 \\implies 90 = 6(26) - 5(6) + 3e_3 = 126 + 3e_3 \\implies e_3 = -12$.\n(Indeed, $t^3 - 6t^2 + 5t + 12 = (t + 1)(t - 3)(t - 4) = 0$, so $\\{x, y, z\\} = \\{-1, 3, 4\\}$.)\nApplying Newton's Sums once more:\n$$p_4 = e_1 p_3 - e_2 p_2 + e_3 p_1 = 6(90) - 5(26) + (-12)(6) = 540 - 130 - 72 = 338.$$`
      },
      {
        num: 13,
        marks: 1,
        integerAnswer: 78,
        topic: 'Geometry — Tangent Circles',
        prompt: `Two circles with centres $O_1$ and $O_2$ and radii $9$ and $4$ respectively are externally tangent to each other. A common external tangent line touches the two circles at points $A$ and $B$ respectively. Find the area of trapezoid $O_1 A B O_2$.`,
        solution: `Since $O_1 A \\perp AB$ and $O_2 B \\perp AB$, $O_1 A B O_2$ is a right trapezoid with parallel sides $O_1 A = 9$ and $O_2 B = 4$, and height $AB$.\nDrop a perpendicular from $O_2$ to $O_1 A$ meeting it at $H$. In right triangle $\\triangle O_1 H O_2$, $O_1 O_2 = 9 + 4 = 13$ and $O_1 H = 9 - 4 = 5$, so\n$$AB = O_2 H = \\sqrt{13^2 - 5^2} = 12.$$\nHence the area of trapezoid $O_1 A B O_2$ is $\\frac{9 + 4}{2} \\times 12 = 78$.`
      },
      {
        num: 14,
        marks: 1,
        integerAnswer: 4290,
        topic: 'Combinatorics — Hockey-Stick Identity',
        prompt: `Evaluate the sum\n$$\\sum_{k=1}^{10} k(k + 1)(k + 2).$$`,
        solution: `Rewrite $k(k + 1)(k + 2) = 6\\binom{k + 2}{3}$. By the Hockey-Stick Identity,\n$$\\sum_{k=1}^{10} k(k + 1)(k + 2) = 6\\sum_{k=1}^{10} \\binom{k + 2}{3} = 6\\binom{13}{4} = 6 \\cdot \\frac{13 \\cdot 12 \\cdot 11 \\cdot 10}{24} = 4290.$$`
      },
      {
        num: 15,
        marks: 1,
        integerAnswer: 36,
        topic: 'Trigonometry — Chebyshev Polynomials & Vieta',
        prompt: `Find the exact integer value of\n$$\\sec^2 20^\\circ + \\sec^2 40^\\circ + \\sec^2 80^\\circ.$$`,
        solution: `Observe that $\\cos(3\\theta) = \\frac{1}{2}$ holds for $\\theta = 20^\\circ$, $100^\\circ$, and $140^\\circ$, where $\\cos 100^\\circ = -\\cos 80^\\circ$ and $\\cos 140^\\circ = -\\cos 40^\\circ$.\nUsing $\\cos(3\\theta) = 4x^3 - 3x$ with $x = \\cos\\theta$ gives $8x^3 - 6x - 1 = 0$.\nSubstituting $y = \\frac{1}{x} = \\sec\\theta$ yields $y^3 + 6y^2 - 8 = 0$, whose three roots are $y_1 = \\sec 20^\\circ$, $y_2 = -\\sec 40^\\circ$, and $y_3 = -\\sec 80^\\circ$.\nBy Vieta's formulas, $y_1 + y_2 + y_3 = -6$ and $y_1 y_2 + y_2 y_3 + y_3 y_1 = 0$, so\n$$\\sec^2 20^\\circ + \\sec^2 40^\\circ + \\sec^2 80^\\circ = y_1^2 + y_2^2 + y_3^2 = (-6)^2 - 2(0) = 36.$$`
      },
      {
        num: 16,
        marks: 1,
        integerAnswer: 80,
        topic: 'Number Theory — Frobenius Coin Problem',
        prompt: `Find the number of positive integers that cannot be expressed in the form $11a + 17b$, where $a$ and $b$ are non-negative integers.`,
        solution: `Since $\\gcd(11, 17) = 1$, the largest non-representable integer is $11 \\cdot 17 - 11 - 17 = 159$.\nPair each integer $k \\in \\{1, 2, \\dots, 159\\}$ with $159 - k$: because $11a + 17b$ and $11a' + 17b'$ cannot sum to $159$ (as $159 = 11 \\cdot 17 - 11 - 17$ is not representable), at most one of $k$ and $159 - k$ is representable, and in fact exactly one is (excluding $0$, which is representable, leaving $159$ non-representable).\nBy Sylvester's theorem, the number of non-representable positive integers is\n$$\\frac{(11 - 1)(17 - 1)}{2} = \\frac{10 \\times 16}{2} = 80.$$`
      },
      {
        num: 17,
        marks: 1,
        integerAnswer: 8194,
        topic: 'Algebra — Floor of Logarithms & Arithmetico-Geometric Sums',
        prompt: `Evaluate the sum\n$$\\sum_{k=1}^{1023} \\left\\lfloor \\log_2 k \\right\\rfloor.$$`,
        solution: `For each integer $m \\in \\{0, 1, \\dots, 9\\}$, we have $\\lfloor \\log_2 k \\rfloor = m$ precisely when $2^m \\le k \\le 2^{m+1} - 1$, which accounts for $2^m$ integers.\nThus the sum equals $S = \\sum_{m=0}^{9} m \\cdot 2^m$.\nSubtracting $S$ from $2S = \\sum_{m=0}^{9} m \\cdot 2^{m+1}$ gives\n$$S = 9 \\cdot 2^{10} - \\sum_{m=1}^{9} 2^m = 9 \\cdot 1024 - (1024 - 2) = 8 \\cdot 1024 + 2 = 8194.$$`
      },
      {
        num: 18,
        marks: 1,
        integerAnswer: 105,
        topic: 'Geometry — Angle Bisector Length',
        prompt: `In $\\triangle ABC$, $AB = 12$, $AC = 20$, and $BC = 24$. Let $D$ be the point on side $BC$ such that $AD$ bisects $\\angle BAC$. Find $AD^2$.`,
        solution: `By the Angle Bisector Theorem, $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{12}{20} = \\frac{3}{5}$.\nSince $BD + DC = 24$, we obtain $BD = 9$ and $DC = 15$.\nBy the Angle Bisector Length formula (derived from Stewart's Theorem),\n$$AD^2 = AB \\cdot AC - BD \\cdot DC = 12 \\cdot 20 - 9 \\cdot 15 = 240 - 135 = 105.$$`
      },
      {
        num: 19,
        marks: 1,
        integerAnswer: 504,
        topic: 'Combinatorics — Linear Recurrences',
        prompt: `Find the number of binary strings of length $10$ (consisting of the digits $0$ and $1$) that do not contain three consecutive $1$s.`,
        solution: `Let $a_n$ be the number of valid binary strings of length $n$. Any valid string of length $n \\ge 4$ must end in '0', '01', or '011', giving the Tribonacci recurrence\n$$a_n = a_{n-1} + a_{n-2} + a_{n-3}.$$\nComputing from the base cases $a_1 = 2$, $a_2 = 4$, $a_3 = 7$:\n$a_4 = 13$, $a_5 = 24$, $a_6 = 44$, $a_7 = 81$, $a_8 = 149$, $a_9 = 274$, $a_{10} = 504$.`
      },
      {
        num: 20,
        marks: 1,
        integerAnswer: 8400,
        topic: 'Number Theory — Prime Exponents & Perfect Powers',
        prompt: `Let $n$ be the smallest positive integer such that $2n$ is a perfect square, $3n$ is a perfect cube, and $5n$ is a perfect fifth power. Find the number of positive integer divisors of $n$.`,
        solution: `By minimality, $n = 2^a 3^b 5^c$ for non-negative integers $a, b, c$. The three conditions require:\n- $2n$ is a square: $2 \\mid (a + 1)$, $2 \\mid b$, $2 \\mid c$.\n- $3n$ is a cube: $3 \\mid a$, $3 \\mid (b + 1)$, $3 \\mid c$.\n- $5n$ is a fifth power: $5 \\mid a$, $5 \\mid b$, $5 \\mid (c + 1)$.\nFinding the smallest non-negative integer for each exponent:\n- $a$ is odd and divisible by $15 \\implies a = 15$.\n- $b$ is divisible by $10$ and $b \\equiv 2 \\pmod 3 \\implies b = 20$.\n- $c$ is divisible by $6$ and $c \\equiv 4 \\pmod 5 \\implies c = 24$.\nHence the number of positive divisors of $n$ is $(15 + 1)(20 + 1)(24 + 1) = 16 \\times 21 \\times 25 = 8400$.`
      },
      {
        num: 21,
        marks: 1,
        integerAnswer: 255,
        topic: 'Algebra — Polynomial Remainder Theorem',
        prompt: `A polynomial $P(x)$ leaves remainder $3$ when divided by $x - 1$, remainder $7$ when divided by $x - 2$, and remainder $17$ when divided by $x - 3$. If $R(x)$ is the remainder when $P(x)$ is divided by $(x - 1)(x - 2)(x - 3)$, find $R(10)$.`,
        solution: `Since $\\deg R \\le 2$ and $P(x) = Q(x)(x - 1)(x - 2)(x - 3) + R(x)$, we have $R(1) = 3$, $R(2) = 7$, and $R(3) = 17$.\nWrite $R(x)$ in Newton form:\n$$R(x) = c_0 + c_1(x - 1) + c_2(x - 1)(x - 2).$$\n- $R(1) = 3 \\implies c_0 = 3$.\n- $R(2) = 3 + c_1 = 7 \\implies c_1 = 4$.\n- $R(3) = 3 + 4(2) + c_2(2)(1) = 17 \\implies 2c_2 = 6 \\implies c_2 = 3$.\nThus $R(10) = 3 + 4(9) + 3(9)(8) = 3 + 36 + 216 = 255$.`
      },
      {
        num: 22,
        marks: 1,
        integerAnswer: 156,
        topic: 'Geometry — Trapezoids & Translation',
        prompt: `In convex trapezoid $ABCD$ with $AB \\parallel CD$, the side lengths are $AB = 9$, $CD = 30$, $BC = 10$, and $DA = 17$. Find the area of trapezoid $ABCD$.`,
        solution: `Translate segment $DA$ parallel to itself so that $A$ maps to $B$ and $D$ maps to a point $E$ on segment $CD$.\nThen $ABED$ is a parallelogram, so $BE = DA = 17$ and $CE = CD - AB = 30 - 9 = 21$.\nThus $\\triangle BEC$ has side lengths $10$, $17$, and $21$, with semiperimeter $s = \\frac{10 + 17 + 21}{2} = 24$.\nBy Heron's formula, $[BEC] = \\sqrt{24 \\cdot 14 \\cdot 7 \\cdot 3} = \\sqrt{24 \\cdot 294} = 84$.\nThe altitude $h$ of $\\triangle BEC$ to $CE$ (which is also the height of trapezoid $ABCD$) is $h = \\frac{2 \\cdot 84}{21} = 8$.\nTherefore, the area of $ABCD$ is $\\frac{9 + 30}{2} \\times 8 = 156$.`
      },
      {
        num: 23,
        marks: 1,
        integerAnswer: 304,
        topic: 'Combinatorics — Markov Chains & Random Walks',
        prompt: `A bug starts at vertex $A$ of a regular tetrahedron $ABCD$. Each second, it moves to one of the other three vertices, chosen uniformly at random. If the probability that the bug is back at vertex $A$ after $6$ seconds is $\\frac{p}{q}$, where $p$ and $q$ are coprime positive integers, find $p + q$.`,
        solution: `Let $p_n$ be the probability that the bug is at $A$ after $n$ seconds, with $p_0 = 1$.\nFrom $A$ the bug cannot stay at $A$, while from any of the other $3$ vertices it moves to $A$ with probability $\\frac{1}{3}$:\n$$p_{n+1} = \\frac{1 - p_n}{3} \\implies p_{n+1} - \\frac{1}{4} = -\\frac{1}{3}\\left(p_n - \\frac{1}{4}\\right).$$\nSolving this geometric recurrence gives\n$$p_n = \\frac{1}{4} + \\frac{3}{4}\\left(-\\frac{1}{3}\\right)^n.$$\nFor $n = 6$, $p_6 = \\frac{1}{4} + \\frac{3}{4 \\cdot 729} = \\frac{243 + 1}{4 \\cdot 243} = \\frac{244}{972} = \\frac{61}{243}$.\nSince $\\gcd(61, 243) = 1$, we obtain $p + q = 61 + 243 = 304$.`
      },
      {
        num: 24,
        marks: 1,
        integerAnswer: 520,
        topic: 'Number Theory — GCD Sum & Multiplicative Functions',
        prompt: `Evaluate the sum\n$$\\sum_{k=1}^{100} \\gcd(k, 100).$$`,
        solution: `Group the terms by $d = \\gcd(k, 100)$. For each divisor $d \\mid 100$, the number of integers $1 \\le k \\le 100$ with $\\gcd(k, 100) = d$ is $\\phi(100 / d)$, so\n$$f(n) = \\sum_{k=1}^{n} \\gcd(k, n) = \\sum_{d \\mid n} d\\,\\phi\\left(\\frac{n}{d}\\right).$$\nBecause $f$ is a Dirichlet convolution of multiplicative functions, $f$ is multiplicative. Factoring $100 = 4 \\times 25$:\n- $f(4) = 1\\,\\phi(4) + 2\\,\\phi(2) + 4\\,\\phi(1) = 2 + 2 + 4 = 8$.\n- $f(25) = 1\\,\\phi(25) + 5\\,\\phi(5) + 25\\,\\phi(1) = 20 + 20 + 25 = 65$.\nHence $f(100) = f(4) \\cdot f(25) = 8 \\times 65 = 520$.`
      },
      {
        num: 25,
        marks: 1,
        integerAnswer: 108,
        topic: 'Number Theory — Gaussian Integers & Sums of Two Squares',
        prompt: `Find the number of ordered pairs of integers $(x, y)$ (where $x$ and $y$ may be positive, negative, or zero) satisfying\n$$x^2 + y^2 = 1105^2.$$`,
        solution: `Factorise $1105 = 5 \\cdot 13 \\cdot 17$, so $1105^2 = 5^2 \\cdot 13^2 \\cdot 17^2$.\nEvery prime factor $p \\in \\{5, 13, 17\\}$ satisfies $p \\equiv 1 \\pmod 4$, so each splits in the Gaussian integers $\\mathbb{Z}[i]$ into two non-associate conjugate primes: $p = \\pi_p \\overline{\\pi}_p$.\nA solution $(x, y)$ corresponds to a Gaussian integer $z = x + yi$ with $z\\overline{z} = 5^2 \\cdot 13^2 \\cdot 17^2$.\nFor each prime $p \\in \\{5, 13, 17\\}$, we choose the exponent $a_p \\in \\{0, 1, 2\\}$ of $\\pi_p$ in $z$ (and $2 - a_p$ for $\\overline{\\pi}_p$), giving $3$ choices per prime, and there are $4$ units $\\{\\pm 1, \\pm i\\}$ in $\\mathbb{Z}[i]$.\nHence the total number of ordered integer pairs $(x, y)$ is $4 \\times 3 \\times 3 \\times 3 = 108$.`
      }
    ]
  }
};
