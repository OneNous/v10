# CoilShield Content Mapping Analysis

## Mapping Comprehensive Content Document to Existing "Bones" Structure

**Date**: 2025-12-04
**Status**: In Progress
**Branch**: `claude/add-coilshield-content-01K6rJQsLZmGjsTRzy7r1FFB`

---

## Executive Summary

This document maps the comprehensive CoilShield content specification (8 full pages) to the existing Astro project structure. The project has **already been partially converted** from Effortel (telecommunications) to CoilShield (HVAC protection), reusing the Webflow-based component architecture as "bones."

**Current Status**:

- ✅ **Structure exists**: Navigation, layout, component architecture in place
- ✅ **Partial content**: Homepage, basic product pages have CoilShield content
- ⚠️ **Gaps**: FAQ page, Shop page, Blog articles, "How It Works" detailed sections missing
- ⚠️ **Quality**: Some content is placeholder-level and needs expansion to match comprehensive document

---

## Content Document Overview

The provided comprehensive content document specifies:

1. **Homepage (Index)** - 7 major sections
2. **How It Works Page** - 6 technical sections + hero
3. **Sacrificial Anode Product Page** - 5 sections + technical specs
4. **ICCP Device Product Page** - 5 sections + technical specs
5. **Shop Page** - Product listing with filters and CTAs
6. **FAQ Page** - 10 categories, ~40 Q&As
7. **Blog Page** - 9 detailed articles on corrosion, maintenance, HVAC
8. **Contact Page** - Contact form and info cards

**Total Specified Content**: ~15,000+ words of detailed copy

---

## Current "Bones" Structure

### A. Existing Pages (Astro file-based routing)

| Current Path                                             | Intended Use             | Status                    |
| -------------------------------------------------------- | ------------------------ | ------------------------- |
| `/src/pages/index.astro`                                 | Homepage                 | ✅ Partial content        |
| `/src/pages/solutions/mvno-launchpad.astro`              | Sacrificial Anode        | ✅ Reused MVNO structure  |
| `/src/pages/solutions/mno-mobile-network-operator.astro` | ICCP Device              | ✅ Reused MNO structure   |
| `/src/pages/categories/blog.astro`                       | Blog listing             | ✅ Exists, needs articles |
| `/src/pages/contact.astro`                               | Contact page             | ✅ Exists, needs review   |
| `/src/pages/services.astro`                              | → Shop page?             | ⚠️ Needs repurpose        |
| `/src/pages/about.astro`                                 | → How It Works?          | ⚠️ Needs repurpose        |
| **MISSING**                                              | FAQ page                 | ❌ Needs creation         |
| **MISSING**                                              | Individual blog articles | ❌ Needs creation         |

### B. Existing Components (Reusable Astro components)

#### Layout Components

- ✅ `Nav.astro` - Already has "How CoilShield Works" text
- ✅ `Footer.astro` - Ready for CoilShield footer links
- ✅ `BaseLayout.astro` - Shows homepage sections conditionally

#### Hero Components

- ✅ `Hero.astro` - **Already has CoilShield content**
  - "INDUSTRY-LEADING CATHODIC PROTECTION"
  - "Protect Your HVAC Coils from Corrosion"
  - CTA buttons to "/services" and "/products/ems"

#### Section Components (Homepage)

- ✅ `LogosSection.astro` - Partner/trust logos
- ✅ `BSSOSSSection.astro` - Now shows "Extend Coil Life by 10+ Years"
- ✅ `InterfaceSection.astro` - "CoilShield Protection Systems"
- ✅ `MVNOLaunchpadSection.astro` - Cathodic protection benefits bento grid
- ✅ `AwardsSection.astro` - Can show certifications/awards
- ✅ `CTASection.astro` - **Already has CoilShield CTA**

#### Product-Specific Components

**MVNO Components → Sacrificial Anode**

- ✅ `MVNOHeroSection.astro`
- ✅ `MVNOBentoSection.astro`
- ✅ `MVNOHeroTimelineSection.astro`
- ✅ `MVNOSolutionsSection.astro`
- ✅ `MVNOPrettyImageSection.astro`
- ✅ `MVNORevolutionGraphSection.astro`
- ✅ `MVNOTimelineSection.astro`
- ✅ `MVNOKeyInsightsSection.astro`

