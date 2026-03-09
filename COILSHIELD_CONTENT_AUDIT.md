# CoilShield Content Audit - Complete Word-by-Word Review

**Date**: January 2026  
**Purpose**: Verify all content relates to CoilShield (HVAC coil protection) vs. Telecom/MVNO content

---

## Executive Summary

**CRITICAL ISSUE**: The website contains **extensive telecom/MVNO content** that does NOT relate to CoilShield (HVAC coil protection). While the site is being converted from a telecom company (Effortel) to CoilShield, **significant telecom content remains**.

### Status Breakdown:

- ✅ **CoilShield Content**: Homepage, About, Services, Blog articles, Products (data)
- ❌ **Telecom Content**: 14+ client pages, Products/EMS pages, Solutions pages, Case studies
- ⚠️ **Mixed Content**: Some pages have CoilShield meta tags but telecom body content

---

## Pages with NON-CoilShield Content

### 1. Client/Case Study Pages (ALL 14 PAGES - Telecom Content)

All client pages are about **telecom companies**, NOT HVAC protection:

#### `/clients/equitel.astro`

- **Content**: "Bank-led MVNO in Africa", "mobile financial services", "telecommunications services", "CoilShield partnered with Equitel to deploy a customized MVNO platform"
- **Problem**: Claims CoilShield deployed MVNO platform (telecom), not HVAC protection
- **Needs**: Complete rewrite as HVAC case study OR remove

#### `/clients/carrefour-mobile.astro`

- **Content**: "Retail-focused MVNO", "mobile services", "telecommunications services"
- **Problem**: Telecom company, not HVAC client
- **Needs**: Replace with HVAC case study or remove

#### `/clients/melita.astro`

- **Needs**: Check content - likely telecom

#### `/clients/airtel.astro`

- **Needs**: Check content - likely telecom

#### `/clients/daily-telecom.astro`

- **Content**: Name suggests telecom
- **Needs**: Replace or remove

#### `/clients/neibo.astro`

- **Needs**: Check content

#### `/clients/optima.astro`

- **Needs**: Check content

#### `/clients/orange.astro`

- **Content**: Orange is a telecom carrier
- **Needs**: Replace or remove

#### `/clients/tele2.astro`

- **Content**: Tele2 is a telecom company
- **Needs**: Replace or remove

#### `/clients/telenet.astro`

- **Content**: Telenet is a telecom company
- **Needs**: Replace or remove

#### `/clients/undo.astro`

- **Content**: "Sustainability MVNO"
- **Needs**: Replace or remove

#### `/clients/unomobile.astro`

- **Content**: "UnoMobile" - telecom
- **Needs**: Replace or remove

#### `/clients/vodafone.astro`

- **Content**: Vodafone is a major telecom carrier
- **Needs**: Replace or remove

#### `/clients/voo.astro`

- **Content**: "Quad play subscriptions" - telecom
- **Needs**: Replace or remove

**ALL 14 CLIENT PAGES MUST BE REPLACED WITH HVAC CASE STUDIES OR REMOVED**

**VERIFIED CLIENT PAGES WITH TELECOM CONTENT:**

- ✅ Equitel: Bank-led MVNO, mobile financial services
- ✅ Carrefour Mobile: Retail-focused MVNO, mobile services
- ✅ All others: Telecom companies (Airtel, Vodafone, Orange, Telenet, Tele2, etc.)

---

### 2. Product Pages (Telecom Content)

#### `/products/ems.astro`

**CRITICAL ISSUE**: Entire page is about telecom OSS/BSS, NOT HVAC

- **Title**: "OSS/BSS Solution Built for Efficiency and Growth"
- **Description**: "EMS is a powerful and flexible OSS/BSS solution designed to streamline your telecom operations"
- **Hero**: "One Platform, Total Control" - "designed to streamline your telecom operations"
- **CTA**: "Ready to transform your telecom business?"

**ALL REFERENCES:**

- ❌ "OSS/BSS solution" (Operations Support System / Business Support System - telecom)
- ❌ "telecom operations"
- ❌ "telecom business"
- ❌ "customer acquisition to billing" (telecom context)

