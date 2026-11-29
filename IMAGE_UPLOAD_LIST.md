# Crystal Designs — Image Upload Checklist

All existing images in `public/images/` are currently acting as visual placeholders/seed assets. Replace them with **real, high-resolution, non-watermarked photographs** of Crystal Designs' actual completed work (`.jpg` or `.webp`, ideally under 500 KB each for fast loading).

---

## 1. Brand & Hero

| File Path to Replace | Aspect Ratio | Recommended Size | Purpose |
| :--- | :---: | :---: | :--- |
| `public/images/crystal_logo.png` | `1:1` | `512 × 512 px` (transparent PNG) | Navbar, Footer & Favicon brand mark (confirm current logo is final) |
| `public/images/hero/hero_ivory_sanctuary.jpg` | `16:9` or `4:3` | `1920 × 1200 px` | Primary Home Hero architectural living space in natural daylight |

---

## 2. Core Service Offerings (4 Images)

| File Path to Replace | Aspect Ratio | Recommended Size | Purpose |
| :--- | :---: | :---: | :--- |
| `public/images/offerings/offering_modular.jpg` | `16:9` | `1600 × 900 px` | Modular Kitchens & Wardrobes card |
| `public/images/offerings/offering_full_home.jpg` | `16:9` | `1600 × 900 px` | Full Home Interiors card |
| `public/images/offerings/offering_renovation.jpg` | `16:9` | `1600 × 900 px` | Turnkey Civil Renovation card |
| `public/images/offerings/offering_luxury.jpg` | `16:9` | `1600 × 900 px` | Bespoke Luxury Residences (*Crystal Atelier*) card |

---

## 3. Before & After Transformation Pair (2 Images)

> Tip: Shoot both photos from the **exact same camera tripod angle** for the cleanest slider comparison.

| File Path to Replace | Aspect Ratio | Recommended Size | Purpose |
| :--- | :---: | :---: | :--- |
| `public/images/before_raw_concrete.jpg` | `16:9` | `1600 × 900 px` | Bare shell / pre-renovation site photo |
| `public/images/after_luxury_penthouse.jpg` | `16:9` | `1600 × 900 px` | Completed handover photo of the same space |

---

## 4. Portfolio Case Studies (4+ Projects, 3 Photos Each)

Currently configured in `src/data/catalog.ts`:

1. **Project 1 — Full Turnkey Residence**
   - Cover: `public/images/after_luxury_penthouse.jpg` (`16:10`, `1600 × 1000 px`)
   - Gallery: `public/images/kitchen/kitchen_island.jpg`, `public/images/wardrobe/wardrobe_walkin.jpg`
2. **Project 2 — Independent Villa / Residence**
   - Cover: `public/images/hero_sanctuary.jpg` (`16:10`, `1600 × 1000 px`)
   - Gallery: `public/images/project_villa.jpg`, `public/images/kitchen/kitchen_l_shape.jpg`
3. **Project 3 — Kitchen & Wardrobe Suite**
   - Cover: `public/images/kitchen/kitchen_parallel.jpg` (`16:10`, `1600 × 1000 px`)
   - Gallery: `public/images/wardrobe/wardrobe_sliding.jpg`, `public/images/cabinet_anatomy.jpg`
4. **Project 4 — Commercial / Executive Workspace (or 4th Residence)**
   - Cover: `public/images/project_office.jpg` (`16:10`, `1600 × 1000 px`)
   - Gallery: `public/images/factory_craftsmanship.jpg`, `public/images/after_luxury_penthouse.jpg`

*(If you have 5–6 real projects, upload 3–4 photos per project and we will add them directly to `src/data/catalog.ts`.)*

---

## 5. Craftsmanship, Materials & Studio (3 Images)

| File Path to Replace | Aspect Ratio | Recommended Size | Purpose |
| :--- | :---: | :---: | :--- |
| `public/images/cabinet_anatomy.jpg` | `4:3` or `16:9` | `1400 × 1000 px` | Services page — inside joinery / hinge / edge-banding close-up |
| `public/images/factory_craftsmanship.jpg` | `16:9` | `1600 × 900 px` | Services page — workshop / CNC / quality inspection photo |
| `public/images/project_office.jpg` | `16:9` | `1600 × 900 px` | Contact page — real Crystal Designs Studio / office interior |

---

## Optional Trust Photo
- **Founder / Principal Architect Portrait** (`4:5`, `800 × 1000 px`) if you would like to showcase the leadership team on the Services or Contact page.
