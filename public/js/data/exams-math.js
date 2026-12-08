// 12 Comprehensive 100-Mark Final Exams for NUS Math & Stats Modules (5 × 20 Marks = 100 Marks each)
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
        marks: 20,
        topic: 'Logic & Quantifiers',
        prompt: `(a) [6m] Use a truth table or logical equivalences to determine whether $(P \\implies Q) \\land (Q \\implies R) \\implies (P \\implies R)$ is a tautology.\n(b) [7m] Write the formal negation of $\\forall \\epsilon > 0,\\; \\exists \\delta > 0,\\; \\forall x \\in \\mathbb{R},\\; (|x - a| < \\delta \\implies |f(x) - L| < \\epsilon)$ without leaving $\\neg$ in front of any quantifier or implication.\n(c) [7m] Prove by contrapositive: for any integer $n$, if $n^2 - 6n + 5$ is even, then $n$ is odd.`,
        solution: `(a) Rewrite $(P\\to Q)\\land(Q\\to R) \\equiv (\\neg P\\lor Q)\\land(\\neg Q\\lor R)$; whenever $P$ is true and $R$ is false, both $Q=T$ and $Q=F$ falsify the premise, so the implication is always True (tautology).\n(b) $\\exists \\epsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x \\in \\mathbb{R},\\; (|x - a| < \\delta \\land |f(x) - L| \\ge \\epsilon)$.\n(c) Contrapositive: assume $n = 2k$ is even. Then $n^2 - 6n + 5 = 4k^2 - 12k + 5 = 2(2k^2 - 6k + 2) + 1$, which is odd.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Proof by Contradiction & Induction',
        prompt: `(a) [8m] Prove by contradiction that $\\log_2 3$ is irrational.\n(b) [12m] Prove by strong induction that every integer $n \\ge 12$ can be written as $n = 4a + 5b$ for some non-negative integers $a, b \\in \\mathbb{Z}_{\\ge 0}$.`,
        solution: `(a) Suppose $\\log_2 3 = p/q$ ($p, q \\in \\mathbb{Z}^+$). Then $2^p = 3^q$. LHS is even ($p \\ge 1$) while RHS is odd — contradiction.\n(b) Base cases: $12=4(3)+5(0)$, $13=4(2)+5(1)$, $14=4(1)+5(2)$, $15=4(0)+5(3)$. For $k \\ge 16$, $k - 4 \\ge 12$ has $k - 4 = 4a + 5b$ by strong IH, so $k = 4(a+1) + 5b$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Set Theory & Indexed Families',
        prompt: `(a) [10m] Prove by double inclusion that for any sets $A, B, C$: $A \\setminus (B \\cap C) = (A \\setminus B) \\cup (A \\setminus C)$.\n(b) [10m] For each $n \\in \\mathbb{Z}^+$, let $I_n = \\left[-\\frac{1}{n}, 1 + \\frac{1}{n}\\right)$. Find $\\bigcap_{n=1}^\\infty I_n$ and $\\bigcup_{n=1}^\\infty I_n$, proving your intersection answer rigorously.`,
        solution: `(a) $x \\in A \\setminus (B \\cap C) \\iff x \\in A \\land \\neg(x \\in B \\land x \\in C) \\iff (x \\in A \\land x \\notin B) \\lor (x \\in A \\land x \\notin C) \\iff x \\in (A\\setminus B) \\cup (A\\setminus C)$.\n(b) $\\bigcup_{n=1}^\\infty I_n = [-1, 2)$; $\\bigcap_{n=1}^\\infty I_n = [0, 1]$ (if $x < 0$ choose $n > -1/x$; if $x > 1$ choose $n > 1/(x-1)$).`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Functions & Cardinality',
        prompt: `(a) [10m] Let $f: A \\to B$ and $g: B \\to C$. Prove that if $g \\circ f$ is surjective, then $g$ is surjective. Give a counterexample showing $f$ need not be surjective.\n(b) [10m] Prove that the open interval $(0, 1)$ is uncountable using Cantor’s diagonalization argument, and construct an explicit bijection between $(0, 1)$ and $\\mathbb{R}$.`,
        solution: `(a) For any $c \\in C$, surjectivity of $g\\circ f$ gives $a \\in A$ with $g(f(a))=c$, so $b=f(a)\\in B$ satisfies $g(b)=c$. Counterexample: $A=\\{1\\}, B=\\{1,2\\}, C=\\{1\\}$.\n(b) Diagonalize decimal expansions avoiding trailing 9s; bijection $h(x) = \\tan\\!\\left(\\pi(x - \\frac{1}{2})\\right)$ maps $(0,1) \\to \\mathbb{R}$ bijectively.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Equivalence Relations & Modular Arithmetic',
        prompt: `(a) [10m] Define $\\sim$ on $\\mathbb{R}^2$ by $(x_1, y_1) \\sim (x_2, y_2) \\iff x_1^2 + y_1^2 = x_2^2 + y_2^2$. Prove $\\sim$ is an equivalence relation and describe its equivalence classes geometrically.\n(b) [10m] Use the Euclidean Algorithm to compute $\\gcd(119, 35)$, express it as $119x + 35y$, and solve $17z \\equiv 3 \\pmod{29}$.`,
        solution: `(a) Reflexive/symmetric/transitive follow directly from equality in $\\mathbb{R}$; classes are concentric circles centered at $(0,0)$ (plus the origin).\n(b) $119 = 3(35) + 14, 35 = 2(14) + 7, 14 = 2(7) \\implies \\gcd = 7 = 35 - 2(119 - 3\\cdot 35) = -2(119) + 7(35)$. Inverse of $17 \\pmod{29}$ is $12$ ($17\\cdot 12 = 204 \\equiv 1$), so $z \\equiv 36 \\equiv 7 \\pmod{29}$.`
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
        marks: 20,
        topic: 'Linear Systems & RREF',
        prompt: `Consider the system $x + y + kz = 1$, $x + ky + z = 1$, $kx + y + z = 1$.\n(a) [12m] Row-reduce the augmented matrix and find all values of $k \\in \\mathbb{R}$ for which the system has (i) a unique solution, (ii) infinitely many solutions, (iii) no solution.\n(b) [8m] Write the general solution explicitly in vector form when $k = 1$.`,
        solution: `(a) Determinant is $(k-1)^2(k+2)$. Unique solution for $k \\neq 1, -2$; infinitely many solutions for $k = 1$ (all three equations identical); no solution for $k = -2$ (summing equations gives $0 = 3$).\n(b) At $k = 1$: $x = 1 - s - t$, so $\\mathbf{x} = (1,0,0)^\\top + s(-1,1,0)^\\top + t(-1,0,1)^\\top$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Subspaces, Basis & Rank-Nullity',
        prompt: `Let $A = \\begin{pmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 8 \\\\ 1 & 2 & 2 & 5 \\end{pmatrix}$.\n(a) [12m] Find bases for $\\text{Col}(A)$, $\\text{Row}(A)$, and $\\text{Null}(A)$.\n(b) [8m] Verify the Rank-Nullity Theorem and prove that $\\text{Row}(A)$ is orthogonal to $\\text{Null}(A)$ for every $m \\times n$ matrix $A$.`,
        solution: `(a) $\\text{RREF}(A) = \\begin{pmatrix}1&2&0&1\\\\0&0&1&2\\\\0&0&0&0\\end{pmatrix}$. $\\text{Col}(A)$ basis: cols 1 & 3 of original $A$; $\\text{Row}(A)$ basis: nonzero rows of RREF; $\\text{Null}(A)$ basis: $(-2,1,0,0)^\\top, (-1,0,-2,1)^\\top$.\n(b) $\\text{rank}(2) + \\text{nullity}(2) = 4$. If $\\mathbf{x}\\in\\text{Null}(A)$, every row $\\mathbf{r}_i$ satisfies $\\mathbf{r}_i\\cdot\\mathbf{x}=0$, hence every linear combination of rows is orthogonal to $\\mathbf{x}$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Determinants & Invertibility',
        prompt: `(a) [10m] Prove that if $A$ is skew-symmetric ($A^\\top = -A$) of odd size $n$, then $\\det(A) = 0$.\n(b) [10m] Prove that $\\text{Null}(A^\\top A) = \\text{Null}(A)$ for any real $m \\times n$ matrix $A$, and deduce $\\text{rank}(A^\\top A) = \\text{rank}(A)$.`,
        solution: `(a) $\\det(A) = \\det(A^\\top) = \\det(-A) = (-1)^n\\det(A) = -\\det(A) \\implies 2\\det(A)=0 \\implies \\det(A)=0$.\n(b) $A^\\top A\\mathbf{x}=\\mathbf{0} \\implies \\|A\\mathbf{x}\\|^2 = \\mathbf{x}^\\top A^\\top A\\mathbf{x}=0 \\implies A\\mathbf{x}=\\mathbf{0}$; Rank-Nullity gives $\\text{rank}(A^\\top A) = n - \\text{nullity}(A^\\top A) = n - \\text{nullity}(A) = \\text{rank}(A)$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Eigenvalues & Diagonalization',
        prompt: `Let $A = \\begin{pmatrix} 4 & 0 & 1 \\\\ -2 & 1 & 0 \\\\ -2 & 0 & 1 \\end{pmatrix}$.\n(a) [12m] Find all eigenvalues and a basis for each eigenspace of $A$.\n(b) [8m] Determine whether $A$ is diagonalizable; if so, write $P$ and $D$ with $A = PDP^{-1}$ and compute $A^5\\mathbf{v}$ for an eigenvector $\\mathbf{v}$ of the largest eigenvalue.`,
        solution: `(a) $\\det(A - \\lambda I) = (1 - \\lambda)[(4-\\lambda)(1-\\lambda)+2] = (1-\\lambda)(\\lambda-2)(\\lambda-3) = 0 \\implies \\lambda = 1, 2, 3$ (distinct $\\implies$ diagonalizable).\n(b) Eigenvectors: $\\lambda=1: (0,1,0)^\\top$; $\\lambda=2: (1,-2,-2)^\\top$; $\\lambda=3: (1,-1,-1)^\\top$. $A^5(1,-1,-1)^\\top = 3^5(1,-1,-1)^\\top = 243(1,-1,-1)^\\top$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Gram-Schmidt & Least Squares',
        prompt: `(a) [10m] Apply Gram-Schmidt to $\\mathbf{v}_1 = (1, 1, 1, 1)^\\top$ and $\\mathbf{v}_2 = (0, 1, 1, 2)^\\top$ to find an orthonormal basis for $W = \\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$.\n(b) [10m] Find the least-squares solution $\\hat{\\mathbf{x}}$ to $A\\mathbf{x} = \\mathbf{b}$ where $A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\mathbf{b} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 5 \\end{pmatrix}$ via the Normal Equations.`,
        solution: `(a) $\\mathbf{q}_1 = \\frac{1}{2}(1,1,1,1)^\\top$; $\\mathbf{u}_2 = (0,1,1,2)^\\top - (1,1,1,1)^\\top = (-1,0,0,1)^\\top \\implies \\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(-1,0,0,1)^\\top$.\n(b) $A^\\top A = \\begin{pmatrix}3&3\\\\3&5\\end{pmatrix}, A^\\top\\mathbf{b} = \\begin{pmatrix}8\\\\12\\end{pmatrix} \\implies \\hat{\\mathbf{x}} = \\frac{1}{6}\\begin{pmatrix}5&-3\\\\-3&3\\end{pmatrix}\\begin{pmatrix}8\\\\12\\end{pmatrix} = \\begin{pmatrix}2/3\\\\2\\end{pmatrix}$.`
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
        marks: 20,
        topic: 'Limits, Continuity & IVT',
        prompt: `(a) [8m] Prove directly from the $\\epsilon$-$\\delta$ definition that $\\lim_{x \\to 2} (3x - 5) = 1$.\n(b) [6m] Evaluate $\\lim_{x \\to 0} \\frac{e^x - 1 - x - \\frac{1}{2}x^2}{x^3}$.\n(c) [6m] Prove that $x^5 + 2x - 1 = 0$ has **exactly one** real root.`,
        solution: `(a) Given $\\epsilon > 0$, choose $\\delta = \\epsilon/3$; then $|(3x-5)-1| = 3|x-2| < \\epsilon$.\n(b) By Taylor or L’Hôpital 3 times: limit $= 1/6$.\n(c) $f(0)=-1 < 0 < 2 = f(1) \\implies$ at least one root by IVT; $f'(x) = 5x^4 + 2 > 0$ everywhere $\\implies$ strictly increasing, so at most one root.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Mean Value Theorem & Optimization',
        prompt: `(a) [10m] Use the Mean Value Theorem to prove $|\\sin a - \\sin b| \\le |a - b|$ for all $a, b \\in \\mathbb{R}$.\n(b) [10m] Find the global maximum and minimum of $f(x) = x e^{-x^2/2}$ on $[-2, 2]$.`,
        solution: `(a) If $a=b$ trivial; else MVT gives $c$ between $a,b$ with $|\\sin a - \\sin b| = |\\cos c|\\,|a-b| \\le |a-b|$.\n(b) $f'(x) = (1 - x^2)e^{-x^2/2} = 0 \\implies x = \\pm 1$. Compare $f(\\pm 1) = \\pm e^{-1/2} \\approx \\pm 0.6065$ vs $f(\\pm 2) = \\pm 2e^{-2} \\approx \\pm 0.2707$: global max at $x=1$, min at $x=-1$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Taylor’s Theorem & Error Bounds',
        prompt: `(a) [10m] Derive the degree-3 Maclaurin polynomial for $f(x) = \\sqrt{1 + x}$ with Lagrange remainder $R_3(x)$.\n(b) [10m] Use it to approximate $\\sqrt{1.2}$ and prove an explicit upper bound on the approximation error.`,
        solution: `(a) $P_3(x) = 1 + \\frac{1}{2}x - \\frac{1}{8}x^2 + \\frac{1}{16}x^3$, $R_3(x) = \\frac{f^{(4)}(c)}{24}x^4 = -\\frac{5}{128}(1+c)^{-7/2}x^4$ for $c \\in (0, x)$.\n(b) $P_3(0.2) = 1 + 0.1 - 0.005 + 0.0005 = 1.0955$; $|R_3(0.2)| \\le \\frac{5}{128}(0.2)^4 = 6.25 \\times 10^{-5}$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'FTC & Integration Techniques',
        prompt: `(a) [8m] Compute $\\frac{d}{dx}\\int_{x^2}^{\\sin x} e^{-t^2}\\,dt$.\n(b) [12m] Evaluate $\\int x^2 \\ln x\\,dx$ and $\\int \\frac{2x + 3}{(x - 1)(x + 2)}\\,dx$.`,
        solution: `(a) $e^{-\\sin^2 x}\\cos x - 2x e^{-x^4}$.\n(b) By parts: $\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$. Partial fractions: $\\frac{5/3}{x-1} + \\frac{1/3}{x+2} \\implies \\frac{5}{3}\\ln|x-1| + \\frac{1}{3}\\ln|x+2| + C$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Improper Integrals & First-Order ODEs',
        prompt: `(a) [10m] Test convergence of $\\int_1^\\infty \\frac{\\ln x}{x^2}\\,dx$ (compute its exact value if convergent) and $\\int_0^1 \\frac{1}{\\sqrt{x(1-x)}}\\,dx$.\n(b) [10m] Solve the initial-value ODE $y' + (\\tan x)y = \\cos^2 x$, $y(0) = 2$ on $(-\\pi/2, \\pi/2)$.`,
        solution: `(a) Integration by parts gives $[-\\frac{\\ln x}{x} - \\frac{1}{x}]_1^\\infty = 1$ (converges). Second integral: sub $x = \\sin^2\\theta \\implies \\int_0^{\\pi/2} 2\\,d\\theta = \\pi$ (converges).\n(b) Integrating factor $\\mu(x) = e^{\\int\\tan x dx} = \\sec x$; $(\\sec x \\cdot y)' = \\cos x \\implies y\\sec x = \\sin x + C \\implies y(x) = \\sin x\\cos x + 2\\cos x$.`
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
        marks: 20,
        topic: 'Abstract Vector Spaces & Linear Maps',
        prompt: `Let $T: \\mathcal{P}_3(\\mathbb{R}) \\to \\mathcal{P}_3(\\mathbb{R})$ be $T(p)(x) = p'(x) + p(0)$.\n(a) [10m] Write the matrix $[T]_{\\mathcal{B}}$ with respect to standard basis $\\mathcal{B} = \\{1, x, x^2, x^3\\}$.\n(b) [10m] Find bases for $\\ker(T)$ and $\\text{im}(T)$ and verify Rank-Nullity.`,
        solution: `(a) $T(1)=1, T(x)=1, T(x^2)=2x, T(x^3)=3x^2$, so $[T]_{\\mathcal{B}}$ has columns $(1,0,0,0)^\\top, (1,0,0,0)^\\top, (0,2,0,0)^\\top, (0,0,3,0)^\\top$.\n(b) $\\ker(T) = \\text{Span}\\{1 - x\\}$ (dim 1); $\\text{im}(T) = \\mathcal{P}_2(\\mathbb{R})$ (dim 3); $1 + 3 = 4$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Minimal Polynomial & Cayley-Hamilton',
        prompt: `(a) [10m] Let $A = \\begin{pmatrix} 3 & 1 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$. Find the characteristic polynomial $p_A(x)$ and minimal polynomial $m_A(x)$.\n(b) [10m] Prove that a linear operator $T$ on a finite-dimensional space is invertible iff the constant term of its minimal polynomial $m_T(x)$ is nonzero.`,
        solution: `(a) $p_A(x) = (x - 3)^3$; $(A - 3I) \\neq 0$ while $(A - 3I)^2 = 0$, so $m_A(x) = (x - 3)^2$.\n(b) $T$ invertible $\\iff 0$ is not an eigenvalue $\\iff 0$ is not a root of $m_T(x)$ (since $m_T, p_T$ share the exact same roots) $\\iff m_T(0) \\neq 0$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Jordan Canonical Form',
        prompt: `A $4 \\times 4$ matrix $A$ over $\\mathbb{C}$ has characteristic polynomial $(x - 2)^4$ and $\\text{rank}(A - 2I) = 2$, $\\text{rank}((A - 2I)^2) = 0$.\n(a) [10m] Determine the exact Jordan Canonical Form $J$ of $A$ (justifying block sizes from nullities).\n(b) [10m] Compute $J^n$ in closed form for any integer $n \\ge 1$.`,
        solution: `(a) $\\dim\\ker(A-2I) = 4 - 2 = 2$ (2 Jordan blocks); $(A-2I)^2 = 0$ means max block size is $2$. Partitioning 4 into 2 blocks of size $\\le 2$ uniquely gives two $2\\times 2$ blocks $J_2(2) \\oplus J_2(2)$.\n(b) Each $J_2(2)^n = \\begin{pmatrix}2^n & n 2^{n-1} \\\\ 0 & 2^n\\end{pmatrix}$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Inner Products & Spectral Theorem',
        prompt: `(a) [10m] Prove that if $T$ is a normal operator ($TT^* = T^*T$) on a complex inner product space, then $\\|Tv\\| = \\|T^*v\\|$ for all $v$, and eigenvectors for distinct eigenvalues are orthogonal.\n(b) [10m] On $\\mathcal{P}_2(\\mathbb{R})$ with $\\langle f, g \\rangle = \\int_{-1}^1 f(x)g(x)\\,dx$, apply Gram-Schmidt to $\\{1, x, x^2\\}$ to find the first three orthogonal Legendre polynomials.`,
        solution: `(a) $\\|Tv\\|^2 = \\langle Tv, Tv\\rangle = \\langle v, T^*Tv\\rangle = \\langle v, TT^*v\\rangle = \\|T^*v\\|^2$. Replacing $T$ by $T - \\lambda I$ shows $T^*v = \\bar{\\lambda}v$, giving orthogonality.\n(b) $p_0 = 1$, $p_1 = x$, $p_2 = x^2 - \\frac{1}{3}$ (since $\\int_{-1}^1 x^2 dx = 2/3, \\int_{-1}^1 1 dx = 2$).`
      },
      {
        num: 5,
        marks: 20,
        topic: 'SVD & Positive Definite Quadratic Forms',
        prompt: `(a) [10m] Compute the full Singular Value Decomposition $A = U\\Sigma V^\\top$ of $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\\\ 0 & 0 \\end{pmatrix}$ and find its best rank-1 approximation.\n(b) [10m] Prove that a real symmetric matrix $A$ is positive definite iff all its eigenvalues are strictly positive.`,
        solution: `(a) Singular values $\\sigma_1 = 3, \\sigma_2 = 2$; $V = I_2$, $U = \\text{diag}(1, -1, 1)$, $\\Sigma = \\begin{pmatrix}3&0\\\\0&2\\\\0&0\\end{pmatrix}$. Best rank-1 approx: $\\text{diag}(3, 0)$ (3×2).\n(b) By Spectral Theorem $A = Q\\Lambda Q^\\top$; setting $\\mathbf{y} = Q^\\top\\mathbf{x}$ gives $\\mathbf{x}^\\top A\\mathbf{x} = \\sum \\lambda_i y_i^2 > 0 \\;\\forall \\mathbf{y}\\neq \\mathbf{0} \\iff \\lambda_i > 0 \\;\\forall i$.`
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
        marks: 20,
        topic: 'Multivariable Limits & Differentiability',
        prompt: `(a) [10m] Show that $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$ does NOT exist, even though the limit along every straight line $y = mx$ is $0$.\n(b) [10m] Prove using polar coordinates that $\\lim_{(x,y)\\to(0,0)} \\frac{x^3 + y^3}{x^2 + y^2} = 0$.`,
        solution: `(a) Along $y = mx$: $\\frac{m x^3}{x^4 + m^2 x^2} = \\frac{mx}{x^2+m^2} \\to 0$. Along parabola $y = x^2$: $\\frac{x^4}{2x^4} = \\frac{1}{2} \\neq 0$, so limit DNE.\n(b) $|\\frac{r^3(\\cos^3\\theta + \\sin^3\\theta)}{r^2}| \\le 2r \\to 0$ as $r \\to 0$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Chain Rule & Implicit Differentiation',
        prompt: `(a) [10m] Let $z = f(u, v)$ be $C^2$ with $u = x^2 - y^2, v = 2xy$. Show that $z_{xx} + z_{yy} = 4(x^2 + y^2)(f_{uu} + f_{vv})$.\n(b) [10m] Given $x^3 + y^3 + z^3 + 6xyz = 1$, find $\\frac{\\partial z}{\\partial x}$ and the tangent plane at $(1, 0, 0)$ (if defined; otherwise check $F_z$).`,
        solution: `(a) Apply Chain Rule twice using $u_x = 2x = v_y$, $u_y = -2y = -v_x$ (Cauchy-Riemann!) and $u_{xx}+u_{yy} = v_{xx}+v_{yy} = 0$; cross terms cancel cleanly.\n(b) $F_x = 3x^2 + 6yz, F_z = 3z^2 + 6xy \\implies \\frac{\\partial z}{\\partial x} = -\\frac{x^2 + 2yz}{z^2 + 2xy}$. At $(1, 0, 0)$, $F_z = 0$ so $z$ is NOT implicitly a smooth function of $(x, y)$ there (vertical tangent plane $x = 1$).`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Hessian & Unconstrained Extrema',
        prompt: `Let $f(x, y) = (x^2 + 2y^2)e^{-(x^2 + y^2)}$.\n(a) [12m] Find all critical points of $f$.\n(b) [8m] Classify each critical point using the second-derivative (Hessian) test.`,
        solution: `(a) $f_x = 2x(1 - x^2 - 2y^2)e^{-(x^2+y^2)} = 0$, $f_y = 2y(2 - x^2 - 2y^2)e^{-(x^2+y^2)} = 0$. Critical points: $(0,0)$, $(\\pm 1, 0)$, $(0, \\pm 1)$.\n(b) $(0,0)$: local min ($f=0$); $(0, \\pm 1)$: global max ($f = 2/e$); $(\\pm 1, 0)$: saddle points ($f = 1/e$).`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Lagrange Multipliers on Compact Regions',
        prompt: `Find the absolute maximum and minimum of $f(x, y) = x^2 - xy + y^2$ on the closed disk $x^2 + y^2 \\le 4$, checking both interior critical points and the boundary circle $x^2 + y^2 = 4$ via Lagrange multipliers.`,
        solution: `Interior: $f_x = 2x - y = 0, f_y = -x + 2y = 0 \\implies (0, 0)$ with $f(0,0) = 0$ (global min). Boundary: $2x - y = 2\\lambda x, -x + 2y = 2\\lambda y \\implies x = \\pm y$. At $x = y = \\pm\\sqrt{2}$, $f = 2$; at $x = -y = \\pm\\sqrt{2}$, $f = 6$ (global max).`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Multiple Integrals & Change of Variables',
        prompt: `(a) [10m] Reverse the order of integration and evaluate $\\int_0^1 \\int_y^1 e^{x^2}\\,dx\\,dy$.\n(b) [10m] Evaluate $\\iint_R (x + y)^2 e^{x - y}\\,dx\\,dy$ where $R$ is the square with vertices $(1,0), (0,1), (-1,0), (0,-1)$ using $u = x + y, v = x - y$.`,
        solution: `(a) $\\int_0^1 \\int_0^x e^{x^2}dy\\,dx = \\int_0^1 x e^{x^2}dx = \\frac{e - 1}{2}$.\n(b) $|\\det \\frac{\\partial(x,y)}{\\partial(u,v)}| = \\frac{1}{2}$, region is $u, v \\in [-1, 1]$: $\\frac{1}{2}\\int_{-1}^1 u^2 du \\int_{-1}^1 e^v dv = \\frac{1}{3}(e - e^{-1})$.`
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
        marks: 20,
        topic: 'Supremum & Completeness',
        prompt: `(a) [10m] Let $A, B \\subseteq \\mathbb{R}$ be nonempty bounded sets and $A + B = \\{a + b : a \\in A, b \\in B\\}$. Prove rigorously that $\\sup(A + B) = \\sup A + \\sup B$.\n(b) [10m] Using the Archimedean property, prove that between any two distinct real numbers $x < y$ there exists a rational number $q \\in \\mathbb{Q}$.`,
        solution: `(a) $a+b \\le \\sup A + \\sup B \\implies \\sup(A+B) \\le \\sup A + \\sup B$. Conversely, for any $\\epsilon > 0$, pick $a > \\sup A - \\epsilon/2$ and $b > \\sup B - \\epsilon/2$ so $\\sup(A+B) \\ge a+b > \\sup A + \\sup B - \\epsilon$.\n(b) Pick $n \\in \\mathbb{N}$ with $n(y - x) > 1$; let $m = \\lfloor nx \\rfloor + 1$, then $nx < m \\le nx + 1 < ny \\implies x < m/n < y$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Sequences, Cauchy & Bolzano-Weierstrass',
        prompt: `(a) [10m] Prove that every convergent sequence in $\\mathbb{R}$ is Cauchy.\n(b) [10m] Let $x_1 = 2$ and $x_{n+1} = 2 + \\frac{1}{x_n}$. Prove that $(x_n)$ is a Cauchy sequence by showing $|x_{n+1} - x_n| \\le \\frac{1}{4}|x_n - x_{n-1}|$, and find its limit.`,
        solution: `(a) Triangle inequality: $|x_m - x_n| \\le |x_m - L| + |x_n - L| < \\epsilon/2 + \\epsilon/2 = \\epsilon$.\n(b) Clearly $x_n \\ge 2$, so $|x_{n+1}-x_n| = \\frac{|x_n - x_{n-1}|}{x_n x_{n-1}} \\le \\frac{1}{4}|x_n - x_{n-1}|$ (contractive $\\implies$ Cauchy). Limit $L = 2 + 1/L \\implies L = 1 + \\sqrt{2}$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Infinite Series',
        prompt: `Determine whether each series converges absolutely, converges conditionally, or diverges, justifying every step:\n(a) [6m] $\\sum_{n=2}^\\infty \\frac{1}{n (\\ln n)^2}$\n(b) [7m] $\\sum_{n=1}^\\infty (-1)^n \\frac{n}{n^2 + 1}$\n(c) [7m] $\\sum_{n=1}^\\infty \\frac{n!}{n^n}$.`,
        solution: `(a) Integral test $\\int_2^\\infty \\frac{dx}{x(\\ln x)^2} = \\frac{1}{\\ln 2} < \\infty \\implies$ converges absolutely.\n(b) Alternating series test $\\implies$ converges; $\\frac{n}{n^2+1} \\sim \\frac{1}{n}$ diverges $\\implies$ conditionally convergent.\n(c) Ratio test: $\\frac{a_{n+1}}{a_n} = \\left(\\frac{n}{n+1}\\right)^n \\to e^{-1} < 1 \\implies$ converges absolutely.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Uniform Continuity',
        prompt: `(a) [10m] Prove that if $f: (a, b) \\to \\mathbb{R}$ is uniformly continuous and $(x_n)$ is a Cauchy sequence in $(a, b)$, then $(f(x_n))$ is Cauchy.\n(b) [10m] Use part (a) to prove that $f(x) = \\sin(1/x)$ is NOT uniformly continuous on $(0, 1)$.`,
        solution: `(a) Given $\\epsilon > 0$, uniform continuity gives $\\delta > 0$; Cauchy gives $N$ with $|x_m - x_n| < \\delta$ for $m,n \\ge N$, hence $|f(x_m) - f(x_n)| < \\epsilon$.\n(b) Take $x_n = \\frac{1}{n\\pi + \\pi/2} \\to 0$ (Cauchy in $(0,1)$), yet $f(x_n) = (-1)^n$ is not Cauchy.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Uniform Convergence & Weierstrass M-Test',
        prompt: `(a) [10m] Prove using the Weierstrass $M$-test that $F(x) = \\sum_{n=1}^\\infty \\frac{\\cos(nx)}{n^2}$ converges uniformly on $\\mathbb{R}$ and is continuous everywhere.\n(b) [10m] For $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ on $[0, 1]$, find the pointwise limit $f(x)$, test uniform convergence on $[0, 1]$, and evaluate $\\lim_{n\\to\\infty}\\int_0^1 f_n(x)\\,dx$.`,
        solution: `(a) $|\\frac{\\cos(nx)}{n^2}| \\le \\frac{1}{n^2}$ and $\\sum n^{-2} < \\infty \\implies$ uniform convergence; each term is continuous so $F$ is continuous.\n(b) $f(x) = 0$ everywhere, but $f_n(1/n) = 1/2 \\not\\to 0$ (NOT uniform on $[0,1]$). Directly $\\int_0^1 f_n(x)dx = \\frac{\\ln(1+n^2)}{2n} \\to 0$.`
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
        marks: 20,
        topic: 'Combinatorics, Inclusion-Exclusion & Bayes',
        prompt: `(a) [10m] $n$ letters are placed randomly into $n$ addressed envelopes. Using Inclusion-Exclusion, derive the probability that at least one letter goes into its correct envelope, and find its limit as $n \\to \\infty$.\n(b) [10m] Urn A has 3 red, 2 blue balls; Urn B has 1 red, 4 blue balls. Pick an urn uniformly at random and draw 2 balls without replacement. Given both are red, find the probability Urn A was chosen.`,
        solution: `(a) $P(\\bigcup A_i) = \\sum_{k=1}^n (-1)^{k-1}\\binom{n}{k}\\frac{(n-k)!}{n!} = \\sum_{k=1}^n \\frac{(-1)^{k-1}}{k!} \\to 1 - e^{-1}$.\n(b) $P(RR\\mid A) = \\frac{3}{5}\\frac{2}{4} = 0.3$, $P(RR\\mid B) = 0$, so $P(A \\mid RR) = 1$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Transformations & Continuous Distributions',
        prompt: `(a) [10m] Let $X \\sim \\text{Uniform}(0, 1)$. Find the PDF of $Y = -\\frac{1}{\\lambda}\\ln(1 - X)$ ($\\lambda > 0$) and identify its distribution.\n(b) [10m] Prove the memoryless property of $T \\sim \\text{Exp}(\\lambda)$: $P(T > s + t \\mid T > s) = P(T > t)$ for all $s, t > 0$.`,
        solution: `(a) $F_Y(y) = P(X \\le 1 - e^{-\\lambda y}) = 1 - e^{-\\lambda y}$ ($y > 0$) $\\implies f_Y(y) = \\lambda e^{-\\lambda y}$, i.e. $\\text{Exp}(\\lambda)$.\n(b) $\\frac{P(T > s+t)}{P(T > s)} = \\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(T > t)$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Joint & Conditional Distributions',
        prompt: `Let $(X, Y)$ have joint PDF $f(x, y) = 2 e^{-(x + y)}$ for $0 < x < y < \\infty$.\n(a) [8m] Find the marginal PDFs $f_X(x)$ and $f_Y(y)$.\n(b) [6m] Find the conditional PDF $f_{Y|X}(y \\mid x)$ and $\\mathbb{E}[Y \\mid X = x]$.\n(c) [6m] Are $X$ and $Y$ independent? Justify.`,
        solution: `(a) $f_X(x) = \\int_x^\\infty 2e^{-x-y}dy = 2e^{-2x}$ ($x>0$, $\\text{Exp}(2)$); $f_Y(y) = \\int_0^y 2e^{-x-y}dx = 2e^{-y}(1 - e^{-y})$ ($y>0$).\n(b) $f_{Y|X}(y|x) = e^{-(y-x)}$ for $y > x$ (shifted $\\text{Exp}(1)$), so $\\mathbb{E}[Y\\mid X=x] = x + 1$.\n(c) Not independent since support $x < y$ is not a product rectangle.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'MGFs & Conditional Expectation',
        prompt: `(a) [10m] Using MGFs, prove that if $X \\sim \\text{Gamma}(\\alpha_1, \\lambda)$ and $Y \\sim \\text{Gamma}(\\alpha_2, \\lambda)$ are independent, then $X + Y \\sim \\text{Gamma}(\\alpha_1 + \\alpha_2, \\lambda)$.\n(b) [10m] Let $N \\sim \\text{Binomial}(n, p)$ and given $N = k$, $X \\sim \\text{Poisson}(k\\lambda)$. Compute $\\mathbb{E}[X]$ and $\\text{Var}(X)$.`,
        solution: `(a) $M_{X+Y}(t) = M_X(t)M_Y(t) = (1 - t/\\lambda)^{-\\alpha_1}(1 - t/\\lambda)^{-\\alpha_2} = (1 - t/\\lambda)^{-(\\alpha_1+\\alpha_2)}$.\n(b) $\\mathbb{E}[X] = \\mathbb{E}[N\\lambda] = np\\lambda$; $\\text{Var}(X) = \\mathbb{E}[N\\lambda] + \\text{Var}(N\\lambda) = np\\lambda + \\lambda^2 np(1-p)$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Inequalities, LLN & CLT',
        prompt: `(a) [10m] Prove Chebyshev’s Inequality from Markov’s Inequality, and use it to prove the Weak Law of Large Numbers for i.i.d. RVs with finite variance $\\sigma^2$.\n(b) [10m] A fair coin is tossed $400$ times. Use the Central Limit Theorem (with continuity correction) to approximate $P(S_{400} \\ge 215)$.`,
        solution: `(a) Apply Markov to $Y = (X-\\mu)^2$ at $a = k^2\\sigma^2$; then $P(|\\bar{X}_n - \\mu| \\ge \\epsilon) \\le \\frac{\\sigma^2}{n\\epsilon^2} \\to 0$.\n(b) $\\mu = 200, \\sigma = 10$; $P(S_{400} \\ge 214.5) \\approx 1 - \\Phi(1.45) \\approx 0.0735$.`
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
        marks: 20,
        topic: 'Method of Moments vs MLE',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} f(x; \\theta) = \\theta x^{\\theta - 1}$ for $0 < x < 1$ ($\\theta > 0$).\n(a) [8m] Find the Method of Moments estimator $\\tilde{\\theta}_{\\text{MOM}}$.\n(b) [12m] Derive the Maximum Likelihood Estimator $\\hat{\\theta}_{\\text{MLE}}$ and verify it is a global maximum.`,
        solution: `(a) $\\mathbb{E}[X] = \\frac{\\theta}{\\theta + 1} = \\bar{X} \\implies \\tilde{\\theta}_{\\text{MOM}} = \\frac{\\bar{X}}{1 - \\bar{X}}$.\n(b) $\\ell(\\theta) = n\\ln\\theta + (\\theta-1)\\sum\\ln X_i \\implies \\hat{\\theta}_{\\text{MLE}} = -\\frac{n}{\\sum \\ln X_i}$; $\\ell''(\\theta) = -n/\\theta^2 < 0$ confirms global max.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Sufficiency & Rao-Blackwell',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Poisson}(\\lambda)$.\n(a) [8m] Use the Neyman-Fisher Factorization Theorem to prove $T = \\sum_{i=1}^n X_i$ is sufficient for $\\lambda$.\n(b) [12m] Let $g(\\lambda) = e^{-\\lambda} = P(X_1 = 0)$ and unbiased estimator $U = \\mathbf{1}_{\\{X_1 = 0\\}}$. Apply Rao-Blackwell to compute $\\mathbb{E}[U \\mid T = t]$.`,
        solution: `(a) $f(\\mathbf{x};\\lambda) = e^{-n\\lambda}\\lambda^{\\sum x_i} \\cdot \\frac{1}{\\prod x_i!}$ factors cleanly through $T = \\sum X_i$.\n(b) Given $T = t$, $X_1 \\mid T=t \\sim \\text{Binomial}(t, 1/n)$, so $\\mathbb{E}[U \\mid T=t] = P(X_1=0 \\mid T=t) = \\left(1 - \\frac{1}{n}\\right)^t$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Fisher Information & Cramér-Rao Bound',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Bernoulli}(p)$.\n(a) [10m] Compute the Fisher Information $I(p)$ of a single observation and the Cramér-Rao Lower Bound for unbiased estimators of $p$.\n(b) [10m] Show that $\\hat{p} = \\bar{X}$ achieves the Cramér-Rao Lower Bound (hence is UMVUE).`,
        solution: `(a) $\\ln f = x\\ln p + (1-x)\\ln(1-p)$; $-\\mathbb{E}[\\partial_p^2 \\ln f] = \\frac{p}{p^2} + \\frac{1-p}{(1-p)^2} = \\frac{1}{p(1-p)}$. CRLB $= \\frac{p(1-p)}{n}$.\n(b) $\\text{Var}(\\bar{X}) = \\frac{p(1-p)}{n} = \\text{CRLB}$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Sampling Distributions & Confidence Intervals',
        prompt: `For i.i.d. $X_1, \\dots, X_n \\sim \\mathcal{N}(\\mu, \\sigma^2)$:\n(a) [10m] Construct an exact $100(1-\\alpha)\\%$ confidence interval for $\\sigma^2$ using the pivot $\\frac{(n-1)S^2}{\\sigma^2}$.\n(b) [10m] For $n = 16, \\bar{x} = 10.4, s = 2.0$, compute the 95% confidence interval for $\\mu$ ($t_{15, 0.025} = 2.131$).`,
        solution: `(a) $\\left[\\frac{(n-1)S^2}{\\chi^2_{n-1, \\alpha/2}},\\; \\frac{(n-1)S^2}{\\chi^2_{n-1, 1-\\alpha/2}}\\right]$.\n(b) $10.4 \\pm 2.131(2.0 / 4) = 10.4 \\pm 1.0655 = [9.3345, 11.4655]$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Neyman-Pearson & Likelihood Ratio Tests',
        prompt: `Let $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Exp}(\\lambda)$ with $f(x;\\lambda) = \\lambda e^{-\\lambda x}$.\n(a) [12m] Use the Neyman-Pearson Lemma to derive the Most Powerful level-$\\alpha$ test of $H_0: \\lambda = \\lambda_0$ vs $H_1: \\lambda = \\lambda_1$ (where $\\lambda_1 < \\lambda_0$).\n(b) [8m] Explain why this test is Uniformly Most Powerful (UMP) for $H_1: \\lambda < \\lambda_0$.`,
        solution: `(a) $\\frac{L(\\lambda_1)}{L(\\lambda_0)} = (\\lambda_1/\\lambda_0)^n e^{(\\lambda_0 - \\lambda_1)\\sum X_i} > k \\iff \\sum X_i > c$ (since $\\lambda_0 - \\lambda_1 > 0$), where $2\\lambda_0\\sum X_i \\sim \\chi^2_{2n}$ sets $c = \\frac{\\chi^2_{2n, \\alpha}}{2\\lambda_0}$.\n(b) Threshold $c$ depends only on $\\lambda_0, n, \\alpha$, not on $\\lambda_1$, so it is UMP for all $\\lambda_1 < \\lambda_0$.`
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
        marks: 20,
        topic: 'Metrics, Open/Closed Sets & Continuity',
        prompt: `(a) [10m] Prove that if $(X, d)$ is a metric space, then $d'(x, y) = \\frac{d(x, y)}{1 + d(x, y)}$ is also a metric on $X$ generating the exact same open sets.\n(b) [10m] Prove that $f: (X, d_X) \\to (Y, d_Y)$ is continuous iff $f^{-1}(F)$ is closed in $X$ for every closed $F \\subseteq Y$.`,
        solution: `(a) Use monotonicity of $t \\mapsto t/(1+t)$ on $[0,\\infty)$ for triangle inequality; small balls match via $r' = r/(1+r)$.\n(b) $f^{-1}(Y \\setminus F) = X \\setminus f^{-1}(F)$, so preimages of open sets are open iff preimages of closed sets are closed.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Completeness & Banach Fixed-Point',
        prompt: `(a) [10m] Prove that every closed subset of a complete metric space is complete.\n(b) [10m] Prove the Banach Contraction Mapping Theorem (existence and uniqueness of fixed point $x^* = Tx^*$).`,
        solution: `(a) Any Cauchy sequence in closed $F \\subseteq X$ converges to some $x \\in X$ by completeness of $X$, and $x \\in F$ since $F$ is closed.\n(b) Define $x_{n+1} = T(x_n)$; geometric bound $d(x_{n+1}, x_n) \\le c^n d(x_1, x_0)$ proves $(x_n)$ is Cauchy $\\to x^*$. Continuity gives $Tx^* = x^*$; uniqueness from $d(x^*, y^*) \\le c\\,d(x^*, y^*)$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Compactness',
        prompt: `(a) [10m] Prove that the continuous image of a compact topological space is compact.\n(b) [10m] Prove that every continuous real-valued function $f: K \\to \\mathbb{R}$ on a nonempty compact space $K$ attains its maximum and minimum.`,
        solution: `(a) Take open cover $\\{U_\\alpha\\}$ of $f(K)$; $\\{f^{-1}(U_\\alpha)\\}$ covers $K$, has finite subcover, whose images cover $f(K)$.\n(b) $f(K) \\subseteq \\mathbb{R}$ is compact, hence closed and bounded (Heine-Borel), so $\\sup f(K), \\inf f(K) \\in f(K)$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Connectedness',
        prompt: `(a) [10m] Prove that if $f: X \\to Y$ is continuous and $X$ is connected, then $f(X)$ is connected.\n(b) [10m] Deduce that no continuous bijection can exist from $[0, 1]$ onto the circle $S^1$ with continuous inverse (i.e., $[0, 1]$ and $S^1$ are NOT homeomorphic).`,
        solution: `(a) A separation $f(X) = U \\cup V$ pulls back to a separation $X = f^{-1}(U) \\cup f^{-1}(V)$, contradiction.\n(b) Removing an interior point $1/2$ disconnects $[0,1]$, whereas removing any single point from $S^1$ leaves it connected.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Function Spaces & Measure Convergence',
        prompt: `(a) [10m] Prove that $C[0, 1]$ with sup-norm $d_\\infty(f, g) = \\sup_{x\\in[0,1]}|f(x) - g(x)|$ is complete.\n(b) [10m] State the Dominated Convergence Theorem and use it to evaluate $\\lim_{n\\to\\infty}\\int_0^\\infty \\frac{e^{-x}}{1 + x/n}\\,dx$.`,
        solution: `(a) A $d_\\infty$-Cauchy sequence is pointwise Cauchy $\\to f(x)$ and converges uniformly to $f$; uniform limit of continuous functions is continuous ($f \\in C[0,1]$).\n(b) $|f_n(x)| = \\frac{e^{-x}}{1+x/n} \\le e^{-x} \\in L^1([0,\\infty))$ and $f_n(x) \\to e^{-x}$, so limit $= \\int_0^\\infty e^{-x}dx = 1$.`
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
        marks: 20,
        topic: 'Markov Chains & State Classification',
        prompt: `Consider the 4-state Markov chain with transition matrix $P = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1/2 & 0 & 1/2 & 0 \\\\ 0 & 0 & 1/2 & 1/2 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}$.\n(a) [10m] Find all communicating classes, classify each as recurrent or transient, and find the period of each state.\n(b) [10m] Find the unique stationary distribution $\\boldsymbol{\\pi}$ and $\\lim_{n\\to\\infty} P^{(n)}_{03}$.`,
        solution: `(a) Classes: $\\{0, 1\\}$ (transient, period 2) and $\\{2, 3\\}$ (closed recurrent, period 1 since $P_{22} > 0$).\n(b) $\\pi_0 = \\pi_1 = 0$; on $\\{2,3\\}$, $\\pi_3 = \\frac{1}{2}\\pi_2$ with $\\pi_2+\\pi_3=1 \\implies \\boldsymbol{\\pi} = (0, 0, 2/3, 1/3)$, and $P^{(n)}_{03} \\to 1/3$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Absorption Probabilities & Hitting Times',
        prompt: `In Gambler’s Ruin on $\\{0, 1, 2, 3, 4\\}$ with win probability $p = 1/3$, loss probability $q = 2/3$, and absorbing barriers at $0$ and $4$:\n(a) [12m] Derive the probability $h_i$ of reaching $4$ before $0$ starting from state $i = 2$.\n(b) [8m] Set up and solve the first-step equations for the expected number of steps to absorption starting from $i = 1$ when $p = q = 1/2$.`,
        solution: `(a) With $r = q/p = 2$, $h_i = \\frac{1 - r^i}{1 - r^4} \\implies h_2 = \\frac{1 - 4}{1 - 16} = \\frac{3}{15} = \\frac{1}{5}$.\n(b) Symmetric Gambler's Ruin: $E[T_i] = i(N - i) \\implies E[T_1] = 1(4 - 1) = 3$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Poisson Processes',
        prompt: `Messages arrive as a Poisson process $N(t)$ of rate $\\lambda = 6$/hr. Each message is independently urgent with probability $1/3$.\n(a) [6m] Find the probability of receiving at least 2 urgent messages in 1 hour.\n(b) [7m] Given $N(2) = 5$, find $\\mathbb{E}[N(0.5) \\mid N(2) = 5]$.\n(c) [7m] Compute $\\text{Cov}(N(s), N(t))$ for $0 \\le s \\le t$.`,
        solution: `(a) Thinned urgent rate $= 6(1/3) = 2$/hr: $1 - e^{-2}(1 + 2) = 1 - 3e^{-2} \\approx 0.594$.\n(b) $N(0.5)\\mid N(2)=5 \\sim \\text{Bin}(5, 0.5/2) \\implies \\text{mean} = 5(0.25) = 1.25$.\n(c) $\\text{Cov}(N(s), N(s) + (N(t)-N(s))) = \\text{Var}(N(s)) = \\lambda s = \\lambda\\min(s, t)$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Continuous-Time Markov Chains',
        prompt: `A 2-server system has arrival rate $\\lambda = 2$ and service rate $\\mu = 3$ per busy server (states $0, 1, 2$ jobs, max capacity $2$).\n(a) [10m] Write the infinitesimal generator matrix $Q$.\n(b) [10m] Solve $\\boldsymbol{\\pi} Q = \\mathbf{0}$ (or birth-death balance) to find the long-run fraction of arrivals blocked (state 2).`,
        solution: `(a) $Q = \\begin{pmatrix}-2 & 2 & 0 \\\\ 3 & -5 & 2 \\\\ 0 & 6 & -6\\end{pmatrix}$.\n(b) $\\pi_1 = \\frac{2}{3}\\pi_0$, $\\pi_2 = \\frac{2}{6}\\pi_1 = \\frac{2}{9}\\pi_0$; normalizing $(1 + \\frac{2}{3} + \\frac{2}{9})\\pi_0 = 1 \\implies \\pi_0 = 9/17, \\pi_1 = 6/17, \\pi_2 = 2/17$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Brownian Motion & Reflection Principle',
        prompt: `Let $W_t$ be a standard Brownian motion.\n(a) [10m] Prove that $M_t = \\exp(\\theta W_t - \\frac{1}{2}\\theta^2 t)$ is a martingale for any $\\theta \\in \\mathbb{R}$.\n(b) [10m] Using the Reflection Principle, compute $P(\\max_{0 \\le s \\le 4} W_s \\ge 2 \\text{ and } W_4 < 1)$ in terms of $\\Phi(\\cdot)$.`,
        solution: `(a) Write $W_t = W_s + \\Delta W$; $\\mathbb{E}[e^{\\theta\\Delta W}] = e^{\\frac{1}{2}\\theta^2(t-s)}$, cancelling the drift to give $M_s$.\n(b) Reflect across $a = 2$: $P(M_4 \\ge 2, W_4 < 1) = P(W_4 > 2(2) - 1) = P(W_4 > 3) = 1 - \\Phi(3/2) = \\Phi(-1.5)$.`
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
        marks: 20,
        topic: 'OLS Matrix Theory & Hat Matrix',
        prompt: `In $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ ($\\mathbb{E}[\\boldsymbol{\\varepsilon}]=\\mathbf{0}, \\text{Cov}(\\boldsymbol{\\varepsilon})=\\sigma^2 I_n$):\n(a) [10m] Prove that $\\hat{\\mathbf{y}}$ and residual vector $\\mathbf{e} = (I - H)\\mathbf{y}$ are orthogonal and uncorrelated.\n(b) [10m] Prove that $\\mathbb{E}[\\mathbf{e}^\\top \\mathbf{e}] = (n - p)\\sigma^2$ using $\\mathbb{E}[\\mathbf{z}^\\top A\\mathbf{z}] = \\text{tr}(A\\Sigma) + \\boldsymbol{\\mu}^\\top A\\boldsymbol{\\mu}$.`,
        solution: `(a) $\\hat{\\mathbf{y}}^\\top \\mathbf{e} = \\mathbf{y}^\\top H(I-H)\\mathbf{y} = 0$ since $H^2=H$; $\\text{Cov}(H\\mathbf{y}, (I-H)\\mathbf{y}) = \\sigma^2 H(I-H) = 0$.\n(b) $\\mathbf{e}^\\top\\mathbf{e} = \\boldsymbol{\\varepsilon}^\\top(I-H)\\boldsymbol{\\varepsilon} \\implies \\mathbb{E}[\\text{SSE}] = \\sigma^2\\text{tr}(I_n - H) = \\sigma^2(n - p)$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Gauss-Markov Theorem',
        prompt: `State and prove the Gauss-Markov Theorem in matrix form, clearly identifying every assumption required (linearity, zero-mean errors, homoskedasticity, uncorrelated errors, full column rank of $X$).`,
        solution: `For any linear unbiased $\\tilde{\\boldsymbol{\\beta}} = C\\mathbf{y}$, write $C = (X^\\top X)^{-1}X^\\top + D$. Unbiasedness forces $DX = 0$, giving $\\text{Cov}(C\\mathbf{y}) = \\sigma^2((X^\\top X)^{-1} + DD^\\top) \\succeq \\text{Cov}(\\hat{\\boldsymbol{\\beta}})$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'ANOVA & Partial F-Tests',
        prompt: `On $n = 65$ observations, a full model with $p = 5$ parameters (intercept + 4 predictors) yields $\\text{SST} = 500, \\text{SSE}_F = 120$. Dropping 2 predictors gives $\\text{SSE}_R = 148$.\n(a) [8m] Compute $R^2$ and Adjusted $R^2$ for the full model.\n(b) [12m] Compute the partial $F$-statistic to test $H_0: \\beta_3 = \\beta_4 = 0$, state its degrees of freedom, and interpret.`,
        solution: `(a) $R^2 = 1 - 120/500 = 0.76$; $R^2_{\\text{adj}} = 1 - \\frac{120/60}{500/64} = 1 - \\frac{2}{7.8125} = 0.744$.\n(b) $F = \\frac{(148 - 120)/2}{120/60} = \\frac{14}{2} = 7.0 \\sim F_{2, 60}$ under $H_0$ (reject $H_0$ at 5% since $F > 3.15$).`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Diagnostics, Leverage & WLS',
        prompt: `(a) [10m] Explain the difference between a high-leverage point ($h_{ii}$), an outlier (large studentized residual), and an influential point (Cook’s Distance). Why can an influential point have a small raw residual?\n(b) [10m] When $\\text{Var}(\\varepsilon_i) = \\sigma^2 x_i^2$, derive the Weighted Least Squares (WLS) transformation that restores homoskedasticity.`,
        solution: `(a) High leverage means extreme $x_i$; it pulls the fitted line toward $(x_i, y_i)$, shrinking its own residual $e_i$ while heavily distorting $\\hat{\\boldsymbol{\\beta}}$ (large Cook’s $D_i$).\n(b) Divide the regression equation through by $x_i$: $y_i/x_i = \\beta_0(1/x_i) + \\beta_1 + (\\varepsilon_i/x_i)$, now $\\text{Var}(\\varepsilon_i/x_i) = \\sigma^2$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Multicollinearity & Model Selection',
        prompt: `(a) [10m] Define $\\text{VIF}_j = (1 - R_j^2)^{-1}$ and explain how multicollinearity affects (i) unbiasedness of $\\hat{\\boldsymbol{\\beta}}$, (ii) standard errors of $\\hat{\\beta}_j$, and (iii) in-sample prediction $\\hat{y}$.\n(b) [10m] Compare AIC and BIC penalty terms ($2p$ vs $p\\ln n$) and explain which tends to select sparser models for large $n$.`,
        solution: `(a) (i) Remains unbiased; (ii) SEs explode, causing false negatives on individual $t$-tests and sign flips; (iii) predictions inside the collinear region remain accurate.\n(b) For $n \\ge 8$, $\\ln n > 2$, so BIC penalizes extra parameters more heavily and is model-selection consistent (selects sparser models).`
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
        marks: 20,
        topic: 'Euclidean Geometry & Max-Margin Hyperplanes',
        prompt: `(a) [10m] Derive the Euclidean distance from a point $\\mathbf{x}_0 \\in \\mathbb{R}^d$ to the hyperplane $\\mathbf{w}^\\top \\mathbf{x} + b = 0$.\n(b) [10m] Show how maximizing the geometric margin $\\gamma = 1/\\|\\mathbf{w}\\|_2$ subject to $y_i(\\mathbf{w}^\\top \\mathbf{x}_i + b) \\ge 1$ reduces to a convex quadratic program.`,
        solution: `(a) Projection along unit normal $\\mathbf{w}/\\|\\mathbf{w}\\|$ gives distance $= \\frac{|\\mathbf{w}^\\top \\mathbf{x}_0 + b|}{\\|\\mathbf{w}\\|_2}$.\n(b) Maximizing $1/\\|\\mathbf{w}\\|_2$ is equivalent to minimizing $\\frac{1}{2}\\|\\mathbf{w}\\|_2^2$ (strictly convex) over linear half-space constraints.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Graph Laplacians & Random Walks',
        prompt: `Let $G$ be a connected undirected graph with adjacency $A$, degree matrix $D$, and Laplacian $L = D - A$.\n(a) [10m] Prove $\\mathbf{x}^\\top L\\mathbf{x} = \\frac{1}{2}\\sum_{i,j} A_{ij}(x_i - x_j)^2 \\ge 0$ and deduce $L$ is symmetric PSD.\n(b) [10m] Show that the random walk transition matrix $P = D^{-1}A$ has stationary distribution $\\pi_i = d_i / \\sum_k d_k$.`,
        solution: `(a) Expand $\\frac{1}{2}\\sum A_{ij}(x_i^2 - 2x_i x_j + x_j^2) = \\sum d_i x_i^2 - \\sum A_{ij}x_i x_j = \\mathbf{x}^\\top(D-A)\\mathbf{x}$.\n(b) $(\\boldsymbol{\\pi} P)_j = \\sum_i \\frac{d_i}{Z}\\frac{A_{ij}}{d_i} = \\frac{1}{Z}\\sum_i A_{ij} = \\frac{d_j}{Z} = \\pi_j$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Entropy, KL Divergence & Concentration',
        prompt: `(a) [10m] Prove Gibbs’ Inequality: $D_{\\text{KL}}(p \\| q) = \\sum_i p_i \\ln(p_i / q_i) \\ge 0$ with equality iff $p = q$ (hint: use $\\ln u \\le u - 1$).\n(b) [10m] Using Hoeffding’s Inequality, find how many i.i.d. Bernoulli($p$) samples $n$ guarantee $P(|\\hat{p}_n - p| \\ge 0.05) \\le 0.01$.`,
        solution: `(a) $-D_{\\text{KL}}(p\\|q) = \\sum p_i \\ln(q_i/p_i) \\le \\sum p_i(q_i/p_i - 1) = \\sum q_i - \\sum p_i = 0$.\n(b) $2e^{-2n(0.05)^2} \\le 0.01 \\implies 0.005 n \\ge \\ln(200) \\approx 5.298 \\implies n \\ge 1060$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Gradient Descent Convergence',
        prompt: `Let $f: \\mathbb{R}^d \\to \\mathbb{R}$ be $L$-smooth ($f(\\mathbf{y}) \\le f(\\mathbf{x}) + \\nabla f(\\mathbf{x})^\\top(\\mathbf{y}-\\mathbf{x}) + \\frac{L}{2}\\|\\mathbf{y}-\\mathbf{x}\\|^2$).\n(a) [10m] Show that gradient descent $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\frac{1}{L}\\nabla f(\\mathbf{x}_k)$ satisfies the descent lemma $f(\\mathbf{x}_{k+1}) \\le f(\\mathbf{x}_k) - \\frac{1}{2L}\\|\\nabla f(\\mathbf{x}_k)\\|^2$.\n(b) [10m] Explain the role of learning rate $\\eta$ on a 1D quadratic $f(x) = \\frac{1}{2}a x^2$ ($a > 0$) and find the exact range of $\\eta$ for convergence.`,
        solution: `(a) Plug $\\mathbf{y} = \\mathbf{x}_k - \\frac{1}{L}\\nabla f(\\mathbf{x}_k)$ into the $L$-smoothness bound: $f(\\mathbf{x}_{k+1}) \\le f(\\mathbf{x}_k) - \\frac{1}{L}\\|\\nabla f\\|^2 + \\frac{1}{2L}\\|\\nabla f\\|^2 = f(\\mathbf{x}_k) - \\frac{1}{2L}\\|\\nabla f\\|^2$.\n(b) $x_{k+1} = (1 - \\eta a)x_k$ converges iff $|1 - \\eta a| < 1 \\iff 0 < \\eta < 2/a$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'High-Dimensional Geometry & Optimal Transport',
        prompt: `(a) [10m] Let $\\mathbf{u}, \\mathbf{v}$ be independent random vectors in $\\{-1/\\sqrt{d}, +1/\\sqrt{d}\\}^d$. Compute $\\mathbb{E}[\\mathbf{u}\\cdot\\mathbf{v}]$ and $\\text{Var}(\\mathbf{u}\\cdot\\mathbf{v})$, explaining why random high-dimensional vectors are nearly orthogonal.\n(b) [10m] Compare KL Divergence vs 1-Wasserstein distance on two point masses $\\delta_0$ and $\\delta_\\theta$ ($\\theta > 0$), explaining why Wasserstein is preferred for generative models with disjoint supports.`,
        solution: `(a) $\\mathbb{E}[\\mathbf{u}\\cdot\\mathbf{v}] = 0$; $\\text{Var}(\\mathbf{u}\\cdot\\mathbf{v}) = \\sum_{i=1}^d \\frac{1}{d^2} = \\frac{1}{d} \\to 0$ as $d \\to \\infty$.\n(b) $D_{\\text{KL}}(\\delta_0 \\| \\delta_\\theta) = +\\infty$ for all $\\theta > 0$ (zero gradient!), whereas $W_1(\\delta_0, \\delta_\\theta) = \\theta$ varies smoothly with $\\theta$.`
      }
    ]
  }
};
