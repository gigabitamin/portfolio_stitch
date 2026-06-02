import { Project, MaterialSpec } from "./types";

export const ALLOYS: MaterialSpec[] = [
  {
    name: "Ti-6Al-4V (Grade 5 Titanium)",
    yieldStrength: 880,
    ultimateStrength: 950,
    elasticModulus: 113.8,
    thermalConductivity: 6.7,
    density: 4.43,
  },
  {
    name: "Inconel 718 (Nickel-Superalloy)",
    yieldStrength: 1030,
    ultimateStrength: 1240,
    elasticModulus: 200,
    thermalConductivity: 11.4,
    density: 8.19,
  },
  {
    name: "Aero-Grade Carbon Composite",
    yieldStrength: 650,
    ultimateStrength: 900,
    elasticModulus: 150,
    thermalConductivity: 1.5,
    density: 1.60,
  },
  {
    name: "Al 7075-T6 (Aerospace Aluminum)",
    yieldStrength: 503,
    ultimateStrength: 572,
    elasticModulus: 71.7,
    thermalConductivity: 130,
    density: 2.81,
  },
  {
    name: "Duplex 2205 Stainless Steel",
    yieldStrength: 450,
    ultimateStrength: 655,
    elasticModulus: 200,
    thermalConductivity: 19.0,
    density: 7.85,
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "titan-v",
    category: "AEROSPACE SYSTEMS",
    title: "TITAN-V TURBINE ASSEMBLY",
    subtitle: "High-Altitude Propulsion Modules",
    description: "Advanced thermal shielding and lightweight alloy composition for high-altitude propulsion modules. Developed using rigorous stress-testing and computational fluid dynamics.",
    detailedDescription: "The Titan-V assembly represents the peak of thermal efficiency and mechanical resilience for next-generation rocket booster and supersonic turbine interfaces. Engineered to withstand high thrust vectors, extreme thermal gradient expansions, and high centrifugal loads. It integrates a 3D-aerofoil profile utilizing a continuous monocrystalline grain orientation that prevents creep failure under operating heat thresholds surpassing 1200°C.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRCmK1its4pLy0yR9qFY5_AHWVK61LbMSASMMiZzGWXQ-haEPJWiQ5GlNxnaHn1DpWe6xo0bISgjL09j8M3a5sWa6yiz5ThLByAHrLuE7B0F14PbtEh98rbXXsXeGQFNG56bF3zGXn4ML3b6VDahi8OeNMoq1Yn4v7H4dHeR-FUzFJJIJ5YQXTFH52nOWnF-74BlEWc1YMNoSos3bz6_eKG8E4Y7c43LJ1oDBqr5jyBhrRSYrz9zWfqo7iGFImPVuIcb3kiq_-yA",
    metrics: [
      { label: "OPERATING TEMP", value: "1250°C", sub: "Peak Thermal Limit" },
      { label: "RPM THRESHOLD", value: "45,000", sub: "Centrifugal Velocity" },
      { label: "THRUST CAPACITY", value: "180 kN", sub: "Static Mass Thrust" },
      { label: "SAFETY RATING", value: "1.65 SF", sub: "Min Structural Margin" }
    ],
    materials: [ALLOYS[1], ALLOYS[0], ALLOYS[2]], // Inconel, Titanium, Carbon
    defaultMaterial: ALLOYS[1].name,
    parameters: [
      { name: "Centrifugal Speed", min: 1000, max: 60000, default: 35000, unit: "RPM" },
      { name: "Exhaust Temperature", min: 20, max: 1400, default: 950, unit: "°C" },
      { name: "Inlet Gas Pressure", min: 1, max: 250, default: 120, unit: "bar" }
    ],
    specs: {
      tolerance: "± 0.002 mm (ISO IT1)",
      roughness: "0.05 Ra (Diamond Lapping)",
      coating: "Yttria-Stabilized Zirconia (YSZ) TBC",
      qualityGrade: "AS9100 Rev D Aerospace"
    },
    formula: {
      name: "Von Mises Centrifugal Stress Evaluation",
      expression: "σ_vm = (3 + ν)/8 * ρ * ω² * (R_outer² + R_inner² * (1 - (1 + 3ν)/(3 + ν) * r²/R_outer²))",
      appliedValue: "Evaluating structural strain at peak blade attachment points under combined heat gradients."
    }
  },
  {
    id: "m-series",
    category: "AUTOMOTIVE DYNAMICS",
    title: "M-SERIES CHASSIS OPTIMIZATION",
    subtitle: "Topological Structural Suspension Mounts",
    description: "Weight reduction through topological optimization of structural suspension mounts. Achieved 15% increase in torsional rigidity while reducing mass.",
    detailedDescription: "Developed for elite track applications, the M-Series topological chassis assembly is optimized to redistribute lateral loads during high-velocity double-apex steering. By employing evolutionary density-filtering algorithms, unnecessary volume from the structural nodes was shaved. This yields a bionic structural profile that maximises torsional vector resistance with a negative mass deviation of 12.4 kg compared to billet aluminum designs.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8BcnLUBZFsJopl9Cy0GjwUhJzuTZkuGWDRvN9dEL0PZ6s89C7MtS_FGIKr7sojt3GcBcFtP-b-yBP-waNBqWnhUjCKhkz34IApiyGHtfLp0PxRiIApYD7Hbhq8N8Sgfd7URMApeEtH_Hb1Q60mlKWNBEk324YBXankkL7itS7RnxNalcKeVJF1OU0ZhYgXlkAeR0HaL99XMADewdHiT4XsYt-H2xSUlG664N1yYZNSJca8XYratWQ9gMvUTlI8jq9htSEc3Rbpg",
    metrics: [
      { label: "TORSIONAL RIGIDITY", value: "+15%", sub: "Increase vs Stock Chassis" },
      { label: "MASS DEVIATION", value: "-12.4 kg", sub: "Weight Optimization" },
      { label: "MAX G-FORCE LOAD", value: "3.5 G", sub: "Lateral Transient Strain" },
      { label: "FATIGUE EXPONENT", value: "10^7", sub: "Duty Cycles Guaranteed" }
    ],
    materials: [ALLOYS[0], ALLOYS[3], ALLOYS[2]], // Titanium, Aluminum 7075, Carbon
    defaultMaterial: ALLOYS[0].name,
    parameters: [
      { name: "Lateral Cornering Load", min: 1, max: 200, default: 75, unit: "kN" },
      { name: "Vibrational Frequency", min: 0, max: 500, default: 120, unit: "Hz" },
      { name: "Dynamic G-Force", min: 1.0, max: 5.0, default: 2.8, unit: "G" }
    ],
    specs: {
      tolerance: "± 0.05 mm (ISO IT5)",
      roughness: "0.4 Ra (Anodized Electro-Polish)",
      coating: "PVD Oxide Hard Shell Passivation",
      qualityGrade: "ISO 9001 / IATF 16949 Automotive"
    },
    formula: {
      name: "Torsional Shear Rigidity Constant Calculation",
      expression: "K_t = T / θ = (G * J_eff) / L_assembly",
      appliedValue: "Ensuring torsional displacement stays below 0.004 radians under extreme dynamic steering loads."
    }
  },
  {
    id: "apex-gearbox",
    category: "HIGH-PRECISION TRANSMISSIONS",
    title: "APEX PLANETARY TRANSMISSION",
    subtitle: "Aerospace-Grade Planetary Gearbox Housing",
    description: "Multi-stage planetary reduction unit engineered for extremely low backlash and hyper-high torque density. Crafted out of unified micro-machined titanium alloys.",
    detailedDescription: "The Apex planetary reduction component is built to survive high-torque shock loads in planetary mining and aerospace exploration rigs. Featuring highly ground helical gears with absolute profiles engineered to eliminate sub-micron backlash, it features a unique central lubricant-injection channel that cools gear meshes using optimized surface circulation.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDe-H3o2CjHbLBbBZeOyXwFLzD8lf4F3eL3dnCECOif7VmyaP1bXJkB4jVvk18wd1IMlL7y5dW_o-6IvmBU5oYhSxdppxdBs1VEjQdiBXjIK1AyN6brka11qL5cvmpC-GmUYp9bAr-T5xseDPPYSH5N77xBfRj70vQ5gl7wjlf_18Vg2t5RshVY4jc4PylrL1tQvZOmgJpffeYIA3VxtV2wKAFuWI7cFbcKKUupAeYsBWywJ103X7zG9hS7HJAiqRzJaJzGlR72HQ",
    metrics: [
      { label: "TORQUE DENSITY", value: "480 N·m/kg", sub: "Industry-Leading Margin" },
      { label: "BACKLASH ANGLE", value: "< 0.5 arcmin", sub: "Absolute Zero Tolerancing" },
      { label: "MESH EFFICIENCY", value: "98.8%", sub: "Ultra Low Heat dissipation" },
      { label: "GEAR REDUCTION", value: "1:24.5", sub: "Synchronous Multi-Orbit" }
    ],
    materials: [ALLOYS[0], ALLOYS[4], ALLOYS[1]], // Titanium, Stainless, Inconel
    defaultMaterial: ALLOYS[0].name,
    parameters: [
      { name: "Input Shaft Torque", min: 10, max: 2000, default: 850, unit: "N·m" },
      { name: "Operating Cycle Frequency", min: 5, max: 100, default: 45, unit: "Hz" },
      { name: "Lubrication Temperature", min: -50, max: 150, default: 65, unit: "°C" }
    ],
    specs: {
      tolerance: "± 0.001 mm (ISO IT01)",
      roughness: "0.02 Ra (Mirror Lapped Finishing)",
      coating: "DLC (Diamond-Like Carbon) Low friction Matrix",
      qualityGrade: "AGMA Class 15 Technical Grade"
    },
    formula: {
      name: "Contact Hertz Pressure Stress Coefficient",
      expression: "σ_h = Z_E * √[ W_t / (d_p * b) * (u + 1)/u * K_A * K_v * K_β ]",
      appliedValue: "Evaluating tooth-flank stress margins against localized material pitting fatigue bounds."
    }
  }
];

export const TEAM_DOSSIERS = [
  {
    name: "Dr. Elena Rostova",
    role: "Principal Computational Analyst",
    speciality: "CFD & Thermal Kinetics",
    background: "Ex-NASA Jet Propulsion Lab"
  },
  {
    name: "Markus Vandeveld",
    role: "Chief Machining Architect",
    speciality: "Superalloy EDM & Multi-Axis CNC",
    background: "Formula 1 Rigorous Chassis Division"
  },
  {
    name: "Jin-Woo Takahashi",
    role: "Senior Material Scientist",
    speciality: "Intermetallic Passivation & PVD Coatings",
    background: "Keio Research Lab of Superconducting Polymers"
  }
];
