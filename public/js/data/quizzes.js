// NUS Math + Quantitative Finance Open-Ended Quizzes & Exam-Style Worked Problem Bank
// Every question requires working, proof, or mathematical/financial explanation.
import { EXTRA_MATH_DRILLS } from './quizzes-extra-math.js';
import { EXTRA_QF_COMP_DRILLS } from './quizzes-extra-qf-comp.js';
import { ALEVEL_DRILLS } from './quizzes-alevel.js';
import { TIERED_PRACTICE_H2 } from './practice-tiered-h2.js';
import { TIERED_PRACTICE_FM_H3 } from './practice-tiered-fm-h3.js';
import { PRACTICE_EXPANSION_ALEVEL } from './practice-expansion-alevel.js';
import { OLYMPIAD_DRILLS } from './quizzes-olympiad.js';

const BASE_OPEN_ENDED_DRILLS = [
  {
    id: 'oe-ma1100',
    pillar: 'math',
    moduleCode: 'MA1100',
    courseName: 'Basic Discrete Mathematics',
    question:
      'Prove that for every integer $n \\ge 1$, $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$. Show all steps of your proof clearly.',
    rubric:
      'Base case $n=1$ verified ($1 = 1\\cdot 2\\cdot 3/6$) (2 pts); Clear inductive hypothesis for $n=m$ (2 pts); Inductive step adding $(m+1)^2$, factoring $(m+1)/6$, and simplifying $2m^2 + 7m + 6 = (m+2)(2m+3)$ (6 pts).',
    modelSolution: `- **Base case ($n=1$)**: LHS $= 1^2 = 1$, RHS $= \\frac{1\\cdot 2\\cdot 3}{6} = 1$. Holds.
- **Inductive Hypothesis**: Assume $\\sum_{k=1}^m k^2 = \\frac{m(m+1)(2m+1)}{6}$ for some $m \\ge 1$.
- **Inductive Step**:
$$\\sum_{k=1}^{m+1} k^2 = \\frac{m(m+1)(2m+1)}{6} + (m+1)^2 = \\frac{m+1}{6}\\big(2m^2 + m + 6m + 6\\big) = \\frac{(m+1)(m+2)(2m+3)}{6}$$
By induction, the formula holds for all $n \\ge 1$.`
  },
  {
    id: 'oe-ma2001',
    pillar: 'math',
    moduleCode: 'MA2001',
    courseName: 'Linear Algebra I',
    question:
      'Let $A$ be an $m \\times n$ real matrix. Prove that $\\text{Null}(A^\\top A) = \\text{Null}(A)$, and deduce that $A^\\top A$ is invertible if and only if the columns of $A$ are linearly independent.',
    rubric:
      'Inclusion $\\text{Null}(A) \\subseteq \\text{Null}(A^\\top A)$ (2 pts); Reverse inclusion: $A^\\top A\\mathbf{x}=\\mathbf{0} \\implies \\mathbf{x}^\\top A^\\top A\\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0 \\implies A\\mathbf{x}=\\mathbf{0}$ (5 pts); Rank/invertibility deduction via Invertible Matrix Theorem (3 pts).',
    modelSolution: `1. If $\\mathbf{x} \\in \\text{Null}(A)$, then $A\\mathbf{x} = \\mathbf{0} \\implies A^\\top(A\\mathbf{x}) = \\mathbf{0}$, so $\\mathbf{x} \\in \\text{Null}(A^\\top A)$.
2. Conversely, if $A^\\top A\\mathbf{x} = \\mathbf{0}$, multiply on the left by $\\mathbf{x}^\\top$:
$$0 = \\mathbf{x}^\\top A^\\top A\\mathbf{x} = (A\\mathbf{x})^\\top (A\\mathbf{x}) = \\|A\\mathbf{x}\\|_2^2 \\implies A\\mathbf{x} = \\mathbf{0}$$
Thus $\\text{Null}(A^\\top A) = \\text{Null}(A)$.
3. Since $A^\\top A$ is $n \\times n$, it is invertible $\\iff \\text{Null}(A^\\top A) = \\{\\mathbf{0}\\} \\iff \\text{Null}(A) = \\{\\mathbf{0}\\} \\iff$ the columns of $A$ are linearly independent.`
  },
  {
    id: 'oe-ma2002',
    pillar: 'math',
    moduleCode: 'MA2002',
    courseName: 'Calculus',
    question:
      'Prove that $\\ln(1 + x) < x$ for all $x > 0$. Then determine whether the improper integral $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ converges or diverges for all $p \\in \\mathbb{R}$, showing full limit working.',
    rubric:
      'Apply MVT to $f(t)=\\ln(1+t)$ on $[0, x]$: $\\exists c \\in (0, x)$ with $\\frac{\\ln(1+x)}{x} = \\frac{1}{1+c} < 1$ (5 pts); Improper integral split into $p=1$ ($\\ln R \\to \\infty$) and $p \\neq 1$ ($\\frac{R^{1-p}-1}{1-p}$ converges iff $p > 1$) (5 pts).',
    modelSolution: `1. Let $f(t) = \\ln(1 + t)$ on $[0, x]$ ($x > 0$). By MVT, $\\exists c \\in (0, x)$ such that:
$$\\frac{\\ln(1+x) - \\ln(1)}{x - 0} = f'(c) = \\frac{1}{1 + c} < 1 \\implies \\ln(1 + x) < x$$
2. For $p = 1$: $\\lim_{R\\to\\infty}\\int_1^R x^{-1}dx = \\lim_{R\\to\\infty}\\ln R = \\infty$ (diverges).
For $p \\neq 1$: $\\lim_{R\\to\\infty}\\left[\\frac{x^{1-p}}{1-p}\\right]_1^R = \\lim_{R\\to\\infty}\\frac{R^{1-p} - 1}{1 - p}$, which converges to $\\frac{1}{p-1}$ iff $p > 1$ and diverges for $p \\le 1$.`
  },
  {
    id: 'oe-ma2101',
    pillar: 'math',
    moduleCode: 'MA2101',
    courseName: 'Linear Algebra II',
    question:
      'Prove that every eigenvalue of a real symmetric matrix $A = A^\\top$ is real, and that eigenvectors corresponding to distinct eigenvalues of $A$ are orthogonal.',
    rubric:
      'Real eigenvalues proof using complex conjugate inner product $\\bar{\\mathbf{v}}^\\top A\\mathbf{v}$ (5 pts); Orthogonality proof: $\\lambda_1 \\mathbf{v}_1^\\top \\mathbf{v}_2 = (A\\mathbf{v}_1)^\\top \\mathbf{v}_2 = \\mathbf{v}_1^\\top A\\mathbf{v}_2 = \\lambda_2 \\mathbf{v}_1^\\top \\mathbf{v}_2 \\implies (\\lambda_1 - \\lambda_2)\\mathbf{v}_1^\\top\\mathbf{v}_2 = 0$ (5 pts).',
    modelSolution: `1. Let $A\\mathbf{v} = \\lambda\\mathbf{v}$ ($\\mathbf{v} \\neq \\mathbf{0}$). Taking conjugate transpose: $\\overline{\\mathbf{v}}^\\top A\\mathbf{v} = \\lambda\\|\\mathbf{v}\\|^2$. Also, since $A = A^\\top = \\overline{A}^\\top$, $\\overline{\\mathbf{v}}^\\top A\\mathbf{v} = (\\overline{A\\mathbf{v}})^\\top \\mathbf{v} = \\bar{\\lambda}\\|\\mathbf{v}\\|^2$. Since $\\|\\mathbf{v}\\|^2 > 0$, $\\lambda = \\bar{\\lambda} \\in \\mathbb{R}$.
2. Let $A\\mathbf{v}_1 = \\lambda_1\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\lambda_2\\mathbf{v}_2$ with $\\lambda_1 \\neq \\lambda_2$:
$$\\lambda_1(\\mathbf{v}_1^\\top \\mathbf{v}_2) = (A\\mathbf{v}_1)^\\top \\mathbf{v}_2 = \\mathbf{v}_1^\\top A^\\top \\mathbf{v}_2 = \\mathbf{v}_1^\\top A\\mathbf{v}_2 = \\lambda_2(\\mathbf{v}_1^\\top \\mathbf{v}_2)$$
Thus $(\\lambda_1 - \\lambda_2)(\\mathbf{v}_1^\\top \\mathbf{v}_2) = 0 \\implies \\mathbf{v}_1^\\top \\mathbf{v}_2 = 0$.`
  },
  {
    id: 'oe-ma2104',
    pillar: 'math',
    moduleCode: 'MA2104',
    courseName: 'Multivariable Calculus',
    question:
      'Find the maximum and minimum values of $f(x, y, z) = x + 2y + 2z$ subject to the sphere constraint $x^2 + y^2 + z^2 = 9$. Show all working.',
    rubric:
      'Gradient equation $(1, 2, 2) = \\lambda(2x, 2y, 2z)$ (3 pts); Expressing $x = 1/(2\\lambda), y = 1/\\lambda, z = 1/\\lambda$ and substituting into $x^2+y^2+z^2=9$ to get $\\lambda = \\pm 1/2$ (4 pts); Evaluating points $(1, 2, 2)$ and $(-1, -2, -2)$ to obtain max $+9$ and min $-9$ (3 pts).',
    modelSolution: `Set $\\nabla f = \\lambda \\nabla g$: $(1, 2, 2) = 2\\lambda(x, y, z)$, so $x = \\frac{1}{2\\lambda}, y = \\frac{1}{\\lambda}, z = \\frac{1}{\\lambda}$ ($\\lambda \\neq 0$).
Substitute into $x^2 + y^2 + z^2 = 9$:
$$\\frac{1}{4\\lambda^2} + \\frac{1}{\\lambda^2} + \\frac{1}{\\lambda^2} = \\frac{9}{4\\lambda^2} = 9 \\implies \\lambda = \\pm \\frac{1}{2}$$
- At $\\lambda = +1/2$: $(x, y, z) = (1, 2, 2) \\implies f_{\\max} = 9$.
- At $\\lambda = -1/2$: $(x, y, z) = (-1, -2, -2) \\implies f_{\\min} = -9$.`
  },
  {
    id: 'oe-ma2108',
    pillar: 'math',
    moduleCode: 'MA2108',
    courseName: 'Mathematical Analysis I',
    question:
      'Determine the pointwise limit of $f_n(x) = x^n$ on $[0, 1]$, and prove rigorously whether the convergence is uniform on $[0, 1]$ and whether it is uniform on $[0, 1/2]$.',
    rubric:
      'Pointwise limit $f(x) = 0$ for $x \\in [0, 1)$ and $f(1) = 1$ (3 pts); Non-uniform on $[0, 1]$ because each $f_n$ is continuous while $f$ is discontinuous at $1$ (or $\\sup_{[0,1]}|f_n - f| = 1 \\not\\to 0$) (4 pts); Uniform on $[0, 1/2]$ because $\\sup_{[0,1/2]}|x^n - 0| = (1/2)^n \\to 0$ (3 pts).',
    modelSolution: `1. **Pointwise limit**: $f(x) = 0$ for $0 \\le x < 1$, and $f(1) = 1$.
2. **Not uniform on $[0, 1]$**: Each $f_n$ is continuous on $[0, 1]$, whereas $f$ is discontinuous at $x = 1$. Since uniform limits of continuous functions must be continuous, convergence is not uniform on $[0, 1]$.
3. **Uniform on $[0, 1/2]$**: $\\sup_{x \\in [0, 1/2]} |x^n - 0| = (1/2)^n \\to 0$ as $n \\to \\infty$, so $f_n \\to 0$ uniformly on $[0, 1/2]$.`
  },
  {
    id: 'oe-ma2116',
    pillar: 'math',
    moduleCode: 'MA2116 / ST2131',
    courseName: 'Probability',
    question:
      'Suppose $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$. Derive $\\mathbb{E}[e^X]$ and $\\text{Var}(e^X)$, showing all algebraic steps.',
    rubric:
      'Evaluate $M_X(1) = e^{\\mu + \\frac{1}{2}\\sigma^2}$ (3 pts); Evaluate $\\mathbb{E}[e^{2X}] = M_X(2) = e^{2\\mu + 2\\sigma^2}$ (3 pts); Compute $\\text{Var}(e^X) = \\mathbb{E}[e^{2X}] - (\\mathbb{E}[e^X])^2 = e^{2\\mu + \\sigma^2}(e^{\\sigma^2} - 1)$ (4 pts).',
    modelSolution: `- $\\mathbb{E}[e^X] = M_X(1) = e^{\\mu + \\frac{1}{2}\\sigma^2}$.
- $\\mathbb{E}[(e^X)^2] = \\mathbb{E}[e^{2X}] = M_X(2) = e^{2\\mu + 2\\sigma^2}$.
- $\\text{Var}(e^X) = e^{2\\mu + 2\\sigma^2} - e^{2\\mu + \\sigma^2} = e^{2\\mu + \\sigma^2}(e^{\\sigma^2} - 1)$.`
  },
  {
    id: 'oe-ma3209',
    pillar: 'math',
    moduleCode: 'MA3209',
    courseName: 'Metric and Topological Spaces',
    question:
      'State the Banach Fixed-Point (Contraction Mapping) Theorem on a complete metric space $(X, d)$, and explain why BOTH completeness of $X$ and the strict contraction constant $c < 1$ (not merely $d(Tx, Ty) < d(x, y)$) are essential — give a brief counterexample for each.',
    rubric:
      'Accurate theorem statement: complete $(X, d)$ and $d(Tx, Ty) \\le c\\,d(x, y)$ ($0 \\le c < 1$) implies unique fixed point $x^*$ (4 pts); Counterexample without completeness (e.g., $X=(0, 1], Tx = x/2$ has no fixed point in $X$) (3 pts); Counterexample for $d(Tx, Ty) < d(x, y)$ without $c < 1$ (e.g., $X=[1, \\infty), Tx = x + 1/x$) (3 pts).',
    modelSolution: `- **Theorem**: If $(X, d)$ is a nonempty complete metric space and $T: X \\to X$ satisfies $d(Tx, Ty) \\le c\\,d(x, y)$ for some $c \\in [0, 1)$, then $T$ has a unique fixed point $x^* = Tx^*$.
- **Why completeness matters**: On incomplete $X = (0, 1]$, $T(x) = x/2$ is a contraction ($c = 1/2$), yet its Cauchy iterates converge to $0 \\notin X$ (no fixed point).
- **Why $c < 1$ matters**: On complete $X = [1, \\infty)$, $T(x) = x + 1/x$ satisfies $|Tx - Ty| < |x - y|$ for all $x \\neq y$ (since $0 \\le T'(x) = 1 - 1/x^2 < 1$ on $[1, \\infty)$), yet $T(x) > x$ has no fixed point.`
  },
  {
    id: 'oe-ma3238',
    pillar: 'math',
    moduleCode: 'MA3238 / ST3236',
    courseName: 'Stochastic Processes I',
    question:
      'Explain the Reflection Principle for standard Brownian motion $W_t$ and use it to derive $P(M_t \\ge a)$ where $M_t = \\max_{0 \\le s \\le t} W_s$ and $a > 0$.',
    rubric:
      'Define stopping time $\\tau_a = \\inf\\{s \\ge 0 : W_s = a\\}$ (2 pts); Symmetry argument via reflection across $y=a$ after $\\tau_a$: $P(M_t \\ge a, W_t < a) = P(M_t \\ge a, W_t > a) = P(W_t > a)$ (5 pts); Final result $P(M_t \\ge a) = 2P(W_t \\ge a) = 2\\Phi(-a/\\sqrt{t})$ (3 pts).',
    modelSolution: `Let $\\tau_a = \\inf\\{s \\ge 0 : W_s = a\\}$. By the strong Markov property and symmetry of Brownian increments, reflecting a path across $y = a$ after $\\tau_a$ gives a measure-preserving bijection between paths hitting $a$ that end below $a$ and paths hitting $a$ that end above $a$:
$$P(M_t \\ge a) = P(M_t \\ge a, W_t \\ge a) + P(M_t \\ge a, W_t < a) = 2\\,P(W_t \\ge a) = 2\\,\\Phi\\!\\left(-\\frac{a}{\\sqrt{t}}\\right)$$`
  },
  {
    id: 'oe-st3131',
    pillar: 'math',
    moduleCode: 'ST3131',
    courseName: 'Regression Analysis',
    question:
      'In the linear regression model $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ ($\\mathbb{E}[\\boldsymbol{\\varepsilon}]=\\mathbf{0}, \\text{Cov}(\\boldsymbol{\\varepsilon})=\\sigma^2 I$), prove that the Hat Matrix $H = X(X^\\top X)^{-1}X^\\top$ is symmetric and idempotent, and derive $\\text{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(X^\\top X)^{-1}$.',
    rubric:
      'Symmetry $H^\\top = H$ and idempotence $H^2 = H$ proved cleanly (4 pts); Write $\\hat{\\boldsymbol{\\beta}} = (X^\\top X)^{-1}X^\\top \\mathbf{y}$ and apply $\\text{Cov}(A\\mathbf{y}) = A\\text{Cov}(\\mathbf{y})A^\\top$ (4 pts); Simplify to $\\sigma^2(X^\\top X)^{-1}$ (2 pts).',
    modelSolution: `1. $H^\\top = (X(X^\\top X)^{-1}X^\\top)^\\top = X((X^\\top X)^{-1})^\\top X^\\top = H$, and $H^2 = X(X^\\top X)^{-1}(X^\\top X)(X^\\top X)^{-1}X^\\top = H$.
2. Let $A = (X^\\top X)^{-1}X^\\top$. Then $\\hat{\\boldsymbol{\\beta}} = A\\mathbf{y}$, so:
$$\\text{Cov}(\\hat{\\boldsymbol{\\beta}}) = A(\\sigma^2 I)A^\\top = \\sigma^2 (X^\\top X)^{-1} X^\\top X (X^\\top X)^{-1} = \\sigma^2 (X^\\top X)^{-1}$$`
  },
  {
    id: 'oe-qf1100',
    pillar: 'finance',
    moduleCode: 'QF1100',
    courseName: 'Introduction to Quantitative Finance',
    question:
      'A non-dividend stock trades at $S_0 = \\$80$, risk-free rate $r = 4\\%$ (continuous), $T = 0.5$ yr. A European Call ($K = 80$) trades at $\\$6.20$ and Put ($K = 80$) trades at $\\$3.50$. Determine whether an arbitrage opportunity exists, showing your numerical working, and construct the exact riskless arbitrage portfolio if one exists.',
    rubric:
      'State $C - P = S_0 - Ke^{-rT}$ (2 pts); Compute $Ke^{-rT} = 80 e^{-0.02} \\approx 78.4159$ and theoretical $C - P \\approx 1.5841$ (3 pts); Compare with market $C - P = 6.20 - 3.50 = 2.70 > 1.5841$ (2 pts); Arbitrage trades: Sell Call, Buy Put, Buy Stock, Borrow $\\$78.42$ for instant riskless profit of $\\$1.1159$ (3 pts).',
    modelSolution: `Put-Call Parity requires $C - P = S_0 - K e^{-rT}$:
- Theoretical RHS: $80 - 80 e^{-0.04(0.5)} = 80 - 80(0.980199) = 80 - 78.4159 = \\$1.5841$.
- Market LHS: $C - P = 6.20 - 3.50 = \\$2.70 > \\$1.5841$ (Call is overpriced relative to Put).
- **Arbitrage (Conversion)**:
  1. Sell Call ($+\\$6.20$), Buy Put ($-\\$3.50$), Buy Stock ($-\\$80.00$), Borrow $\\$78.4159$ at 4%.
  2. Net cash today: $+6.20 - 3.50 - 80 + 78.4159 = +\\$1.1159$ riskless profit.
  3. At $T = 0.5$, portfolio $S_T + P_T - C_T = K = \\$80$ identically, exactly repaying the loan $78.4159 e^{0.02} = \\$80$.`
  },
  {
    id: 'oe-qf2104',
    pillar: 'finance',
    moduleCode: 'QF2104',
    courseName: 'Fundamentals of Quantitative Finance',
    question:
      'In a 1-step binomial model where $S_0$ moves to $S_0 u$ or $S_0 d$ ($d < e^{r\\Delta t} < u$), derive the replicating portfolio $(\\Delta, B)$ and the risk-neutral probability $q$ from scratch. Explain intuitively why the real-world up-probability $p$ does NOT appear in the option price.',
    rubric:
      'Replicating equations $\\Delta S_0 u + B e^{r\\Delta t} = V_u$ and $\\Delta S_0 d + B e^{r\\Delta t} = V_d$ (3 pts); Solving $\\Delta = (V_u - V_d)/(S_0(u-d))$ and substituting into $V_0 = \\Delta S_0 + B$ (4 pts); Obtaining $q = (e^{r\\Delta t} - d)/(u - d)$ and explaining no-arbitrage replication eliminates dependence on subjective/physical $p$ (3 pts).',
    modelSolution: `Match payoffs in both states with $\\Delta$ shares and $B$ in cash:
$$\\Delta S_0 u + B e^{r\\Delta t} = V_u, \\qquad \\Delta S_0 d + B e^{r\\Delta t} = V_d$$
Subtracting gives $\\Delta = \\frac{V_u - V_d}{S_0(u - d)}$ and $B = e^{-r\\Delta t}\\frac{u V_d - d V_u}{u - d}$.
By no-arbitrage, $V_0 = \\Delta S_0 + B$:
$$V_0 = e^{-r\\Delta t}\\!\\left(\\frac{e^{r\\Delta t} - d}{u - d} V_u + \\frac{u - e^{r\\Delta t}}{u - d} V_d\\right) = e^{-r\\Delta t}\\big(q V_u + (1-q)V_d\\big)$$
Because the option is **perfectly replicated** by trading the stock and cash in every state, its price is pinned down purely by hedging cost — regardless of whether you think $p = 0.2$ or $p = 0.9$.`
  },
  {
    id: 'oe-qf3101',
    pillar: 'finance',
    moduleCode: 'QF3101',
    courseName: 'Investment Instruments & Risk Management',
    question:
      'Define 95% Value at Risk ($\\text{VaR}_{0.95}$) and Expected Shortfall ($\\text{CVaR}_{0.95}$). Give a concrete intuition or counterexample showing why VaR fails sub-additivity (is NOT coherent) and why Basel III / quant desks rely on CVaR instead.',
    rubric:
      'Accurate mathematical definitions of VaR (quantile) and CVaR (conditional tail expectation beyond VaR) (4 pts); Counterexample or clear explanation of sub-additivity failure (e.g., two independent defaultable bonds with 4% default prob each: individual 95% VaR = 0, combined VaR > 0!) (4 pts); Mentioning VaR ignores tail severity beyond the cutoff (2 pts).',
    modelSolution: `- **$\\text{VaR}_\\alpha$**: minimum loss $L$ such that $P(\\text{Loss} > L) \\le 1 - \\alpha$.
- **$\\text{CVaR}_\\alpha$**: average loss conditional on exceeding VaR: $\\mathbb{E}[\\text{Loss} \\mid \\text{Loss} \\ge \\text{VaR}_\\alpha]$.
- **Sub-additivity Counterexample**: Consider two independent corporate bonds that each default with probability $4\\%$ (losing $\\$100$) and otherwise lose $\\$0$. At 95% confidence, each bond individually has $\\text{VaR}_{0.95} = \\$0$ (since $4\\% < 5\\%$). Yet holding both together has default probability $1 - 0.96^2 = 7.84\\% > 5\\%$, so $\\text{VaR}_{0.95}(A+B) = \\$100 > 0 + 0$! VaR penalizes diversification and ignores how bad losses get past the 5% tail; CVaR is sub-additive and captures extreme tail severity.`
  },
  {
    id: 'oe-qf3103',
    pillar: 'finance',
    moduleCode: 'QF3103',
    courseName: 'Advanced Mathematics in Quantitative Finance',
    question:
      'Compute $d(W_t^3)$ and use your result to express $\\int_0^T W_t^2\\,dW_t$. Then compute $\\text{Var}\\!\\left(\\int_0^T W_t\\,dW_t\\right)$.',
    rubric:
      'Apply Itô to $f(x)=x^3$: $f\'=3x^2, f\'\'=6x$, giving $d(W_t^3) = 3W_t^2 dW_t + 3W_t dt$ (4 pts); Rearrange $\\int_0^T W_t^2 dW_t = \\frac{1}{3}W_T^3 - \\int_0^T W_t dt$ (3 pts); Itô isometry $\\text{Var}(\\int_0^T W_t dW_t) = \\mathbb{E}[\\int_0^T W_t^2 dt] = \\int_0^T t\\,dt = \\frac{1}{2}T^2$ (3 pts).',
    modelSolution: `1. Let $f(x) = x^3$, so $f'(x) = 3x^2$ and $f''(x) = 6x$. By Itô’s Lemma with $(dW_t)^2 = dt$:
$$d(W_t^3) = 3W_t^2\\,dW_t + \\frac{1}{2}(6W_t)\\,dt = 3W_t^2\\,dW_t + 3W_t\\,dt$$
Integrating from $0$ to $T$ and rearranging:
$$\\int_0^T W_t^2\\,dW_t = \\frac{1}{3}W_T^3 - \\int_0^T W_t\\,dt$$
2. Since $\\int_0^T W_t\\,dW_t$ has mean $0$, Itô’s Isometry gives:
$$\\text{Var}\\!\\left(\\int_0^T W_t\\,dW_t\\right) = \\mathbb{E}\\!\\left[\\int_0^T W_t^2\\,dt\\right] = \\int_0^T \\mathbb{E}[W_t^2]\\,dt = \\int_0^T t\\,dt = \\frac{T^2}{2}$$`
  },
  {
    id: 'oe-qf4103',
    pillar: 'finance',
    moduleCode: 'QF4103',
    courseName: 'Mathematical Models of Financial Derivatives',
    question:
      'For a delta-hedged long option portfolio (assuming $r = 0$), derive the Gamma–Theta P&L identity $\\Delta \\Pi \\approx \\frac{1}{2}\\Gamma S^2(\\sigma_{\\text{real}}^2 - \\sigma_{\\text{imp}}^2)\\Delta t$. Explain why a long-gamma trader profits from big moves in *either* direction.',
    rubric:
      'Hedged P&L $\\Delta \\Pi = \\Delta V - \\Delta \\cdot \\Delta S \\approx \\Theta \\Delta t + \\frac{1}{2}\\Gamma (\\Delta S)^2$ (3 pts); Substitute Black-Scholes PDE at $r=0$: $\\Theta = -\\frac{1}{2}\\sigma_{\\text{imp}}^2 S^2 \\Gamma$ (4 pts); Substitute $(\\Delta S)^2 = \\sigma_{\\text{real}}^2 S^2 \\Delta t$ and factor out $\\frac{1}{2}\\Gamma S^2 \\Delta t$ + volatility intuition (3 pts).',
    modelSolution: `For a delta-hedged long option, first-order $\\Delta \\cdot \\Delta S$ cancels:
$$\\Delta \\Pi \\approx \\Theta\\,\\Delta t + \\frac{1}{2}\\Gamma (\\Delta S)^2$$
From the Black-Scholes PDE at $r = 0$ evaluated at implied vol $\\sigma_{\\text{imp}}$, $\\Theta = -\\frac{1}{2}\\sigma_{\\text{imp}}^2 S^2 \\Gamma$.
Meanwhile, realized variance over $\\Delta t$ is $(\\Delta S/S)^2 \\approx \\sigma_{\\text{real}}^2 \\Delta t$. Substituting both:
$$\\Delta \\Pi \\approx \\frac{1}{2}\\Gamma S^2\\left(\\sigma_{\\text{real}}^2 - \\sigma_{\\text{imp}}^2\\right)\\Delta t$$
Because $(\\Delta S)^2$ is squared, direction cancels — long gamma wins whenever realized volatility exceeds the implied volatility paid for the option.`
  },
  {
    id: 'oe-qf4205',
    pillar: 'finance',
    moduleCode: 'QF4205',
    courseName: 'Time Series & Systematic Alpha Trading',
    question:
      'You are running a cointegrated pairs strategy on `PG-CHIP` vs `PG-SEMI`. Walk through the exact mathematical pipeline from raw prices to trade signals (hedge ratio, spread, Z-score, half-life), and explain two real-world failure modes that can blow up a pairs trade.',
    rubric:
      'Rolling OLS / Kalman hedge ratio $\\beta_t$ and spread $S_t = Y_t - \\beta_t X_t - \\alpha_t$ (3 pts); Rolling Z-score entry/exit rules and OU half-life check $t_{1/2} = \\ln 2 / \\theta$ (3 pts); Two failure modes: structural break / regime shift (cointegration dies, e.g., M&A/fraud), short squeeze / borrow recall, or transaction costs exceeding fast spread width (4 pts).',
    modelSolution: `1. **Pipeline**: Estimate rolling OLS (or Kalman Filter) $\\hat{\\beta}_t$ on past window $W$ (no lookahead); construct spread $S_t = Y_t - \\hat{\\beta}_t X_t - \\hat{\\alpha}_t$; verify stationarity (ADF) and tradable OU half-life $t_{1/2} = \\ln(2)/\\hat{\\theta}$; trade Z-score $z_t = (S_t - \\hat{\\mu}_t)/\\hat{\\sigma}_t$ (short spread if $z_t > +1.8$, long if $z_t < -1.8$, exit near $0$).
2. **Failure Modes**:
   - **Structural Break**: M&A, earnings fraud, or competitive disruption permanently breaks cointegration — doubling down causes unbounded losses unless a hard $|z|$ or dollar stop-loss is enforced.
   - **Short-Leg Borrow / Squeeze Risk**: Hard-to-borrow fees or forced buy-ins on the short leg can wipe out small stat-arb spreads.`
  },
  {
    id: 'oe-qf2103',
    pillar: 'computing',
    moduleCode: 'QF2103',
    courseName: 'Computing for Quantitative Finance',
    question:
      'Spot ALL lookahead / data-leakage bugs in this Python snippet and write the corrected version with an explanation of each fix:\n```python\ndf = df.fillna(method="bfill")\ndf["z"] = (df["close"] - df["close"].mean()) / df["close"].std()\ndf["sig"] = -np.sign(df["z"])\ndf["pnl"] = df["sig"] * df["close"].pct_change()\n```',
    rubric:
      'Bug 1: `bfill` copies future prices into missing past bars -> use `ffill` (3 pts); Bug 2: global `.mean()/.std()` uses future prices -> use `.rolling(W)` or `.expanding()` (4 pts); Bug 3: `df["sig"]` not shifted by 1 bar -> use `df["sig"].shift(1)` (3 pts).',
    modelSolution: `Three severe lookahead bugs:
1. \`fillna(method="bfill")\` fills missing past values with *future* prices → use \`ffill()\`.
2. \`df["close"].mean()\` and \`.std()\` compute full-sample statistics using future data → use \`.rolling(W).mean()\` / \`.rolling(W).std()\`.
3. \`df["sig"] * pct_change()\` applies a signal computed from today's close to today's return → must \`.shift(1)\` the signal:
\`\`\`python
df = df.ffill()
roll = df["close"].rolling(20)
df["z"] = (df["close"] - roll.mean()) / roll.std()
df["sig"] = -np.sign(df["z"])
df["pnl"] = df["sig"].shift(1) * df["close"].pct_change()
\`\`\``
  },
  {
    id: 'oe-ma2213',
    pillar: 'computing',
    moduleCode: 'MA2213 / DSA2102',
    courseName: 'Numerical Analysis I',
    question:
      'For a simple root $x^*$ ($f(x^*) = 0, f\'(x^*) \\neq 0$), prove that Newton-Raphson $x_{k+1} = x_k - \\frac{f(x_k)}{f\'(x_k)}$ converges quadratically, and explain what happens to its convergence rate when $x^*$ is a double root ($f\'(x^*) = 0$).',
    rubric:
      'Expand $0 = f(x^*) = f(x_k) + f\'(x_k)(x^* - x_k) + \\frac{1}{2}f\'\'(\\xi_k)(x^* - x_k)^2$ (4 pts); Divide by $f\'(x_k)$ to obtain $e_{k+1} = \\frac{f\'\'(\\xi_k)}{2f\'(x_k)}e_k^2$ for $e_k = x_k - x^*$ (quadratic) (4 pts); Double root ($f\'(x^*)=0$) degrades convergence to linear with rate $1/2$ (2 pts).',
    modelSolution: `Let $e_k = x_k - x^*$. Expanding $0 = f(x^*)$ around $x_k$:
$$0 = f(x_k) - f'(x_k)e_k + \\frac{1}{2}f''(\\xi_k)e_k^2 \\implies e_{k+1} = e_k - \\frac{f(x_k)}{f'(x_k)} = \\frac{f''(\\xi_k)}{2f'(x_k)}e_k^2$$
Since $f'(x^*) \\neq 0$, $|e_{k+1}| \\approx C|e_k|^2$ (**quadratic convergence**). If $x^*$ is a root of multiplicity $m = 2$ ($f'(x^*) = 0$), L'Hôpital's rule gives $e_{k+1} \\approx \\frac{m-1}{m}e_k = \\frac{1}{2}e_k$ (only **linear** convergence).`
  },
  {
    id: 'oe-qf4102',
    pillar: 'computing',
    moduleCode: 'QF4102',
    courseName: 'Financial Modelling & Computation',
    question:
      'Compare **Monte Carlo simulation** vs **Crank-Nicolson Finite Difference (FDM)** for option pricing: explain their error convergence rates, how each scales with dimensionality $d$ (e.g., 1-stock American Put vs 20-stock Basket Option), and how Antithetic Variates reduce Monte Carlo variance.',
    rubric:
      'MC error $O(N^{-1/2})$ independent of $d$ vs FDM $O((\\Delta t)^2 + (\\Delta S)^2)$ suffering curse of dimensionality $O(M^d)$ (4 pts); Matching tool to problem: FDM ideal for 1D American Put, MC ideal for 20D Basket (3 pts); Antithetic proof: $\\text{Var}(\\frac{Y_+ + Y_-}{2}) = \\frac{1}{2}\\text{Var}(Y)(1 + \\rho) < \\frac{1}{2}\\text{Var}(Y)$ when $\\rho = \\text{Corr}(Y_+, Y_-) < 0$ (3 pts).',
    modelSolution: `- **Convergence & Dimensionality**:
  - **Monte Carlo**: Standard error is $O(N^{-1/2})$ regardless of dimension $d$ — ideal for a **20-stock Basket Option**.
  - **Crank-Nicolson FDM**: Unconditionally stable and second-order accurate $O((\\Delta t)^2 + (\\Delta S)^2)$ in 1D–2D (ideal for a **1D American Put** where early exercise is checked at every grid node), but grid size explodes exponentially as $O(M^d)$ (**curse of dimensionality**).
- **Antithetic Variates**: Pair $Z$ with $-Z$. For monotone payoffs, $\\rho = \\text{Corr}(Y(Z), Y(-Z)) < 0$, so:
$$\\text{Var}\\!\\left(\\frac{Y_+ + Y_-}{2}\\right) = \\frac{\\text{Var}(Y)}{2}(1 + \\rho) < \\frac{\\text{Var}(Y)}{2}$$
giving strictly lower variance than $2$ independent draws.`
  },
  {
    id: 'oe-cs2040',
    pillar: 'computing',
    moduleCode: 'CS2040',
    courseName: 'Data Structures and Algorithms',
    question:
      'Explain why Dijkstra’s shortest-path algorithm runs in $O((V + E)\\log V)$ with a binary heap, and construct a small 3-vertex directed graph with a negative edge weight (and no negative cycle) where Dijkstra returns the WRONG shortest path.',
    rubric:
      'Complexity breakdown: at most $V$ extract-min ($O(V\\log V)$) and $E$ relax/decrease-key ($O(E\\log V)$) (4 pts); Valid 3-vertex counterexample (e.g., $A\\to B$ weight 2, $A\\to C$ weight 5, $C\\to B$ weight $-4$: Dijkstra pops $B$ at 2 before relaxing via $C$ to $5 - 4 = 1$) (4 pts); Mention Bellman-Ford $O(VE)$ fixes negative edges (2 pts).',
    modelSolution: `1. **Complexity**: Each vertex is extracted from the min-heap at most once ($O(V\\log V)$) and each edge triggers at most one key decrease/push ($O(E\\log V)$), totaling $O((V+E)\\log V)$.
2. **Counterexample**: Vertices $A, B, C$ with directed edges $A \\to B$ (weight $+2$), $A \\to C$ (weight $+5$), and $C \\to B$ (weight $-4$). Dijkstra greedily pops and finalizes $B$ with distance $2$ before visiting $C$; later $A \\to C \\to B$ achieves true shortest distance $5 - 4 = 1$. Use **Bellman-Ford** ($O(VE)$) when negative edge weights exist.`
  },
  {
    id: 'oe-st2132',
    pillar: 'math',
    moduleCode: 'ST2132',
    courseName: 'Mathematical Statistics',
    question:
      'Given i.i.d. $X_1, \\dots, X_n \\sim \\mathcal{N}(\\mu, \\sigma^2)$ (both unknown), derive the MLEs $(\\hat{\\mu}_{\\text{MLE}}, \\hat{\\sigma}^2_{\\text{MLE}})$, prove $\\hat{\\sigma}^2_{\\text{MLE}}$ is biased, and compute its exact bias.',
    rubric:
      'Log-likelihood and partial derivatives giving $\\hat{\\mu} = \\bar{X}$ and $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$ (5 pts); Using $\\mathbb{E}[S^2] = \\sigma^2$ to show $\\mathbb{E}[\\hat{\\sigma}^2_{\\text{MLE}}] = \\frac{n-1}{n}\\sigma^2$, so bias $= -\\frac{\\sigma^2}{n}$ (5 pts).',
    modelSolution: `$\\ell(\\mu, \\sigma^2) = -\\frac{n}{2}\\ln(2\\pi\\sigma^2) - \\frac{1}{2\\sigma^2}\\sum(X_i - \\mu)^2$. Setting partials to $0$ gives $\\hat{\\mu} = \\bar{X}$ and $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(X_i - \\bar{X})^2 = \\frac{n-1}{n}S^2$. Since $\\mathbb{E}[S^2] = \\sigma^2$, $\\mathbb{E}[\\hat{\\sigma}^2_{\\text{MLE}}] = \\frac{n-1}{n}\\sigma^2$, giving bias $-\\frac{\\sigma^2}{n}$.`
  },
  {
    id: 'oe-ma3270',
    pillar: 'math',
    moduleCode: 'MA3270',
    courseName: 'Mathematics for Artificial Intelligence',
    question:
      'Prove that the Graph Laplacian $L = D - A$ of any undirected graph with non-negative edge weights $w_{ij} \\ge 0$ is symmetric positive semi-definite by expressing $\\mathbf{x}^\\top L\\mathbf{x}$ as a sum of squares, and interpret what $\\mathbf{x}^\\top L\\mathbf{x} = 0$ implies.',
    rubric:
      'Symmetry from $A=A^\\top, D$ diagonal (2 pts); Identity $\\mathbf{x}^\\top L\\mathbf{x} = \\frac{1}{2}\\sum_{i,j} w_{ij}(x_i - x_j)^2 \\ge 0$ (5 pts); $\\mathbf{x}^\\top L\\mathbf{x} = 0 \\iff x_i = x_j$ on every connected component (multiplicity of $\\lambda=0$ equals number of connected components) (3 pts).',
    modelSolution: `$$\\mathbf{x}^\\top L\\mathbf{x} = \\sum_i d_i x_i^2 - \\sum_{i,j} w_{ij} x_i x_j = \\frac{1}{2}\\sum_{i,j} w_{ij}(x_i - x_j)^2 \\ge 0$$
Thus $L \\succeq 0$, and $\\mathbf{x}^\\top L\\mathbf{x} = 0$ iff $x_i = x_j$ across every edge, meaning $\\mathbf{x}$ is constant on each connected component.`
  },
  {
    id: 'oe-qf4211',
    pillar: 'finance',
    moduleCode: 'QF4211 / DSE4211',
    courseName: 'Digital Currencies',
    question:
      'For a constant-product Automated Market Maker ($x \\cdot y = k$), derive the exact Impermanent Loss formula $\\text{IL}(r) = \\frac{2\\sqrt{r}}{1 + r} - 1$ when the relative price changes from $P_0$ to $P_1 = r P_0$, and explain why LPing resembles a short-gamma position.',
    rubric:
      'Relate reserves to price: $x(P) = \\sqrt{k/P}, y(P) = \\sqrt{kP}$, so pool value $V_{\\text{pool}}(P_1) = 2\\sqrt{k P_1} = 2\\sqrt{r}\\sqrt{kP_0}$ (4 pts); Hold value $V_{\\text{hold}} = x_0 P_1 + y_0 = (r + 1)\\sqrt{kP_0}$ (3 pts); Ratio $V_{\\text{pool}}/V_{\\text{hold}} - 1 = \\frac{2\\sqrt{r}}{1+r} - 1 \\le 0$ and concave payoff = short Gamma (3 pts).',
    modelSolution: `From $xy = k$ and $P = y/x$, we have $x = \\sqrt{k/P}$ and $y = \\sqrt{kP}$, so $V_{\\text{pool}}(P) = xP + y = 2\\sqrt{kP}$.
At $P_1 = rP_0$: $V_{\\text{pool}} = 2\\sqrt{r}\\sqrt{kP_0}$, while simply holding $(x_0, y_0)$ is worth $V_{\\text{hold}} = r x_0 P_0 + y_0 = (r + 1)\\sqrt{kP_0}$.
Thus $\\text{IL}(r) = \\frac{V_{\\text{pool}}}{V_{\\text{hold}}} - 1 = \\frac{2\\sqrt{r}}{1 + r} - 1 \\le 0$ (by AM-GM), a concave payoff that loses on large moves in either direction (short Gamma).`
  },
  {
    id: 'oe-dsa2102',
    pillar: 'computing',
    moduleCode: 'DSA2102',
    courseName: 'Essential Data Analytics Tools: Numerical Computation',
    question:
      'Explain why solving linear least squares $\\min_{\\mathbf{x}}\\|A\\mathbf{x} - \\mathbf{b}\\|_2$ via the Normal Equations $A^\\top A\\mathbf{x} = A^\\top\\mathbf{b}$ is numerically inferior to Householder QR factorization $A = QR$ when $A$ is ill-conditioned.',
    rubric:
      'Condition number of $A^\\top A$ is $\\kappa(A^\\top A) = \\kappa(A)^2$ (5 pts); If $\\kappa(A) = 10^8$, $\\kappa(A^\\top A) = 10^{16}$ destroys all float64 precision, whereas QR preserves $\\kappa(R) = \\kappa(A)$ and solves $R\\mathbf{x} = Q^\\top\\mathbf{b}$ stably (5 pts).',
    modelSolution: `Because $\\kappa_2(A^\\top A) = \\kappa_2(A)^2$, forming $A^\\top A$ squares the condition number — if $\\kappa(A) = 10^8$, then $\\kappa(A^\\top A) = 10^{16} \\approx 1/\\epsilon_{\\text{mach}}$, wiping out all 16 float64 digits! Householder QR keeps $\\kappa(R) = \\kappa(A)$ and solves $R\\mathbf{x} = Q^\\top\\mathbf{b}$ without squaring conditioning.`
  },
  {
    id: 'oe-qf4212',
    pillar: 'computing',
    moduleCode: 'QF4212',
    courseName: 'Data Science & ML in FinTech',
    question:
      'Explain why standard K-Fold Cross-Validation causes data leakage on multi-day financial return labels, and describe how **Purged & Embargoed K-Fold CV** and **Triple-Barrier Labeling** fix these issues.',
    rubric:
      'Leakage from overlapping return windows across train/test boundaries (3 pts); Purging removes training samples whose label window overlaps test fold + Embargoing drops buffer bars right after test fold (4 pts); Triple-Barrier sets upper profit-take, lower stop-loss, and vertical time limit for path-aware labels (3 pts).',
    modelSolution: `1. **Why K-Fold Leaks**: Multi-day financial labels (e.g., 10-day forward returns) overlap in time; shuffling observations puts strongly correlated overlapping intervals into both train and test folds, inflating OOS accuracy.
2. **Purging & Embargoing**: **Purging** removes any training sample whose label horizon overlaps the test set; **Embargoing** removes a buffer immediately following each test fold to block serial-correlation leakage.
3. **Triple-Barrier Labeling**: Labels each trade ($+1, -1, 0$) by whichever barrier is touched first — profit-take ($+k_1\\hat{\\sigma}_t$), stop-loss ($-k_2\\hat{\\sigma}_t$), or vertical expiry $T_{\\max}$ — capturing path risk and volatility scaling.`
  }
];