**MNO Components → ICCP Device**

- ✅ `MNOHeroSection.astro` - Has ICCP content
- ✅ `MNOIconCardsSection.astro` - ICCP features
- ✅ `MNOOSSBSSSection.astro` - ICCP system details
- ✅ `MNOStickyCardsSection.astro` - ICCP comprehensive features
- ✅ `MNOBentoSection.astro`
- ✅ `MNOPrettyImageSection.astro`
- ✅ `MNOPrettySliderSection.astro`
- ✅ `MNOTimelineSection.astro`

#### Blog Components

- ✅ `BlogListingSection.astro`
- ✅ `BlogHeroSlider.astro`
- ✅ `BlogContentSection.astro`
- ✅ `ResourceTabs.astro`
- ✅ `TabNavigation.astro`
- ⚠️ Missing: Individual blog article layout/template

### C. Existing Data Files (TypeScript)

Located in `/src/data/`:

| File                          | Purpose                 | Status                              |
| ----------------------------- | ----------------------- | ----------------------------------- |
| `products.ts`                 | Shop products (2 items) | ✅ Basic structure, needs expansion |
| `howItWorksBenefits.ts`       | Benefits bento cards    | ✅ Good start                       |
| `sacrificialAnodeFeatures.ts` | Anode features          | ✅ Exists                           |
| `sacrificialAnodeBento.ts`    | Anode bento cards       | ✅ Exists                           |
| `iccpFeatures.ts`             | ICCP features           | ✅ Exists                           |
| `benefits.ts`                 | General benefits        | ✅ Exists                           |
| `capabilities.ts`             | → Can be repurposed     | ⚠️ Review needed                    |
| `features.ts`                 | → Can be repurposed     | ⚠️ Review needed                    |
| `footerLinks.ts`              | Footer navigation       | ⚠️ Needs CoilShield update          |
| **MISSING**                   | FAQ data                | ❌ Need to create                   |
| **MISSING**                   | Blog articles data      | ❌ Need to create                   |

---

## Detailed Content Mapping

### 1. HOMEPAGE Content Mapping

#### Content Document Specifies:

**Section 1: Hero**

- Badge: "HVAC Corrosion Protection"
- Headline: "Protect Your HVAC Coils [animated phrases]"
- Subheadline: Cathodic protection explanation
- CTAs: "Learn How It Works" + "Browse Products"

**Current Implementation**: ✅ **Hero.astro**

- Has: "INDUSTRY-LEADING CATHODIC PROTECTION"
- Has: "Protect Your HVAC Coils from Corrosion"
- Has: "Shop Now" + "How It Works" buttons
- **Gap**: Missing animated typewriter effect for headline phrases
- **Gap**: Subheadline needs expansion to match content doc

---

**Section 2: Stop All Three Corrosion Types**

- Badge: "Triple Threat Protection"
- Headline: "Stop All Three **Corrosion Types**"
- Description + 3 corrosion type cards (Galvanic, Acidic, Formicary)

**Current Implementation**: ❌ **Missing component**

- **Action Required**: Create new `CorrosionTypesSection.astro`
- Could adapt `IconCardsSection.astro` structure
- Needs 3 cards with detailed explanations + blog links

---

**Section 3: Install in Minutes, Protect for Years**

- Badge: "Simple Setup"
- 3-step installation visual guide
- CTA: "View Installation Guide"

**Current Implementation**: ⚠️ **Partially exists**

- `MVNOHeroTimelineSection.astro` has timeline structure
- **Gap**: Not on homepage, needs dedicated installation section
- **Action Required**: Create `InstallationStepsSection.astro` or add to homepage

---

**Section 4: Why Coils Fail**

- Badge: "The Problem"
- 4 threat types with explanations
- Link to detailed technical explanation

**Current Implementation**: ⚠️ **Partially covered**

- `MVNOLaunchpadSection.astro` mentions corrosion types
- **Gap**: Not enough detail, missing 4-threat breakdown
- **Action Required**: Expand existing or create `WhyCoilsFailSection.astro`

---

**Section 5: Where CoilShield™ Protects**

- Coverage areas and what's protected
- Link to shop

**Current Implementation**: ❌ **Missing**

- **Action Required**: Create `ProtectionCoverageSection.astro`

---

**Section 6: Protection in Two Ways**

