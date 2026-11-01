import { Project, BOQItem, AnatomyHotspot, SiteLog, WarrantyRecord } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'horizon-penthouse',
    title: 'The Horizon Penthouse',
    clientType: 'Private Residence',
    category: 'residential',
    location: 'Worli Sea Face, Mumbai',
    carpetArea: '3,850 sq.ft',
    duration: '52 Days (Target: 55 Days)',
    budgetBracket: '₹1.15 Cr - ₹1.35 Cr',
    completionDate: 'October 2025',
    image: '/images/after_luxury_penthouse.jpg',
    scopeSummary: 'Complete turnkey transformation from raw concrete shell to Italian marble & walnut acoustic interior.',
    highlights: ['Delivered 3 days ahead of 55-day commitment', 'Zero BOQ cost creep (0.4% variance)', 'Calibrated BWP CenturyPly throughout']
  },
  {
    id: 'sanctuary-villa',
    title: 'Sanctuary Courtyard Villa',
    clientType: 'Independent Luxury Villa',
    category: 'residential',
    location: 'Alibaug Coast',
    carpetArea: '5,200 sq.ft',
    duration: '68 Days (Target: 70 Days)',
    budgetBracket: '₹1.80 Cr - ₹2.10 Cr',
    completionDate: 'August 2025',
    image: '/images/hero_sanctuary.jpg',
    scopeSummary: 'Travertine stone architectural arches, double-height glazing, integrated indoor-outdoor water courts.',
    highlights: ['Natural travertine carved portals', 'Thermal-break minimalist slimline glazing', 'Custom curved low-profile joinery']
  },
  {
    id: 'apex-global-hq',
    title: 'Apex Global Financial HQ',
    clientType: 'Executive Corporate Office',
    category: 'commercial',
    location: 'BKC, Bandra Kurla Complex',
    carpetArea: '6,400 sq.ft',
    duration: '42 Days (Fast-Track Turnkey)',
    budgetBracket: '₹1.45 Cr - ₹1.70 Cr',
    completionDate: 'September 2025',
    image: '/images/project_office.jpg',
    scopeSummary: 'Boardroom acoustic timber baffles, monolithic Nero Marquina marble desk, smart lighting automation.',
    highlights: ['Class-A corporate MEP certification', 'NRC 0.85 acoustic timber ceiling baffles', 'Zero office downtime during phase-in']
  },
  {
    id: 'casa-minimalia',
    title: 'Casa Minimalia Courtyard',
    clientType: 'Contemporary Villa',
    category: 'turnkey',
    location: 'Jubilee Hills, Hyderabad',
    carpetArea: '4,600 sq.ft',
    duration: '60 Days (Target: 60 Days)',
    budgetBracket: '₹1.55 Cr - ₹1.85 Cr',
    completionDate: 'July 2025',
    image: '/images/project_villa.jpg',
    scopeSummary: 'Architectural concrete, cantilevered oak staircase, reflecting pool with perimeter LED channels.',
    highlights: ['Integrated structural cantilever steel-oak stair', 'Zero-tolerance shadow gap baseboards', '10-Year structural warranty certified']
  }
];

