/**
 * Progressive Spoiler-Free Hints & Interactive M1/A1/B1 Self-Marking Rubrics
 *
 * Exports:
 *   - CURATED_HINTS
 *   - getProgressiveHint({ prompt, solution, topic, isPhysics })
 *   - buildMarkingCheckpoints({ prompt, totalMarks, answerOnly, isPhysics })
 */

/**
 * Curated pattern-matched strategic nudges.
 * CRITICAL RULE FOR MATH EXAMS:
 *   Never name a hidden proof technique (e.g. "Use Pigeonhole" or "Use Cauchy-Schwarz")
 *   when the question does not state it. Nudge with the first concrete observation,
 *   substitution, or structural check instead.
 */
export const CURATED_HINTS = [
  // ---- H2 Physics (9478) Patterns ----
  {
    physicsOnly: true,
    pattern: /first law|thermodynamic|isothermal|adiabatic|isobaric|isochoric|\\Delta U\s*=\s*Q/i,
    hint: 'Start by writing the First Law in 9478 sign convention ($\\Delta U = Q + W$, where $W$ is work done ON the gas) and identify which of $\\Delta U$, $Q$, or $W$ is zero for each process before computing.'
  },
  {
    physicsOnly: true,
    pattern: /faraday|lenz|flux linkage|induced e\.m\.f|electromagnetic induction|generator|eddy/i,
    hint: 'Express the magnetic flux linkage $N\\Phi = NBA\\cos\\theta$ as a function of time or position first, then differentiate to get $|E| = \\left|\\frac{d(N\\Phi)}{dt}\\right|$ and use opposition to the flux change to determine polarity.'
  },
  {
    physicsOnly: true,
    pattern: /rc\s*circuit|time constant|capacitor|discharg|charg.*exponential|\\tau\s*=\s*RC/i,
    hint: 'Identify the initial value at $t = 0$ and the steady-state asymptote as $t \\to \\infty$, then link them through the time constant $\\tau = RC$ in the exponential decay/growth equation.'
  },
  {
    physicsOnly: true,
    pattern: /infinite square well|quantum well|de broglie|photoelectric|stopping potential|work function|x-ray|heisenberg/i,
    hint: 'Write down the governing energy or wavelength relation first (e.g. $E = hf = hc/\\lambda$, $E_{k,\\max} = hf - \\Phi$, or $\\lambda = h/p$) and convert all energies consistently between $\\text{eV}$ and $\\text{J}$ before substituting.'
  },
  {
    physicsOnly: true,
    pattern: /gravitational|satellite|geostationary|escape speed|kepler|orbital/i,
    hint: 'Equate the gravitational force $\\frac{GMm}{r^2}$ to the required centripetal force $m\\omega^2 r$ (or $mv^2/r$) using the centre-to-centre radius $r = R + h$, and check whether energy conservation uses negative potential energy $U = -\\frac{GMm}{r}$.'
  },
  {
    physicsOnly: true,
    pattern: /simple harmonic|shm|oscillat|pendulum|spring-mass|resonance|damping/i,
    hint: 'Identify the equilibrium position where net force is zero, write the restoring force for a small displacement $x$ from equilibrium, and show it takes the form $a = -\\omega^2 x$ to read off $\\omega$ and $T = 2\\pi/\\omega$.'
  },
  {
    physicsOnly: true,
    pattern: /superposition|double-slit|diffraction grating|stationary wave|standing wave|interference|path difference/i,
    hint: 'Determine the path difference $\\Delta L$ (or phase difference $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta L$) between the superposing waves and check whether the sources are in phase or antiphase before applying the constructive/destructive condition.'
  },
  {
    physicsOnly: true,
    pattern: /projectile|trajectory|launch|cliff|range|air resistance/i,
    hint: 'Resolve the initial velocity into independent horizontal ($u\\cos\\theta$) and vertical ($u\\sin\\theta$) components, choose a consistent positive direction, and use the vertical kinematics to find the flight time first.'
  },
  {
    physicsOnly: true,
    pattern: /collision|momentum|impulse|elastic|inelastic|recoil/i,
    hint: 'Define a positive direction and write conservation of linear momentum for the closed system first; only invoke kinetic energy conservation (or $u_1 - u_2 = v_2 - v_1$) if the collision is explicitly elastic.'
  },
  {
    physicsOnly: true,
    pattern: /electric field|electric potential|equipotential|coulomb|parallel plate/i,
    hint: 'Check whether the quantity asked is a vector (field strength $E$, resolve components) or a scalar (potential $V$, add algebraically with signs), and remember $E = -\\frac{dV}{dr}$ links them.'
  },
  {
    physicsOnly: true,
    pattern: /nuclear|binding energy|mass defect|half-life|decay constant|activity|fission|fusion/i,
    hint: 'Compute the mass defect $\\Delta m$ carefully in atomic mass units (or $\\text{kg}$) keeping full precision before converting via $\\Delta E = \\Delta m c^2$, and track whether electron masses cancel in the nuclear reaction.'
  },
  {
    physicsOnly: true,
    pattern: /potentiometer|internal resistance|kirchhoff|terminal p\.d|e\.m\.f|potential divider/i,
    hint: 'Redraw the circuit to identify series/parallel blocks clearly, apply $V = E - Ir$ to each source, and check whether the galvanometer is at null balance (zero branch current).'
  },

  // ---- Olympiad / H3 / Pure Math Patterns (Zero Method-Name Spoilers!) ----
  {
    physicsOnly: false,
    pattern: /pigeonhole|dirichlet|box principle/i,
    hint: 'Count the total number of objects you have and compare it against the number of distinct categories, remainders, or sub-regions they can fall into—can two objects be forced to share the same slot?'
  },
  {
    physicsOnly: false,
    pattern: /cauchy-schwarz|cauchy–schwarz|titu|engel/i,
    hint: 'Look at the squared numerators and positive denominators (or products of sums): try pairing terms into two vectors whose inner product matches the middle expression and test when equality occurs.'
  },
  {
    physicsOnly: false,
    pattern: /am-gm|am–gm|arithmetic.*geometric/i,
    hint: 'Verify that every term is strictly positive first, then check if splitting or weighting terms so their product cancels the variables gives a sharp lower bound—and confirm the equality case is actually attainable.'
  },
  {
    physicsOnly: false,
    pattern: /vieta|root.*coeff|sum of roots|product of roots/i,
    hint: 'Avoid solving for the individual roots directly; instead express the target symmetric expression in terms of the elementary sums and products of the roots from the polynomial\'s coefficients.'
  },
  {
    physicsOnly: false,
    pattern: /functional equation|for all .*f\(/i,
    hint: 'Start by testing simple plug-ins such as $x = 0$, $y = 0$, $y = x$, or $y = -x$ to pin down $f(0)$, check injectivity/surjectivity, and see whether $f$ is additive or multiplicative.'
  },
  {
    physicsOnly: false,
    pattern: /invariant|monovariant|parity|colouring|coloring|chessboard|game|strategy/i,
    hint: 'Track what happens to a simple quantity—such as parity, sum modulo $m$, or alternating cell colour—after a single legal move, and check if it stays unchanged or strictly decreases.'
  },
  {
    physicsOnly: false,
    pattern: /induction|strong induction|well-ordering|infinite descent/i,
    hint: 'Verify the smallest base case(s) explicitly, write down what you need to bridge from $k$ (or all values $\\le k$) to $k + 1$, and isolate the exact difference between the $k$ and $k + 1$ expressions.'
  },
  {
    physicsOnly: false,
    pattern: /modular|congruence|divisib|fermat|euler.*totient|lifting the exponent|lte|chinese remainder|quadratic residue/i,
    hint: 'Test small cases and reduce the equation modulo a well-chosen prime or prime power (often $3, 4, 8,$ or $p$ dividing a coefficient) to restrict the possible remainders or exponents.'
  },
  {
    physicsOnly: false,
    pattern: /telescop|method of differences|partial fraction/i,
    hint: 'Rewrite the general $r$-th term as a difference $g(r) - g(r + 1)$ (or $g(r) - g(r + 2)$) and write out the first three and last two terms explicitly to see which terms survive cancellation.'
  },
  {
    physicsOnly: false,
    pattern: /differential equation|integrating factor|separable|second-order|homogeneous.*de|characteristic equation/i,
    hint: 'Classify the equation\'s structure first (separable, first-order linear, exact substitution, or constant-coefficient) and find the general solution with arbitrary constant(s) before applying initial conditions.'
  },
  {
    physicsOnly: false,
    pattern: /eigenvalue|eigenvector|diagonalis|rank-nullity|jordan|spectral|svd|orthogonal/i,
    hint: 'Check the kernel/image dimensions or compute $\\det(A - \\lambda I) = 0$ carefully, and verify whether algebraic and geometric multiplicities match before assuming a basis of eigenvectors exists.'
  },
  {
    physicsOnly: false,
    pattern: /hypothesis test|p-value|significance level|confidence interval|chi-squared|wilcoxon|sign test|t-test|z-test/i,
    hint: 'State $H_0$ and $H_1$ clearly (checking one-tailed vs. two-tailed), verify the distribution and variance of the test statistic under $H_0$, and compare the $p$-value or critical region against $\\alpha$.'
  },
  {
    physicsOnly: false,
    pattern: /black-scholes|it[oô]|girsanov|martingale|brownian|risk-neutral|put-call parity|garch|stationary/i,
    hint: 'Write the dynamics under the appropriate measure ($\\mathbb{P}$ vs. $\\mathbb{Q}$), check for any second-order quadratic variation term $(dW_t)^2 = dt$, and verify the boundary or no-arbitrage condition.'
  },
  {
    physicsOnly: false,
    pattern: /vector|plane|line.*intersect|foot of perpendicular|skew|normal vector|dot product|cross product/i,
    hint: 'Sketch the geometric relationship (direction vectors vs. plane normals), express a general point on the line in parametric form $\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{d}$, and translate perpendicularity into a zero dot product.'
  },
  {
    physicsOnly: false,
    pattern: /complex|argand|de moivre|roots of unity|locus|conjugate/i,
    hint: 'Decide first whether Cartesian form ($z = x + iy$) or geometric/modulus-argument properties simplify the condition faster, and remember that non-real roots come in conjugate pairs only when all coefficients are real.'
  },
  {
    physicsOnly: false,
    pattern: /improper integral|reduction formula|integration by parts|maclaurin|taylor/i,
    hint: 'Check for singularities or infinite limits first, pick $u$ and $dv$ so differentiation simplifies the integrand, and evaluate boundary terms via explicit limits rather than plugging in $\\infty$.'
  },
  {
    physicsOnly: false,
    pattern: /circumcircle|incircle|orthocentre|power of a point|radical axis|homothety|cyclic|similar triangle/i,
    hint: 'Draw a clean diagram, chase equal angles to hunt for cyclic quadrilaterals or similar triangles, and check whether lengths from a common intersection point satisfy a constant product relation.'
  }
];

/**
 * Strips final numerical answers, "Therefore/Hence ... = ..." conclusions,
 * and excessive LaTeX blocks from a candidate first-step snippet so it never spoils.
 */
function sanitizeFirstStep(rawStep) {
  if (!rawStep) return '';
  let s = String(rawStep)
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Drop leading part markers like "(a)", "Part (a):", "Step 1:", "Solution:"
  s = s.replace(/^(?:\*\*?)?(?:part\s*)?(?:\([a-z0-9ivx]+\)\s*)+:?\s*/i, '');
  s = s.replace(/^(?:\*\*?)?(?:step\s*\d+|solution|proof|hint)\s*[:.-]?\s*(?:\*\*?)?\s*/i, '');

  // Cut off before any answer-revealing connector
  const cutMarkers = [
    /\b(?:therefore|thus|hence|so the (?:final )?answer|giving|which gives|we obtain|we get|yields|equals)\b/i,
    /\\therefore/i,
    /\\Rightarrow/i,
    /\\implies/i
  ];
  for (const rx of cutMarkers) {
    const idx = s.search(rx);
    if (idx > 24) {
      s = s.slice(0, idx).trim();
    }
  }

  // Strip trailing numeric evaluation like "= 12.4 m/s" or "= 42"
  s = s.replace(/=\s*-?\d+(?:\.\d+)?(?:\s*\\times\s*10\^\{?-?\d+\}?)?(?:\s*\\text\{[^}]*\})?(?:\s*[a-zA-Z%/^0-9-]+)?\s*\$?\.?$/i, '').trim();
  // Remove unbalanced trailing $ if stripping cut inside math mode
  const dollarCount = (s.match(/(?<!\\)\$/g) || []).length;
  if (dollarCount % 2 === 1) {
    const lastDollar = s.lastIndexOf('$');
    if (lastDollar >= 0) s = s.slice(0, lastDollar).trim();
  }

  // Clean dangling punctuation
  s = s.replace(/[,;:=+\-–—\s]+$/, '').trim();
  if (s.length > 165) {
    s = s.slice(0, 162).replace(/\s+\S*$/, '').trim() + '...';
  }
  return s;
}