- Introduces Sacrificial Anode + ICCP
- Links to detail pages

**Current Implementation**: ✅ **InterfaceSection.astro**

- Shows "CoilShield Protection Systems"
- Links to product pages
- **Gap**: Could add more detail about two methods

---

**Section 7: See CoilShield™ In Action**

- Video demonstrations
- Real test results

**Current Implementation**: ❌ **Missing**

- **Action Required**: Create `VideoDemosSection.astro` or add to existing section
- **Note**: May need video assets

---

**Section 8: Final CTA**

- "Ready to Protect Your Investment?"
- CTAs to shop and learn more

**Current Implementation**: ✅ **CTASection.astro**

- Already has: "Ready to Protect Your Investment?"
- Already has: "Get started with CoilShield protection today"
- **Status**: Matches content doc well

---

### 2. HOW IT WORKS Page Content Mapping

**Content Document Specifies**:

- Hero section with badge and CTAs
- 6 detailed technical sections:
  1. Coil Failure Modes
  2. Protection Principle
  3. Chemistry Explained
  4. Core Principles
  5. Formicary Breakdown
  6. Protection Technology

**Current Implementation**: ⚠️ **Page likely doesn't exist or is placeholder**

- Current structure uses `/src/pages/about.astro`
- **Action Required**:
  - Option A: Repurpose `about.astro` → `how-it-works.astro`
  - Option B: Create new page with dedicated path
  - Create 6 section components imported from content doc components

**Components Mentioned in Content Doc**:

- `CoilFailureModesSection`
- `ProtectionPrincipleSection`
- `ChemistryExplainedSection`
- `CorePrinciplesSection`
- `FormicaryBreakdownSection`
- `ProtectionTechnologySection`

**Status**: ❌ **All missing, need creation**

---

### 3. SACRIFICIAL ANODE Product Page Mapping

**Content Document Specifies**:

- Hero with product intro + CTAs
- Features section (3 key features)
- Protection coverage (4 threat types)
- Technical specifications table
- How It Works section (electrochemical reactions)
- Installation section (4 steps)
- Final CTA

**Current Implementation**: ✅ **`/solutions/mvno-launchpad.astro`**

**Existing MVNO Components Being Reused**:

- ✅ `MVNOHeroSection.astro` - Has anode intro
- ✅ `MVNOBentoSection.astro` - Shows features as bento cards
- ✅ `MVNOSolutionsSection.astro` - Shows applications
- ✅ `MVNOHeroTimelineSection.astro` - Has installation-like timeline
- ⚠️ Other sections may have placeholder content

**Gaps**:

- ❌ Technical specifications table (needs dedicated component)
- ⚠️ Electrochemical reactions display (could use existing or create new)
- ⚠️ Installation steps need to match 4-step process from content doc
- ⚠️ "How It Works" section needs electrochemistry detail

**Action Required**:

1. Review existing MVNO components for content accuracy
2. Create `TechnicalSpecsSection.astro` for specs table
3. Ensure installation steps match content document
4. Add electrochemical reactions visualization

---

### 4. ICCP DEVICE Product Page Mapping

**Content Document Specifies**:

- Hero with product intro + CTAs
- Features section (3 advanced features)
- Protection coverage (4 types with science callout)
- Technical specifications (power, control, advanced features)
- How It Works section (3-step active protection)
- Benefits section (3 key benefits)
- Final CTA

**Current Implementation**: ✅ **`/solutions/mno-mobile-network-operator.astro`**

**Existing MNO Components Being Reused**:

- ✅ `MNOHeroSection.astro` - Has ICCP intro
- ✅ `MNOIconCardsSection.astro` - Shows ICCP features
- ✅ `MNOOSSBSSSection.astro` - Has system details
- ✅ `MNOStickyCardsSection.astro` - Comprehensive features
- ⚠️ Other sections may need content review

**Gaps**:

- ❌ Technical specifications table (needs dedicated component)
- ⚠️ 3-step "How It Works" needs to match content doc
- ⚠️ Benefits section needs to highlight 3 key points from content doc
- ❌ "Science Callout" box for impressed current protection

**Action Required**:

1. Review existing MNO components for content accuracy
2. Create or reuse `TechnicalSpecsSection.astro` for ICCP specs
3. Add science callout component
4. Ensure 3-step process matches content document

---

