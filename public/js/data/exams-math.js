// 12 Comprehensive 100-Mark Final Exams for NUS Math & Stats Modules (9 Questions (9–14 Marks each) = 100 Marks)
// Strictly faithful to pure NUS MA / ST syllabi.

export const MATH_EXAMS = {
  'nus-ma1100': {
    moduleId: 'nus-ma1100',
    code: 'MA1100 / MA1100T',
    title: 'Basic Discrete Mathematics',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Logic & Quantifiers',
        prompt: `(a) [3m] Determine whether $(P \\implies Q) \\land (Q \\implies R) \\implies (P \\implies R)$ is a tautology.\n(b) [3m] Write the formal negation of $\\forall \\epsilon > 0,\\; \\exists \\delta > 0,\\; \\forall x \\in \\mathbb{R},\\; (|x - a| < \\delta \\implies |f(x) - L| < \\epsilon)$ without leaving $\\neg$ in front of any quantifier or implication.\n(c) [4m] Prove that for any integer $n$, if $n^2 - 6n + 5$ is even, then $n$ is odd.`,
        solution: `(a) Rewrite $(P\\to Q)\\land(Q\\to R) \\equiv (\\neg P\\lor Q)\\land(\\neg Q\\lor R)$; whenever $P$ is true and $R$ is false, both $Q=T$ and $Q=F$ falsify the premise, so the implication is always True (tautology).\n(b) $\\exists \\epsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x \\in \\mathbb{R},\\; (|x - a| < \\delta \\land |f(x) - L| \\ge \\epsilon)$.\n(c) Contrapositive: assume $n = 2k$ is even. Then $n^2 - 6n + 5 = 4k^2 - 12k + 5 = 2(2k^2 - 6k + 2) + 1$, which is odd.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Proof by Contradiction & Induction',
        prompt: `(a) [4m] Prove that $\\log_2 3$ is irrational.\n(b) [6m] Prove that every integer $n \\ge 12$ can be written as $n = 4a + 5b$ for some non-negative integers $a, b \\in \\mathbb{Z}_{\\ge 0}$.`,
        solution: `(a) Suppose $\\log_2 3 = p/q$ ($p, q \\in \\mathbb{Z}^+$). Then $2^p = 3^q$. LHS is even ($p \\ge 1$) while RHS is odd — contradiction.\n(b) Base cases: $12=4(3)+5(0)$, $13=4(2)+5(1)$, $14=4(1)+5(2)$, $15=4(0)+5(3)$. For $k \\ge 16$, $k - 4 \\ge 12$ has $k - 4 = 4a + 5b$ by strong IH, so $k = 4(a+1) + 5b$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Set Theory & Indexed Families',
        prompt: `(a) [4m] Prove that for any sets $A, B, C$: $A \\setminus (B \\cap C) = (A \\setminus B) \\cup (A \\setminus C)$.\n(b) [6m] For each $n \\in \\mathbb{Z}^+$, let $I_n = \\left[-\\frac{1}{n}, 1 + \\frac{1}{n}\\right)$. Find $\\bigcap_{n=1}^\\infty I_n$ and $\\bigcup_{n=1}^\\infty I_n$, proving your intersection answer rigorously.`,
        solution: `(a) $x \\in A \\setminus (B \\cap C) \\iff x \\in A \\land \\neg(x \\in B \\land x \\in C) \\iff (x \\in A \\land x \\notin B) \\lor (x \\in A \\land x \\notin C) \\iff x \\in (A\\setminus B) \\cup (A\\setminus C)$.\n(b) $\\bigcup_{n=1}^\\infty I_n = [-1, 2)$; $\\bigcap_{n=1}^\\infty I_n = [0, 1]$ (if $x < 0$ choose $n > -1/x$; if $x > 1$ choose $n > 1/(x-1)$).`
      },
      {
        num: 4,
        marks: 12,
        topic: 'Functions & Cardinality',
        prompt: `(a) [6m] Let $f: A \\to B$ and $g: B \\to C$. Prove that if $g \\circ f$ is surjective, then $g$ is surjective. Give a counterexample showing $f$ need not be surjective.\n(b) [6m] Prove that the open interval $(0, 1)$ is uncountable, and construct an explicit bijection between $(0, 1)$ and $\\mathbb{R}$.`,
        solution: `(a) For any $c \\in C$, surjectivity of $g\\circ f$ gives $a \\in A$ with $g(f(a))=c$, so $b=f(a)\\in B$ satisfies $g(b)=c$. Counterexample: $A=\\{1\\}, B=\\{1,2\\}, C=\\{1\\}$.\n(b) Diagonalize decimal expansions avoiding trailing 9s; bijection $h(x) = \\tan\\!\\left(\\pi(x - \\frac{1}{2})\\right)$ maps $(0,1) \\to \\mathbb{R}$ bijectively.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Equivalence Relations & Modular Arithmetic',
        prompt: `(a) [5m] Define $\\sim$ on $\\mathbb{R}^2$ by $(x_1, y_1) \\sim (x_2, y_2) \\iff x_1^2 + y_1^2 = x_2^2 + y_2^2$. Prove $\\sim$ is an equivalence relation and describe its equivalence classes geometrically.\n(b) [6m] Compute $\\gcd(119, 35)$, express it as $119x + 35y$ for integers $x, y$, and solve $17z \\equiv 3 \\pmod{29}$.`,
        solution: `(a) Reflexive/symmetric/transitive follow directly from equality in $\\mathbb{R}$; classes are concentric circles centered at $(0,0)$ (plus the origin).\n(b) $119 = 3(35) + 14, 35 = 2(14) + 7, 14 = 2(7) \\implies \\gcd = 7 = 35 - 2(119 - 3\\cdot 35) = -2(119) + 7(35)$. Inverse of $17 \\pmod{29}$ is $12$ ($17\\cdot 12 = 204 \\equiv 1$), so $z \\equiv 36 \\equiv 7 \\pmod{29}$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Pigeonhole Principle & Counting',
        prompt: `(a) [4m] Prove that among any 5 points chosen inside or on the boundary of a square of side length 2, there exist two points at distance at most $\\sqrt{2}$.\n(b) [4m] Find the number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 = 15$ satisfying $x_1 \\ge 2$ and $x_2 \\ge 1$.\n(c) [4m] Prove that in any subset of $n + 1$ integers chosen from $\\{1, 2, \\dots, 2n\\}$, there exist two distinct integers such that one divides the other.`,
        solution: `(a) Partition the $2\\times 2$ square into four $1\\times 1$ sub-squares. By the Pigeonhole Principle, at least two of the 5 points lie in the same $1\\times 1$ sub-square, whose diagonal has length $\\sqrt{2}$.\n(b) Substitute $y_1 = x_1 - 2 \\ge 0$ and $y_2 = x_2 - 1 \\ge 0$ to get $y_1 + y_2 + x_3 + x_4 = 12$. By stars and bars, the count is $\\binom{12 + 4 - 1}{3} = \\binom{15}{3} = 455$.\n(c) Write each chosen integer as $a_i = 2^{k_i} m_i$ with $m_i$ odd in $\\{1, 3, \\dots, 2n-1\\}$. There are only $n$ such odd values, so by Pigeonhole two integers share the same odd part $m$ and the smaller power of 2 divides the larger.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Chinese Remainder Theorem & Fermat’s Little Theorem',
        prompt: `(a) [6m] Solve the simultaneous congruences $x \\equiv 2 \\pmod{3}$, $x \\equiv 3 \\pmod{5}$, and $x \\equiv 2 \\pmod{7}$, expressing the general solution modulo $105$.\n(b) [6m] Using Fermat’s Little Theorem, find the remainder when $7^{2026}$ is divided by $13$, and prove that $n^5 - n$ is divisible by $30$ for every integer $n$.`,
        solution: `(a) $M = 105$, $M_1 = 35 \\equiv 2 \\pmod 3$ (inverse $y_1 = 2$), $M_2 = 21 \\equiv 1 \\pmod 5$ ($y_2 = 1$), $M_3 = 15 \\equiv 1 \\pmod 7$ ($y_3 = 1$). Thus $x \\equiv 2(35)(2) + 3(21)(1) + 2(15)(1) = 233 \\equiv 23 \\pmod{105}$.\n(b) Since $13$ is prime and $13 \\nmid 7$, $7^{12} \\equiv 1 \\pmod{13}$. As $2026 = 12(168) + 10$, $7^{2026} \\equiv 7^{10} = 7^6 \\cdot 7^4 \\equiv (-1)(9) = -9 \\equiv 4 \\pmod{13}$. For $n^5 - n = n(n-1)(n+1)(n^2+1)$, three consecutive integers ensure divisibility by $2$ and $3$, while $n^5 \\equiv n \\pmod 5$ by FLT gives divisibility by $5$; hence $30 \\mid (n^5 - n)$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Partial Orders & Quotient Maps',
        prompt: `(a) [5m] Let $S = \\{1, 2, 3, 4, 6, 12\\}$ be ordered by divisibility ($a \\mid b$). Verify that $(S, \\mid)$ is a partially ordered set, identify its minimal, maximal, least, and greatest elements, and state whether it is a total order.\n(b) [6m] Let $f: X \\to Y$ be a function and define $x_1 \\sim x_2 \\iff f(x_1) = f(x_2)$. Prove that $\\sim$ is an equivalence relation on $X$ and that $\\tilde{f}: X/{\\sim} \\to \\text{im}(f)$ defined by $\\tilde{f}([x]) = f(x)$ is a well-defined bijection.`,
        solution: `(a) On $\\mathbb{Z}^+$, divisibility is reflexive ($a\\mid a$), antisymmetric ($a\\mid b$ and $b\\mid a \\implies a=b$), and transitive ($a\\mid b, b\\mid c \\implies a\\mid c$). Least/unique minimal element is $1$; greatest/unique maximal element is $12$. Not a total order since $2 \\nmid 3$ and $3 \\nmid 2$.\n(b) Equivalence follows from reflexivity, symmetry, and transitivity of equality. Well-defined: $[x_1]=[x_2] \\implies f(x_1)=f(x_2)$. Injective: $\\tilde{f}([x_1])=\\tilde{f}([x_2]) \\implies f(x_1)=f(x_2) \\implies [x_1]=[x_2]$. Surjective onto $\\text{im}(f)$: any $y = f(x) \\in \\text{im}(f)$ equals $\\tilde{f}([x])$.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Countability & Cantor’s Theorem',
        prompt: `(a) [6m] Prove that $\\mathbb{N} \\times \\mathbb{N}$ is countable by constructing an explicit injection $\\mathbb{N} \\times \\mathbb{N} \\to \\mathbb{N}$ (or bijection) and proving injectivity.\n(b) [6m] State and prove Cantor’s Theorem: for any set $A$, there is no surjection $f: A \\to \\mathcal{P}(A)$.`,
        solution: `(a) Define $g(m, n) = 2^m 3^n$ (with $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$). If $2^m 3^n = 2^{m'} 3^{n'}$, unique prime factorization forces $m = m'$ and $n = n'$, so $g$ is injective; hence $\\mathbb{N}\\times\\mathbb{N}$ is countable.\n(b) Suppose $f: A \\to \\mathcal{P}(A)$ is surjective and let $D = \\{a \\in A : a \\notin f(a)\\} \\in \\mathcal{P}(A)$. Then $D = f(a_0)$ for some $a_0 \\in A$, giving $a_0 \\in D \\iff a_0 \\notin f(a_0) = D$, a contradiction.`
      }
    ]
  },
  'nus-ma2001': {
    moduleId: 'nus-ma2001',
    code: 'MA2001',
    title: 'Linear Algebra I',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Linear Systems & RREF',
        prompt: `Consider the system $x + y + kz = 1$, $x + ky + z = 1$, $kx + y + z = 1$.\n(a) [6m] Row-reduce the augmented matrix and find all values of $k \\in \\mathbb{R}$ for which the system has (i) a unique solution, (ii) infinitely many solutions, (iii) no solution.\n(b) [4m] Write the general solution explicitly in vector form when $k = 1$.`,
        solution: `(a) Determinant is $-(k-1)^2(k+2)$. Unique solution for $k \\neq 1, -2$; infinitely many solutions for $k = 1$ (all three equations identical); no solution for $k = -2$ (summing equations gives $0 = 3$).\n(b) At $k = 1$: $x = 1 - s - t$, so $\\mathbf{x} = (1,0,0)^\\top + s(-1,1,0)^\\top + t(-1,0,1)^\\top$.`
      },
      {
        num: 2,
        marks: 11,
        topic: 'Subspaces, Basis & Rank-Nullity',
        prompt: `Let $A = \\begin{pmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 8 \\\\ 1 & 2 & 2 & 5 \\end{pmatrix}$.\n(a) [6m] Find bases for $\\text{Col}(A)$, $\\text{Row}(A)$, and $\\text{Null}(A)$.\n(b) [5m] Verify the Rank-Nullity Theorem and prove that $\\text{Row}(A)$ is orthogonal to $\\text{Null}(A)$ for every $m \\times n$ matrix $A$.`,
        solution: `(a) $\\text{RREF}(A) = \\begin{pmatrix}1&2&0&1\\\\0&0&1&2\\\\0&0&0&0\\end{pmatrix}$. $\\text{Col}(A)$ basis: cols 1 & 3 of original $A$; $\\text{Row}(A)$ basis: nonzero rows of RREF; $\\text{Null}(A)$ basis: $(-2,1,0,0)^\\top, (-1,0,-2,1)^\\top$.\n(b) $\\text{rank}(2) + \\text{nullity}(2) = 4$. If $\\mathbf{x}\\in\\text{Null}(A)$, every row $\\mathbf{r}_i$ satisfies $\\mathbf{r}_i\\cdot\\mathbf{x}=0$, hence every linear combination of rows is orthogonal to $\\mathbf{x}$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Determinants & Invertibility',
        prompt: `(a) [4m] Prove that if $A$ is skew-symmetric ($A^\\top = -A$) of odd size $n$, then $\\det(A) = 0$.\n(b) [6m] Prove that $\\text{Null}(A^\\top A) = \\text{Null}(A)$ for any real $m \\times n$ matrix $A$, and deduce $\\text{rank}(A^\\top A) = \\text{rank}(A)$.`,
        solution: `(a) $\\det(A) = \\det(A^\\top) = \\det(-A) = (-1)^n\\det(A) = -\\det(A) \\implies 2\\det(A)=0 \\implies \\det(A)=0$.\n(b) $A^\\top A\\mathbf{x}=\\mathbf{0} \\implies \\|A\\mathbf{x}\\|^2 = \\mathbf{x}^\\top A^\\top A\\mathbf{x}=0 \\implies A\\mathbf{x}=\\mathbf{0}$; Rank-Nullity gives $\\text{rank}(A^\\top A) = n - \\text{nullity}(A^\\top A) = n - \\text{nullity}(A) = \\text{rank}(A)$.`
      },
      {
        num: 4,
        marks: 11,
        topic: 'Eigenvalues & Diagonalization',
        prompt: `Let $A = \\begin{pmatrix} 4 & 0 & 1 \\\\ -2 & 1 & 0 \\\\ -2 & 0 & 1 \\end{pmatrix}$.\n(a) [6m] Find all eigenvalues and a basis for each eigenspace of $A$.\n(b) [5m] Determine whether $A$ is diagonalizable; if so, write $P$ and $D$ with $A = PDP^{-1}$ and compute $A^5\\mathbf{v}$ for an eigenvector $\\mathbf{v}$ of the largest eigenvalue.`,
        solution: `(a) $\\det(A - \\lambda I) = (1 - \\lambda)[(4-\\lambda)(1-\\lambda)+2] = (1-\\lambda)(\\lambda-2)(\\lambda-3) = 0 \\implies \\lambda = 1, 2, 3$ (distinct $\\implies$ diagonalizable).\n(b) Eigenvectors: $\\lambda=1: (0,1,0)^\\top$; $\\lambda=2: (1,-2,-2)^\\top$; $\\lambda=3: (1,-1,-1)^\\top$. $A^5(1,-1,-1)^\\top = 3^5(1,-1,-1)^\\top = 243(1,-1,-1)^\\top$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Gram-Schmidt & Least Squares',
        prompt: `(a) [5m] Find an orthonormal basis for $W = \\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$ where $\\mathbf{v}_1 = (1, 1, 1, 1)^\\top$ and $\\mathbf{v}_2 = (0, 1, 1, 2)^\\top$.\n(b) [6m] Find the least-squares solution $\\hat{\\mathbf{x}}$ to $A\\mathbf{x} = \\mathbf{b}$ where $A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\mathbf{b} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 5 \\end{pmatrix}$.`,
        solution: `(a) $\\mathbf{q}_1 = \\frac{1}{2}(1,1,1,1)^\\top$; $\\mathbf{u}_2 = (0,1,1,2)^\\top - (1,1,1,1)^\\top = (-1,0,0,1)^\\top \\implies \\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(-1,0,0,1)^\\top$.\n(b) $A^\\top A = \\begin{pmatrix}3&3\\\\3&5\\end{pmatrix}, A^\\top\\mathbf{b} = \\begin{pmatrix}8\\\\12\\end{pmatrix} \\implies \\hat{\\mathbf{x}} = \\frac{1}{6}\\begin{pmatrix}5&-3\\\\-3&3\\end{pmatrix}\\begin{pmatrix}8\\\\12\\end{pmatrix} = \\begin{pmatrix}2/3\\\\2\\end{pmatrix}$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Matrix Inverses & Polynomial Identities',
        prompt: `(a) [6m] Compute the inverse of $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 2 & 5 & 6 \\end{pmatrix}$ by Gauss-Jordan elimination.\n(b) [6m] Suppose an $n \\times n$ matrix $B$ satisfies $B^2 - 3B + 2I = 0$. Prove that $B$ is invertible, express $B^{-1}$ as a linear combination of $I$ and $B$, and find all possible eigenvalues of $B$.`,
        solution: `(a) Row-reducing $[A \\mid I]$ yields $A^{-1} = \\begin{pmatrix} -9 & -7 & 5 \\\\ 6 & 4 & -3 \\\\ -2 & -1 & 1 \\end{pmatrix}$ (note $\\det(A) = 1$).\n(b) $B(3I - B) = 2I \\implies B^{-1} = \\frac{1}{2}(3I - B)$. If $B\\mathbf{v} = \\lambda\\mathbf{v}$ ($\\mathbf{v}\\neq\\mathbf{0}$), then $(\\lambda^2 - 3\\lambda + 2)\\mathbf{v} = \\mathbf{0} \\implies \\lambda \\in \\{1, 2\\}$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Bases, Coordinates & Subspaces',
        prompt: `(a) [6m] Show that $\\mathcal{B} = \\{(1, 1, 0)^\\top, (1, 0, 1)^\\top, (0, 1, 1)^\\top\\}$ is a basis for $\\mathbb{R}^3$, and find the coordinate vector $[\\mathbf{v}]_{\\mathcal{B}}$ of $\\mathbf{v} = (3, 5, 4)^\\top$.\n(b) [6m] Let $U, W$ be subspaces of $\\mathbb{R}^n$. Prove that $U \\cap W$ is a subspace of $\\mathbb{R}^n$, and give an explicit counterexample in $\\mathbb{R}^2$ showing that $U \\cup W$ need not be a subspace.`,
        solution: `(a) The matrix of columns has determinant $-2 \\neq 0$, so $\\mathcal{B}$ is a basis. Solving $c_1+c_2=3, c_1+c_3=5, c_2+c_3=4$ gives $c_1+c_2+c_3=6$, hence $[\\mathbf{v}]_{\\mathcal{B}} = (2, 1, 3)^\\top$.\n(b) $\\mathbf{0} \\in U \\cap W$; if $\\mathbf{u}, \\mathbf{v} \\in U \\cap W$ and $\\alpha, \\beta \\in \\mathbb{R}$, then $\\alpha\\mathbf{u}+\\beta\\mathbf{v}$ lies in both $U$ and $W$. Counterexample: $U = \\text{Span}\\{(1,0)^\\top\\}$, $W = \\text{Span}\\{(0,1)^\\top\\}$; $(1,0)^\\top + (0,1)^\\top = (1,1)^\\top \\notin U \\cup W$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Orthogonal Projections & Complements',
        prompt: `Let $W = \\text{Span}\\{\\mathbf{u}_1, \\mathbf{u}_2\\} \\subseteq \\mathbb{R}^3$ where $\\mathbf{u}_1 = (1, 2, -1)^\\top$ and $\\mathbf{u}_2 = (1, 0, 1)^\\top$.\n(a) [6m] Verify that $\\mathbf{u}_1 \\perp \\mathbf{u}_2$, compute the orthogonal projection of $\\mathbf{b} = (3, 4, 5)^\\top$ onto $W$, and find the shortest distance from $\\mathbf{b}$ to $W$.\n(b) [6m] Find a basis for $W^\\perp$, and prove that $\\dim(W) + \\dim(W^\\perp) = n$ for any subspace $W \\subseteq \\mathbb{R}^n$.`,
        solution: `(a) $\\mathbf{u}_1\\cdot\\mathbf{u}_2 = 1 + 0 - 1 = 0$. $\\text{proj}_W(\\mathbf{b}) = \\frac{6}{6}\\mathbf{u}_1 + \\frac{8}{2}\\mathbf{u}_2 = (1,2,-1)^\\top + (4,0,4)^\\top = (5, 2, 3)^\\top$. Error $\\mathbf{b} - \\text{proj}_W(\\mathbf{b}) = (-2, 2, 2)^\\top$, so distance $= \\sqrt{12} = 2\\sqrt{3}$.\n(b) $W^\\perp = \\text{Null}\\begin{pmatrix}1&2&-1\\\\1&0&1\\end{pmatrix} = \\text{Span}\\{(-1, 1, 1)^\\top\\}$. In general, let $A$ have rows forming a basis of $W$; then $W^\\perp = \\text{Null}(A)$ and Rank-Nullity gives $\\dim(W) + \\dim(W^\\perp) = \\text{rank}(A) + \\text{nullity}(A) = n$.`
      },
      {
        num: 9,
        marks: 11,
        topic: 'Orthogonal Diagonalization',
        prompt: `(a) [6m] Orthogonally diagonalize $S = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ by finding an orthogonal matrix $Q$ and diagonal matrix $D$ such that $S = Q D Q^\\top$.\n(b) [5m] Prove that for any real symmetric matrix $A$, eigenvectors corresponding to distinct eigenvalues are orthogonal.`,
        solution: `(a) Characteristic polynomial $(\\lambda-3)^2 - 1 = 0 \\implies \\lambda = 4, 2$. Unit eigenvectors $\\frac{1}{\\sqrt{2}}(1,1)^\\top$ and $\\frac{1}{\\sqrt{2}}(-1,1)^\\top$, giving $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$ and $D = \\text{diag}(4, 2)$.\n(b) If $A\\mathbf{u} = \\lambda\\mathbf{u}$ and $A\\mathbf{v} = \\mu\\mathbf{v}$ with $\\lambda \\neq \\mu$, then $\\lambda(\\mathbf{u}\\cdot\\mathbf{v}) = (A\\mathbf{u})\\cdot\\mathbf{v} = \\mathbf{u}\\cdot(A^\\top\\mathbf{v}) = \\mathbf{u}\\cdot(A\\mathbf{v}) = \\mu(\\mathbf{u}\\cdot\\mathbf{v})$, so $(\\lambda - \\mu)(\\mathbf{u}\\cdot\\mathbf{v}) = 0 \\implies \\mathbf{u}\\cdot\\mathbf{v} = 0$.`
      }
    ]
  },
  'nus-ma2002': {
    moduleId: 'nus-ma2002',
    code: 'MA2002',
    title: 'Calculus',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 11,
        topic: 'Limits, Continuity & IVT',
        prompt: `(a) [4m] Prove directly from the $\\epsilon$-$\\delta$ definition that $\\lim_{x \\to 2} (3x - 5) = 1$.\n(b) [3m] Evaluate $\\lim_{x \\to 0} \\frac{e^x - 1 - x - \\frac{1}{2}x^2}{x^3}$.\n(c) [4m] Prove that $x^5 + 2x - 1 = 0$ has **exactly one** real root.`,
        solution: `(a) Given $\\epsilon > 0$, choose $\\delta = \\epsilon/3$; then $|(3x-5)-1| = 3|x-2| < \\epsilon$.\n(b) By Taylor or L’Hôpital 3 times: limit $= 1/6$.\n(c) $f(0)=-1 < 0 < 2 = f(1) \\implies$ at least one root by IVT; $f'(x) = 5x^4 + 2 > 0$ everywhere $\\implies$ strictly increasing, so at most one root.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Mean Value Theorem & Optimization',
        prompt: `(a) [4m] Prove that $|\\sin a - \\sin b| \\le |a - b|$ for all $a, b \\in \\mathbb{R}$.\n(b) [6m] Find the global maximum and minimum of $f(x) = x e^{-x^2/2}$ on $[-2, 2]$.`,
        solution: `(a) If $a=b$ trivial; else MVT gives $c$ between $a,b$ with $|\\sin a - \\sin b| = |\\cos c|\\,|a-b| \\le |a-b|$.\n(b) $f'(x) = (1 - x^2)e^{-x^2/2} = 0 \\implies x = \\pm 1$. Compare $f(\\pm 1) = \\pm e^{-1/2} \\approx \\pm 0.6065$ vs $f(\\pm 2) = \\pm 2e^{-2} \\approx \\pm 0.2707$: global max at $x=1$, min at $x=-1$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Taylor’s Theorem & Error Bounds',
        prompt: `(a) [6m] Derive the degree-3 Maclaurin polynomial for $f(x) = \\sqrt{1 + x}$ with Lagrange remainder $R_3(x)$.\n(b) [5m] Use it to approximate $\\sqrt{1.2}$ and prove an explicit upper bound on the approximation error.`,
        solution: `(a) $P_3(x) = 1 + \\frac{1}{2}x - \\frac{1}{8}x^2 + \\frac{1}{16}x^3$, $R_3(x) = \\frac{f^{(4)}(c)}{24}x^4 = -\\frac{5}{128}(1+c)^{-7/2}x^4$ for $c \\in (0, x)$.\n(b) $P_3(0.2) = 1 + 0.1 - 0.005 + 0.0005 = 1.0955$; $|R_3(0.2)| \\le \\frac{5}{128}(0.2)^4 = 6.25 \\times 10^{-5}$.`
      },
      {
        num: 4,
        marks: 11,
        topic: 'FTC & Integration Techniques',
        prompt: `(a) [3m] Compute $\\frac{d}{dx}\\int_{x^2}^{\\sin x} e^{-t^2}\\,dt$.\n(b) [4m] Evaluate $\\int x^2 \\ln x\\,dx$.\n(c) [4m] Evaluate $\\int \\frac{2x + 3}{(x - 1)(x + 2)}\\,dx$.`,
        solution: `(a) $e^{-\\sin^2 x}\\cos x - 2x e^{-x^4}$.\n(b) By parts ($u = \\ln x, dv = x^2 dx$): $\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$.\n(c) Partial fractions: $\\frac{5/3}{x-1} + \\frac{1/3}{x+2} \\implies \\frac{5}{3}\\ln|x-1| + \\frac{1}{3}\\ln|x+2| + C$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Improper Integrals & First-Order ODEs',
        prompt: `(a) [6m] Test convergence of $\\int_1^\\infty \\frac{\\ln x}{x^2}\\,dx$ (compute its exact value if convergent) and $\\int_0^1 \\frac{1}{\\sqrt{x(1-x)}}\\,dx$.\n(b) [5m] Solve the initial-value ODE $y' + (\\tan x)y = \\cos^2 x$, $y(0) = 2$ on $(-\\pi/2, \\pi/2)$.`,
        solution: `(a) Integration by parts gives $[-\\frac{\\ln x}{x} - \\frac{1}{x}]_1^\\infty = 1$ (converges). Second integral: sub $x = \\sin^2\\theta \\implies \\int_0^{\\pi/2} 2\\,d\\theta = \\pi$ (converges).\n(b) Integrating factor $\\mu(x) = e^{\\int\\tan x dx} = \\sec x$; $(\\sec x \\cdot y)' = \\cos x \\implies y\\sec x = \\sin x + C \\implies y(x) = \\sin x\\cos x + 2\\cos x$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Implicit Differentiation & Indeterminate Forms',
        prompt: `(a) [4m] Find $\\frac{dy}{dx}$ for $y = x^{\\sin x}$ ($x > 0$) using logarithmic differentiation.\n(b) [4m] Find the equation of the tangent line to the curve $x^3 + y^3 = 6xy$ at the point $(3, 3)$.\n(c) [4m] Evaluate $\\lim_{x \\to 0^+} (1 + 2x)^{3/x}$.`,
        solution: `(a) $\\ln y = \\sin x \\ln x \\implies \\frac{y'}{y} = \\cos x \\ln x + \\frac{\\sin x}{x} \\implies y' = x^{\\sin x}\\left(\\cos x \\ln x + \\frac{\\sin x}{x}\\right)$.\n(b) Differentiating gives $3x^2 + 3y^2 y' = 6y + 6xy' \\implies y' = \\frac{2y - x^2}{y^2 - 2x}$. At $(3, 3)$, $y' = -1$, so the tangent line is $y = 6 - x$.\n(c) $\\ln L = \\lim_{x\\to 0^+} \\frac{3\\ln(1+2x)}{x} = \\lim_{x\\to 0^+} \\frac{6}{1+2x} = 6 \\implies L = e^6$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Riemann Sums & Reduction Formulas',
        prompt: `(a) [6m] Evaluate $\\lim_{n \\to \\infty} \\sum_{k=1}^n \\frac{n}{n^2 + k^2}$ by expressing it as a Riemann sum of a definite integral.\n(b) [6m] Let $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ ($n \\ge 0$). Prove the reduction formula $I_n = \\frac{n-1}{n} I_{n-2}$ for $n \\ge 2$, and compute $I_4$.`,
        solution: `(a) Rewrite $\\sum_{k=1}^n \\frac{1}{1+(k/n)^2}\\cdot\\frac{1}{n} \\to \\int_0^1 \\frac{dx}{1+x^2} = [\\arctan x]_0^1 = \\frac{\\pi}{4}$.\n(b) Parts with $u = \\sin^{n-1}x, dv = \\sin x\\,dx$ gives $I_n = [-\\sin^{n-1}x\\cos x]_0^{\\pi/2} + (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x(1-\\sin^2 x)\\,dx = (n-1)(I_{n-2}-I_n) \\implies I_n = \\frac{n-1}{n}I_{n-2}$. With $I_0 = \\pi/2$, $I_2 = \\pi/4$ and $I_4 = \\frac{3}{4}(\\frac{\\pi}{4}) = \\frac{3\\pi}{16}$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Volumes of Revolution & Arc Length',
        prompt: `(a) [6m] Find the exact volume of the solid obtained by rotating the region bounded by $y = x^2$ and $y = 2x$ about the $x$-axis.\n(b) [5m] Compute the exact arc length of the curve $y = \\frac{2}{3} x^{3/2}$ from $x = 0$ to $x = 3$.`,
        solution: `(a) Curves intersect at $x = 0, 2$ with $2x \\ge x^2$ on $[0, 2]$. Washer method: $V = \\pi\\int_0^2 ((2x)^2 - (x^2)^2)\\,dx = \\pi\\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2 = \\pi\\left(\\frac{32}{3} - \\frac{32}{5}\\right) = \\frac{64\\pi}{15}$.\n(b) $y' = x^{1/2}$, so $L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1+x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$.`
      },
      {
        num: 9,
        marks: 11,
        topic: 'Separable & Second-Order Linear ODEs',
        prompt: `(a) [5m] Solve the initial-value problem $\\frac{dy}{dx} = \\frac{x}{y(1 + x^2)}$ with $y(0) = 2$ ($y > 0$).\n(b) [6m] Solve the second-order initial-value problem $y'' - 4y' + 4y = 0$, $y(0) = 1$, $y'(0) = 5$.`,
        solution: `(a) Separate variables: $y\\,dy = \\frac{x}{1+x^2}\\,dx \\implies \\frac{1}{2}y^2 = \\frac{1}{2}\\ln(1+x^2) + C$. Using $y(0)=2$ gives $C=2$, so $y(x) = \\sqrt{\\ln(1+x^2) + 4}$.\n(b) Characteristic equation $(r - 2)^2 = 0$ gives $y(x) = (A + Bx)e^{2x}$. From $y(0) = 1$ we get $A = 1$, and $y'(0) = 2A + B = 5 \\implies B = 3$, so $y(x) = (1 + 3x)e^{2x}$.`
      }
    ]
  },
  'nus-ma2101': {
    moduleId: 'nus-ma2101',
    code: 'MA2101 / MA2101S',
    title: 'Linear Algebra II',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Abstract Vector Spaces & Linear Maps',
        prompt: `Let $T: \\mathcal{P}_3(\\mathbb{R}) \\to \\mathcal{P}_3(\\mathbb{R})$ be $T(p)(x) = p'(x) + p(0)$.\n(a) [5m] Write the matrix $[T]_{\\mathcal{B}}$ with respect to standard basis $\\mathcal{B} = \\{1, x, x^2, x^3\\}$.\n(b) [5m] Find bases for $\\ker(T)$ and $\\text{im}(T)$ and verify Rank-Nullity.`,
        solution: `(a) $T(1)=1, T(x)=1, T(x^2)=2x, T(x^3)=3x^2$, so $[T]_{\\mathcal{B}}$ has columns $(1,0,0,0)^\\top, (1,0,0,0)^\\top, (0,2,0,0)^\\top, (0,0,3,0)^\\top$.\n(b) $\\ker(T) = \\text{Span}\\{1 - x\\}$ (dim 1); $\\text{im}(T) = \\mathcal{P}_2(\\mathbb{R})$ (dim 3); $1 + 3 = 4$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Minimal Polynomial & Cayley-Hamilton',
        prompt: `(a) [5m] Let $A = \\begin{pmatrix} 3 & 1 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$. Find the characteristic polynomial $p_A(x)$ and minimal polynomial $m_A(x)$.\n(b) [5m] Prove that a linear operator $T$ on a finite-dimensional space is invertible iff the constant term of its minimal polynomial $m_T(x)$ is nonzero.`,
        solution: `(a) $p_A(x) = (x - 3)^3$; $(A - 3I) \\neq 0$ while $(A - 3I)^2 = 0$, so $m_A(x) = (x - 3)^2$.\n(b) $T$ invertible $\\iff 0$ is not an eigenvalue $\\iff 0$ is not a root of $m_T(x)$ (since $m_T, p_T$ share the exact same roots) $\\iff m_T(0) \\neq 0$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Jordan Canonical Form',
        prompt: `A $4 \\times 4$ matrix $A$ over $\\mathbb{C}$ has characteristic polynomial $(x - 2)^4$ and $\\text{rank}(A - 2I) = 2$, $\\text{rank}((A - 2I)^2) = 0$.\n(a) [6m] Determine the exact Jordan Canonical Form $J$ of $A$ (justifying block sizes from nullities).\n(b) [5m] Compute $J^n$ in closed form for any integer $n \\ge 1$.`,
        solution: `(a) $\\dim\\ker(A-2I) = 4 - 2 = 2$ (2 Jordan blocks); $(A-2I)^2 = 0$ means max block size is $2$. Partitioning 4 into 2 blocks of size $\\le 2$ uniquely gives two $2\\times 2$ blocks $J_2(2) \\oplus J_2(2)$.\n(b) Each $J_2(2)^n = \\begin{pmatrix}2^n & n 2^{n-1} \\\\ 0 & 2^n\\end{pmatrix}$.`
      },
      {
        num: 4,
        marks: 12,
        topic: 'Inner Products & Spectral Theorem',
        prompt: `(a) [6m] Prove that if $T$ is a normal operator ($TT^* = T^*T$) on a complex inner product space, then $\\|Tv\\| = \\|T^*v\\|$ for all $v$, and eigenvectors for distinct eigenvalues are orthogonal.\n(b) [6m] On $\\mathcal{P}_2(\\mathbb{R})$ with $\\langle f, g \\rangle = \\int_{-1}^1 f(x)g(x)\\,dx$, construct an orthogonal basis from $\\{1, x, x^2\\}$ (the first three orthogonal Legendre polynomials).`,
        solution: `(a) $\\|Tv\\|^2 = \\langle Tv, Tv\\rangle = \\langle v, T^*Tv\\rangle = \\langle v, TT^*v\\rangle = \\|T^*v\\|^2$. Replacing $T$ by $T - \\lambda I$ shows $T^*v = \\bar{\\lambda}v$, giving orthogonality.\n(b) $p_0 = 1$, $p_1 = x$, $p_2 = x^2 - \\frac{1}{3}$ (since $\\int_{-1}^1 x^2 dx = 2/3, \\int_{-1}^1 1 dx = 2$).`
      },
      {
        num: 5,
        marks: 11,
        topic: 'SVD & Positive Definite Quadratic Forms',
        prompt: `(a) [6m] Compute the full Singular Value Decomposition $A = U\\Sigma V^\\top$ of $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\\\ 0 & 0 \\end{pmatrix}$ and find its best rank-1 approximation.\n(b) [5m] Prove that a real symmetric matrix $A$ is positive definite iff all its eigenvalues are strictly positive.`,
        solution: `(a) Singular values $\\sigma_1 = 3, \\sigma_2 = 2$; $V = I_2$, $U = \\text{diag}(1, -1, 1)$, $\\Sigma = \\begin{pmatrix}3&0\\\\0&2\\\\0&0\\end{pmatrix}$. Best rank-1 approx: $\\text{diag}(3, 0)$ (3×2).\n(b) By Spectral Theorem $A = Q\\Lambda Q^\\top$; setting $\\mathbf{y} = Q^\\top\\mathbf{x}$ gives $\\mathbf{x}^\\top A\\mathbf{x} = \\sum \\lambda_i y_i^2 > 0 \\;\\forall \\mathbf{y}\\neq \\mathbf{0} \\iff \\lambda_i > 0 \\;\\forall i$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Direct Sums & Projection Operators',
        prompt: `Let $P: V \\to V$ be a linear operator on a finite-dimensional vector space $V$ satisfying $P^2 = P$.\n(a) [6m] Prove that $V = \\ker(P) \\oplus \\text{im}(P)$.\n(b) [6m] Prove that $P$ is diagonalizable and that $\\text{tr}(P) = \\text{rank}(P)$.`,
        solution: `(a) For any $v \\in V$, write $v = (v - Pv) + Pv$ where $Pv \\in \\text{im}(P)$ and $P(v - Pv) = Pv - P^2 v = 0 \\implies v - Pv \\in \\ker(P)$. If $w \\in \\ker(P) \\cap \\text{im}(P)$, then $w = Pu$ and $0 = Pw = P^2 u = Pu = w$.\n(b) Pick a basis of $\\ker(P)$ (eigenvalue $0$) and a basis of $\\text{im}(P)$ (eigenvalue $1$, since $P(Pu)=Pu$). Together they form an eigenbasis of $V$ with diagonal matrix having $\\text{rank}(P)$ ones and $\\text{nullity}(P)$ zeros, so $\\text{tr}(P) = \\text{rank}(P)$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Dual Spaces & Annihilators',
        prompt: `(a) [6m] On $V = \\mathcal{P}_2(\\mathbb{R})$, define functionals $\\phi_1(p) = p(0)$, $\\phi_2(p) = p(1)$, and $\\phi_3(p) = p'(0)$ in $V^*$. Find a basis $\\{p_1, p_2, p_3\\}$ of $V$ whose dual basis is $\\{\\phi_1, \\phi_2, \\phi_3\\}$ (i.e. $\\phi_i(p_j) = \\delta_{ij}$).\n(b) [6m] Let $T: V \\to W$ be a linear map between finite-dimensional vector spaces with dual map $T^*: W^* \\to V^*$. Prove that $\\ker(T^*) = (\\text{im}\\,T)^0$, the annihilator of $\\text{im}\\,T$.`,
        solution: `(a) Solving $\\phi_i(p_j) = \\delta_{ij}$ for quadratics gives $p_1(x) = 1 - x^2$, $p_2(x) = x^2$, and $p_3(x) = x - x^2$ (linearly independent since $\\phi_i(\\sum c_j p_j) = c_i$).\n(b) $\\psi \\in \\ker(T^*) \\iff T^*(\\psi) = 0 \\iff \\psi(Tv) = 0$ for all $v \\in V \\iff \\psi(w) = 0$ for all $w \\in \\text{im}\\,T \\iff \\psi \\in (\\text{im}\\,T)^0$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Invariant Subspaces & Simultaneous Diagonalization',
        prompt: `(a) [5m] Let $S, T: V \\to V$ be commuting linear operators ($ST = TS$). Prove that every eigenspace $E_\\lambda(S)$ of $S$ is $T$-invariant.\n(b) [6m] Prove that if $A, B \\in M_n(\\mathbb{C})$ are diagonalizable and $AB = BA$, then $A$ and $B$ are simultaneously diagonalizable.`,
        solution: `(a) If $v \\in E_\\lambda(S)$, then $S(Tv) = T(Sv) = T(\\lambda v) = \\lambda(Tv)$, so $Tv \\in E_\\lambda(S)$.\n(b) Decompose $\\mathbb{C}^n = \\bigoplus_i E_{\\lambda_i}(A)$. Each $E_{\\lambda_i}(A)$ is $B$-invariant by (a), and the restriction $B|_{E_{\\lambda_i}(A)}$ is diagonalizable (its minimal polynomial divides $m_B(x)$, which splits into distinct linear factors). Combining eigenbases of $B$ on each $E_{\\lambda_i}(A)$ yields a common eigenbasis for $A$ and $B$.`
      },
      {
        num: 9,
        marks: 11,
        topic: 'Quadratic Forms & Sylvester’s Law of Inertia',
        prompt: `(a) [6m] Express $q(x, y, z) = x^2 + 4xy + 2y^2 + 2yz + 3z^2$ as $\\mathbf{x}^\\top A \\mathbf{x}$ with symmetric $A$, and reduce $q$ to a sum of squares to determine its signature.\n(b) [5m] State Sylvester’s Law of Inertia and use it to determine whether $A$ is congruent to $I_3$.`,
        solution: `(a) $A = \\begin{pmatrix}1&2&0\\\\2&2&1\\\\0&1&3\\end{pmatrix}$. Completing the square: $q = (x+2y)^2 - 2y^2 + 2yz + 3z^2 = (x+2y)^2 - 2(y - \\frac{1}{2}z)^2 + \\frac{7}{2}z^2$, giving signature $(2, 1, 0)$ (2 positive, 1 negative).\n(b) Sylvester’s Law states that the numbers of positive, negative, and zero diagonal entries in any congruent diagonal form are invariant. Since $I_3$ has signature $(3, 0, 0) \\neq (2, 1, 0)$, $A$ is not congruent to $I_3$.`
      }
    ]
  },
  'nus-ma2104': {
    moduleId: 'nus-ma2104',
    code: 'MA2104',
    title: 'Multivariable Calculus',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Multivariable Limits & Differentiability',
        prompt: `(a) [5m] Show that $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$ does NOT exist, even though the limit along every straight line $y = mx$ is $0$.\n(b) [5m] Prove that $\\lim_{(x,y)\\to(0,0)} \\frac{x^3 + y^3}{x^2 + y^2} = 0$.`,
        solution: `(a) Along $y = mx$: $\\frac{m x^3}{x^4 + m^2 x^2} = \\frac{mx}{x^2+m^2} \\to 0$. Along parabola $y = x^2$: $\\frac{x^4}{2x^4} = \\frac{1}{2} \\neq 0$, so limit DNE.\n(b) $|\\frac{r^3(\\cos^3\\theta + \\sin^3\\theta)}{r^2}| \\le 2r \\to 0$ as $r \\to 0$.`
      },
      {
        num: 2,
        marks: 11,
        topic: 'Chain Rule & Implicit Differentiation',
        prompt: `(a) [6m] Let $z = f(u, v)$ be $C^2$ with $u = x^2 - y^2, v = 2xy$. Show that $z_{xx} + z_{yy} = 4(x^2 + y^2)(f_{uu} + f_{vv})$.\n(b) [5m] Given $x^3 + y^3 + z^3 + 6xyz = 1$, find $\\frac{\\partial z}{\\partial x}$ and check whether $z$ is implicitly a smooth function of $(x, y)$ at $(1, 0, 0)$.`,
        solution: `(a) Apply Chain Rule twice using $u_x = 2x = v_y$, $u_y = -2y = -v_x$ (Cauchy-Riemann!) and $u_{xx}+u_{yy} = v_{xx}+v_{yy} = 0$; cross terms cancel cleanly.\n(b) $F_x = 3x^2 + 6yz, F_z = 3z^2 + 6xy \\implies \\frac{\\partial z}{\\partial x} = -\\frac{x^2 + 2yz}{z^2 + 2xy}$. At $(1, 0, 0)$, $F_z = 0$ so $z$ is NOT implicitly a smooth function of $(x, y)$ there (vertical tangent plane $x = 1$).`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Hessian & Unconstrained Extrema',
        prompt: `Let $f(x, y) = (x^2 + 2y^2)e^{-(x^2 + y^2)}$.\n(a) [6m] Find all critical points of $f$.\n(b) [5m] Classify each critical point (local minimum, local maximum, or saddle point).`,
        solution: `(a) $f_x = 2x(1 - x^2 - 2y^2)e^{-(x^2+y^2)} = 0$, $f_y = 2y(2 - x^2 - 2y^2)e^{-(x^2+y^2)} = 0$. Critical points: $(0,0)$, $(\\pm 1, 0)$, $(0, \\pm 1)$.\n(b) $(0,0)$: local min ($f=0$); $(0, \\pm 1)$: global max ($f = 2/e$); $(\\pm 1, 0)$: saddle points ($f = 1/e$).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Lagrange Multipliers on Compact Regions',
        prompt: `Consider $f(x, y) = x^2 - xy + y^2$ on the closed disk $D = \\{(x, y) : x^2 + y^2 \\le 4\\}$.\n(a) [4m] Find all critical points of $f$ in the interior of $D$ and evaluate $f$ there.\n(b) [6m] Use Lagrange multipliers on the boundary $x^2 + y^2 = 4$ to determine the absolute maximum and minimum of $f$ on $D$.`,
        solution: `(a) Interior: $f_x = 2x - y = 0, f_y = -x + 2y = 0 \\implies (0, 0)$ with $f(0,0) = 0$.\n(b) Boundary: $2x - y = 2\\lambda x, -x + 2y = 2\\lambda y \\implies x = \\pm y$. At $x = y = \\pm\\sqrt{2}$, $f = 2$; at $x = -y = \\pm\\sqrt{2}$, $f = 6$. Thus global min is $0$ at $(0,0)$ and global max is $6$ at $(\\pm\\sqrt{2}, \\mp\\sqrt{2})$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Multiple Integrals & Change of Variables',
        prompt: `(a) [5m] Evaluate $\\int_0^1 \\int_y^1 e^{x^2}\\,dx\\,dy$.\n(b) [6m] Evaluate $\\iint_R (x + y)^2 e^{x - y}\\,dx\\,dy$ where $R$ is the square with vertices $(1,0), (0,1), (-1,0), (0,-1)$.`,
        solution: `(a) Reverse order: $\\int_0^1 \\int_0^x e^{x^2}dy\\,dx = \\int_0^1 x e^{x^2}dx = \\frac{e - 1}{2}$.\n(b) Set $u = x+y, v = x-y$: $|\\det \\frac{\\partial(x,y)}{\\partial(u,v)}| = \\frac{1}{2}$, region is $u, v \\in [-1, 1]$, giving $\\frac{1}{2}\\int_{-1}^1 u^2 du \\int_{-1}^1 e^v dv = \\frac{1}{3}(e - e^{-1})$.`
      },
      {
        num: 6,
        marks: 11,
        topic: 'Directional Derivatives & Differentiability',
        prompt: `(a) [5m] Let $f(x, y, z) = x^2 y + y z^2$. Compute the directional derivative of $f$ at $P(1, 2, -1)$ in the direction of $\\mathbf{v} = (2, -1, 2)^\\top$, and state the maximum rate of increase of $f$ at $P$.\n(b) [6m] Show that $g(x, y) = \\frac{xy}{\\sqrt{x^2 + y^2}}$ for $(x, y) \\neq (0, 0)$ and $g(0, 0) = 0$ has both partial derivatives $g_x(0, 0) = g_y(0, 0) = 0$, yet is NOT differentiable at $(0, 0)$.`,
        solution: `(a) $\\nabla f = (2xy, x^2+z^2, 2yz)$; at $P(1,2,-1)$, $\\nabla f(P) = (4, 2, -4)$. Unit vector $\\mathbf{u} = \\frac{1}{3}(2,-1,2)^\\top$, so $D_{\\mathbf{u}}f(P) = \\frac{1}{3}(8-2-8) = -\\frac{2}{3}$. Maximum rate $= \\|\\nabla f(P)\\| = \\sqrt{36} = 6$.\n(b) $g(h,0)=g(0,h)=0 \\implies g_x(0,0)=g_y(0,0)=0$. If differentiable, $\\frac{g(x,y)-0}{\\sqrt{x^2+y^2}} = \\frac{xy}{x^2+y^2}$ would tend to $0$, but along $y = x$ it equals $\\frac{1}{2} \\neq 0$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Triple Integrals in Spherical & Cylindrical Coordinates',
        prompt: `(a) [6m] Evaluate $\\iiint_E (x^2 + y^2 + z^2)\\,dV$ where $E$ is the upper solid hemisphere $x^2 + y^2 + z^2 \\le 4$, $z \\ge 0$.\n(b) [6m] Compute the volume of the solid region bounded below by the paraboloid $z = x^2 + y^2$ and above by the plane $z = 4$.`,
        solution: `(a) In spherical coordinates: $\\int_0^{2\\pi} d\\theta \\int_0^{\\pi/2} \\sin\\phi\\,d\\phi \\int_0^2 \\rho^4\\,d\\rho = 2\\pi(1)\\left[\\frac{\\rho^5}{5}\\right]_0^2 = \\frac{64\\pi}{5}$.\n(b) In cylindrical coordinates ($0 \\le r \\le 2$, $r^2 \\le z \\le 4$): $V = \\int_0^{2\\pi} d\\theta \\int_0^2 (4 - r^2)r\\,dr = 2\\pi\\left[2r^2 - \\frac{r^4}{4}\\right]_0^2 = 8\\pi$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Conservative Fields & Green’s Theorem',
        prompt: `(a) [6m] Show that $\\mathbf{F}(x, y) = (2xy + y^3, x^2 + 3xy^2 + 1)$ is conservative on $\\mathbb{R}^2$, find a potential function $\\phi(x, y)$, and evaluate $\\int_C \\mathbf{F} \\cdot d\\mathbf{r}$ along any smooth curve from $(0, 1)$ to $(2, 1)$.\n(b) [6m] Use Green’s Theorem to evaluate $\\oint_C (-y^3\\,dx + x^3\\,dy)$ where $C$ is the positively oriented circle $x^2 + y^2 = 4$.`,
        solution: `(a) $P_y = 2x + 3y^2 = Q_x$ on simply connected $\\mathbb{R}^2$. Integrating gives $\\phi(x, y) = x^2 y + xy^3 + y$. By FTC for line integrals, $\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\phi(2,1) - \\phi(0,1) = 7 - 1 = 6$.\n(b) By Green’s Theorem, $\\iint_{x^2+y^2\\le 4} (3x^2 + 3y^2)\\,dA = \\int_0^{2\\pi}\\int_0^2 3r^3\\,dr\\,d\\theta = 2\\pi\\left[\\frac{3}{4}r^4\\right]_0^2 = 24\\pi$.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Divergence Theorem & Stokes’ Theorem',
        prompt: `(a) [6m] Use the Divergence Theorem to compute the outward flux $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S}$ of $\\mathbf{F}(x, y, z) = (x^3, y^3, z^3)$ across the unit sphere $S: x^2 + y^2 + z^2 = 1$.\n(b) [6m] Use Stokes’ Theorem to evaluate $\\oint_C \\mathbf{G} \\cdot d\\mathbf{r}$ for $\\mathbf{G}(x, y, z) = (-y, x, z^2)$, where $C$ is the circle $x^2 + y^2 = 9, z = 2$ oriented counterclockwise when viewed from above.`,
        solution: `(a) $\\nabla\\cdot\\mathbf{F} = 3(x^2+y^2+z^2) = 3\\rho^2$. Outward flux $= \\iiint_{\\rho\\le 1} 3\\rho^2\\,dV = 4\\pi\\int_0^1 3\\rho^4\\,d\\rho = \\frac{12\\pi}{5}$.\n(b) $\\nabla \\times \\mathbf{G} = (0, 0, 2)$. Taking the horizontal disk $D: x^2 + y^2 \\le 9, z = 2$ with upward normal $\\mathbf{n} = (0, 0, 1)$, Stokes’ Theorem gives $\\iint_D 2\\,dA = 2(9\\pi) = 18\\pi$.`
      }
    ]
  },
  'nus-ma2108': {
    moduleId: 'nus-ma2108',
    code: 'MA2108 / MA2108S',
    title: 'Mathematical Analysis I',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Supremum & Completeness',
        prompt: `(a) [5m] Let $A, B \\subseteq \\mathbb{R}$ be nonempty bounded sets and $A + B = \\{a + b : a \\in A, b \\in B\\}$. Prove rigorously that $\\sup(A + B) = \\sup A + \\sup B$.\n(b) [5m] Prove that between any two distinct real numbers $x < y$ there exists a rational number $q \\in \\mathbb{Q}$.`,
        solution: `(a) $a+b \\le \\sup A + \\sup B \\implies \\sup(A+B) \\le \\sup A + \\sup B$. Conversely, for any $\\epsilon > 0$, pick $a > \\sup A - \\epsilon/2$ and $b > \\sup B - \\epsilon/2$ so $\\sup(A+B) \\ge a+b > \\sup A + \\sup B - \\epsilon$.\n(b) Pick $n \\in \\mathbb{N}$ with $n(y - x) > 1$; let $m = \\lfloor nx \\rfloor + 1$, then $nx < m \\le nx + 1 < ny \\implies x < m/n < y$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Sequences, Cauchy & Contractions',
        prompt: `(a) [4m] Prove that every convergent sequence in $\\mathbb{R}$ is Cauchy.\n(b) [6m] Let $x_1 = 2$ and $x_{n+1} = 2 + \\frac{1}{x_n}$. Prove that $(x_n)$ is a Cauchy sequence, and find its exact limit.`,
        solution: `(a) Triangle inequality: $|x_m - x_n| \\le |x_m - L| + |x_n - L| < \\epsilon/2 + \\epsilon/2 = \\epsilon$.\n(b) Clearly $x_n \\ge 2$, so $|x_{n+1}-x_n| = \\frac{|x_n - x_{n-1}|}{x_n x_{n-1}} \\le \\frac{1}{4}|x_n - x_{n-1}|$ (contractive $\\implies$ Cauchy). Limit $L = 2 + 1/L \\implies L = 1 + \\sqrt{2}$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Infinite Series',
        prompt: `Determine whether each series converges absolutely, converges conditionally, or diverges, justifying every step:\n(a) [3m] $\\sum_{n=2}^\\infty \\frac{1}{n (\\ln n)^2}$\n(b) [4m] $\\sum_{n=1}^\\infty (-1)^n \\frac{n}{n^2 + 1}$\n(c) [4m] $\\sum_{n=1}^\\infty \\frac{n!}{n^n}$.`,
        solution: `(a) Integral test $\\int_2^\\infty \\frac{dx}{x(\\ln x)^2} = \\frac{1}{\\ln 2} < \\infty \\implies$ converges absolutely.\n(b) Alternating series test $\\implies$ converges; $\\frac{n}{n^2+1} \\sim \\frac{1}{n}$ diverges $\\implies$ conditionally convergent.\n(c) Ratio test: $\\frac{a_{n+1}}{a_n} = \\left(\\frac{n}{n+1}\\right)^n \\to e^{-1} < 1 \\implies$ converges absolutely.`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Uniform Continuity',
        prompt: `(a) [5m] Prove that if $f: (a, b) \\to \\mathbb{R}$ is uniformly continuous and $(x_n)$ is a Cauchy sequence in $(a, b)$, then $(f(x_n))$ is Cauchy.\n(b) [5m] Use part (a) to prove that $f(x) = \\sin(1/x)$ is NOT uniformly continuous on $(0, 1)$.`,
        solution: `(a) Given $\\epsilon > 0$, uniform continuity gives $\\delta > 0$; Cauchy gives $N$ with $|x_m - x_n| < \\delta$ for $m,n \\ge N$, hence $|f(x_m) - f(x_n)| < \\epsilon$.\n(b) Take $x_n = \\frac{1}{n\\pi + \\pi/2} \\to 0$ (Cauchy in $(0,1)$), yet $f(x_n) = (-1)^n$ is not Cauchy.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Uniform Convergence & Weierstrass M-Test',
        prompt: `(a) [5m] Prove that $F(x) = \\sum_{n=1}^\\infty \\frac{\\cos(nx)}{n^2}$ converges uniformly on $\\mathbb{R}$ and is continuous everywhere.\n(b) [6m] For $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ on $[0, 1]$, find the pointwise limit $f(x)$, test uniform convergence on $[0, 1]$, and evaluate $\\lim_{n\\to\\infty}\\int_0^1 f_n(x)\\,dx$.`,
        solution: `(a) $|\\frac{\\cos(nx)}{n^2}| \\le \\frac{1}{n^2}$ and $\\sum n^{-2} < \\infty \\implies$ uniform convergence; each term is continuous so $F$ is continuous.\n(b) $f(x) = 0$ everywhere, but $f_n(1/n) = 1/2 \\not\\to 0$ (NOT uniform on $[0,1]$). Directly $\\int_0^1 f_n(x)dx = \\frac{\\ln(1+n^2)}{2n} \\to 0$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Monotone Convergence & Limsup/Liminf',
        prompt: `(a) [6m] Define $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$ for $n \\ge 1$. Prove by induction that $(a_n)$ is strictly increasing and bounded above by $2$, and find $\\lim_{n\\to\\infty} a_n$.\n(b) [6m] State the Bolzano-Weierstrass Theorem and compute $\\limsup_{n\\to\\infty} x_n$ and $\\liminf_{n\\to\\infty} x_n$ for $x_n = (-1)^n\\left(1 + \\frac{1}{n}\\right) + \\frac{1}{n^2}$.`,
        solution: `(a) $a_1 = \\sqrt{2} < 2$; if $a_n < 2$, then $a_{n+1} = \\sqrt{2+a_n} < \\sqrt{4} = 2$. Also $a_2 = \\sqrt{2+\\sqrt{2}} > \\sqrt{2} = a_1$, and $a_{n+1}-a_n = \\frac{a_n - a_{n-1}}{\\sqrt{2+a_n}+\\sqrt{2+a_{n-1}}} > 0$. By MCT, $a_n \\to L \\ge \\sqrt{2}$ with $L = \\sqrt{2+L} \\implies L = 2$.\n(b) Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence. Here $x_{2k} \\to 1$ and $x_{2k+1} \\to -1$, so $\\limsup x_n = 1$ and $\\liminf x_n = -1$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Continuity on Closed Bounded Intervals',
        prompt: `(a) [6m] Prove using the Bolzano-Weierstrass Theorem that every continuous function $f: [a, b] \\to \\mathbb{R}$ is bounded on $[a, b]$.\n(b) [6m] Let $f: [0, 1] \\to [0, 1]$ be continuous. Prove that there exists $c \\in [0, 1]$ such that $f(c) = c$.`,
        solution: `(a) Suppose $f$ is unbounded; choose $x_n \\in [a, b]$ with $|f(x_n)| > n$. By Bolzano-Weierstrass, a subsequence $x_{n_k} \\to x_0 \\in [a, b]$. Continuity gives $f(x_{n_k}) \\to f(x_0)$, contradicting $|f(x_{n_k})| > n_k \\to \\infty$.\n(b) Define $g(x) = f(x) - x$ on $[0, 1]$. Then $g$ is continuous with $g(0) = f(0) \\ge 0$ and $g(1) = f(1) - 1 \\le 0$. By the Intermediate Value Theorem, $g(c) = 0$ for some $c \\in [0, 1]$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Differentiability & Mean Value Theorem',
        prompt: `(a) [6m] Prove directly from the definition of the derivative that $f(x) = x^2 \\sin(1/x)$ ($x \\neq 0$), $f(0) = 0$, is differentiable at $x = 0$ with $f'(0) = 0$, yet $f'$ is NOT continuous at $x = 0$.\n(b) [6m] Suppose $f: \\mathbb{R} \\to \\mathbb{R}$ is differentiable and $|f'(x)| \\le \\frac{1}{2}$ for all $x \\in \\mathbb{R}$. Prove that $f$ is uniformly continuous on $\\mathbb{R}$ and has at most one fixed point.`,
        solution: `(a) $|\\frac{f(h) - f(0)}{h}| = |h\\sin(1/h)| \\le |h| \\to 0$, so $f'(0) = 0$. For $x \\neq 0$, $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$, which oscillates between $\\pm 1$ as $x \\to 0$, so $\\lim_{x\\to 0} f'(x)$ does not exist.\n(b) By MVT, $|f(x) - f(y)| \\le \\frac{1}{2}|x - y|$ for all $x, y$ (Lipschitz $\\implies$ uniformly continuous with $\\delta = 2\\epsilon$). If $f(x)=x$ and $f(y)=y$, then $|x-y| \\le \\frac{1}{2}|x-y| \\implies x = y$.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Riemann Integration & Power Series',
        prompt: `(a) [6m] Prove using upper and lower Darboux sums that the Dirichlet function $g(x) = 1$ for $x \\in \\mathbb{Q}$ and $g(x) = 0$ for $x \\notin \\mathbb{Q}$ is NOT Riemann integrable on $[0, 1]$.\n(b) [6m] Determine the exact radius and interval of convergence (checking both endpoints) of $\\sum_{n=1}^\\infty \\frac{(x - 2)^n}{n 3^n}$.`,
        solution: `(a) Every subinterval $[x_{k-1}, x_k]$ of any partition $P$ contains both rationals and irrationals, so $M_k = 1, m_k = 0$. Hence $U(g, P) = 1$ and $L(g, P) = 0$ for all $P$, giving $\\overline{\\int}_0^1 g = 1 \\neq 0 = \\underline{\\int}_0^1 g$.\n(b) Ratio test gives $\\frac{|x-2|}{3} < 1 \\implies R = 3$ and open interval $(-1, 5)$. At $x = 5$: $\\sum \\frac{1}{n}$ diverges. At $x = -1$: $\\sum \\frac{(-1)^n}{n}$ converges by the Alternating Series Test. Interval: $[-1, 5)$.`
      }
    ]
  },
  'nus-ma2116': {
    moduleId: 'nus-ma2116',
    code: 'MA2116 / ST2131',
    title: 'Probability',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 11,
        topic: 'Combinatorics, Inclusion-Exclusion & Bayes',
        prompt: `(a) [6m] $n$ letters are placed randomly into $n$ addressed envelopes. Derive the probability that at least one letter goes into its correct envelope, and find its limit as $n \\to \\infty$.\n(b) [5m] Urn A has 3 red, 2 blue balls; Urn B has 1 red, 4 blue balls. Pick an urn uniformly at random and draw 2 balls without replacement. Given both are red, find the probability Urn A was chosen.`,
        solution: `(a) $P(\\bigcup A_i) = \\sum_{k=1}^n (-1)^{k-1}\\binom{n}{k}\\frac{(n-k)!}{n!} = \\sum_{k=1}^n \\frac{(-1)^{k-1}}{k!} \\to 1 - e^{-1}$.\n(b) $P(RR\\mid A) = \\frac{3}{5}\\frac{2}{4} = 0.3$, $P(RR\\mid B) = 0$, so $P(A \\mid RR) = 1$.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Transformations & Continuous Distributions',
        prompt: `(a) [6m] Let $X \\sim \\text{Uniform}(0, 1)$. Find the PDF of $Y = -\\frac{1}{\\lambda}\\ln(1 - X)$ ($\\lambda > 0$) and identify its distribution.\n(b) [4m] Prove the memoryless property of $T \\sim \\text{Exp}(\\lambda)$: $P(T > s + t \\mid T > s) = P(T > t)$ for all $s, t > 0$.`,
        solution: `(a) $F_Y(y) = P(X \\le 1 - e^{-\\lambda y}) = 1 - e^{-\\lambda y}$ ($y > 0$) $\\implies f_Y(y) = \\lambda e^{-\\lambda y}$, i.e. $\\text{Exp}(\\lambda)$.\n(b) $\\frac{P(T > s+t)}{P(T > s)} = \\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(T > t)$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Joint & Conditional Distributions',
        prompt: `Let $(X, Y)$ have joint PDF $f(x, y) = 2 e^{-(x + y)}$ for $0 < x < y < \\infty$.\n(a) [5m] Find the marginal PDFs $f_X(x)$ and $f_Y(y)$.\n(b) [4m] Find the conditional PDF $f_{Y|X}(y \\mid x)$ and $\\mathbb{E}[Y \\mid X = x]$.\n(c) [2m] Are $X$ and $Y$ independent? Justify.`,
        solution: `(a) $f_X(x) = \\int_x^\\infty 2e^{-x-y}dy = 2e^{-2x}$ ($x>0$, $\\text{Exp}(2)$); $f_Y(y) = \\int_0^y 2e^{-x-y}dx = 2e^{-y}(1 - e^{-y})$ ($y>0$).\n(b) $f_{Y|X}(y|x) = e^{-(y-x)}$ for $y > x$ (shifted $\\text{Exp}(1)$), so $\\mathbb{E}[Y\\mid X=x] = x + 1$.\n(c) Not independent since support $x < y$ is not a product rectangle.`
      },
      {
        num: 4,
        marks: 11,
        topic: 'MGFs & Conditional Expectation',
        prompt: `(a) [5m] Prove that if $X \\sim \\text{Gamma}(\\alpha_1, \\lambda)$ and $Y \\sim \\text{Gamma}(\\alpha_2, \\lambda)$ are independent, then $X + Y \\sim \\text{Gamma}(\\alpha_1 + \\alpha_2, \\lambda)$.\n(b) [6m] Let $N \\sim \\text{Binomial}(n, p)$ and given $N = k$, $X \\sim \\text{Poisson}(k\\lambda)$. Compute $\\mathbb{E}[X]$ and $\\text{Var}(X)$.`,
        solution: `(a) $M_{X+Y}(t) = M_X(t)M_Y(t) = (1 - t/\\lambda)^{-\\alpha_1}(1 - t/\\lambda)^{-\\alpha_2} = (1 - t/\\lambda)^{-(\\alpha_1+\\alpha_2)}$.\n(b) $\\mathbb{E}[X] = \\mathbb{E}[N\\lambda] = np\\lambda$; $\\text{Var}(X) = \\mathbb{E}[N\\lambda] + \\text{Var}(N\\lambda) = np\\lambda + \\lambda^2 np(1-p)$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Inequalities, LLN & CLT',
        prompt: `(a) [6m] Prove Chebyshev’s Inequality from Markov’s Inequality, and use it to prove the Weak Law of Large Numbers for i.i.d. RVs with finite variance $\\sigma^2$.\n(b) [5m] A fair coin is tossed $400$ times. Approximate $P(S_{400} \\ge 215)$ (include a continuity correction).`,
        solution: `(a) Apply Markov to $Y = (X-\\mu)^2$ at $a = k^2\\sigma^2$; then $P(|\\bar{X}_n - \\mu| \\ge \\epsilon) \\le \\frac{\\sigma^2}{n\\epsilon^2} \\to 0$.\n(b) $\\mu = 200, \\sigma = 10$; $P(S_{400} \\ge 214.5) \\approx 1 - \\Phi(1.45) \\approx 0.0735$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Poisson Limit & Indicator Random Variables',
        prompt: `(a) [6m] Prove that if $X_n \\sim \\text{Binomial}(n, p_n)$ with $n p_n \\to \\lambda > 0$ as $n \\to \\infty$, then $P(X_n = k) \\to e^{-\\lambda}\\frac{\\lambda^k}{k!}$ for each fixed $k \\in \\mathbb{Z}_{\\ge 0}$.\n(b) [6m] A box contains $r$ red and $b$ blue balls drawn one by one without replacement until empty. Using indicator random variables, find the expected number of consecutive pairs of draws that are both red.`,
        solution: `(a) $\\binom{n}{k}p_n^k(1-p_n)^{n-k} = \\frac{(np_n)^k}{k!}\\frac{n(n-1)\\cdots(n-k+1)}{n^k}(1 - \\frac{np_n}{n})^n(1-p_n)^{-k} \\to \\frac{\\lambda^k}{k!}\\cdot 1 \\cdot e^{-\\lambda}\\cdot 1$.\n(b) Let $I_k = \\mathbf{1}\\{\\text{draws } k, k+1 \\text{ are both red}\\}$ for $k = 1, \\dots, r+b-1$. By symmetry, $\\mathbb{E}[I_k] = \\frac{r}{r+b}\\cdot\\frac{r-1}{r+b-1}$, so $\\mathbb{E}[\\sum I_k] = (r+b-1)\\frac{r(r-1)}{(r+b)(r+b-1)} = \\frac{r(r-1)}{r+b}$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Order Statistics',
        prompt: `(a) [6m] Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Uniform}(0, \\theta)$. Derive the PDF of the sample maximum $M = X_{(n)}$ and compute $\\mathbb{E}[M]$.\n(b) [6m] Let $T_1, \\dots, T_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Exp}(\\lambda)$. Derive the distribution of $T_{(1)} = \\min(T_1, \\dots, T_n)$ and compute $P(T_1 = T_{(1)})$.`,
        solution: `(a) $F_M(x) = P(\\max X_i \\le x) = (x/\\theta)^n$ for $0 < x < \\theta \\implies f_M(x) = \\frac{n x^{n-1}}{\\theta^n}$. Thus $\\mathbb{E}[M] = \\int_0^\\theta \\frac{n x^n}{\\theta^n}dx = \\frac{n}{n+1}\\theta$.\n(b) $P(T_{(1)} > t) = \\prod_{i=1}^n P(T_i > t) = e^{-n\\lambda t}$, so $T_{(1)} \\sim \\text{Exp}(n\\lambda)$. By symmetry (and zero probability of ties), $P(T_1 = T_{(1)}) = 1/n$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Bivariate Transformations & Jacobians',
        prompt: `(a) [6m] Let $X, Y \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Exp}(1)$, and define $U = X + Y$ and $V = \\frac{X}{X + Y}$. Using the Jacobian method, derive the joint PDF of $(U, V)$ and prove that $U$ and $V$ are independent.\n(b) [5m] Let $Z \\sim \\mathcal{N}(0, 1)$. Derive the PDF of $W = Z^2$ and identify its distribution.`,
        solution: `(a) Inverse: $x = uv, y = u(1-v)$ for $u > 0, 0 < v < 1$; Jacobian $|\\det \\frac{\\partial(x,y)}{\\partial(u,v)}| = |-u| = u$. Thus $f_{U,V}(u, v) = e^{-u}\\cdot u = (u e^{-u})\\cdot 1$, proving $U \\sim \\text{Gamma}(2, 1)$ and $V \\sim \\text{Uniform}(0, 1)$ are independent.\n(b) For $w > 0$, $F_W(w) = P(-\\sqrt{w} \\le Z \\le \\sqrt{w}) = 2\\Phi(\\sqrt{w}) - 1 \\implies f_W(w) = \\frac{1}{\\sqrt{2\\pi w}}e^{-w/2}$, i.e. $\\chi^2_1 = \\text{Gamma}(1/2, 1/2)$.`
      },
      {
        num: 9,
        marks: 11,
        topic: 'Covariance, Correlation & Bivariate Normal',
        prompt: `(a) [5m] Construct two random variables $X, Y$ such that $\\text{Cov}(X, Y) = 0$ yet $X$ and $Y$ are NOT independent, proving both claims.\n(b) [6m] Let $Z_1, Z_2 \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, 1)$ and set $X = Z_1$, $Y = \\rho Z_1 + \\sqrt{1 - \\rho^2}\\,Z_2$ ($|\\rho| < 1$). Compute $\\text{Corr}(X, Y)$ and find the conditional distribution of $Y$ given $X = x$.`,
        solution: `(a) Take $X \\sim \\text{Uniform}(-1, 1)$ and $Y = X^2$. By symmetry $\\mathbb{E}[X] = \\mathbb{E}[X^3] = 0$, so $\\text{Cov}(X, Y) = 0$; however $P(|X| < 1/2, Y > 1/2) = 0 \\neq P(|X| < 1/2)P(Y > 1/2)$, so they are dependent.\n(b) $\\text{Var}(X)=1$, $\\text{Var}(Y)=\\rho^2+(1-\\rho^2)=1$, $\\text{Cov}(X,Y)=\\rho \\implies \\text{Corr}(X,Y)=\\rho$. Given $X=x$, $Y = \\rho x + \\sqrt{1-\\rho^2}\\,Z_2 \\sim \\mathcal{N}(\\rho x, 1 - \\rho^2)$.`
      }
    ]
  },
  'nus-st2132': {
    moduleId: 'nus-st2132',
    code: 'ST2132',
    title: 'Mathematical Statistics',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Method of Moments vs MLE',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} f(x; \\theta) = \\theta x^{\\theta - 1}$ for $0 < x < 1$ ($\\theta > 0$).\n(a) [4m] Find the Method of Moments estimator $\\tilde{\\theta}_{\\text{MOM}}$.\n(b) [6m] Derive the Maximum Likelihood Estimator $\\hat{\\theta}_{\\text{MLE}}$ and verify it is a global maximum.`,
        solution: `(a) $\\mathbb{E}[X] = \\frac{\\theta}{\\theta + 1} = \\bar{X} \\implies \\tilde{\\theta}_{\\text{MOM}} = \\frac{\\bar{X}}{1 - \\bar{X}}$.\n(b) $\\ell(\\theta) = n\\ln\\theta + (\\theta-1)\\sum\\ln X_i \\implies \\hat{\\theta}_{\\text{MLE}} = -\\frac{n}{\\sum \\ln X_i}$; $\\ell''(\\theta) = -n/\\theta^2 < 0$ confirms global max.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Sufficiency & Rao-Blackwell',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Poisson}(\\lambda)$.\n(a) [4m] Prove that $T = \\sum_{i=1}^n X_i$ is sufficient for $\\lambda$.\n(b) [6m] Let $g(\\lambda) = e^{-\\lambda} = P(X_1 = 0)$ and unbiased estimator $U = \\mathbf{1}_{\\{X_1 = 0\\}}$. Construct an improved unbiased estimator of $g(\\lambda)$ by computing $\\mathbb{E}[U \\mid T = t]$.`,
        solution: `(a) $f(\\mathbf{x};\\lambda) = e^{-n\\lambda}\\lambda^{\\sum x_i} \\cdot \\frac{1}{\\prod x_i!}$ factors cleanly through $T = \\sum X_i$.\n(b) Given $T = t$, $X_1 \\mid T=t \\sim \\text{Binomial}(t, 1/n)$, so $\\mathbb{E}[U \\mid T=t] = P(X_1=0 \\mid T=t) = \\left(1 - \\frac{1}{n}\\right)^t$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Fisher Information & Cramér-Rao Bound',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Bernoulli}(p)$.\n(a) [6m] Compute the Fisher Information $I(p)$ of a single observation and the Cramér-Rao Lower Bound for unbiased estimators of $p$.\n(b) [4m] Show that $\\hat{p} = \\bar{X}$ achieves the Cramér-Rao Lower Bound (hence is UMVUE).`,
        solution: `(a) $\\ln f = x\\ln p + (1-x)\\ln(1-p)$; $-\\mathbb{E}[\\partial_p^2 \\ln f] = \\frac{p}{p^2} + \\frac{1-p}{(1-p)^2} = \\frac{1}{p(1-p)}$. CRLB $= \\frac{p(1-p)}{n}$.\n(b) $\\text{Var}(\\bar{X}) = \\frac{p(1-p)}{n} = \\text{CRLB}$.`
      },
      {
        num: 4,
        marks: 11,
        topic: 'Sampling Distributions & Confidence Intervals',
        prompt: `For i.i.d. $X_1, \\dots, X_n \\sim \\mathcal{N}(\\mu, \\sigma^2)$:\n(a) [6m] Construct an exact $100(1-\\alpha)\\%$ confidence interval for $\\sigma^2$, deriving the pivotal quantity and its sampling distribution.\n(b) [5m] For $n = 16, \\bar{x} = 10.4, s = 2.0$, compute the 95% confidence interval for $\\mu$ ($t_{15, 0.025} = 2.131$).`,
        solution: `(a) Pivot $\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}$ gives $\\left[\\frac{(n-1)S^2}{\\chi^2_{n-1, \\alpha/2}},\\; \\frac{(n-1)S^2}{\\chi^2_{n-1, 1-\\alpha/2}}\\right]$.\n(b) $10.4 \\pm 2.131(2.0 / 4) = 10.4 \\pm 1.0655 = [9.3345, 11.4655]$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Neyman-Pearson & UMP Tests',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Exp}(\\lambda)$ with $f(x;\\lambda) = \\lambda e^{-\\lambda x}$.\n(a) [6m] Derive the Most Powerful level-$\\alpha$ test of $H_0: \\lambda = \\lambda_0$ vs $H_1: \\lambda = \\lambda_1$ (where $\\lambda_1 < \\lambda_0$).\n(b) [5m] Explain why this test is Uniformly Most Powerful (UMP) for $H_1: \\lambda < \\lambda_0$.`,
        solution: `(a) $\\frac{L(\\lambda_1)}{L(\\lambda_0)} = (\\lambda_1/\\lambda_0)^n e^{(\\lambda_0 - \\lambda_1)\\sum X_i} > k \\iff \\sum X_i > c$ (since $\\lambda_0 - \\lambda_1 > 0$), where $2\\lambda_0\\sum X_i \\sim \\chi^2_{2n}$ sets $c = \\frac{\\chi^2_{2n, \\alpha}}{2\\lambda_0}$.\n(b) Threshold $c$ depends only on $\\lambda_0, n, \\alpha$, not on $\\lambda_1$, so it is UMP for all $\\lambda_1 < \\lambda_0$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Bias-Variance Decomposition & MSE',
        prompt: `(a) [6m] Prove the bias-variance decomposition $\\text{MSE}(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + [\\text{Bias}(\\hat{\\theta})]^2$.\n(b) [6m] For $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(\\mu, \\sigma^2)$, compare the MSE of $S^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X})^2$ and $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum (X_i - \\bar{X})^2$ using $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$, and show $\\hat{\\sigma}^2_{\\text{MLE}}$ has strictly smaller MSE.`,
        solution: `(a) Write $\\hat{\\theta} - \\theta = (\\hat{\\theta} - \\mathbb{E}[\\hat{\\theta}]) + (\\mathbb{E}[\\hat{\\theta}] - \\theta)$; squaring and taking expectations kills the cross-term, leaving $\\text{Var}(\\hat{\\theta}) + (\\mathbb{E}[\\hat{\\theta}] - \\theta)^2$.\n(b) $\\text{MSE}(S^2) = \\text{Var}(S^2) = \\frac{2\\sigma^4}{n-1}$. For $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{n-1}{n}S^2$, $\\text{Var} = \\frac{2(n-1)\\sigma^4}{n^2}$ and $\\text{Bias} = -\\frac{\\sigma^2}{n}$, so $\\text{MSE}(\\hat{\\sigma}^2_{\\text{MLE}}) = \\frac{2n-1}{n^2}\\sigma^4 < \\frac{2}{n-1}\\sigma^4$ since $(2n-1)(n-1) = 2n^2 - 3n + 1 < 2n^2$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Consistency & Asymptotic Normality',
        prompt: `(a) [6m] Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Uniform}(0, \\theta)$. Find the MLE $\\hat{\\theta}_n$ of $\\theta$ and prove directly that $\\hat{\\theta}_n \\xrightarrow{p} \\theta$ as $n \\to \\infty$.\n(b) [6m] Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Exp}(\\lambda)$. Find the MLE $\\hat{\\lambda}_n$, compute the single-observation Fisher information $I(\\lambda)$, and state the asymptotic distribution of $\\sqrt{n}(\\hat{\\lambda}_n - \\lambda)$.`,
        solution: `(a) Likelihood $\\theta^{-n}\\mathbf{1}_{\\{X_{(n)}\\le\\theta\\}}$ is maximized at $\\hat{\\theta}_n = X_{(n)}$. For $0 < \\epsilon < \\theta$, $P(|X_{(n)} - \\theta| \\ge \\epsilon) = P(X_{(n)} \\le \\theta - \\epsilon) = (1 - \\epsilon/\\theta)^n \\to 0$.\n(b) $\\hat{\\lambda}_n = 1/\\bar{X}$. $\\ln f = \\ln\\lambda - \\lambda x \\implies I(\\lambda) = -\\mathbb{E}[\\partial_\\lambda^2 \\ln f] = 1/\\lambda^2$. Hence $\\sqrt{n}(\\hat{\\lambda}_n - \\lambda) \\xrightarrow{d} \\mathcal{N}(0, I(\\lambda)^{-1}) = \\mathcal{N}(0, \\lambda^2)$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Generalized Likelihood Ratio Test & Power',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(\\mu, \\sigma_0^2)$ with known $\\sigma_0^2$.\n(a) [6m] Derive the Generalized Likelihood Ratio statistic $\\Lambda$ for testing $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$, and find the exact distribution of $-2\\ln\\Lambda$ under $H_0$.\n(b) [6m] Write the power function $\\beta(\\mu)$ of the level-$\\alpha$ two-sided test in terms of $\\Phi(\\cdot)$, and show $\\beta(\\mu) \\to 1$ as $n \\to \\infty$ for every $\\mu \\neq \\mu_0$.`,
        solution: `(a) $\\Lambda = \\frac{L(\\mu_0)}{L(\\bar{X})} = \\exp\\!\\left(-\\frac{n(\\bar{X}-\\mu_0)^2}{2\\sigma_0^2}\\right)$, so $-2\\ln\\Lambda = \\left(\\frac{\\sqrt{n}(\\bar{X}-\\mu_0)}{\\sigma_0}\\right)^2 \\sim \\chi^2_1$ under $H_0$.\n(b) Reject when $|Z| > z_{\\alpha/2}$ where $Z = \\frac{\\sqrt{n}(\\bar{X}-\\mu_0)}{\\sigma_0}$. Under $\\mu$, $\\beta(\\mu) = 1 - \\Phi\\!\\left(z_{\\alpha/2} - \\frac{\\sqrt{n}(\\mu-\\mu_0)}{\\sigma_0}\\right) + \\Phi\\!\\left(-z_{\\alpha/2} - \\frac{\\sqrt{n}(\\mu-\\mu_0)}{\\sigma_0}\\right) \\to 1$ as $n \\to \\infty$ for $\\mu \\neq \\mu_0$.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Bayesian Estimation & Conjugate Priors',
        prompt: `Let $X_1, \\dots, X_n \\mid p \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Bernoulli}(p)$ with prior $p \\sim \\text{Beta}(\\alpha, \\beta)$ ($\\alpha, \\beta > 0$).\n(a) [6m] Derive the posterior distribution of $p \\mid (X_1, \\dots, X_n)$.\n(b) [6m] Compute the Bayes estimator under squared-error loss and express it as a convex combination of the MLE $\\bar{X}$ and the prior mean.`,
        solution: `(a) $f(p \\mid \\mathbf{x}) \\propto p^{\\sum x_i}(1-p)^{n-\\sum x_i} \\cdot p^{\\alpha-1}(1-p)^{\\beta-1} = p^{\\alpha+\\sum x_i - 1}(1-p)^{\\beta+n-\\sum x_i - 1}$, i.e. $\\text{Beta}(\\alpha + \\sum X_i, \\beta + n - \\sum X_i)$.\n(b) Posterior mean $= \\frac{\\alpha + n\\bar{X}}{\\alpha + \\beta + n} = \\frac{n}{\\alpha+\\beta+n}\\bar{X} + \\frac{\\alpha+\\beta}{\\alpha+\\beta+n}\\cdot\\frac{\\alpha}{\\alpha+\\beta}$.`
      }
    ]
  },
  'nus-ma3209': {
    moduleId: 'nus-ma3209',
    code: 'MA3209',
    title: 'Metric and Topological Spaces',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 11,
        topic: 'Metrics, Open/Closed Sets & Continuity',
        prompt: `(a) [6m] Prove that if $(X, d)$ is a metric space, then $d'(x, y) = \\frac{d(x, y)}{1 + d(x, y)}$ is also a metric on $X$ generating the exact same open sets.\n(b) [5m] Prove that $f: (X, d_X) \\to (Y, d_Y)$ is continuous iff $f^{-1}(F)$ is closed in $X$ for every closed $F \\subseteq Y$.`,
        solution: `(a) Use monotonicity of $t \\mapsto t/(1+t)$ on $[0,\\infty)$ for triangle inequality; small balls match via $r' = r/(1+r)$.\n(b) $f^{-1}(Y \\setminus F) = X \\setminus f^{-1}(F)$, so preimages of open sets are open iff preimages of closed sets are closed.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Completeness & Banach Fixed-Point',
        prompt: `(a) [4m] Prove that every closed subset of a complete metric space is complete.\n(b) [6m] Prove the Banach Contraction Mapping Theorem (existence and uniqueness of fixed point $x^* = Tx^*$).`,
        solution: `(a) Any Cauchy sequence in closed $F \\subseteq X$ converges to some $x \\in X$ by completeness of $X$, and $x \\in F$ since $F$ is closed.\n(b) Define $x_{n+1} = T(x_n)$; geometric bound $d(x_{n+1}, x_n) \\le c^n d(x_1, x_0)$ proves $(x_n)$ is Cauchy $\\to x^*$. Continuity gives $Tx^* = x^*$; uniqueness from $d(x^*, y^*) \\le c\\,d(x^*, y^*)$.`
      },
      {
        num: 3,
        marks: 10,
        topic: 'Compactness',
        prompt: `(a) [5m] Prove that the continuous image of a compact topological space is compact.\n(b) [5m] Prove that every continuous real-valued function $f: K \\to \\mathbb{R}$ on a nonempty compact space $K$ attains its maximum and minimum.`,
        solution: `(a) Take open cover $\\{U_\\alpha\\}$ of $f(K)$; $\\{f^{-1}(U_\\alpha)\\}$ covers $K$, has finite subcover, whose images cover $f(K)$.\n(b) $f(K) \\subseteq \\mathbb{R}$ is compact, hence closed and bounded (Heine-Borel), so $\\sup f(K), \\inf f(K) \\in f(K)$.`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Connectedness',
        prompt: `(a) [5m] Prove that if $f: X \\to Y$ is continuous and $X$ is connected, then $f(X)$ is connected.\n(b) [5m] Deduce that no continuous bijection can exist from $[0, 1]$ onto the circle $S^1$ with continuous inverse (i.e., $[0, 1]$ and $S^1$ are NOT homeomorphic).`,
        solution: `(a) A separation $f(X) = U \\cup V$ pulls back to a separation $X = f^{-1}(U) \\cup f^{-1}(V)$, contradiction.\n(b) Removing an interior point $1/2$ disconnects $[0,1]$, whereas removing any single point from $S^1$ leaves it connected.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Function Spaces & Measure Convergence',
        prompt: `(a) [6m] Prove that $C[0, 1]$ with sup-norm $d_\\infty(f, g) = \\sup_{x\\in[0,1]}|f(x) - g(x)|$ is complete.\n(b) [5m] State the Dominated Convergence Theorem and use it to evaluate $\\lim_{n\\to\\infty}\\int_0^\\infty \\frac{e^{-x}}{1 + x/n}\\,dx$.`,
        solution: `(a) A $d_\\infty$-Cauchy sequence is pointwise Cauchy $\\to f(x)$ and converges uniformly to $f$; uniform limit of continuous functions is continuous ($f \\in C[0,1]$).\n(b) $|f_n(x)| = \\frac{e^{-x}}{1+x/n} \\le e^{-x} \\in L^1([0,\\infty))$ and $f_n(x) \\to e^{-x}$, so limit $= \\int_0^\\infty e^{-x}dx = 1$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Closure, Interior & Cofinite Topology',
        prompt: `(a) [6m] Let $(X, \\tau)$ be a topological space and $A \\subseteq X$. Prove that $x \\in \\overline{A}$ if and only if every open neighborhood $U$ of $x$ intersects $A$.\n(b) [6m] Equip $\\mathbb{R}$ with the cofinite topology $\\tau_{\\text{cf}} = \\{\\emptyset\\} \\cup \\{U \\subseteq \\mathbb{R} : \\mathbb{R} \\setminus U \\text{ is finite}\\}$. Find the closure of $\\mathbb{Z}$ and the interior of $[0, 1]$, and determine whether $(\\mathbb{R}, \\tau_{\\text{cf}})$ is Hausdorff.`,
        solution: `(a) $x \\notin \\overline{A} \\iff$ there exists a closed $F \\supseteq A$ with $x \\notin F \\iff U = X \\setminus F$ is an open neighborhood of $x$ disjoint from $A$.\n(b) Every closed proper subset is finite, so $\\overline{\\mathbb{Z}} = \\mathbb{R}$. Every nonempty open set has finite complement (hence is unbounded), so $\\text{int}([0, 1]) = \\emptyset$. Not Hausdorff since any two nonempty open sets intersect (their complements have finite union).`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Hausdorff Spaces & Homeomorphisms',
        prompt: `(a) [6m] Prove that every compact subset $K$ of a Hausdorff topological space $X$ is closed in $X$.\n(b) [6m] Deduce that every continuous bijection $f: X \\to Y$ from a compact space $X$ to a Hausdorff space $Y$ is a homeomorphism.`,
        solution: `(a) Fix $x \\in X \\setminus K$. For each $y \\in K$, Hausdorffness gives disjoint open $U_y \\ni x, V_y \\ni y$. Compactness of $K$ yields a finite subcover $V_{y_1}, \\dots, V_{y_m}$; then $U = \\bigcap_{i=1}^m U_{y_i}$ is an open neighborhood of $x$ disjoint from $K$.\n(b) Every closed $F \\subseteq X$ is compact, so $f(F)$ is compact in Hausdorff $Y$, hence closed. Thus $f$ is a closed continuous bijection, so $f^{-1}$ is continuous.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Heine–Cantor & Total Boundedness',
        prompt: `(a) [6m] Prove the Heine–Cantor Theorem: every continuous map $f: (X, d_X) \\to (Y, d_Y)$ from a compact metric space $X$ is uniformly continuous.\n(b) [6m] Prove that every sequentially compact metric space $(X, d)$ is totally bounded.`,
        solution: `(a) Given $\\epsilon > 0$, continuity gives for each $x \\in X$ a $\\delta_x > 0$ with $f(B(x, \\delta_x)) \\subseteq B(f(x), \\epsilon/2)$. Extract a finite subcover $\\{B(x_i, \\delta_{x_i}/2)\\}_{i=1}^m$ and set $\\delta = \\min_i \\delta_{x_i}/2$. If $d_X(u, v) < \\delta$, choosing $i$ with $u \\in B(x_i, \\delta_{x_i}/2)$ puts both $u, v \\in B(x_i, \\delta_{x_i})$, so $d_Y(f(u), f(v)) < \\epsilon$.\n(b) If not totally bounded, for some $\\epsilon > 0$ we can inductively choose $x_n \\notin \\bigcup_{k<n} B(x_k, \\epsilon)$, so $d(x_m, x_n) \\ge \\epsilon$ for all $m \\neq n$; $(x_n)$ has no Cauchy (hence no convergent) subsequence, contradiction.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Path-Connectedness & Product Topology',
        prompt: `(a) [6m] Prove that every path-connected topological space $X$ is connected.\n(b) [6m] For topological spaces $X, Y$, prove that the projection $\\pi_X: X \\times Y \\to X$ is continuous and open, and give an explicit counterexample showing $\\pi_X$ need NOT be a closed map.`,
        solution: `(a) Suppose $X = U \\cup V$ is a separation with $x \\in U, y \\in V$. A continuous path $\\gamma: [0, 1] \\to X$ from $x$ to $y$ pulls back to a separation $[0, 1] = \\gamma^{-1}(U) \\cup \\gamma^{-1}(V)$, contradicting connectedness of $[0, 1]$.\n(b) $\\pi_X^{-1}(U) = U \\times Y$ is open (continuous). For basic open $U \\times V$ ($V \\neq \\emptyset$), $\\pi_X(U \\times V) = U$ is open (hence open map). Counterexample: $F = \\{(x, 1/x) : x > 0\\}$ is closed in $\\mathbb{R}^2$, but $\\pi_X(F) = (0, \\infty)$ is not closed in $\\mathbb{R}$.`
      }
    ]
  },
  'nus-ma3238': {
    moduleId: 'nus-ma3238',
    code: 'MA3238 / ST3236',
    title: 'Stochastic Processes I',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 11,
        topic: 'Markov Chains & State Classification',
        prompt: `Consider the 4-state Markov chain with transition matrix $P = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1/2 & 0 & 1/2 & 0 \\\\ 0 & 0 & 1/2 & 1/2 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}$.\n(a) [6m] Find all communicating classes, classify each as recurrent or transient, and find the period of each state.\n(b) [5m] Find the unique stationary distribution $\\boldsymbol{\\pi}$ and $\\lim_{n\\to\\infty} P^{(n)}_{03}$.`,
        solution: `(a) Classes: $\\{0, 1\\}$ (transient, period 2) and $\\{2, 3\\}$ (closed recurrent, period 1 since $P_{22} > 0$).\n(b) $\\pi_0 = \\pi_1 = 0$; on $\\{2,3\\}$, $\\pi_3 = \\frac{1}{2}\\pi_2$ with $\\pi_2+\\pi_3=1 \\implies \\boldsymbol{\\pi} = (0, 0, 2/3, 1/3)$, and $P^{(n)}_{03} \\to 1/3$.`
      },
      {
        num: 2,
        marks: 11,
        topic: 'Absorption Probabilities & Hitting Times',
        prompt: `In Gambler’s Ruin on $\\{0, 1, 2, 3, 4\\}$ with win probability $p = 1/3$, loss probability $q = 2/3$, and absorbing barriers at $0$ and $4$:\n(a) [6m] Derive the probability $h_i$ of reaching $4$ before $0$ starting from state $i = 2$.\n(b) [5m] Set up and solve the first-step equations for the expected number of steps to absorption starting from $i = 1$ when $p = q = 1/2$.`,
        solution: `(a) With $r = q/p = 2$, $h_i = \\frac{1 - r^i}{1 - r^4} \\implies h_2 = \\frac{1 - 4}{1 - 16} = \\frac{3}{15} = \\frac{1}{5}$.\n(b) Symmetric Gambler's Ruin: $E[T_i] = i(N - i) \\implies E[T_1] = 1(4 - 1) = 3$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Poisson Processes',
        prompt: `Messages arrive as a Poisson process $N(t)$ of rate $\\lambda = 6$/hr. Each message is independently urgent with probability $1/3$.\n(a) [3m] Find the probability of receiving at least 2 urgent messages in 1 hour.\n(b) [4m] Given $N(2) = 5$, find $\\mathbb{E}[N(0.5) \\mid N(2) = 5]$.\n(c) [4m] Compute $\\text{Cov}(N(s), N(t))$ for $0 \\le s \\le t$.`,
        solution: `(a) Thinned urgent rate $= 6(1/3) = 2$/hr: $1 - e^{-2}(1 + 2) = 1 - 3e^{-2} \\approx 0.594$.\n(b) $N(0.5)\\mid N(2)=5 \\sim \\text{Bin}(5, 0.5/2) \\implies \\text{mean} = 5(0.25) = 1.25$.\n(c) $\\text{Cov}(N(s), N(s) + (N(t)-N(s))) = \\text{Var}(N(s)) = \\lambda s = \\lambda\\min(s, t)$.`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Continuous-Time Markov Chains',
        prompt: `A 2-server system has arrival rate $\\lambda = 2$ and service rate $\\mu = 3$ per busy server (states $0, 1, 2$ jobs, max capacity $2$).\n(a) [4m] Write the infinitesimal generator matrix $Q$.\n(b) [6m] Solve $\\boldsymbol{\\pi} Q = \\mathbf{0}$ (or birth-death balance) to find the long-run fraction of arrivals blocked (state 2).`,
        solution: `(a) $Q = \\begin{pmatrix}-2 & 2 & 0 \\\\ 3 & -5 & 2 \\\\ 0 & 6 & -6\\end{pmatrix}$.\n(b) $\\pi_1 = \\frac{2}{3}\\pi_0$, $\\pi_2 = \\frac{2}{6}\\pi_1 = \\frac{2}{9}\\pi_0$; normalizing $(1 + \\frac{2}{3} + \\frac{2}{9})\\pi_0 = 1 \\implies \\pi_0 = 9/17, \\pi_1 = 6/17, \\pi_2 = 2/17$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'Brownian Motion & Reflection Principle',
        prompt: `Let $W_t$ be a standard Brownian motion.\n(a) [5m] Prove that $M_t = \\exp(\\theta W_t - \\frac{1}{2}\\theta^2 t)$ is a martingale for any $\\theta \\in \\mathbb{R}$.\n(b) [6m] Compute $P(\\max_{0 \\le s \\le 4} W_s \\ge 2 \\text{ and } W_4 < 1)$ in terms of $\\Phi(\\cdot)$.`,
        solution: `(a) Write $W_t = W_s + \\Delta W$; $\\mathbb{E}[e^{\\theta\\Delta W}] = e^{\\frac{1}{2}\\theta^2(t-s)}$, cancelling the drift to give $M_s$.\n(b) Reflect across $a = 2$: $P(M_4 \\ge 2, W_4 < 1) = P(W_4 > 2(2) - 1) = P(W_4 > 3) = 1 - \\Phi(3/2) = \\Phi(-1.5)$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Reversible Markov Chains & Detailed Balance',
        prompt: `(a) [6m] Prove that if a probability distribution $\\boldsymbol{\\pi}$ satisfies the detailed balance equations $\\pi_i P_{ij} = \\pi_j P_{ji}$ for all states $i, j$, then $\\boldsymbol{\\pi}$ is a stationary distribution of $P$.\n(b) [6m] Consider a random walk on $\\{0, 1, 2, 3\\}$ with reflecting boundaries $P_{01} = 1, P_{32} = 1$, and $P_{i, i+1} = 2/3, P_{i, i-1} = 1/3$ for $i \\in \\{1, 2\\}$. Use detailed balance to find its stationary distribution.`,
        solution: `(a) Summing $\\pi_i P_{ij} = \\pi_j P_{ji}$ over $i$ gives $\\sum_i \\pi_i P_{ij} = \\pi_j \\sum_i P_{ji} = \\pi_j \\cdot 1 = \\pi_j$, so $\\boldsymbol{\\pi}P = \\boldsymbol{\\pi}$.\n(b) $\\pi_0(1) = \\pi_1(1/3) \\implies \\pi_1 = 3\\pi_0$; $\\pi_1(2/3) = \\pi_2(1/3) \\implies \\pi_2 = 6\\pi_0$; $\\pi_2(2/3) = \\pi_3(1) \\implies \\pi_3 = 4\\pi_0$. Normalizing $(1+3+6+4)\\pi_0 = 1$ yields $\\boldsymbol{\\pi} = (1/14, 3/14, 3/7, 2/7)$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Galton–Watson Branching Processes',
        prompt: `Consider a Galton–Watson branching process with $Z_0 = 1$ and offspring distribution $p_0 = 1/6$, $p_1 = 1/2$, $p_2 = 1/3$.\n(a) [6m] Find the offspring probability generating function $G(s)$, the mean offspring $\\mu = \\mathbb{E}[Z_1]$, and $\\mathbb{E}[Z_n]$.\n(b) [6m] Compute the exact extinction probability $\\eta = P(\\exists n \\ge 1 : Z_n = 0)$.`,
        solution: `(a) $G(s) = \\frac{1}{6} + \\frac{1}{2}s + \\frac{1}{3}s^2$. $\\mu = G'(1) = \\frac{1}{2} + \\frac{2}{3} = \\frac{7}{6}$, so $\\mathbb{E}[Z_n] = (7/6)^n$.\n(b) Solve $G(s) = s$: $\\frac{1}{3}s^2 - \\frac{1}{2}s + \\frac{1}{6} = 0 \\iff (2s - 1)(s - 1) = 0$. The smallest root in $[0, 1]$ is $\\eta = 1/2$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Renewal Theory & Inspection Paradox',
        prompt: `(a) [5m] Let $N(t)$ be a renewal process with i.i.d. inter-arrival times having mean $\\mu = 4$ and variance $\\sigma^2 = 2$. State the Elementary Renewal Theorem and compute $\\lim_{t\\to\\infty} \\frac{\\mathbb{E}[N(t)]}{t}$.\n(b) [6m] Suppose arrivals follow a Poisson process of rate $\\lambda$. At a fixed time $t > 0$, find the distributions of the excess life $Y(t)$ and age $A(t)$ as $t \\to \\infty$, and explain why $\\lim_{t\\to\\infty}\\mathbb{E}[A(t) + Y(t)] = 2/\\lambda$.`,
        solution: `(a) The Elementary Renewal Theorem states $\\lim_{t\\to\\infty}\\frac{\\mathbb{E}[N(t)]}{t} = \\frac{1}{\\mu}$, giving $1/4$.\n(b) By memorylessness, $Y(t) \\sim \\text{Exp}(\\lambda)$ for all $t > 0$. Also $P(A(t) > x) = P(N(t) - N(t-x) = 0) = e^{-\\lambda x}$ for $0 < x < t$, so $A(t) \\xrightarrow{d} \\text{Exp}(\\lambda)$ as $t \\to \\infty$. Thus $\\mathbb{E}[A(t)+Y(t)] \\to \\frac{1}{\\lambda} + \\frac{1}{\\lambda} = \\frac{2}{\\lambda}$ (inspection paradox: a fixed time $t$ is more likely to land in a longer inter-arrival interval).`
      },
      {
        num: 9,
        marks: 11,
        topic: 'Discrete-Time Martingales & Optional Stopping',
        prompt: `(a) [5m] Let $X_1, X_2, \\dots$ be i.i.d. with $\\mathbb{E}[X_i] = 0$ and $\\text{Var}(X_i) = \\sigma^2 < \\infty$, and set $S_n = \\sum_{i=1}^n X_i$. Prove that $M_n = S_n^2 - n\\sigma^2$ is a martingale with respect to $\\mathcal{F}_n = \\sigma(X_1, \\dots, X_n)$.\n(b) [6m] For a symmetric simple random walk ($X_i = \\pm 1$ with prob $1/2$, $S_0 = 0$) and stopping time $\\tau = \\inf\\{n \\ge 0 : S_n \\in \\{-a, b\\}\\}$ ($a, b \\in \\mathbb{Z}^+$), apply Optional Stopping to $S_n$ and $S_n^2 - n$ to derive $P(S_\\tau = b)$ and $\\mathbb{E}[\\tau]$.`,
        solution: `(a) $\\mathbb{E}[M_{n+1} \\mid \\mathcal{F}_n] = \\mathbb{E}[(S_n + X_{n+1})^2 - (n+1)\\sigma^2 \\mid \\mathcal{F}_n] = S_n^2 + 2S_n\\mathbb{E}[X_{n+1}] + \\mathbb{E}[X_{n+1}^2] - (n+1)\\sigma^2 = S_n^2 - n\\sigma^2 = M_n$.\n(b) $0 = \\mathbb{E}[S_\\tau] = b p - a(1-p) \\implies p = P(S_\\tau = b) = \\frac{a}{a+b}$. From $\\mathbb{E}[S_\\tau^2 - \\tau] = 0$, $\\mathbb{E}[\\tau] = b^2\\frac{a}{a+b} + a^2\\frac{b}{a+b} = ab$.`
      }
    ]
  },
  'nus-st3131': {
    moduleId: 'nus-st3131',
    code: 'ST3131',
    title: 'Regression Analysis',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'OLS Matrix Theory & Hat Matrix',
        prompt: `In $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ ($\\mathbb{E}[\\boldsymbol{\\varepsilon}]=\\mathbf{0}, \\text{Cov}(\\boldsymbol{\\varepsilon})=\\sigma^2 I_n$):\n(a) [5m] Prove that $\\hat{\\mathbf{y}}$ and residual vector $\\mathbf{e} = (I - H)\\mathbf{y}$ are orthogonal and uncorrelated.\n(b) [5m] Prove that $\\mathbb{E}[\\mathbf{e}^\\top \\mathbf{e}] = (n - p)\\sigma^2$.`,
        solution: `(a) $\\hat{\\mathbf{y}}^\\top \\mathbf{e} = \\mathbf{y}^\\top H(I-H)\\mathbf{y} = 0$ since $H^2=H$; $\\text{Cov}(H\\mathbf{y}, (I-H)\\mathbf{y}) = \\sigma^2 H(I-H) = 0$.\n(b) $\\mathbf{e}^\\top\\mathbf{e} = \\boldsymbol{\\varepsilon}^\\top(I-H)\\boldsymbol{\\varepsilon} \\implies \\mathbb{E}[\\text{SSE}] = \\sigma^2\\text{tr}(I_n - H) = \\sigma^2(n - p)$.`
      },
      {
        num: 2,
        marks: 11,
        topic: 'Gauss-Markov Theorem',
        prompt: `(a) [5m] State the Gauss-Markov Theorem in matrix form, listing every assumption required on $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$.\n(b) [6m] Prove that the OLS estimator $\\hat{\\boldsymbol{\\beta}} = (X^\\top X)^{-1}X^\\top\\mathbf{y}$ has minimum variance among all linear unbiased estimators $\\tilde{\\boldsymbol{\\beta}} = C\\mathbf{y}$.`,
        solution: `(a) Assumptions: linearity $\\mathbf{y}=X\\boldsymbol{\\beta}+\\boldsymbol{\\varepsilon}$, $\\mathbb{E}[\\boldsymbol{\\varepsilon}]=\\mathbf{0}$, homoskedastic uncorrelated errors $\\text{Cov}(\\boldsymbol{\\varepsilon})=\\sigma^2 I_n$, and full column rank $\\text{rank}(X)=p$.\n(b) Write $C = (X^\\top X)^{-1}X^\\top + D$. Unbiasedness $CX = I_p$ forces $DX = 0$, giving $\\text{Cov}(C\\mathbf{y}) = \\sigma^2 CC^\\top = \\sigma^2((X^\\top X)^{-1} + DD^\\top) \\succeq \\text{Cov}(\\hat{\\boldsymbol{\\beta}})$ since $DD^\\top \\succeq 0$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'ANOVA & Partial F-Tests',
        prompt: `On $n = 65$ observations, a full model with $p = 5$ parameters (intercept + 4 predictors) yields $\\text{SST} = 500, \\text{SSE}_F = 120$. Dropping 2 predictors gives $\\text{SSE}_R = 148$.\n(a) [5m] Compute $R^2$ and Adjusted $R^2$ for the full model.\n(b) [6m] Compute the partial $F$-statistic to test $H_0: \\beta_3 = \\beta_4 = 0$, state its degrees of freedom, and interpret.`,
        solution: `(a) $R^2 = 1 - 120/500 = 0.76$; $R^2_{\\text{adj}} = 1 - \\frac{120/60}{500/64} = 1 - \\frac{2}{7.8125} = 0.744$.\n(b) $F = \\frac{(148 - 120)/2}{120/60} = \\frac{14}{2} = 7.0 \\sim F_{2, 60}$ under $H_0$ (reject $H_0$ at 5% since $F > 3.15$).`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Diagnostics, Leverage & WLS',
        prompt: `(a) [5m] Explain the difference between a high-leverage point ($h_{ii}$), an outlier (large studentized residual), and an influential point (Cook’s Distance). Why can an influential point have a small raw residual?\n(b) [5m] When $\\text{Var}(\\varepsilon_i) = \\sigma^2 x_i^2$, derive the Weighted Least Squares (WLS) transformation that restores homoskedasticity.`,
        solution: `(a) High leverage means extreme $x_i$; it pulls the fitted line toward $(x_i, y_i)$, shrinking its own residual $e_i$ while heavily distorting $\\hat{\\boldsymbol{\\beta}}$ (large Cook’s $D_i$).\n(b) Divide the regression equation through by $x_i$: $y_i/x_i = \\beta_0(1/x_i) + \\beta_1 + (\\varepsilon_i/x_i)$, now $\\text{Var}(\\varepsilon_i/x_i) = \\sigma^2$.`
      },
      {
        num: 5,
        marks: 10,
        topic: 'Multicollinearity & Model Selection',
        prompt: `(a) [6m] Define $\\text{VIF}_j = (1 - R_j^2)^{-1}$ and explain how multicollinearity affects (i) unbiasedness of $\\hat{\\boldsymbol{\\beta}}$, (ii) standard errors of $\\hat{\\beta}_j$, and (iii) in-sample prediction $\\hat{y}$.\n(b) [4m] Compare AIC and BIC penalty terms ($2p$ vs $p\\ln n$) and explain which tends to select sparser models for large $n$.`,
        solution: `(a) (i) Remains unbiased; (ii) SEs explode, causing false negatives on individual $t$-tests and sign flips; (iii) predictions inside the collinear region remain accurate.\n(b) For $n \\ge 8$, $\\ln n > 2$, so BIC penalizes extra parameters more heavily and is model-selection consistent (selects sparser models).`
      },
      {
        num: 6,
        marks: 12,
        topic: 'Confidence vs Prediction Intervals',
        prompt: `In simple linear regression $Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$ with $\\varepsilon_i \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, \\sigma^2)$:\n(a) [6m] Derive $\\text{Var}(\\hat{Y}_0)$ for the fitted mean response $\\hat{Y}_0 = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_0$ at $x_0$, and explain why it is minimized at $x_0 = \\bar{x}$.\n(b) [6m] Derive $\\text{Var}(Y_{\\text{new}} - \\hat{Y}_0)$ for a new observation $Y_{\\text{new}} = \\beta_0 + \\beta_1 x_0 + \\varepsilon_{\\text{new}}$, explaining why a prediction interval is strictly wider than a confidence interval for the mean response.`,
        solution: `(a) Write $\\hat{Y}_0 = \\bar{Y} + \\hat{\\beta}_1(x_0 - \\bar{x})$. Since $\\text{Cov}(\\bar{Y}, \\hat{\\beta}_1) = 0$, $\\text{Var}(\\hat{Y}_0) = \\sigma^2\\left(\\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}\\right)$, minimized when $(x_0 - \\bar{x})^2 = 0$, i.e. $x_0 = \\bar{x}$.\n(b) Since $\\varepsilon_{\\text{new}}$ is independent of $\\hat{Y}_0$, $\\text{Var}(Y_{\\text{new}} - \\hat{Y}_0) = \\sigma^2\\left(1 + \\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}\\right)$; the extra $+\\sigma^2$ accounts for irreducible individual error.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Hat Matrix Bounds & Residual Variance',
        prompt: `Let $H = X(X^\\top X)^{-1}X^\\top$ be the hat matrix for a full-rank model with an intercept ($p$ parameters).\n(a) [6m] Prove that $\\frac{1}{n} \\le h_{ii} \\le 1$ for every $i = 1, \\dots, n$, and that $\\sum_{i=1}^n h_{ii} = p$.\n(b) [6m] Derive $\\text{Var}(e_i) = \\sigma^2(1 - h_{ii})$ for the $i$-th raw residual, and explain why raw residuals are heteroskedastic even when the true errors $\\varepsilon_i$ are homoskedastic.`,
        solution: `(a) Symmetry and idempotency give $h_{ii} = \\sum_j h_{ij}^2 = h_{ii}^2 + \\sum_{j\\neq i} h_{ij}^2 \\ge h_{ii}^2 \\implies h_{ii} \\le 1$. With an intercept, $H\\mathbf{1} = \\mathbf{1} \\implies \\sum_j h_{ij} = 1$; Cauchy-Schwarz yields $1 = (\\sum_j h_{ij})^2 \\le n \\sum_j h_{ij}^2 = n h_{ii} \\implies h_{ii} \\ge 1/n$. Also $\\sum h_{ii} = \\text{tr}(H) = \\text{tr}(I_p) = p$.\n(b) $\\text{Cov}(\\mathbf{e}) = \\sigma^2(I_n - H)$, so $\\text{Var}(e_i) = \\sigma^2(1 - h_{ii})$, which varies across observations with different leverages $h_{ii}$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Categorical Predictors & Interactions',
        prompt: `Consider a regression of $Y$ on a continuous predictor $X$ and a 3-level factor $G \\in \\{A, B, C\\}$ with dummy variables $D_B, D_C$ ($A$ as baseline): $Y = \\beta_0 + \\beta_1 X + \\beta_2 D_B + \\beta_3 D_C + \\beta_4 (X D_B) + \\beta_5 (X D_C) + \\varepsilon$.\n(a) [6m] Write the regression line for each group $A, B, C$ and state the null hypothesis $H_0$ that all three groups share a common slope.\n(b) [6m] Explain the dummy variable trap: what happens mathematically to $X^\\top X$ if an intercept AND all three indicators $D_A, D_B, D_C$ are included simultaneously?`,
        solution: `(a) Group $A$: $\\beta_0 + \\beta_1 X$; Group $B$: $(\\beta_0+\\beta_2) + (\\beta_1+\\beta_4)X$; Group $C$: $(\\beta_0+\\beta_3) + (\\beta_1+\\beta_5)X$. Common slope hypothesis: $H_0: \\beta_4 = \\beta_5 = 0$.\n(b) Since $D_A + D_B + D_C = \\mathbf{1}$ (the intercept column), the columns of the design matrix $X$ are linearly dependent, so $X$ is rank-deficient and $X^\\top X$ is singular (non-invertible).`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Ridge Regression & Regularization',
        prompt: `Consider the Ridge objective $Q(\\boldsymbol{\\beta}) = \\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_2^2$ with $\\lambda > 0$.\n(a) [6m] Derive the closed-form estimator $\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}}$ and prove that $X^\\top X + \\lambda I_p$ is strictly positive definite (hence invertible even when $p > n$).\n(b) [6m] Compute $\\mathbb{E}[\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}}]$ and $\\text{Cov}(\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}})$, showing that $\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}}$ is biased whenever $\\boldsymbol{\\beta} \\neq \\mathbf{0}$.`,
        solution: `(a) Setting $\\nabla Q = -2X^\\top(\\mathbf{y}-X\\boldsymbol{\\beta}) + 2\\lambda\\boldsymbol{\\beta} = \\mathbf{0}$ gives $\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = (X^\\top X + \\lambda I_p)^{-1}X^\\top\\mathbf{y}$. For any $\\mathbf{v}\\neq\\mathbf{0}$, $\\mathbf{v}^\\top(X^\\top X + \\lambda I_p)\\mathbf{v} = \\|X\\mathbf{v}\\|^2 + \\lambda\\|\\mathbf{v}\\|^2 > 0$.\n(b) Let $W = (X^\\top X + \\lambda I_p)^{-1}X^\\top$. Then $\\mathbb{E}[\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}}] = W X\\boldsymbol{\\beta} = (X^\\top X + \\lambda I_p)^{-1}X^\\top X\\boldsymbol{\\beta} \\neq \\boldsymbol{\\beta}$ (bias $= -\\lambda(X^\\top X + \\lambda I_p)^{-1}\\boldsymbol{\\beta}$), and $\\text{Cov}(\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}}) = \\sigma^2 W W^\\top = \\sigma^2(X^\\top X + \\lambda I_p)^{-1}(X^\\top X)(X^\\top X + \\lambda I_p)^{-1}$.`
      }
    ]
  },
  'nus-ma3270': {
    moduleId: 'nus-ma3270',
    code: 'MA3270',
    title: 'Mathematics for Artificial Intelligence',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 10,
        topic: 'Euclidean Geometry & Max-Margin Hyperplanes',
        prompt: `(a) [5m] Derive the Euclidean distance from a point $\\mathbf{x}_0 \\in \\mathbb{R}^d$ to the hyperplane $\\mathbf{w}^\\top \\mathbf{x} + b = 0$.\n(b) [5m] Show how maximizing the geometric margin $\\gamma = 1/\\|\\mathbf{w}\\|_2$ subject to $y_i(\\mathbf{w}^\\top \\mathbf{x}_i + b) \\ge 1$ reduces to a convex quadratic program.`,
        solution: `(a) Projection along unit normal $\\mathbf{w}/\\|\\mathbf{w}\\|$ gives distance $= \\frac{|\\mathbf{w}^\\top \\mathbf{x}_0 + b|}{\\|\\mathbf{w}\\|_2}$.\n(b) Maximizing $1/\\|\\mathbf{w}\\|_2$ is equivalent to minimizing $\\frac{1}{2}\\|\\mathbf{w}\\|_2^2$ (strictly convex) over linear half-space constraints.`
      },
      {
        num: 2,
        marks: 10,
        topic: 'Graph Laplacians & Random Walks',
        prompt: `Let $G$ be a connected undirected graph with adjacency $A$, degree matrix $D$, and Laplacian $L = D - A$.\n(a) [5m] Prove $\\mathbf{x}^\\top L\\mathbf{x} = \\frac{1}{2}\\sum_{i,j} A_{ij}(x_i - x_j)^2 \\ge 0$ and deduce $L$ is symmetric PSD.\n(b) [5m] Show that the random walk transition matrix $P = D^{-1}A$ has stationary distribution $\\pi_i = d_i / \\sum_k d_k$.`,
        solution: `(a) Expand $\\frac{1}{2}\\sum A_{ij}(x_i^2 - 2x_i x_j + x_j^2) = \\sum d_i x_i^2 - \\sum A_{ij}x_i x_j = \\mathbf{x}^\\top(D-A)\\mathbf{x}$.\n(b) $(\\boldsymbol{\\pi} P)_j = \\sum_i \\frac{d_i}{Z}\\frac{A_{ij}}{d_i} = \\frac{1}{Z}\\sum_i A_{ij} = \\frac{d_j}{Z} = \\pi_j$.`
      },
      {
        num: 3,
        marks: 11,
        topic: 'Entropy, KL Divergence & Concentration',
        prompt: `(a) [6m] Prove Gibbs’ Inequality: $D_{\\text{KL}}(p \\| q) = \\sum_i p_i \\ln(p_i / q_i) \\ge 0$ with equality iff $p = q$.\n(b) [5m] Using an exponential concentration bound, find how many i.i.d. Bernoulli($p$) samples $n$ guarantee $P(|\\hat{p}_n - p| \\ge 0.05) \\le 0.01$ for all $p \\in [0, 1]$.`,
        solution: `(a) $-D_{\\text{KL}}(p\\|q) = \\sum p_i \\ln(q_i/p_i) \\le \\sum p_i(q_i/p_i - 1) = \\sum q_i - \\sum p_i = 0$.\n(b) Hoeffding: $2e^{-2n(0.05)^2} \\le 0.01 \\implies 0.005 n \\ge \\ln(200) \\approx 5.298 \\implies n \\ge 1060$.`
      },
      {
        num: 4,
        marks: 10,
        topic: 'Gradient Descent Convergence',
        prompt: `Let $f: \\mathbb{R}^d \\to \\mathbb{R}$ be $L$-smooth ($f(\\mathbf{y}) \\le f(\\mathbf{x}) + \\nabla f(\\mathbf{x})^\\top(\\mathbf{y}-\\mathbf{x}) + \\frac{L}{2}\\|\\mathbf{y}-\\mathbf{x}\\|^2$).\n(a) [5m] Show that gradient descent $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\frac{1}{L}\\nabla f(\\mathbf{x}_k)$ satisfies the descent lemma $f(\\mathbf{x}_{k+1}) \\le f(\\mathbf{x}_k) - \\frac{1}{2L}\\|\\nabla f(\\mathbf{x}_k)\\|^2$.\n(b) [5m] Explain the role of learning rate $\\eta$ on a 1D quadratic $f(x) = \\frac{1}{2}a x^2$ ($a > 0$) and find the exact range of $\\eta$ for convergence.`,
        solution: `(a) Plug $\\mathbf{y} = \\mathbf{x}_k - \\frac{1}{L}\\nabla f(\\mathbf{x}_k)$ into the $L$-smoothness bound: $f(\\mathbf{x}_{k+1}) \\le f(\\mathbf{x}_k) - \\frac{1}{L}\\|\\nabla f\\|^2 + \\frac{1}{2L}\\|\\nabla f\\|^2 = f(\\mathbf{x}_k) - \\frac{1}{2L}\\|\\nabla f(\\mathbf{x}_k)\\|^2$.\n(b) $x_{k+1} = (1 - \\eta a)x_k$ converges iff $|1 - \\eta a| < 1 \\iff 0 < \\eta < 2/a$.`
      },
      {
        num: 5,
        marks: 11,
        topic: 'High-Dimensional Geometry & Optimal Transport',
        prompt: `(a) [5m] Let $\\mathbf{u}, \\mathbf{v}$ be independent random vectors in $\\{-1/\\sqrt{d}, +1/\\sqrt{d}\\}^d$. Compute $\\mathbb{E}[\\mathbf{u}\\cdot\\mathbf{v}]$ and $\\text{Var}(\\mathbf{u}\\cdot\\mathbf{v})$, explaining why random high-dimensional vectors are nearly orthogonal.\n(b) [6m] Compare KL Divergence vs 1-Wasserstein distance on two point masses $\\delta_0$ and $\\delta_\\theta$ ($\\theta > 0$), explaining why Wasserstein is preferred for generative models with disjoint supports.`,
        solution: `(a) $\\mathbb{E}[\\mathbf{u}\\cdot\\mathbf{v}] = 0$; $\\text{Var}(\\mathbf{u}\\cdot\\mathbf{v}) = \\sum_{i=1}^d \\frac{1}{d^2} = \\frac{1}{d} \\to 0$ as $d \\to \\infty$.\n(b) $D_{\\text{KL}}(\\delta_0 \\| \\delta_\\theta) = +\\infty$ for all $\\theta > 0$ (zero gradient!), whereas $W_1(\\delta_0, \\delta_\\theta) = \\theta$ varies smoothly with $\\theta$.`
      },
      {
        num: 6,
        marks: 12,
        topic: 'PCA & Low-Rank SVD Approximation',
        prompt: `(a) [6m] Given a centered data matrix $X \\in \\mathbb{R}^{n \\times d}$ with sample covariance $S = \\frac{1}{n}X^\\top X$, prove using Lagrange multipliers that the unit vector $\\mathbf{v} \\in \\mathbb{R}^d$ maximizing projected variance $\\mathbf{v}^\\top S \\mathbf{v}$ subject to $\\|\\mathbf{v}\\|_2 = 1$ is a top eigenvector of $S$.\n(b) [6m] State the Eckart–Young–Mirsky Theorem in the Frobenius norm, and compute the squared Frobenius error $\\|A - A_1\\|_F^2$ of the best rank-1 approximation $A_1$ to a matrix $A$ with singular values $\\sigma_1 = 5, \\sigma_2 = 3, \\sigma_3 = 1$.`,
        solution: `(a) Maximize $\\mathcal{L}(\\mathbf{v}, \\lambda) = \\mathbf{v}^\\top S \\mathbf{v} - \\lambda(\\mathbf{v}^\\top\\mathbf{v} - 1) \\implies \\nabla_{\\mathbf{v}}\\mathcal{L} = 2S\\mathbf{v} - 2\\lambda\\mathbf{v} = \\mathbf{0} \\implies S\\mathbf{v} = \\lambda\\mathbf{v}$. The objective equals $\\mathbf{v}^\\top S\\mathbf{v} = \\lambda$, maximized by the largest eigenvalue $\\lambda_{\\max}$.\n(b) The best rank-$k$ Frobenius approximation is $A_k = \\sum_{i=1}^k \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top$ with $\\|A - A_k\\|_F^2 = \\sum_{i>k}\\sigma_i^2$. Here $\\|A - A_1\\|_F^2 = 3^2 + 1^2 = 10$.`
      },
      {
        num: 7,
        marks: 12,
        topic: 'Convex Analysis & Subgradients',
        prompt: `(a) [6m] Prove that a $C^2$ function $f: \\mathbb{R}^d \\to \\mathbb{R}$ is convex iff its Hessian $\\nabla^2 f(\\mathbf{x}) \\succeq 0$ for all $\\mathbf{x} \\in \\mathbb{R}^d$ (assuming the 1D characterization along every line $g(t) = f(\\mathbf{x} + t\\mathbf{v})$).\n(b) [6m] Prove that for a differentiable convex function $f: \\mathbb{R}^d \\to \\mathbb{R}$, every stationary point $\\nabla f(\\mathbf{x}^*) = \\mathbf{0}$ is a global minimizer, and compute the subdifferential $\\partial |x|$ at $x = 0$.`,
        solution: `(a) $f$ is convex iff $g(t) = f(\\mathbf{x}+t\\mathbf{v})$ is convex for all $\\mathbf{x}, \\mathbf{v} \\in \\mathbb{R}^d$ iff $g''(t) = \\mathbf{v}^\\top \\nabla^2 f(\\mathbf{x}+t\\mathbf{v})\\mathbf{v} \\ge 0$ for all $\\mathbf{x}, \\mathbf{v}, t$ iff $\\nabla^2 f \\succeq 0$ everywhere.\n(b) By first-order convexity, $f(\\mathbf{y}) \\ge f(\\mathbf{x}^*) + \\nabla f(\\mathbf{x}^*)^\\top(\\mathbf{y}-\\mathbf{x}^*) = f(\\mathbf{x}^*)$ for all $\\mathbf{y}$. For $|x|$, $g \\in \\partial|0| \\iff |y| \\ge g y \\;\\forall y \\in \\mathbb{R} \\iff g \\in [-1, 1]$.`
      },
      {
        num: 8,
        marks: 12,
        topic: 'Softmax, Cross-Entropy & Matrix Calculus',
        prompt: `Let $\\mathbf{p} = \\text{softmax}(\\mathbf{z}) \\in \\mathbb{R}^K$ with $p_k = \\frac{e^{z_k}}{\\sum_{j=1}^K e^{z_j}}$, and let $\\mathcal{L}(\\mathbf{z}) = -\\sum_{k=1}^K y_k \\ln p_k$ for a one-hot label $\\mathbf{y}$ ($\\sum_{k=1}^K y_k = 1$).\n(a) [6m] Derive the gradient $\\nabla_{\\mathbf{z}} \\mathcal{L} = \\mathbf{p} - \\mathbf{y}$.\n(b) [6m] Derive the Hessian $\\nabla_{\\mathbf{z}}^2 \\mathcal{L} = \\text{diag}(\\mathbf{p}) - \\mathbf{p}\\mathbf{p}^\\top$ and prove that $\\mathcal{L}(\\mathbf{z})$ is convex in $\\mathbf{z}$.`,
        solution: `(a) $\\mathcal{L}(\\mathbf{z}) = -\\mathbf{y}^\\top\\mathbf{z} + \\ln\\!\\left(\\sum_j e^{z_j}\\right) \\implies \\frac{\\partial\\mathcal{L}}{\\partial z_k} = -y_k + \\frac{e^{z_k}}{\\sum_j e^{z_j}} = p_k - y_k$.\n(b) $\\frac{\\partial p_k}{\\partial z_m} = p_k(\\delta_{km} - p_m)$, so $H = \\text{diag}(\\mathbf{p}) - \\mathbf{p}\\mathbf{p}^\\top$. For any $\\mathbf{v} \\in \\mathbb{R}^K$, $\\mathbf{v}^\\top H\\mathbf{v} = \\sum_k p_k v_k^2 - (\\sum_k p_k v_k)^2 = \\text{Var}_{K\\sim\\mathbf{p}}(v_K) \\ge 0$, proving convexity.`
      },
      {
        num: 9,
        marks: 12,
        topic: 'Generalization Bounds & PAC Sample Complexity',
        prompt: `Let $\\mathcal{H}$ be a finite hypothesis class ($|\\mathcal{H}| = M$) with loss $\\ell(h(x), y) \\in [0, 1]$, population risk $R(h)$, and empirical risk $\\hat{R}_n(h)$ on $n$ i.i.d. samples.\n(a) [6m] Using Hoeffding’s inequality and the union bound, prove that with probability at least $1 - \\delta$, $\\sup_{h \\in \\mathcal{H}} |\\hat{R}_n(h) - R(h)| \\le \\sqrt{\\frac{\\ln(2M/\\delta)}{2n}}$.\n(b) [6m] Deduce a sufficient sample size $n$ so that the Empirical Risk Minimizer $\\hat{h}_n$ satisfies $R(\\hat{h}_n) \\le \\min_{h \\in \\mathcal{H}} R(h) + \\epsilon$ with probability at least $1 - \\delta$.`,
        solution: `(a) By Hoeffding, $P(|\\hat{R}_n(h) - R(h)| > t) \\le 2e^{-2nt^2}$ for each $h \\in \\mathcal{H}$. Union bound over $M$ hypotheses gives $P(\\sup_h |\\hat{R}_n(h) - R(h)| > t) \\le 2Me^{-2nt^2}$. Setting $2Me^{-2nt^2} = \\delta$ gives $t = \\sqrt{\\frac{\\ln(2M/\\delta)}{2n}}$.\n(b) Let $h^* = \\arg\\min_{h\\in\\mathcal{H}} R(h)$. Then $R(\\hat{h}_n) - R(h^*) \\le [R(\\hat{h}_n) - \\hat{R}_n(\\hat{h}_n)] + [\\hat{R}_n(h^*) - R(h^*)] \\le 2t$. Requiring $2t \\le \\epsilon$ yields $n \\ge \\frac{2}{\\epsilon^2}\\ln\\!\\left(\\frac{2M}{\\delta}\\right)$.`
      }
    ]
  }
};
