// OCR Physics A AS Level (H156) specification map, modules 1-4.
// Equations are written in LaTeX between $ signs.

export type Topic = {
  id: string; // specification code, e.g. "3.1.2"
  title: string;
  outcomes: string[];
  note?: string;
};
export type Section = { id: string; title: string; topics: Topic[] };
export type Module = { id: string; title: string; summary: string; sections: Section[] };

const r = String.raw;

export const MODULES: Module[] = [
  {
    id: "1",
    title: "Development of practical skills in physics",
    summary: "Planning, implementing, analysing and evaluating experiments, as assessed in the written papers.",
    sections: [
      {
        id: "1.1",
        title: "Practical skills assessed in a written examination",
        topics: [
          {
            id: "1.1.1",
            title: "Planning",
            outcomes: [
              "Experimental design, including solving problems set in a practical context (choosing suitable apparatus, equipment and techniques)",
              "Identification of variables that must be controlled",
              "Evaluation that an experimental method is appropriate to meet the expected outcomes",
            ],
          },
          {
            id: "1.1.2",
            title: "Implementing",
            outcomes: [
              "How to use a wide range of practical apparatus and techniques correctly",
              "Appropriate units for measurements",
              "Presenting observations and data in an appropriate format",
            ],
          },
          {
            id: "1.1.3",
            title: "Analysis",
            outcomes: [
              "Processing, analysing and interpreting qualitative and quantitative experimental results, including reaching valid conclusions",
              "Use of appropriate mathematical skills for analysis of quantitative data",
              "Appropriate use of significant figures",
              "Plotting and interpreting graphs: selection and labelling of axes with appropriate scales, quantities and units",
              "Measurement of gradients and intercepts",
            ],
          },
          {
            id: "1.1.4",
            title: "Evaluation",
            outcomes: [
              "How to evaluate results and draw conclusions",
              "Identification of anomalies in experimental measurements",
              "The limitations in experimental procedures",
              "Precision and accuracy of measurements and data, including margins of error, percentage errors and uncertainties in apparatus",
              "Refining experimental design by suggesting improvements to the procedures and apparatus",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Foundations of physics",
    summary: "Quantities, S.I. units, measurements, uncertainties, scalars and vectors.",
    sections: [
      {
        id: "2.1",
        title: "Physical quantities and units",
        topics: [
          {
            id: "2.1.1",
            title: "Physical quantities",
            outcomes: [
              "Physical quantities have a numerical value and a unit",
              "Making estimates of physical quantities listed in the specification",
            ],
          },
          {
            id: "2.1.2",
            title: "S.I. units",
            outcomes: [
              "S.I. base quantities and their units: mass (kg), length (m), time (s), current (A), temperature (K), amount of substance (mol)",
              r`Derived units of S.I. base units, e.g. momentum in $\mathrm{kg\,m\,s^{-1}}$ and density in $\mathrm{kg\,m^{-3}}$`,
              "Units listed in the specification",
              "Checking the homogeneity of physical equations using S.I. base units",
              r`Prefixes and their symbols: pico (p), nano (n), micro ($\mu$), milli (m), centi (c), deci (d), kilo (k), mega (M), giga (G), tera (T)`,
              r`Conventions for labelling graph axes and table columns, e.g. speed / $\mathrm{m\,s^{-1}}$`,
            ],
          },
        ],
      },
      {
        id: "2.2",
        title: "Making measurements and analysing data",
        topics: [
          {
            id: "2.2.1",
            title: "Measurements and uncertainties",
            outcomes: [
              "Systematic errors (including zero errors) and random errors in measurements",
              "Precision and accuracy",
              "Absolute and percentage uncertainties when data are combined by addition, subtraction, multiplication, division and raising to powers",
              "Graphical treatment of errors and uncertainties: line of best fit, worst line, absolute and percentage uncertainties, percentage difference",
            ],
          },
        ],
      },
      {
        id: "2.3",
        title: "Nature of quantities",
        topics: [
          {
            id: "2.3.1",
            title: "Scalars and vectors",
            outcomes: [
              "Scalar and vector quantities, with examples of each",
              "Vector addition and subtraction",
              "Vector triangle to determine the resultant of any two coplanar vectors (by calculation or scale drawing)",
              r`Resolving a vector into two perpendicular components: $F_x = F\cos\theta$, $F_y = F\sin\theta$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: "3",
    title: "Forces and motion",
    summary: "Kinematics, dynamics, energy, materials, Newton's laws and momentum.",
    sections: [
      {
        id: "3.1",
        title: "Motion",
        topics: [
          {
            id: "3.1.1",
            title: "Kinematics",
            outcomes: [
              "Displacement, instantaneous speed, average speed, velocity and acceleration",
              "Graphical representations of displacement, speed, velocity and acceleration",
              "Displacement–time graphs: velocity is the gradient",
              "Velocity–time graphs: acceleration is the gradient, displacement is the area under the graph (including estimating area under non-linear graphs)",
            ],
          },
          {
            id: "3.1.2",
            title: "Linear motion",
            outcomes: [
              r`The equations of motion for constant acceleration in a straight line, including bodies falling in a uniform gravitational field without air resistance: $v = u + at$, $s = \tfrac{1}{2}(u+v)t$, $s = ut + \tfrac{1}{2}at^2$, $v^2 = u^2 + 2as$`,
              "Techniques and procedures used to investigate the motion and collisions of objects (PAG1: trolleys, air-track gliders, ticker timers, light gates, data-loggers, video)",
              r`Acceleration $g$ of free fall`,
              r`Techniques and procedures used to determine $g$, including the trapdoor and electromagnet arrangement, and light gates and timer (PAG1)`,
              "Reaction time and thinking distance; braking distance and stopping distance for a vehicle",
            ],
          },
          {
            id: "3.1.3",
            title: "Projectile motion",
            outcomes: [
              "Independence of the vertical and horizontal motion of a projectile",
              "Two-dimensional motion of a projectile with constant velocity in one direction and constant acceleration in a perpendicular direction",
            ],
          },
        ],
      },
      {
        id: "3.2",
        title: "Forces in action",
        topics: [
          {
            id: "3.2.1",
            title: "Dynamics",
            outcomes: [
              r`Net force = mass × acceleration, $F = ma$ (recall required)`,
              "The newton as the unit of force",
              r`Weight of an object, $W = mg$ (recall required)`,
              "The terms tension, normal contact force, upthrust and friction",
              "Free-body diagrams",
              "One- and two-dimensional motion under constant force",
            ],
          },
          {
            id: "3.2.2",
            title: "Motion with non-uniform acceleration",
            outcomes: [
              "Drag as the frictional force experienced by an object travelling through a fluid",
              "Factors affecting drag for an object travelling through air",
              "Motion of objects falling in a uniform gravitational field in the presence of drag",
              "Terminal velocity",
              "Techniques and procedures used to determine terminal velocity in fluids (PAG1: ball-bearing in a viscous liquid, cones in air)",
            ],
          },
          {
            id: "3.2.3",
            title: "Equilibrium",
            outcomes: [
              r`Moment of a force, moment $= Fx$`,
              r`Couple and torque of a couple, torque $= Fd$`,
              "The principle of moments",
              "Centre of mass, centre of gravity and experimental determination of centre of gravity",
              "Equilibrium of an object under the action of forces and torques",
              "Condition for equilibrium of three coplanar forces; triangle of forces",
            ],
          },
          {
            id: "3.2.4",
            title: "Density and pressure",
            outcomes: [
              r`Density, $\rho = \dfrac{m}{V}$`,
              r`Pressure, $p = \dfrac{F}{A}$, for solids, liquids and gases`,
              r`$p = h\rho g$; upthrust on an object in a fluid; Archimedes' principle`,
            ],
          },
        ],
      },
      {
        id: "3.3",
        title: "Work, energy and power",
        topics: [
          {
            id: "3.3.1",
            title: "Work and conservation of energy",
            outcomes: [
              "Work done by a force; the unit joule",
              r`$W = Fx\cos\theta$ for work done by a force`,
              "The principle of conservation of energy",
              "Energy in different forms; transfer and conservation",
              "Transfer of energy is equal to work done",
            ],
          },
          {
            id: "3.3.2",
            title: "Kinetic and potential energies",
            outcomes: [
              r`Kinetic energy of an object, $E_k = \tfrac{1}{2}mv^2$ (recall and derive from first principles)`,
              r`Gravitational potential energy in a uniform gravitational field, $E_p = mgh$ (recall and derive from first principles)`,
              "The exchange between gravitational potential energy and kinetic energy",
            ],
          },
          {
            id: "3.3.3",
            title: "Power",
            outcomes: [
              r`Power; the unit watt; $P = \dfrac{W}{t}$`,
              r`$P = Fv$ (derive from first principles)`,
              r`Efficiency of a mechanical system: efficiency $= \dfrac{\text{useful output energy}}{\text{total input energy}} \times 100\%$`,
            ],
          },
        ],
      },
      {
        id: "3.4",
        title: "Materials",
        topics: [
          {
            id: "3.4.1",
            title: "Springs",
            outcomes: [
              "Tensile and compressive deformation; extension and compression",
              "Hooke's law",
              r`Force constant $k$ of a spring or wire, $F = kx$`,
              "Force–extension (or compression) graphs for springs and wires",
              "Techniques and procedures used to investigate force–extension characteristics for springs, rubber bands and polythene strips (PAG2)",
            ],
          },
          {
            id: "3.4.2",
            title: "Mechanical properties of matter",
            outcomes: [
              "Force–extension (or compression) graph; work done is the area under the graph",
              r`Elastic potential energy, $E = \tfrac{1}{2}Fx$ and $E = \tfrac{1}{2}kx^2$`,
              "Stress, strain and ultimate tensile strength",
              r`Young modulus $= \dfrac{\text{tensile stress}}{\text{tensile strain}}$, $E = \dfrac{\sigma}{\varepsilon}$`,
              "Techniques and procedures used to determine the Young modulus for a metal (PAG2)",
              "Stress–strain graphs for typical ductile, brittle and polymeric materials",
              "Elastic and plastic deformations of materials",
            ],
          },
        ],
      },
      {
        id: "3.5",
        title: "Newton's laws of motion and momentum",
        topics: [
          {
            id: "3.5.1",
            title: "Newton's laws of motion",
            outcomes: [
              "Newton's three laws of motion",
              r`Linear momentum, $p = mv$; vector nature of momentum`,
              r`Net force = rate of change of momentum, $F = \dfrac{\Delta p}{\Delta t}$ ($F = ma$ is a special case)`,
              r`Impulse of a force, impulse $= F\Delta t$`,
              "Impulse is equal to the area under a force–time graph (including estimating area under non-linear graphs)",
            ],
          },
          {
            id: "3.5.2",
            title: "Collisions",
            outcomes: [
              "The principle of conservation of momentum",
              "Collisions and interaction of bodies in one dimension",
              "Perfectly elastic collision and inelastic collision",
            ],
            note: "Two-dimensional collision problems are only assessed at A Level.",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    title: "Electrons, waves and photons",
    summary: "Charge and current, circuits, waves and an introduction to quantum physics.",
    sections: [
      {
        id: "4.1",
        title: "Charge and current",
        topics: [
          {
            id: "4.1.1",
            title: "Charge",
            outcomes: [
              r`Electric current as rate of flow of charge, $I = \dfrac{\Delta Q}{\Delta t}$`,
              "The coulomb as the unit of charge",
              r`The elementary charge $e = 1.6 \times 10^{-19}\,\mathrm{C}$ (electron has charge $-e$, proton $+e$)`,
              r`Net charge on a particle or an object is quantised and a multiple of $e$`,
              "Current as the movement of electrons in metals and movement of ions in electrolytes",
              "Conventional current and electron flow",
              "Kirchhoff's first law; conservation of charge",
            ],
          },
          {
            id: "4.1.2",
            title: "Mean drift velocity",
            outcomes: [
              "Mean drift velocity of charge carriers",
              r`$I = Anev$, where $n$ is the number density of charge carriers`,
              r`Distinction between conductors, semiconductors and insulators in terms of $n$`,
            ],
          },
        ],
      },
      {
        id: "4.2",
        title: "Energy, power and resistance",
        topics: [
          {
            id: "4.2.1",
            title: "Circuit symbols",
            outcomes: ["Circuit symbols", "Circuit diagrams using these symbols"],
          },
          {
            id: "4.2.2",
            title: "E.m.f. and p.d.",
            outcomes: [
              "Potential difference (p.d.); the unit volt",
              "Electromotive force (e.m.f.) of a source such as a cell or a power supply",
              "Distinction between e.m.f. and p.d. in terms of energy transfer",
              r`Energy transfer, $W = VQ$ and $W = \mathcal{E}Q$`,
              r`Energy transfer $eV = \tfrac{1}{2}mv^2$ for electrons and other charged particles`,
            ],
          },
          {
            id: "4.2.3",
            title: "Resistance",
            outcomes: [
              r`Resistance, $R = \dfrac{V}{I}$; the unit ohm (recall required)`,
              "Ohm's law",
              r`$I$–$V$ characteristics of resistor, filament lamp, thermistor, diode and light-emitting diode (LED)`,
              "Techniques and procedures used to investigate the electrical characteristics of ohmic and non-ohmic components (PAG3)",
              "Light-dependent resistor (LDR); variation of resistance with light intensity",
            ],
          },
          {
            id: "4.2.4",
            title: "Resistivity",
            outcomes: [
              r`Resistivity of a material; the equation $R = \dfrac{\rho L}{A}$`,
              "Techniques and procedures used to determine the resistivity of a metal (PAG3)",
              "The variation of resistivity of metals and semiconductors with temperature",
              "Negative temperature coefficient (NTC) thermistor; variation of resistance with temperature",
            ],
          },
          {
            id: "4.2.5",
            title: "Power",
            outcomes: [
              r`The equations $P = VI$, $P = I^2R$ and $P = \dfrac{V^2}{R}$`,
              r`Energy transfer, $W = VIt$`,
              "The kilowatt-hour (kW h) as a unit of energy; calculating the cost of energy",
            ],
          },
        ],
      },
      {
        id: "4.3",
        title: "Electrical circuits",
        topics: [
          {
            id: "4.3.1",
            title: "Series and parallel circuits",
            outcomes: [
              "Kirchhoff's second law; the conservation of energy",
              "Kirchhoff's first and second laws applied to electrical circuits",
              r`Total resistance of two or more resistors in series, $R = R_1 + R_2 + \dots$`,
              r`Total resistance of two or more resistors in parallel, $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$`,
              "Analysis of circuits with components, including both series and parallel",
              "Analysis of circuits with more than one source of e.m.f.",
            ],
          },
          {
            id: "4.3.2",
            title: "Internal resistance",
            outcomes: [
              "Source of e.m.f.; internal resistance",
              "Terminal p.d.; 'lost volts'",
              r`The equations $\mathcal{E} = I(R + r)$ and $\mathcal{E} = V + Ir$`,
              "Techniques and procedures used to determine the internal resistance of a chemical cell or other source of e.m.f. (PAG3)",
            ],
          },
          {
            id: "4.3.3",
            title: "Potential dividers",
            outcomes: [
              "Potential divider circuit with components (including a potentiometer as a potential divider)",
              "Potential divider circuits with variable components, e.g. LDR and thermistor",
              r`Potential divider equations, e.g. $V_{out} = \dfrac{R_2}{R_1 + R_2} \times V_{in}$ and $\dfrac{V_1}{V_2} = \dfrac{R_1}{R_2}$`,
              "Techniques and procedures used to investigate potential divider circuits, which may include a sensor such as a thermistor or an LDR (PAG4)",
            ],
          },
        ],
      },
      {
        id: "4.4",
        title: "Waves",
        topics: [
          {
            id: "4.4.1",
            title: "Wave motion",
            outcomes: [
              "Progressive waves; longitudinal and transverse waves",
              "Displacement, amplitude, wavelength, period, phase difference, frequency and speed of a wave",
              "Techniques and procedures used to use an oscilloscope to determine frequency (PAG5)",
              r`The equation $f = \dfrac{1}{T}$`,
              r`The wave equation $v = f\lambda$`,
              "Graphical representations of transverse and longitudinal waves",
              "Reflection, refraction, polarisation and diffraction of all waves (diffraction is significant when the wavelength is comparable to the gap width)",
              "Techniques and procedures used to demonstrate wave effects using a ripple tank",
              "Techniques and procedures used to observe polarising effects using microwaves and light (PAG5)",
              r`Intensity of a progressive wave, $I = \dfrac{P}{A}$; intensity $\propto$ (amplitude)$^2$`,
            ],
          },
          {
            id: "4.4.2",
            title: "Electromagnetic waves",
            outcomes: [
              "Electromagnetic spectrum; properties of electromagnetic waves",
              "Orders of magnitude of wavelengths of the principal radiations from radio waves to gamma rays",
              "Plane polarised waves; polarisation of electromagnetic waves (polarising filters for light, metal grilles for microwaves)",
              r`Refraction of light; refractive index, $n = \dfrac{c}{v}$; $n\sin\theta = $ constant at a boundary, where $\theta$ is the angle to the normal ($n_1\sin\theta_1 = n_2\sin\theta_2$)`,
              "Techniques and procedures used to investigate refraction and total internal reflection of light using ray boxes and transparent rectangular and semi-circular blocks (PAG6)",
              r`Critical angle, $\sin C = \dfrac{1}{n}$; total internal reflection for light`,
            ],
          },
          {
            id: "4.4.3",
            title: "Superposition",
            outcomes: [
              "The principle of superposition of waves",
              "Techniques and procedures used for superposition experiments using sound, light and microwaves (PAG5)",
              "Graphical methods to illustrate the principle of superposition",
              "Interference, coherence, path difference and phase difference",
              "Constructive interference and destructive interference in terms of path difference and phase difference",
              "Two-source interference with sound and microwaves",
              "Young double-slit experiment using visible light (a classical confirmation of the wave nature of light)",
              r`$\lambda = \dfrac{ax}{D}$ for all waves where $a \ll D$`,
              "Techniques and procedures used to determine the wavelength of light using a double-slit (PAG5)",
            ],
            note: "Diffraction gratings and d sin θ = nλ are only assessed at A Level.",
          },
          {
            id: "4.4.4",
            title: "Stationary waves",
            outcomes: [
              "Stationary (standing) waves using microwaves, stretched strings and air columns",
              "Graphical representations of a stationary wave",
              "Similarities and differences between stationary and progressive waves",
              "Nodes and antinodes",
              "Stationary wave patterns for a stretched string and air columns in closed and open tubes",
              "Techniques and procedures used to determine the speed of sound in air by formation of stationary waves in a resonance tube (PAG5)",
              r`The separation between adjacent nodes (or antinodes) is equal to $\lambda/2$, where $\lambda$ is the wavelength of the progressive wave`,
              "Fundamental mode of vibration (1st harmonic); harmonics",
            ],
          },
        ],
      },
      {
        id: "4.5",
        title: "Quantum physics",
        topics: [
          {
            id: "4.5.1",
            title: "Photons",
            outcomes: [
              "The particulate nature (photon model) of electromagnetic radiation",
              "Photon as a quantum of energy of electromagnetic radiation",
              r`Energy of a photon, $E = hf$ and $E = \dfrac{hc}{\lambda}$`,
              "The electronvolt (eV) as a unit of energy",
              r`Using LEDs and the equation $eV = \dfrac{hc}{\lambda}$ to estimate the value of the Planck constant $h$`,
              "Determining the Planck constant using different coloured LEDs (PAG6)",
            ],
          },
          {
            id: "4.5.2",
            title: "The photoelectric effect",
            outcomes: [
              "Photoelectric effect, including a simple experiment to demonstrate this effect (evidence for the particulate nature of electromagnetic radiation)",
              "Demonstration of the photoelectric effect using, e.g., a gold-leaf electroscope and zinc plate",
              "A one-to-one interaction between a photon and a surface electron",
              r`Einstein's photoelectric equation, $hf = \phi + KE_{max}$`,
              "Work function; threshold frequency",
              "The maximum kinetic energy of the photoelectrons is independent of the intensity of the incident radiation",
              "The rate of emission of photoelectrons above the threshold frequency is directly proportional to the intensity of the incident radiation",
            ],
          },
          {
            id: "4.5.3",
            title: "Wave–particle duality",
            outcomes: [
              "Electron diffraction, including experimental evidence of this effect (evidence for wave-like behaviour of particles)",
              "Diffraction of electrons travelling through a thin slice of polycrystalline graphite by the atoms of graphite and the spacing between the atoms",
              r`The de Broglie equation, $\lambda = \dfrac{h}{p}$`,
            ],
          },
        ],
      },
    ],
  },
];

export const ALL_TOPICS: (Topic & { moduleId: string; sectionTitle: string })[] = MODULES.flatMap(
  (m) =>
    m.sections.flatMap((s) =>
      s.topics.map((t) => ({ ...t, moduleId: m.id, sectionTitle: s.title })),
    ),
);

export const topicSlug = (id: string) => id.replaceAll(".", "-");

export function findTopic(idOrSlug: string) {
  const id = idOrSlug.replaceAll("-", ".");
  return ALL_TOPICS.find((t) => t.id === id);
}