### 5. SHOP Page Content Mapping

**Content Document Specifies**:

- Hero section with badge, headline, description, CTAs
- Trust indicators (10+ Years Proven, 99% Protection Rate, 2-Year Warranty)
- Benefits section (Free Shipping, 30-Day Returns, 2-Year Warranty)
- Products section (loaded from Shopify or data file)
- Empty state message
- CTA section ("Need Help Choosing?")

**Current Implementation**: ⚠️ **Uncertain**

- Current `/src/pages/services.astro` likely needs to be repurposed as shop
- **OR** create new `/src/pages/shop.astro`

**Existing Data**: ✅ **`products.ts`**

- Has 2 products: Sacrificial Anode ($99.99), ICCP Device ($499.99)
- Includes features, descriptions, badges
- Links point to solution pages

**Gaps**:

- ❌ Shop page doesn't exist yet (or is in `services.astro`)
- ❌ Product grid/listing component
- ❌ Trust indicators section
- ❌ Benefits cards section
- ❌ Integration with Shopify (if needed) or use data file

**Action Required**:

1. Create `/src/pages/shop.astro` (or repurpose `services.astro`)
2. Create `ShopHeroSection.astro`
3. Create `TrustIndicatorsSection.astro`
4. Create `ProductGridSection.astro` (uses products.ts)
5. Add CTA section at bottom

---

### 6. FAQ Page Content Mapping

**Content Document Specifies**:

- Hero with badge, headline, subheadline, CTAs
- Quick Navigation (10 categories)
- Quick Answers callout (4 common questions)
- 10 FAQ sections with ~40 total Q&As:
  1. Understanding Technology (5 Q&As)
  2. Choosing a System (4 Q&As)
  3. Installation & Setup (5 Q&As)
  4. Maintenance & Lifespan (5 Q&As)
  5. Performance & Expectations (4 Q&As)
  6. Cost & Value (5 Q&As)
  7. Technical Questions (5 Q&As)
  8. Troubleshooting (4 Q&As)
  9. Safety & Compatibility (4 Q&As)
  10. Getting Help (4 Q&As)
- Footer CTA section

**Current Implementation**: ❌ **Completely Missing**

**Action Required**:

1. Create `/src/pages/faq.astro`
2. Create `FAQHeroSection.astro`
3. Create `FAQNavigationSection.astro` (quick nav links)
4. Create `FAQAccordionSection.astro` (collapsible Q&As)
5. Create `/src/data/faq.ts` with all 40 Q&As structured by category
6. Add CTA section at bottom

**Priority**: 🔴 **High** - This is a complete missing page with extensive content

---

### 7. BLOG Page Content Mapping

**Content Document Specifies**:

- Hero with badge, headline, subheadline, CTAs
- Latest Articles section with grid
- 9 detailed blog articles:
  1. "Complete Guide: Why HVAC Coils Leak (4 Main Causes)"
  2. "Electrochemical Corrosion: The #1 HVAC Coil Killer"
  3. "Environmental Factors That Destroy HVAC Coils"
  4. "Mechanical vs Chemical Coil Failures: Diagnostic Guide"
  5. "4 Reasons Your Thermostat is Blank"
  6. "HVAC Warranties: What They Cover (and Don't)"
  7. "11 HVAC Maintenance Tips to Prevent Breakdowns"
  8. "Formicary Corrosion in HVAC: Causes & Fixes"
  9. "Galvanic Corrosion in HVAC: Dissimilar Metals"
- Content Coming Soon section

**Current Implementation**: ⚠️ **Partial**

- ✅ `/src/pages/categories/blog.astro` exists
- ✅ Blog listing components exist
- ❌ Individual blog articles missing

**Gaps**:

- ❌ 9 individual blog article pages
- ❌ Blog article content (each article has 800-1500 words)
- ⚠️ Blog hero needs to match content doc
- ⚠️ Need proper routing (e.g., `/blog/galvanic-corrosion-hvac`)

**Action Required**:

1. Review existing blog page for hero/listing match
2. Create 9 individual blog article pages in `/src/pages/blog/` or `/src/pages/resources/`
3. Option A: Use Astro Content Collections for blog posts
4. Option B: Create individual `.astro` pages for each article
5. Populate each article with full content from document
6. Ensure proper cross-linking between articles