/**
 * Generates a spoiler-free 1-2 sentence strategic hint without ever revealing
 * the final numerical answer or full proof.
 *
 * @param {object} params
 * @param {string} [params.prompt]
 * @param {string} [params.solution]
 * @param {string} [params.topic]
 * @param {boolean} [params.isPhysics=false]
 * @returns {string}
 */
export function getProgressiveHint({ prompt = '', solution = '', topic = '', isPhysics = false } = {}) {
  const safePrompt = String(prompt || '');
  const safeSolution = String(solution || '');
  const safeTopic = String(topic || '');
  const combined = `${safeTopic} ${safePrompt} ${safeSolution}`;

  // 1. Check curated high-signal patterns first (respecting physics vs math domain)
  for (const entry of CURATED_HINTS) {
    if (entry.physicsOnly && !isPhysics) continue;
    if (!entry.physicsOnly && isPhysics) continue;
    if (entry.pattern.test(combined)) {
      return entry.hint;
    }
  }

  // 2. Try extracting a safe, non-spoiler opening setup from the solution
  if (safeSolution.trim()) {
    const firstSentence = safeSolution
      .split(/(?<=[.!?])\s+|\n+/)
      .map(line => line.trim())
      .find(line => line.length >= 18 && !/^\s*(?:answer|final answer|ans)\s*[:=]/i.test(line));

    const cleaned = sanitizeFirstStep(firstSentence);
    // Only use extracted step if it looks substantive, isn't mostly digits, and doesn't leak an exact result
    const digitRatio = cleaned ? (cleaned.replace(/[^0-9]/g, '').length / cleaned.length) : 1;
    if (cleaned && cleaned.length >= 25 && digitRatio < 0.22 && !/\b(?:answer|exact value)\b/i.test(cleaned)) {
      const opening = cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
      const prefix = isPhysics
        ? 'Start by setting up the governing physical relation before substituting values: '
        : 'Start by organizing the opening structure before simplifying: ';
      return `${prefix}${opening}${/[.!?]$/.test(opening) ? '' : '.'}`;
    }
  }

  // 3. Fallback domain-specific strategic nudge
  if (isPhysics) {
    return 'Start by listing the given quantities in SI units, identifying the governing physical law or conserved quantity, and writing the symbolic equation before substituting any numbers.';
  }

  if (/\b(?:prove|show that|deduce|hence show)\b/i.test(safePrompt)) {
    return 'Start by unpacking the definitions of every term in the hypothesis, testing a small concrete case to spot the pattern, and identifying the exact bridge needed to reach the target statement.';
  }

  return 'Start by translating all given conditions into clean equations or a quick sketch, checking boundary cases or domain restrictions before manipulating algebraically.';
}

