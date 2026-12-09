// H2 Physics (SEAB 2027 Syllabus 9478) — Topics 11 to 20
// Strictly H2 Physics 9478 content (Sections III–VI)

export const PHYSICS_MODULES_PART2 = [
  // =========================================================================
  // TOPIC 11: SUPERPOSITION
  // =========================================================================
  {
    id: 'phys-9478-11',
    code: '9478-11',
    section: 'III',
    sectionTitle: 'Waves',
    title: 'Superposition',
    summary:
      'Principle of superposition, stationary waves on strings and in air columns, diffraction, coherence, two-source interference, diffraction gratings, single-slit diffraction, and the Rayleigh criterion.',
    intuition:
      'Waves do not collide like billiard balls—they pass right through each other and simply add their displacements point by point. When two identical waves travel in opposite directions, their sum freezes into a standing wave with fixed quiet spots (nodes) and loud spots (antinodes). When coherent waves fan out from slits, the difference in path length decides whether crests meet crests (bright) or crests meet troughs (dark).',
    definitions: [
      {
        term: 'Principle of Superposition',
        def: 'When two or more waves of the same type meet at a point, the resultant displacement at that point is the vector sum of the individual displacements due to each wave.'
      },
      {
        term: 'Stationary (Standing) Wave',
        def: 'A wave formed by the superposition of two progressive waves of the same type, amplitude, frequency, and speed travelling in opposite directions, characterised by nodes of zero amplitude and antinodes of maximum amplitude with no net transfer of energy.'
      },
      {
        term: 'Coherence',
        def: 'Two wave sources are coherent if they maintain a constant phase difference between them (which requires them to have the same frequency).'
      },
      {
        term: 'Diffraction',
        def: 'The spreading of waves as they pass through an aperture or around the edge of an obstacle, most pronounced when the aperture width is comparable to the wavelength.'
      },
      {
        term: 'Rayleigh Criterion',
        def: 'Two point sources are just resolved when the central maximum of the diffraction pattern of one source falls on the first minimum of the diffraction pattern of the other source, giving $\\theta_{\\min} \\approx \\frac{\\lambda}{b}$.'
      }
    ],
    concepts: [
      {
        heading: 'Formation and Properties of Stationary Waves',
        body:
          'When a progressive wave reflects off a boundary and superposes with the incident wave, a stationary wave forms. Graphically, adding the two opposite-travelling waves at instants $t = 0, \\frac{T}{4}, \\frac{T}{2}, \\frac{3T}{4}$ shows fixed **nodes (N)** separated by $\\frac{\\lambda}{2}$ and **antinodes (A)** midway between them. All particles between two adjacent nodes oscillate **in phase**, while particles on opposite sides of a node oscillate in **antiphase** ($\\pi\\text{ rad}$ out of phase). In microwaves, sliding a metal reflector or detector between transmitter and reflector locates minima spaced by $\\frac{\\lambda}{2}$.'
      },
      {
        heading: 'Strings and Air Columns (Displacement vs Pressure)',
        body:
          'For a **stretched string** of length $L$ fixed at both ends (nodes at both ends), allowed wavelengths are $\\lambda_n = \\frac{2L}{n}$ and frequencies $f_n = n\\frac{v}{2L}$ ($n = 1, 2, 3, \\dots$). For an **open pipe** (displacement antinodes at both ends), $f_n = n\\frac{v}{2L}$ ($n = 1, 2, 3, \\dots$). For a **closed pipe** (displacement node at the closed end, displacement antinode at the open end), only odd harmonics exist: $\\lambda_n = \\frac{4L}{n}$ and $f_n = n\\frac{v}{4L}$ ($n = 1, 3, 5, \\dots$). Crucially, for longitudinal sound waves, a **displacement node is a pressure antinode** (air rushes in and out from both sides, causing maximum pressure variation) and a **displacement antinode is a pressure node** (constant atmospheric pressure). Measuring the distance $\\Delta L = \\frac{\\lambda}{2}$ between consecutive resonances in a resonance tube eliminates end-correction error and yields $\\lambda = 2\\Delta L$.'
      },
      {
        heading: 'Two-Source Interference and Young’s Double-Slit',
        body:
          'Observable interference fringes require coherent sources, waves of the same type with comparable amplitudes, and (for transverse waves) the same or non-orthogonal polarisations. For two in-phase sources, **constructive interference** occurs when path difference $\\Delta r = n\\lambda$ (phase difference $2n\\pi$), and **destructive interference** occurs when $\\Delta r = (n + \\frac{1}{2})\\lambda$ (phase difference $(2n+1)\\pi$). For Young’s double-slit with slit separation $a$, screen distance $D \\gg a$, and small angles ($\\sin\\theta \\approx \\tan\\theta \\approx \\theta$), the fringe separation is $$x = \\frac{\\lambda D}{a} \\quad \\Longleftrightarrow \\quad \\frac{ax}{D} = \\lambda.$$'
      },
      {
        heading: 'Diffraction Grating',
        body:
          'A diffraction grating has many closely spaced slits of separation $a = \\frac{1}{N}$ (where $N$ is lines per metre). Path difference between adjacent slits is $a\\sin\\theta$, producing sharp, bright principal maxima whenever $$a\\sin\\theta = n\\lambda \\quad (n = 0, 1, 2, \\dots).$$ Because $\\sin\\theta \\le 1$, the highest observable order is the largest integer $n_{\\max} \\le \\frac{a}{\\lambda}$. More illuminated slits make the maxima sharper and brighter because even a tiny deviation from $a\\sin\\theta = n\\lambda$ causes complete destructive interference across the many slits.'
      },
      {
        heading: 'Single-Slit Diffraction and the Rayleigh Criterion',
        body:
          'Monochromatic light passing through a single slit of width $b$ produces a broad central maximum flanked by narrower, much dimmer secondary maxima. Dividing the slit into two halves whose rays differ in path by $\\frac{\\lambda}{2}$ gives the **first minimum** at $$b\\sin\\theta = \\lambda.$$ For small angles, $\\theta \\approx \\frac{\\lambda}{b}$, so the central maximum has angular width $2\\theta \\approx \\frac{2\\lambda}{b}$. By the **Rayleigh criterion**, two distant point objects with angular separation $\\alpha$ are resolved by an aperture of width $b$ only if $\\alpha \\ge \\theta_{\\min} \\approx \\frac{\\lambda}{b}$.'
      }
    ],
    symbols: [
      { sym: '$\\lambda$', meaning: 'Wavelength', unit: '$\\text{m}$' },
      { sym: '$a$', meaning: 'Slit separation (double-slit or grating spacing)', unit: '$\\text{m}$' },
      { sym: '$x$', meaning: 'Fringe separation on screen', unit: '$\\text{m}$' },
      { sym: '$D$', meaning: 'Distance from slits to screen', unit: '$\\text{m}$' },
      { sym: '$b$', meaning: 'Single-slit width or aperture diameter', unit: '$\\text{m}$' },
      { sym: '$\\theta$', meaning: 'Angular position / minimum resolvable angle', unit: '$\\text{rad}$ or $^\\circ$' }
    ],
    examples: [
      {
        title: 'Resonance Tube & End Correction',
        prompt:
          'A tuning fork of frequency $512\\text{ Hz}$ is held above a vertical tube partially filled with water. The first resonance occurs when the air column length is $15.8\\text{ cm}$ and the second resonance occurs at $49.0\\text{ cm}$. Find (a) the speed of sound in air and (b) the end correction $c$.',
        solution:
          '(a) Between consecutive resonances (fundamental $L_1 + c = \\frac{\\lambda}{4}$ and third harmonic $L_2 + c = \\frac{3\\lambda}{4}$), the difference removes the end correction:\n$$L_2 - L_1 = \\frac{\\lambda}{2} \\implies \\lambda = 2(0.490 - 0.158) = 0.664\\text{ m}.$$\nUsing $v = f\\lambda$:\n$$v = 512 \\times 0.664 = 340\\text{ m s}^{-1}.$$\n(b) From $L_1 + c = \\frac{\\lambda}{4}$:\n$$c = \\frac{0.664}{4} - 0.158 = 0.166 - 0.158 = 0.008\\text{ m} = 0.8\\text{ cm}.$$'
      },
      {
        title: 'Diffraction Grating Maximum Order',
        prompt:
          'Monochromatic light of wavelength $589\\text{ nm}$ is incident normally on a diffraction grating having $600\\text{ lines mm}^{-1}$. Determine (a) the angle of the second-order maximum and (b) the total number of bright maxima observed on a semicircular screen.',
        solution:
          '(a) Slit separation:\n$$a = \\frac{1\\text{ mm}}{600} = \\frac{10^{-3}}{600} = 1.667 \\times 10^{-6}\\text{ m}.$$\nFor $n = 2$:\n$$\\sin\\theta_2 = \\frac{2\\lambda}{a} = \\frac{2 \\times 589 \\times 10^{-9}}{1.667 \\times 10^{-6}} = 0.7068 \\implies \\theta_2 = 45.0^\\circ.$$\n(b) Maximum order satisfies $n \\le \\frac{a}{\\lambda} = \\frac{1.667 \\times 10^{-6}}{589 \\times 10^{-9}} = 2.83$, so $n_{\\max} = 2$.\nCounting $n = -2, -1, 0, +1, +2$, the total number of bright maxima is $2(2) + 1 = 5$.'
      }
    ],
    tryIt: {
      prompt:
        'Two car headlights separated by $1.40\\text{ m}$ emit light of wavelength $550\\text{ nm}$. Assuming an eye pupil diameter of $4.0\\text{ mm}$, estimate the maximum distance at which the headlights can just be resolved according to the Rayleigh criterion.',
      marks: 3,
      solution:
        'Minimum resolvable angular separation:\n$$\\theta_{\\min} \\approx \\frac{\\lambda}{b} = \\frac{550 \\times 10^{-9}}{4.0 \\times 10^{-3}} = 1.375 \\times 10^{-4}\\text{ rad}.$$\nFor small angles, $\\theta_{\\min} \\approx \\frac{s}{L}$, where $s = 1.40\\text{ m}$:\n$$L = \\frac{s}{\\theta_{\\min}} = \\frac{1.40}{1.375 \\times 10^{-4}} = 1.02 \\times 10^4\\text{ m} \\approx 10.2\\text{ km}.$$'
    }
  },

  // =========================================================================
  // TOPIC 12: TEMPERATURE AND IDEAL GASES
  // =========================================================================
  {
    id: 'phys-9478-12',
    code: '9478-12',
    section: 'IV',
    sectionTitle: 'Thermal Physics',
    title: 'Temperature and Ideal Gases',
    summary:
      'Thermodynamic temperature scale, absolute zero, the ideal gas equation of state, kinetic theory assumptions, derivation of $pV = \\frac{1}{3}Nm\\langle c^2\\rangle$, and mean translational kinetic energy.',
    intuition:
      'Gas pressure is simply the relentless hailstorm of trillions of tiny molecules bouncing off the container walls. Raise the temperature and the molecules zip around faster—hitting the walls both harder and more often. That is why thermodynamic temperature is nothing more than a direct measure of the average translational kinetic energy per molecule.',
    definitions: [
      {
        term: 'Thermodynamic (Kelvin) Temperature Scale',
        def: 'An absolute temperature scale that does not depend on the thermometric property of any particular substance, with zero set at absolute zero ($0\\text{ K}$), the theoretical temperature at which a system has minimum internal energy.'
      },
      {
        term: 'Ideal Gas',
        def: 'A theoretical gas that obeys the equation of state $pV = nRT$ (or $pV = NkT$) at all pressures, volumes, and temperatures.'
      },
      {
        term: 'Avogadro Constant ($N_A$)',
        def: 'The number of elementary entities (atoms or molecules) in one mole of a substance, $N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$.'
      },
      {
        term: 'Root-Mean-Square Speed ($c_{\\text{rms}}$)',
        def: 'The square root of the mean of the squared speeds of all molecules in a gas: $c_{\\text{rms}} = \\sqrt{\\langle c^2 \\rangle}$.'
      }
    ],
    concepts: [
      {
        heading: 'Thermodynamic Temperature and the Kelvin Scale',
        body:
          'Empirical scales (like mercury-in-glass) vary slightly with the chosen substance. The **thermodynamic scale** is substance-independent and linked to the Celsius scale by $$T / \\text{K} = \\theta / ^\\circ\\text{C} + 273.15.$$ Note that a temperature *difference* has the same numerical value in both scales ($\\Delta T / \\text{K} = \\Delta \\theta / ^\\circ\\text{C}$), and $0\\text{ K}$ ($-273.15^\\circ\\text{C}$) is **absolute zero**, where an ideal gas would exert zero pressure and molecules have minimum kinetic energy.'
      },
      {
        heading: 'Equation of State of an Ideal Gas',
        body:
          'For $n$ moles containing $N = nN_A$ molecules, the macroscopic and microscopic forms of the ideal gas law are $$pV = nRT = NkT,$$ where $R = 8.31\\text{ J K}^{-1}\\text{ mol}^{-1}$ is the molar gas constant and $k = \\frac{R}{N_A} = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$ is the Boltzmann constant, so $Nk = nR$. Always convert $T$ to kelvin, $p$ to pascals, and $V$ to $\\text{m}^3$ before substituting.'
      },
      {
        heading: 'Kinetic Theory Assumptions',
        body:
          'To model an ideal gas microscopically we assume: (1) a large number of identical molecules in continuous, random motion; (2) the **total volume of the molecules is negligible** compared to the volume of the container; (3) **no intermolecular forces** act except during collisions (so microscopic PE $= 0$); (4) all collisions with the walls and between molecules are **perfectly elastic**; and (5) the **duration of each collision is negligible** compared to the time between collisions.'
      },
      {
        heading: 'Derivation of $pV = \\frac{1}{3}Nm\\langle c^2\\rangle$',
        body:
          'Consider $N$ molecules of mass $m$ in a cube of side $L$ (volume $V = L^3$). A molecule with $x$-velocity $c_x$ hits a face of area $L^2$ elastically, experiencing momentum change $\\Delta p_x = -2mc_x$ (so it imparts $+2mc_x$ to the wall). Time between consecutive hits on the same face is $\\Delta t = \\frac{2L}{c_x}$, giving average force $F_i = \\frac{2mc_x}{2L/c_x} = \\frac{mc_x^2}{L}$. Summing over all $N$ molecules gives total force $F = \\frac{Nm\\langle c_x^2\\rangle}{L}$ and pressure $p = \\frac{F}{L^2} = \\frac{Nm\\langle c_x^2\\rangle}{V}$. Because motion is completely random and isotropic, $\\langle c_x^2\\rangle = \\langle c_y^2\\rangle = \\langle c_z^2\\rangle$ and $\\langle c^2\\rangle = \\langle c_x^2\\rangle + \\langle c_y^2\\rangle + \\langle c_z^2\\rangle = 3\\langle c_x^2\\rangle$, so $\\langle c_x^2\\rangle = \\frac{1}{3}\\langle c^2\\rangle$. Hence $$pV = \\frac{1}{3}Nm\\langle c^2\\rangle \\quad \\text{or} \\quad p = \\frac{1}{3}\\rho\\langle c^2\\rangle.$$'
      },
      {
        heading: 'Mean Translational Kinetic Energy and Temperature',
        body:
          'Equating $pV = \\frac{1}{3}Nm\\langle c^2\\rangle$ with $pV = NkT$ gives $$\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT.$$ Thus the mean translational kinetic energy of a gas molecule depends **only on thermodynamic temperature $T$**, independent of molecular mass. Consequently, at the same temperature, lighter molecules have a higher r.m.s. speed: $c_{\\text{rms}} = \\sqrt{\\frac{3kT}{m}} = \\sqrt{\\frac{3RT}{M_r}}$ (where $M_r$ is molar mass in $\\text{kg mol}^{-1}$).'
      }
    ],
    symbols: [
      { sym: '$p$', meaning: 'Gas pressure', unit: '$\\text{Pa}$' },
      { sym: '$V$', meaning: 'Volume of gas', unit: '$\\text{m}^3$' },
      { sym: '$T$', meaning: 'Thermodynamic temperature', unit: '$\\text{K}$' },
      { sym: '$n$', meaning: 'Amount of substance', unit: '$\\text{mol}$' },
      { sym: '$k$', meaning: 'Boltzmann constant ($1.38 \\times 10^{-23}$)', unit: '$\\text{J K}^{-1}$' },
      { sym: '$\\langle c^2 \\rangle$', meaning: 'Mean-square speed of molecules', unit: '$\\text{m}^2\\text{ s}^{-2}$' }
    ],
    examples: [
      {
        title: 'Ideal Gas Mixing Between Two Cylinders',
        prompt:
          'Cylinder A of volume $2.0 \\times 10^{-3}\\text{ m}^3$ contains helium at $3.0 \\times 10^5\\text{ Pa}$ and $300\\text{ K}$. Cylinder B of volume $4.0 \\times 10^{-3}\\text{ m}^3$ contains helium at $1.5 \\times 10^5\\text{ Pa}$ and $300\\text{ K}$. A valve connecting them is opened while temperature stays constant at $300\\text{ K}$. Find the final pressure.',
        solution:
          'Total number of moles is conserved ($n_{\\text{total}} = n_A + n_B$). Since $T$ is constant, $pV = nRT \\propto n$:\n$$p_f (V_A + V_B) = p_A V_A + p_B V_B$$\n$$p_f (2.0 + 4.0) \\times 10^{-3} = (3.0 \\times 10^5)(2.0 \\times 10^{-3}) + (1.5 \\times 10^5)(4.0 \\times 10^{-3})$$\n$$6.0 \\times 10^{-3} p_f = 600 + 600 = 1200 \\implies p_f = 2.0 \\times 10^5\\text{ Pa}.$$'
      },
      {
        title: 'Mean Translational KE and r.m.s. Speed of Nitrogen',
        prompt:
          'Calculate (a) the mean translational kinetic energy and (b) the r.m.s. speed of a nitrogen molecule ($\\text{N}_2$, molar mass $28.0\\text{ g mol}^{-1}$) at $27.0^\\circ\\text{C}$.',
        solution:
          'Convert temperature to kelvin: $T = 27.0 + 273.15 = 300.15\\text{ K}$.\n(a) Mean translational kinetic energy:\n$$\\langle E_k \\rangle = \\frac{3}{2}kT = \\frac{3}{2}(1.38 \\times 10^{-23})(300.15) = 6.21 \\times 10^{-21}\\text{ J}.$$\n(b) Mass of one $\\text{N}_2$ molecule:\n$$m = \\frac{28.0 \\times 10^{-3}}{6.02 \\times 10^{23}} = 4.651 \\times 10^{-26}\\text{ kg}.$$\nFrom $\\frac{1}{2}m\\langle c^2\\rangle = 6.21 \\times 10^{-21}\\text{ J}$:\n$$c_{\\text{rms}} = \\sqrt{\\frac{2(6.21 \\times 10^{-21})}{4.651 \\times 10^{-26}}} = 517\\text{ m s}^{-1}.$$'
      }
    ],
    tryIt: {
      prompt:
        'A rigid tank holds an ideal gas at $20^\\circ\\text{C}$ and $1.20 \\times 10^5\\text{ Pa}$. To what temperature (in $^\\circ\\text{C}$) must the gas be heated so that the r.m.s. speed of its molecules increases by $10\\%$?',
      marks: 3,
      solution:
        'Since $c_{\\text{rms}} \\propto \\sqrt{T}$, increasing $c_{\\text{rms}}$ by $10\\%$ means $\\frac{c_2}{c_1} = 1.10$, so:\n$$\\frac{T_2}{T_1} = (1.10)^2 = 1.21.$$\nWith $T_1 = 20 + 273.15 = 293.15\\text{ K}$:\n$$T_2 = 1.21 \\times 293.15 = 354.7\\text{ K}.$$\nIn Celsius: $\\theta_2 = 354.7 - 273.15 = 81.6^\\circ\\text{C}$ (approx. $82^\\circ\\text{C}$).'
    }
  },

  // =========================================================================
  // TOPIC 13: THERMODYNAMIC SYSTEMS
  // =========================================================================
  {
    id: 'phys-9478-13',
    code: '9478-13',
    section: 'IV',
    sectionTitle: 'Thermal Physics',
    title: 'Thermodynamic Systems',
    summary:
      'Internal energy, thermal equilibrium and the Zeroth Law, work done by/on a gas, the First Law of Thermodynamics ($\\Delta U = Q + W$), specific heat capacity, and specific latent heat.',
    intuition:
      'Think of internal energy $U$ as a system’s energy bank account: you can top it up either by heating it ($Q > 0$) or by squeezing it with mechanical work ($W > 0$). During a change of state like melting ice, the thermometer stalls because every joule of heat goes into breaking intermolecular bonds (raising microscopic PE) rather than speeding up the molecules (microscopic KE).',
    definitions: [
      {
        term: 'Internal Energy ($U$)',
        def: 'The sum of the random distribution of microscopic kinetic energies and microscopic potential energies of all the particles in a system.'
      },
      {
        term: 'Thermal Equilibrium',
        def: 'The state reached by two bodies in thermal contact when there is no net transfer of thermal energy between them, meaning they are at the same temperature.'
      },
      {
        term: 'Zeroth Law of Thermodynamics',
        def: 'If body A is in thermal equilibrium with body C, and body B is also in thermal equilibrium with body C, then body A and body B are in thermal equilibrium with each other (establishing temperature as a well-defined property).'
      },
      {
        term: 'First Law of Thermodynamics',
        def: 'The increase in internal energy of a system is equal to the sum of the thermal energy supplied to the system and the work done on the system: $\\Delta U = Q + W$.'
      },
      {
        term: 'Specific Heat Capacity ($c$) & Specific Latent Heat ($l$)',
        def: 'Specific heat capacity is the thermal energy required per unit mass to raise the temperature of a substance by $1\\text{ K}$ without change of state ($Q = mc\\Delta T$). Specific latent heat of fusion ($l_f$) or vaporisation ($l_v$) is the thermal energy required per unit mass to change a substance from solid to liquid or liquid to gas at constant temperature ($Q = ml$).'
      }
    ],
    concepts: [
      {
        heading: 'Internal Energy of Ideal Gases vs Real Substances',
        body:
          'For any substance, $U = E_{k,\\text{micro}} + E_{p,\\text{micro}}$, and thermodynamic temperature $T$ is directly proportional to the mean microscopic kinetic energy. For an **ideal gas**, intermolecular forces are zero, so $E_{p,\\text{micro}} = 0$ and internal energy depends **only on $T$** (for a monatomic ideal gas, $U = \\frac{3}{2}NkT = \\frac{3}{2}nRT$). For solids and liquids, intermolecular PE is significant and changes dramatically during phase transitions.'
      },
      {
        heading: 'Work Done and the First Law Sign Convention',
        body:
          'When a gas expands by $\\Delta V$ against external pressure $p$, the work done **by** the gas is $W_{\\text{by}} = p\\Delta V$ (area under the $p$-$V$ graph). In SEAB 9478, the First Law is written $$\\Delta U = Q + W,$$ where $Q$ is heating supplied **to** the system ($Q > 0$ heated, $Q < 0$ cooled) and $W$ is work done **on** the system ($W = -p\\Delta V$: $W > 0$ when compressed, $W < 0$ when expanding). For any complete **cyclic process**, the system returns to its initial state so $\\Delta U_{\\text{cycle}} = 0$ and $Q_{\\text{net}} = -W_{\\text{net}}$ (net heat absorbed equals net work done *by* the gas, equal to the enclosed loop area).'
      },
      {
        heading: 'Special Thermodynamic Processes for an Ideal Gas',
        body:
          'Four key paths on a $p$-$V$ diagram:\n- **Isobaric** (constant $p$): $W = -p\\Delta V$.\n- **Isochoric / Isovolumetric** (constant $V$): $\\Delta V = 0 \\implies W = 0$, so $\\Delta U = Q$.\n- **Isothermal** (constant $T$): $pV = \\text{constant}$, $\\Delta U = 0$, so $Q = -W$ (heat supplied equals work done by gas).\n- **Adiabatic** (no heat transfer): $Q = 0$, so $\\Delta U = W$ (rapid compression heats the gas; rapid expansion cools it).'
      },
      {
        heading: 'Phase Changes, Latent Heat, and Heating Curves',
        body:
          'During melting or boiling, temperature remains constant, so mean microscopic KE is unchanged ($\\Delta E_k = 0$). However, thermal energy $Q = ml$ increases the **microscopic potential energy** as intermolecular bonds are weakened (melting) or completely broken (vaporisation). Typically $l_v \\gg l_f$ because vaporisation completely separates molecules against intermolecular attractions **and** requires work $p\\Delta V$ to push back the atmosphere as volume expands hugely.'
      }
    ],
    symbols: [
      { sym: '$U$', meaning: 'Internal energy of the system', unit: '$\\text{J}$' },
      { sym: '$Q$', meaning: 'Thermal energy supplied to the system', unit: '$\\text{J}$' },
      { sym: '$W$', meaning: 'Work done ON the system ($-p\\Delta V$)', unit: '$\\text{J}$' },
      { sym: '$c$', meaning: 'Specific heat capacity', unit: '$\\text{J kg}^{-1}\\text{ K}^{-1}$' },
      { sym: '$l_f, l_v$', meaning: 'Specific latent heat of fusion / vaporisation', unit: '$\\text{J kg}^{-1}$' }
    ],
    examples: [
      {
        title: 'First Law in an Isobaric Expansion',
        prompt:
          'An ideal gas expands isobarically at $2.0 \\times 10^5\\text{ Pa}$ from $1.5 \\times 10^{-3}\\text{ m}^3$ to $4.0 \\times 10^{-3}\\text{ m}^3$ while absorbing $1200\\text{ J}$ of thermal energy. Find (a) the work done on the gas and (b) the change in internal energy.',
        solution:
          '(a) Since the gas expands, $\\Delta V = (4.0 - 1.5) \\times 10^{-3} = +2.5 \\times 10^{-3}\\text{ m}^3$.\nWork done **on** the gas:\n$$W = -p\\Delta V = -(2.0 \\times 10^5)(2.5 \\times 10^{-3}) = -500\\text{ J}.$$\n(b) By the First Law $\\Delta U = Q + W$:\n$$\\Delta U = (+1200) + (-500) = +700\\text{ J}.$$\nThe internal energy (and hence temperature) increases.'
      },
      {
        title: 'Specific Latent Heat & Internal Energy of Steam',
        prompt:
          'When $1.00\\text{ kg}$ of water at $100^\\circ\\text{C}$ boils into steam at atmospheric pressure ($1.01 \\times 10^5\\text{ Pa}$), its volume increases from $1.00 \\times 10^{-3}\\text{ m}^3$ to $1.67\\text{ m}^3$. Given $l_v = 2.26 \\times 10^6\\text{ J kg}^{-1}$, calculate the increase in internal energy.',
        solution:
          'Thermal energy supplied: $Q = ml_v = 1.00 \\times 2.26 \\times 10^6 = +2.26 \\times 10^6\\text{ J}$.\nWork done **on** the water/steam:\n$$W = -p\\Delta V = -(1.01 \\times 10^5)(1.67 - 0.001) = -1.69 \\times 10^5\\text{ J}.$$\nBy the First Law:\n$$\\Delta U = Q + W = 2.26 \\times 10^6 - 0.169 \\times 10^6 = +2.09 \\times 10^6\\text{ J}.$$\nMost of $Q$ increases microscopic potential energy, while $1.69 \\times 10^5\\text{ J}$ does work expanding against the atmosphere.'
      }
    ],
    tryIt: {
      prompt:
        'An ideal gas undergoes a closed cycle $A \\to B \\to C \\to A$. Along $A \\to B$ it expands at constant pressure $4.0 \\times 10^5\\text{ Pa}$ from $1.0 \\times 10^{-3}\\text{ m}^3$ to $3.0 \\times 10^{-3}\\text{ m}^3$. Along $B \\to C$ it cools at constant volume to $1.0 \\times 10^5\\text{ Pa}$. Along $C \\to A$ it is compressed back to $A$ along a straight line on the $p$-$V$ graph. Find the net thermal energy supplied to the gas over one complete cycle.',
      marks: 3,
      solution:
        'For a complete cycle, $\\Delta U = 0$, so $Q_{\\text{net}} = -W_{\\text{net}} = W_{\\text{by,net}}$ (area of triangle $ABC$, clockwise so net work is done BY the gas).\nBase $\\Delta V = (3.0 - 1.0) \\times 10^{-3} = 2.0 \\times 10^{-3}\\text{ m}^3$, height $\\Delta p = (4.0 - 1.0) \\times 10^5 = 3.0 \\times 10^5\\text{ Pa}$.\n$$Q_{\\text{net}} = \\frac{1}{2} \\Delta p \\Delta V = \\frac{1}{2}(3.0 \\times 10^5)(2.0 \\times 10^{-3}) = +300\\text{ J}.$$'
    }
  },

  // =========================================================================
  // TOPIC 14: ELECTRIC FIELDS
  // =========================================================================
  {
    id: 'phys-9478-14',
    code: '9478-14',
    section: 'V',
    sectionTitle: 'Electricity and Magnetism',
    title: 'Electric Fields',
    summary:
      'Coulomb’s law, electric field strength and potential of point charges, potential gradient, uniform parallel-plate fields, projectile motion of charges, capacitance, and energy stored in a capacitor.',
    intuition:
      'Electric fields work just like gravitational fields, except charges come in two signs—so they can both attract and repel. Potential $V$ is the electrical "altitude" per unit positive charge, and the electric field $E = -dV/dr$ always points straight downhill. A capacitor is simply a pair of parallel plates that stores separated charge like a stretched spring stores energy.',
    definitions: [
      {
        term: 'Coulomb’s Law',
        def: 'The electrostatic force between two point charges is directly proportional to the product of their charges and inversely proportional to the square of the distance between them: $F = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}$.'
      },
      {
        term: 'Electric Field Strength ($E$)',
        def: 'The electric force per unit positive test charge placed at that point: $E = \\frac{F}{q}$.'
      },
      {
        term: 'Electric Potential ($V$)',
        def: 'The work done per unit positive charge by an external agent in bringing a small test charge from infinity to that point (without change in kinetic energy): $V = \\frac{U_E}{q}$.'
      },
      {
        term: 'Capacitance ($C$)',
        def: 'The ratio of the charge stored on one plate of a capacitor to the potential difference across the plates: $C = \\frac{Q}{V}$ (unit: farad, $1\\text{ F} = 1\\text{ C V}^{-1}$).'
      }
    ],
    concepts: [
      {
        heading: 'Point Charges: Force, Field, Potential, and Energy',
        body:
          'For point charges in free space ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ F m}^{-1}$), the inverse-square vector quantities are $$F = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}, \\qquad E = \\frac{Q}{4\\pi\\varepsilon_0 r^2},$$ while the scalar potential and electric potential energy (taking $V = 0$ at $r = \\infty$) are $$V = \\frac{Q}{4\\pi\\varepsilon_0 r}, \\qquad U_E = qV = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r}.$$ Always include the signs of $Q_1, Q_2$ in $V$ and $U_E$: like charges have positive $U_E$ (repulsive), opposite charges have negative $U_E$ (attractive). For multiple charges, add $E$ as vectors and $V$ algebraically.'
      },
      {
        heading: 'Potential Gradient and Equipotentials',
        body:
          'Electric field strength equals the negative of the potential gradient: $$E = -\\frac{dV}{dr}.$$ The minus sign means $E$ points in the direction of **decreasing electric potential**. Equipotential surfaces are always perpendicular to electric field lines, and no work is done when moving a charge along an equipotential surface.'
      },
      {
        heading: 'Uniform Electric Field & Motion of Charged Particles',
        body:
          'Between two large parallel plates separated by distance $d$ with potential difference $\\Delta V$, the field is uniform (ignoring edge fringing): $$E = \\frac{\\Delta V}{d}.$$ A particle of charge $q$ and mass $m$ experiences constant force $F = qE$ and constant acceleration $a = \\frac{qE}{m}$. If it enters perpendicularly to the field with speed $v_x$, its horizontal velocity stays constant ($x = v_x t$) while its vertical displacement is $y = \\frac{1}{2}\\frac{qE}{m}t^2$—tracing a **parabolic path** just like a projectile in uniform gravity.'
      },
      {
        heading: 'Capacitance and Energy Stored in a Capacitor',
        body:
          'Charging a capacitor of capacitance $C = \\frac{Q}{V}$ transfers charge incrementally against a rising potential difference $V(q) = \\frac{q}{C}$. The work done by the supply equals the **area under the $V$-$Q$ graph** (a triangle of base $Q$ and height $V$): $$U = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}.$$ Note the classic energy result: a constant-e.m.f. battery does work $W_{\\text{batt}} = QV$ to charge a capacitor, so exactly half ($\\frac{1}{2}QV$) is stored in the electric field and the other half is dissipated as heat in the circuit resistance.'
      }
    ],
    symbols: [
      { sym: '$\\varepsilon_0$', meaning: 'Permittivity of free space ($8.85 \\times 10^{-12}$)', unit: '$\\text{F m}^{-1}$' },
      { sym: '$E$', meaning: 'Electric field strength', unit: '$\\text{N C}^{-1}$ or $\\text{V m}^{-1}$' },
      { sym: '$V$', meaning: 'Electric potential / potential difference', unit: '$\\text{V}$ ($\\text{J C}^{-1}$)' },
      { sym: '$U_E$', meaning: 'Electric potential energy', unit: '$\\text{J}$' },
      { sym: '$C$', meaning: 'Capacitance', unit: '$\\text{F}$ ($\\text{C V}^{-1}$)' }
    ],
    examples: [
      {
        title: 'Electron Deflection in a Uniform Electric Field',
        prompt:
          'An electron enters horizontally at $2.0 \\times 10^7\\text{ m s}^{-1}$ midway between two horizontal parallel plates of length $8.0\\text{ cm}$ separated by $2.0\\text{ cm}$. A p.d. of $400\\text{ V}$ is applied with the upper plate positive. Find the vertical deflection of the electron as it exits the plates.',
        solution:
          'Electric field between plates (pointing downward): $E = \\frac{\\Delta V}{d} = \\frac{400}{0.020} = 2.0 \\times 10^4\\text{ V m}^{-1}$.\nUpward acceleration of the electron ($q = -e$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$):\n$$a = \\frac{eE}{m_e} = \\frac{(1.60 \\times 10^{-19})(2.0 \\times 10^4)}{9.11 \\times 10^{-31}} = 3.51 \\times 10^{15}\\text{ m s}^{-2}.$$\nTime spent between plates: $t = \\frac{L}{v_x} = \\frac{0.080}{2.0 \\times 10^7} = 4.0 \\times 10^{-9}\\text{ s}$.\nVertical deflection:\n$$y = \\frac{1}{2}at^2 = \\frac{1}{2}(3.51 \\times 10^{15})(4.0 \\times 10^{-9})^2 = 2.81 \\times 10^{-2}\\text{ m}.$$\nWAIT: half the plate spacing is $1.0\\text{ cm} = 0.010\\text{ m}$! Since $y = 2.81\\text{ cm} > 1.0\\text{ cm}$, the electron actually **hits the upper plate** before exiting. (Checking whether $y < d/2$ is a classic exam trap!)'
      },
      {
        title: 'Energy Stored in a Capacitor',
        prompt:
          'A $470\\,\\mu\\text{F}$ capacitor is charged to $12.0\\text{ V}$. Calculate (a) the charge stored on one plate, (b) the energy stored, and (c) the energy dissipated if it is then partially discharged until the p.d. drops to $6.0\\text{ V}$.',
        solution:
          '(a) Charge stored: $Q = CV = (470 \\times 10^{-6})(12.0) = 5.64 \\times 10^{-3}\\text{ C} = 5.64\\text{ mC}$.\n(b) Initial energy stored:\n$$U_1 = \\frac{1}{2}CV_1^2 = \\frac{1}{2}(470 \\times 10^{-6})(12.0)^2 = 3.38 \\times 10^{-2}\\text{ J} = 33.8\\text{ mJ}.$$\n(c) Final energy at $6.0\\text{ V}$: $U_2 = \\frac{1}{2}(470 \\times 10^{-6})(6.0)^2 = 8.46\\text{ mJ}$ (one quarter of $U_1$).\nEnergy dissipated $= U_1 - U_2 = 33.8 - 8.46 = 25.4\\text{ mJ}$.'
      }
    ],
    tryIt: {
      prompt:
        'Two point charges $+4.0\\,\\mu\\text{C}$ and $-1.0\\,\\mu\\text{C}$ are placed $0.30\\text{ m}$ apart along a straight line. Find the distance from the $+4.0\\,\\mu\\text{C}$ charge (between the two charges) where the resultant electric potential is zero.',
      marks: 3,
      solution:
        'Let the zero-potential point be at distance $x$ from $+4.0\\,\\mu\\text{C}$ and $(0.30 - x)$ from $-1.0\\,\\mu\\text{C}$.\n$$V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{+4.0 \\times 10^{-6}}{x} + \\frac{-1.0 \\times 10^{-6}}{0.30 - x}\\right) = 0$$\n$$\\frac{4.0}{x} = \\frac{1.0}{0.30 - x} \\implies 4.0(0.30 - x) = x \\implies 1.20 = 5x \\implies x = 0.24\\text{ m}.$$'
    }
  },

  // =========================================================================
  // TOPIC 15: CURRENTS
  // =========================================================================
  {
    id: 'phys-9478-15',
    code: '9478-15',
    section: 'V',
    sectionTitle: 'Electricity and Magnetism',
    title: 'Currents',
    summary:
      'Electric current, drift velocity $I = nAvq$, potential difference vs e.m.f., electrical power, sinusoidal alternating current, r.m.s. values, mean a.c. power, and half-wave rectification.',
    intuition:
      'Think of electric current like traffic on a highway: the total flow depends on how many cars pack each metre ($nA$), how fast they crawl ($v$), and what each carries ($q$). For alternating current, the voltage swings symmetrically between positive and negative—so its simple average is zero, yet it still heats a resistor steadily; the r.m.s. value tells you the exact equivalent d.c. voltage that delivers the same heating power.',
    definitions: [
      {
        term: 'Electric Current ($I$)',
        def: 'The rate of flow of electric charge past a cross-section: $I = \\frac{dQ}{dt}$ (for steady current, $I = \\frac{Q}{t}$).'
      },
      {
        term: 'Potential Difference ($V$)',
        def: 'The amount of electrical energy converted to other forms of energy per unit charge passing between two points: $V = \\frac{W}{Q}$.'
      },
      {
        term: 'Electromotive Force (e.m.f., $E$)',
        def: 'The amount of non-electrical energy (e.g. chemical or mechanical) converted to electrical energy per unit charge driven completely around a circuit: $E = \\frac{W}{Q}$.'
      },
      {
        term: 'Root-Mean-Square (r.m.s.) Value of an Alternating Current',
        def: 'The value of a steady direct current that would dissipate thermal energy in a given resistor at the same average rate as the alternating current.'
      }
    ],
    concepts: [
      {
        heading: 'Microscopic Model of Current: $I = nAvq$',
        body:
          'Consider a conductor of cross-sectional area $A$ containing charge carriers of charge $q$, number density $n$ (carriers per unit volume), moving at mean drift velocity $v$. In time $\\Delta t$, all carriers within a cylinder of length $v\\Delta t$ and volume $Av\\Delta t$ cross a given plane. Total charge crossing is $\\Delta Q = (nAv\\Delta t)q$, so $$I = \\frac{\\Delta Q}{\\Delta t} = nAvq.$$ In metals, $n \\sim 10^{28}\\text{ m}^{-3}$ is enormous, so drift velocity $v$ is typically only fractions of a millimetre per second—even though the electric field propagates at nearly the speed of light.'
      },
      {
        heading: 'e.m.f., Potential Difference, and Electrical Power',
        body:
          'While both e.m.f. and p.d. are measured in volts ($\\text{J C}^{-1}$), **e.m.f.** describes energy converted *into* electrical energy by a source, whereas **p.d.** describes electrical energy converted *into other forms* (heat, light, mechanical work) across a load. The rate of energy transfer is electrical power: $$P = VI = I^2R = \\frac{V^2}{R}.$$'
      },
      {
        heading: 'Sinusoidal Alternating Current and r.m.s. Values',
        body:
          'A sinusoidal a.c. current or voltage is described by $$I = I_0 \\sin(\\omega t), \\qquad V = V_0 \\sin(\\omega t),$$ where $\\omega = 2\\pi f = \\frac{2\\pi}{T}$ is the angular frequency and $I_0, V_0$ are the peak values. Instantaneous power in a resistor $R$ is $P(t) = I_0^2 R \\sin^2(\\omega t) = P_{\\max}\\sin^2(\\omega t)$. Because $\\sin^2(\\omega t) = \\frac{1}{2}(1 - \\cos 2\\omega t)$ oscillates symmetrically between $0$ and $1$, its time average is $\\frac{1}{2}$, so $$\\langle P \\rangle = \\frac{1}{2}P_{\\max} = \\frac{1}{2}I_0^2 R = I_{\\text{rms}}^2 R.$$ Comparing terms yields the sinusoidal r.m.s. relations: $$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}, \\qquad V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}, \\qquad \\langle P \\rangle = I_{\\text{rms}}V_{\\text{rms}}.$$ (Warning: $\\frac{1}{\\sqrt{2}}$ applies *only* to sinusoidal waveforms; for square or rectified waves, integrate or average $I^2(t)$ over one full period!)'
      },
      {
        heading: 'Half-Wave Rectification with a Single Diode',
        body:
          'Placing a single ideal diode in series with a load resistor $R$ allows current to pass only during the positive half-cycle and blocks it during the negative half-cycle. The output is pulsating unidirectional current (half-wave rectified). Because power is zero for half of every period, the mean power is halved compared to unrectified a.c.: $\\langle P \\rangle_{\\text{half}} = \\frac{1}{4}P_{\\max}$, giving $I_{\\text{rms,half}} = \\frac{I_0}{2}$ and $V_{\\text{rms,half}} = \\frac{V_0}{2}$.'
      }
    ],
    symbols: [
      { sym: '$n$', meaning: 'Number density of charge carriers', unit: '$\\text{m}^{-3}$' },
      { sym: '$v$', meaning: 'Mean drift velocity of charge carriers', unit: '$\\text{m s}^{-1}$' },
      { sym: '$I_0, V_0$', meaning: 'Peak alternating current / voltage', unit: '$\\text{A}, \\text{V}$' },
      { sym: '$I_{\\text{rms}}, V_{\\text{rms}}$', meaning: 'Root-mean-square current / voltage', unit: '$\\text{A}, \\text{V}$' },
      { sym: '$\\omega$', meaning: 'Angular frequency ($2\\pi f$)', unit: '$\\text{rad s}^{-1}$' }
    ],
    examples: [
      {
        title: 'Drift Velocity in a Copper Wire',
        prompt:
          'A copper wire of cross-sectional area $1.5 \\times 10^{-6}\\text{ m}^2$ carries a steady current of $4.8\\text{ A}$. Given that copper has $8.5 \\times 10^{28}$ free electrons per $\\text{m}^3$, calculate the mean drift velocity of the electrons.',
        solution:
          'Using $I = nAvq$ with $q = e = 1.60 \\times 10^{-19}\\text{ C}$:\n$$v = \\frac{I}{nAq} = \\frac{4.8}{(8.5 \\times 10^{28})(1.5 \\times 10^{-6})(1.60 \\times 10^{-19})} = 2.35 \\times 10^{-4}\\text{ m s}^{-1} = 0.24\\text{ mm s}^{-1}.$$'
      },
      {
        title: 'Sinusoidal a.c. vs Half-Wave Rectified Power',
        prompt:
          'A sinusoidal a.c. supply $V = 325\\sin(100\\pi t)\\text{ V}$ is connected across a $50\\,\\Omega$ resistor. Find (a) the frequency, (b) the r.m.s. voltage and mean power, and (c) the new r.m.s. current if an ideal diode is placed in series with the resistor.',
        solution:
          '(a) Comparing with $V = V_0\\sin(2\\pi ft)$: $2\\pi f = 100\\pi \\implies f = 50\\text{ Hz}$.\n(b) $V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}} = \\frac{325}{\\sqrt{2}} = 230\\text{ V}$.\nMean power: $\\langle P \\rangle = \\frac{V_{\\text{rms}}^2}{R} = \\frac{230^2}{50} = 1.06 \\times 10^3\\text{ W}$.\n(c) With an ideal diode (half-wave rectification), $V_{\\text{rms,half}} = \\frac{V_0}{2} = \\frac{325}{2} = 162.5\\text{ V}$.\nHence $I_{\\text{rms,half}} = \\frac{162.5}{50} = 3.25\\text{ A}$.'
      }
    ],
    tryIt: {
      prompt:
        'A periodic current is $+4.0\\text{ A}$ for $2.0\\text{ ms}$, $0\\text{ A}$ for $1.0\\text{ ms}$, and $-2.0\\text{ A}$ for $1.0\\text{ ms}$, repeating every $4.0\\text{ ms}$. Calculate the r.m.s. value of this current.',
      marks: 3,
      solution:
        'Mean of $I^2$ over one full period $T = 4.0\\text{ ms}$:\n$$\\langle I^2 \\rangle = \\frac{(4.0)^2(2.0) + (0)^2(1.0) + (-2.0)^2(1.0)}{4.0} = \\frac{32 + 0 + 4}{4.0} = 9.0\\text{ A}^2.$$\nTaking the square root:\n$$I_{\\text{rms}} = \\sqrt{9.0} = 3.0\\text{ A}.$$'
    }
  },

  // =========================================================================
  // TOPIC 16: CIRCUITS
  // =========================================================================
  {
    id: 'phys-9478-16',
    code: '9478-16',
    section: 'V',
    sectionTitle: 'Electricity and Magnetism',
    title: 'Circuits',
    summary:
      'Resistance and resistivity, $I$-$V$ characteristics, microscopic temperature dependence of metals vs semiconductors, internal resistance, potential dividers, capacitor networks, and RC charging/discharging.',
    intuition:
      'A real circuit is a balance of push (e.m.f.) and hindrance (resistance). In a metal, heating makes the atomic lattice shake harder so electrons bump more often and resistance rises; in a semiconductor, heating shakes loose vastly more free charge carriers so resistance drops. Add a capacitor in series with a resistor and charge cannot teleport—it fills or drains exponentially with a characteristic timescale $\\tau = RC$.',
    definitions: [
      {
        term: 'Electrical Resistance ($R$)',
        def: 'The ratio of the potential difference across a component to the current flowing through it: $R = \\frac{V}{I}$ (not the gradient of the $I$-$V$ graph for non-ohmic components).'
      },
      {
        term: 'Ohm’s Law',
        def: 'The current through a metallic conductor is directly proportional to the potential difference across it, provided physical conditions such as temperature remain constant.'
      },
      {
        term: 'Resistivity ($\\rho$)',
        def: 'A material property defined by $R = \\frac{\\rho l}{A}$, numerically equal to the resistance of a specimen of unit length and unit cross-sectional area (unit: $\\Omega\\text{ m}$).'
      },
      {
        term: 'Time Constant ($\\tau = RC$)',
        def: 'The time taken for the charge, current, or p.d. of a discharging capacitor in an RC circuit to fall to $\\frac{1}{e}$ ($\\approx 36.8\\%$) of its initial value (or for a charging capacitor’s charge/p.d. to reach $1 - \\frac{1}{e} \\approx 63.2\\%$ of its maximum value).'
      }
    ],
    concepts: [
      {
        heading: '$I$-$V$ Characteristics & Microscopic Resistivity',
        body:
          '- **Ohmic resistor**: straight line through origin; $R = V/I$ is constant.\n- **Filament lamp**: curve bends toward the $V$-axis at higher currents because heating increases $R$. Microscopically, in **metals**, higher temperature increases the amplitude of lattice ion vibrations, causing more frequent collisions with free electrons; drift velocity $v$ drops while $n$ stays constant, so $\\rho$ increases.\n- **NTC thermistor**: curve bends toward the $I$-axis because heating lowers $R$. Microscopically, in **semiconductors**, although lattice vibrations also increase, the **number density $n$ of charge carriers increases exponentially** with temperature, far outweighing the drop in drift velocity, so $\\rho$ decreases.\n- **Semiconductor diode**: conducts sharply above forward threshold ($\\approx 0.6\\text{ V}$) with very low resistance; blocks current in reverse bias.'
      },
      {
        heading: 'Internal Resistance and Potential Dividers',
        body:
          'A real cell with e.m.f. $E$ and internal resistance $r$ supplies terminal p.d. $$V = E - Ir = I R_{\\text{ext}}.$$ Plotting $V$ against $I$ gives a straight line with $y$-intercept $E$ and gradient $-r$. Power delivered to load $R$ is $P = \\frac{E^2 R}{(R+r)^2}$, which is **maximised when $R = r$** (maximum power transfer theorem, efficiency $= 50\\%$). In a **potential divider** with resistors $R_1, R_2$ across $V_{\\text{in}}$, $V_{\\text{out}} = \\frac{R_2}{R_1 + R_2}V_{\\text{in}}$. Replacing $R_1$ or $R_2$ with an **NTC thermistor** (resistance drops as $T$ rises) or **LDR** (resistance drops as light intensity rises) turns it into a temperature or light sensor.'
      },
      {
        heading: 'Resistors and Capacitors in Series and Parallel',
        body:
          'Resistors combine as $R_s = R_1 + R_2 + \\dots$ in series and $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$ in parallel. Capacitors obey the **opposite** algebra:\n- **Parallel** (same $V$, charges add $Q = Q_1 + Q_2$): $$C_p = C_1 + C_2 + \\dots$$\n- **Series** (same $Q$ on each plate, voltages add $V = V_1 + V_2$): $$\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$$'
      },
      {
        heading: 'RC Charging and Discharging Circuits',
        body:
          'When a charged capacitor $C$ discharges through resistor $R$, $V_C = \\frac{Q}{C} = IR = -R\\frac{dQ}{dt}$, giving exponential decay with time constant $\\tau = RC$: $$x = x_0 e^{-t/RC} \\quad (x \\text{ represents } Q, V_C, \\text{ or } I).$$ When an uncharged capacitor charges from a constant supply $V_0$ through $R$, the **charge and capacitor p.d.** rise asymptotically while the **current and resistor p.d.** decay exponentially: $$Q = Q_0\\left(1 - e^{-t/RC}\\right), \\qquad V_C = V_0\\left(1 - e^{-t/RC}\\right), \\qquad I = I_0 e^{-t/RC},$$ where $Q_0 = CV_0$ and $I_0 = \\frac{V_0}{R}$. Taking natural logs linearises decay: $\\ln x = \\ln x_0 - \\frac{t}{RC}$ (gradient $= -\\frac{1}{RC}$).'
      }
    ],
    symbols: [
      { sym: '$R$', meaning: 'Electrical resistance', unit: '$\\Omega$' },
      { sym: '$\\rho$', meaning: 'Resistivity', unit: '$\\Omega\\text{ m}$' },
      { sym: '$E, r$', meaning: 'Cell e.m.f. and internal resistance', unit: '$\\text{V}, \\Omega$' },
      { sym: '$\\tau$', meaning: 'RC time constant ($RC$)', unit: '$\\text{s}$' },
      { sym: '$C_p, C_s$', meaning: 'Equivalent parallel / series capacitance', unit: '$\\text{F}$' }
    ],
    examples: [
      {
        title: 'Internal Resistance & Maximum Power',
        prompt:
          'A battery delivers $2.0\\text{ A}$ when connected to a $5.0\\,\\Omega$ resistor and $3.0\\text{ A}$ when connected to a $3.0\\,\\Omega$ resistor. Find (a) the e.m.f. $E$ and internal resistance $r$, and (b) the maximum power this battery can deliver to an external load.',
        solution:
          '(a) Using $E = I(R + r)$:\n$$E = 2.0(5.0 + r) = 10.0 + 2.0r$$\n$$E = 3.0(3.0 + r) = 9.0 + 3.0r$$\nEquating: $10.0 + 2.0r = 9.0 + 3.0r \\implies r = 1.0\\,\\Omega$, and $E = 10.0 + 2.0(1.0) = 12.0\\text{ V}$.\n(b) Maximum power occurs when $R = r = 1.0\\,\\Omega$:\n$$P_{\\max} = \\frac{E^2}{4r} = \\frac{12.0^2}{4(1.0)} = 36\\text{ W}.$$'
      },
      {
        title: 'RC Discharging Circuit',
        prompt:
          'A $220\\,\\mu\\text{F}$ capacitor charged to $10.0\\text{ V}$ is discharged through a $50\\text{ k}\\Omega$ resistor. Calculate (a) the time constant $\\tau$, (b) the p.d. across the capacitor after $15.0\\text{ s}$, and (c) the time taken for the capacitor’s stored energy to drop to half its initial value.',
        solution:
          '(a) $\\tau = RC = (50 \\times 10^3)(220 \\times 10^{-6}) = 11.0\\text{ s}$.\n(b) $V_C = V_0 e^{-t/\\tau} = 10.0\\,e^{-15.0/11.0} = 10.0(0.2557) = 2.56\\text{ V}$.\n(c) Energy $U = \\frac{1}{2}CV_C^2 = U_0 e^{-2t/\\tau}$. Setting $U = \\frac{1}{2}U_0$:\n$$e^{-2t/\\tau} = \\frac{1}{2} \\implies \\frac{2t}{\\tau} = \\ln 2 \\implies t = \\frac{11.0 \\ln 2}{2} = 3.81\\text{ s}.$$'
      }
    ],
    tryIt: {
      prompt:
        'Two capacitors of $6.0\\,\\mu\\text{F}$ and $3.0\\,\\mu\\text{F}$ are connected in series, and this combination is connected in parallel with a $4.0\\,\\mu\\text{F}$ capacitor across a $12\\text{ V}$ supply. Find (a) the total equivalent capacitance and (b) the charge stored on the $6.0\\,\\mu\\text{F}$ capacitor.',
      marks: 3,
      solution:
        '(a) Series combination of $6.0\\,\\mu\\text{F}$ and $3.0\\,\\mu\\text{F}$:\n$$\\frac{1}{C_s} = \\frac{1}{6.0} + \\frac{1}{3.0} = \\frac{3}{6.0} \\implies C_s = 2.0\\,\\mu\\text{F}.$$\nIn parallel with $4.0\\,\\mu\\text{F}$: $C_{\\text{total}} = 2.0 + 4.0 = 6.0\\,\\mu\\text{F}$.\n(b) The series branch has $12\\text{ V}$ across it, so the charge on both series capacitors is identical:\n$$Q = C_s V = (2.0 \\times 10^{-6})(12) = 24\\,\\mu\\text{C}.$$'
    }
  },

  // =========================================================================
  // TOPIC 17: ELECTROMAGNETIC FORCES
  // =========================================================================
  {
    id: 'phys-9478-17',
    code: '9478-17',
    section: 'V',
    sectionTitle: 'Electricity and Magnetism',
    title: 'Electromagnetic Forces',
    summary:
      'Magnetic fields of currents (straight wire, circular coil, solenoid), magnetic force on conductors and moving charges, parallel-wire forces, circular motion in uniform $B$-fields, and crossed-field velocity selectors.',
    intuition:
      'Moving charges create magnetic fields, and magnetic fields push back on moving charges—always strictly sideways (perpendicular to both velocity and $B$). Because a magnetic force is always perpendicular to motion, it can never speed a particle up or slow it down; it only steers it into a neat circle, making magnetic fields the ultimate steering wheel for particle beams.',
    definitions: [
      {
        term: 'Magnetic Field',
        def: 'A region of space in which a magnetic pole, a current-carrying conductor, or a moving electric charge experiences a magnetic force.'
      },
      {
        term: 'Magnetic Flux Density ($B$)',
        def: 'The magnetic force acting per unit length per unit current on a straight conductor carrying current placed perpendicular to the magnetic field: $B = \\frac{F}{Il}$.'
      },
      {
        term: 'Tesla ($\\text{T}$)',
        def: 'The magnetic flux density of a uniform magnetic field that exerts a force of $1\\text{ N}$ per metre on a straight wire carrying a current of $1\\text{ A}$ perpendicular to the field ($1\\text{ T} = 1\\text{ N A}^{-1}\\text{ m}^{-1}$).'
      },
      {
        term: 'Velocity Selector',
        def: 'An arrangement of mutually perpendicular uniform electric and magnetic fields where electric and magnetic forces on a moving charge balance ($qE = Bqv$), allowing only particles with speed $v = \\frac{E}{B}$ to pass undeflected.'
      }
    ],
    concepts: [
      {
        heading: 'Magnetic Fields Produced by Currents',
        body:
          'Currents generate magnetic fields whose direction follows the **right-hand grip rule** (thumb along conventional current, fingers curl along $B$). For free space ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$):\n- **Long straight wire** at perpendicular distance $d$: $$B = \\frac{\\mu_0 I}{2\\pi d}.$$\n- **Flat circular coil** of $N$ turns and radius $r$ at its centre: $$B = \\frac{\\mu_0 NI}{2r}.$$\n- **Long solenoid** with $n$ turns per unit length ($n = N/L$) along its axis: $$B = \\mu_0 nI.$$\nInserting a **soft ferrous (iron) core** into a solenoid concentrates the magnetic field lines and dramatically increases $B$ because the iron becomes magnetised in the same direction.'
      },
      {
        heading: 'Force on a Current-Carrying Conductor & Parallel Wires',
        body:
          'A straight wire of length $l$ carrying current $I$ at angle $\\theta$ to a uniform magnetic field $B$ experiences force $$F = BIl\\sin\\theta,$$ directed perpendicular to both $I$ and $B$ via **Fleming’s left-hand rule**. A **current balance** measures $B$ by balancing $F = BIl$ against known gravitational weights. Two long parallel wires carrying currents $I_1$ and $I_2$ separated by $d$ exert equal and opposite forces per unit length $\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$: **currents in the same direction attract**, while **opposite currents repel**.'
      },
      {
        heading: 'Force on a Moving Charge & Circular Motion',
        body:
          'A particle of charge $q$ moving at velocity $v$ at angle $\\theta$ to a magnetic field $B$ experiences the magnetic Lorentz force $$F = Bqv\\sin\\theta.$$ Remember Fleming’s left-hand rule uses **conventional current** (direction of $+q$ velocity, or *opposite* to an electron’s velocity). When $v \\perp B$, the constant perpendicular force supplies the centripetal force for uniform circular motion: $$Bqv = \\frac{mv^2}{r} \\implies r = \\frac{mv}{Bq}.$$ The magnetic force does **zero work**, so kinetic energy and speed remain constant. Notice the orbital period $T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{Bq}$ is independent of speed!'
      },
      {
        heading: 'Crossed Electric and Magnetic Fields (Velocity Selector)',
        body:
          'When uniform $E$ and $B$ fields are mutually perpendicular and perpendicular to a beam of charged particles, the electric force $F_E = qE$ and magnetic force $F_B = Bqv$ can be arranged in exact opposition. Only particles travelling straight through undeflected satisfy $qE = Bqv$, giving the selected velocity $$v = \\frac{E}{B},$$ which is completely independent of the particle’s mass $m$ and charge $q$ (and even its sign!).'
      }
    ],
    symbols: [
      { sym: '$B$', meaning: 'Magnetic flux density', unit: '$\\text{T}$ ($\\text{N A}^{-1}\\text{ m}^{-1}$)' },
      { sym: '$\\mu_0$', meaning: 'Permeability of free space ($4\\pi \\times 10^{-7}$)', unit: '$\\text{T m A}^{-1}$' },
      { sym: '$n$', meaning: 'Number of turns per unit length of solenoid', unit: '$\\text{m}^{-1}$' },
      { sym: '$F$', meaning: 'Magnetic force', unit: '$\\text{N}$' },
      { sym: '$r$', meaning: 'Radius of circular trajectory / coil', unit: '$\\text{m}$' }
    ],
    examples: [
      {
        title: 'Velocity Selector Followed by Mass Spectrometer Chamber',
        prompt:
          'Singly ionised carbon-12 ions ($q = +1.60 \\times 10^{-19}\\text{ C}$, $m = 1.99 \\times 10^{-26}\\text{ kg}$) pass undeflected through a velocity selector with $E = 2.4 \\times 10^4\\text{ V m}^{-1}$ and $B_1 = 0.20\\text{ T}$. They then enter a uniform magnetic field $B_2 = 0.40\\text{ T}$ perpendicular to their velocity. Calculate (a) their speed and (b) the radius of their circular path in $B_2$.',
        solution:
          '(a) For undeflected passage, $qE = qvB_1$:\n$$v = \\frac{E}{B_1} = \\frac{2.4 \\times 10^4}{0.20} = 1.2 \\times 10^5\\text{ m s}^{-1}.$$\n(b) In field $B_2$, $B_2 qv = \\frac{mv^2}{r}$:\n$$r = \\frac{mv}{B_2 q} = \\frac{(1.99 \\times 10^{-26})(1.2 \\times 10^5)}{(0.40)(1.60 \\times 10^{-19})} = 3.73 \\times 10^{-2}\\text{ m} = 3.73\\text{ cm}.$$'
      },
      {
        title: 'Force Between Two Parallel Current-Carrying Wires',
        prompt:
          'Two long parallel wires $4.0\\text{ cm}$ apart carry currents of $5.0\\text{ A}$ and $8.0\\text{ A}$ in opposite directions. Calculate the magnitude and direction of the force acting on a $0.50\\text{ m}$ length of the $8.0\\text{ A}$ wire.',
        solution:
          'Magnetic flux density from the $5.0\\text{ A}$ wire at $d = 0.040\\text{ m}$:\n$$B = \\frac{\\mu_0 I_1}{2\\pi d} = \\frac{(4\\pi \\times 10^{-7})(5.0)}{2\\pi(0.040)} = 2.5 \\times 10^{-5}\\text{ T}.$$\nForce on $0.50\\text{ m}$ of the $8.0\\text{ A}$ wire:\n$$F = B I_2 l = (2.5 \\times 10^{-5})(8.0)(0.50) = 1.0 \\times 10^{-4}\\text{ N}.$$\nBecause the currents flow in **opposite directions**, the wires **repel** each other (force is directed away from the $5.0\\text{ A}$ wire).'
      }
    ],
    tryIt: {
      prompt:
        'A long solenoid of length $0.40\\text{ m}$ has $800$ turns and carries a current of $2.5\\text{ A}$. A straight horizontal wire of length $3.0\\text{ cm}$ carrying $4.0\\text{ A}$ is placed inside the solenoid perpendicular to its axis. Calculate the magnetic force on the wire.',
      marks: 3,
      solution:
        'Turns per unit length: $n = \\frac{800}{0.40} = 2000\\text{ m}^{-1}$.\nMagnetic flux density inside solenoid:\n$$B = \\mu_0 n I = (4\\pi \\times 10^{-7})(2000)(2.5) = 6.28 \\times 10^{-3}\\text{ T}.$$\nMagnetic force on the perpendicular wire:\n$$F = BIl = (6.28 \\times 10^{-3})(4.0)(0.030) = 7.54 \\times 10^{-4}\\text{ N}.$$'
    }
  },

  // =========================================================================
  // TOPIC 18: ELECTROMAGNETIC INDUCTION
  // =========================================================================
  {
    id: 'phys-9478-18',
    code: '9478-18',
    section: 'V',
    sectionTitle: 'Electricity and Magnetism',
    title: 'Electromagnetic Induction',
    summary:
      'Magnetic flux and flux linkage, Faraday’s law, Lenz’s law and energy conservation, motional e.m.f., rotating coils, eddy-current applications, and ideal transformers with high-voltage power transmission.',
    intuition:
      'Nature hates a changing magnetic flux through a loop. Whenever the magnetic flux threading a coil changes—whether you move a magnet, spin a coil, or pulse an a.c. current—an e.m.f. springs up to fight that change (Lenz’s law). That stubbornness is not just a rule; it is conservation of energy in action, ensuring you always have to do mechanical work to generate electrical energy.',
    definitions: [
      {
        term: 'Magnetic Flux ($\\Phi$)',
        def: 'The product of the magnetic flux density normal to a surface and the area of the surface: $\\Phi = BA\\cos\\theta$, where $\\theta$ is the angle between $B$ and the normal to the area (unit: weber, $1\\text{ Wb} = 1\\text{ T m}^2$).'
      },
      {
        term: 'Magnetic Flux Linkage ($N\\Phi$)',
        def: 'The product of the number of turns $N$ in a coil and the magnetic flux $\\Phi$ passing through each turn: $N\\Phi = NBA\\cos\\theta$ (unit: $\\text{Wb}$ or $\\text{Wb-turns}$).'
      },
      {
        term: 'Faraday’s Law of Electromagnetic Induction',
        def: 'The magnitude of the induced e.m.f. is directly proportional to the rate of change of magnetic flux linkage: $|E| = \\left|\\frac{d(N\\Phi)}{dt}\\right|$.'
      },
      {
        term: 'Lenz’s Law',
        def: 'The direction of the induced e.m.f. (and hence any induced current) is such that it produces effects that oppose the change in magnetic flux causing it.'
      }
    ],
    concepts: [
      {
        heading: 'Faraday’s Law, Lenz’s Law, and Energy Conservation',
        body:
          'Combining both laws gives $$E = -\\frac{d(N\\Phi)}{dt}.$$ Note that an e.m.f. is always induced whenever flux linkage changes, even in an open circuit; an **induced current** flows only if there is a closed conducting path. Lenz’s law is a direct consequence of **conservation of energy**: pushing a north pole into a coil induces a north pole on the near face to repel you, so you must do positive mechanical work against this repulsive force—and that work becomes electrical energy in the circuit. If the induced polarity attracted the magnet instead, the magnet would accelerate infinitely, creating energy from nothing!'
      },
      {
        heading: 'Motional e.m.f. and the Rotating a.c. Generator',
        body:
          'When a straight conducting rod of length $l$ moves at speed $v$ perpendicular to a uniform magnetic field $B$, it sweeps out area $\\frac{dA}{dt} = lv$, inducing motional e.m.f. $$E = Blv.$$ (Equivalently, electrons in the rod experience $F = Bev$ and accumulate at one end until $eE_{\\text{elec}} = Bev$.) For a flat coil of $N$ turns and area $A$ rotating at constant angular velocity $\\omega$ in uniform field $B$, flux linkage is $N\\Phi = NBA\\cos(\\omega t)$, so Faraday’s law yields sinusoidal e.m.f. $$E = NBA\\omega\\sin(\\omega t) = E_0\\sin(\\omega t).$$ Note that $E$ is **maximum** when the coil plane is parallel to $B$ ($\\Phi = 0$, flux cutting fastest) and **zero** when perpendicular to $B$ ($\\Phi$ maximum).'
      },
      {
        heading: 'Applications of Electromagnetic Induction',
        body:
          '- **Eddy current braking**: A metal disc spinning through a magnetic field has circulating eddy currents induced in it; by Lenz’s law, the magnetic force on these currents opposes the motion, providing smooth, contactless braking while converting KE into thermal energy.\n- **Induction cooker**: A high-frequency a.c. coil beneath a ceramic top creates a rapidly alternating $B$-field that induces strong eddy currents directly in the ferromagnetic pan base, heating the pan via $I^2R$ losses.\n- **Electric generators**: Mechanical rotation of a coil in a magnetic field converts mechanical work into electrical energy.'
      },
      {
        heading: 'Ideal Transformers and Power Transmission',
        body:
          'In an **ideal iron-core transformer** (zero flux leakage, zero coil resistance, no eddy-current/hysteresis losses), the same alternating flux $\\Phi(t)$ links both coils, so $V_p = N_p\\frac{d\\Phi}{dt}$ and $V_s = N_s\\frac{d\\Phi}{dt}$, and $P_{\\text{in}} = P_{\\text{out}}$ ($I_p V_p = I_s V_s$): $$\\frac{N_s}{N_p} = \\frac{V_s}{V_p} = \\frac{I_p}{I_s}.$$ Laminated soft-iron cores reduce eddy currents while ensuring easy magnetisation/demagnetisation. For long-distance **power transmission** of power $P$ along cables of resistance $R_c$, stepping up voltage $V$ reduces current $I = P/V$ and dramatically slashes resistive power loss $P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2}$.'
      }
    ],
    symbols: [
      { sym: '$\\Phi$', meaning: 'Magnetic flux', unit: '$\\text{Wb}$ ($\\text{T m}^2$)' },
      { sym: '$N\\Phi$', meaning: 'Magnetic flux linkage', unit: '$\\text{Wb}$' },
      { sym: '$E$', meaning: 'Induced electromotive force (e.m.f.)', unit: '$\\text{V}$' },
      { sym: '$N_p, N_s$', meaning: 'Number of turns on primary / secondary coil', unit: 'dimensionless' },
      { sym: '$V_p, V_s$', meaning: 'Primary / secondary r.m.s. voltage', unit: '$\\text{V}$' }
    ],
    examples: [
      {
        title: 'Rotating Coil a.c. Generator',
        prompt:
          'A rectangular coil of $200$ turns and area $4.0 \\times 10^{-3}\\text{ m}^2$ rotates at $50\\text{ rev s}^{-1}$ in a uniform magnetic field of $0.15\\text{ T}$. Calculate (a) the maximum flux linkage and (b) the peak and r.m.s. induced e.m.f.',
        solution:
          '(a) Maximum flux linkage (when normal is parallel to $B$):\n$$(N\\Phi)_{\\max} = NBA = (200)(0.15)(4.0 \\times 10^{-3}) = 0.12\\text{ Wb}.$$\n(b) Angular velocity $\\omega = 2\\pi f = 2\\pi(50) = 100\\pi\\text{ rad s}^{-1}$.\nPeak induced e.m.f.:\n$$E_0 = NBA\\omega = (0.12)(100\\pi) = 37.7\\text{ V}.$$\nR.m.s. e.m.f.: $E_{\\text{rms}} = \\frac{37.7}{\\sqrt{2}} = 26.7\\text{ V}$.'
      },
      {
        title: 'High-Voltage Power Transmission',
        prompt:
          'A power station delivers $40\\text{ MW}$ through transmission cables of total resistance $5.0\\,\\Omega$. Compare the power lost as heat in the cables if transmitted at (a) $20\\text{ kV}$ and (b) $200\\text{ kV}$ via an ideal step-up transformer.',
        solution:
          '(a) At $V = 20\\text{ kV}$:\n$$I = \\frac{P}{V} = \\frac{40 \\times 10^6}{20 \\times 10^3} = 2000\\text{ A}, \\qquad P_{\\text{loss}} = I^2 R = (2000)^2(5.0) = 20\\text{ MW}\\text{ (50\\% lost!)}.$$\n(b) At $V = 200\\text{ kV}$ (10× higher voltage $\\implies$ 10× smaller current, 100× smaller loss):\n$$I = \\frac{40 \\times 10^6}{200 \\times 10^3} = 200\\text{ A}, \\qquad P_{\\text{loss}} = (200)^2(5.0) = 0.20\\text{ MW}\\text{ (only 0.5\\% lost)}.$$'
      }
    ],
    tryIt: {
      prompt:
        'A metal rod of length $0.60\\text{ m}$ slides at a steady speed of $4.0\\text{ m s}^{-1}$ along smooth horizontal rails connected to a $2.0\\,\\Omega$ resistor in a uniform vertical magnetic field of $0.50\\text{ T}$. Calculate (a) the induced e.m.f. and (b) the horizontal pulling force needed to maintain constant speed.',
      marks: 3,
      solution:
        '(a) Motional e.m.f.: $E = Blv = (0.50)(0.60)(4.0) = 1.2\\text{ V}$.\n(b) Induced current: $I = \\frac{E}{R} = \\frac{1.2}{2.0} = 0.60\\text{ A}$.\nBy Lenz’s law, a magnetic braking force opposes motion; to keep constant speed, the pulling force must balance it:\n$$F = BIl = (0.50)(0.60)(0.60) = 0.18\\text{ N}.$$\n(Check by energy: $Fv = 0.18 \\times 4.0 = 0.72\\text{ W} = I^2 R = 0.60^2 \\times 2.0$.)'
    }
  },

  // =========================================================================
  // TOPIC 19: QUANTUM PHYSICS
  // =========================================================================
  {
    id: 'phys-9478-19',
    code: '9478-19',
    section: 'VI',
    sectionTitle: 'Modern Physics',
    title: 'Quantum Physics',
    summary:
      'Photons and the photoelectric effect, photon momentum, de Broglie matter waves, wavefunctions and probability density, normalisation, Heisenberg uncertainty principle, 1D infinite square well, and atomic line spectra.',
    intuition:
      'At the atomic scale, nature is neither pure billiard ball nor pure water wave—it is quantum. Light arrives in discrete packets (photons), while electrons travel as probability waves $\\psi$ whose squared amplitude $|\\psi|^2$ maps where you are likely to catch them. Confine a quantum wave inside a box (or an atom) and—just like a guitar string—only specific standing-wave patterns fit, automatically quantising energy into discrete rungs!',
    definitions: [
      {
        term: 'Photon',
        def: 'A discrete quantum (packet) of electromagnetic energy carrying energy $E = hf = \\frac{hc}{\\lambda}$ and momentum $p = \\frac{E}{c} = \\frac{h}{\\lambda}$.'
      },
      {
        term: 'Work Function ($\\Phi$) & Threshold Frequency ($f_0$)',
        def: 'Work function is the minimum energy required to remove an electron from the surface of a metal. Threshold frequency is the minimum frequency of incident radiation capable of causing photoelectric emission from that metal ($\\Phi = hf_0$).'
      },
      {
        term: 'Stopping Potential ($V_s$)',
        def: 'The minimum reverse potential difference applied between emitter and collector that just stops the most energetic photoelectrons from reaching the collector ($E_{k,\\max} = eV_s$).'
      },
      {
        term: 'Wavefunction ($\\psi$) & Probability Density ($|\\psi|^2$)',
        def: 'A mathematical function describing the quantum state of a particle, such that $|\\psi(x)|^2$ is the probability per unit length of finding the particle near position $x$, normalised so that $\\int_{-\\infty}^{\\infty} |\\psi(x)|^2\\,dx = 1$.'
      },
      {
        term: 'Heisenberg Uncertainty Principle',
        def: 'It is fundamentally impossible to simultaneously determine both the position and momentum of a particle with arbitrary precision: $\\Delta x\\,\\Delta p \\gtrsim h$.'
      }
    ],
    concepts: [
      {
        heading: 'Photoelectric Effect & Particulate Nature of Light',
        body:
          'Classical wave theory predicted that any frequency of bright light should eventually eject electrons. Experimentally: (1) emission is **instantaneous**; (2) **no electrons** are emitted below a threshold frequency $f_0$, no matter how intense the light; (3) $E_{k,\\max}$ depends **only on frequency $f$**, not intensity; and (4) above $f_0$, photocurrent is proportional to intensity (rate of arriving photons). Einstein explained this via one-to-one photon-electron absorption: $$hf = \\Phi + E_{k,\\max} = \\Phi + eV_s.$$ While interference and diffraction demonstrate the **wave nature** of light, the photoelectric effect demonstrates its **particulate nature**.'
      },
      {
        heading: 'de Broglie Matter Waves & Wave-Particle Duality',
        body:
          'Every moving particle has an associated **de Broglie wavelength** $$\\lambda = \\frac{h}{p} = \\frac{h}{mv}.$$ Electron diffraction through polycrystalline graphite produces concentric circular rings (confirming wave behaviour of electrons), and firing single electrons or photons one by one at a double slit yields individual localised dots on the detector that gradually accumulate into an interference pattern—showing each particle interferes with itself as a probability wave before being detected as a localised quantum.'
      },
      {
        heading: 'Wavefunctions, Normalisation, Superposition & Uncertainty',
        body:
          'The probability of locating a 1D particle between $x_1$ and $x_2$ is $P = \\int_{x_1}^{x_2} |\\psi(x)|^2\\,dx$. **Normalisation** requires total probability $= 1$:\n- For a **constant (square) wavefunction** $\\psi(x) = A$ over width $L$ (zero elsewhere): $|A|^2 L = 1 \\implies A = \\frac{1}{\\sqrt{L}}$.\n- For a **sinusoidal wavefunction** $\\psi_n(x) = A\\sin\\left(\\frac{n\\pi x}{L}\\right)$ on $0 \\le x \\le L$: since the average of $\\sin^2$ over integer half-cycles is $\\frac{1}{2}$, $\\int_0^L A^2\\sin^2\\left(\\frac{n\\pi x}{L}\\right)dx = A^2\\frac{L}{2} = 1 \\implies A = \\sqrt{\\frac{2}{L}}$.\nWavefunctions obey **superposition** ($\\psi = \\psi_1 + \\psi_2$), producing quantum interference where $|\\psi_1 + \\psi_2|^2 \\neq |\\psi_1|^2 + |\\psi_2|^2$. Squeezing a wave packet into a narrow region $\\Delta x$ requires superposing a wider spread of wavelengths ($\\Delta p$), yielding the **Heisenberg uncertainty principle** $\\Delta x\\,\\Delta p \\gtrsim h$.'
      },
      {
        heading: '1D Infinite Square Well (Particle in a Box)',
        body:
          'A particle of mass $m$ trapped inside a 1D infinite potential well of width $L$ ($0 \\le x \\le L$) must have $\\psi(0) = \\psi(L) = 0$ (nodes at the rigid walls). Just like a standing wave on a fixed string, an integer number of half-wavelengths must fit: $L = n\\frac{\\lambda_n}{2} \\implies \\lambda_n = \\frac{2L}{n}$ ($n = 1, 2, 3, \\dots$). Substituting $p_n = \\frac{h}{\\lambda_n} = \\frac{nh}{2L}$ into $E_n = \\frac{p_n^2}{2m}$ gives discrete **quantised energy levels**: $$E_n = \\frac{h^2}{8mL^2}n^2, \\qquad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right).$$ Crucially, $n = 0$ is forbidden (it would give $\\psi = 0$ everywhere), so even the ground state has non-zero **zero-point energy** $E_1 = \\frac{h^2}{8mL^2}$, consistent with $\\Delta x\\,\\Delta p \\gtrsim h$.'
      },
      {
        heading: 'Atomic Energy Levels and Line Spectra',
        body:
          'Electrons in isolated atoms occupy discrete negative energy levels (with $0\\text{ eV}$ at ionisation). When an electron drops from $E_i$ to a lower level $E_f$, it emits a photon of exact frequency $$hf = \\frac{hc}{\\lambda} = E_i - E_f,$$ producing a bright **emission line spectrum** on a dark background. Conversely, when white light passes through cool gas, atoms absorb only those exact matching photon energies (then re-emit them in random directions), leaving dark lines in an **absorption line spectrum** at the exact same wavelengths.'
      }
    ],
    symbols: [
      { sym: '$h$', meaning: 'Planck constant ($6.63 \\times 10^{-34}$)', unit: '$\\text{J s}$' },
      { sym: '$\\Phi$', meaning: 'Work function of a metal', unit: '$\\text{J}$ or $\\text{eV}$' },
      { sym: '$V_s$', meaning: 'Stopping potential', unit: '$\\text{V}$' },
      { sym: '$\\psi$', meaning: '1D wavefunction ($|\\psi|^2$ = probability density)', unit: '$\\text{m}^{-1/2}$' },
      { sym: '$E_n$', meaning: 'Allowed energy of quantum level $n$', unit: '$\\text{J}$ or $\\text{eV}$' },
      { sym: '$\\Delta x, \\Delta p$', meaning: 'Uncertainties in position and momentum', unit: '$\\text{m}, \\text{kg m s}^{-1}$' }
    ],
    examples: [
      {
        title: 'Photoelectric Stopping Potential & Threshold Wavelength',
        prompt:
          'Ultraviolet light of wavelength $250\\text{ nm}$ falls on a zinc plate whose work function is $4.30\\text{ eV}$. Calculate (a) the stopping potential $V_s$ and (b) the maximum wavelength of light that can eject photoelectrons from zinc.',
        solution:
          '(a) Photon energy:\n$$E = \\frac{hc}{\\lambda} = \\frac{(6.63 \\times 10^{-34})(3.00 \\times 10^8)}{250 \\times 10^{-9}} = 7.956 \\times 10^{-19}\\text{ J} = \\frac{7.956 \\times 10^{-19}}{1.60 \\times 10^{-19}} = 4.97\\text{ eV}.$$\nUsing $hf = \\Phi + eV_s$:\n$$eV_s = 4.97 - 4.30 = 0.67\\text{ eV} \\implies V_s = 0.67\\text{ V}.$$\n(b) Threshold wavelength ($\\frac{hc}{\\lambda_0} = \\Phi$):\n$$\\lambda_0 = \\frac{(6.63 \\times 10^{-34})(3.00 \\times 10^8)}{4.30 \\times 1.60 \\times 10^{-19}} = 2.89 \\times 10^{-7}\\text{ m} = 289\\text{ nm}.$$'
      },
      {
        title: '1D Infinite Square Well Energy Levels & Transition',
        prompt:
          'An electron is confined in a 1D infinite square well of width $L = 0.50\\text{ nm}$. Calculate (a) its ground-state energy $E_1$ in $\\text{eV}$ and (b) the wavelength of the photon emitted when it transitions from $n = 2$ to $n = 1$.',
        solution:
          '(a) Using $E_n = \\frac{h^2}{8mL^2}n^2$ with $m_e = 9.11 \\times 10^{-31}\\text{ kg}$:\n$$E_1 = \\frac{(6.63 \\times 10^{-34})^2}{8(9.11 \\times 10^{-31})(0.50 \\times 10^{-9})^2} = 2.413 \\times 10^{-19}\\text{ J} = 1.51\\text{ eV}.$$\n(b) Since $E_n \\propto n^2$, $E_2 = 4E_1$, so the transition energy is $\\Delta E = E_2 - E_1 = 3E_1 = 3(2.413 \\times 10^{-19}) = 7.239 \\times 10^{-19}\\text{ J}$.\nEmitted photon wavelength:\n$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{(6.63 \\times 10^{-34})(3.00 \\times 10^8)}{7.239 \\times 10^{-19}} = 2.75 \\times 10^{-7}\\text{ m} = 275\\text{ nm}.$$'
      }
    ],
    tryIt: {
      prompt:
        'An electron is localised within a region of width $\\Delta x = 0.10\\text{ nm}$. Using the Heisenberg uncertainty principle $\\Delta x\\,\\Delta p \\gtrsim h$, estimate (a) the minimum uncertainty in its momentum $\\Delta p$ and (b) the corresponding minimum kinetic energy in $\\text{eV}$.',
      marks: 3,
      solution:
        '(a) $\\Delta p \\gtrsim \\frac{h}{\\Delta x} = \\frac{6.63 \\times 10^{-34}}{0.10 \\times 10^{-9}} = 6.63 \\times 10^{-24}\\text{ kg m s}^{-1}$.\n(b) Taking $p_{\\min} \\sim \\Delta p$:\n$$E_{k,\\min} \\approx \\frac{(\\Delta p)^2}{2m_e} = \\frac{(6.63 \\times 10^{-24})^2}{2(9.11 \\times 10^{-31})} = 2.41 \\times 10^{-17}\\text{ J} = \\frac{2.41 \\times 10^{-17}}{1.60 \\times 10^{-19}} \\approx 151\\text{ eV}.$$'
    }
  },

  // =========================================================================
  // TOPIC 20: NUCLEAR PHYSICS
  // =========================================================================
  {
    id: 'phys-9478-20',
    code: '9478-20',
    section: 'VI',
    sectionTitle: 'Modern Physics',
    title: 'Nuclear Physics',
    summary:
      'Rutherford scattering, nuclide notation, spontaneous random radioactive decay, $\\alpha, \\beta, \\gamma$ radiation, activity and half-life, beta-decay antineutrinos, mass-energy equivalence ($E = mc^2$), binding energy per nucleon, fission, and fusion.',
    intuition:
      'A nucleus weighs slightly less than the sum of its loose protons and neutrons—and that missing mass (mass defect) is the glue energy $E = \\Delta m c^2$ holding it together! Iron-56 sits at the peak of the binding-energy-per-nucleon mountain: fusing light nuclei climbs up from the left, while splitting heavy nuclei climbs up from the right, and both release huge amounts of energy.',
    definitions: [
      {
        term: 'Spontaneous & Random Nuclear Decay',
        def: 'Spontaneous means decay is unaffected by external physical or chemical conditions (temperature, pressure, bonding). Random means it is impossible to predict when any individual nucleus will decay, though every nucleus has the same constant probability of decay per unit time.'
      },
      {
        term: 'Decay Constant ($\\lambda$) & Activity ($A$)',
        def: 'The decay constant $\\lambda$ is the probability of decay of a nucleus per unit time. Activity $A$ is the rate of nuclear disintegrations in a sample: $A = -\\frac{dN}{dt} = \\lambda N$ (unit: becquerel, $1\\text{ Bq} = 1\\text{ s}^{-1}$).'
      },
      {
        term: 'Half-Life ($t_{1/2}$)',
        def: 'The average time taken for half the number of undecayed radioactive nuclei in a sample (or its activity) to decay: $t_{1/2} = \\frac{\\ln 2}{\\lambda}$.'
      },
      {
        term: 'Mass Defect ($\\Delta m$) & Binding Energy',
        def: 'Mass defect is the difference between the total mass of the separated nucleons and the actual mass of the nucleus. Binding energy is the minimum energy required to completely separate a nucleus into its constituent protons and neutrons ($\\text{BE} = \\Delta m c^2$).'
      }
    ],
    concepts: [
      {
        heading: 'Rutherford $\\alpha$-Scattering & Nuclide Notation',
        body:
          'When $\\alpha$-particles fired at thin gold foil were observed: (1) most passed straight through undeflected $\\implies$ the atom is **mostly empty space**; (2) a tiny fraction deflected by $> 90^\\circ$ $\\implies$ almost all the mass and positive charge are concentrated in a **tiny, dense, positively charged nucleus** ($r \\sim 10^{-15}\\text{ m}$ vs atomic $r \\sim 10^{-10}\\text{ m}$). A nuclide is written ${}^A_Z\\text{X}$, where $Z$ is proton (atomic) number, $A$ is nucleon (mass) number, and neutron number is $N = A - Z$. **Isotopes** have the same $Z$ (same element) but different $A$ (different neutron numbers).'
      },
      {
        heading: 'Properties of $\\alpha, \\beta, \\gamma$ Radiation & The Antineutrino',
        body:
          '- **$\\alpha$-particle** (${}^4_2\\text{He}$): $+2e$, heavy, strongly ionising, stopped by paper / few cm of air; emitted with **discrete** kinetic energies.\n- **$\\beta$-particle** (${}^0_{-1}e$): $-e$, light, moderately ionising, stopped by a few mm of aluminium; exhibits a **continuous** energy spectrum up to a maximum. To conserve energy, momentum, and spin in $\\beta^-$ decay (${}^A_Z\\text{X} \\to {}^A_{Z+1}\\text{Y} + {}^0_{-1}e + \\bar{\\nu}_e$), Pauli predicted a nearly massless, neutral **antineutrino** ($\\bar{\\nu}_e$) that shares the released energy randomly with the $\\beta$-particle.\n- **$\\gamma$-ray**: high-energy EM photon, uncharged, weakly ionising, greatly attenuated by thick lead/concrete.\nRemember to subtract **background count rate** before analysing experimental decay curves; random fluctuations cause small scatter around the smooth exponential curve.'
      },
      {
        heading: 'Exponential Decay Law and Half-Life',
        body:
          'Because $A = -\\frac{dN}{dt} = \\lambda N$, the number of undecayed nuclei $N$, activity $A$, and background-corrected count rate $C$ all decay exponentially: $$x = x_0 e^{-\\lambda t} = x_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}, \\qquad t_{1/2} = \\frac{\\ln 2}{\\lambda}.$$ Radioactive isotopes are widely used in medical tracers (short $t_{1/2}$, $\\gamma$-emitters), radiotherapy, industrial thickness gauging, and radiocarbon dating, while requiring shielding, distance, and minimised exposure time to reduce ionising-radiation hazards.'
      },
      {
        heading: 'Mass-Energy Equivalence, Binding Energy, Fission & Fusion',
        body:
          'Einstein’s relation $E = mc^2$ links mass and energy ($1\\text{ u} = 1.66 \\times 10^{-27}\\text{ kg} \\equiv 931.5\\text{ MeV}$). In every nuclear reaction, nucleon number $A$, proton number $Z$, and total mass-energy are conserved. Energy released is $$Q = (m_{\\text{reactants}} - m_{\\text{products}})c^2 = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}}.$$ Plotting **binding energy per nucleon** ($\\text{BE}/A$) against $A$ shows a rapid rise to a broad peak around ${}^{56}_{26}\\text{Fe}$ ($\\approx 8.8\\text{ MeV}$ per nucleon), then a gradual decline for heavy nuclei. Thus **nuclear fusion** (combining light nuclei like deuterium + tritium) and **nuclear fission** (splitting heavy nuclei like ${}^{235}_{92}\\text{U}$) both move toward higher $\\text{BE}/A$ and release net energy.'
      }
    ],
    symbols: [
      { sym: '$A, Z$', meaning: 'Nucleon number and proton number', unit: 'dimensionless' },
      { sym: '$\\lambda$', meaning: 'Decay constant', unit: '$\\text{s}^{-1}$' },
      { sym: '$A_{\\text{act}}$', meaning: 'Radioactive activity ($\\lambda N$)', unit: '$\\text{Bq}$ ($\\text{s}^{-1}$)' },
      { sym: '$t_{1/2}$', meaning: 'Half-life ($\\ln 2 / \\lambda$)', unit: '$\\text{s}$' },
      { sym: '$\\Delta m$', meaning: 'Mass defect', unit: '$\\text{kg}$ or $\\text{u}$' },
      { sym: '$\\text{u}$', meaning: 'Unified atomic mass unit ($1.66 \\times 10^{-27}\\text{ kg}$)', unit: '$\\text{kg}$' }
    ],
    examples: [
      {
        title: 'Radioactive Decay with Background Count',
        prompt:
          'A Geiger-Müller tube measures a background count rate of $18\\text{ min}^{-1}$. Placed near a radioactive source, it reads $338\\text{ min}^{-1}$ at $t = 0$ and $98\\text{ min}^{-1}$ after $6.0\\text{ hours}$. Find (a) the half-life of the source and (b) the expected GM tube reading at $t = 9.0\\text{ hours}$.',
        solution:
          '(a) Subtract background ($18\\text{ min}^{-1}$) first!\nCorrected count rates: $C_0 = 338 - 18 = 320\\text{ min}^{-1}$, $C(6\\text{ h}) = 98 - 18 = 80\\text{ min}^{-1}$.\nSince $\\frac{80}{320} = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2$, $6.0\\text{ hours}$ equals $2$ half-lives:\n$$t_{1/2} = \\frac{6.0}{2} = 3.0\\text{ hours}.$$\n(b) At $t = 9.0\\text{ h} = 3\\,t_{1/2}$, corrected count rate is $C = \\frac{320}{2^3} = 40\\text{ min}^{-1}$.\nAdding background back: GM tube reading $= 40 + 18 = 58\\text{ min}^{-1}$.'
      },
      {
        title: 'Energy Released in Deuterium–Tritium Fusion',
        prompt:
          'Calculate the energy released (in $\\text{MeV}$) in the fusion reaction ${}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}$, given nuclear masses: $m({}^2_1\\text{H}) = 2.01410\\text{ u}$, $m({}^3_1\\text{H}) = 3.01605\\text{ u}$, $m({}^4_2\\text{He}) = 4.00260\\text{ u}$, $m({}^1_0\\text{n}) = 1.00867\\text{ u}$.',
        solution:
          'Mass of reactants: $2.01410 + 3.01605 = 5.03015\\text{ u}$.\nMass of products: $4.00260 + 1.00867 = 5.01127\\text{ u}$.\nMass decrease:\n$$\\Delta m = 5.03015 - 5.01127 = 0.01888\\text{ u}.$$\nConverting to energy ($\\Delta m = 0.01888 \\times 1.66 \\times 10^{-27}\\text{ kg}$):\n$$E = \\Delta m c^2 = (0.01888 \\times 1.66 \\times 10^{-27})(3.00 \\times 10^8)^2 = 2.821 \\times 10^{-12}\\text{ J}.$$\nIn $\\text{MeV}$:\n$$E = \\frac{2.821 \\times 10^{-12}}{1.60 \\times 10^{-13}} = 17.6\\text{ MeV}.$$'
      }
    ],
    tryIt: {
      prompt:
        'A sample of iodine-131 ($t_{1/2} = 8.04\\text{ days}$) initially has an activity of $4.0 \\times 10^6\\text{ Bq}$. Calculate (a) its decay constant $\\lambda$ in $\\text{s}^{-1}$ and (b) the initial number of undecayed iodine-131 nuclei in the sample.',
      marks: 3,
      solution:
        '(a) Convert half-life to seconds: $t_{1/2} = 8.04 \\times 24 \\times 3600 = 6.947 \\times 10^5\\text{ s}$.\nDecay constant:\n$$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{6.947 \\times 10^5} = 9.98 \\times 10^{-7}\\text{ s}^{-1}.$$\n(b) From $A = \\lambda N$:\n$$N_0 = \\frac{A_0}{\\lambda} = \\frac{4.0 \\times 10^6}{9.98 \\times 10^{-7}} = 4.01 \\times 10^{12}\\text{ nuclei}.$$'
    }
  }
];
