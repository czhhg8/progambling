// Pillar I: Pure NUS Mathematics & Statistics Core (12 Modules, 6 Syllabus Sections Each)
// Strictly faithful to official NUSMods MA / ST syllabi — pure theory, proofs & math examples only.

export const MATH_MODULES = [
  {
    id: 'nus-ma1100',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 1000 (4 Units)',
    requirementSlot: 'Math Foundation (MA1100 / MA1100T)',
    code: 'MA1100 / MA1100T',
    title: 'Basic Discrete Mathematics',
    subtitle: 'Propositional & Predicate Logic, Proof Techniques, Sets, Functions, Cardinality & Relations',
    difficulty: 'L1000 Foundational',
    readMinutes: 35,
    prerequisites: ['H2 Mathematics'],
    summary:
      'The foundational proof-writing course for NUS Mathematics covering formal logic, proof strategies, set theory, functions, countability, equivalence relations, and elementary number theory.',
    sections: [
      {
        heading: '1. Propositional Logic, Equivalence & Truth Tables',
        body: `Compound statements are built from $\\neg$ (not), $\\land$ (and), $\\lor$ (or), $\\implies$ (implication), and $\\iff$ (biconditional).
- **Material Implication**: $P \\implies Q \\equiv \\neg P \\lor Q$ (vacuously true whenever $P$ is false!).
- **De Morgan’s Laws**: $\\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q$ and $\\neg(P \\lor Q) \\equiv \\neg P \\land \\neg Q$.
- **Contrapositive vs Converse**: $P \\implies Q$ is logically equivalent to its contrapositive $\\neg Q \\implies \\neg P$, NOT to its converse $Q \\implies P$.`
      },
      {
        heading: '2. Predicate Logic & Nested Quantifiers',
        body: `Predicates $P(x)$ become statements under universal ($\\forall$) and existential ($\\exists$) quantifiers.
- **Order Matters**: $\\forall x \\in \\mathbb{R},\\; \\exists y \\in \\mathbb{R},\\; x + y = 0$ is TRUE ($y = -x$), whereas $\\exists y \\in \\mathbb{R},\\; \\forall x \\in \\mathbb{R},\\; x + y = 0$ is FALSE!
- **Negating Quantifiers**: $\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$ and $\\neg(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\neg P(x)$.`
      },
      {
        heading: '3. Core Proof Techniques & Mathematical Induction',
        body: `Every higher NUS math course relies on four formal proof frameworks:
1. **Direct Proof**: Assume $P$, deduce $Q$ via definitions and axioms.
2. **Contrapositive Proof**: Assume $\\neg Q$, deduce $\\neg P$.
3. **Proof by Contradiction**: Assume $P \\land \\neg Q$, derive an impossibility.
4. **Weak & Strong Induction**: Verify base case(s) $P(n_0)$, then prove $P(k) \\implies P(k+1)$ (or $\\forall j \\in [n_0, k], P(j) \\implies P(k+1)$), equivalent to the **Well-Ordering Principle** of $\\mathbb{N}$.`,
        example: {
          title: 'MA1100 Classic: Proof by Contradiction that $\\sqrt{2}$ is Irrational',
          problem: 'Prove that $\\sqrt{2} \\notin \\mathbb{Q}$.',
          solution: `Suppose $\\sqrt{2} = a/b$ with $a, b \\in \\mathbb{Z}, b \\neq 0$, and $\\gcd(a, b) = 1$. Then $2b^2 = a^2$, so $a^2$ is even $\\implies a = 2k \\implies 2b^2 = 4k^2 \\implies b^2 = 2k^2 \\implies b$ is even, contradicting $\\gcd(a, b) = 1$.`
        }
      },
      {
        heading: '4. Naive Set Theory, Power Sets & Indexed Families',
        body: `Prove set equality $A = B$ by **double inclusion** ($A \\subseteq B$ and $B \\subseteq A$).
- **Power Set**: $\\mathcal{P}(A)$ is the set of all subsets of $A$; if $|A| = n$, then $|\\mathcal{P}(A)| = 2^n$.
- **Cartesian Product**: $A \\times B = \\{(a, b) : a \\in A, b \\in B\\}$.
- **Indexed Unions & Intersections**: $\\left(\\bigcup_{i \\in I} A_i\\right)^c = \\bigcap_{i \\in I} A_i^c$.`
      },
      {
        heading: '5. Functions, Bijections & Cardinality (Countable vs Uncountable)',
        body: `For $f: A \\to B$: **injective** ($f(x_1) = f(x_2) \\implies x_1 = x_2$), **surjective** ($\\forall y \\in B, \\exists x \\in A, f(x)=y$), **bijective** (both $\\iff f^{-1}$ exists).
- Two sets have equal cardinality $|A| = |B|$ iff a bijection exists.
- **Countably Infinite**: $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}$ all have cardinality $\\aleph_0$.
- **Cantor’s Theorem**: $|A| < |\\mathcal{P}(A)|$ for every set $A$; in particular, $\\mathbb{R}$ is **uncountable** (Cantor diagonalization).`
      },
      {
        heading: '6. Equivalence Relations, Partitions & Modular Arithmetic',
        body: `A binary relation $\\sim$ on $A$ is an **equivalence relation** iff it is reflexive, symmetric, and transitive. The set of equivalence classes forms a **partition** of $A$ into pairwise disjoint nonempty subsets.
In $\\mathbb{Z}$, $a \\equiv b \\pmod n \\iff n \\mid (a - b)$ defines congruence classes $\\mathbb{Z}_n$. By **Bézout’s Identity**, $\\gcd(a, n) = ax + ny$, so $a$ has a multiplicative inverse mod $n$ iff $\\gcd(a, n) = 1$.`,
        example: {
          title: 'MA1100 Worked Example: Modular Inverse via Euclidean Algorithm',
          problem: 'Find the multiplicative inverse of $17$ modulo $43$ using Bézout’s Identity.',
          solution: `Euclidean algorithm: $43 = 2(17) + 9$, $17 = 1(9) + 8$, $9 = 1(8) + 1$. Back-substituting gives $1 = 9 - 8 = 9 - (17 - 9) = 2(9) - 17 = 2(43 - 2\\cdot 17) - 17 = 2(43) - 5(17)$. Reducing modulo $43$ yields $-5\\cdot 17 \\equiv 1 \\pmod{43}$, so $17^{-1} \\equiv 38 \\pmod{43}$.`
        }
      }
    ],
    pitfalls: [
      'Confusing contrapositive ($\\neg Q \\implies \\neg P$) with converse ($Q \\implies P$).',
      'Forgetting the base case or assuming $P(k+1)$ inside an induction proof.'
    ]
  },
  {
    id: 'nus-ma2001',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'Compulsory Core (MA2001)',
    code: 'MA2001',
    title: 'Linear Algebra I',
    subtitle: 'Linear Systems, RREF, Matrix Algebra, Vector Spaces, Determinants, Eigenvalues & Orthogonality',
    difficulty: 'L2000 Core',
    readMinutes: 35,
    prerequisites: ['H2 Mathematics'],
    summary:
      'Complete NUS MA2001 syllabus: Gaussian elimination, matrix invertibility, Euclidean subspaces, basis & rank-nullity, determinants, diagonalization, Gram-Schmidt, and least squares.',
    sections: [
      {
        heading: '1. Systems of Linear Equations & Row Reduction (RREF)',
        body: `Elementary row operations (swap, scale, add multiple) preserve the solution set of $A\\mathbf{x} = \\mathbf{b}$ and transform $[A \\mid \\mathbf{b}]$ into unique **Reduced Row Echelon Form (RREF)**.
A system is consistent iff the last column is not a pivot column; a consistent system has a unique solution iff every variable column is a pivot column, and infinitely many solutions iff free variables exist.`
      },
      {
        heading: '2. Matrix Algebra, Elementary Matrices & Invertibility',
        body: `Every elementary row operation corresponds to left-multiplication by an invertible **elementary matrix** $E$. Thus $A$ is invertible iff $A = E_k \\cdots E_1$ (a product of elementary matrices) iff $\\text{RREF}(A) = I_n$.
Compute $A^{-1}$ by row-reducing $[A \\mid I_n] \\to [I_n \\mid A^{-1}]$. Remember $(AB)^{-1} = B^{-1}A^{-1}$ and $(AB)^\\top = B^\\top A^\\top$.`
      },
      {
        heading: '3. Euclidean Vector Spaces, Subspaces & Linear Span',
        body: `A subset $V \\subseteq \\mathbb{R}^n$ is a **subspace** iff $\\mathbf{0} \\in V$ and $\\alpha\\mathbf{u} + \\beta\\mathbf{v} \\in V$ for all $\\mathbf{u}, \\mathbf{v} \\in V, \\alpha, \\beta \\in \\mathbb{R}$.
Every $m \\times n$ matrix $A$ defines four fundamental subspaces: **Column Space** $\\text{Col}(A) \\subseteq \\mathbb{R}^m$, **Row Space** $\\text{Row}(A) \\subseteq \\mathbb{R}^n$, **Nullspace** $\\text{Null}(A) \\subseteq \\mathbb{R}^n$, and **Left Nullspace** $\\text{Null}(A^\\top) \\subseteq \\mathbb{R}^m$.`
      },
      {
        heading: '4. Linear Independence, Basis, Dimension & Rank-Nullity',
        body: `Vectors $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ are **linearly independent** iff $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0} \\implies c_1 = \\dots = c_k = 0$. A **basis** is a linearly independent spanning set; every basis of $V$ has the same size $\\dim(V)$.
- **Rank-Nullity Theorem**: $\\text{rank}(A) + \\text{nullity}(A) = n$, with $\\dim\\text{Col}(A) = \\dim\\text{Row}(A) = \\text{rank}(A)$.`,
        example: {
          title: 'MA2001 Worked Example: Bases for Col(A), Null(A) & Rank-Nullity',
          problem: 'For $A = \\begin{pmatrix} 1 & 2 & 1 & 0 \\\\ 2 & 4 & 3 & 1 \\end{pmatrix}$, find bases for $\\text{Col}(A)$ and $\\text{Null}(A)$ and verify Rank-Nullity.',
          solution: `Row-reducing gives $\\text{RREF}(A) = \\begin{pmatrix} 1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}$ with pivot columns $1$ and $3$. Taking original columns $1$ and $3$ gives a basis $\\{(1,2)^\\top, (1,3)^\\top\\}$ for $\\text{Col}(A)$ ($\\text{rank}(A) = 2$). Setting free variables $x_2 = s, x_4 = t$ gives $x_1 = -2s + t, x_3 = -t$, so $\\text{Null}(A) = \\text{span}\\{(-2,1,0,0)^\\top, (1,0,-1,1)^\\top\\}$ ($\\text{nullity}(A) = 2$), verifying $2 + 2 = 4$.`
        }
      },
      {
        heading: '5. Determinants, Eigenvalues & Diagonalization',
        body: `The determinant $\\det(A)$ is multilinear and alternating in rows/columns, satisfies $\\det(AB) = \\det(A)\\det(B)$, and $\\det(A) \\neq 0 \\iff A$ is invertible.
Eigenvalues satisfy $\\det(A - \\lambda I) = 0$ with eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$. $A$ is **diagonalizable** over $\\mathbb{R}$ ($A = PDP^{-1}$) iff $\\mathbb{R}^n$ has a basis of eigenvectors iff its characteristic polynomial splits over $\\mathbb{R}$ and geometric multiplicity equals algebraic multiplicity for every eigenvalue.`
      },
      {
        heading: '6. Orthogonality, Gram-Schmidt & Least Squares Projection',
        body: `An orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$ satisfies $\\mathbf{q}_i^\\top \\mathbf{q}_j = \\delta_{ij}$. **Gram-Schmidt** orthogonalizes any linearly independent set, yielding $A = QR$.
The orthogonal projection of $\\mathbf{b}$ onto $\\text{Col}(A)$ minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|_2^2$ and solves the **Normal Equations** $A^\\top A\\hat{\\mathbf{x}} = A^\\top \\mathbf{b}$. For symmetric $A = A^\\top$, eigenvectors of distinct eigenvalues are orthogonal and $A = QDQ^\\top$.`,
        example: {
          title: 'MA2001 Worked Example: Orthogonal Diagonalization',
          problem: 'Orthogonally diagonalize $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.',
          solution: `$\\det(A - \\lambda I) = (2-\\lambda)^2 - 1 = 0 \\implies \\lambda_1 = 3, \\lambda_2 = 1$. Unit eigenvectors $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1,1)^\\top, \\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1,-1)^\\top$ give $A = Q\\,\\text{diag}(3,1)\\,Q^\\top$.`
        }
      }
    ],
    pitfalls: [
      'Row operations change $\\text{Col}(A)$ — always pick pivot columns from the ORIGINAL matrix $A$ for a basis of $\\text{Col}(A)$.',
      'Equal eigenvalues do not automatically prevent diagonalization (e.g. $I_n$), nor do they guarantee it (e.g. shear matrices).'
    ]
  },
  {
    id: 'nus-ma2002',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'Compulsory Core (MA2002)',
    code: 'MA2002',
    title: 'Calculus',
    subtitle: 'Limits, Continuity, Differentiation, MVT, Taylor’s Theorem, Integration, Improper Integrals & ODEs',
    difficulty: 'L2000 Core',
    readMinutes: 35,
    prerequisites: ['H2 Mathematics'],
    summary:
      'Complete NUS MA2002 syllabus: $\\epsilon$-$\\delta$ limits, continuity theorems, derivatives & MVT, Taylor polynomials, Riemann integration, improper integrals, and first-order ODEs.',
    sections: [
      {
        heading: '1. Limits, One-Sided Limits & $\\epsilon$-$\\delta$ Continuity',
        body: `$\\lim_{x \\to a} f(x) = L \\iff \\forall \\epsilon > 0, \\exists \\delta > 0: 0 < |x - a| < \\delta \\implies |f(x) - L| < \\epsilon$.
- **Squeeze Theorem**: If $g(x) \\le f(x) \\le h(x)$ and $\\lim g = \\lim h = L$, then $\\lim f = L$.
- **IVT & EVT**: A continuous function on compact $[a, b]$ attains every intermediate value and attains both its global maximum and global minimum.`
      },
      {
        heading: '2. Differentiation Rules, Implicit & Inverse Derivatives',
        body: `$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$. Differentiability implies continuity (converse fails: $|x|$ at $0$).
Master the Chain Rule, Implicit Differentiation, Logarithmic Differentiation, and the Inverse Function Derivative $(f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))}$.`
      },
      {
        heading: '3. Rolle’s Theorem, Mean Value Theorem & L’Hôpital’s Rule',
        body: `If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then **MVT** guarantees $c \\in (a, b)$ with $f'(c) = \\frac{f(b) - f(a)}{b - a}$.
Consequences: $f' > 0 \\implies$ strictly increasing; **Cauchy’s MVT** proves **L’Hôpital’s Rule** for $0/0$ and $\\infty/\\infty$ indeterminate forms.`,
        example: {
          title: 'MA2002 Worked Example: Inequality Proof via Mean Value Theorem',
          problem: 'Use the Mean Value Theorem to prove that $\\ln(1 + x) < x$ for all $x > 0$.',
          solution: `Apply MVT to $f(t) = \\ln(1 + t)$ on $[0, x]$ ($x > 0$). Since $f$ is continuous on $[0, x]$ and differentiable on $(0, x)$, there exists $c \\in (0, x)$ such that $\\frac{\\ln(1+x) - \\ln(1)}{x - 0} = f'(c) = \\frac{1}{1 + c}$. Because $c > 0$, we have $\\frac{1}{1+c} < 1$, whence $\\ln(1+x) = \\frac{x}{1+c} < x$.`
        }
      },
      {
        heading: '4. Taylor’s Theorem, Maclaurin Series & Remainder Bounds',
        body: `For $(n+1)$-times differentiable $f$, Taylor's Theorem with Lagrange remainder gives:
$$f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x - a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$$
Know exact Maclaurin expansions and radii of convergence for $e^x$, $\\sin x$, $\\cos x$, $\\ln(1+x)$, and $(1+x)^\\alpha$.`
      },
      {
        heading: '5. Riemann Integration, FTC & Integration Techniques',
        body: `Upper and lower Darboux sums converge to $\\int_a^b f(x)\\,dx$ for bounded continuous (or piecewise continuous) functions.
- **FTC Part 1**: $\\frac{d}{dx}\\int_a^{g(x)} f(t)\\,dt = f(g(x))g'(x)$.
- **FTC Part 2**: $\\int_a^b F'(x)\\,dx = F(b) - F(a)$.
Master substitution, integration by parts, trigonometric substitution, and partial fractions.`
      },
      {
        heading: '6. Improper Integrals & First-Order Differential Equations',
        body: `Type I (infinite limits) and Type II (unbounded integrands) improper integrals are defined as limits; test convergence via Comparison / Limit Comparison against $p$-integrals $\\int_1^\\infty x^{-p}dx$ (converges iff $p > 1$).
Solve **separable ODEs** $y' = g(x)h(y)$ and **linear 1st-order ODEs** $y' + p(x)y = q(x)$ via integrating factor $\\mu(x) = e^{\\int p(x)dx}$.`,
        example: {
          title: 'MA2002 Worked Example: First-Order Linear ODE via Integrating Factor',
          problem: 'Solve the initial value problem $y\' + \\frac{2}{x}y = x^2$ for $x > 0$ with $y(1) = 1$.',
          solution: `The integrating factor is $\\mu(x) = e^{\\int \\frac{2}{x}dx} = x^2$. Multiplying through yields $(x^2 y)' = x^4$. Integrating gives $x^2 y = \\frac{x^5}{5} + C$, so $y(x) = \\frac{x^3}{5} + \\frac{C}{x^2}$. Applying $y(1) = 1$ gives $C = \\frac{4}{5}$, hence $y(x) = \\frac{x^3}{5} + \\frac{4}{5x^2}$.`
        }
      }
    ],
    pitfalls: [
      'Applying L’Hôpital’s Rule when the ratio is NOT an indeterminate form.',
      'Integrating across an interior vertical asymptote without splitting the improper integral.'
    ]
  },
  {
    id: 'nus-ma2101',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'Math Core (MA2101 / MA2101S)',
    code: 'MA2101 / MA2101S',
    title: 'Linear Algebra II',
    subtitle: 'Abstract Vector Spaces, Linear Operators, Invariant Subspaces, Jordan Form, Spectral Theorem & SVD',
    difficulty: 'L2000–3000 Intermediate',
    readMinutes: 40,
    prerequisites: ['MA1100', 'MA2001'],
    summary:
      'Complete NUS MA2101 syllabus: abstract vector spaces & duals, operator similarity, Cayley-Hamilton, Jordan Canonical Form, inner product spaces, Spectral Theorem, SVD, and quadratic forms.',
    sections: [
      {
        heading: '1. Abstract Vector Spaces, Quotient Spaces & Linear Maps',
        body: `Vector spaces over a field $\\mathbb{F}$ ($\\mathbb{R}$ or $\\mathbb{C}$) include polynomial spaces $\\mathcal{P}_n$, matrix spaces $M_{m\\times n}$, and function spaces.
For any linear map $T: V \\to W$, **Rank-Nullity** states $\\dim(\\ker T) + \\dim(\\text{im}\\,T) = \\dim V$, and the **First Isomorphism Theorem** gives $V / \\ker(T) \\cong \\text{im}(T)$.`
      },
      {
        heading: '2. Matrix Representations, Change of Basis & Dual Spaces',
        body: `Changing basis on $V$ via transition matrix $P$ transforms an operator by similarity: $[T]_{\\mathcal{B}'} = P^{-1}[T]_{\\mathcal{B}}P$. Determinant, trace, rank, and characteristic/minimal polynomials are similarity invariants.
The **dual space** $V^* = \\mathcal{L}(V, \\mathbb{F})$ has dual basis $\\{f_1, \\dots, f_n\\}$ with $f_i(v_j) = \\delta_{ij}$, and the transpose $T^*: W^* \\to V^*$ has matrix $[T]^\\top$.`
      },
      {
        heading: '3. Invariant Subspaces, Minimal Polynomial & Cayley-Hamilton',
        body: `A subspace $W \\subseteq V$ is **$T$-invariant** if $T(W) \\subseteq W$.
- **Cayley-Hamilton Theorem**: Every operator satisfies its own characteristic polynomial: $p_T(T) = 0$.
- The **minimal polynomial** $m_T(x)$ is the monic polynomial of least degree with $m_T(T) = 0$; $m_T \\mid p_T$ and both share the exact same roots. $T$ is diagonalizable iff $m_T(x)$ splits into **distinct** linear factors.`
      },
      {
        heading: '4. Generalized Eigenspaces & Jordan Canonical Form',
        body: `Over an algebraically closed field $\\mathbb{C}$, $V$ decomposes as a direct sum of generalized eigenspaces $K_\\lambda = \\ker(T - \\lambda I)^n$. Every operator has a basis putting $[T]$ into **Jordan Canonical Form** (block diagonal of Jordan blocks $J_k(\\lambda)$), unique up to block permutation.`,
        example: {
          title: 'MA2101 Worked Example: Jordan Canonical Form & Minimal Polynomial',
          problem: 'Find the Jordan Canonical Form and minimal polynomial of $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$.',
          solution: `The characteristic polynomial is $p_A(\\lambda) = (\\lambda - 2)^3$, so $\\lambda = 2$ has algebraic multiplicity $3$. Setting $N = A - 2I$ gives $\\text{rank}(N) = 1$, hence $\\dim\\ker(N) = 2$ (two Jordan blocks) and $N^2 = 0$ (largest block size is $2$). Thus $J = \\text{diag}(J_2(2), J_1(2)) = A$ and the minimal polynomial is $m_A(x) = (x - 2)^2$.`
        }
      },
      {
        heading: '5. Inner Product Spaces, Adjoints & The Spectral Theorem',
        body: `An inner product $\\langle \\cdot, \\cdot \\rangle$ induces norm $\\|v\\| = \\sqrt{\\langle v, v \\rangle}$ and **Cauchy-Schwarz** $|\\langle u, v \\rangle| \\le \\|u\\|\\,\\|v\\|$.
The **adjoint** $T^*$ satisfies $\\langle Tv, w \\rangle = \\langle v, T^* w \\rangle$.
- **Normal Operators** ($TT^* = T^*T$): Unitarily diagonalizable over $\\mathbb{C}$ (Complex Spectral Theorem).
- **Self-Adjoint / Real Symmetric** ($T = T^*$): All eigenvalues are real, and $T$ is orthogonally diagonalizable ($A = Q\\Lambda Q^\\top$).`
      },
      {
        heading: '6. Singular Value Decomposition (SVD) & Quadratic Forms',
        body: `Every $m \\times n$ matrix admits an **SVD** $A = U\\Sigma V^\\top$ where singular values $\\sigma_i = \\sqrt{\\lambda_i(A^\\top A)}$ give optimal rank-$k$ approximations (Eckart-Young) and the Moore-Penrose pseudoinverse $A^+ = V\\Sigma^+ U^\\top$.
A symmetric quadratic form $Q(\\mathbf{x}) = \\mathbf{x}^\\top A\\mathbf{x}$ is **positive definite** iff all eigenvalues $\\lambda_i > 0$ iff all leading principal minors $> 0$ (**Sylvester’s Criterion**) iff $A = LL^\\top$ (**Cholesky**).`,
        example: {
          title: 'MA2101 Worked Example: Computing the SVD of a Rectangular Matrix',
          problem: 'Compute the Singular Value Decomposition $A = U\\Sigma V^\\top$ of $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\\\ 0 & 0 \\end{pmatrix}$.',
          solution: `$A^\\top A = \\text{diag}(9, 4)$ has eigenvalues $9, 4$ and orthonormal eigenvectors $\\mathbf{v}_1 = (1,0)^\\top, \\mathbf{v}_2 = (0,1)^\\top$, giving $\\sigma_1 = 3, \\sigma_2 = 2$ and $V = I_2$. Then $\\mathbf{u}_1 = \\frac{1}{3}A\\mathbf{v}_1 = (1,0,0)^\\top$, $\\mathbf{u}_2 = \\frac{1}{2}A\\mathbf{v}_2 = (0,-1,0)^\\top$, and completing an orthonormal basis gives $\\mathbf{u}_3 = (0,0,1)^\\top$. Thus $U = \\text{diag}(1,-1,1)$ and $\\Sigma = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\\\ 0 & 0 \\end{pmatrix}$.`
        }
      }
    ],
    pitfalls: [
      'A matrix with all positive entries need NOT be positive definite — always check eigenvalues or Sylvester’s leading minors.',
      'For complex inner products, $\\langle u, v \\rangle = \\overline{\\langle v, u \\rangle}$, and real orthogonality generalizes to unitary ($U^*U = I$).'
    ]
  },
  {
    id: 'nus-ma2104',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'Compulsory Core (MA2104)',
    code: 'MA2104',
    title: 'Multivariable Calculus',
    subtitle: 'Limits in $\\mathbb{R}^n$, Partial Derivatives, Chain Rule, Taylor/Hessian, Lagrange Multipliers & Multiple Integrals',
    difficulty: 'L2000 Core',
    readMinutes: 35,
    prerequisites: ['MA2001', 'MA2002'],
    summary:
      'Complete NUS MA2104 syllabus: multivariable limits, differentiability & Jacobians, multivariable Taylor & optimization, Lagrange multipliers, multiple integrals, and vector calculus basics.',
    sections: [
      {
        heading: '1. Topology of $\\mathbb{R}^n$, Limits & Continuity',
        body: `A multivariable limit $\\lim_{\\mathbf{x} \\to \\mathbf{a}} f(\\mathbf{x}) = L$ must agree along *every* path approaching $\\mathbf{a}$ (lines, parabolas, polar curves). Showing two paths give different limits proves the limit does not exist; use polar coordinates or squeeze bounds to prove existence.`
      },
      {
        heading: '2. Partial Derivatives, Differentiability & Tangent Planes',
        body: `$f$ is **differentiable** at $\\mathbf{a}$ if $\\exists$ linear map $Df(\\mathbf{a})$ such that $\\lim_{\\mathbf{h} \\to \\mathbf{0}} \\frac{\\|f(\\mathbf{a}+\\mathbf{h}) - f(\\mathbf{a}) - Df(\\mathbf{a})\\mathbf{h}\\|}{\\|\\mathbf{h}\\|} = 0$.
Mere existence of partial derivatives does NOT imply differentiability, but **continuous partial derivatives ($C^1$)** guarantee differentiability. Directional derivative: $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$.`
      },
      {
        heading: '3. Multivariable Chain Rule, Jacobians & Implicit Differentiation',
        body: `For $\\mathbf{g}: \\mathbb{R}^k \\to \\mathbb{R}^m$ and $\\mathbf{f}: \\mathbb{R}^m \\to \\mathbb{R}^n$, the total derivative is matrix multiplication of **Jacobians**:
$$D(\\mathbf{f} \\circ \\mathbf{g})(\\mathbf{a}) = D\\mathbf{f}(\\mathbf{g}(\\mathbf{a})) \\cdot D\\mathbf{g}(\\mathbf{a})$$
By the **Implicit Function Theorem**, $F(\\mathbf{x}, \\mathbf{y}) = \\mathbf{0}$ locally defines $\\mathbf{y}(\\mathbf{x})$ whenever $\\det(\\partial F / \\partial \\mathbf{y}) \\neq 0$.`
      },
      {
        heading: '4. Clairaut’s Theorem, Taylor Expansion & Hessian Classification',
        body: `For $C^2$ functions, mixed partials commute ($f_{xy} = f_{yx}$), so the Hessian $H$ is symmetric:
$$f(\\mathbf{a} + \\mathbf{h}) = f(\\mathbf{a}) + \\nabla f(\\mathbf{a})^\\top \\mathbf{h} + \\frac{1}{2}\\mathbf{h}^\\top H(\\mathbf{a})\\mathbf{h} + o(\\|\\mathbf{h}\\|^2)$$
At critical points ($\\nabla f = \\mathbf{0}$): $H \\succ 0 \\implies$ local min; $H \\prec 0 \\implies$ local max; indefinite $H \\implies$ saddle.`
      },
      {
        heading: '5. Constrained Optimization & Lagrange Multipliers',
        body: `To extremize $f(\\mathbf{x})$ subject to $g_1(\\mathbf{x}) = 0, \\dots, g_k(\\mathbf{x}) = 0$ (where $\\nabla g_i$ are linearly independent), solve $\\nabla f(\\mathbf{x}) = \\sum_{i=1}^k \\lambda_i \\nabla g_i(\\mathbf{x})$ together with $g_i(\\mathbf{x}) = 0$. On compact regions, always compare interior critical points against boundary extrema.`,
        example: {
          title: 'MA2104 Worked Example: Constrained Extrema via Lagrange Multipliers',
          problem: 'Find the maximum and minimum values of $f(x, y) = x^2 + 2y^2$ on the unit circle $x^2 + y^2 = 1$.',
          solution: `Let $g(x,y) = x^2 + y^2 - 1 = 0$. The Lagrange system $\\nabla f = \\lambda \\nabla g$ gives $2x = 2\\lambda x$ and $4y = 2\\lambda y$. If $x = 0$, then $y = \\pm 1$ with $f(0, \\pm 1) = 2$. If $x \\neq 0$, then $\\lambda = 1 \\implies 4y = 2y \\implies y = 0, x = \\pm 1$ with $f(\\pm 1, 0) = 1$. Since the unit circle is compact, the global maximum is $2$ and the global minimum is $1$.`
        }
      },
      {
        heading: '6. Double/Triple Integrals, Fubini & Jacobian Change of Variables',
        body: `**Fubini’s Theorem** lets you swap iterated integration order on continuous/integrable functions. Under $\\mathbf{x} = \\Phi(\\mathbf{u})$:
$$\\iiint_R f(\\mathbf{x})\\,dV = \\iiint_S f(\\Phi(\\mathbf{u}))\\left|\\det D\\Phi(\\mathbf{u})\\right|du\\,dv\\,dw$$
Know polar ($r\\,dr\\,d\\theta$), cylindrical ($r\\,dr\\,d\\theta\\,dz$), and spherical ($\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$) Jacobians.`,
        example: {
          title: 'MA2104 Worked Example: Gaussian Integral via Polar Coordinates',
          problem: 'Evaluate $I = \\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx$ using a double integral and polar change of variables.',
          solution: `By Fubini’s Theorem, $I^2 = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}\\,dx\\,dy$. Switching to polar coordinates ($x = r\\cos\\theta, y = r\\sin\\theta$, Jacobian $r$) gives $I^2 = \\int_0^{2\\pi}\\!\\int_0^\\infty e^{-r^2} r\\,dr\\,d\\theta = 2\\pi \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^\\infty = \\pi$. Since $I > 0$, we conclude $I = \\sqrt{\\pi}$.`
        }
      }
    ],
    pitfalls: [
      'Checking only straight-line paths $y = mx$ is NOT enough to prove a multivariable limit exists (check $y = x^2$ too!).',
      'Forgetting $|\\det D\\Phi|$ (absolute value!) in Change of Variables flips the sign.'
    ]
  },
  {
    id: 'nus-ma2108',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 2000 (4 Units)',
    requirementSlot: 'Math Core (MA2108 / MA2108S)',
    code: 'MA2108 / MA2108S',
    title: 'Mathematical Analysis I',
    subtitle: 'Completeness of $\\mathbb{R}$, Sequences, Bolzano-Weierstrass, Series, Continuity & Uniform Convergence',
    difficulty: 'L2000–3000 Rigorous',
    readMinutes: 40,
    prerequisites: ['MA1100', 'MA2002'],
    summary:
      'Complete NUS MA2108 syllabus: axiomatic real numbers, supremum/infimum, sequences & Cauchy criterion, infinite series, uniform continuity, and uniform convergence of function sequences.',
    sections: [
      {
        heading: '1. Ordered Field Axioms, Completeness & Archimedean Property',
        body: `$\\mathbb{R}$ is a complete ordered field: every nonempty set bounded above has a least upper bound ($\\sup S$).
Consequences: **Archimedean Property** ($\\forall x \\in \\mathbb{R}, \\exists n \\in \\mathbb{N}, n > x$), **Density of $\\mathbb{Q}$ in $\\mathbb{R}$**, and the **Nested Interval Property** (nested $[a_1, b_1] \\supseteq [a_2, b_2] \\supseteq \\dots$ have $\\bigcap_{n=1}^\\infty [a_n, b_n] \\neq \\emptyset$).`
      },
      {
        heading: '2. Sequences, Limit Superior/Inferior & Monotone Convergence',
        body: `$x_n \\to L \\iff \\forall \\epsilon > 0, \\exists N: n \\ge N \\implies |x_n - L| < \\epsilon$.
- **Monotone Convergence Theorem (MCT)**: Every bounded monotone sequence converges.
- $\\limsup x_n = \\lim_{n\\to\\infty}(\\sup_{k \\ge n} x_k)$ and $\\liminf x_n = \\lim_{n\\to\\infty}(\\inf_{k \\ge n} x_k)$ always exist in $[-\\infty, \\infty]$, and $x_n \\to L \\iff \\limsup x_n = \\liminf x_n = L$.`,
        example: {
          title: 'MA2108 Worked Example: Recursive Sequence via Monotone Convergence',
          problem: 'Let $x_1 = 1$ and $x_{n+1} = \\sqrt{2 + x_n}$ for $n \\ge 1$. Prove $(x_n)$ converges and find its limit.',
          solution: `By induction, $x_n < 2$ for all $n$ ($x_1 = 1 < 2$, and $x_k < 2 \\implies x_{k+1} = \\sqrt{2+x_k} < 2$). Moreover, $x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(1 + x_n) > 0$, so $(x_n)$ is strictly increasing. By MCT, $x_n \\to L \\in [1, 2]$. Taking limits in $x_{n+1} = \\sqrt{2 + x_n}$ gives $L^2 - L - 2 = 0 \\implies L = 2$.`
        }
      },
      {
        heading: '3. Subsequences, Bolzano-Weierstrass & Cauchy Criterion',
        body: `- **Bolzano-Weierstrass**: Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence.
- **Cauchy Criterion**: $(x_n)$ converges in $\\mathbb{R}$ iff it is Cauchy ($\\forall \\epsilon > 0, \\exists N: m, n \\ge N \\implies |x_m - x_n| < \\epsilon$). Crucial when the limit value is unknown beforehand!`
      },
      {
        heading: '4. Infinite Series, Convergence Tests & Rearrangements',
        body: `Master Comparison, Limit Comparison, Integral, Ratio, Root, Alternating Series (Leibniz), Dirichlet, and Abel tests.
- **Absolute Convergence** ($\\sum |a_n| < \\infty$) implies convergence and invariance under all rearrangements.
- **Riemann Rearrangement Theorem**: A conditionally convergent series (like $\\sum (-1)^{n+1}/n$) can be rearranged to converge to ANY real number or diverge to $\\pm\\infty$.`
      },
      {
        heading: '5. Continuity, Compactness & Uniform Continuity',
        body: `Sequential continuity ($x_n \\to c \\implies f(x_n) \\to f(c)$) is equivalent to $\\epsilon$-$\\delta$ continuity.
- **Uniform Continuity**: $\\delta$ depends ONLY on $\\epsilon$, not on $x$.
- **Heine-Cantor Theorem**: Every continuous function on a closed bounded interval $[a, b]$ is uniformly continuous. Lipschitz functions ($|f(x) - f(y)| \\le K|x - y|$) are always uniformly continuous.`
      },
      {
        heading: '6. Pointwise vs Uniform Convergence & Weierstrass M-Test',
        body: `$f_n \\to f$ **uniformly** on $E$ iff $\\sup_{x \\in E} |f_n(x) - f(x)| \\to 0$.
- Uniform limit of continuous functions is continuous; uniform convergence justifies swapping $\\lim$ and $\\int_a^b$.
- For derivatives: need $f_n(x_0)$ convergent AND $f_n' \\to g$ uniformly to conclude $f' = g$.
- **Weierstrass $M$-Test**: $|u_n(x)| \\le M_n$ with $\\sum M_n < \\infty \\implies \\sum u_n(x)$ converges uniformly.`,
        example: {
          title: 'MA2108 Worked Example: Uniform Convergence via Weierstrass M-Test',
          problem: 'Prove that $S(x) = \\sum_{n=1}^{\\infty} \\frac{\\sin(nx)}{n^2}$ converges uniformly on $\\mathbb{R}$ and is continuous everywhere.',
          solution: `For every $x \\in \\mathbb{R}$ and $n \\ge 1$, $|u_n(x)| = \\left|\\frac{\\sin(nx)}{n^2}\\right| \\le \\frac{1}{n^2} = M_n$. Since the $p$-series $\\sum_{n=1}^\\infty \\frac{1}{n^2}$ converges ($p = 2 > 1$), the Weierstrass $M$-Test implies $\\sum u_n(x)$ converges uniformly on $\\mathbb{R}$. Because every partial sum is continuous on $\\mathbb{R}$, the uniform limit $S(x)$ is continuous on $\\mathbb{R}$.`
        }
      }
    ],
    pitfalls: [
      'Assuming $f_n \\to f$ uniformly implies $f_n\' \\to f\'$ — false without uniform convergence of $f_n\'$!',
      'Using $\\sum a_n$ convergence to claim $a_n = o(1/n)$ — only $a_n \\to 0$ is necessary.'
    ]
  },
  {
    id: 'nus-ma2116',
    pillar: 'math',
    pillarLabel: 'NUS Math / Stats · Level 2000 (4 Units)',
    requirementSlot: 'Compulsory Core (MA2116 / MA2116T / ST2131)',
    code: 'MA2116 / ST2131',
    title: 'Probability',
    subtitle: 'Axioms, Combinatorics, Bayes, Discrete/Continuous RVs, Joint/Conditional Laws, MGFs & Limit Theorems',
    difficulty: 'L2000 Core',
    readMinutes: 35,
    prerequisites: ['MA2002', 'MA2104'],
    summary:
      'Complete NUS MA2116 / ST2131 syllabus: Kolmogorov axioms, combinatorics, conditional probability, standard distributions, transformations, conditional expectation, LLN, and CLT.',
    sections: [
      {
        heading: '1. Sample Spaces, Kolmogorov Axioms & Combinatorics',
        body: `Probability measure $P$ satisfies $P(\\Omega) = 1$, $P(A) \\ge 0$, and countable additivity. Derive Inclusion-Exclusion $P(\\bigcup_{i=1}^n A_i) = \\sum P(A_i) - \\sum P(A_i \\cap A_j) + \\dots$, continuity of probability for monotone events, and counting via permutations, combinations, and multinomial coefficients.`
      },
      {
        heading: '2. Conditional Probability, Independence & Bayes’ Theorem',
        body: `$P(A \\mid B) = P(A \\cap B)/P(B)$ ($P(B) > 0$). Pairwise independence does NOT imply mutual independence. Use the **Law of Total Probability** and **Bayes’ Theorem** to invert conditional probabilities.`
      },
      {
        heading: '3. Discrete Random Variables & Distributions',
        body: `Know PMF, mean, variance, and MGF for: **Bernoulli**($p$), **Binomial**($n, p$), **Geometric**($p$, memoryless!), **Negative Binomial**($r, p$), **Hypergeometric**, and **Poisson**($\\lambda$, rare-event limit of Binomial as $n\\to\\infty, np\\to\\lambda$).`
      },
      {
        heading: '4. Continuous Random Variables & Transformations',
        body: `CDF $F_X(x) = P(X \\le x)$, PDF $f_X(x) = F_X'(x)$. Key families: **Uniform**($a, b$), **Exponential**($\\lambda$, memoryless), **Gamma**($\\alpha, \\lambda$), **Beta**, and **Normal** $\\mathcal{N}(\\mu, \\sigma^2)$.
For $Y = g(X)$ (monotone $g$), $f_Y(y) = f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|$; in 2D use the Jacobian determinant.`,
        example: {
          title: 'MA2116 Worked Example: PDF of a Transformed Random Variable',
          problem: 'Let $X \\sim \\text{Uniform}(0, 1)$. Find the PDF of $Y = -\\frac{1}{\\lambda}\\ln(1 - X)$ for $\\lambda > 0$.',
          solution: `The map $g(x) = -\\frac{1}{\\lambda}\\ln(1-x)$ is strictly increasing from $(0,1)$ onto $(0,\\infty)$ with inverse $x = g^{-1}(y) = 1 - e^{-\\lambda y}$ and derivative $\\frac{dx}{dy} = \\lambda e^{-\\lambda y}$. Since $f_X(x) = 1$ on $(0,1)$, the change-of-variables formula yields $f_Y(y) = f_X(g^{-1}(y))\\left|\\frac{dx}{dy}\\right| = \\lambda e^{-\\lambda y}$ for $y > 0$, i.e., $Y \\sim \\text{Exp}(\\lambda)$.`
        }
      },
      {
        heading: '5. Joint, Marginal & Conditional Distributions; Covariance',
        body: `Marginal $f_X(x) = \\int f_{X,Y}(x,y)\\,dy$, conditional $f_{Y|X}(y|x) = f_{X,Y}(x,y)/f_X(x)$.
**Bivariate Normal**: $(X, Y)$ jointly normal with correlation $\\rho$ has $Y \\mid X = x \\sim \\mathcal{N}\\!\\left(\\mu_Y + \\rho\\frac{\\sigma_Y}{\\sigma_X}(x - \\mu_X),\\; (1 - \\rho^2)\\sigma_Y^2\\right)$.
Master the **Tower Property** $\\mathbb{E}[\\mathbb{E}[Y\\mid X]] = \\mathbb{E}[Y]$ and **Law of Total Variance**.`,
        example: {
          title: 'MA2116 Worked Example: Tower Property & Law of Total Variance',
          problem: 'Let $N \\sim \\text{Poisson}(\\lambda)$ and conditional on $N = n$, let $X \\sim \\text{Binomial}(n, p)$. Compute $\\mathbb{E}[X]$ and $\\text{Var}(X)$.',
          solution: `We have $\\mathbb{E}[X \\mid N] = Np$ and $\\text{Var}(X \\mid N) = Np(1-p)$. By the Tower Property, $\\mathbb{E}[X] = \\mathbb{E}[Np] = \\lambda p$. By the Law of Total Variance, $\\text{Var}(X) = \\mathbb{E}[\\text{Var}(X \\mid N)] + \\text{Var}(\\mathbb{E}[X \\mid N]) = \\lambda p(1-p) + p^2\\lambda = \\lambda p$ (consistent with $X \\sim \\text{Poisson}(\\lambda p)$).`
        }
      },
      {
        heading: '6. Moment Generating Functions, Inequalities, LLN & CLT',
        body: `$M_X(t) = \\mathbb{E}[e^{tX}]$ uniquely determines distributions and multiplies for independent sums.
- **Markov**: $P(X \\ge a) \\le \\mathbb{E}[X]/a$ ($X \\ge 0, a > 0$).
- **Chebyshev**: $P(|X - \\mu| \\ge k\\sigma) \\le 1/k^2$ ($k > 0$).
- **Weak & Strong LLN**: $\\bar{X}_n \\to \\mu$ (in prob / a.s.).
- **Central Limit Theorem**: $\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$.`
      }
    ],
    pitfalls: [
      'Uncorrelated does NOT imply independent unless $(X, Y)$ are jointly Gaussian.',
      'Pairwise independence of $A, B, C$ does NOT imply $P(A \\cap B \\cap C) = P(A)P(B)P(C)$.'
    ]
  },
  {
    id: 'nus-st2132',
    pillar: 'math',
    pillarLabel: 'NUS Stats · Level 2000 (4 Units)',
    requirementSlot: 'Math / Stats Core (ST2132)',
    code: 'ST2132',
    title: 'Mathematical Statistics',
    subtitle: 'Sampling Distributions, Method of Moments, MLE, Sufficiency, Cramér-Rao, CIs & Hypothesis Testing',
    difficulty: 'L2000–3000 Core',
    readMinutes: 35,
    prerequisites: ['MA2116 / ST2131'],
    summary:
      'Complete NUS ST2132 syllabus: exact sampling distributions ($\\chi^2, t, F$), point estimation (MOM & MLE), Fisher information & Cramér-Rao bound, sufficiency, confidence intervals, and Neyman-Pearson testing.',
    sections: [
      {
        heading: '1. Sampling Distributions ($\\chi^2, t, F$) & Cochran’s Theorem',
        body: `For i.i.d. $X_1, \\dots, X_n \\sim \\mathcal{N}(\\mu, \\sigma^2)$:
- $\\bar{X}$ and $S^2 = \\frac{1}{n-1}\\sum(X_i - \\bar{X})^2$ are **independent**!
- $\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}$, $\\frac{\\bar{X} - \\mu}{S/\\sqrt{n}} \\sim t_{n-1}$, and ratio of independent scaled $\\chi^2$ RVs follows $F_{d_1, d_2}$.`
      },
      {
        heading: '2. Point Estimation: Bias, MSE, Consistency & Method of Moments',
        body: `Evaluate an estimator $\\hat{\\theta}$ via **Mean Squared Error**:
$$\\text{MSE}(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + \\big(\\text{Bias}(\\hat{\\theta})\\big)^2$$
An estimator is **consistent** if $\\hat{\\theta}_n \\xrightarrow{p} \\theta$. **Method of Moments (MOM)** equates sample moments $\\frac{1}{n}\\sum X_i^k$ to population moments $\\mathbb{E}[X^k]$.`
      },
      {
        heading: '3. Maximum Likelihood Estimation (MLE) & Asymptotics',
        body: `Maximize the log-likelihood $\\ell(\\theta) = \\sum_{i=1}^n \\ln f(x_i; \\theta)$ by solving the score equation $\\ell'(\\theta) = 0$.
- **Invariance**: $\\widehat{g(\\theta)}_{\\text{MLE}} = g(\\hat{\\theta}_{\\text{MLE}})$.
- **Asymptotic Normality**: Under regularity conditions, $\\sqrt{n}(\\hat{\\theta}_{\\text{MLE}} - \\theta) \\xrightarrow{d} \\mathcal{N}(0, I(\\theta)^{-1})$, achieving asymptotic efficiency.`,
        example: {
          title: 'ST2132 Worked Example: Exponential MLE & Fisher Information',
          problem: 'Given i.i.d. $X_1, \\dots, X_n \\sim \\text{Exp}(\\lambda)$ with $f(x; \\lambda) = \\lambda e^{-\\lambda x}$, derive $\\hat{\\lambda}_{\\text{MLE}}$ and its asymptotic variance.',
          solution: `The log-likelihood is $\\ell(\\lambda) = n\\ln\\lambda - \\lambda\\sum_{i=1}^n X_i$. Solving $\\ell'(\\lambda) = \\frac{n}{\\lambda} - \\sum X_i = 0$ gives $\\hat{\\lambda}_{\\text{MLE}} = 1/\\bar{X}$ (a maximum since $\\ell''(\\lambda) = -n/\\lambda^2 < 0$). The unit Fisher information is $I(\\lambda) = -\\mathbb{E}[\\partial_\\lambda^2 \\ln f] = \\frac{1}{\\lambda^2}$, so $\\sqrt{n}(\\hat{\\lambda}_{\\text{MLE}} - \\lambda) \\xrightarrow{d} \\mathcal{N}(0, \\lambda^2)$.`
        }
      },
      {
        heading: '4. Sufficiency, Factorization Theorem & Rao-Blackwell',
        body: `Statistic $T(\\mathbf{X})$ is **sufficient** for $\\theta$ if the conditional distribution of $\\mathbf{X} \\mid T$ does not depend on $\\theta$.
- **Neyman-Fisher Factorization**: $f(\\mathbf{x}; \\theta) = g(T(\\mathbf{x}); \\theta) h(\\mathbf{x})$.
- **Rao-Blackwell Theorem**: Conditioning any unbiased estimator $\\tilde{\\theta}$ on a sufficient statistic ($\\mathbb{E}[\\tilde{\\theta} \\mid T]$) never increases variance (and strictly reduces it unless $\\tilde{\\theta}$ is already a function of $T$).`
      },
      {
        heading: '5. Fisher Information, Cramér-Rao Bound & Confidence Intervals',
        body: `Fisher information $I(\\theta) = \\mathbb{E}[(\\partial_\\theta \\ln f)^2] = -\\mathbb{E}[\\partial_\\theta^2 \\ln f]$.
- **Cramér-Rao Lower Bound**: Any unbiased estimator of $\\theta$ satisfies $\\text{Var}(\\hat{\\theta}) \\ge \\frac{1}{n I(\\theta)}$.
Construct exact **Confidence Intervals** using pivotal quantities whose distributions do not depend on unknown parameters.`
      },
      {
        heading: '6. Hypothesis Testing: Neyman-Pearson & Likelihood Ratio Tests',
        body: `Balance Type I error ($\\alpha = P(\\text{Reject } H_0 \\mid H_0)$) and Power ($1 - \\beta = P(\\text{Reject } H_0 \\mid H_1)$).
- **Neyman-Pearson Lemma**: For simple $H_0: \\theta = \\theta_0$ vs simple $H_1: \\theta = \\theta_1$, the Most Powerful (MP) test rejects when $\\frac{L(\\theta_1)}{L(\\theta_0)} > k$.
- **Generalized Likelihood Ratio Test (GLRT)**: $-2\\ln \\Lambda \\xrightarrow{d} \\chi^2_r$ (Wilks' Theorem) for composite hypotheses.`,
        example: {
          title: 'ST2132 Worked Example: Neyman-Pearson Most Powerful Test',
          problem: 'For i.i.d. $X_1, \\dots, X_n \\sim \\mathcal{N}(\\mu, \\sigma_0^2)$ (known $\\sigma_0^2$), derive the level-$\\alpha$ Most Powerful test for $H_0: \\mu = \\mu_0$ vs $H_1: \\mu = \\mu_1$ ($\\mu_1 > \\mu_0$).',
          solution: `The likelihood ratio is $\\frac{L(\\mu_1)}{L(\\mu_0)} = \\exp\\!\\left(\\frac{\\mu_1 - \\mu_0}{\\sigma_0^2}\\sum_{i=1}^n X_i - \\frac{n(\\mu_1^2 - \\mu_0^2)}{2\\sigma_0^2}\\right)$. Since $\\mu_1 > \\mu_0$, this ratio is strictly increasing in $\\bar{X}$, so the Neyman-Pearson Lemma rejects $H_0$ when $\\bar{X} > c$. Choosing $c$ so that $P_{\\mu_0}(\\bar{X} > c) = \\alpha$ gives the critical region $\\frac{\\bar{X} - \\mu_0}{\\sigma_0/\\sqrt{n}} > z_\\alpha$.`
        }
      }
    ],
    pitfalls: [
      'Remember MLE can be biased in finite samples (e.g., $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$ divides by $n$, not $n-1$).',
      'Cramér-Rao regularity fails when the support depends on $\\theta$ (e.g., $\\text{Uniform}(0, \\theta)$).'
    ]
  },
  {
    id: 'nus-ma3209',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 3000 (4 Units)',
    requirementSlot: 'Advanced Math Core (MA3209)',
    code: 'MA3209',
    title: 'Metric and Topological Spaces',
    subtitle: 'Metric & Topological Spaces, Continuity, Completeness, Compactness, Connectedness & Measure Foundations',
    difficulty: 'L3000 Advanced',
    readMinutes: 40,
    prerequisites: ['MA2108'],
    summary:
      'Complete NUS MA3209 syllabus: metric & general topological spaces, continuous maps & homeomorphisms, completeness & Banach fixed-point, compactness, connectedness, and measure foundations.',
    sections: [
      {
        heading: '1. Metric Spaces, Normed Spaces & Open/Closed Sets',
        body: `A metric $d$ satisfies positivity, symmetry, and triangle inequality. Examples: $\\mathbb{R}^n$ with $L^p$ norms, discrete metric, and $C[a,b]$ with $d_\\infty(f, g) = \\sup |f - g|$.
Open balls $B(x, r)$ generate open sets; closed sets are complements of open sets (equivalently contain all their limit points). Define interior, closure, and boundary.`
      },
      {
        heading: '2. General Topological Spaces, Bases & Homeomorphisms',
        body: `A topology $\\mathcal{T}$ on $X$ contains $\\emptyset, X$ and is closed under arbitrary unions and finite intersections. $f: X \\to Y$ is **continuous** iff $f^{-1}(U)$ is open for every open $U \\subseteq Y$. A **homeomorphism** is a continuous bijection with continuous inverse.`
      },
      {
        heading: '3. Completeness, Baire Category & Banach Fixed-Point Theorem',
        body: `$(X, d)$ is **complete** if every Cauchy sequence converges in $X$ (e.g., $\\mathbb{R}^n$, $\\ell^p$, $(C[a,b], d_\\infty)$).
- **Banach Contraction Mapping**: On complete $(X, d)$, $d(Tx, Ty) \\le c\\,d(x, y)$ ($c < 1$) implies a unique fixed point $x^* = Tx^*$ (proves Picard-Lindelöf ODE existence!).
- **Baire Category Theorem**: In a complete metric space, a countable intersection of dense open sets is dense.`,
        example: {
          title: 'MA3209 Worked Example: Contraction Mapping on a Complete Metric Space',
          problem: 'Show that $T(x) = \\frac{1}{2}\\cos x$ has a unique fixed point in $\\mathbb{R}$ and bound $|x_n - x^*|$ starting from $x_0 = 0$.',
          solution: `Since $\\mathbb{R}$ with the Euclidean metric is complete and $|T'(x)| = \\left|-\\frac{1}{2}\\sin x\\right| \\le \\frac{1}{2}$ for all $x$, the Mean Value Theorem gives $|T(x) - T(y)| \\le \\frac{1}{2}|x - y|$. Thus $T$ is a contraction with $c = \\frac{1}{2}$, so Banach’s Fixed-Point Theorem guarantees a unique $x^* = T(x^*)$ and $|x_n - x^*| \\le \\frac{c^n}{1 - c}|x_1 - x_0| = \\frac{(1/2)^n}{1/2}\\cdot \\frac{1}{2} = 2^{-n}$.`
        }
      },
      {
        heading: '4. Compactness, Sequential Compactness & Heine-Borel',
        body: `A set $K$ is **compact** if every open cover has a finite subcover. In metric spaces: compact $\\iff$ sequentially compact $\\iff$ complete and totally bounded.
Continuous images of compact sets are compact (generalizing EVT), and continuous maps on compact metric spaces are uniformly continuous.`,
        example: {
          title: 'MA3209 Worked Example: Non-Compactness of the Closed Unit Ball in $\\ell^2$',
          problem: 'Prove that the closed unit ball $B = \\{x \\in \\ell^2 : \\|x\\|_2 \\le 1\\}$ is closed and bounded yet NOT compact.',
          solution: `$B$ is closed (preimage of $[0,1]$ under the continuous norm) and bounded (diameter $2$). Consider the standard basis sequence $e_n = (0, \\dots, 0, 1, 0, \\dots) \\in B$. For all $m \\neq n$, $\\|e_m - e_n\\|_2 = \\sqrt{2}$, so $(e_n)$ has no Cauchy subsequence and hence no convergent subsequence. Since compactness equals sequential compactness in metric spaces, $B$ is not compact.`
        }
      },
      {
        heading: '5. Connectedness & Path-Connectedness',
        body: `$X$ is **connected** if it cannot be split into two disjoint nonempty open sets. Continuous images of connected sets are connected (generalizing IVT!). Path-connected implies connected (converse fails: Topologist's Sine Curve).`
      },
      {
        heading: '6. $\\sigma$-Algebras, Lebesgue Measure & Convergence Theorems',
        body: `Bridging topology to real analysis & probability: Borel $\\sigma$-algebra $\\mathcal{B}(X)$ generated by open sets, outer measure, Lebesgue integration, **Monotone Convergence (MCT)**, **Fatou’s Lemma**, and **Dominated Convergence (DCT)**.`
      }
    ],
    pitfalls: [
      'Heine-Borel ("closed and bounded $\\iff$ compact") fails in infinite-dimensional spaces like $\\ell^2$ and $C[0,1]$.',
      '$(C[0,1], d_1)$ is NOT complete, whereas $(C[0,1], d_\\infty)$ IS complete.'
    ]
  },
  {
    id: 'nus-ma3238',
    pillar: 'math',
    pillarLabel: 'NUS Math / Stats · Level 3000 (4 Units)',
    requirementSlot: 'L3000 QF Option (ST3131 OR MA3270 OR MA3238/ST3236)',
    code: 'MA3238 / ST3236',
    title: 'Stochastic Processes I',
    subtitle: 'Markov Chains, State Classification, Stationary Laws, Poisson Processes, CTMCs & Brownian Motion',
    difficulty: 'L3000 Core',
    readMinutes: 40,
    prerequisites: ['MA2001', 'MA2116 / ST2131'],
    summary:
      'Complete NUS MA3238 / ST3236 syllabus: discrete-time Markov chains, recurrence & stationarity, Poisson processes, continuous-time Markov chains, martingales, and Brownian motion.',
    sections: [
      {
        heading: '1. Discrete-Time Markov Chains & Chapman-Kolmogorov',
        body: `Transition matrix $P_{ij} = P(X_{n+1}=j \\mid X_n=i)$ satisfies row sums $= 1$. By **Chapman-Kolmogorov**, $P^{(m+n)} = P^{(m)}P^{(n)} = P^{m+n}$. Solve first-step absorption probabilities and expected hitting times via linear systems.`
      },
      {
        heading: '2. State Classification, Periodicity & Recurrence',
        body: `Communicating classes partition the state space ($i \\leftrightarrow j$).
- **Recurrent**: $f_{ii} = 1 \\iff \\sum_{n=1}^\\infty P_{ii}^{(n)} = \\infty$; **Transient**: $f_{ii} < 1 \\iff \\sum P_{ii}^{(n)} < \\infty$.
- **Period**: $d(i) = \\gcd\\{n \\ge 1 : P_{ii}^{(n)} > 0\\}$; class property! In a finite irreducible chain, all states are positive recurrent.`
      },
      {
        heading: '3. Stationary, Limiting & Reversible Distributions',
        body: `For an irreducible, aperiodic, positive recurrent chain, there is a unique **stationary distribution** $\\boldsymbol{\\pi}P = \\boldsymbol{\\pi}$ with $\\pi_j = 1/\\mu_j$ (inverse mean return time) and $\\lim_{n\\to\\infty} P_{ij}^{(n)} = \\pi_j$.
**Detailed Balance** $\\pi_i P_{ij} = \\pi_j P_{ji}$ (time-reversibility) is sufficient for stationarity.`,
        example: {
          title: 'MA3238 Worked Example: Stationary Distribution via Detailed Balance',
          problem: 'Find the unique stationary distribution of the 2-state Markov chain $P = \\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ for $a, b \\in (0, 1)$.',
          solution: `Detailed balance requires $\\pi_1 P_{12} = \\pi_2 P_{21}$, i.e., $\\pi_1 a = \\pi_2 b$, so $\\pi_2 = \\frac{a}{b}\\pi_1$. Normalizing $\\pi_1 + \\pi_2 = 1$ yields $\\boldsymbol{\\pi} = \\left(\\frac{b}{a+b},\\; \\frac{a}{a+b}\\right)$. Because $a, b \\in (0,1)$, the chain is finite, irreducible, and aperiodic, so $P^n \\to \\mathbf{1}\\boldsymbol{\\pi}$ as $n \\to \\infty$.`
        }
      },
      {
        heading: '4. Poisson Processes: Inter-Arrivals, Merging & Thinning',
        body: `$N(t) \\sim \\text{Poisson}(\\lambda t)$ with independent stationary increments and i.i.d. $\\text{Exp}(\\lambda)$ inter-arrival times.
- **Superposition**: Independent Poisson($\\lambda_1$) + Poisson($\\lambda_2$) = Poisson($\\lambda_1 + \\lambda_2$).
- **Thinning**: Independent coin-flip selection with prob $p$ splits into independent Poisson($p\\lambda$) and Poisson($(1-p)\\lambda$).
- Conditional on $N(t) = n$, arrival times are order statistics of $n$ i.i.d. $\\text{Uniform}(0, t)$.`
      },
      {
        heading: '5. Continuous-Time Markov Chains (CTMCs) & Birth-Death',
        body: `Holding times in state $i$ are $\\text{Exp}(\\nu_i)$ with generator matrix $Q$ ($q_{ii} = -\\nu_i$, row sums $0$). Transition matrix $P(t) = e^{Qt}$ satisfies **Kolmogorov Backward & Forward Equations** $P'(t) = QP(t) = P(t)Q$. Stationary distribution solves $\\boldsymbol{\\pi} Q = \\mathbf{0}$ (birth-death detailed balance $\\pi_i \\lambda_i = \\pi_{i+1}\\mu_{i+1}$).`,
        example: {
          title: 'MA3238 Worked Example: Stationary Law of a Birth-Death Chain',
          problem: 'Consider a birth-death CTMC on $\\{0, 1, 2, \\dots\\}$ with constant birth rate $\\lambda$ and death rate $\\mu$ ($\\rho = \\lambda/\\mu < 1$). Find its stationary distribution $\\boldsymbol{\\pi}$.',
          solution: `Birth-death detailed balance $\\pi_k \\lambda = \\pi_{k+1} \\mu$ gives $\\pi_{k+1} = \\rho \\pi_k$, hence $\\pi_k = \\rho^k \\pi_0$ for all $k \\ge 0$. Summing the geometric series $1 = \\sum_{k=0}^\\infty \\pi_k = \\frac{\\pi_0}{1 - \\rho}$ (valid iff $\\rho < 1$) gives $\\pi_0 = 1 - \\rho$, so $\\pi_k = (1 - \\rho)\\rho^k$ (a geometric distribution).`
        }
      },
      {
        heading: '6. Discrete Martingales, Brownian Motion & Reflection Principle',
        body: `Martingales satisfy $\\mathbb{E}[M_{n+1} \\mid \\mathcal{F}_n] = M_n$ (Optional Stopping Theorem for bounded stopping times).
Standard Brownian motion $W_t$ has Gaussian independent increments $W_t - W_s \\sim \\mathcal{N}(0, t-s)$, continuous nowhere-differentiable paths, and **Reflection Principle**: $P(\\max_{0\\le s\\le t} W_s \\ge a) = 2\\Phi(-a/\\sqrt{t})$ ($a > 0$).`
      }
    ],
    pitfalls: [
      'A reducible chain can have infinitely many stationary distributions.',
      'Irreducible positive-recurrent periodic chains (e.g. $d = 2$) have a unique stationary distribution $\\boldsymbol{\\pi}$ even though $\\lim_{n\\to\\infty} P^{(n)}$ does NOT exist!'
    ]
  },
  {
    id: 'nus-st3131',
    pillar: 'math',
    pillarLabel: 'NUS Stats · Level 3000 (4 Units)',
    requirementSlot: 'L3000 QF Option (ST3131 OR MA3270 OR MA3238/ST3236)',
    code: 'ST3131',
    title: 'Regression Analysis',
    subtitle: 'Simple & Multiple OLS, Hat Matrix, Gauss-Markov, ANOVA/F-Tests, Diagnostics, WLS & Model Selection',
    difficulty: 'L3000 Core',
    readMinutes: 35,
    prerequisites: ['MA2001', 'MA2116 / ST2131'],
    summary:
      'Complete NUS ST3131 syllabus: simple & multiple linear regression, matrix OLS theory, Gauss-Markov Theorem, $t$/$F$ inference, residual/influence diagnostics, multicollinearity, and variable selection.',
    sections: [
      {
        heading: '1. Simple Linear Regression & Inference',
        body: `$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$ yields $\\hat{\\beta}_1 = S_{xy}/S_{xx}$ and $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$. Distinguish **Confidence Interval** for mean response $\\mathbb{E}[y_0]$ from wider **Prediction Interval** for a new observation $y_0$ (includes extra $+1$ variance term).`
      },
      {
        heading: '2. Matrix Multiple Regression & The Hat Matrix',
        body: `For $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ ($\\text{Cov}(\\boldsymbol{\\varepsilon}) = \\sigma^2 I$):
$$\\hat{\\boldsymbol{\\beta}} = (X^\\top X)^{-1}X^\\top \\mathbf{y}, \\qquad \\hat{\\mathbf{y}} = H\\mathbf{y}, \\qquad \\mathbf{e} = (I - H)\\mathbf{y}$$
Both $H = X(X^\\top X)^{-1}X^\\top$ and $I - H$ are symmetric idempotent orthogonal projection matrices with $\\text{tr}(H) = p$ and $\\text{Cov}(\\mathbf{e}) = \\sigma^2(I - H)$.`,
        example: {
          title: 'ST3131 Worked Example: Projection Properties of $H$ & Residual Covariance',
          problem: 'Using $H = X(X^\\top X)^{-1}X^\\top$, prove that $\\mathbf{e} = (I - H)\\mathbf{y}$ is orthogonal to $\\hat{\\mathbf{y}} = H\\mathbf{y}$ and satisfies $\\text{Cov}(\\mathbf{e}) = \\sigma^2(I - H)$.',
          solution: `First, $H^\\top = H$ and $H^2 = X(X^\\top X)^{-1}(X^\\top X)(X^\\top X)^{-1}X^\\top = H$, so $I - H$ is also symmetric and idempotent. Hence $\\hat{\\mathbf{y}}^\\top \\mathbf{e} = \\mathbf{y}^\\top H(I - H)\\mathbf{y} = \\mathbf{y}^\\top (H - H^2)\\mathbf{y} = 0$. Since $\\text{Cov}(\\mathbf{y}) = \\sigma^2 I$, we get $\\text{Cov}(\\mathbf{e}) = (I - H)\\sigma^2 I(I - H)^\\top = \\sigma^2(I - H)^2 = \\sigma^2(I - H)$.`
        }
      },
      {
        heading: '3. Gauss-Markov Theorem (BLUE) & Distribution Theory',
        body: `By the **Gauss-Markov Theorem**, $\\hat{\\boldsymbol{\\beta}}$ has minimum variance among all linear unbiased estimators ($\\text{Cov}(\\tilde{\\boldsymbol{\\beta}}) - \\sigma^2(X^\\top X)^{-1} \\succeq 0$). Under Gaussian errors, $\\hat{\\boldsymbol{\\beta}} \\sim \\mathcal{N}(\\boldsymbol{\\beta}, \\sigma^2(X^\\top X)^{-1})$ independent of $\\text{SSE}/\\sigma^2 \\sim \\chi^2_{n-p}$.`
      },
      {
        heading: '4. ANOVA, Partial F-Tests & General Linear Hypotheses',
        body: `Decompose $\\text{SST} = \\text{SSR} + \\text{SSE}$ with $R^2 = \\text{SSR}/\\text{SST}$ and $R^2_{\\text{adj}} = 1 - \\frac{\\text{SSE}/(n-p)}{\\text{SST}/(n-1)}$. Test nested models ($H_0: C\\boldsymbol{\\beta} = \\mathbf{d}$ with $q$ constraints) via:
$$F = \\frac{(\\text{SSE}_R - \\text{SSE}_F)/q}{\\text{SSE}_F/(n - p)} \\sim F_{q, n-p}$$`,
        example: {
          title: 'ST3131 Worked Example: Partial F-Test for Nested Linear Models',
          problem: 'In a regression with $n = 30$ observations, a full model with $p = 5$ parameters gives $\\text{SSE}_F = 50$, while dropping $q = 2$ predictors yields $\\text{SSE}_R = 66$. Compute the partial $F$-statistic and its null distribution.',
          solution: `Substituting into $F = \\frac{(\\text{SSE}_R - \\text{SSE}_F)/q}{\\text{SSE}_F/(n - p)}$ yields $F = \\frac{(66 - 50)/2}{50/(30 - 5)} = \\frac{8}{2} = 4.0$, which follows $F_{2, 25}$ under $H_0$. Comparing $4.0$ against $F_{2,25;\\,0.05} \\approx 3.39$ rejects $H_0$ at the $5\\%$ significance level.`
        }
      },
      {
        heading: '5. Residual Diagnostics, Leverage, Outliers & WLS',
        body: `Check linearity, normality (Q-Q plot), and homoskedasticity using **externally studentized residuals**. Detect high-leverage points ($h_{ii} > 2p/n$) and influential points (**Cook’s Distance** $D_i$). When $\\text{Cov}(\\boldsymbol{\\varepsilon}) = \\sigma^2 V$, use **Weighted / Generalized Least Squares (GLS)**: $\\hat{\\boldsymbol{\\beta}}_{\\text{GLS}} = (X^\\top V^{-1} X)^{-1}X^\\top V^{-1}\\mathbf{y}$.`
      },
      {
        heading: '6. Multicollinearity (VIF), Dummy Variables & Model Selection',
        body: `Quantify collinearity via $\\text{VIF}_j = (1 - R_j^2)^{-1}$ and condition indices. Encode categorical predictors with $k - 1$ indicator variables and interaction terms. Select parsimonious models using **AIC**, **BIC**, **Mallows’ $C_p$**, and **PRESS / Cross-Validation** (or Ridge regression when VIF is severe).`
      }
    ],
    pitfalls: [
      'Raw $R^2$ always increases when adding junk predictors — use Adjusted $R^2$, AIC/BIC, or CV.',
      'A high-leverage point can have a tiny residual $e_i$ because it pulls the regression line right toward itself!'
    ]
  },
  {
    id: 'nus-ma3270',
    pillar: 'math',
    pillarLabel: 'NUS Math · Level 3000 (4 Units)',
    requirementSlot: 'L3000 QF Option (ST3131 OR MA3270 OR MA3238/ST3236)',
    code: 'MA3270',
    title: 'Mathematics for Artificial Intelligence',
    subtitle: 'Euclidean Learning Geometry, Graph Random Walks, Markov Models, Concentration, Gradient Descent & Optimal Transport',
    difficulty: 'L3000 Core Elective',
    readMinutes: 40,
    prerequisites: ['MA2001', 'MA2104', 'MA2116'],
    summary:
      'Official NUS MA3270 syllabus (one of the three Level-3000 QF core choices!): Euclidean geometry of learning, graph random walks, Markov language models, sampling, neural network optimization, high-dimensional sparsity, and optimal transport.',
    sections: [
      {
        heading: '1. Learning via Euclidean Geometry, Projections & Kernels',
        body: `Linear classification (Perceptron, SVM max-margin hyperplanes $\\mathbf{w}^\\top \\mathbf{x} + b = 0$) and least-squares regression are geometric projection problems in $\\mathbb{R}^d$.
**Mercer Kernels** $K(\\mathbf{x}, \\mathbf{y}) = \\langle \\phi(\\mathbf{x}), \\phi(\\mathbf{y}) \\rangle$ lift data into high-dimensional Hilbert spaces without computing $\\phi$ explicitly.`
      },
      {
        heading: '2. Random Walks on Graphs & Spectral Clustering',
        body: `Given a weighted graph with adjacency matrix $A$ and degree matrix $D$, the random walk transition matrix is $P = D^{-1}A$ and the **Graph Laplacian** is $L = D - A$ (symmetric PSD).
- Multiplicity of eigenvalue $0$ of $L$ equals the number of connected components.
- The **Fiedler vector** (second smallest eigenvector of $L$) solves relaxed graph partitioning (**Spectral Clustering**), while PageRank computes the stationary distribution of a teleporting random walk.`,
        example: {
          title: 'MA3270 Worked Example: Graph Laplacian Quadratic Form & PSD Property',
          problem: 'For an undirected graph $G = (V, E)$ with symmetric weights $w_{ij} \\ge 0$ and Laplacian $L = D - A$, prove $\\mathbf{x}^\\top L\\mathbf{x} = \\frac{1}{2}\\sum_{i,j} w_{ij}(x_i - x_j)^2 \\ge 0$.',
          solution: `Since $D_{ii} = \\sum_j w_{ij}$, expanding gives $\\mathbf{x}^\\top L\\mathbf{x} = \\sum_i D_{ii}x_i^2 - \\sum_{i,j} w_{ij}x_i x_j = \\frac{1}{2}\\left(\\sum_{i,j} w_{ij}x_i^2 - 2\\sum_{i,j} w_{ij}x_i x_j + \\sum_{i,j} w_{ij}x_j^2\\right) = \\frac{1}{2}\\sum_{i,j} w_{ij}(x_i - x_j)^2 \\ge 0$. Thus $L \\succeq 0$, and $L\\mathbf{x} = \\mathbf{0}$ iff $\\mathbf{x}$ is constant on every connected component.`
        }
      },
      {
        heading: '3. Markov Chains, Entropy & Language Models',
        body: `$n$-gram language models model token sequences as higher-order Markov chains $P(w_t \\mid w_{t-1}, \\dots, w_{t-n+1})$. Measure distributional discrepancy via **Shannon Entropy** $H(p) = -\\sum p_i \\ln p_i$, **Cross-Entropy**, and **KL Divergence** $D_{\\text{KL}}(p \\| q) = \\sum p_i \\ln(p_i / q_i) \\ge 0$ (Gibbs’ inequality).`
      },
      {
        heading: '4. Random Sampling, MCMC & Concentration Inequalities',
        body: `High-dimensional expectations are estimated via **Importance Sampling** and **Markov Chain Monte Carlo** (Metropolis-Hastings & Gibbs sampling).
Bound estimation error via **Hoeffding’s Inequality** (for independent bounded $X_i \\in [a_i, b_i]$):
$$P\\!\\left(|\\bar{X}_n - \\mathbb{E}[\\bar{X}_n]| \\ge t\\right) \\le 2\\exp\\!\\left(-\\frac{2n^2 t^2}{\\sum (b_i - a_i)^2}\\right)$$`,
        example: {
          title: 'MA3270 Worked Example: Sample Size Bound via Hoeffding’s Inequality',
          problem: 'Let $X_1, \\dots, X_n$ be i.i.d. $\\text{Bernoulli}(p)$ random variables. How large must $n$ be so that $P(|\\bar{X}_n - p| \\ge 0.05) \\le 0.01$?',
          solution: `Since $X_i \\in [0, 1]$ ($b_i - a_i = 1$), Hoeffding’s Inequality yields $P(|\\bar{X}_n - p| \\ge t) \\le 2e^{-2nt^2}$. Setting $2e^{-2n(0.05)^2} \\le 0.01$ gives $e^{-0.005n} \\le 0.005 \\implies n \\ge \\frac{\\ln(200)}{0.005} \\approx 1059.7$, so $n = 1060$ samples suffice for any $p \\in [0, 1]$.`
        }
      },
      {
        heading: '5. Convex Optimization, Gradient Descent & Neural Networks',
        body: `For $L$-smooth convex objectives, **Gradient Descent** $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\eta \\nabla f(\\mathbf{x}_k)$ with $\\eta = 1/L$ converges at rate $O(1/k)$ (and linearly $O((1 - \\mu/L)^k)$ for $\\mu$-strongly convex $f$).
Deep neural networks compose affine maps and nonlinearities ($\\text{ReLU}, \\sigma$), trained via **Stochastic Gradient Descent (SGD)** and **Backpropagation** (reverse-mode multivariable chain rule).`
      },
      {
        heading: '6. High-Dimensional Geometry, Sparsity & Optimal Transport',
        body: `- **Curse & Blessing of High Dimensions**: Random unit vectors in $\\mathbb{R}^d$ are nearly orthogonal; **Johnson-Lindenstrauss Lemma** preserves pairwise distances in $O(\\epsilon^{-2}\\ln n)$ dimensions!
- **Sparsity**: $L_1$ minimization (Basis Pursuit / Lasso) recovers sparse signals under Restricted Isometry.
- **Optimal Transport**: **Wasserstein Distance** $W_p(\\mu, \\nu) = \\left(\\inf_{\\gamma \\in \\Pi(\\mu, \\nu)} \\int \\|x - y\\|^p d\\gamma\\right)^{1/p}$ measures geometric distance between distributions even with disjoint supports.`
      }
    ],
    pitfalls: [
      'KL Divergence is asymmetric ($D_{\\text{KL}}(p\\|q) \\neq D_{\\text{KL}}(q\\|p)$) and explodes to $+\\infty$ when supports do not overlap — unlike Wasserstein distance.',
      'Setting SGD learning rate $\\eta > 2/L$ causes divergence even on simple quadratic objectives.'
    ]
  }
];
