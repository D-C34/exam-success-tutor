// AS-relevant parts of the OCR Physics A Data, Formulae and Relationships sheet.
const r = String.raw;

export const CONSTANTS: { name: string; symbol: string; value: string }[] = [
  { name: "acceleration of free fall", symbol: "g", value: r`9.81\ \mathrm{m\,s^{-2}}` },
  { name: "elementary charge", symbol: "e", value: r`1.60 \times 10^{-19}\ \mathrm{C}` },
  { name: "speed of light in a vacuum", symbol: "c", value: r`3.00 \times 10^{8}\ \mathrm{m\,s^{-1}}` },
  { name: "Planck constant", symbol: "h", value: r`6.63 \times 10^{-34}\ \mathrm{J\,s}` },
  { name: "electron rest mass", symbol: "m_e", value: r`9.11 \times 10^{-31}\ \mathrm{kg}` },
  { name: "proton rest mass", symbol: "m_p", value: r`1.673 \times 10^{-27}\ \mathrm{kg}` },
  { name: "electronvolt", symbol: r`1\ \mathrm{eV}`, value: r`1.60 \times 10^{-19}\ \mathrm{J}` },
];

export const FORMULA_GROUPS: { title: string; rows: { label: string; tex: string[] }[] }[] = [
  {
    title: "Module 2 · Foundations of physics",
    rows: [{ label: "vectors", tex: [r`F_x = F\cos\theta`, r`F_y = F\sin\theta`] }],
  },
  {
    title: "Module 3 · Forces and motion",
    rows: [
      {
        label: "uniformly accelerated motion",
        tex: [r`v = u + at`, r`s = \tfrac{1}{2}(u + v)t`, r`s = ut + \tfrac{1}{2}at^2`, r`v^2 = u^2 + 2as`],
      },
      { label: "force", tex: [r`F = \dfrac{\Delta p}{\Delta t}`, r`p = mv`] },
      { label: "turning effects", tex: [r`\text{moment} = Fx`, r`\text{torque} = Fd`] },
      { label: "density", tex: [r`\rho = \dfrac{m}{V}`] },
      { label: "pressure", tex: [r`p = \dfrac{F}{A}`, r`p = h\rho g`] },
      {
        label: "work, energy and power",
        tex: [
          r`W = Fx\cos\theta`,
          r`\text{efficiency} = \dfrac{\text{useful energy output}}{\text{total energy input}} \times 100\%`,
          r`P = \dfrac{W}{t}`,
          r`P = Fv`,
        ],
      },
      {
        label: "springs and materials",
        tex: [
          r`F = kx`,
          r`E = \tfrac{1}{2}Fx;\ E = \tfrac{1}{2}kx^2`,
          r`\sigma = \dfrac{F}{A}`,
          r`\varepsilon = \dfrac{x}{L}`,
          r`E = \dfrac{\sigma}{\varepsilon}`,
        ],
      },
    ],
  },
  {
    title: "Module 4 · Electrons, waves and photons",
    rows: [
      { label: "charge", tex: [r`\Delta Q = I\Delta t`] },
      { label: "current", tex: [r`I = Anev`] },
      { label: "work done", tex: [r`W = VQ;\ W = \mathcal{E}Q;\ W = VIt`] },
      {
        label: "resistance and resistors",
        tex: [r`R = \dfrac{\rho L}{A}`, r`R = R_1 + R_2 + \dots`, r`\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots`],
      },
      { label: "power", tex: [r`P = VI,\ P = I^2R,\ P = \dfrac{V^2}{R}`] },
      { label: "internal resistance", tex: [r`\mathcal{E} = I(R + r);\ \mathcal{E} = V + Ir`] },
      {
        label: "potential divider",
        tex: [r`V_{out} = \dfrac{R_2}{R_1 + R_2} \times V_{in}`, r`\dfrac{V_1}{V_2} = \dfrac{R_1}{R_2}`],
      },
      { label: "waves", tex: [r`v = f\lambda`, r`f = \dfrac{1}{T}`, r`I = \dfrac{P}{A}`, r`\lambda = \dfrac{ax}{D}`] },
      { label: "refraction", tex: [r`n = \dfrac{c}{v}`, r`n\sin\theta = \text{constant}`, r`\sin C = \dfrac{1}{n}`] },
      {
        label: "quantum physics",
        tex: [r`E = hf`, r`E = \dfrac{hc}{\lambda}`, r`hf = \phi + KE_{max}`, r`\lambda = \dfrac{h}{p}`],
      },
    ],
  },
];
