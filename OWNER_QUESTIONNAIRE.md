# Crystal Designs — Owner Confirmation Questionnaire

Please review these questions with the business owner. Every item below maps directly to `src/config/site.ts`, `src/config/pricing.ts`, and `src/data/catalog.ts` so all rates, guarantees, and legal details on the live site are 100% factual.

---

## A. Business Identity & Studio Contact
1. **Registered Legal Entity Name:** Is it *Crystal Designs*, or a registered Pvt. Ltd. / LLP / Proprietorship name?
2. **Real Studio / Office Address:** Please confirm the exact street address, floor, city, pincode, and Google Maps link (currently `src/config/site.ts` uses Lower Parel, Mumbai as placeholder).
3. **Actual Service Cities:** Which cities/regions do you actively take projects in right now? *(Currently listed: Mumbai, Navi Mumbai, Thane, Pune, Bengaluru, Hyderabad, Delhi NCR, Ahmedabad.)*
4. **Official Contact Channels:**
   - Primary Phone Number for client calls?
   - WhatsApp Business Number (for direct quote & brief handoffs)?
   - Official Enquiry Email?
   - Working Days & Studio Hours?

---

## B. Pricing, Rates & Estimator Numbers (`src/config/pricing.ts`)
Please confirm or adjust the indicative ex-GST rates used in the Cost Estimator:

5. **Full Home Modular Joinery Rates (per sq.ft of woodwork):**
   - *Crystal Essentials* (Standard Laminate): currently **₹1,450 / sq.ft** — confirm?
   - *Crystal Complete* (Marine BWP + Acrylic/PU): currently **₹2,250 / sq.ft** — confirm?
   - *Crystal Atelier* (Veneer / Bespoke): currently **₹3,450 / sq.ft** — confirm?
   - *Note:* Currently the estimator approximates modular woodwork footprint as `45%` of total carpet area. Does that match your typical project quotes?
6. **Modular Kitchen Rates (per running foot):**
   - Shutter finishes: Laminate (**₹2,800/r.ft**), Acrylic (**₹3,500/r.ft**), PU (**₹4,200/r.ft**), Glass (**₹4,800/r.ft**) — confirm?
   - Layout multipliers: Straight (`1.0×`), L-Shape (`1.05×`), Parallel (`1.10×`), U-Shape (`1.15×`), Island (`1.28×`) — confirm?
   - Countertops (per sq.ft): Granite (**₹380**), Quartz (**₹750**), Nano White (**₹950**), Porcelain Slab (**₹1,450**) — confirm?
   - Tall Pantry add-on (**₹34,000**) & Hob/Chimney package (**₹38,000**) — confirm?
7. **Wardrobe Rates (per running foot base):**
   - Hinged/Swing (**₹3,100/r.ft**), Top-Hung Sliding (**₹3,800/r.ft**), Walk-In (**₹4,800/r.ft**) — confirm?
   - Finish multipliers: Laminate (`1.0×`), Acrylic (`1.22×`), Veneer (`1.40×`), Glass (`1.48×`) — confirm?
   - Interior organizers add-on (**₹14,500**) — confirm?
8. **Civil & MEP Turnkey Add-ons:**
   - False Ceiling & Recessed Lighting: **₹135 / sq.ft**?
   - Luxury Emulsion Painting (3 coats): **₹55 / sq.ft**?
   - FRLS Electrical Rewiring: **₹95 / sq.ft**?
   - Bathroom Civil & Waterproofing: **₹95,000 / bathroom**?
   - Smart Lighting & Automation: **₹45,000 flat**?
9. **GST & Minimum Project Value:**
   - Should we note **+18% GST** or **applicable GST**?
   - Do you have a minimum project budget (e.g., ₹3 Lakhs or ₹5 Lakhs)?

---

## C. Guarantees, Timelines & Materials (`src/config/site.ts`)
10. **Committed Handover Timeline:** Currently stated as **45–60 Days** after design & material freeze. What timeline should we commit to for Modular-only vs. Full Turnkey Civil projects?
11. **Payment Milestones:** Confirm your exact payment split (currently `10% Booking → 40% Design Freeze → 45% Factory Dispatch → 5% Handover`).
12. **Warranty Terms:**
    - What exact warranty duration do you offer in writing (`5 Years` vs `10 Years`) and on what materials?
    - Do you maintain a **Warranty Serial Number Registry** (`CD-2025-XXXX`), or should the `/warranty` page focus strictly on **Warranty Terms + Service Request Form**?
13. **Approved Brands List:** Confirm the exact brands you actually procure (e.g., CenturyPly, Greenply, Merino, Rehau, Hettich, Hafele, Blum, Saint-Gobain, Asian Paints, Polycab, Schneider, Astral).

---

## D. Portfolio, Leads & Hosting
14. **Real Completed Projects:** For the 4–6 projects you want featured on `/projects`, please share:
    - Project Name / Locality / City
    - Property Type & Carpet Area
    - Actual Duration & Approximate Budget Bracket
    - Short scope summary & key highlights
15. **Lead Destination & Domain:**
    - Where should website enquiries go? (Email address, Formspree/Web3Forms webhook, Google Sheet, or CRM?)
    - What hosting platform and domain name (e.g., `crystaldesigns.in`) will you deploy on?
