// 16 Comprehensive Mathematical Olympiad Exams (pillar: 'olympiad')
// A. 4 Full Olympiad Mock Papers (examType: 'syllabus'):
//    - exam-oly-smo-open-1 (10 Qs, 100m, 150m) & exam-oly-smo-open-2 (10 Qs, 100m, 150m)
//    - exam-oly-proof-1 (6 Qs x 15m = 90m, 240m) & exam-oly-proof-2 (6 Qs x 15m = 90m, 240m)
// B. 12 Topic Mastery Olympiad Exams (examType: 'topic', 6 modules x 2 papers A/B, 5 Qs x 10m = 50m, 90m)

export const OLYMPIAD_EXAMS = {
  // =========================================================================
  // A. FULL OLYMPIAD MOCK PAPERS (examType: 'syllabus')
  // =========================================================================

  'exam-oly-smo-open-1': {
    moduleId: 'exam-oly-smo-open-1',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'SMO Open Mock A',
    title: 'SMO Open Style — Mixed Short-Answer & Proof Paper A (10 Qs · 100 Marks)',
    durationMins: 150,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 8, topic: 'p-adic Valuation & LTE',
        prompt: `Find the largest integer $k$ such that $3^k$ divides $2026^{2025} - 1$.`,
        solution: `Since $2026 \\equiv 1 \\pmod 3$ and $3$ is an odd prime dividing $2026 - 1 = 2025$, the Lifting the Exponent (LTE) Lemma gives:\n$$v_3(2026^{2025} - 1) = v_3(2026 - 1) + v_3(2025) = 2\\,v_3(2025).$$\nFactoring $2025 = 81 \\times 25 = 3^4 \\times 5^2$, we obtain $v_3(2025) = 4$, so $k = 2 \\times 4 = 8$.`
      },
      {
        num: 2, marks: 8, topic: 'Algebraic Telescoping',
        prompt: `Evaluate the exact value of the sum\n$$S = \\sum_{k=1}^{50} \\frac{k}{k^4 + k^2 + 1}$$as a fraction in lowest terms.`,
        solution: `Factor the denominator via Sophie Germain's identity: $k^4 + k^2 + 1 = (k^2 + 1)^2 - k^2 = (k^2 - k + 1)(k^2 + k + 1)$.\nSince $(k^2 + k + 1) - (k^2 - k + 1) = 2k$, we have the partial-fraction decomposition\n$$\\frac{k}{k^4 + k^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{k^2 - k + 1} - \\frac{1}{k^2 + k + 1}\\right).$$\nWriting $f(k) = \\frac{1}{k^2 - k + 1}$, observe that $f(k+1) = \\frac{1}{(k+1)^2 - (k+1) + 1} = \\frac{1}{k^2 + k + 1}$.\nThus the sum telescopes:\n$$S = \\frac{1}{2}\\big(f(1) - f(51)\\big) = \\frac{1}{2}\\left(1 - \\frac{1}{50^2 + 50 + 1}\\right) = \\frac{1}{2}\\left(1 - \\frac{1}{2551}\\right) = \\frac{1275}{2551}.$$`
      },
      {
        num: 3, marks: 9, topic: 'Floor Functions & Counting Distinct Values',
        prompt: `How many distinct integers belong to the set\n$$\\left\\{ \\left\\lfloor \\frac{k^2}{2026} \\right\\rfloor : k \\in \\{1, 2, \\dots, 2026\\} \\right\\}?$$`,
        solution: `Let $a_k = \\frac{k^2}{2026}$. The gap between consecutive terms is $a_{k+1} - a_k = \\frac{2k + 1}{2026}$.\n- For $1 \\le k \\le 1012$, $2k + 1 \\le 2025 < 2026$, so $a_{k+1} - a_k < 1$. Hence $\\lfloor a_k \\rfloor$ increases by at most $1$ at each step and attains EVERY integer from $\\lfloor a_1 \\rfloor = 0$ up to $\\lfloor a_{1013} \\rfloor = \\lfloor 1013^2 / 2026 \\rfloor = \\lfloor 1013/2 \\rfloor = 506$. This yields $507$ distinct integers ($0, 1, \\dots, 506$).\n- For $1013 \\le k \\le 2025$, $2k + 1 \\ge 2027 > 2026$, so $a_{k+1} - a_k > 1$. Hence $\\lfloor a_k \\rfloor$ is strictly increasing on $1013 \\le k \\le 2026$, producing $2026 - 1013 = 1013$ additional distinct integers (for $k = 1014, \\dots, 2026$).\nTherefore, the total number of distinct integers is $507 + 1013 = 1520$.`
      },
      {
        num: 4, marks: 9, topic: 'Combinatorics & Parity Generating Functions',
        prompt: `Find the number of sequences $(a_1, a_2, \\dots, a_8)$ with each $a_i \\in \\{0, 1, 2\\}$ that contain an even number of $0$s.`,
        solution: `Consider the polynomial $P(x) = (x + 2)^8 = \\sum_{k=0}^8 \\binom{8}{k} 2^{8-k} x^k$, where the coefficient of $x^k$ counts sequences with exactly $k$ zeros (each non-zero entry has $2$ choices: $1$ or $2$).\nThe sum of coefficients of even powers of $x$ is\n$$\\frac{P(1) + P(-1)}{2} = \\frac{3^8 + 1^8}{2} = \\frac{6561 + 1}{2} = 3281.$$`
      },
      {
        num: 5, marks: 10, topic: 'Triangle Geometry & Angle Bisector Theorem',
        prompt: `In $\\triangle ABC$, the side lengths are $AB = 13$, $BC = 14$, and $CA = 15$. Let $D$ be the point on side $BC$ such that $AD$ bisects $\\angle BAC$, and let $E$ be the foot of the altitude from $A$ to $BC$. Find the exact area of $\\triangle ADE$.`,
        solution: `The semiperimeter of $\\triangle ABC$ is $s = \\frac{13 + 14 + 15}{2} = 21$. By Heron's formula,\n$$[ABC] = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84.$$\nHence the altitude to $BC$ has length $AE = \\frac{2[ABC]}{BC} = \\frac{168}{14} = 12$.\nIn right triangle $\\triangle AEB$, $BE = \\sqrt{13^2 - 12^2} = 5$ (and $EC = 9$, consistent with $9^2 + 12^2 = 15^2$).\nBy the Angle Bisector Theorem, $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{13}{15}$, so $BD = 14 \\cdot \\frac{13}{28} = 6.5$.\nTherefore $ED = BD - BE = 6.5 - 5 = 1.5$, and\n$$[ADE] = \\frac{1}{2} \\cdot ED \\cdot AE = \\frac{1}{2} \\cdot \\frac{3}{2} \\cdot 12 = 9.$$`
      },
      {
        num: 6, marks: 10, topic: 'Trigonometric Sums & Cyclotomic Polynomials',
        prompt: `(a) [4m] Find the exact value of $\\cos\\frac{\\pi}{7} - \\cos\\frac{2\\pi}{7} + \\cos\\frac{3\\pi}{7}$.\n(b) [6m] Find the exact value of $\\sec\\frac{\\pi}{7} - \\sec\\frac{2\\pi}{7} + \\sec\\frac{3\\pi}{7}$.`,
        solution: `(a) Let $S = \\cos\\frac{\\pi}{7} - \\cos\\frac{2\\pi}{7} + \\cos\\frac{3\\pi}{7}$. Multiply by $2\\sin\\frac{\\pi}{7}$ and use product-to-sum:\n$$2S\\sin\\frac{\\pi}{7} = \\sin\\frac{2\\pi}{7} - \\left(\\sin\\frac{3\\pi}{7} - \\sin\\frac{\\pi}{7}\\right) + \\left(\\sin\\frac{4\\pi}{7} - \\sin\\frac{2\\pi}{7}\\right) = \\sin\\frac{\\pi}{7} + \\left(\\sin\\frac{4\\pi}{7} - \\sin\\frac{3\\pi}{7}\\right).$$\nSince $\\sin\\frac{4\\pi}{7} = \\sin\\frac{3\\pi}{7}$, this simplifies to $2S\\sin\\frac{\\pi}{7} = \\sin\\frac{\\pi}{7} \\implies S = \\frac{1}{2}$.\n(b) Observe that $x_1 = \\cos\\frac{\\pi}{7}$, $x_2 = -\\cos\\frac{2\\pi}{7} = \\cos\\frac{5\\pi}{7}$, $x_3 = \\cos\\frac{3\\pi}{7}$ are the three roots of $\\cos 4\\theta + \\cos 3\\theta = 0$ with $\\theta \\neq \\pi$.\nExpanding $\\cos 4\\theta + \\cos 3\\theta = (8x^4 - 8x^2 + 1) + (4x^3 - 3x) = (x + 1)(8x^3 - 4x^2 - 4x + 1) = 0$.\nThus $x_1, x_2, x_3$ are the roots of $8x^3 - 4x^2 - 4x + 1 = 0$. Setting $y = 1/x$ gives $y^3 - 4y^2 - 4y + 8 = 0$.\nBy Vieta's formulas, $\\sec\\frac{\\pi}{7} - \\sec\\frac{2\\pi}{7} + \\sec\\frac{3\\pi}{7} = y_1 + y_2 + y_3 = 4$.`
      },
      {
        num: 7, marks: 11, topic: 'Polynomial Symmetry & Monotonicity',
        prompt: `Real numbers $a$ and $b$ satisfy\n$$a^3 - 3a^2 + 5a = 17 \\quad \\text{and} \\quad b^3 - 3b^2 + 5b = -11.$$\nFind the exact value of $a + b$.`,
        solution: `Depress the cubic by shifting $x = t + 1$:\n$$x^3 - 3x^2 + 5x = (x - 1)^3 + 2(x - 1) + 3.$$\nThus the two equations rewrite as\n$$(a - 1)^3 + 2(a - 1) = 14 \\quad \\text{and} \\quad (b - 1)^3 + 2(b - 1) = -14.$$\nLet $f(t) = t^3 + 2t$. Since $f'(t) = 3t^2 + 2 > 0$ for all $t \\in \\mathbb{R}$, $f$ is strictly increasing (hence injective), and $f(-t) = -f(t)$ is odd.\nTherefore $f(a - 1) = 14 = -f(b - 1) = f(1 - b)$, which implies $a - 1 = 1 - b$, so $a + b = 2$.`
      },
      {
        num: 8, marks: 11, topic: 'Modular Arithmetic & Carmichael / Euler',
        prompt: `Find the last three digits of $7^{2026}$.`,
        solution: `We compute $7^{2026} \\pmod{1000}$. Notice $7^4 = 2401 \\equiv 401 \\pmod{1000}$.\nRaising to the 5th power by the Binomial Theorem:\n$$7^{20} \\equiv (1 + 400)^5 \\equiv 1 + 5(400) + 10(400)^2 \\equiv 1 + 2000 \\equiv 1 \\pmod{1000}.$$\nSince $2026 = 20 \\times 101 + 6$, we have\n$$7^{2026} \\equiv 7^6 = 7^4 \\cdot 7^2 \\equiv 401 \\cdot 49 = 19649 \\equiv 649 \\pmod{1000}.$$\nHence the last three digits are $649$.`
      },
      {
        num: 9, marks: 12, topic: 'Graph Theory — Tournaments & Extremal Principle',
        prompt: `In a round-robin tournament with $n \\ge 3$ players, every pair of players plays exactly one match and there are no draws. Prove that there exists a player $P$ such that for every other player $Q$, either $P$ defeated $Q$, or there exists a third player $R$ such that $P$ defeated $R$ and $R$ defeated $Q$.`,
        solution: `Choose a player $P$ who won the maximum number of matches (if there is a tie, pick any such player). Let $W$ be the set of players whom $P$ defeated, so $|W| = d^+(P)$.\nSuppose for contradiction that some player $Q \\neq P$ is neither in $W$ nor defeated by any player in $W$.\nSince $Q \\notin W$, $Q$ must have defeated $P$. Furthermore, since no player in $W$ defeated $Q$, $Q$ must have defeated EVERY player in $W$.\nThus $Q$ defeated all elements of $W \\cup \\{P\\}$, giving $d^+(Q) \\ge |W| + 1 = d^+(P) + 1$, contradicting the maximality of $d^+(P)$.\nHence $P$ has the desired property.`
      },
      {
        num: 10, marks: 12, topic: 'Olympiad Inequalities — Substitution & Cauchy-Schwarz',
        prompt: `Let $a, b, c$ be positive real numbers such that $abc = 1$. Prove that\n$$\\frac{1}{a^3(b + c)} + \\frac{1}{b^3(c + a)} + \\frac{1}{c^3(a + b)} \\ge \\frac{3}{2}.$$`,
        solution: `Substitute $x = \\frac{1}{a}$, $y = \\frac{1}{b}$, $z = \\frac{1}{c}$. Then $x, y, z > 0$ and $xyz = 1$.\nEach term transforms as\n$$\\frac{1}{a^3(b + c)} = \\frac{x^3}{\\frac{1}{y} + \\frac{1}{z}} = \\frac{x^3 yz}{y + z} = \\frac{x^2(xyz)}{y + z} = \\frac{x^2}{y + z}.$$\nBy the Cauchy-Schwarz inequality in Engel (Titu's Lemma) form:\n$$\\frac{x^2}{y + z} + \\frac{y^2}{z + x} + \\frac{z^2}{x + y} \\ge \\frac{(x + y + z)^2}{2(x + y + z)} = \\frac{x + y + z}{2}.$$\nFinally, by AM-GM, $x + y + z \\ge 3\\sqrt[3]{xyz} = 3$, so the sum is at least $\\frac{3}{2}$, with equality iff $a = b = c = 1$.`
      }
    ]
  },

  'exam-oly-smo-open-2': {
    moduleId: 'exam-oly-smo-open-2',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'SMO Open Mock B',
    title: 'SMO Open Style — Mixed Short-Answer & Proof Paper B (10 Qs · 100 Marks)',
    durationMins: 150,
    totalMarks: 100,
    questions: [
      {
        num: 1, marks: 8, topic: 'Wilson Theorem & Modular Inverses',
        prompt: `Given that $2027$ is a prime number, find the remainder when $2024! + 2023!$ is divided by $2027$.`,
        solution: `By Wilson's Theorem, $2026! \\equiv -1 \\pmod{2027}$.\nExpand $2026! = 2026 \\cdot 2025 \\cdot 2024 \\cdot 2023! \\equiv (-1)(-2)(-3) \\cdot 2023! = -6 \\cdot 2023! \\pmod{2027}$, so $6 \\cdot 2023! \\equiv 1 \\pmod{2027}$.\nNow $2024! + 2023! = 2025 \\cdot 2023! \\equiv (-2) \\cdot 2023! \\pmod{2027}$.\nLet $r = 2024! + 2023!$. Then $3r \\equiv -6 \\cdot 2023! \\equiv -1 \\pmod{2027}$.\nSince $3 \\times 1351 = 4053 = 2 \\times 2027 - 1 \\equiv -1 \\pmod{2027}$, we conclude $r \\equiv 1351 \\pmod{2027}$.`
      },
      {
        num: 2, marks: 8, topic: 'Periodic Recurrences & Möbius Transformations',
        prompt: `A sequence $(a_n)_{n \\ge 1}$ is defined by $a_1 = 2$ and\n$$a_{n+1} = \\frac{a_n - 1}{a_n + 1} \\quad \\text{for all } n \\ge 1.$$\nFind the exact value of $a_{2026}$.`,
        solution: `Compute the initial terms directly:\n$a_1 = 2$, $a_2 = \\frac{2 - 1}{2 + 1} = \\frac{1}{3}$, $a_3 = \\frac{\\frac{1}{3} - 1}{\\frac{1}{3} + 1} = -\\frac{1}{2}$, $a_4 = \\frac{-\\frac{1}{2} - 1}{-\\frac{1}{2} + 1} = -3$, $a_5 = \\frac{-3 - 1}{-3 + 1} = 2 = a_1$.\n(Equivalently, setting $a_n = \\tan\\theta_n$ gives $a_{n+1} = \\tan(\\theta_n - \\frac{\\pi}{4})$, which has period $4$.)\nSince $2026 \\equiv 2 \\pmod 4$, we obtain $a_{2026} = a_2 = \\frac{1}{3}$.`
      },
      {
        num: 3, marks: 9, topic: 'Algebraic Conjugates & Floor Function',
        prompt: `Find the exact integer value of $\\left\\lfloor (2 + \\sqrt{3})^6 \\right\\rfloor$.`,
        solution: `Let $\\alpha = 2 + \\sqrt{3}$ and $\\beta = 2 - \\sqrt{3}$. Notice that $\\alpha^6 + \\beta^6$ is an integer:\n$$\\alpha^6 + \\beta^6 = 2\\left(\\binom{6}{0}2^6 + \\binom{6}{2}2^4 \\cdot 3 + \\binom{6}{4}2^2 \\cdot 9 + \\binom{6}{6} \\cdot 27\\right)$$\n$$= 2(64 + 15 \\cdot 48 + 15 \\cdot 36 + 27) = 2(64 + 720 + 540 + 27) = 2(1351) = 2702.$$\nSince $0 < 2 - \\sqrt{3} < 1$, we have $0 < \\beta^6 < 1$, so $2701 < \\alpha^6 = 2702 - \\beta^6 < 2702$.\nTherefore $\\left\\lfloor (2 + \\sqrt{3})^6 \\right\\rfloor = 2701$.`
      },
      {
        num: 4, marks: 9, topic: 'Roots of Unity Filter',
        prompt: `Find the number of subsets of $\\{1, 2, \\dots, 12\\}$ (including the empty set) whose elements sum to a multiple of $3$.`,
        solution: `Consider $F(x) = \\prod_{k=1}^{12} (1 + x^k)$, where the coefficient of $x^s$ counts subsets with sum $s$.\nLet $\\omega = e^{2\\pi i/3}$. By the roots-of-unity filter, the required count is $\\frac{1}{3}\\big(F(1) + F(\\omega) + F(\\omega^2)\\big)$.\nClearly $F(1) = 2^{12} = 4096$.\nFor $F(\\omega)$, group factors in blocks of $3$: $(1 + \\omega)(1 + \\omega^2)(1 + 1) = (1 + \\omega + \\omega^2 + 1) \\cdot 2 = 1 \\cdot 2 = 2$.\nSince there are $4$ blocks of $3$ in $\\{1, \\dots, 12\\}$, $F(\\omega) = 2^4 = 16$, and similarly $F(\\omega^2) = 16$.\nThus the number of valid subsets is $\\frac{4096 + 16 + 16}{3} = \\frac{4128}{3} = 1376$.`
      },
      {
        num: 5, marks: 10, topic: 'Circle Geometry — Perpendicular Chords',
        prompt: `In a circle of radius $5$ and centre $O$, two perpendicular chords $AB$ and $CD$ intersect at an interior point $P$ with $OP = 3$.\n(a) [5m] Find the exact value of $AB^2 + CD^2$.\n(b) [5m] Find the exact value of $AP^2 + BP^2 + CP^2 + DP^2$.`,
        solution: `(a) Let $M$ and $N$ be the midpoints of $AB$ and $CD$, and let $d_1 = OM$, $d_2 = ON$. Since $AB \\perp CD$, $OMPN$ is a rectangle, so $d_1^2 + d_2^2 = OP^2 = 9$.\nBy Pythagoras, $AB^2 = 4(R^2 - d_1^2)$ and $CD^2 = 4(R^2 - d_2^2)$. Summing:\n$$AB^2 + CD^2 = 8R^2 - 4(d_1^2 + d_2^2) = 8(25) - 4(9) = 164.$$\n(b) Write $AP = AM + MP$ and $BP = AM - MP$ (up to order), so $AP^2 + BP^2 = 2AM^2 + 2MP^2 = 2(R^2 - d_1^2) + 2d_2^2$.\nSimilarly, $CP^2 + DP^2 = 2(R^2 - d_2^2) + 2d_1^2$.\nAdding the two equations cancels $d_1^2$ and $d_2^2$ completely:\n$$AP^2 + BP^2 + CP^2 + DP^2 = 4R^2 = 100.$$`
      },
      {
        num: 6, marks: 10, topic: 'Trigonometric Polynomials & Vieta',
        prompt: `Find the exact value of $\\tan^2 20^\\circ + \\tan^2 40^\\circ + \\tan^2 80^\\circ$.`,
        solution: `For $\\theta \\in \\{20^\\circ, 40^\\circ, 80^\\circ\\}$, we have $3\\theta \\in \\{60^\\circ, 120^\\circ, 240^\\circ\\}$, so $\\tan^2(3\\theta) = 3$.\nLet $t = \\tan\\theta$. From $\\tan 3\\theta = \\frac{3t - t^3}{1 - 3t^2}$, squaring gives\n$$(3t - t^3)^2 = 3(1 - 3t^2)^2 \\implies t^6 - 6t^4 + 9t^2 = 3 - 18t^2 + 27t^4 \\implies t^6 - 33t^4 + 27t^2 - 3 = 0.$$\nThus $u_1 = \\tan^2 20^\\circ$, $u_2 = \\tan^2 40^\\circ$, $u_3 = \\tan^2 80^\\circ$ are the three distinct roots of the cubic $u^3 - 33u^2 + 27u - 3 = 0$.\nBy Vieta's formulas, $\\tan^2 20^\\circ + \\tan^2 40^\\circ + \\tan^2 80^\\circ = 33$.`
      },
      {
        num: 7, marks: 11, topic: 'Functional Equations — Finite Group Orbit',
        prompt: `Find all functions $f: \\mathbb{R} \\setminus \\{0, 1\\} \\to \\mathbb{R}$ satisfying\n$$f(x) + f\\!\\left(\\frac{1}{1 - x}\\right) = x$$\nfor all $x \\in \\mathbb{R} \\setminus \\{0, 1\\}$.`,
        solution: `Let $g(x) = \\frac{1}{1 - x}$. Notice that $g(g(x)) = \\frac{x - 1}{x}$ and $g(g(g(x))) = x$, forming a $3$-cycle on $\\mathbb{R} \\setminus \\{0, 1\\}$.\nApplying the given equation to $x$, $\\frac{1}{1-x}$, and $\\frac{x-1}{x}$ yields the linear system:\n1. $f(x) + f\\!\\left(\\frac{1}{1-x}\\right) = x$\n2. $f\\!\\left(\\frac{1}{1-x}\\right) + f\\!\\left(\\frac{x-1}{x}\\right) = \\frac{1}{1-x}$\n3. $f\\!\\left(\\frac{x-1}{x}\\right) + f(x) = \\frac{x-1}{x}$\nTaking $(1) - (2) + (3)$ gives\n$$2f(x) = x - \\frac{1}{1 - x} + \\frac{x - 1}{x} \\implies f(x) = \\frac{1}{2}\\left(x - \\frac{1}{1-x} + 1 - \\frac{1}{x}\\right) = \\frac{x^3 - x + 1}{2x(x - 1)}.$$\nDirect substitution confirms this unique function satisfies the equation for all $x \\neq 0, 1$.`
      },
      {
        num: 8, marks: 11, topic: 'Diophantine Equations in Primes',
        prompt: `Find all pairs of prime numbers $(p, q)$ such that $p^2 - 2q^2 = 1$.`,
        solution: `Rewrite as $(p - 1)(p + 1) = 2q^2$.\nIf $p = 2$, then $2q^2 = 3$, impossible. Thus $p$ is an odd prime, so both $p - 1$ and $p + 1$ are even, and one of them is divisible by $4$.\nHence $8 \\mid (p - 1)(p + 1) = 2q^2$, which forces $4 \\mid q^2$, so $2 \\mid q$.\nSince $q$ is prime, $q = 2$. Substituting back gives $p^2 = 2(4) + 1 = 9 \\implies p = 3$.\nTherefore the unique prime solution is $(p, q) = (3, 2)$.`
      },
      {
        num: 9, marks: 12, topic: 'Combinatorics — Pigeonhole Principle on Grids',
        prompt: `Each cell of a $3 \\times 7$ rectangular grid is coloured either black or white. Prove that there exist two rows and two columns whose four intersection cells all have the same colour.`,
        solution: `Each of the $7$ columns contains $3$ cells, so in every column at least $2$ cells share a colour (call this the column's majority colour).\nSince there are $7$ columns and only $2$ colours, by the Pigeonhole Principle at least $\\lceil 7/2 \\rceil = 4$ columns have the same majority colour — without loss of generality, black.\nIn each of these $4$ columns, choose a pair of rows containing black cells. Since there are only $\\binom{3}{2} = 3$ possible pairs of rows and $4$ columns, by the Pigeonhole Principle two of these columns share the exact same pair of rows with black cells.\nThe $4$ intersection cells of those two rows and two columns are all black.`
      },
      {
        num: 10, marks: 12, topic: 'Inequalities — Tangent Line Method',
        prompt: `Let $a, b, c$ be positive real numbers such that $a + b + c = 3$. Prove that\n$$\\frac{a}{a^2 + 2} + \\frac{b}{b^2 + 2} + \\frac{c}{c^2 + 2} \\le 1.$$`,
        solution: `We claim that for every real $x > 0$,\n$$\\frac{x}{x^2 + 2} \\le \\frac{x + 2}{9}.$$\nIndeed, cross-multiplying (since $x^2 + 2 > 0$), this is equivalent to\n$$9x \\le (x + 2)(x^2 + 2) = x^3 + 2x^2 + 2x + 4 \\iff x^3 + 2x^2 - 7x + 4 \\ge 0 \\iff (x - 1)^2(x + 4) \\ge 0,$$\nwhich is manifestly true for all $x > 0$.\nSumming this inequality over $x = a, b, c$ gives\n$$\\sum_{\\text{cyc}} \\frac{a}{a^2 + 2} \\le \\frac{(a + b + c) + 6}{9} = \\frac{3 + 6}{9} = 1,$$\nwith equality if and only if $a = b = c = 1$.`
      }
    ]
  },

  'exam-oly-proof-1': {
    moduleId: 'exam-oly-proof-1',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'Olympiad Proof A',
    title: 'IMO / BMO / Putnam Style — Full Proof Paper A (6 Qs · 90 Marks)',
    durationMins: 240,
    totalMarks: 90,
    questions: [
      {
        num: 1, marks: 15, topic: 'Number Theory — Multiplicative Order & Smallest Prime',
        prompt: `Find all positive integers $n$ such that $n$ divides $2^n - 1$.`,
        solution: `The only solution is $n = 1$.\nClearly $n = 1$ works since $1 \\mid 1$. Suppose for contradiction that $n > 1$ satisfies $n \\mid 2^n - 1$.\nSince $2^n - 1$ is odd, $n$ must be odd. Let $p$ be the smallest prime factor of $n$; then $p \\ge 3$ and $2^n \\equiv 1 \\pmod p$.\nLet $d = \\operatorname{ord}_p(2)$ be the smallest positive integer with $2^d \\equiv 1 \\pmod p$.\nThen $d \\mid n$, and by Fermat's Little Theorem $2^{p-1} \\equiv 1 \\pmod p$, so $d \\mid p - 1$.\nHence $d \\mid \\gcd(n, p - 1)$. However, every prime factor of $n$ is at least $p$, whereas every prime factor of $p - 1$ is strictly less than $p$.\nTherefore $\\gcd(n, p - 1) = 1$, forcing $d = 1$. This means $p \\mid 2^1 - 1 = 1$, a contradiction. Thus $n = 1$ is the unique solution.`
      },
      {
        num: 2, marks: 15, topic: 'Functional Equations — Bijectivity & Additivity',
        prompt: `Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that\n$$f\\big(x^2 + f(y)\\big) = y + f(x)^2$$\nfor all $x, y \\in \\mathbb{R}$.`,
        solution: `The only solution is $f(x) = x$ for all $x \\in \\mathbb{R}$.\nLet $P(x, y)$ denote the assertion $f(x^2 + f(y)) = y + f(x)^2$, and set $c = f(0)$.\n1. **Bijectivity**: $P(0, y)$ gives $f(f(y)) = y + c^2$. As $y$ varies over $\\mathbb{R}$, $y + c^2$ covers $\\mathbb{R}$, so $f$ is surjective; if $f(y_1) = f(y_2)$, then $y_1 + c^2 = f(f(y_1)) = f(f(y_2)) = y_2 + c^2 \\implies y_1 = y_2$, so $f$ is injective.\n2. **Show $c = 0$**: Applying $f$ to $P(x, y)$ gives $f(y + f(x)^2) = f(f(x^2 + f(y))) = x^2 + f(y) + c^2$. Since $f$ is surjective, pick $x_0$ with $f(x_0) = 0$. Substituting $x = x_0$ gives $f(y) = x_0^2 + f(y) + c^2 \\implies x_0^2 + c^2 = 0$, so $x_0 = c = 0$. Hence $f(0) = 0$ and $f(f(y)) = y$.\n3. **Monotonicity & Additivity**: Replacing $y$ by $f(y)$ in $P(x, y)$ yields $f(x^2 + y) = f(y) + f(x)^2$. Putting $y = 0$ gives $f(x^2) = f(x)^2 \\ge 0$, so $f(t) \\ge 0$ for all $t \\ge 0$, and $f(x^2 + y) = f(x^2) + f(y)$.\nThus for any $a \\ge 0$ and $b \\in \\mathbb{R}$, $f(a + b) = f(a) + f(b)$, which also implies $f$ is non-decreasing (hence strictly increasing by injectivity) and $f(-a) = -f(a)$ (setting $b = -a$). Therefore $f$ is additive on all of $\\mathbb{R}$.\n4. **Conclusion**: An additive, monotone function on $\\mathbb{R}$ must have the form $f(x) = kx$. Substituting into $P(x, y)$ gives $k(x^2 + ky) = y + k^2x^2 \\implies k = k^2 = 1$. Hence $f(x) = x$, which clearly satisfies the equation.`
      },
      {
        num: 3, marks: 15, topic: 'Extremal Graph Theory — Mantel Theorem',
        prompt: `Let $G$ be a simple graph with $n \\ge 3$ vertices and strictly more than $\\left\\lfloor \\frac{n^2}{4} \\right\\rfloor$ edges. Prove that $G$ contains a triangle (three pairwise adjacent vertices).`,
        solution: `We prove by strong induction on $n$ that any triangle-free simple graph on $n$ vertices has at most $\\lfloor n^2/4 \\rfloor$ edges.\n**Base cases**: For $n = 1$, $0 \\le 0$; for $n = 2$, at most $1 = \\lfloor 4/4 \\rfloor$ edge.\n**Inductive step**: Let $G$ be a triangle-free graph on $n \\ge 3$ vertices. If $G$ has no edges, $0 \\le \\lfloor n^2/4 \\rfloor$ holds trivially. Otherwise, pick an edge $uv \\in E(G)$.\nBecause $G$ is triangle-free, $u$ and $v$ have NO common neighbours; every vertex $w \\in V(G) \\setminus \\{u, v\\}$ is adjacent to at most one of $u$ and $v$.\nThus the number of edges incident to $u$ or $v$ (counting $uv$ once) is at most $(n - 2) + 1 = n - 1$.\nDeleting $u$ and $v$ leaves a triangle-free graph $G'$ on $n - 2$ vertices, which by the inductive hypothesis has at most $\\lfloor (n-2)^2/4 \\rfloor$ edges.\nHence the total number of edges in $G$ is at most\n$$\\left\\lfloor \\frac{(n - 2)^2}{4} \\right\\rfloor + (n - 1) = \\left\\lfloor \\frac{n^2 - 4n + 4 + 4n - 4}{4} \\right\\rfloor = \\left\\lfloor \\frac{n^2}{4} \\right\\rfloor.$$\nBy contraposition, any graph with more than $\\lfloor n^2/4 \\rfloor$ edges must contain a triangle.`
      },
      {
        num: 4, marks: 15, topic: 'Euclidean Geometry — Orthocentre Reflections',
        prompt: `Let $ABC$ be an acute triangle with orthocentre $H$, circumcentre $O$, and circumcircle $\\Gamma$. Let $M$ be the midpoint of $BC$.\n(a) [7m] Prove that the reflection $H_1$ of $H$ across the line $BC$ lies on $\\Gamma$.\n(b) [8m] Prove that the reflection $H_2$ of $H$ across the point $M$ is diametrically opposite to $A$ on $\\Gamma$.`,
        solution: `(a) Let $D, E$ be the feet of the altitudes from $A, B$ to $BC, CA$ respectively. In right triangles $\\triangle BDC$ and $\\triangle AEB$, we have $\\angle HBD = 90^\\circ - C$ and $\\angle HCD = 90^\\circ - B$, so $\\angle BHC = 180^\\circ - (90^\\circ - C) - (90^\\circ - B) = B + C = 180^\\circ - A$.\nReflecting $H$ across $BC$ gives $\\triangle BH_1C \\cong \\triangle BHC$, so $\\angle BH_1C = \\angle BHC = 180^\\circ - A$.\nSince $A$ and $H_1$ lie on opposite sides of $BC$ and $\\angle BAC + \\angle BH_1C = 180^\\circ$, quadrilateral $ABH_1C$ is cyclic, hence $H_1 \\in \\Gamma$.\n(b) Let $A'$ be the antipode of $A$ on $\\Gamma$. Since $AA'$ is a diameter, $\\angle ABA' = \\angle ACA' = 90^\\circ$, so $BA' \\perp AB$ and $CA' \\perp AC$.\nMeanwhile, $CH \\perp AB$ and $BH \\perp AC$. Therefore $BA' \\parallel CH$ and $CA' \\parallel BH$, making $HB A' C$ a parallelogram.\nThe diagonals $BC$ and $HA'$ of a parallelogram bisect each other; hence $M$ (the midpoint of $BC$) is also the midpoint of $HA'$. Thus $H_2 = A'$ is the antipode of $A$ on $\\Gamma$.`
      },
      {
        num: 5, marks: 15, topic: 'Infinite Descent on Cubic Diophantine',
        prompt: `Prove that the equation\n$$x^3 + 2y^3 + 4z^3 = 6xyz$$\nhas no solutions in integers $(x, y, z)$ other than $(0, 0, 0)$.`,
        solution: `Suppose for contradiction that a nonzero integer solution exists. Among all nonzero integer solutions $(x, y, z)$, choose one minimising $|x| + |y| + |z| > 0$.\nReducing the equation modulo $2$ gives $x^3 \\equiv 0 \\pmod 2$, so $x$ is even; write $x = 2x_1$ for $x_1 \\in \\mathbb{Z}$.\nSubstituting into the equation and dividing by $2$ yields:\n$$4x_1^3 + y^3 + 2z^3 = 6x_1 y z.$$\nReducing modulo $2$ now gives $y^3 \\equiv 0 \\pmod 2$, so $y = 2y_1$. Substituting and dividing by $2$ gives:\n$$2x_1^3 + 4y_1^3 + z^3 = 6x_1 y_1 z.$$\nReducing modulo $2$ once more gives $z^3 \\equiv 0 \\pmod 2$, so $z = 2z_1$. Substituting and dividing by $2$ gives:\n$$x_1^3 + 2y_1^3 + 4z_1^3 = 6x_1 y_1 z_1.$$\nThus $(x_1, y_1, z_1)$ is also a nonzero integer solution with $|x_1| + |y_1| + |z_1| = \\frac{1}{2}(|x| + |y| + |z|) < |x| + |y| + |z|$, contradicting minimality.\nHence $(0, 0, 0)$ is the unique integer solution.`
      },
      {
        num: 6, marks: 15, topic: 'Integer Polynomials & Divisibility',
        prompt: `Let $P(x)$ be a polynomial with integer coefficients such that $P(a) = P(b) = P(c) = P(d) = 5$ for four distinct integers $a, b, c, d$.\n(a) [8m] Prove that there is no integer $k$ such that $P(k) = 8$.\n(b) [7m] Find the smallest integer $m > 5$ for which there exists a polynomial $P(x)$ with integer coefficients, four distinct integers $a, b, c, d$ with $P(a) = P(b) = P(c) = P(d) = 5$, and an integer $k$ with $P(k) = m$. Justify your answer completely.`,
        solution: `(a) Since $P(x) - 5$ is an integer polynomial with distinct integer roots $a, b, c, d$, the Factor Theorem in $\\mathbb{Z}[x]$ gives\n$$P(x) - 5 = (x - a)(x - b)(x - c)(x - d)Q(x)$$\nfor some $Q(x) \\in \\mathbb{Z}[x]$.\nIf $P(k) = 8$ for some integer $k$, then $(k - a)(k - b)(k - c)(k - d)Q(k) = 3$.\nThus $k - a, k - b, k - c, k - d$ are four distinct integer divisors of $3$. The only integer divisors of $3$ are $\\{-3, -1, 1, 3\\}$, so these four factors must be $-3, -1, 1, 3$ in some order.\nHowever, their product is $(-3)(-1)(1)(3) = 9$, which does not divide $3$. Contradiction!\n(b) For any integer $k$ with $P(k) = m > 5$, $m - 5 = (k - a)(k - b)(k - c)(k - d)Q(k)$ is a positive multiple of the product of four distinct nonzero integers.\nThe smallest possible absolute value of a product of four distinct nonzero integers is $|-2 \\cdot (-1) \\cdot 1 \\cdot 2| = 4$.\nHence $m - 5 \\ge 4 \\implies m \\ge 9$.\nEquality $m = 9$ is achieved by $P(x) = (x + 2)(x + 1)(x - 1)(x - 2) + 5$, where $P(-2) = P(-1) = P(1) = P(2) = 5$ and $P(0) = 4 + 5 = 9$. Thus the smallest such $m$ is $9$.`
      }
    ]
  },

  'exam-oly-proof-2': {
    moduleId: 'exam-oly-proof-2',
    pillar: 'olympiad',
    examType: 'syllabus',
    code: 'Olympiad Proof B',
    title: 'Creative & Rare Olympiad Weapons — Proof Paper B (6 Qs · 90 Marks)',
    durationMins: 240,
    totalMarks: 90,
    questions: [
      {
        num: 1, marks: 15, topic: 'Vieta Jumping (IMO 1988 P6)',
        prompt: `Let $a$ and $b$ be positive integers such that $ab + 1$ divides $a^2 + b^2$. Prove that\n$$\\frac{a^2 + b^2}{ab + 1}$$\nis the square of an integer.`,
        solution: `Suppose for contradiction that $k = \\frac{a^2 + b^2}{ab + 1}$ is a positive integer that is NOT a perfect square.\nAmong all pairs of positive integers $(a, b)$ satisfying $a^2 + b^2 = k(ab + 1)$, choose one minimising $a + b$, and without loss of generality assume $a \\ge b$.\nFix $b$ and view the equation as a quadratic in $x$: $x^2 - kbx + (b^2 - k) = 0$. One root is $x_1 = a$; let the other root be $x_2$.\nBy Vieta's formulas, $x_2 = kb - a \\in \\mathbb{Z}$ and $x_2 = \\frac{b^2 - k}{a}$.\n- **Can $x_2 = 0$?** If $x_2 = 0$, then $b^2 = k$, contradicting that $k$ is not a square.\n- **Can $x_2 < 0$?** If $x_2 \\le -1$, then since $b \\ge 1$ and $k \\ge 1$, we have $0 = x_2^2 - kbx_2 + b^2 - k \\ge 1 + k(1) + b^2 - k = b^2 + 1 > 0$, impossible!\nHence $x_2 \\ge 1$ is a positive integer. Finally, since $a \\ge b$ and $k > 0$,\n$$x_2 = \\frac{b^2 - k}{a} < \\frac{b^2}{a} \\le \\frac{a^2}{a} = a,$$\nso $(x_2, b)$ is a positive integer solution with $x_2 + b < a + b$, contradicting the minimality of $a + b$. Thus $k$ must be a perfect square.`
      },
      {
        num: 2, marks: 15, topic: 'Probabilistic Method — Caro-Wei Theorem',
        prompt: `Let $G = (V, E)$ be a simple graph, and for each vertex $v \\in V$, let $d(v)$ denote its degree. Prove that $G$ contains an independent set (a subset of vertices with no edges between them) of size at least\n$$\\sum_{v \\in V} \\frac{1}{d(v) + 1}.$$`,
        solution: `Choose a uniformly random permutation $\\pi$ of the vertex set $V$.\nDefine a subset $I \\subseteq V$ by placing a vertex $v$ in $I$ if and only if $v$ appears BEFORE all $d(v)$ of its neighbours in the ordering $\\pi$.\nFirst, $I$ is an independent set: for any edge $uv \\in E$, one of $u, v$ must appear after the other in $\\pi$, so they cannot both belong to $I$.\nSecond, for each fixed vertex $v \\in V$, consider the $d(v) + 1$ vertices consisting of $v$ and its $d(v)$ neighbours. In a uniformly random permutation, each of these $d(v) + 1$ vertices is equally likely to appear first among them, so\n$$\\mathbb{P}(v \\in I) = \\frac{1}{d(v) + 1}.$$\nBy linearity of expectation,\n$$\\mathbb{E}[|I|] = \\sum_{v \\in V} \\mathbb{P}(v \\in I) = \\sum_{v \\in V} \\frac{1}{d(v) + 1}.$$\nTherefore there exists at least one permutation $\\pi$ whose corresponding independent set $I$ satisfies $|I| \\ge \\sum_{v \\in V} \\frac{1}{d(v) + 1}$.`
      },
      {
        num: 3, marks: 15, topic: 'Geometric Inversion — Four Tangent Circles',
        prompt: `Four circles $\\omega_1, \\omega_2, \\omega_3, \\omega_4$ in the plane are externally tangent in cyclic order: $\\omega_1$ is tangent to $\\omega_2$ at $A$, $\\omega_2$ to $\\omega_3$ at $B$, $\\omega_3$ to $\\omega_4$ at $C$, and $\\omega_4$ to $\\omega_1$ at $D$. Prove that the four points $A, B, C, D$ lie on a common circle or a common straight line.`,
        solution: `Apply an inversion centred at $A$ with arbitrary positive radius $r$, denoting the image of any object $X$ by $X'$.\nSince $\\omega_1$ and $\\omega_2$ are tangent at the centre of inversion $A$, their images $\\omega_1'$ and $\\omega_2'$ are two PARALLEL straight lines $\\ell_1$ and $\\ell_2$.\nThe circles $\\omega_3$ and $\\omega_4$ do not pass through $A$, so their images $\\omega_3'$ and $\\omega_4'$ are two circles such that:\n- $\\omega_3'$ is tangent to $\\ell_2$ at $B'$,\n- $\\omega_4'$ is tangent to $\\ell_1$ at $D'$,\n- $\\omega_3'$ and $\\omega_4'$ are tangent to each other at $C'$.\nConsider the homothety centred at the tangency point $C'$ that maps circle $\\omega_3'$ onto circle $\\omega_4'$. Since $\\ell_2 \\parallel \\ell_1$ and $\\omega_3', \\omega_4'$ lie on the same side of the strip between $\\ell_1, \\ell_2$ (as external tangencies preserve orientation or map opposite tangents), the tangent line $\\ell_2$ to $\\omega_3'$ at $B'$ is mapped to the parallel tangent line $\\ell_1$ to $\\omega_4'$ at $D'$.\nHence the homothety sends $B'$ to $D'$, which means $B', C', D'$ are collinear.\nInverting back across $A$, the straight line through $B', C', D'$ maps to a circle passing through $A, B, C, D$ (or a straight line through $A, B, C, D$ if the line passed through $A$).`
      },
      {
        num: 4, marks: 15, topic: 'Generating Functions — Euler Partition Theorem',
        prompt: `For a positive integer $n$, let $D(n)$ be the number of ways to write $n$ as a sum of distinct positive integers, and let $O(n)$ be the number of ways to write $n$ as a sum of odd positive integers (order of summands does not matter in either case). Prove that $D(n) = O(n)$ for all $n \\ge 1$.`,
        solution: `Consider the formal power series (ordinary generating functions) for $D(n)$ and $O(n)$ (with $D(0) = O(0) = 1$).\nIn a partition into distinct parts, each positive integer $k$ is used either $0$ or $1$ times, so\n$$\\sum_{n=0}^{\\infty} D(n) x^n = \\prod_{k=1}^{\\infty} (1 + x^k).$$\nIn a partition into odd parts, each odd integer $2m - 1$ can be used any non-negative number of times, so\n$$\\sum_{n=0}^{\\infty} O(n) x^n = \\prod_{m=1}^{\\infty} (1 + x^{2m-1} + x^{2(2m-1)} + \\cdots) = \\prod_{m=1}^{\\infty} \\frac{1}{1 - x^{2m-1}}.$$\nNow rewrite the first product using $1 + x^k = \\frac{1 - x^{2k}}{1 - x^k}$:\n$$\\prod_{k=1}^{\\infty} (1 + x^k) = \\prod_{k=1}^{\\infty} \\frac{1 - x^{2k}}{1 - x^k} = \\frac{(1 - x^2)(1 - x^4)(1 - x^6)\\cdots}{(1 - x)(1 - x^2)(1 - x^3)(1 - x^4)\\cdots}.$$\nEvery even factor $(1 - x^{2k})$ cancels between numerator and denominator (valid as formal power series since for any $N$, coefficients up to $x^N$ depend only on finitely many factors), leaving\n$$\\prod_{m=1}^{\\infty} \\frac{1}{1 - x^{2m-1}} = \\sum_{n=0}^{\\infty} O(n) x^n.$$\nComparing coefficients of $x^n$ proves $D(n) = O(n)$ for all $n \\ge 1$.`
      },
      {
        num: 5, marks: 15, topic: 'Combinatorial Games — Strategy Stealing (Chomp)',
        prompt: `Two players take turns eating squares from an $m \\times n$ rectangular grid of chocolate ($m, n \\ge 1$, not both $1$), whose bottom-left square $(1, 1)$ is poisoned. On each turn, a player selects a remaining square $(i, j)$ and eats it together with every remaining square $(x, y)$ satisfying $x \\ge i$ and $y \\ge j$. The player forced to eat the poisoned square $(1, 1)$ loses. Prove that the first player has a winning strategy.`,
        solution: `The game is finite, deterministic, impartial, and has no draws (each move removes at least one square), so one of the two players must have a winning strategy.\nSuppose for contradiction that the SECOND player has a winning strategy.\nConsider the opening move where the first player eats ONLY the top-right corner square $(m, n)$ (which is distinct from $(1, 1)$ since $(m, n) \\neq (1, 1)$).\nBy assumption, the second player has a winning response — say, choosing some square $(a, b)$, which leaves the board state $S$ obtained by removing all squares with $x \\ge a$ and $y \\ge b$ (note that $(m, n)$ is already contained in this removed region!).\nHowever, the FIRST player could have simply chosen $(a, b)$ on their very first turn, immediately presenting the exact same losing state $S$ to the second player — and then following the second player's winning strategy to victory!\nThis contradiction proves that the first player must have a winning strategy.`
      },
      {
        num: 6, marks: 15, topic: 'Inequalities — Tangent Line Method (General n)',
        prompt: `Let $n \\ge 1$ be an integer, and let $x_1, x_2, \\dots, x_n$ be positive real numbers such that $x_1 + x_2 + \\dots + x_n = n$. Prove that\n$$\\sum_{i=1}^{n} \\frac{1}{x_i^2 + x_i + 1} \\ge \\frac{n}{3}.$$`,
        solution: `Consider $f(x) = \\frac{1}{x^2 + x + 1}$ at the equality point $x = 1$. We have $f(1) = \\frac{1}{3}$ and $f'(x) = \\frac{-(2x + 1)}{(x^2 + x + 1)^2}$, so $f'(1) = -\\frac{1}{3}$.\nThe tangent line to $y = f(x)$ at $x = 1$ is $y = \\frac{1}{3} - \\frac{1}{3}(x - 1) = \\frac{2 - x}{3}$.\nWe claim that for ALL $x > 0$,\n$$\\frac{1}{x^2 + x + 1} \\ge \\frac{2 - x}{3}.$$\nIndeed, since $x^2 + x + 1 > 0$, taking the difference gives:\n$$\\frac{1}{x^2 + x + 1} - \\frac{2 - x}{3} = \\frac{3 - (2 - x)(x^2 + x + 1)}{3(x^2 + x + 1)} = \\frac{x^3 - x^2 - x + 1}{3(x^2 + x + 1)} = \\frac{(x - 1)^2(x + 1)}{3(x^2 + x + 1)} \\ge 0$$\nfor all $x > 0$ (in fact for all $x \\ge -1$).\nSumming this inequality over $i = 1, 2, \\dots, n$ yields\n$$\\sum_{i=1}^{n} \\frac{1}{x_i^2 + x_i + 1} \\ge \\sum_{i=1}^{n} \\frac{2 - x_i}{3} = \\frac{2n - (x_1 + \\dots + x_n)}{3} = \\frac{2n - n}{3} = \\frac{n}{3},$$\nwith equality if and only if $x_1 = x_2 = \\dots = x_n = 1$.`
      }
    ]
  },

  // =========================================================================
  // B. 12 TOPIC MASTERY OLYMPIAD EXAMS (examType: 'topic')
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. oly-nt — Number Theory (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-nt-a': {
    moduleId: 'oly-nt-a',
    baseModuleId: 'oly-nt',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-1 Exam A',
    title: 'Olympiad Number Theory — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Fermat Little Theorem & Modular Arithmetic',
        prompt: `Find the remainder when $2^{100} + 3^{100}$ is divided by $13$.`,
        solution: `Since $13$ is prime and $\\gcd(2, 13) = \\gcd(3, 13) = 1$, Fermat's Little Theorem gives $2^{12} \\equiv 1 \\pmod{13}$ and $3^{12} \\equiv 1 \\pmod{13}$.\nWriting $100 = 8 \\times 12 + 4$, we obtain\n$$2^{100} + 3^{100} \\equiv 2^4 + 3^4 = 16 + 81 = 97 \\pmod{13}.$$\nSince $97 = 7 \\times 13 + 6$, the remainder is $6$.`
      },
      {
        num: 2, marks: 10, topic: 'Chinese Remainder Theorem',
        prompt: `Find the smallest positive integer $n$ satisfying the simultaneous congruences:\n$$n \\equiv 2 \\pmod 3, \\quad n \\equiv 3 \\pmod 5, \\quad n \\equiv 2 \\pmod 7.$$`,
        solution: `From $n \\equiv 2 \\pmod 3$ and $n \\equiv 2 \\pmod 7$, since $\\gcd(3, 7) = 1$, we have $n \\equiv 2 \\pmod{21}$.\nWrite $n = 21k + 2$ for $k \\in \\mathbb{Z}_{\\ge 0}$. Substituting into the remaining congruence modulo $5$:\n$$21k + 2 \\equiv 3 \\pmod 5 \\implies k \\equiv 1 \\pmod 5.$$\nThe smallest non-negative integer $k$ is $k = 1$, giving $n = 21(1) + 2 = 23$.\n(Verification: $23 = 7\\cdot 3 + 2 = 4\\cdot 5 + 3 = 3\\cdot 7 + 2$.)`
      },
      {
        num: 3, marks: 10, topic: 'p-adic Valuation & LTE (p = 2)',
        prompt: `Find the largest integer $k$ such that $2^k$ divides $3^{1024} - 1$.`,
        solution: `Since $3$ is odd and $1024 = 2^{10}$ is even, the $p = 2$ case of the Lifting the Exponent (LTE) Lemma gives:\n$$v_2(3^{1024} - 1) = v_2(3 - 1) + v_2(3 + 1) + v_2(1024) - 1 = 1 + 2 + 10 - 1 = 12.$$\n(Alternatively, factor repeatedly: $3^{1024} - 1 = (3 - 1)(3 + 1)(3^2 + 1)(3^4 + 1)\\cdots(3^{512} + 1)$. Here $v_2(3-1) = 1$, $v_2(3+1) = 2$, and each of the $9$ factors $3^{2^j} + 1$ ($1 \\le j \\le 9$) satisfies $3^{2^j} + 1 \\equiv 1 + 1 = 2 \\pmod 4$, contributing $1$ factor of $2$ each. Total: $1 + 2 + 9 = 12$.)`
      },
      {
        num: 4, marks: 10, topic: 'Primes in Arithmetic Progressions',
        prompt: `Prove that there are infinitely many prime numbers of the form $4k + 3$ (where $k$ is a non-negative integer).`,
        solution: `Suppose for contradiction that there are only finitely many primes of the form $4k + 3$, say $p_1, p_2, \\dots, p_m$ (with $p_1 = 3$).\nConsider the positive integer\n$$N = 4p_1 p_2 \\cdots p_m - 1.$$\nClearly $N \\ge 11$ and $N \\equiv 3 \\pmod 4$, so $N$ is odd.\nEvery odd prime is congruent to either $1$ or $3$ modulo $4$. If all prime factors of $N$ were congruent to $1 \\pmod 4$, then their product $N$ would also be congruent to $1 \\pmod 4$, a contradiction.\nThus $N$ must have at least one prime divisor $q \\equiv 3 \\pmod 4$. However, for every $i \\in \\{1, \\dots, m\\}$, $N \\equiv -1 \\pmod{p_i}$, so $q \\notin \\{p_1, \\dots, p_m\\}$.\nThis contradicts our assumption that the list was complete. Hence infinitely many such primes exist.`
      },
      {
        num: 5, marks: 10, topic: 'Quadratic Congruences & Prime Powers',
        prompt: `Prove that there is no integer $n$ such that $n^2 + 3n + 5$ is divisible by $121$.`,
        solution: `Complete the square modulo $11$: observe that\n$$n^2 + 3n + 5 = (n - 4)^2 + 11n - 11 = (n - 4)^2 + 11(n - 1).$$\nSuppose $121 \\mid (n^2 + 3n + 5)$. Then in particular $11 \\mid (n^2 + 3n + 5)$, which implies $11 \\mid (n - 4)^2$, and since $11$ is prime, $11 \\mid (n - 4)$.\nWrite $n = 11k + 4$ for some integer $k$. Substituting back:\n$$n^2 + 3n + 5 = (11k)^2 + 11(11k + 3) = 121k^2 + 121k + 33 \\equiv 33 \\not\\equiv 0 \\pmod{121}.$$\nHence $n^2 + 3n + 5$ is never divisible by $121$.`
      }
    ]
  },

  'oly-nt-b': {
    moduleId: 'oly-nt-b',
    baseModuleId: 'oly-nt',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-1 Exam B',
    title: 'Olympiad Number Theory — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Legendre Formula & Factorial Valuations',
        prompt: `Find the exact number of trailing zeros in the decimal representation of $2026!$.`,
        solution: `The number of trailing zeros is $\\min(v_2(2026!), v_5(2026!)) = v_5(2026!)$.\nBy Legendre's Formula:\n$$v_5(2026!) = \\left\\lfloor \\frac{2026}{5} \\right\\rfloor + \\left\\lfloor \\frac{2026}{25} \\right\\rfloor + \\left\\lfloor \\frac{2026}{125} \\right\\rfloor + \\left\\lfloor \\frac{2026}{625} \\right\\rfloor = 405 + 81 + 16 + 3 = 505.$$\nThus $2026!$ ends in exactly $505$ zeros.`
      },
      {
        num: 2, marks: 10, topic: 'Quadratic Residues & Euler Criterion',
        prompt: `Prove that for any integer $n$, the number $n^2 + 1$ has no prime divisor of the form $4k + 3$.`,
        solution: `Suppose for contradiction that a prime $p = 4k + 3$ divides $n^2 + 1$.\nThen $n^2 \\equiv -1 \\pmod p$. In particular, $p \\nmid n$, so by Fermat's Little Theorem $n^{p-1} \\equiv 1 \\pmod p$.\nRaising $n^2 \\equiv -1 \\pmod p$ to the power $\\frac{p - 1}{2} = 2k + 1$ (which is odd) gives:\n$$1 \\equiv n^{p-1} = (n^2)^{2k+1} \\equiv (-1)^{2k+1} = -1 \\pmod p.$$\nThus $p \\mid 2$, contradicting that $p = 4k + 3 \\ge 3$ is an odd prime. Hence no such prime divisor exists.`
      },
      {
        num: 3, marks: 10, topic: 'Exponential Diophantine Equations',
        prompt: `Find all pairs of non-negative integers $(x, y)$ such that $2^x + 1 = y^2$.`,
        solution: `If $x = 0$, then $y^2 = 2$, which has no integer solution. Thus $x \\ge 1$, so $y^2 = 2^x + 1$ is odd and $y \\ge 1$ is odd.\nFactor $2^x = y^2 - 1 = (y - 1)(y + 1)$.\nBoth $y - 1$ and $y + 1$ must be powers of $2$: write $y - 1 = 2^a$ and $y + 1 = 2^b$ with $0 \\le a < b$ and $a + b = x$.\nSubtracting gives $2^b - 2^a = 2$, i.e., $2^a(2^{b-a} - 1) = 2$.\nSince $2^{b-a} - 1$ is odd and divides $2$, we must have $2^{b-a} - 1 = 1 \\implies b - a = 1$, and $2^a = 2 \\implies a = 1, b = 2$.\nHence $x = 1 + 2 = 3$ and $y = 2^1 + 1 = 3$. The unique solution is $(x, y) = (3, 3)$.`
      },
      {
        num: 4, marks: 10, topic: 'Divisibility & Binomial Expansion',
        prompt: `Let $p$ be an odd prime and let $a, b$ be integers. Prove that if $p$ divides $a^p - b^p$, then $p^2$ divides $a^p - b^p$.`,
        solution: `By Fermat's Little Theorem, $a^p \\equiv a \\pmod p$ and $b^p \\equiv b \\pmod p$.\nSince $p \\mid (a^p - b^p)$, it follows that $a \\equiv b \\pmod p$. Write $a = b + kp$ for some integer $k$.\nExpanding via the Binomial Theorem:\n$$a^p - b^p = (b + kp)^p - b^p = \\sum_{j=1}^{p} \\binom{p}{j} b^{p-j} (kp)^j.$$\n- For $j = 1$, the term is $\\binom{p}{1} b^{p-1} kp = p^2 k b^{p-1}$, which is divisible by $p^2$.\n- For $j \\ge 2$, the factor $(kp)^j$ is divisible by $p^2$.\nTherefore every term in the sum is divisible by $p^2$, so $p^2 \\mid (a^p - b^p)$.`
      },
      {
        num: 5, marks: 10, topic: 'Polynomial Division & Divisor Counting',
        prompt: `Consider all positive integers $n$ for which $\\frac{n^3 + 100}{n + 10}$ is an integer.\n(a) [5m] Find the largest such positive integer $n$.\n(b) [5m] Find the exact number of such positive integers $n$.`,
        solution: `(a) Perform polynomial division (or substitute $n = -10$ into $n^3 + 100$ to find the remainder $(-10)^3 + 100 = -900$):\n$$\\frac{n^3 + 100}{n + 10} = n^2 - 10n + 100 - \\frac{900}{n + 10}.$$\nThus the fraction is an integer if and only if $(n + 10) \\mid 900$.\nThe largest divisor of $900$ is $900$, giving $n + 10 = 900 \\implies n = 890$.\n(b) Factor $900 = 2^2 \\cdot 3^2 \\cdot 5^2$, which has $(2+1)(2+1)(2+1) = 27$ positive divisors.\nSince $n \\ge 1$, we require $d = n + 10 > 10$. The positive divisors of $900$ that are at most $10$ are $1, 2, 3, 4, 5, 6, 9, 10$ ($8$ divisors).\nHence there are $27 - 8 = 19$ such positive integers $n$.`
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 2. oly-alg — Algebra, Inequalities & Functional Equations (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-alg-a': {
    moduleId: 'oly-alg-a',
    baseModuleId: 'oly-alg',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-2 Exam A',
    title: 'Algebra, Inequalities & Functional Equations — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Nesbitt Inequality',
        prompt: `Let $a, b, c$ be positive real numbers. Prove that\n$$\\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2},$$\nand determine when equality holds.`,
        solution: `Rewrite the LHS by adding $3$ (adding $1$ to each fraction):\n$$\\sum_{\\text{cyc}} \\frac{a}{b + c} + 3 = (a + b + c)\\left(\\frac{1}{b + c} + \\frac{1}{c + a} + \\frac{1}{a + b}\\right).$$\nLet $x = b + c$, $y = c + a$, $z = a + b$, so $x + y + z = 2(a + b + c)$.\nBy Cauchy-Schwarz (or AM-HM):\n$$(x + y + z)\\left(\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}\\right) \\ge 9 \\implies (a + b + c)\\left(\\frac{1}{b + c} + \\frac{1}{c + a} + \\frac{1}{a + b}\\right) \\ge \\frac{9}{2}.$$\nSubtracting $3$ gives $\\sum_{\\text{cyc}} \\frac{a}{b + c} \\ge \\frac{3}{2}$, with equality iff $x = y = z$, i.e., $a = b = c$.`
      },
      {
        num: 2, marks: 10, topic: 'Cauchy-Schwarz Equality Case',
        prompt: `Find all triples of real numbers $(x, y, z)$ satisfying the system\n$$x + y + z = 6 \\quad \\text{and} \\quad x^2 + y^2 + z^2 = 12.$$`,
        solution: `By the Cauchy-Schwarz inequality:\n$$(x + y + z)^2 \\le (1^2 + 1^2 + 1^2)(x^2 + y^2 + z^2) = 3(12) = 36.$$\nHowever, $(x + y + z)^2 = 6^2 = 36$, so equality MUST hold in Cauchy-Schwarz.\nEquality holds if and only if $(x, y, z)$ is proportional to $(1, 1, 1)$, i.e., $x = y = z$.\nFrom $3x = 6$, we obtain $x = y = z = 2$, which satisfies $2^2 + 2^2 + 2^2 = 12$.\n(Alternatively: $(x - 2)^2 + (y - 2)^2 + (z - 2)^2 = (x^2 + y^2 + z^2) - 4(x + y + z) + 12 = 12 - 24 + 12 = 0 \\implies x = y = z = 2$.)`
      },
      {
        num: 3, marks: 10, topic: 'Polynomial Interpolation & Factor Theorem',
        prompt: `Let $P(x)$ be a monic polynomial of degree $4$ such that $P(1) = 2$, $P(2) = 5$, $P(3) = 10$, and $P(4) = 17$. Find the exact value of $P(5)$.`,
        solution: `Observe that for $k \\in \\{1, 2, 3, 4\\}$, $P(k) = k^2 + 1$.\nDefine the auxiliary polynomial $Q(x) = P(x) - (x^2 + 1)$. Since $P(x)$ is monic of degree $4$, $Q(x)$ is also monic of degree $4$ and has roots $x = 1, 2, 3, 4$.\nBy the Factor Theorem,\n$$Q(x) = (x - 1)(x - 2)(x - 3)(x - 4),$$\nso $P(x) = (x - 1)(x - 2)(x - 3)(x - 4) + x^2 + 1$.\nSubstituting $x = 5$ gives $P(5) = 4 \\cdot 3 \\cdot 2 \\cdot 1 + 25 + 1 = 24 + 26 = 50$.`
      },
      {
        num: 4, marks: 10, topic: 'Functional Equations — Direct Substitution',
        prompt: `Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that\n$$f\\big(x - f(y)\\big) = 1 - x - y$$\nfor all $x, y \\in \\mathbb{R}$.`,
        solution: `Set $x = f(y)$ in the given equation:\n$$f(0) = 1 - f(y) - y \\implies f(y) = 1 - f(0) - y$$\nfor all $y \\in \\mathbb{R}$.\nPutting $y = 0$ gives $f(0) = 1 - f(0) \\implies f(0) = \\frac{1}{2}$.\nHence $f(y) = \\frac{1}{2} - y$ for all $y \\in \\mathbb{R}$.\n**Check**: $f(x - f(y)) = \\frac{1}{2} - \\left(x - (\\frac{1}{2} - y)\\right) = 1 - x - y$, which holds identically. Thus $f(x) = \\frac{1}{2} - x$ is the unique solution.`
      },
      {
        num: 5, marks: 10, topic: 'Radical Inequalities & Cauchy-Schwarz',
        prompt: `Let $a, b, c$ be positive real numbers such that $a + b + c = 1$. Prove that\n$$\\sqrt{4a + 1} + \\sqrt{4b + 1} + \\sqrt{4c + 1} \\le \\sqrt{21}.$$`,
        solution: `By the Cauchy-Schwarz inequality applied to $(1, 1, 1)$ and $(\\sqrt{4a+1}, \\sqrt{4b+1}, \\sqrt{4c+1})$:\n$$\\left(\\sqrt{4a + 1} + \\sqrt{4b + 1} + \\sqrt{4c + 1}\\right)^2 \\le (1^2 + 1^2 + 1^2)\\big((4a + 1) + (4b + 1) + (4c + 1)\\big)$$\n$$= 3\\big(4(a + b + c) + 3\\big) = 3(4 \\cdot 1 + 3) = 21.$$\nTaking positive square roots yields $\\sqrt{4a + 1} + \\sqrt{4b + 1} + \\sqrt{4c + 1} \\le \\sqrt{21}$, with equality iff $a = b = c = \\frac{1}{3}$.`
      }
    ]
  },

  'oly-alg-b': {
    moduleId: 'oly-alg-b',
    baseModuleId: 'oly-alg',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-2 Exam B',
    title: 'Algebra, Inequalities & Functional Equations — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Schur Inequality & Symmetric Polynomials',
        prompt: `Let $a, b, c$ be positive real numbers such that $ab + bc + ca = 3$. Prove that\n$$a^3 + b^3 + c^3 + 6abc \\ge 9.$$`,
        solution: `By Schur's Inequality of degree $3$,\n$$a^3 + b^3 + c^3 + 3abc \\ge a^2(b + c) + b^2(c + a) + c^2(a + b).$$\nAdd $3abc$ to both sides and notice the identity $\\sum_{\\text{sym}} a^2b + 3abc = (a + b + c)(ab + bc + ca)$:\n$$a^3 + b^3 + c^3 + 6abc \\ge (a + b + c)(ab + bc + ca) = 3(a + b + c).$$\nFinally, since $(a + b + c)^2 \\ge 3(ab + bc + ca) = 9$, we have $a + b + c \\ge 3$.\nTherefore $a^3 + b^3 + c^3 + 6abc \\ge 3 \\cdot 3 = 9$, with equality iff $a = b = c = 1$.`
      },
      {
        num: 2, marks: 10, topic: 'Functional Equations — Parity & Symmetry',
        prompt: `Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ such that\n$$f(x^2 - y^2) = (x - y)\\big(f(x) + f(y)\\big)$$\nfor all $x, y \\in \\mathbb{R}$.`,
        solution: `Set $x = y = 0$ to obtain $f(0) = 0$.\nNext, set $x = -y$ (for $y \\neq 0$): $f(0) = -2y(f(-y) + f(y)) \\implies f(-y) = -f(y)$, so $f$ is an odd function (this also holds at $y = 0$).\nNow replace $y$ by $-y$ in the original equation and use $f(-y) = -f(y)$:\n$$f(x^2 - y^2) = (x + y)\\big(f(x) - f(y)\\big).$$\nEquating the two expressions for $f(x^2 - y^2)$ gives\n$$(x - y)(f(x) + f(y)) = (x + y)(f(x) - f(y)) \\implies xf(y) - yf(x) = yf(x) - xf(y) \\implies xf(y) = yf(x).$$\nSetting $y = 1$ yields $f(x) = cx$ where $c = f(1) \\in \\mathbb{R}$.\n**Check**: $c(x^2 - y^2) = (x - y)(cx + cy)$ holds for all $c \\in \\mathbb{R}$. Thus $f(x) = cx$ ($c \\in \\mathbb{R}$).`
      },
      {
        num: 3, marks: 10, topic: 'Quadratic Discriminant Optimisation',
        prompt: `Real numbers $x, y, z$ satisfy $x + y + z = 5$ and $xy + yz + zx = 8$. Find the exact maximum and minimum possible values of $x$.`,
        solution: `Express the elementary symmetric sums of $y$ and $z$ in terms of $x$:\n$$y + z = 5 - x, \\qquad yz = 8 - x(y + z) = 8 - x(5 - x) = x^2 - 5x + 8.$$\nBy Vieta's formulas, $y$ and $z$ are the roots of $t^2 - (5 - x)t + (x^2 - 5x + 8) = 0$.\nReal numbers $y, z$ exist if and only if the discriminant is non-negative:\n$$\\Delta = (5 - x)^2 - 4(x^2 - 5x + 8) \\ge 0 \\iff -3x^2 + 10x - 7 \\ge 0 \\iff (3x - 7)(x - 1) \\le 0.$$\nHence $1 \\le x \\le \\frac{7}{3}$.\nThe minimum is $x = 1$ (attained at $(1, 2, 2)$) and the maximum is $x = \\frac{7}{3}$ (attained at $(\\frac{7}{3}, \\frac{4}{3}, \\frac{4}{3})$).`
      },
      {
        num: 4, marks: 10, topic: 'Newton Sums & Power Sums of Roots',
        prompt: `Let $a, b, c$ be the three roots of $x^3 - 3x^2 + 4x - 5 = 0$.\n(a) [5m] Find the exact value of $a^3 + b^3 + c^3$.\n(b) [5m] Find the exact value of $a^4 + b^4 + c^4$.`,
        solution: `By Vieta's formulas, $e_1 = a + b + c = 3$, $e_2 = ab + bc + ca = 4$, and $e_3 = abc = 5$. Let $p_k = a^k + b^k + c^k$.\n(a) We have $p_1 = e_1 = 3$ and $p_2 = e_1^2 - 2e_2 = 9 - 8 = 1$.\nSince each root satisfies $x^3 = 3x^2 - 4x + 5$, summing over $a, b, c$ gives Newton's identity:\n$$p_3 = 3p_2 - 4p_1 + 3(5) = 3(1) - 4(3) + 15 = 6.$$\n(b) Multiplying $x^3 = 3x^2 - 4x + 5$ by $x$ and summing over $a, b, c$:\n$$p_4 = 3p_3 - 4p_2 + 5p_1 = 3(6) - 4(1) + 5(3) = 18 - 4 + 15 = 29.$$`
      },
      {
        num: 5, marks: 10, topic: 'Chebyshev & Cauchy-Schwarz Inequality',
        prompt: `Let $a, b, c$ be positive real numbers. Prove that\n$$\\frac{a^3}{b^2 + c^2} + \\frac{b^3}{c^2 + a^2} + \\frac{c^3}{a^2 + b^2} \\ge \\frac{a + b + c}{2}.$$`,
        solution: `Because the inequality is symmetric, assume without loss of generality that $a \\ge b \\ge c > 0$.\nThen $a^3 \\ge b^3 \\ge c^3$ and $b^2 + c^2 \\le c^2 + a^2 \\le a^2 + b^2$, so $\\frac{1}{b^2 + c^2} \\ge \\frac{1}{c^2 + a^2} \\ge \\frac{1}{a^2 + b^2}$.\nBy Chebyshev's Sum Inequality (same-order sequences):\n$$\\sum_{\\text{cyc}} \\frac{a^3}{b^2 + c^2} \\ge \\frac{1}{3}(a^3 + b^3 + c^3)\\left(\\frac{1}{b^2 + c^2} + \\frac{1}{c^2 + a^2} + \\frac{1}{a^2 + b^2}\\right).$$\nBy Cauchy-Schwarz (AM-HM), $\\sum_{\\text{cyc}} \\frac{1}{b^2 + c^2} \\ge \\frac{9}{2(a^2 + b^2 + c^2)}$.\nAlso by Chebyshev's Inequality on $(a, b, c)$ and $(a^2, b^2, c^2)$, $3(a^3 + b^3 + c^3) \\ge (a + b + c)(a^2 + b^2 + c^2)$.\nCombining these bounds:\n$$\\sum_{\\text{cyc}} \\frac{a^3}{b^2 + c^2} \\ge \\frac{1}{3}(a^3 + b^3 + c^3) \\cdot \\frac{9}{2(a^2 + b^2 + c^2)} = \\frac{3(a^3 + b^3 + c^3)}{2(a^2 + b^2 + c^2)} \\ge \\frac{a + b + c}{2}.$$`
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 3. oly-comb — Combinatorics, Graph Theory & Invariants (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-comb-a': {
    moduleId: 'oly-comb-a',
    baseModuleId: 'oly-comb',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-3 Exam A',
    title: 'Combinatorics, Graph Theory & Invariants — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Stars and Bars with Inclusion-Exclusion',
        prompt: `In how many ways can $10$ identical balls be distributed into $4$ distinct boxes such that every box receives at least $1$ ball and at most $4$ balls?`,
        solution: `We count integer solutions to $x_1 + x_2 + x_3 + x_4 = 10$ with $1 \\le x_i \\le 4$.\nSet $y_i = x_i - 1$, so $y_1 + y_2 + y_3 + y_4 = 6$ with $0 \\le y_i \\le 3$.\nBy Inclusion-Exclusion:\n- Total non-negative solutions: $\\binom{6 + 4 - 1}{3} = \\binom{9}{3} = 84$.\n- Solutions with some $y_i \\ge 4$ (set $y_i' = y_i - 4$, sum $= 2$): $\\binom{4}{1}\\binom{2 + 4 - 1}{3} = 4 \\cdot \\binom{5}{3} = 40$.\n- Solutions with two $y_i \\ge 4$: impossible since $4 + 4 = 8 > 6$.\nHence the number of valid distributions is $84 - 40 = 44$.`
      },
      {
        num: 2, marks: 10, topic: 'Pigeonhole Principle — Divisibility',
        prompt: `Prove that among any $n + 1$ distinct integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two integers such that one divides the other.`,
        solution: `Every positive integer $m \\in \\{1, 2, \\dots, 2n\\}$ can be written uniquely as $m = 2^k \\cdot q$, where $k \\ge 0$ is an integer and $q$ is an odd integer satisfying $1 \\le q \\le 2n - 1$.\nThere are exactly $n$ odd integers in $\\{1, 2, \\dots, 2n\\}$ (namely $1, 3, 5, \\dots, 2n - 1$).\nBy the Pigeonhole Principle, among $n + 1$ chosen integers, at least two must share the SAME odd part $q$, say $m_1 = 2^{k_1} q$ and $m_2 = 2^{k_2} q$ with $k_1 < k_2$.\nThen $m_1$ divides $m_2$ (specifically, $m_2 / m_1 = 2^{k_2 - k_1}$).`
      },
      {
        num: 3, marks: 10, topic: 'Ramsey Theory — R(3, 3) = 6',
        prompt: `At a gathering of $6$ people, every pair of people are either mutual friends or mutual strangers. Prove that there exist either $3$ people who are all mutual friends, or $3$ people who are all mutual strangers.`,
        solution: `Model the gathering as $K_6$ with edges coloured red (friends) or blue (strangers). Pick any vertex $v$.\nVertex $v$ has $5$ incident edges, each red or blue. By the Pigeonhole Principle, at least $\\lceil 5/2 \\rceil = 3$ of these edges have the same colour — without loss of generality, red, connecting $v$ to three vertices $a, b, c$.\nNow examine the triangle $abc$:\n- If ANY edge among $ab, bc, ca$ is red (say $ab$), then $v, a, b$ form a red triangle ($3$ mutual friends).\n- Otherwise, ALL three edges $ab, bc, ca$ are blue, so $a, b, c$ form a blue triangle ($3$ mutual strangers).\nIn either case, a monochromatic triangle exists.`
      },
      {
        num: 4, marks: 10, topic: 'Colouring Invariant — Mutilated Chessboard',
        prompt: `Two diagonally opposite corner squares are removed from a $10 \\times 10$ chessboard, leaving $98$ squares. Prove that the remaining board cannot be completely covered by $49$ non-overlapping $1 \\times 2$ dominoes.`,
        solution: `Colour the $10 \\times 10$ chessboard in the standard alternating black-and-white pattern, with $50$ black squares and $50$ white squares.\nTwo diagonally opposite corner squares (coordinates $(1, 1)$ and $(10, 10)$) have the same parity of coordinate sum ($1 + 1 = 2$ and $10 + 10 = 20$, both even), so they have the SAME colour — say, both black.\nRemoving them leaves $48$ black squares and $50$ white squares.\nHowever, every $1 \\times 2$ domino covers two adjacent squares of opposite colours, so any $49$ non-overlapping dominoes must cover exactly $49$ black squares and $49$ white squares.\nSince $48 \\neq 49$, no such tiling exists.`
      },
      {
        num: 5, marks: 10, topic: 'Graph Theory — Longest Path Extremal Argument',
        prompt: `Let $G$ be a finite simple graph in which every vertex has degree at least $k$ (where $k \\ge 2$).\n(a) [5m] Prove that $G$ contains a simple path of length at least $k$ (i.e., at least $k$ edges).\n(b) [5m] Prove that $G$ contains a cycle of length at least $k + 1$.`,
        solution: `(a) Let $P = v_0 v_1 \\cdots v_m$ be a longest simple path in $G$.\nEvery neighbour of $v_0$ MUST lie on $P$ (otherwise, prepending an external neighbour $u$ to $v_0$ would produce a longer simple path $u v_0 v_1 \\cdots v_m$, contradicting maximality).\nSince $\\deg(v_0) \\ge k$ and $v_0$ cannot be adjacent to itself, $P$ must contain at least $k$ vertices other than $v_0$. Thus $m \\ge k$, so $P$ has length at least $k$.\n(b) Let $j$ be the largest index such that $v_0$ is adjacent to $v_j$. Since $v_0$ has at least $k$ neighbours among $\\{v_1, v_2, \\dots, v_m\\}$, the largest index $j$ must satisfy $j \\ge k$.\nThen $v_0 v_1 v_2 \\cdots v_j v_0$ is a cycle of length $j + 1 \\ge k + 1$.`
      }
    ]
  },

  'oly-comb-b': {
    moduleId: 'oly-comb-b',
    baseModuleId: 'oly-comb',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-3 Exam B',
    title: 'Combinatorics, Graph Theory & Invariants — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Derangements & Recurrence Proof',
        prompt: `A permutation $\\sigma$ of $\\{1, 2, \\dots, n\\}$ is called a derangement if $\\sigma(i) \\neq i$ for all $i$. Let $D_n$ denote the number of derangements of $n$ elements.\n(a) [6m] Prove that $D_n = (n - 1)(D_{n-1} + D_{n-2})$ for all $n \\ge 3$.\n(b) [4m] Hence compute $D_5$.`,
        solution: `(a) There are $n - 1$ choices for $k = \\sigma(1) \\in \\{2, \\dots, n\\}$. Split into two disjoint cases:\n- **Case 1**: $\\sigma(k) = 1$. Elements $1$ and $k$ swap, and the remaining $n - 2$ elements can be deranged in $D_{n-2}$ ways.\n- **Case 2**: $\\sigma(k) \\neq 1$. Now relabel $1$ as the forbidden position for $k$; the remaining $n - 1$ elements $\\{2, \\dots, n\\}$ must be placed into $\\{1, \\dots, n\\} \\setminus \\{k\\}$ with one forbidden slot each, which is bijectively a derangement of $n - 1$ elements, giving $D_{n-1}$ ways.\nSumming over all $n - 1$ choices of $k$ yields $D_n = (n - 1)(D_{n-1} + D_{n-2})$.\n(b) Starting from $D_1 = 0$ and $D_2 = 1$: $D_3 = 2(1 + 0) = 2$, $D_4 = 3(2 + 1) = 9$, and $D_5 = 4(9 + 2) = 44$.`
      },
      {
        num: 2, marks: 10, topic: 'Planar Graphs & Euler Formula',
        prompt: `All diagonals of a convex $n$-gon ($n \\ge 4$) are drawn, and no three diagonals intersect at a single interior point.\n(a) [4m] Find, in terms of $n$, the number of interior intersection points of the diagonals.\n(b) [6m] Find, in terms of $n$, the number of regions into which the diagonals divide the interior of the $n$-gon.`,
        solution: `(a) Every set of $4$ vertices of the convex $n$-gon determines a convex quadrilateral whose two diagonals intersect at a unique interior point, and conversely each interior intersection point arises from a unique pair of diagonals (hence a unique set of $4$ vertices). Thus there are $\\binom{n}{4}$ interior intersection points.\n(b) Treat the figure as a connected planar graph with:\n- Vertices: $V = n + \\binom{n}{4}$ (the $n$ polygon vertices plus interior intersections).\n- Edges: Initially there are $n$ sides and $\\binom{n}{2} - n$ diagonals. Each interior intersection splits $2$ diagonals, adding $2$ edges. Thus $E = \\binom{n}{2} + 2\\binom{n}{4}$.\nBy Euler's Formula $V - E + F = 2$, the number of interior regions is $R = F - 1 = E - V + 1$:\n$$R = \\binom{n}{2} + 2\\binom{n}{4} - n - \\binom{n}{4} + 1 = 1 + \\binom{n}{2} - n + \\binom{n}{4} = 1 + \\frac{n(n - 3)}{2} + \\binom{n}{4}.$$`
      },
      {
        num: 3, marks: 10, topic: 'Algebraic Invariants',
        prompt: `The numbers $1, 2, 3, \\dots, 2026$ are written on a blackboard. In each move, we erase any two numbers $a$ and $b$ from the board and write the single number $a + b + ab$ in their place. After $2025$ moves, only one number remains. Find this final number and prove that it does not depend on the order of moves.`,
        solution: `Observe that $(a + b + ab) + 1 = (a + 1)(b + 1)$.\nTherefore, the quantity\n$$I = \\prod_{x \\text{ on board}} (x + 1)$$\nis an **invariant** of the process: replacing $a, b$ by $a + b + ab$ replaces the factor $(a + 1)(b + 1)$ in $I$ by $(a + b + ab + 1) = (a + 1)(b + 1)$, leaving $I$ completely unchanged.\nInitially,\n$$I = (1 + 1)(2 + 1)(3 + 1)\\cdots(2026 + 1) = 2 \\cdot 3 \\cdot 4 \\cdots 2027 = 2027!.$$\nWhen a single number $N$ remains, $I = N + 1 = 2027!$, so the final number is uniquely $N = 2027! - 1$.`
      },
      {
        num: 4, marks: 10, topic: 'Trees — Leaves & Edge Count',
        prompt: `A tree is a connected simple graph containing no cycles.\n(a) [5m] Prove that every finite tree with $n \\ge 2$ vertices has at least two vertices of degree $1$.\n(b) [5m] Prove that every finite tree with $n \\ge 1$ vertices has exactly $n - 1$ edges.`,
        solution: `(a) Let $P = v_0 v_1 \\cdots v_m$ be a longest simple path in the tree $T$ (since $T$ is connected and $n \\ge 2$, $m \\ge 1$).\nWe claim $\\deg(v_0) = 1$. Since $v_0$ is adjacent to $v_1$, $\\deg(v_0) \\ge 1$. If $v_0$ had another neighbour $u \\neq v_1$: either $u$ lies on $P$ (say $u = v_j$ for $j \\ge 2$), creating the cycle $v_0 v_1 \\cdots v_j v_0$, impossible; or $u \\notin P$, allowing us to extend $P$ to $u v_0 \\cdots v_m$, contradicting maximality. Thus $\\deg(v_0) = 1$, and identically $\\deg(v_m) = 1$. Since $m \\ge 1$, $v_0 \\neq v_m$, giving at least two leaves.\n(b) We induct on $n$. For $n = 1$, a tree has $0 = 1 - 1$ edges.\nFor $n \\ge 2$, by part (a) there exists a leaf $v$ with $\\deg(v) = 1$. Removing $v$ and its unique incident edge leaves a graph $T'$ on $n - 1$ vertices that is still acyclic and connected (no shortest path between other vertices can pass through a degree-$1$ vertex). By the inductive hypothesis, $T'$ has $(n - 1) - 1 = n - 2$ edges, so $T$ has $(n - 2) + 1 = n - 1$ edges.`
      },
      {
        num: 5, marks: 10, topic: 'Extremal Principle — Non-Crossing Matching',
        prompt: `In the plane, $n$ points are coloured red and $n$ points are coloured blue, with no three of the $2n$ points collinear. Prove that it is possible to pair each red point with a distinct blue point using $n$ straight line segments such that no two segments intersect.`,
        solution: `There are $n!$ ways to pair the $n$ red points with the $n$ blue points (a finite number of matchings).\nAmong all $n!$ matchings, choose one that **minimises** the sum of the lengths of the $n$ connecting segments.\nWe claim that no two segments in this minimal matching intersect.\nSuppose for contradiction that segment $R_1 B_1$ intersects segment $R_2 B_2$ at a point $P$ (since no three points are collinear, $P$ lies strictly inside both segments).\nReplace the pair of segments $\\{R_1 B_1, R_2 B_2\\}$ with $\\{R_1 B_2, R_2 B_1\\}$. By the strict Triangle Inequality in $\\triangle R_1 P B_2$ and $\\triangle R_2 P B_1$:\n$$R_1 B_2 + R_2 B_1 < (R_1 P + P B_2) + (R_2 P + P B_1) = (R_1 P + P B_1) + (R_2 P + P B_2) = R_1 B_1 + R_2 B_2.$$\nThis produces a new matching with strictly smaller total length, contradicting minimality. Hence no two segments intersect.`
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 4. oly-geo — Euclidean & Olympiad Geometry (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-geo-a': {
    moduleId: 'oly-geo-a',
    baseModuleId: 'oly-geo',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-4 Exam A',
    title: 'Euclidean & Olympiad Geometry — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Power of a Point (Tangent-Secant & Intersecting Chords)',
        prompt: `From a point $P$ outside a circle, a tangent segment $PT$ of length $8$ and a secant $PAB$ are drawn to the circle (with $A$ between $P$ and $B$), such that $PA = 4$. A chord $CD$ intersects chord $AB$ at its midpoint $M$, with $CM = 4$.\n(a) [5m] Find the length of chord $AB$.\n(b) [5m] Find the length of segment $MD$.`,
        solution: `(a) By Power of a Point (Tangent-Secant Theorem) from $P$, $PT^2 = PA \\cdot PB$, so\n$$8^2 = 4 \\cdot PB \\implies PB = 16.$$\nSince $A$ lies between $P$ and $B$, $AB = PB - PA = 16 - 4 = 12$.\n(b) Since $M$ is the midpoint of $AB$, $AM = MB = 6$. By the Intersecting Chords Theorem at $M$,\n$$CM \\cdot MD = AM \\cdot MB \\implies 4 \\cdot MD = 6 \\cdot 6 = 36 \\implies MD = 9.$$`
      },
      {
        num: 2, marks: 10, topic: 'Ptolemy Theorem on Equilateral Triangle',
        prompt: `Equilateral triangle $ABC$ is inscribed in a circle, and $P$ is a point on the minor arc $BC$ (not coinciding with $B$ or $C$). Prove that\n$$PA = PB + PC.$$`,
        solution: `Quadrilateral $ABPC$ is cyclic with diagonals $PA$ and $BC$, and $AB = BC = CA = s$ (the side length of the equilateral triangle).\nBy Ptolemy's Theorem applied to cyclic quadrilateral $ABPC$:\n$$PA \\cdot BC = PB \\cdot AC + PC \\cdot AB.$$\nSubstituting $AB = BC = CA = s > 0$ gives $PA \\cdot s = PB \\cdot s + PC \\cdot s$. Dividing through by $s$ yields $PA = PB + PC$.`
      },
      {
        num: 3, marks: 10, topic: 'Orthocentre, Midpoint & Tangent to Circumcircle',
        prompt: `Let $ABC$ be an acute triangle with altitudes $BE$ (with $E$ on $AC$) and $CF$ (with $F$ on $AB$) intersecting at the orthocentre $H$. Let $M$ be the midpoint of $BC$. Prove that lines $ME$ and $MF$ are tangent to the circumcircle of $\\triangle AEF$.`,
        solution: `Since $\\angle AEB = \\angle AFC = 90^\\circ$, the quadrilateral $AEHF$ is cyclic with diameter $AH$. Thus the centre of the circumcircle $\\omega$ of $\\triangle AEF$ is the midpoint $N$ of $AH$, and $NA = NE = NH$.\nBecause $\\triangle BEC$ is right-angled at $E$ and $M$ is the midpoint of hypotenuse $BC$, we have $ME = MC = MB$.\nNow chase angles at $E$ (noting $A, E, C$ are collinear):\n- In isosceles $\\triangle NAE$, $\\angle NEA = \\angle NAE = \\angle HAC = 90^\\circ - C$.\n- In isosceles $\\triangle MEC$, $\\angle MEC = \\angle MCE = C$.\nSince $A, E, C$ lie on a straight line,\n$$\\angle NEM = 180^\\circ - \\angle NEA - \\angle MEC = 180^\\circ - (90^\\circ - C) - C = 90^\\circ.$$\nSince $NE$ is a radius of $\\omega$ and $ME \\perp NE$, $ME$ is tangent to $\\omega$ at $E$. By symmetry, $MF$ is tangent to $\\omega$ at $F$.`
      },
      {
        num: 4, marks: 10, topic: 'Ceva Theorem & Van Aubel / Mass Points',
        prompt: `In $\\triangle ABC$, points $D, E, F$ lie on sides $BC, CA, AB$ respectively such that $BD : DC = 2 : 3$, $CE : EA = 3 : 4$, and cevians $AD, BE, CF$ are concurrent at a point $P$.\n(a) [5m] Find the exact ratio $AF : FB$.\n(b) [5m] Find the exact ratio $AP : PD$.`,
        solution: `(a) By Ceva's Theorem for concurrent cevians $AD, BE, CF$:\n$$\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1 \\implies \\frac{2}{3} \\cdot \\frac{3}{4} \\cdot \\frac{AF}{FB} = 1 \\implies \\frac{AF}{FB} = 2.$$\nThus $AF : FB = 2 : 1$.\n(b) Assign mass points so that $P$ is the centre of mass: place mass $4$ at $C$ and mass $6$ at $B$ (so $BD : DC = 4 : 6 = 2 : 3$, giving mass $10$ at $D$). Since $CE : EA = 3 : 4$, place mass $3$ at $A$ (check: $AF : FB = 6 : 3 = 2 : 1$, consistent!).\nBalancing along cevian $AD$, the masses at $A$ and $D$ are $3$ and $10$ respectively, so $AP : PD = 10 : 3$.\n(Equivalently, by Van Aubel's Theorem: $\\frac{AP}{PD} = \\frac{AF}{FB} + \\frac{AE}{EC} = 2 + \\frac{4}{3} = \\frac{10}{3}$.)`
      },
      {
        num: 5, marks: 10, topic: 'Incircle & Excircle Tangency Symmetry',
        prompt: `In $\\triangle ABC$, the incircle touches side $BC$ at $D$, and the excircle opposite vertex $A$ touches side $BC$ at $D'$. Prove that $BD = CD'$, and deduce that the midpoint $M$ of $BC$ is also the midpoint of segment $DD'$.`,
        solution: `Let $a = BC$, $b = CA$, $c = AB$, and let $s = \\frac{a + b + c}{2}$ be the semiperimeter.\nFor the incircle touching $BC, CA, AB$ at $D, E, F$: equal tangents from each vertex give $AF = AE = s - a$, $BD = BF = s - b$, and $CD = CE = s - c$.\nFor the $A$-excircle touching $BC$ at $D'$ and the extensions of $AB, AC$ at $F', E'$: equal tangents from $A$ give $AF' = AE'$, and\n$$AF' + AE' = (AB + BF') + (AC + CE') = (c + BD') + (b + CD') = b + c + a = 2s \\implies AF' = AE' = s.$$\nHence $CD' = CE' = AE' - AC = s - b$.\nComparing the two results gives $BD = s - b = CD'$.\nTherefore, the distance from $M$ to $D$ equals $|BM - BD| = |CM - CD'|$, which equals the distance from $M$ to $D'$ (with $D, D'$ on opposite sides of $M$, or both at $M$ if $b = c$). Thus $M$ is the midpoint of $DD'$.`
      }
    ]
  },

  'oly-geo-b': {
    moduleId: 'oly-geo-b',
    baseModuleId: 'oly-geo',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-4 Exam B',
    title: 'Euclidean & Olympiad Geometry — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Radical Axis & Radical Centre Theorem',
        prompt: `Three circles $\\omega_1, \\omega_2, \\omega_3$ have non-collinear centres, and every pair of circles intersects at two distinct points. Prove that the three lines joining the intersection points of each pair of circles are concurrent at a single point.`,
        solution: `For any circle $\\omega_i$ with centre $O_i$ and radius $r_i$, denote the power of a point $P$ with respect to $\\omega_i$ by $\\operatorname{Pow}_{\\omega_i}(P) = PO_i^2 - r_i^2$.\nThe radical axis $\\ell_{ij}$ of $\\omega_i$ and $\\omega_j$ is the locus of points $P$ satisfying $\\operatorname{Pow}_{\\omega_i}(P) = \\operatorname{Pow}_{\\omega_j}(P)$; it is a straight line perpendicular to $O_i O_j$, and when $\\omega_i, \\omega_j$ intersect at two points, both intersection points have power $0$ with respect to both circles, so $\\ell_{ij}$ is precisely the line through those two intersection points.\nSince $O_1, O_2, O_3$ are not collinear, lines $O_1 O_2$ and $O_2 O_3$ are not parallel, so their perpendiculars $\\ell_{12}$ and $\\ell_{23}$ are not parallel and intersect at a unique point $R$.\nAt $R$, we have $\\operatorname{Pow}_{\\omega_1}(R) = \\operatorname{Pow}_{\\omega_2}(R)$ (since $R \\in \\ell_{12}$) and $\\operatorname{Pow}_{\\omega_2}(R) = \\operatorname{Pow}_{\\omega_3}(R)$ (since $R \\in \\ell_{23}$).\nBy transitivity, $\\operatorname{Pow}_{\\omega_1}(R) = \\operatorname{Pow}_{\\omega_3}(R)$, so $R$ also lies on $\\ell_{13}$. Thus all three common-chord lines concur at the radical centre $R$.`
      },
      {
        num: 2, marks: 10, topic: 'Euler Line via Homothety',
        prompt: `Let $ABC$ be a non-equilateral triangle with circumcentre $O$, centroid $G$, and orthocentre $H$, and let $M$ be the midpoint of $BC$. Prove that $O, G, H$ are collinear with $HG = 2GO$ and $AH = 2OM$.`,
        solution: `Consider the homothety $\\mathcal{H}$ centred at the centroid $G$ with scale factor $-\\frac{1}{2}$.\nSince $G$ divides each median in the ratio $2 : 1$ from vertex to midpoint, $\\mathcal{H}$ maps the vertices $A, B, C$ of $\\triangle ABC$ to the midpoints $M_A (= M), M_B, M_C$ of sides $BC, CA, AB$ respectively.\nBecause a homothety maps lines to parallel lines, $\\mathcal{H}$ maps the altitude of $\\triangle ABC$ from $A$ (which passes through $A$ and is perpendicular to $BC$) to the line through $M_A$ perpendicular to $BC$ — which is precisely the perpendicular bisector of $BC$!\nSimilarly, the altitudes from $B$ and $C$ are mapped to the perpendicular bisectors of $CA$ and $AB$.\nConsequently, the concurrency point $H$ of the altitudes of $\\triangle ABC$ is mapped by $\\mathcal{H}$ to the concurrency point $O$ of the perpendicular bisectors, i.e., $\\mathcal{H}(H) = O$.\nBy definition of a homothety centred at $G$ with ratio $-\\frac{1}{2}$:\n1. $\\overrightarrow{GO} = -\\frac{1}{2}\\overrightarrow{GH}$, so $O, G, H$ are collinear with $HG = 2GO$.\n2. Segment $AH$ is mapped to segment $M_A O = MO$, so $MO = \\frac{1}{2}AH \\implies AH = 2OM$.`
      },
      {
        num: 3, marks: 10, topic: 'Stewart Theorem',
        prompt: `In $\\triangle ABC$, the side lengths are $AB = 7$, $AC = 8$, and $BC = 9$. Point $D$ lies on side $BC$ such that $BD = 3$ and $DC = 6$. Find the exact length of segment $AD$.`,
        solution: `Let $d = AD$, $m = BD = 3$, $n = DC = 6$, $a = BC = 9$, $b = AC = 8$, $c = AB = 7$.\nBy Stewart's Theorem ($b^2 m + c^2 n = a(d^2 + mn)$):\n$$8^2(3) + 7^2(6) = 9(d^2 + 3 \\cdot 6)$$\n$$192 + 294 = 9(d^2 + 18) \\implies 486 = 9(d^2 + 18) \\implies d^2 + 18 = 54 \\implies d^2 = 36.$$\nHence $AD = 6$.`
      },
      {
        num: 4, marks: 10, topic: 'Incenter-Excenter Lemma (Fact 5)',
        prompt: `Let $I$ be the incentre of $\\triangle ABC$, and let the ray $AI$ intersect the circumcircle of $\\triangle ABC$ again at $M$. Prove that $MB = MC = MI$.`,
        solution: `Since $AI$ bisects $\\angle BAC$, we have $\\angle BAM = \\angle CAM = \\frac{A}{2}$. Equal inscribed angles subtend equal chords, so $MB = MC$.\nTo show $MB = MI$, compute the angles of $\\triangle MBI$:\n- By inscribed angles on arc $MC$, $\\angle MBC = \\angle MAC = \\frac{A}{2}$. Since $BI$ bisects $\\angle ABC$, $\\angle IBC = \\frac{B}{2}$. Thus\n$$\\angle MBI = \\angle MBC + \\angle CBI = \\frac{A}{2} + \\frac{B}{2}.$$\n- By the Exterior Angle Theorem on $\\triangle ABI$,\n$$\\angle BIM = \\angle BAI + \\angle ABI = \\frac{A}{2} + \\frac{B}{2}.$$\nSince $\\angle MBI = \\angle BIM$, triangle $\\triangle MBI$ is isosceles with $MB = MI$. Therefore $MB = MC = MI$.`
      },
      {
        num: 5, marks: 10, topic: 'Spiral Similarity & Cyclic Quadrilaterals',
        prompt: `Two circles $\\omega_1$ and $\\omega_2$ intersect at two distinct points $P$ and $Q$. A line through $P$ meets $\\omega_1$ again at $A$ and $\\omega_2$ again at $B$, and a second line through $P$ meets $\\omega_1$ again at $C$ and $\\omega_2$ again at $D$ (with $P$ lying strictly between $A$ and $B$, and strictly between $C$ and $D$). Prove that $\\triangle QAC \\sim \\triangle QBD$.`,
        solution: `We show two pairs of corresponding angles are equal using directed angles modulo $180^\\circ$ on the cyclic quadrilaterals $QAPC$ (on $\\omega_1$) and $QBPD$ (on $\\omega_2$):\n- In $\\omega_1$, points $Q, A, P, C$ are concyclic, so $\\measuredangle QAC = \\measuredangle QPC$.\n- Since $C, P, D$ are collinear, $\\measuredangle QPC = \\measuredangle QPD$.\n- In $\\omega_2$, points $Q, B, P, D$ are concyclic, so $\\measuredangle QPD = \\measuredangle QBD$.\nHence $\\measuredangle QAC = \\measuredangle QBD$.\nSimilarly:\n- In $\\omega_1$, $\\measuredangle QCA = \\measuredangle QPA$.\n- Since $A, P, B$ are collinear, $\\measuredangle QPA = \\measuredangle QPB$.\n- In $\\omega_2$, $\\measuredangle QPB = \\measuredangle QDB$.\nHence $\\measuredangle QCA = \\measuredangle QDB$.\nBy AA similarity (and preserving orientation), $\\triangle QAC \\sim \\triangle QBD$ (indeed, $Q$ is the centre of the spiral similarity mapping segment $AC$ to segment $BD$).`
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 5. oly-rare — Rare Olympiad Weapons & Advanced Techniques (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-rare-a': {
    moduleId: 'oly-rare-a',
    baseModuleId: 'oly-rare',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-5 Exam A',
    title: 'Rare Olympiad Weapons & Advanced Techniques — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Vieta Jumping (k = 3)',
        prompt: `Let $a$ and $b$ be positive integers such that $ab$ divides $a^2 + b^2 + 1$. Prove that\n$$\\frac{a^2 + b^2 + 1}{ab} = 3.$$`,
        solution: `Let $k = \\frac{a^2 + b^2 + 1}{ab} \\in \\mathbb{Z}^+$. Among all positive integer pairs $(a, b)$ yielding this same value $k$, choose one minimising $a + b$, with $a \\ge b \\ge 1$.\nView $a^2 - kab + (b^2 + 1) = 0$ as a quadratic in $a$; its second root is $a' = kb - a = \\frac{b^2 + 1}{a}$.\nSince $a' = kb - a \\in \\mathbb{Z}$ and $a' = \\frac{b^2 + 1}{a} > 0$, $a'$ is a positive integer, so $(a', b)$ is also a valid solution.\nBy minimality of $a + b$, we must have $a' \\ge a$, which gives:\n$$\\frac{b^2 + 1}{a} \\ge a \\implies a^2 \\le b^2 + 1.$$\nSince $a \\ge b$ are positive integers, the only possibilities are:\n- $a = b$: then $k = \\frac{2a^2 + 1}{a^2} = 2 + \\frac{1}{a^2} \\in \\mathbb{Z} \\implies a = 1 \\implies k = 3$.\n- $a > b$: then $a \\ge b + 1 \\implies a^2 \\ge b^2 + 2b + 1 > b^2 + 1$, contradicting $a^2 \\le b^2 + 1$.\nTherefore $k = 3$ is the only possible value.`
      },
      {
        num: 2, marks: 10, topic: 'Probabilistic Method — Linearity of Expectation',
        prompt: `Prove that for every integer $n \\ge 3$, it is possible to colour each edge of the complete graph $K_n$ either red or blue such that the total number of monochromatic triangles is at most $\\frac{1}{4}\\binom{n}{3}$.`,
        solution: `Colour each of the $\\binom{n}{2}$ edges of $K_n$ independently and uniformly at random — red with probability $\\frac{1}{2}$ and blue with probability $\\frac{1}{2}$.\nFor each of the $\\binom{n}{3}$ triangles $T$ in $K_n$, define the indicator random variable $X_T = 1$ if $T$ is monochromatic and $0$ otherwise.\nSince $T$ has $3$ independent edges, the probability that all $3$ are red is $\\frac{1}{8}$ and all $3$ are blue is $\\frac{1}{8}$, so\n$$\\mathbb{E}[X_T] = \\mathbb{P}(T \\text{ is monochromatic}) = \\frac{1}{8} + \\frac{1}{8} = \\frac{1}{4}.$$\nLet $X = \\sum_T X_T$ be the total number of monochromatic triangles. By linearity of expectation,\n$$\\mathbb{E}[X] = \\sum_T \\mathbb{E}[X_T] = \\frac{1}{4}\\binom{n}{3}.$$\nSince the average over all colourings is $\\frac{1}{4}\\binom{n}{3}$, there must exist at least one colouring with $X \\le \\frac{1}{4}\\binom{n}{3}$.`
      },
      {
        num: 3, marks: 10, topic: 'Generating Functions for Linear Recurrences',
        prompt: `A sequence $(a_n)_{n \\ge 0}$ is defined by $a_0 = 2$, $a_1 = 5$, and $a_n = 5a_{n-1} - 6a_{n-2}$ for all $n \\ge 2$.\n(a) [6m] Find a closed-form formula for $a_n$ in terms of $n$.\n(b) [4m] Hence compute $a_{10}$.`,
        solution: `(a) Let $A(x) = \\sum_{n=0}^{\\infty} a_n x^n$. Multiplying the recurrence by $x^n$ and summing for $n \\ge 2$:\n$$\\big(A(x) - 2 - 5x\\big) = 5x\\big(A(x) - 2\\big) - 6x^2 A(x)$$\n$$A(x)(1 - 5x + 6x^2) = 2 - 5x \\implies A(x) = \\frac{2 - 5x}{(1 - 2x)(1 - 3x)} = \\frac{1}{1 - 2x} + \\frac{1}{1 - 3x}.$$\nExpanding both geometric series gives $a_n = 2^n + 3^n$ for all $n \\ge 0$.\n(b) $a_{10} = 2^{10} + 3^{10} = 1024 + 59049 = 60073$.`
      },
      {
        num: 4, marks: 10, topic: 'Linear Algebra over F_2 — Lights Out Grid',
        prompt: `All $16$ lights on a $4 \\times 4$ grid are initially OFF. In a single move, you choose one cell $(r, c)$ and toggle (switch ON $\\leftrightarrow$ OFF) that cell together with all other cells in row $r$ and column $c$.\n(a) [4m] Show that it is possible to turn all $16$ lights ON.\n(b) [6m] Prove that if each cell may be chosen at most once, there is a UNIQUE set of moves that turns all $16$ lights ON.`,
        solution: `(a) Choose every one of the $16$ cells exactly once. Each cell $(r, c)$ is toggled by itself, the $3$ other cells in row $r$, and the $3$ other cells in column $c$, for a total of $1 + 3 + 3 = 7$ toggles. Since $7$ is odd, every light ends up ON.\n(b) Work over $\\mathbb{F}_2$. Let $M$ be the $16 \\times 16$ toggle matrix whose entry $M_{(r_1,c_1),(r_2,c_2)} = 1$ iff $r_1 = r_2$ or $c_1 = c_2$. We compute $M^2$ over $\\mathbb{F}_2$ by counting cells $(r, c)$ toggled by both $(r_1, c_1)$ and $(r_2, c_2)$:\n- If $(r_1, c_1) = (r_2, c_2)$: $7 \\equiv 1 \\pmod 2$.\n- If $r_1 = r_2, c_1 \\neq c_2$: all $4$ cells in row $r_1$, so $4 \\equiv 0 \\pmod 2$.\n- If $c_1 = c_2, r_1 \\neq r_2$: all $4$ cells in column $c_1$, so $4 \\equiv 0 \\pmod 2$.\n- If $r_1 \\neq r_2$ and $c_1 \\neq c_2$: exactly the $2$ cells $(r_1, c_2)$ and $(r_2, c_1)$, so $2 \\equiv 0 \\pmod 2$.\nThus $M^2 = I_{16}$ over $\\mathbb{F}_2$, so $M$ is invertible! Therefore the system $M\\mathbf{x} = \\mathbf{1}$ has the unique solution $\\mathbf{x} = M\\mathbf{1} = \\mathbf{1}$ (all $16$ cells chosen).`
      },
      {
        num: 5, marks: 10, topic: 'Smoothing / Mixing Variables Inequality',
        prompt: `Let $a, b, c$ be non-negative real numbers such that $a + b + c = 3$. Find the maximum possible value of\n$$ab + bc + ca - abc,$$\nand determine all triples $(a, b, c)$ achieving this maximum.`,
        solution: `The maximum value is $\\frac{9}{4}$, achieved at $(0, \\frac{3}{2}, \\frac{3}{2})$ and its permutations.\nWithout loss of generality, assume $0 \\le a \\le b \\le c$. Since $a + b + c = 3$, we have $a \\le 1$, so $1 - a \\ge 0$.\nRewrite the expression as:\n$$E(a, b, c) = a(b + c) + bc(1 - a).$$\nHolding $a$ fixed (so $b + c = 3 - a$ is fixed), since $1 - a \\ge 0$, AM-GM gives $bc \\le \\left(\\frac{b + c}{2}\\right)^2 = \\frac{(3 - a)^2}{4}$, with equality iff $b = c = \\frac{3 - a}{2}$ (or $a = 1$).\nTherefore:\n$$E(a, b, c) \\le a(3 - a) + \\frac{(3 - a)^2(1 - a)}{4} = \\frac{12a - 4a^2 + (9 - 6a + a^2)(1 - a)}{4}$$\n$$= \\frac{9 - 3a + 3a^2 - a^3}{4} = \\frac{9 - a(a^2 - 3a + 3)}{4}.$$\nSince $a^2 - 3a + 3 = (a - \\frac{3}{2})^2 + \\frac{3}{4} > 0$ and $a \\ge 0$, we have $a(a^2 - 3a + 3) \\ge 0$, so $E(a, b, c) \\le \\frac{9}{4}$.\nEquality requires $a = 0$ and $b = c = \\frac{3}{2}$. By symmetry, the maximum $\\frac{9}{4}$ occurs precisely at $(0, \\frac{3}{2}, \\frac{3}{2})$, $(\\frac{3}{2}, 0, \\frac{3}{2})$, and $(\\frac{3}{2}, \\frac{3}{2}, 0)$.`
      }
    ]
  },

  'oly-rare-b': {
    moduleId: 'oly-rare-b',
    baseModuleId: 'oly-rare',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-5 Exam B',
    title: 'Rare Olympiad Weapons & Advanced Techniques — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Homothety / Inversion on Internally Tangent Circles',
        prompt: `Two circles $\\omega_1$ and $\\omega_2$ are internally tangent at a point $A$, with $\\omega_1$ lying inside $\\omega_2$. A chord $BC$ of $\\omega_2$ is tangent to $\\omega_1$ at $D$. Prove that ray $AD$ bisects $\\angle BAC$.`,
        solution: `Let ray $AD$ intersect $\\omega_2$ again at $M$. Consider the homothety $\\mathcal{H}$ centred at $A$ that maps $\\omega_1$ onto $\\omega_2$ (with scale factor $R_2 / R_1 > 1$).\nSince $D \\in \\omega_1$ and $A, D, M$ are collinear with $M \\in \\omega_2$, we have $\\mathcal{H}(D) = M$.\nTherefore, $\\mathcal{H}$ maps the tangent line $BC$ to $\\omega_1$ at $D$ to the tangent line $\\ell$ to $\\omega_2$ at $M$, which implies $\\ell \\parallel BC$.\nBecause the tangent to $\\omega_2$ at $M$ is parallel to chord $BC$, $M$ is the midpoint of arc $BC$ (not containing $A$).\nHence arcs $BM$ and $MC$ are equal, so their inscribed angles satisfy $\\angle BAM = \\angle CAM$, i.e., $AD$ bisects $\\angle BAC$.`
      },
      {
        num: 2, marks: 10, topic: 'Combinatorial Games — Symmetry Strategy',
        prompt: `Two players take turns placing identical flat circular coins of radius $1$ onto a circular table of radius $R \\ge 1$. Coins may not overlap previously placed coins and must lie completely within the table. The last player able to place a coin wins. Prove that the first player has a winning strategy.`,
        solution: `Since $R \\ge 1$, the first player places the very first coin centred at the EXACT centre $O$ of the circular table.\nThereafter, whenever the second player legally places a coin centred at a point $P \\neq O$, the first player immediately responds by placing a coin centred at $P'$, the reflection of $P$ through $O$ (i.e., $180^\\circ$ rotation around $O$).\nWe verify $P'$ is always a legal move:\n1. Since $P$ lies at distance at most $R - 1$ from $O$, so does $P'$, hence the coin at $P'$ lies completely inside the table.\n2. The coin at $P$ does not overlap the central coin at $O$, so $OP \\ge 2$, which implies $PP' = 2 \\cdot OP \\ge 4 > 2$; thus the coin at $P'$ does not overlap the coin at $P$ or at $O$.\n3. By rotational symmetry of all previously placed coins, if $P$ did not overlap any earlier coin $Q$, then $P'$ does not overlap its mirror image $Q'$.\nSince the table has finite area, the game must terminate; because the first player can always reply to any legal move of the second player, the first player must place the last coin and win.`
      },
      {
        num: 3, marks: 10, topic: 'Linear Algebra over F_2 — Oddtown Theorem',
        prompt: `In a town of $n$ residents, $m$ clubs are formed such that:\n1. Every club has an odd number of members, and\n2. Every pair of distinct clubs has an even number of members in common.\nProve that $m \\le n$.`,
        solution: `Represent each club $C_i$ ($1 \\le i \\le m$) by its incidence vector $\\mathbf{v}_i \\in \\mathbb{F}_2^n$, where the $j$-th entry is $1$ if resident $j \\in C_i$ and $0$ otherwise.\nOver $\\mathbb{F}_2$, the standard dot product satisfies:\n- $\\mathbf{v}_i \\cdot \\mathbf{v}_i = |C_i| \\equiv 1 \\pmod 2$ for every $i$, and\n- $\\mathbf{v}_i \\cdot \\mathbf{v}_k = |C_i \\cap C_k| \\equiv 0 \\pmod 2$ for all $i \\neq k$.\nWe prove $\\mathbf{v}_1, \\dots, \\mathbf{v}_m$ are linearly independent over $\\mathbb{F}_2$. Suppose $\\sum_{i=1}^m c_i \\mathbf{v}_i = \\mathbf{0}$ for scalars $c_i \\in \\mathbb{F}_2$.\nTaking the dot product of both sides with $\\mathbf{v}_k$ gives:\n$$0 = \\mathbf{v}_k \\cdot \\left(\\sum_{i=1}^m c_i \\mathbf{v}_i\\right) = \\sum_{i=1}^m c_i (\\mathbf{v}_k \\cdot \\mathbf{v}_i) = c_k (1) = c_k$$\nfor every $k \\in \\{1, \\dots, m\\}$. Thus $c_1 = \\dots = c_m = 0$.\nSince $\\mathbb{F}_2^n$ has dimension $n$ over $\\mathbb{F}_2$, at most $n$ linearly independent vectors can exist, so $m \\le n$.`
      },
      {
        num: 4, marks: 10, topic: 'Complex Roots of Unity — Sine Product Identity',
        prompt: `Let $n \\ge 2$ be an integer. Prove that\n$$\\prod_{k=1}^{n-1} \\sin\\frac{k\\pi}{n} = \\frac{n}{2^{n-1}}.$$`,
        solution: `Let $\\omega = e^{2\\pi i/n}$ be a primitive $n$-th root of unity. Then $z^n - 1 = (z - 1)\\prod_{k=1}^{n-1} (z - \\omega^k)$, so dividing by $z - 1$ gives\n$$1 + z + z^2 + \\dots + z^{n-1} = \\prod_{k=1}^{n-1} (z - \\omega^k).$$\nSetting $z = 1$ yields $\\prod_{k=1}^{n-1} (1 - \\omega^k) = n$.\nNow compute the modulus of each factor:\n$$|1 - \\omega^k| = \\left|1 - e^{2k\\pi i/n}\\right| = \\left|e^{k\\pi i/n}\\left(e^{-k\\pi i/n} - e^{k\\pi i/n}\\right)\\right| = \\left|-2i\\sin\\frac{k\\pi}{n}\\right| = 2\\sin\\frac{k\\pi}{n}$$\n(since $\\sin\\frac{k\\pi}{n} > 0$ for $1 \\le k \\le n - 1$).\nTaking moduli of $\\prod_{k=1}^{n-1}(1 - \\omega^k) = n$ gives $2^{n-1} \\prod_{k=1}^{n-1} \\sin\\frac{k\\pi}{n} = n$, hence $\\prod_{k=1}^{n-1} \\sin\\frac{k\\pi}{n} = \\frac{n}{2^{n-1}}$.`
      },
      {
        num: 5, marks: 10, topic: 'Intermediate Value Theorem — Universal Chord Theorem',
        prompt: `Let $f: [0, 1] \\to \\mathbb{R}$ be a continuous function such that $f(0) = f(1)$. Prove that for every positive integer $n$, there exists a real number $x \\in \\left[0, 1 - \\frac{1}{n}\\right]$ such that\n$$f\\!\\left(x + \\frac{1}{n}\\right) = f(x).$$`,
        solution: `Define the continuous function $g: \\left[0, 1 - \\frac{1}{n}\\right] \\to \\mathbb{R}$ by $g(x) = f\\!\\left(x + \\frac{1}{n}\\right) - f(x)$.\nConsider the telescoping sum of $g$ at the $n$ equally spaced points $x_k = \\frac{k}{n}$ for $k = 0, 1, \\dots, n - 1$:\n$$\\sum_{k=0}^{n-1} g\\!\\left(\\frac{k}{n}\\right) = \\sum_{k=0}^{n-1} \\left(f\\!\\left(\\frac{k + 1}{n}\\right) - f\\!\\left(\\frac{k}{n}\\right)\\right) = f(1) - f(0) = 0.$$\nIf $g(k/n) = 0$ for some $k$, then $x = k/n$ immediately satisfies the claim.\nOtherwise, since the $n$ values sum to $0$, at least one value $g(a/n) > 0$ and at least one value $g(b/n) < 0$.\nBy the Intermediate Value Theorem applied to the continuous function $g$ on the closed interval between $a/n$ and $b/n$, there exists $x \\in \\left[0, 1 - \\frac{1}{n}\\right]$ such that $g(x) = 0$, i.e., $f\\!\\left(x + \\frac{1}{n}\\right) = f(x)$.`
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 6. oly-smo — SMO Open & Putnam Mixed Problem-Solving (Exam A & Exam B)
  // -------------------------------------------------------------------------
  'oly-smo-a': {
    moduleId: 'oly-smo-a',
    baseModuleId: 'oly-smo',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-6 Exam A',
    title: 'SMO Open & Putnam Mixed Problem-Solving — Mastery Paper A (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Floor Function Summation by Blocks',
        prompt: `Evaluate the exact integer value of\n$$\\sum_{k=1}^{99} \\left\\lfloor \\sqrt{k} \\right\\rfloor.$$`,
        solution: `For each integer $m \\in \\{1, 2, \\dots, 9\\}$, we have $\\lfloor \\sqrt{k} \\rfloor = m$ precisely when $m^2 \\le k \\le (m + 1)^2 - 1 = m^2 + 2m$, which consists of $(m^2 + 2m) - m^2 + 1 = 2m + 1$ consecutive integers.\nSince $99 = 10^2 - 1$, the sum splits cleanly into blocks for $m = 1, 2, \\dots, 9$:\n$$\\sum_{k=1}^{99} \\lfloor \\sqrt{k} \\rfloor = \\sum_{m=1}^{9} m(2m + 1) = 2\\sum_{m=1}^{9} m^2 + \\sum_{m=1}^{9} m = 2 \\cdot \\frac{9 \\cdot 10 \\cdot 19}{6} + \\frac{9 \\cdot 10}{2} = 570 + 45 = 615.$$`
      },
      {
        num: 2, marks: 10, topic: 'Definite Integral Symmetry (King Property)',
        prompt: `Find the exact value of the definite integral\n$$I = \\int_0^{\\pi/2} \\frac{\\sin^{2026} x}{\\sin^{2026} x + \\cos^{2026} x}\\,dx.$$`,
        solution: `Substitute $u = \\frac{\\pi}{2} - x$ (so $dx = -du$, $\\sin x = \\cos u$, and $\\cos x = \\sin u$):\n$$I = \\int_0^{\\pi/2} \\frac{\\cos^{2026} u}{\\cos^{2026} u + \\sin^{2026} u}\\,du.$$\nAdding the two expressions for $I$ (using the same dummy variable $x$):\n$$2I = \\int_0^{\\pi/2} \\frac{\\sin^{2026} x + \\cos^{2026} x}{\\sin^{2026} x + \\cos^{2026} x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}.$$\nTherefore $I = \\frac{\\pi}{4}$.`
      },
      {
        num: 3, marks: 10, topic: 'Simon Favourite Factoring Trick',
        prompt: `Find all pairs of integers $(x, y)$ satisfying\n$$xy - 3x - 5y = 2,$$\nand find the sum of all possible values of $x$.`,
        solution: `Add $15$ to both sides to factor the left-hand side:\n$$xy - 3x - 5y + 15 = 17 \\implies (x - 5)(y - 3) = 17.$$\nSince $17$ is prime, the factor pairs $(x - 5, y - 3)$ are $(1, 17)$, $(17, 1)$, $(-1, -17)$, and $(-17, -1)$.\nAdding $(5, 3)$ to each pair yields all $4$ integer solutions:\n$$(6, 20), \\quad (22, 4), \\quad (4, -14), \\quad (-12, 2).$$\nThe sum of all possible values of $x$ is $6 + 22 + 4 + (-12) = 20$.`
      },
      {
        num: 4, marks: 10, topic: 'Right Triangle Inradius & Euler Distance OI',
        prompt: `In right triangle $\\triangle ABC$ with $\\angle C = 90^\\circ$, the legs have lengths $AC = 6$ and $BC = 8$.\n(a) [4m] Find the exact inradius $r$ and circumradius $R$ of $\\triangle ABC$.\n(b) [6m] Find the exact distance $OI$ between the circumcentre $O$ and the incentre $I$.`,
        solution: `(a) The hypotenuse is $AB = \\sqrt{6^2 + 8^2} = 10$. For a right triangle, the circumcentre $O$ is the midpoint of the hypotenuse, so $R = \\frac{10}{2} = 5$.\nThe inradius is $r = \\frac{a + b - c}{2} = \\frac{6 + 8 - 10}{2} = 2$.\n(b) By Euler's formula $OI^2 = R(R - 2r) = 5(5 - 4) = 5$, so $OI = \\sqrt{5}$.\n(Direct coordinate check: place $C = (0, 0)$, $A = (0, 6)$, $B = (8, 0)$. Then $O = (4, 3)$ and $I = (r, r) = (2, 2)$, giving $OI = \\sqrt{(4 - 2)^2 + (3 - 2)^2} = \\sqrt{5}$.)`
      },
      {
        num: 5, marks: 10, topic: 'Putnam Sequence Bounding via Squaring',
        prompt: `A sequence $(x_n)_{n \\ge 1}$ is defined by $x_1 = 1$ and\n$$x_{n+1} = x_n + \\frac{1}{x_n} \\quad \\text{for all } n \\ge 1.$$\nProve that $x_{100} > 14$.`,
        solution: `Clearly $x_n > 0$ for all $n \\ge 1$. Squaring the recurrence relation gives:\n$$x_{n+1}^2 = \\left(x_n + \\frac{1}{x_n}\\right)^2 = x_n^2 + 2 + \\frac{1}{x_n^2} > x_n^2 + 2.$$\nSumming the strict inequality $x_{k+1}^2 - x_k^2 > 2$ from $k = 1$ to $k = 99$ telescopes to:\n$$x_{100}^2 - x_1^2 > 2 \\times 99 = 198 \\implies x_{100}^2 > 1 + 198 = 199 > 196 = 14^2.$$\nSince $x_{100} > 0$, taking square roots yields $x_{100} > 14$.`
      }
    ]
  },

  'oly-smo-b': {
    moduleId: 'oly-smo-b',
    baseModuleId: 'oly-smo',
    pillar: 'olympiad',
    examType: 'topic',
    code: 'OLY-6 Exam B',
    title: 'SMO Open & Putnam Mixed Problem-Solving — Mastery Paper B (5 Qs · 50 Marks)',
    durationMins: 90,
    totalMarks: 50,
    questions: [
      {
        num: 1, marks: 10, topic: 'Putnam Telescoping Product',
        prompt: `Evaluate the exact value of\n$$P = \\prod_{k=2}^{100} \\frac{k^3 - 1}{k^3 + 1}$$\nas a fraction in lowest terms.`,
        solution: `Factor numerator and denominator:\n$$\\frac{k^3 - 1}{k^3 + 1} = \\frac{k - 1}{k + 1} \\cdot \\frac{k^2 + k + 1}{k^2 - k + 1}.$$\nNotice that if $g(k) = k^2 - k + 1$, then $g(k + 1) = (k + 1)^2 - (k + 1) + 1 = k^2 + k + 1$. Thus both factors telescope independently:\n- $\\prod_{k=2}^{100} \\frac{k - 1}{k + 1} = \\frac{1 \\cdot 2 \\cdot 3 \\cdots 99}{3 \\cdot 4 \\cdot 5 \\cdots 101} = \\frac{1 \\cdot 2}{100 \\cdot 101}$.\n- $\\prod_{k=2}^{100} \\frac{g(k + 1)}{g(k)} = \\frac{g(101)}{g(2)} = \\frac{100^2 + 100 + 1}{2^2 - 2 + 1} = \\frac{10101}{3}$.\nMultiplying the two results:\n$$P = \\frac{2}{100 \\cdot 101} \\cdot \\frac{10101}{3} = \\frac{2 \\cdot 3367}{10100} = \\frac{3367}{5050}.$$\n(Since $\\gcd(3367, 5050) = 1$, as $5050 = 2 \\cdot 5^2 \\cdot 101$ and $3367 = 7 \\cdot 13 \\cdot 37$, this is in lowest terms.)`
      },
      {
        num: 2, marks: 10, topic: 'Trigonometric Product Identity',
        prompt: `Find the exact value of $\\sin 10^\\circ \\sin 30^\\circ \\sin 50^\\circ \\sin 70^\\circ$.`,
        solution: `Since $\\sin 30^\\circ = \\frac{1}{2}$, let $P = \\sin 10^\\circ \\sin 50^\\circ \\sin 70^\\circ = \\cos 80^\\circ \\cos 40^\\circ \\cos 20^\\circ$.\nMultiply $P$ by $8\\sin 20^\\circ$ and apply the double-angle formula repeatedly:\n$$8\\sin 20^\\circ \\cdot P = (2\\sin 20^\\circ \\cos 20^\\circ) \\cdot 4\\cos 40^\\circ \\cos 80^\\circ = (2\\sin 40^\\circ \\cos 40^\\circ) \\cdot 2\\cos 80^\\circ$$\n$$= 2\\sin 80^\\circ \\cos 80^\\circ = \\sin 160^\\circ = \\sin 20^\\circ.$$\nDividing by $8\\sin 20^\\circ \\neq 0$ gives $P = \\frac{1}{8}$.\nMultiplying by $\\sin 30^\\circ = \\frac{1}{2}$ yields $\\sin 10^\\circ \\sin 30^\\circ \\sin 50^\\circ \\sin 70^\\circ = \\frac{1}{16}$.`
      },
      {
        num: 3, marks: 10, topic: 'Probability Symmetry & Binomial Coefficients',
        prompt: `A fair coin is tossed $2n$ times ($n \\ge 1$). Prove that the probability of obtaining strictly more heads than tails is\n$$\\frac{1}{2}\\left(1 - \\frac{1}{4^n}\\binom{2n}{n}\\right).$$`,
        solution: `Let $H$ and $T$ denote the numbers of heads and tails in $2n$ tosses ($H + T = 2n$). The sample space partitions into three mutually exclusive events: $\\{H > T\\}$, $\\{H < T\\}$, and $\\{H = T\\}$.\nSince the coin is fair, by symmetry swapping heads and tails, $\\mathbb{P}(H > T) = \\mathbb{P}(H < T)$.\nMeanwhile, $\\mathbb{P}(H = T) = \\mathbb{P}(H = n) = \\frac{1}{2^{2n}}\\binom{2n}{n} = \\frac{1}{4^n}\\binom{2n}{n}$.\nSince the three probabilities sum to $1$:\n$$2\\,\\mathbb{P}(H > T) + \\frac{1}{4^n}\\binom{2n}{n} = 1 \\implies \\mathbb{P}(H > T) = \\frac{1}{2}\\left(1 - \\frac{1}{4^n}\\binom{2n}{n}\\right).$$`
      },
      {
        num: 4, marks: 10, topic: 'Complex Numbers & Sixth Roots of Unity',
        prompt: `Let $z$ be a complex number satisfying $z + \\frac{1}{z} = 1$. Find the exact value of\n$$z^{2026} + \\frac{1}{z^{2026}}.$$`,
        solution: `Multiply $z + \\frac{1}{z} = 1$ by $z$ to get $z^2 - z + 1 = 0$.\nMultiplying by $z + 1$ gives $z^3 + 1 = 0$, so $z^3 = -1$ and $z^6 = 1$.\nDivide the exponent by $6$: $2026 = 6 \\times 337 + 4$, so $z^{2026} = (z^6)^{337} z^4 = z^4 = z^3 \\cdot z = -z$.\nSimilarly, $z^{-2026} = -z^{-1}$.\nTherefore\n$$z^{2026} + \\frac{1}{z^{2026}} = -\\left(z + \\frac{1}{z}\\right) = -1.$$`
      },
      {
        num: 5, marks: 10, topic: 'Lattice Geometry & Irrationality of sqrt(3)',
        prompt: `Prove that there does not exist an equilateral triangle in the Cartesian plane whose three vertices all have integer coordinates.`,
        solution: `Suppose for contradiction that an equilateral triangle $ABC$ has integer vertices $A(x_1, y_1)$, $B(x_2, y_2)$, $C(x_3, y_3) \\in \\mathbb{Z}^2$.\nCompute the area $[ABC]$ in two ways:\n1. **Shoelace / Determinant formula**:\n$$[ABC] = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|.$$\nSince all coordinates are integers, the expression inside the absolute value is a positive integer, so $[ABC]$ is a **rational** number.\n2. **Equilateral triangle area formula**: The squared side length is $s^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$, which is a positive integer. Hence\n$$[ABC] = \\frac{\\sqrt{3}}{4} s^2.$$\nEquating the two expressions gives $\\sqrt{3} = \\frac{4[ABC]}{s^2} \\in \\mathbb{Q}$, contradicting the irrationality of $\\sqrt{3}$.\nThus no lattice equilateral triangle exists in $\\mathbb{Z}^2$.`
      }
    ]
  }
};
