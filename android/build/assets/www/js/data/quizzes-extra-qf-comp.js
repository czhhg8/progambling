// Additional NUS QF & Computing Open-Ended Questions (2 more per course -> 3 per course total)

export const EXTRA_QF_COMP_DRILLS = [
  // QF1100 (2 more)
  {
    id: 'oe-qf1100-2',
    pillar: 'finance',
    moduleCode: 'QF1100',
    courseName: 'Introduction to Quantitative Finance',
    question:
      'The 1-year zero-coupon spot rate is $r(1) = 4\\%$ and the 2-year zero-coupon spot rate is $r(2) = 5\\%$ (both continuously compounded). Derive the 1-year forward rate $f(1, 2)$ between year 1 and year 2, and explain the arbitrage if a bank quotes $f(1, 2) = 5.2\\%$.',
    rubric:
      'No-arbitrage identity $e^{r(2)\\cdot 2} = e^{r(1)\\cdot 1} e^{f(1,2)\\cdot 1}$ (3 pts); Solve $f(1,2) = 2(5\\%) - 1(4\\%) = 6.0\\%$ (4 pts); Arbitrage at 5.2%: lock in borrowing at 5.2% for year 1–2, borrow 1Y at 4%, invest 2Y at 5% to earn riskless spread (3 pts).',
    modelSolution: `By no-arbitrage, $e^{2 r(2)} = e^{r(1)} e^{f(1,2)} \\implies f(1, 2) = 2(0.05) - 0.04 = 6.0\\%$.
If the market quotes a forward rate of $5.2\\% < 6.0\\%$: borrow for 1 year at $4\\%$, enter a forward contract to borrow from year 1 to year 2 at $5.2\\%$, and invest the proceeds for 2 years at $5\\%$. Effective 2-year funding cost is $(4\\% + 5.2\\%)/2 = 4.6\\% < 5\\%$, locking in riskless profit.`
  },
  {
    id: 'oe-qf1100-3',
    pillar: 'finance',
    moduleCode: 'QF1100',
    courseName: 'Introduction to Quantitative Finance',
    question:
      'A stock currently trades at $S_0 = \\$100$ and pays a continuous dividend yield $q = 2\\%$. The risk-free rate is $r = 5\\%$ (continuous). Derive the no-arbitrage 1-year forward price $F_0$ via a cash-and-carry replication argument.',
    rubric:
      'Formula $F_0 = S_0 e^{(r - q)T} = 100 e^{0.03} \\approx \\$103.045$ (4 pts); Replication proof: buy $e^{-qT}$ shares today (reinvesting dividends grows it to 1 share at $T$), funded by borrowing $S_0 e^{-qT}$ at rate $r$, repaying $S_0 e^{(r-q)T}$ at $T$ (6 pts).',
    modelSolution: `Buy $e^{-qT}$ shares at $t = 0$ for cost $S_0 e^{-qT}$, financed by borrowing at rate $r$, and continuously reinvest dividends.
At $t = T$, the position grows to exactly $e^{-qT} \\cdot e^{qT} = 1$ share, while the loan repayment is $S_0 e^{(r - q)T}$.
By no-arbitrage, the forward delivery price must equal this financing cost:
$$F_0 = S_0 e^{(r - q)T} = 100 e^{(0.05 - 0.02)(1)} = 100 e^{0.03} \\approx \\$103.05$$`
  },

  // QF2104 (2 more)
  {
    id: 'oe-qf2104-2',
    pillar: 'finance',
    moduleCode: 'QF2104',
    courseName: 'Fundamentals of Quantitative Finance',
    question:
      'A stock has $\\beta = 1.4$, the risk-free rate is $r_f = 3\\%$, and the expected market return is $\\mathbb{E}[r_m] = 9\\%$. Compute its CAPM expected return. If your research forecasts an actual return of $13\\%$, compute its Jensen’s $\\alpha$ and show how to construct a beta-neutral long-short trade to isolate that $\\alpha$.',
    rubric:
      'CAPM $\\mathbb{E}[r] = 3\\% + 1.4(9\\% - 3\\%) = 11.4\\%$ (4 pts); Jensen’s $\\alpha = 13\\% - 11.4\\% = +1.6\\%$ (3 pts); Beta-neutral hedge: buy $\\$1$ of the stock and short $\\$1.40$ of the market index (investing net cash at $r_f$) (3 pts).',
    modelSolution: `- CAPM expected return: $r_f + \\beta(\\mathbb{E}[r_m] - r_f) = 3\\% + 1.4(6\\%) = 11.4\\%$.
- Jensen’s alpha: $\\alpha = 13.0\\% - 11.4\\% = +1.6\\%$.
- **Beta-neutral trade**: Go long $\\$1$ of the stock and short $\\$1.40$ of the market portfolio (with $\\$0.40$ residual in risk-free cash). Portfolio beta $= 1(1.4) - 1.4(1) = 0$, leaving pure expected excess return $+1.6\\%$ plus idiosyncratic noise.`
  },
  {
    id: 'oe-qf2104-3',
    pillar: 'finance',
    moduleCode: 'QF2104',
    courseName: 'Fundamentals of Quantitative Finance',
    question:
      'A quant strategy has expected excess return $\\mu - r = 10\\%$ and annual volatility $\\sigma = 25\\%$. Compute the continuous-time Full Kelly leverage $f^*$ and Half-Kelly leverage. Then prove mathematically what happens to expected log-growth $g(f) = f(\\mu - r) - \\frac{1}{2}f^2\\sigma^2$ if you over-bet at $f = 2.5 f^*$.',
    rubric:
      'Full Kelly $f^* = 0.10 / 0.25^2 = 1.6\\times$, Half-Kelly $= 0.8\\times$ (4 pts); Plug $f = 2.5f^*$ into $g(f)$: $g(2.5f^*) = (2.5 - 3.125)\\frac{\\tilde{\\mu}^2}{\\sigma^2} = -0.625\\frac{\\tilde{\\mu}^2}{\\sigma^2} = -10\\% < 0$ (4 pts); Explain negative compound growth despite positive edge (2 pts).',
    modelSolution: `- Full Kelly: $f^* = \\frac{0.10}{0.25^2} = 1.60\\times$; Half-Kelly $= 0.80\\times$.
- At $f = 2.5 f^* = 4.0\\times$:
$$g(4.0) = 4.0(0.10) - \\frac{1}{2}(4.0)^2(0.0625) = 0.40 - 0.50 = -10.0\\% < 0$$
Over-betting beyond $2f^*$ destroys wealth asymptotically even though the strategy has positive expected return!`
  },

  // QF3101 (2 more)
  {
    id: 'oe-qf3101-2',
    pillar: 'finance',
    moduleCode: 'QF3101',
    courseName: 'Investment Instruments & Risk Management',
    question:
      'In a Limit Order Book, Best Bid is $\\$50.00$ (size $800$ shares) and Best Ask is $\\$50.04$ (size $200$ shares). Compute the mid-price, quoted spread (in bps), order book imbalance $I$, and volume-weighted microprice. Explain why the microprice is closer to the ask.',
    rubric:
      'Mid $= \\$50.02$, spread $= (0.04/50.02)\\times 10^4 \\approx 8.0$ bps (3 pts); Imbalance $I = 800/1000 = 0.80$ (3 pts); Microprice $= 0.80(50.04) + 0.20(50.00) = \\$50.032$ + intuition that heavy bid depth signals buying pressure / imminent ask lift (4 pts).',
    modelSolution: `- Mid-price: $P_m = \\$50.02$; Spread $= \\frac{0.04}{50.02} \\times 10{,}000 \\approx 8.00$ bps.
- Imbalance: $I = \\frac{V_b}{V_b + V_a} = \\frac{800}{1000} = 0.80$.
- Microprice: $P_{\\text{micro}} = 0.80(50.04) + 0.20(50.00) = \\$50.032$.
Because bid liquidity is $4\\times$ larger than ask liquidity, the thin ask is much more likely to be lifted next than the thick bid is to be hit.`
  },
  {
    id: 'oe-qf3101-3',
    pillar: 'finance',
    moduleCode: 'QF3101',
    courseName: 'Investment Instruments & Risk Management',
    question:
      'A portfolio of $\\$10\\text{M}$ has daily return distribution $\\mathcal{N}(0, \\sigma^2)$ with daily volatility $\\sigma = 1.5\\%$. Compute its 1-day 99% VaR ($z_{0.99} \\approx 2.326$) and 10-day 99% VaR using the square-root-of-time rule. State two assumptions required for the $\\sqrt{10}$ scaling rule and why it breaks down in crises.',
    rubric:
      '1-day 99% VaR $= 10\\text{M} \\times 2.326 \\times 0.015 \\approx \\$348{,}900$ (4 pts); 10-day VaR $= \\$348{,}900 \\times \\sqrt{10} \\approx \\$1{,}103{,}319$ (3 pts); Assumptions: i.i.d. (zero autocorrelation) and constant variance (no volatility clustering/GARCH); breaks down under fat tails & positive return autocorrelation in crashes (3 pts).',
    modelSolution: `- 1-day 99% VaR $= \\$10{,}000{,}000 \\times 2.326 \\times 0.015 = \\$348{,}900$.
- 10-day 99% VaR $= \\$348{,}900 \\times \\sqrt{10} \\approx \\$1{,}103{,}319$.
- **Assumptions**: Returns must be i.i.d. (zero serial correlation, constant variance, zero mean). In real crises, volatility clusters (GARCH) and panic selling causes serial correlation and fat tails, making true 10-day tail loss far worse than $\\sqrt{10} \\times \\text{1-day VaR}$.`
  },

  // QF3103 (2 more)
  {
    id: 'oe-qf3103-2',
    pillar: 'finance',
    moduleCode: 'QF3103',
    courseName: 'Advanced Mathematics in Quantitative Finance',
    question:
      'Solve the Ornstein-Uhlenbeck SDE $dX_t = \\theta(\\mu - X_t)\\,dt + \\sigma\\,dW_t$ by applying Itô’s Lemma to $f(t, X_t) = e^{\\theta t} X_t$. Then compute $\\mathbb{E}[X_t]$ and $\\text{Var}(X_t)$ using Itô’s Isometry.',
    rubric:
      '$d(e^{\\theta t}X_t) = \\theta e^{\\theta t}X_t dt + e^{\\theta t}dX_t = \\theta\\mu e^{\\theta t}dt + \\sigma e^{\\theta t}dW_t$ (4 pts); Integrate & divide by $e^{\\theta t}$ to get $X_t = X_0 e^{-\\theta t} + \\mu(1 - e^{-\\theta t}) + \\sigma\\int_0^t e^{-\\theta(t-s)}dW_s$ (3 pts); Mean $= X_0 e^{-\\theta t} + \\mu(1 - e^{-\\theta t})$ and Variance $= \\frac{\\sigma^2}{2\\theta}(1 - e^{-2\\theta t})$ (3 pts).',
    modelSolution: `Apply Itô's Lemma to $Y_t = e^{\\theta t}X_t$ (note $f_{XX} = 0$):
$$d(e^{\\theta t}X_t) = \\theta e^{\\theta t}X_t\\,dt + e^{\\theta t}\\big(\\theta(\\mu - X_t)dt + \\sigma dW_t\\big) = \\theta\\mu e^{\\theta t}dt + \\sigma e^{\\theta t}dW_t$$
Integrate from $0$ to $t$ and multiply by $e^{-\\theta t}$:
$$X_t = X_0 e^{-\\theta t} + \\mu(1 - e^{-\\theta t}) + \\sigma \\int_0^t e^{-\\theta(t-s)}dW_s$$
- $\\mathbb{E}[X_t] = X_0 e^{-\\theta t} + \\mu(1 - e^{-\\theta t})$.
- By Itô's Isometry: $\\text{Var}(X_t) = \\sigma^2 \\int_0^t e^{-2\\theta(t-s)}ds = \\frac{\\sigma^2}{2\\theta}(1 - e^{-2\\theta t})$.`
  },
  {
    id: 'oe-qf3103-3',
    pillar: 'finance',
    moduleCode: 'QF3103',
    courseName: 'Advanced Mathematics in Quantitative Finance',
    question:
      'State Girsanov’s Theorem and show explicitly how shifting $dW_t^{\\mathbb{Q}} = dW_t^{\\mathbb{P}} + \\frac{\\mu - r}{\\sigma}\\,dt$ transforms $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t^{\\mathbb{P}}$ into risk-neutral dynamics so that discounted stock price $\\tilde{S}_t = e^{-rt}S_t$ is a $\\mathbb{Q}$-martingale.',
    rubric:
      'Market price of risk $\\gamma = (\\mu - r)/\\sigma$ and Radon-Nikodym $Z_T = \\exp(-\\gamma W_T - \\frac{1}{2}\\gamma^2 T)$ (3 pts); Substitute $dW^{\\mathbb{P}} = dW^{\\mathbb{Q}} - \\gamma dt$ to obtain $dS_t = rS_t dt + \\sigma S_t dW_t^{\\mathbb{Q}}$ (4 pts); Apply Itô to $e^{-rt}S_t$: $d\\tilde{S}_t = \\sigma \\tilde{S}_t dW_t^{\\mathbb{Q}}$ (zero drift $\\implies \\mathbb{Q}$-martingale) (3 pts).',
    modelSolution: `Set $\\gamma = \\frac{\\mu - r}{\\sigma}$ and define $\\frac{d\\mathbb{Q}}{d\\mathbb{P}} = \\exp\\!\\left(-\\gamma W_T^{\\mathbb{P}} - \\frac{1}{2}\\gamma^2 T\\right)$. By Girsanov's Theorem, $W_t^{\\mathbb{Q}} = W_t^{\\mathbb{P}} + \\gamma t$ is a $\\mathbb{Q}$-Brownian motion.
Substituting $dW_t^{\\mathbb{P}} = dW_t^{\\mathbb{Q}} - \\gamma dt$:
$$dS_t = \\mu S_t\\,dt + \\sigma S_t\\left(dW_t^{\\mathbb{Q}} - \\frac{\\mu - r}{\\sigma}dt\\right) = r S_t\\,dt + \\sigma S_t\\,dW_t^{\\mathbb{Q}}$$
Applying Itô's Lemma to $\\tilde{S}_t = e^{-rt}S_t$ gives $d\\tilde{S}_t = -r\\tilde{S}_t dt + e^{-rt}(rS_t dt + \\sigma S_t dW_t^{\\mathbb{Q}}) = \\sigma \\tilde{S}_t\\,dW_t^{\\mathbb{Q}}$, which has zero drift and is a $\\mathbb{Q}$-martingale.`
  },

  // QF4103 (2 more)
  {
    id: 'oe-qf4103-2',
    pillar: 'finance',
    moduleCode: 'QF4103',
    courseName: 'Mathematical Models of Financial Derivatives',
    question:
      'Starting from the Black-Scholes European Call formula $C = S\\Phi(d_1) - Ke^{-r\\tau}\\Phi(d_2)$, prove carefully that $\\Delta_{\\text{call}} = \\frac{\\partial C}{\\partial S} = \\Phi(d_1)$ (do NOT skip the cancellation of the $\\frac{\\partial d_1}{\\partial S}$ and $\\frac{\\partial d_2}{\\partial S}$ terms!).',
    rubric:
      'Product rule: $C_S = \\Phi(d_1) + S\\phi(d_1)\\frac{\\partial d_1}{\\partial S} - Ke^{-r\\tau}\\phi(d_2)\\frac{\\partial d_2}{\\partial S}$ (3 pts); Note $\\frac{\\partial d_1}{\\partial S} = \\frac{\\partial d_2}{\\partial S}$ (2 pts); Prove identity $S\\phi(d_1) = Ke^{-r\\tau}\\phi(d_2)$ via $d_2 = d_1 - \\sigma\\sqrt{\\tau}$ so the extra terms cancel identically (5 pts).',
    modelSolution: `Differentiating $C$ with respect to $S$ (noting $\\frac{\\partial d_1}{\\partial S} = \\frac{\\partial d_2}{\\partial S}$):
$$\\frac{\\partial C}{\\partial S} = \\Phi(d_1) + \\big(S\\phi(d_1) - Ke^{-r\\tau}\\phi(d_2)\\big)\\frac{\\partial d_1}{\\partial S}$$
Compute the ratio using $d_2 = d_1 - \\sigma\\sqrt{\\tau}$:
$$\\frac{\\phi(d_2)}{\\phi(d_1)} = \\exp\\!\\left(-\\frac{d_2^2 - d_1^2}{2}\\right) = \\exp\\!\\left(d_1\\sigma\\sqrt{\\tau} - \\frac{1}{2}\\sigma^2\\tau\\right) = \\exp\\!\\left(\\ln(S/K) + r\\tau\\right) = \\frac{S}{K e^{-r\\tau}}$$
Hence $S\\phi(d_1) = Ke^{-r\\tau}\\phi(d_2)$, the bracket vanishes identically, and $\\Delta_{\\text{call}} = \\Phi(d_1)$.`
  },
  {
    id: 'oe-qf4103-3',
    pillar: 'finance',
    moduleCode: 'QF4103',
    courseName: 'Mathematical Models of Financial Derivatives',
    question:
      'Explain why equity index options exhibit a pronounced **implied volatility skew (smirk)** where OTM puts trade at higher implied volatility than ATM calls, and explain how the Heston stochastic volatility model captures this via the correlation parameter $\\rho$.',
    rubric:
      'Economic/statistical reasons: crash fear / institutional demand for downside hedges, negative skewness & fat left tail (leverage effect) (5 pts); Heston SDE $dv_t = \\kappa(\\theta - v_t)dt + \\xi\\sqrt{v_t}dW_t^{(2)}$ with $\\text{Corr}(dW^{(1)}, dW^{(2)}) = \\rho < 0$ makes volatility spike when spot drops, thickening the left tail (5 pts).',
    modelSolution: `- **Why Skew Exists**: Real equity returns have negative skew and fat left tails (crashes are sharper than rallies), and institutions pay an insurance premium for OTM puts to hedge crashes — bidding up OTM put implied vol above ATM/OTM calls.
- **Heston Model**: Couples spot $dS_t = rS_t dt + \\sqrt{v_t}S_t dW_t^{(1)}$ with variance $dv_t = \\kappa(\\theta - v_t)dt + \\xi\\sqrt{v_t}dW_t^{(2)}$ where $\\text{Corr}(dW^{(1)}, dW^{(2)}) = \\rho < 0$ (typically $-0.7$). When $S_t$ falls, $v_t$ spikes, amplifying downside moves and naturally generating the negative implied volatility skew.`
  },

  // QF4205 (2 more)
  {
    id: 'oe-qf4205-2',
    pillar: 'finance',
    moduleCode: 'QF4205',
    courseName: 'Time Series & Systematic Alpha Trading',
    question:
      'For a GARCH(1,1) process $\\sigma_t^2 = \\omega + \\alpha r_{t-1}^2 + \\beta \\sigma_{t-1}^2$ with $\\omega = 10^{-5}$, $\\alpha = 0.08$, $\\beta = 0.90$, compute the unconditional long-run daily variance $\\bar{\\sigma}^2$, annualized volatility, and persistence. What happens if $\\alpha + \\beta \\ge 1$?',
    rubric:
      'Stationary variance $\\bar{\\sigma}^2 = \\frac{\\omega}{1 - \\alpha - \\beta} = \\frac{10^{-5}}{0.02} = 0.0005$ (4 pts); Daily vol $= \\sqrt{0.0005} \\approx 2.236\\%$, annualized $= 2.236\\%\\sqrt{252} \\approx 35.5\\%$ (3 pts); Persistence $= 0.98$; if $\\alpha + \\beta \\ge 1$, unconditional variance is infinite / non-stationary (IGARCH) (3 pts).',
    modelSolution: `- Unconditional daily variance: $\\bar{\\sigma}^2 = \\frac{\\omega}{1 - \\alpha - \\beta} = \\frac{10^{-5}}{1 - 0.98} = 5 \\times 10^{-4}$.
- Daily vol: $\\bar{\\sigma} = \\sqrt{0.0005} \\approx 2.236\\%$; Annualized vol $= 2.236\\% \\times \\sqrt{252} \\approx 35.5\\%$.
- Persistence $= \\alpha + \\beta = 0.98$. If $\\alpha + \\beta \\ge 1$, the process has no finite unconditional variance (shocks never decay — IGARCH or explosive variance).`
  },
  {
    id: 'oe-qf4205-3',
    pillar: 'finance',
    moduleCode: 'QF4205',
    courseName: 'Time Series & Systematic Alpha Trading',
    question:
      'A backtest achieves an annualized Sharpe Ratio $\\widehat{\\text{SR}} = 1.2$ over $T = 2$ years. Compute its approximate standard error using Lo’s formula $\\text{SE}(\\widehat{\\text{SR}}) \\approx \\sqrt{\\frac{1 + \\frac{1}{2}\\widehat{\\text{SR}}^2}{T}}$, build a 95% confidence interval, and explain why testing 50 parameter sets makes $\\widehat{\\text{SR}} = 1.2$ even less trustworthy.',
    rubric:
      '$\\text{SE} = \\sqrt{(1 + 0.5(1.44))/2} = \\sqrt{0.86} \\approx 0.927$ (4 pts); 95% CI $= 1.2 \\pm 1.96(0.927) \\approx [-0.62, +3.02]$ (includes 0!) (3 pts); Multiple testing / selection bias inflates max noise Sharpe by $\\sim \\sqrt{2\\ln M}$ (Deflated Sharpe Ratio needed) (3 pts).',
    modelSolution: `- $\\text{SE}(\\widehat{\\text{SR}}) \\approx \\sqrt{\\frac{1 + 0.5(1.2)^2}{2}} = \\sqrt{0.86} \\approx 0.927$.
- 95% CI: $1.20 \\pm 1.96(0.927) = [-0.62, +3.02]$, which easily spans zero!
- After trying $M = 50$ parameter sets, pure zero-alpha noise produces an expected maximum Sharpe well above $1.0$ (scaling as $\\sqrt{2\\ln M}$), so you must apply the **Deflated Sharpe Ratio (DSR)** or out-of-sample walk-forward testing.`
  },

  // MA2213 (2 more — pure numerical analysis)
  {
    id: 'oe-ma2213-2',
    pillar: 'computing',
    moduleCode: 'MA2213 / DSA2102',
    courseName: 'Numerical Analysis I',
    question:
      'Explain **catastrophic cancellation** in IEEE-754 floating-point arithmetic. Show how evaluating $f(x) = \\sqrt{x^2 + 1} - x$ directly for $x = 10^8$ loses precision, and algebraically rewrite $f(x)$ into a numerically stable equivalent form.',
    rubric:
      'Explanation of subtracting two nearly equal floats cancelling leading significant bits (4 pts); Rationalize numerator: $(\\sqrt{x^2+1}-x)\\frac{\\sqrt{x^2+1}+x}{\\sqrt{x^2+1}+x} = \\frac{1}{\\sqrt{x^2+1}+x}$ (4 pts); Note rewritten form uses addition of positive numbers so zero cancellation occurs (2 pts).',
    modelSolution: `For $x = 10^8$, $\\sqrt{x^2 + 1} \\approx 10^8 + 5\\times 10^{-9}$; subtracting $x$ cancels ~16 leading decimal digits, leaving mostly rounding garbage (or exact \`0.0\` in float64!).
Multiply and divide by the conjugate:
$$f(x) = \\frac{(\\sqrt{x^2+1} - x)(\\sqrt{x^2+1} + x)}{\\sqrt{x^2+1} + x} = \\frac{1}{\\sqrt{x^2 + 1} + x}$$
This uses only addition of positive numbers and preserves full 16-digit float64 accuracy.`
  },
  {
    id: 'oe-ma2213-3',
    pillar: 'computing',
    moduleCode: 'MA2213 / DSA2102',
    courseName: 'Numerical Analysis I',
    question:
      'Explain **Runge’s phenomenon** in polynomial interpolation on equispaced nodes, and explain two standard numerical remedies taught in MA2213.',
    rubric:
      'Explain high-degree Lagrange interpolation on uniform grids oscillates wildly near endpoints (e.g., $f(x) = 1/(1+25x^2)$ on $[-1,1]$) (4 pts); Remedy 1: Chebyshev nodes (clustered near endpoints to minimize $\\max |\\prod(x-x_i)|$) (3 pts); Remedy 2: piecewise low-degree **Cubic Splines** ($C^2$ smooth without global oscillation) (3 pts).',
    modelSolution: `- **Runge’s Phenomenon**: Fitting a single degree-$n$ polynomial through $n+1$ equally spaced nodes on $[-1, 1]$ (e.g., $f(x) = \\frac{1}{1+25x^2}$) causes interpolation error to explode near $\\pm 1$ as $n \\to \\infty$.
- **Remedies**:
  1. **Chebyshev Nodes** $x_k = \\cos\\!\\left(\\frac{2k-1}{2n}\\pi\\right)$ cluster near endpoints, minimizing the nodal polynomial product.
  2. **Piecewise Cubic Splines**: connect adjacent points with local degree-3 polynomials matching $C^2$ continuity, eliminating global high-degree oscillation.`
  },

  // CS2040 (2 more — pure CS)
  {
    id: 'oe-cs2040-2',
    pillar: 'computing',
    moduleCode: 'CS2040',
    courseName: 'Data Structures and Algorithms',
    question:
      'Compare **Merge Sort** vs **Quick Sort** across worst-case time complexity, average-case time complexity, auxiliary space complexity, and stability. Explain how choosing a random pivot fixes Quick Sort’s worst-case trigger.',
    rubric:
      'Merge Sort: $O(n\\log n)$ worst & avg, $O(n)$ aux space, stable (4 pts); Quick Sort: $O(n^2)$ worst, $O(n\\log n)$ avg, $O(\\log n)$ stack space in-place, unstable (4 pts); Random pivot prevents adversarial/already-sorted inputs from consistently causing $O(n^2)$ unbalanced partitions (2 pts).',
    modelSolution: `- **Merge Sort**: $O(n\\log n)$ worst & average time, $O(n)$ extra memory, **stable**.
- **Quick Sort**: $O(n\\log n)$ average, $O(n^2)$ worst-case, $O(\\log n)$ average recursion stack (in-place), **unstable**.
- Deterministic first/last-element pivot degrades to $O(n^2)$ on already-sorted arrays; choosing a **uniformly random pivot** guarantees $O(n\\log n)$ expected time on *every* input.`
  },
  {
    id: 'oe-cs2040-3',
    pillar: 'computing',
    moduleCode: 'CS2040',
    courseName: 'Data Structures and Algorithms',
    question:
      'Explain why inserting $n$ sorted keys $1, 2, \\dots, n$ into a standard Binary Search Tree (BST) causes search to degrade to $O(n)$, and explain how an **AVL Tree** restores $O(\\log n)$ height using rotations.',
    rubric:
      'Sorted inserts create a degenerate right-skewed chain of height $n-1$, making lookup $O(n)$ (4 pts); AVL invariant: every node’s left/right subtree heights differ by at most 1 ($|\\text{bf}| \\le 1$) (3 pts); Single (LL/RR) and double (LR/RL) rotations restore balance in $O(1)$ per rotation, keeping height $O(\\log n)$ (3 pts).',
    modelSolution: `- Inserting $1, 2, \\dots, n$ sequentially appends every new key as a right child, collapsing the BST into a linked list of height $n - 1$ ($O(n)$ search).
- An **AVL Tree** maintains the balance invariant $|h(L) - h(R)| \\le 1$ at every node. Whenever an insert/delete creates $|\\text{bf}| = 2$, $O(1)$ tree rotations (LL, RR, LR, RL) rebalance the tree, guaranteeing height $h < 1.44\\log_2(n+2) = O(\\log n)$.`
  },

  // QF2103 (2 more)
  {
    id: 'oe-qf2103-2',
    pillar: 'computing',
    moduleCode: 'QF2103',
    courseName: 'Computing for Quantitative Finance',
    question:
      'Explain the trade-offs between a **Vectorized Backtester** (NumPy/Pandas) and an **Event-Driven Backtester** in quantitative research. Give one concrete strategy feature that is easy in event-driven simulation but error-prone in vectorized code.',
    rubric:
      'Vectorized: ultra-fast matrix ops for research/screening, but struggles with path-dependent portfolio state (4 pts); Event-driven: bar/tick loop matching live execution, naturally prevents lookahead (3 pts); Concrete feature: trailing stop-losses, margin calls, partial LOB fills, or path-dependent position sizing (3 pts).',
    modelSolution: `- **Vectorized Backtester**: Computes signals & returns across thousands of assets in milliseconds — ideal for rapid alpha exploration, but hard to model stateful execution accurately.
- **Event-Driven Backtester**: Steps sequentially through \`MarketEvent → SignalEvent → OrderEvent → FillEvent\`, mirroring live trading and making lookahead harder by design.
- **Path-Dependent Feature**: Trailing stop-losses, leverage-constrained margin calls, or cash-constrained order fills depend on realized prior equity & fills, which are natural in an event loop but fragile to vectorize.`
  },
  {
    id: 'oe-qf2103-3',
    pillar: 'computing',
    moduleCode: 'QF2103',
    courseName: 'Computing for Quantitative Finance',
    question:
      'You have two DataFrames: `trades` (irregular millisecond timestamps) and `quotes` (bid/ask updates at different millisecond timestamps). Explain how to join each trade with the most recent prior quote in Pandas WITHOUT lookahead bias, and what happens if you accidentally use `direction="nearest"`.',
    rubric:
      'Use `pd.merge_asof(trades, quotes, on="ts", direction="backward")` on sorted timestamps (5 pts); Explain `direction="nearest"` can match a quote from milliseconds *after* the trade, leaking future price moves into microstructure features (5 pts).',
    modelSolution: `Sort both DataFrames by timestamp and run:
\`\`\`python
merged = pd.merge_asof(trades, quotes, on="ts", direction="backward")
\`\`\`
Using \`direction="nearest"\` (or \`"forward"\`) can attach a quote published *after* the trade occurred — injecting microsecond lookahead bias that makes spread/impact signals appear unrealistically profitable.`
  },

  // QF4102 (2 more)
  {
    id: 'oe-qf4102-2',
    pillar: 'computing',
    moduleCode: 'QF4102',
    courseName: 'Financial Modelling & Computation',
    question:
      'Explain how the **Longstaff-Schwartz (LSMC)** algorithm prices an American Put option via Monte Carlo. Why do we regress continuation values ONLY on *in-the-money* paths at each exercise date?',
    rubric:
      'Backward induction from $T$: compare immediate exercise payoff $(K - S_t)^+$ against estimated continuation value $\\mathbb{E}[e^{-r\\Delta t}V_{t+\\Delta t}\\mid S_t]$ approximated by OLS on basis functions (e.g. $1, S_t, S_t^2$) (6 pts); Only ITM paths matter for the exercise decision, and excluding OTM paths avoids distorting the polynomial fit near the exercise boundary (4 pts).',
    modelSolution: `1. Simulate $N$ forward paths $S_{t_0}, \\dots, S_{t_M}$. At maturity $t_M$, cash flow is $(K - S_{t_M})^+$.
2. Step backward: at $t_k$, for **in-the-money** paths ($S_{t_k} < K$), regress discounted future cash flows on polynomial basis functions (e.g., $1, S, S^2$ or Laguerre polynomials) to estimate $\\hat{C}(S_{t_k})$. Exercise if $K - S_{t_k} > \\hat{C}(S_{t_k})$.
3. Regressing only on ITM paths focuses polynomial accuracy strictly on the region where early exercise is actually relevant, avoiding distortion from deep OTM zero payoffs.`
  },
  {
    id: 'oe-qf4102-3',
    pillar: 'computing',
    moduleCode: 'QF4102',
    courseName: 'Financial Modelling & Computation',
    question:
      'Compare **Explicit**, **Implicit**, and **Crank-Nicolson** Finite Difference schemes for solving the Black-Scholes PDE in terms of numerical stability, accuracy order, and per-step linear algebra cost.',
    rubric:
      'Explicit: conditionally stable (CFL $\\Delta t \\le (\\Delta S)^2 / (\\sigma^2 S_{\\max}^2)$), $O(\\Delta t + (\\Delta S)^2)$, direct $O(N)$ update (3 pts); Implicit: unconditionally stable, $O(\\Delta t + (\\Delta S)^2)$, tridiagonal solve $O(N)$ (3 pts); Crank-Nicolson: unconditionally stable, $O((\\Delta t)^2 + (\\Delta S)^2)$ second-order accurate, tridiagonal Thomas solve $O(N)$ (4 pts).',
    modelSolution: `- **Explicit FDM**: $O(\\Delta t + (\\Delta S)^2)$, fast direct update $O(N_S)$, but **conditionally stable** (requires tiny $\\Delta t = O((\\Delta S)^2)$ or oscillates wildly).
- **Implicit FDM**: $O(\\Delta t + (\\Delta S)^2)$, **unconditionally stable**, solves a tridiagonal system in $O(N_S)$ via the Thomas algorithm.
- **Crank-Nicolson**: average of Explicit & Implicit — **unconditionally stable**, **second-order accurate** $O((\\Delta t)^2 + (\\Delta S)^2)$, and still $O(N_S)$ per time step via tridiagonal solve.`
  },

  // QF4212 (2 more)
  {
    id: 'oe-qf4212-2',
    pillar: 'computing',
    moduleCode: 'QF4212',
    courseName: 'Data Science & ML in FinTech',
    question:
      'Compare **Ridge ($L_2$)** and **Lasso ($L_1$)** regularization when fitting a linear return-forecasting model on 80 correlated alpha features. Explain geometrically why Lasso produces sparse feature weights while Ridge shrinks correlated weights together.',
    rubric:
      'Objectives: Ridge adds $\\lambda\\|\\boldsymbol{\\beta}\\|_2^2$, Lasso adds $\\lambda\\|\\boldsymbol{\\beta}\\|_1$ (3 pts); Geometric intuition: $L_1$ diamond has sharp corners on coordinate axes so MSE ellipses hit axes (exact zeros / feature selection), whereas $L_2$ sphere is smooth so correlated features share weight smoothly (7 pts).',
    modelSolution: `- **Ridge ($L_2$)**: minimizes $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_2^2$ (closed form $(X^\\top X + \\lambda I)^{-1}X^\\top\\mathbf{y}$). Its smooth spherical constraint shrinks correlated features proportionally without zeroing them out.
- **Lasso ($L_1$)**: minimizes $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_1$. Its diamond ($L_1$ ball) has sharp vertices on the coordinate axes, so the elliptical MSE contours frequently touch a vertex — setting noisy coefficients to **exact zero** (automatic feature selection).`
  },
  {
    id: 'oe-qf4212-3',
    pillar: 'computing',
    moduleCode: 'QF4212',
    courseName: 'Data Science & ML in FinTech',
    question:
      'Explain **Meta-Labeling** in quantitative trading: what role does the primary model play, what role does the secondary ML model play, and why does decoupling direction from bet-sizing improve risk-adjusted performance?',
    rubric:
      'Primary model (economic/domain signal) proposes trade direction ($+1/-1$) with high recall (4 pts); Secondary ML model predicts probability $p$ that primary trade succeeds (binary classification) (3 pts); Decoupling lets ML focus purely on filtering false positives and sizing bets (higher precision/Sharpe) without overfitting directional noise (3 pts).',
    modelSolution: `- **Primary Model**: An interpretable economic/quant signal (e.g., pairs Z-score or trend crossover) decides **side** (long/short) with high recall.
- **Secondary ML Model (Meta-Labeler)**: Takes regime/microstructure features and predicts $p = P(\\text{primary trade profits})$, converting $p$ into **position size** (or skipping low-confidence trades).
- **Benefit**: Avoids forcing an ML model to learn both direction and timing from scratch in noisy data, boosting precision and Sharpe ratio.`
  }
];
