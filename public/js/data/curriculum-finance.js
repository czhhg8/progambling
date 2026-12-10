// Pillar II: NUS Quantitative Finance Core & Electives (7 Modules, 6 Syllabus Sections Each)
// Faithfully aligned to official NUSMods QF1100, QF2104, QF3101, QF3103, QF4103, QF4205, QF4211.

export const FINANCE_MODULES = [
  {
    id: 'nus-qf1100',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 1000 (4 Units)',
    requirementSlot: 'L1000 Compulsory (QF1100)',
    code: 'QF1100',
    title: 'Introduction to Quantitative Finance',
    subtitle: 'Theory of Interest, Annuities, Bonds, Forwards/Futures, Put-Call Parity & Option Spreads',
    difficulty: 'L1000 Compulsory',
    readMinutes: 35,
    prerequisites: ['H2 Mathematics'],
    eli5:
      'Imagine a dollar today is worth MORE than a dollar next year because you can put today’s dollar in a piggy bank that grows magically (**interest**). A **forward** is promising today what price you’ll pay for an apple next month. An **option** is like buying a VIP ticket that lets you buy the apple at a fixed price if apples get super expensive, or just throw the ticket away if apples get cheap. And **no-arbitrage** is the golden rule of finance: two magic boxes that always spit out the exact same cash in the future MUST cost the exact same price today — otherwise you’d get infinite free money!',
    summary:
      'Complete NUS QF1100 syllabus: theory of interest & cash flows, bonds & term structure, forward/futures contracts, no-arbitrage & put-call parity, option payoff spreads, and diversification basics.',
    sections: [
      {
        heading: '1. Theory of Interest, Compounding, Annuities & Perpetuities',
        body: `Contrast **compounding** (growing present value $PV$ into future value $FV$ over time $t$ at rate $r$) vs **discounting** (bringing future value $FV$ back to $PV$): simple interest $FV = PV(1 + rt)$, discrete compounding $FV = PV(1 + r/m)^{mt}$, continuous compounding $FV = PV\\,e^{rt}$ ($+rt$), and continuous discounting $PV = FV\\,e^{-rt}$ ($-rt$).
- **Present Value of Annuity** ($n$ level payments $C$ at rate $i$): $PV = C \\frac{1 - (1+i)^{-n}}{i}$.
- **Perpetuity**: $PV = C / i$ (growing perpetuity at $g < i$: $PV = C / (i - g)$).
- **Internal Rate of Return (IRR)**: discount rate $y$ setting $\\text{NPV}(y) = \\sum_{k=0}^n c_k (1+y)^{-k} = 0$.`
      },
      {
        heading: '2. Bonds, Yield-to-Maturity, Duration & Term Structure',
        body: `A coupon bond with face $F$, coupon $c$, maturity $T$, and continuously compounded YTM $y$ has price $B = \\sum_{k=1}^n c e^{-y t_k} + F e^{-y T} = \\sum_{k=1}^n CF_k e^{-y t_k}$ (where $CF_k$ is total cash flow at $t_k$).
- **Spot Rate $r(T)$** vs **Forward Rate $f(T_1, T_2)$**: $e^{r(T_2)T_2} = e^{r(T_1)T_1} e^{f(T_1, T_2)(T_2 - T_1)}$.
- **Duration & Convexity**: Macaulay Duration $D_{\\text{Mac}} = \\frac{1}{B}\\sum_{k=1}^n t_k CF_k e^{-y t_k}$; under discrete compounding ($m$ periods/yr), Modified Duration is $D_{\\text{mod}} = \\frac{D_{\\text{Mac}}}{1 + y/m}$ (equals $D_{\\text{Mac}}$ for continuous $y$). With Convexity $C_{\\text{bond}} = \\frac{1}{B}\\frac{d^2 B}{dy^2}$, $\\frac{\\Delta B}{B} \\approx -D_{\\text{mod}}\\,\\Delta y + \\frac{1}{2}C_{\\text{bond}}(\\Delta y)^2$.`
      },
      {
        heading: '3. Forwards, Futures & Short-Selling Mechanics',
        body: `A **Forward** obligates buying/selling an asset at future date $T$ for delivery price $K$ (OTC, settled at $T$). A **Futures** contract is exchange-traded and **marked-to-market daily** via margin accounts.
By cash-and-carry replication (continuous dividend yield $q$): $F_0 = S_0 e^{(r - q)T}$.`
      },
      {
        heading: '4. No-Arbitrage Principle & Put-Call Parity',
        body: `Two portfolios with identical terminal payoffs in every state must have identical prices today. For European Call $C$ and Put $P$ (same $K, T$, no dividends):
$$C - P = S_0 - K e^{-rT}$$
With continuous dividend yield $q$: $C - P = S_0 e^{-qT} - K e^{-rT}$. Any violation admits a riskless **Conversion** or **Reversal** arbitrage.`,
        example: {
          title: 'QF1100 Exam Classic: Detecting a Put-Call Parity Arbitrage',
          problem: '$S_0 = 100, K = 100, r = 5\\%, T = 1$, $C = \\$11.50$, $P = \\$5.50$. Construct the arbitrage.',
          solution: `Theoretical $C - P = 100 - 100e^{-0.05} \\approx \\$4.88$, whereas market $C - P = \\$6.00$. Sell Call, Buy Put, Buy Stock, Borrow $\\$95.12$ to lock in $+\\$1.12$ riskless profit today.`
        }
      },
      {
        heading: '5. Basic Option Trading Strategies & Payoff Diagrams',
        body: `Combine calls, puts, and stock to sculpt custom payoff profiles:
- **Bull Call Spread**: Long $C(K_1)$ + Short $C(K_2)$ ($K_1 < K_2$) — capped upside, lower premium.
- **Bear Put Spread**: Long $P(K_2)$ + Short $P(K_1)$.
- **Straddle**: Long $C(K)$ + Long $P(K)$ (bets on large move in either direction).
- **Butterfly Spread**: Long $C(K_1)$ + Short $2C(K_2)$ + Long $C(K_3)$ ($K_2 = \\frac{K_1+K_3}{2}$) — profits if $S_T$ finishes near $K_2$ (also enforces **convexity no-arbitrage**: butterfly price $\\ge 0$!).`
      },
      {
        heading: '6. Introductory Risk, Return & Portfolio Diversification',
        body: `For two risky assets with weights $w_1, w_2$ ($w_1+w_2=1$) and correlation $\\rho \\in [-1, 1]$:
$$\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1 w_2 \\rho \\sigma_1 \\sigma_2$$
Whenever $\\rho < 1$ (with $w_1, w_2 > 0$), diversification strictly reduces portfolio volatility below the weighted average $w_1\\sigma_1 + w_2\\sigma_2$.`
      }
    ],
    pitfalls: [
      'Confusing payoff at maturity with profit (profit subtracts the compounded initial option premium!).',
      'Assuming Put-Call Parity holds as an exact equality for American options (it becomes an inequality).'
    ]
  },
  {
    id: 'nus-qf2104',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 2000 (4 Units)',
    requirementSlot: 'L2000 Compulsory (QF2104)',
    code: 'QF2104',
    title: 'Fundamentals of Quantitative Finance',
    subtitle: 'Term Structures, Expected Utility, Markowitz Frontier, CAPM, Kelly Sizing & Binomial Trees',
    difficulty: 'L2000 Compulsory',
    readMinutes: 40,
    prerequisites: ['QF1100', 'MA2001', 'MA2116'],
    labId: 'kelly-lab',
    eli5:
      'Why shouldn’t you put all your eggs in one basket? Because if two baskets don’t drop at the exact same time, carrying BOTH is safer than carrying just one (**Markowitz diversification**)! **Expected Utility** explains why losing $\\$100$ hurts more than winning $\\$100$ feels good (risk aversion). **Kelly Sizing** tells you how much of your allowance to bet on a winning game so you grow fastest without ever going broke. And a **Binomial Tree** is a simple "price goes UP or DOWN" coin-flip game that secretly teaches us how to price options without even needing to guess whether the stock will go up!',
    summary:
      'Complete NUS QF2104 syllabus: advanced interest-rate term structures, expected utility & risk aversion, Markowitz mean-variance optimization, CAPM/APT, Kelly criterion, and discrete binomial option pricing.',
    sections: [
      {
        heading: '1. Advanced Theory of Interest, Bootstrapping & Immunization',
        body: `Extract zero-coupon spot curves $r(T)$ from market coupon bond prices via **bootstrapping**. Protect a liability against parallel yield shifts via **Redington Immunization**: match present value ($PV_A = PV_L$), match Macaulay Duration ($D_A = D_L$), and ensure higher asset convexity ($C_A > C_L$).`
      },
      {
        heading: '2. Expected Utility Theory & Risk Aversion',
        body: `Von Neumann-Morgenstern investors maximize $\\mathbb{E}[U(W)]$. A concave utility ($U''(W) < 0$) implies **risk aversion** via **Jensen’s Inequality**: $\\mathbb{E}[U(W)] < U(\\mathbb{E}[W])$.
Measure risk aversion via Arrow-Pratt coefficients:
- **Absolute Risk Aversion**: $A(W) = -\\frac{U''(W)}{U'(W)}$ (CARA: $U(W) = -e^{-\\alpha W}$).
- **Relative Risk Aversion**: $R(W) = -\\frac{W U''(W)}{U'(W)}$ (CRRA: $U(W) = \\frac{W^{1-\\gamma}}{1-\\gamma}$; $\\gamma = 1$ gives log utility $U(W) = \\ln W$!).`
      },
      {
        heading: '3. Markowitz Mean-Variance Analysis & Efficient Frontier',
        body: `Minimize $\\frac{1}{2}\\mathbf{w}^\\top \\Sigma \\mathbf{w}$ subject to $\\mathbf{w}^\\top \\boldsymbol{\\mu} = \\mu_p$ and $\\mathbf{w}^\\top \\mathbf{1} = 1$. Solving the two-constraint Lagrangian traces the hyperbolic **Minimum-Variance Frontier** (upper branch = **Efficient Frontier**).
Global Minimum Variance (GMV) portfolio: $\\mathbf{w}_{\\text{GMV}} = \\frac{\\Sigma^{-1}\\mathbf{1}}{\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{1}}$.`,
        example: {
          title: 'QF2104 Exam Classic: Two-Asset Global Minimum Variance Portfolio',
          problem: 'Two risky assets have volatilities $\\sigma_1 = 20\\%$, $\\sigma_2 = 30\\%$, and correlation $\\rho = 0.2$. Compute the Global Minimum Variance (GMV) weights $(w_1^*, w_2^*)$ and minimum volatility $\\sigma_{\\text{GMV}}$.',
          solution: `Minimizing $\\sigma_p^2(w_1) = w_1^2\\sigma_1^2 + (1-w_1)^2\\sigma_2^2 + 2w_1(1-w_1)\\rho\\sigma_1\\sigma_2$ yields:
$$w_1^* = \\frac{\\sigma_2^2 - \\rho\\sigma_1\\sigma_2}{\\sigma_1^2 + \\sigma_2^2 - 2\\rho\\sigma_1\\sigma_2} = \\frac{0.09 - 0.012}{0.04 + 0.09 - 0.024} = \\frac{0.078}{0.106} \\approx 73.58\\%$$
with $w_2^* = 1 - w_1^* \\approx 26.42\\%$. Substituting back gives $\\sigma_{\\text{GMV}}^2 \\approx 0.03260$, so $\\sigma_{\\text{GMV}} \\approx 18.06\\% < \\min(\\sigma_1, \\sigma_2)$.`
        }
      },
      {
        heading: '4. Two-Fund Separation, Tangency Portfolio & CAPM',
        body: `Introducing risk-free rate $r_f$ yields the linear **Capital Market Line (CML)** tangent at the Max-Sharpe portfolio $\\mathbf{w}_{\\text{tan}} \\propto \\Sigma^{-1}(\\boldsymbol{\\mu} - r_f\\mathbf{1})$.
In market equilibrium, **CAPM** prices every asset along the **Security Market Line (SML)**:
$$\\mathbb{E}[r_i] = r_f + \\beta_i(\\mathbb{E}[r_m] - r_f), \\qquad \\beta_i = \\frac{\\text{Cov}(r_i, r_m)}{\\text{Var}(r_m)}$$`
      },
      {
        heading: '5. Multi-Factor Models (APT / Fama-French) & Kelly Sizing',
        body: `**Arbitrage Pricing Theory (APT)** and **Fama-French 5-Factor + Momentum** generalize CAPM to systematic risk premia (Market, Size, Value, Profitability, Investment, Momentum), isolating true idiosyncratic **alpha** ($\\alpha_i$).
Maximizing log utility $\\mathbb{E}[\\ln W_T]$ gives the **Kelly Criterion** ($f^* = \\frac{pb-q}{b}$ binary with win prob $p$, $q = 1-p$, net odds $b$; $f^* = \\frac{\\mu - r}{\\sigma^2}$ continuous; Half-Kelly achieves 75% of excess log-growth with 25% variance).`
      },
      {
        heading: '6. Discrete-Time Binomial Option Pricing & Risk-Neutral Valuation',
        body: `In a 1-step tree ($S_0 \\to S_0 u$ or $S_0 d$, $d < e^{r\\Delta t} < u$), replicating any payoff with $\\Delta = \\frac{V_u - V_d}{S_0(u-d)}$ shares yields unique risk-neutral probability $q = \\frac{e^{r\\Delta t} - d}{u - d}$ and $V_0 = e^{-r\\Delta t}(q V_u + (1-q)V_d)$ — completely independent of physical probability $p$.`,
        example: {
          title: 'QF2104 Exam Classic: 1-Step Binomial Replication & Risk-Neutral Call Price',
          problem: 'A non-dividend stock at $S_0 = 100$ moves in $T = 0.5$ yr to $S_u = 120$ ($u=1.20$) or $S_d = 85$ ($d=0.85$) with $r = 4\\%$ continuously compounded. Price a European call struck at $K = 105$ and find its replicating $\\Delta$.',
          solution: `Terminal payoffs are $C_u = \\max(120 - 105, 0) = 15$ and $C_d = 0$, giving hedge ratio $\\Delta = \\frac{15 - 0}{120 - 85} = \\frac{3}{7} \\approx 0.4286$ shares. With $e^{rT} = e^{0.02} \\approx 1.02020$:
$$q = \\frac{e^{0.02} - 0.85}{1.20 - 0.85} = \\frac{0.17020}{0.35} \\approx 0.4863$$
Hence $C_0 = e^{-0.02}(0.4863 \\times 15 + 0.5137 \\times 0) \\approx \\$7.15$ (matching $\\Delta S_0 - e^{-0.02}\\Delta S_d$).`
        }
      }
    ],
    pitfalls: [
      'Unconstrained Markowitz optimization amplifies estimation noise in $\\boldsymbol{\\mu}$ ("error maximization").',
      'Over-betting beyond $2f^*$ Kelly yields negative long-run compound growth even with positive edge.'
    ]
  },
  {
    id: 'nus-qf3101',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 3000 (4 Units)',
    requirementSlot: 'L3000 Compulsory (QF3101)',
    code: 'QF3101',
    title: 'Investment Instruments & Risk Management',
    subtitle: 'Forwards/Futures Cost of Carry, Swaps, Minimum-Variance Hedging, Option Strategies, LOB & VaR/CVaR',
    difficulty: 'L3000 Compulsory',
    readMinutes: 40,
    prerequisites: ['QF2104', 'MA2116'],
    eli5:
      'Think of this module as learning how big banks protect themselves from disasters. A **swap** is two friends trading lunch boxes every week (one gives a fixed sandwich, the other gives whatever the cafeteria serves that day). **Hedging** is carrying an umbrella when you own an ice-cream stand so rain doesn’t ruin your week. An **Order Book** is a live whiteboard listing everyone’s buy and sell prices. And **VaR vs CVaR** asks: "On a really bad 1-in-20 day, how much could I lose?" — except VaR only tells you where the cliff starts, while **CVaR** tells you how deep the fall actually is!',
    summary:
      'Complete NUS QF3101 syllabus: forward/futures pricing with storage & convenience yield, interest-rate & currency swaps, optimal hedging, advanced option overlays, microstructure execution, and VaR/CVaR risk.',
    sections: [
      {
        heading: '1. Forward & Futures Pricing: Cost of Carry & Convenience Yield',
        body: `General cost-of-carry pricing for investment and consumption commodities:
- Equities with div yield $q$: $F_0 = S_0 e^{(r - q)T}$.
- FX (domestic $r_d$, foreign $r_f$): **Covered Interest Parity** $F_0 = S_0 e^{(r_d - r_f)T}$.
- Commodities with storage cost $u$ and convenience yield $y$: $F_0 = S_0 e^{(r + u - y)T}$ (contango vs backwardation).`
      },
      {
        heading: '2. Interest Rate Swaps, Currency Swaps & Valuation',
        body: `An **Interest Rate Swap (IRS)** exchanges fixed coupon payments for floating (SOFR/SORA) payments on notional $N$. Value a swap as a portfolio of bonds ($V_{\\text{swap}} = B_{\\text{float}} - B_{\\text{fix}}$ for receive-floating) or as a strip of Forward Rate Agreements (FRAs). The **par swap rate** sets $V_{\\text{swap}}(0) = 0$. Currency swaps exchange principal + coupons in two currencies.`,
        example: {
          title: 'QF3101 Exam Classic: Computing a 2-Year Par Interest Rate Swap Rate',
          problem: 'Zero-coupon discount factors are $P(0, 1) = 0.9600$ and $P(0, 2) = 0.9150$. Derive the par fixed rate $K_{\\text{par}}$ for a 2-year annual-pay plain-vanilla Interest Rate Swap.',
          solution: `At inception, the floating leg trades at par ($B_{\\text{float}} = 1$), so $V_{\\text{swap}}(0) = B_{\\text{float}} - B_{\\text{fix}} = 0$ requires $K_{\\text{par}}\\bigl(P(0,1) + P(0,2)\\bigr) + P(0,2) = 1$:
$$K_{\\text{par}} = \\frac{1 - P(0, 2)}{P(0, 1) + P(0, 2)} = \\frac{1 - 0.9150}{0.9600 + 0.9150} = \\frac{0.0850}{1.8750} = 4.533\\%$$`
        }
      },
      {
        heading: '3. Hedging Risk Exposures & Minimum-Variance Hedge Ratio',
        body: `When hedging spot exposure $\\Delta S$ using a correlated futures contract $\\Delta F$ (**cross-hedging / basis risk**), minimizing $\\text{Var}(\\Delta S - h\\Delta F)$ yields the **Minimum-Variance Hedge Ratio**:
$$h^* = \\rho \\frac{\\sigma_S}{\\sigma_F} = \\frac{\\text{Cov}(\\Delta S, \\Delta F)}{\\text{Var}(\\Delta F)}$$
For equity portfolios hedged with index futures: $N^* = \\beta_P \\frac{V_P}{V_F}$ (allowing shifting portfolio beta to any target $\\beta^*$).`,
        example: {
          title: 'QF3101 Exam Classic: Cross-Hedging Jet Fuel with Heating-Oil Futures',
          problem: 'An airline must buy $2\\text{M}$ gal of jet fuel ($\\sigma_S = 0.032$) and hedges using heating-oil futures ($42{,}000$ gal/contract, $\\sigma_F = 0.040$, $\\rho = 0.85$). Find the optimal hedge ratio $h^*$, contract count $N^*$, and variance reduction $R^2$.',
          solution: `The minimum-variance hedge ratio is:
$$h^* = \\rho\\frac{\\sigma_S}{\\sigma_F} = 0.85 \\times \\frac{0.032}{0.040} = 0.68$$
Optimal position size: $N^* = h^*\\frac{Q_A}{Q_F} = 0.68 \\times \\frac{2{,}000{,}000}{42{,}000} \\approx 32.38 \\to 32$ long futures contracts. Hedging effectiveness is $R^2 = \\rho^2 = 0.85^2 = 72.25\\%$ of spot variance eliminated.`
        }
      },
      {
        heading: '4. Advanced Option Overlays & Greek Hedging',
        body: `Structured hedging overlays: **Protective Put**, **Covered Call**, **Zero-Cost Collar** (long OTM put funded by short OTM call), **Calendar Spreads** (trading term-structure vol), and **Iron Condors**. Manage multi-option book risk via portfolio $\\Delta, \\Gamma, \\mathcal{V}, \\Theta$.`
      },
      {
        heading: '5. Market Microstructure, LOB Imbalance & Optimal Execution',
        body: `Limit Order Book (LOB) Price-Time Priority, bid-ask spread, volume-weighted microprice $P_{\\text{micro}} = I P_a + (1-I)P_b$ with imbalance $I = \\frac{V_b}{V_b + V_a}$, adverse selection (Glosten-Milgrom), Square-Root Market Impact $\\frac{\\Delta P}{P} \\approx Y\\sigma\\sqrt{Q/V}$, and **TWAP / VWAP / Almgren-Chriss** execution slicing.`
      },
      {
        heading: '6. Value-at-Risk (VaR), Expected Shortfall (CVaR) & Backtesting',
        body: `Compute VaR via **Parametric (Delta-Normal)**, **Historical Simulation**, and **Monte Carlo** methods. Because VaR fails sub-additivity and ignores tail severity, Basel III uses **Expected Shortfall (CVaR)**: $\\text{CVaR}_\\alpha = -\\mathbb{E}[R \\mid R \\le -\\text{VaR}_\\alpha]$ (coherent risk measure). Validate VaR models using **Kupiec POF** exception tests.`
      }
    ],
    pitfalls: [
      'Ignoring daily mark-to-market cash flows (tailing the hedge) or basis risk when futures expiry mismatches spot horizon.',
      'Scaling 1-day VaR by $\\sqrt{10}$ underestimates crisis risk when volatility clusters and returns are serially correlated.'
    ]
  },
  {
    id: 'nus-qf3103',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 3000 (4 Units)',
    requirementSlot: 'L3000 Compulsory (QF3103)',
    code: 'QF3103',
    title: 'Advanced Mathematics in Quantitative Finance',
    subtitle: 'Multi-Period Binomial Filtrations, Brownian Motion, Itô Calculus, BSM PDE, Girsanov & Change of Numeraire',
    difficulty: 'L3000 Compulsory',
    readMinutes: 45,
    prerequisites: ['MA2104', 'MA2116', 'QF2104'],
    labId: 'sde-lab',
    eli5:
      'Normal calculus works on smooth roller-coaster tracks. Stock prices don’t move smoothly — they jitter randomly every split-second like a tiny dust speck bouncing in water (**Brownian Motion**)! Because it jitters so wildly, tiny wiggles squared don’t disappear — they add up cleanly to time: $(dW_t)^2 = dt$. **Itô’s Lemma** is just the normal chain rule upgraded for jittery paths. **Ornstein-Uhlenbeck** is a dog on a rubber leash that always gets pulled back to the middle. And **Girsanov’s Theorem** is putting on special glasses that tilt the tilted floor flat so every fair game has zero average drift (**risk-neutral world $\\mathbb{Q}$**)!',
    summary:
      'Complete NUS QF3103 syllabus: multi-period binomial & martingale theory, Brownian motion & quadratic variation, Itô integral & Itô’s Lemma, SDEs (GBM/OU), BSM PDE, Girsanov’s Theorem, and Change of Numeraire.',
    sections: [
      {
        heading: '1. Multi-Period Binomial Models, Filtrations & Discrete Martingales',
        body: `On a multi-period tree with filtration $\\{\\mathcal{F}_n\\}$, a strategy $\\Delta_n$ is **predictable** ($\\mathcal{F}_{n-1}$-measurable — no lookahead!) and **self-financing**. Under the risk-neutral measure $\\mathbb{Q}$, discounted wealth $\\tilde{V}_n = V_n / (1+r)^n$ is a $\\mathbb{Q}$-martingale: $V_n = (1+r)^{-(N-n)}\\mathbb{E}^{\\mathbb{Q}}[V_N \\mid \\mathcal{F}_n]$.`
      },
      {
        heading: '2. Brownian Motion, Filtrations & Quadratic Variation',
        body: `Standard Brownian motion $W_t$ has continuous nowhere-differentiable paths with non-zero **quadratic variation**:
$$[W, W]_t = \\lim_{\\|\\Pi\\|\\to 0}\\sum (W_{t_{k+1}} - W_{t_k})^2 = t \\iff (dW_t)^2 = dt, \\; dW_t\\,dt = 0, \\; (dt)^2 = 0$$`
      },
      {
        heading: '3. Itô Stochastic Integral & Itô’s Isometry',
        body: `For adapted square-integrable $\\Delta_s$, the **Itô integral** $I_t = \\int_0^t \\Delta_s\\,dW_s$ evaluates $\\Delta_{t_k}$ at the *left* endpoint (preserving non-anticipating trading!). Key properties: continuous paths, martingale ($\\mathbb{E}[I_t] = 0$), and **Itô’s Isometry**:
$$\\mathbb{E}\\!\\left[\\left(\\int_0^t \\Delta_s\\,dW_s\\right)^2\\right] = \\mathbb{E}\\!\\left[\\int_0^t \\Delta_s^2\\,ds\\right]$$`
      },
      {
        heading: '4. Itô’s Lemma & Solving SDEs (GBM & Ornstein-Uhlenbeck)',
        body: `For $dX_t = \\mu_t dt + \\sigma_t dW_t$ and $f \\in C^{1,2}$:
$$df(t, X_t) = \\left(f_t + \\mu_t f_x + \\frac{1}{2}\\sigma_t^2 f_{xx}\\right)dt + \\sigma_t f_x\\,dW_t$$
- **GBM** ($dS_t = \\mu S_t dt + \\sigma S_t dW_t$): applying Itô to $\\ln S_t$ yields $S_t = S_0 \\exp((\\mu - \\frac{1}{2}\\sigma^2)t + \\sigma W_t)$.
- **Ornstein-Uhlenbeck** ($dX_t = \\theta(\\mu - X_t)dt + \\sigma dW_t$): applying Itô to $e^{\\theta t}X_t$ gives exact mean-reverting solution with stationary variance $\\frac{\\sigma^2}{2\\theta}$ and half-life $\\frac{\\ln 2}{\\theta}$.`,
        example: {
          title: 'QF3103 Exam Classic: Exact Solution of GBM via Itô’s Lemma',
          problem: 'Given $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$ ($S_0 > 0$), apply Itô’s Lemma to $f(S_t) = \\ln S_t$ to derive the closed-form solution $S_t$ and compare $\\mathbb{E}[S_t]$ against the median of $S_t$.',
          solution: `With $f_t = 0$, $f_S = 1/S$, and $f_{SS} = -1/S^2$, Itô’s Lemma gives:
$$d(\\ln S_t) = \\left(\\mu S_t \\cdot \\frac{1}{S_t} - \\frac{1}{2}\\sigma^2 S_t^2 \\cdot \\frac{1}{S_t^2}\\right)dt + \\sigma S_t \\cdot \\frac{1}{S_t}\\,dW_t = \\left(\\mu - \\frac{1}{2}\\sigma^2\\right)dt + \\sigma\\,dW_t$$
Integrating over $[0, t]$ yields $S_t = S_0\\exp\\!\\left((\\mu - \\frac{1}{2}\\sigma^2)t + \\sigma W_t\\right)$. Since $W_t \\sim \\mathcal{N}(0, t)$, the median is $S_0 e^{(\\mu - \\frac{1}{2}\\sigma^2)t}$, whereas $\\mathbb{E}[S_t] = S_0 e^{\\mu t}$ via $\\mathbb{E}[e^{\\sigma W_t}] = e^{\\frac{1}{2}\\sigma^2 t}$.`
        }
      },
      {
        heading: '5. Black-Scholes-Merton PDE & Martingale Representation',
        body: `Delta-hedging $\\Pi = V(S,t) - V_S S$ eliminates $dW_t$ noise and gives the BSM PDE $V_t + rSV_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0$.
By the **Martingale Representation Theorem**, every $\\mathbb{Q}$-martingale $M_t$ driven by Brownian filtration can be written as $M_t = M_0 + \\int_0^t \\phi_s\\,dW_s^{\\mathbb{Q}}$, guaranteeing market completeness and existence of a replicating hedge.`
      },
      {
        heading: '6. Girsanov’s Theorem, Multi-Factor Risk & Change of Numeraire',
        body: `Shifting $dW_t^{\\mathbb{Q}} = dW_t^{\\mathbb{P}} + \\gamma_t dt$ (market price of risk $\\gamma = \\frac{\\mu - r}{\\sigma}$, verified via Novikov's condition) converts $\\mathbb{P} \\to \\mathbb{Q}$ (1st & 2nd FTAP).
**Change of Numeraire**: Switching from money-market account $B_t$ to another strictly positive asset $N_t$ (e.g., stock $S_t$ or zero-coupon bond $P(t, T)$ — the **$T$-forward measure**!) makes $V_t / N_t$ a martingale under $\\mathbb{Q}^N$ and dramatically simplifies pricing exchange options (Margrabe) and bond options!`,
        example: {
          title: 'QF3103 Exam Classic: Margrabe Exchange Option via Stock Numeraire',
          problem: 'Price the European exchange option with payoff $(S_T^{(1)} - S_T^{(2)})^+$ where $dS_t^{(i)} = r S_t^{(i)}dt + \\sigma_i S_t^{(i)}dW_t^{(i)}$ under $\\mathbb{Q}$ and $d\\langle W^{(1)}, W^{(2)}\\rangle_t = \\rho\\,dt$.',
          solution: `Choose $N_t = S_t^{(2)}$ as numeraire and define the ratio $Z_t = S_t^{(1)} / S_t^{(2)}$. Under the stock measure $\\mathbb{Q}^{(2)}$, $Z_t$ is a driftless GBM martingale with total volatility $\\sigma_Z = \\sqrt{\\sigma_1^2 + \\sigma_2^2 - 2\\rho\\sigma_1\\sigma_2}$:
$$V_0 = S_0^{(2)}\\,\\mathbb{E}^{\\mathbb{Q}^{(2)}}\\!\\left[(Z_T - 1)^+\\right] = S_0^{(1)}\\Phi(d_1) - S_0^{(2)}\\Phi(d_2)$$
where $d_{1,2} = \\frac{\\ln(S_0^{(1)}/S_0^{(2)}) \\pm \\frac{1}{2}\\sigma_Z^2 T}{\\sigma_Z\\sqrt{T}}$ — completely independent of the risk-free rate $r$.`
        }
      }
    ],
    pitfalls: [
      'Evaluating the stochastic integral at the midpoint gives the Stratonovich integral, which peeks into the future and is NOT a martingale.',
      'Forgetting Novikov’s condition can yield a strict local martingale rather than a true equivalent probability measure.'
    ]
  },
  {
    id: 'nus-qf4103',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 4000 (4 Units)',
    requirementSlot: 'L4000 Compulsory (QF4103)',
    code: 'QF4103',
    title: 'Mathematical Models of Financial Derivatives',
    subtitle: 'Feynman-Kac, Closed-Form BSM & Greeks, Delta-Gamma Hedging, American, Exotics & Stochastic Vol',
    difficulty: 'L4000 Compulsory',
    readMinutes: 45,
    prerequisites: ['QF3103'],
    labId: 'bs-lab',
    eli5:
      'How do you price a ticket whose payout depends on a wild, unpredictable stock? **Black-Scholes** discovered a magic trick: if you constantly adjust how many shares of the stock you hold alongside the option (**delta hedging**), ALL the randomness cancels out! The **Greeks** are just dashboard dials telling you how fast your option price moves when the stock moves ($\\Delta$), bends ($\\Gamma$), ages ($\\Theta$), or gets more jittery ($\\mathcal{V}$). Owning an option and delta-hedging it is like betting that the stock will wiggle MORE than everyone else paid for!',
    summary:
      'Complete NUS QF4103 syllabus: Feynman-Kac PDE/martingale equivalence, Black-Scholes & Greeks derivations, dynamic hedging, American early-exercise optimal stopping, path-dependent exotics, volatility surfaces, and short-rate models.',
    sections: [
      {
        heading: '1. Risk-Neutral Valuation & Feynman-Kac Equivalence',
        body: `**Feynman-Kac Theorem** proves the parabolic PDE $V_t + rSV_S + \\frac{1}{2}\\sigma^2 S^2 V_{SS} - rV = 0$ with terminal condition $V(S, T) = g(S)$ has the exact probabilistic representation $V(S_t, t) = e^{-r(T-t)}\\mathbb{E}^{\\mathbb{Q}}[g(S_T) \\mid \\mathcal{F}_t]$.`
      },
      {
        heading: '2. Black-Scholes Closed-Form Formulas & Exact Greeks',
        body: `For European Call $C$ and Put $P$ ($\\tau = T - t$, no dividends): $C = S\\Phi(d_1) - Ke^{-r\\tau}\\Phi(d_2)$ and $P = Ke^{-r\\tau}\\Phi(-d_2) - S\\Phi(-d_1)$, with $d_{1,2} = \\frac{\\ln(S/K) + (r \\pm \\frac{1}{2}\\sigma^2)\\tau}{\\sigma\\sqrt{\\tau}}$.
Using $S\\phi(d_1) = Ke^{-r\\tau}\\phi(d_2)$ yields exact analytical Greeks: $\\Delta_C = \\Phi(d_1)$ ($\\Delta_P = \\Phi(d_1) - 1$), $\\Gamma = \\frac{\\phi(d_1)}{S\\sigma\\sqrt{\\tau}}$, $\\mathcal{V} = S\\phi(d_1)\\sqrt{\\tau}$, $\\Theta_C = -\\frac{S\\phi(d_1)\\sigma}{2\\sqrt{\\tau}} - rKe^{-r\\tau}\\Phi(d_2)$, and $\\rho_C = K\\tau e^{-r\\tau}\\Phi(d_2)$.`,
        example: {
          title: 'QF4103 Exam Classic: Proving Call Delta Equals $\\Phi(d_1)$',
          problem: 'Differentiate $C(S, t) = S\\Phi(d_1) - Ke^{-r\\tau}\\Phi(d_2)$ with respect to $S$ and prove rigorously that the $\\frac{\\partial d_1}{\\partial S}$ and $\\frac{\\partial d_2}{\\partial S}$ terms cancel identically.',
          solution: `Noting $\\frac{\\partial d_1}{\\partial S} = \\frac{\\partial d_2}{\\partial S} = \\frac{1}{S\\sigma\\sqrt{\\tau}}$, differentiating gives:
$$\\frac{\\partial C}{\\partial S} = \\Phi(d_1) + \\frac{1}{S\\sigma\\sqrt{\\tau}}\\Bigl[S\\phi(d_1) - Ke^{-r\\tau}\\phi(d_2)\\Bigr]$$
Since $d_2 = d_1 - \\sigma\\sqrt{\\tau}$, we have $\\frac{\\phi(d_2)}{\\phi(d_1)} = \\exp\\!\\left(d_1\\sigma\\sqrt{\\tau} - \\frac{1}{2}\\sigma^2\\tau\\right) = \\exp\\!\\left(\\ln\\frac{S}{K} + r\\tau\\right) = \\frac{S}{Ke^{-r\\tau}}$, so the bracket vanishes identically and $\\Delta = \\Phi(d_1)$.`
        }
      },
      {
        heading: '3. Dynamic Delta-Gamma Hedging & Volatility Trading',
        body: `Continuously delta-hedging an option bought at implied vol $\\sigma_{\\text{imp}}$ while underlying realizes $\\sigma_{\\text{real}}$ yields hedged P&L $\\approx \\frac{1}{2}\\Gamma S^2(\\sigma_{\\text{real}}^2 - \\sigma_{\\text{imp}}^2)\\Delta t$. Discrete rebalancing introduces **hedging error standard deviation** scaling as $O(\\sqrt{\\Delta t})$ (hedging error variance scales as $O(\\Delta t)$).`,
        example: {
          title: 'QF4103 Exam Classic: Constructing a Delta-Gamma-Neutral Hedge',
          problem: 'An option book has $\\Delta_P = -450$ and $\\Gamma_P = -2{,}000$. A liquid traded call has $\\Delta_C = 0.50$ and $\\Gamma_C = 2.50$. Find the option and stock positions $(n_C, n_S)$ required for simultaneous Delta- and Gamma-neutrality.',
          solution: `Because the underlying stock has $\\Gamma_S = 0$, first neutralize Gamma with $n_C$ traded calls:
$$\\Gamma_P + n_C\\Gamma_C = 0 \\implies n_C = -\\frac{-2{,}000}{2.50} = +800\\text{ calls}$$
The combined Delta becomes $\\Delta_{\\text{new}} = -450 + 800(0.50) = -50$. Finally, buy $n_S = +50$ shares of the underlying stock to restore $\\Delta_{\\text{total}} = 0$ while keeping $\\Gamma_{\\text{total}} = 0$.`
        }
      },
      {
        heading: '4. American Options & Optimal Stopping (Free Boundary)',
        body: `An American option value is $V_0 = \\sup_{\\tau \\in [0, T]} \\mathbb{E}^{\\mathbb{Q}}[e^{-r\\tau}g(S_\\tau)]$.
- For a non-dividend stock, an **American Call is never exercised early** ($C_A = C_E$).
- An **American Put** has an optimal early-exercise boundary $S^*(t)$ where **smooth-pasting** holds: $P_A(S^*, t) = K - S^*$ and $\\frac{\\partial P_A}{\\partial S}(S^*, t) = -1$ (linear complementarity problem).`
      },
      {
        heading: '5. Path-Dependent Exotic Options (Barrier, Asian, Lookback)',
        body: `- **Barrier Options** (up/down-and-in/out): priced via Reflection Principle & joint law of $(W_T, M_T)$; satisfies In + Out = Vanilla parity!
- **Asian Options**: payoff on average price (Geometric average has closed-form BS-like formula; Arithmetic average priced via MC + Geometric control variate).
- **Lookback Options**: payoff depends on $\\max S_t$ or $\\min S_t$ over $[0, T]$.`
      },
      {
        heading: '6. Implied Vol Smile, Local/Stochastic Vol & Short-Rate Models',
        body: `- **Dupire Local Volatility**: uniquely calibrates $\\sigma_{\\text{loc}}(K, T)$ to the entire European call surface.
- **Heston Stochastic Volatility**: $dv_t = \\kappa(\\theta - v_t)dt + \\xi\\sqrt{v_t}dW_t^{(2)}$ with $\\rho < 0$ reproduces equity skew via characteristic functions.
- **Short-Rate Models**: Vasicek (Gaussian OU), CIR ($\\sqrt{r_t}$ positive under Feller $2\\kappa\\theta \\ge \\sigma^2$), and Hull-White (exact initial yield-curve fit).`
      }
    ],
    pitfalls: [
      'Near expiry, ATM Gamma blows up ("pin risk") — discrete delta hedging can incur huge slippage right at strike $K$.',
      'Pricing barrier or digital options with flat Black-Scholes vol ignores volatility skew and misprices hedge ratios.'
    ]
  },
  {
    id: 'nus-qf4205',
    pillar: 'finance',
    pillarLabel: 'NUS QF · Level 4000 (4 Units)',
    requirementSlot: 'L4000 QF Elective (QF4205 / QF4211 / QF4212)',
    code: 'QF4205',
    title: 'Time Series Analysis for Quantitative Finance',
    subtitle: 'Stationarity, ARMA, Unit Roots (ADF), ARCH/GARCH, Cointegration, Stat-Arb & Deflated Sharpe',
    difficulty: 'L4000 Elective',
    readMinutes: 40,
    prerequisites: ['ST3131', 'QF3101'],
    eli5:
      'Imagine watching waves on a beach over time — that’s a **time series**. Some series wander off aimlessly forever like a lost hiker (**random walk / non-stationary**), while others bounce around a steady level like room temperature (**stationary**). **GARCH** notices a simple truth: stormy days cluster next to stormy days, and calm days cluster next to calm days! **Cointegration** is a drunk person walking a dog on a leash — both wander randomly, yet the distance between them always snaps back, which is how **pairs trading** works!',
    summary:
      'Complete NUS QF4205 syllabus: financial time-series properties, ARMA modeling, ADF unit-root tests, ARCH/GARCH volatility models, Engle-Granger & Johansen cointegration, and systematic alpha construction.',
    sections: [
      {
        heading: '1. Stylized Facts of Returns, Stationarity & ACF/PACF',
        body: `Weak stationarity requires constant mean, constant variance, and time-invariant autocovariance $\\gamma(h) = \\text{Cov}(X_t, X_{t-h})$. Financial log-returns exhibit near-zero linear autocorrelation, heavy tails (excess kurtosis), negative equity skew, and strong autocorrelation in $|r_t|$ and $r_t^2$.`
      },
      {
        heading: '2. AR(p), MA(q), ARMA(p,q) & Forecasting',
        body: `- **AR($p$)** $X_t = c + \\sum \\phi_i X_{t-i} + \\varepsilon_t$: stationary iff characteristic roots lie outside the unit circle; PACF cuts off after lag $p$.
- **MA($q$)**: always stationary; ACF cuts off after lag $q$.
- Fit ARMA($p, q$) via MLE and select order $(p, q)$ via AIC/BIC and Ljung-Box residual whiteness test.`
      },
      {
        heading: '3. Unit Roots, Spurious Regression & ADF Test',
        body: `Random walks $P_t = P_{t-1} + \\varepsilon_t$ are $I(1)$ non-stationary; regressing two independent random walks produces spurious high $R^2$. Test for a unit root via **Augmented Dickey-Fuller (ADF)**: $\\Delta X_t = \\alpha + \\gamma X_{t-1} + \\sum_{i=1}^p \\delta_i \\Delta X_{t-i} + \\varepsilon_t$ ($H_0: \\gamma = 0$).`
      },
      {
        heading: '4. Volatility Clustering: ARCH, GARCH(1,1), EGARCH & Realized Vol',
        body: `Bollerslev’s **GARCH(1,1)**: $\\sigma_t^2 = \\omega + \\alpha r_{t-1}^2 + \\beta \\sigma_{t-1}^2$ with unconditional variance $\\bar{\\sigma}^2 = \\frac{\\omega}{1 - \\alpha - \\beta}$ ($\\alpha + \\beta < 1$).
**EGARCH / GJR-GARCH** capture the **leverage effect** (negative shocks spike volatility more than positive shocks). Estimate via Gaussian or Student-$t$ MLE.`,
        example: {
          title: 'QF4205 Exam Classic: GARCH(1,1) Long-Run Vol & Multi-Step Forecast',
          problem: 'A daily GARCH(1,1) model has $\\omega = 2\\times 10^{-6}$, $\\alpha = 0.08$, $\\beta = 0.90$. Given $\\sigma_t = 2.0\\%$ and shock $r_t = -3.0\\%$, find the annualized long-run vol, tomorrow’s $\\sigma_{t+1}$, and the 10-day-ahead volatility forecast $\\sqrt{\\mathbb{E}_t[\\sigma_{t+10}^2]}$.',
          solution: `Persistence is $\\alpha + \\beta = 0.98 < 1$, giving unconditional variance $\\bar{\\sigma}^2 = \\frac{2\\times 10^{-6}}{1 - 0.98} = 10^{-4}$ ($\\bar{\\sigma} = 1.0\\%$/day $\\approx 15.87\\%$ annualized via $\\sqrt{252}$). One-step variance:
$$\\sigma_{t+1}^2 = 2\\times 10^{-6} + 0.08(-0.03)^2 + 0.90(0.02)^2 = 4.34\\times 10^{-4} \\implies \\sigma_{t+1} \\approx 2.083\\%$$
Multi-step mean reversion: $\\mathbb{E}_t[\\sigma_{t+10}^2] = \\bar{\\sigma}^2 + (\\alpha+\\beta)^9(\\sigma_{t+1}^2 - \\bar{\\sigma}^2) = 10^{-4} + 0.98^9(3.34\\times 10^{-4}) \\approx 3.785\\times 10^{-4}$ ($\\approx 1.945\\%$/day).`
        }
      },
      {
        heading: '5. Cointegration (Engle-Granger, Johansen) & Pairs Trading',
        body: `Two $I(1)$ prices $(Y_t, X_t)$ are **cointegrated** if $S_t = Y_t - \\beta X_t - \\alpha \\sim I(0)$. Test with **Engle-Granger** (2-asset OLS + ADF on residuals) or **Johansen** (multi-asset VECM trace/max-eigenvalue tests). Estimate OU half-life $t_{1/2} = \\ln(2)/\\theta$ and trade rolling Z-scores (practiced live on \`PG-SEMI\` / \`PG-CHIP\` in our Papertrade Terminal!).`,
        example: {
          title: 'QF4205 Exam Classic: Estimating OU Half-Life from an AR(1) Spread',
          problem: 'Regressing daily cointegrated spread changes $\\Delta S_t = \\alpha + \\lambda S_{t-1} + \\varepsilon_t$ yields $\\hat{\\lambda} = -0.065$ (significant under Engle-Granger). Derive the implied continuous-time mean-reversion speed $\\theta$ and half-life $t_{1/2}$.',
          solution: `Exact discretization of $dS_t = \\theta(\\mu - S_t)\\,dt + \\sigma\\,dW_t$ at $\\Delta t = 1$ day gives $\\Delta S_t = (1 - e^{-\\theta})(\\mu - S_{t-1}) + \\varepsilon_t$, so $\\lambda = -(1 - e^{-\\theta}) \\implies e^{-\\theta} = 1 + \\lambda = 0.935$:
$$\\theta = -\\ln(1 + \\lambda) = -\\ln(0.935) \\approx 0.0672\\text{ day}^{-1}, \\qquad t_{1/2} = \\frac{\\ln 2}{\\theta} \\approx 10.3\\text{ trading days}$$`
        }
      },
      {
        heading: '6. Systematic Alpha Blending, Momentum & Deflated Sharpe',
        body: `Combine lowly correlated time-series signals (CTA trend following, cross-sectional momentum, pairs mean-reversion, carry, VRP). Guard against multiple-testing overfitting using Lo’s Sharpe SE $\\sqrt{(1 + \\frac{1}{2}\\text{SR}^2)/T}$ (for $T$ i.i.d. annual periods) and Bailey & López de Prado’s **Deflated Sharpe Ratio (DSR)**.`
      }
    ],
    pitfalls: [
      'Using standard ADF critical values on OLS cointegration residuals inflates false discoveries — use Engle-Granger / MacKinnon tables.',
      'Static full-sample OLS hedge ratios leak future prices; use rolling OLS or a Kalman Filter.'
    ]
  },
  {
    id: 'nus-qf4211',
    pillar: 'finance',
    pillarLabel: 'NUS QF / DSE · Level 4000 (4 Units)',
    requirementSlot: 'L4000 QF Elective (QF4205 / QF4211 / QF4212)',
    code: 'QF4211 / DSE4211',
    title: 'Digital Currencies',
    subtitle: 'Digital Money, Cryptography, Blockchain Consensus, Smart Contracts, AMMs ($xy=k$), Stablecoins & Crypto Analytics',
    difficulty: 'L4000 Elective',
    readMinutes: 35,
    prerequisites: ['QF2104', 'QF2103'],
    eli5:
      'Normally a bank keeps the notebook of who owns how much money. A **blockchain** gives EVERYBODY an identical copy of the notebook and uses unforgeable digital wax seals (**cryptography**) and puzzles/deposits (**PoW / PoS**) so nobody can erase a page or spend the same coin twice. An **Automated Market Maker ($xy = k$)** is a robotic currency-exchange vending machine with two buckets of coins: the more you pull from one bucket, the pricier the remaining coins automatically become!',
    summary:
      'Official NUS QF4211 / DSE4211 syllabus: foundations of digital money & FX, cryptographic primitives, PoW/PoS consensus, Ethereum smart contracts & AMM mathematics, stablecoins, and quantitative crypto market analysis.',
    sections: [
      {
        heading: '1. Foundations of Digital Money, Banking & Monetary Policy',
        body: `Compare centralized fiat rails (central banks, fractional-reserve commercial banking, SWIFT correspondent banking, FX settlement) against decentralized peer-to-peer ledgers, CBDCs, and programmatic monetary supply schedules (e.g., Bitcoin’s deterministic halving cap of 21M coins).`
      },
      {
        heading: '2. Cryptographic Primitives: Hashes, Digital Signatures & Merkle Trees',
        body: `- **Cryptographic Hash Functions (SHA-256 / Keccak-256)**: pre-image resistance, second pre-image resistance, and collision resistance.
- **Public-Key Digital Signatures (ECDSA / EdDSA)**: prove transaction authorization without revealing private keys.
- **Merkle Trees**: commit thousands of transactions into a single 32-byte Merkle root with $O(\\log N)$ inclusion proofs.`
      },
      {
        heading: '3. Distributed Consensus: Proof-of-Work, Proof-of-Stake & Security',
        body: `- **Bitcoin UTXO & Proof-of-Work (Nakamoto Consensus)**: miners solve $H(\\text{block} \\| \\text{nonce}) < T$; longest valid chain rule defeats double-spending unless an attacker controls $>50\\%$ hash power (analyze attacker catch-up via Gambler's Ruin probability $(q/p)^z$!).
- **Proof-of-Stake (Ethereum)**: validators stake ETH, earn attestations, and face economic **slashing** for equivocation.`,
        example: {
          title: 'QF4211 Exam Classic: Nakamoto Double-Spend Catch-Up Probability',
          problem: 'An attacker controls $q = 30\\%$ of Bitcoin hash power ($p = 70\\%$ honest). After $z = 6$ confirmations, compute the Gambler’s Ruin catch-up bound $(q/p)^z$ and find the minimum $z$ to keep this bound below $0.1\\%$.',
          solution: `Because the honest-minus-attacker lead is a biased random walk with $p > q$, the probability of catching up from $z$ blocks behind is $(q/p)^z$:
$$\\left(\\frac{q}{p}\\right)^6 = \\left(\\frac{3}{7}\\right)^6 = \\frac{729}{117{,}649} \\approx 0.62\\%$$
Requiring $(3/7)^z < 0.001$ gives $z > \\frac{\\ln(0.001)}{\\ln(3/7)} = \\frac{-6.9078}{-0.8473} \\approx 8.15 \\implies z = 9$ confirmations.`
        }
      },
      {
        heading: '4. Smart Contracts, EVM & Automated Market Makers ($xy = k$)',
        body: `Ethereum’s state-machine executes deterministic **smart contracts** metered by **gas** (EIP-1559 base fee burn + priority tip).
**Constant-Product AMMs (Uniswap v2)**: liquidity pool holds reserves $(x, y)$ preserving invariant $x \\cdot y = k$.
- Spot price: $P = y / x$.
- **Impermanent Loss (Divergence Loss)** when price changes by ratio $r = P_1 / P_0$:
$$\\text{IL}(r) = \\frac{2\\sqrt{r}}{1 + r} - 1 \\le 0$$
Notice LPing an AMM is economically equivalent to being **short Gamma** (losing on large moves unless swap fees exceed Loss-Versus-Rebalancing, LVR!).`,
        example: {
          title: 'QF4211 Exam Classic: Uniswap v2 Price Impact & Impermanent Loss',
          problem: 'A zero-fee ETH/USDC pool holds $x_0 = 100$ ETH and $y_0 = 200{,}000$ USDC ($P_0 = 2{,}000$). (a) A trader buys $\\Delta x = 20$ ETH; find USDC paid and execution slippage. (b) If external ETH quadruples to $P_1 = 8{,}000$ ($r = 4$), compute the LP’s Impermanent Loss.',
          solution: `(a) Constant product $k = x_0 y_0 = 2\\times 10^7$. After removing $20$ ETH ($x_1 = 80$), $y_1 = k/x_1 = 250{,}000$, so the trader pays $\\Delta y = 50{,}000$ USDC (effective price $\\$2{,}500$/ETH, i.e., $+25\\%$ slippage above $P_0$).
(b) At $r = P_1/P_0 = 4$, arbitrage rebalances reserves to $x' = \\sqrt{k/P_1} = 50$ ETH and $y' = \\sqrt{k P_1} = 400{,}000$ USDC (pool $\\$800{,}000$ vs HODL $\\$1{,}000{,}000$):
$$\\text{IL}(4) = \\frac{2\\sqrt{4}}{1 + 4} - 1 = \\frac{4}{5} - 1 = -20\\%$$`
        }
      },
      {
        heading: '5. Stablecoins, DeFi Lending & Maximal Extractable Value (MEV)',
        body: `Classify stablecoins: fiat-collateralized (USDC/USDT), crypto-overcollateralized (DAI/MakerDAO with liquidation engines), and algorithmic (death-spiral fragility, e.g., Terra/UST).
Analyze **MEV** (DEX arbitrage, liquidations, sandwich attacks) and flash loans (atomic uncollateralized single-transaction arbitrage).`
      },
      {
        heading: '6. Quantitative Crypto Markets & On-Chain Network Analytics',
        body: `Model crypto-asset dynamics: 24/7 markets, Merton jump-diffusion fat tails, **perpetual futures funding rates** (anchoring perp price to spot via periodic cash-and-carry arbitrage), cross-exchange basis, and on-chain transaction graph analytics (address clustering, whale flows, TVL).`
      }
    ],
    pitfalls: [
      'Evaluating AMM LP yield purely on headline APY while ignoring Impermanent Loss / LVR during volatile trending regimes.',
      'Underestimating de-peg tail risk in algorithmic or under-collateralized stablecoins.'
    ]
  }
];
