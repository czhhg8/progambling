/**
 * Active Recall Micro-Checks ("True or False — Spot the Flaw")
 * 2 sharp, tempting, high-signal conceptual checks per topic/module across:
 *   - 20 H2 Physics 9478 topics (phys-9478-01 .. phys-9478-20)
 *   - 11 H2 Mathematics 9758 modules
 *   - 8 H2 Further Mathematics 9649 modules
 *   - 4 H3 Mathematics 9820 modules
 *   - 6 Olympiad modules
 *   - 12 NUS Mathematics & Statistics modules
 *   - 7 NUS Quantitative Finance modules
 *   - 6 NUS Computing & Numerical modules
 */

export const ACTIVE_RECALL_CHECKS = {
  // =========================================================================
  // H2 PHYSICS (9478) — 20 TOPICS
  // =========================================================================
  'phys-9478-01': [
    {
      statement: 'If $y = a - b$ where $a$ and $b$ are independent measurements with absolute uncertainties $\\Delta a$ and $\\Delta b$, then the uncertainty in $y$ is $\\Delta y = \\Delta a - \\Delta b$.',
      isTrue: false,
      explanation: 'False! Uncertainties ALWAYS add in the worst-case combination: for both $y = a + b$ and $y = a - b$, $\\Delta y = \\Delta a + \\Delta b$. Subtracting two nearly equal quantities can produce a huge fractional uncertainty.'
    },
    {
      statement: 'A measurement with very high precision (small random scatter around the mean) can still have poor accuracy.',
      isTrue: true,
      explanation: 'True! Precision reflects small random error (tight clustering of readings), whereas accuracy reflects small systematic error (closeness to the true value). A consistently zero-shifted micrometer is precise but inaccurate.'
    }
  ],
  'phys-9478-02': [
    {
      statement: 'For a rigid body to be in complete static equilibrium, it is sufficient that the vector sum of all external forces acting on it is zero.',
      isTrue: false,
      explanation: 'False! Zero resultant force only guarantees translational equilibrium. A pair of equal, opposite, non-collinear forces (a couple) has zero net force yet produces a non-zero resultant torque; rotational equilibrium also requires $\\sum \\tau = 0$ about any axis.'
    },
    {
      statement: 'If three coplanar non-parallel forces keep a rigid body in equilibrium, their lines of action must intersect at a single common point.',
      isTrue: true,
      explanation: 'True! Take moments about the intersection point of any two of the three forces: both have zero moment there, so for $\\sum \\tau = 0$ the third force must also have zero moment about that point, meaning its line of action passes through it.'
    }
  ],
  'phys-9478-03': [
    {
      statement: 'The weight of a book resting on a table and the normal contact force exerted by the table on the book form a Newton\'s Third Law action–reaction pair.',
      isTrue: false,
      explanation: 'False! Both forces act on the same object (the book) and are of different types (gravitational vs. electromagnetic contact). The N3L partner of the Earth\'s gravitational pull on the book is the book\'s upward gravitational pull on the Earth.'
    },
    {
      statement: 'An object can have zero instantaneous velocity while simultaneously having a non-zero acceleration.',
      isTrue: true,
      explanation: 'True! At the highest point of a vertical throw under gravity, $v = 0$ instantaneously, yet the acceleration remains $g = 9.81\\text{ m s}^{-2}$ downwards throughout the entire flight.'
    }
  ],
  'phys-9478-04': [
    {
      statement: 'If a conservative force does positive work $+W$ on a particle, the associated potential energy of the system increases by $+W$.',
      isTrue: false,
      explanation: 'False! For a conservative force, $F = -\\frac{dU}{dx}$ so $\\Delta U = -W_{\\text{conservative}}$. When gravity does positive work on a falling stone, its gravitational potential energy decreases by $W$.'
    },
    {
      statement: 'The area under a force–displacement graph gives the work done by that force even when the force varies non-linearly with displacement.',
      isTrue: true,
      explanation: 'True! Work done is defined by $W = \\int F\\,dx$ along the line of motion, which equals the signed area under the $F$–$x$ graph regardless of whether $F$ is constant, Hookean, or non-linear.'
    }
  ],
  'phys-9478-05': [
    {
      statement: 'In ideal projectile motion (no air resistance), the speed of the projectile at the highest point of its trajectory is zero.',
      isTrue: false,
      explanation: 'False! Only the vertical component $v_y$ is zero at the apex. The horizontal component $v_x = u\\cos\\theta$ remains constant throughout (assuming $\\theta \\neq 90^\\circ$), so the minimum speed is $u\\cos\\theta$.'
    },
    {
      statement: 'When air resistance is non-negligible, a projectile launched at an angle reaches a lower maximum height and a shorter horizontal range, and its descending path is steeper than its ascending path.',
      isTrue: true,
      explanation: 'True! Air drag opposes motion throughout, continuously reducing horizontal speed $v_x$ and removing mechanical energy, producing an asymmetric trajectory with a steeper descent than ascent.'
    }
  ],
  'phys-9478-06': [
    {
      statement: 'In an inelastic collision between two isolated bodies, total linear momentum is not conserved because kinetic energy is lost.',
      isTrue: false,
      explanation: 'False! As long as no net external impulse acts on the two-body system, total linear momentum is ALWAYS conserved in both elastic and inelastic collisions. Only total kinetic energy decreases in an inelastic collision.'
    },
    {
      statement: 'In a one-dimensional head-on elastic collision between two bodies, the relative speed of approach before collision equals the relative speed of separation after collision.',
      isTrue: true,
      explanation: 'True! Combining conservation of momentum and conservation of kinetic energy yields $u_1 - u_2 = v_2 - v_1$ for any 1D elastic collision, independent of the masses.'
    }
  ],
  'phys-9478-07': [
    {
      statement: 'Centripetal force is an extra outward force that must be drawn on a free-body diagram whenever an object moves in a circle.',
      isTrue: false,
      explanation: 'False! Centripetal force is NOT a separate physical force and never points outward; it is the net radial inward resultant of real forces (tension, gravity, normal reaction, friction) that provides the inward acceleration $v^2/r$.'
    },
    {
      statement: 'For a particle moving in a horizontal circle at constant speed, the net force does zero work on the particle.',
      isTrue: true,
      explanation: 'True! The centripetal resultant force is always perpendicular to the instantaneous velocity vector, so $\\mathbf{F}\\cdot\\mathbf{v} = 0$, instantaneous power is zero, and kinetic energy stays constant.'
    }
  ],
  'phys-9478-08': [
    {
      statement: 'An astronaut inside a satellite in a stable circular orbit around Earth feels weightless because the Earth\'s gravitational field strength $g$ is zero at orbital altitude.',
      isTrue: false,
      explanation: 'False! At low Earth orbit (~400 km), $g$ is still roughly $8.7\\text{ m s}^{-2}$ (~89% of surface $g$). The astronaut feels weightless because both astronaut and spacecraft are in continuous free fall with the same centripetal acceleration, so the normal contact force is zero.'
    },
    {
      statement: 'For a satellite in a circular orbit of radius $r$ around a planet of mass $M$, its total mechanical energy is negative and equals $-\\frac{GMm}{2r}$, which is minus its kinetic energy.',
      isTrue: true,
      explanation: 'True! Since $E_k = +\\frac{GMm}{2r}$ and $U = -\\frac{GMm}{r}$, the total energy is $E = E_k + U = -\\frac{GMm}{2r} = -E_k < 0$, signifying a bound orbit.'
    }
  ],
  'phys-9478-09': [
    {
      statement: 'In simple harmonic motion, doubling the amplitude $x_0$ of oscillation doubles the period $T$ of the oscillator.',
      isTrue: false,
      explanation: 'False! A defining property of SHM ($a = -\\omega^2 x$) is isochronism: the period $T = 2\\pi/\\omega$ is independent of amplitude. Doubling $x_0$ doubles $v_{\\max} = \\omega x_0$ and quadruples total energy $E = \\frac{1}{2}m\\omega^2 x_0^2$.'
    },
    {
      statement: 'In a lightly damped driven oscillator, increasing the damping reduces the peak amplitude at resonance and slightly lowers the resonant driving frequency.',
      isTrue: true,
      explanation: 'True! Greater damping dissipates more energy per cycle, flattening and broadening the resonance curve while shifting the amplitude peak slightly below the undamped natural frequency $f_0$.'
    }
  ],
  'phys-9478-10': [
    {
      statement: 'Both transverse and longitudinal mechanical waves can be plane-polarised using an appropriate polarising filter.',
      isTrue: false,
      explanation: 'False! Polarisation is exclusively a property of transverse waves, where oscillations occur perpendicular to the direction of energy propagation. Longitudinal waves (like sound) oscillate parallel to propagation and cannot be polarised.'
    },
    {
      statement: 'For a progressive wave of amplitude $A$ and frequency $f$, the intensity $I$ is proportional to $A^2$, so halving the amplitude quarters the intensity.',
      isTrue: true,
      explanation: 'True! Wave intensity is power per unit cross-sectional area, and since oscillator energy scales as $A^2$, $I \\propto A^2$. Halving $A$ reduces $I$ by a factor of $4$.'
    }
  ],
  'phys-9478-11': [
    {
      statement: 'In a stationary (standing) wave, all particles between two adjacent nodes oscillate with the same amplitude.',
      isTrue: false,
      explanation: 'False! Particles between two adjacent nodes oscillate IN PHASE with one another, but their amplitudes vary sinusoidally from zero at the nodes to a maximum at the antinode.'
    },
    {
      statement: 'In a double-slit interference experiment with monochromatic light, decreasing the slit separation $a$ increases the fringe separation $x$ on the screen.',
      isTrue: true,
      explanation: 'True! From $x = \\frac{\\lambda D}{a}$ (valid for $a \\ll D$), fringe separation $x$ is inversely proportional to slit separation $a$.'
    }
  ],
  'phys-9478-12': [
    {
      statement: 'At the same thermodynamic temperature $T$, molecules of helium ($M = 4\\text{ g mol}^{-1}$) and oxygen ($M = 32\\text{ g mol}^{-1}$) have the same root-mean-square speed $c_{\\text{rms}}$.',
      isTrue: false,
      explanation: 'False! They have the same average translational kinetic energy $\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT$, NOT the same speed. Since $c_{\\text{rms}} = \\sqrt{3RT/M}$, lighter helium molecules move $\\sqrt{8} \\approx 2.83$ times faster.'
    },
    {
      statement: 'The internal energy of an ideal monatomic gas depends solely on its thermodynamic temperature $T$ and the number of moles $n$, and is independent of its volume and pressure.',
      isTrue: true,
      explanation: 'True! Ideal gas molecules exert no intermolecular forces (except during collisions), so intermolecular potential energy is zero and $U = \\frac{3}{2}nRT$ depends only on $n$ and $T$.'
    }
  ],
  'phys-9478-13': [
    {
      statement: 'In the First Law of Thermodynamics written as $\\Delta U = Q + W$ (9478 convention), when an ideal gas expands isothermally, $W$ is positive and $Q$ is negative.',
      isTrue: false,
      explanation: 'False! In $\\Delta U = Q + W$, $W$ is work done ON the gas ($W = -\\int p\\,dV$). During isothermal expansion, $\\Delta U = 0$ and the gas does work on the surroundings, so $W < 0$ and heat must be absorbed ($Q = -W > 0$).'
    },
    {
      statement: 'During an adiabatic compression of an ideal gas, no heat enters or leaves the gas ($Q = 0$), yet its temperature increases.',
      isTrue: true,
      explanation: 'True! Positive work is done ON the gas ($W > 0$) with $Q = 0$, so by $\\Delta U = Q + W = W > 0$, internal energy and hence temperature $T$ increase.'
    }
  ],
  'phys-9478-14': [
    {
      statement: 'If the electric field strength $E$ is zero at a point in space, the electric potential $V$ at that point must also be zero.',
      isTrue: false,
      explanation: 'False! $E = -\\frac{dV}{dr}$ only means $V$ is locally stationary (flat), not zero. Midway between two equal positive point charges, $E = 0$ by symmetry, while $V = \\frac{2Q}{4\\pi\\varepsilon_0 d} > 0$.'
    },
    {
      statement: 'Electric field lines are always perpendicular to equipotential surfaces and point in the direction of decreasing electric potential.',
      isTrue: true,
      explanation: 'True! Moving along an equipotential requires zero work ($\\Delta V = 0$), so $\\mathbf{E}$ has no component parallel to it; and since $E = -\\frac{dV}{dx}$, $\\mathbf{E}$ points from higher to lower potential.'
    }
  ],
  'phys-9478-15': [
    {
      statement: 'An ohmic conductor is any component whose resistance can be calculated using the formula $R = V/I$.',
      isTrue: false,
      explanation: 'False! $R = V/I$ defines resistance at a given operating point for ANY component (including diodes and filament lamps). A conductor is ohmic only if $I$ is directly proportional to $V$ (i.e. $R$ is constant) at constant physical conditions such as temperature.'
    },
    {
      statement: 'For a non-ohmic filament lamp, its resistance at a given voltage $V$ is given by the ratio $V/I$, NOT by the reciprocal of the tangent gradient $\\left(\\frac{dI}{dV}\\right)^{-1}$ of its $I$–$V$ graph.',
      isTrue: true,
      explanation: 'True! Resistance is always defined as $R = V/I$ (the reciprocal of the chord slope from the origin), whereas $(dI/dV)^{-1}$ is the differential resistance, which differs from $V/I$ whenever the $I$–$V$ curve is non-linear.'
    }
  ],
  'phys-9478-16': [
    {
      statement: 'When a cell with non-zero internal resistance $r$ delivers current $I$ to an external load, the terminal potential difference $V$ is always strictly greater than the e.m.f. $E$.',
      isTrue: false,
      explanation: 'False! While discharging ($I > 0$), $V = E - Ir < E$ because of the potential drop $Ir$ across the internal resistance. Terminal p.d. only exceeds $E$ when the cell is being charged by an external source.'
    },
    {
      statement: 'In a potentiometer circuit at the balance point (null galvanometer reading), no current flows through the test cell, so its true e.m.f. is measured independently of its internal resistance.',
      isTrue: true,
      explanation: 'True! At null deflection $I_{\\text{test}} = 0$, so the internal potential drop $I_{\\text{test}} r = 0$ and the balance length directly measures the open-circuit e.m.f. $E$.'
    }
  ],
  'phys-9478-17': [
    {
      statement: 'A uniform magnetic field can increase the kinetic energy of a freely moving charged particle if the particle enters perpendicular to the field lines.',
      isTrue: false,
      explanation: 'False! The magnetic force $\\mathbf{F} = q\\mathbf{v} \\times \\mathbf{B}$ is always perpendicular to $\\mathbf{v}$, so it does zero work and can only change the direction of velocity, never the speed or kinetic energy.'
    },
    {
      statement: 'Two long parallel straight conductors carrying steady currents in the same direction attract each other with equal and opposite magnetic forces even if their currents have different magnitudes.',
      isTrue: true,
      explanation: 'True! By the right-hand grip rule and Fleming\'s left-hand rule, parallel same-direction currents attract, and by Newton\'s Third Law the force per unit length $F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ is identical in magnitude on both wires.'
    }
  ],
  'phys-9478-18': [
    {
      statement: 'A coil sitting stationary in a very strong uniform magnetic field experiences a large induced e.m.f. proportional to the magnetic flux linkage $N\\Phi$.',
      isTrue: false,
      explanation: 'False! By Faraday\'s Law, $E = -\\frac{d(N\\Phi)}{dt}$: induced e.m.f. depends on the RATE OF CHANGE of magnetic flux linkage, not on the magnitude of flux linkage itself. A constant flux produces zero induced e.m.f.'
    },
    {
      statement: 'Lenz\'s Law—that an induced current flows in a direction that opposes the change producing it—is a direct consequence of the conservation of energy.',
      isTrue: true,
      explanation: 'True! If the induced current aided the change, it would accelerate the magnet and generate unbounded electrical and kinetic energy from nothing; opposing the change ensures mechanical work must be done to produce electrical energy.'
    }
  ],
  'phys-9478-19': [
    {
      statement: 'In the photoelectric effect, increasing the intensity of monochromatic light of frequency $f > f_0$ increases the maximum kinetic energy $E_{k,\\max}$ of the emitted photoelectrons.',
      isTrue: false,
      explanation: 'False! From Einstein\'s equation $E_{k,\\max} = hf - \\Phi$, maximum kinetic energy depends only on frequency $f$ and work function $\\Phi$. Higher intensity at fixed $f$ delivers more photons per second, increasing the photoelectric current, not $E_{k,\\max}$.'
    },
    {
      statement: 'In an X-ray tube operated at accelerating voltage $V$, the minimum cut-off wavelength $\\lambda_{\\min} = \\frac{hc}{eV}$ of the continuous Bremsstrahlung spectrum is independent of the target metal.',
      isTrue: true,
      explanation: 'True! $\\lambda_{\\min}$ occurs when an electron converts 100% of its kinetic energy $eV$ into a single photon, which depends only on $V$ (unlike the sharp characteristic peaks, which depend on the target element\'s atomic energy levels).'
    }
  ],
  'phys-9478-20': [
    {
      statement: 'Nuclei with the largest total binding energy $BE$ are the most stable against nuclear fission and fusion.',
      isTrue: false,
      explanation: 'False! Nuclear stability is governed by binding energy PER NUCLEON ($BE/A$), which peaks near $^{56}\\text{Fe}$. Heavy nuclei like $^{238}\\text{U}$ have larger total $BE$ than $^{56}\\text{Fe}$ simply because they have more nucleons, yet they are less stable per nucleon.'
    },
    {
      statement: 'Because radioactive decay is both spontaneous and random, heating a radioactive sample or placing it in a strong chemical compound does not alter its decay constant $\\lambda$ or half-life $t_{1/2}$.',
      isTrue: true,
      explanation: 'True! Nuclear decay is governed by nuclear forces at MeV energy scales, completely unaffected by external macroscopic temperature, pressure, or chemical bonding (eV scales).'
    }
  ],

  // =========================================================================
  // H2 MATHEMATICS (9758) — 11 MODULES
  // =========================================================================
  'h2-9758-func-graphs': [
    {
      statement: 'If $f^{-1}$ exists, then every solution of $f(x) = f^{-1}(x)$ must lie on the line $y = x$.',
      isTrue: false,
      explanation: 'False! That only holds when $f$ is strictly increasing. If $f$ is strictly decreasing (e.g. $f(x) = 1 - x^3$ or $f(x) = 1/x$), off-diagonal pairs $(a, b)$ and $(b, a)$ with $a \\neq b$ also satisfy $f(x) = f^{-1}(x)$.'
    },
    {
      statement: 'The composite function $fg$ exists if and only if the range of $g$ is a subset of the domain of $f$, i.e. $R_g \\subseteq D_f$.',
      isTrue: true,
      explanation: 'True! Every output of $g$ must be a valid input for $f$. When restricting $D_g$ so $fg$ exists, you must check $R_g \\subseteq D_f$ (not merely $R_g = D_f$).'
    }
  ],
  'h2-9758-seq-series': [
    {
      statement: 'If the general term $u_n$ of an infinite series $\\sum_{n=1}^{\\infty} u_n$ satisfies $\\lim_{n \\to \\infty} u_n = 0$, then the series must converge.',
      isTrue: false,
      explanation: 'False! $\\lim_{n\\to\\infty} u_n = 0$ is necessary but NOT sufficient for convergence. The harmonic series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ has $u_n \\to 0$ yet diverges to $+\\infty$.'
    },
    {
      statement: 'Given $S_n = \\sum_{r=1}^{n} u_r$, the formula $u_n = S_n - S_{n-1}$ is only guaranteed valid for $n \\ge 2$, so $u_1 = S_1$ must always be checked separately.',
      isTrue: true,
      explanation: 'True! If $S_n$ has a non-zero constant term (so $S_0 \\neq 0$), then $S_1 - S_0 \\neq S_1$, meaning $u_1$ does not follow the $n \\ge 2$ formula.'
    }
  ],
  'h2-9758-vectors': [
    {
      statement: 'For any three 3D vectors $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$, if $\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{a} \\cdot \\mathbf{c}$ and $\\mathbf{a} \\neq \\mathbf{0}$, then $\\mathbf{b} = \\mathbf{c}$.',
      isTrue: false,
      explanation: 'False! You cannot cancel dot products. $\\mathbf{a} \\cdot (\\mathbf{b} - \\mathbf{c}) = 0$ only implies $\\mathbf{b} - \\mathbf{c}$ is perpendicular to $\\mathbf{a}$ (or zero), so $\\mathbf{b}$ and $\\mathbf{c}$ can differ by any vector orthogonal to $\\mathbf{a}$.'
    },
    {
      statement: 'The acute angle $\\theta$ between a line with direction vector $\\mathbf{d}$ and a plane with normal vector $\\mathbf{n}$ satisfies $\\sin\\theta = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$.',
      isTrue: true,
      explanation: 'True! The angle between $\\mathbf{d}$ and $\\mathbf{n}$ is $90^\\circ - \\theta$, so $\\cos(90^\\circ - \\theta) = \\sin\\theta = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$. Using $\\cos\\theta$ by mistake is a classic exam slip.'
    }
  ],
  'h2-9758-complex': [
    {
      statement: 'For any polynomial equation $P(z) = 0$, if $2 + 3i$ is a root then its conjugate $2 - 3i$ must also be a root.',
      isTrue: false,
      explanation: 'False! The Conjugate Root Theorem ONLY applies when all coefficients of $P(z)$ are REAL. For example, $z - (2 + 3i) = 0$ has $2 + 3i$ as its sole root.'
    },
    {
      statement: 'In Cartesian form $z = x + iy$ ($x, y \\in \\mathbb{R}$), $|z|^2 = z z^*$, and the locus $|z - a| = |z - b|$ in the Argand diagram is the perpendicular bisector of the line segment joining $a$ and $b$.',
      isTrue: true,
      explanation: 'True! Both identities are purely Cartesian/geometric: $(x+iy)(x-iy) = x^2 + y^2 = |z|^2$, and equating Euclidean distances to two fixed points gives their perpendicular bisector.'
    }
  ],
  'h2-9758-calculus': [
    {
      statement: 'If $f\'\'(a) = 0$ at a stationary point $x = a$ where $f\'(a) = 0$, then $x = a$ must be a point of inflexion.',
      isTrue: false,
      explanation: 'False! Consider $f(x) = x^4$ at $x = 0$: $f\'(0) = 0$ and $f\'\'(0) = 0$, yet $x = 0$ is a strict local minimum, not an inflexion point. You must check the sign change of $f\'(x)$ (or $f\'\'(x)$).'
    },
    {
      statement: 'When solving the separable differential equation $\\frac{dy}{dx} = y$, integrating $\\int \\frac{1}{y}\\,dy = \\int 1\\,dx$ yields $\\ln|y| = x + c$, so the general solution is $y = A e^x$ where $A \\in \\mathbb{R}$ can be positive, negative, or zero.',
      isTrue: true,
      explanation: 'True! Dropping the modulus on $\\ln|y|$ loses negative solutions ($A < 0$), and dividing by $y$ initially ignores the singular solution $y = 0$, which is recovered by allowing $A \\in \\mathbb{R}$.'
    }
  ],
  'h2-9758-6-1-prob': [
    {
      statement: 'If two events $A$ and $B$ with $P(A) > 0$ and $P(B) > 0$ are mutually exclusive, then they are also independent.',
      isTrue: false,
      explanation: 'False! In fact they are maximally dependent: $P(A \\cap B) = 0 \\neq P(A)P(B) > 0$. Knowing $A$ occurred guarantees $B$ did NOT occur.'
    },
    {
      statement: 'The number of distinct ways to arrange $n$ distinct objects around a circular table (where rotations are considered identical, but reflections are distinct) is $(n - 1)!$.',
      isTrue: true,
      explanation: 'True! Fixing one object as the reference removes the $n$-fold rotational symmetry, leaving $(n-1)!$ linear arrangements of the remaining $n-1$ objects.'
    }
  ],
  'h2-9758-6-2-drv-binomial': [
    {
      statement: 'If $X \\sim B(n, p)$, then $\\text{Var}(2X + 3) = 2\\,\\text{Var}(X) + 3$.',
      isTrue: false,
      explanation: 'False! Adding a constant shifts the mean without changing spread, and scaling by $a$ multiplies variance by $a^2$: $\\text{Var}(2X + 3) = 4\\,\\text{Var}(X) = 4np(1-p)$.'
    },
    {
      statement: 'For a discrete random variable $X$ with $E(X) = \\mu$, the identity $\\text{Var}(X) = E(X^2) - [E(X)]^2$ holds for every distribution with finite second moment, not just binomial distributions.',
      isTrue: true,
      explanation: 'True! Expanding $E[(X - \\mu)^2] = E(X^2 - 2\\mu X + \\mu^2) = E(X^2) - 2\\mu^2 + \\mu^2 = E(X^2) - \\mu^2$ uses only linearity of expectation.'
    }
  ],
  'h2-9758-6-3-normal': [
    {
      statement: 'If $X \\sim N(\\mu, \\sigma^2)$ and $X_1, X_2$ are two independent copies of $X$, then $2X$ and $X_1 + X_2$ have the exact same distribution.',
      isTrue: false,
      explanation: 'False! Both have mean $2\\mu$, but $\\text{Var}(2X) = 4\\sigma^2$ whereas $\\text{Var}(X_1 + X_2) = \\sigma^2 + \\sigma^2 = 2\\sigma^2$. Never confuse $2X$ with $X_1 + X_2$!'
    },
    {
      statement: 'If $X \\sim N(\\mu_1, \\sigma_1^2)$ and $Y \\sim N(\\mu_2, \\sigma_2^2)$ are independent, then $X - Y \\sim N(\\mu_1 - \\mu_2, \\sigma_1^2 + \\sigma_2^2)$ (variances ADD even when subtracting).',
      isTrue: true,
      explanation: 'True! $\\text{Var}(X - Y) = (+1)^2\\text{Var}(X) + (-1)^2\\text{Var}(Y) = \\sigma_1^2 + \\sigma_2^2$. Subtracting independent random variables increases uncertainty.'
    }
  ],
  'h2-9758-6-4-sampling': [
    {
      statement: 'By the Central Limit Theorem, if a large random sample ($n \\ge 50$) is drawn from a heavily skewed population, the individual observations $X_i$ become approximately normally distributed.',
      isTrue: false,
      explanation: 'False! The population distribution of $X$ stays skewed no matter how large $n$ is. The CLT states that the SAMPLE MEAN $\\bar{X}$ (or sample sum $\\sum X_i$) is approximately normal.'
    },
    {
      statement: 'Dividing $\\sum (x_i - \\bar{x})^2$ by $n - 1$ instead of $n$ gives an unbiased estimate $s^2$ of the population variance $\\sigma^2$, because using $\\bar{x}$ instead of $\\mu$ underestimates squared deviations on average.',
      isTrue: true,
      explanation: 'True! One degree of freedom is lost estimating $\\mu$ with $\\bar{x}$, and $E\\left[\\frac{1}{n-1}\\sum (X_i - \\bar{X})^2\\right] = \\sigma^2$ exactly.'
    }
  ],
  'h2-9758-6-5-hyptest': [
    {
      statement: 'A $p$-value of $0.03$ means there is a $3\\%$ probability that the null hypothesis $H_0$ is true.',
      isTrue: false,
      explanation: 'False! The $p$-value is $P(\\text{test statistic at least as extreme as observed} \\mid H_0\\text{ is true})$. It is a conditional probability of the data given $H_0$, NOT the probability that $H_0$ is true.'
    },
    {
      statement: 'In a hypothesis test at the $5\\%$ significance level, failing to reject $H_0$ does NOT prove that $H_0$ is true; it only indicates insufficient statistical evidence against $H_0$ at that level.',
      isTrue: true,
      explanation: 'True! A non-significant result can occur simply because sample size $n$ is too small (low power) even when the true mean differs from $\\mu_0$.'
    }
  ],
  'h2-9758-6-6-regression': [
    {
      statement: 'If the product-moment correlation coefficient $r = 0$ between $x$ and $y$, then $x$ and $y$ have no mathematical relationship at all.',
      isTrue: false,
      explanation: 'False! $r$ only measures LINEAR association. Points lying perfectly on the parabola $y = x^2$ symmetrically around $x = 0$ have $r = 0$ despite a deterministic quadratic relationship.'
    },
    {
      statement: 'The least-squares regression line of $y$ on $x$ always passes through the mean point $(\\bar{x}, \\bar{y})$, and should NOT be used to predict $x$ from a given $y$ unless $x$ is the controlled variable or $|r| \\approx 1$.',
      isTrue: true,
      explanation: 'True! Minimising vertical residuals $\\sum(y_i - \\hat{y}_i)^2$ forces $\\bar{y} = a + b\\bar{x}$, and in general the $y$-on-$x$ line differs from the $x$-on-$y$ line (which minimises horizontal residuals).'
    }
  ],

  // =========================================================================
  // H2 FURTHER MATHEMATICS (9649) — 8 MODULES
  // =========================================================================
  'fm-9649-complex-polar': [
    {
      statement: 'If $z = r(\\cos\\theta + i\\sin\\theta)$ with $r > 0$, then for any two non-zero complex numbers $z_1, z_2$, $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$ always holds without adjustment.',
      isTrue: false,
      explanation: 'False! Principal arguments lie in $(-\\pi, \\pi]$, so $\\arg(z_1) + \\arg(z_2)$ can fall outside $(-\\pi, \\pi]$ and requires adding or subtracting $2\\pi$ (e.g. $z_1 = z_2 = -1 + i$ has $\\arg z_1 = \\frac{3\\pi}{4}$, sum $\\frac{3\\pi}{2}$, principal arg $-\\frac{\\pi}{2}$).'
    },
    {
      statement: 'The $n$ distinct $n$-th roots of a non-zero complex number $w$ always sum to $0$ (for $n \\ge 2$) and form the vertices of a regular $n$-gon centred at the origin.',
      isTrue: true,
      explanation: 'True! They are the roots of $z^n - w = 0$; by Vieta\'s formulas the coefficient of $z^{n-1}$ is $0$, so their sum is $0$, and they have equal moduli $|w|^{1/n}$ spaced by $2\\pi/n$.'
    }
  ],
  'fm-9649-calc-num': [
    {
      statement: 'In Newton–Raphson iteration $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$, choosing a starting point $x_0$ close to a root always guarantees quadratic convergence to that root.',
      isTrue: false,
      explanation: 'False! If the root is a repeated root ($f\'(\\alpha) = 0$), convergence degrades to linear (not quadratic), and if $f\'(x_n)$ is near zero or $f$ has an inflexion near $\\alpha$, iterates can overshoot or diverge.'
    },
    {
      statement: 'Simpson\'s Rule integrates every cubic polynomial $ax^3 + bx^2 + cx + d$ with zero truncation error, even though it is derived by fitting quadratic parabolas.',
      isTrue: true,
      explanation: 'True! The error term of Simpson\'s Rule involves $f^{(4)}(\\xi)$, which vanishes identically for all polynomials of degree $\\le 3$ due to symmetric cancellation of the cubic term.'
    }
  ],
  'fm-9649-mvc': [
    {
      statement: 'If both first partial derivatives $f_x(a, b)$ and $f_y(a, b)$ exist at a point $(a, b)$, then $f(x, y)$ must be continuous at $(a, b)$.',
      isTrue: false,
      explanation: 'False! Existence of partial derivatives only checks approach along the two coordinate axes. For example, $f(x, y) = \\frac{xy}{x^2 + y^2}$ (with $f(0,0) = 0$) has $f_x(0,0) = f_y(0,0) = 0$, yet is discontinuous along $y = x$.'
    },
    {
      statement: 'At a stationary point $(a, b)$ of a smooth function $f(x, y)$, if the Hessian discriminant $D = f_{xx}f_{yy} - (f_{xy})^2 < 0$, then $(a, b)$ is a saddle point regardless of the signs of $f_{xx}$ and $f_{yy}$.',
      isTrue: true,
      explanation: 'True! $D < 0$ means the two eigenvalues of the Hessian have opposite signs, so the surface curves upward in one principal direction and downward in the orthogonal direction—a saddle point.'
    }
  ],
  'fm-9649-linalg-rec-de': [
    {
      statement: 'Every $n \\times n$ square matrix with $n$ real eigenvalues (counted with algebraic multiplicity) is diagonalisable over $\\mathbb{R}$.',
      isTrue: false,
      explanation: 'False! Diagonalisability requires $n$ LINEARLY INDEPENDENT eigenvectors (geometric multiplicity = algebraic multiplicity for every eigenvalue). The shear matrix $\\begin{pmatrix}1 & 1\\\\ 0 & 1\\end{pmatrix}$ has $\\lambda = 1$ twice but only a 1D eigenspace.'
    },
    {
      statement: 'For a linear transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ represented by matrix $A$, the Rank–Nullity Theorem states that $\\text{rank}(A) + \\text{nullity}(A) = n$ (the number of columns, not rows).',
      isTrue: true,
      explanation: 'True! Each column corresponds to either a pivot variable (contributing to rank) or a free variable (contributing to nullity), so their counts always sum to the domain dimension $n$.'
    }
  ],
  'fm-9649-3-1-drv': [
    {
      statement: 'If $X \\sim \\text{Geo}(p)$ (number of trials up to and including the first success), then knowing the first $5$ trials failed increases the probability that the $6$th trial succeeds.',
      isTrue: false,
      explanation: 'False! The geometric distribution is memoryless: $P(X = k + m \\mid X > k) = P(X = m)$. Past failures do not make a success "overdue" (the Gambler\'s Fallacy).'
    },
    {
      statement: 'If $X \\sim \\text{Po}(\\lambda_1)$ and $Y \\sim \\text{Po}(\\lambda_2)$ are independent, then $X + Y \\sim \\text{Po}(\\lambda_1 + \\lambda_2)$, whereas $X - Y$ is NOT Poisson.',
      isTrue: true,
      explanation: 'True! Independent Poisson variables add to a Poisson variable, while $X - Y$ can take negative integer values so it cannot follow a Poisson distribution.'
    }
  ],
  'fm-9649-3-2-crv': [
    {
      statement: 'A valid probability density function $f(x)$ of a continuous random variable must satisfy $0 \\le f(x) \\le 1$ for all $x \\in \\mathbb{R}$.',
      isTrue: false,
      explanation: 'False! A PDF only needs $f(x) \\ge 0$ and $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$. For instance, $X \\sim U(0, 0.2)$ has $f(x) = 5 > 1$ on $[0, 0.2]$.'
    },
    {
      statement: 'If $X$ has strictly increasing CDF $F_X(x)$ and $Y = g(X)$ is strictly decreasing, then $F_Y(y) = 1 - F_X(g^{-1}(y))$ and $f_Y(y) = f_X(g^{-1}(y))\\left|\\frac{dx}{dy}\\right|$.',
      isTrue: true,
      explanation: 'True! Reversing the inequality $g(X) \\le y \\iff X \\ge g^{-1}(y)$ introduces the minus sign, which is why the Jacobian factor carries an absolute value $\\left|\\frac{dx}{dy}\\right|$.'
    }
  ],
  'fm-9649-3-3-tests-ci': [
    {
      statement: 'A $95\\%$ confidence interval $[12.4, 15.6]$ calculated from a sample means there is a $95\\%$ probability that the fixed population mean $\\mu$ lies between $12.4$ and $15.6$.',
      isTrue: false,
      explanation: 'False! In frequentist inference, $\\mu$ is a fixed constant—either it is in $[12.4, 15.6]$ or it is not. The $95\\%$ refers to the long-run proportion of intervals constructed by this procedure across repeated samples that capture $\\mu$.'
    },
    {
      statement: 'In a chi-squared goodness-of-fit test where $k$ classes remain after pooling (so expected frequencies $\\ge 5$) and $m$ population parameters were estimated from the sample, the degrees of freedom are $\\nu = k - 1 - m$.',
      isTrue: true,
      explanation: 'True! One degree of freedom is lost because total observed frequency equals total expected frequency, and one additional degree of freedom is lost for each parameter estimated from the data.'
    }
  ],
  'fm-9649-3-4-nonparam': [
    {
      statement: 'The Wilcoxon signed-rank test requires no distributional assumptions at all about the underlying population, not even symmetry.',
      isTrue: false,
      explanation: 'False! While it does not require normality, the Wilcoxon signed-rank test DOES assume the population distribution (or distribution of paired differences) is SYMMETRIC about the median. Only the Sign test drops symmetry.'
    },
    {
      statement: 'When conducting a Sign test or Wilcoxon signed-rank test, any observation equal to the hypothesised median $m_0$ (zero difference) is discarded and the effective sample size $n$ is reduced accordingly.',
      isTrue: true,
      explanation: 'True! Observations with $x_i - m_0 = 0$ carry no sign information, so they are omitted before ranking or counting signs, reducing $n$ to the count of non-zero differences.'
    }
  ],

  // =========================================================================
  // H3 MATHEMATICS (9820) — 4 MODULES
  // =========================================================================
  'h3-9820-logic-proof': [
    {
      statement: 'The statement "$P \\implies Q$" is logically equivalent to its converse "$Q \\implies P$".',
      isTrue: false,
      explanation: 'False! "$P \\implies Q$" is logically equivalent to its CONTRAPOSITIVE "$\\neg Q \\implies \\neg P$", NOT its converse. For example, "$x = 2 \\implies x^2 = 4$" is true, while its converse "$x^2 = 4 \\implies x = 2$" is false.'
    },
    {
      statement: 'In strong induction, assuming $P(k)$ holds for ALL integers $n_0 \\le k \\le m$ to prove $P(m+1)$ is logically equivalent in power to ordinary mathematical induction.',
      isTrue: true,
      explanation: 'True! Strong induction is simply ordinary induction applied to the strengthened predicate $Q(m) := \\forall k \\in [n_0, m],\\, P(k)$, and both are equivalent to the Well-Ordering Principle on $\\mathbb{N}$.'
    }
  ],
  'h3-9820-heuristics-nt': [
    {
      statement: 'If $ac \\equiv bc \\pmod{m}$ and $c \\not\\equiv 0 \\pmod{m}$, then we may cancel $c$ to conclude $a \\equiv b \\pmod{m}$.',
      isTrue: false,
      explanation: 'False! Cancellation requires $\\gcd(c, m) = 1$. In general, $ac \\equiv bc \\pmod{m} \\iff a \\equiv b \\pmod{m / \\gcd(c, m)}$. For instance, $2 \\cdot 3 \\equiv 2 \\cdot 0 \\pmod{6}$ does not imply $3 \\equiv 0 \\pmod{6}$.'
    },
    {
      statement: 'By Fermat\'s Little Theorem, if $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod{p}$; moreover, $a^p \\equiv a \\pmod{p}$ holds for EVERY integer $a$ (even when $p \\mid a$).',
      isTrue: true,
      explanation: 'True! Multiplying by $a$ covers the $p \\mid a$ case automatically since $0^p \\equiv 0 \\pmod{p}$.'
    }
  ],
  'h3-9820-ineq-calc': [
    {
      statement: 'By AM–GM, for all real numbers $x$, $x + \\frac{1}{x} \\ge 2$.',
      isTrue: false,
      explanation: 'False! AM–GM requires NON-NEGATIVE reals. For $x < 0$, $x + \\frac{1}{x} \\le -2$! Always verify positivity before invoking AM–GM.'
    },
    {
      statement: 'The improper integral $\\int_1^{\\infty} \\frac{1}{x^p}\\,dx$ converges if and only if $p > 1$, whereas $\\int_0^1 \\frac{1}{x^p}\\,dx$ converges if and only if $p < 1$.',
      isTrue: true,
      explanation: 'True! At $\\infty$ we need fast enough decay ($p > 1$); near the singularity $x = 0$ we need a mild enough blow-up ($p < 1$). At the boundary $p = 1$, $\\ln x$ diverges at BOTH ends.'
    }
  ],
  'h3-9820-comb-invest': [
    {
      statement: 'The number of non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$ is $\\binom{n - 1}{k - 1}$.',
      isTrue: false,
      explanation: 'False! $\\binom{n - 1}{k - 1}$ counts POSITIVE integer solutions ($x_i \\ge 1$). For NON-NEGATIVE integer solutions ($x_i \\ge 0$), stars-and-bars gives $\\binom{n + k - 1}{k - 1}$.'
    },
    {
      statement: 'The number of derangements $D_n$ (permutations of $n$ elements with no fixed points) is given by $D_n = n!\\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$, derived via the Principle of Inclusion–Exclusion.',
      isTrue: true,
      explanation: 'True! Subtracting permutations fixing at least $1$ element, adding back those fixing at least $2$, etc., gives $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k}(n-k)! = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!}$.'
    }
  ],

  // =========================================================================
  // OLYMPIAD — 6 MODULES
  // =========================================================================
  'oly-nt': [
    {
      statement: 'By the Lifting the Exponent (LTE) Lemma, for ANY prime $p$ and integers $x, y$ with $p \\mid (x - y)$ and $p \\nmid x, y$, we always have $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$.',
      isTrue: false,
      explanation: 'False! That formula requires $p$ to be an ODD prime (or $4 \\mid (x - y)$ when $p = 2$). For $p = 2$ with $n$ even and $x \\equiv y \\pmod 2$ but $4 \\nmid (x-y)$, the formula is $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$.'
    },
    {
      statement: 'If $p$ is an odd prime dividing $a^2 + b^2$ with $\\gcd(a, b) = 1$, then $p \\equiv 1 \\pmod{4}$.',
      isTrue: true,
      explanation: 'True! $a^2 \\equiv -b^2 \\pmod p$ implies $(ab^{-1})^2 \\equiv -1 \\pmod p$, so $-1$ is a quadratic residue mod $p$, which holds for odd primes iff $p \\equiv 1 \\pmod 4$.'
    }
  ],
  'oly-alg': [
    {
      statement: 'Every function $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying Cauchy\'s functional equation $f(x + y) = f(x) + f(y)$ for all $x, y \\in \\mathbb{R}$ must be of the form $f(x) = cx$.',
      isTrue: false,
      explanation: 'False! Without an extra regularity condition (continuity, monotonicity, boundedness on an interval, or $f(x) \\ge 0$ for $x \\ge 0$), Hamel bases yield pathological discontinuous solutions over $\\mathbb{R}$. It only forces $f(qx) = qf(x)$ for $q \\in \\mathbb{Q}$.'
    },
    {
      statement: 'For any $a_1, \\dots, a_n \\in \\mathbb{R}$ and $b_1, \\dots, b_n > 0$, Titu\'s Lemma (Engel form of Cauchy–Schwarz) states $\\sum_{i=1}^{n} \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum_{i=1}^{n} a_i)^2}{\\sum_{i=1}^{n} b_i}$.',
      isTrue: true,
      explanation: 'True! Apply Cauchy–Schwarz to the vectors $(a_i/\\sqrt{b_i})$ and $(\\sqrt{b_i})$; equality holds iff $a_i/b_i$ is constant across all $i$.'
    }
  ],
  'oly-comb': [
    {
      statement: 'If every vertex of a finite simple graph $G$ has even degree, then $G$ must contain an Eulerian circuit visiting every edge exactly once.',
      isTrue: false,
      explanation: 'False! $G$ must also be CONNECTED (up to isolated vertices). Two disjoint triangles have every vertex of degree $2$, yet no single closed walk can traverse all $6$ edges.'
    },
    {
      statement: 'In any simple graph $G = (V, E)$, the number of vertices of odd degree is always even.',
      isTrue: true,
      explanation: 'True! By the Handshaking Lemma, $\\sum_{v \\in V} \\deg(v) = 2|E|$ is even, so there must be an even number of odd summands.'
    }
  ],
  'oly-geo': [
    {
      statement: 'The power of a point $P$ with respect to a circle $\\omega$ of radius $R$ and centre $O$ is always non-negative and equals $OP^2 + R^2$.',
      isTrue: false,
      explanation: 'False! Power of a point is $OP^2 - R^2$, which is positive outside $\\omega$, zero on $\\omega$, and NEGATIVE inside $\\omega$.'
    },
    {
      statement: 'In any triangle $ABC$, the circumcentre $O$, centroid $G$, and orthocentre $H$ are collinear on the Euler line, with $G$ dividing segment $OH$ internally in the ratio $OG : GH = 1 : 2$.',
      isTrue: true,
      explanation: 'True! Homothety centred at $G$ with factor $-\\frac{1}{2}$ maps the circumcircle to the nine-point circle and maps $H$ to $O$, giving $\\overrightarrow{OH} = 3\\overrightarrow{OG}$.'
    }
  ],
  'oly-rare': [
    {
      statement: 'In a two-player finite impartial combinatorial game with no draws, if the starting position has a winning strategy for the second player, then every single legal move from the start must lead to a winning position for the next player.',
      isTrue: true,
      explanation: 'True! A $P$-position (previous-player win) is defined by the property that EVERY legal move leads to an $N$-position (next-player win), whereas an $N$-position has AT LEAST ONE move to a $P$-position.'
    },
    {
      statement: 'Using the Probabilistic Method, if the expected value $E[X]$ of a random variable $X$ satisfies $E[X] < 1$, then $X$ must equal $0$ with probability $1$.',
      isTrue: false,
      explanation: 'False! $E[X] < 1$ (for a non-negative integer-valued $X$) only guarantees $P(X = 0) > 0$, i.e., there EXISTS at least one outcome with $X = 0$—not that every outcome has $X = 0$.'
    }
  ],
  'oly-smo': [
    {
      statement: 'When finding the last two digits of $a^n$, it is always valid to reduce the exponent $n$ modulo $\\varphi(100) = 40$ regardless of whether $\\gcd(a, 100) = 1$.',
      isTrue: false,
      explanation: 'False! Euler\'s Theorem $a^{\\varphi(m)} \\equiv 1 \\pmod m$ requires $\\gcd(a, m) = 1$. For $a = 2$, $2^{40} \\equiv 76 \\not\\equiv 1 \\pmod{100}$; you must split mod $4$ and mod $25$ via CRT instead.'
    },
    {
      statement: 'For any real sequence $a_1, \\dots, a_n$ and positive integer $k$, the telescoping identity $\\sum_{r=1}^{n} \\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left(\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right)$ follows from splitting $\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left(\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right)$.',
      isTrue: true,
      explanation: 'True! Pairing consecutive factors $\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)} = \\frac{2}{r(r+1)(r+2)}$ telescopes cleanly without messy 3-term partial fractions.'
    }
  ],

  // =========================================================================
  // NUS MATHEMATICS & STATISTICS — 12 MODULES
  // =========================================================================
  'nus-ma1100': [
    {
      statement: 'If $f: A \\to B$ and $g: B \\to C$ are functions such that $g \\circ f$ is injective, then $g$ must be injective.',
      isTrue: false,
      explanation: 'False! $g \\circ f$ injective forces $f$ (the inner function) to be injective, NOT $g$. $g$ can fail to be injective on elements of $B \\setminus f(A)$.'
    },
    {
      statement: 'The set of all rational numbers $\\mathbb{Q}$ is countable, whereas the power set $\\mathcal{P}(\\mathbb{N})$ is uncountable.',
      isTrue: true,
      explanation: 'True! $\\mathbb{Q}$ injects into $\\mathbb{Z} \\times \\mathbb{N}$ (hence countable), while Cantor\'s Theorem guarantees $|\\mathcal{P}(S)| > |S|$ for every set $S$, making $\\mathcal{P}(\\mathbb{N})$ uncountable.'
    }
  ],
  'nus-ma2001': [
    {
      statement: 'If $A$ and $B$ are $n \\times n$ matrices with $AB = 0$, then either $A = 0$ or $B = 0$.',
      isTrue: false,
      explanation: 'False! Matrix rings have zero divisors: e.g. $\\begin{pmatrix}1 & 0\\\\0 & 0\\end{pmatrix}\\begin{pmatrix}0 & 0\\\\0 & 1\\end{pmatrix} = 0$. It only implies $\\text{Col}(B) \\subseteq \\text{Null}(A)$.'
    },
    {
      statement: 'An $n \\times n$ matrix $A$ is invertible if and only if $0$ is NOT an eigenvalue of $A$.',
      isTrue: true,
      explanation: 'True! $0$ is an eigenvalue iff $A\\mathbf{v} = \\mathbf{0}$ has a non-trivial solution iff $\\det(A) = 0$ iff $A$ is singular.'
    }
  ],
  'nus-ma2002': [
    {
      statement: 'If a function $f$ is continuous on $[a, b]$, then $f$ must be differentiable at every point of $(a, b)$.',
      isTrue: false,
      explanation: 'False! Differentiability implies continuity, not the converse. $f(x) = |x|$ is continuous everywhere on $[-1, 1]$ but not differentiable at $x = 0$ (and Weierstrass functions are continuous everywhere yet differentiable nowhere).'
    },
    {
      statement: 'By the Fundamental Theorem of Calculus, if $f$ is continuous on $[a, b]$ and $F(x) = \\int_a^x f(t)\\,dt$, then $F$ is differentiable on $(a, b)$ and $F\'(x) = f(x)$.',
      isTrue: true,
      explanation: 'True! Continuity of $f$ guarantees $F\'(x) = f(x)$ at every interior point, linking Riemann integration directly to antiderivatives.'
    }
  ],
  'nus-ma2101': [
    {
      statement: 'Two $n \\times n$ matrices with the exact same characteristic polynomial must be similar.',
      isTrue: false,
      explanation: 'False! $I_2 = \\begin{pmatrix}1 & 0\\\\0 & 1\\end{pmatrix}$ and $J = \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix}$ both have characteristic polynomial $(t - 1)^2$, yet $I_2$ is only similar to itself. Similarity requires the same Jordan canonical form.'
    },
    {
      statement: 'By the Real Spectral Theorem, every real symmetric matrix $A = A^T$ is orthogonally diagonalisable ($A = QDQ^T$ with $Q^TQ = I$) and has exclusively real eigenvalues.',
      isTrue: true,
      explanation: 'True! Eigenvectors of a real symmetric matrix corresponding to distinct eigenvalues are automatically orthogonal, and an orthonormal eigenbasis of $\\mathbb{R}^n$ always exists.'
    }
  ],
  'nus-ma2104': [
    {
      statement: 'If a vector field $\\mathbf{F}$ on a domain $D \\subseteq \\mathbb{R}^2$ satisfies $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ everywhere in $D$, then $\\mathbf{F}$ must be conservative on $D$.',
      isTrue: false,
      explanation: 'False! $D$ must be SIMPLY CONNECTED. The vortex field $\\mathbf{F} = \\left(\\frac{-y}{x^2+y^2}, \\frac{x}{x^2+y^2}\\right)$ on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ has zero curl everywhere yet its line integral around the unit circle is $2\\pi \\neq 0$.'
    },
    {
      statement: 'If $f: \\mathbb{R}^n \\to \\mathbb{R}$ is differentiable at $\\mathbf{a}$, then the directional derivative $D_{\\mathbf{u}}f(\\mathbf{a}) = \\nabla f(\\mathbf{a}) \\cdot \\mathbf{u}$ is maximised when the unit vector $\\mathbf{u}$ points in the direction of $\\nabla f(\\mathbf{a})$.',
      isTrue: true,
      explanation: 'True! By Cauchy–Schwarz, $\\nabla f(\\mathbf{a})\\cdot \\mathbf{u} = \\|\\nabla f(\\mathbf{a})\\|\\cos\\theta \\le \\|\\nabla f(\\mathbf{a})\\|$, with equality when $\\theta = 0$.'
    }
  ],
  'nus-ma2108': [
    {
      statement: 'Every bounded sequence of real numbers is convergent.',
      isTrue: false,
      explanation: 'False! $(-1)^n$ is bounded in $[-1, 1]$ yet diverges. The Bolzano–Weierstrass Theorem guarantees that every bounded real sequence has a convergent SUBSEQUENCE.'
    },
    {
      statement: 'A continuous function $f: K \\to \\mathbb{R}$ on a closed and bounded interval $K = [a, b]$ is automatically uniformly continuous and attains both its global maximum and minimum on $K$.',
      isTrue: true,
      explanation: 'True! Compactness of $[a, b]$ implies both the Extreme Value Theorem and the Heine–Cantor Theorem (continuity $\\implies$ uniform continuity).'
    }
  ],
  'nus-ma2116': [
    {
      statement: 'If two random variables $X$ and $Y$ satisfy $\\text{Cov}(X, Y) = 0$, then $X$ and $Y$ must be independent.',
      isTrue: false,
      explanation: 'False! Zero covariance only means no linear correlation. Let $X \\sim N(0, 1)$ and $Y = X^2$: then $\\text{Cov}(X, Y) = E[X^3] - E[X]E[X^2] = 0$, yet $Y$ is completely determined by $X$.'
    },
    {
      statement: 'By the Law of Total Variance, $\\text{Var}(Y) = E[\\text{Var}(Y \\mid X)] + \\text{Var}(E[Y \\mid X])$ whenever $\\text{Var}(Y) < \\infty$.',
      isTrue: true,
      explanation: 'True! Total variability decomposes orthogonally into average within-group variance plus between-group variance of conditional means.'
    }
  ],
  'nus-st2132': [
    {
      statement: 'Every Maximum Likelihood Estimator (MLE) is automatically unbiased for all finite sample sizes $n$.',
      isTrue: false,
      explanation: 'False! For $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} N(\\mu, \\sigma^2)$, the MLE of $\\sigma^2$ is $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$, which is biased with $E[\\hat{\\sigma}^2_{\\text{MLE}}] = \\frac{n-1}{n}\\sigma^2$. MLEs are only asymptotically unbiased.'
    },
    {
      statement: 'By the Rao–Blackwell Theorem, conditioning any unbiased estimator $T$ on a sufficient statistic $S$ produces an estimator $E[T \\mid S]$ that is still unbiased and has variance no larger than $\\text{Var}(T)$.',
      isTrue: true,
      explanation: 'True! By the Tower Property $E[E[T \\mid S]] = E[T]$, and by the Law of Total Variance $\\text{Var}(E[T \\mid S]) = \\text{Var}(T) - E[\\text{Var}(T \\mid S)] \\le \\text{Var}(T)$.'
    }
  ],
  'nus-ma3209': [
    {
      statement: 'In an arbitrary metric space $(X, d)$, every closed and bounded subset is compact.',
      isTrue: false,
      explanation: 'False! Heine–Borel holds in $\\mathbb{R}^n$, not in general metric spaces. In an infinite set with the discrete metric (or the closed unit ball of $\\ell^2$), the whole space is closed and bounded yet not compact.'
    },
    {
      statement: 'A subset $K$ of a metric space is compact if and only if it is complete and totally bounded (equivalently, sequentially compact).',
      isTrue: true,
      explanation: 'True! In metric spaces, open-cover compactness, sequential compactness, and "complete + totally bounded" are all equivalent.'
    }
  ],
  'nus-ma3238': [
    {
      statement: 'Every irreducible finite-state discrete-time Markov chain has a unique stationary distribution $\\pi$, AND the $n$-step transition probabilities $P^n(i, j)$ always converge to $\\pi_j$ as $n \\to \\infty$.',
      isTrue: false,
      explanation: 'False! Irreducibility on a finite state space guarantees a unique stationary distribution $\\pi$, but convergence $P^n(i, j) \\to \\pi_j$ ALSO requires APERIODICITY. A 2-state deterministic cycle $0 \\leftrightarrow 1$ oscillates forever and never converges.'
    },
    {
      statement: 'If a Markov chain satisfies detailed balance $\\pi_i P_{ij} = \\pi_j P_{ji}$ for all states $i, j$ (with $\\sum_i \\pi_i = 1$), then $\\pi$ is automatically a stationary distribution of the chain.',
      isTrue: true,
      explanation: 'True! Summing over $i$ gives $\\sum_i \\pi_i P_{ij} = \\pi_j \\sum_i P_{ji} = \\pi_j$, proving $\\pi P = \\pi$.'
    }
  ],
  'nus-st3131': [
    {
      statement: 'Adding an extra explanatory variable to an OLS multiple linear regression model can cause the unadjusted $R^2$ to decrease if the new variable is pure noise.',
      isTrue: false,
      explanation: 'False! Unadjusted $R^2 = 1 - \\text{SSE}/\\text{SST}$ can NEVER decrease when adding predictors (since OLS can always set the new coefficient to $0$). That is precisely why Adjusted $R^2$ or AIC/BIC is used for model selection.'
    },
    {
      statement: 'By the Gauss–Markov Theorem, under zero-mean, homoscedastic, uncorrelated errors (without needing normality), the OLS estimator $\\hat{\\beta} = (X^TX)^{-1}X^Ty$ is BLUE (Best Linear Unbiased Estimator).',
      isTrue: true,
      explanation: 'True! Normality of errors is needed for exact finite-sample $t$- and $F$-tests, NOT for Gauss–Markov minimum-variance optimality among linear unbiased estimators.'
    }
  ],
  'nus-ma3270': [
    {
      statement: 'If a differentiable function $f: \\mathbb{R}^d \\to \\mathbb{R}$ is convex, then every local minimum of $f$ is a global minimum, and the global minimum is always unique.',
      isTrue: false,
      explanation: 'False! Every local minimum IS a global minimum, but uniqueness requires STRICT convexity. A flat-bottomed convex function (e.g. $f(x) = \\max(0, |x| - 1)$) has infinitely many global minimisers.'
    },
    {
      statement: 'For any matrix $A \\in \\mathbb{R}^{m \\times n}$ with Singular Value Decomposition $A = U\\Sigma V^T$, the best rank-$k$ approximation in Frobenius or spectral norm is obtained by keeping only the top $k$ singular values and singular vectors (Eckart–Young–Mirsky Theorem).',
      isTrue: true,
      explanation: 'True! Truncating the SVD to the largest $k$ singular values $\\sigma_1 \\ge \\dots \\ge \\sigma_k$ minimises $\\|A - B\\|_F$ and $\\|A - B\\|_2$ over all rank-$\\le k$ matrices $B$.'
    }
  ],

  // =========================================================================
  // NUS QUANTITATIVE FINANCE — 7 MODULES
  // =========================================================================
  'nus-qf1100': [
    {
      statement: 'In a frictionless market, the no-arbitrage forward price $F_0 = S_0 e^{rT}$ of a non-dividend-paying stock depends on the investor\'s expected return $\\mu$ on the stock.',
      isTrue: false,
      explanation: 'False! Forward pricing relies purely on cash-and-carry replication using the risk-free rate $r$; the stock\'s drift $\\mu$ cancels completely and does not enter $F_0 = S_0 e^{rT}$.'
    },
    {
      statement: 'For a European call and put on the same non-dividend-paying stock with identical strike $K$ and maturity $T$, put–call parity $C - P = S_0 - Ke^{-rT}$ holds completely independently of any volatility model.',
      isTrue: true,
      explanation: 'True! Put–call parity is a model-free static replication identity: both portfolios have identical payoff $S_T - K$ at maturity $T$.'
    }
  ],
  'nus-qf2104': [
    {
      statement: 'In Markowitz mean–variance portfolio theory, combining two risky assets with correlation $\\rho = +1$ still yields a strict reduction in portfolio variance below the weighted average of their individual variances.',
      isTrue: false,
      explanation: 'False! When $\\rho = +1$, $\\sigma_p = w_1\\sigma_1 + w_2\\sigma_2$ is strictly linear—there is zero diversification benefit. Risk reduction occurs only when $\\rho < 1$.'
    },
    {
      statement: 'Under CAPM, an asset\'s expected excess return depends only on its systematic risk $\\beta_i = \\frac{\\text{Cov}(R_i, R_m)}{\\text{Var}(R_m)}$ because idiosyncratic risk can be diversified away at zero cost.',
      isTrue: true,
      explanation: 'True! In equilibrium, the market compensates only non-diversifiable covariance with the market portfolio: $E[R_i] - r_f = \\beta_i(E[R_m] - r_f)$.'
    }
  ],
  'nus-qf3101': [
    {
      statement: 'Value-at-Risk ($\\text{VaR}_\\alpha$) is a coherent risk measure because it always satisfies subadditivity: $\\text{VaR}(X + Y) \\le \\text{VaR}(X) + \\text{VaR}(Y)$.',
      isTrue: false,
      explanation: 'False! VaR famously VIOLATES subadditivity for skewed/heavy-tailed portfolios (merging two portfolios can increase VaR). Expected Shortfall (CVaR) is coherent and subadditive.'
    },
    {
      statement: 'A long European call or put position always has positive Gamma ($\\Gamma > 0$), meaning its Delta increases as the underlying price rises and its convexity benefits from large moves in either direction.',
      isTrue: true,
      explanation: 'True! By put–call parity, $C - P = S - Ke^{-rT}$ is linear in $S$, so $\\Gamma_C = \\Gamma_P = \\frac{N\'(d_1)}{S\\sigma\\sqrt{T}} > 0$.'
    }
  ],
  'nus-qf3103': [
    {
      statement: 'For a standard Brownian motion $W_t$, the ordinary chain rule gives $d(W_t^2) = 2W_t\\,dW_t$.',
      isTrue: false,
      explanation: 'False! Because Brownian motion has non-zero quadratic variation $(dW_t)^2 = dt$, Itô\'s Lemma adds a second-order drift term: $d(W_t^2) = 2W_t\\,dW_t + dt$.'
    },
    {
      statement: 'By Girsanov\'s Theorem, changing from the physical measure $\\mathbb{P}$ to the risk-neutral measure $\\mathbb{Q}$ shifts the drift of an Itô process while leaving its diffusion (volatility) coefficient completely unchanged.',
      isTrue: true,
      explanation: 'True! Equivalent measure changes alter drift via the market price of risk $\\theta$, whereas volatility $\\sigma$ is a pathwise quadratic-variation property invariant under equivalent measures.'
    }
  ],
  'nus-qf4103': [
    {
      statement: 'Under the Black–Scholes framework, the price of a European call option increases when the stock\'s real-world expected return $\\mu$ increases (holding $S_0, K, r, \\sigma, T$ fixed).',
      isTrue: false,
      explanation: 'False! Continuous delta-hedging eliminates exposure to the real-world drift $\\mu$. Under $\\mathbb{Q}$, the stock grows at $r$, so $\\mu$ never appears in the Black–Scholes PDE or formula.'
    },
    {
      statement: 'It is never optimal to exercise an American call option early on a non-dividend-paying stock (when $r \\ge 0$), so its price equals that of the corresponding European call.',
      isTrue: true,
      explanation: 'True! By Jensen\'s inequality and no-arbitrage, $C_{\\text{Eur}} \\ge S_0 - Ke^{-rT} \\ge S_0 - K$, so the option is always worth more alive than exercised immediately.'
    }
  ],
  'nus-qf4205': [
    {
      statement: 'An $\\text{AR}(1)$ process $X_t = \\phi X_{t-1} + \\varepsilon_t$ with $\\phi = 1$ (a random walk) is weakly stationary because $E[X_t]$ is constant over time.',
      isTrue: false,
      explanation: 'False! Although $E[X_t] = X_0$ is constant, $\\text{Var}(X_t) = t\\sigma^2$ grows linearly with $t$, violating constant variance. Weak stationarity of $\\text{AR}(1)$ requires $|\\phi| < 1$.'
    },
    {
      statement: 'In a $\\text{GARCH}(1, 1)$ model $\\sigma_t^2 = \\omega + \\alpha \\varepsilon_{t-1}^2 + \\beta \\sigma_{t-1}^2$ ($\\omega > 0, \\alpha, \\beta \\ge 0$), covariance stationarity requires $\\alpha + \\beta < 1$, yielding unconditional variance $\\frac{\\omega}{1 - \\alpha - \\beta}$.',
      isTrue: true,
      explanation: 'True! Taking expectations of both sides gives $E[\\sigma_t^2] = \\omega + (\\alpha + \\beta)E[\\sigma_t^2]$, which has a finite positive solution iff $\\alpha + \\beta < 1$.'
    }
  ],
  'nus-qf4211': [
    {
      statement: 'In a constant-product Automated Market Maker ($x \\cdot y = k$), a liquidity provider\'s portfolio value always strictly outperforms simply holding the initial 50/50 token basket when the relative price changes (ignoring swap fees).',
      isTrue: false,
      explanation: 'False! Rebalancing along $xy = k$ systematically sells the appreciating asset and buys the depreciating one, causing Impermanent (Divergence) Loss relative to HODL whenever the price moves in either direction (ignoring fees).'
    },
    {
      statement: 'In Nakamoto Proof-of-Work consensus, block arrival times follow an approximately memoryless exponential distribution (Poisson process), so a miner\'s probability of finding the next block depends on their share of total hash rate, not on how long they have already been hashing.',
      isTrue: true,
      explanation: 'True! Each hash attempt is an independent Bernoulli trial with tiny success probability, so waiting time is memoryless and progress-free.'
    }
  ],

  // =========================================================================
  // NUS COMPUTING & NUMERICAL — 6 MODULES
  // =========================================================================
  'nus-ma2213': [
    {
      statement: 'Increasing the degree $n$ of a single global interpolating polynomial through $n + 1$ equally spaced nodes always makes the approximation error converge to zero on $[a, b]$.',
      isTrue: false,
      explanation: 'False! Runge\'s phenomenon shows that high-degree equispaced polynomial interpolation of smooth functions like $\\frac{1}{1+25x^2}$ can oscillate wildly near the endpoints. Use Chebyshev nodes or cubic splines instead.'
    },
    {
      statement: 'In IEEE 754 floating-point arithmetic, subtracting two nearly equal numbers causes catastrophic cancellation, which can destroy almost all significant digits in a single operation.',
      isTrue: true,
      explanation: 'True! Leading significant bits cancel out, promoting low-order rounding noise into the most significant digits—for example computing $\\sqrt{x+1} - \\sqrt{x}$ directly for large $x$ instead of $\\frac{1}{\\sqrt{x+1}+\\sqrt{x}}$.'
    }
  ],
  'nus-dsa2102': [
    {
      statement: 'To solve a well-conditioned linear system $A\\mathbf{x} = \\mathbf{b}$ numerically, the fastest and most accurate method is to compute $A^{-1}$ explicitly and then multiply $A^{-1}\\mathbf{b}$.',
      isTrue: false,
      explanation: 'False! Explicit matrix inversion costs roughly $3\\times$ as many flops as LU factorisation with partial pivoting and introduces worse rounding error. Always solve via factorisation (LU / Cholesky / QR).'
    },
    {
      statement: 'For a linear system $A\\mathbf{x} = \\mathbf{b}$, the condition number $\\kappa(A) = \\|A\\|\\|A^{-1}\\|$ bounds the amplification of relative input perturbations into relative solution error.',
      isTrue: true,
      explanation: 'True! $\\frac{\\|\\delta \\mathbf{x}\\|}{\\|\\mathbf{x}\\|} \\le \\kappa(A)\\frac{\\|\\delta \\mathbf{b}\\|}{\\|\\mathbf{b}\\|}$; if $\\kappa(A) \\approx 10^k$, you can lose up to $k$ digits of precision.'
    }
  ],
  'nus-cs2040': [
    {
      statement: 'Dijkstra\'s shortest-path algorithm with a binary min-heap always finds the correct shortest paths in any directed graph, even if some edge weights are negative (as long as there are no negative cycles).',
      isTrue: false,
      explanation: 'False! Dijkstra\'s greedy invariant assumes that once a vertex is popped with minimum distance, no longer path can later become shorter—which breaks with negative edge weights. Use Bellman–Ford when negative edges exist.'
    },
    {
      statement: 'Any comparison-based sorting algorithm requires $\\Omega(n \\log n)$ comparisons in the worst case.',
      isTrue: true,
      explanation: 'True! A binary decision tree distinguishing all $n!$ permutations must have height at least $\\log_2(n!) = \\Theta(n \\log n)$ by Stirling\'s approximation.'
    }
  ],
  'nus-qf2103': [
    {
      statement: 'In standard Monte Carlo pricing with $N$ independent paths, doubling the number of paths $N$ cuts the standard error of the price estimate in half.',
      isTrue: false,
      explanation: 'False! Monte Carlo standard error scales as $O(N^{-1/2})$. To halve the standard error, you must QUADRUPLE the number of simulated paths $N$.'
    },
    {
      statement: 'Using antithetic variates ($Z$ and $-Z$) reduces Monte Carlo variance whenever the payoff is a monotonic function of the driving Gaussian shock $Z$.',
      isTrue: true,
      explanation: 'True! Monotonicity ensures $\\text{Cov}(f(Z), f(-Z)) < 0$, so $\\text{Var}\\left(\\frac{f(Z)+f(-Z)}{2}\\right) = \\frac{1}{2}(\\text{Var}(f(Z)) + \\text{Cov}(f(Z), f(-Z))) < \\frac{1}{2}\\text{Var}(f(Z))$.'
    }
  ],
  'nus-qf4102': [
    {
      statement: 'The explicit finite-difference scheme for the Black–Scholes PDE is unconditionally stable for any choice of time step $\\Delta t$ and space step $\\Delta S$.',
      isTrue: false,
      explanation: 'False! The explicit scheme is only CONDITIONALLY stable (requiring $\\Delta t = O((\\Delta x)^2)$); violating the CFL stability bound causes oscillations to blow up exponentially. Implicit and Crank–Nicolson schemes are unconditionally stable.'
    },
    {
      statement: 'Quasi-Monte Carlo (Sobol / Halton low-discrepancy sequences) achieves a convergence rate approaching $O((\\log N)^d / N)$ for smooth integrands in moderate dimension $d$, beating standard $O(N^{-1/2})$ Monte Carlo.',
      isTrue: true,
      explanation: 'True! By the Koksma–Hlawka inequality, low-discrepancy sequences fill the hypercube far more uniformly than pseudorandom draws, accelerating convergence dramatically in low-to-moderate dimensions.'
    }
  ],
  'nus-qf4212': [
    {
      statement: 'When backtesting a financial machine-learning strategy on time-series returns, standard random $k$-fold cross-validation is valid as long as the folds are equal in size.',
      isTrue: false,
      explanation: 'False! Random $k$-fold shuffling leaks future observations into training folds and causes severe look-ahead bias due to autocorrelation and overlapping labels. Use walk-forward or purged/embargoed CV.'
    },
    {
      statement: 'For a highly imbalanced fraud-detection dataset ($0.1\\%$ fraud rate), a model achieving $99.9\\%$ accuracy can still be completely useless; Precision–Recall AUC (PR-AUC) is far more informative than raw accuracy.',
      isTrue: true,
      explanation: 'True! A trivial classifier predicting "not fraud" for every transaction scores $99.9\\%$ accuracy with $0\\%$ recall on fraud, whereas PR-AUC directly evaluates performance on the rare positive class.'
    }
  ]
};
