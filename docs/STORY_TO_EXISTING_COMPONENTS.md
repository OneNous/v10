# Story Content → Existing Components Only

**NO NEW PAGES - Just Fill Existing Components with Story Content**

**Date:** 2026-01-03  
**Approach:** Update existing components and data files ONLY. No new pages, no new components.

---

## Overview

This document shows **exactly** where to put story content in **existing components**. Every piece of story content maps to an existing component or data file.

**Rule:** If a story section doesn't fit an existing component, we'll find the closest existing component and enhance it.

---

## Story Content → Existing Component Mapping

### Story: "When Comfort Becomes Survival"

**→ Component:** `src/components/hero/Hero.astro` (Homepage hero)
**→ Also:** `src/components/hero/ContactHero.astro` (add urgency)

---

### Story: "The Coil Failure Epidemic"

**→ Component:** `src/components/sections/LogosSection.astro` (Homepage)
**→ Also:** Can add to `src/components/sections/BSSOSSSection.astro` description

---

### Story: "But My Warranty Covers That... Right?"

**→ Component:** `src/components/sections/CTASection.astro` (add cost messaging)
**→ Also:** `src/pages/services.astro` (add to hero description)
**→ Also:** `src/data/productShowcase.ts` (add to product descriptions)

**Note:** We don't have a dedicated warranty page, so we'll add this content to:

- Services page hero
- Product showcase descriptions
- CTA sections
- About page value proposition section

---

### Story: "When Warranty Doesn't Cover You At All"

**→ Component:** `src/components/mvno/MVNOSolutionsSection.astro` (add environment cards)
**→ Also:** `src/pages/about.astro` (add to "Who Needs CoilShield" section)
**→ Also:** `src/data/sacrificialAnodeBento.ts` (add environment-specific benefits)

**Note:** We don't have environment pages, so we'll add this to:

- Solution pages (MVNO/MNO)
- About page
- Product descriptions

---

### Story: "The Real Cost Isn't Dollars—It's Days"

**→ Component:** `src/components/sections/CTASection.astro` (update messaging)
**→ Also:** `src/pages/services.astro` (add to hero)
**→ Also:** `src/components/hero/ContactHero.astro` (add urgency)

---

### Story: "Why Your Coil Is Under Constant Attack"

**→ Component:** `src/components/sections/BSSOSSSection.astro` (update heading/description)
**→ Data File:** `src/data/benefits.ts` (update all 4 corrosion type descriptions)

---

### Story: "The Chemistry of Cooling" + "Galvanic Corrosion Problem"

**→ Component:** `src/components/sections/BSSOSSSection.astro` (enhance description)
**→ Data File:** `src/data/benefits.ts` (add detailed chemistry to galvanic corrosion benefit)

---

### Story: "How Thin Is the Line Between Working and Leaking?"

**→ Data File:** `src/data/benefits.ts` (add to galvanic corrosion description)
**→ Component:** `src/components/sections/MVNOLaunchpadSection.astro` (add technical detail)

---

### Story: "The Aluminum Vulnerability"

**→ Data File:** `src/data/benefits.ts` (add to acidic attack description)
**→ Component:** `src/components/sections/BSSOSSSection.astro` (enhance description)

---

### Story: "The Science That Stops Corrosion Cold"

**→ Component:** `src/components/sections/MVNOLaunchpadSection.astro` (update heading/description)
**→ Component:** `src/components/sections/AwardsSection.astro` (add market statistics)
**→ Component:** `src/pages/about.astro` (enhance timeline section)

---

### Story: "The 200-Year Track Record"

**→ Component:** `src/pages/about.astro` (update timeline items)
**→ Component:** `src/components/hero/SimpleHero.astro` (update about page hero)
**→ Component:** `src/components/sections/MVNOLaunchpadSection.astro` (add to description)

---

### Story: "How CoilShield Works"

**→ Component:** `src/components/mvno/MVNOHeroTimelineSection.astro` (update description)
**→ Data File:** `src/data/sacrificialAnodeBento.ts` (update all 6 cards)
**→ Data File:** `src/data/sacrificialAnodeFeatures.ts` (update features)

---

### Story: "The CoilShield Value Proposition"

**→ Component:** `src/components/sections/InterfaceSection.astro` (update heading/description)
**→ Data File:** `src/data/productShowcase.ts` (update all 4 products)
**→ Component:** `src/pages/about.astro` (update ProductPrettyImageSection)