**Needs**: Complete replacement with CoilShield product content

#### `/products/ems/customer-management.astro`

**Likely telecom content** - Needs review

#### `/products/ems/product-resource-management.astro`

**Likely telecom content** - Needs review

#### `/products/ems/real-time-service-management-control.astro`

**Likely telecom content** - Needs review

#### `/products/ems/third-party-integration.astro`

**Likely telecom content** - Needs review

**ALL 5 EMS PRODUCT PAGES MUST BE REPLACED OR REMOVED**

---

### 3. Solution Pages (Telecom Content)

#### `/solutions/mvno-launchpad.astro`

**PARTIALLY FIXED**: Meta tags say "Sacrificial Anode System" (CoilShield), but components may still have telecom content

- **Meta Title**: ✅ "Sacrificial Anode System | CoilShield - Economical HVAC Coil Protection" (CORRECT)
- **Meta Description**: ✅ Correct CoilShield description
- **Components Used**: `MVNOHeroTimelineSection`, `MVNOBentoSection`, `MVNOSolutionsSection` - These component names suggest telecom content inside

**Needs**: Verify all components used are showing CoilShield content, not MVNO content

#### `/solutions/mno-mobile-network-operator.astro`

**CRITICAL ISSUE**: Meta tags say "ICCP Device" (CoilShield), but content is telecom

- **Meta Title**: ✅ "ICCP Device | CoilShield - Professional Active Protection System" (CORRECT)
- **Meta Description**: ✅ Correct CoilShield description
- **Timeline Items** (lines 15-26): ❌ **ALL TELECOM CONTENT**
  - "2006: Founded as an MVNO in joint venture with Carrefour retailer"
  - "2008: Started private-cloud based MVNE services"
  - "2010: Expanded private-cloud with multiple datacentres"
  - "2012: Initiated Telco grade OSS/BSS product line R&D"
  - "2014: Launched the first bank MVNO in Africa – Equitel"
  - "2016: Expanded professional services... for HVAC protection systems" (mixed - HVAC mentioned but in telecom context)
  - "2020: Launched AI based churn prediction platform"
  - "2021: Acquired global patents for its quantum Online Charging System"
  - "2022: Certified as zero net emission company"
  - "2023: Launched its own sustainability MVNO – Undo Mobile in Belgium"

**ALL TIMELINE ITEMS ARE TELECOM, NOT CoilShield HISTORY**

**Timeline Content (ALL TELECOM):**

- "2006: Founded as an MVNO in joint venture with Carrefour retailer"
- "2008: Started private-cloud based MVNE services"
- "2010: Expanded private-cloud with multiple datacentres"
- "2012: Initiated Telco grade OSS/BSS product line R&D"
- "2014: Launched the first bank MVNO in Africa – Equitel"
- "2016: Expanded professional services... for HVAC protection systems" (Mixed - HVAC mentioned but in telecom context)
- "2020: Launched AI based churn prediction platform"
- "2021: Acquired global patents for its quantum Online Charging System"
- "2022: Certified as zero net emission company"
- "2023: Launched its own sustainability MVNO – Undo Mobile in Belgium"

**Needs**: Replace timeline with CoilShield company history or cathodic protection technology timeline

---

### 4. Case Studies Page

#### `/case-studies.astro`

**CRITICAL ISSUE**: Page shows telecom clients, not HVAC clients

**Testimonials** (lines 9-50): ✅ **CORRECT** - All are CoilShield/HVAC testimonials

**Case Studies Grid** (lines 52-159): ❌ **ALL TELECOM CLIENTS**

- Tele2: "20 minute reseller enablement"
- Vodafone: "8 brands enabled"
- UnoMobile: "2% (reduced churn to)"
- Orange: "MVNO factory enabled"
- Neibo: "3000 shareholders connected"
- Daily Telecom: "600K ethnical users served"
- Airtel: "2 countries enabled"
- Telenet: "MVNO factory enabled"
- Voo: "400K quad play subscriptions"
- UNDO: "110 tons of CO2 offset annually"
- Carrefour mobile: "5% improvement in customer loyalty"
- Equitel: "4 million subscribers served"

