// 2 Complete SEAB 9478 H2 Physics Paper 1 Multiple Choice Exams (2027 Syllabus)
// Each paper: 30 four-option MCQs · 60 minutes · 30 marks (60 MCQs total)
// Topic distribution per paper: 6 Foundations, 8 Mechanics, 3 Thermal, 4 Waves, 6 E&M (incl. Capacitance & RC), 3 Modern Physics (incl. Wavefunction/1D Box & Nuclear)

export const PHYSICS_MCQ_PAPERS = [
  {
    id: 'phys-p1a',
    code: '9478 Paper 1A',
    title: 'H2 Physics Paper 1 — Multiple Choice (Set A · 30 MCQs · 30 Marks)',
    durationMins: 60,
    totalMarks: 30,
    questions: [
      {
        num: 1,
        topic: '9478-1 Quantities & Measurement',
        prompt: 'A student determines the resistivity $\\rho$ of a cylindrical metal wire using $\\rho = \\frac{\\pi d^2 R}{4L}$, where $d = (0.50 \\pm 0.01)\\text{ mm}$, $R = (4.0 \\pm 0.1)\\,\\Omega$, and $L = (1.00 \\pm 0.01)\\text{ m}$. What is the percentage uncertainty in the calculated value of $\\rho$?',
        options: [
          '$3.5\\%$',
          '$5.5\\%$',
          '$7.5\\%$',
          '$6.5\\%$'
        ],
        answer: 2,
        explanation: 'For $\\rho = \\frac{\\pi d^2 R}{4L}$, fractional uncertainties add with power weights: $\\frac{\\Delta \\rho}{\\rho} = 2\\frac{\\Delta d}{d} + \\frac{\\Delta R}{R} + \\frac{\\Delta L}{L}$. Here $\\frac{\\Delta d}{d} = \\frac{0.01}{0.50} = 2.0\\%$, $\\frac{\\Delta R}{R} = \\frac{0.1}{4.0} = 2.5\\%$, and $\\frac{\\Delta L}{L} = \\frac{0.01}{1.00} = 1.0\\%$. Thus $\\frac{\\Delta \\rho}{\\rho} = 2(2.0\\%) + 2.5\\% + 1.0\\% = 7.5\\%$.'
      },
      {
        num: 2,
        topic: '9478-1 Quantities & Measurement',
        prompt: 'The power $P$ radiated by a black body of surface area $A$ at thermodynamic temperature $T$ is given by $P = \\sigma A T^4$. What are the SI base units of the constant $\\sigma$?',
        options: [
          '$\\text{kg m}^2\\text{ s}^{-3}\\text{ K}^{-4}$',
          '$\\text{kg s}^{-3}\\text{ K}^{-4}$',
          '$\\text{kg s}^{-2}\\text{ K}^{-4}$',
          '$\\text{kg m}^{-2}\\text{ s}^{-3}\\text{ K}^{-4}$'
        ],
        answer: 1,
        explanation: 'Power has SI base units $[P] = \\text{J s}^{-1} = \\text{kg m}^2\\text{ s}^{-3}$. Since $[A] = \\text{m}^2$ and $[T^4] = \\text{K}^4$, we have $[\\sigma] = \\frac{\\text{kg m}^2\\text{ s}^{-3}}{\\text{m}^2\\text{ K}^4} = \\text{kg s}^{-3}\\text{ K}^{-4}$.'
      },
      {
        num: 3,
        topic: '9478-2 Kinematics',
        prompt: 'A projectile is launched from level ground with speed $u$ at an angle $\\theta$ to the horizontal in negligible air resistance. At the highest point of its trajectory, its kinetic energy is one-quarter of its initial kinetic energy. What is the ratio of its maximum height $H$ to its horizontal range $R$?',
        options: [
          '$\\frac{\\sqrt{3}}{4}$',
          '$\\frac{\\sqrt{3}}{2}$',
          '$\\frac{1}{4\\sqrt{3}}$',
          '$\\frac{3}{4}$'
        ],
        answer: 0,
        explanation: 'At the highest point, speed is $u\\cos\\theta$, so $\\frac{\\text{KE}_{\\text{top}}}{\\text{KE}_0} = \\cos^2\\theta = \\frac{1}{4} \\implies \\cos\\theta = \\frac{1}{2}$ ($\\theta = 60^\\circ$). Using $H = \\frac{u^2\\sin^2\\theta}{2g}$ and $R = \\frac{2u^2\\sin\\theta\\cos\\theta}{g}$, the ratio is $\\frac{H}{R} = \\frac{\\tan\\theta}{4} = \\frac{\\tan 60^\\circ}{4} = \\frac{\\sqrt{3}}{4}$.'
      },
      {
        num: 4,
        topic: '9478-2 Kinematics',
        prompt: 'A ball is thrown vertically upwards in air, where air resistance is significant, and returns to its point of projection. Which statement correctly compares its motion during the ascent and descent?',
        options: [
          'The acceleration at the highest point is zero, and the time to rise equals the time to fall.',
          'The acceleration at the highest point is zero, and the time to rise is shorter than the time to fall.',
          'The acceleration at the highest point is $g$ downwards, and the time to rise is longer than the time to fall.',
          'The acceleration at the highest point is $g$ downwards, and the time to rise is shorter than the time to fall.'
        ],
        answer: 3,
        explanation: 'At the highest point, $v = 0$ so air resistance is zero and the only force is weight, giving $a = g$ downwards. Because mechanical energy is continuously dissipated by drag, at any given height the upward speed exceeds the downward speed. Covering the same vertical distance at a higher average speed means the time to rise is shorter than the time to fall.'
      },
      {
        num: 5,
        topic: '9478-3 Dynamics',
        prompt: 'A trolley of mass $2.0\\text{ kg}$ moving at $6.0\\text{ m s}^{-1}$ to the right collides head-on elastically with a trolley of mass $4.0\\text{ kg}$ moving at $3.0\\text{ m s}^{-1}$ to the left on a frictionless horizontal track. What is the velocity of the $2.0\\text{ kg}$ trolley immediately after the collision?',
        options: [
          '$3.0\\text{ m s}^{-1}$ to the left',
          '$6.0\\text{ m s}^{-1}$ to the left',
          '$0\\text{ m s}^{-1}$',
          '$3.0\\text{ m s}^{-1}$ to the right'
        ],
        answer: 1,
        explanation: 'Taking right as positive, total initial momentum is $p = (2.0)(+6.0) + (4.0)(-3.0) = 0$. Hence $2v_1 + 4v_2 = 0 \\implies v_1 = -2v_2$. For an elastic head-on collision, relative speed of approach equals relative speed of separation: $u_1 - u_2 = v_2 - v_1 \\implies 6.0 - (-3.0) = v_2 - (-2v_2) = 3v_2 \\implies v_2 = +3.0\\text{ m s}^{-1}$ and $v_1 = -6.0\\text{ m s}^{-1}$ (i.e. $6.0\\text{ m s}^{-1}$ to the left).'
      },
      {
        num: 6,
        topic: '9478-3 Dynamics',
        prompt: 'Sand drops vertically from rest at a steady rate of $0.80\\text{ kg s}^{-1}$ onto a horizontal conveyor belt moving at a constant speed of $2.5\\text{ m s}^{-1}$. Neglecting friction at the belt rollers, what horizontal force must the motor exert on the belt, and what power must the motor supply to maintain this constant speed?',
        options: [
          '$1.0\\text{ N}$ and $2.5\\text{ W}$',
          '$2.0\\text{ N}$ and $2.5\\text{ W}$',
          '$2.0\\text{ N}$ and $5.0\\text{ W}$',
          '$4.0\\text{ N}$ and $10.0\\text{ W}$'
        ],
        answer: 2,
        explanation: 'The horizontal force needed to accelerate the falling sand to speed $v$ is $F = \\frac{dp}{dt} = v\\frac{dm}{dt} = 2.5 \\times 0.80 = 2.0\\text{ N}$. The power supplied by the motor is $P = Fv = 2.0 \\times 2.5 = 5.0\\text{ W}$. (Only half, $\\frac{1}{2}v^2\\frac{dm}{dt} = 2.5\\text{ W}$, becomes kinetic energy of the sand; the remaining $2.5\\text{ W}$ is dissipated as thermal energy during the inelastic slip onto the belt.)'
      },
      {
        num: 7,
        topic: '9478-4 Forces',
        prompt: 'A solid metal block weighs $12.0\\text{ N}$ in air. When completely submerged in water of density $1000\\text{ kg m}^{-3}$, a spring balance supporting it reads $9.0\\text{ N}$. When completely submerged in an unknown oil, the spring balance reads $9.6\\text{ N}$. What is the density of the oil?',
        options: [
          '$800\\text{ kg m}^{-3}$',
          '$750\\text{ kg m}^{-3}$',
          '$938\\text{ kg m}^{-3}$',
          '$1250\\text{ kg m}^{-3}$'
        ],
        answer: 0,
        explanation: 'Upthrust in water is $U_w = 12.0 - 9.0 = 3.0\\text{ N} = \\rho_w V g$. Upthrust in oil is $U_o = 12.0 - 9.6 = 2.4\\text{ N} = \\rho_o V g$. Dividing gives $\\frac{\\rho_o}{\\rho_w} = \\frac{2.4}{3.0} = 0.80$, so $\\rho_o = 0.80 \\times 1000 = 800\\text{ kg m}^{-3}$.'
      },
      {
        num: 8,
        topic: '9478-4 Forces',
        prompt: 'A uniform rod $PQ$ of weight $W$ and length $L$ is smoothly hinged at $P$ to a vertical wall and held horizontally by a light cable attached to $Q$ making an angle of $30^\\circ$ above the horizontal. What is the magnitude of the reaction force exerted by the hinge on the rod?',
        options: [
          '$\\frac{1}{2}W$',
          '$\\frac{\\sqrt{3}}{2}W$',
          '$W$',
          '$\\sqrt{2}\\,W$'
        ],
        answer: 2,
        explanation: 'Taking moments about hinge $P$: $(T\\sin 30^\\circ)L = W(L/2) \\implies \\frac{1}{2}T = \\frac{1}{2}W \\implies T = W$. Vertical equilibrium gives $R_y = W - T\\sin 30^\\circ = \\frac{1}{2}W$ upwards. Horizontal equilibrium gives $R_x = T\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}W$. Thus the hinge reaction magnitude is $R = \\sqrt{R_x^2 + R_y^2} = W\\sqrt{\\frac{3}{4} + \\frac{1}{4}} = W$.'
      },
      {
        num: 9,
        topic: '9478-5 Work, Energy & Power',
        prompt: 'A car of mass $1200\\text{ kg}$ travels up a straight slope inclined at $\\sin\\theta = 0.10$ at a constant speed of $15\\text{ m s}^{-1}$. The total resistive force opposing motion is $600\\text{ N}$. Taking $g = 9.81\\text{ m s}^{-2}$, what is the useful power output of the car\'s engine?',
        options: [
          '$8.7\\text{ kW}$',
          '$9.0\\text{ kW}$',
          '$17.7\\text{ kW}$',
          '$26.7\\text{ kW}$'
        ],
        answer: 3,
        explanation: 'At constant speed, the driving force balances both the resistive force and the component of weight down the slope: $F = mg\\sin\\theta + f = (1200)(9.81)(0.10) + 600 = 1177.2 + 600 = 1777.2\\text{ N}$. Useful power output is $P = Fv = 1777.2 \\times 15 = 26\\,658\\text{ W} \\approx 26.7\\text{ kW}$.'
      },
      {
        num: 10,
        topic: '9478-6 Motion in a Circle',
        prompt: 'A small stone of mass $m$ tied to a light inextensible string of length $r$ is whirled in a vertical circle with the minimum speed needed to keep the string taut at the top of the circle. Neglecting air resistance, what is the tension in the string at the lowest point of the circle?',
        options: [
          '$2mg$',
          '$4mg$',
          '$5mg$',
          '$6mg$'
        ],
        answer: 3,
        explanation: 'At the top, minimum speed corresponds to $T_{\\text{top}} = 0$, so $\\frac{mv_{\\text{top}}^2}{r} = mg \\implies v_{\\text{top}}^2 = gr$. By energy conservation over vertical drop $2r$: $\\frac{1}{2}mv_{\\text{bot}}^2 = \\frac{1}{2}mv_{\\text{top}}^2 + mg(2r) \\implies v_{\\text{bot}}^2 = 5gr$. At the bottom, $T_{\\text{bot}} - mg = \\frac{mv_{\\text{bot}}^2}{r} = 5mg \\implies T_{\\text{bot}} = 6mg$.'
      },
      {
        num: 11,
        topic: '9478-7 Gravitational Field',
        prompt: 'Two satellites $X$ and $Y$ of equal mass orbit the same planet in circular orbits of radii $r$ and $4r$ respectively. What are the ratios $\\frac{\\text{total mechanical energy of } X}{\\text{total mechanical energy of } Y}$ and $\\frac{\\text{orbital speed of } X}{\\text{orbital speed of } Y}$?',
        options: [
          '$\\frac{1}{4}$ and $2$',
          '$4$ and $2$',
          '$4$ and $4$',
          '$2$ and $2$'
        ],
        answer: 1,
        explanation: 'Total mechanical energy in a circular orbit of radius $R$ is $E = -\\frac{GMm}{2R} \\propto R^{-1}$, so $\\frac{E_X}{E_Y} = \\frac{-1/r}{-1/(4r)} = 4$. Orbital speed is $v = \\sqrt{\\frac{GM}{R}} \\propto R^{-1/2}$, so $\\frac{v_X}{v_Y} = \\sqrt{\\frac{4r}{r}} = 2$.'
      },
      {
        num: 12,
        topic: '9478-7 Gravitational Field',
        prompt: 'Planet $P$ has twice the radius of Earth and half the mean density of Earth. If the escape speed from Earth\'s surface is $v_E$, what is the escape speed from the surface of Planet $P$?',
        options: [
          '$\\frac{1}{\\sqrt{2}}\\,v_E$',
          '$v_E$',
          '$\\sqrt{2}\\,v_E$',
          '$2v_E$'
        ],
        answer: 2,
        explanation: 'Escape speed is $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$. Substituting $M = \\frac{4}{3}\\pi R^3 \\rho$ gives $v_{\\text{esc}} = R\\sqrt{\\frac{8}{3}\\pi G\\rho} \\propto R\\sqrt{\\rho}$. For Planet $P$, $\\frac{v_P}{v_E} = \\frac{2R_E}{R_E}\\sqrt{\\frac{\\rho_E/2}{\\rho_E}} = 2\\cdot\\frac{1}{\\sqrt{2}} = \\sqrt{2}$.'
      },
      {
        num: 13,
        topic: '9478-10 Oscillations',
        prompt: 'A particle performs simple harmonic motion with amplitude $x_0$. At what displacement $x$ from the equilibrium position is the particle\'s kinetic energy equal to three times its potential energy?',
        options: [
          '$\\pm\\frac{x_0}{2}$',
          '$\\pm\\frac{x_0}{4}$',
          '$\\pm\\frac{x_0}{\\sqrt{2}}$',
          '$\\pm\\frac{\\sqrt{3}}{2}x_0$'
        ],
        answer: 0,
        explanation: 'Total energy is $E = E_k + E_p$. When $E_k = 3E_p$, we have $E = 4E_p \\implies \\frac{E_p}{E} = \\frac{1}{4}$. Since $E_p = \\frac{1}{2}m\\omega^2 x^2$ and $E = \\frac{1}{2}m\\omega^2 x_0^2$, $\\frac{x^2}{x_0^2} = \\frac{1}{4} \\implies x = \\pm\\frac{x_0}{2}$.'
      },
      {
        num: 14,
        topic: '9478-10 Oscillations',
        prompt: 'A mass suspended from a vertical spring oscillates in simple harmonic motion with period $0.80\\text{ s}$ and amplitude $4.0\\text{ cm}$. What is the magnitude of its maximum acceleration, and where does it occur?',
        options: [
          '$0.314\\text{ m s}^{-2}$, at the extreme positions',
          '$2.47\\text{ m s}^{-2}$, at the extreme positions',
          '$2.47\\text{ m s}^{-2}$, at the equilibrium position',
          '$9.87\\text{ m s}^{-2}$, at the extreme positions'
        ],
        answer: 1,
        explanation: 'Angular frequency $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.80} = 2.5\\pi\\text{ rad s}^{-1}$. Maximum acceleration occurs at maximum displacement (extreme positions) where $a_{\\text{max}} = \\omega^2 x_0 = (2.5\\pi)^2(0.040) = 0.25\\pi^2 \\approx 2.47\\text{ m s}^{-2}$.'
      },
      {
        num: 15,
        topic: '9478-8 Temperature & Ideal Gases',
        prompt: 'A sealed container holds a mixture of helium gas (molar mass $4.0\\text{ g mol}^{-1}$) and oxygen gas (molar mass $32.0\\text{ g mol}^{-1}$) in thermal equilibrium at $300\\text{ K}$. What is the ratio $\\frac{\\text{r.m.s. speed of helium atoms}}{\\text{r.m.s. speed of oxygen molecules}}$?',
        options: [
          '$\\frac{1}{2\\sqrt{2}}$',
          '$2$',
          '$2\\sqrt{2}$',
          '$8$'
        ],
        answer: 2,
        explanation: 'In thermal equilibrium at the same temperature $T$, both gases have the same mean translational kinetic energy $\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}k_B T$, so $c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\propto M^{-1/2}$. Thus $\\frac{c_{\\text{rms, He}}}{c_{\\text{rms, O}_2}} = \\sqrt{\\frac{32.0}{4.0}} = \\sqrt{8} = 2\\sqrt{2}$.'
      },
      {
        num: 16,
        topic: '9478-9 First Law of Thermodynamics',
        prompt: 'A fixed mass of an ideal gas undergoes a clockwise rectangular cycle $A \\to B \\to C \\to D \\to A$ on a $p\\text{-}V$ diagram, bounded by $p = 1.0 \\times 10^5\\text{ Pa}$, $p = 3.0 \\times 10^5\\text{ Pa}$, $V = 2.0 \\times 10^{-3}\\text{ m}^3$, and $V = 5.0 \\times 10^{-3}\\text{ m}^3$. What is the net thermal energy supplied to the gas over one complete cycle?',
        options: [
          '$+600\\text{ J}$',
          '$-600\\text{ J}$',
          '$0\\text{ J}$',
          '$+900\\text{ J}$'
        ],
        answer: 0,
        explanation: 'Over a complete cycle, internal energy returns to its initial value ($\\Delta U = 0$). By the First Law, $\\Delta U = Q + W_{\\text{on}} = 0 \\implies Q = -W_{\\text{on}} = W_{\\text{by}}$. For a clockwise cycle on a $p\\text{-}V$ diagram, the net work done by the gas equals the enclosed area: $W_{\\text{by}} = (3.0 - 1.0)\\times 10^5 \\times (5.0 - 2.0)\\times 10^{-3} = +600\\text{ J}$, so $Q = +600\\text{ J}$.'
      },
      {
        num: 17,
        topic: '9478-9 First Law of Thermodynamics',
        prompt: 'A fixed mass of an ideal monatomic gas is heated at constant pressure, absorbing $500\\text{ J}$ of thermal energy. How much work is done by the gas during this expansion?',
        options: [
          '$100\\text{ J}$',
          '$200\\text{ J}$',
          '$300\\text{ J}$',
          '$500\\text{ J}$'
        ],
        answer: 1,
        explanation: 'For an ideal monatomic gas, $\\Delta U = \\frac{3}{2}nR\\Delta T$. At constant pressure, work done by the gas is $W_{\\text{by}} = p\\Delta V = nR\\Delta T$. Hence $Q = \\Delta U + W_{\\text{by}} = \\frac{5}{2}nR\\Delta T$, giving $W_{\\text{by}} = \\frac{2}{5}Q = \\frac{2}{5}(500) = 200\\text{ J}$.'
      },
      {
        num: 18,
        topic: '9478-11 Wave Motion',
        prompt: 'Unpolarised light of intensity $I_0$ passes normally through two ideal polarising filters whose transmission axes are oriented at $60^\\circ$ to each other. What is the intensity of the light emerging from the second filter?',
        options: [
          '$\\frac{1}{8}I_0$',
          '$\\frac{1}{4}I_0$',
          '$\\frac{3}{8}I_0$',
          '$\\frac{1}{2}I_0$'
        ],
        answer: 0,
        explanation: 'Passing unpolarised light through the first ideal polariser halves its intensity: $I_1 = \\frac{1}{2}I_0$. By Malus\'s law, the intensity after the second polariser at $60^\\circ$ is $I_2 = I_1\\cos^2 60^\\circ = \\frac{1}{2}I_0 \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}I_0$.'
      },
      {
        num: 19,
        topic: '9478-11 Wave Motion',
        prompt: 'A progressive sinusoidal wave of frequency $50\\text{ Hz}$ travels at $20\\text{ m s}^{-1}$ along a stretched string. Two points $P$ and $Q$ on the string are separated by $0.10\\text{ m}$ along the direction of wave propagation. What is the phase difference between the oscillations of $P$ and $Q$?',
        options: [
          '$\\frac{\\pi}{4}\\text{ rad}$',
          '$\\pi\\text{ rad}$',
          '$\\frac{\\pi}{2}\\text{ rad}$',
          '$\\frac{3\\pi}{2}\\text{ rad}$'
        ],
        answer: 2,
        explanation: 'The wavelength is $\\lambda = \\frac{v}{f} = \\frac{20}{50} = 0.40\\text{ m}$. The phase difference between two points separated by $\\Delta x = 0.10\\text{ m}$ is $\\Delta\\phi = \\frac{2\\pi\\Delta x}{\\lambda} = \\frac{2\\pi(0.10)}{0.40} = \\frac{\\pi}{2}\\text{ rad}$.'
      },
      {
        num: 20,
        topic: '9478-12 Superposition',
        prompt: 'A cylindrical air pipe of length $0.60\\text{ m}$ is closed at one end and open at the other. The speed of sound in air is $330\\text{ m s}^{-1}$ and end corrections are negligible. What is the third lowest resonant frequency of the pipe?',
        options: [
          '$413\\text{ Hz}$',
          '$550\\text{ Hz}$',
          '$825\\text{ Hz}$',
          '$688\\text{ Hz}$'
        ],
        answer: 3,
        explanation: 'A pipe closed at one end and open at the other resonates only at odd harmonics: $f_1, 3f_1, 5f_1, \\dots$. The fundamental is $f_1 = \\frac{v}{4L} = \\frac{330}{4(0.60)} = 137.5\\text{ Hz}$. The third lowest resonant frequency is the fifth harmonic: $5f_1 = 5 \\times 137.5 = 687.5\\text{ Hz} \\approx 688\\text{ Hz}$.'
      },
      {
        num: 21,
        topic: '9478-12 Superposition',
        prompt: 'Monochromatic light of wavelength $550\\text{ nm}$ is incident normally on a diffraction grating ruled with $500\\text{ lines mm}^{-1}$. What is the total number of bright maxima (including the central maximum) that can be observed?',
        options: [
          '$3$',
          '$6$',
          '$7$',
          '$9$'
        ],
        answer: 2,
        explanation: 'The slit separation is $d = \\frac{10^{-3}\\text{ m}}{500} = 2.0 \\times 10^{-6}\\text{ m}$. Since $d\\sin\\theta = n\\lambda$ and $\\sin\\theta \\le 1$, the highest order is $n_{\\text{max}} = \\lfloor d/\\lambda \\rfloor = \\lfloor \\frac{2.0\\times 10^{-6}}{5.50\\times 10^{-7}} \\rfloor = \\lfloor 3.64 \\rfloor = 3$. Including orders $-3, -2, -1, 0, +1, +2, +3$, there are $2(3) + 1 = 7$ maxima.'
      },
      {
        num: 22,
        topic: '9478-13 Electric Fields',
        prompt: 'Two point charges $+4Q$ and $-Q$ are fixed on the $x$-axis at $x = 0$ and $x = d$ respectively. At what finite position on the $x$-axis is the net electric field strength zero?',
        options: [
          '$x = -d$',
          '$x = \\frac{2}{3}d$',
          '$x = \\frac{4}{3}d$',
          '$x = 2d$'
        ],
        answer: 3,
        explanation: 'For opposite-sign charges, the zero-field point lies outside the segment joining them, closer to the smaller-magnitude charge ($x > d$). Setting field magnitudes equal: $\\frac{4Q}{x^2} = \\frac{Q}{(x - d)^2} \\implies \\frac{2}{x} = \\frac{1}{x - d} \\implies 2x - 2d = x \\implies x = 2d$.'
      },
      {
        num: 23,
        topic: '9478-15 D.C. Circuits',
        prompt: 'A cell of e.m.f. $E$ and internal resistance $r$ is connected across a variable resistor $R$. When $R = 3.0\\,\\Omega$, the terminal potential difference is $4.5\\text{ V}$. When $R = 9.0\\,\\Omega$, the terminal potential difference is $5.4\\text{ V}$. What is the internal resistance $r$ of the cell?',
        options: [
          '$0.50\\,\\Omega$',
          '$1.0\\,\\Omega$',
          '$1.5\\,\\Omega$',
          '$2.0\\,\\Omega$'
        ],
        answer: 1,
        explanation: 'Currents are $I_1 = \\frac{4.5}{3.0} = 1.5\\text{ A}$ and $I_2 = \\frac{5.4}{9.0} = 0.60\\text{ A}$. Using $E = V + Ir$: $E = 4.5 + 1.5r$ and $E = 5.4 + 0.60r$. Equating gives $0.90r = 0.90 \\implies r = 1.0\\,\\Omega$ (and $E = 6.0\\text{ V}$).'
      },
      {
        num: 24,
        topic: '9478-16 Capacitance',
        prompt: 'A $200\\,\\mu\\text{F}$ capacitor is charged to $12.0\\text{ V}$ and then discharged through a $50\\text{ k}\\Omega$ resistor. What is the time taken for the electrostatic energy stored in the capacitor to fall to one-quarter of its initial value?',
        options: [
          '$3.47\\text{ s}$',
          '$6.93\\text{ s}$',
          '$10.0\\text{ s}$',
          '$13.9\\text{ s}$'
        ],
        answer: 1,
        explanation: 'The time constant is $\\tau = RC = (50\\times 10^3)(200\\times 10^{-6}) = 10.0\\text{ s}$. Stored energy $E = \\frac{1}{2}CV^2 = E_0 e^{-2t/\\tau}$. Setting $\\frac{E}{E_0} = \\frac{1}{4}$ gives $e^{-2t/\\tau} = \\frac{1}{4} \\implies e^{-t/\\tau} = \\frac{1}{2} \\implies t = \\tau\\ln 2 = 10.0 \\times 0.693 = 6.93\\text{ s}$.'
      },
      {
        num: 25,
        topic: '9478-17 Electromagnetism',
        prompt: 'A proton (mass $m$, charge $+e$) and an alpha particle (mass $4m$, charge $+2e$) are accelerated from rest through the same potential difference $V$ and then enter a uniform magnetic field $B$ perpendicularly. What is the ratio $\\frac{r_\\alpha}{r_p}$ of the radii of their circular paths?',
        options: [
          '$\\sqrt{2}$',
          '$1$',
          '$2$',
          '$2\\sqrt{2}$'
        ],
        answer: 0,
        explanation: 'From $\\frac{1}{2}mv^2 = qV$, $v = \\sqrt{\\frac{2qV}{m}}$. The circular path radius is $r = \\frac{mv}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}} \\propto \\sqrt{\\frac{m}{q}}$. Hence $\\frac{r_\\alpha}{r_p} = \\sqrt{\\frac{4m/(2e)}{m/e}} = \\sqrt{2}$.'
      },
      {
        num: 26,
        topic: '9478-18 Electromagnetic Induction',
        prompt: 'A straight conducting rod of length $0.50\\text{ m}$ slides at a constant speed of $4.0\\text{ m s}^{-1}$ along two smooth parallel horizontal rails of negligible resistance connected at one end by a $2.0\\,\\Omega$ resistor. A uniform vertical magnetic field of $0.40\\text{ T}$ acts perpendicularly to the plane of the rails. What horizontal force must be applied to maintain this constant speed?',
        options: [
          '$0.040\\text{ N}$',
          '$0.080\\text{ N}$',
          '$0.16\\text{ N}$',
          '$0.32\\text{ N}$'
        ],
        answer: 1,
        explanation: 'Induced e.m.f. is $\\varepsilon = BLv = (0.40)(0.50)(4.0) = 0.80\\text{ V}$, driving an induced current $I = \\frac{\\varepsilon}{R} = \\frac{0.80}{2.0} = 0.40\\text{ A}$. By Lenz\'s law, the magnetic braking force opposes motion with magnitude $F = BIL = (0.40)(0.40)(0.50) = 0.080\\text{ N}$, which the applied force must balance.'
      },
      {
        num: 27,
        topic: '9478-19 Alternating Current',
        prompt: 'A sinusoidal alternating voltage of peak value $12\\text{ V}$ is applied across a $6.0\\,\\Omega$ resistor connected in series with an ideal diode. What is the mean power dissipated in the resistor?',
        options: [
          '$3.0\\text{ W}$',
          '$12.0\\text{ W}$',
          '$6.0\\text{ W}$',
          '$24.0\\text{ W}$'
        ],
        answer: 2,
        explanation: 'Without the diode, full-cycle mean power would be $P_{\\text{full}} = \\frac{V_0^2}{2R} = \\frac{12^2}{2(6.0)} = 12.0\\text{ W}$. An ideal diode performs half-wave rectification, blocking current for half of every cycle, so the mean power is halved: $P = \\frac{V_0^2}{4R} = 6.0\\text{ W}$.'
      },
      {
        num: 28,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'Monochromatic radiation of wavelength $300\\text{ nm}$ is incident on a metal surface whose work function is $2.50\\text{ eV}$. What is the stopping potential required to prevent the most energetic photoelectrons from reaching the collector?',
        options: [
          '$1.64\\text{ V}$',
          '$0.82\\text{ V}$',
          '$2.50\\text{ V}$',
          '$4.14\\text{ V}$'
        ],
        answer: 0,
        explanation: 'Photon energy is $E = \\frac{hc}{\\lambda} = \\frac{(6.63\\times 10^{-34})(3.00\\times 10^8)}{300\\times 10^{-9}} = 6.63\\times 10^{-19}\\text{ J} = \\frac{6.63\\times 10^{-19}}{1.60\\times 10^{-19}}\\text{ eV} = 4.14\\text{ eV}$. From $eV_s = E - \\Phi$, $V_s = 4.14 - 2.50 = 1.64\\text{ V}$.'
      },
      {
        num: 29,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'An electron is confined within a one-dimensional infinite potential well of width $L$. When it transitions from the $n = 3$ energy state to the $n = 1$ ground state, it emits a photon of wavelength $\\lambda_1$. What is the wavelength of the photon emitted when it transitions from $n = 2$ to $n = 1$?',
        options: [
          '$\\frac{3}{8}\\lambda_1$',
          '$\\frac{4}{3}\\lambda_1$',
          '$2\\lambda_1$',
          '$\\frac{8}{3}\\lambda_1$'
        ],
        answer: 3,
        explanation: 'The energy levels of a 1D infinite potential well are $E_n = \\frac{n^2 h^2}{8mL^2} = n^2 E_1$. Thus $\\Delta E_{3\\to 1} = (3^2 - 1^2)E_1 = 8E_1$ and $\\Delta E_{2\\to 1} = (2^2 - 1^2)E_1 = 3E_1$. Since $\\lambda = \\frac{hc}{\\Delta E} \\propto \\frac{1}{\\Delta E}$, $\\lambda_2 = \\frac{8}{3}\\lambda_1$.'
      },
      {
        num: 30,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'A Geiger-Muller counter placed near a radioactive sample records a count rate of $420\\text{ s}^{-1}$. After $18\\text{ minutes}$, the recorded count rate falls to $70\\text{ s}^{-1}$. Given that the constant background count rate is $20\\text{ s}^{-1}$, what is the half-life of the sample?',
        options: [
          '$4.5\\text{ minutes}$',
          '$6.0\\text{ minutes}$',
          '$7.0\\text{ minutes}$',
          '$9.0\\text{ minutes}$'
        ],
        answer: 1,
        explanation: 'Subtracting the $20\\text{ s}^{-1}$ background gives corrected count rates $C_0 = 420 - 20 = 400\\text{ s}^{-1}$ and $C = 70 - 20 = 50\\text{ s}^{-1}$. Since $\\frac{C}{C_0} = \\frac{50}{400} = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3$, three half-lives have elapsed in $18\\text{ minutes}$, so $t_{1/2} = \\frac{18}{3} = 6.0\\text{ minutes}$.'
      }
    ]
  },
  {
    id: 'phys-p1b',
    code: '9478 Paper 1B',
    title: 'H2 Physics Paper 1 — Multiple Choice (Set B · 30 MCQs · 30 Marks)',
    durationMins: 60,
    totalMarks: 30,
    questions: [
      {
        num: 1,
        topic: '9478-1 Quantities & Measurement',
        prompt: 'Which of the following is the best order-of-magnitude estimate of the kinetic energy of a fully loaded commercial passenger bus travelling along an expressway?',
        options: [
          '$3 \\times 10^2\\text{ J}$',
          '$3 \\times 10^4\\text{ J}$',
          '$3 \\times 10^6\\text{ J}$',
          '$3 \\times 10^8\\text{ J}$'
        ],
        answer: 2,
        explanation: 'A loaded passenger bus has mass $m \\approx 1.5 \\times 10^4\\text{ kg}$ ($15\\text{ tonnes}$) and expressway speed $v \\approx 20\\text{ m s}^{-1}$ ($72\\text{ km h}^{-1}$). Its kinetic energy is $E_k = \\frac{1}{2}mv^2 \\approx \\frac{1}{2}(1.5\\times 10^4)(20)^2 = 3 \\times 10^6\\text{ J}$.'
      },
      {
        num: 2,
        topic: '9478-1 Quantities & Measurement',
        prompt: 'A micrometer screw gauge has a zero error of $+0.04\\text{ mm}$. A student measures the diameter of a wire five times without correcting for the zero error and obtains values tightly clustered around $1.24\\text{ mm}$ with a spread of $\\pm 0.01\\text{ mm}$, while the true diameter is $1.20\\text{ mm}$. How should these uncorrected measurements be described?',
        options: [
          'High precision and low accuracy',
          'Low precision and high accuracy',
          'High precision and high accuracy',
          'Low precision and low accuracy'
        ],
        answer: 0,
        explanation: 'The small spread ($\\pm 0.01\\text{ mm}$) indicates small random error and therefore high precision. The uncorrected $+0.04\\text{ mm}$ zero error shifts the mean away from the true value, indicating a large systematic error and therefore low accuracy.'
      },
      {
        num: 3,
        topic: '9478-2 Kinematics',
        prompt: 'A particle starts from rest at $t = 0$ and moves in a straight line. Its acceleration increases linearly from $0$ at $t = 0$ to $6.0\\text{ m s}^{-2}$ at $t = 4.0\\text{ s}$, and then remains constant at $6.0\\text{ m s}^{-2}$ until $t = 6.0\\text{ s}$. What is its velocity at $t = 6.0\\text{ s}$?',
        options: [
          '$12.0\\text{ m s}^{-1}$',
          '$18.0\\text{ m s}^{-1}$',
          '$24.0\\text{ m s}^{-1}$',
          '$36.0\\text{ m s}^{-1}$'
        ],
        answer: 2,
        explanation: 'Change in velocity equals the area under the acceleration-time graph: $\\Delta v = \\frac{1}{2}(4.0)(6.0) + (6.0 - 4.0)(6.0) = 12.0 + 12.0 = 24.0\\text{ m s}^{-1}$. Starting from rest, $v(6.0\\text{ s}) = 24.0\\text{ m s}^{-1}$.'
      },
      {
        num: 4,
        topic: '9478-2 Kinematics',
        prompt: 'Stone $A$ is dropped from rest from the top of a $45\\text{ m}$ tall vertical cliff. At the same instant, Stone $B$ is projected vertically upwards from the foot of the cliff at $30\\text{ m s}^{-1}$. Neglecting air resistance and taking $g = 10\\text{ m s}^{-2}$, at what height above the foot of the cliff do the two stones pass each other?',
        options: [
          '$11.3\\text{ m}$',
          '$22.5\\text{ m}$',
          '$37.5\\text{ m}$',
          '$33.8\\text{ m}$'
        ],
        answer: 3,
        explanation: 'Both stones share the same acceleration $g$ downwards, so their relative acceleration is zero and their relative speed of approach is $30\\text{ m s}^{-1}$. They meet after $t = \\frac{45}{30} = 1.5\\text{ s}$. The height above the foot is $y = 30(1.5) - \\frac{1}{2}(10)(1.5)^2 = 45 - 11.25 = 33.75\\text{ m} \\approx 33.8\\text{ m}$.'
      },
      {
        num: 5,
        topic: '9478-3 Dynamics',
        prompt: 'Two blocks $X$ (mass $3.0\\text{ kg}$) and $Y$ (mass $2.0\\text{ kg}$) rest in contact on a smooth horizontal floor. A horizontal force of $25\\text{ N}$ pushes block $X$ towards block $Y$. What is the magnitude of the contact force exerted by $Y$ on $X$?',
        options: [
          '$5.0\\text{ N}$',
          '$10\\text{ N}$',
          '$15\\text{ N}$',
          '$25\\text{ N}$'
        ],
        answer: 1,
        explanation: 'Both blocks accelerate together at $a = \\frac{25}{3.0 + 2.0} = 5.0\\text{ m s}^{-2}$. The net horizontal force on $Y$ is the contact force from $X$: $F_{X\\to Y} = m_Y a = (2.0)(5.0) = 10\\text{ N}$. By Newton\'s Third Law, the force exerted by $Y$ on $X$ has equal magnitude $10\\text{ N}$.'
      },
      {
        num: 6,
        topic: '9478-3 Dynamics',
        prompt: 'A stationary unstable nucleus splits into two fragments of masses $m_1$ and $m_2$, where $m_1 = 3m_2$. What is the ratio $\\frac{\\text{kinetic energy of fragment 1}}{\\text{kinetic energy of fragment 2}}$?',
        options: [
          '$\\frac{1}{9}$',
          '$\\frac{1}{3}$',
          '$3$',
          '$9$'
        ],
        answer: 1,
        explanation: 'By conservation of linear momentum, the two fragments recoil with equal and opposite momenta of magnitude $p$. Since $E_k = \\frac{p^2}{2m}$, kinetic energy is inversely proportional to mass: $\\frac{E_{k1}}{E_{k2}} = \\frac{m_2}{m_1} = \\frac{1}{3}$.'
      },
      {
        num: 7,
        topic: '9478-4 Forces',
        prompt: 'Three identical light springs, each of spring constant $k$, are arranged so that two springs are in parallel and this parallel pair is connected in series with the third spring. What is the effective spring constant of the entire combination?',
        options: [
          '$\\frac{2}{3}k$',
          '$\\frac{1}{3}k$',
          '$\\frac{3}{2}k$',
          '$3k$'
        ],
        answer: 0,
        explanation: 'Two identical springs in parallel have combined spring constant $k_p = k + k = 2k$. Connecting this in series with a third spring of constant $k$ gives $\\frac{1}{k_{\\text{eff}}} = \\frac{1}{2k} + \\frac{1}{k} = \\frac{3}{2k} \\implies k_{\\text{eff}} = \\frac{2}{3}k$.'
      },
      {
        num: 8,
        topic: '9478-4 Forces',
        prompt: 'A uniform rectangular block of height $h$ and base width $w$ rests on a rough inclined plane whose angle $\\theta$ to the horizontal is slowly increased. Assuming the block does not slip, at what angle $\\theta$ does it just begin to topple?',
        options: [
          '$\\tan^{-1}\\!\\left(\\frac{w}{h}\\right)$',
          '$\\tan^{-1}\\!\\left(\\frac{h}{w}\\right)$',
          '$\\sin^{-1}\\!\\left(\\frac{w}{h}\\right)$',
          '$\\cos^{-1}\\!\\left(\\frac{w}{h}\\right)$'
        ],
        answer: 0,
        explanation: 'The block is on the verge of toppling when the vertical line of action of its weight through its centre of gravity passes directly through the lower edge of the base. From right-angled geometry, $\\tan\\theta = \\frac{w/2}{h/2} = \\frac{w}{h}$, so $\\theta = \\tan^{-1}(w/h)$.'
      },
      {
        num: 9,
        topic: '9478-5 Work, Energy & Power',
        prompt: 'A block of mass $2.0\\text{ kg}$ slides from rest down a rough curved track through a vertical drop of $5.0\\text{ m}$, reaching the bottom with a speed of $8.0\\text{ m s}^{-1}$. Taking $g = 9.81\\text{ m s}^{-2}$, how much work is done against friction along the track?',
        options: [
          '$16.1\\text{ J}$',
          '$34.1\\text{ J}$',
          '$64.0\\text{ J}$',
          '$98.1\\text{ J}$'
        ],
        answer: 1,
        explanation: 'Loss in gravitational potential energy is $\\Delta E_p = mgh = (2.0)(9.81)(5.0) = 98.1\\text{ J}$. Gain in kinetic energy is $\\Delta E_k = \\frac{1}{2}(2.0)(8.0)^2 = 64.0\\text{ J}$. By energy conservation, work done against friction is $W_f = 98.1 - 64.0 = 34.1\\text{ J}$.'
      },
      {
        num: 10,
        topic: '9478-6 Motion in a Circle',
        prompt: 'A small bob of mass $m$ suspended from a light string of length $L$ moves in a horizontal circle as a conical pendulum, with the string maintaining a constant angle $\\theta$ to the vertical. What is the period of revolution of the bob?',
        options: [
          '$2\\pi\\sqrt{\\frac{L}{g}}$',
          '$2\\pi\\sqrt{\\frac{L\\sin\\theta}{g}}$',
          '$2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$',
          '$2\\pi\\sqrt{\\frac{L}{g\\cos\\theta}}$'
        ],
        answer: 2,
        explanation: 'Vertical equilibrium gives $T\\cos\\theta = mg$, and horizontal centripetal force gives $T\\sin\\theta = m\\omega^2(L\\sin\\theta)$. Dividing eliminates $T$ and $\\sin\\theta$: $\\omega^2 = \\frac{g}{L\\cos\\theta}$, so the period is $\\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$.'
      },
      {
        num: 11,
        topic: '9478-7 Gravitational Field',
        prompt: 'At the poles of a spherical planet of radius $R$, the gravitational field strength is $g_0$. The planet rotates about its axis with angular velocity $\\omega$. What is the apparent weight of a mass $m$ resting on a spring scale at the equator?',
        options: [
          '$mg_0$',
          '$m(g_0 - \\omega^2 R)$',
          '$m(g_0 + \\omega^2 R)$',
          '$m\\omega^2 R$'
        ],
        answer: 1,
        explanation: 'At the equator, part of the gravitational pull $mg_0$ provides the centripetal force $m\\omega^2 R$ required to keep the mass rotating with the planet: $mg_0 - N = m\\omega^2 R$. The scale reading (apparent weight) is therefore $N = m(g_0 - \\omega^2 R)$.'
      },
      {
        num: 12,
        topic: '9478-7 Gravitational Field',
        prompt: 'A satellite of mass $m$ is launched from the surface of a non-rotating planet of mass $M$ and radius $R$ into a circular orbit of radius $2R$ around the planet\'s centre. What is the minimum energy required for this launch?',
        options: [
          '$\\frac{GMm}{4R}$',
          '$\\frac{GMm}{2R}$',
          '$\\frac{GMm}{R}$',
          '$\\frac{3GMm}{4R}$'
        ],
        answer: 3,
        explanation: 'On the surface (at rest), total energy is $E_i = -\\frac{GMm}{R}$. In a circular orbit of radius $2R$, total mechanical energy is $E_f = -\\frac{GMm}{2(2R)} = -\\frac{GMm}{4R}$. Minimum energy required is $\\Delta E = E_f - E_i = -\\frac{GMm}{4R} - \\left(-\\frac{GMm}{R}\\right) = \\frac{3GMm}{4R}$.'
      },
      {
        num: 13,
        topic: '9478-10 Oscillations',
        prompt: 'A particle executes simple harmonic motion with period $T$ and amplitude $x_0$. What is the shortest time taken for the particle to move from the equilibrium position $x = 0$ to $x = +\\frac{x_0}{2}$?',
        options: [
          '$\\frac{T}{12}$',
          '$\\frac{T}{8}$',
          '$\\frac{T}{6}$',
          '$\\frac{T}{4}$'
        ],
        answer: 0,
        explanation: 'Taking $x = x_0\\sin\\left(\\frac{2\\pi t}{T}\\right)$, setting $x = \\frac{x_0}{2}$ gives $\\sin\\left(\\frac{2\\pi t}{T}\\right) = \\frac{1}{2}$. The smallest positive solution is $\\frac{2\\pi t}{T} = \\frac{\\pi}{6} \\implies t = \\frac{T}{12}$. (It is shorter than $T/8$ because the particle moves fastest near equilibrium.)'
      },
      {
        num: 14,
        topic: '9478-10 Oscillations',
        prompt: 'A lightly damped oscillating system is driven by a sinusoidal force of constant amplitude and variable frequency. If the degree of damping is increased slightly (while remaining underdamped), how do the peak amplitude and the resonant frequency change?',
        options: [
          'The peak amplitude decreases and the resonant frequency remains unchanged.',
          'The peak amplitude decreases and the resonant frequency increases slightly.',
          'The peak amplitude remains unchanged and the resonant frequency decreases slightly.',
          'The peak amplitude decreases and the resonant frequency decreases slightly.'
        ],
        answer: 3,
        explanation: 'Increasing damping dissipates more energy per cycle, lowering the maximum (resonant) amplitude across the resonance curve, and shifts the resonant peak slightly downwards to a lower frequency below the undamped natural frequency.'
      },
      {
        num: 15,
        topic: '9478-8 Temperature & Ideal Gases',
        prompt: 'Two rigid vessels $X$ and $Y$ of equal volume $V$ are connected by a narrow tube of negligible volume and contain an ideal gas at pressure $p_0$ and temperature $300\\text{ K}$. Vessel $X$ is maintained at $300\\text{ K}$ while vessel $Y$ is heated to $600\\text{ K}$. What is the new equilibrium pressure in the vessels?',
        options: [
          '$\\frac{5}{4}p_0$',
          '$\\frac{4}{3}p_0$',
          '$\\frac{3}{2}p_0$',
          '$2p_0$'
        ],
        answer: 1,
        explanation: 'Total amount of gas $n$ is conserved. Initially $n = \\frac{p_0 V}{300R} + \\frac{p_0 V}{300R} = \\frac{2p_0 V}{300R}$. Finally $n = \\frac{pV}{300R} + \\frac{pV}{600R} = \\frac{3pV}{600R} = \\frac{pV}{200R}$. Equating gives $\\frac{p}{200} = \\frac{2p_0}{300} \\implies p = \\frac{4}{3}p_0$.'
      },
      {
        num: 16,
        topic: '9478-9 First Law of Thermodynamics',
        prompt: 'A fixed mass of an ideal gas is compressed rapidly inside a thermally insulated cylinder. Letting $Q$ be the heat supplied to the gas, $W$ the work done on the gas, and $\\Delta U$ the change in internal energy, which row is correct?',
        options: [
          '$Q < 0$, $W > 0$, $\\Delta U = 0$',
          '$Q = 0$, $W < 0$, $\\Delta U < 0$',
          '$Q = 0$, $W > 0$, $\\Delta U > 0$',
          '$Q > 0$, $W > 0$, $\\Delta U > 0$'
        ],
        answer: 2,
        explanation: 'A rapid compression in an insulated cylinder is adiabatic, so no heat is exchanged ($Q = 0$). Compression means positive work is done on the gas ($W > 0$). By $\\Delta U = Q + W$, $\\Delta U = W > 0$ (the gas temperature increases).'
      },
      {
        num: 17,
        topic: '9478-9 First Law of Thermodynamics',
        prompt: 'In a continuous-flow electrical calorimeter, liquid flows at $2.0\\text{ g s}^{-1}$ and experiences a steady temperature rise of $5.0\\text{ K}$ when the heater power is $30\\text{ W}$. When the flow rate is doubled to $4.0\\text{ g s}^{-1}$, a heater power of $54\\text{ W}$ is needed to maintain the same $5.0\\text{ K}$ temperature rise. What is the specific heat capacity of the liquid?',
        options: [
          '$2400\\text{ J kg}^{-1}\\text{ K}^{-1}$',
          '$1200\\text{ J kg}^{-1}\\text{ K}^{-1}$',
          '$2700\\text{ J kg}^{-1}\\text{ K}^{-1}$',
          '$3000\\text{ J kg}^{-1}\\text{ K}^{-1}$'
        ],
        answer: 0,
        explanation: 'Because the temperature rise is identical in both trials, the rate of heat loss $h$ to the surroundings is the same: $P_1 = \\dot{m}_1 c\\Delta T + h$ and $P_2 = \\dot{m}_2 c\\Delta T + h$. Subtracting eliminates $h$: $54 - 30 = (4.0 - 2.0)\\times 10^{-3} \\times c \\times 5.0 \\implies 24 = 0.010\\,c \\implies c = 2400\\text{ J kg}^{-1}\\text{ K}^{-1}$.'
      },
      {
        num: 18,
        topic: '9478-11 Wave Motion',
        prompt: 'A point source emits sound waves uniformly in all directions with negligible energy absorption in air. At a distance of $4.0\\text{ m}$ from the source, the wave amplitude is $A_0$. What is the wave amplitude at a distance of $12.0\\text{ m}$ from the source?',
        options: [
          '$\\frac{A_0}{9}$',
          '$\\frac{A_0}{3}$',
          '$\\frac{A_0}{\\sqrt{3}}$',
          '$\\frac{A_0}{27}$'
        ],
        answer: 1,
        explanation: 'For a spherical wave, intensity obeys the inverse-square law $I \\propto \\frac{1}{r^2}$, while $I \\propto A^2$. Combining these gives $A \\propto \\frac{1}{r}$. Tripling the distance from $4.0\\text{ m}$ to $12.0\\text{ m}$ reduces the amplitude by a factor of $3$, to $\\frac{A_0}{3}$.'
      },
      {
        num: 19,
        topic: '9478-11 Wave Motion',
        prompt: 'A sinusoidal transverse wave propagates to the right along a horizontal string. At a particular instant, a particle $P$ on the string is at its equilibrium position ($y = 0$) on a downward-sloping portion of the wave profile. What are the velocity and acceleration of $P$ at this instant?',
        options: [
          'Velocity is downwards; acceleration is zero.',
          'Velocity is upwards; acceleration is downwards.',
          'Velocity is upwards; acceleration is zero.',
          'Velocity is zero; acceleration is upwards.'
        ],
        answer: 2,
        explanation: 'Because $P$ is at $y = 0$, its SHM acceleration $a = -\\omega^2 y = 0$. Translating the wave profile slightly to the right moves the crest on the left into $P$\'s position, so $P$ must be moving upwards at this instant.'
      },
      {
        num: 20,
        topic: '9478-12 Superposition',
        prompt: 'In a double-slit interference experiment using light of wavelength $600\\text{ nm}$, the fringe separation on a distant screen is $3.0\\text{ mm}$. If the slit separation is halved and the light is replaced by wavelength $450\\text{ nm}$ (with screen distance unchanged), what is the new fringe separation?',
        options: [
          '$1.1\\text{ mm}$',
          '$2.25\\text{ mm}$',
          '$4.5\\text{ mm}$',
          '$6.0\\text{ mm}$'
        ],
        answer: 2,
        explanation: 'Fringe separation is $x = \\frac{\\lambda D}{a}$. Halving $a$ doubles $x$, while changing $\\lambda$ from $600\\text{ nm}$ to $450\\text{ nm}$ multiplies $x$ by $\\frac{450}{600} = \\frac{3}{4}$. Thus $x\' = 3.0 \\times 2 \\times \\frac{3}{4} = 4.5\\text{ mm}$.'
      },
      {
        num: 21,
        topic: '9478-12 Superposition',
        prompt: 'Two distant point sources emitting monochromatic light of wavelength $500\\text{ nm}$ are viewed through a single slit of width $2.5\\text{ mm}$. What is the minimum angular separation between the two sources for their images to be just resolved?',
        options: [
          '$5.0 \\times 10^{-5}\\text{ rad}$',
          '$1.0 \\times 10^{-4}\\text{ rad}$',
          '$2.0 \\times 10^{-4}\\text{ rad}$',
          '$4.0 \\times 10^{-4}\\text{ rad}$'
        ],
        answer: 2,
        explanation: 'By the Rayleigh criterion for a single slit of width $b$, the minimum resolvable angular separation is $\\theta_{\\text{min}} \\approx \\frac{\\lambda}{b} = \\frac{500 \\times 10^{-9}}{2.5 \\times 10^{-3}} = 2.0 \\times 10^{-4}\\text{ rad}$.'
      },
      {
        num: 22,
        topic: '9478-13 Electric Fields',
        prompt: 'An electron enters the uniform electric field between two horizontal parallel plates of length $L$ and separation $d$, with potential difference $V$ across them, travelling horizontally with kinetic energy $E_k$. Assuming it does not strike a plate, what is its vertical deflection as it leaves the plates?',
        options: [
          '$\\frac{eVL^2}{4dE_k}$',
          '$\\frac{eVL^2}{2dE_k}$',
          '$\\frac{eVL}{2dE_k}$',
          '$\\frac{eVL^2}{dE_k}$'
        ],
        answer: 0,
        explanation: 'Time spent between plates is $t = \\frac{L}{v}$, and vertical acceleration is $a = \\frac{eE}{m} = \\frac{eV}{md}$. The vertical deflection is $y = \\frac{1}{2}at^2 = \\frac{1}{2}\\left(\\frac{eV}{md}\\right)\\frac{L^2}{v^2} = \\frac{eVL^2}{4d(\\frac{1}{2}mv^2)} = \\frac{eVL^2}{4dE_k}$.'
      },
      {
        num: 23,
        topic: '9478-14 Current of Electricity',
        prompt: 'A uniform cylindrical metal wire of resistance $R$ is stretched uniformly to twice its original length while its volume and temperature remain constant. What is its new resistance?',
        options: [
          '$R$',
          '$2R$',
          '$8R$',
          '$4R$'
        ],
        answer: 3,
        explanation: 'Constant volume $AL = \\text{const}$ means doubling length ($L\' = 2L$) halves the cross-sectional area ($A\' = A/2$). Thus $R\' = \\rho\\frac{L\'}{A\'} = \\rho\\frac{2L}{A/2} = 4R$.'
      },
      {
        num: 24,
        topic: '9478-16 Capacitance',
        prompt: 'A $4.0\\,\\mu\\text{F}$ capacitor is charged to $12\\text{ V}$, disconnected from the supply, and then connected in parallel across an initially uncharged $2.0\\,\\mu\\text{F}$ capacitor. Once equilibrium is reached, what is the total energy stored in the two capacitors, and how much energy has been dissipated in the circuit?',
        options: [
          '$288\\,\\mu\\text{J}$ stored and $0\\,\\mu\\text{J}$ dissipated',
          '$192\\,\\mu\\text{J}$ stored and $96\\,\\mu\\text{J}$ dissipated',
          '$144\\,\\mu\\text{J}$ stored and $144\\,\\mu\\text{J}$ dissipated',
          '$96\\,\\mu\\text{J}$ stored and $192\\,\\mu\\text{J}$ dissipated'
        ],
        answer: 1,
        explanation: 'Initial charge is $Q_0 = (4.0\\,\\mu\\text{F})(12\\text{ V}) = 48\\,\\mu\\text{C}$ and initial energy is $E_i = \\frac{1}{2}(4.0\\times 10^{-6})(12)^2 = 288\\,\\mu\\text{J}$. In parallel, $C_{\\text{tot}} = 6.0\\,\\mu\\text{F}$, so charge conservation gives final voltage $V_f = \\frac{48}{6.0} = 8.0\\text{ V}$. Final stored energy is $E_f = \\frac{1}{2}(6.0\\times 10^{-6})(8.0)^2 = 192\\,\\mu\\text{J}$, leaving $288 - 192 = 96\\,\\mu\\text{J}$ dissipated as heat/radiation.'
      },
      {
        num: 25,
        topic: '9478-17 Electromagnetism',
        prompt: 'A beam of singly-charged positive ions enters a region containing a uniform electric field $E = 2.0 \\times 10^4\\text{ V m}^{-1}$ perpendicular to a uniform magnetic field $B = 0.50\\text{ T}$, arranged so that the electric and magnetic forces oppose each other. What happens to an ion entering perpendicularly at speed $5.0 \\times 10^4\\text{ m s}^{-1}$?',
        options: [
          'It passes straight through without deflection.',
          'It is deflected in the direction of the electric force because $qE > Bqv$.',
          'It slows down without changing direction.',
          'It is deflected in the direction of the magnetic force because $Bqv > qE$.'
        ],
        answer: 3,
        explanation: 'An undeflected ion must satisfy $qE = Bqv_0 \\implies v_0 = \\frac{E}{B} = \\frac{2.0\\times 10^4}{0.50} = 4.0\\times 10^4\\text{ m s}^{-1}$. Since $v = 5.0\\times 10^4\\text{ m s}^{-1} > v_0$, the magnetic force exceeds the electric force ($Bqv > qE$), deflecting the ion in the direction of the magnetic force.'
      },
      {
        num: 26,
        topic: '9478-18 Electromagnetic Induction',
        prompt: 'A flat circular coil of $200$ turns and cross-sectional area $0.015\\text{ m}^2$ rotates at a constant frequency of $50\\text{ Hz}$ about a diameter perpendicular to a uniform magnetic field of $0.20\\text{ T}$. What is the peak e.m.f. induced in the coil?',
        options: [
          '$30.0\\text{ V}$',
          '$60.0\\text{ V}$',
          '$188\\text{ V}$',
          '$377\\text{ V}$'
        ],
        answer: 2,
        explanation: 'Flux linkage is $\\Phi = NBA\\cos(\\omega t)$, so induced e.m.f. is $\\varepsilon = NBA\\omega\\sin(\\omega t)$ with peak $\\varepsilon_0 = NBA(2\\pi f) = (200)(0.20)(0.015)(2\\pi \\times 50) = 60\\pi \\approx 188\\text{ V}$.'
      },
      {
        num: 27,
        topic: '9478-19 Alternating Current',
        prompt: 'Electrical power $P$ is transmitted through cables of total resistance $R$ at an r.m.s. voltage $V$. If an ideal step-up transformer increases the transmission voltage by a factor of $10$ while delivering the same power $P$, how does the power dissipated as heat in the cables change?',
        options: [
          'Decreases by a factor of $100$',
          'Decreases by a factor of $10$',
          'Increases by a factor of $10$',
          'Increases by a factor of $100$'
        ],
        answer: 0,
        explanation: 'Since $I = \\frac{P}{V}$, stepping up $V$ by a factor of $10$ reduces the line current $I$ by a factor of $10$. Cable heating loss is $P_{\\text{loss}} = I^2 R \\propto \\frac{1}{V^2}$, so it decreases by a factor of $10^2 = 100$.'
      },
      {
        num: 28,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'An X-ray tube operates at an accelerating potential difference of $40\\text{ kV}$. If the accelerating potential difference is doubled to $80\\text{ kV}$ while the target metal and filament current remain unchanged, how does the emitted X-ray spectrum change?',
        options: [
          'Both the minimum wavelength and the characteristic peak wavelengths are halved.',
          'The minimum wavelength is halved, while the characteristic peak wavelengths remain unchanged.',
          'The minimum wavelength is doubled, while the characteristic peak wavelengths remain unchanged.',
          'The minimum wavelength remains unchanged, while the characteristic peak wavelengths are halved.'
        ],
        answer: 1,
        explanation: 'The cut-off wavelength $\\lambda_{\\text{min}} = \\frac{hc}{eV}$ is inversely proportional to accelerating voltage $V$, so doubling $V$ halves $\\lambda_{\\text{min}}$. Characteristic X-ray wavelengths are determined solely by the atomic energy levels of the target metal, so they remain unchanged.'
      },
      {
        num: 29,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'A particle is in the $n = 2$ stationary state of a one-dimensional infinite potential well extending from $x = 0$ to $x = L$. At which positions inside the well ($0 < x < L$) is the probability density $|\\psi(x)|^2$ a maximum, and at which position is it zero?',
        options: [
          'Maximum at $x = \\frac{L}{2}$; zero at $x = \\frac{L}{4}$ and $x = \\frac{3L}{4}$',
          'Maximum at $x = \\frac{L}{3}$ and $x = \\frac{2L}{3}$; zero at $x = \\frac{L}{2}$',
          'Uniform probability density everywhere inside $0 < x < L$',
          'Maximum at $x = \\frac{L}{4}$ and $x = \\frac{3L}{4}$; zero at $x = \\frac{L}{2}$'
        ],
        answer: 3,
        explanation: 'For the $n = 2$ state, $\\psi_2(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{2\\pi x}{L}\\right)$, so $|\\psi_2(x)|^2 = \\frac{2}{L}\\sin^2\\!\\left(\\frac{2\\pi x}{L}\\right)$. Inside $(0, L)$, $\\sin\\!\\left(\\frac{2\\pi x}{L}\\right) = 0$ at $x = \\frac{L}{2}$ (node), and $\\sin^2\\!\\left(\\frac{2\\pi x}{L}\\right) = 1$ (antinode maxima) at $x = \\frac{L}{4}$ and $x = \\frac{3L}{4}$.'
      },
      {
        num: 30,
        topic: '9478-20 Quantum & Nuclear Physics',
        prompt: 'In the fusion reaction ${}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}$, the binding energies per nucleon of ${}^2_1\\text{H}$, ${}^3_1\\text{H}$, and ${}^4_2\\text{He}$ are $1.11\\text{ MeV}$, $2.83\\text{ MeV}$, and $7.07\\text{ MeV}$ respectively. What is the energy released in this reaction?',
        options: [
          '$17.6\\text{ MeV}$',
          '$3.13\\text{ MeV}$',
          '$10.7\\text{ MeV}$',
          '$28.3\\text{ MeV}$'
        ],
        answer: 0,
        explanation: 'Total binding energy of reactants is $2(1.11) + 3(2.83) = 2.22 + 8.49 = 10.71\\text{ MeV}$. Total binding energy of products is $4(7.07) + 0 = 28.28\\text{ MeV}$ (a free neutron has zero binding energy). Energy released is $\\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}} = 28.28 - 10.71 = 17.57\\text{ MeV} \\approx 17.6\\text{ MeV}$.'
      }
    ]
  }
];
