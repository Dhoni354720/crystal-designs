import { BOQLineItem, MaterialSpec, Project, WarrantyRecord } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'horizon-penthouse',
    slug: 'horizon-penthouse',
    title: 'The Horizon Penthouse',
    clientType: 'Private Residence',
    category: 'turnkey',
    location: 'Worli Sea Face, Mumbai',
    carpetArea: '3,850 sq.ft',
    duration: '52 Days',
    budgetBracket: '₹1.15 Cr – ₹1.35 Cr',
    completionDate: 'October 2025',
    coverImage: '/images/after_luxury_penthouse.jpg',
    gallery: [
      '/images/after_luxury_penthouse.jpg',
      '/images/kitchen/kitchen_island.jpg',
      '/images/wardrobe/wardrobe_walkin.jpg',
    ],
    summary:
      'Complete turnkey transformation from bare concrete shell to Italian marble flooring, acoustic walnut paneling, and custom modular joinery.',
    highlights: [
      'Completed 3 days ahead of 55-day commitment',
      '0.4% variance against signed BOQ',
      'Calibrated IS:710 BWP joinery throughout',
    ],
    materialsUsed: [
      'CenturyPly Club Prime IS:710 BWP',
      'Hettich Sensys Soft-Close Hardware',
      'Calacatta Marble & Natural Walnut Veneer',
    ],
  },
  {
    id: 'sanctuary-villa',
    slug: 'sanctuary-courtyard-villa',
    title: 'Sanctuary Courtyard Villa',
    clientType: 'Independent Villa',
    category: 'residential',
    location: 'Alibaug, Maharashtra',
    carpetArea: '5,200 sq.ft',
    duration: '68 Days',
    budgetBracket: '₹1.80 Cr – ₹2.10 Cr',
    completionDate: 'August 2025',
    coverImage: '/images/hero_sanctuary.jpg',
    gallery: [
      '/images/hero_sanctuary.jpg',
      '/images/project_villa.jpg',
      '/images/kitchen/kitchen_l_shape.jpg',
    ],
    summary:
      'Coastal residence combining natural travertine portals, moisture-sealed marine joinery, and tranquil indoor-outdoor living.',
    highlights: [
      'Coastal humidity-proof PUR edge sealing',
      'Custom curved architectural joinery',
      'Integrated recessed linear lighting',
    ],
    materialsUsed: [
      'Marine Grade BWP Carcasses',
      'Rehau 2mm PUR Edge Banding',
      'Honed Roman Travertine Stone',
    ],
  },
  {
    id: 'atelier-kitchen-suite',
    slug: 'atelier-culinary-wardrobe-suite',
    title: 'Bandra Residence Kitchen & Wardrobes',
    clientType: '3 BHK Apartment',
    category: 'kitchen-wardrobe',
    location: 'Bandra West, Mumbai',
    carpetArea: '1,650 sq.ft',
    duration: '42 Days',
    budgetBracket: '₹18.5 L – ₹22.0 L',
    completionDate: 'September 2025',
    coverImage: '/images/kitchen/kitchen_parallel.jpg',
    gallery: [
      '/images/kitchen/kitchen_parallel.jpg',
      '/images/wardrobe/wardrobe_sliding.jpg',
      '/images/cabinet_anatomy.jpg',
    ],
    summary:
      'Ergonomic parallel modular kitchen with quartz counter and floor-to-ceiling top-hung sliding wardrobes across three bedrooms.',
    highlights: [
      'Factory-finished zero-dust apartment assembly',
      'Built-in tall pantry & corner organizers',
      '10-Year structural joinery warranty',
    ],
    materialsUsed: [
      'Anti-Fingerprint Matte Acrylic Shutters',
      'Engineered Quartz Countertop',
      'Hafele Sliding & Tandem Drawers',
    ],
  },
  {
    id: 'apex-global-hq',
    slug: 'apex-executive-office',
    title: 'Apex Executive Office',
    clientType: 'Corporate Workspace',
    category: 'commercial',
    location: 'BKC, Mumbai',
    carpetArea: '6,400 sq.ft',
    duration: '44 Days',
    budgetBracket: '₹1.45 Cr – ₹1.70 Cr',
    completionDate: 'July 2025',
    coverImage: '/images/project_office.jpg',
    gallery: [
      '/images/project_office.jpg',
      '/images/factory_craftsmanship.jpg',
      '/images/after_luxury_penthouse.jpg',
    ],
    summary:
      'Acoustic timber boardroom ceiling baffles, stone reception monolith, and precision concealed MEP infrastructure.',
    highlights: [
      'NRC 0.85 acoustic ceiling treatment',
      'Concealed FRLS power & data distribution',
      'Zero handover snags',
    ],
    materialsUsed: [
      'Acoustic Fluted Timber Baffles',
      'Polycab FRLS-H & Schneider Switchgear',
      'Nero Marquina Natural Stone',
    ],
  },
];

