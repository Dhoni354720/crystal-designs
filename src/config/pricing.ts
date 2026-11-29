import { TierKey } from '../types';

/**
 * Transparent Estimator Pricing Tables [CONFIRM WITH OWNER]
 * All rates are indicative ex-GST starting rates in INR.
 */

export const TIER_CONFIG: Record<
  TierKey,
  {
    name: string;
    subtitle: string;
    joineryRatePerSqFt: number;
    coreSpec: string;
    finishSpec: string;
    hardwareSpec: string;
    warrantyYears: number;
  }
> = {
  essentials: {
    name: 'Crystal Essentials',
    subtitle: 'Clean, durable functional interiors',
    joineryRatePerSqFt: 1450,
    coreSpec: 'IS:303 MR / BWR Plywood (BWP in wet zones)',
    finishSpec: '0.8mm Matte & Textured Laminates',
    hardwareSpec: 'Standard Soft-Close Hinges & Channels',
    warrantyYears: 5,
  },
  complete: {
    name: 'Crystal Complete',
    subtitle: 'Architectural residential standard',
    joineryRatePerSqFt: 2250,
    coreSpec: 'IS:710 Calibrated Marine BWP Plywood',
    finishSpec: '1.0mm Anti-Fingerprint Acrylic / Matte PU',
    hardwareSpec: 'Hettich Sensys / Hafele Soft-Close Systems',
    warrantyYears: 10,
  },
  atelier: {
    name: 'Crystal Atelier',
    subtitle: 'Bespoke luxury & natural materials',
    joineryRatePerSqFt: 3450,
    coreSpec: 'Calibrated BWP Marine + Seasoned Hardwood',
    finishSpec: 'Natural Veneers, Italian PU & Fluted Glass',
    hardwareSpec: 'Blum Legrabox / Motorized Lift Systems',
    warrantyYears: 10,
  },
};

export const BHK_PRESETS = [
  { id: '1bhk', label: '1 BHK', defaultSqFt: 550, minSqFt: 350, maxSqFt: 850 },
  { id: '2bhk', label: '2 BHK', defaultSqFt: 900, minSqFt: 650, maxSqFt: 1300 },
  { id: '3bhk', label: '3 BHK', defaultSqFt: 1400, minSqFt: 1050, maxSqFt: 2200 },
  { id: '4bhk', label: '4 BHK / Penthouse', defaultSqFt: 2400, minSqFt: 1800, maxSqFt: 4000 },
  { id: 'villa', label: 'Independent Villa', defaultSqFt: 3500, minSqFt: 2200, maxSqFt: 6500 },
];

export const HOME_ADDONS = {
  falseCeiling: { label: 'False Ceiling & Recessed Lighting', unit: 'sq.ft', rate: 135 },
  painting: { label: 'Premium Interior Emulsion Paint (3 Coats)', unit: 'sq.ft', rate: 55 },
  electrical: { label: 'FRLS Concealed Rewiring & Switchgear', unit: 'sq.ft', rate: 95 },
  bathrooms: { label: 'Bathroom Civil & Waterproofing', unit: 'bathroom', rate: 95000 },
  automation: { label: 'Smart Lighting & Touch Panels', unit: 'flat', rate: 45000 },
} as const;

export const KITCHEN_LAYOUTS = {
  straight: { label: 'Straight', multiplier: 1.0, defaultRft: 10 },
  l_shape: { label: 'L-Shaped', multiplier: 1.05, defaultRft: 16 },
  parallel: { label: 'Parallel', multiplier: 1.1, defaultRft: 18 },
  u_shape: { label: 'U-Shaped', multiplier: 1.15, defaultRft: 22 },
  island: { label: 'Island', multiplier: 1.28, defaultRft: 24 },
} as const;

export const KITCHEN_FINISHES = {
  laminate: { label: 'Matte / Suede Laminate', ratePerRft: 2800 },
  acrylic: { label: 'Anti-Fingerprint Acrylic', ratePerRft: 3500 },
  pu: { label: 'Italian Matte PU Paint', ratePerRft: 4200 },
  glass: { label: 'Lacquered / Fluted Glass', ratePerRft: 4800 },
} as const;

export const COUNTERTOPS = {
  granite: { label: 'Black Pearl / Jet Granite', ratePerSqFt: 380 },
  quartz: { label: 'Engineered Quartz', ratePerSqFt: 750 },
  nano_white: { label: 'Nano White Crystallized Glass', ratePerSqFt: 950 },
  porcelain: { label: '12mm Sintered Porcelain Slab', ratePerSqFt: 1450 },
} as const;

export const WARDROBE_TYPES = {
  swing: { label: 'Hinged / Swing Doors', basePerRft: 3100 },
  sliding: { label: 'Top-Hung Sliding Doors', basePerRft: 3800 },
  walk_in: { label: 'Walk-In Wardrobe Suite', basePerRft: 4800 },
} as const;

export const WARDROBE_FINISHES = {
  laminate: { label: 'Textured Laminate', multiplier: 1.0 },
  acrylic: { label: 'Matte / High-Gloss Acrylic', multiplier: 1.22 },
  veneer: { label: 'Natural Wood Veneer + PU', multiplier: 1.4 },
  glass: { label: 'Tinted Glass + Aluminum Profile', multiplier: 1.48 },
} as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatLakhs(amount: number): string {
  const lakhs = amount / 100000;
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(2)} L`;
}
