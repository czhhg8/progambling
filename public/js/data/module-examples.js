// Simple "Try It While Reading" Warm-Up Examples for All 21 NUS Modules
// Displayed inside every module read with a collapsible step-by-step solution.

export const MODULE_TRY_EXAMPLES = {
  'nus-ma1100': [
    {
      title: 'Warm-Up 1: Negating a Quantified Statement',
      problem: 'Write the logical negation of: "$\\forall x \\in \\mathbb{R},\\; \\exists y \\in \\mathbb{R}$ such that $x + y = 0$."',
      solution: 'Flip each quantifier and negate the predicate:\n$$\\exists x \\in \\mathbb{R},\\; \\forall y \\in \\mathbb{R},\\; x + y \\neq 0$$'
    },
    {
      title: 'Warm-Up 2: Checking Injectivity & Surjectivity',
      problem: 'Is $f: \\mathbb{Z} \\to \\mathbb{Z}$ given by $f(n) = 2n + 1$ injective? Is it surjective?',
      solution: '- **Injective? Yes**: $2n_1 + 1 = 2n_2 + 1 \\implies n_1 = n_2$.\n- **Surjective? No**: $2n + 1$ is always odd, so no integer $n$ maps to $y = 2$.'
    }
  ],
  'nus-ma2001': [
    {
      title: 'Warm-Up 1: Determinant & Invertibility',
      problem: 'For what values of $k$ is $A = \\begin{pmatrix} 2 & k \\\\ 4 & 6 \\end{pmatrix}$ invertible?',
      solution: '$\\det(A) = 2(6) - 4k = 12 - 4k$. $A$ is invertible iff $\\det(A) \\neq 0 \\iff k \\neq 3$.'
    },
    {
      title: 'Warm-Up 2: Quick Eigenvalue Check',
      problem: 'Find the eigenvalues of $B = \\begin{pmatrix} 4 & 1 \\\\ 0 & 7 \\end{pmatrix}$ without expanding a full quadratic.',
      solution: '$B$ is upper-triangular, so its eigenvalues are simply its diagonal entries: $\\lambda_1 = 4, \\; \\lambda_2 = 7$.'
    }
  ],
  'nus-ma2002': [
    {
      title: 'Warm-Up 1: Linear & Quadratic Taylor Approximation',
      problem: 'Write the degree-2 Taylor polynomial of $f(x) = \\ln(1 + x)$ around $x = 0$ and use it to estimate $\\ln(1.1)$.',
      solution: '$f(0)=0, f\'(0)=1, f\'\'(0)=-1$, so $P_2(x) = x - \\frac{1}{2}x^2$.\nAt $x = 0.1$: $\\ln(1.1) \\approx 0.1 - 0.005 = 0.095$ (true value $\\approx 0.09531$).'
    },
    {
      title: 'Warm-Up 2: Improper Integral',
      problem: 'Evaluate $\\int_0^\\infty e^{-3x}\\,dx$.',
      solution: '$$\\lim_{R\\to\\infty} \\left[-\\frac{1}{3}e^{-3x}\\right]_0^R = 0 - \\left(-\\frac{1}{3}\\right) = \\frac{1}{3}$$'
    }
  ],
  'nus-ma2101': [
    {
      title: 'Warm-Up 1: Positive Definiteness via Sylvester’s Criterion',
      problem: 'Check whether $A = \\begin{pmatrix} 3 & 2 \\\\ 2 & 2 \\end{pmatrix}$ is positive definite.',
      solution: 'Leading principal minors: $\\Delta_1 = 3 > 0$, $\\Delta_2 = 3(2) - 2^2 = 2 > 0$. Both are strictly positive, so $A$ is **positive definite**.'
    },
    {
      title: 'Warm-Up 2: Cauchy-Schwarz in $\\mathbb{R}^2$',
      problem: 'Verify $|\\mathbf{u}\\cdot\\mathbf{v}| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|$ for $\\mathbf{u} = (3, 4)^\\top$ and $\\mathbf{v} = (1, -2)^\\top$.',
      solution: '$|\\mathbf{u}\\cdot\\mathbf{v}| = |3 - 8| = 5$, while $\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\| = 5\\sqrt{5} \\approx 11.18 \\ge 5$.'
    }
  ],
  'nus-ma2104': [
    {
      title: 'Warm-Up 1: Gradient & Directional Derivative',
      problem: 'Let $f(x, y) = x^2 y + 3y$. Compute $\\nabla f(2, 1)$ and the directional derivative along the unit vector $\\mathbf{u} = (\\frac{3}{5}, \\frac{4}{5})$.',
      solution: '$\\nabla f = (2xy, x^2 + 3) \\implies \\nabla f(2, 1) = (4, 7)$.\n$D_{\\mathbf{u}} f(2, 1) = (4, 7) \\cdot (\\frac{3}{5}, \\frac{4}{5}) = \\frac{12 + 28}{5} = 8$.'
    },
    {
      title: 'Warm-Up 2: Simple Lagrange Multiplier',
      problem: 'Minimize $f(x, y) = x^2 + y^2$ subject to $x + y = 4$.',
      solution: '$\\nabla f = \\lambda \\nabla g \\implies (2x, 2y) = (\\lambda, \\lambda) \\implies x = y$. Plugging into $x + y = 4$ gives $x = y = 2$ and minimum value $f(2, 2) = 8$.'
    }
  ],
  'nus-ma2108': [
    {
      title: 'Warm-Up 1: Supremum vs Maximum',
      problem: 'Find $\\sup S$ and $\\inf S$ for $S = \\{1 - \\frac{1}{n} : n \\in \\mathbb{N}\\}$. Does $\\max S$ exist?',
      solution: '$\\inf S = 0$ (attained at $n=1$, so $\\min S = 0$). $\\sup S = 1$, but $1 \\notin S$, so $\\max S$ does **not** exist.'
    },
    {
      title: 'Warm-Up 2: Quick Series Convergence Check',
      problem: 'Does $\\sum_{n=1}^\\infty \\frac{1}{n^2 + 1}$ converge?',
      solution: 'Yes — by Comparison Test, $0 < \\frac{1}{n^2 + 1} < \\frac{1}{n^2}$, and the $p$-series $\\sum 1/n^2$ converges ($p = 2 > 1$).'
    }
  ],
  'nus-ma2116': [
    {
      title: 'Warm-Up 1: Bayes’ Rule',
      problem: 'A test for a condition (prevalence $1\\%$) has $99\\%$ sensitivity and $5\\%$ false-positive rate. If a person tests positive, what is $P(\\text{Condition} \\mid +)$?',
      solution: '$$P(C \\mid +) = \\frac{0.99 \\times 0.01}{0.99(0.01) + 0.05(0.99)} = \\frac{0.0099}{0.0594} = \\frac{1}{6} \\approx 16.7\\%$$'
    },
    {
      title: 'Warm-Up 2: Linearity of Expectation',
      problem: 'Roll two fair 6-sided dice. Find $\\mathbb{E}[X_1 + X_2]$ and $\\text{Var}(X_1 + X_2)$ (given $\\text{Var}(X_1) = 35/12$).',
      solution: '$\\mathbb{E}[X_1 + X_2] = 3.5 + 3.5 = 7$. Since rolls are independent, $\\text{Var}(X_1 + X_2) = \\frac{35}{12} + \\frac{35}{12} = \\frac{35}{6} \\approx 5.833$.'
    }
  ],
  'nus-ma3209': [
    {
      title: 'Warm-Up 1: Verifying a Contraction Mapping',
      problem: 'Show $T(x) = \\frac{1}{3}\\cos(x)$ is a contraction on $\\mathbb{R}$ and deduce $x = \\frac{1}{3}\\cos(x)$ has a unique solution.',
      solution: 'By MVT, $|T(x) - T(y)| = \\frac{1}{3}|\\cos x - \\cos y| \\le \\frac{1}{3}|x - y|$ with $c = 1/3 < 1$. Since $\\mathbb{R}$ is complete, Banach’s Theorem guarantees a unique fixed point.'
    },
    {
      title: 'Warm-Up 2: Open vs Closed Sets',
      problem: 'In $(\\mathbb{R}, |\\cdot|)$, is $[0, 1)$ open, closed, or neither?',
      solution: '**Neither**: $0 \\in [0, 1)$ has no open ball inside $[0, 1)$ (not open), and limit point $1 \\notin [0, 1)$ (not closed).'
    }
  ],
  'nus-ma3238': [
    {
      title: 'Warm-Up 1: Two-Step Markov Transition',
      problem: 'For $P = \\begin{pmatrix} 0.6 & 0.4 \\\\ 0.2 & 0.8 \\end{pmatrix}$, compute $P^{(2)}_{01}$ (probability of going from state 0 to state 1 in 2 steps).',
      solution: '$$P^{(2)}_{01} = P_{00}P_{01} + P_{01}P_{11} = (0.6)(0.4) + (0.4)(0.8) = 0.24 + 0.32 = 0.56$$'
    },
    {
      title: 'Warm-Up 2: Poisson Arrival Probability',
      problem: 'If $N(t)$ is a Poisson process with rate $\\lambda = 2$/min, find $P(N(3) = 0)$.',
      solution: '$N(3) \\sim \\text{Poisson}(2 \\times 3 = 6)$, so $P(N(3) = 0) = e^{-6} \\approx 0.00248$.'
    }
  ],
  'nus-st3131': [
    {
      title: 'Warm-Up 1: Interpreting VIF',
      problem: 'If regressing predictor $X_1$ on all other predictors yields $R_1^2 = 0.90$, compute $\\text{VIF}_1$ and interpret it.',
      solution: '$\\text{VIF}_1 = \\frac{1}{1 - 0.90} = 10$. The variance of $\\hat{\\beta}_1$ is inflated $10\\times$ (SE inflated $\\sqrt{10} \\approx 3.16\\times$) due to severe multicollinearity.'
    },
    {
      title: 'Warm-Up 2: Trace of the Hat Matrix',
      problem: 'In an OLS regression with $n = 100$ observations and $p = 5$ parameters (intercept + 4 predictors), what is $\\sum_{i=1}^{100} h_{ii}$?',
      solution: '$\\sum h_{ii} = \\text{tr}(H) = \\text{tr}(X(X^\\top X)^{-1}X^\\top) = \\text{tr}(I_p) = p = 5$.'
    }
  ],
  'nus-qf1100': [
    {
      title: 'Warm-Up 1: Continuous Discounting',
      problem: 'What is the present value of $\\$1{,}000$ received in 2 years at continuously compounded rate $r = 5\\%$?',
      solution: '$$\\text{PV} = 1000\\,e^{-0.05 \\times 2} = 1000\\,e^{-0.10} \\approx \\$904.84$$'
    },
    {
      title: 'Warm-Up 2: Put Price from Put-Call Parity',
      problem: 'Given $S_0 = 50, K = 50, r = 0\\%, T = 1$, and European Call $C = \\$4.20$, find the European Put price $P$.',
      solution: '$C - P = S_0 - Ke^{-rT} = 50 - 50 = 0 \\implies P = C = \\$4.20$.'
    }
  ],
  'nus-qf2104': [
    {
      title: 'Warm-Up 1: Risk-Neutral Probability',
      problem: 'In a 1-step binomial tree with $u = 1.15, d = 0.90$, and $e^{r\\Delta t} = 1.02$, compute the risk-neutral probability $q$.',
      solution: '$$q = \\frac{1.02 - 0.90}{1.15 - 0.90} = \\frac{0.12}{0.25} = 0.48$$'
    },
    {
      title: 'Warm-Up 2: Binary Kelly Fraction',
      problem: 'A coin pays even money ($b = 1$) with win probability $p = 0.55$. What is the Full Kelly fraction $f^*$?',
      solution: '$$f^* = \\frac{pb - q}{b} = 0.55 - 0.45 = 0.10 \\; (10\\% \\text{ of bankroll})$$'
    }
  ],
  'nus-qf3101': [
    {
      title: 'Warm-Up 1: Quoted Spread in Basis Points',
      problem: 'A stock is quoted $\\$200.00$ Bid / $\\$200.10$ Ask. Compute the bid-ask spread in basis points (bps).',
      solution: 'Mid $= \\$200.05$. Spread $= \\frac{0.10}{200.05} \\times 10{,}000 \\approx 5.00\\text{ bps}$.'
    },
    {
      title: 'Warm-Up 2: Parametric 95% 1-Day VaR',
      problem: 'A $\\$1\\text{M}$ portfolio has daily $\\mu = 0, \\sigma = 1\\%$. Compute 95% 1-day VaR ($z_{0.95} = 1.645$).',
      solution: '$\\text{VaR}_{0.95} = \\$1{,}000{,}000 \\times 1.645 \\times 0.01 = \\$16{,}450$.'
    }
  ],
  'nus-qf3103': [
    {
      title: 'Warm-Up 1: Quick Itô’s Lemma on $W_t^2$',
      problem: 'Apply Itô’s Lemma to $f(W_t) = W_t^2$ to find $d(W_t^2)$.',
      solution: '$f\'(x) = 2x, f\'\'(x) = 2$, so $d(W_t^2) = 2W_t\\,dW_t + \\frac{1}{2}(2)(dW_t)^2 = 2W_t\\,dW_t + dt$.'
    },
    {
      title: 'Warm-Up 2: OU Half-Life',
      problem: 'An Ornstein-Uhlenbeck spread has daily mean-reversion speed $\\theta = 0.05$. Find its half-life in days.',
      solution: '$$t_{1/2} = \\frac{\\ln 2}{0.05} \\approx \\frac{0.6931}{0.05} \\approx 13.9 \\text{ trading days}$$'
    }
  ],
  'nus-qf4103': [
    {
      title: 'Warm-Up 1: Delta-Hedging a Short Call',
      problem: 'You are SHORT 100 European call contracts (10,000 shares notional) with $\\Delta_{\\text{call}} = 0.60$. How many shares of stock must you buy or sell to be Delta-neutral?',
      solution: 'Short calls have $\\Delta = -10{,}000 \\times 0.60 = -6{,}000$. **Buy 6,000 shares** to reach net $\\Delta = 0$.'
    },
    {
      title: 'Warm-Up 2: Put Delta from Call Delta',
      problem: 'If a European Call has $\\Delta_{\\text{call}} = 0.65$ (non-dividend stock), what is $\\Delta_{\\text{put}}$ for the same strike and expiry?',
      solution: 'Differentiating Put-Call Parity $C - P = S - Ke^{-rT}$ gives $\\Delta_{\\text{put}} = \\Delta_{\\text{call}} - 1 = 0.65 - 1 = -0.35$.'
    }
  ],
  'nus-qf4205': [
    {
      title: 'Warm-Up 1: Spread Z-Score Signal',
      problem: 'A cointegrated spread has rolling mean $\\mu = 5.0$ and std $\\sigma = 1.5$. Today’s spread is $8.3$. Compute $z_t$ and state the trade direction.',
      solution: '$z_t = \\frac{8.3 - 5.0}{1.5} = +2.20 > 1.8 \\implies$ **Short the spread** (short $Y$, buy $\\beta X$).'
    },
    {
      title: 'Warm-Up 2: Volatility-Targeted Sizing',
      problem: 'You target $12\\%$ annualized volatility on an asset whose realized volatility is $24\\%$. What portfolio weight $w$ should you hold?',
      solution: '$w = \\frac{\\sigma_{\\text{target}}}{\\hat{\\sigma}} = \\frac{12\\%}{24\\%} = 0.50$ ($50\\%$ of equity).'
    }
  ],
  'nus-ma2213': [
    {
      title: 'Warm-Up 1: One Step of Newton-Raphson',
      problem: 'Starting from $x_0 = 2$, perform 1 Newton-Raphson step to solve $f(x) = x^2 - 3 = 0$.',
      solution: '$f(2) = 1, f\'(2) = 4 \\implies x_1 = 2 - \\frac{1}{4} = 1.75$ (true $\\sqrt{3} \\approx 1.73205$).'
    },
    {
      title: 'Warm-Up 2: Bisection Iteration Count',
      problem: 'Starting on $[0, 1]$, how many bisection steps guarantee error $\\le 10^{-3}$?',
      solution: 'We need $2^{-k} \\le 10^{-3} \\iff 2^k \\ge 1000$. Since $2^{10} = 1024$, **$k = 10$ iterations** suffice.'
    }
  ],
  'nus-cs2040': [
    {
      title: 'Warm-Up 1: Master Theorem Recurrence',
      problem: 'Solve $T(n) = 2T(n/2) + O(n)$ using the Master Theorem.',
      solution: '$a = 2, b = 2, \\log_b a = 1$, matching $f(n) = \\Theta(n^1)$ (Case 2) $\\implies T(n) = \\Theta(n \\log n)$ (Merge Sort).'
    },
    {
      title: 'Warm-Up 2: Binary Heap Operations',
      problem: 'What is the worst-case time complexity of inserting an element into a min-heap of size $n$ and peeking the minimum?',
      solution: 'Peek min: **$O(1)$** (root at index 0). Insert: **$O(\\log n)$** (append at leaf and bubble up).'
    }
  ],
  'nus-qf2103': [
    {
      title: 'Warm-Up 1: Spot the Lookahead Bug',
      problem: 'What is wrong with `df["ret"] = (df["close"] > df["close"].rolling(10).mean()) * df["close"].pct_change()`?',
      solution: 'The signal uses today’s `close` to trade today’s return! Fix by adding `.shift(1)` to the boolean signal.'
    },
    {
      title: 'Warm-Up 2: Annualizing Daily Volatility',
      problem: 'If `np.std(daily_returns) == 0.012`, what is the annualized volatility assuming 252 trading days?',
      solution: '$\\sigma_{\\text{ann}} = 0.012 \\times \\sqrt{252} \\approx 0.012 \\times 15.875 \\approx 19.05\\%$.'
    }
  ],
  'nus-qf4102': [
    {
      title: 'Warm-Up 1: Monte Carlo Error Scaling',
      problem: 'Your 10,000-path Monte Carlo estimate has standard error $\\$0.08$. How many paths are needed to reduce standard error to $\\$0.02$?',
      solution: 'Cutting error by $4\\times$ requires $4^2 = 16\\times$ more paths: $10{,}000 \\times 16 = 160{,}000$ paths.'
    },
    {
      title: 'Warm-Up 2: Control Variate Variance Reduction',
      problem: 'If your control variate has correlation $\\rho = 0.90$ with the target payoff, by what factor does variance shrink?',
      solution: 'Remaining variance fraction $= 1 - \\rho^2 = 1 - 0.81 = 0.19$, giving a $1/0.19 \\approx 5.26\\times$ speedup.'
    }
  ],
  'nus-st2132': [
    {
      title: 'Warm-Up 1: MLE of an Exponential Rate',
      problem: 'Given i.i.d. $X_1, \\dots, X_n \\sim \\text{Exp}(\\lambda)$ with $f(x; \\lambda) = \\lambda e^{-\\lambda x}$, find the MLE $\\hat{\\lambda}_{\\text{MLE}}$.',
      solution: 'Log-likelihood $\\ell(\\lambda) = n\\ln\\lambda - \\lambda\\sum X_i$. Setting $\\ell\'(\\lambda) = \\frac{n}{\\lambda} - \\sum X_i = 0$ yields $\\hat{\\lambda}_{\\text{MLE}} = \\frac{1}{\\bar{X}}$.'
    },
    {
      title: 'Warm-Up 2: Bias-Variance MSE Decomposition',
      problem: 'An estimator has $\\text{Bias}(\\hat{\\theta}) = 0.2$ and $\\text{Var}(\\hat{\\theta}) = 0.05$. Compute $\\text{MSE}(\\hat{\\theta})$.',
      solution: '$\\text{MSE} = \\text{Var} + \\text{Bias}^2 = 0.05 + 0.04 = 0.09$.'
    }
  ],
  'nus-ma3270': [
    {
      title: 'Warm-Up 1: Graph Laplacian Zero Eigenvalue',
      problem: 'For an undirected graph with adjacency $A$ and degree matrix $D$, verify that the all-ones vector $\\mathbf{1}$ is always an eigenvector of $L = D - A$ with eigenvalue $0$.',
      solution: 'Row $i$ of $A\\mathbf{1}$ sums the weights of edges incident to vertex $i$, which equals $D_{ii}$. Thus $(D - A)\\mathbf{1} = \\mathbf{0} = 0\\cdot\\mathbf{1}$.'
    },
    {
      title: 'Warm-Up 2: Gradient Descent Step on a Quadratic',
      problem: 'Take 1 gradient descent step from $x_0 = 4$ with learning rate $\\eta = 0.2$ on $f(x) = \\frac{1}{2}(x - 1)^2$.',
      solution: '$f\'(4) = 4 - 1 = 3 \\implies x_1 = 4 - 0.2(3) = 3.4$.'
    }
  ],
  'nus-qf4211': [
    {
      title: 'Warm-Up 1: Constant-Product AMM Swap ($xy = k$)',
      problem: 'A Uniswap pool holds $x = 100$ ETH and $y = 200{,}000$ USDC ($k = 2\\times 10^7$). Ignoring fees, how much USDC do you receive if you sell $\\Delta x = 25$ ETH into the pool?',
      solution: 'New ETH reserve $x\' = 125 \\implies y\' = \\frac{2\\times 10^7}{125} = 160{,}000$ USDC. You receive $\\Delta y = 200{,}000 - 160{,}000 = 40{,}000$ USDC (avg price $1{,}600$/ETH vs initial spot $2{,}000$/ETH due to slippage!).'
    },
    {
      title: 'Warm-Up 2: Impermanent Loss at $4\\times$ Price Move',
      problem: 'If ETH quadruples ($r = 4$) relative to USDC, compute the AMM Impermanent Loss $\\text{IL}(r) = \\frac{2\\sqrt{r}}{1+r} - 1$.',
      solution: '$\\text{IL}(4) = \\frac{2(2)}{1 + 4} - 1 = \\frac{4}{5} - 1 = -20\\%$ relative to simply holding 50/50.'
    }
  ],
  'nus-dsa2102': [
    {
      title: 'Warm-Up 1: Log-Sum-Exp Stability Trick',
      problem: 'Why does `np.log(np.exp(1000) + np.exp(1001))` overflow to `inf` in float64, and how do you fix it?',
      solution: '$e^{1000} > 1.8\\times 10^{308}$ (max float64). Factor out $m = 1001$: $1001 + \\ln(e^{-1} + 1) \\approx 1001.3133$ — zero overflow!'
    },
    {
      title: 'Warm-Up 2: Matrix Chain Multiplication Flops',
      problem: 'Given $X \\in \\mathbb{R}^{1000 \\times 10}$ and $\\mathbf{v} \\in \\mathbb{R}^{1000}$, which is faster: `(X @ X.T) @ v` or `X @ (X.T @ v)`?',
      solution: '`(X @ X.T) @ v` forms a $1000 \\times 1000$ matrix ($\\sim 10^7$ ops), whereas `X @ (X.T @ v)` only forms a $10$-vector ($\\sim 2\\times 10^4$ ops — **$500\\times$ faster**!).'
    }
  ],
  'nus-qf4212': [
    {
      title: 'Warm-Up 1: Triple-Barrier Outcome',
      problem: 'You enter a trade at $\\$100$ with profit barrier $\\$105$, stop-loss $\\$97$, and 5-day vertical barrier. Prices are $101, 96.5, 106$. What is the label?',
      solution: 'The lower stop-loss barrier ($97$) is touched FIRST on day 2 ($96.5$), so the label is **$-1$** (even though day 3 reached $106$).'
    },
    {
      title: 'Warm-Up 2: Why Not Accuracy Alone?',
      problem: 'A model has $70\\%$ win accuracy (+1% on wins) and $30\\%$ losses (−4% on losses). Is it profitable?',
      solution: 'Expected return per trade $= 0.70(+1\\%) + 0.30(-4\\%) = +0.7\\% - 1.2\\% = -0.5\\%$ (**losing strategy** despite 70% accuracy!).'
    }
  ]
};
