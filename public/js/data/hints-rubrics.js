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
 * Classifies whether a sub-part prompt text is primarily conceptual/definition/explanation
 * (B1-heavy) versus calculation/derivation (M1/A1-heavy).
 */
function isConceptualPart(snippet) {
  return /\b(?:state|define|explain|describe|suggest|sketch|comment|distinguish|compare|justify why|give a reason)\b/i.test(snippet || '');
}

/**
 * Builds M1 / A1 / B1 checkpoints for a single part of `marks` marks,
 * guaranteeing the returned checkpoints sum to `marks`.
 */
function buildPartCheckpoints({ partLabel, marks, snippet, isPhysics, startIndex }) {
  const m = Math.max(0, Math.round(marks));
  if (m === 0) return [];

  const prefix = partLabel ? `Part ${partLabel}: ` : '';
  const conceptual = isConceptualPart(snippet);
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

  if (m === 1) {
    if (conceptual) {
      push('B1', isPhysics ? 'Accurate physical definition / principle stated' : 'Clear statement / justification', 1);
    } else {
      push('A1', isPhysics ? 'Correct value with appropriate units & s.f.' : 'Exact final answer', 1);
    }
    return items;
  }

  if (m === 2) {
    if (conceptual) {
      push('B1', isPhysics ? 'Key physical principle / condition identified' : 'Key condition / property identified', 1);
      push('B1', isPhysics ? 'Clear causal link to the observed effect' : 'Complete logical conclusion', 1);
    } else {
      push('M1', isPhysics ? 'Valid governing equation & substitution' : 'Valid setup / formula', 1);
      push('A1', isPhysics ? 'Correct final value, units & s.f.' : 'Exact final answer & justification', 1);
    }
    return items;
  }

  if (m === 3) {
    if (conceptual && isPhysics) {
      push('B1', 'Relevant physical law / mechanism stated', 1);
      push('B1', 'Correct application to the given context', 1);
      push('B1', 'Clear concluding comparison / consequence', 1);
    } else {
      push('M1', isPhysics ? 'Valid governing formula / free-body setup' : 'Valid setup / formula', 1);
      push('M1', isPhysics ? 'Correct algebraic / numerical progression' : 'Correct algebraic/numerical progression', 1);
      push('A1', isPhysics ? 'Exact final answer with units & s.f.' : 'Exact final answer & units/justification', 1);
    }
    return items;
  }

  // For 4+ marks: structured M1 / B1 / A1 breakdown summing to m
  // Keep checkpoint count ergonomic (1m each up to 6m; compact 1m-2m milestones for very large single-part questions)
  if (m <= 6) {
    push('M1', isPhysics ? 'Valid governing principle & initial setup' : 'Valid initial setup / formulation', 1);
    const middleCount = m - 2;
    for (let i = 0; i < middleCount; i++) {
      if (i === middleCount - 1 && m >= 5) {
        push('B1', isPhysics ? 'Boundary condition / sign convention / assumption check' : 'Domain / boundary / edge-case justification', 1);
      } else {
        push('M1', `Intermediate step ${i + 1}: valid algebraic / logical progression`, 1);
      }
    }
    push('A1', isPhysics ? 'Exact final answer with units & s.f.' : 'Exact final answer & complete conclusion', 1);
    return items;
  }

  // Large single-part question (e.g. 7m-20m Olympiad/H3 proof or unsplit structured question)
  const setupMarks = Math.max(1, Math.floor(m * 0.2));
  const finalMarks = Math.max(1, Math.min(2, Math.floor(m * 0.15)));
  const checkMarks = Math.max(1, Math.floor(m * 0.15));
  const remaining = m - setupMarks - finalMarks - checkMarks;
  const mid1 = Math.ceil(remaining / 2);
  const mid2 = remaining - mid1;

  push('M1', isPhysics ? 'Governing principles, assumptions & initial setup' : 'Opening formulation, definitions & key observation', setupMarks);
  if (mid1 > 0) push('M1', isPhysics ? 'Core derivation & intermediate calculations' : 'Core derivation / main lemma established', mid1);
  if (mid2 > 0) push('M1', isPhysics ? 'Secondary derivation & quantitative synthesis' : 'Completing main cases & algebraic progression', mid2);
  push('B1', isPhysics ? 'Physical justification, limits & sign/unit consistency' : 'Edge cases, equality conditions & logical rigor', checkMarks);
  push('A1', isPhysics ? 'Final numerical/symbolic result with units & s.f.' : 'Complete final answer / Q.E.D. conclusion', finalMarks);

  return items;
}

/**
 * Parses `[Xm]` sub-part tags from `prompt` and returns an array of interactive
 * M1 / A1 / B1 self-marking checkpoints whose marks ALWAYS sum to `totalMarks`.
 *
 * @param {object} params
 * @param {string} [params.prompt]
 * @param {number} params.totalMarks
 * @param {boolean} [params.answerOnly=false]
 * @param {boolean} [params.isPhysics=false]
 * @returns {Array<{ id: string, label: string, code: 'M1'|'A1'|'B1', marks: number }>}
 */
export function buildMarkingCheckpoints({ prompt = '', totalMarks = 1, answerOnly = false, isPhysics = false } = {}) {
  const targetTotal = Math.round(Number(totalMarks));
  if (!Number.isFinite(targetTotal) || targetTotal <= 0) {
    return [];
  }

  // SMO Round 1 / integer answer-only mode
  if (answerOnly) {
    return [
      {
        id: 'cp-1',
        label: 'Exact non-negative integer answer',
        code: 'A1',
        marks: targetTotal
      }
    ];
  }

  const safePrompt = String(prompt || '');

  // Match sub-parts with [Xm] or [X marks] tags:
  // Supports: "(a) [2m]", "(a)(i) [3m]", "(b) (ii) [2m]", "**(a)** [3m]", or standalone "[3m]"
  const tagRegex = /(?:(?:\*\*?)?\(([a-z])(?:\)\s*\(([ivx]+|\d+)\))?\)(?:\*\*?)?\s*)?\[(\d+)\s*m(?:arks?)?\]/gi;
  const parsedParts = [];
  let match;

  while ((match = tagRegex.exec(safePrompt)) !== null) {
    const letter = match[1] ? match[1].toLowerCase() : '';
    const sub = match[2] ? match[2].toLowerCase() : '';
    const pts = parseInt(match[3], 10);
    if (!Number.isFinite(pts) || pts <= 0) continue;

    // Look ahead slightly for context keywords ("State", "Define", "Calculate", etc.)
    const snippet = safePrompt.slice(Math.max(0, match.index - 20), Math.min(safePrompt.length, match.index + match[0].length + 90));

    let partLabel = '';
    if (letter && sub) {
      partLabel = `(${letter})(${sub})`;
    } else if (letter) {
      partLabel = `(${letter})`;
    } else {
      // Check if an immediate preceding "(a)" or "(i)" appeared earlier on the same line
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
      const partCps = buildPartCheckpoints({
        partLabel: part.partLabel,
        marks: part.marks,
        snippet: part.snippet,
        isPhysics,
        startIndex: nextIdx
      });
      checkpoints.push(...partCps);
      nextIdx += partCps.length;
    }
  } else {
    // No sub-part tags or tag sum differs from totalMarks -> clean full-question rubric
    checkpoints = buildPartCheckpoints({
      partLabel: '',
      marks: targetTotal,
      snippet: safePrompt.slice(0, 140),
      isPhysics,
      startIndex: 1
    });
  }

  // Hard invariant safeguard: guarantee sum === targetTotal unconditionally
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
