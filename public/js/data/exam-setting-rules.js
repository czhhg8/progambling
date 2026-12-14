// Singapore GCE A-Level (9758 H2 Math & 9649 H2 Further Math)
// Top-JC Promo/Prelim Paper-Setting Rules, Syllabus Guardrails, and Prompt Templates

export const FROZEN_PRELIM_EXAM_IDS = Object.freeze([
  'exam-h2-9758-p1-prelim',
  'exam-fm-9649-p1-prelim',
  'exam-h2-9758-p1',
  'h2-9758-func-graphs-a'
]);

export const ALEVEL_PAPER_SETTING_RULES = Object.freeze({
  standard: 'Top Singapore JC Promo/Prelim (NYJC / HCI / RI standard)',
  paperStructure: {
    fullPaperQuestionCount: { min: 10, max: 12 },
    fullPaperTotalMarks: 100,
    topicalPaperTotalMarks: 50,
    markDistributionExample: 'Three 6–8m questions, five 9–10m questions, and two to three 11–12m multi-stage questions',
    compressedSubPartMarks: { min: 6, max: 8, requiredSteps: '3 to 4 connected algebraic, geometric, or analytical steps without intermediate sub-part scaffolding' },
    paper1ContextualFinaleMinMarks: 12,
    crossTopicSynthesisExamples: [
      'Maclaurin Series + ODEs',
      'Parametric Calculus + Volumes/Concavity',
      '3D Vectors + Optimization',
      'Eigenvalues/Diagonalisation + Coupled Recurrences',
      "Conics Tangency + Vieta's Formulas"
    ],
    parameterAndDomainRigor: [
      'Require unknown constants (a, b, k, p, d) forcing discriminant/case analysis',
      'Enforce strict domain checks (ln, inverse trig, square roots, division by zero)',
      'Include non-obvious "Hence deduce" variable substitutions (e.g. u = -|x| or z = w^-1)'
    ],
    promptPhasingRule:
      'No "By _____," method-hinting stems unless it makes the question strictly more restrictive AND the same effect cannot be achieved using the word "Hence".',
    antiCrammingRule:
      'No tacked-on "also find / also prove / and explain / and determine" fluff and no cramming 3+ separate asks into a single 2–3m sub-part; allocate fair marks (e.g. 3m for composite + range, 3m for Argand evaluation + triangle area, 4m for quadratic + non-obvious conjugate deduction), avoid unnatural rates like rate of change of displacement from the origin on implicit curves, and phrase u_n = S_n - S_{n-1} checks as "and determine whether your formula holds for n = 1" rather than "verifying explicitly".'
  },
  endingVariety: {
    maxLeastIntegerPerPaper: 1,
    antiRepetitionRule:
      'Do NOT tack a threshold-n ("find the least positive integer n") or limit-tail ending onto every sequence, recurrence, series, or matrix question when the main proof, closed-form expression, or matrix power already concludes naturally.',
    preferredClosingPrompts: [
      'Geometric or physical interpretation',
      'Invariant properties or subspace geometry',
      'Parameter conditions / convergence domains',
      'Cross-part algebraic or graphical deductions'
    ]
  },
  syllabusGuardrails: {
    excludedFromBoth9758And9649: [
      'Mathematical Induction (MI) — excluded from both 9758 H2 Math and 9649 H2 Further Math'
    ],
    h2Math9758: {
      code: '9758',
      note: 'Topic lists are non-exhaustive examples, not closed lists.',
      includeExamples: [
        'Equations and inequalities',
        'Functions and graphs (including conics, y^2 = f(x), |f(x)|, f(|x|), 1/f(x) with VA -> closed x-intercept)',
        'Sequences and series (AP/GP, sigma notation, u_n = S_n - S_{n-1}, recurrence relations)',
        '3D Vectors (lines, planes, projections, point-to-line/plane distances, angles, dot/cross products)',
        'Complex numbers (Cartesian form, conjugate root theorem, Argand diagrams and basic operations)',
        'Calculus (differentiation/integration techniques, Maclaurin series, separable ODEs, Cartesian areas/volumes, applications)',
        'Statistics (P&C, DRV, Binomial, Normal, CLT, 1-sample z-test, correlation and regression)'
      ],
      excludeStrict: [
        'Mathematical induction',
        'Polar/exponential complex form (r e^(i theta))',
        "De Moivre's theorem",
        'nth roots of complex numbers',
        'Argand loci',
        'Shortest distance or common perpendicular between two skew lines',
        'Triple products',
        'Method of differences / telescoping series',
        'Reduction formulae',
        'Non-stationary points of inflexion (analytically)',
        'Parametric second derivatives (d^2y/dx^2)',
        'Parametric areas or volumes of revolution'
      ]
    },
    h2FurtherMath9649: {
      code: '9649',
      note: 'Topic lists are non-exhaustive examples, not closed lists.',
      includeExamples: [
        'Eigenvalues, eigenvectors, and diagonalisation (including non-diagonalisable defectiveness checks)',
        'Linear transformations (im(T), ker(T), Rank-Nullity; students are not expected to row-reduce matrices larger than 3x3)',
        'Second-order linear homogeneous recurrences and coupled first-order matrix recurrences',
        'Polar curves (r >= 0 only: tangents, areas, arc lengths)',
        "Conics and locus proofs (director circle / Vieta gradient methods)",
        'Euler-Cauchy and resonant second-order constant-coefficient ODEs, integrating factors',
        'Numerical methods (Fixed-Point Iteration staircase/cobweb analysis, Newton-Raphson failure/sensitivity, Trapezium/Simpson, Euler/Improved Euler)',
        'Further Statistics (Poisson, Geometric, CRV, 1-sample/paired t-test, 2-sample Normal test, chi-squared GoF/independence, CIs, Sign test, Wilcoxon matched-pair signed-rank without ties)'
      ],
      excludeStrict: [
        'Mathematical induction',
        'Hyperbolic trigonometry',
        'Cayley-Hamilton theorem / minimal polynomials / quadratic forms',
        'Coupled ODEs (only coupled linear first-order recurrences are in syllabus)',
        'Row-reducing any matrix larger than 3x3',
        '2-sample pooled t-test, Yates continuity correction, tied ranks in Wilcoxon',
        'Type I / Type II error and statistical power'
      ]
    }
  },
  sanityChecks: {
    thresholdLeastIntegerCheck:
      'Verify that any "find the least positive integer n" inequality does not trivially hold at small initial indices (n = 1 or n = 2) due to exact cancellation, or explicitly specify the valid domain (e.g. n >= 2).',
    parameterAndEdgeCaseCheck:
      'Verify that all constants yield non-degenerate, solvable equations, boundary cases (e.g. vertical tangents h = +-a in conics or t = 1 in parametric curves) are handled cleanly in the mark scheme, and exact answers simplify cleanly.',
    schemaCompatibility:
      'Preserve existing JSON/canvas exam schema with explicit [B1]/[M1]/[A1] mark allocations summing exactly to q.marks and step-by-step reference solutions.'
  }
});

