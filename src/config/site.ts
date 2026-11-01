export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  tier: 'metro' | 'tier-1' | 'tier-2';
  experienceCentre: {
    name: string;
    address: string;
    pincode: string;
    phone: string;
    timings: string;
  };
  localProjectsCount: number;
  introCopy: string;
  neighborhoods: string[];
  faqs: { q: string; a: string }[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  supportHours: string;
  headOffice: {
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  metrics: {
    happyHomesCount: string;
    citiesCount: number;
    designersCount: string;
    catalogueSize: string;
    qualityChecksCount: number;
    moveInGuaranteeDays: number;
    delayPenaltyPerDay: number;
    coreWarrantyYears: number;
    hardwareWarranty: string;
    factoryAreaSqFt: string;
  };
  paymentMilestones: {
    phase: string;
    percentage: number;
    description: string;
  }[];
  cities: CityInfo[];
  designCategories: {
    slug: string;
    name: string;
    description: string;
    featuredImage: string;
    roomType: string;
  }[];
}

export const SITE_CONFIG: SiteConfig = {
  name: "Crystal Designs",
  tagline: "Homes, crafted clear.",
  description: "India's premier interior design and contracting company. Transparent pricing, 45-day move-in guarantee, factory-engineered modular joinery, and 10-year warranty.",
  phone: "+91 98201 44820",
  whatsapp: "+91 98201 44820",
  email: "hello@crystaldesigns.in",
  supportHours: "Mon - Sun, 9:30 AM - 8:00 PM IST",
  headOffice: {
    address: "Crystal House, 4th Floor, Senapati Bapat Marg, Lower Parel",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400013"
  },
  metrics: {
    happyHomesCount: "8,450+",
    citiesCount: 19,
    designersCount: "450+",
    catalogueSize: "50,000+",
    qualityChecksCount: 146,
    moveInGuaranteeDays: 45,
    delayPenaltyPerDay: 2500,
    coreWarrantyYears: 10,
    hardwareWarranty: "Lifetime OEM (Hettich / Hafele)",
    factoryAreaSqFt: "18,000 sq.ft",
  },
  paymentMilestones: [
    { phase: "1. Consultation & Design Booking", percentage: 10, description: "Initial site laser survey, 3D floor plan, and preliminary BOQ." },
    { phase: "2. Design & Material Freeze", percentage: 40, description: "Finish selections frozen, production drawings released to Homag CNC factory." },
    { phase: "3. Factory Dispatch & Delivery", percentage: 45, description: "Flat-pack joinery arrival on-site, civil demolition & MEP prep complete." },
    { phase: "4. Handover & 146-Point Audit", percentage: 5, description: "Final assembly, snag-free signoff, deep cleaning, and warranty registry certificate issued." }
  ],
  cities: [
    {
      slug: "mumbai",
      name: "Mumbai",
      state: "Maharashtra",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Flagship Experience Centre - Lower Parel",
        address: "Ground Floor, Crystal House, Senapati Bapat Marg, Lower Parel West",
        pincode: "400013",
        phone: "+91 98201 44820",
        timings: "10:00 AM - 8:30 PM (All 7 Days)"
      },
      localProjectsCount: 2840,
      introCopy: "Crafting space-efficient, sea-breeze resistant luxury interiors across South Mumbai, Bandra, and the Western Suburbs with moisture-cured BWP joinery.",
      neighborhoods: ["Worli", "Bandra West", "Juhu", "Lower Parel", "Powai", "Andheri West", "Prabhadevi"],
      faqs: [
        { q: "How do you protect modular kitchens from coastal Mumbai humidity?", a: "We exclusively use IS:710 Marine Calibrated BWP plywood sealed with 200°C PUR hot-melt edge banding that prevents peeling and moisture ingress." },
        { q: "Can your 45-day guarantee work in high-rise society lift restrictions?", a: "Yes. Our logistics team coordinates dedicated delivery slots and flat-pack cargo sizing compliant with all MMR society guidelines." }
      ]
    },
    {
      slug: "navi-mumbai",
      name: "Navi Mumbai",
      state: "Maharashtra",
      tier: "tier-1",
      experienceCentre: {
        name: "Crystal Experience Studio - Vashi",
        address: "Sector 17, Palm Beach Galleria, Vashi",
        pincode: "400703",
        phone: "+91 98201 44821",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 920,
      introCopy: "Contemporary family residences and spacious turnkey transformations across Vashi, Seawoods, and Kharghar.",
      neighborhoods: ["Vashi", "Palm Beach Road", "Seawoods", "Kharghar", "Nerul"],
      faqs: [
        { q: "Do you take up turnkey civil renovation in CIDCO buildings?", a: "Yes, our certified civil contracting team handles complete plumbing, electrical, and structural replastering." }
      ]
    },
    {
      slug: "thane",
      name: "Thane",
      state: "Maharashtra",
      tier: "tier-1",
      experienceCentre: {
        name: "Crystal Experience Centre - Ghodbunder Road",
        address: "Viviana Commercial Wing, Pokhran Road No. 2, Thane West",
        pincode: "400606",
        phone: "+91 98201 44822",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 1140,
      introCopy: "Modern minimalist 2BHK and 3BHK interiors optimized for the vibrant township lifestyle along Ghodbunder Road and Pokhran.",
      neighborhoods: ["Pokhran Road", "Ghodbunder Road", "Majiwada", "Hiranandani Estate", "Kolshet"],
      faqs: [
        { q: "Do you have ready 2BHK and 3BHK packages for Hiranandani Estate?", a: "Yes, we have pre-surveyed floor layouts with customized modular packages for major Thane townships." }
      ]
    },
    {
      slug: "pune",
      name: "Pune",
      state: "Maharashtra",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Experience Studio - Koregaon Park",
        address: "Lane 7, South Main Road, Koregaon Park",
        pincode: "411001",
        phone: "+91 98201 44823",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 1420,
      introCopy: "Blend of cultural heritage and contemporary tech-executive aesthetics for flats and independent bungalows across Pune.",
      neighborhoods: ["Koregaon Park", "Kalyani Nagar", "Baner", "Wakad", "Kothrud", "Hinjawadi", "Viman Nagar"],
      faqs: [
        { q: "Can you design acoustic home-office pods for IT professionals in Baner?", a: "Yes, we integrate high-NRC acoustic wood panels, ergonomic concealed wiring, and smart lighting into bedroom and study layouts." }
      ]
    },
    {
      slug: "bengaluru",
      name: "Bengaluru",
      state: "Karnataka",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Design Pavilion - Indiranagar",
        address: "100 Feet Road, HAL 2nd Stage, Indiranagar",
        pincode: "560038",
        phone: "+91 98201 44824",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 2250,
      introCopy: "Warm Scandinavian and Japandi-inspired interiors engineered for tech entrepreneurs and modern families in Bengaluru.",
      neighborhoods: ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield", "Bellandur", "Sarjapur Road", "Jayanagar"],
      faqs: [
        { q: "How do your finishes handle Bengaluru's shifting monsoon weather?", a: "All cabinets feature our HydroShield™ moisture-barrier core tested under 72-hour continuous water immersion." }
      ]
    },
    {
      slug: "hyderabad",
      name: "Hyderabad",
      state: "Telangana",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Experience Pavilion - Jubilee Hills",
        address: "Road No. 36, Jubilee Hills",
        pincode: "500033",
        phone: "+91 98201 44825",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 1890,
      introCopy: "Grand, high-ceiling luxury apartments, gated villas, and sprawling duplexes in Jubilee Hills, Gachibowli, and Financial District.",
      neighborhoods: ["Jubilee Hills", "Banjara Hills", "Gachibowli", "Hitec City", "Madhapur", "Kokapet"],
      faqs: [
        { q: "Can you execute custom double-height false ceilings and Italian chandeliers?", a: "Yes, our structural team specializes in heavy-gauge GI channel ceiling architectures with certified load-bearing anchors." }
      ]
    },
    {
      slug: "delhi",
      name: "Delhi",
      state: "Delhi NCR",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Design Studio - South Extension",
        address: "Part 2, Ring Road, South Extension",
        pincode: "110049",
        phone: "+91 98201 44826",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 1670,
      introCopy: "Bespoke builder floors, kothi renovations, and contemporary penthouses across South Delhi and Central Delhi.",
      neighborhoods: ["Greater Kailash", "Vasant Vihar", "South Extension", "Hauz Khas", "Defence Colony", "Punjabi Bagh"],
      faqs: [
        { q: "Do you renovate older 90s builder floors without vacating neighboring flats?", a: "Yes, we use dust-barrier screens and low-noise core-cutting machinery with zero structural disruption." }
      ]
    },
    {
      slug: "gurugram",
      name: "Gurugram",
      state: "Haryana",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Experience Centre - Golf Course Road",
        address: "Sector 54, Golf Course Road",
        pincode: "122002",
        phone: "+91 98201 44827",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 1540,
      introCopy: "High-end corporate executive apartments, luxury condominiums, and golf-course facing penthouses.",
      neighborhoods: ["Golf Course Road", "DLF Phase 1-5", "Sohna Road", "Sector 57", "Nirvana Country"],
      faqs: [
        { q: "Can you match luxury finishes in DLF Aralias or Camellias?", a: "Our Crystal Atelier line offers imported Italian bookmatched marble, Senosan ultra-gloss acrylics, and motorized Blum servo-drive cabinets." }
      ]
    },
    {
      slug: "noida",
      name: "Noida",
      state: "Uttar Pradesh",
      tier: "tier-1",
      experienceCentre: {
        name: "Crystal Studio - Sector 18",
        address: "Wave Silver Tower, Sector 18, Noida",
        pincode: "201301",
        phone: "+91 98201 44828",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 880,
      introCopy: "Space-optimized, elegant 2BHK and 3BHK turnkey interiors along Noida Expressway and Sector 74-79 corridors.",
      neighborhoods: ["Sector 137", "Sector 150", "Sector 74", "Sector 78", "Noida Expressway"],
      faqs: [
        { q: "What is the typical cost for a 3BHK in Noida Expressway societies?", a: "Packages typically range from ₹6.5 Lakhs for essentials up to ₹14 Lakhs for full architectural veneer and lighting turnkey builds." }
      ]
    },
    {
      slug: "chennai",
      name: "Chennai",
      state: "Tamil Nadu",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Studio - Nungambakkam",
        address: "Khader Nawaz Khan Road, Nungambakkam",
        pincode: "600034",
        phone: "+91 98201 44829",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 1120,
      introCopy: "Traditional Chettinad warm wood elements blended with sleek European modular minimalism, salt-air resistant joinery.",
      neighborhoods: ["Adyar", "Besant Nagar", "Anna Nagar", "OMR", "Nungambakkam", "ECR"],
      faqs: [
        { q: "Do you design traditional teak pooja units?", a: "Yes, our in-house master craftsmen fabricate laser-carved brass jali and seasoned Burmese teak pooja mantapas." }
      ]
    },
    {
      slug: "kolkata",
      name: "Kolkata",
      state: "West Bengal",
      tier: "metro",
      experienceCentre: {
        name: "Crystal Experience Studio - Salt Lake",
        address: "Sector V, Salt Lake City",
        pincode: "700091",
        phone: "+91 98201 44830",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 780,
      introCopy: "Heritage colonial charm revitalized with smart storage, modern lighting, and high-durability calibrated plywood.",
      neighborhoods: ["New Town", "Salt Lake", "Ballygunge", "Alipore", "Rajarhat"],
      faqs: [
        { q: "Can you renovate high-ceiling heritage residences in South Kolkata?", a: "Yes, our civil team preserves heritage cornices while concealing contemporary wiring and multi-zone AC systems." }
      ]
    },
    {
      slug: "ahmedabad",
      name: "Ahmedabad",
      state: "Gujarat",
      tier: "tier-1",
      experienceCentre: {
        name: "Crystal Pavilion - SG Highway",
        address: "Titanium Square, SG Highway, Bodakdev",
        pincode: "380054",
        phone: "+91 98201 44831",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 960,
      introCopy: "Spacious row-houses, expansive penthouses, and Vastu-harmonized modular homes in Bodakdev, Bopal, and Satellite.",
      neighborhoods: ["Bodakdev", "Satellite", "SG Highway", "Bopal", "Prahlad Nagar", "Sindhu Bhavan"],
      faqs: [
        { q: "Do you follow 100% Vastu compliance for kitchen and pooja locations?", a: "Yes, our senior designers are certified in Vastu Shastra principles for northeast pooja placement and southeast kitchen agni zones." }
      ]
    },
    {
      slug: "jaipur",
      name: "Jaipur",
      state: "Rajasthan",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - C-Scheme",
        address: "MI Road, C-Scheme",
        pincode: "302001",
        phone: "+91 98201 44832",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 540,
      introCopy: "Royal Haveli elegance combined with contemporary German hardware and warm Rajasthani sandstone accents.",
      neighborhoods: ["C-Scheme", "Malviya Nagar", "Vaishali Nagar", "Mansarovar", "Raja Park"],
      faqs: [
        { q: "Can you incorporate local Jodhpur stone or brass inlay?", a: "Yes, our Crystal Complete and Atelier lines support bespoke artisan inlays and hand-cut stone surfaces." }
      ]
    },
    {
      slug: "lucknow",
      name: "Lucknow",
      state: "Uttar Pradesh",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - Gomti Nagar",
        address: "Vibhuti Khand, Gomti Nagar",
        pincode: "226010",
        phone: "+91 98201 44833",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 460,
      introCopy: "Nawabi warmth, delicate jaali work, and refined modern family living spaces across Gomti Nagar and Hazratganj.",
      neighborhoods: ["Gomti Nagar", "Hazratganj", "Indira Nagar", "Aliganj", "Sushant Golf City"],
      faqs: [
        { q: "Do you handle complete civil tile replacements?", a: "Yes, we provide end-to-end bathroom, kitchen, and living room civil alterations." }
      ]
    },
    {
      slug: "kochi",
      name: "Kochi",
      state: "Kerala",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Experience Studio - Panampilly Nagar",
        address: "Main Avenue, Panampilly Nagar",
        pincode: "682036",
        phone: "+91 98201 44834",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 520,
      introCopy: "Coastal tropical modernism, teak elements, courtyard integration, and 100% boiling-water-proof joinery.",
      neighborhoods: ["Panampilly Nagar", "Marine Drive", "Kakkanad", "Edappally", "Kadavanthra"],
      faqs: [
        { q: "Is your plywood resistant to heavy Kerala monsoon rains?", a: "Our Century Club Prime BWP is tested under 72 hours of continuous boiling water with zero core separation." }
      ]
    },
    {
      slug: "nagpur",
      name: "Nagpur",
      state: "Maharashtra",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - Ramdaspeth",
        address: "Central Bazaar Road, Ramdaspeth",
        pincode: "440010",
        phone: "+91 98201 44835",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 380,
      introCopy: "Spacious independent bungalows and contemporary high-rises with thermal insulation and modern aesthetics.",
      neighborhoods: ["Ramdaspeth", "Dharampeth", "Civil Lines", "Wardha Road", "Manish Nagar"],
      faqs: [{ q: "Do you have bungalow renovation specialists?", a: "Yes, our civil engineering leads specialize in full villa and independent bungalow overhauls." }]
    },
    {
      slug: "indore",
      name: "Indore",
      state: "Madhya Pradesh",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - Vijay Nagar",
        address: "AB Road, Vijay Nagar",
        pincode: "452010",
        phone: "+91 98201 44836",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 490,
      introCopy: "Clean, progressive modular living for Madhya Pradesh's commercial hub.",
      neighborhoods: ["Vijay Nagar", "Saket", "Palasia", "Bypass Road", "Mahalaxmi Nagar"],
      faqs: [{ q: "What is your turnaround for modular kitchens?", a: "From design freeze, in-house factory manufacturing takes just 15 days, with 3-day on-site assembly." }]
    },
    {
      slug: "surat",
      name: "Surat",
      state: "Gujarat",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - Vesu",
        address: "VIP Road, Vesu",
        pincode: "395007",
        phone: "+91 98201 44837",
        timings: "10:00 AM - 8:30 PM"
      },
      localProjectsCount: 610,
      introCopy: "Opulent marble surfaces, diamond-cut glass partitions, and expansive living rooms in Vesu and Piplod.",
      neighborhoods: ["Vesu", "Piplod", "Adajan", "Ghod Dod Road", "City Light"],
      faqs: [{ q: "Can we view full kitchen mockups in Surat?", a: "Yes, our Vesu experience centre has 4 fully functional modular kitchen layouts on display." }]
    },
    {
      slug: "chandigarh",
      name: "Chandigarh",
      state: "Punjab & Haryana",
      tier: "tier-2",
      experienceCentre: {
        name: "Crystal Studio - Sector 17",
        address: "Sector 17-C, Commercial Plaza",
        pincode: "160017",
        phone: "+91 98201 44838",
        timings: "10:00 AM - 8:00 PM"
      },
      localProjectsCount: 520,
      introCopy: "Le Corbusier modernist architectural sensibilities matched with plush contemporary turnkey luxury.",
      neighborhoods: ["Sector 8", "Sector 9", "Sector 11", "Panchkula", "Mohali Sector 70"],
      faqs: [{ q: "Do you serve Panchkula and Mohali?", a: "Yes, our Chandigarh operations cover the complete Tricity metropolitan area." }]
    }
  ],
  designCategories: [
    { slug: "modular-kitchen", name: "Modular Kitchen", description: "Ergonomic L-shaped, U-shaped, and Island kitchens engineered for Indian cooking.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "kitchen" },
    { slug: "wardrobe", name: "Wardrobe", description: "Walk-in, floor-to-ceiling sliding, and hinged wardrobes with interior organizers.", featuredImage: "/images/cabinet_anatomy.jpg", roomType: "bedroom" },
    { slug: "master-bedroom", name: "Master Bedroom", description: "Serene retreats with acoustic fluted paneling, warm coves, and upholstered bed backs.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "bedroom" },
    { slug: "living-room", name: "Living Room", description: "Grand entertaining spaces with Italian marble, acoustic paneling, and linear lighting.", featuredImage: "/images/project_villa.jpg", roomType: "living" },
    { slug: "bathroom", name: "Bathroom", description: "Spa-grade sanctuary bathrooms with concealed thermostatic mixers and niche LEDs.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "bathroom" },
    { slug: "pooja-room", name: "Pooja Room", description: "Sacred sanctums with CNC brass jali, backlit onyx, and teak wood carvings.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "pooja" },
    { slug: "tv-unit", name: "TV Unit & Media Wall", description: "Floating consoles with fluted louvers, integrated cable management, and marble accents.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "living" },
    { slug: "false-ceiling", name: "False Ceiling & Lighting", description: "Saint-Gobain Gyproc architectural coves, magnetic tracks, and shadow-line perimeters.", featuredImage: "/images/project_office.jpg", roomType: "ceiling" },
    { slug: "kids-room", name: "Kids Room", description: "Playful, study-optimized spaces with non-toxic finishes, loft beds, and ample toy storage.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "bedroom" },
    { slug: "balcony", name: "Balcony & Sit-out", description: "Urban terrace retreats with vertical gardens, weather-proof WPC decking, and ambient lights.", featuredImage: "/images/project_villa.jpg", roomType: "outdoor" },
    { slug: "dining-room", name: "Dining Room", description: "Intimate family gathering tables with statement pendant lights and bar consoles.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "dining" },
    { slug: "foyer", name: "Foyer & Entrance", description: "First impression entryways with shoe concealed credenzas, full-height mirrors, and key niches.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "foyer" },
    { slug: "home-office", name: "Home Office & Study", description: "Ergonomic work-from-home suites with acoustic timber baffles, storage, and video-call backdrops.", featuredImage: "/images/project_office.jpg", roomType: "office" },
    { slug: "guest-bedroom", name: "Guest Bedroom", description: "Warm, welcoming rooms with multi-functional study desks and luggage wardrobes.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "bedroom" },
    { slug: "windows", name: "Windows & Glass Partitions", description: "Slimline acoustic aluminum sliding systems and fluted glass room dividers.", featuredImage: "/images/project_villa.jpg", roomType: "partitions" },
    { slug: "flooring", name: "Flooring & Marble", description: "Imported Italian Calacatta marble, large-format vitrified tiles, and herringbone wood floors.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "flooring" },
    { slug: "wall-decor", name: "Wall Decor & Molding", description: "Neoclassical wainscoting, decorative louvers, and bespoke metallic leaf accents.", featuredImage: "/images/project_villa.jpg", roomType: "walls" },
    { slug: "wall-paint", name: "Wall Paint & Textures", description: "Asian Paints Royale Aspire, Limewash, Roman clay, and stucco Italian textures.", featuredImage: "/images/hero_sanctuary.jpg", roomType: "walls" },
    { slug: "wallpaper", name: "Wallpaper & Murals", description: "Imported textured vinyls, silk hand-painted florals, and geometric architectural patterns.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "walls" },
    { slug: "tiles", name: "Tiles & Backsplashes", description: "Handcrafted Moroccan zellige, Spanish subway ceramics, and quartz slabs.", featuredImage: "/images/cabinet_anatomy.jpg", roomType: "tiles" },
    { slug: "study-room", name: "Study Room & Library", description: "Floor-to-ceiling book shelving with integrated library ladders and task lighting.", featuredImage: "/images/project_office.jpg", roomType: "office" },
    { slug: "kitchen-sinks", name: "Kitchen Sinks & Faucets", description: "Composite quartz sinks with pull-out dual-spray sprayers and water purifiers.", featuredImage: "/images/cabinet_anatomy.jpg", roomType: "kitchen" },
    { slug: "space-saving", name: "Space-Saving Furniture", description: "Hydraulic Murphy wall beds, expandable dining tables, and hidden storage ottomans.", featuredImage: "/images/cabinet_anatomy.jpg", roomType: "modular" },
    { slug: "doors", name: "Doors & Hardware", description: "7-foot and 8-foot flush doors with concealed pivot hinges and magnetic silent latches.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "doors" },
    { slug: "staircase", name: "Staircase Architecture", description: "Cantilevered floating timber treads with glass balustrades and concealed step lighting.", featuredImage: "/images/project_villa.jpg", roomType: "staircase" },
    { slug: "crockery-units", name: "Crockery Units", description: "Backlit glass display showcases with warm LED strip channels and push-to-open shutters.", featuredImage: "/images/after_luxury_penthouse.jpg", roomType: "dining" },
    { slug: "home-bar", name: "Home Bar & Lounge", description: "Monolithic quartz counter bars with wine chillers, bronze glass stems, and mood illumination.", featuredImage: "/images/project_office.jpg", roomType: "bar" }
  ]
};
