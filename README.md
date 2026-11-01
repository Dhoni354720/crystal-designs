# Crystal Designs — "Homes, crafted clear."
### Production-Grade Web Application for Indian Turnkey Interiors & Modular Contracting

Crystal Designs is a full-stack, art-directed web application built for modern Indian homeowners, architects, and corporate clients. It pairs visual luxury with institutional contracting certainty: **45-day move-in guarantee**, **zero-surprise itemized BOQ**, **10-year structural warranty**, and **German Homag factory automated prefabrication**.

---

## Brand Architecture & Color Palette
- **Default Theme:** Warm Ivory Light Theme
  - **Warm Ivory Base:** `#FAF7F2`
  - **Deep Navy Text & Headings:** `#0B1F3A`
  - **Signature Crystal Teal:** `#2BB6B0`
  - **Soft Luxury Gold:** `#C9A66B`
  - **Elevated Surface Cards:** `#FFFFFF`
  - **Charcoal Body Copy:** `#2D3748`
- **Typography:** Refined Serif (`Cormorant Garamond` / `Playfair Display`) for editorial headings, clean geometric sans (`Plus Jakarta Sans` / `Inter`) for body, and `Space Mono` for technical specifications.
- **Screen Coverage:** Fluid 100% full-width container (`max-width: 1720px` expanding to `1840px` on 2K/4K displays).

---

## 14 Feature Hubs & Architecture

| Hub / Feature | Route | Key Capabilities |
| :--- | :--- | :--- |
| **1. Home Union** | `/` (`home`) | 3-slide Hero Carousel with live stats, One-Stop Shop (5 cards), Tech Badges, 7-stat Why Choose Us strip, 3 Quick Estimator widgets, Inspiration grid, Before/After split slider, BOQ explorer with CSV export, Material Anatomy inspector, Live Site Portal, 45-Day penalty simulator, Factory workshop, Portfolio, 10-Year Warranty registry, and FAQ schema. |
| **2. Offerings Suite** | `/offerings/*` | 5 collections: Crystal Core (Modular), Crystal Complete (Turnkey), Crystal Atelier (Luxury), Crystal Essentials (Value), Renovation & Civil. 6-stage precision craft process, 4-step client journey with payment milestones, leadership team, and guarantee pledges. |
| **3. Kitchen Hub** | `/kitchen` | "Know Your Kitchen" component catalogue: base drawers, lift-up wall units, tall pantries, LeMans & Magic Corner units. 5 master finishes with live swatches (acrylic, laminate, PU, veneer, glass) and wishlist. |
| **4. Wardrobe Hub** | `/wardrobe` | "Know Your Wardrobe": swing doors vs sliding doors vs walk-in closets. Internal accessories: velvet jewelry drawers, sensor LED rods, telescopic trouser pullouts, and anti-warping steel tensioners. |
| **5. Price Calculators** | `/tools/*` | Real mathematical formulas in `/config/pricing.ts`. Multi-step Full Home wizard with itemized breakdown and printable PDF; Kitchen layout calculator; 5-question Wardrobe pricing tool. |
| **6. Design Ideas** | `/design-ideas` | 27 distinct categories with masonry gallery, style & budget filters, lightbox modal with palette dots, and verified "Homes by Crystal" customer walkthroughs. |
| **7. Projects & Case Studies** | `/projects` | Filterable directory across cities and styles. Detailed case study modal with carpet area, budget bracket, duration, and verified client review. |
| **8. City Pages** | `/interiors/:city` | Dynamic pages for 19 Indian cities (Mumbai, Bengaluru, Delhi, Hyderabad, Pune, etc.) with localized copy, Experience Centre address, timings, local FAQs, and city directory search. |
| **9. Project Tracker Demo** | `/my-project` | Livspace-style login-free demo dashboard: 4-stage milestone tracker, payment schedule (10/40/45/5), assigned team direct WhatsApp/call simulation, and live daily photo logs. |
| **10. Crystal Magazine** | `/magazine` | 12 original seeded long-form articles (500+ words each) covering Vastu Shastra, Diwali festive styling, BWP vs HDHMR, false ceiling lighting, and budgeting without cost creep. |
| **11. Crystal TV Video Hub** | `/tv` | Video tour gallery by BHK size (2BHK, 3BHK, 4BHK/Villa), room type, and factory craft with embedded modal stream player. |
| **12. Furnishings Shop** | `/shop` | 24 seeded luxury products across furniture, lighting, rugs, and brass decor. Interactive Cart Drawer, free white-glove shipping in 19 cities, and mock sandbox checkout. |
| **13. Staff Admin Portal** | `/admin` | Password-protected (`crystal2026`) dashboard with live lead management, status updates, CSV lead export, project overview, and config inspection. |
| **14. Company & Growth** | `/about`, `/careers`, etc. | About Us story, Careers with resume file upload, Reviews (4.9★), Refer a Friend (₹15,000 cash code generator), Franchise expression of interest, and tiered refund policies. |

---

## Getting Started

### Prerequisites
- Node.js (v20+)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd crystal-designs

# Install dependencies
npm install

# Run the local development server
npm run dev

# Run production build and type-checking
npm run build
```

The app will run locally at `http://localhost:5173` (or `http://localhost:5174`).

---

## Configuration & Business Numbers

All business variables, warranty periods, prices, contact numbers, and city directories are strictly centralized in two configuration files:

