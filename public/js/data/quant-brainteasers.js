// Quant Brainteasers & Game Theory Gym — 24 Classic Quant Interview & Probability Puzzles
// Zero spoilers in prompts; progressive hints + full analytical solutions + interactive mastery tracking.

export const BRAINTEASER_CATEGORIES = [
  { id: 'all', label: 'All Puzzles (24)' },
  { id: 'ev', label: 'Optimal Stopping & EV' },
  { id: 'markov', label: 'Waiting Times & Markov' },
  { id: 'gametheory', label: 'Game Theory' },
  { id: 'trading', label: 'Market Making & Kelly' },
  { id: 'bayes', label: 'Bayesian & Paradoxes' },
  { id: 'symmetry', label: 'Symmetry & Order Stats' }
];

export const QUANT_BRAINTEASERS = [
  // =========================================================================
  // 1. OPTIMAL STOPPING & EXPECTED VALUE
  // =========================================================================
  {
    id: 'bt-ev-3roll-die',
    category: 'ev',
    categoryLabel: 'Optimal Stopping & EV',
    difficulty: 'Classic',
    code: 'BT-01',
    title: 'The 3-Roll Fair Die Option',
    question: `You are offered a game with a fair 6-sided die. You may roll up to $3$ times. After each roll, you can either **stop** and receive a dollar amount equal to the face showing, or **forfeit** that roll and roll again (if you reach the 3rd roll, you must take whatever you get).
1. What is the **fair value** (maximum expected payoff) of this game?
2. What is the exact optimal stopping rule after Roll 1 and Roll 2?`,
    hint: `Work backwards from the last roll (dynamic programming). First compute the expected value $V_1$ if you only have 1 roll left, then use $V_1$ as your cutoff threshold when you have 2 rolls left.`,
    answerKey: `Fair value $= \\frac{14}{3} \\approx \\$4.67$. Stop on $\\{5, 6\\}$ on Roll 1; stop on $\\{4, 5, 6\\}$ on Roll 2.`,
    modelSolution: `Solve by **backward induction**:
- **1 roll remaining ($V_1$):** You must accept the roll, so $V_1 = \\mathbb{E}[X] = \\frac{1+2+3+4+5+6}{6} = 3.5$.
- **2 rolls remaining ($V_2$):** Stop on the first of these two rolls iff the face exceeds $V_1 = 3.5$, i.e. stop on $\\{4, 5, 6\\}$ and re-roll on $\\{1, 2, 3\\}$:
$$V_2 = \\frac{1}{6}(4 + 5 + 6) + \\frac{3}{6}(3.5) = 2.5 + 1.75 = 4.25.$$
- **3 rolls remaining ($V_3$):** Stop on Roll 1 iff the face exceeds $V_2 = 4.25$, i.e. stop on $\\{5, 6\\}$ and re-roll on $\\{1, 2, 3, 4\\}$:
$$V_3 = \\frac{1}{6}(5 + 6) + \\frac{4}{6}(4.25) = \\frac{11}{6} + \\frac{17}{6} = \\frac{28}{6} = \\frac{14}{3} \\approx \\$4.67.$$`
  },
  {
    id: 'bt-ev-100die-reroll',
    category: 'ev',
    categoryLabel: 'Optimal Stopping & EV',
    difficulty: 'Hard',
    code: 'BT-02',
    title: 'The 100-Sided Die with $\\$1$ Re-Roll Fee',
    question: `You play a game with a fair 100-sided die labelled $1, 2, \\dots, 100$. Each roll costs $\\$1$ (including the first roll). After any roll, you may either stop and collect the dollar value of the face showing, or pay $\\$1$ to roll again (as many times as you like).
What is your optimal stopping threshold and the exact expected net profit of the game?`,
    hint: `Because the game is memoryless, the value $V$ of starting fresh is constant. You should stop on face $k$ if and only if $k \\ge V$, which means the expected *gain* from paying $\\$1$ to roll again equals $\\$1$ at the optimal $V$.`,
    answerKey: `Stop on $87$ or higher; exact expected net profit $= \\frac{1209}{14} \\approx \\$86.36$ (or $\\$87.36$ if the first roll is free).`,
    modelSolution: `Let $T \\in \\{1, \\dots, 100\\}$ be the smallest face on which we stop. There are $m = 101 - T$ acceptable faces $\\{T, T+1, \\dots, 100\\}$, hit with probability $p = \\frac{m}{100}$ on each roll.
- The number of rolls until stopping is $\\text{Geom}(p)$ with mean $\\frac{1}{p} = \\frac{100}{m}$, costing $\\frac{100}{m}$ dollars.
- Conditional on stopping, the face is uniform on $\\{T, \\dots, 100\\}$ with mean $\\frac{T + 100}{2} = 100.5 - \\frac{m}{2}$.

Hence the expected net profit as a function of $m$ is:
$$V(m) = 100.5 - \\frac{m}{2} - \\frac{100}{m}.$$
Differentiating with respect to $m$: $-\\frac{1}{2} + \\frac{100}{m^2} = 0 \\implies m = \\sqrt{200} \\approx 14.14$. Check the two surrounding integers:
- $m = 14$ ($T = 87$): $V(14) = 93.5 - \\frac{100}{14} = \\frac{1209}{14} \\approx \\$86.357$.
- $m = 15$ ($T = 86$): $V(15) = 93.0 - \\frac{100}{15} = \\frac{259}{3} \\approx \\$86.333$.

Thus the optimal rule is **stop on $87$ or above**, giving expected net profit $\\frac{1209}{14} \\approx \\$86.36$. (Check consistency: $86 < 86.36 < 87$, so rejecting $86$ and accepting $87$ is self-consistent!)`
  },
  {
    id: 'bt-ev-secretary',
    category: 'ev',
    categoryLabel: 'Optimal Stopping & EV',
    difficulty: 'Hard',
    code: 'BT-03',
    title: 'The Secretary / Best-Candidate Problem',
    question: `You interview $n$ candidates (large $n$) in a uniformly random order for a quant role. You can rank all candidates seen so far against each other, and after each interview you must either **hire** that candidate (ending the search) or **reject** them forever.
If you reject the first $r$ candidates as a sample and then hire the very first subsequent candidate who beats all previous ones, what fraction $x = r/n$ maximizes the probability of hiring the single best candidate, and what is that maximum probability as $n \\to \\infty$?`,
    hint: `Condition on the best candidate appearing at position $k > r$. For you to hire them, the best among the first $k-1$ candidates must have appeared inside the rejected sample of size $r$.`,
    answerKey: `Reject the first $1/e \\approx 36.8\\%$ of candidates; probability of picking the best is also $1/e \\approx 36.8\\%$.`,
    modelSolution: `If the true best candidate is at position $k$:
- If $k \\le r$, you reject them (probability $0$ of winning).
- If $k > r$, you pick them **if and only if** nobody in positions $r+1, \\dots, k-1$ beats the best of the first $r$ candidates — i.e., the best among the first $k - 1$ candidates lies in positions $1, \\dots, r$. That happens with probability $\\frac{r}{k - 1}$.

Summing over $k = r+1, \\dots, n$ (each equally likely with probability $1/n$):
$$P_n(r) = \\frac{1}{n}\\sum_{k=r+1}^{n} \\frac{r}{k-1} = \\frac{r}{n}\\sum_{j=r}^{n-1}\\frac{1}{j}.$$
Let $x = r/n \\in (0, 1)$. As $n \\to \\infty$, the Riemann sum converges to:
$$P(x) = x \\int_x^1 \\frac{1}{t}\\,dt = -x\\ln x.$$
Maximize $P(x)$: $P'(x) = -\\ln x - 1 = 0 \\implies x^* = e^{-1} \\approx 0.3679$, and $P(e^{-1}) = e^{-1} \\approx 36.8\\%$.`
  },
  {
    id: 'bt-ev-st-petersburg',
    category: 'ev',
    categoryLabel: 'Optimal Stopping & EV',
    difficulty: 'Classic',
    code: 'BT-04',
    title: 'St. Petersburg Paradox & Log-Utility Pricing',
    question: `A fair coin is tossed until the first Head appears on toss $k \\ge 1$, paying you $\\$2^k$.
1. Show that the expected payoff is infinite.
2. Suppose instead a trader has initial wealth $W_0 = \\$0$ (no bankruptcy constraint) and logarithmic utility $U(w) = \\ln(w)$ on the payout alone — what certainty equivalent $C$ satisfies $\\ln C = \\mathbb{E}[\\ln(2^K)]$?`,
    hint: `For Part 2, $\\ln(2^K) = K\\ln 2$, and $K \\sim \\text{Geom}(1/2)$ has a very simple mean!`,
    answerKey: `Part 1: $\\sum_{k=1}^\\infty 2^k \\cdot 2^{-k} = \\sum 1 = \\infty$. Part 2: $C = 4$ ($\\$4$).`,
    modelSolution: `1. Since $P(K = k) = 2^{-k}$ for $k = 1, 2, \\dots$,
$$\\mathbb{E}[2^K] = \\sum_{k=1}^{\\infty} 2^k \\cdot 2^{-k} = \\sum_{k=1}^{\\infty} 1 = +\\infty.$$
2. Taking the expected log-payout:
$$\\mathbb{E}[\\ln(2^K)] = \\mathbb{E}[K]\\ln 2.$$
Because $K \\sim \\text{Geom}(1/2)$, $\\mathbb{E}[K] = \\frac{1}{1/2} = 2$. Therefore:
$$\\ln C = 2\\ln 2 = \\ln 4 \\implies C = \\$4.$$
Even though the raw expected value is infinite, a log-utility (Kelly) agent values the exact game at only $\\$4$!`
  },

  // =========================================================================
  // 2. EXPECTED WAITING TIMES & MARKOV CHAINS
  // =========================================================================
  {
    id: 'bt-mk-ht-vs-hh',
    category: 'markov',
    categoryLabel: 'Waiting Times & Markov',
    difficulty: 'Classic',
    code: 'BT-05',
    title: 'Expected Flips to HT vs HH',
    question: `You repeatedly flip a fair coin.
1. What is the expected number of flips until you first see **HT** (Head immediately followed by Tail)?
2. What is the expected number of flips until you first see **HH**?
Explain intuitively why the two answers are different even though $P(\\text{HT}) = P(\\text{HH}) = 1/4$ on any two flips.`,
    hint: `Set up linear equations for expected remaining flips from each progress state (Start, just saw H). Watch where a "failed" flip sends you in each game!`,
    answerKey: `$\\mathbb{E}[T_{\\text{HT}}] = 4$, while $\\mathbb{E}[T_{\\text{HH}}] = 6$.`,
    modelSolution: `1. **For HT:** First wait for an H (geometric with $p = 1/2$, mean $2$ flips). Once you have an H, any further H keeps you at state "H" and the first T finishes HT (again mean $2$ flips). Total $= 2 + 2 = 4$.
2. **For HH:** Let $E_0$ be expected flips from start and $E_H$ from having just flipped H:
$$E_0 = 1 + \\frac{1}{2}E_H + \\frac{1}{2}E_0 \\implies E_0 = 2 + E_H,$$
$$E_H = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_0.$$
Substituting gives $E_0 = 2 + 1 + \\frac{1}{2}E_0 \\implies E_0 = 6$.

**Intuition:** When you are one flip away from **HT** (you have H) and fail by flipping H, you *stay* one flip away! When you are one flip away from **HH** and fail by flipping T, you get knocked all the way back to square one.`
  },
  {
    id: 'bt-mk-hth-vs-htt',
    category: 'markov',
    categoryLabel: 'Waiting Times & Markov',
    difficulty: 'Medium',
    code: 'BT-06',
    title: 'Expected Flips to HTH vs HTT',
    question: `You flip a fair coin repeatedly until a target 3-flip pattern appears.
Compute the expected number of flips to first observe:
1. **HTH**
2. **HTT**`,
    hint: `Write 3-state Markov equations ($E_0, E_H, E_{HT}$). Notice what happens when you are at state \`HT\` and miss the winning third flip!`,
    answerKey: `$\\mathbb{E}[T_{\\text{HTH}}] = 10$, while $\\mathbb{E}[T_{\\text{HTT}}] = 8$.`,
    modelSolution: `In both games, reaching state \`H\` takes $2$ flips ($E_0 = 2 + E_H$), and from \`H\` reaching \`HT\` takes $2$ more flips ($E_H = 2 + E_{HT}$), since flipping H keeps you at \`H\`.

1. **For HTH:** From \`HT\`, flipping H wins ($0$ left) while flipping T resets you all the way to \`0\`:
$$E_{HT} = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_0.$$
Since $E_0 = 4 + E_{HT}$, we get $E_0 = 5 + \\frac{1}{2}E_0 \\implies E_0 = 10$.

2. **For HTT:** From \`HT\`, flipping T wins ($0$ left) while flipping H keeps you at state \`H\` (not \`0\`!):
$$E_{HT} = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_H.$$
Since $E_H = 2 + E_{HT} = 3 + \\frac{1}{2}E_H$, we get $E_H = 6$, and thus $E_0 = 2 + 6 = 8$.

*(Bonus: By Conway's Leading Number algorithm, overlap of HTH with itself is $2^3 + 2^1 = 10$, while HTT has no proper prefix-suffix overlap so $2^3 = 8$!)*`
  },
  {
    id: 'bt-mk-coupon-collector',
    category: 'markov',
    categoryLabel: 'Waiting Times & Markov',
    difficulty: 'Classic',
    code: 'BT-07',
    title: 'Coupon Collector: All 6 Die Faces',
    question: `You roll a fair 6-sided die repeatedly until every face $\\{1, 2, 3, 4, 5, 6\\}$ has appeared at least once.
1. What is the exact expected number of rolls required?
2. What is the asymptotic scaling for an $n$-sided die as $n \\to \\infty$?`,
    hint: `Split the total time into 6 independent geometric waiting phases: $T = T_1 + T_2 + \\dots + T_6$, where $T_k$ is the rolls needed to see the $k$-th distinct face.`,
    answerKey: `$14.7$ rolls for $n = 6$; asymptotically $n\\ln n + \\gamma n$ for general $n$.`,
    modelSolution: `After seeing $k - 1$ distinct faces, there are $7 - k$ unseen faces left, so each roll discovers a new face with probability $p_k = \\frac{7 - k}{6}$. The waiting time $T_k \\sim \\text{Geom}(p_k)$ has mean $\\frac{6}{7 - k}$.

1. By linearity of expectation:
$$\\mathbb{E}[T] = \\sum_{k=1}^{6}\\frac{6}{7 - k} = 6\\left(1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6}\\right) = 6 + 3 + 2 + 1.5 + 1.2 + 1 = 14.7.$$
2. For an $n$-sided die, $\\mathbb{E}[T_n] = n H_n = n\\sum_{j=1}^n \\frac{1}{j} \\approx n(\\ln n + \\gamma)$, where $\\gamma \\approx 0.5772$ is the Euler-Mascheroni constant.`
  },
  {
    id: 'bt-mk-gamblers-ruin',
    category: 'markov',
    categoryLabel: 'Waiting Times & Markov',
    difficulty: 'Medium',
    code: 'BT-08',
    title: 'Gambler’s Ruin & Martingale Shortcut',
    question: `A trader starts with $\\$k$ ($0 < k < N$) and bets $\\$1$ on repeated independent fair coin flips ($p = 1/2$) until either hitting $\\$N$ or going broke at $\\$0$.
1. Find the probability $P_k$ of reaching $\\$N$ before $\\$0$.
2. Find the **expected number of bets** $\\mathbb{E}[\\tau]$ until the game ends.`,
    hint: `Both $X_t$ and $X_t^2 - t$ are martingales for a symmetric simple random walk! Apply the Optional Stopping Theorem.`,
    answerKey: `$P_k = \\frac{k}{N}$ and $\\mathbb{E}[\\tau] = k(N - k)$.`,
    modelSolution: `Let $X_t$ be the trader's wealth after $t$ bets, with stopping time $\\tau = \\inf\\{t : X_t \\in \\{0, N\\}\\}$.
1. Since $X_t$ is a bounded martingale, Optional Stopping gives:
$$k = \\mathbb{E}[X_0] = \\mathbb{E}[X_\\tau] = N \\cdot P_k + 0 \\cdot (1 - P_k) \\implies P_k = \\frac{k}{N}.$$
2. Observe that $M_t = X_t^2 - t$ is also a martingale (since $\\mathbb{E}[(X_t \\pm 1)^2 - (t+1) \\mid \\mathcal{F}_t] = X_t^2 + 1 - t - 1 = X_t^2 - t$). By Optional Stopping:
$$k^2 = \\mathbb{E}[M_0] = \\mathbb{E}[X_\\tau^2 - \\tau] = N^2 \\cdot \\frac{k}{N} - \\mathbb{E}[\\tau] \\implies \\mathbb{E}[\\tau] = kN - k^2 = k(N - k).$$`
  },

  // =========================================================================
  // 3. GAME THEORY & STRATEGIC EQUILIBRIUM
  // =========================================================================
  {
    id: 'bt-gt-pirates',
    category: 'gametheory',
    categoryLabel: 'Game Theory',
    difficulty: 'Classic',
    code: 'BT-09',
    title: '5 Rational Pirates & 100 Gold Coins',
    question: `Five perfectly rational, greedy, bloodthirsty pirates (ranked $P_5$ most senior down to $P_1$ most junior) must divide $100$ indivisible gold coins. The most senior surviving pirate proposes a split; all surviving pirates (including the proposer) vote. If **at least $50\\%$** vote YES, the split passes; otherwise the proposer is thrown overboard and the next most senior pirate proposes.
Pirates prioritize: (1) surviving, (2) maximizing gold, (3) throwing others overboard if gold is tied.
What split should $P_5$ propose?`,
    hint: `Use backward induction starting from 2 pirates ($P_2, P_1$), then 3 pirates, then 4, then 5. You only need to bribe the cheapest votes by giving them $1$ coin more than they'd get if you die!`,
    answerKey: `$P_5: 98,\\; P_4: 0,\\; P_3: 1,\\; P_2: 0,\\; P_1: 1$.`,
    modelSolution: `Solve by **backward induction** (subgame-perfect Nash equilibrium):
- **2 pirates ($P_2, P_1$):** $P_2$ has $50\\%$ of the vote alone, so $P_2$ proposes $(100, 0)$ and it passes.
- **3 pirates ($P_3, P_2, P_1$):** $P_3$ needs 1 other vote. If $P_3$ dies, $P_1$ gets $0$. So $P_3$ bribes $P_1$ with $1$ coin: $(99, 0, 1)$.
- **4 pirates ($P_4, P_3, P_2, P_1$):** $P_4$ needs 1 other vote (2 of 4 = $50\\%$). If $P_4$ dies, $P_2$ gets $0$. So $P_4$ bribes $P_2$ with $1$ coin: $(99, 0, 1, 0)$.
- **5 pirates ($P_5, P_4, P_3, P_2, P_1$):** $P_5$ needs 2 other votes (3 of 5). If $P_5$ dies, $P_3$ and $P_1$ both get $0$. So $P_5$ bribes $P_3$ and $P_1$ with $1$ coin each:
$$(P_5, P_4, P_3, P_2, P_1) = (98,\\; 0,\\; 1,\\; 0,\\; 1).$$`
  },
  {
    id: 'bt-gt-first-price-auction',
    category: 'gametheory',
    categoryLabel: 'Game Theory',
    difficulty: 'Hard',
    code: 'BT-10',
    title: 'First-Price Sealed-Bid Auction Equilibrium',
    question: `Two risk-neutral traders bid simultaneously in a first-price sealed-bid auction for an asset. Each trader's private valuation $v_i$ is drawn independently from $\\text{Uniform}[0, 1]$. The higher bidder wins the asset and pays their own bid $b_i$ (profit $v_i - b_i$); the loser pays $0$.
Find the symmetric Bayes-Nash equilibrium bidding strategy $b(v)$ and each player's expected profit.`,
    hint: `Assume Player 2 bids $b_2(v_2) = \\alpha v_2$ for some constant $\\alpha > 0$. Write Player 1's expected profit as a function of their bid $b$, maximize over $b$, and check symmetry!`,
    answerKey: `$b(v) = \\frac{v}{2}$ (bid half your valuation); expected profit given $v$ is $\\frac{v^2}{2}$ (unconditional $\\frac{1}{6}$).`,
    modelSolution: `Suppose Player 2 uses a strictly increasing linear strategy $b_2(v_2) = \\alpha v_2$.
If Player 1 has valuation $v$ and submits bid $b \\in [0, \\alpha]$, Player 1 wins iff $\\alpha v_2 < b \\iff v_2 < b/\\alpha$, which occurs with probability $b/\\alpha$.
Player 1's expected profit is:
$$\\Pi(b; v) = (v - b)\\cdot\\frac{b}{\\alpha} = \\frac{vb - b^2}{\\alpha}.$$
Maximize with respect to $b$:
$$\\frac{\\partial \\Pi}{\\partial b} = \\frac{v - 2b}{\\alpha} = 0 \\implies b^*(v) = \\frac{v}{2}.$$
Notice $b^*(v) = \\frac{v}{2}$ is independent of $\\alpha$ and confirms symmetry with $\\alpha = \\frac{1}{2}$!
- Expected profit given $v$: $\\Pi(v/2; v) = \\frac{v}{2}\\cdot v = \\frac{v^2}{2}$.
- Unconditional expected profit per bidder: $\\int_0^1 \\frac{v^2}{2}\\,dv = \\frac{1}{6}$ (and expected seller revenue $= \\mathbb{E}[\\max(v_1, v_2)/2] = \\frac{1}{3}$, matching the second-price Vickrey auction by the Revenue Equivalence Theorem!).`
  },
  {
    id: 'bt-gt-russian-roulette',
    category: 'gametheory',
    categoryLabel: 'Game Theory',
    difficulty: 'Classic',
    code: 'BT-11',
    title: 'Russian Roulette: Spin or Pull?',
    question: `Two bullets are loaded into **adjacent** chambers of a 6-chamber revolver. The cylinder is spun randomly, the gun is pointed at your head, and the first trigger pull goes *click* (empty).
Before the second trigger pull, you are given a choice: **spin the cylinder again**, or **pull the trigger immediately without spinning**. Which gives you a higher probability of surviving, and by how much?`,
    hint: `List the 4 empty chambers. How many of those 4 empty chambers have a bullet in the *very next* chamber?`,
    answerKey: `Pull immediately without spinning! Survival probability is $3/4 = 75\\%$ vs $4/6 \\approx 66.7\\%$ if you spin.`,
    modelSolution: `Label the 6 chambers $1, 2, 3, 4, 5, 6$ circularly, with bullets in chambers $1$ and $2$, and empty chambers in $3, 4, 5, 6$.
- **If you spin again:** Every chamber is equally likely, so survival probability is $\\frac{4}{6} = \\frac{2}{3} \\approx 66.7\\%$.
- **If you pull immediately (no spin):** Since the first pull was empty, the firing pin was equally likely on chamber $3, 4, 5,$ or $6$. The next chamber is $4, 5, 6,$ or $1$ respectively. Only chamber $6 \\to 1$ has a bullet; the other $3$ lead to empty chambers!

Thus pulling immediately gives survival probability $\\frac{3}{4} = 75\\%$, beating spinning by $\\frac{3}{4} - \\frac{2}{3} = \\frac{1}{12} \\approx 8.33\\%$.`
  },
  {
    id: 'bt-gt-two-thirds-avg',
    category: 'gametheory',
    categoryLabel: 'Game Theory',
    difficulty: 'Classic',
    code: 'BT-12',
    title: 'Guess 2/3 of the Average',
    question: `100 quant interns each simultaneously pick a real number in $[0, 100]$. The winner is whoever picks closest to $\\frac{2}{3}$ of the average of all 100 numbers.
1. What is the unique Nash equilibrium under common knowledge of rationality?
2. Why might picking $0$ actually *lose* in a real room of smart humans?`,
    hint: `No matter what others pick, the average cannot exceed $100$, so $\\frac{2}{3}$ of the average cannot exceed $66.67$. Now repeat that logic!`,
    answerKey: `Unique Nash equilibrium is $0$ (by iterated elimination of strictly dominated strategies).`,
    modelSolution: `1. **Iterated Elimination of Dominated Strategies:**
   - Since all guesses lie in $[0, 100]$, the average $\\bar{x} \\le 100$, so $\\frac{2}{3}\\bar{x} \\le 66.\\bar{6}$. Any guess above $66.\\bar{6}$ is strictly dominated.
   - Knowing everyone eliminates $(66.\\bar{6}, 100]$, the average is at most $66.\\bar{6}$, so $\\frac{2}{3}\\bar{x} \\le 44.\\bar{4}$.
   - Repeating $k$ times caps guesses at $100(2/3)^k \\to 0$ as $k \\to \\infty$. Thus **$0$** is the unique Nash equilibrium.
2. **Real-world (Level-$k$ thinking):** In practice, not everyone believes everyone else is infinitely rational. Real rooms typically average around $20\\text{–}35$, so the winning guess is often $13\\text{–}22$ — a classic lesson in trading: **being "theoretically right" too early still loses money if the crowd is at Level 1–2!**`
  },

  // =========================================================================
  // 4. MARKET MAKING, SIZING & KELLY CRITERION
  // =========================================================================
  {
    id: 'bt-tr-kelly-overbet',
    category: 'trading',
    categoryLabel: 'Market Making & Kelly',
    difficulty: 'Classic',
    code: 'BT-13',
    title: 'Kelly Sizing & The Overbetting Trap',
    question: `You have a biased coin that lands Heads with probability $p = 0.6$ and Tails with probability $q = 0.4$. On each flip you can wager any fraction $f \\in [0, 1]$ of your current bankroll at even money ($+f$ on Heads, $-f$ on Tails).
1. Find the fraction $f^*$ that maximizes the long-run compound growth rate $g(f) = \\mathbb{E}[\\ln(W_1/W_0)]$.
2. Show that if you bet **double Kelly** ($f = 2f^*$), your long-run growth rate is actually **negative** (or near zero) despite having a $+20\\%$ edge per flip!`,
    hint: `Write $g(f) = p\\ln(1+f) + q\\ln(1-f)$, differentiate to find $f^* = p - q$, then evaluate $g(0.4)$ explicitly.`,
    answerKey: `$f^* = 0.20$ ($20\\%$ of bankroll), $g(0.20) \\approx +2.01\\%$/flip; at $f = 0.40$, $g(0.40) \\approx -0.24\\%$/flip (losing money long-term!).`,
    modelSolution: `1. The log-growth rate per flip is:
$$g(f) = 0.6\\ln(1 + f) + 0.4\\ln(1 - f).$$
Setting $g'(f) = \\frac{0.6}{1 + f} - \\frac{0.4}{1 - f} = 0$ gives $0.6(1 - f) = 0.4(1 + f) \\implies f^* = 0.6 - 0.4 = 0.20$ ($20\\%$).
At Kelly: $g(0.20) = 0.6\\ln(1.2) + 0.4\\ln(0.8) \\approx 0.10939 - 0.08926 = +0.02013$ ($+2.01\\%$ compounded per flip).

2. At double Kelly ($f = 0.40$):
$$g(0.40) = 0.6\\ln(1.4) + 0.4\\ln(0.6) \\approx 0.20188 - 0.20433 = -0.00245 < 0!$$
Even with a huge $+20\\%$ arithmetic edge per bet, overbetting $40\\%$ of your bankroll drives your wealth to **$0$ almost surely** as $n \\to \\infty$ due to variance drag!`
  },
  {
    id: 'bt-tr-glosten-milgrom',
    category: 'trading',
    categoryLabel: 'Market Making & Kelly',
    difficulty: 'Hard',
    code: 'BT-14',
    title: 'Adverse Selection & Fair Bid-Ask Spread',
    question: `You are a market maker quoting a bid $B$ and ask $A$ on a binary asset whose true value $V$ is equally likely to be $\\$0$ or $\\$100$.
A counterparty arrives: with probability $\\pi = 0.2$, they are **informed** (they know $V$ and will buy at $A$ if $V = 100$ or sell at $B$ if $V = 0$); with probability $1 - \\pi = 0.8$, they are a **noise trader** who buys or sells with equal probability $1/2$ regardless of $V$.
What competitive zero-profit **Ask $A$** and **Bid $B$** should you quote?`,
    hint: `Zero expected profit on a trade at your Ask means $A = \\mathbb{E}[V \\mid \\text{customer buys}]$. Use Bayes' theorem!`,
    answerKey: `$A = \\$60$, $B = \\$40$ (spread $= \\$20$).`,
    modelSolution: `In a competitive zero-profit market, your Ask must equal the conditional expectation of $V$ **given that a customer chooses to buy from you**:
$$A = \\mathbb{E}[V \\mid \\text{Buy}] = 100 \\cdot P(V = 100 \\mid \\text{Buy}).$$
Compute the buy probabilities:
- $P(\\text{Buy} \\mid V = 100) = \\pi(1) + (1 - \\pi)(0.5) = 0.2 + 0.4 = 0.6$.
- $P(\\text{Buy} \\mid V = 0) = \\pi(0) + (1 - \\pi)(0.5) = 0.4$.

By Bayes' theorem (since $P(V = 100) = P(V = 0) = 0.5$):
$$P(V = 100 \\mid \\text{Buy}) = \\frac{0.6}{0.6 + 0.4} = 0.6 \\implies A = \\$60.$$
By symmetry, $B = \\mathbb{E}[V \\mid \\text{Sell}] = \\$40$.
Even with zero inventory risk and zero operating cost, **adverse selection alone** forces a $\\$20$ bid-ask spread ($\\text{Spread} = 100\\pi$)!`
  },
  {
    id: 'bt-tr-red-black-martingale',
    category: 'trading',
    categoryLabel: 'Market Making & Kelly',
    difficulty: 'Medium',
    code: 'BT-15',
    title: 'Red-Black Deck Stopping Game',
    question: `Cards are drawn one by one without replacement from a standard 52-card deck ($26$ red, $26$ black). You win $+\\$1$ for each red card drawn and lose $-\\$1$ for each black card drawn.
You may stop the game at **any time** (after seeing any number of cards).
1. If you stop at a fixed deterministic card count $k$, what is your expected payoff?
2. Is the optimal stopping value strictly positive — and if you instead get paid $\\$1$ ONLY if the **next** card is red (and you can call "now!" once before the deck ends), what is the probability of winning under the best possible strategy?`,
    hint: `For Part 2, compare the probability that the *next* card is red to the probability that the *very last* card of the deck is red!`,
    answerKey: `Part 1: $\\$0$. Part 2: Optimal stopping on cumulative $+1/-1$ IS positive ($\\approx \\$2.62$), BUT calling "next card is red" has win probability **exactly $1/2$** for EVERY strategy!`,
    modelSolution: `1. At any deterministic $k$, expected reds $=$ expected blacks $= k/2$, so expected payoff is $\\$0$.
2. **Part 2a (cumulative $+1/-1$):** Because you can stop when ahead and wait when behind (and when 0 cards remain you are guaranteed $0$), the value is strictly positive (by DP on $(r, b)$ remaining, $V(26, 26) \\approx \\$2.62$).
3. **Part 2b (betting on the NEXT card being red):** Let $p_t = \\frac{R_t}{R_t + B_t}$ be the fraction of red cards remaining after $t$ cards are revealed. Notice $p_t$ is a **martingale**:
$$\\mathbb{E}[p_{t+1} \\mid \\mathcal{F}_t] = p_t \\cdot \\frac{R_t - 1}{N_t - 1} + (1 - p_t)\\cdot \\frac{R_t}{N_t - 1} = \\frac{R_t}{N_t} = p_t.$$
By the Optional Stopping Theorem, for **any** stopping time $\\tau$ (no matter how clever your card-counting rule!),
$$P(\\text{card } \\tau+1 \\text{ is red}) = \\mathbb{E}[p_\\tau] = p_0 = \\frac{26}{52} = \\frac{1}{2}!$$
*(Intuition: turning over the next card when you say "stop" is distributionally identical to peeking at the bottom card of the deck!)*`
  },
  {
    id: 'bt-tr-coin-market-making',
    category: 'trading',
    categoryLabel: 'Market Making & Kelly',
    difficulty: 'Hard',
    code: 'BT-16',
    title: 'Two-Player Asymmetric Card Trade',
    question: `Two cards are drawn independently from $\\text{Uniform}[0, 1]$: Alice sees $X$, Bob sees $Y$. They trade a contract worth $X + Y$.
Bob makes a **take-it-or-leave-it** offer to buy the contract from Alice at price $P$ (chosen knowing only $Y$). Alice accepts iff her expected value given $X$ is $\\le P$.
If Bob sees $Y = 0.6$ and wants to maximize his expected profit, what price $P$ should Bob offer?`,
    hint: `Alice does not know $Y$, so she expects $Y$ to be $0.5$ — wait: DOES she? If Bob offers $P$, Alice knows Bob only bids $P$ when $Y$ is high enough to profit! First solve the naive case (Alice uses $\\mathbb{E}[Y]=0.5$), then see what happens with fully rational Alice (No-Trade Theorem).`,
    answerKey: `Against a naive Alice: $P^* = 0.60$ (expected profit $0.005$). Against a fully rational Alice: **no mutually profitable trade exists** (Milgrom-Stokey No-Trade Theorem)!`,
    modelSolution: `1. **If Alice is naive** (assumes $\\mathbb{E}[Y] = 0.5$): Alice accepts iff $X + 0.5 \\le P \\iff X \\le P - 0.5$. Let $u = P - 0.5 \\in [0, 1]$. Given acceptance, $\\mathbb{E}[X \\mid X \\le u] = \\frac{u}{2}$, so Bob's expected profit is:
$$\\Pi(u) = u\\left(\\frac{u}{2} + 0.6 - (0.5 + u)\\right) = u\\left(0.10 - \\frac{u}{2}\\right) = 0.10u - 0.5u^2.$$
Maximizing gives $u^* = 0.10 \\implies P^* = 0.60$, with expected profit $\\Pi(0.10) = 0.10 \\times 0.05 = 0.005$.

2. **If Alice is fully rational (Quant Insight!):** Because it is a **zero-sum game**, if Bob expects strictly positive profit from offering $P$, Alice *must* expect strictly negative profit from accepting $P$! By backward induction (Aumann / Milgrom-Stokey **No-Trade Theorem**), a rational Alice refuses every profitable offer from Bob, and no trade occurs!`
  },

  // =========================================================================
  // 5. BAYESIAN & CONDITIONAL PARADOXES
  // =========================================================================
  {
    id: 'bt-by-two-envelopes',
    category: 'bayes',
    categoryLabel: 'Bayesian & Paradoxes',
    difficulty: 'Classic',
    code: 'BT-17',
    title: 'The Two-Envelope Paradox',
    question: `Two sealed envelopes contain $\\$X$ and $\\$2X$ respectively. You pick one at random, open it, and see $\\$100$. You are offered a free switch to the other envelope.
A naive argument says: *"The other envelope is equally likely to hold $\\$50$ or $\\$200$, so switching has expected value $\\frac{1}{2}(50) + \\frac{1}{2}(200) = \\$125 > \\$100$ — I should always switch!"*
Identify the exact mathematical flaw in this argument.`,
    hint: `Can $P(\\text{other} = 200 \\mid \\text{mine} = 100) = P(\\text{other} = 50 \\mid \\text{mine} = 100) = \\frac{1}{2}$ hold for *every* observed amount $y > 0$ under a proper probability distribution for $X$?`,
    answerKey: `No proper prior on $X$ makes $P(X = y/2 \\mid \\text{mine} = y) = P(X = y \\mid \\text{mine} = y) = 1/2$ for all $y$; the two "50/50" events correspond to different values of $X$.`,
    modelSolution: `Let $f(x)$ be the prior distribution of the smaller amount $X$. Given you observe $Y = 100$:
- Case A: $X = 100$ (you picked the smaller envelope) has joint weight $\\frac{1}{2}P(X = 100)$.
- Case B: $X = 50$ (you picked the larger envelope) has joint weight $\\frac{1}{2}P(X = 50)$.

By Bayes' theorem, the posterior probability that the other envelope has $\\$200$ is:
$$P(\\text{other} = 200 \\mid Y = 100) = \\frac{P(X = 100)}{P(X = 100) + P(X = 50)}.$$
This equals $\\frac{1}{2}$ for all $y$ **only if** $P(X = y) = P(X = y/2)$ for every $y > 0$ — which is impossible for any normalizable probability distribution (the total probability would diverge to $\\infty$)! Once you specify any valid prior for $X$, switching is profitable for *small* observed $y$ and unprofitable for *large* observed $y$, with net unconditional gain $= 0$.`
  },
  {
    id: 'bt-by-tuesday-boy',
    category: 'bayes',
    categoryLabel: 'Bayesian & Paradoxes',
    difficulty: 'Hard',
    code: 'BT-18',
    title: 'Boy-or-Girl: The "Born on Tuesday" Twist',
    question: `Assume boys and girls are equally likely ($1/2$ each), birthdays are uniform across the 7 days of the week, and children are independent. A family has 2 children.
1. Given *"at least one child is a boy"*, what is the probability both children are boys?
2. Given *"at least one child is a boy **born on a Tuesday**"*, what is the probability both children are boys?`,
    hint: `Count equally likely ordered pairs $(\\text{Child 1}, \\text{Child 2})$ out of $14 \\times 14 = 196$ total (gender, weekday) combinations.`,
    answerKey: `Part 1: $\\frac{1}{3} \\approx 33.3\\%$. Part 2: $\\frac{13}{27} \\approx 48.15\\%$.`,
    modelSolution: `1. Out of $\\{\\text{BB}, \\text{BG}, \\text{GB}, \\text{GG}\\}$, knowing "at least one boy" leaves $3$ equally likely outcomes, of which $1$ is BB $\\implies P = \\frac{1}{3}$.
2. Each child has $2 \\times 7 = 14$ equally likely (gender, day) states, giving $14^2 = 196$ ordered pairs:
   - Pairs where **at least one** is a Tuesday-boy: $14$ (Child 1 is Tue-boy) $+ 14$ (Child 2 is Tue-boy) $- 1$ (both are Tue-boys) $= 27$.
   - Pairs where **both are boys** AND at least one is a Tuesday-boy: $7$ (Child 1 is Tue-boy, Child 2 is any boy) $+ 7$ (Child 2 is Tue-boy, Child 1 is any boy) $- 1$ (both Tue-boys) $= 13$.

Therefore:
$$P(\\text{both boys} \\mid \\text{at least one Tue-boy}) = \\frac{13}{27} \\approx 48.15\\%!$$
*(Intuition: Adding a rare specific trait makes a 2-boy family nearly twice as likely to satisfy the condition as a 1-boy family, pushing the posterior from $1/3$ close to $1/2$!)*`
  },
  {
    id: 'bt-by-drunk-passenger',
    category: 'bayes',
    categoryLabel: 'Bayesian & Paradoxes',
    difficulty: 'Classic',
    code: 'BT-19',
    title: '100 Passengers & The Drunk First Passenger',
    question: `100 passengers board a 100-seat airplane one by one. Passenger 1 lost their boarding pass and sits in a uniformly random seat. Each subsequent passenger $k = 2, \\dots, 100$ sits in their own assigned seat if it is free, or otherwise picks uniformly at random from the remaining free seats.
What is the probability that **Passenger 100** gets to sit in their own assigned seat?`,
    hint: `Ignore everyone else's seats — track only Seat 1 and Seat 100. Whichever of those two seats gets occupied *first* completely decides Passenger 100's fate!`,
    answerKey: `Exactly $\\frac{1}{2}$ (independent of $n \\ge 2$).`,
    modelSolution: `Consider the two special seats: **Seat 1** and **Seat 100**.
- Whenever any passenger $k < 100$ is forced to choose randomly, Seat 1 and Seat 100 are completely symmetric — they are equally likely to be chosen.
- The moment *anyone* sits in **Seat 1**, every remaining passenger $j < 100$ finds their own seat free, so **Seat 100 stays free** for Passenger 100 (win!).
- The moment *anyone* sits in **Seat 100**, Passenger 100 definitely loses.

Since Seat 1 and Seat 100 are equally likely to be taken first, the probability Passenger 100 gets Seat 100 is **exact $\\frac{1}{2}$**!`
  },
  {
    id: 'bt-by-1000-coins',
    category: 'bayes',
    categoryLabel: 'Bayesian & Paradoxes',
    difficulty: 'Classic',
    code: 'BT-20',
    title: 'The 1,000-Coin Bag & 10 Heads in a Row',
    question: `A bag contains $999$ fair coins and $1$ double-headed coin (both sides Heads). You pull one coin at random, flip it $10$ times, and observe **10 Heads in a row**.
What is the exact probability that you pulled the double-headed coin?`,
    hint: `Compare the likelihood ratio: $1$ vs $(1/2)^{10} = 1/1024$, weighted by the prior odds $1 : 999$.`,
    answerKey: `$\\frac{1024}{2023} \\approx 50.62\\%$.`,
    modelSolution: `Let $D$ be the event of picking the double-headed coin and $E$ be observing 10 Heads.
- $P(D) = \\frac{1}{1000}$, $P(E \\mid D) = 1$.
- $P(D^c) = \\frac{999}{1000}$, $P(E \\mid D^c) = \\left(\\frac{1}{2}\\right)^{10} = \\frac{1}{1024}$.

By Bayes' theorem:
$$P(D \\mid E) = \\frac{\\frac{1}{1000} \\cdot 1}{\\frac{1}{1000} \\cdot 1 + \\frac{999}{1000} \\cdot \\frac{1}{1024}} = \\frac{1024}{1024 + 999} = \\frac{1024}{2023} \\approx 50.62\\%.$$
A great reminder of base-rate neglect: even after a 1-in-1024 streak, it's still roughly a 50/50 toss-up!`
  },

  // =========================================================================
  // 6. SYMMETRY, GEOMETRY & ORDER STATISTICS
  // =========================================================================
  {
    id: 'bt-sy-broken-stick',
    category: 'symmetry',
    categoryLabel: 'Symmetry & Order Stats',
    difficulty: 'Classic',
    code: 'BT-21',
    title: 'Broken Stick Triangle Probability',
    question: `A stick of length $1$ is broken at two independent uniformly random points $X, Y \\sim \\text{Uniform}(0, 1)$.
What is the probability that the three resulting pieces can form a triangle?`,
    hint: `Three pieces summing to $1$ form a triangle iff **every** piece has length $< \\frac{1}{2}$. Plot the valid region in the unit square $[0, 1]^2$!`,
    answerKey: `$\\frac{1}{4}$.`,
    modelSolution: `By symmetry, assume $X < Y$ (which accounts for half the unit square, area $\\frac{1}{2}$). The three piece lengths are $X$, $Y - X$, and $1 - Y$.
By the triangle inequality (since they sum to $1$), they form a triangle iff each piece is strictly less than $\\frac{1}{2}$:
$$X < \\frac{1}{2}, \\qquad Y - X < \\frac{1}{2}, \\qquad 1 - Y < \\frac{1}{2} \\iff Y > \\frac{1}{2}.$$
In the $(X, Y)$-plane, this is the right triangle with vertices $(0, \\frac{1}{2}), (\\frac{1}{2}, \\frac{1}{2}), (\\frac{1}{2}, 1)$, which has area $\\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8}$.
Including the symmetric case $Y < X$ doubles the area to $2 \\times \\frac{1}{8} = \\frac{1}{4}$.`
  },
  {
    id: 'bt-sy-order-stats',
    category: 'symmetry',
    categoryLabel: 'Symmetry & Order Stats',
    difficulty: 'Classic',
    code: 'BT-22',
    title: 'Expected Maximum of $n$ Uniforms (No Integration!)',
    question: `Let $U_1, U_2, \\dots, U_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Uniform}(0, 1)$ and let $U_{(1)} < U_{(2)} < \\dots < U_{(n)}$ be their sorted order statistics.
1. Find $\\mathbb{E}[U_{(k)}]$ for any $k \\in \\{1, \\dots, n\\}$ **without integrating** (pure symmetry!).
2. Deduce $\\mathbb{E}[\\max(U_1, \\dots, U_n)]$.`,
    hint: `Place $n + 1$ uniformly random points on a circle of circumference $1$. Cut the circle at the $(n+1)$-th point to form $[0, 1]$!`,
    answerKey: `$\\mathbb{E}[U_{(k)}] = \\frac{k}{n + 1}$, so $\\mathbb{E}[\\max] = \\frac{n}{n + 1}$.`,
    modelSolution: `Drop $n + 1$ i.i.d. uniform points on a **circle of circumference $1$**, dividing it into $n + 1$ arcs of lengths $L_1, L_2, \\dots, L_{n+1}$.
- By rotational symmetry, all $n + 1$ arc lengths have the exact same distribution, and since $\\sum_{j=1}^{n+1} L_j = 1$, linearity of expectation gives $\\mathbb{E}[L_j] = \\frac{1}{n + 1}$ for every $j$.
- Now cut the circle open at point $n + 1$ to map the circle to $[0, 1]$. The other $n$ points become i.i.d. $\\text{Uniform}(0, 1)$ variables, and the $k$-th smallest point is the sum of the first $k$ gaps:
$$\\mathbb{E}[U_{(k)}] = \\mathbb{E}[L_1 + \\dots + L_k] = \\frac{k}{n + 1}.$$
In particular, $\\mathbb{E}[\\max(U_1, \\dots, U_n)] = \\mathbb{E}[U_{(n)}] = \\frac{n}{n + 1}$.`
  },
  {
    id: 'bt-sy-ants-stick',
    category: 'symmetry',
    categoryLabel: 'Symmetry & Order Stats',
    difficulty: 'Classic',
    code: 'BT-23',
    title: '100 Ants Colliding on a 1-Metre Stick',
    question: `100 ants are placed at arbitrary positions on a 1-metre stick, each initially facing either left or right. At $t = 0$, all ants begin walking at a constant speed of $1\\text{ m/min}$. Whenever two ants collide head-on, both instantaneously reverse direction. When an ant reaches either end of the stick, it falls off.
1. What is the **maximum possible time** until all 100 ants have fallen off?
2. If positions and directions are chosen independently and uniformly at random, what is the **expected time** until the last ant falls off?`,
    hint: `When two identical ants bounce off each other, it is physically indistinguishable from the two ants **passing straight through each other**!`,
    answerKey: `Part 1: $1\\text{ min}$. Part 2: $\\frac{100}{101}\\text{ min}$.`,
    modelSolution: `Because all ants are identical and walk at the same speed $1\\text{ m/min}$, a head-on elastic bounce where Ant A reverses and Ant B reverses produces the **exact same set of occupied positions** as if Ant A and Ant B simply walked **straight through each other** without colliding!

1. Under pass-through equivalence, each ant walks straight to one end of the stick in at most $1\\text{ min}$, so the maximum possible time is **$1\\text{ min}$**.
2. For each ant $i$, its distance $D_i$ to the end it faces is $\\text{Uniform}(0, 1)$ independently of its direction (since $X_i$ and $1 - X_i$ are both $\\text{Uniform}(0, 1)$). Thus the time until the last ant falls off is $\\max(D_1, \\dots, D_{100})$, whose expectation is $\\frac{100}{101}\\text{ min}$!`
  },
  {
    id: 'bt-sy-semicircle',
    category: 'symmetry',
    categoryLabel: 'Symmetry & Order Stats',
    difficulty: 'Hard',
    code: 'BT-24',
    title: '$n$ Random Points in One Semicircle',
    question: `$n$ points are chosen independently and uniformly at random on the circumference of a circle.
What is the exact probability that all $n$ points lie within some **single semicircle** (an arc of length $\\le \\pi$)?`,
    hint: `For each point $i = 1, \\dots, n$, let $E_i$ be the event that all *other* $n - 1$ points lie in the clockwise semicircle starting at point $i$. Are the events $E_1, \\dots, E_n$ mutually exclusive?`,
    answerKey: `$\\frac{n}{2^{n - 1}}$ (e.g. $1$ for $n=2$, $\\frac{3}{4}$ for $n=3$, $\\frac{1}{2}$ for $n=4$).`,
    modelSolution: `For each $i \\in \\{1, \\dots, n\\}$, define $E_i$ as the event that all other $n - 1$ points fall inside the open clockwise semicircle of length $\\pi$ starting at point $i$.
- Given point $i$, each of the other $n - 1$ points independently lands in that clockwise semicircle with probability $\\frac{1}{2}$, so:
$$P(E_i) = \\frac{1}{2^{n - 1}}.$$
- **Key observation:** With probability $1$ (no two points are diametrically opposite), the events $E_1, E_2, \\dots, E_n$ are **mutually exclusive**! Why? If all $n$ points lie in a semicircle, there is a *unique* "first" (most counter-clockwise) point $i$ from which all others lie within $\\pi$ clockwise.

Therefore, by additivity of disjoint events:
$$P\\!\\left(\\bigcup_{i=1}^n E_i\\right) = \\sum_{i=1}^n P(E_i) = \\frac{n}{2^{n - 1}}.$$`
  }
];