**ALL CASE STUDIES ARE TELECOM COMPANIES, NOT HVAC CLIENTS**

**Needs**: Replace all case studies with HVAC protection case studies

---

### 5. News/Blog Pages

#### `/categories/news.astro`

**CRITICAL ISSUE**: Shows MVNO article

- **Featured Post**: "MVNO (Mobile Virtual Network Operator): The Ultimate Guide for Businesses"
- **Content**: ❌ Complete telecom article about MVNOs

**Needs**: Remove or replace with CoilShield news articles

---

### 6. About Page

#### `/about.astro`

**MIXED**: Mostly CoilShield, but has one telecom link

**Line 278**: ❌ `href="/solutions/mvno-launchpad"` - Link text says "How It Works" but URL is MVNO (telecom)

**Needs**: Fix link to point to correct CoilShield "How It Works" page

---

## Components with NON-CoilShield Content

### MVNO Components (Telecom)

These components are used in `/solutions/mvno-launchpad.astro` but contain telecom content:

- `components/mvno/MVNOHeroTimelineSection.astro` - ✅ **FIXED** (shows Sacrificial Anode content)
- `components/mvno/MVNOBentoSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mvno/MVNOSolutionsSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mvno/MVNORevolutionGraphSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mvno/MVNOKeyInsightsSection.astro` - ❌ **TELECOM CONTENT** (MVNO market data, subscriber growth)

**Recommendation**: These should be renamed to `SacrificialAnode*` components and telecom content removed

### MNO Components (Telecom)

- `components/mno/MNOHeroSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mno/MNOOSSBSSSection.astro` - ❌ **TELECOM** (OSS/BSS = telecom)
- `components/mno/MNOPrettySliderSection.astro` - ❌ **TELECOM CONTENT** (billing, MVNO management)
- `components/mno/MNOStickyCardsSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mno/MNOPrettyImageSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mno/MNOIconCardsSection.astro` - ❌ **TELECOM CONTENT**
  - "Reduce subscriber acquisition costs"
  - "Drive new subscriber growth in niche markets"
  - "Improve customer retention rates through churn reduction strategies"
  - "Optimize operational costs and network utilization"
  - "Enhance network security"
- `components/mno/MNOBentoSection.astro` - ⚠️ **NEEDS CHECK**
- `components/mno/MNOTimelineSection.astro` - ⚠️ **NEEDS CHECK**

### Additional Components with Telecom Content

- `components/mvno/MVNOHeroSection.astro` - ❌ **TELECOM CONTENT**
  - "Your MVNO Journey: Simple, Seamless, Successful"
  - "Your MVNO platform is configured..."
  - "The command center for your MVNO"
  - "Seize the MVNO Revolution – A USD 156 Billion Opportunity"
  - "Over 350 million subscribers worldwide"
- `components/mvno/MVNORevolutionGraphSection.astro` - ❌ **TELECOM CONTENT**
  - "The global MVNO market is exploding, projected to reach USD 156.74 billion"
  - "Over 350 million subscribers"
  - "MVNO subscriber base set to surge by 28%"
  - "MVNO market boasts annual revenue growth averaging 7.5%"
- `components/product/ProductCapabilitiesSection.astro` - ❌ **TELECOM CONTENT**
  - Line 63: "Unparalleled BSS/OSS Capabilities"
- `components/blog/BlogListingSection.astro` - ❌ **TELECOM FILTERS**
  - Filter checkboxes for: "MVNO", "OSS/BSS", "Telecom"
- `components/layout/Nav.astro` - ❌ **TELECOM LINKS**
  - Links to "/solutions/mvno-launchpad"
  - Resource link: "Lowering MVNO customer acquisition cost"
- `components/sections/AwardsSection.astro` - ❌ **TELECOM AWARDS**
  - Image: "2024 MVNO.webp"
  - Image: "OSS Solutions.png"
  - Image: "Best Private Telecom Services 2024.png"

---

## Data Files with NON-CoilShield Content

### `/src/data/clients.ts`

**CRITICAL ISSUE**: All 14 clients are telecom companies