**Priority**: 🟡 **Medium** - Blog exists but needs article content

---

### 8. CONTACT Page Content Mapping

**Content Document Specifies**:

- Hero with badge, headline, subheadline, CTAs
- Contact form section with authentication notice
- Form fields: Name, Email, Subject, Message
- Info cards section (3 cards):
  1. 24-Hour Response
  2. Expert Guidance
  3. Ready to Protect Your HVAC? (with CTAs)
- Footer contact information

**Current Implementation**: ✅ **`/src/pages/contact.astro`**

**Existing Components**:

- ✅ `ContactHero.astro`
- ✅ `ContactForm.astro` - In shared components
- ⚠️ Contact page exists but needs content review

**Gaps**:

- ⚠️ Hero content needs to match CoilShield messaging
- ⚠️ Info cards section may need to be added/updated
- ⚠️ Footer contact info needs CoilShield phone/email
- ⚠️ Authentication notice (if using auth)

**Action Required**:

1. Review existing contact page content
2. Update hero text to match content doc
3. Ensure ContactForm.astro has all required fields
4. Add info cards section if missing
5. Update footer with CoilShield contact details

**Priority**: 🟢 **Low** - Page exists, likely just needs content updates

---

## Navigation & Footer Updates

### Navigation (Nav.astro)

**Current State**: ✅ Already has "How CoilShield Works" text

**Required Links** (based on content doc):

- Home → `/`
- How It Works → `/how-it-works`
- Products → dropdown or `/shop`
  - Sacrificial Anode → `/solutions/mvno-launchpad` (or rename)
  - ICCP Device → `/solutions/mno-mobile-network-operator` (or rename)
  - Shop All → `/shop`
- Learn → dropdown
  - FAQ → `/faq`
  - Blog → `/blog` or `/categories/blog`
  - Resources → TBD
- Company → dropdown
  - About Us → TBD
  - Contact → `/contact`
  - Legal pages → `/legal/*`

**Action Required**:

1. Review current navigation structure
2. Update links to match CoilShield site map
3. Add FAQ link
4. Ensure proper dropdowns/mega menus

---

### Footer (Footer.astro)

**Content Document Specifies**:

**About CoilShield:**
"Marine-grade corrosion protection technology for HVAC systems. Using proven cathodic protection principles to extend equipment life."

**Navigation Sections:**

- **Products**: Sacrificial Anode, ICCP Device, Shop All Products
- **Learn**: How It Works, FAQ, Blog, Resources
- **Company**: About Us, Contact, Terms of Service, Privacy Policy

**Copyright**: "© 2025 CoilShield. All rights reserved."

**Current Implementation**: ⚠️ Needs update

**Action Required**:

1. Update footer description to CoilShield text
2. Update `/src/data/footerLinks.ts` with CoilShield structure
3. Ensure copyright year and company name
4. Add CoilShield contact info (phone: 1-800-COILSHIELD, email: support@coilshield.com)

---

## Gap Analysis Summary

### ✅ What's Working (Already Implemented)

1. **Structural Foundation**:
   - Astro file-based routing ✅
   - Component architecture ✅
   - Data-driven approach ✅
   - Webflow CSS framework intact ✅

2. **Homepage Sections**:
   - Hero with CoilShield messaging ✅
   - Product comparison section ✅
   - Benefits/features bento grid ✅
   - CTA section ✅

3. **Product Pages**:
   - Sacrificial Anode page structure ✅
   - ICCP Device page structure ✅
   - Product data file with 2 products ✅
   - Reused MVNO/MNO components for products ✅

4. **Basic Pages**:
   - Contact page exists ✅
   - Blog listing page exists ✅
   - Legal pages exist ✅

---

### ❌ Critical Gaps (Missing Entirely)

1. **FAQ Page**:
   - Page doesn't exist ❌
   - 40 Q&As across 10 categories not created ❌
   - No FAQ data file ❌
   - **Effort**: High (2-3 hours)

2. **Blog Articles**:
   - 9 individual article pages missing ❌
   - Article content (9,000+ words total) not added ❌
   - No proper routing for articles ❌
   - **Effort**: Very High (4-6 hours)

3. **Shop Page**:
   - Dedicated shop page missing ❌
   - Product grid component missing ❌
   - Trust indicators section missing ❌
   - **Effort**: Medium (1-2 hours)