export const BOQ_ITEMS: BOQItem[] = [
  {
    id: 'boq-01',
    category: 'Custom Joinery',
    item: 'Master Bedroom Wardrobe Carcass (8x9 ft)',
    specification: 'IS:710 Marine Calibrated BWP Plywood (Century Club Prime) with 1.0mm anti-bacterial off-white balance liner',
    brand: 'CenturyPly Club Prime + Merino Liners',
    unit: 'sq.ft',
    quantity: 72,
    rates: { executive: 1850, premium: 2400, bespoke: 3300 }
  },
  {
    id: 'boq-02',
    category: 'Custom Joinery',
    item: 'Wardrobe Shutters & Shutter Faces',
    specification: '18mm Calibrated Plywood with 2mm high-temp PUR hot-melt edge banding and anti-fingerprint acrylic/veneer finish',
    brand: 'Rehau Edge Banding + Senosan Acrylic',
    unit: 'sq.ft',
    quantity: 72,
    rates: { executive: 1200, premium: 1850, bespoke: 2800 }
  },
  {
    id: 'boq-03',
    category: 'Hardware & Fittings',
    item: 'Concealed Soft-Close Hinges (110° Opening)',
    specification: 'German engineered clip-on hinges with integrated silent damper, tested for 100,000 continuous opening cycles',
    brand: 'Hettich Sensys 8645i / Hafele Metalla',
    unit: 'pairs',
    quantity: 24,
    rates: { executive: 650, premium: 950, bespoke: 1450 }
  },
  {
    id: 'boq-04',
    category: 'Hardware & Fittings',
    item: 'Heavy-Duty Soft-Close Drawer Undermount Runners',
    specification: 'Synchronized full-extension concealed runners, 35kg dynamic load rating with smooth glide damping',
    brand: 'Hettich Quadro 4D / Blum Tandembox',
    unit: 'sets',
    quantity: 12,
    rates: { executive: 2800, premium: 4200, bespoke: 5900 }
  },
  {
    id: 'boq-05',
    category: 'Civil & Structural',
    item: 'RCC & Masonry Demolition with Debris Disposal',
    specification: 'Precision laser-guided core cutting, partition wall removal with structural propping and daily authorized debris clearance',
    brand: 'Crystal In-House Civil Squad',
    unit: 'sq.ft',
    quantity: 450,
    rates: { executive: 85, premium: 110, bespoke: 140 }
  },
  {
    id: 'boq-06',
    category: 'Civil & Structural',
    item: 'Italian Calacatta / Statuario Marble Flooring',
    specification: 'Dry-lay bookmatched slabs, epoxy adhesive bed, paper-joint laser leveling, 7-stage diamond puck crystallization polish',
    brand: 'Imported Italian Quarry Direct (18mm calibrated)',
    unit: 'sq.ft',
    quantity: 850,
    rates: { executive: 650, premium: 1150, bespoke: 1950 }
  },
  {
    id: 'boq-07',
    category: 'MEP & Lighting',
    item: 'Concealed Electrical Wiring & Distribution Overhaul',
    specification: 'FRLS-H Fire Retardant Low Smoke Copper Cables in heavy ISI PVC conduits with earthing grid and individual RCBO protection',
    brand: 'Polycab Maxima FRLS-H + Schneider Distribution',
    unit: 'points',
    quantity: 110,
    rates: { executive: 950, premium: 1350, bespoke: 1850 }
  },
  {
    id: 'boq-08',
    category: 'MEP & Lighting',
    item: 'Architectural Magnetic Track & Recessed Linear Cove',
    specification: '48V Low-voltage magnetic track system with CRI 95+ anti-glare museum-grade spot modules and warm 3000K LED profiles',
    brand: 'Flos / Plus Light Architecture / Osram Drivers',
    unit: 'r.ft',
    quantity: 180,
    rates: { executive: 680, premium: 1200, bespoke: 1950 }
  },
  {
    id: 'boq-09',
    category: 'Finishes & Surfaces',
    item: 'Fluted American Walnut Architectural Wall Paneling',
    specification: 'Natural American Walnut veneer pressed on 12mm BWP ply with CNC custom flutes and polyurethane matte sealant',
    brand: 'Turakhia Natural Veneers + ICA Italian PU',
    unit: 'sq.ft',
    quantity: 240,
    rates: { executive: 850, premium: 1450, bespoke: 2200 }
  },
  {
    id: 'boq-10',
    category: 'Finishes & Surfaces',
    item: 'Luxury Interior Surface Paint & Level-5 Gypsum Primer',
    specification: '3-coat wall putty, primer, and 3 coats of luxury washable emulsion with anti-fungal Teflon surface protector',
    brand: 'Asian Paints Royale Aspire Luxury Emulsion',
    unit: 'sq.ft',
    quantity: 3200,
    rates: { executive: 48, premium: 72, bespoke: 115 }
  }
];