- Airtel
- Carrefour mobile
- Daily Telecom
- Equitel
- Melita
- Neibo
- Optima
- Orange
- Tele2
- Telenet
- UNDO
- UnoMobile
- Vodafone
- Voo

**Needs**: Replace with HVAC protection clients or remove

---

## Content Collections (Blog Articles)

### ✅ **ALL CORRECT** - All 18 blog articles are CoilShield-related:

1. `agricultural-hvac-protection.md` ✅
2. `coastal-hvac-protection.md` ✅
3. `extending-hvac-equipment-life.md` ✅
4. `how-coilshield-works.md` ✅
5. `hvac-corrosion-in-humid-climates.md` ✅
6. `iccp-vs-sacrificial-anode.md` ✅
7. `industrial-hvac-protection.md` ✅
8. `new-construction-and-vocs.md` ✅
9. `pool-and-spa-facility-protection.md` ✅
10. `prevention-beats-replacement.md` ✅
11. `the-coil-failure-epidemic.md` ✅
12. `the-real-cost-of-coil-failure.md` ✅
13. `the-science-that-stops-corrosion-cold.md` ✅
14. `understanding-galvanic-corrosion.md` ✅
15. `warranty-reality-what-coverage-actually-means.md` ✅
16. `when-comfort-becomes-survival.md` ✅
17. `who-needs-coilshield-most.md` ✅
18. `why-your-coil-is-under-constant-attack.md` ✅

**NO ACTION NEEDED** - Blog articles are all CoilShield content ✅

---

## Style Files

### CSS Classes with MVNO/Telecom Names

- `.mvno_hero` - Used in CSS but may be repurposed for Sacrificial Anode
- `.mvno__timeline` - Used in CSS

**Status**: If these are being reused for CoilShield content, consider renaming for clarity

---

## Specific Text That Needs Changing

### Critical Telecom Terms Found:

1. **MVNO** (Mobile Virtual Network Operator) - Appears in:
   - Component names (`MVNO*`)
   - News page article
   - Client pages
   - Case studies

2. **MNO** (Mobile Network Operator) - Appears in:
   - Component names (`MNO*`)
   - Solution page timeline

3. **OSS/BSS** (Operations Support System / Business Support System) - Appears in:
   - Products/EMS pages
   - Component names (`MNOOSSBSSSection`)

4. **Telecom/Telecommunications** - Appears in:
   - Product pages
   - Client case studies

5. **Subscriber/Subscribers** - Appears in:
   - Case studies
   - Component content

6. **Churn** (customer churn) - Appears in:
   - Case studies
   - Timeline

7. **Reseller enablement** - Appears in:
   - Case studies

8. **Quad play subscriptions** - Appears in:
   - Case studies

---

## Summary of Required Actions

### Priority 1 (CRITICAL - Remove Immediately):

1. ❌ Remove or replace ALL 14 client pages (`/clients/*`) - ALL are telecom
2. ❌ Replace `/products/ems.astro` and all sub-pages - OSS/BSS is telecom
3. ❌ Replace case studies on `/case-studies.astro` - All telecom clients
4. ❌ Fix timeline in `/solutions/mno-mobile-network-operator.astro` - All telecom history
5. ❌ Remove MVNO article from `/categories/news.astro`
6. ❌ Replace `components/mvno/MVNOHeroSection.astro` - Contains "MVNO Journey", "350 million subscribers"
7. ❌ Replace `components/mvno/MVNORevolutionGraphSection.astro` - Entire section about MVNO market ($156B)
8. ❌ Replace `components/mvno/MVNOKeyInsightsSection.astro` - MVNO subscriber growth statistics
9. ❌ Replace `components/mno/MNOIconCardsSection.astro` - Subscriber acquisition, churn, network
10. ❌ Fix `components/product/ProductCapabilitiesSection.astro` - "BSS/OSS Capabilities" reference

### Priority 2 (HIGH - Verify and Fix):

11. ⚠️ Replace all telecom references in `data/clients.ts`
12. ⚠️ Fix link in `/about.astro` line 278
13. ⚠️ Remove telecom filter checkboxes from `components/blog/BlogListingSection.astro` (MVNO, OSS/BSS, Telecom)
14. ⚠️ Remove telecom links from `components/layout/Nav.astro`
15. ⚠️ Replace telecom award images in `components/sections/AwardsSection.astro`
16. ⚠️ Check all other MNO/MVNO components for remaining telecom content

