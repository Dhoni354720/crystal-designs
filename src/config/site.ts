/**
 * Master Site Configuration
 * Values marked with [CONFIRM WITH OWNER] should be verified against the owner questionnaire
 * before final live DNS launch.
 */
export const SITE_CONFIG = {
  brandName: 'Crystal Designs',
  legalEntity: 'Crystal Designs Interior Studio', // [CONFIRM WITH OWNER]
  tagline: 'Homes, crafted clear.',
  description:
    'Turnkey residential interiors, factory-crafted modular kitchens & wardrobes, and transparent itemized BOQs.',

  contact: {
    phoneDisplay: '+91 98201 44820', // [CONFIRM WITH OWNER]
    phoneHref: 'tel:+919820144820',
    whatsappDigits: '919820144820', // [CONFIRM WITH OWNER]
    email: 'hello@crystaldesigns.in', // [CONFIRM WITH OWNER]
    hours: 'Mon – Sat, 10:00 AM – 7:30 PM IST',
  },

  studio: {
    name: 'Crystal Designs Studio',
    addressLine1: 'Crystal House, 4th Floor, Senapati Bapat Marg', // [CONFIRM WITH OWNER]
    addressLine2: 'Lower Parel West, Mumbai, Maharashtra 400013',
    mapUrl: 'https://maps.google.com/?q=Senapati+Bapat+Marg+Lower+Parel+Mumbai',
    image: '/images/project_office.jpg',
  },

  // Primary service regions [CONFIRM WITH OWNER]
  serviceCities: [
    'Mumbai',
    'Navi Mumbai',
    'Thane',
    'Pune',
    'Bengaluru',
    'Hyderabad',
    'Delhi NCR',
    'Ahmedabad',
  ],

  // Key trust figures — restrained & verifiable [CONFIRM WITH OWNER]
  metrics: [
    { value: '45–60 Days', label: 'Committed Turnkey Handover' },
    { value: '10 Years', label: 'Core Joinery Warranty' },
    { value: '100% Itemized', label: 'Transparent BOQ Pricing' },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Site Survey & Brief',
      timeline: 'Day 1 – 5',
      percentage: 10,
      summary:
        'Laser site measurements, lifestyle brief, floor plan options, and a preliminary itemized budget.',
    },
    {
      step: '02',
      title: '3D Design & Material Freeze',
      timeline: 'Day 6 – 14',
      percentage: 40,
      summary:
        'Photorealistic 3D views, hardware & laminate swatch sign-off, and locked final BOQ before fabrication.',
    },
    {
      step: '03',
      title: 'Factory CNC & Site Prep',
      timeline: 'Day 15 – 35',
      percentage: 45,
      summary:
        'Precision CNC cutting and PUR edge-banding in parallel with civil, electrical, plumbing, and false ceiling.',
    },
    {
      step: '04',
      title: 'Installation & Handover',
      timeline: 'Day 36 – 45',
      percentage: 5,
      summary:
        'Dust-minimized assembly, alignment calibration, multi-point quality inspection, and written warranty handover.',
    },
  ],

  offerings: [
    {
      id: 'modular',
      title: 'Modular Kitchens & Wardrobes',
      tag: 'Factory Engineered',
      startingText: 'Precision CNC joinery with PUR edge sealing',
      image: '/images/offerings/offering_modular.jpg',
      summary:
        'IS:710 BWP marine plywood carcasses, 2mm waterproof edge-banding, and soft-close German hardware built for Indian kitchens.',
      includes: [
        'L-shape, Parallel, U-shape & Island kitchen layouts',
        'Top-hung sliding, hinged & walk-in wardrobes',
        '3D ergonomic layout & appliance integration',
      ],
    },
    {
      id: 'full-home',
      title: 'Full Home Interiors',
      tag: 'Most Popular',
      startingText: 'Complete 2 BHK, 3 BHK & 4 BHK residences',
      image: '/images/offerings/offering_full_home.jpg',
      summary:
        'Cohesive design language across living, dining, bedrooms, storage, lighting, and soft furnishings under a single contract.',
      includes: [
        'Dedicated Lead Designer & Project Engineer',
        'Custom TV consoles, pooja units & wall paneling',
        'False ceiling, architectural lighting & painting',
      ],
    },
    {
      id: 'renovation',
      title: 'Turnkey Civil Renovation',
      tag: 'End-to-End Execution',
      startingText: 'Civil, MEP, flooring & structural upgrades',
      image: '/images/offerings/offering_renovation.jpg',
      summary:
        'Single-point accountability for bare-shell apartments and older homes requiring demolition, waterproofing, rewiring, and marble flooring.',
      includes: [
        'Licensed civil, plumbing & FRLS electrical overhaul',
        'Bathroom waterproofing, tiling & sanitary fit-out',
        'Italian marble, vitrified & engineered wood flooring',
      ],
    },
    {
      id: 'atelier',
      title: 'Bespoke Luxury Residences',
      tag: 'Crystal Atelier',
      startingText: 'Penthouses & independent villas',
      image: '/images/offerings/offering_luxury.jpg',
      summary:
        'Bookmatched natural stone, fluted walnut veneers, Italian PU finishes, acoustic paneling, and smart lighting automation.',
      includes: [
        'Natural marble & veneer curation from quarries',
        'Motorized cabinetry & concealed architectural lighting',
        'Custom loose furniture & art wall detailing',
      ],
    },
  ],

  faqs: [
    {
      q: 'How is the final project cost kept transparent without mid-project surprises?',
      a: 'Every project starts with an itemized Bill of Quantities (BOQ) listing material grades, brands, square footage, and unit rates before production begins. Any client-requested addition is approved in writing before execution.',
    },
    {
      q: 'What core plywood and hardware do you use for Indian weather conditions?',
      a: 'For wet and coastal zones (kitchens, vanities, coastal cities), we use calibrated IS:710 Boiling Water Proof (BWP) marine plywood sealed with 2mm PUR hot-melt edge banding, paired with Hettich, Hafele, or Blum hardware.',
    },
    {
      q: 'How long does a typical 2 BHK or 3 BHK project take?',
      a: 'Modular-focused homes typically complete within 45–60 days after design & material freeze. Full civil renovations or large villas range between 60–90 days depending on structural scope.',
    },
    {
      q: 'How do your payment milestones work?',
      a: 'Payments follow clear progress milestones: 10% at design booking, 40% at design & material freeze, 45% upon factory dispatch and site readiness, and the final 5% upon snag-free handover.',
    },
  ],
};
