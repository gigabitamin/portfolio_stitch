export interface CADParameter {
  name: string;
  min: number;
  max: number;
  default: number;
  unit: string;
}

export interface MaterialSpec {
  name: string;
  yieldStrength: number; // MPa
  ultimateStrength: number; // MPa
  elasticModulus: number; // GPa
  thermalConductivity: number; // W/mK
  density: number; // g/cm³
}

export interface SimulationResult {
  maxStress: number; // MPa
  safetyFactor: number;
  deformation: number; // mm
  fatigueLifeCycles: string;
  status: "OPTIMAL" | "STRESSED" | "CRITICAL";
  meshHeatmap: string; // Dynamic path or rendering state description
}

export interface TechnicalSpecs {
  tolerance: string;
  roughness: string; // Ra
  coating: string;
  qualityGrade: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription: string;
  imageUrl: string;
  metrics: {
    label: string;
    value: string;
    sub: string;
  }[];
  materials: MaterialSpec[];
  defaultMaterial: string;
  parameters: CADParameter[];
  specs: TechnicalSpecs;
  formula: {
    name: string;
    expression: string;
    appliedValue: string;
  };
}

export interface CustomComponent {
  id: string;
  name: string;
  material: string;
  width: number;
  height: number;
  depth: number;
  toleranceGrade: string;
  drillHoles: { x: number; y: number; r: number }[];
  surfaceFinish: string;
  dateCreated: string;
  calculatedWeight: number; // kg
  estimatedCost: number; // USD
}
