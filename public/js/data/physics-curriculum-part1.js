export const PHYSICS_MODULES_PART1 = [
  // =========================================================================
  // SECTION I: FOUNDATIONS OF PHYSICS
  // =========================================================================
  {
    id: 'phys-9478-01',
    code: '9478-1',
    section: 'I',
    sectionTitle: 'Foundations of Physics',
    title: 'Quantities and Measurement',
    summary: 'Establishes the SI base unit system, prefixes, dimensional homogeneity, error and uncertainty analysis, and vector resolution that underpin all physical measurements.',
    intuition: 'Physics is a language for describing nature with numbers. Before we can compare experiments across the world, everyone needs the same ruler (SI base units), a honest way to say "give or take a little" (uncertainties), and a clean way to handle quantities that point in a direction (vectors). Once you treat units as algebra and vectors as right-angled triangles, half of exam calculations fall into place automatically.',
    definitions: [
      {
        term: 'Base quantity',
        def: 'A physical quantity chosen by convention to be dimensionally independent of other base quantities, from which all other physical quantities are derived (in H2 Physics: mass, length, time, electric current, thermodynamic temperature, and amount of substance).'
      },
      {
        term: 'Random error',
        def: 'An error that causes readings to scatter unpredictably about the true value, with equal probability of being too high or too low; it can be reduced by taking repeated readings and averaging.'
      },
      {
        term: 'Systematic error',
        def: 'A consistent, repeatable offset in readings in the same direction (always too high or always too low), such as a zero error; it cannot be reduced by averaging and must be eliminated by recalibration or subtraction.'
      },
      {
        term: 'Precision',
        def: 'The closeness of repeated measurements to one another (how small the spread or random error is).'
      },
      {
        term: 'Accuracy',
        def: 'The closeness of a measured value (or mean of measurements) to the true value (how small the systematic error is).'
      }
    ],
    concepts: [
      {
        heading: 'SI Base Units, Prefixes & Dimensional Homogeneity',
        body: `All physical quantities in H2 Physics (9478) are built from six **SI base units**: kilogram ($\\text{kg}$), metre ($\\text{m}$), second ($\\text{s}$), ampere ($\\text{A}$), kelvin ($\\text{K}$), and mole ($\\text{mol}$).

Common **SI prefixes** you must recall instantly:
- pico ($\\text{p}, 10^{-12}$), nano ($\\text{n}, 10^{-9}$), micro ($\\mu, 10^{-6}$), milli ($\\text{m}, 10^{-3}$), centi ($\\text{c}, 10^{-2}$), deci ($\\text{d}, 10^{-1}$)
- kilo ($\\text{k}, 10^{3}$), mega ($\\text{M}, 10^{6}$), giga ($\\text{G}, 10^{9}$), tera ($\\text{T}, 10^{12}$)

**Derived units** are products/quotients of base units (e.g. $1\\text{ N} = 1\\text{ kg m s}^{-2}$, $1\\text{ J} = 1\\text{ kg m}^2\\text{ s}^{-2}$, $1\\text{ V} = 1\\text{ kg m}^2\\text{ s}^{-3}\\text{ A}^{-1}$).

An equation is **homogeneous** (dimensionally consistent) if every added or equated term has the exact same SI base units.
> **Exam Tip:** Homogeneity is necessary for an equation to be physically valid, but *not sufficient* — it cannot detect missing dimensionless constants (like $\\frac{1}{2}$ or $2\\pi$) or wrong signs.`
      },
      {
        heading: 'Order-of-Magnitude Estimates',
        body: `Physicists routinely check whether an answer is sensible by making reasonable estimates to 1 significant figure (or nearest power of 10):
- Mass of an adult $\\approx 70\\text{ kg}$; mass of an apple $\\approx 0.1\\text{ kg}$; mass of a car $\\approx 10^3\\text{ kg}$.
- Height of a room $\\approx 3\\text{ m}$; diameter of a hair $\\approx 10^{-4}\\text{ m}$; diameter of an atom $\\approx 10^{-10}\\text{ m}$.
- Walking speed $\\approx 1.5\\text{ m s}^{-1}$; highway car speed $\\approx 25\\text{ m s}^{-1}$; atmospheric pressure $\\approx 10^5\\text{ Pa}$.
- Density of water $= 1000\\text{ kg m}^{-3}$; density of air $\\approx 1.2\\text{ kg m}^{-3}$.`
      },
      {
        heading: 'Errors, Precision, Accuracy & Uncertainty Propagation',
        body: `A measurement is written as $x \\pm \\Delta x$, where $\\Delta x$ is the **absolute uncertainty** (stated to **1 s.f.**), and $x$ is rounded to the **same decimal place** as $\\Delta x$.
- **Fractional uncertainty:** $\\frac{\\Delta x}{x}$
- **Percentage uncertainty:** $\\frac{\\Delta x}{x} \\times 100\\%$

**Rules for propagating uncertainties:**
1. **Addition / Subtraction** ($y = a \\pm b$): add absolute uncertainties:
$$\\Delta y = \\Delta a + \\Delta b$$
2. **Multiplication / Division / Powers** ($y = k \\frac{a^m b^n}{c^p}$): add fractional uncertainties weighted by the magnitude of each power:
$$\\frac{\\Delta y}{y} = |m|\\frac{\\Delta a}{a} + |n|\\frac{\\Delta b}{b} + |p|\\frac{\\Delta c}{c}$$
3. **General functions (e.g. $\\sin\\theta, \\ln x$):** use **numerical substitution** (find $y_{\\max}$ and $y_{\\min}$ using extreme values, then $\\Delta y = \\frac{y_{\\max} - y_{\\min}}{2}$).
> **Exam Tip:** Never leave an absolute uncertainty to 2 s.f. (e.g. write $12.4 \\pm 0.3$, not $12.42 \\pm 0.28$). Always check whether a question asks for absolute, fractional, or percentage uncertainty.`
      },
      {
        heading: 'Scalars, Vectors & Perpendicular Components',
        body: `A **scalar** has magnitude only (e.g. mass, distance, speed, time, energy, temperature, pressure). A **vector** has both magnitude and direction (e.g. displacement, velocity, acceleration, force, momentum, field strength).

- **Vector addition (coplanar):** place vectors head-to-tail (triangle/polygon rule) or add their perpendicular components.
- **Vector subtraction:** $\\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})$, where $-\\vec{B}$ has the same magnitude as $\\vec{B}$ but opposite direction. Crucial for change in velocity $\\Delta \\vec{v} = \\vec{v}_f - \\vec{v}_i$.
- **Resolving into perpendicular components:** for a vector of magnitude $F$ at angle $\\theta$ to the $x$-axis:
$$F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta$$
$$F = \\sqrt{F_x^2 + F_y^2}, \\qquad \\tan\\theta = \\frac{F_y}{F_x}$$`
      }
    ],
    symbols: [
      { sym: '$\\Delta x$', meaning: 'Absolute uncertainty in $x$', unit: 'same as $x$' },
      { sym: '$\\Delta x / x$', meaning: 'Fractional uncertainty', unit: 'dimensionless' },
      { sym: '$\\text{kg, m, s, A, K, mol}$', meaning: 'Six SI base units (H2 9478)', unit: 'base units' },
      { sym: '$F_x, F_y$', meaning: 'Perpendicular components of vector $\\vec{F}$', unit: '$\\text{N}$ (or vector unit)' },
      { sym: '$\\theta$', meaning: 'Angle relative to reference axis', unit: '$^\\circ$ or $\\text{rad}$' }
    ],
    examples: [
      {
        title: 'Checking Base Units & Uncertainty of Density',
        prompt: 'A solid metal cylinder has mass $m = (240 \\pm 2)\\text{ g}$, diameter $d = (2.50 \\pm 0.02)\\text{ cm}$, and length $L = (5.00 \\pm 0.05)\\text{ cm}$. Calculate its density $\\rho$ with its associated uncertainty in $\\text{kg m}^{-3}$.',
        solution: `1. **Formula:** Volume $V = \\frac{\\pi d^2 L}{4}$, so $\\rho = \\frac{4m}{\\pi d^2 L}$.
2. **Convert to SI units:**
   $m = 0.240\\text{ kg}$, $d = 0.0250\\text{ m}$, $L = 0.0500\\text{ m}$.
3. **Central value:**
   $$\\rho = \\frac{4(0.240)}{\\pi (0.0250)^2 (0.0500)} = 9778.5\\text{ kg m}^{-3}$$
4. **Fractional uncertainty:**
   $$\\frac{\\Delta \\rho}{\\rho} = \\frac{\\Delta m}{m} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta L}{L} = \\frac{2}{240} + 2\\left(\\frac{0.02}{2.50}\\right) + \\frac{0.05}{5.00}$$
   $$\\frac{\\Delta \\rho}{\\rho} = 0.00833 + 0.0160 + 0.0100 = 0.03433$$
5. **Absolute uncertainty (to 1 s.f.):**
   $$\\Delta \\rho = 0.03433 \\times 9778.5 = 335.7 \\approx 300\\text{ kg m}^{-3}$$
6. **Final answer (matching decimal place of $\\Delta\\rho$):**
   $$\\rho = (9.8 \\pm 0.3) \\times 10^3\\text{ kg m}^{-3}$$`
      },
      {
        title: 'Vector Subtraction for Change in Velocity',
        prompt: 'A ball moving horizontally at $8.0\\text{ m s}^{-1}$ due East rebounds off a smooth wall at $6.0\\text{ m s}^{-1}$ due North. Find the magnitude and direction of the change in velocity $\\Delta\\vec{v}$.',
        solution: `1. **Definition:** $\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i = \\vec{v}_f + (-\\vec{v}_i)$.
2. **Components** (taking East as $+x$ and North as $+y$):
   - $\\vec{v}_i = (+8.0, 0)\\text{ m s}^{-1}$, so $-\\vec{v}_i = (-8.0, 0)\\text{ m s}^{-1}$ (West).
   - $\\vec{v}_f = (0, +6.0)\\text{ m s}^{-1}$ (North).
   - $\\Delta\\vec{v} = (-8.0, +6.0)\\text{ m s}^{-1}$.
3. **Magnitude:**
   $$|\\Delta\\vec{v}| = \\sqrt{(-8.0)^2 + 6.0^2} = 10.0\\text{ m s}^{-1}$$
4. **Direction:**
   $$\\tan\\theta = \\frac{6.0}{8.0} = 0.75 \\implies \\theta = 36.9^\\circ$$
   Thus $\\Delta\\vec{v} = 10\\text{ m s}^{-1}$ at $37^\\circ$ North of West.`
      }
    ],
    tryIt: {
      prompt: 'The drag force on a sphere moving through a fluid is given by $F = 6\\pi \\eta r v$, where $r$ is radius and $v$ is speed. Express the SI base units of viscosity $\\eta$. [2m]',
      marks: 2,
      solution: `Rearrange: $\\eta = \\frac{F}{6\\pi r v}$. Since $6\\pi$ is dimensionless:
$$[\\eta] = \\frac{[F]}{[r][v]} = \\frac{\\text{kg m s}^{-2}}{\\text{m} \\cdot \\text{m s}^{-1}} = \\text{kg m}^{-1}\\text{ s}^{-1}$$
(1m for $[F] = \\text{kg m s}^{-2}$ and rearrangement; 1m for final answer $\\text{kg m}^{-1}\\text{ s}^{-1}$.)`
    }
  },

  {
    id: 'phys-9478-02',
    code: '9478-2',
    section: 'I',
    sectionTitle: 'Foundations of Physics',
    title: 'Forces and Moments',
    summary: 'Covers the origins of physical forces, Hooke’s law for springs, turning effects of forces and couples, centre of gravity, and the conditions for complete static equilibrium.',
    intuition: 'A force can do two things to an object: push it along a line (translation) or twist it around a pivot (rotation). If an object stays completely still, every push must cancel out (net force = 0) AND every clockwise twist must cancel every anticlockwise twist (net moment = 0). Draw a clean free-body diagram first, and equilibrium problems become simple accounting.',
    definitions: [
      {
        term: 'Moment of a force',
        def: 'The product of the force and the perpendicular distance from the line of action of the force to the pivot: $M = F d_\\perp$.'
      },
      {
        term: 'Torque of a couple',
        def: 'The product of one of the two equal and opposite parallel forces and the perpendicular distance between their lines of action: $\\tau = F d_\\perp$.'
      },
      {
        term: 'Centre of gravity',
        def: 'The single point through which the entire weight of a body appears to act, regardless of the orientation of the body.'
      },
      {
        term: 'Principle of moments',
        def: 'For a body in rotational equilibrium, the sum of clockwise moments about any pivot equals the sum of anticlockwise moments about that same pivot.'
      },
      {
        term: 'Hooke’s law',
        def: 'Within the limit of proportionality, the extension (or compression) of a spring is directly proportional to the applied force: $F = kx$.'
      }
    ],
    concepts: [
      {
        heading: 'Types of Forces in Fields and Contact',
        body: `Forces fall into **non-contact (field) forces** and **contact forces**:
- **Gravitational force** on a mass $m$ in a gravitational field $g$: $W = mg$.
- **Electric force** on a charge $q$ in an electric field $E$: $F_E = qE$.
- **Magnetic force** on a current-carrying conductor (or moving charge) in a magnetic field $B$: $F_B = BIL\\sin\\theta$.
- **Normal contact force ($N$):** acts perpendicular to the surface of contact, preventing interpenetration.
- **Upthrust (buoyant force, $U$):** upward force exerted by a fluid on a submerged/floating object, equal to the weight of fluid displaced ($U = \\rho_{\\text{fluid}} V_{\\text{sub}} g$, Archimedes' principle). It arises from the pressure difference between the bottom and top of the object.
- **Friction:** acts parallel to surfaces in contact, opposing relative motion (or tendency of motion). *(Note: coefficients of friction are not required in 9478.)*
- **Viscous drag / air resistance:** opposes motion through a fluid; increases with speed and cross-sectional area. *(Note: coefficients of viscosity are not required.)*`
      },
      {
        heading: 'Hooke’s Law & Springs in Series / Parallel',
        body: `For an ideal spring obeying Hooke's law within its limit of proportionality:
$$F = kx$$
where $k$ is the **spring constant** (force per unit extension, unit $\\text{N m}^{-1}$) and $x$ is the extension or compression from its natural length.
- **Springs in parallel** (same extension $x$, total force $F = F_1 + F_2$):
$$k_{\\text{eff}} = k_1 + k_2$$
- **Springs in series** (same tension $F$, total extension $x = x_1 + x_2$):
$$\\frac{1}{k_{\\text{eff}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$$`
      },
      {
        heading: 'Moments, Couples & Conditions for Equilibrium',
        body: `A **couple** consists of two equal, opposite, parallel forces whose lines of action do not coincide. A couple produces **pure rotation** (zero resultant force) and its torque $\\tau = F d_\\perp$ is the same about *any* point.

For a rigid body to be in **complete equilibrium**, two conditions must hold simultaneously:
1. **Translational equilibrium:** Resultant force in every direction is zero ($\\sum F_x = 0, \\sum F_y = 0$).
2. **Rotational equilibrium:** Resultant moment about *any* pivot is zero ($\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$).

> **Exam Tip:** Choose your pivot through the point of application of an unknown force (such as a hinge reaction) to eliminate that unknown from the moment equation immediately!`
      },
      {
        heading: 'Free-Body Diagrams & Closed Vector Triangles',
        body: `A **free-body diagram (FBD)** isolates a single body and draws *only* the forces acting **on** that body (never forces the body exerts on other objects).

When exactly **three coplanar forces** act on a body in equilibrium:
1. Their vectors form a **closed vector triangle** when drawn head-to-tail (expressing $\\sum \\vec{F} = 0$).
2. Their **lines of action must be concurrent** (pass through a single common point) — otherwise there would be a non-zero net moment about the intersection of two of the forces!
> **Exam Tip:** For a hinged rod held by a string, finding where the weight line and string tension line intersect immediately tells you the exact line of action of the hinge reaction force.`
      }
    ],
    symbols: [
      { sym: '$F$', meaning: 'Force', unit: '$\\text{N}$' },
      { sym: '$k$', meaning: 'Spring constant', unit: '$\\text{N m}^{-1}$' },
      { sym: '$x$', meaning: 'Extension or compression', unit: '$\\text{m}$' },
      { sym: '$M, \\tau$', meaning: 'Moment of a force / torque of a couple', unit: '$\\text{N m}$' },
      { sym: '$U$', meaning: 'Upthrust (buoyant force)', unit: '$\\text{N}$' },
      { sym: '$d_\\perp$', meaning: 'Perpendicular distance to line of action', unit: '$\\text{m}$' }
    ],
    examples: [
      {
        title: 'Uniform Hinged Beam in Equilibrium',
        prompt: 'A uniform beam of length $2.0\\text{ m}$ and weight $60\\text{ N}$ is hinged freely at a vertical wall at $A$ and held horizontal by a light cable attached to the free end $B$ at $30^\\circ$ above the beam. Find the tension $T$ in the cable and the magnitude of the hinge reaction $R$ at $A$.',
        solution: `1. **Take moments about the hinge $A$** (eliminates $R$):
   - Clockwise moment of weight (acts at midpoint, $1.0\\text{ m}$ from $A$): $60 \\times 1.0 = 60\\text{ N m}$.
   - Anticlockwise moment of vertical component of tension ($T\\sin 30^\\circ$ at $2.0\\text{ m}$ from $A$): $(T\\sin 30^\\circ)(2.0) = T$.
   - Equating: $T = 60\\text{ N}$.
2. **Resolve forces horizontally and vertically** for hinge reaction components $R_x, R_y$:
   - Horizontal: $R_x = T\\cos 30^\\circ = 60 \\times 0.8660 = 51.96\\text{ N}$ (away from wall).
   - Vertical: $R_y + T\\sin 30^\\circ = 60 \\implies R_y = 60 - 60(0.5) = 30.0\\text{ N}$ (upwards).
3. **Magnitude of $R$:**
   $$R = \\sqrt{R_x^2 + R_y^2} = \\sqrt{51.96^2 + 30.0^2} = 60.0\\text{ N}$$`
      },
      {
        title: 'Submerged Block Suspended by a Spring',
        prompt: 'A metal block of volume $4.0 \\times 10^{-4}\\text{ m}^3$ and weight $15.0\\text{ N}$ is fully submerged in water ($\\rho = 1000\\text{ kg m}^{-3}$) while hanging from a vertical spring of constant $k = 200\\text{ N m}^{-1}$. Find the extension of the spring.',
        solution: `1. **Calculate upthrust $U$:**
   $$U = \\rho V g = 1000 \\times (4.0 \\times 10^{-4}) \\times 9.81 = 3.924\\text{ N}$$
2. **Translational equilibrium (vertical):**
   Upward forces = Downward forces:
   $$T + U = W \\implies T = 15.0 - 3.924 = 11.08\\text{ N}$$
3. **Apply Hooke’s law:**
   $$x = \\frac{T}{k} = \\frac{11.08}{200} = 0.0554\\text{ m} = 5.54\\text{ cm}$$`
      }
    ],
    tryIt: {
      prompt: 'A uniform ladder of weight $W$ leans against a smooth vertical wall and rests on rough horizontal ground. Explain why the reaction force from the ground cannot be purely vertical. [2m]',
      marks: 2,
      solution: `The smooth wall exerts a purely horizontal normal force away from the wall. For translational equilibrium ($\\sum F_x = 0$), the ground must exert an equal and opposite horizontal friction force towards the wall (1m). Therefore the total ground reaction is the vector sum of the vertical normal force and horizontal friction, so it is inclined at an angle to the vertical (1m).`
    }
  },

  {
    id: 'phys-9478-03',
    code: '9478-3',
    section: 'I',
    sectionTitle: 'Foundations of Physics',
    title: 'Motion and Forces',
    summary: 'Links kinematics (graphs and equations of uniformly accelerated motion) to dynamics via linear momentum and Newton’s three laws of motion.',
    intuition: 'Kinematics describes *how* things move; Newton’s laws explain *why*. A common misconception is that a force is needed to keep something moving — in truth, objects happily coast at constant velocity all by themselves. Forces only *change* velocity (or momentum). Think of mass as "stubbornness" (inertia): the more massive an object is, the harder you have to push to change its velocity.',
    definitions: [
      {
        term: 'Displacement',
        def: 'The shortest straight-line distance from a reference point to the position of an object in a specified direction (a vector quantity).'
      },
      {
        term: 'Velocity',
        def: 'The rate of change of displacement with respect to time: $v = \\frac{ds}{dt}$.'
      },
      {
        term: 'Acceleration',
        def: 'The rate of change of velocity with respect to time: $a = \\frac{dv}{dt}$.'
      },
      {
        term: 'Linear momentum',
        def: 'The product of the mass of a body and its velocity: $p = mv$.'
      },
      {
        term: 'Newton’s second law of motion',
        def: 'The rate of change of momentum of a body is directly proportional to the resultant force acting on it and takes place in the direction of the resultant force: $F = \\frac{dp}{dt}$.'
      }
    ],
    concepts: [
      {
        heading: 'Kinematics Graphs ($s$-$t$, $v$-$t$, $a$-$t$)',
        body: `Graphs are the fastest way to read non-uniform motion:
- **Gradient of $s$-$t$ graph** = instantaneous velocity $v$.
- **Gradient of $v$-$t$ graph** = instantaneous acceleration $a$.
- **Area under $v$-$t$ graph** = change in displacement $\\Delta s$ (signed: area below time axis is negative displacement).
- **Area under $a$-$t$ graph** = change in velocity $\\Delta v$.

> **Exam Tip:** Always distinguish **distance** (total path length, scalar, never decreases) from **displacement** (net change in position, vector, can return to zero), and **average speed** ($\\frac{\\text{total distance}}{\\text{total time}}$) from **average velocity** ($\\frac{\\Delta s}{\\Delta t}$).`
      },
      {
        heading: 'Derivation & Use of SUVAT Equations',
        body: `Valid **only for constant (uniform) acceleration** in a straight line. From a linear $v$-$t$ graph starting at velocity $u$ and reaching $v$ in time $t$:
1. Gradient $= a = \\frac{v - u}{t} \\implies \\mathbf{v = u + at}$
2. Area of trapezium $= s = \\frac{1}{2}(u + v)t$
3. Substituting $v = u + at$ into (2):
$$\\mathbf{s = ut + \\frac{1}{2}at^2}$$
4. Eliminating $t = \\frac{v - u}{a}$ in (2):
$$s = \\frac{(u + v)(v - u)}{2a} \\implies \\mathbf{v^2 = u^2 + 2as}$$
> **Exam Tip:** Declare a positive direction (e.g. "taking upwards as positive") at the start of every kinematics calculation and assign signs to $u, v, a, s$ consistently.`
      },
      {
        heading: 'Newton’s Three Laws of Motion & Inertia',
        body: `- **Newton’s 1st Law (Law of Inertia):** A body continues in its state of rest or uniform motion in a straight line unless acted upon by a resultant external force. **Mass** is a measure of a body's **inertia** (resistance to change in velocity).
- **Newton’s 2nd Law:**
$$F_{\\text{net}} = \\frac{dp}{dt} = \\frac{d(mv)}{dt} = m\\frac{dv}{dt} + v\\frac{dm}{dt}$$
  - For **constant mass** ($\\frac{dm}{dt} = 0$): $F_{\\text{net}} = ma$.
  - For **varying mass / continuous flow** (e.g. water jet hitting a wall, sand falling onto a conveyor belt): $F = v\\frac{dm}{dt}$ (or $\\Delta v \\frac{dm}{dt}$).
- **Newton’s 3rd Law:** If body A exerts a force on body B, then body B exerts an equal and opposite force on body A.
  - Action–reaction pairs always: (1) have equal magnitude, (2) act in opposite directions, (3) are of the **same type** of force, and (4) act on **different bodies** (so they never cancel each other in a single-body FBD!).`
      }
    ],
    symbols: [
      { sym: '$s$', meaning: 'Displacement', unit: '$\\text{m}$' },
      { sym: '$u, v$', meaning: 'Initial and final velocity', unit: '$\\text{m s}^{-1}$' },
      { sym: '$a$', meaning: 'Acceleration', unit: '$\\text{m s}^{-2}$' },
      { sym: '$p$', meaning: 'Linear momentum', unit: '$\\text{kg m s}^{-1}$ or $\\text{N s}$' },
      { sym: '$F_{\\text{net}}$', meaning: 'Resultant force', unit: '$\\text{N}$' }
    ],
    examples: [
      {
        title: 'Connected Blocks on a Smooth Horizontal Surface',
        prompt: 'Block A ($3.0\\text{ kg}$) and Block B ($2.0\\text{ kg}$) are connected by a light inextensible string on a smooth horizontal table. A horizontal force of $20\\text{ N}$ pulls Block A to the right. Find the acceleration of the system and the tension $T$ in the string.',
        solution: `1. **Treat A + B as one system** (total mass $M = 3.0 + 2.0 = 5.0\\text{ kg}$):
   $$F_{\\text{net}} = Ma \\implies 20 = 5.0 a \\implies a = 4.0\\text{ m s}^{-2}$$
2. **Isolate Block B** (only horizontal force on B is tension $T$):
   $$T = m_B a = 2.0 \\times 4.0 = 8.0\\text{ N}$$
3. **Check with Block A:** $20 - T = m_A a \\implies 20 - 8.0 = 12.0 = 3.0 \\times 4.0$ (consistent!).`
      },
      {
        title: 'Force Exerted by a Horizontal Water Jet',
        prompt: 'A horizontal jet of water of cross-sectional area $2.0 \\times 10^{-4}\\text{ m}^2$ strikes a vertical wall normally at $15\\text{ m s}^{-1}$ and runs straight down the wall without rebounding. Taking water density $\\rho = 1000\\text{ kg m}^{-3}$, find the force exerted by the water on the wall.',
        solution: `1. **Mass flow rate hitting the wall:**
   $$\\frac{dm}{dt} = \\rho A v = 1000 \\times (2.0 \\times 10^{-4}) \\times 15 = 3.0\\text{ kg s}^{-1}$$
2. **Force exerted by wall on water** (horizontal velocity drops from $+15\\text{ m s}^{-1}$ to $0$):
   $$F = \\frac{dp}{dt} = \\frac{dm}{dt}(v_f - v_i) = 3.0(0 - 15) = -45\\text{ N}$$
3. **By Newton’s 3rd law**, the force exerted by the water on the wall is $45\\text{ N}$ in the direction of the jet.`
      }
    ],
    tryIt: {
      prompt: 'A book rests on a horizontal table. A student says: "The weight of the book and the normal contact force from the table are equal and opposite by Newton’s third law." Explain why this statement is incorrect. [2m]',
      marks: 2,
      solution: `First, both forces act on the **same body** (the book), whereas Newton’s 3rd law pairs act on different bodies (1m). Second, weight is a gravitational force while the normal reaction is an electromagnetic contact force, whereas Newton’s 3rd law pairs must be of the **same nature/type** (1m). (They are equal and opposite here because of Newton’s 1st/2nd law for equilibrium.)`
    }
  },

  {
    id: 'phys-9478-04',
    code: '9478-4',
    section: 'I',
    sectionTitle: 'Foundations of Physics',
    title: 'Energy and Fields',
    summary: 'Introduces work, kinetic and potential energy stores, power, efficiency, and the unifying concept of force fields and equipotential surfaces.',
    intuition: 'Energy is nature’s currency: it can be transferred between stores (kinetic, gravitational, electric, elastic, thermal) but never created or destroyed. A **field** is simply an invisible map of "force per unit test object" filling space — gravitational fields pull on mass, electric fields push on charge. Moving against a field stores potential energy; letting the field pull you cashes that potential energy back into kinetic energy.',
    definitions: [
      {
        term: 'Work done',
        def: 'The product of the force and the displacement in the direction of the force: $W = Fs\\cos\\theta$.'
      },
      {
        term: 'Principle of conservation of energy',
        def: 'Energy cannot be created or destroyed; it can only be converted from one form to another, so the total energy of an isolated system remains constant.'
      },
      {
        term: 'Gravitational field strength ($g$)',
        def: 'The gravitational force per unit mass acting on a small test mass placed at that point: $g = \\frac{F}{m}$.'
      },
      {
        term: 'Electric field strength ($E$)',
        def: 'The electric force per unit positive charge acting on a small positive test charge placed at that point: $E = \\frac{F}{q}$.'
      },
      {
        term: 'Power',
        def: 'The rate of doing work or rate of energy transfer: $P = \\frac{dW}{dt} = \\frac{dE}{dt}$.'
      }
    ],
    concepts: [
      {
        heading: 'Work Done & Derivation of Kinetic Energy',
        body: `When a constant force $F$ acts at angle $\\theta$ to displacement $s$:
$$W = Fs\\cos\\theta$$
Notice that if $\\theta = 90^\\circ$ (force perpendicular to motion, e.g. centripetal force or normal reaction on a flat track), **zero work is done**.

**Derivation of $E_k = \\frac{1}{2}mv^2$:**
Consider a mass $m$ accelerated from rest ($u = 0$) to speed $v$ over displacement $s$ by a constant resultant force $F$:
- By Newton's 2nd law: $F = ma$.
- By $v^2 = u^2 + 2as$ with $u = 0$: $as = \\frac{1}{2}v^2$.
- Work done by resultant force = gain in kinetic energy:
$$E_k = W = Fs = (ma)s = m\\left(\\frac{1}{2}v^2\\right) = \\frac{1}{2}mv^2$$`
      },
      {
        heading: 'Elastic Potential Energy & Force–Extension Graphs',
        body: `When stretching a spring by a varying force $F(x)$, the work done equals the **area under the $F$-$x$ graph**.
For a spring obeying Hooke’s law ($F = kx$), the graph is a straight line through the origin, so the triangular area gives the **elastic potential energy**:
$$E_{\\text{el}} = \\frac{1}{2}Fx = \\frac{1}{2}kx^2$$
> **Exam Tip:** If a spring is stretched from $x_1$ to $x_2$, the extra energy stored is $\\frac{1}{2}k(x_2^2 - x_1^2)$, **NOT** $\\frac{1}{2}k(x_2 - x_1)^2$!`
      },
      {
        heading: 'Concept of Fields, Field Lines & Equipotentials',
        body: `A **field** is a region of space where a mass (gravitational field) or charge (electric field) experiences a force without physical contact:
$$g = \\frac{F_G}{m} \\quad (\\text{unit: N kg}^{-1} = \\text{m s}^{-2}), \\qquad E = \\frac{F_E}{q} \\quad (\\text{unit: N C}^{-1} = \\text{V m}^{-1})$$
- **Field lines** show the direction of force on a mass (for $g$) or on a **positive** charge (for $E$). Closer spacing = stronger field.
  - **Uniform field** (e.g. near Earth's surface, or between parallel plates): parallel, equally spaced lines.
  - **Radial field** (e.g. around a planet or point charge): lines radiate radially inward (masses, negative charges) or outward (positive charges); spacing increases with distance as field strength falls off ($\\propto 1/r^2$).
- **Equipotential surfaces** connect points of equal potential. They are **always perpendicular** to field lines, because moving along an equipotential requires zero work ($W = Fs\\cos 90^\\circ = 0$).
- **Work done by a field:** When a field moves an object, the work done **by the field** equals the decrease in potential energy:
$$W_{\\text{by field}} = -\\Delta U$$
  Conversely, the work done **by an external agent** against the field equals $+\\Delta U$.`
      },
      {
        heading: 'Power & Efficiency',
        body: `For an object moving at instantaneous velocity $v$ under a driving force $F$ in the direction of motion:
$$P = \\frac{dW}{dt} = \\frac{d(Fs)}{dt} = F\\frac{ds}{dt} = Fv$$
At constant velocity (e.g. car at top speed), driving force equals total resistive force ($F_{\\text{drive}} = F_{\\text{resist}}$), so $P = F_{\\text{resist}} v$.

**Efficiency** measures the fraction of total input energy (or power) converted into useful output:
$$\\eta = \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\% = \\frac{P_{\\text{useful}}}{P_{\\text{input}}} \\times 100\\%$$`
      }
    ],
    symbols: [
      { sym: '$W$', meaning: 'Work done', unit: '$\\text{J}$' },
      { sym: '$E_k$', meaning: 'Kinetic energy', unit: '$\\text{J}$' },
      { sym: '$U$', meaning: 'Potential energy (GPE, EPE, or elastic PE)', unit: '$\\text{J}$' },
      { sym: '$g$', meaning: 'Gravitational field strength', unit: '$\\text{N kg}^{-1}$ or $\\text{m s}^{-2}$' },
      { sym: '$E$', meaning: 'Electric field strength', unit: '$\\text{N C}^{-1}$ or $\\text{V m}^{-1}$' },
      { sym: '$P$', meaning: 'Power', unit: '$\\text{W}$ ($\\text{J s}^{-1}$)' }
    ],
    examples: [
      {
        title: 'Car Ascending a Slope at Constant Speed',
        prompt: 'A car of mass $1200\\text{ kg}$ travels up a slope inclined at $5.0^\\circ$ to the horizontal at a steady speed of $20\\text{ m s}^{-1}$ against a constant resistive force of $450\\text{ N}$. If the engine is $30\\%$ efficient, calculate the rate of chemical energy consumption.',
        solution: `1. **Driving force required** (constant speed $\\implies a = 0$):
   $$F_{\\text{drive}} = F_{\\text{resist}} + mg\\sin\\theta = 450 + (1200)(9.81)\\sin 5.0^\\circ$$
   $$F_{\\text{drive}} = 450 + 1026 = 1476\\text{ N}$$
2. **Useful mechanical output power:**
   $$P_{\\text{useful}} = F_{\\text{drive}} v = 1476 \\times 20 = 2.952 \\times 10^4\\text{ W}$$
3. **Input chemical power (efficiency $= 30\\%$):**
   $$P_{\\text{in}} = \\frac{P_{\\text{useful}}}{0.30} = \\frac{2.952 \\times 10^4}{0.30} = 9.84 \\times 10^4\\text{ W} = 98.4\\text{ kW}$$`
      },
      {
        title: 'Spring Launching a Block Up a Rough Track',
        prompt: 'A spring of constant $k = 500\\text{ N m}^{-1}$ is compressed by $0.12\\text{ m}$ and used to launch a $0.40\\text{ kg}$ block along a horizontal track. If a constant friction of $2.0\\text{ N}$ acts over the $0.50\\text{ m}$ track, find the speed of the block at the end of the track.',
        solution: `1. **Initial elastic potential energy:**
   $$E_{\\text{el}} = \\frac{1}{2}kx^2 = \\frac{1}{2}(500)(0.12)^2 = 3.60\\text{ J}$$
2. **Work done against friction:**
   $$W_f = f s = 2.0 \\times 0.50 = 1.00\\text{ J}$$
3. **Conservation of energy** ($E_{\\text{el}} = E_k + W_f$):
   $$\\frac{1}{2}mv^2 = 3.60 - 1.00 = 2.60\\text{ J}$$
   $$v = \\sqrt{\\frac{2 \\times 2.60}{0.40}} = \\sqrt{13.0} = 3.61\\text{ m s}^{-1}$$`
      }
    ],
    tryIt: {
      prompt: 'Explain why equipotential surfaces in an electric or gravitational field must always be perpendicular to the field lines. [2m]',
      marks: 2,
      solution: `By definition, no work is done by or against the field when moving a test mass/charge along an equipotential surface ($\\Delta U = 0$) (1m). Since $W = F s\\cos\\theta = 0$ for non-zero $F$ and $s$, $\\cos\\theta = 0 \\implies \\theta = 90^\\circ$, meaning the field force (and hence field line) has zero component along the equipotential and must be perpendicular to it (1m).`
    }
  },

  // =========================================================================
  // SECTION II: MECHANICS
  // =========================================================================
  {
    id: 'phys-9478-05',
    code: '9478-5',
    section: 'II',
    sectionTitle: 'Mechanics',
    title: 'Projectile Motion',
    summary: 'Analyses two-dimensional motion under uniform gravity by separating independent horizontal and vertical components, gravitational potential energy near Earth, and qualitative effects of air resistance.',
    intuition: 'Here is the secret that makes projectile motion effortless: gravity only pulls straight down, so it **never** meddles with sideways motion. A ball kicked off a cliff moves sideways at a boring, constant speed while falling vertically just like a dropped ball. Split the velocity into horizontal ($x$) and vertical ($y$), solve two easy 1D problems, and connect them using time $t$.',
    definitions: [
      {
        term: 'Weight',
        def: 'The gravitational force acting on a body in a gravitational field: $W = mg$.'
      },
      {
        term: 'Projectile motion',
        def: 'Two-dimensional motion of a body projected into a uniform gravitational field with negligible air resistance, consisting of uniform horizontal velocity and uniform vertical acceleration $g$ downwards.'
      },
      {
        term: 'Terminal velocity',
        def: 'The constant maximum velocity reached by a falling object when the upward drag force (plus upthrust) equals its downward weight, so the resultant force and acceleration are zero.'
      }
    ],
    concepts: [
      {
        heading: 'Independence of Horizontal & Vertical Components',
        body: `For a projectile launched at speed $u$ at angle $\\theta$ above the horizontal (neglecting air resistance):
- **Horizontal motion ($a_x = 0$):**
  $$u_x = u\\cos\\theta, \\qquad v_x = u\\cos\\theta \\text{ (constant)}, \\qquad x = (u\\cos\\theta)t$$
- **Vertical motion ($a_y = -g$, taking upwards as positive):**
  $$u_y = u\\sin\\theta, \\qquad v_y = u\\sin\\theta - gt, \\qquad y = (u\\sin\\theta)t - \\frac{1}{2}gt^2, \\qquad v_y^2 = u_y^2 - 2gy$$
- **At the highest point:** $v_y = 0$, **NOT** $v = 0$! The speed at the peak is $v_x = u\\cos\\theta$, and the acceleration is still $g$ downwards.
- **Trajectory:** Eliminating $t$ gives a **parabolic** path.`
      },
      {
        heading: 'Derivation & Use of $\\Delta E_p = mg\\Delta h$',
        body: `Near the Earth's surface, the gravitational field strength $g$ is approximately uniform ($9.81\\text{ m s}^{-2}$).
To lift a mass $m$ vertically upwards through height $\\Delta h$ at constant velocity, an external upward force equal to its weight $F = mg$ must be applied:
$$\\Delta E_p = W_{\\text{ext}} = F \\Delta h = mg\\Delta h$$
Because gravity is a conservative field, $\\Delta E_p = mg\\Delta h$ depends **only on vertical height change $\\Delta h$**, not on the horizontal distance or curved path taken.
> **Exam Tip:** To find the **speed** of a projectile at any height $h$ without needing time $t$, conservation of energy ($\\frac{1}{2}mu^2 = \\frac{1}{2}mv^2 + mgh$) is often much faster than SUVAT!`
      },
      {
        heading: 'Qualitative Effects of Air Resistance & Terminal Velocity',
        body: `When air resistance (drag, which increases with speed and opposes velocity) is **not** negligible:
- **For a projectile:**
  - Horizontal velocity decreases continuously (no longer constant).
  - Maximum height is **lower** and horizontal range is **shorter**.
  - The trajectory becomes **asymmetric**: the descending part is **steeper** than the ascending part because horizontal speed has been worn down.
- **For a vertically falling body (forces & energy perspective):**
  1. Initially ($v = 0$): drag $= 0$, resultant force $= mg$, initial acceleration $= g$.
  2. As speed increases: drag increases, so resultant force $(mg - F_d)$ and acceleration decrease ($v$-$t$ graph gradient flattens).
  3. At **terminal velocity**: $F_d = mg$ (or $F_d + U = mg$), resultant force $= 0$, acceleration $= 0$, speed stays constant.
  4. **Energy view:** Before terminal velocity, lost GPE converts into **both** gain in KE and thermal energy (work done against drag). At terminal velocity, KE is constant, so **100% of lost GPE** is converted into thermal energy in the air and object.`
      }
    ],
    symbols: [
      { sym: '$u_x, u_y$', meaning: 'Initial horizontal & vertical velocity components', unit: '$\\text{m s}^{-1}$' },
      { sym: '$g$', meaning: 'Acceleration of free fall near Earth', unit: '$9.81\\text{ m s}^{-2}$' },
      { sym: '$\\Delta h$', meaning: 'Change in vertical height', unit: '$\\text{m}$' },
      { sym: '$\\Delta E_p$', meaning: 'Change in gravitational potential energy', unit: '$\\text{J}$' },
      { sym: '$F_d$', meaning: 'Air resistance / drag force', unit: '$\\text{N}$' }
    ],
    examples: [
      {
        title: 'Projectile Launched from a Cliff',
        prompt: 'A stone is thrown from the edge of a $25\\text{ m}$ high vertical cliff at $18\\text{ m s}^{-1}$ at an angle of $30^\\circ$ above the horizontal. Ignoring air resistance, find (a) the time to hit the sea below, and (b) the speed of impact.',
        solution: `1. **Resolve initial velocity** (taking upwards as positive):
   $u_x = 18\\cos 30^\\circ = 15.59\\text{ m s}^{-1}$, $u_y = 18\\sin 30^\\circ = +9.00\\text{ m s}^{-1}$.
2. **(a) Time of flight** ($y = -25\\text{ m}$, $a_y = -9.81\\text{ m s}^{-2}$):
   $$-25 = 9.00t - \\frac{1}{2}(9.81)t^2 \\implies 4.905t^2 - 9.00t - 25 = 0$$
   $$t = \\frac{9.00 + \\sqrt{(-9.00)^2 - 4(4.905)(-25)}}{2(4.905)} = \\frac{9.00 + 23.91}{9.81} = 3.35\\text{ s}$$
3. **(b) Speed of impact** (using conservation of energy):
   $$\\frac{1}{2}mv^2 = \\frac{1}{2}mu^2 + mg\\Delta h \\implies v = \\sqrt{18^2 + 2(9.81)(25)} = \\sqrt{814.5} = 28.5\\text{ m s}^{-1}$$`
      },
      {
        title: 'Skydiver Opening a Parachute',
        prompt: 'A skydiver reaches a terminal velocity of $55\\text{ m s}^{-1}$ before opening their parachute. Describe and explain the motion immediately after the parachute opens until a new terminal velocity is reached.',
        solution: `1. **Immediately on opening:** The parachute vastly increases surface area, so upward air resistance suddenly becomes **much larger than weight** ($F_d > mg$).
2. **Deceleration phase:** There is a large **upward** resultant force, causing the skydiver to decelerate rapidly (still moving downwards, but slowing down).
3. **Approaching new terminal velocity:** As speed decreases, air resistance decreases, reducing the upward resultant force and the magnitude of deceleration.
4. **New terminal velocity:** Eventually $F_d$ drops back down to equal $mg$; resultant force is zero again and the skydiver falls at a much lower, safe constant speed (e.g. $5\\text{ m s}^{-1}$).`
      }
    ],
    tryIt: {
      prompt: 'A ball is thrown vertically upwards in air (air resistance is NOT negligible). State and explain whether the time taken to rise to the maximum height is greater than, equal to, or less than the time taken to fall back to the launch point. [3m]',
      marks: 3,
      solution: `The time to rise is **less than** the time to fall (1m). Going up, both weight and air resistance act downwards so $|a_{\\text{up}}| = g + F_d/m > g$; coming down, air resistance opposes weight so $|a_{\\text{down}}| = g - F_d/m < g$ (1m). Alternatively, by energy conservation, work is done against drag so at every height the ball moves slower on the way down than on the way up; covering the same vertical distance at a lower average speed takes a longer time (1m).`
    }
  },

  {
    id: 'phys-9478-06',
    code: '9478-6',
    section: 'II',
    sectionTitle: 'Mechanics',
    title: 'Collisions',
    summary: 'Examines impulse from force–time graphs, conservation of linear momentum, and one-dimensional elastic and inelastic collisions.',
    intuition: 'When two objects crash, they push each other with equal and opposite forces for the exact same duration — so whatever momentum one loses, the other gains. Total momentum is ALWAYS conserved in an isolated collision, whether they bounce cleanly (elastic) or crumple together (inelastic). Kinetic energy, however, is picky: it is only conserved in perfectly elastic collisions, because real-world crashes leak energy into sound, heat, and permanent deformation.',
    definitions: [
      {
        term: 'Impulse',
        def: 'The product of the average force and the time interval over which it acts (or the integral $\\int F\\,dt$, equal to the area under a force–time graph); it equals the change in momentum of the body: $J = \\Delta p$.'
      },
      {
        term: 'Principle of conservation of linear momentum',
        def: 'The total linear momentum of a system remains constant provided no resultant external force acts on the system.'
      },
      {
        term: 'Elastic collision',
        def: 'A collision in which both total linear momentum and total kinetic energy are conserved.'
      },
      {
        term: 'Inelastic collision',
        def: 'A collision in which total linear momentum is conserved (if isolated), but total kinetic energy is not conserved (some KE is converted into thermal energy, sound, or deformation).'
      }
    ],
    concepts: [
      {
        heading: 'Impulse & Force–Time Graphs',
        body: `From Newton's 2nd law $F = \\frac{dp}{dt}$:
$$\\text{Impulse } J = \\int_{t_1}^{t_2} F\\,dt = F_{\\text{avg}} \\Delta t = \\Delta p = m(v - u)$$
- Graphically, **impulse = area under the $F$-$t$ graph** (remember: vector quantity, so areas below the time axis are negative!).
- **Safety applications (airbags, crumple zones, bending knees):** For a given change in momentum $\\Delta p$, increasing the impact duration $\\Delta t$ reduces the average (and peak) impact force $F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t}$.`
      },
      {
        heading: 'Conservation of Momentum in 1D Collisions',
        body: `During a collision between two bodies A and B with no external resultant force, by Newton's 3rd law $F_{A\\text{ on }B} = -F_{B\\text{ on }A}$ over the same time $\\Delta t$, so $\\Delta p_B = -\\Delta p_A \\implies \\Delta(p_A + p_B) = 0$:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$
> **Exam Tip:** Momentum is a **vector**. Always pick one direction as positive (e.g. right = $+$) and include negative signs for velocities moving left!`
      },
      {
        heading: 'Elastic vs Inelastic Collisions & Relative Speed Rule',
        body: `For a **1D head-on elastic collision**, both momentum and kinetic energy are conserved:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$
$$\\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2$$
Dividing the rearranged KE equation $m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$ by the momentum equation $m_1(u_1 - v_1) = m_2(v_2 - u_2)$ gives the hugely useful **relative speed equation** (valid **only** for 1D elastic collisions):
$$u_1 - u_2 = v_2 - v_1$$
In words: **relative speed of approach = relative speed of separation**.
*(Note: coefficient of restitution is not in the 9478 syllabus.)*

- **Special elastic case (equal masses $m_1 = m_2$):** The two bodies simply **swap velocities** ($v_1 = u_2, v_2 = u_1$).
- **Completely (perfectly) inelastic collision:** The two bodies stick together and move with a common final velocity $v = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$. This produces the **maximum possible loss of KE** (though not necessarily 100% loss unless total initial momentum is zero).
- **Kinetic energy lost:** $\\Delta E_{k,\\text{loss}} = E_{k,\\text{initial}} - E_{k,\\text{final}}$.`
      }
    ],
    symbols: [
      { sym: '$J$', meaning: 'Impulse', unit: '$\\text{N s}$ or $\\text{kg m s}^{-1}$' },
      { sym: '$\\Delta p$', meaning: 'Change in linear momentum', unit: '$\\text{kg m s}^{-1}$' },
      { sym: '$u_1, u_2$', meaning: 'Initial velocities of bodies 1 and 2', unit: '$\\text{m s}^{-1}$' },
      { sym: '$v_1, v_2$', meaning: 'Final velocities of bodies 1 and 2', unit: '$\\text{m s}^{-1}$' },
      { sym: '$F_{\\text{avg}}$', meaning: 'Average force during impact', unit: '$\\text{N}$' }
    ],
    examples: [
      {
        title: '1D Elastic Head-On Collision',
        prompt: 'A $2.0\\text{ kg}$ trolley moving right at $5.0\\text{ m s}^{-1}$ collides elastically head-on with a $3.0\\text{ kg}$ trolley moving left at $2.0\\text{ m s}^{-1}$. Find the final velocity of each trolley.',
        solution: `Take right as positive: $u_1 = +5.0\\text{ m s}^{-1}$, $u_2 = -2.0\\text{ m s}^{-1}$.
1. **Conservation of momentum:**
   $$(2.0)(5.0) + (3.0)(-2.0) = 2.0 v_1 + 3.0 v_2 \\implies 2v_1 + 3v_2 = 4.0 \\quad (1)$$
2. **Elastic relative speed rule ($u_1 - u_2 = v_2 - v_1$):**
   $$5.0 - (-2.0) = v_2 - v_1 \\implies v_2 = v_1 + 7.0 \\quad (2)$$
3. **Substitute (2) into (1):**
   $$2v_1 + 3(v_1 + 7.0) = 4.0 \\implies 5v_1 = -17.0 \\implies v_1 = -3.4\\text{ m s}^{-1}$$
   $$v_2 = -3.4 + 7.0 = +3.6\\text{ m s}^{-1}$$
   Trolley 1 rebounds left at $3.4\\text{ m s}^{-1}$; trolley 2 moves right at $3.6\\text{ m s}^{-1}$.`
      },
      {
        title: 'Ballistic Pendulum / Completely Inelastic Impact',
        prompt: 'A $0.020\\text{ kg}$ bullet travelling horizontally at $300\\text{ m s}^{-1}$ embeds itself in a stationary $1.98\\text{ kg}$ wooden block on a smooth table. Find (a) the common speed after impact and (b) the percentage of kinetic energy lost.',
        solution: `1. **(a) Conservation of momentum:**
   $$(0.020)(300) + 0 = (0.020 + 1.98)v \\implies 6.0 = 2.00v \\implies v = 3.00\\text{ m s}^{-1}$$
2. **(b) Kinetic energy before and after:**
   - $E_{k,i} = \\frac{1}{2}(0.020)(300)^2 = 900\\text{ J}$
   - $E_{k,f} = \\frac{1}{2}(2.00)(3.00)^2 = 9.00\\text{ J}$
   - Percentage lost: $\\frac{900 - 9.00}{900} \\times 100\\% = 99.0\\%$ (converted to thermal energy and work done tearing wood).`
      }
    ],
    tryIt: {
      prompt: 'A $0.15\\text{ kg}$ ball strikes a vertical wall normally at $12\\text{ m s}^{-1}$ and rebounds normally at $10\\text{ m s}^{-1}$. The contact time is $0.025\\text{ s}$. Calculate the magnitude of the average force exerted by the wall on the ball. [3m]',
      marks: 3,
      solution: `Taking rebound direction as positive: $u = -12\\text{ m s}^{-1}$, $v = +10\\text{ m s}^{-1}$.
Change in momentum: $\\Delta p = m(v - u) = 0.15(10 - (-12)) = 0.15 \\times 22 = 3.30\\text{ N s}$ (2m — common error is subtracting $12 - 10$).
Average force: $F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} = \\frac{3.30}{0.025} = 132\\text{ N} \\approx 130\\text{ N}$ (1m).`
    }
  },

  {
    id: 'phys-9478-07',
    code: '9478-7',
    section: 'II',
    sectionTitle: 'Mechanics',
    title: 'Circular Motion',
    summary: 'Describes uniform circular motion in radians and angular velocity, centripetal acceleration and force, and real-world applications including horizontal/vertical circles, conical pendulums, and banked tracks.',
    intuition: 'Even when an object moves around a circle at **constant speed**, its **velocity** is constantly changing direction! To bend a straight-line path into a circle, something must continuously tug the object **towards the centre**. Remember the golden rule of circular motion: "centripetal force" is **never** a brand-new force you add to a free-body diagram — it is simply the *job title* given to the net inward component of real forces (tension, gravity, friction, or normal reaction).',
    definitions: [
      {
        term: 'Radian ($\\text{rad}$)',
        def: 'The angle subtended at the centre of a circle by an arc of length equal to the radius of the circle ($1\\text{ rev} = 2\\pi\\text{ rad} = 360^\\circ$).'
      },
      {
        term: 'Angular velocity ($\\omega$)',
        def: 'The rate of change of angular displacement with respect to time: $\\omega = \\frac{d\\theta}{dt} = \\frac{2\\pi}{T} = 2\\pi f$.'
      },
      {
        term: 'Centripetal acceleration',
        def: 'The acceleration of a body moving in a circular path, always directed towards the centre of the circle and perpendicular to the instantaneous velocity: $a_c = r\\omega^2 = \\frac{v^2}{r}$.'
      },
      {
        term: 'Centripetal force',
        def: 'The resultant force acting towards the centre of the circular path required to maintain circular motion: $F_c = mr\\omega^2 = \\frac{mv^2}{r}$.'
      }
    ],
    concepts: [
      {
        heading: 'Angular Kinematics & Centripetal Acceleration',
        body: `For an object moving around a circle of radius $r$ with constant speed $v$:
- Arc length $s = r\\theta \\implies$ linear speed $v = \\frac{ds}{dt} = r\\frac{d\\theta}{dt} = r\\omega$.
- Period $T$ and frequency $f = \\frac{1}{T}$:
$$\\omega = \\frac{2\\pi}{T} = 2\\pi f$$
- **Centripetal acceleration & force:**
$$a_c = \\frac{v^2}{r} = r\\omega^2 = v\\omega, \\qquad F_c = m a_c = \\frac{mv^2}{r} = mr\\omega^2$$
- Because $F_c$ is always **perpendicular to velocity $\\vec{v}$**, it does **zero work** — it changes the *direction* of $\\vec{v}$ without changing its magnitude (speed).`
      },
      {
        heading: 'Horizontal Circles: Conical Pendulum & Banked Tracks',
        body: `Always resolve real forces **vertically** ($\\sum F_y = 0$) and **radially towards the centre** ($\\sum F_r = \\frac{mv^2}{r}$):
1. **Conical pendulum** (bob of mass $m$ on string of length $L$ at angle $\\theta$ to vertical, radius $r = L\\sin\\theta$):
   - Vertical: $T\\cos\\theta = mg$
   - Radial: $T\\sin\\theta = \\frac{mv^2}{r} = mr\\omega^2$
   - Dividing gives: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{r\\omega^2}{g}$. Notice the string can **never** be strictly horizontal ($\\theta = 90^\\circ$ requires infinite tension!).
2. **Banked track (no sideways friction needed):**
   - For a car on a track banked at angle $\\theta$ to the horizontal, the normal force $N$ tilts inwards:
   - Vertical: $N\\cos\\theta = mg$
   - Radial (horizontal centre of turn!): $N\\sin\\theta = \\frac{mv^2}{r}$
   - Ideal banking speed: $\\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}$.
> **Exam Tip:** On a banked track, the car turns in a **horizontal** circle — so resolve vertically and horizontally, NOT parallel/perpendicular to the slope!`
      },
      {
        heading: 'Vertical Circular Motion',
        body: `In a vertical circle (e.g. stone on a string, roller coaster loop), speed is **not** constant unless driven by a motor because gravity transfers energy between KE and GPE ($\\frac{1}{2}mv_{\\text{bot}}^2 = \\frac{1}{2}mv_{\\text{top}}^2 + mg(2r)$).
- **At the top of the circle** (both weight $mg$ and tension $T$ / normal force $N$ act downwards towards the centre):
  $$T_{\\text{top}} + mg = \\frac{mv_{\\text{top}}^2}{r} \\implies T_{\\text{top}} = \\frac{mv_{\\text{top}}^2}{r} - mg$$
  - **Minimum speed at top** to maintain circular path (just before string goes slack / car loses contact, $T_{\\text{top}} = 0$ or $N_{\\text{top}} = 0$):
  $$v_{\\min,\\text{top}} = \\sqrt{gr}$$
- **At the bottom of the circle** (tension/normal force up towards centre, weight down away from centre):
  $$T_{\\text{bot}} - mg = \\frac{mv_{\\text{bot}}^2}{r} \\implies T_{\\text{bot}} = \\frac{mv_{\\text{bot}}^2}{r} + mg$$
  - Tension is **maximum at the bottom**, so a string is most likely to snap at the lowest point!`
      }
    ],
    symbols: [
      { sym: '$\\theta$', meaning: 'Angular displacement', unit: '$\\text{rad}$' },
      { sym: '$\\omega$', meaning: 'Angular velocity', unit: '$\\text{rad s}^{-1}$' },
      { sym: '$T$', meaning: 'Period of revolution', unit: '$\\text{s}$' },
      { sym: '$v$', meaning: 'Linear (tangential) speed', unit: '$\\text{m s}^{-1}$' },
      { sym: '$a_c$', meaning: 'Centripetal acceleration', unit: '$\\text{m s}^{-2}$' },
      { sym: '$F_c$', meaning: 'Centripetal force', unit: '$\\text{N}$' }
    ],
    examples: [
      {
        title: 'Roller Coaster Loop-the-Loop',
        prompt: 'A $500\\text{ kg}$ roller coaster car travels around the inside of a vertical circular loop of radius $12\\text{ m}$. Find (a) the minimum speed at the top so passengers do not lose contact, and (b) the normal reaction from the track at the bottom if the car travels at $20\\text{ m s}^{-1}$ there.',
        solution: `1. **(a) Minimum speed at top** (set $N_{\\text{top}} = 0$):
   $$mg = \\frac{mv_{\\min}^2}{r} \\implies v_{\\min} = \\sqrt{gr} = \\sqrt{9.81 \\times 12} = 10.8\\text{ m s}^{-1}$$
2. **(b) Normal reaction at bottom:**
   $$N_{\\text{bot}} - mg = \\frac{mv^2}{r} \\implies N_{\\text{bot}} = m\\left(g + \\frac{v^2}{r}\\right)$$
   $$N_{\\text{bot}} = 500\\left(9.81 + \\frac{20^2}{12}\\right) = 500(9.81 + 33.33) = 2.16 \\times 10^4\\text{ N}$$`
      },
      {
        title: 'Conical Pendulum Period',
        prompt: 'A small bob of mass $0.25\\text{ kg}$ is attached to a $0.80\\text{ m}$ string and whirled in a horizontal circle such that the string makes an angle of $35^\\circ$ with the vertical. Find the tension in the string and the period of revolution.',
        solution: `1. **Tension from vertical equilibrium:**
   $$T\\cos 35^\\circ = mg \\implies T = \\frac{0.25 \\times 9.81}{\\cos 35^\\circ} = 2.99\\text{ N}$$
2. **Radius of circle:**
   $$r = L\\sin 35^\\circ = 0.80\\sin 35^\\circ = 0.4589\\text{ m}$$
3. **Angular velocity & period** from $T\\sin 35^\\circ = mr\\omega^2$ (or $\\tan 35^\\circ = \\frac{r\\omega^2}{g}$):
   $$\\omega = \\sqrt{\\frac{g\\tan 35^\\circ}{r}} = \\sqrt{\\frac{9.81 \\times 0.7002}{0.4589}} = 3.869\\text{ rad s}^{-1}$$
   $$T_{\\text{period}} = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{3.869} = 1.62\\text{ s}$$`
      }
    ],
    tryIt: {
      prompt: 'A car travels over the crest of a humped bridge that forms a circular arc of radius $40\\text{ m}$. Calculate the maximum speed at which the car can pass over the crest without losing contact with the road. [2m]',
      marks: 2,
      solution: `At the crest, $mg - N = \\frac{mv^2}{r}$ (1m). Just as the car loses contact, $N = 0$, so:
$$v_{\\max} = \\sqrt{gr} = \\sqrt{9.81 \\times 40} = 19.8\\text{ m s}^{-1}$$ (1m).`
    }
  },

  {
    id: 'phys-9478-08',
    code: '9478-8',
    section: 'II',
    sectionTitle: 'Mechanics',
    title: 'Gravitational Fields',
    summary: 'Covers Newton’s law of universal gravitation, radial field strength and gravitational potential, escape velocity, circular satellite orbits, Kepler’s third law, and geostationary satellites.',
    intuition: 'Gravity is always attractive, so a planet sits at the bottom of a deep "energy well". We define gravitational potential to be **zero at infinity** (infinitely far away), which means everywhere closer to a planet has **negative** potential — you have to *pay* energy to climb out of the well! Satellites stay in orbit not because there is "no gravity in space", but because they are continuously falling towards Earth while moving sideways so fast that the Earth curves away beneath them.',
    definitions: [
      {
        term: 'Newton’s law of gravitation',
        def: 'Every point mass attracts every other point mass with a force directly proportional to the product of their masses and inversely proportional to the square of their separation: $F = \\frac{GMm}{r^2}$.'
      },
      {
        term: 'Gravitational field strength ($g$)',
        def: 'The gravitational force per unit mass acting on a small test mass placed at that point: $g = \\frac{F}{m} = \\frac{GM}{r^2}$.'
      },
      {
        term: 'Gravitational potential ($\\phi$)',
        def: 'The work done per unit mass by an external agent in bringing a small test mass from infinity to that point (without change in kinetic energy): $\\phi = -\\frac{GM}{r}$.'
      },
      {
        term: 'Geostationary satellite',
        def: 'A satellite that orbits directly above the Earth’s equator, from West to East, with an orbital period of 24 hours, so that it remains fixed above the same point on the Earth’s surface.'
      }
    ],
    concepts: [
      {
        heading: 'Universal Gravitation & Field Strength $g$',
        body: `For two point masses (or uniform spherical masses treated as point masses at their centres) separated by distance $r$:
$$F = \\frac{GMm}{r^2}, \\qquad G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$$
**Derivation of $g$:** Since gravitational field strength is force per unit mass ($g = \\frac{F}{m}$):
$$g = \\frac{GM}{r^2}$$
- At the Earth's surface ($r = R_E$), $g_0 = \\frac{GM_E}{R_E^2} \\approx 9.81\\text{ m s}^{-2}$, so $GM_E = g_0 R_E^2$ (a very handy shortcut when $M_E$ is not given!).
- For small heights $h \\ll R_E$, $g$ is approximately constant ($9.81\\text{ m s}^{-2}$).`
      },
      {
        heading: 'Gravitational Potential, Potential Energy & $g = -\\frac{d\\phi}{dr}$',
        body: `- **Gravitational potential** (scalar, always negative):
$$\\phi = -\\frac{GM}{r} \\quad (\\text{unit: J kg}^{-1})$$
- **Gravitational potential energy** of mass $m$ at distance $r$ from mass $M$:
$$U_G = m\\phi = -\\frac{GMm}{r}$$
- **Why is $\\phi$ always negative?** Potential is defined as zero at infinity, and because gravity is always attractive, an external agent must apply a force away from $M$ as a mass is brought from infinity to $r$ (or equivalently, the field does positive work while the external agent does negative work).
- **Relationship between $g$ and $\\phi$:** Field strength equals the **negative potential gradient**:
$$g = -\\frac{d\\phi}{dr}$$
  The steeper the $\\phi$-$r$ curve, the stronger the field $g$.`
      },
      {
        heading: 'Escape Velocity via Energy Conservation',
        body: `The **escape velocity** $v_{\\text{esc}}$ is the minimum launch speed from a planet's surface (radius $R$, mass $M$) to reach infinity with zero kinetic energy (neglecting air resistance):
$$E_{k,\\text{surface}} + U_{G,\\text{surface}} = E_{k,\\infty} + U_{G,\\infty} = 0$$
$$\\frac{1}{2}mv_{\\text{esc}}^2 + \\left(-\\frac{GMm}{R}\\right) = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_0 R}$$
Notice $v_{\\text{esc}}$ is **independent of the mass $m$** of the launched object.`
      },
      {
        heading: 'Circular Orbits, Kepler’s 3rd Law & Geostationary Satellites',
        body: `For a satellite of mass $m$ in a circular orbit of radius $r$ around mass $M$, gravitational attraction provides the centripetal force:
$$\\frac{GMm}{r^2} = \\frac{mv^2}{r} = mr\\omega^2 = mr\\left(\\frac{2\\pi}{T}\\right)^2$$
From this single equation, everything follows:
1. **Orbital speed:** $v = \\sqrt{\\frac{GM}{r}}$ (higher orbit = slower speed!).
2. **Kepler’s 3rd Law:**
$$T^2 = \\left(\\frac{4\\pi^2}{GM}\\right) r^3 \\implies T^2 \\propto r^3$$
3. **Satellite energies:**
   - $E_k = \\frac{1}{2}mv^2 = +\\frac{GMm}{2r}$
   - $U_G = -\\frac{GMm}{r}$
   - Total energy $E_{\\text{tot}} = E_k + U_G = -\\frac{GMm}{2r} = -E_k = \\frac{1}{2}U_G$.
   > **Exam Tip (Atmospheric Drag Paradox):** If a low-Earth satellite experiences drag, its total energy $E_{\\text{tot}}$ becomes *more negative*, so its orbital radius $r$ **decreases** — which makes its kinetic energy $E_k = +\\frac{GMm}{2r}$ **increase** (it speeds up as it spirals down, because half of the lost GPE goes into KE and half into heat)!
4. **Geostationary satellites:** Must orbit (a) in the **equatorial plane**, (b) **West to East** (same direction as Earth's rotation), and (c) with period **$T = 24\\text{ h} = 86400\\text{ s}$** (giving a unique orbital radius $r \\approx 4.22 \\times 10^7\\text{ m}$, altitude $\\approx 35\\,800\\text{ km}$). Applications: continuous telecommunications, satellite TV (fixed dish), and weather monitoring of one region.`
      }
    ],
    symbols: [
      { sym: '$G$', meaning: 'Universal gravitational constant', unit: '$6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$' },
      { sym: '$g$', meaning: 'Gravitational field strength', unit: '$\\text{N kg}^{-1}$ or $\\text{m s}^{-2}$' },
      { sym: '$\\phi$', meaning: 'Gravitational potential', unit: '$\\text{J kg}^{-1}$' },
      { sym: '$U_G$', meaning: 'Gravitational potential energy', unit: '$\\text{J}$' },
      { sym: '$r$', meaning: 'Distance from centre of mass $M$', unit: '$\\text{m}$' },
      { sym: '$T$', meaning: 'Orbital period', unit: '$\\text{s}$' }
    ],
    examples: [
      {
        title: 'Geostationary Orbit Radius',
        prompt: 'Given Earth’s mass $M_E = 5.97 \\times 10^{24}\\text{ kg}$ and radius $R_E = 6.37 \\times 10^6\\text{ m}$, calculate the altitude above Earth’s surface of a geostationary satellite.',
        solution: `1. **Period:** $T = 24 \\times 3600 = 86\\,400\\text{ s}$.
2. **Gravitational force = centripetal force:**
   $$\\frac{GM_E m}{r^2} = mr\\left(\\frac{2\\pi}{T}\\right)^2 \\implies r^3 = \\frac{GM_E T^2}{4\\pi^2}$$
   $$r^3 = \\frac{(6.67 \\times 10^{-11})(5.97 \\times 10^{24})(86\\,400)^2}{4\\pi^2} = 7.528 \\times 10^{22}\\text{ m}^3$$
   $$r = 4.222 \\times 10^7\\text{ m}$$
3. **Altitude above surface:**
   $$h = r - R_E = 4.222 \\times 10^7 - 0.637 \\times 10^7 = 3.59 \\times 10^7\\text{ m} = 35\\,900\\text{ km}$$`
      },
      {
        title: 'Energy Required to Change Satellite Orbit',
        prompt: 'A $400\\text{ kg}$ satellite orbits Earth ($GM_E = 3.98 \\times 10^{14}\\text{ N m}^2\\text{ kg}^{-1}$) in a circular orbit of radius $r_1 = 7.00 \\times 10^6\\text{ m}$. Calculate the minimum work required to move it into a circular orbit of radius $r_2 = 1.00 \\times 10^7\\text{ m}$.',
        solution: `1. **Total energy in a circular orbit:** $E_{\\text{tot}} = -\\frac{GM_E m}{2r}$.
2. **Work required = $\\Delta E_{\\text{tot}} = E_2 - E_1$:**
   $$W = \\left(-\\frac{GM_E m}{2r_2}\\right) - \\left(-\\frac{GM_E m}{2r_1}\\right) = \\frac{GM_E m}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$$
   $$W = \\frac{(3.98 \\times 10^{14})(400)}{2}\\left(\\frac{1}{7.00 \\times 10^6} - \\frac{1}{1.00 \\times 10^7}\\right)$$
   $$W = (7.96 \\times 10^{16})(4.286 \\times 10^{-8}) = 3.41 \\times 10^9\\text{ J}$$`
      }
    ],
    tryIt: {
      prompt: 'Explain why a geostationary satellite cannot orbit directly above Singapore (near the equator) at a polar inclination or above London ($51^\\circ\\text{ N}$). [2m]',
      marks: 2,
      solution: `The gravitational force on any satellite is always directed towards the **centre of the Earth**, so the centre of any circular orbit must coincide with the centre of the Earth (1m). A satellite remaining fixed above London ($51^\\circ\\text{ N}$) would have to travel in a smaller horizontal circle whose centre is on Earth's axis *north* of the Earth's centre, which is impossible because there is no upward force component to balance the southward component of gravity (1m).`
    }
  },

  {
    id: 'phys-9478-09',
    code: '9478-9',
    section: 'II',
    sectionTitle: 'Mechanics',
    title: 'Oscillations',
    summary: 'Develops the kinematics, dynamics, and energy interchange of Simple Harmonic Motion (SHM), plus damping, forced oscillations, and resonance.',
    intuition: 'Simple Harmonic Motion is nature’s favourite rhythm — a pendulum swinging, a mass on a spring bouncing, an atom vibrating in a crystal. What unites them all? A restoring force that pulls harder the further you stray from equilibrium ($a = -\\omega^2 x$). The minus sign is everything: it guarantees the object always gets yanked back toward the middle, overshoots, and repeats smoothly forever unless damping steals its energy.',
    definitions: [
      {
        term: 'Simple harmonic motion (SHM)',
        def: 'Oscillatory motion in which the acceleration of the body is directly proportional to its displacement from a fixed equilibrium position and is always directed towards that equilibrium position: $a = -\\omega^2 x$.'
      },
      {
        term: 'Amplitude ($x_0$)',
        def: 'The maximum magnitude of displacement of an oscillating body from its equilibrium position.'
      },
      {
        term: 'Phase difference ($\\Delta\\phi$)',
        def: 'A measure of the fraction of a cycle by which one oscillation leads or lags another, expressed in radians ($\\Delta\\phi = \\frac{\\Delta t}{T} \\times 2\\pi$).'
      },
      {
        term: 'Damping',
        def: 'The process whereby energy is continuously dissipated from an oscillating system (usually due to resistive forces such as friction or air resistance), causing its amplitude to decrease over time.'
      },
      {
        term: 'Resonance',
        def: 'The phenomenon in which a system driven by a periodic external force oscillates with maximum amplitude (and maximum rate of energy transfer) when the driving frequency equals the natural frequency of the system.'
      }
    ],
    concepts: [
      {
        heading: 'SHM Defining Equation & Solutions ($x, v, a$)',
        body: `In free SHM with angular frequency $\\omega = 2\\pi f = \\frac{2\\pi}{T}$:
$$a = -\\omega^2 x$$
- **Graph of $a$ vs $x$:** Straight line through the origin with **negative gradient $-\\omega^2$**, bounded between $-x_0$ and $+x_0$.
- **Time-domain solutions** (if starting at $x = 0$ moving positively at $t = 0$):
  $$x = x_0\\sin(\\omega t), \\qquad v = v_0\\cos(\\omega t) = \\omega x_0\\cos(\\omega t), \\qquad a = -\\omega^2 x_0\\sin(\\omega t)$$
  *(If starting at maximum displacement $x = x_0$ at $t = 0$: use $x = x_0\\cos(\\omega t)$, $v = -\\omega x_0\\sin(\\omega t)$.)*
- **Velocity–displacement relation** (phase-independent):
  $$v = \\pm\\omega\\sqrt{x_0^2 - x^2}, \\qquad v_{\\max} = \\omega x_0 \\text{ (at } x = 0\\text{)}, \\qquad a_{\\max} = \\omega^2 x_0 \\text{ (at } x = \\pm x_0\\text{)}$$
- **Phase relationships between graphs:** $v$-$t$ leads $x$-$t$ by $\\frac{\\pi}{2}$ rad ($\\frac{T}{4}$); $a$-$t$ is in **antiphase** ($\\pi$ rad) with $x$-$t$.`
      },
      {
        heading: 'Energy Interchange in Undamped SHM',
        body: `For a mass $m$ undergoing SHM with amplitude $x_0$ and angular frequency $\\omega$:
- **Kinetic energy:**
  $$E_k = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\omega^2(x_0^2 - x^2)$$
- **Potential energy:**
  $$E_p = \\frac{1}{2}m\\omega^2 x^2$$
- **Total energy (constant):**
  $$E_{\\text{tot}} = E_k + E_p = \\frac{1}{2}m\\omega^2 x_0^2 = \\frac{1}{2}mv_{\\max}^2$$
> **Exam Tip:** On an energy-vs-$x$ graph, $E_p$ is a U-shaped parabola, $E_k$ is an inverted parabola, and $E_{\\text{tot}}$ is a horizontal line. On an energy-vs-$t$ graph, both $E_k$ and $E_p$ oscillate at **twice the frequency ($2f$)** of the SHM!`
      },
      {
        heading: 'Damping: Light, Critical & Heavy',
        body: `1. **Light (under-) damping:** System oscillates with exponentially decreasing amplitude; period stays nearly constant (slightly longer than undamped $T_0$).
2. **Critical damping:** System returns to equilibrium in the **shortest possible time without overshooting** (zero oscillation). Ideal for **car suspension systems** and analogue meters.
3. **Heavy (over-) damping:** System returns slowly to equilibrium without oscillating, taking longer than critical damping (e.g. a door closer in thick oil).`
      },
      {
        heading: 'Forced Oscillations & Resonance',
        body: `When an oscillator of natural frequency $f_0$ is driven by a periodic force of frequency $f$:
- **Resonance** occurs near $f = f_0$, producing a peak in steady-state amplitude.
- **Effect of increasing damping on the resonance curve ($A$ vs $f$):**
  1. The amplitude is **lower at all frequencies**, especially at the peak (peak flattens and broadens).
  2. The resonant peak shifts slightly to a **lower frequency** ($f_{\\text{res}} < f_0$).
- **Useful resonance:** Microwave ovens (water molecules), MRI scanners, tuning radio circuits, musical instruments.
- **Harmful resonance:** Footbridges (Millennium Bridge / Tacoma Narrows), buildings in earthquakes, rattling car panels — controlled by adding dampers or shifting $f_0$ away from driving frequencies.`
      }
    ],
    symbols: [
      { sym: '$x, x_0$', meaning: 'Displacement and amplitude', unit: '$\\text{m}$' },
      { sym: '$\\omega$', meaning: 'Angular frequency ($2\\pi f$)', unit: '$\\text{rad s}^{-1}$' },
      { sym: '$T, f$', meaning: 'Period and frequency', unit: '$\\text{s}$, $\\text{Hz}$' },
      { sym: '$v_0$', meaning: 'Maximum speed ($\\omega x_0$)', unit: '$\\text{m s}^{-1}$' },
      { sym: '$E_{\\text{tot}}$', meaning: 'Total mechanical energy of SHM', unit: '$\\text{J}$' }
    ],
    examples: [
      {
        title: 'Kinematics & Energy of a Spring-Mass Oscillator',
        prompt: 'A $0.20\\text{ kg}$ mass oscillates in SHM with amplitude $4.0\\text{ cm}$ and period $0.50\\text{ s}$. Calculate (a) its maximum acceleration, (b) its speed when $x = 2.4\\text{ cm}$, and (c) its kinetic energy at $x = 2.4\\text{ cm}$.',
        solution: `1. **Angular frequency:** $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.50} = 4\\pi = 12.57\\text{ rad s}^{-1}$.
2. **(a) Maximum acceleration:**
   $$a_{\\max} = \\omega^2 x_0 = (12.57)^2 (0.040) = 6.32\\text{ m s}^{-2}$$
3. **(b) Speed at $x = 0.024\\text{ m}$:**
   $$v = \\omega\\sqrt{x_0^2 - x^2} = 12.57\\sqrt{0.040^2 - 0.024^2} = 12.57 \\times 0.032 = 0.402\\text{ m s}^{-1}$$
4. **(c) Kinetic energy at $x = 0.024\\text{ m}$:**
   $$E_k = \\frac{1}{2}mv^2 = \\frac{1}{2}(0.20)(0.402)^2 = 0.0162\\text{ J}$$`
      },
      {
        title: 'Using Energy Ratio to Find Displacement',
        prompt: 'At what displacement (in terms of amplitude $x_0$) is the kinetic energy of a simple harmonic oscillator equal to three times its potential energy?',
        solution: `1. **Given:** $E_k = 3E_p$, and $E_k + E_p = E_{\\text{tot}} \\implies 4E_p = E_{\\text{tot}}$.
2. **Substitute SHM energy expressions:**
   $$4\\left(\\frac{1}{2}m\\omega^2 x^2\\right) = \\frac{1}{2}m\\omega^2 x_0^2$$
   $$4x^2 = x_0^2 \\implies x = \\pm\\frac{x_0}{2} = \\pm 0.50 x_0$$`
      }
    ],
    tryIt: {
      prompt: 'State two effects of increasing the damping of a forced oscillator on its amplitude–frequency resonance graph. [2m]',
      marks: 2,
      solution: `1. The amplitude of oscillation decreases at all driving frequencies, making the resonance peak lower and broader/flatter (1m).
2. The resonant frequency (frequency of maximum amplitude) shifts slightly to a lower value (1m).`
    }
  },

  // =========================================================================
  // SECTION III: WAVES
  // =========================================================================
  {
    id: 'phys-9478-10',
    code: '9478-10',
    section: 'III',
    sectionTitle: 'Waves',
    title: 'Wave Motion',
    summary: 'Introduces progressive mechanical and electromagnetic waves, wave parameters and graphs, intensity and the inverse square law, and polarisation of transverse waves via Malus’s law.',
    intuition: 'A wave is a travelling pattern of energy — like a Mexican wave in a stadium, the wave races around the arena while every spectator only bobs up and down in their own seat. No matter travels with the wave, only energy. Because a wave varies in both **space** (snapshot) and **time** (movie at one spot), always check the horizontal axis of a wave graph first: distance $x$ gives wavelength $\\lambda$; time $t$ gives period $T$.',
    definitions: [
      {
        term: 'Progressive wave',
        def: 'A disturbance that transfers energy from one place to another without any net transfer of matter.'
      },
      {
        term: 'Transverse wave',
        def: 'A wave in which the oscillations of the particles (or fields) are perpendicular to the direction of energy propagation.'
      },
      {
        term: 'Longitudinal wave',
        def: 'A wave in which the oscillations of the particles are parallel to the direction of energy propagation, forming alternate compressions and rarefactions.'
      },
      {
        term: 'Wavelength ($\\lambda$)',
        def: 'The shortest distance between two adjacent points on a wave that are oscillating in phase.'
      },
      {
        term: 'Intensity ($I$)',
        def: 'The rate of energy transfer (power) per unit cross-sectional area perpendicular to the direction of wave propagation: $I = \\frac{P}{A}$.'
      },
      {
        term: 'Polarisation',
        def: 'The process of restricting the oscillations of a transverse wave to a single direction perpendicular to the direction of wave propagation (i.e. a single plane containing the direction of wave propagation).'
      }
    ],
    concepts: [
      {
        heading: 'Wave Equation $v = f\\lambda$, Phase & Space/Time Graphs',
        body: `**Mechanical waves** (e.g. sound, water, string waves) require a material medium; **electromagnetic waves** (e.g. light, radio, X-rays) are transverse oscillations of electric and magnetic fields that travel through a vacuum at $c = 3.00 \\times 10^8\\text{ m s}^{-1}$.

**Derivation of $v = f\\lambda$:**
In one period $T$, the wave profile advances by one wavelength $\\lambda$:
$$v = \\frac{\\text{distance}}{\\text{time}} = \\frac{\\lambda}{T} = f\\lambda \\quad \\left(\\text{since } f = \\frac{1}{T}\\right)$$

**Phase difference ($\\Delta\\phi$):**
- Between two points separated by distance $\\Delta x$ along the wave: $\\Delta\\phi = \\frac{\\Delta x}{\\lambda} \\times 2\\pi$.
- Between two instants separated by $\\Delta t$ at one point: $\\Delta\\phi = \\frac{\\Delta t}{T} \\times 2\\pi$.
- **In phase:** $\\Delta\\phi = 0, 2\\pi, 4\\pi, \\dots$ ($\\Delta x = n\\lambda$).
- **Antiphase:** $\\Delta\\phi = \\pi, 3\\pi, 5\\pi, \\dots$ ($\\Delta x = (n + \\frac{1}{2})\\lambda$).

> **Exam Tip (Reading Wave Direction on a Displacement–Distance Graph):** Sketch the wave shifted slightly forward in the direction of propagation! A point where the shifted curve is *higher* is currently moving **upwards**; where it is *lower*, it is moving **downwards**.`
      },
      {
        heading: 'Transverse vs Longitudinal Wave Representations',
        body: `Both transverse and longitudinal waves can be plotted on a displacement–distance graph:
- For a **longitudinal wave** (taking right as positive displacement):
  - **Compression** (maximum pressure/density): occurs at a zero-displacement point where particles to the left are displaced right ($+$) and particles to the right are displaced left ($-$), i.e. **negative gradient** on the $y$-$x$ graph.
  - **Rarefaction** (minimum pressure/density): occurs at a zero-displacement point with **positive gradient**.`
      },
      {
        heading: 'Intensity, Amplitude & Inverse Square Law',
        body: `Since each oscillating particle has SHM energy $E \\propto A^2$, wave intensity is proportional to the **square of amplitude**:
$$I = \\frac{P}{A_{\\text{area}}} \\propto A^2$$
For an isotropic **point source** of power $P$ radiating uniformly in all directions with no absorption, the energy spreads over a sphere of surface area $4\\pi r^2$:
$$I = \\frac{P}{4\\pi r^2} \\implies I \\propto \\frac{1}{r^2} \\quad \\text{and} \\quad A \\propto \\frac{1}{r}$$
> **Exam Tip:** Doubling the distance from a point source reduces intensity to $\\frac{1}{4}$, and reduces amplitude to $\\frac{1}{2}$!`
      },
      {
        heading: 'Polarisation & Malus’s Law',
        body: `**Only transverse waves can be polarised** — longitudinal waves (like sound) oscillate parallel to propagation and cannot be restricted to a single transverse plane. Therefore, polarisation is a definitive test for transverse waves.

- When **unpolarised light** of intensity $I_{\\text{unpol}}$ passes through an ideal polariser, its transmitted intensity is **halved**: $I_0 = \\frac{1}{2}I_{\\text{unpol}}$.
- When **plane-polarised light** of amplitude $A_0$ and intensity $I_0$ passes through an analyser whose transmission axis makes an angle $\\theta$ with the light's plane of polarisation:
  - Transmitted amplitude: $A = A_0\\cos\\theta$
  - **Malus’s law** (since $I \\propto A^2$):
  $$I = I_0\\cos^2\\theta$$
  - At $\\theta = 90^\\circ$ (crossed polaroids): $I = 0$ (complete extinction).`
      }
    ],
    symbols: [
      { sym: '$\\lambda$', meaning: 'Wavelength', unit: '$\\text{m}$' },
      { sym: '$f, T$', meaning: 'Frequency and period', unit: '$\\text{Hz}$, $\\text{s}$' },
      { sym: '$v$', meaning: 'Wave speed', unit: '$\\text{m s}^{-1}$' },
      { sym: '$I$', meaning: 'Wave intensity', unit: '$\\text{W m}^{-2}$' },
      { sym: '$A$', meaning: 'Wave amplitude', unit: '$\\text{m}$ (or field unit)' },
      { sym: '$\\Delta\\phi$', meaning: 'Phase difference', unit: '$\\text{rad}$' }
    ],
    examples: [
      {
        title: 'Point Source Intensity & Amplitude Ratio',
        prompt: 'A small speaker emits sound uniformly in all directions with power $2.5\\text{ W}$. Find (a) the intensity at $4.0\\text{ m}$ from the speaker, and (b) the ratio of air-molecule oscillation amplitude at $4.0\\text{ m}$ to that at $10.0\\text{ m}$.',
        solution: `1. **(a) Intensity at $r_1 = 4.0\\text{ m}$:**
   $$I_1 = \\frac{P}{4\\pi r_1^2} = \\frac{2.5}{4\\pi (4.0)^2} = 0.0124\\text{ W m}^{-2}$$
2. **(b) Amplitude ratio:**
   Since $I \\propto A^2$ and $I \\propto \\frac{1}{r^2}$, we have $A \\propto \\frac{1}{r}$:
   $$\\frac{A_1}{A_2} = \\frac{r_2}{r_1} = \\frac{10.0}{4.0} = 2.5$$`
      },
      {
        title: 'Three Polaroids & Malus’s Law',
        prompt: 'Unpolarised light of intensity $80\\text{ W m}^{-2}$ passes sequentially through three ideal polaroids: P1 (vertical), P2 ($30^\\circ$ to vertical), and P3 (horizontal). Calculate the intensity emerging from P3.',
        solution: `1. **After P1 (unpolarised $\\to$ vertically polarised):**
   $$I_1 = \\frac{1}{2} I_{\\text{unpol}} = \\frac{1}{2}(80) = 40.0\\text{ W m}^{-2}$$
2. **After P2 (angle $\\theta_{12} = 30^\\circ$):**
   $$I_2 = I_1\\cos^2 30^\\circ = 40.0 \\times (0.8660)^2 = 30.0\\text{ W m}^{-2}$$
3. **After P3 (angle between P2 at $30^\\circ$ and P3 at $90^\\circ$ is $\\theta_{23} = 60^\\circ$):**
   $$I_3 = I_2\\cos^2 60^\\circ = 30.0 \\times (0.50)^2 = 7.50\\text{ W m}^{-2}$$`
      }
    ],
    tryIt: {
      prompt: 'A progressive wave has frequency $250\\text{ Hz}$ and speed $340\\text{ m s}^{-1}$. Calculate the phase difference (in radians) between two points on the wave separated by $0.34\\text{ m}$. [3m]',
      marks: 3,
      solution: `1. Wavelength: $\\lambda = \\frac{v}{f} = \\frac{340}{250} = 1.36\\text{ m}$ (1m).
2. Phase difference:
$$\\Delta\\phi = \\frac{\\Delta x}{\\lambda} \\times 2\\pi = \\frac{0.34}{1.36} \\times 2\\pi = \\frac{\\pi}{2}\\text{ rad} \\approx 1.57\\text{ rad}$$ (2m).`
    }
  }
];