---

### Story: "Who Needs CoilShield Most?"

**→ Component:** `src/pages/about.astro` (update custom "CoilShield Difference" section)
**→ Component:** `src/components/mvno/MVNOSolutionsSection.astro` (add environment-specific cards)
**→ Data File:** `src/data/sacrificialAnodeBento.ts` (add environment messaging)

---

### Story: "The Bottom Line"

**→ Component:** `src/components/sections/CTASection.astro` (update heading/description)
**→ Component:** `src/components/hero/ContactHero.astro` (add to description)
**→ Component:** `src/components/hero/BookAMeetingHero.astro` (add to description)

---

### Story: "Technical Appendix"

**→ Component:** `src/components/sections/MVNOLaunchpadSection.astro` (add technical details)
**→ Component:** `src/pages/about.astro` (add to timeline or custom section)
**→ Data File:** `src/data/sacrificialAnodeFeatures.ts` (add technical specs)

---

## Complete File Update List

### Components to Update (15 files)

1. `src/components/hero/Hero.astro` - Add emotional hook
2. `src/components/hero/ContactHero.astro` - Add urgency
3. `src/components/hero/BookAMeetingHero.astro` - Add value prop
4. `src/components/sections/LogosSection.astro` - Add "epidemic" messaging
5. `src/components/sections/BSSOSSSection.astro` - Update heading/description
6. `src/components/sections/InterfaceSection.astro` - Update value prop
7. `src/components/sections/MVNOLaunchpadSection.astro` - Add 200-year history
8. `src/components/sections/AwardsSection.astro` - Add market stats
9. `src/components/sections/CTASection.astro` - "Prevention beats replacement"
10. `src/components/mvno/MVNOHeroTimelineSection.astro` - Installation details
11. `src/components/mvno/MVNOSolutionsSection.astro` - Environment-specific
12. `src/components/mno/MNOHeroSection.astro` - ICCP details
13. `src/pages/about.astro` - Timeline, testimonials, custom sections
14. `src/pages/services.astro` - Cost comparison messaging
15. `src/pages/solutions/mvno-launchpad.astro` - (if has custom content)

### Data Files to Update (6 files)

1. `src/data/benefits.ts` - Detailed corrosion descriptions
2. `src/data/productShowcase.ts` - Value proposition messaging
3. `src/data/sacrificialAnodeBento.ts` - Protection mechanism details
4. `src/data/sacrificialAnodeFeatures.ts` - Technical specifications
5. `src/data/howItWorksBenefits.ts` - 200-year history
6. `src/data/iccpFeatures.ts` - ICCP technical details

---

## Implementation Order

### Phase 1: Homepage (7 components)

1. Hero.astro
2. LogosSection.astro
3. BSSOSSSection.astro + benefits.ts
4. InterfaceSection.astro + productShowcase.ts
5. MVNOLaunchpadSection.astro
6. AwardsSection.astro
7. CTASection.astro

### Phase 2: About Page (5 sections)

1. SimpleHero props
2. Timeline items
3. Custom section
4. ProductPrettyImageSection
5. Testimonials

### Phase 3: Solution Pages (4 components)

1. MVNOHeroTimelineSection.astro
2. sacrificialAnodeBento.ts
3. MVNOSolutionsSection.astro
4. MNOHeroSection.astro + iccpFeatures.ts

### Phase 4: Other Pages (3 components)

1. services.astro
2. ContactHero.astro
3. BookAMeetingHero.astro

---

## Key Story Messages to Integrate

1. **"Prevention beats replacement"** → CTAs, value props
2. **"200 years of proven technology"** → Hero sections, about page
3. **"$850-$2,400 out-of-pocket even with warranty"** → Services, product descriptions
4. **"16 days without AC"** → Urgency messaging
5. **"The coil failure epidemic"** → LogosSection, BSSOSSSection
6. **"Your comfort shouldn't depend on luck"** → CTAs
7. **"Essential infrastructure, not luxury"** → Hero sections
8. **"Self-regulating protection"** → Product descriptions
9. **"Same technology protecting ships and pipelines"** → Credibility sections
10. **"Environment-specific protection"** → Solution pages, about page

---

_Document Version: 1.0_  
_Last Updated: 2026-01-03_  
_Status: Ready for Implementation - NO NEW PAGES_