/**
 * Splits `text` into clean sequential mathematical steps without ever splitting
 * inside `$ ... $` or `$$ ... $$` math delimiters.
 */
function splitSolutionStepsSafe(seg) {
  const s = String(seg || '').replace(/\r\n?/g, '\n').trim();
  if (!s) return [];
  const rawChunks = [];
  let cur = '';
  let inSingle = false;
  let inDouble = false;

  const flush = () => {
    const t = cur.replace(/\s+/g, ' ').trim();
    if (t) rawChunks.push(t);
    cur = '';
  };

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\' && i + 1 < s.length) {
      cur += ch + s[i + 1];
      i++;
      continue;
    }
    if (ch === '$' && s[i + 1] === '$' && !inSingle) {
      inDouble = !inDouble;
      cur += '$$';
      i++;
      continue;
    }
    if (ch === '$' && !inDouble) {
      inSingle = !inSingle;
      cur += '$';
      continue;
    }
    if (!inSingle && !inDouble) {
      if (ch === '\n') {
        flush();
        continue;
      }
      if ((ch === ';' || ch === '.') && (i + 1 >= s.length || /\s/.test(s[i + 1]))) {
        // Avoid splitting on "e.g.", "i.e.", "vs.", "Eq.", "Fig."
        const tail = cur.slice(-5).toLowerCase();
        if (ch === '.' && /(?:e\.g|i\.e|vs|eq|fig|approx|const)$/.test(tail)) {
          cur += ch;
          continue;
        }
        flush();
        continue;
      }
    }
    cur += ch;
  }
  flush();
  return rawChunks.filter((c) => c.length >= 4);
}

