export interface BHKStartingPrice {
  bhk: string;
  label: string;
  areaRange: string;
  essentialsStartingPriceLakhs: number;
  premiumStartingPriceLakhs: number;
  luxuryStartingPriceLakhs: number;
}

export const BHK_PRICING: BHKStartingPrice[] = [
  { bhk: '1bhk', label: '1 BHK', areaRange: '450 - 650 sq.ft', essentialsStartingPriceLakhs: 3.49, premiumStartingPriceLakhs: 4.99, luxuryStartingPriceLakhs: 7.49 },
  { bhk: '2bhk', label: '2 BHK', areaRange: '700 - 1,050 sq.ft', essentialsStartingPriceLakhs: 5.99, premiumStartingPriceLakhs: 8.49, luxuryStartingPriceLakhs: 12.99 },
  { bhk: '3bhk', label: '3 BHK', areaRange: '1,100 - 1,750 sq.ft', essentialsStartingPriceLakhs: 8.49, premiumStartingPriceLakhs: 12.99, luxuryStartingPriceLakhs: 18.99 },
  { bhk: '4bhk', label: '4 BHK / Penthouse', areaRange: '1,800 - 3,500 sq.ft', essentialsStartingPriceLakhs: 12.99, premiumStartingPriceLakhs: 19.49, luxuryStartingPriceLakhs: 29.99 },
  { bhk: 'villa', label: 'Independent Villa', areaRange: '2,500 - 6,000 sq.ft', essentialsStartingPriceLakhs: 16.99, premiumStartingPriceLakhs: 26.49, luxuryStartingPriceLakhs: 42.00 }
];

export const MATERIAL_TIER_RATES = {
  essentials: {
    name: 'Crystal Essentials',
    label: 'Standard Executive',
    ratePerSqFt: 1450,
    corePlywood: 'IS:303 Moisture Resistant (MR) / BWP Grade',
    finish: '0.8mm Anti-scratch Matte Laminates',
    hardware: 'Standard Soft-Close Tested (50,000 cycles)',
    warrantyYears: 5
  },
  premium: {
    name: 'Crystal Complete',
    label: 'Architectural Premium',
    ratePerSqFt: 2250,
    corePlywood: 'IS:710 Marine Calibrated BWP (Century Club Prime)',
    finish: '1.0mm High-Gloss Acrylic / PU Finish',
    hardware: 'German Hettich Sensys 8645i / Hafele Metalla (100,000 cycles)',
    warrantyYears: 10
  },
  luxury: {
    name: 'Crystal Atelier',
    label: 'Bespoke Luxury',
    ratePerSqFt: 3450,
    corePlywood: 'Calibrated Marine Grade + Solid Hardwood Framing',
    finish: 'Natural Bookmatched Veneers + Italian PU + Lacquered Glass',
    hardware: 'Blum Servo-Drive Motorized & Concealed Tip-On Runner Systems',
    warrantyYears: 10
  }
};

export const KITCHEN_LAYOUT_PRICING = {
  straight: { name: 'Straight Kitchen', baseRunningFootRate: 3200, multiplier: 1.0 },
  l_shape: { name: 'L-Shaped Kitchen', baseRunningFootRate: 3400, multiplier: 1.05 },
  parallel: { name: 'Parallel Kitchen', baseRunningFootRate: 3600, multiplier: 1.1 },
  u_shape: { name: 'U-Shaped Kitchen', baseRunningFootRate: 3800, multiplier: 1.15 },
  island: { name: 'Island Kitchen', baseRunningFootRate: 4400, multiplier: 1.3 }
};

export const COUNTERTOP_RATES = {
  granite: { name: 'Polished Black Pearl / Jet Granite', ratePerSqFt: 380 },
  quartz: { name: 'Engineered Quartz (Caesarstone / Kalinga)', ratePerSqFt: 750 },
  nano_white: { name: 'Crystallized Glass Nano White', ratePerSqFt: 950 },
  porcelain_slab: { name: 'Imported 12mm Sintered Porcelain Slab', ratePerSqFt: 1450 }
};

export const WARDROBE_PRICING = {
  swing: { basePerRunningFoot: 3100, name: 'Hinged / Swing Doors' },
  sliding: { basePerRunningFoot: 3800, name: 'Concealed Top-Hung Sliding' },
  walk_in: { basePerRunningFoot: 4800, name: 'Walk-In Wardrobe Suite' }
};

export const ADDON_SERVICES_RATES = {
  falseCeiling: { name: 'Saint-Gobain False Ceiling & Cove', ratePerSqFt: 135 },
  painting: { name: 'Asian Paints Royale Luxury Emulsion (3 coats)', ratePerSqFt: 55 },
  electricalRewiring: { name: 'Polycab FRLS-H Copper Overhaul', ratePerSqFt: 95 },
  bathroomCivil: { name: 'Bathroom Retiling, Waterproofing & Fixtures', ratePerBath: 95000 },
  automation: { name: 'Smart Touch Switches & App Control', ratePerBhk: 45000 }
};