// Merge all open-ended drills in progression order:
// H2 Math (9758) -> H2 FM (9649) -> H3 Math (9820) -> NUS L1000 -> L2000 -> L3000 -> L4000
export const OPEN_ENDED_DRILLS = (() => {
  const extras = [...EXTRA_MATH_DRILLS, ...EXTRA_QF_COMP_DRILLS];
  const nusMerged = [];
  for (const base of BASE_OPEN_ENDED_DRILLS) {
    nusMerged.push(base);
    for (const ex of extras) {
      if (ex.moduleCode === base.moduleCode) nusMerged.push(ex);
    }
  }
  const getNusLevel = (code) => {
    const m = String(code || '').match(/(\d)\d{3}/);
    return m ? Number(m[1]) : 9;
  };
  const nusSorted = [...nusMerged].sort((a, b) => getNusLevel(a.moduleCode) - getNusLevel(b.moduleCode));

  const alevelOrder = { h2math: 1, h2fm: 2, h3math: 3 };
  const tierOrder = { technical: 1, intermediate: 2, prelim: 3 };
  const h2TopicOrder = {
    '9758-1': 1, '9758-2': 2, '9758-3': 3, '9758-4': 4, '9758-5': 5,
    '9758-6.1': 6, '9758-6.2': 7, '9758-6.3': 8, '9758-6.4': 9, '9758-6.5': 10, '9758-6.6': 11
  };
  const fmTopicOrder = {
    '9649-1': 1, '9649-2': 2, '9649-3': 3, '9649-4': 4,
    '9649-3.1': 5, '9649-3.2': 6, '9649-3.3': 7, '9649-3.4': 8
  };
  const h3TopicOrder = { '9820-1': 1, '9820-2': 2, '9820-3': 3, '9820-4': 4 };

  const normalizeDrill = (item, defaultTier = 'intermediate', defaultMarks = 6) => ({
    ...item,
    tier: item.tier || defaultTier,
    marks: Number(item.marks) > 0 ? Number(item.marks) : defaultMarks
  });

  const combinedALevel = [
    ...TIERED_PRACTICE_H2.map((q) => normalizeDrill(q, 'intermediate', 6)),
    ...TIERED_PRACTICE_FM_H3.map((q) => normalizeDrill(q, 'intermediate', 6)),
    ...PRACTICE_EXPANSION_ALEVEL.map((q) => normalizeDrill(q, 'intermediate', 6)),
    ...ALEVEL_DRILLS.map((q) => normalizeDrill(q, q.pillar === 'h3math' ? 'prelim' : 'intermediate', q.pillar === 'h3math' ? 8 : 6))
  ].sort((a, b) => {
    const pDiff = (alevelOrder[a.pillar] || 9) - (alevelOrder[b.pillar] || 9);
    if (pDiff !== 0) return pDiff;
    const tMap = a.pillar === 'h2math' ? h2TopicOrder : a.pillar === 'h2fm' ? fmTopicOrder : h3TopicOrder;
    const mDiff = (tMap[a.moduleCode] || 99) - (tMap[b.moduleCode] || 99);
    if (mDiff !== 0) return mDiff;
    return (tierOrder[a.tier] || 2) - (tierOrder[b.tier] || 2);
  });

  return [
    ...combinedALevel,
    ...OLYMPIAD_DRILLS.map((q) => normalizeDrill(q, 'prelim', 8)),
    ...nusSorted.map((q) => normalizeDrill(q, 'intermediate', 7))
  ];
})();

