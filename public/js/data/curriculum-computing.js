// Pillar III: NUS Computing, Numerical Analysis & Computational Finance (6 Modules, 6 Syllabus Sections Each)
// All NUS alternative choices separated: MA2213 vs DSA2102 vs CS2040, plus QF2103, QF4102, QF4212.

export const COMPUTING_MODULES = [
  {
    id: 'nus-ma2213',
    pillar: 'computing',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'L2000 Numerical/CS Option (MA2213 OR DSA2102 OR CS2040)',
    code: 'MA2213',
    title: 'Numerical Analysis I',
    subtitle: 'IEEE-754 Error Analysis, Root-Finding, Direct & Iterative Linear Solvers, Splines, Quadrature & ODEs',
    difficulty: 'L2000 Pure Numerical',
    readMinutes: 35,
    prerequisites: ['MA2001', 'MA2002'],
    summary:
      'Complete pure NUS MA2213 syllabus: floating-point error & conditioning, nonlinear root-finding convergence, LU/Cholesky & iterative solvers, polynomial/spline interpolation, numerical quadrature, and ODE methods.',
    sections: [
      {
        heading: '1. IEEE-754 Floating-Point Arithmetic, Conditioning & Stability',
        body: `Double-precision floats have machine epsilon $\\epsilon_{\\text{mach}} = 2^{-52} \\approx 2.22 \\times 10^{-16}$. Avoid **catastrophic cancellation** when subtracting nearly equal values.
Distinguish **problem conditioning** ($\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$) from **algorithm stability** (backward stability: computed $\\hat{y}$ is the exact answer to a slightly perturbed input).`
      },
      {
        heading: '2. Nonlinear Root-Finding & Order of Convergence',
        body: `- **Bisection**: guaranteed linear convergence $|e_k| \\le (b-a)/2^k$.
- **Fixed-Point Iteration** $x_{k+1} = g(x_k)$: converges linearly if $|g'(x^*)| < 1$.
- **Newton-Raphson**: $x_{k+1} = x_k - f(x_k)/f'(x_k)$ achieves **quadratic convergence** $e_{k+1} \\approx \\frac{f''(x^*)}{2f'(x^*)}e_k^2$ for simple roots (linear for multiple roots).
- **Secant Method**: superlinear convergence of order $\\phi \\approx 1.618$ without needing $f'$.`,
        example: {
          title: 'Newton-Raphson Quadratic Convergence for $\\sqrt{2}$',
          problem: 'Apply Newton-Raphson to $f(x) = x^2 - 2 = 0$ starting from $x_0 = 1.5$. Compute $x_1, x_2$ and verify the quadratic error identity $e_{k+1} = \\frac{e_k^2}{2x_k}$.',
          solution: `With $f'(x) = 2x$, the iteration is $x_{k+1} = x_k - \\frac{x_k^2 - 2}{2x_k} = \\frac{1}{2}\\left(x_k + \\frac{2}{x_k}\\right)$. Against $x^* = \\sqrt{2} \\approx 1.41421356$:
- $x_0 = 1.5 \\implies e_0 = x_0 - \\sqrt{2} \\approx 8.579 \\times 10^{-2}$.
- $x_1 = \\frac{1}{2}\\left(\\frac{3}{2} + \\frac{4}{3}\\right) = \\frac{17}{12} \\approx 1.41666667 \\implies e_1 \\approx 2.453 \\times 10^{-3}$.
- $x_2 = \\frac{1}{2}\\left(\\frac{17}{12} + \\frac{24}{17}\\right) = \\frac{577}{408} \\approx 1.41421569 \\implies e_2 \\approx 2.124 \\times 10^{-6}$.
Algebraically, $e_{k+1} = x_{k+1} - \\sqrt{2} = \\frac{x_k^2 - 2\\sqrt{2}x_k + 2}{2x_k} = \\frac{(x_k - \\sqrt{2})^2}{2x_k} = \\frac{e_k^2}{2x_k} \\approx \\frac{1}{2\\sqrt{2}}e_k^2$, doubling accurate decimal digits each step.`
        }
      },
      {
        heading: '3. Direct Linear Solvers: Gaussian Elimination, $PA = LU$ & Cholesky',
        body: `Gaussian elimination with **partial pivoting** ($PA = LU$) prevents zero-pivot failure and growth of rounding errors in $\\approx \\frac{2}{3}n^3$ flops. For symmetric positive definite (SPD) matrices, **Cholesky** ($A = LL^\\top$) requires no pivoting and halves cost to $\\approx \\frac{1}{3}n^3$. Tridiagonal systems solve in $O(n)$ via the **Thomas algorithm**.`
      },
      {
        heading: '4. Iterative Linear Solvers: Jacobi, Gauss-Seidel & SOR',
        body: `Split $A = D - L - U$ to solve huge sparse systems iteratively:
- **Jacobi**: $\\mathbf{x}^{(k+1)} = D^{-1}(L+U)\\mathbf{x}^{(k)} + D^{-1}\\mathbf{b}$.
- **Gauss-Seidel**: uses updated entries immediately.
Convergence holds iff the iteration matrix spectral radius $\\rho(T) < 1$ (guaranteed if $A$ is strictly diagonally dominant or SPD for Gauss-Seidel).`
      },
      {
        heading: '5. Polynomial & Cubic Spline Interpolation (Runge Phenomenon)',
        body: `Lagrange and Newton divided-difference polynomials uniquely interpolate $n+1$ points, with error $\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod(x - x_i)$. Equispaced high-degree interpolation suffers **Runge’s oscillation** — solved via **Chebyshev nodes** or piecewise $C^2$ **Cubic Splines** (natural or clamped).`
      },
      {
        heading: '6. Numerical Differentiation, Quadrature & Initial-Value ODEs',
        body: `- **Finite Differences**: forward $O(h)$, central $O(h^2)$ (watch roundoff vs truncation trade-off!).
- **Quadrature**: Composite Trapezoidal $O(h^2)$, Simpson’s Rule $O(h^4)$, and $n$-point **Gaussian Quadrature** (exact up to degree $2n-1$).
- **ODEs**: Euler $O(h)$, Midpoint $O(h^2)$, **RK4** $O(h^4)$, and stiff implicit methods.`,
        example: {
          title: '2-Point Gaussian Quadrature Derivation on $[-1, 1]$',
          problem: 'Find the nodes $x_1, x_2$ and weights $w_1, w_2$ so that $\\int_{-1}^{1} f(x)\\,dx \\approx w_1 f(x_1) + w_2 f(x_2)$ is exact for all polynomials of degree $\\le 3$, and use it to approximate $\\int_{-1}^{1} e^x\\,dx$.',
          solution: `Enforce exactness on the monomial basis $1, x, x^2, x^3$:
$$w_1 + w_2 = 2, \\quad w_1 x_1 + w_2 x_2 = 0, \\quad w_1 x_1^2 + w_2 x_2^2 = \\frac{2}{3}, \\quad w_1 x_1^3 + w_2 x_2^3 = 0.$$
By symmetry $w_1 = w_2 = 1$ and $x_2 = -x_1$, giving $2x_1^2 = \\frac{2}{3} \\implies x_{1,2} = \\pm \\frac{1}{\\sqrt{3}}$ (the roots of the Legendre polynomial $P_2(x) = \\frac{1}{2}(3x^2 - 1)$).
Applying the rule to $e^x$: $\\int_{-1}^{1} e^x\\,dx \\approx e^{-1/\\sqrt{3}} + e^{1/\\sqrt{3}} \\approx 0.56138 + 1.78131 \\approx 2.34270$, within $0.33\\%$ of the exact value $e - e^{-1} \\approx 2.35040$ using only 2 evaluations.`
        }
      }
    ],
    pitfalls: [
      'Computing $A^{-1}\\mathbf{b}$ explicitly instead of solving via $LU$ wastes flops and loses accuracy.',
      'Making step size $h$ too tiny in finite-difference differentiation amplifies floating-point roundoff error $O(\\epsilon_{\\text{mach}}/h)$.'
    ]
  },
  {
    id: 'nus-dsa2102',
    pillar: 'computing',
    pillarLabel: 'NUS DSA · Level 2000 (4 Units)',
    requirementSlot: 'L2000 Numerical/CS Option (MA2213 OR DSA2102 OR CS2040)',
    code: 'DSA2102',
    title: 'Essential Data Analytics Tools: Numerical Computation',
    subtitle: 'Python Computer Arithmetic, Numerical Linear Algebra, Linear Systems, Least Squares (QR/SVD), Interpolation & Quadrature',
    difficulty: 'L2000 Numerical / Python',
    readMinutes: 35,
    prerequisites: ['MA2001', 'MA2002', 'CS1010S'],
    summary:
      'Official NUS DSA2102 syllabus (alternative to MA2213): computational linear algebra & numerical methods implemented directly in Python/NumPy for data analytics.',
    sections: [
      {
        heading: '1. Computer Arithmetic & Floating-Point Error in Python',
        body: `Understand IEEE-754 representation in Python/NumPy (\`float32\` vs \`float64\`), underflow/overflow, relative vs absolute error, and avoiding catastrophic cancellation (e.g., log-sum-exp trick $\\ln\\sum e^{x_i} = m + \\ln\\sum e^{x_i - m}$ in numerical statistics & ML).`,
        example: {
          title: 'Log-Sum-Exp Trick Against IEEE-754 Overflow',
          problem: 'Evaluate $\\ln(e^{1000} + e^{1001})$ in IEEE-754 float64 without overflow, and explain why naive evaluation returns inf.',
          solution: `In IEEE-754 \`float64\`, the largest finite value is $\\approx 1.7977 \\times 10^{308} \\approx e^{709.78}$, so \`np.exp(1000)\` overflows directly to \`inf\` and \`np.log(inf)\` yields \`inf\`.
Factor out $m = \\max(1000, 1001) = 1001$:
$$\\ln(e^{1000} + e^{1001}) = 1001 + \\ln\\!\\left(e^{1000 - 1001} + e^{1001 - 1001}\\right) = 1001 + \\ln(e^{-1} + 1) \\approx 1001.31326.$$
Since every shifted exponent satisfies $x_i - m \\le 0$, overflow is impossible and at least one exponential equals $e^0 = 1$, preventing total underflow as well.`
        }
      },
      {
        heading: '2. Matrix Multiplication, Vectorization & Memory Complexity',
        body: `Standard matrix multiplication $AB$ costs $O(mnp)$ flops. Exploit **matrix associativity** ($(AB)C$ vs $A(BC)$ can differ by $1000\\times$ in flops!), NumPy BLAS vectorization, sparse matrix formats (CSR/CSC), and avoiding explicit Python loops.`
      },
      {
        heading: '3. Numerical Linear Systems: $LU$, Cholesky & Condition Numbers',
        body: `Use \`scipy.linalg.lu_factor\` / \`np.linalg.solve\` and \`np.linalg.cholesky\` for SPD systems. Bound solution sensitivity via $\\frac{\\|\\Delta\\mathbf{x}\\|}{\\|\\mathbf{x}\\|} \\le \\kappa(A)\\frac{\\|\\Delta\\mathbf{b}\\|}{\\|\\mathbf{b}\\|}$ and diagnose ill-conditioned data matrices.`
      },
      {
        heading: '4. Linear Least Squares via Normal Equations, QR & SVD',
        body: `Solving $\\min_{\\mathbf{x}}\\|A\\mathbf{x} - \\mathbf{b}\\|_2$:
- **Normal Equations** $A^\\top A\\mathbf{x} = A^\\top\\mathbf{b}$ squares the condition number to $\\kappa(A)^2$ (numerically fragile!).
- **Householder QR** ($A = QR \\implies R\\mathbf{x} = Q^\\top\\mathbf{b}$) keeps condition number $\\kappa(A)$.
- **SVD** ($A = U\\Sigma V^\\top$) handles rank-deficient / collinear data cleanly and powers PCA.`,
        example: {
          title: 'Why Normal Equations Fail on Läuchli’s Matrix (vs Householder QR)',
          problem: 'Let $A = \\begin{pmatrix} 1 & 1 \\\\ \\varepsilon & 0 \\\\ 0 & \\varepsilon \\end{pmatrix}$ with $\\varepsilon = 10^{-9}$ in float64 ($\\epsilon_{\\text{mach}} \\approx 2.22 \\times 10^{-16}$). Show why forming $A^\\top A$ destroys rank while QR succeeds.',
          solution: `Analytically, $A$ has full column rank 2 with singular values $\\sigma_1 = \\sqrt{2 + \\varepsilon^2}$ and $\\sigma_2 = \\varepsilon$, so $\\kappa_2(A) \\approx \\sqrt{2}/\\varepsilon \\approx 1.41 \\times 10^9$ (well within float64 precision).
Forming the Normal Equations matrix gives:
$$A^\\top A = \\begin{pmatrix} 1 + \\varepsilon^2 & 1 \\\\ 1 & 1 + \\varepsilon^2 \\end{pmatrix}.$$
Because $\\varepsilon^2 = 10^{-18} < \\epsilon_{\\text{mach}}/2$, float64 rounds $1 + \\varepsilon^2$ to $1.0$, making $\\widehat{A^\\top A} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$ **numerically singular** ($\\kappa_2(A^\\top A) = \\kappa_2(A)^2 \\approx 2 \\times 10^{18}$). Householder QR and SVD operate directly on $A$ without squaring $\\varepsilon$, preserving ~7 accurate digits.`
        }
      },
      {
        heading: '5. Single-Variable Root-Finding & Numerical Optimization',
        body: `Implement Bisection, Fixed-Point, Newton-Raphson, Secant, and Brent’s method in Python (\`scipy.optimize.brentq\`). Extend to multivariate gradient descent and Newton/BFGS optimization for maximum likelihood & loss minimization.`
      },
      {
        heading: '6. Interpolation, Numerical Differentiation & Integration',
        body: `Construct Newton/Lagrange polynomials and piecewise **Cubic Splines** (\`scipy.interpolate.CubicSpline\`). Implement Composite Trapezoidal, Simpson’s, and adaptive Gaussian Quadrature (\`scipy.integrate.quad\`) with convergence-order verification.`
      }
    ],
    pitfalls: [
      'Solving ill-conditioned least-squares problems via Normal Equations $A^\\top A$ squares $\\kappa(A)$ — prefer QR or SVD (`np.linalg.lstsq`).',
      'Ignoring associativity when multiplying a chain of rectangular matrices (e.g., `(X @ X.T) @ v` vs `X @ (X.T @ v)`).'
    ]
  },
  {
    id: 'nus-cs2040',
    pillar: 'computing',
    pillarLabel: 'NUS CS · Level 2000 (4 Units)',
    requirementSlot: 'L2000 Numerical/CS Option (MA2213 OR DSA2102 OR CS2040/C/S)',
    code: 'CS2040 / CS2040C / CS2040S',
    title: 'Data Structures and Algorithms',
    subtitle: 'Asymptotics, Sorting, Linear ADTs, Hash Tables, Heaps, Balanced BSTs (AVL) & Graph Algorithms',
    difficulty: 'L2000 Pure CS',
    readMinutes: 40,
    prerequisites: ['CS1010 / CS1010S / CS1101S'],
    summary:
      'Complete pure NUS CS2040 syllabus: asymptotic complexity & recurrences, comparison & non-comparison sorting, hash tables, binary heaps, AVL trees, and graph algorithms (BFS/DFS, Dijkstra, Bellman-Ford, MST/UFDS).',
    sections: [
      {
        heading: '1. Asymptotic Analysis, Amortized Complexity & Master Theorem',
        body: `Formal definitions of $O, \\Omega, \\Theta$ for worst-case, average-case, and **amortized** complexity (e.g., dynamic array doubling = $O(1)$ amortized push). Solve divide-and-conquer recurrences $T(n) = aT(n/b) + f(n)$ via the **Master Theorem** and recursion trees.`,
        example: {
          title: 'Master Theorem Recurrences & Dynamic Array Amortized Cost',
          problem: '(a) Solve $T(n) = 4T(n/2) + n$ and $T(n) = 2T(n/2) + n$ via the Master Theorem. (b) Prove that $n$ pushes into a capacity-doubling dynamic array take $O(1)$ amortized time per push.',
          solution: `**(a)** Compare $f(n)$ against $n^{\\log_b a}$:
- $T(n) = 4T(n/2) + n$: $n^{\\log_2 4} = n^2$. Since $f(n) = n = O(n^{2-1})$, Case 1 gives $T(n) = \\Theta(n^2)$.
- $T(n) = 2T(n/2) + n$: $n^{\\log_2 2} = n$. Since $f(n) = \\Theta(n)$, Case 2 gives $T(n) = \\Theta(n \\log n)$ (Merge Sort).
**(b)** By aggregate analysis, starting from capacity $1$, doubling copies occur at sizes $1, 2, 4, \\dots, 2^k < n$. Total work over $n$ pushes is:
$$n + \\sum_{j=0}^{\\lfloor \\log_2(n-1) \\rfloor} 2^j < n + 2n = 3n \\implies \\text{amortized cost} < \\frac{3n}{n} = 3 = O(1).$$`
        }
      },
      {
        heading: '2. Sorting Algorithms & Comparison Lower Bound',
        body: `Decision-tree argument proves any comparison sort requires $\\Omega(n \\log n)$ comparisons in the worst case.
- **Merge Sort**: $O(n\\log n)$ worst-case, stable, $O(n)$ space.
- **Randomized Quick Sort**: $O(n\\log n)$ expected, in-place, unstable (3-way partitioning handles duplicates).
- **Counting Sort** ($O(n + k)$) & **Radix Sort** ($O(d(n + b))$): non-comparison sorting for bounded integer keys.`
      },
      {
        heading: '3. Linear ADTs (Lists, Stacks, Queues) & Hash Tables',
        body: `Compare contiguous arrays ($O(1)$ index) vs doubly-linked lists ($O(1)$ pointer splice/delete).
**Hash Tables**: $O(1)$ expected lookup/insert/delete via **Separate Chaining** or **Open Addressing** (linear/quadratic probing, double hashing) under Uniform Hashing Assumption and load-factor resizing ($\\alpha = n/m$).`
      },
      {
        heading: '4. Binary Heaps & Priority Queues',
        body: `Complete binary tree stored compactly in an array (children of $i$ at $2i+1, 2i+2$): $O(1)$ peek min/max, $O(\\log n)$ insert (bubble-up) & extract-min (bubble-down), and **$O(n)$ bottom-up heapify** (Floyd’s algorithm). Powers Heap Sort and Dijkstra’s algorithm.`
      },
      {
        heading: '5. Binary Search Trees & Self-Balancing AVL Trees',
        body: `Standard BST supports search, predecessor/successor, rank, and range queries in $O(h)$, but degrades to $O(n)$ on sorted input.
**AVL Trees** enforce balance factor $|h(L) - h(R)| \\le 1$ at every node using $O(1)$ rotations (LL, RR, LR, RL), strictly guaranteeing $h = O(\\log n)$ worst-case!`
      },
      {
        heading: '6. Graph Traversal, Shortest Paths, MST & Union-Find (UFDS)',
        body: `- **BFS** ($O(V+E)$): unweighted shortest paths. **DFS** ($O(V+E)$): cycle detection, DAG topological sort, Tarjan/Kosaraju SCCs.
- **Dijkstra** ($O((V+E)\\log V)$): non-negative edge weights. **Bellman-Ford** ($O(VE)$): handles negative weights & detects negative cycles. **Floyd-Warshall** ($O(V^3)$): all-pairs shortest paths.
- **UFDS** (path compression + union-by-rank): $O(\\alpha(V))$ amortized connectivity for **Kruskal’s MST** ($O(E\\log V)$); **Prim’s MST** ($O((V+E)\\log V)$).`,
        example: {
          title: 'Minimal Counterexample: Dijkstra Failure on a Negative Edge',
          problem: 'Construct a 3-vertex directed graph with a negative edge (and no negative cycle) where standard Dijkstra returns the wrong shortest path from $s$ to $t$, and verify that Bellman-Ford succeeds.',
          solution: `Take vertices $\\{s, a, t\\}$ with directed edges $s \\to t$ (weight $2$), $s \\to a$ (weight $3$), and $a \\to t$ (weight $-2$).
- **Dijkstra** pops $s$ ($d=0$), relaxes $d[t]=2$ and $d[a]=3$, then permanently settles $t$ first because $2 < 3$. When $a$ is settled next, $t$ is already finalized, missing the shorter path $s \\to a \\to t$ of total weight $3 + (-2) = 1$.
- **Bellman-Ford** relaxes all $|E|=3$ edges $|V|-1 = 2$ times: Pass 1 sets $d[t]=2, d[a]=3$; Pass 2 relaxes $a \\to t$ to recover the true shortest distance $d[t] = 1$.`
        }
      }
    ],
    pitfalls: [
      'Running Dijkstra on negative edge weights gives wrong answers — use Bellman-Ford.',
      'Forgetting to rehash when load factor approaches 1 degrades Hash Tables to $O(n)$.'
    ]
  },
  {
    id: 'nus-qf2103',
    pillar: 'computing',
    pillarLabel: 'NUS QF · Level 2000 (4 Units)',
    requirementSlot: 'L2000 QF Compulsory (QF2103)',
    code: 'QF2103',
    title: 'Computing for Quantitative Finance',
    subtitle: 'Vectorized NumPy, Pandas Financial Data, Corporate Actions, Calibration, Backtesting & Automated Trading',
    difficulty: 'L2000 QF Core',
    readMinutes: 35,
    prerequisites: ['CS1010S / Basic Python'],
    eli5:
      'Writing a Python `for` loop over a million stock prices is like stamping a million letters one by one by hand. **Vectorized NumPy** is a giant printing press that stamps all million numbers at once! The #1 mistake in coding a trading test is accidentally peeking at tomorrow’s newspaper (**lookahead bias**) — so we always shift our trading signal by 1 step so today’s decision only trades tomorrow’s move.',
    summary:
      'Complete NUS QF2103 syllabus: Python/NumPy/Pandas for financial data analytics, empirical data cleaning, numerical parameter calibration, vectorized vs event-driven backtesters, and automated trading pipelines.',
    sections: [
      {
        heading: '1. Vectorized NumPy & Broadcasting for Financial Matrices',
        body: `Replace slow Python loops with C/SIMD NumPy vector operations ($50\\times\\text{--}200\\times$ speedup): computing log-returns, rolling covariance matrices, Cholesky factors, and portfolio P&L matrices across thousands of instruments.`
      },
      {
        heading: '2. Financial Time-Series Processing in Pandas (Zero Lookahead)',
        body: `Resampling OHLCV bars cleanly (proper \`label='right', closed='right'\`), shifting signals by 1 bar (\`signal.shift(1) * returns\`), and joining asynchronous tick/quote/fundamental streams using \`pd.merge_asof(..., direction='backward')\`.`,
        example: {
          title: 'Quantifying Lookahead Bias from an Unshifted Trading Signal',
          problem: 'A daily close-to-close momentum signal is $s_t = \\text{sign}(r_t)$ computed from day-$t$ return $r_t$. Compare the buggy backtest P&L $\\sum s_t r_t$ against the valid lagged P&L $\\sum s_{t-1} r_t$ on daily returns $r = (+2\\%, -3\\%, +1\\%)$ with $s_0 = 0$.',
          solution: `- **Buggy (unshifted)** \`signal * returns\` illegally uses day-$t$’s close to trade day-$t$’s own return:
$$(+1)(+2\\%) + (-1)(-3\\%) + (+1)(+1\\%) = +6.0\\% \\quad \\text{(always } \\sum |r_t| \\ge 0\\text{!)}.$$
- **Valid (shifted)** \`signal.shift(1) * returns\` uses yesterday’s close $s_{t-1}$ to trade today’s return $r_t$:
$$(0)(+2\\%) + (+1)(-3\\%) + (-1)(+1\\%) = -4.0\\%.$$
Omitting \`.shift(1)\` turned a $-4.0\\%$ losing strategy into a mirage $+6.0\\%$ winner.`
        }
      },
      {
        heading: '3. Market Data Cleaning, Splits, Dividends & Survivorship Bias',
        body: `Compute signals on split- and dividend-adjusted prices while simulating order fills on unadjusted execution prices. Filter bad ticks/outliers, handle trading halts/holidays, and include delisted securities to eliminate survivorship bias.`
      },
      {
        heading: '4. Parameter Calibration & Constrained Optimization in SciPy',
        body: `Calibrate implied volatility surfaces, GARCH(1,1) MLE parameters, Nelson-Siegel yield curves, and constrained Markowitz/Risk-Parity weights ($w_i \\ge 0, \\sum w_i = 1$) using \`scipy.optimize.minimize\` (SLSQP / L-BFGS-B / CVXPY).`,
        example: {
          title: 'Minimum-Variance Portfolio Weights & Long-Only Feasibility',
          problem: 'Two assets have return covariance $\\Sigma = \\begin{pmatrix} 0.04 & 0.01 \\\\ 0.01 & 0.09 \\end{pmatrix}$. Compute the global minimum-variance weights $\\mathbf{w}^*$ subject to $\\mathbf{1}^\\top\\mathbf{w} = 1$, and check whether $w_i \\ge 0$ is binding.',
          solution: `Minimizing $\\frac{1}{2}\\mathbf{w}^\\top \\Sigma \\mathbf{w}$ subject to $\\mathbf{1}^\\top \\mathbf{w} = 1$ yields $\\mathbf{w}^* = \\frac{\\Sigma^{-1}\\mathbf{1}}{\\mathbf{1}^\\top \\Sigma^{-1}\\mathbf{1}}$.
With $\\det(\\Sigma) = 0.04(0.09) - 0.01^2 = 0.0035$:
$$\\Sigma^{-1}\\mathbf{1} = \\frac{1}{0.0035}\\begin{pmatrix} 0.09 - 0.01 \\\\ 0.04 - 0.01 \\end{pmatrix} = \\frac{1}{0.0035}\\begin{pmatrix} 0.08 \\\\ 0.03 \\end{pmatrix}.$$
Normalizing gives $w_1^* = \\frac{8}{11} \\approx 72.73\\%$ and $w_2^* = \\frac{3}{11} \\approx 27.27\\%$, with portfolio variance $\\sigma_p^2 = \\frac{0.0035}{0.11} \\approx 0.03182$ ($\\sigma_p \\approx 17.84\\% < \\sigma_1 = 20\\%$). Because both weights are strictly positive, the long-only bound $w_i \\ge 0$ is non-binding and SLSQP matches the closed-form optimum.`
        }
      },
      {
        heading: '5. Vectorized vs Event-Driven Backtester Architecture',
        body: `Use vectorized backtests for fast alpha discovery, and **Event-Driven Backtesters** (\`MarketEvent → SignalEvent → OrderEvent → FillEvent\`) to faithfully model order types, slippage, margin, and path-dependent stop-losses without lookahead.`
      },
      {
        heading: '6. Automated Algorithmic Trading & Execution Pipelines',
        body: `Connect signal engines to broker/exchange APIs (REST/WebSocket), enforce pre-trade risk checks (fat-finger price collars, max notional, kill switches), log every order/fill for slippage reconciliation, and test thoroughly in papertrading (just like our Papertrade Terminal!).`
      }
    ],
    pitfalls: [
      'Using `.bfill()` or full-sample `.mean()/.std()` leaks future prices into historical signals.',
      'Misaligned OHLCV resampling timestamps silently leak bar-closing prices at bar open.'
    ]
  },
  {
    id: 'nus-qf4102',
    pillar: 'computing',
    pillarLabel: 'NUS QF · Level 4000 (4 Units)',
    requirementSlot: 'L4000 QF Compulsory (QF4102)',
    code: 'QF4102',
    title: 'Financial Modelling & Computation',
    subtitle: 'Binomial/Trinomial Trees, Finite Difference PDEs, Monte Carlo SDEs, Variance Reduction, Quasi-MC & LSMC',
    difficulty: 'L4000 QF Core',
    readMinutes: 40,
    prerequisites: ['QF2103', 'MA2213 / DSA2102', 'QF3103'],
    labId: 'mc-lab',
    eli5:
      'When an option is too complicated for a neat textbook formula, we use computers! **Monte Carlo** is like rolling dice 100,000 times to simulate 100,000 alternate futures and taking the average payout. **Variance Reduction** (like pairing every lucky roll with an unlucky roll) lets us get the same answer with $10\\times$ fewer rolls! And **Finite Difference Grids** chop time and price into a giant chessboard and work backward square by square from expiry day to today.',
    summary:
      'Complete NUS QF4102 syllabus: multi-step tree lattices, Finite Difference PDE solvers, Monte Carlo SDE discretization, variance reduction, Sobol Quasi-MC, and Longstaff-Schwartz American/exotic option pricing.',
    sections: [
      {
        heading: '1. Multi-Step Binomial (CRR / Jarrow-Rudd) & Trinomial Trees',
        body: `Calibrate Cox-Ross-Rubinstein ($u = e^{\\sigma\\sqrt{\\Delta t}}, d = 1/u$) and Trinomial lattices to price European, American (checking $\\max(g(S), V_{\\text{cont}})$ at every node), and Barrier options (aligning lattice nodes to the barrier to eliminate oscillation error).`
      },
      {
        heading: '2. Finite Difference Lattices for the Black-Scholes PDE',
        body: `Transform $S \\to x = \\ln S$ to get constant-coefficient heat-like PDE on a $(x, t)$ mesh:
- **Explicit FDM**: fast but requires CFL stability bound $\\Delta t \\le (\\Delta x)^2 / \\sigma^2$.
- **Implicit FDM**: unconditionally stable; $O(N)$ tridiagonal Thomas solve.
- **Crank-Nicolson**: unconditionally stable AND $O((\\Delta t)^2 + (\\Delta x)^2)$ accurate (use Rannacher half-steps at expiry to damp payoff kinks!).`,
        example: {
          title: 'Explicit FDM CFL Stability Bound for Black-Scholes',
          problem: 'For the log-price Black-Scholes PDE $\\frac{\\partial V}{\\partial \\tau} = \\frac{1}{2}\\sigma^2 \\frac{\\partial^2 V}{\\partial x^2} + \\left(r - \\frac{1}{2}\\sigma^2\\right)\\frac{\\partial V}{\\partial x} - rV$ with $\\sigma = 40\\%$ and spatial step $\\Delta x = 0.02$, find the maximum stable time step $\\Delta t$ for Explicit FDM.',
          solution: `In Explicit FDM, the central grid weight is $1 - \\sigma^2 \\frac{\\Delta t}{(\\Delta x)^2} - r\\Delta t$. Von Neumann stability (and non-negative transition weights) requires the CFL bound:
$$\\frac{\\sigma^2 \\Delta t}{(\\Delta x)^2} \\le 1 \\implies \\Delta t \\le \\frac{(\\Delta x)^2}{\\sigma^2} = \\frac{0.02^2}{0.40^2} = \\frac{0.0004}{0.16} = 0.0025\\text{ yr}.$$
Thus Explicit FDM needs at least $1 / 0.0025 = 400$ time steps per year, and halving $\\Delta x$ quadruples the required steps — explaining why unconditionally stable **Crank-Nicolson** is preferred in production pricers.`
        }
      },
      {
        heading: '3. Monte Carlo SDE Discretization (Euler-Maruyama & Milstein)',
        body: `When no exact transition law exists (e.g., Heston, CEV, local vol), discretize $dX_t = a(X_t)dt + b(X_t)dW_t$:
- **Euler-Maruyama**: $X_{n+1} = X_n + a\\Delta t + b\\sqrt{\\Delta t}Z$ (strong order $0.5$, weak order $1.0$).
- **Milstein**: adds $\\frac{1}{2}b b'\\big((\\Delta W)^2 - \\Delta t\\big)$ to achieve strong order $1.0$. Standard MC error decays as $O(N^{-1/2})$.`
      },
      {
        heading: '4. Variance Reduction: Antithetic, Control Variates & Stratified',
        body: `- **Antithetic Variates**: pair $Z$ and $-Z$ to exploit negative correlation.
- **Control Variates**: $\\hat{Y}_{\\text{CV}} = Y - b^*(C - \\mu_C)$ with $b^* = \\text{Cov}(Y,C)/\\text{Var}(C)$ reduces variance to $(1 - \\rho^2)\\text{Var}(Y)$ (e.g., Geometric Asian control for Arithmetic Asian!).
- **Importance Sampling**: shift drift toward rare deep-OTM payoff regions and reweight by likelihood ratio.`,
        example: {
          title: 'Control Variate Variance Reduction for an Arithmetic Asian Call',
          problem: 'A Monte Carlo pricer pairs the Arithmetic Asian call payoff $Y$ with the Geometric Asian call payoff $C$ (known closed-form mean $\\mu_C$). If $\\text{Corr}(Y, C) = 0.99$, by what factor does the optimal control variate reduce variance and standard error?',
          solution: `With $\\hat{Y}_{\\text{CV}} = Y - b^*(C - \\mu_C)$ and $b^* = \\text{Cov}(Y, C)/\\text{Var}(C)$, unbiasedness holds ($\\mathbb{E}[\\hat{Y}_{\\text{CV}}] = \\mathbb{E}[Y]$) and variance shrinks to:
$$\\text{Var}(\\hat{Y}_{\\text{CV}}) = \\text{Var}(Y)(1 - \\rho_{Y,C}^2) = \\text{Var}(Y)(1 - 0.99^2) = 0.0199\\,\\text{Var}(Y).$$
Variance drops by $\\frac{1}{0.0199} \\approx 50.25\\times$ (equivalently $50\\times$ fewer paths for the same precision), and the Monte Carlo standard error shrinks by $\\sqrt{50.25} \\approx 7.09\\times$.`
        }
      },
      {
        heading: '5. Quasi-Monte Carlo (Sobol & Halton Low-Discrepancy Sequences)',
        body: `Replace pseudo-random draws with deterministic space-filling **Sobol / Halton** sequences (plus Brownian Bridge construction to put most variance in the first few dimensions), improving error convergence toward $O((\\ln N)^d / N)$.`
      },
      {
        heading: '6. Longstaff-Schwartz (LSMC) & Path-Dependent Exotics',
        body: `Price multi-asset **American options** via Monte Carlo by regressing discounted continuation values of **in-the-money** paths backward in time on polynomial basis functions (Laguerre/Chebyshev). Estimate Greeks cleanly via **Pathwise Derivatives** or **Likelihood Ratio Method** (instead of noisy bump-and-revalue).`
      }
    ],
    pitfalls: [
      'Using unshifted bump-and-revalue with different random seeds makes Monte Carlo Gamma explode — always use Common Random Numbers (CRN)!',
      'Regressing on ALL paths instead of only ITM paths in LSMC degrades the early-exercise boundary.'
    ]
  },
  {
    id: 'nus-qf4212',
    pillar: 'computing',
    pillarLabel: 'NUS QF / DSE · Level 4000 (4 Units)',
    requirementSlot: 'L4000 QF Elective (QF4205 / QF4211 / QF4212)',
    code: 'QF4212 / DSE4212',
    title: 'Data Science in FinTech',
    subtitle: 'Low-SNR Financial ML, Regularization, Tree Ensembles, Triple-Barrier, Purged CV & Credit/Fraud Risk',
    difficulty: 'L4000 Elective',
    readMinutes: 35,
    prerequisites: ['QF2103', 'ST3131'],
    eli5:
      'Teaching a computer to recognize cats in photos is easy because cats always look like cats. Teaching a computer to predict tomorrow’s stock price is like trying to hear a whisper in a roaring football stadium (**low signal-to-noise**)! If you let a huge AI memorize past data, it just memorizes stadium noise (**overfitting**). So financial ML uses strict leashes (**Ridge/Lasso regularization**), realistic trade labels (**Triple-Barrier**), and carefully separated test periods (**Purged CV**) so we don’t fool ourselves.',
    summary:
      'Complete NUS QF4212 / DSE4212 syllabus: financial feature engineering, regularized linear & tree ML under low SNR, triple-barrier & meta-labeling, purged cross-validation, and FinTech credit/fraud analytics.',
    sections: [
      {
        heading: '1. Financial ML Challenges: Low SNR & Non-Stationarity',
        body: `Financial returns are ~98% noise ($R^2 \\approx 0.005$ is strong) and shift across macro regimes. Use **fractional differentiation** to achieve stationarity while preserving long-memory price information, and avoid over-parameterized black-box models.`
      },
      {
        heading: '2. Regularized Linear Models: Ridge, Lasso & ElasticNet',
        body: `- **Ridge ($L_2$)**: shrinks correlated factor weights smoothly.
- **Lasso ($L_1$)**: induces exact sparsity for automated feature selection.
- **ElasticNet**: combines $\\lambda_1\\|\\boldsymbol{\\beta}\\|_1 + \\lambda_2\\|\\boldsymbol{\\beta}\\|_2^2$ to select groups of correlated alpha factors stably.`
      },
      {
        heading: '3. Gradient Boosted Trees (LightGBM / XGBoost) & Interpretability',
        body: `Shallow regularized GBDTs (\`max_depth = 3..5\`, strong L2 leaf penalty, column subsampling) excel at nonlinear interactions across tabular factor & order-book features. Diagnose true signal drivers via **SHAP values** and out-of-sample **Mean Decrease Accuracy (MDA)**.`
      },
      {
        heading: '4. Triple-Barrier Labeling & Meta-Labeling',
        body: `Label trades ($+1, -1, 0$) by whichever barrier hits first: profit-take $+k_1\\hat{\\sigma}_t$, stop-loss $-k_2\\hat{\\sigma}_t$, or vertical holding limit $T_{\\max}$. **Meta-Labeling** uses a primary economic model for trade direction and a secondary ML classifier to predict success probability for optimal bet sizing.`,
        example: {
          title: 'Triple-Barrier Levels & Meta-Labeling Expected Return',
          problem: 'A primary trend model enters long at $P_0 = 100$ with daily volatility $\\hat{\\sigma} = 1.5\\%$, symmetric barriers $k_1 = k_2 = 2$, and $T_{\\max} = 5$ days. (a) Find the horizontal price barriers. (b) If a meta-classifier predicts win probability $p = 0.62$, compute the expected trade return.',
          solution: `**(a)** Profit-take barrier: $P_{\\text{up}} = 100(1 + 2 \\times 0.015) = 103.00$ (label $+1$); stop-loss barrier: $P_{\\text{dn}} = 100(1 - 2 \\times 0.015) = 97.00$ (label $-1$). If neither is touched within 5 trading days, exit at the vertical barrier $t = 5$.
**(b)** Conditioned on hitting a horizontal barrier ($\\pm 3\\%$), the expected return is:
$$\\mathbb{E}[r] = p(+3\\%) + (1 - p)(-3\\%) = (2p - 1)(3\\%) = (0.24)(3\\%) = +0.72\\%.$$
Meta-labeling separates **direction** (primary signal) from **sizing** (scaling bet size with $2p - 1$ and passing whenever $p \\le 0.5$).`
        }
      },
      {
        heading: '5. Purged, Embargoed & Combinatorial Cross-Validation',
        body: `Eliminate overlapping-label leakage by **Purging** training samples overlapping test label horizons and **Embargoing** a buffer immediately after each test block. Use **Combinatorial Purged CV (CPCV)** to estimate the Probability of Backtest Overfitting (PBO).`,
        example: {
          title: 'Counting Purged & Embargoed Days for 5-Day Forward Labels',
          problem: 'A daily dataset has $T = 1000$ trading days ($t = 0, \\dots, 999$) with 5-day forward return labels $[t, t+5]$. If the test fold is $t \\in [400, 599]$ with a $1\\%$ post-test embargo ($10$ days), which training indices must be dropped?',
          solution: `- **Purging (pre-test overlap)**: any training index $t < 400$ whose label window $[t, t+5]$ reaches $t = 400$ leaks test returns: $t + 5 \\ge 400 \\implies t \\in [395, 399]$ ($5$ days removed).
- **Embargoing (post-test buffer)**: serial correlation in volatility and rolling features after $t = 599$ requires dropping the next $0.01 \\times 1000 = 10$ days: $t \\in [600, 609]$ ($10$ days removed).
The leak-free training set is $[0, 394] \\cup [610, 999]$ ($785$ days instead of $800$), preventing inflated out-of-sample Sharpe estimates.`
        }
      },
      {
        heading: '6. FinTech Credit Scoring, Fraud Detection & Model Risk',
        body: `Beyond alpha trading: logistic regression / GBDT **Probability of Default (PD)** scorecards evaluated via **AUC-ROC & KS statistic**, handling severe class imbalance in payment fraud (PR-AUC, focal loss, cost-sensitive thresholds), and fairness/explainability governance.`
      }
    ],
    pitfalls: [
      'Evaluating imbalanced fraud or trading classifiers on raw accuracy instead of PR-AUC / economic Sharpe hides catastrophic errors.',
      'Fitting scalers or PCA on the entire dataset before CV splits leaks future regime statistics.'
    ]
  }
];