export const SAMPLE_BOQ_ITEMS: BOQLineItem[] = [
  {
    id: 'boq-01',
    category: 'Joinery',
    item: 'Wardrobe Carcass (8 × 9 ft)',
    specification: '18mm calibrated BWP plywood with 1.0mm anti-bacterial interior liner',
    brand: 'CenturyPly / Merino',
    unit: 'sq.ft',
    quantity: 72,
    rates: { essentials: 1450, complete: 2250, atelier: 3250 },
  },
  {
    id: 'boq-02',
    category: 'Joinery',
    item: 'Modular Kitchen Base & Wall Units',
    specification: 'Moisture-sealed BWP core with 2.0mm PUR hot-melt edge banding',
    brand: 'Rehau Edge + Senosan / Laminate',
    unit: 'sq.ft',
    quantity: 85,
    rates: { essentials: 1550, complete: 2450, atelier: 3550 },
  },
  {
    id: 'boq-03',
    category: 'Hardware',
    item: 'Soft-Close Concealed Hinges & Drawers',
    specification: '100,000-cycle tested soft-close hinges & full-extension undermount runners',
    brand: 'Hettich Sensys / Blum',
    unit: 'sets',
    quantity: 18,
    rates: { essentials: 1850, complete: 3200, atelier: 4950 },
  },
  {
    id: 'boq-04',
    category: 'MEP & Lighting',
    item: 'False Ceiling & Concealed LED Profiles',
    specification: 'Moisture-resistant gypsum framing with CRI 90+ warm 3000K linear lighting',
    brand: 'Saint-Gobain Gyproc / Osram',
    unit: 'sq.ft',
    quantity: 620,
    rates: { essentials: 115, complete: 145, atelier: 210 },
  },
  {
    id: 'boq-05',
    category: 'Civil & Stone',
    item: 'Kitchen Countertop & Dado Installation',
    specification: 'Laser-leveled seamless jointing with sink cutout & bullnose polish',
    brand: 'Granite / Quartz / Porcelain',
    unit: 'sq.ft',
    quantity: 45,
    rates: { essentials: 380, complete: 750, atelier: 1450 },
  },
  {
    id: 'boq-06',
    category: 'Surfaces',
    item: 'Level-5 Wall Putty & Luxury Emulsion',
    specification: '2 coats acrylic putty, primer & 3 coats washable matte emulsion',
    brand: 'Asian Paints Royale',
    unit: 'sq.ft',
    quantity: 2200,
    rates: { essentials: 42, complete: 58, atelier: 95 },
  },
];

export const MATERIAL_STANDARDS: MaterialSpec[] = [
  {
    id: 'bwp-ply',
    title: 'Calibrated Marine Plywood',
    subtitle: 'IS:710 Boiling Water Proof Core',
    brand: 'CenturyPly Club Prime / Greenply',
    standard: '72-Hour Boiling Water Tested',
    whyItMatters:
      'Prevents swelling, sagging, and borer damage in humid coastal cities and wet kitchen zones.',
  },
  {
    id: 'pur-edge',
    title: '2.0mm PUR Edge Banding',
    subtitle: '200°C Factory Hot-Melt Seal',
    brand: 'Rehau (Germany)',
    standard: 'Moisture-Curing Airtight Bond',
    whyItMatters:
      'Eliminates peeling laminate edges caused by steam, cleaning water, and hand-glued site carpentry.',
  },
  {
    id: 'oem-hardware',
    title: 'Certified German Hardware',
    subtitle: 'Soft-Close Hinges & Tandem Runners',
    brand: 'Hettich / Hafele / Blum',
    standard: 'EN 15570 Level 3 (100,000 Cycles)',
    whyItMatters:
      'Heavy shutters and loaded spice drawers stay aligned and whisper-quiet for over a decade.',
  },
  {
    id: 'mep-safety',
    title: 'Fire-Safe Concealed MEP',
    subtitle: 'FRLS-H Copper Wiring & CPVC Piping',
    brand: 'Polycab / Schneider / Astral',
    standard: '10-Bar Hydro Pressure Tested',
    whyItMatters:
      'Protects concealed walls from leaks and electrical overload before any paneling is closed.',
  },
];

export const TRANSFORMATION_PAIR = {
  title: 'The Horizon Penthouse — Bare Shell to Handover',
  subtitle: 'Worli, Mumbai · 3,850 sq.ft · Completed in 52 Days',
  beforeImage: '/images/before_raw_concrete.jpg',
  afterImage: '/images/after_luxury_penthouse.jpg',
};

export const WARRANTY_REGISTRY: WarrantyRecord[] = [
  {
    serialNumber: 'CD-2025-8841',
    projectName: 'The Horizon Penthouse',
    clientName: 'Dr. Vikramaditya Singhania',
    handoverDate: '15 Oct 2025',
    warrantyExpiry: '14 Oct 2035 (10 Years)',
    carpetAreaSqFt: 3850,
    location: 'Worli Sea Face, Mumbai',
    status: 'Active',
    materialsCovered: [
      'IS:710 Marine BWP Joinery Carcasses',
      'Hettich Sensys Soft-Close Hardware',
      'Concealed MEP & Waterproofing Seal',
    ],
  },
  {
    serialNumber: 'CD-2025-7729',
    projectName: 'Sanctuary Courtyard Villa',
    clientName: 'Sunita & Harshvardhan Goel',
    handoverDate: '22 Aug 2025',
    warrantyExpiry: '21 Aug 2035 (10 Years)',
    carpetAreaSqFt: 5200,
    location: 'Alibaug, Maharashtra',
    status: 'Active',
    materialsCovered: [
      'Marine BWP Joinery & Teak Millwork',
      'Hafele Architectural Slide Fittings',
      'Exterior-Grade Waterproofing Barrier',
    ],
  },
];