// Keep backwards-compatible export alias just in case
export const QUICK_QUIZZES = OPEN_ENDED_DRILLS;

// NUS Math + QF Exam-Style Worked-Answer Problems for Photo Upload / Typed Working + Vision AI Grading
export const WORKED_PROBLEMS = [
  {
    id: 'wp-ito-gbm',
    pillar: 'finance',
    moduleCode: 'QF3103',
    courseName: 'Advanced Math in QF',
    difficulty: 'L3000 Exam',
    title: 'Derive the Exact Solution of GBM via Itô’s Lemma',
    prompt: `An asset price $S_t$ follows Geometric Brownian Motion:
$$dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t, \\qquad S_0 > 0$$
1. Derive the SDE for $\\ln(S_t)$ step-by-step, showing all working clearly.
2. Integrate from $0$ to $T$ to obtain the closed-form formula for $S_T$.
3. Compute both $\\mathbb{E}[S_T]$ and $\\text{Median}(S_T)$, and explain financially why the median is strictly smaller than the mean when $\\sigma > 0$.`,
    rubric: `10 points total:
- Partial derivatives $f_t=0, f_S=1/S, f_{SS}=-1/S^2$ (2 pts)
- Correct Itô expansion with $(dS_t)^2 = \\sigma^2 S_t^2 dt$ yielding $d(\\ln S_t) = (\\mu - \\frac{1}{2}\\sigma^2)dt + \\sigma dW_t$ (3 pts)
- Integration & exponentiation to $S_T = S_0 \\exp((\\mu - \\frac{1}{2}\\sigma^2)T + \\sigma W_T)$ (2 pts)
- Correct $\\mathbb{E}[S_T] = S_0 e^{\\mu T}$ using MGF of Normal and $\\text{Median}(S_T) = S_0 e^{(\\mu - \\frac{1}{2}\\sigma^2)T}$ with volatility drag intuition (3 pts).`,
    referenceSolution: `1. Let $f(S) = \\ln S$. Then $f_t = 0$, $f_S = \\frac{1}{S}$, $f_{SS} = -\\frac{1}{S^2}$, and $(dS_t)^2 = \\sigma^2 S_t^2\\,dt$.
By Itô’s Lemma:
$$d(\\ln S_t) = \\left(\\mu - \\frac{1}{2}\\sigma^2\\right)dt + \\sigma\\,dW_t$$
2. Integrating from $0$ to $T$:
$$S_T = S_0 \\exp\\!\\left(\\left(\\mu - \\frac{1}{2}\\sigma^2\\right)T + \\sigma W_T\\right)$$
3. Since $W_T \\sim \\mathcal{N}(0, T)$, $\\mathbb{E}[e^{\\sigma W_T}] = e^{\\frac{1}{2}\\sigma^2 T}$, so $\\mathbb{E}[S_T] = S_0 e^{\\mu T}$, whereas $\\text{Median}(S_T) = S_0 e^{(\\mu - \\frac{1}{2}\\sigma^2)T} < \\mathbb{E}[S_T]$ due to multiplicative volatility drag and lognormal right-skew.`
  },
  {
    id: 'wp-qf2104-binomial',
    pillar: 'finance',
    moduleCode: 'QF2104',
    courseName: 'Fundamentals of QF',
    difficulty: 'L2000 Exam',
    title: 'Two-Period Binomial Tree Risk-Neutral Pricing & Delta Hedging',
    prompt: `A non-dividend stock currently trades at $S_0 = \\$100$. Over each of two 6-month periods ($\\Delta t = 0.5$), the stock either rises by $u = 1.2$ or falls by $d = 0.8$. Assume the risk-free rate is $r = 0\\%$ (so $e^{r\\Delta t} = 1$).
1. Compute the risk-neutral probability $q$.
2. Price a 1-year European Put option with strike $K = \\$100$ by backward induction on the 2-step tree.
3. Compute the initial hedge ratio $\\Delta_0$ (shares of stock needed to replicate the put at $t = 0$).`,
    rubric: `10 points total:
- Risk-neutral probability $q = (1 - 0.8)/(1.2 - 0.8) = 0.5$ (2 pts)
- Terminal stock prices $S_{uu}=144, S_{ud}=96, S_{dd}=64$ and put payoffs $P_{uu}=0, P_{ud}=4, P_{dd}=36$ (3 pts)
- Backward induction: $P_u = 2$, $P_d = 20$, $P_0 = \\$11$ (3 pts)
- Initial Delta $\\Delta_0 = (P_u - P_d)/(S_u - S_d) = (2 - 20)/(120 - 80) = -0.45$ (2 pts).`,
    referenceSolution: `1. $q = \\frac{1 - d}{u - d} = \\frac{1 - 0.8}{1.2 - 0.8} = 0.5$.
2. Stock tree: $S_u = 120, S_d = 80$; terminal $S_{uu} = 144, S_{ud} = 96, S_{dd} = 64$.
Put payoffs $\\max(100 - S_T, 0)$: $P_{uu} = 0, P_{ud} = 4, P_{dd} = 36$.
Backward induction ($e^{-r\\Delta t} = 1$): $P_u = 2, P_d = 20, P_0 = 0.5(2) + 0.5(20) = \\$11.00$.
3. Initial replicating delta: $\\Delta_0 = \\frac{2 - 20}{120 - 80} = -0.45$.`
  },
  {
    id: 'wp-markowitz-gmv',
    pillar: 'math',
    moduleCode: 'MA2104',
    courseName: 'Multivariable Calculus',
    difficulty: 'L2000 Exam',
    title: 'Global Minimum Variance Portfolio via Lagrange Multipliers',
    prompt: `Consider two risky assets with volatilities $\\sigma_1 = 20\\%$, $\\sigma_2 = 30\\%$, and correlation $\\rho = 0.25$.
1. Write down the $2 \\times 2$ covariance matrix $\\Sigma$.
2. Derive the Global Minimum Variance (GMV) weights $(w_1^*, w_2^*)$ subject to $w_1 + w_2 = 1$.
3. Compute the resulting minimum portfolio volatility $\\sigma_p^*$ and verify it is strictly lower than $\\min(\\sigma_1, \\sigma_2)$.`,
    rubric: `10 points total:
- Covariance matrix $\\Sigma = \\begin{pmatrix}0.04 & 0.015 \\\\ 0.015 & 0.09\\end{pmatrix}$ (2 pts)
- Correct Lagrangian & derivation $w_1^* = \\frac{\\sigma_2^2 - \\sigma_{12}}{\\sigma_1^2 + \\sigma_2^2 - 2\\sigma_{12}}$ (4 pts)
- Numerical weights $w_1^* = 75\\%, w_2^* = 25\\%$ (2 pts)
- Portfolio variance $0.03375$ and volatility $\\sigma_p^* \\approx 18.37\\% < 20\\%$ (2 pts).`,
    referenceSolution: `1. $\\sigma_1^2 = 0.04$, $\\sigma_2^2 = 0.09$, $\\sigma_{12} = 0.25(0.20)(0.30) = 0.015$.
2. $w_1^* = \\frac{0.09 - 0.015}{0.04 + 0.09 - 0.03} = 0.75, \\quad w_2^* = 0.25$.
3. $\\sigma_p^{*2} = 0.75^2(0.04) + 0.25^2(0.09) + 2(0.75)(0.25)(0.015) = 0.03375 \\implies \\sigma_p^* \\approx 18.37\\% < 20\\%$.`
  },
  {
    id: 'wp-bs-pde',
    pillar: 'finance',
    moduleCode: 'QF4103',
    courseName: 'Math Models of Derivatives',
    difficulty: 'L4000 Exam',
    title: 'Derive the Black-Scholes PDE via Delta Hedging',
    prompt: `Assume a non-dividend stock follows $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$ and the risk-free rate is $r$.
1. Construct the self-financing delta-hedged portfolio $\\Pi_t = V(S_t, t) - \\Delta S_t$.
2. Derive $dV(S_t, t)$ and choose $\\Delta$ to eliminate all stochastic $dW_t$ risk.
3. Apply the no-arbitrage condition $d\\Pi_t = r\\Pi_t\\,dt$ to derive the Black-Scholes PDE, and explain why $\\mu$ disappears.`,
    rubric: `10 points total:
- Portfolio setup $\\Pi = V - \\Delta S$ and $d\\Pi = dV - \\Delta dS$ (2 pts)
- Correct Itô expansion of $dV(S,t)$ (3 pts)
- Choosing $\\Delta = \\partial V / \\partial S$ to cancel $dW_t$ and $\\mu S_t$ (2 pts)
- Equating $d\\Pi = r(V - S V_S)dt$ to get $V_t + rS V_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0$ + intuition on $\\mu$ (3 pts).`,
    referenceSolution: `1. $\\Pi = V(S, t) - \\Delta S \\implies d\\Pi = dV - \\Delta\\,dS$.
2. By Itô’s Lemma and choosing $\\Delta = V_S$, both $dW_t$ and $\\mu S$ cancel:
$$d\\Pi = \\left(V_t + \\frac{1}{2}\\sigma^2 S^2 V_{SS}\\right)dt$$
3. No-arbitrage $d\\Pi = r\\Pi\\,dt = r(V - S V_S)dt$ rearranges cleanly to:
$$V_t + rS V_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0$$
The physical drift $\\mu$ vanishes because dynamic hedging replicates the payoff risklessly.`
  },
  {
    id: 'wp-ma3238-markov',
    pillar: 'math',
    moduleCode: 'MA3238',
    courseName: 'Stochastic Processes I',
    difficulty: 'L3000 Exam',
    title: 'Markov Chain Regime Switching & Stationary Distribution',
    prompt: `A market regime switches monthly between Low-Vol (State 0) and High-Vol Crisis (State 1) with transition matrix:
$$P = \\begin{pmatrix} 0.85 & 0.15 \\\\ 0.35 & 0.65 \\end{pmatrix}$$
1. If the market is in Low-Vol today, compute the probability it is in High-Vol exactly 2 months from now ($P^{(2)}_{01}$).
2. Solve $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$ to find the long-run stationary distribution $(\\pi_0, \\pi_1)$.
3. Compute the expected number of consecutive months the market remains in a High-Vol Crisis before returning to Low-Vol.`,
    rubric: `10 points total:
- Two-step transition $P^{(2)}_{01} = 0.85(0.15) + 0.15(0.65) = 0.225$ (3 pts)
- Stationary balance $0.15\\pi_0 = 0.35\\pi_1$ with $\\pi_0 + \\pi_1 = 1 \\implies \\pi_0 = 0.70, \\pi_1 = 0.30$ (4 pts)
- Geometric sojourn time in State 1 with exit prob $0.35$: $\\mathbb{E}[T_1] = 1/0.35 \\approx 2.86$ months (3 pts).`,
    referenceSolution: `1. $P^{(2)}_{01} = (0.85)(0.15) + (0.15)(0.65) = 0.1275 + 0.0975 = 0.225$.
2. $0.15\\pi_0 = 0.35\\pi_1$ with $\\pi_0 + \\pi_1 = 1 \\implies \\pi_1 = 0.30, \\pi_0 = 0.70$.
3. Sojourn time in Crisis is $\\text{Geometric}(0.35)$, so expected duration $= 1 / 0.35 \\approx 2.857$ months.`
  },
  {
    id: 'wp-ou-halflife',
    pillar: 'math',
    moduleCode: 'ST3131 / QF4205',
    courseName: 'Regression & Time Series',
    difficulty: 'L3000–4000',
    title: 'Pairs Trading Spread Half-Life & Z-Score Calculation',
    prompt: `You fit a discrete AR(1) regression to daily spread changes $\\Delta X_t = X_t - X_{t-1}$ of a cointegrated pair:
$$\\Delta X_t = 0.42 - 0.035\\,X_{t-1} + \\epsilon_t, \\qquad \\text{Std}(\\epsilon_t) = 0.80$$
1. Find the long-run equilibrium mean $\\mu$ of the spread $X_t$.
2. Estimate the mean-reversion speed $\\theta$ (per day) and half-life $t_{1/2}$ in trading days.
3. Compute the stationary standard deviation of $X_t$ and the Z-score if today’s spread is $X_t = 18.5$. Should you go long or short the spread?`,
    rubric: `10 points total:
- Long-run mean $\\mu = 0.42/0.035 = 12.0$ (2 pts)
- Mean reversion speed $\\theta \\approx 0.035$ (or $-\\ln(0.965) \\approx 0.0356$) and half-life $t_{1/2} = \\ln(2)/\\theta \\approx 19.5\\text{--}19.8$ days (3 pts)
- Stationary std $\\sigma_{\\text{stat}} = 0.80/\\sqrt{1 - 0.965^2} \\approx 3.05$ (3 pts)
- Z-score $z = (18.5 - 12.0)/3.05 \\approx +2.13 \\implies$ SHORT the spread (2 pts).`,
    referenceSolution: `1. $\\mu = 0.42 / 0.035 = 12.0$.
2. $\\theta = -\\ln(0.965) \\approx 0.03563$/day $\\implies t_{1/2} = \\ln(2)/0.03563 \\approx 19.45$ days.
3. $\\sigma_{\\text{stat}} = \\frac{0.80}{\\sqrt{1 - 0.965^2}} \\approx 3.05$, so $z = (18.5 - 12.0)/3.05 \\approx +2.13 > 2 \\implies$ **short the spread**.`
  },
  {
    id: 'wp-cholesky-3x3',
    pillar: 'math',
    moduleCode: 'MA2001 / MA2213',
    courseName: 'Linear Algebra & Numerical',
    difficulty: 'L2000 Exam',
    title: 'Compute a $3 \\times 3$ Cholesky Factorization by Hand',
    prompt: `A 3-asset portfolio has correlation matrix:
$$C = \\begin{pmatrix} 1 & 0.5 & 0.5 \\\\ 0.5 & 1 & 0.5 \\\\ 0.5 & 0.5 & 1 \\end{pmatrix}$$
1. Compute the lower-triangular Cholesky factor $L$ such that $C = L L^\\top$ (show all element-by-element equations).
2. Explain how you use $L$ with independent standard normals $(Z_1, Z_2, Z_3)$ to simulate one correlated daily return vector.`,
    rubric: `10 points total:
- Row 1: $L_{11} = 1$ (1 pt)
- Row 2: $L_{21} = 0.5$, $L_{22} = \\sqrt{3}/2 \\approx 0.8660$ (3 pts)
- Row 3: $L_{31} = 0.5$, $L_{32} = 1/(2\\sqrt{3}) \\approx 0.2887$, $L_{33} = \\sqrt{2/3} \\approx 0.8165$ (4 pts)
- Simulation step $\\boldsymbol{\\varepsilon} = L\\mathbf{z}$ and scaling by $\\sigma_i\\sqrt{\\Delta t}$ (2 pts).`,
    referenceSolution: `1. $L_{11}=1$; $L_{21}=1/2, L_{22}=\\sqrt{3}/2$; $L_{31}=1/2, L_{32}=1/(2\\sqrt{3}), L_{33}=\\sqrt{2/3}$.
2. Draw $\\mathbf{z} \\sim \\mathcal{N}(\\mathbf{0}, I_3)$, set $\\boldsymbol{\\varepsilon} = L\\mathbf{z}$, then $r_i = \\mu_i\\Delta t + \\sigma_i\\sqrt{\\Delta t}\\,\\varepsilon_i$.`
  },
  {
    id: 'wp-kelly-derivation',
    pillar: 'finance',
    moduleCode: 'QF2104',
    courseName: 'Fundamentals of QF',
    difficulty: 'L2000–3000',
    title: 'Derive the Binary & Continuous Kelly Criterion',
    prompt: `1. Each round you risk fraction $f \\in (0, 1)$ of bankroll: with $p = 0.6$ you win $+1.5$ times stake ($b = 1.5$); with $q = 0.4$ you lose your stake. Derive optimal $f^*$ by maximizing $\\mathbb{E}[\\ln(W_1/W_0)]$ and evaluate numerically.
2. For continuous excess return $\\mu - r = 8\\%$ and $\\sigma = 16\\%$, find $f^*$ from $g(f) = f(\\mu - r) - \\frac{1}{2}f^2\\sigma^2$ and prove Half-Kelly gives 75% of peak growth.`,
    rubric: `10 points total:
- Objective $G(f) = p\\ln(1 + bf) + q\\ln(1 - f)$ (2 pts)
- Derivative giving $f^* = (pb - q)/b = 1/3 \\approx 33.3\\%$ (5 pts)
- Continuous $f^* = 0.08/0.0256 = 3.125\\times$ and proof $g(f^*/2) = \\frac{3}{4}g(f^*)$ (3 pts).`,
    referenceSolution: `1. $G'(f) = \\frac{pb}{1+bf} - \\frac{q}{1-f} = 0 \\implies f^* = \\frac{pb-q}{b} = \\frac{0.9 - 0.4}{1.5} = \\frac{1}{3}$.
2. $f^* = \\frac{\\tilde{\\mu}}{\\sigma^2} = 3.125\\times$, and $g(f^*/2) = \\frac{3}{8}\\frac{\\tilde{\\mu}^2}{\\sigma^2} = \\frac{3}{4}g(f^*)$.`
  },
  {
    id: 'wp-mc-control-variate',
    pillar: 'computing',
    moduleCode: 'QF4102',
    courseName: 'Financial Modelling & Comp.',
    difficulty: 'L4000 Exam',
    title: 'Optimal Control Variate Variance Reduction Proof',
    prompt: `Estimate $\\theta = \\mathbb{E}[Y]$ via Monte Carlo using control variate $C$ with known exact mean $\\mathbb{E}[C] = \\mu_C$:
$$Y(b) = Y - b(C - \\mu_C)$$
1. Prove $Y(b)$ is unbiased for any constant $b$.
2. Derive the optimal $b^*$ minimizing $\\text{Var}(Y(b))$.
3. Express minimum variance in terms of $\\text{Var}(Y)$ and $\\rho = \\text{Corr}(Y, C)$, and calculate the speedup if $\\rho = 0.95$.`,
    rubric: `10 points total:
- Unbiasedness proof (2 pts)
- Variance expansion and derivative giving $b^* = \\text{Cov}(Y,C)/\\text{Var}(C)$ (4 pts)
- Minimum variance $= (1 - \\rho^2)\\text{Var}(Y)$ (2 pts)
- Speedup at $\\rho = 0.95$: $1/(1 - 0.95^2) \\approx 10.26\\times$ (2 pts).`,
    referenceSolution: `1. $\\mathbb{E}[Y(b)] = \\mathbb{E}[Y] - b(\\mu_C - \\mu_C) = \\theta$.
2. $\\frac{d}{db}[\\text{Var}(Y) - 2b\\text{Cov}(Y,C) + b^2\\text{Var}(C)] = 0 \\implies b^* = \\frac{\\text{Cov}(Y,C)}{\\text{Var}(C)}$.
3. $\\text{Var}(Y(b^*)) = (1 - \\rho^2)\\text{Var}(Y)$; at $\\rho = 0.95$, variance shrinks by $10.26\\times$.`
  }
];
