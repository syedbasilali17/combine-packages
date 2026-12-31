export interface PackagingProduct {
  id: string;
  name: string;
  category: 'flexible-packaging' | 'printed-films' | 'barrier-laminates' | 'pouches' | 'sachets' | 'industrial' | 'sustainable';
  categoryLabel: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  structure: string; // e.g. "BOPP / Met-BOPP / PE"
  barrierLevel: 'Standard' | 'Medium' | 'High Barrier' | 'Ultra High Barrier';
  thicknessRange: string; // e.g. "30 - 150 µm"
  printOptions: string; // e.g. "Up to 10-Color Rotogravure / HD Flexo"
  keyFeatures: string[];
  recommendedIndustries: string[];
  applications: string[];
  technicalSpecs: {
    wvtr: string; // Water Vapor Transmission Rate
    otr: string;  // Oxygen Transmission Rate
    sealStrength: string;
    temperatureRange: string;
    finishOptions: string[];
    certificationCompliance: string[];
  };
  layers: {
    layerNumber: number;
    material: string;
    purpose: string;
    color: string;
  }[];
}

export interface IndustrySector {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  iconName: string;
  challenges: string[];
  solutions: string[];
  recommendedStructures: {
    application: string;
    structure: string;
    benefit: string;
  }[];
  keyStats: {
    label: string;
    value: string;
  }[];
}

export interface PlantCapability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  metrics: string;
  equipment: string[];
  standards: string[];
}

export interface QualityTest {
  id: string;
  name: string;
  standard: string;
  description: string;
  equipment: string;
  significance: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  industry: string;
  location: string;
  rating: number;
}