4. **How It Works Page**:
   - Detailed technical page not properly set up ❌
   - 6 technical section components missing ❌
   - **Effort**: High (2-3 hours)

5. **Homepage Missing Sections**:
   - Corrosion Types section (3 cards) ❌
   - Installation steps section (3 steps) ❌
   - "Why Coils Fail" detailed section ❌
   - Protection coverage section ❌
   - Video demos section ❌
   - **Effort**: Medium-High (2-3 hours)

---

### ⚠️ Needs Review/Expansion (Partially Done)

1. **Hero Content**:
   - Missing animated typewriter effect ⚠️
   - Subheadline could be more detailed ⚠️
   - **Effort**: Low (30 min)

2. **Product Pages**:
   - Technical specifications tables missing ⚠️
   - Some content may be placeholder-level ⚠️
   - Installation steps need to match content doc exactly ⚠️
   - **Effort**: Medium (1-2 hours per product page)

3. **Navigation & Footer**:
   - Links need to be updated for CoilShield structure ⚠️
   - Footer content needs CoilShield copy ⚠️
   - Contact info needs updating ⚠️
   - **Effort**: Low (30 min)

4. **Contact Page**:
   - Content review needed ⚠️
   - Info cards may need adding ⚠️
   - **Effort**: Low (30 min)

---

## File Structure Recommendations

### Suggested New Files to Create

```
src/
├── pages/
│   ├── how-it-works.astro          # NEW: Repurpose or create
│   ├── shop.astro                  # NEW: Dedicated shop page
│   ├── faq.astro                   # NEW: FAQ page
│   └── blog/                       # NEW: Blog articles directory
│       ├── why-hvac-coils-leak.astro
│       ├── electrochemical-corrosion-guide.astro
│       ├── environmental-factors-hvac.astro
│       ├── mechanical-vs-chemical-failures.astro
│       ├── thermostat-blank-fixes.astro
│       ├── hvac-warranties-guide.astro
│       ├── hvac-maintenance-tips.astro
│       ├── formicary-corrosion-hvac.astro
│       └── galvanic-corrosion-hvac.astro
│
├── components/
│   ├── coilshield/               # NEW: CoilShield-specific components
│   │   ├── CorrosionTypesSection.astro
│   │   ├── InstallationStepsSection.astro
│   │   ├── WhyCoilsFailSection.astro
│   │   ├── ProtectionCoverageSection.astro
│   │   ├── VideoDemosSection.astro
│   │   ├── TechnicalSpecsSection.astro
│   │   ├── ScienceCalloutBox.astro
│   │   ├── ShopHeroSection.astro
│   │   ├── TrustIndicatorsSection.astro
│   │   ├── ProductGridSection.astro
│   │   ├── FAQHeroSection.astro
│   │   ├── FAQNavigationSection.astro
│   │   ├── FAQAccordionSection.astro
│   │   ├── CoilFailureModesSection.astro
│   │   ├── ProtectionPrincipleSection.astro
│   │   ├── ChemistryExplainedSection.astro
│   │   ├── CorePrinciplesSection.astro
│   │   ├── FormicaryBreakdownSection.astro
│   │   └── ProtectionTechnologySection.astro
│   │
│   └── blog/                     # Existing, may need blog article layout
│       └── BlogArticleLayout.astro  # NEW: Consistent article template
│
└── data/
    ├── faq.ts                    # NEW: 40 Q&As structured data
    ├── blogArticles.ts           # NEW: Blog article metadata
    ├── trustIndicators.ts        # NEW: Shop page trust badges
    ├── corrosionTypes.ts         # NEW: 3 corrosion type cards
    ├── installationSteps.ts      # NEW: 3-step installation
    ├── technicalSpecs.ts         # NEW: Product technical specs
    └── contactInfo.ts            # NEW: CoilShield contact details
```

---

## Implementation Priority Matrix

### 🔴 **Phase 1: Critical Missing Pages (Must Have)**

**Priority**: Immediate
**Estimated Effort**: 8-10 hours

1. **FAQ Page** (High Impact, High Effort)
   - Create `/src/pages/faq.astro`
   - Create `/src/data/faq.ts` with 40 Q&As
   - Create FAQ components (Hero, Navigation, Accordion)
   - **Time**: 3 hours