/**
 * Builds a structured paper-setting prompt template for generating a new
 * Singapore GCE A-Level 9758 (H2 Math) or 9649 (H2 Further Math) Prelim paper.
 */
export function buildPrelimPaperGenerationPrompt({ syllabusCode = '9758', paperNumber = 1, title = '' } = {}) {
  const isFM = String(syllabusCode) === '9649';
  const spec = isFM
    ? ALEVEL_PAPER_SETTING_RULES.syllabusGuardrails.h2FurtherMath9649
    : ALEVEL_PAPER_SETTING_RULES.syllabusGuardrails.h2Math9758;
  const label = isFM ? 'H2 Further Mathematics (9649)' : 'H2 Mathematics (9758)';
  const p = ALEVEL_PAPER_SETTING_RULES.paperStructure;

  return `You are a Chief Paper Setter for a top Singapore Junior College (NYJC / HCI / RI Prelim standard).
Generate a full 100-mark ${label} Paper ${paperNumber}${title ? ` — ${title}` : ''} following ALL rules below:

1. PAPER STRUCTURE & RIGOR:
- 10 to 12 questions totaling exactly 100 marks (${p.markDistributionExample}).
- Include several compressed 6–8 mark single sub-parts requiring ${p.compressedSubPartMarks.requiredSteps}.
- Blend multiple syllabus topics within single questions (e.g. ${p.crossTopicSynthesisExamples.join('; ')}).
- Require unknown constants (a, b, k, p, d) forcing discriminant/case analysis, strict domain checks, and non-obvious "Hence deduce" substitutions.
- Prompt Phrasing Rule: ${p.promptPhasingRule}
${paperNumber === 1 ? `- End Paper 1 with a >= ${p.paper1ContextualFinaleMinMarks}-mark real-world contextual modelling question requiring deriving the model from physical/geometric rates before solving and interpreting limiting behaviour.` : '- Include contextual applied modelling without spoiling the distribution or statistical test name in the prompt.'}

2. ENDING VARIETY & ANTI-REPETITION:
- Cap "find the least positive integer n" (or threshold-n) sub-parts to AT MOST ONCE per paper.
- Do NOT tack threshold-n or limit-tail endings onto every sequence, recurrence, series, or matrix question. Vary closings across: ${ALEVEL_PAPER_SETTING_RULES.endingVariety.preferredClosingPrompts.join(', ')}.

3. STRICT SEAB SYLLABUS GUARDRAILS (${spec.code} — ${spec.note}):
- INCLUDE (non-exhaustive): ${spec.includeExamples.join('; ')}.
- STRICTLY EXCLUDE: ${spec.excludeStrict.join('; ')}.

4. PRE-OUTPUT MATHEMATICAL SANITY CHECKS:
- Threshold-n check: ${ALEVEL_PAPER_SETTING_RULES.sanityChecks.thresholdLeastIntegerCheck}
- Parameter/edge-case check: ${ALEVEL_PAPER_SETTING_RULES.sanityChecks.parameterAndEdgeCaseCheck}

5. SCHEMA & MARK SCHEME COMPATIBILITY:
- Output valid JS/JSON matching the app exam schema ({ id, code, title, durationMins, totalMarks, questions: [{ id, topic, marks, prompt, rubric, solution }] }).
- Every solution must contain explicit [B1]/[M1]/[A1] tags whose total equals q.marks exactly.`;
}
