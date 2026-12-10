// Creative "Try It While Reading" Olympiad Challenges for All 6 Olympiad Modules
// Displayed inside every Olympiad module with a collapsible step-by-step solution.
// Problems intentionally omit method/theorem names so solvers practice recognizing the right tool.

export const OLYMPIAD_TRY_EXAMPLES = {
  'oly-nt': [
    {
      title: 'Challenge 1: Exact Prime-Power Divisibility',
      problem: 'Find the largest integer $k$ such that $5^k$ divides $11^{50} - 1$.',
      solution: 'Apply the Lifting the Exponent (LTE) Lemma with odd prime $p = 5$, $x = 11$, $y = 1$, and $n = 50$. Since $5 \\mid (11 - 1) = 10$ and $5 \\nmid 11, 1$:\n$$v_5(11^{50} - 1) = v_5(11 - 1) + v_5(50) = v_5(10) + v_5(2 \\cdot 5^2) = 1 + 2 = 3$$\nHence the largest such integer is $k = 3$.'
    },
    {
      title: 'Challenge 2: High Power Modulo a Composite Number',
      problem: 'Find the remainder when $2^{100}$ is divided by $105$.',
      solution: 'Factor $105 = 3 \\times 5 \\times 7$ (pairwise coprime) and reduce modulo each prime via Fermat’s Little Theorem / multiplicative order:\n- Mod $3$: $2^2 \\equiv 1 \\pmod 3 \\implies 2^{100} = (2^2)^{50} \\equiv 1 \\pmod 3$.\n- Mod $5$: $2^4 \\equiv 1 \\pmod 5 \\implies 2^{100} = (2^4)^{25} \\equiv 1 \\pmod 5$.\n- Mod $7$: $2^3 \\equiv 1 \\pmod 7 \\implies 2^{100} = (2^3)^{33} \\cdot 2 \\equiv 2 \\pmod 7$.\nCombining the first two gives $x \\equiv 1 \\pmod{15}$, so $x = 15k + 1$. Reducing mod $7$: $15k + 1 \\equiv k + 1 \\equiv 2 \\pmod 7 \\implies k \\equiv 1 \\pmod 7$. Thus $x = 15(1) + 1 = 16$.'
    }
  ],

  'oly-alg': [
    {
      title: 'Challenge 1: Impossible Integer Polynomial Values',
      problem: 'Does there exist a polynomial $P(x)$ with integer coefficients such that $P(1) = 2$, $P(2) = 5$, and $P(4) = 12$? Prove your answer.',
      solution: '**No** such polynomial exists. For any $P(x) \\in \\mathbb{Z}[x]$ and distinct integers $a, b$, we must have $(a - b) \\mid (P(a) - P(b))$.\nTaking $a = 4$ and $b = 1$ would require $(4 - 1) \\mid (P(4) - P(1))$, i.e., $3 \\mid (12 - 2) = 10$, which is false! (Likewise, $a = 4, b = 2$ would require $2 \\mid 7$, also false.)'
    },
    {
      title: 'Challenge 2: Sharp Symmetric Minimum',
      problem: 'Let $a, b, c$ be positive real numbers with $abc = 1$. Find the minimum possible value of $\\frac{a^3}{b + c} + \\frac{b^3}{c + a} + \\frac{c^3}{a + b}$ and prove it.',
      solution: 'Rewrite the sum as $\\sum_{\\text{cyc}} \\frac{(a^2)^2}{a(b + c)}$ and apply the Engel/Titu form of Cauchy-Schwarz:\n$$\\sum_{\\text{cyc}} \\frac{a^3}{b + c} \\ge \\frac{(a^2 + b^2 + c^2)^2}{2(ab + bc + ca)}$$\nSince $a^2 + b^2 + c^2 \\ge ab + bc + ca$, this gives:\n$$\\sum_{\\text{cyc}} \\frac{a^3}{b + c} \\ge \\frac{a^2 + b^2 + c^2}{2} \\ge \\frac{3(a^2 b^2 c^2)^{1/3}}{2} = \\frac{3}{2}$$\nby AM-GM with $abc = 1$. Equality holds at $a = b = c = 1$, so the minimum value is $\\frac{3}{2}$.'
    }
  ],

  'oly-comb': [
    {
      title: 'Challenge 1: Mutilated Chessboard Tiling',
      problem: 'Two opposite corner squares are removed from a standard $8 \\times 8$ chessboard, leaving $62$ squares. Can the remaining board be covered completely by $31$ non-overlapping $1 \\times 2$ dominoes? Prove your answer.',
      solution: '**No.** Color the $8 \\times 8$ chessboard in the standard alternating black-and-white pattern ($32$ black, $32$ white). Two opposite corners always have the **same** color (say both white), so removing them leaves $32$ black squares and $30$ white squares.\nEvery $1 \\times 2$ domino covers exactly $1$ black square and $1$ white square, so $31$ disjoint dominoes must cover $31$ black and $31$ white squares — contradicting the $32$-to-$30$ count.'
    },
    {
      title: 'Challenge 2: Bounding Upsets in a Round-Robin Tournament',
      problem: 'In a tournament among $n$ players, every pair of players plays one match with no draws. Prove that there exists an ordering (ranking) of all $n$ players with at most $\\frac{1}{2}\\binom{n}{2}$ "upsets" (pairs where the lower-ranked player defeated the higher-ranked player).',
      solution: 'Choose a uniformly random permutation of the $n$ players. For each of the $\\binom{n}{2}$ matches $e = (u, v)$ where $u$ beat $v$, let $X_e = 1$ if $u$ is ranked below $v$ (an upset) and $0$ otherwise. By symmetry, $\\mathbb{E}[X_e] = P(u \\text{ below } v) = \\frac{1}{2}$.\nBy linearity of expectation, the expected total number of upsets is:\n$$\\mathbb{E}\\!\\left[\\sum_e X_e\\right] = \\sum_e \\frac{1}{2} = \\frac{1}{2}\\binom{n}{2}$$\nHence at least one ordering achieves at most $\\frac{1}{2}\\binom{n}{2}$ upsets. (Alternatively, reversing any ordering turns every upset into a non-upset, so one of any ordering or its reverse has at most $\\frac{1}{2}\\binom{n}{2}$ upsets!)'
    }
  ],

  'oly-geo': [
    {
      title: 'Challenge 1: Tangent and Secant Length',
      problem: 'A point $P$ lies outside a circle $\\omega$. A tangent from $P$ touches $\\omega$ at $T$ with $PT = 12$. A secant through $P$ cuts $\\omega$ at $A$ and $B$ (with $A$ between $P$ and $B$) such that $AB = 10$. Find the length $PA$.',
      solution: 'By Power of a Point from $P$ to $\\omega$, $PA \\cdot PB = PT^2$. Since $PB = PA + AB = PA + 10$:\n$$PA(PA + 10) = 12^2 = 144 \\implies PA^2 + 10\\,PA - 144 = 0 \\implies (PA + 18)(PA - 8) = 0$$\nSince $PA > 0$, we obtain $PA = 8$.'
    },
    {
      title: 'Challenge 2: Concurrent Triangle Cevians',
      problem: 'In $\\triangle ABC$, segments $AD$, $BE$, and $CF$ (with $D \\in BC$, $E \\in CA$, $F \\in AB$) intersect at a single interior point $P$. Given $AF = 6$, $FB = 8$, $BD = 6$, $DC = 5$, and $CE = 10$, find $EA$.',
      solution: 'Since $AD, BE, CF$ are concurrent, Ceva’s Theorem gives:\n$$\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1 \\implies \\frac{6}{8} \\cdot \\frac{6}{5} \\cdot \\frac{10}{EA} = 1$$\nSimplifying gives $\\frac{360}{40 \\cdot EA} = \\frac{9}{EA} = 1$, hence $EA = 9$.'
    }
  ],

  'oly-rare': [
    {
      title: 'Challenge 1: Coin-Placement Table Game',
      problem: 'Two players take turns placing identical circular coins flat on a rectangular table without overlapping or hanging over the edges. The last player able to place a coin wins. Assuming the table can fit at least one coin, which player has a guaranteed winning strategy, and how?',
      solution: 'The **first player** always wins via central mirror symmetry:\n1. On move 1, Player 1 places a coin centered at the exact geometric center $O$ of the rectangle.\n2. Whenever Player 2 places a coin centered at a point $P$, Player 1 places a coin centered at the reflection $P\'$ of $P$ across $O$.\nBecause the rectangle and the first coin are symmetric about $O$, $P\'$ is always inside the table and cannot overlap any existing coin (if it did, $P$ would have overlapped the reflected coin!). Thus Player 1 always has a legal reply and wins.'
    },
    {
      title: 'Challenge 2: Area and Interior Lattice Points of a Quadrilateral',
      problem: 'Consider the quadrilateral with vertices $A(0, 0)$, $B(5, 2)$, $C(3, 6)$, and $D(1, 4)$. Find its exact area and the number of lattice points strictly inside it.',
      solution: 'Compute the area via the Shoelace Formula (vertices in counterclockwise order):\n$$A = \\frac{1}{2}\\Big|(0\\cdot 2 + 5\\cdot 6 + 3\\cdot 4 + 1\\cdot 0) - (0\\cdot 5 + 2\\cdot 3 + 6\\cdot 1 + 4\\cdot 0)\\Big| = \\frac{1}{2}|42 - 12| = 15$$\nCount boundary lattice points using $\\gcd(|\\Delta x|, |\\Delta y|)$ on each edge:\n- $AB$: $\\gcd(5, 2) = 1$, $BC$: $\\gcd(2, 4) = 2$, $CD$: $\\gcd(2, 2) = 2$, $DA$: $\\gcd(1, 4) = 1$.\nThus $B = 1 + 2 + 2 + 1 = 6$. By Pick’s Theorem, $A = I + \\frac{B}{2} - 1 \\implies 15 = I + 3 - 1$, giving $I = 13$ strictly interior lattice points.'
    }
  ],

  'oly-smo': [
    {
      title: 'Challenge 1: Exact Floor Sum',
      problem: 'Compute the exact value of $\\sum_{k=1}^{10} \\left\\lfloor \\frac{7k}{11} \\right\\rfloor$.',
      solution: 'Let $S = \\sum_{k=1}^{10} \\left\\lfloor \\frac{7k}{11} \\right\\rfloor$. Because $\\gcd(7, 11) = 1$, none of the fractions $\\frac{7k}{11}$ ($1 \\le k \\le 10$) is an integer. Pairing $k$ with $11 - k$:\n$$\\left\\lfloor \\frac{7k}{11} \\right\\rfloor + \\left\\lfloor \\frac{7(11 - k)}{11} \\right\\rfloor = \\left\\lfloor \\frac{7k}{11} \\right\\rfloor + \\left\\lfloor 7 - \\frac{7k}{11} \\right\\rfloor = 7 - 1 = 6$$\nSumming over $k = 1, \\dots, 10$ gives $2S = 10 \\times 6 = 60 \\implies S = 30$ (matching the lattice diagonal formula $\\frac{(7 - 1)(11 - 1)}{2} = 30$).'
    },
    {
      title: 'Challenge 2: Exact Inverse-Tangent Series',
      problem: 'Evaluate $\\sum_{n=1}^{99} \\arctan\\!\\left(\\frac{1}{n^2 + n + 1}\\right)$ as a single simplified $\\arctan$ expression.',
      solution: 'Rewrite the argument using the tangent subtraction identity:\n$$\\frac{1}{n^2 + n + 1} = \\frac{(n + 1) - n}{1 + n(n + 1)} \\implies \\arctan\\!\\left(\\frac{1}{n^2 + n + 1}\\right) = \\arctan(n + 1) - \\arctan(n)$$\nSumming from $n = 1$ to $99$ telescopes cleanly:\n$$\\sum_{n=1}^{99} \\Big(\\arctan(n + 1) - \\arctan(n)\\Big) = \\arctan(100) - \\arctan(1) = \\arctan\\!\\left(\\frac{100 - 1}{1 + 100 \\cdot 1}\\right) = \\arctan\\!\\left(\\frac{99}{101}\\right)$$'
    }
  ]
};