export const ANATOMY_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'core-plywood',
    title: 'Calibrated BWP (IS:710) Marine Plywood',
    x: 48,
    y: 42,
    shortDesc: '100% gapless core, boiling-water resistant plywood calibrated with automated thickness planers.',
    technicalSpec: 'Grade: IS:710 marine plywood pressed at 145°C under 18kg/cm² pressure using unextended Phenol Formaldehyde resin. Zero interior voids.',
    oemBrand: 'CenturyPly Club Prime / Greenlam Marine',
    failureRiskWithoutThis: 'Cheap commercial plywood (MR grade) swells in humidity, develops internal borers, and warps within 18 months.',
    testingStandard: '72-Hour Continuous Boiling Water Test with 0% delamination'
  },
  {
    id: 'edge-banding',
    title: '2.0mm High-Temp PUR Hot-Melt Edge Banding',
    x: 44,
    y: 22,
    shortDesc: 'Machined on German Homag edge-banders at 200°C for an airtight, hermetically sealed edge.',
    technicalSpec: '2.0mm impact-resistant virgin PVC edge tape applied with moisture-curing polyurethane (PUR) reactive adhesive. 0.05mm hairline glue line.',
    oemBrand: 'Rehau (Germany) / Proadec',
    failureRiskWithoutThis: 'Local carpenters use manually pasted 0.8mm tape with rubber adhesive, which peels off when exposed to AC humidity or heat.',
    testingStandard: 'DIN 68861-1 Adhesion & Heat Resistance standard'
  },
  {
    id: 'concealed-hinge',
    title: 'Heavy-Duty Soft-Close Concealed Hinge',
    x: 62,
    y: 39,
    shortDesc: 'German clip-on hinge with integrated hydraulic fluid damper for whisper-quiet closure.',
    technicalSpec: 'Nickel-plated cold-rolled steel hinge with 3-way eccentric cam adjustment (+/-2mm). Integrated Silent System closing angle from 35°.',
    oemBrand: 'Hettich Sensys 8645i / Hafele Metalla 300',
    failureRiskWithoutThis: 'Generic unbranded hinges sag under heavy shutter weight, snap screws, and lose soft-close braking within 6 months.',
    testingStandard: 'EN 15570 Level 3 Certified (100,000 opening/closing cycles)'
  },
  {
    id: 'led-channel',
    title: 'Recessed 45° Warm LED Aluminum Extrusion',
    x: 74,
    y: 72,
    shortDesc: 'Anodized aluminum thermal heat sink with opal polycarbonate anti-glare diffuser.',
    technicalSpec: 'Aircraft-grade 6063-T5 aluminum housing, 24V COB LED strip (480 LEDs/meter, CRI 95+, 3000K warm tone, zero spot glare).',
    oemBrand: 'Hafele Loox 5 / Osram LinearLight',
    failureRiskWithoutThis: 'Unchanneled loose LED strips overheat, turn yellow, burn out drivers, and create harsh dot reflections.',
    testingStandard: '50,000 Hours L80/B10 Thermal Rating'
  },
  {
    id: 'balance-liner',
    title: '1.0mm Anti-Bacterial Interior Balance Liner',
    x: 82,
    y: 48,
    shortDesc: 'High-pressure interior melamine balancing sheet that neutralizes tensile warping stress.',
    technicalSpec: '1.0mm thick balanced laminate with silver-ion antimicrobial surface, stain-proof, and washable with neutral household cleaners.',
    oemBrand: 'Merino Fab / Century Touch',
    failureRiskWithoutThis: 'Unlined plywood carcasses absorb ambient humidity and warp the entire cabinet frame out of square.',
    testingStandard: 'ISO 22196 Antibacterial Activity Certified'
  }
];