2. **Shop Page** (High Impact, Medium Effort)
   - Create `/src/pages/shop.astro`
   - Create shop components (Hero, Product Grid, Trust Indicators)
   - Update navigation to link to shop
   - **Time**: 2 hours

3. **How It Works Page** (High Impact, High Effort)
   - Create or repurpose `/src/pages/how-it-works.astro`
   - Create 6 technical section components
   - Populate with detailed content from document
   - **Time**: 3 hours

4. **Navigation & Footer Updates** (High Impact, Low Effort)
   - Update nav links to CoilShield structure
   - Update footer content and links
   - Add CoilShield contact info
   - **Time**: 30 minutes

---

### 🟡 **Phase 2: Content Expansion (Should Have)**

**Priority**: High
**Estimated Effort**: 6-8 hours

5. **Homepage Missing Sections** (Medium Impact, Medium Effort)
   - Create CorrosionTypesSection component
   - Create InstallationStepsSection component
   - Create WhyCoilsFailSection component
   - Add to homepage
   - **Time**: 2 hours

6. **Product Page Enhancements** (Medium Impact, Medium Effort)
   - Create TechnicalSpecsSection component
   - Add electrochemical reactions displays
   - Ensure installation steps match content doc
   - Review and expand existing content
   - **Time**: 2 hours

7. **Contact Page Review** (Low Impact, Low Effort)
   - Update hero content
   - Add/update info cards
   - Ensure form fields match requirements
   - **Time**: 30 minutes

8. **Hero Enhancements** (Medium Impact, Low Effort)
   - Add animated typewriter effect for headline
   - Expand subheadline text
   - **Time**: 1 hour

---

### 🟢 **Phase 3: Content Creation (Nice to Have)**

**Priority**: Medium
**Estimated Effort**: 8-12 hours

9. **Blog Articles** (Medium Impact, Very High Effort)
   - Create 9 individual blog article pages
   - Populate with full content (9,000+ words)
   - Set up proper routing
   - Add cross-links between articles
   - **Time**: 6-8 hours
   - **Note**: Could be broken into smaller chunks, 1-2 articles at a time

10. **Additional Data Files** (Low Impact, Low Effort)
    - Create remaining data files (trustIndicators, corrosionTypes, etc.)
    - Organize data for easier component consumption
    - **Time**: 1 hour

---

### ⚪ **Phase 4: Polish & Optimization (Future)**

**Priority**: Low
**Estimated Effort**: 4-6 hours

11. **Video Integration** (Low Impact, Variable Effort)
    - Add video demos section if videos are available
    - **Time**: 1-2 hours (depends on assets)

12. **Content Review & Refinement**
    - Review all content for consistency
    - Check for typos, formatting issues
    - Ensure brand voice throughout
    - **Time**: 2-3 hours

13. **SEO Optimization**
    - Meta tags review
    - Structured data updates
    - Image alt text
    - Internal linking strategy
    - **Time**: 1-2 hours

---

## Technical Considerations

### URL Structure Recommendations

**Current** → **Recommended**

| Current Path                             | Better CoilShield Path        | Action                   |
| ---------------------------------------- | ----------------------------- | ------------------------ |
| `/solutions/mvno-launchpad`              | `/products/sacrificial-anode` | Rename or redirect       |
| `/solutions/mno-mobile-network-operator` | `/products/iccp-device`       | Rename or redirect       |
| `/categories/blog`                       | `/blog`                       | Redirect or update links |
| `/services`                              | `/shop`                       | Repurpose or create new  |
| `/about`                                 | `/how-it-works`               | Repurpose                |

**Advantages of Renaming**:

- Better SEO (keywords in URL)
- Clearer user navigation
- More professional appearance
- Matches content document structure

**Implementation Options**:

1. **Rename files** (requires updating all internal links)
2. **Redirect rules** in Astro config (preserves old URLs)
3. **Both** (rename + redirects for SEO)

---

### Content Collections vs. Individual Pages

**For Blog Articles**, consider using Astro Content Collections:

**Pros**:

- Automatic routing
- Built-in frontmatter validation
- Easy to query and filter
- Better for large numbers of articles

**Cons**:

- Requires setup (schema definition)
- Different file structure (`.md` or `.mdx` files)

**Recommendation**:

- Use Content Collections if planning 10+ blog articles
- Use individual `.astro` pages if just implementing the 9 specified articles

---

### Component Reusability

Many existing Telecom (MVNO/MNO) components are already being reused:

**Best Practice**:

1. **Keep existing components** that work well for CoilShield
2. **Create CoilShield-specific components** when content/structure differs significantly
3. **Use props** to customize reusable components rather than duplicating
4. **Organize** CoilShield-specific components in `/src/components/coilshield/`

---

## Data Structure Examples

### FAQ Data Structure (`src/data/faq.ts`)

```typescript
export interface FAQItem {
  question: string;
  answer: string; // Can include HTML
  category: string;
}

export interface FAQCategory {
  id: string;
  name: string;
  description: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "understanding-technology",
    name: "Understanding the Technology",
    description: "Learn about cathodic protection and how it works",
    questions: [
      {
        question: "What is cathodic protection?",
        answer:
          "Cathodic protection is an electrochemical technique that helps slow corrosion...",
        category: "understanding-technology",
      },
      // ... more questions
    ],
  },
  // ... more categories
];
```

### Technical Specs Data Structure (`src/data/technicalSpecs.ts`)

```typescript
export interface TechnicalSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface ProductSpecs {
  productId: string;
  categories: {
    category: string;
    specs: TechnicalSpec[];
  }[];
}

export const sacrificialAnodeSpecs: ProductSpecs = {
  productId: "sacrificial-anode",
  categories: [
    {
      category: "Material Properties",
      specs: [
        { label: "Alloy Type", value: "AZ31B Magnesium" },
        { label: "Purity", value: "≥99.95%" },
        { label: "Potential", value: "-1.6V vs. Cu/CuSO₄" },
        // ... more specs
      ],
    },
    // ... more categories
  ],
};
```

---

## Success Metrics

To measure successful implementation:

### Content Completeness

- ✅ All 8 pages from content document exist
- ✅ All specified sections present on each page
- ✅ All copy matches content document (or is intentionally adapted)

### Navigation & UX

- ✅ All navigation links work
- ✅ Internal cross-links between pages function
- ✅ CTA buttons lead to correct destinations
- ✅ Footer links complete and accurate

### Quality Benchmarks

- ✅ Passes accessibility audit (Lighthouse ≥90)
- ✅ Passes SEO audit (Lighthouse ≥90)
- ✅ No broken links
- ✅ All images have alt text
- ✅ Consistent brand voice

---

## Next Steps

### Immediate Actions (Today)

1. **Review this mapping document** with stakeholders
2. **Confirm priorities** - Does Phase 1 order make sense?
3. **Decide on URL structure** - Rename or redirect?
4. **Decide on blog approach** - Content Collections or individual pages?

### Begin Implementation

**Start with Phase 1, Task 1: FAQ Page**

- Create FAQ data file with 40 Q&As
- Create FAQ components
- Create FAQ page
- Test and review

**Then proceed sequentially through Phase 1 priorities.**

---

## Appendix: Quick Reference

### Current CoilShield Content Checklist

**Homepage Sections:**

- [x] Hero (partial)
- [ ] Corrosion Types
- [ ] Installation Steps
- [ ] Why Coils Fail
- [ ] Protection Coverage
- [x] Two Protection Methods
- [ ] Video Demos
- [x] Final CTA

**Pages:**

- [x] Homepage (partial)
- [ ] How It Works (needs creation)
- [x] Sacrificial Anode (needs review)
- [x] ICCP Device (needs review)
- [ ] Shop (needs creation)
- [ ] FAQ (needs creation)
- [x] Blog listing (partial)
- [ ] Blog articles (0/9 created)
- [x] Contact (needs review)

**Components Needed:**

- [ ] 19 new CoilShield-specific components
- [ ] FAQ components (3)
- [ ] Shop components (3)
- [ ] How It Works sections (6)
- [ ] Homepage sections (5)
- [ ] Product page enhancements (2)

**Data Files Needed:**

- [ ] faq.ts
- [ ] blogArticles.ts
- [ ] trustIndicators.ts
- [ ] corrosionTypes.ts
- [ ] installationSteps.ts
- [ ] technicalSpecs.ts
- [ ] contactInfo.ts

---

**Document Version**: 1.0
**Last Updated**: 2025-12-04
**Status**: Ready for Review & Implementation
