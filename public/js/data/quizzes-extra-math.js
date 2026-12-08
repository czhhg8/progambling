// Additional Pure NUS Math & Stats Open-Ended Questions (2 more per course -> 3 per course total)

export const EXTRA_MATH_DRILLS = [
  // MA1100 (2 more)
  {
    id: 'oe-ma1100-2',
    pillar: 'math',
    moduleCode: 'MA1100',
    courseName: 'Basic Discrete Mathematics',
    question:
      'Let $f: A \\to B$ and $g: B \\to C$ be functions. Prove that if $g \\circ f$ is injective, then $f$ must be injective. Does $g$ necessarily have to be injective? Either prove it or give an explicit counterexample.',
    rubric:
      'Proof of $f$ injective: assume $f(x_1)=f(x_2) \\implies g(f(x_1))=g(f(x_2)) \\implies x_1=x_2$ (5 pts); State $g$ need NOT be injective + valid finite counterexample (e.g., $A=\\{1\\}, B=\\{1,2\\}, C=\\{1\\}$ with $f(1)=1, g(1)=g(2)=1$) (5 pts).',
    modelSolution: `1. Suppose $f(x_1) = f(x_2)$ for $x_1, x_2 \\in A$. Applying $g$ to both sides gives $(g \\circ f)(x_1) = (g \\circ f)(x_2)$. Since $g \\circ f$ is injective, $x_1 = x_2$. Thus $f$ is injective.
2. **$g$ need NOT be injective.** Counterexample: $A = \\{1\\}, B = \\{1, 2\\}, C = \\{1\\}$ with $f(1) = 1$ and $g(1) = g(2) = 1$. Then $g \\circ f: \\{1\\} \\to \\{1\\}$ is vacuously injective, while $g$ is not injective.`
  },
  {
    id: 'oe-ma1100-3',
    pillar: 'math',
    moduleCode: 'MA1100',
    courseName: 'Basic Discrete Mathematics',
    question:
      'Define a relation $\\sim$ on $\\mathbb{Z} \\times (\\mathbb{Z} \\setminus \\{0\\})$ by $(a, b) \\sim (c, d) \\iff ad = bc$. Prove that $\\sim$ is an equivalence relation, and describe what the equivalence classes represent.',
    rubric:
      'Reflexive ($ab=ba$), Symmetric ($ad=bc \\implies cb=da$), Transitive ($ad=bc$ and $cf=de \\implies adf = bcf = bde$, cancel $d\\neq 0 \\implies af=be$) (8 pts); Identifying equivalence classes as rational numbers $\\mathbb{Q}$ (2 pts).',
    modelSolution: `- **Reflexive**: $ab = ba$, so $(a, b) \\sim (a, b)$.
- **Symmetric**: If $ad = bc$, then $cb = da$, so $(c, d) \\sim (a, b)$.
- **Transitive**: Suppose $ad = bc$ and $cf = de$. Multiply the first by $f$: $adf = bcf = bde$. Since $d \\neq 0$, cancel $d$ to obtain $af = be$, so $(a, b) \\sim (e, f)$.
- Each equivalence class $[(a, b)]$ represents the rational number $a/b \\in \\mathbb{Q}$.`
  },

  // MA2001 (2 more)
  {
    id: 'oe-ma2001-2',
    pillar: 'math',
    moduleCode: 'MA2001',
    courseName: 'Linear Algebra I',
    question:
      'Apply the Gram-Schmidt process to the vectors $\\mathbf{v}_1 = (1, 1, 0)^\\top$ and $\\mathbf{v}_2 = (1, 0, 1)^\\top$ to obtain an orthonormal basis $\\{\\mathbf{q}_1, \\mathbf{q}_2\\}$ for $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$. Verify orthogonality and unit length.',
    rubric:
      '$\\mathbf{u}_1 = (1,1,0)^\\top$, $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1,1,0)^\\top$ (3 pts); Projection $\\frac{\\mathbf{v}_2\\cdot\\mathbf{u}_1}{\\|\\mathbf{u}_1\\|^2}\\mathbf{u}_1 = \\frac{1}{2}(1,1,0)^\\top$ and $\\mathbf{u}_2 = (1/2, -1/2, 1)^\\top$ (4 pts); Normalize $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)^\\top$ + verification $\\mathbf{q}_1\\cdot\\mathbf{q}_2 = 0$ (3 pts).',
    modelSolution: `1. $\\mathbf{u}_1 = (1, 1, 0)^\\top$, $\\|\\mathbf{u}_1\\| = \\sqrt{2} \\implies \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)^\\top$.
2. $\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{v}_2 \\cdot \\mathbf{u}_1}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\mathbf{u}_1 = (1, 0, 1)^\\top - \\frac{1}{2}(1, 1, 0)^\\top = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)^\\top$.
3. $\\|\\mathbf{u}_2\\| = \\sqrt{\\frac{1}{4} + \\frac{1}{4} + 1} = \\sqrt{\\frac{3}{2}} \\implies \\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)^\\top$.
Check: $\\mathbf{q}_1 \\cdot \\mathbf{q}_2 = \\frac{1}{\\sqrt{12}}(1 - 1 + 0) = 0$.`
  },
  {
    id: 'oe-ma2001-3',
    pillar: 'math',
    moduleCode: 'MA2001',
    courseName: 'Linear Algebra I',
    question:
      'Let $A$ be a $3 \\times 5$ matrix with $\\text{rank}(A) = 2$. State the dimensions of $\\text{Col}(A)$, $\\text{Row}(A)$, $\\text{Null}(A)$, and $\\text{Null}(A^\\top)$, justifying each using the Rank-Nullity Theorem.',
    rubric:
      '$\\dim\\text{Col}(A) = \\dim\\text{Row}(A) = 2$ (3 pts); $\\dim\\text{Null}(A) = 5 - 2 = 3$ via Rank-Nullity on $A$ (4 pts); $\\dim\\text{Null}(A^\\top) = 3 - 2 = 1$ via Rank-Nullity on $A^\\top$ (3 pts).',
    modelSolution: `- $\\dim(\\text{Col}(A)) = \\dim(\\text{Row}(A)) = \\text{rank}(A) = 2$.
- By Rank-Nullity on $A$ ($n = 5$ columns): $\\dim(\\text{Null}(A)) = 5 - 2 = 3$.
- By Rank-Nullity on $A^\\top$ ($m = 3$ columns, $\\text{rank}(A^\\top) = 2$): $\\dim(\\text{Null}(A^\\top)) = 3 - 2 = 1$.`
  },

  // MA2002 (2 more)
  {
    id: 'oe-ma2002-2',
    pillar: 'math',
    moduleCode: 'MA2002',
    courseName: 'Calculus',
    question:
      'Solve the first-order linear ODE $y\' + \\frac{2}{x}y = 3x$ for $x > 0$ with initial condition $y(1) = 2$, showing the integrating factor method clearly.',
    rubric:
      'Integrating factor $\\mu(x) = e^{\\int (2/x)dx} = x^2$ (3 pts); Rewrite $(x^2 y)\' = 3x^3$ and integrate $x^2 y = \\frac{3}{4}x^4 + C$ (4 pts); Apply $y(1)=2 \\implies C = 5/4$ and $y(x) = \\frac{3}{4}x^2 + \\frac{5}{4x^2}$ (3 pts).',
    modelSolution: `Integrating factor: $\\mu(x) = \\exp\\!\\left(\\int \\frac{2}{x}dx\\right) = e^{2\\ln x} = x^2$.
Multiply through by $x^2$:
$$\\frac{d}{dx}(x^2 y) = 3x^3 \\implies x^2 y = \\frac{3}{4}x^4 + C \\implies y(x) = \\frac{3}{4}x^2 + \\frac{C}{x^2}$$
Using $y(1) = 2$: $\\frac{3}{4} + C = 2 \\implies C = \\frac{5}{4}$, so $y(x) = \\frac{3}{4}x^2 + \\frac{5}{4x^2}$.`
  },
  {
    id: 'oe-ma2002-3',
    pillar: 'math',
    moduleCode: 'MA2002',
    courseName: 'Calculus',
    question:
      'Using Taylor’s Theorem with Lagrange remainder for $f(x) = e^x$ centered at $a = 0$, find the smallest degree $n$ needed to approximate $e$ (at $x = 1$) to within error $10^{-3}$. Show your error bound working.',
    rubric:
      'Remainder $|R_n(1)| = \\frac{e^c}{(n+1)!}$ for some $c \\in (0, 1)$ (4 pts); Bound $e^c < 3$ so $|R_n(1)| < \\frac{3}{(n+1)!}$ (3 pts); Test $(n+1)! > 3000$: $6! = 720, 7! = 5040 \\implies n = 6$ (3 pts).',
    modelSolution: `By Taylor's Theorem, $R_n(1) = \\frac{e^c}{(n+1)!}$ for some $c \\in (0, 1)$.
Since $e < 3$, $|R_n(1)| < \\frac{3}{(n+1)!}$. We require $\\frac{3}{(n+1)!} < 10^{-3} \\iff (n+1)! > 3000$.
Checking factorials: $6! = 720 < 3000$, $7! = 5040 > 3000$. Thus $n + 1 = 7 \\implies n = 6$.`
  },

  // MA2101 (2 more)
  {
    id: 'oe-ma2101-2',
    pillar: 'math',
    moduleCode: 'MA2101',
    courseName: 'Linear Algebra II',
    question:
      'Determine whether $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ is diagonalizable over $\\mathbb{C}$. Find its algebraic multiplicity, geometric multiplicity, and Jordan Canonical Form.',
    rubric:
      'Characteristic polynomial $(2 - \\lambda)^2 = 0 \\implies \\lambda = 2$ with algebraic multiplicity 2 (3 pts); Compute $\\text{Null}(A - 2I) = \\text{Span}\\{(1,0)^\\top\\}$, geometric multiplicity 1 < 2 (4 pts); Conclude NOT diagonalizable and $A$ is already its own $2\\times 2$ Jordan block $J_2(2)$ (3 pts).',
    modelSolution: `- Characteristic polynomial: $\\det(A - \\lambda I) = (2 - \\lambda)^2$, so $\\lambda = 2$ has algebraic multiplicity $2$.
- $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has rank $1$, so $\\dim\\text{Null}(A - 2I) = 1 < 2$ (geometric multiplicity $1$).
- Therefore $A$ is **not diagonalizable**, and its Jordan Canonical Form is a single $2\\times 2$ Jordan block $J_2(2) = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$.`
  },
  {
    id: 'oe-ma2101-3',
    pillar: 'math',
    moduleCode: 'MA2101',
    courseName: 'Linear Algebra II',
    question:
      'Let $A$ be any $m \\times n$ real matrix with Singular Value Decomposition $A = U \\Sigma V^\\top$. Prove that the nonzero singular values $\\sigma_i$ of $A$ are the square roots of the nonzero eigenvalues of $A^\\top A$, and explain how the SVD gives the best rank-$k$ approximation.',
    rubric:
      'Compute $A^\\top A = V \\Sigma^\\top U^\\top U \\Sigma V^\\top = V(\\Sigma^\\top \\Sigma)V^\\top$ (5 pts); Identify eigenvalues of $A^\\top A$ as $\\sigma_i^2$ (3 pts); Eckart-Young theorem: truncating to top $k$ singular triples $\\sum_{i=1}^k \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top$ minimizes $\\|A - B\\|_F$ and $\\|A - B\\|_2$ (2 pts).',
    modelSolution: `1. Since $U^\\top U = I_m$:
$$A^\\top A = (V\\Sigma^\\top U^\\top)(U\\Sigma V^\\top) = V(\\Sigma^\\top \\Sigma)V^\\top$$
Because $V$ is orthogonal and $\\Sigma^\\top\\Sigma = \\text{diag}(\\sigma_1^2, \\dots, \\sigma_r^2, 0, \\dots, 0)$, the nonzero eigenvalues of $A^\\top A$ are $\\sigma_i^2$, so $\\sigma_i = \\sqrt{\\lambda_i(A^\\top A)}$.
2. By the Eckart-Young-Mirsky theorem, $A_k = \\sum_{i=1}^k \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top$ is the closest rank-$k$ matrix to $A$ in both Frobenius and spectral norms.`
  },

  // MA2104 (2 more)
  {
    id: 'oe-ma2104-2',
    pillar: 'math',
    moduleCode: 'MA2104',
    courseName: 'Multivariable Calculus',
    question:
      'Find and classify all critical points (local min, local max, or saddle) of $f(x, y) = x^3 - 3xy + y^3$ using the Hessian matrix.',
    rubric:
      'Partials $f_x = 3x^2 - 3y = 0, f_y = -3x + 3y^2 = 0 \\implies (0,0)$ and $(1,1)$ (4 pts); Hessian $H = \\begin{pmatrix}6x & -3 \\\\ -3 & 6y\\end{pmatrix}$ (3 pts); Classify: at $(0,0)$, $\\det H = -9 < 0$ (saddle); at $(1,1)$, $\\det H = 27 > 0, f_{xx} = 6 > 0$ (local min) (3 pts).',
    modelSolution: `Set $f_x = 3x^2 - 3y = 0 \\implies y = x^2$ and $f_y = 3y^2 - 3x = 0 \\implies x^4 - x = x(x^3 - 1) = 0$.
Critical points: $(0, 0)$ and $(1, 1)$.
Hessian: $H(x, y) = \\begin{pmatrix} 6x & -3 \\\\ -3 & 6y \\end{pmatrix}$, $\\det H = 36xy - 9$.
- At $(0, 0)$: $\\det H = -9 < 0 \\implies$ **saddle point**.
- At $(1, 1)$: $\\det H = 27 > 0$ and $f_{xx} = 6 > 0 \\implies$ **strict local minimum**.`
  },
  {
    id: 'oe-ma2104-3',
    pillar: 'math',
    moduleCode: 'MA2104',
    courseName: 'Multivariable Calculus',
    question:
      'Evaluate the Gaussian integral $I = \\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx$ rigorously by squaring $I$ and transforming to polar coordinates. Clearly show the Jacobian determinant.',
    rubric:
      'Write $I^2 = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}dx\\,dy$ via Fubini (3 pts); Compute Jacobian $\\det\\frac{\\partial(x,y)}{\\partial(r,\\theta)} = r$ (3 pts); Integrate $\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta = \\pi \\implies I = \\sqrt{\\pi}$ (4 pts).',
    modelSolution: `By Fubini's Theorem (integrand $> 0$):
$$I^2 = \\left(\\int_{-\\infty}^\\infty e^{-x^2}dx\\right)\\left(\\int_{-\\infty}^\\infty e^{-y^2}dy\\right) = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}dx\\,dy$$
Switch to polar $x = r\\cos\\theta, y = r\\sin\\theta$ with Jacobian $\\left|\\det\\begin{pmatrix}\\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta\\end{pmatrix}\\right| = r$:
$$I^2 = \\int_0^{2\\pi} d\\theta \\int_0^\\infty e^{-r^2} r\\,dr = 2\\pi \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^\\infty = \\pi \\implies I = \\sqrt{\\pi}$$`
  },

  // MA2108 (2 more)
  {
    id: 'oe-ma2108-2',
    pillar: 'math',
    moduleCode: 'MA2108',
    courseName: 'Mathematical Analysis I',
    question:
      'Let $x_1 = 1$ and $x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{2}{x_n}\\right)$ for $n \\ge 1$. Use the Monotone Convergence Theorem to prove that $(x_n)$ converges, and find its exact limit.',
    rubric:
      'AM-GM bound $x_{n+1} \\ge \\sqrt{x_n \\cdot (2/x_n)} = \\sqrt{2}$ for $n \\ge 1$ (4 pts); Decreasing check $x_{n+1} - x_n = \\frac{2 - x_n^2}{2x_n} \\le 0$ for $n \\ge 2$ (3 pts); MCT gives limit $L \\ge \\sqrt{2}$ satisfying $L = \\frac{1}{2}(L + 2/L) \\implies L = \\sqrt{2}$ (3 pts).',
    modelSolution: `1. Clearly $x_n > 0$. By AM-GM, for all $n \\ge 1$, $x_{n+1} = \\frac{1}{2}(x_n + 2/x_n) \\ge \\sqrt{2}$, so $(x_n)_{n \\ge 2}$ is bounded below by $\\sqrt{2}$.
2. For $n \\ge 2$, $x_{n+1} - x_n = \\frac{2 - x_n^2}{2x_n} \\le 0$ since $x_n^2 \\ge 2$, so $(x_n)_{n \\ge 2}$ is monotone decreasing.
3. By MCT, $L = \\lim_{n\\to\\infty} x_n \\ge \\sqrt{2}$ exists and satisfies $L = \\frac{1}{2}(L + 2/L) \\implies L^2 = 2 \\implies L = \\sqrt{2}$.`
  },
  {
    id: 'oe-ma2108-3',
    pillar: 'math',
    moduleCode: 'MA2108',
    courseName: 'Mathematical Analysis I',
    question:
      'Prove directly from the $\\epsilon$-$\\delta$ definition that $f(x) = x^2$ is NOT uniformly continuous on $\\mathbb{R}$, whereas it IS uniformly continuous on any bounded interval $[-M, M]$.',
    rubric:
      'Non-uniform on $\\mathbb{R}$: choose $\\epsilon = 1$, $x_n = n$, $y_n = n + \\delta/2$ (or $n + 1/n$), showing $|x_n - y_n| < \\delta$ while $|x_n^2 - y_n^2| \\ge 1$ (5 pts); Uniform on $[-M, M]$: $|x^2 - y^2| = |x + y||x - y| \\le 2M|x - y| < \\epsilon$ by taking $\\delta = \\epsilon / (2M)$ (5 pts).',
    modelSolution: `1. **Not uniformly continuous on $\\mathbb{R}$**: Take $\\epsilon = 1$. For any $\\delta > 0$, choose $x = 1/\\delta$ and $y = 1/\\delta + \\delta/2$. Then $|x - y| = \\delta/2 < \\delta$, yet $|x^2 - y^2| = (2/\\delta + \\delta/2)(\\delta/2) = 1 + \\delta^2/4 > 1$.
2. **Uniformly continuous on $[-M, M]$**: For any $\\epsilon > 0$, set $\\delta = \\frac{\\epsilon}{2M + 1}$. Whenever $x, y \\in [-M, M]$ with $|x - y| < \\delta$:
$$|x^2 - y^2| = |x + y|\\,|x - y| \\le 2M|x - y| < \\epsilon$$`
  },

  // MA2116 / ST2131 (2 more)
  {
    id: 'oe-ma2116-2',
    pillar: 'math',
    moduleCode: 'MA2116 / ST2131',
    courseName: 'Probability',
    question:
      'Let $X \\sim \\mathcal{N}(0, 1)$ and $Y = X^2$. Compute $\\text{Cov}(X, Y)$ and prove that $X$ and $Y$ are uncorrelated yet NOT independent.',
    rubric:
      '$\\mathbb{E}[X]=0, \\mathbb{E}[X^3]=0$ (by symmetry of standard normal) so $\\text{Cov}(X, Y) = \\mathbb{E}[X^3] - \\mathbb{E}[X]\\mathbb{E}[X^2] = 0$ (5 pts); Disprove independence via concrete events, e.g., $P(|X| > 2, Y < 1) = 0 \\neq P(|X| > 2)P(Y < 1)$ (5 pts).',
    modelSolution: `1. $\\text{Cov}(X, Y) = \\mathbb{E}[X^3] - \\mathbb{E}[X]\\mathbb{E}[X^2] = 0 - 0 \\cdot 1 = 0$ (since odd moments of $\\mathcal{N}(0,1)$ vanish by symmetry).
2. Not independent: $P(|X| > 2 \\text{ and } Y < 1) = 0$ (impossible since $|X| > 2 \\implies Y = X^2 > 4$), whereas $P(|X| > 2) > 0$ and $P(Y < 1) > 0$, so $P(A \\cap B) \\neq P(A)P(B)$.`
  },
  {
    id: 'oe-ma2116-3',
    pillar: 'math',
    moduleCode: 'MA2116 / ST2131',
    courseName: 'Probability',
    question:
      'A random number $N \\sim \\text{Poisson}(\\lambda)$ of i.i.d. random variables $X_1, \\dots, X_N$ (independent of $N$) each have mean $\\mu$ and variance $\\sigma^2$. Using the Tower Property and Law of Total Variance, derive $\\mathbb{E}[S]$ and $\\text{Var}(S)$ for $S = \\sum_{i=1}^N X_i$.',
    rubric:
      '$\\mathbb{E}[S] = \\mathbb{E}[\\mathbb{E}[S\\mid N]] = \\mathbb{E}[N\\mu] = \\lambda\\mu$ (4 pts); $\\text{Var}(S) = \\mathbb{E}[\\text{Var}(S\\mid N)] + \\text{Var}(\\mathbb{E}[S\\mid N]) = \\mathbb{E}[N\\sigma^2] + \\text{Var}(N\\mu) = \\lambda\\sigma^2 + \\lambda\\mu^2 = \\lambda(\\sigma^2 + \\mu^2)$ (6 pts).',
    modelSolution: `- **Mean**: $\\mathbb{E}[S] = \\mathbb{E}[\\mathbb{E}[S \\mid N]] = \\mathbb{E}[N\\mu] = \\lambda\\mu$.
- **Variance**: Since $\\text{Var}(N) = \\lambda$,
$$\\text{Var}(S) = \\mathbb{E}[\\text{Var}(S \\mid N)] + \\text{Var}(\\mathbb{E}[S \\mid N]) = \\mathbb{E}[N\\sigma^2] + \\text{Var}(N\\mu) = \\lambda\\sigma^2 + \\mu^2\\lambda = \\lambda\\,\\mathbb{E}[X_1^2]$$`
  },

  // MA3209 (2 more)
  {
    id: 'oe-ma3209-2',
    pillar: 'math',
    moduleCode: 'MA3209',
    courseName: 'Metric and Topological Spaces',
    question:
      'Prove that every compact subset $K$ of a metric space $(X, d)$ is both closed and bounded. Then give an example of a closed and bounded subset of an infinite-dimensional normed space that is NOT compact.',
    rubric:
      'Boundedness via open cover of unit balls $\\{B(x_0, n)\\}_{n=1}^\\infty$ having finite subcover (3 pts); Closedness via showing $X \\setminus K$ is open (or convergent sequences in $K$ stay in $K$) (4 pts); Counterexample in $\\ell^2$ or $C[0,1]$: closed unit ball / standard basis $\\{e_n\\}$ has $\\|e_m - e_n\\| = \\sqrt{2}$ so no convergent subsequence (3 pts).',
    modelSolution: `1. **Bounded**: Cover $K$ by $\\{B(x_0, n)\\}_{n=1}^\\infty$. Compactness yields a finite subcover, so $K \\subseteq B(x_0, N)$ for the largest radius $N$.
2. **Closed**: Take any sequence $(x_n)$ in $K$ converging to $x \\in X$. By sequential compactness, $(x_n)$ has a subsequence converging to $y \\in K$; uniqueness of limits forces $x = y \\in K$.
3. **Counterexample**: In $\\ell^2$, the closed unit ball $B = \\{x : \\|x\\|_2 \\le 1\\}$ is closed and bounded, yet contains the sequence $e_1, e_2, \\dots$ with $\\|e_m - e_n\\|_2 = \\sqrt{2}$ for $m \\neq n$, which has no Cauchy (hence no convergent) subsequence.`
  },
  {
    id: 'oe-ma3209-3',
    pillar: 'math',
    moduleCode: 'MA3209',
    courseName: 'Metric and Topological Spaces',
    question:
      'Show that the space $C[0, 1]$ equipped with the $L^1$ metric $d_1(f, g) = \\int_0^1 |f(x) - g(x)|\\,dx$ is NOT complete by constructing an explicit Cauchy sequence of continuous functions whose $L^1$ limit is discontinuous.',
    rubric:
      'Construct piecewise-linear ramp $f_n$ transitioning from $0$ to $1$ on $[\\frac{1}{2}-\\frac{1}{n}, \\frac{1}{2}]$ (4 pts); Prove $(f_n)$ is Cauchy in $d_1$: $d_1(f_m, f_n) \\le \\frac{1}{2}|\\frac{1}{m} - \\frac{1}{n}| \\to 0$ (3 pts); Show no continuous $f \\in C[0,1]$ can satisfy $d_1(f_n, f) \\to 0$ because $f$ would have to equal $0$ on $[0, 1/2)$ and $1$ on $(1/2, 1]$ (3 pts).',
    modelSolution: `Define $f_n \\in C[0, 1]$ ($n \\ge 2$) by $f_n(x) = 0$ on $[0, \\frac{1}{2} - \\frac{1}{n}]$, $f_n(x) = 1$ on $[\\frac{1}{2}, 1]$, and linear in between.
- For $m > n$, $d_1(f_m, f_n) = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{m}\\right) \\to 0$, so $(f_n)$ is $d_1$-Cauchy.
- If $d_1(f_n, f) \\to 0$ for some $f \\in C[0, 1]$, then $\\int_0^{1/2-\\delta} |f|dx = 0$ and $\\int_{1/2}^1 |f-1|dx = 0$, forcing $f = 0$ on $[0, 1/2)$ and $f = 1$ on $(1/2, 1]$ — impossible for continuous $f$.`
  },

  // MA3238 / ST3236 (2 more)
  {
    id: 'oe-ma3238-2',
    pillar: 'math',
    moduleCode: 'MA3238 / ST3236',
    courseName: 'Stochastic Processes I',
    question:
      'Customers arrive at a queue according to a Poisson process $\\{N(t), t \\ge 0\\}$ of rate $\\lambda = 4$/hour. Given that exactly $N(2) = 3$ arrivals occurred in the first 2 hours, compute $P(N(1) = 1 \\mid N(2) = 3)$ and explain the underlying property of Poisson processes.',
    rubric:
      'Use independent increments: $\\frac{P(N(1)=1)P(N(2)-N(1)=2)}{P(N(2)=3)}$ (4 pts); Simplify to $\\text{Binomial}(n=3, p=1/2)$: $\\binom{3}{1}(1/2)^3 = 3/8$ (4 pts); State that conditional on $N(T)=n$, arrival times behave like $n$ i.i.d. $\\text{Uniform}(0, T)$ order statistics (2 pts).',
    modelSolution: `By independent stationary increments ($N(1) \\sim \\text{Pois}(4)$, $N(2)-N(1) \\sim \\text{Pois}(4)$, $N(2) \\sim \\text{Pois}(8)$):
$$P(N(1)=1 \\mid N(2)=3) = \\frac{(e^{-4} 4^1/1!)(e^{-4} 4^2/2!)}{e^{-8} 8^3 / 3!} = \\binom{3}{1}\\left(\\frac{1}{2}\\right)^1\\left(\\frac{1}{2}\\right)^2 = \\frac{3}{8}$$
Conditioned on $N(T) = n$, the $n$ arrival times have the same distribution as the order statistics of $n$ i.i.d. $\\text{Uniform}(0, T)$ random variables.`
  },
  {
    id: 'oe-ma3238-3',
    pillar: 'math',
    moduleCode: 'MA3238 / ST3236',
    courseName: 'Stochastic Processes I',
    question:
      'For a standard Brownian motion $W_t$, prove that $M_t = W_t^2 - t$ is a martingale with respect to its natural filtration $\\mathcal{F}_t$. Show all conditional expectation steps.',
    rubric:
      'Integrability $\\mathbb{E}[|W_t^2 - t|] \\le 2t < \\infty$ and adaptedness (2 pts); Write $W_t = W_s + (W_t - W_s)$ and expand $(W_s + \\Delta W)^2$ (4 pts); Use independence of $\\Delta W$ from $\\mathcal{F}_s$, $\\mathbb{E}[\\Delta W]=0$, $\\mathbb{E}[(\\Delta W)^2] = t - s$ to get $W_s^2 - s$ (4 pts).',
    modelSolution: `Clearly $M_t$ is $\\mathcal{F}_t$-adapted and $\\mathbb{E}[|M_t|] \\le \\mathbb{E}[W_t^2] + t = 2t < \\infty$. For $s < t$, let $\\Delta W = W_t - W_s \\sim \\mathcal{N}(0, t - s)$ independent of $\\mathcal{F}_s$:
$$\\mathbb{E}[W_t^2 - t \\mid \\mathcal{F}_s] = \\mathbb{E}[(W_s + \\Delta W)^2 - t \\mid \\mathcal{F}_s] = W_s^2 + 2W_s\\underbrace{\\mathbb{E}[\\Delta W]}_{0} + \\underbrace{\\mathbb{E}[(\\Delta W)^2]}_{t - s} - t = W_s^2 - s = M_s$$`
  },

  // ST3131 (2 more)
  {
    id: 'oe-st3131-2',
    pillar: 'math',
    moduleCode: 'ST3131',
    courseName: 'Regression Analysis',
    question:
      'Prove the Gauss-Markov Theorem in matrix form: for $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ ($\\mathbb{E}[\\boldsymbol{\\varepsilon}]=\\mathbf{0}, \\text{Cov}(\\boldsymbol{\\varepsilon})=\\sigma^2 I$), show that any other linear unbiased estimator $\\tilde{\\boldsymbol{\\beta}} = C\\mathbf{y}$ has $\\text{Cov}(\\tilde{\\boldsymbol{\\beta}}) - \\text{Cov}(\\hat{\\boldsymbol{\\beta}}) \\succeq 0$.',
    rubric:
      'Write $C = (X^\\top X)^{-1}X^\\top + D$ and use unbiasedness $CX = I \\implies DX = 0$ (4 pts); Expand $\\text{Cov}(C\\mathbf{y}) = \\sigma^2 CC^\\top = \\sigma^2((X^\\top X)^{-1} + DD^\\top)$ using $DX = 0$ (4 pts); Note $DD^\\top$ is symmetric PSD so OLS achieves minimum variance (2 pts).',
    modelSolution: `Let $\\tilde{\\boldsymbol{\\beta}} = C\\mathbf{y}$ and write $C = (X^\\top X)^{-1}X^\\top + D$.
Unbiasedness requires $\\mathbb{E}[C\\mathbf{y}] = CX\\boldsymbol{\\beta} = \\boldsymbol{\\beta}$ for all $\\boldsymbol{\\beta}$, so $CX = I \\implies DX = 0$.
Now compute covariance:
$$\\text{Cov}(\\tilde{\\boldsymbol{\\beta}}) = \\sigma^2 CC^\\top = \\sigma^2\\big[(X^\\top X)^{-1} + (X^\\top X)^{-1}X^\\top D^\\top + DX(X^\\top X)^{-1} + DD^\\top\\big]$$
Since $DX = 0$ and $X^\\top D^\\top = (DX)^\\top = 0$, the cross terms vanish:
$$\\text{Cov}(\\tilde{\\boldsymbol{\\beta}}) - \\text{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2 DD^\\top \\succeq 0$$`
  },
  {
    id: 'oe-st3131-3',
    pillar: 'math',
    moduleCode: 'ST3131',
    courseName: 'Regression Analysis',
    question:
      'In a multiple regression with $n = 54$ observations and $p = 4$ parameters (intercept + 3 predictors), the full model has $\\text{SSE}_F = 100$. Dropping 2 predictors gives a reduced model with $\\text{SSE}_R = 136$. Compute the partial $F$-statistic, state its null distribution, and interpret what it tests.',
    rubric:
      'Formula $F = \\frac{(\\text{SSE}_R - \\text{SSE}_F)/q}{\\text{SSE}_F/(n - p)}$ with $q = 2, n - p = 50$ (4 pts); Calculation $\\frac{36/2}{100/50} = \\frac{18}{2} = 9.0$ (4 pts); Distribution $F_{2, 50}$ under $H_0: \\beta_2 = \\beta_3 = 0$ (joint significance test) (2 pts).',
    modelSolution: `Here $q = 2$ dropped predictors and $n - p = 54 - 4 = 50$ residual degrees of freedom:
$$F = \\frac{(136 - 100) / 2}{100 / 50} = \\frac{18}{2} = 9.0$$
Under $H_0: \\beta_2 = \\beta_3 = 0$, $F \\sim F_{2, 50}$. Since $9.0$ is far above the 5% critical value (~3.18), we reject $H_0$ and conclude the two predictors are jointly significant.`
  }
];