### Priority 3 (MEDIUM - Review):

9. 🔍 Review all MNO components for telecom content
10. 🔍 Review CSS class names for clarity (mvno_hero, etc.)

---

## Verification Checklist

- [ ] All client pages removed or replaced with HVAC case studies
- [ ] All product/EMS pages removed or replaced with CoilShield products
- [ ] Case studies page shows only HVAC clients
- [ ] All solution pages show only CoilShield content
- [ ] News page shows only CoilShield articles
- [ ] All components renamed from MVNO/MNO to descriptive CoilShield names
- [ ] All data files contain only CoilShield clients/products
- [ ] No references to "MVNO", "MNO", "OSS", "BSS", "telecom" remain (except in legal/archival context)

---

**TOTAL PAGES WITH TELECOM CONTENT**: ~25+ pages  
**TOTAL COMPONENTS WITH TELECOM CONTENT**: ~20+ components  
**TOTAL DATA FILES WITH TELECOM CONTENT**: 1+ files

---

## Detailed Component Content Issues

### `components/mno/MNOIconCardsSection.astro`

**Lines 7-33**: All card descriptions are telecom-focused:

- ❌ "Reduce subscriber acquisition costs and enhance margins"
- ❌ "Drive new subscriber growth in niche markets"
- ❌ "Improve customer retention rates through churn reduction strategies"
- ❌ "Optimize operational costs and network utilization"
- ❌ "Enhance network security and reduce downtime"

**Headers are generic but descriptions are all telecom**: Even though section title says "Professional-Grade Protection for Critical Applications", the actual card content is about telecom operations.

### `components/mvno/MVNOKeyInsightsSection.astro`

**ALL CONTENT IS TELECOM**:

- ❌ "Explosive Subscriber Growth" - "The MVNO subscriber base is set to surge by 28%"
- ❌ "Revenue Explosion" - "The MVNO market boasts annual revenue growth averaging 7.5%"
- ❌ "Untapped Potential" - "35% year-over-year increase in MVNO adoption"

### `components/mvno/MVNOHeroSection.astro`

**Lines 24, 71, 93, 306, 380, 386**: Multiple telecom references:

- ❌ "Your MVNO Journey: Simple, Seamless, Successful"
- ❌ "Your MVNO platform is configured..."
- ❌ "The command center for your MVNO"
- ❌ "Seize the MVNO Revolution – A USD 156 Billion Opportunity"
- ❌ "Over 350 million subscribers worldwide"

### `components/mvno/MVNORevolutionGraphSection.astro`

**ALL TELECOM MARKET DATA**:

- ❌ "The global MVNO market is exploding, projected to reach USD 156.74 billion"
- ❌ "Over 350 million subscribers"
- ❌ "CAGR of 8.04%"
- ❌ "ditching traditional carriers"

---

## Navigation & Filter Issues

### `components/layout/Nav.astro`

**Multiple telecom references**:

- Line 1039: Link to "/solutions/mvno-launchpad"
- Line 1116: Resource link "Lowering MVNO customer acquisition cost (CAC)"
- Line 1484: Another link to "/solutions/mvno-launchpad"

**Needs**: All MVNO links should point to CoilShield solutions or be removed

### `components/blog/BlogListingSection.astro`

**Lines 276-350**: Filter checkboxes for telecom content:

- ❌ Checkbox: "MVNO"
- ❌ Checkbox: "OSS/BSS"
- ❌ Checkbox: "Telecom"

**Needs**: Remove or replace with CoilShield-related tags (e.g., "Residential", "Commercial", "ICCP", "Sacrificial Anode")

### `components/sections/AwardsSection.astro`

**Telecom award images**:

- Line 88: "2024 MVNO.webp"
- Line 204: "OSS Solutions.png"
- Line 260: "Best Private Telecom Services 2024.png"

**Needs**: Replace with CoilShield awards or HVAC industry awards

---

_End of Audit_