export const LIVE_SITE_LOGS: SiteLog[] = [
  {
    id: 'log-01',
    date: 'Today, Nov 1',
    time: '11:30 AM',
    phase: 'Phase 4: Joinery Assembly',
    title: 'Master Suite Wardrobe Carcass Laser Leveling Complete',
    details: 'Verified 90° right angles with Bosch Green Line Laser. Zero deviation across 9-foot span. Pur-melt edge banding inspected on all 14 panels.',
    status: 'verified',
    inspectorName: 'Er. Rajesh Kulkarni (Quality Lead)',
    laserCheckPassed: true
  },
  {
    id: 'log-02',
    date: 'Yesterday, Oct 31',
    time: '04:15 PM',
    phase: 'Phase 2: MEP & Civil',
    title: 'Hydro-Pressure Test of Concealed Plumbing Lines Passed',
    details: 'Pressurized Astral Silencio CPVC lines to 10 Bar for 4 continuous hours. Zero pressure drop recorded on calibrated digital gauge.',
    status: 'verified',
    inspectorName: 'Mahesh Sharma (MEP Project Engineer)',
    laserCheckPassed: true
  },
  {
    id: 'log-03',
    date: 'Oct 30',
    time: '02:00 PM',
    phase: 'Phase 3: Factory Fabrication',
    title: 'CNC Precision Cutting & Edge Banding at Factory Completed',
    details: 'Batch #CD-409 (Horizon Penthouse) processed on Homag Centateq CNC. Dispatched via dedicated padded container to site.',
    status: 'completed',
    inspectorName: 'Sanjay Deshmukh (Factory Plant Mgr)',
    laserCheckPassed: true
  },
  {
    id: 'log-04',
    date: 'Oct 28',
    time: '09:45 AM',
    phase: 'Phase 2: False Ceiling',
    title: 'Saint-Gobain Gyproc GI Channel Grid Inspection',
    details: 'Fastened at 450mm centers with anchor fasteners. Load-bearing pull test passed for 25kg magnetic lighting tracks.',
    status: 'completed',
    inspectorName: 'Er. Rajesh Kulkarni (Quality Lead)',
    laserCheckPassed: true
  }
];

export const QA_CHECKLIST = [
  { category: 'Structural Joinery', items: ['Calibrated ply core verification (zero hollow pockets)', '2.0mm edge banding adhesion check under 200°C', '32mm system hole alignment & hardware test'], passed: 3, total: 3 },
  { category: 'MEP Infrastructure', items: ['Plumbing hydro-pressure test at 10 Bar (4-hr hold)', 'Megger insulation resistance test (>50 Megaohms)', 'Dedicated conduit separation for power & data lines'], passed: 3, total: 3 },
  { category: 'Finishes & Alignment', items: ['Laser line straightness tolerance (<1.0mm / 3m)', 'Moisture meter reading on walls before paint (<12%)', 'Sub-floor levelness with self-leveling screed'], passed: 3, total: 3 },
];

export const WARRANTY_RECORDS: WarrantyRecord[] = [
  {
    serialNumber: 'CD-2024-8841',
    projectName: 'The Horizon Penthouse',
    clientName: 'Dr. Vikramaditya Singhania',
    handoverDate: 'October 15, 2025',
    warrantyExpiry: 'October 14, 2035 (10-Year Protection)',
    squareFeet: 3850,
    location: 'Worli Sea Face, Mumbai',
    status: 'Active & Inspected',
    materialsCovered: ['CenturyPly Club Prime IS:710 Marine Carcasses', 'Hettich Sensys Soft-Close Hinges (Lifetime)', 'Italian Calacatta Marble Polyurethane Bed', 'Schneider Electric RCBO Switchgear'],
    lastInspectionDate: 'Annual Health Check: Scheduled Nov 2026'
  },
  {
    serialNumber: 'CD-2024-7729',
    projectName: 'Sanctuary Courtyard Villa',
    clientName: 'Sunita & Harshvardhan Goel',
    handoverDate: 'August 22, 2025',
    warrantyExpiry: 'August 21, 2035 (10-Year Protection)',
    squareFeet: 5200,
    location: 'Awas Beach Road, Alibaug',
    status: 'Active & Inspected',
    materialsCovered: ['Travertine Cladding Mechanical Anchoring', 'Marine BWP Joinery & Teak Millwork', 'Hafele Architectural Slide Fittings', 'Waterproofing Hydro-Barrier 10-Yr Seal'],
    lastInspectionDate: 'Post-Monsoon Audit: Passed Sept 2025'
  }
];