function stripMarkTags(text) {
  return String(text || '')
    .replace(/\[(?:[MAB]\d+)\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[,;:\s]+$/, '')
    .trim();
}

function balanceTruncate(text, maxLen = 115) {
  let t = String(text || '').replace(/\$\$/g, '$').replace(/\s+/g, ' ').trim();
  if (!t) return '';
  if (t.length > maxLen) {
    // Try not to truncate in the middle of $...$
    let cut = t.slice(0, maxLen - 1);
    const dollars = (cut.match(/(?<!\\)\$/g) || []).length;
    if (dollars % 2 === 1) {
      const nextDollar = t.indexOf('$', cut.length);
      if (nextDollar !== -1 && nextDollar <= maxLen + 28) {
        cut = t.slice(0, nextDollar + 1);
      } else {
        const prevDollar = cut.lastIndexOf('$');
        if (prevDollar > 12) cut = cut.slice(0, prevDollar);
      }
    } else {
      cut = cut.replace(/\s+\S*$/, '');
    }
    t = cut.trim() + '…';
  }
  const finalDollars = (t.match(/(?<!\\)\$/g) || []).length;
  if (finalDollars % 2 === 1) {
    const last = t.lastIndexOf('$');
    if (last >= 0) t = t.slice(0, last).trim();
  }
  return t.replace(/[,;:\s]+$/, '').trim();
}

/**
 * Returns 3 escalating, question-specific, KaTeX-safe hints:
 *   [0] Level 1 — Strategy Nudge (zero spoiler)
 *   [1] Level 2 — First Key Step / Opening Setup (question-specific from solution)
 *   [2] Level 3 — Mid-Solution Milestone / Next-Part Bridge (question-specific from solution)
 */
export function getMultiLevelHints({ prompt = '', solution = '', topic = '', isPhysics = false } = {}) {
  const safePrompt = String(prompt || '');
  const safeSolution = String(solution || '');

  // Level 1: High-level strategic nudge (no spoilers)
  const level1 = getProgressiveHint({ prompt: safePrompt, solution: '', topic, isPhysics });

  // Extract clean sequential steps across the solution (stripping [M1]/[A1]/[B1] tags)
  const cleanSol = stripMarkTags(safeSolution);
  const steps = splitSolutionStepsSafe(cleanSol)
    .map((st) => st.replace(/^\s*(?:\*\*)?\([a-z]\)(?:\([ivx]+\))?(?:\*\*)?\s*[:\-]?\s*/i, '').trim())
    .filter((st) => st.length >= 10);

  // Level 2: Opening concrete setup / equation from this specific question
  let level2 = '';
  if (steps.length > 0) {
    // Strip the very last "= final" if step 0 is short & contains the whole answer
    let s0 = steps[0];
    if (steps.length === 1 && s0.includes('\\implies')) {
      s0 = s0.split(/\\implies/)[0].trim();
      const d = (s0.match(/(?<!\\)\$/g) || []).length;
      if (d % 2 === 1) s0 += '$';
    }
    level2 = `Opening step: ${balanceTruncate(s0, 140)}`;
  } else {
    level2 = isPhysics
      ? 'Write down the exact governing equation linking the given quantities first, check all SI unit conversions, and isolate the target unknown symbolically.'
      : 'Write down the governing equation or definition from the given conditions, check any domain/sign restrictions, and simplify before solving.';
  }

  // Level 3: Mid-solution checkpoint or Part (b) opening setup
  let level3 = '';
  const partBSeg = extractSolutionSegment(cleanSol, '(b)');
  if (partBSeg) {
    const bSteps = splitSolutionStepsSafe(partBSeg);
    if (bSteps.length > 0) {
      let b0 = bSteps[0];
      if (bSteps.length === 1 && b0.includes('\\implies')) {
        b0 = b0.split(/\\implies/)[0].trim();
        const d = (b0.match(/(?<!\\)\$/g) || []).length;
        if (d % 2 === 1) b0 += '$';
      }
      level3 = `For Part (b) / continuation: ${balanceTruncate(b0, 145)}`;
    }
  }
  if (!level3 && steps.length >= 3) {
    const midIdx = Math.floor(steps.length / 2);
    level3 = `Key intermediate milestone: ${balanceTruncate(steps[midIdx], 145)}`;
  } else if (!level3 && steps.length === 2) {
    let s1 = steps[1];
    if (s1.includes('\\implies')) {
      s1 = s1.split(/\\implies/)[0].trim();
      const d = (s1.match(/(?<!\\)\$/g) || []).length;
      if (d % 2 === 1) s1 += '$';
    }
    level3 = `Next step to connect: ${balanceTruncate(s1, 145)}`;
  }
  if (!level3) {
    level3 = isPhysics
      ? 'Check sign conventions, substitute known constants carefully, and verify your final answer has the right order of magnitude and SI units.'
      : 'Check all roots/cases against the domain constraints, verify boundary or equality conditions, and simplify to exact form.';
  }

  return [
    { level: 1, title: 'Level 1 · Strategy', text: level1 },
    { level: 2, title: 'Level 2 · First Key Step', text: level2 },
    { level: 3, title: 'Level 3 · Key Milestone', text: level3 }
  ];
}

export function normalizeHintLevel(raw) {
  if (raw === true) return 1;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n <= 3 ? n : 0;
}

export function nextHintLevel(raw) {
  const cur = normalizeHintLevel(raw);
  return cur >= 3 ? 0 : cur + 1;
}

export function getHintButtonLabel(raw) {
  const lvl = normalizeHintLevel(raw);
  if (lvl === 0) return '💡 Hint';
  if (lvl === 1) return '💡 Next Hint (1/3)';
  if (lvl === 2) return '💡 Next Hint (2/3)';
  return '💡 Hide Hints (3/3)';
}

export function renderMultiLevelHintsHtml(hints, rawLevel, formatRichTextFn) {
  const lvl = normalizeHintLevel(rawLevel);
  if (lvl <= 0 || !Array.isArray(hints) || !hints.length) return '';
  return hints
    .slice(0, lvl)
    .map(
      (h) =>
        `<div class="hint-level-row" style="margin-bottom:${h.level < lvl ? '8px;padding-bottom:8px;border-bottom:1px dashed var(--border)' : '0'}"><strong>💡 ${h.title}:</strong> ${formatRichTextFn(h.text)}</div>`
    )
    .join('');
}

/**
 * Detects the primary SEAB / NUS command word in a sub-part prompt snippet
 * and returns its pedagogical marking emphasis.
 */
function detectCommandWord(snippet, isPhysics) {
  const s = String(snippet || '');
  const rules = [
    { rx: /\bdefine\b/i, word: 'Define', conceptual: true, cue: 'Formal definition with exact conditions & symbols' },
    { rx: /\bwhat is meant by\b/i, word: 'What is meant by', conceptual: true, cue: 'Definition + physical/mathematical significance' },
    { rx: /\bstate\b/i, word: 'State', conceptual: true, cue: 'Concise, exact statement or value' },
    { rx: /\bexplain\b/i, word: 'Explain', conceptual: true, cue: isPhysics ? 'Cause → physical law → effect chain' : 'Clear logical justification referencing theorem/condition' },
    { rx: /\bdescribe\b/i, word: 'Describe', conceptual: true, cue: 'Key observable features / trend with specifics' },
    { rx: /\bcompare\b/i, word: 'Compare', conceptual: true, cue: 'Both similarities and differences stated' },
    { rx: /\bsuggest\b/i, word: 'Suggest', conceptual: true, cue: 'Reasoned application of principles to novel context' },
    { rx: /\bsketch\b/i, word: 'Sketch', conceptual: true, cue: 'Labelled axes, correct shape, intercepts & asymptotes/turning points' },
    { rx: /\b(?:prove|show that|hence show|show)\b/i, word: 'Show / Prove', conceptual: false, cue: 'Every algebraic/logical step shown explicitly (no working backwards)' },
    { rx: /\b(?:deduce|predict)\b/i, word: 'Deduce', conceptual: false, cue: 'Follows logically from previous part / given result' },
    { rx: /\bestimate\b/i, word: 'Estimate', conceptual: false, cue: 'Reasoned order-of-magnitude / stated simplifying assumption' },
    { rx: /\bdetermine\b/i, word: 'Determine', conceptual: false, cue: 'Formula + substitution from data/previous part' },
    { rx: /\b(?:calculate|evaluate|compute)\b/i, word: 'Calculate', conceptual: false, cue: isPhysics ? 'Full working + exact SI units & appropriate s.f.' : 'Full working + exact simplified value' },
    { rx: /\b(?:solve|find)\b/i, word: 'Find / Solve', conceptual: false, cue: 'Valid method + all valid roots/solutions (reject extraneous)' }
  ];
  for (const r of rules) {
    if (r.rx.test(s)) return r;
  }
  return { word: '', conceptual: false, cue: '' };
}

/**
 * Extracts explicit inline `[M1]`, `[A1]`, `[B1]`, `[M2]`, `[A2]`, `[B2]` tags
 * directly from a solution segment when present (all 35 Prelim papers!).
 */
function extractInlineTaggedSteps(solutionSeg) {
  const seg = String(solutionSeg || '').trim();
  if (!seg || !/\[[MAB]\d+\]/.test(seg)) return null;

  const rx = /((?:\[[MAB]\d+\]\s*)+)/g;
  const out = [];
  let lastEnd = 0;
  let match;
  while ((match = rx.exec(seg)) !== null) {
    const clause = stripMarkTags(seg.slice(lastEnd, match.index)).replace(/^[.,;:\s]+/, '').trim();
    const tagMatches = [...match[1].matchAll(/\[([MAB])(\d+)\]/g)];
    for (const tm of tagMatches) {
      const code = `${tm[1]}${tm[2]}`;
      const pts = parseInt(tm[2], 10) || 1;
      out.push({
        code,
        marks: pts,
        text: balanceTruncate(clause || 'Valid step & justification', 120)
      });
    }
    lastEnd = match.index + match[0].length;
  }
  return out.length ? out : null;
}

/**
 * Extracts the segment of `solution` corresponding to `partLabel` (e.g. "(a)", "(b)", "(a)(i)").
 */
function extractSolutionSegment(solution, partLabel) {
  const sol = String(solution || '').trim();
  if (!sol) return '';
  if (!partLabel) return sol;

  const esc = partLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startRx = new RegExp(`(?:^|[\\n\\r\\s])(?:\\*\\*)?${esc}(?:\\*\\*)?\\s*[:\\-]?\\s*`, 'i');
  const m = startRx.exec(sol);
  if (!m) return '';
  const from = m.index + m[0].length;
  const rest = sol.slice(from);
  const nextPart = rest.search(/\r?\n\s*(?:\*\*)?\([a-z]\)(?:\([ivx]+\))?(?:\*\*)?\s/i);
  return (nextPart >= 0 ? rest.slice(0, nextPart) : rest).trim();
}

function extractAnswerKeyPreview(seg) {
  if (!seg) return '';
  const cleaned = stripMarkTags(seg).replace(/\r?\n+/g, ' ').replace(/\s+/g, ' ').trim();
  const parts = cleaned.split(/(?:\\implies|\\Rightarrow|⇒|therefore|thus|hence|giving|so\s+)/i);
  let tail = parts.length > 1 ? parts[parts.length - 1].trim() : cleaned;
  const lastSentence = tail.split(/(?<=[.!?])\s+/).filter(Boolean).pop() || tail;
  tail = lastSentence.trim();
  const firstDollar = tail.indexOf('$');
  const dollarCount = (tail.match(/(?<!\\)\$/g) || []).length;
  if (dollarCount % 2 === 1 && firstDollar > 0) {
    tail = '$' + tail;
  }
  return balanceTruncate(tail, 108);
}

/**
 * Builds question-specific M1 / A1 / B1 answer-scheme checkpoints for a single part of `marks` marks:
 * 1. If `solutionSeg` has explicit `[M1]`/`[A1]`/`[B1]` inline tags matching `marks`, uses those exact steps verbatim.
 * 2. Otherwise decomposes `solutionSeg` into its concrete mathematical/physical steps so every mark slot
 *    shows the exact expression, method, or answer key required for THIS question.
 */
function buildPartCheckpoints({ partLabel, marks, snippet, solutionSeg = '', isPhysics, startIndex }) {
  const m = Math.max(0, Math.round(marks));
  if (m === 0) return [];

  const cmd = detectCommandWord(snippet, isPhysics);
  const cmdTag = cmd.word ? `[${cmd.word}] ` : '';
  const prefix = partLabel ? `Part ${partLabel} ${cmdTag}— ` : cmdTag ? `${cmdTag}— ` : '';
  const conceptual = cmd.conceptual;

  const items = [];
  let idx = startIndex;

  const push = (code, desc, pts = 1) => {
    items.push({
      id: `cp-${idx++}`,
      label: `${prefix}${desc}`,
      code,
      marks: pts
    });
  };

  // Tier 1: Exact inline [M1]/[A1]/[B1] tags in solution (all Prelim papers + any tagged solution)
  const tagged = extractInlineTaggedSteps(solutionSeg);
  if (tagged && tagged.reduce((s, t) => s + t.marks, 0) === m) {
    for (const t of tagged) {
      push(t.code, t.text, t.marks);
    }
    return items;
  }

  // Tier 2: Question-specific step decomposition from solutionSeg
  const cleanSeg = stripMarkTags(solutionSeg);
  const steps = splitSolutionStepsSafe(cleanSeg);
  const keyAns = extractAnswerKeyPreview(cleanSeg);

  if (m === 1) {
    const code = conceptual ? 'B1' : 'A1';
    const desc = keyAns || (steps[0] ? balanceTruncate(steps[0], 115) : cmd.cue || 'Exact final answer');
    push(code, desc, 1);
    return items;
  }

  // Distribute concrete solution steps cleanly across m slots
  const targetSlots = m <= 6 ? m : 5;
  const slotMarks = [];
  if (m <= 6) {
    for (let i = 0; i < m; i++) slotMarks.push(1);
  } else {
    const base = Math.floor(m / targetSlots);
    let rem = m - base * targetSlots;
    for (let i = 0; i < targetSlots; i++) {
      slotMarks.push(base + (rem > 0 ? 1 : 0));
      if (rem > 0) rem--;
    }
  }

  for (let s = 0; s < targetSlots; s++) {
    const pts = slotMarks[s];
    const isFirst = s === 0;
    const isLast = s === targetSlots - 1;
    const code = conceptual
      ? `B${pts}`
      : isLast
        ? `A${pts}`
        : `M${pts}`;

    let desc = '';
    if (steps.length > 0) {
      if (isLast && keyAns) {
        desc = `Final result: ${keyAns}`;
      } else if (steps.length >= targetSlots) {
        const stepIdx = Math.min(steps.length - 1, Math.floor((s / targetSlots) * steps.length));
        desc = balanceTruncate(steps[stepIdx], 115);
      } else {
        const stepIdx = Math.min(steps.length - 1, s);
        if (s < steps.length) {
          desc = balanceTruncate(steps[stepIdx], 115);
        } else if (isLast && keyAns) {
          desc = `Final result: ${keyAns}`;
        } else {
          desc = isFirst
            ? `${cmd.cue || 'Setup & governing equation'}`
            : `Complete derivation leading to ${keyAns || 'final result'}`;
        }
      }
    } else {
      desc = isFirst
        ? cmd.cue || (isPhysics ? 'Governing physical law & setup' : 'Opening formulation & setup')
        : isLast
          ? isPhysics ? 'Final value with SI units & appropriate s.f.' : 'Exact simplified final answer & conclusion'
          : 'Valid intermediate algebraic / logical progression';
    }

    push(code, desc, pts);
  }

  return items;
}

/**
 * Parses `[Xm]` sub-part tags from `prompt` and matches each sub-part against `solution`
 * to build command-word + answer-key M1 / A1 / B1 self-marking checkpoints summing to `totalMarks`.
 */
export function buildMarkingCheckpoints({ prompt = '', solution = '', totalMarks = 1, answerOnly = false, isPhysics = false } = {}) {
  const targetTotal = Math.round(Number(totalMarks));
  if (!Number.isFinite(targetTotal) || targetTotal <= 0) {
    return [];
  }

  if (answerOnly) {
    const ans = extractAnswerKeyPreview(solution);
    return [
      {
        id: 'cp-1',
        label: ans ? `Exact non-negative integer answer (Key: ${ans})` : 'Exact non-negative integer answer',
        code: 'A1',
        marks: targetTotal
      }
    ];
  }

  const safePrompt = String(prompt || '');
  const tagRegex = /(?:(?:\*\*?)?\(([a-z])(?:\)\s*\(([ivx]+|\d+)\))?\)(?:\*\*?)?\s*)?\[(\d+)\s*m(?:arks?)?\]/gi;
  const parsedParts = [];
  let match;

  while ((match = tagRegex.exec(safePrompt)) !== null) {
    const letter = match[1] ? match[1].toLowerCase() : '';
    const sub = match[2] ? match[2].toLowerCase() : '';
    const pts = parseInt(match[3], 10);
    if (!Number.isFinite(pts) || pts <= 0) continue;

    const snippet = safePrompt.slice(Math.max(0, match.index - 20), Math.min(safePrompt.length, match.index + match[0].length + 110));

    let partLabel = '';
    if (letter && sub) {
      partLabel = `(${letter})(${sub})`;
    } else if (letter) {
      partLabel = `(${letter})`;
    } else {
      const lineStart = safePrompt.lastIndexOf('\n', match.index) + 1;
      const lineBefore = safePrompt.slice(lineStart, match.index);
      const prior = lineBefore.match(/\(([a-z])\)[\s]*(\(([ivx]+|\d+)\))?/i);
      if (prior) {
        partLabel = prior[2] ? `(${prior[1].toLowerCase()})${prior[2].toLowerCase()}` : `(${prior[1].toLowerCase()})`;
      } else {
        partLabel = `(${String.fromCharCode(97 + parsedParts.length)})`;
      }
    }

    parsedParts.push({ partLabel, marks: pts, snippet });
  }

  const parsedSum = parsedParts.reduce((s, p) => s + p.marks, 0);

  let checkpoints = [];
  if (parsedParts.length > 0 && parsedSum === targetTotal) {
    let nextIdx = 1;
    for (const part of parsedParts) {
      const solutionSeg = extractSolutionSegment(solution, part.partLabel);
      const partCps = buildPartCheckpoints({
        partLabel: part.partLabel,
        marks: part.marks,
        snippet: part.snippet,
        solutionSeg,
        isPhysics,
        startIndex: nextIdx
      });
      checkpoints.push(...partCps);
      nextIdx += partCps.length;
    }
  } else {
    checkpoints = buildPartCheckpoints({
      partLabel: '',
      marks: targetTotal,
      snippet: safePrompt.slice(0, 160),
      solutionSeg: String(solution || ''),
      isPhysics,
      startIndex: 1
    });
  }

  const finalSum = checkpoints.reduce((s, c) => s + c.marks, 0);
  if (finalSum !== targetTotal && checkpoints.length > 0) {
    const diff = targetTotal - finalSum;
    const last = checkpoints[checkpoints.length - 1];
    if (last.marks + diff >= 1) {
      last.marks += diff;
    } else {
      checkpoints = [
        {
          id: 'cp-1',
          label: isPhysics ? 'Complete valid method, derivation & final answer with units' : 'Complete valid method & final answer',
          code: 'A1',
          marks: targetTotal
        }
      ];
    }
  }

  return checkpoints;
}