### 1. Site Configuration (`/src/config/site.ts`)
To update company numbers, phone numbers, or add a new city:
```typescript
export const SITE_CONFIG = {
  name: "Crystal Designs",
  tagline: "Homes, crafted clear.",
  phone: "+91 98201 44820",
  email: "hello@crystaldesigns.in",
  whatsapp: "+91 98201 44820",
  metrics: {
    happyHomesCount: "8,450+",
    citiesCount: 19,
    designersCount: "450+",
    qualityChecksCount: 146,
    moveInGuaranteeDays: 45,
    delayPenaltyPerDay: 2500,     // ₹2,500/day delay compensation
    coreWarrantyYears: 10,
    ...
  },
  cities: [ ... ] // 19 Indian cities
}
```

### 2. Pricing Configuration (`/src/config/pricing.ts`)
To update BHK baseline rates, per-running-foot cabinet prices, or quartz/granite countertop rates:
```typescript
export const BHK_PRICING = [
  { bhk: '1bhk', label: '1 BHK', essentialsStartingPriceLakhs: 3.49, premiumStartingPriceLakhs: 4.99, luxuryStartingPriceLakhs: 7.49 },
  { bhk: '2bhk', label: '2 BHK', essentialsStartingPriceLakhs: 5.99, premiumStartingPriceLakhs: 8.49, luxuryStartingPriceLakhs: 12.99 },
  ...
];

export const KITCHEN_LAYOUT_PRICING = {
  straight: { name: 'Straight Kitchen', baseRunningFootRate: 3200, multiplier: 1.0 },
  l_shape: { name: 'L-Shaped Kitchen', baseRunningFootRate: 3400, multiplier: 1.05 },
  ...
};
```

### How to Add a New City (Scalable to 100+ Cities)
Simply append a new city object to `SITE_CONFIG.cities` in `/src/config/site.ts`:
```typescript
{
  slug: "mysuru",
  name: "Mysuru",
  state: "Karnataka",
  tier: "tier-2",
  experienceCentre: {
    name: "Crystal Experience Studio - Gokulam",
    address: "3rd Stage, Temple Road, Gokulam",
    pincode: "570002",
    phone: "+91 98201 44839",
    timings: "10:00 AM - 8:00 PM"
  },
  localProjectsCount: 280,
  introCopy: "Heritage royal timber aesthetics paired with modern German modular convenience.",
  neighborhoods: ["Gokulam", "Jayalakshmipuram", "Kuvempunagar", "Vijayanagar"],
  faqs: [
    { q: "Do you have ready packages for Mysore villas?", a: "Yes, our team handles bespoke teakwood and modular kitchens." }
  ]
}
```
The application will automatically generate the city landing page, navigation dropdown entry, and search directory card!

---

## Image Asset Manifest
All visual assets are organized in `/public/images/` and documented in `/public/images/MANIFEST.md` with aspect ratios and generation prompts. The project includes real high-resolution interior photography and fallback gradients so no broken images ever render.

---

## Feature Completion Checklist

- [x] **Light Theme Default:** Warm Ivory (`#FAF7F2`) background, crisp white cards, Deep Navy (`#0B1F3A`) headings, Crystal Teal (`#2BB6B0`) accents, Soft Gold (`#C9A66B`) highlights, and optional Dark Mode toggle.
- [x] **Full-Width Screen Coverage:** Fluid container expanding to `1720px - 1840px` width.
- [x] **Mega-Menu Sticky Header:** Offerings, Cities (19), Design Ideas (27), Tools, Magazine, Shop, Theme toggle, and primary CTAs.
- [x] **Hero Carousel:** 3 animated slides with live metrics, CAD rulers, and consultation triggers.
- [x] **One-Stop Shop:** 5 offering cards (Crystal Core, Complete, Atelier, Essentials, Renovation).
- [x] **Proprietary Tech Badges:** StrongJoinery™, MicroAir™, HydroShield™ with interactive modal specs.
- [x] **Why Choose Us Strip:** 7 centralized metrics wired to `site.ts` + 3 Estimator quick widgets.
- [x] **Offerings Hub:** Detailed craft process (6 stages), 4-step journey with payment milestones (10/40/45/5), leadership profiles, and 45-day guarantee block.
- [x] **Kitchen Hub:** "Know Your Kitchen" component catalogue (base, wall, tall, corner), 5 master finishes with swatches, and handles.
- [x] **Wardrobe Hub:** "Know Your Wardrobe" swing vs sliding vs walk-in comparison, smart organizers, and detail modal.
- [x] **Price Calculators:** Mathematical algorithms for Full Home (itemized breakdown, printable PDF estimate), Kitchen, and Wardrobe.
- [x] **Design Ideas:** 27 categories filter, masonry gallery, style/budget filters, lightbox modal, and "Homes by Crystal" walkthroughs.
- [x] **Delivered Projects:** Filterable directory with case study details and before/after slider.
- [x] **19 City Pages:** Localized intro copy, nearby Experience Centre details, FAQs, and search.
- [x] **Livspace-Style Project Tracker:** Login-free `/my-project` dashboard with 4-stage timeline, payment milestones, and live photo logs.
- [x] **Crystal Magazine:** 12 original seeded articles (500+ words each) with category filter and reading modal.
- [x] **Crystal TV:** Video hub gallery with embedded modal player.
- [x] **Furnishings Shop:** 24 luxury products, category filters, cart drawer, and mock sandbox checkout.
- [x] **Admin Portal:** Password-protected (`crystal2026`) with lead management, status updates, and CSV export.
- [x] **Floating Elements:** Mobile consultation pill, WhatsApp direct link, wishlist drawer, and cookie consent banner.
- [x] **SEO & Structured Data:** JSON-LD for LocalBusiness, FAQPage, and Organization; Open Graph metadata.
