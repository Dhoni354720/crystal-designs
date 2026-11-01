export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'turnkey' | 'renovation';

export interface Project {
  id: string;
  title: string;
  clientType: string;
  category: ProjectCategory;
  location: string;
  carpetArea: string;
  duration: string;
  budgetBracket: string;
  completionDate: string;
  image: string;
  scopeSummary: string;
  highlights: string[];
}

export type BOQTier = 'executive' | 'premium' | 'bespoke';

export interface BOQItem {
  id: string;
  category: 'Civil & Structural' | 'Custom Joinery' | 'MEP & Lighting' | 'Finishes & Surfaces' | 'Hardware & Fittings';
  item: string;
  specification: string;
  brand: string;
  unit: string;
  quantity: number;
  rates: {
    executive: number;
    premium: number;
    bespoke: number;
  };
}

export interface AnatomyHotspot {
  id: string;
  title: string;
  x: number; // percentage from left
  y: number; // percentage from top
  shortDesc: string;
  technicalSpec: string;
  oemBrand: string;
  failureRiskWithoutThis: string;
  testingStandard: string;
}

export interface SiteLog {
  id: string;
  date: string;
  time: string;
  phase: string;
  title: string;
  details: string;
  status: 'completed' | 'in-progress' | 'verified';
  inspectorName: string;
  laserCheckPassed: boolean;
}

export interface WarrantyRecord {
  serialNumber: string;
  projectName: string;
  clientName: string;
  handoverDate: string;
  warrantyExpiry: string;
  squareFeet: number;
  location: string;
  status: 'Active & Inspected' | 'Annual Audit Pending' | 'Extended Support';
  materialsCovered: string[];
  lastInspectionDate: string;
}

export interface EstimatorState {
  spaceType: string;
  carpetArea: number;
  possessionStatus: string;
  finishTier: BOQTier;
  inclusions: {
    civilDemolition: boolean;
    customJoinery: boolean;
    mepRewiring: boolean;
    falseCeilingLighting: boolean;
    luxuryStonePainting: boolean;
    smartAutomation: boolean;
  };
  contact: {
    name: string;
    phone: string;
    city: string;
  };
}
