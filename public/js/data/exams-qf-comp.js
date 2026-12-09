// 13 Comprehensive 100-Mark Final Exams for NUS QF (7) & Computing/Numerical (6) Modules
// 5 × 20 Marks = 100 Marks each, aligned to NUSMods syllabi.

export const QF_COMP_EXAMS = {
  'nus-qf1100': {
    moduleId: 'nus-qf1100',
    code: 'QF1100',
    title: 'Introduction to Quantitative Finance',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Interest Theory & Annuities',
        prompt: `(a) [10m] Derive the present value of an $n$-period annuity paying $C$ at the end of each period at effective rate $i > 0$.\n(b) [10m] A loan of $\\$200{,}000$ is repaid in 10 equal annual installments at $5\\%$ effective annual interest. Compute the annual payment and total interest paid.`,
        solution: `(a) Geometric series $C\\sum_{k=1}^n (1+i)^{-k} = C\\frac{1 - (1+i)^{-n}}{i}$.\n(b) $C = \\frac{200000 \\times 0.05}{1 - 1.05^{-10}} \\approx \\$25{,}900.91$; total interest $= 10C - 200000 \\approx \\$59{,}009.15$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Bonds, Duration & Term Structure',
        prompt: `Zero-coupon spot rates (continuous) are $r(1) = 3\\%, r(2) = 4\\%, r(3) = 4.5\\%$.\n(a) [10m] Price a 3-year $\\$1{,}000$ face bond paying annual coupons of $\\$50$.\n(b) [10m] Compute the forward rates $f(1, 2)$ and $f(2, 3)$ and Macaulay Duration of a 3-year zero-coupon bond.`,
        solution: `(a) $P = 50e^{-0.03} + 50e^{-0.08} + 1050e^{-0.135} \\approx 48.52 + 46.16 + 917.40 = \\$1{,}012.08$.\n(b) $f(1,2) = 2(4\\%)-3\\% = 5\\%$, $f(2,3) = 3(4.5\\%)-2(4\\%) = 5.5\\%$; zero-coupon Macaulay Duration equals maturity $= 3.0$ years.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Forwards & Arbitrage',
        prompt: `A stock trades at $S_0 = \\$120$ paying a continuous dividend yield $q = 3\\%$, with $r = 5\\%$.\n(a) [10m] Compute the no-arbitrage 1-year forward price $F_0$.\n(b) [10m] If the market quotes $F_{\\text{mkt}} = \\$125$, construct the exact cash-and-carry arbitrage and compute the riskless profit at $T = 1$.`,
        solution: `(a) $F_0 = 120 e^{0.02} \\approx \\$122.424$.\n(b) Short forward at $\\$125$, borrow $120 e^{-0.03} = \\$116.453$ at 5% to buy $e^{-0.03}$ shares (reinvesting dividends grows to 1 share at $T=1$). Profit $= 125 - 122.424 = \\$2.576$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Put-Call Parity & Option Bounds',
        prompt: `(a) [10m] Prove European Put-Call Parity $C - P = S_0 - Ke^{-rT}$ by comparing two portfolios at $t = 0$ and $t = T$.\n(b) [10m] Show that for a butterfly spread ($+C(K-h) - 2C(K) + C(K+h)$), no-arbitrage requires $C(K) \\le \\frac{1}{2}(C(K-h) + C(K+h))$ (convexity in strike).`,
        solution: `(a) Portfolio A ($C + Ke^{-rT}$) and Portfolio B ($P + S_0$) both equal $\\max(S_T, K)$ at expiry $T$, so their prices must be equal at $t=0$.\n(b) Butterfly terminal payoff is $\\ge 0$ everywhere and strictly positive on $(K-h, K+h)$, so initial cost $\\ge 0$, proving convexity.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Option Spreads & Diversification',
        prompt: `(a) [10m] Sketch and write piecewise payoff & profit formulas for a Long Straddle at $K = 50$ ($C = \\$4, P = \\$3$), identifying both breakeven prices.\n(b) [10m] Two assets have $\\sigma_1 = 20\\%, \\sigma_2 = 30\\%$, $\\rho = -0.5$. Compute portfolio volatility for $w_1 = 0.6, w_2 = 0.4$ and verify diversification benefit.`,
        solution: `(a) Payoff $= |S_T - 50|$; Profit $= |S_T - 50| - 7$; breakevens at $S_T = 43$ and $S_T = 57$.\n(b) $\\sigma_p = \\sqrt{0.36(0.04) + 0.16(0.09) + 2(0.24)(-0.5)(0.06)} = \\sqrt{0.0144} = 12\\% < 0.6(20\\%)+0.4(30\\%)=24\\%$.`
      }
    ]
  },
  'nus-qf2104': {
    moduleId: 'nus-qf2104',
    code: 'QF2104',
    title: 'Fundamentals of Quantitative Finance',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Expected Utility & Risk Aversion',
        prompt: `(a) [10m] For CARA utility $U(W) = -e^{-\\alpha W}$ ($\\alpha > 0$) and $W \\sim \\mathcal{N}(\\mu, \\sigma^2)$, derive the Certainty Equivalent $CE$ and risk premium.\n(b) [10m] Compute $A(W)$ and $R(W)$ for log utility $U(W) = \\ln W$ and prove that a log-utility investor rejects any fair zero-mean gamble.`,
        solution: `(a) $\\mathbb{E}[U(W)] = -\\exp(-\\alpha\\mu + \\frac{1}{2}\\alpha^2\\sigma^2) = -e^{-\\alpha CE} \\implies CE = \\mu - \\frac{1}{2}\\alpha\\sigma^2$ (risk premium $= \\frac{1}{2}\\alpha\\sigma^2$).\n(b) $A(W) = 1/W, R(W) = 1$; strict concavity $\\implies \\mathbb{E}[\\ln(W + \\varepsilon)] < \\ln(\\mathbb{E}[W + \\varepsilon]) = \\ln W$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Markowitz Mean-Variance Frontier',
        prompt: `Given $\\boldsymbol{\\mu}$ and SPD covariance $\\Sigma$, derive the Global Minimum Variance portfolio $\\mathbf{w}_{\\text{GMV}}$ and the Max-Sharpe Tangency portfolio $\\mathbf{w}_{\\text{tan}}$ (with risk-free rate $r_f$).`,
        solution: `$\\mathbf{w}_{\\text{GMV}} = \\frac{\\Sigma^{-1}\\mathbf{1}}{\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{1}}$; maximizing $\\frac{\\mathbf{w}^\\top\\tilde{\\boldsymbol{\\mu}}}{\\sqrt{\\mathbf{w}^\\top\\Sigma\\mathbf{w}}}$ gives $\\mathbf{w}_{\\text{tan}} = \\frac{\\Sigma^{-1}(\\boldsymbol{\\mu} - r_f\\mathbf{1})}{\\mathbf{1}^\\top\\Sigma^{-1}(\\boldsymbol{\\mu} - r_f\\mathbf{1})}$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'CAPM & Factor Models',
        prompt: `(a) [10m] Derive the CAPM equation $\\mathbb{E}[r_i] = r_f + \\beta_i(\\mathbb{E}[r_m] - r_f)$ from the first-order tangency condition of the market portfolio.\n(b) [10m] Stock A has $\\mathbb{E}[r_A] = 12\\%, \\beta_A = 1.2$ ($r_f = 3\\%, \\mathbb{E}[r_m] = 9\\%$). Compute Jensen’s $\\alpha_A$ and construct a zero-beta arbitrage portfolio.`,
        solution: `(a) Marginal Sharpe of adding asset $i$ to tangency portfolio $M$ must be $0$, yielding $\\tilde{\\mu}_i / \\tilde{\\mu}_m = \\text{Cov}(r_i, r_m)/\\sigma_m^2 = \\beta_i$.\n(b) CAPM predicts $3 + 1.2(6) = 10.2\\% \\implies \\alpha_A = +1.8\\%$. Long $\\$1$ A, short $\\$1.20$ market, $+\\$0.20$ cash.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Kelly Criterion',
        prompt: `(a) [10m] Derive the binary Kelly fraction $f^* = \\frac{pb - q}{b}$ from $\\max_f \\mathbb{E}[\\ln(W_1/W_0)]$.\n(b) [10m] For continuous excess drift $\\mu - r = 9\\%$ and $\\sigma = 15\\%$, find $f^*$ and prove Half-Kelly gives 75% of peak log-growth with 25% of variance.`,
        solution: `(a) $G'(f) = \\frac{pb}{1+bf} - \\frac{q}{1-f} = 0 \\implies f^* = \\frac{pb-q}{b}$.\n(b) $f^* = 0.09/0.0225 = 4.0\\times$; $g(f^*/2) = \\frac{3}{4}g(f^*)$ while $(f^*/2)^2\\sigma^2 = \\frac{1}{4}(f^*)^2\\sigma^2$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Two-Period Binomial Pricing',
        prompt: `$S_0 = 100, u = 1.25, d = 0.80, r = 0\\%$ over 2 periods. Price a 2-period European Call ($K = 100$) AND an American Put ($K = 100$), checking early exercise at every node.`,
        solution: `$q = (1 - 0.80)/(1.25 - 0.80) = 4/9$. Terminal $S$: $156.25, 100, 64$. Call: $C_{uu}=56.25, C_{ud}=C_{dd}=0 \\implies C_0 = (4/9)^2(56.25) = \\$11.11$. American Put: $P_d^{\\text{cont}} = \\frac{5}{9}(36) = 20 = 100 - 80$ (indifferent), $P_u = 0 \\implies P_0 = \\frac{5}{9}(20) = \\$11.11$ (matches Put-Call Parity since $r=0$!).`
      }
    ]
  },
  'nus-qf3101': {
    moduleId: 'nus-qf3101',
    code: 'QF3101',
    title: 'Investment Instruments & Risk Management',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Cost of Carry & FX Covered Interest Parity',
        prompt: `(a) [10m] Spot USD/SGD is $1.30$, $r_{\\text{SGD}} = 3\\%$, $r_{\\text{USD}} = 5\\%$ (continuous). Compute the 1-year forward USD/SGD rate.\n(b) [10m] Explain contango vs backwardation in commodity futures via storage cost $u$ and convenience yield $y$.`,
        solution: `(a) $F_0 = 1.30 e^{(0.03 - 0.05)(1)} = 1.30 e^{-0.02} \\approx 1.2743$ SGD/USD.\n(b) $F_0 = S_0 e^{(r + u - y)T}$: contango ($F_0 > S_0$) when $r + u > y$; backwardation ($F_0 < S_0$) when high scarcity/convenience yield $y > r + u$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Interest Rate Swaps',
        prompt: `A 2-year annual-pay plain-vanilla Interest Rate Swap has notional $\\$10\\text{M}$. Zero-coupon discount factors are $P(0,1) = 0.96$ and $P(0,2) = 0.91$.\n(a) [12m] Compute the fair par swap fixed rate $s^*$.\n(b) [8m] Explain how to value the same swap 6 months later as $B_{\\text{float}} - B_{\\text{fix}}$.`,
        solution: `(a) $s^* = \\frac{1 - P(0,2)}{P(0,1) + P(0,2)} = \\frac{0.09}{1.87} \\approx 4.8128\\%$.\n(b) Fixed leg is a coupon bond paying $s^*N$; floating leg resets to par $N$ at every reset date, so between resets it equals $(N + c_{\\text{next}})P(t, T_1)$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Minimum-Variance Hedging',
        prompt: `(a) [10m] Derive $h^* = \\rho \\frac{\\sigma_S}{\\sigma_F}$ minimizing $\\text{Var}(\\Delta S - h\\Delta F)$.\n(b) [10m] A $\\$50\\text{M}$ equity portfolio has $\\beta = 1.3$. Index futures trade at $\\$250{,}000$ per contract. How many contracts must you short to reduce portfolio beta from $1.3$ to $0.5$?`,
        solution: `(a) $\\frac{d}{dh}(\\sigma_S^2 - 2h\\sigma_{SF} + h^2\\sigma_F^2) = 0 \\implies h^* = \\sigma_{SF}/\\sigma_F^2 = \\rho\\sigma_S/\\sigma_F$.\n(b) $N^* = (1.3 - 0.5)\\frac{50{,}000{,}000}{250{,}000} = 0.8 \\times 200 = 160$ contracts short.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Market Microstructure & Execution',
        prompt: `(a) [10m] In Glosten-Milgrom, $V \\in \\{90, 110\\}$ equally likely, informed fraction $\\alpha = 0.3$, noise traders buy/sell 50/50. Compute the equilibrium Bid, Ask, and spread.\n(b) [10m] Using Square-Root Impact $\\Delta P \\approx 0.7\\sigma\\sqrt{Q/V}$, compare impact of trading $Q = 1\\%$ vs $Q = 4\\%$ of daily volume.`,
        solution: `(a) $P(\\text{Buy}\\mid 110) = 0.65, P(\\text{Buy}\\mid 90) = 0.35 \\implies A = 0.65(110)+0.35(90)=\\$103$, $B = \\$97$, spread $= \\$6$.\n(b) $4\\times$ order size increases impact by $\\sqrt{4} = 2\\times$ (concave scaling).`
      },
      {
        num: 5,
        marks: 20,
        topic: 'VaR vs Expected Shortfall (CVaR)',
        prompt: `(a) [10m] For a standard normal loss $L \\sim \\mathcal{N}(0, 1)$, derive the exact closed-form Expected Shortfall $\\text{CVaR}_\\alpha = \\frac{\\phi(z_\\alpha)}{1 - \\alpha}$.\n(b) [10m] Give a counterexample proving VaR violates sub-additivity and explain why Basel III switched to CVaR.`,
        solution: `(a) $\\mathbb{E}[L \\mid L \\ge z_\\alpha] = \\frac{1}{1-\\alpha}\\int_{z_\\alpha}^\\infty x\\phi(x)dx = \\frac{[-\\phi(x)]_{z_\\alpha}^\\infty}{1-\\alpha} = \\frac{\\phi(z_\\alpha)}{1-\\alpha}$.\n(b) Two independent 4%-default bonds: individual 95% VaR = 0, combined default prob = 7.84% > 5% gives positive VaR > 0 + 0.`
      }
    ]
  },
  'nus-qf3103': {
    moduleId: 'nus-qf3103',
    code: 'QF3103',
    title: 'Advanced Mathematics in Quantitative Finance',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Quadratic Variation & Itô Isometry',
        prompt: `(a) [10m] Explain why $[W, W]_t = t$ implies $(dW_t)^2 = dt$ while a smooth $C^1$ function has zero quadratic variation.\n(b) [10m] Compute $\\mathbb{E}\\!\\left[\\left(\\int_0^T e^s\\,dW_s\\right)^2\\right]$ and $\\text{Cov}\\!\\left(\\int_0^T s\\,dW_s,\\; W_T\\right)$.`,
        solution: `(a) For $C^1$ $g$, $\\sum (g(t_{k+1})-g(t_k))^2 \\le \\max|g'|^2 \\sum(\\Delta t_k)^2 \\le C \\|\\Pi\\| T \\to 0$; for $W_t$, $\\mathbb{E}[(\\Delta W_k)^2] = \\Delta t_k$ sums to $t$ with variance $\\to 0$.\n(b) $\\int_0^T e^{2s}ds = \\frac{e^{2T}-1}{2}$; covariance $= \\int_0^T s\\cdot 1\\,ds = T^2/2$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Itô’s Lemma & GBM',
        prompt: `Given $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$:\n(a) [12m] Derive the exact closed-form solution for $S_T$.\n(b) [8m] Compute $d(S_t^p)$ for arbitrary constant $p \\in \\mathbb{R}$ and find $p \\neq 0$ such that $S_t^p$ is a martingale when $\\mu = r$.`,
        solution: `(a) $S_T = S_0\\exp((\\mu - \\frac{1}{2}\\sigma^2)T + \\sigma W_T)$.\n(b) $d(S_t^p) = pS_t^p(\\mu + \\frac{1}{2}(p-1)\\sigma^2)dt + p\\sigma S_t^p dW_t$; drift vanishes when $p = 1 - \\frac{2r}{\\sigma^2}$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Ornstein-Uhlenbeck SDE',
        prompt: `Solve $dX_t = \\theta(\\mu - X_t)\\,dt + \\sigma\\,dW_t$ explicitly, and derive its mean, variance, stationary distribution as $t \\to \\infty$, and half-life $t_{1/2}$.`,
        solution: `$X_t = X_0 e^{-\\theta t} + \\mu(1 - e^{-\\theta t}) + \\sigma\\int_0^t e^{-\\theta(t-s)}dW_s$; mean $X_0 e^{-\\theta t} + \\mu(1-e^{-\\theta t})$, var $\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t}) \\to \\mathcal{N}(\\mu, \\frac{\\sigma^2}{2\\theta})$, $t_{1/2} = \\ln(2)/\\theta$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Black-Scholes-Merton PDE Derivation',
        prompt: `Derive the Black-Scholes PDE $V_t + rSV_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0$ for a European derivative $V(S_t, t)$ on a non-dividend GBM stock, justifying every step rigorously.`,
        solution: `Set $\\Delta = V_S$ to cancel both $dW_t$ and $\\mu S$ terms in $d\\Pi = dV - \\Delta dS$; equate locally riskless $d\\Pi = (V_t + \\frac{1}{2}\\sigma^2 S^2 V_{SS})dt$ to $r(V - SV_S)dt$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Girsanov’s Theorem & Change of Numeraire',
        prompt: `(a) [10m] State Girsanov’s Theorem and prove that $e^{-rt}S_t$ is a $\\mathbb{Q}$-martingale under $dW_t^{\\mathbb{Q}} = dW_t^{\\mathbb{P}} + \\frac{\\mu - r}{\\sigma}dt$.\n(b) [10m] Derive the Black-Scholes pricing formula for a binary asset-or-nothing call paying $S_T\\mathbf{1}_{\\{S_T > K\\}}$ at maturity $T$.`,
        solution: `(a) Substituting gives $dS_t = rS_t dt + \\sigma S_t dW_t^{\\mathbb{Q}} \\implies d(e^{-rt}S_t) = \\sigma e^{-rt}S_t dW_t^{\\mathbb{Q}}$ (zero drift).\n(b) $V_0 = S_0 \\mathbb{Q}^S(S_T > K) = S_0 \\Phi(d_1)$ (directly explains the $S_0\\Phi(d_1)$ term in Black-Scholes!).`
      }
    ]
  },
  'nus-qf4103': {
    moduleId: 'nus-qf4103',
    code: 'QF4103',
    title: 'Mathematical Models of Financial Derivatives',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Feynman-Kac & Black-Scholes Formula',
        prompt: `Evaluate $C_0 = e^{-rT}\\mathbb{E}^{\\mathbb{Q}}[(S_T - K)^+]$ directly by integrating against the standard normal density to derive $C_0 = S_0\\Phi(d_1) - Ke^{-rT}\\Phi(d_2)$.`,
        solution: `Write $S_T = S_0 e^{(r-\\frac{1}{2}\\sigma^2)T + \\sigma\\sqrt{T}Z}$; event $S_T > K \\iff Z > -d_2$. Split into $S_0 e^{-\\frac{1}{2}\\sigma^2 T}\\int_{-d_2}^\\infty e^{\\sigma\\sqrt{T}z}\\phi(z)dz - Ke^{-rT}\\Phi(d_2)$ and complete the square to get $S_0\\Phi(d_1) - Ke^{-rT}\\Phi(d_2)$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Exact Greeks & Gamma-Theta Identity',
        prompt: `(a) [10m] Prove $S\\phi(d_1) = Ke^{-r\\tau}\\phi(d_2)$ and use it to derive exact formulas for $\\Delta_{\\text{call}}$ and $\\Gamma_{\\text{call}}$.\n(b) [10m] Derive the delta-hedged P&L identity $\\Delta\\Pi \\approx \\frac{1}{2}\\Gamma S^2(\\sigma_{\\text{real}}^2 - \\sigma_{\\text{imp}}^2)\\Delta t$ ($r=0$).`,
        solution: `(a) $\\phi(d_2)/\\phi(d_1) = e^{d_1\\sigma\\sqrt{\\tau} - \\frac{1}{2}\\sigma^2\\tau} = S/(Ke^{-r\\tau})$; hence $\\Delta = \\Phi(d_1)$, $\\Gamma = \\frac{\\phi(d_1)}{S\\sigma\\sqrt{\\tau}}$.\n(b) Combine $\\Delta\\Pi \\approx \\Theta\\Delta t + \\frac{1}{2}\\Gamma(\\Delta S)^2$ with BS PDE $\\Theta = -\\frac{1}{2}\\sigma_{\\text{imp}}^2 S^2\\Gamma$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'American Options & Optimal Stopping',
        prompt: `(a) [10m] Prove by no-arbitrage that an American Call on a non-dividend stock is never exercised early ($C_A = C_E$).\n(b) [10m] Explain why an American Put CAN be exercised early when $r > 0$, and state the smooth-pasting boundary conditions at $S^*(t)$.`,
        solution: `(a) $C_A \\ge C_E \\ge S_t - Ke^{-r(T-t)} > S_t - K$ for $r > 0, t < T$, so holding beats exercising.\n(b) Deep ITM put receives $K$ immediately to earn interest $rK$ rather than waiting; smooth-pasting: $P_A(S^*,t) = K - S^*$ and $\\partial_S P_A(S^*,t) = -1$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Path-Dependent Exotics',
        prompt: `(a) [10m] Price a Geometric-Average Asian Call with discrete monitoring $G = (\\prod_{i=1}^n S_{t_i})^{1/n}$ by finding the exact lognormal mean and variance of $\\ln G$ under $\\mathbb{Q}$.\n(b) [10m] State In-Out Parity for barrier options and explain why a Down-and-Out Call can have negative Vega near the barrier.`,
        solution: `(a) $\\ln G$ is a linear combination of Gaussian increments, hence normal with exact mean/var giving a closed-form BS-type formula.\n(b) $C_{\\text{DI}} + C_{\\text{DO}} = C_{\\text{vanilla}}$; higher vol increases knock-out probability near the barrier, lowering $C_{\\text{DO}}$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Stochastic Volatility & Short-Rate Models',
        prompt: `(a) [10m] Write the Heston SDEs and explain how $\\rho < 0$ creates equity implied volatility skew and $\\xi$ (vol-of-vol) creates smile curvature.\n(b) [10m] Compare Vasicek and CIR short-rate models, stating the Feller condition $2\\kappa\\theta \\ge \\sigma^2$ for CIR.`,
        solution: `(a) $dS = rSdt + \\sqrt{v}SdW^{(1)}, dv = \\kappa(\\theta-v)dt + \\xi\\sqrt{v}dW^{(2)}$; $\\rho < 0$ thickens left tail (skew), $\\xi$ thickens both tails (kurtosis/smile).\n(b) Vasicek allows negative rates (Gaussian); CIR has $\\sqrt{r_t}$ diffusion staying strictly positive iff $2\\kappa\\theta \\ge \\sigma^2$.`
      }
    ]
  },
  'nus-qf4205': {
    moduleId: 'nus-qf4205',
    code: 'QF4205',
    title: 'Time Series Analysis for Quantitative Finance',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Stationarity & ARMA',
        prompt: `For AR(1) $X_t = c + \\phi X_{t-1} + \\varepsilon_t$ ($\\varepsilon_t \\stackrel{\\text{i.i.d.}}{\\sim} (0, \\sigma^2)$, $|\\phi| < 1$):\n(a) [10m] Derive $\\mathbb{E}[X_t]$, $\\text{Var}(X_t)$, and autocorrelation $\\rho(h) = \\phi^{|h|}$.\n(b) [10m] Explain how ACF and PACF distinguish AR($p$) from MA($q$).`,
        solution: `(a) $\\mu = \\frac{c}{1-\\phi}$, $\\text{Var}(X_t) = \\frac{\\sigma^2}{1-\\phi^2}$, $\\gamma(h) = \\phi^h\\gamma(0) \\implies \\rho(h) = \\phi^{|h|}$.\n(b) AR($p$): ACF decays exponentially/sinusoidally, PACF cuts off after lag $p$. MA($q$): ACF cuts off after lag $q$, PACF decays.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Unit Roots & ADF Test',
        prompt: `(a) [10m] Show that a random walk $P_t = P_{t-1} + \\varepsilon_t$ is non-stationary (compute $\\text{Var}(P_t)$) while $\\Delta P_t$ is stationary.\n(b) [10m] Write the Augmented Dickey-Fuller regression, state $H_0$ vs $H_1$, and explain why standard Student-$t$ critical values are invalid.`,
        solution: `(a) $\\text{Var}(P_t) = t\\sigma^2$ grows linearly with $t$ (non-stationary); $\\Delta P_t = \\varepsilon_t$ is white noise.\n(b) $\\Delta X_t = \\alpha + \\gamma X_{t-1} + \\sum \\delta_i\\Delta X_{t-i} + \\varepsilon_t$; under $H_0: \\gamma=0$, the $t$-stat follows the left-skewed Dickey-Fuller distribution (more negative critical values).`
      },
      {
        num: 3,
        marks: 20,
        topic: 'GARCH(1,1) Volatility',
        prompt: `Given $\\sigma_t^2 = 2\\times 10^{-5} + 0.09 r_{t-1}^2 + 0.89 \\sigma_{t-1}^2$:\n(a) [10m] Compute unconditional daily & annualized volatility, and forecast $\\mathbb{E}[\\sigma_{t+5}^2 \\mid \\mathcal{F}_t]$ if $\\sigma_{t+1}^2 = 0.0016$.\n(b) [10m] Explain how GJR-GARCH captures the equity leverage effect.`,
        solution: `(a) $\\bar{\\sigma}^2 = 2\\times 10^{-5}/0.02 = 0.001$ (daily 3.16%, ann. 50.2%). $\\mathbb{E}[\\sigma_{t+k}^2] = \\bar{\\sigma}^2 + (0.98)^{k-1}(\\sigma_{t+1}^2 - \\bar{\\sigma}^2) = 0.001 + (0.98)^4(0.0006) \\approx 0.001553$.\n(b) Adds $\\gamma r_{t-1}^2 \\mathbf{1}_{\\{r_{t-1}<0\\}}$ so negative shocks increase variance more than positive shocks.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Cointegration & Pairs Trading',
        prompt: `Daily spread regression yields $\\Delta S_t = 0.30 - 0.05 S_{t-1} + \\varepsilon_t$ ($\\text{Std}(\\varepsilon_t) = 0.60$).\n(a) [10m] Find equilibrium mean $\\mu$, OU half-life $t_{1/2}$, and stationary std $\\sigma_{\\text{stat}}$.\n(b) [10m] Outline the Engle-Granger test and two failure modes of pairs trading.`,
        solution: `(a) $\\mu = 6.0$; $\\theta = -\\ln(0.95) \\approx 0.0513 \\implies t_{1/2} \\approx 13.5$ days; $\\sigma_{\\text{stat}} = 0.60/\\sqrt{1-0.95^2} \\approx 1.92$.\n(b) OLS $Y = \\alpha + \\beta X + u$, then ADF on $\\hat{u}_t$; failure modes: structural breaks (M&A/fraud) and short-squeeze/borrow fees.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Backtesting & Deflated Sharpe',
        prompt: `(a) [10m] A strategy reports $\\widehat{\\text{SR}} = 1.5$ over $T = 3$ years. Compute Lo’s SE and 95% CI.\n(b) [10m] Explain multiple-testing selection bias across $M = 100$ backtests and how the Deflated Sharpe Ratio corrects it.`,
        solution: `(a) $\\text{SE} = \\sqrt{(1 + 0.5(2.25))/3} = \\sqrt{0.7083} \\approx 0.842$; 95% CI $= [ -0.15, +3.15]$.\n(b) Expected max noise Sharpe grows as $\\sim \\sqrt{2\\ln M}$; DSR tests $\\widehat{\\text{SR}}$ against that inflated null benchmark while adjusting for skew/kurtosis.`
      }
    ]
  },
  'nus-qf4211': {
    moduleId: 'nus-qf4211',
    code: 'QF4211 / DSE4211',
    title: 'Digital Currencies',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Cryptography & Merkle Trees',
        prompt: `(a) [10m] Define pre-image resistance, second pre-image resistance, and collision resistance of a cryptographic hash function.\n(b) [10m] Explain how a Merkle tree enables $O(\\log N)$ SPV transaction inclusion proofs without downloading an entire block.`,
        solution: `(a) Pre-image: hard to invert $H(x)=y$; 2nd pre-image: given $x_1$, hard to find $x_2\\neq x_1$ with $H(x_1)=H(x_2)$; collision: hard to find ANY distinct pair with same hash.\n(b) Verifier only needs the $\\log_2 N$ sibling hashes along the path to recompute and match the block header's Merkle root.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Consensus & Double-Spend Security',
        prompt: `(a) [10m] Compare Bitcoin Proof-of-Work vs Ethereum Proof-of-Stake (security assumptions, finality, and slashing).\n(b) [10m] In Nakamoto’s double-spend model, if an attacker holds hash share $q = 0.20$ ($p = 0.80$), compute $(q/p)^z$ for $z = 6$ confirmations.`,
        solution: `(a) PoW secures via physical energy/ASIC cost (probabilistic finality); PoS secures via staked capital and deterministic economic slashing for equivocation.\n(b) $(0.20/0.80)^6 = (1/4)^6 = 1/4096 \\approx 0.024\\%$.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Constant-Product AMMs ($xy = k$)',
        prompt: `A pool holds $x = 50$ ETH and $y = 100{,}000$ USDC (fee $0.3\\%$, $k = 5\\times 10^6$).\n(a) [10m] Compute the USDC output when selling $\\Delta x = 10$ ETH into the pool (including the 0.3% input fee).\n(b) [10m] Derive $\\text{IL}(r) = \\frac{2\\sqrt{r}}{1+r} - 1$ and evaluate at $r = 2$.`,
        solution: `(a) Effective input $= 10(0.997) = 9.97$ ETH $\\implies x' = 59.97 \\implies y' = 5\\times 10^6 / 59.97 \\approx 83{,}375.02 \\implies \\Delta y \\approx 16{,}624.98$ USDC.\n(b) $\\text{IL}(2) = \\frac{2\\sqrt{2}}{3} - 1 \\approx -5.72\\%$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Stablecoins & MEV',
        prompt: `(a) [10m] Compare fiat-backed, crypto-overcollateralized, and algorithmic stablecoins, explaining the death-spiral mechanism in algorithmic designs.\n(b) [10m] Explain how a sandwich attack extracts MEV on a DEX and one protocol-level mitigation.`,
        solution: `(a) Algorithmic pegs rely on reflexive confidence in a volatile governance token; a small de-peg triggers minting of the volatile token, crashing its price and accelerating redemptions.\n(b) Attacker front-runs a victim swap to push price up, lets victim execute at worse slippage, then back-runs to sell at profit; mitigated by tight slippage limits, private RPCs, or batch auctions.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Perpetual Futures & Crypto Quant',
        prompt: `(a) [10m] Explain how perpetual futures funding rates anchor perp price to spot, and construct a delta-neutral cash-and-carry trade when funding is $+0.03\\%$ per 8 hours (compute annualized yield).\n(b) [10m] Describe two statistical features unique to 24/7 crypto return series.`,
        solution: `(a) Positive funding means longs pay shorts; buy spot + short equal notional perp to collect $0.03\\% \\times 3 \\times 365 = 32.85\\%$ annualized (minus borrow/rebalance risk).\n(b) Extreme kurtosis/jump-diffusion shocks, regime-shifting volatility clustering, and weekend liquidity gaps.`
      }
    ]
  },
  'nus-ma2213': {
    moduleId: 'nus-ma2213',
    code: 'MA2213',
    title: 'Numerical Analysis I',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 11,
        topic: 'Floating-Point & Conditioning',
        prompt: `(a) [5m] Explain catastrophic cancellation and rewrite $f(x) = \\frac{1 - \\cos x}{x^2}$ into a stable form for $x \\approx 0$.\n(b) [6m] For $A = \\begin{pmatrix}1 & 1 \\\\ 1 & 1.001\\end{pmatrix}$, compute $\\kappa_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$.`,
        solution: `(a) [5m] Subtracting two nearly equal floating-point numbers ($1$ and $\\cos x$ for $x \\approx 0$) cancels leading significant digits. Using $1 - \\cos x = 2\\sin^2(x/2)$ gives $f(x) = \\frac{2\\sin^2(x/2)}{x^2}$, avoiding subtraction.\n(b) [6m] $\\|A\\|_\\infty = 2.001$; $A^{-1} = 1000\\begin{pmatrix}1.001&-1\\\\-1&1\\end{pmatrix} \\implies \\|A^{-1}\\|_\\infty = 2001 \\implies \\kappa_\\infty(A) = 4004.001 \\approx 4004$.`
      },
      {
        num: 2,
        marks: 11,
        topic: 'Root-Finding Convergence',
        prompt: `(a) [6m] Prove quadratic convergence of Newton-Raphson near a simple root $x^*$ ($f'(x^*) \\neq 0$).\n(b) [5m] Show $g(x) = \\frac{1}{2}(x + 3/x)$ satisfies $|g'(x^*)| = 0$ at $x^* = \\sqrt{3}$ and explain what that implies for convergence order.`,
        solution: `(a) [6m] Expand $0 = f(x^*) = f(x_k) - f'(x_k)e_k + \\frac{1}{2}f''(\\xi)e_k^2 \\implies e_{k+1} = \\frac{f''(\\xi)}{2f'(x_k)}e_k^2$.\n(b) [5m] $g'(x) = \\frac{1}{2}(1 - 3/x^2) \\implies g'(\\sqrt{3}) = 0$ (while $g''(\\sqrt{3}) = \\frac{1}{\\sqrt{3}} \\neq 0$), guaranteeing local quadratic convergence.`
      },
      {
        num: 3,
        marks: 12,
        topic: 'LU & Cholesky Factorizations',
        prompt: `(a) [6m] Compute the $PA = LU$ factorization with partial pivoting of $A = \\begin{pmatrix} 0 & 2 & 1 \\\\ 2 & 4 & -2 \\\\ 1 & 3 & 1 \\end{pmatrix}$.\n(b) [6m] Compute the Cholesky factor $L$ of $B = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 10 & 2 \\\\ -2 & 2 & 5 \\end{pmatrix}$.`,
        solution: `(a) [6m] Swap rows 1 & 2 ($P$ swaps $R_1, R_2$), eliminate col 1 ($m_{21}=0, m_{31}=1/2$), eliminate col 2 ($m_{32}=1/2$), giving $L = \\begin{pmatrix}1&0&0\\\\0&1&0\\\\1/2&1/2&1\\end{pmatrix}$, $U = \\begin{pmatrix}2&4&-2\\\\0&2&1\\\\0&0&3/2\\end{pmatrix}$.\n(b) [6m] $L = \\begin{pmatrix}2&0&0\\\\1&3&0\\\\-1&1&\\sqrt{3}\\end{pmatrix}$ (verify $LL^\\top = B$).`
      },
      {
        num: 4,
        marks: 12,
        topic: 'Iterative Solvers & Splines',
        prompt: `(a) [6m] Write the Jacobi and Gauss-Seidel iteration matrices for $A = \\begin{pmatrix}4 & 1 \\\\ 1 & 3\\end{pmatrix}$ and verify both converge by computing $\\rho(T)$.\n(b) [6m] State the conditions defining a Natural Cubic Spline through $n+1$ knots and explain why it defeats Runge’s phenomenon.`,
        solution: `(a) [6m] $T_J = \\begin{pmatrix}0&-1/4\\\\-1/3&0\\end{pmatrix}$ has $\\rho(T_J) = 1/\\sqrt{12} \\approx 0.289 < 1$; $T_{GS} = \\begin{pmatrix}0&-1/4\\\\0&1/12\\end{pmatrix}$ has $\\rho(T_{GS}) = 1/12 \\approx 0.083 < 1$ (faster).\n(b) [6m] Piecewise cubics interpolating all $n+1$ knots, matching $C^0, C^1, C^2$ continuity at all interior knots with natural boundary conditions $S''(x_0) = S''(x_n) = 0$; low local degree avoids high-degree global boundary oscillation.`
      },
      {
        num: 5,
        marks: 12,
        topic: 'Quadrature & ODE Solvers',
        prompt: `(a) [6m] Derive the 2-point Gaussian Quadrature rule $\\int_{-1}^1 f(x)\\,dx \\approx w_1 f(x_1) + w_2 f(x_2)$ exact for all degree $\\le 3$ polynomials.\n(b) [6m] Derive the stability region of Forward Euler on $y' = \\lambda y$ ($\\lambda < 0$) and state the max stable step size $h$.`,
        solution: `(a) [6m] Match $1, x, x^2, x^3$: $w_1 + w_2 = 2$, $w_1 x_1 + w_2 x_2 = 0$, $w_1 x_1^2 + w_2 x_2^2 = 2/3$, $w_1 x_1^3 + w_2 x_2^3 = 0 \\implies w_1 = w_2 = 1$, $x_{1,2} = \\pm 1/\\sqrt{3}$.\n(b) [6m] $y_{n+1} = (1 + h\\lambda)y_n$ is stable iff $|1 + h\\lambda| \\le 1$; for real $\\lambda < 0$, this requires $h \\le 2/|\\lambda|$.`
      },
      {
        num: 6,
        marks: 11,
        topic: 'Bisection, Fixed-Point Contraction & Secant Method',
        prompt: `(a) [4m] The Bisection method is applied to a continuous function $f$ on $[1, 3]$ with $f(1)f(3) < 0$. Find the minimum number of iterations $n$ required to guarantee $|x_n - r| \\le 10^{-6}$.\n(b) [4m] For the fixed-point iteration $x_{n+1} = \\cos(x_n / 2)$ on $[0, 1]$, prove that a unique fixed point $x^* \\in [0, 1]$ exists and that $(x_n)$ converges to $x^*$ for every $x_0 \\in [0, 1]$.\n(c) [3m] Compare the Secant method and Newton’s method in terms of order of convergence and function/derivative evaluations per step.`,
        solution: `(a) [4m] After $n$ bisections, the interval width is $\\frac{3-1}{2^n} = 2^{1-n}$ (midpoint error $\\le 2^{-n}$). Requiring $\\frac{b-a}{2^n} = 2^{1-n} \\le 10^{-6} \\implies n \\ge 1 + 6\\log_2 10 \\approx 20.93$, so $n = 21$ iterations (or $n = 20$ if measuring from the $n$-th midpoint $2^{-n} \\le 10^{-6}$).\n(b) [4m] $g(x) = \\cos(x/2)$ is decreasing on $[0, 1]$, mapping $[0, 1]$ into $[\\cos(1/2), 1] \\subset [0, 1]$. Also $|g'(x)| = \\frac{1}{2}\\sin(x/2) \\le \\frac{1}{2}\\sin(1/2) < \\frac{1}{2} < 1$. By the Banach Contraction Principle, $g$ has a unique fixed point $x^* \\in [0, 1]$ and $x_n \\to x^*$ for all $x_0 \\in [0, 1]$.\n(c) [3m] Newton’s method has quadratic order $p = 2$ but requires evaluating both $f(x_n)$ and $f'(x_n)$ (2 evaluations/step). The Secant method has superlinear order $p = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$ and needs only 1 new evaluation $f(x_n)$ per step (no derivative required).`
      },
      {
        num: 7,
        marks: 10,
        topic: 'Newton Divided Differences & Interpolation Error',
        prompt: `(a) [4m] Construct the unique interpolating polynomial $p_2(x)$ through $(0, 1)$, $(1, 3)$, and $(3, 13)$ using Newton’s divided differences, and simplify it to standard form.\n(b) [3m] A fourth point $(4, 21)$ is added. Update $p_2(x)$ to $p_3(x)$ using divided differences without recomputing the earlier table entries.\n(c) [3m] Bound $\\max_{x \\in [0, 1]} |e^x - q_2(x)|$ where $q_2$ interpolates $e^x$ at $x_0 = 0$, $x_1 = \\frac{1}{2}$, and $x_2 = 1$.`,
        solution: `(a) [4m] $f[0,1] = 2$, $f[1,3] = 5$, $f[0,1,3] = \\frac{5-2}{3} = 1$. Thus $p_2(x) = 1 + 2x + 1\\cdot x(x-1) = x^2 + x + 1$.\n(b) [3m] $f[3,4] = 8$, $f[1,3,4] = \\frac{8-5}{3} = 1$, $f[0,1,3,4] = \\frac{1-1}{4} = 0$. Hence $p_3(x) = p_2(x) + 0\\cdot x(x-1)(x-3) = x^2 + x + 1$.\n(c) [3m] $|e^x - q_2(x)| \\le \\frac{e^1}{3!} \\max_{x\\in[0,1]} |x(x-\\frac{1}{2})(x-1)|$. Setting $u = x - \\frac{1}{2} \\in [-\\frac{1}{2}, \\frac{1}{2}]$, $|u(u^2 - \\frac{1}{4})|$ is maximized at $u = \\pm \\frac{1}{2\\sqrt{3}}$ with value $\\frac{1}{12\\sqrt{3}}$. Thus error $\\le \\frac{e}{72\\sqrt{3}} \\approx 0.0218$.`
      },
      {
        num: 8,
        marks: 11,
        topic: 'Finite Differences & Composite Simpson’s Rule',
        prompt: `(a) [4m] Using Taylor expansions, derive the 3-point forward difference formula $f'(x) \\approx \\frac{-3f(x) + 4f(x+h) - f(x+2h)}{2h}$ and determine its leading truncation error.\n(b) [4m] State the composite Simpson’s rule $S_{2m}(f)$ on $[a, b]$ with $2m$ equal subintervals ($h = \\frac{b-a}{2m}$) and its global error formula.\n(c) [3m] Find the smallest even integer $2m$ such that composite Simpson’s rule approximates $\\int_0^2 e^x\\,dx$ with absolute error at most $10^{-4}$.`,
        solution: `(a) [4m] $4f(x+h) - f(x+2h) - 3f(x) = 2hf'(x) - \\frac{2}{3}h^3 f'''(x) + O(h^4)$. Dividing by $2h$ gives $f'(x) - \\frac{h^2}{3}f'''(x) + O(h^3)$, so the formula is $O(h^2)$ with leading error $+\\frac{h^2}{3}f'''(x)$.\n(b) [4m] $S_{2m}(f) = \\frac{h}{3}\\left[f(x_0) + 4\\sum_{j=1}^m f(x_{2j-1}) + 2\\sum_{j=1}^{m-1} f(x_{2j}) + f(x_{2m})\\right]$, with error $-\\frac{b-a}{180}h^4 f^{(4)}(\\xi)$ for some $\\xi \\in (a, b)$.\n(c) [3m] $\\max_{[0,2]} |f^{(4)}(x)| = e^2$. Error $\\le \\frac{2}{180}h^4 e^2 = \\frac{e^2}{90 m^4} \\le 10^{-4} \\implies m^4 \\ge \\frac{10^4 e^2}{90} \\approx 821.01 \\implies m \\ge 6$, so $2m = 12$ subintervals.`
      },
      {
        num: 9,
        marks: 10,
        topic: 'Matrix Norms, Gerschgorin Circles & Power Method',
        prompt: `(a) [4m] Prove that $\\rho(A) \\le \\|A\\|$ for every induced operator norm $\\|\\cdot\\|$, and prove Gerschgorin’s Circle Theorem for $A \\in M_n(\\mathbb{C})$.\n(b) [3m] State the Power Method algorithm for approximating the dominant eigenvalue $\\lambda_1$ ($|\\lambda_1| > |\\lambda_2| \\ge \\dots \\ge |\\lambda_n|$) of a diagonalizable matrix $A$, and state its asymptotic rate of convergence.\n(c) [3m] Explain how the Shifted Inverse Power Method computes the eigenvalue of $A$ closest to a target shift $\\mu$ without explicitly computing $(A - \\mu I)^{-1}$.`,
        solution: `(a) [4m] If $A\\mathbf{v} = \\lambda\\mathbf{v}$ ($\\mathbf{v} \\neq \\mathbf{0}$), $|\\lambda|\\|\\mathbf{v}\\| = \\|A\\mathbf{v}\\| \\le \\|A\\|\\|\\mathbf{v}\\| \\implies |\\lambda| \\le \\|A\\|$, hence $\\rho(A) \\le \\|A\\|$. For Gerschgorin, choose index $i$ with $|v_i| = \\|\\mathbf{v}\\|_\\infty > 0$: from $(\\lambda - a_{ii})v_i = \\sum_{j\\neq i} a_{ij}v_j$, dividing by $v_i$ yields $|\\lambda - a_{ii}| \\le \\sum_{j\\neq i} |a_{ij}|$.\n(b) [3m] Starting from $\\mathbf{q}^{(0)}$ ($\\|\\mathbf{q}^{(0)}\\| = 1$), iterate $\\mathbf{z}^{(k)} = A\\mathbf{q}^{(k-1)}$, $\\mathbf{q}^{(k)} = \\mathbf{z}^{(k)}/\\|\\mathbf{z}^{(k)}\\|$, and Rayleigh quotient $\\mu^{(k)} = (\\mathbf{q}^{(k)})^\\top A\\mathbf{q}^{(k)}$. Convergence is linear at rate $|\\lambda_2 / \\lambda_1|$ per step.\n(c) [3m] Apply the Power Method to $(A - \\mu I)^{-1}$, whose dominant eigenvalue is $(\\lambda_k - \\mu)^{-1}$ for the eigenvalue $\\lambda_k$ closest to $\\mu$. Precompute $P(A - \\mu I) = LU$ once and solve $(A - \\mu I)\\mathbf{z}^{(k)} = \\mathbf{q}^{(k-1)}$ via $O(n^2)$ forward/back substitution at each step.`
      }
    ]
  },
  'nus-dsa2102': {
    moduleId: 'nus-dsa2102',
    code: 'DSA2102',
    title: 'Essential Data Analytics Tools: Numerical Computation',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Python Arithmetic & Stability',
        prompt: `(a) [10m] Explain why naive one-pass variance $\\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$ fails in float64 on $x_i = 10^9 + \\epsilon_i$, and write Welford’s or two-pass centered fix.\n(b) [10m] Derive the log-sum-exp stabilization trick for $\\ln\\sum_{i=1}^n e^{x_i}$.`,
        solution: `(a) Squaring $10^9$ gives $10^{18}$, exceeding float64 16-digit precision and wiping out $\\epsilon_i$; center $x_i - \\bar{x}$ first.\n(b) Let $m = \\max_i x_i$; $\\ln\\sum e^{x_i} = m + \\ln\\sum e^{x_i - m}$ avoids overflow/underflow.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Matrix Complexity & Vectorization',
        prompt: `Given $A \\in \\mathbb{R}^{1000\\times 5}, B \\in \\mathbb{R}^{5\\times 1000}, C \\in \\mathbb{R}^{1000\\times 5}$:\n(a) [10m] Compare exact flop counts of $(AB)C$ vs $A(BC)$.\n(b) [10m] Explain CSR sparse matrix storage and when it beats dense NumPy arrays.`,
        solution: `(a) $(AB)C$: $10^3\\cdot 5\\cdot 10^3 + 10^3\\cdot 10^3\\cdot 5 = 10^7$ mults; $A(BC)$: $5\\cdot 10^3\\cdot 5 + 10^3\\cdot 5\\cdot 5 = 5\\times 10^4$ mults ($200\\times$ faster!).\n(b) CSR stores \`data\`, \`indices\`, \`indptr\` in $O(\\text{nnz})$ memory; beats dense when $>90\\%$ zeros.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Least Squares: Normal Equations vs QR vs SVD',
        prompt: `(a) [10m] Prove that $\\kappa_2(A^\\top A) = \\kappa_2(A)^2$, and explain why QR beats Normal Equations for ill-conditioned least-squares problems.\n(b) [10m] Show how SVD computes the minimum-norm least-squares solution $\\hat{\\mathbf{x}} = V\\Sigma^+ U^\\top \\mathbf{b}$ when $A$ is rank-deficient.`,
        solution: `(a) Singular values of $A^\\top A$ are $\\sigma_i^2$, so $\\sigma_{\\max}^2/\\sigma_{\\min}^2 = \\kappa_2(A)^2$.\n(b) Invert only nonzero singular values $\\sigma_i > 0$ in $\\Sigma^+$; nullspace components are set to $0$, minimizing $\\|\\mathbf{x}\\|_2$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Root-Finding & Optimization in Python',
        prompt: `(a) [10m] Compare Bisection, Newton-Raphson, and Brent’s method for solving $f(x) = 0$ in Python.\n(b) [10m] Write Newton’s method for minimizing a smooth $f: \\mathbb{R}^d \\to \\mathbb{R}$ ($\\mathbf{x}_{k+1} = \\mathbf{x}_k - H^{-1}\\nabla f$) and explain why quasi-Newton (BFGS) is used in high dimensions.`,
        solution: `(a) Brent combines guaranteed bracketing (Bisection) with superlinear inverse-quadratic/secant speed.\n(b) Computing and inverting $d\\times d$ Hessian costs $O(d^3)$ per step; BFGS maintains a rank-2 inverse-Hessian approximation in $O(d^2)$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Interpolation & Numerical Integration',
        prompt: `(a) [10m] Construct the Newton divided-difference table and interpolating polynomial through $(0,1), (1,2), (2,5)$.\n(b) [10m] Apply Composite Simpson’s Rule with $n = 4$ subintervals to approximate $\\int_0^1 \\frac{1}{1+x}\\,dx$ and compare with $\\ln 2$.`,
        solution: `(a) $f[0]=1, f[0,1]=1, f[1,2]=3, f[0,1,2]=1 \\implies P(x) = 1 + x + x(x-1) = x^2 + 1$.\n(b) $h = 1/4$: $\\frac{1}{12}[1 + 4(0.8) + 2(2/3) + 4(4/7) + 0.5] \\approx 0.69325$ vs $\\ln 2 \\approx 0.69315$.`
      }
    ]
  },
  'nus-cs2040': {
    moduleId: 'nus-cs2040',
    code: 'CS2040 / CS2040C / CS2040S',
    title: 'Data Structures and Algorithms',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Asymptotics & Master Theorem',
        prompt: `(a) [10m] Solve each recurrence asymptotically in $\\Theta$-notation: (i) $T(n) = 4T(n/2) + n$, (ii) $T(n) = 2T(n/2) + n\\log n$, (iii) $T(n) = 3T(n/4) + n^2$.\n(b) [10m] Prove that pushing $n$ elements onto a doubling dynamic array takes $O(1)$ amortized time per push.`,
        solution: `(a) (i) $\\Theta(n^2)$, (ii) $\\Theta(n\\log^2 n)$, (iii) $\\Theta(n^2)$.\n(b) Charge 3 credits per push: 1 for insert, 2 banked to copy itself and one old element on the next doubling $\\implies O(1)$ amortized.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Sorting & Lower Bounds',
        prompt: `(a) [10m] Prove that every comparison-based sorting algorithm requires $\\Omega(n\\log n)$ worst-case comparisons.\n(b) [10m] Trace Radix Sort on $[329, 457, 657, 839, 436]$ and explain why the inner digit sort MUST be stable.`,
        solution: `(a) $n!$ leaves require height $h \\ge \\log_2(n!) = \\Omega(n\\log n)$ by Stirling’s approximation.\n(b) Stability preserves ordering of lower-order digits when higher-order digits tie.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Hash Tables & Binary Heaps',
        prompt: `(a) [10m] Compare Separate Chaining vs Linear Probing (primary clustering) and explain why resizing keeps expected lookup $O(1)$.\n(b) [10m] Prove that Floyd’s bottom-up \`buildHeap\` runs in $O(n)$ time (NOT $O(n\\log n)$).`,
        solution: `(a) Linear probing forms contiguous clusters increasing probe lengths; keeping load factor $\\alpha \\le 0.5$ via doubling keeps expected probes $O(1)$.\n(b) $\\sum_{h=0}^{\\log n} \\frac{n}{2^{h+1}} O(h) = O(n)\\sum \\frac{h}{2^h} = O(n)$.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'AVL Balanced BSTs',
        prompt: `(a) [10m] Insert keys $10, 20, 30, 25, 22$ sequentially into an initially empty AVL tree, showing every rotation (LL/RR/LR/RL) clearly.\n(b) [10m] Prove that an AVL tree of height $h$ has at least $F_{h+3} - 1$ nodes, hence $h = O(\\log n)$.`,
        solution: `(a) After 30: RR left-rotate at 10 (root 20). After 22: LL single right-rotation at 30 (25 becomes right child of 20 with children 22 and 30).\n(b) $N(h) = 1 + N(h-1) + N(h-2) > 2 N(h-2) \\implies N(h) = \\Omega(\\phi^h) \\implies h = O(\\log n)$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Graph Algorithms (Shortest Paths & MST)',
        prompt: `(a) [10m] Give a 3-vertex negative-edge counterexample where Dijkstra fails, and compare time complexities of BFS, Dijkstra, Bellman-Ford, and Floyd-Warshall.\n(b) [10m] Explain Kruskal’s MST algorithm with Union-Find (path compression + union-by-rank) and prove the Cut Property justifying greedy MST edges.`,
        solution: `(a) $A\\to B(2), A\\to C(5), C\\to B(-4)$; BFS $O(V+E)$, Dijkstra $O((V+E)\\log V)$, Bellman-Ford $O(VE)$, Floyd-Warshall $O(V^3)$.\n(b) Exchange argument: swapping a heavier cut-crossing edge in any MST with the lightest cut-crossing edge cannot increase total weight.`
      }
    ]
  },
  'nus-qf2103': {
    moduleId: 'nus-qf2103',
    code: 'QF2103',
    title: 'Computing for Quantitative Finance',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'NumPy Vectorization & Broadcasting',
        prompt: `Given a $(T, N)$ price matrix \`P\` in NumPy, write clean vectorized code (ZERO Python loops) to compute: (a) [6m] log-returns, (b) [7m] annualized $N\\times N$ covariance matrix, and (c) [7m] cross-sectionally demeaned z-scored daily returns.`,
        solution: `(a) \`R = np.diff(np.log(P), axis=0)\`.\n(b) \`cov = np.cov(R, rowvar=False) * 252\`.\n(c) \`Z = (R - R.mean(axis=1, keepdims=True)) / R.std(axis=1, keepdims=True)\`.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Lookahead & Survivorship Bias Audit',
        prompt: `Identify and fix 4 distinct backtest biases/bugs in a pipeline that: (1) uses current S&P 500 constituents from 2010–2025, (2) fills missing prices with \`bfill()\`, (3) joins earnings releases with \`merge_asof(..., direction="nearest")\`, and (4) computes \`pnl = signal * ret\`.`,
        solution: `(1) Survivorship bias → use point-in-time historical constituents; (2) \`bfill\` leaks future → \`ffill\`; (3) \`direction="nearest"\` leaks future filings → \`direction="backward"\`; (4) same-bar execution → \`signal.shift(1) * ret\`.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Corporate Actions & Resampling',
        prompt: `(a) [10m] Explain why alpha signals must be computed on split/dividend-adjusted prices while order fills use unadjusted prices.\n(b) [10m] In Pandas, explain the difference between \`resample('5min', label='left', closed='left')\` vs \`label='right', closed='right'\` for avoiding timestamp lookahead.`,
        solution: `(a) Unadjusted splits look like fake -50% crashes to momentum/vol signals; yet actual share counts & commissions execute at raw market prices.\n(b) \`label='right', closed='right'\` stamps the 09:30–09:35 bar at 09:35 (when its close is actually known).`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Constrained Optimization in SciPy',
        prompt: `Write Python/SciPy code using \`scipy.optimize.minimize\` (SLSQP) to solve the long-only ($w_i \\ge 0, \\sum w_i = 1$) Global Minimum Variance portfolio given covariance matrix \`Sigma\`, and explain how to add an $L_2$ ridge penalty to stabilize weights.`,
        solution: `Minimize \`lambda w: 0.5 * w @ Sigma @ w + lam * np.sum(w**2)\` with \`bounds=[(0,1)]*N\` and \`constraints={'type':'eq', 'fun': lambda w: np.sum(w)-1}\`.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Event-Driven Architecture & Live Risk',
        prompt: `(a) [10m] Diagram and explain the 4 core event types in an event-driven backtester (\`MarketEvent → SignalEvent → OrderEvent → FillEvent\`).\n(b) [10m] List 4 mandatory pre-trade automated risk controls for a live trading script.`,
        solution: `(a) Market updates prices → Strategy emits Signal → Portfolio sizes Order → Execution simulates Fill with slippage/fees.\n(b) Max order notional, fat-finger price collar, gross/net leverage cap, and daily drawdown kill-switch.`
      }
    ]
  },
  'nus-qf4102': {
    moduleId: 'nus-qf4102',
    code: 'QF4102',
    title: 'Financial Modelling & Computation',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'CRR Binomial Tree Calibration',
        prompt: `Derive the Cox-Ross-Rubinstein parameters $u = e^{\\sigma\\sqrt{\\Delta t}}, d = 1/u, q = \\frac{e^{r\\Delta t} - d}{u - d}$ by matching the first two moments of GBM over $\\Delta t$, and explain how to price an American Put on an $N$-step tree.`,
        solution: `Expanding $e^{\\sigma\\sqrt{\\Delta t}} \\approx 1 + \\sigma\\sqrt{\\Delta t} + \\frac{1}{2}\\sigma^2\\Delta t$ matches $\\mathbb{E}^{\\mathbb{Q}}[\\Delta S/S] = r\\Delta t$ and $\\text{Var}(\\Delta S/S) = \\sigma^2\\Delta t + O(\\Delta t^2)$. Backward induction sets $V_j = \\max(K - S_j, e^{-r\\Delta t}(qV_{j+1}^u + (1-q)V_{j+1}^d))$.`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Finite Difference PDE Schemes',
        prompt: `(a) [10m] Compare Explicit, Implicit, and Crank-Nicolson FDM for the Black-Scholes PDE (stability, accuracy order, per-step cost).\n(b) [10m] Explain Rannacher time-stepping (2 implicit half-steps at expiry) and why it fixes Crank-Nicolson oscillations.`,
        solution: `(a) Explicit: conditional CFL, $O(\\Delta t + \\Delta x^2)$; Implicit: unconditional, $O(\\Delta t + \\Delta x^2)$, $O(N)$ Thomas; CN: unconditional, $O(\\Delta t^2 + \\Delta x^2)$, $O(N)$ Thomas.\n(b) Payoff kink at $S=K$ causes CN to oscillate (non-L-stable); 2 initial implicit steps smooth the kink before switching to CN.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'SDE Discretization (Euler vs Milstein)',
        prompt: `Write the Euler-Maruyama and Milstein schemes for $dS_t = rS_t dt + \\sigma S_t dW_t$. Derive the Milstein correction term and state strong vs weak convergence orders of both schemes.`,
        solution: `Euler: $S_{n+1} = S_n(1 + r\\Delta t + \\sigma\\Delta W)$ (strong 0.5, weak 1.0). Milstein adds $\\frac{1}{2}\\sigma^2 S_n((\\Delta W)^2 - \\Delta t)$ (strong 1.0, weak 1.0).`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Variance Reduction Proofs',
        prompt: `(a) [10m] Prove that for control variate $Y(b) = Y - b(C - \\mu_C)$, $b^* = \\text{Cov}(Y,C)/\\text{Var}(C)$ yields $\\text{Var}(Y(b^*)) = (1 - \\rho^2)\\text{Var}(Y)$.\n(b) [10m] Explain how Antithetic Variates and Sobol Quasi-Monte Carlo accelerate pricing of a 10-asset basket option.`,
        solution: `(a) Differentiate $\\text{Var}(Y) - 2b\\text{Cov}(Y,C) + b^2\\text{Var}(C) = 0 \\implies b^*$ and minimum $(1-\\rho^2)\\text{Var}(Y)$.\n(b) Antithetic exploits negative correlation ($\\rho < 0$); Sobol fills $[0,1]^d$ uniformly without clumping, improving convergence toward $O((\\ln N)^d/N)$.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Longstaff-Schwartz (LSMC) & MC Greeks',
        prompt: `(a) [10m] Walk through a complete step of Longstaff-Schwartz (LSMC) for an American Put and explain why only ITM paths are regressed.\n(b) [10m] Explain Common Random Numbers (CRN) and why uncoupled bump-and-revalue explodes MC Delta/Gamma variance.`,
        solution: `(a) Regress discounted future cash flows of ITM paths on $(1, S_t, S_t^2)$; exercise if $K - S_t > \\hat{C}(S_t)$.\n(b) Independent seeds give $\\text{Var}(\\frac{V(S+h)-V(S)}{h}) = O(h^{-2}N^{-1})$! CRN correlates both runs so variance stays $O(N^{-1})$.`
      }
    ]
  },
  'nus-qf4212': {
    moduleId: 'nus-qf4212',
    code: 'QF4212 / DSE4212',
    title: 'Data Science in FinTech',
    durationMins: 120,
    totalMarks: 100,
    questions: [
      {
        num: 1,
        marks: 20,
        topic: 'Low-SNR ML & Fractional Differentiation',
        prompt: `(a) [10m] Explain why integer differencing ($d=1$ returns) erases price memory while raw prices ($d=0$) are non-stationary, and how fractional differentiation ($0 < d < 1$) balances both.\n(b) [10m] Explain why $R^2 = 0.005$ on daily returns can still produce a high Sharpe ratio.`,
        solution: `(a) Fractional $(1-B)^d$ finds the minimum $d$ passing ADF stationarity while preserving maximum correlation with original price series.\n(b) Daily $\\text{IC} \\approx \\sqrt{0.005} \\approx 0.07$; across $252$ days $\\text{SR} \\approx 0.07\\sqrt{252} \\approx 1.1$ (and higher with cross-sectional breadth).`
      },
      {
        num: 2,
        marks: 20,
        topic: 'Ridge, Lasso & ElasticNet',
        prompt: `Write the closed-form solution for Ridge regression, explain geometrically why Lasso induces exact sparsity while Ridge does not, and explain when ElasticNet is preferred on collinear financial factors.`,
        solution: `Ridge: $\\hat{\\boldsymbol{\\beta}} = (X^\\top X + \\lambda I)^{-1}X^\\top\\mathbf{y}$. Lasso's $L_1$ diamond has sharp axis corners causing exact zeros; ElasticNet stabilizes correlated factor selection instead of arbitrarily picking one.`
      },
      {
        num: 3,
        marks: 20,
        topic: 'Triple-Barrier & Meta-Labeling',
        prompt: `(a) [10m] Define the 3 barriers in Triple-Barrier Labeling and explain why it beats fixed-horizon binary return labels.\n(b) [10m] Explain Meta-Labeling (primary model vs secondary ML classifier) and how it maps predicted probabilities to position sizes.`,
        solution: `(a) Upper profit-take $+k_1\\sigma_t$, lower stop-loss $-k_2\\sigma_t$, vertical time limit $T_{\\max}$; adapts to volatility and captures path-dependent stop-outs.\n(b) Primary model picks side; secondary ML predicts $p = P(\\text{success})$ to filter false positives and size bets.`
      },
      {
        num: 4,
        marks: 20,
        topic: 'Purged & Embargoed Cross-Validation',
        prompt: `Explain step-by-step why standard K-Fold CV fails on 10-day overlapping financial labels, define **Purging** and **Embargoing**, and explain how Combinatorial Purged CV estimates Probability of Backtest Overfitting (PBO).`,
        solution: `Overlapping 10-day windows leak test-period returns into adjacent training labels. Purging drops overlapping train labels; Embargoing drops a post-test buffer; CPCV builds many OOS paths to measure how often the best IS strategy underperforms OOS.`
      },
      {
        num: 5,
        marks: 20,
        topic: 'Credit Scoring & Fraud Imbalance',
        prompt: `(a) [10m] In payment fraud detection ($0.1\\%$ fraud rate), explain why 99.9% accuracy is meaningless and why PR-AUC + cost-sensitive thresholds are used instead.\n(b) [10m] Define the KS statistic and ROC-AUC for evaluating a Probability-of-Default (PD) credit scorecard.`,
        solution: `(a) Predicting "never fraud" gets 99.9% accuracy with 0% recall; PR-AUC focuses on minority-class precision/recall trade-off, and threshold minimizes $C_{\\text{FP}}\\text{FP} + C_{\\text{FN}}\\text{FN}$.\n(b) KS $= \\max_t |F_{\\text{default}}(t) - F_{\\text{non-default}}(t)|$ measures max separation; ROC-AUC is probability a random defaulter scores higher than a random non-defaulter.`
      }
    ]
  }
};
