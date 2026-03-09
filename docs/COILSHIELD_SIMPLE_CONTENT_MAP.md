# CoilShield Content Replacement Map

## Simple Text Swap Guide - Effortel → CoilShield

**Date**: 2025-12-04
**Purpose**: Replace Effortel placeholder content with CoilShield content in existing pages
**Scope**: Content replacement only - NO new pages, NO new components, NO structure changes

---

## Overview

This document maps the CoilShield comprehensive content document to existing Astro pages. For each page, we identify what sections/components exist and what CoilShield text should replace the current Effortel text.

**Simple Process**:

1. Open existing page file
2. Find the component/section
3. Replace old text with mapped CoilShield text from below
4. Save and test

---

## Page-by-Page Content Mapping

### 1. Homepage (`src/pages/index.astro`)

**Current Structure**: Uses `BaseLayout` with `showHomeContent={true}` which renders:

- Hero
- LogosSection
- BSSOSSSection
- InterfaceSection
- MVNOLaunchpadSection
- AwardsSection
- CTASection

#### Section 1.1: Hero (`src/components/hero/Hero.astro`)

**Current Content**:

```
Subtitle: "INDUSTRY-LEADING CATHODIC PROTECTION"
Heading: "Protect Your HVAC Coils from Corrosion"
Buttons: "Shop Now" → /services, "How It Works" → /products/ems
```

**Replace With (from content doc - Homepage Hero)**:

```astro
Subtitle: "HVAC CORROSION PROTECTION" Heading: "Protect Your HVAC Coils from
Corrosion" (Add animated typewriter effect cycling through: - "Protect Your HVAC
Coils from Corrosion" - "Protect Your HVAC Coils from Failure" - "Protect Your
HVAC Coils with Science") Subheadline: "CoilShield uses cathodic
protection—technology proven in marine and pipeline applications—to help slow
the electrochemical corrosion that damages evaporator coils." Button 1: "Learn
How It Works" → /solutions/mvno-launchpad (or create /how-it-works) Button 2:
"Browse Products" → /services (shop page)
```

**Files to Edit**:

- `/src/components/hero/Hero.astro`
- Add subheadline paragraph (currently missing)
- Update button text and links

---

#### Section 1.2: LogosSection (`src/components/sections/LogosSection.astro`)

**Purpose**: Partner/client logos or trust indicators

**Replace With (from content doc - Homepage "Where CoilShield Protects")**:

```
Heading: "Trusted by HVAC Professionals Nationwide"
Description: "Join thousands of facility managers and homeowners who trust CoilShield to extend equipment life and prevent costly replacements."
```

**OR use trust indicators**:

```
- "10+ Years Proven Protection"
- "99% Corrosion Prevention Rate"
- "2-Year Warranty Coverage"
```

**Files to Edit**: `/src/components/sections/LogosSection.astro`

---

#### Section 1.3: BSSOSSSection (`src/components/sections/BSSOSSSection.astro`)

**Current Content**:

```
Subtitle: "Long-lasting Protection"
Heading: "Extend Coil Life by 10+ Years"
```

**Replace With (from content doc - Homepage "Why Coils Fail" section)**:

```astro
Subtitle: "The Problem" Heading: "Understanding Coil Corrosion" Description:
"Your evaporator coil faces multiple corrosion threats simultaneously. Most
failures result from a combination of these factors:" Cards/Benefits (use
existing benefits.ts structure): 1. Galvanic Corrosion "When copper and aluminum
meet moisture, aluminum corrodes rapidly." 2. Formicary Corrosion "Organic acids
create branching tunnels inside copper tubes." 3. Pitting Corrosion "Chlorides
and acidic condensate create localized pits." 4. Environmental Stress "Humidity,
temperature cycles, and intermittent wet/dry conditions accelerate all these
processes." Link: "Read detailed technical explanation" →
/solutions/mvno-launchpad (How It Works page)
```

**Files to Edit**:

- `/src/components/sections/BSSOSSSection.astro`
- `/src/data/benefits.ts` - Update 4 benefits with corrosion types

---

#### Section 1.4: InterfaceSection (`src/components/sections/InterfaceSection.astro`)

**Current Content**:

```
Heading: "CoilShield Protection Systems"
Description: "Choose the right cathodic protection system..."
```

**Keep This** - Already has good CoilShield content! ✅

**Optional Enhancement (from content doc - Homepage "Choose Your Protection")**:

```astro
Badge: "Two Protection Methods" Heading: "Choose Your Protection" Description:
"CoilShield offers two ways to apply cathodic protection principles. Both
address electrochemical corrosion—they differ in how they deliver protection."
Product 1: Sacrificial Anode "Passive system using magnesium that corrodes in
place of your coil. No power needed." Link: "Learn more" →
/solutions/mvno-launchpad Product 2: ICCP Device "Active powered protection for
precise control in commercial settings. Adjustable current delivery." Link:
"Learn more" → /solutions/mno-mobile-network-operator Callout: "Not sure which
fits your needs? Compare systems"
```

**Files to Edit**: `/src/components/sections/InterfaceSection.astro`

---

#### Section 1.5: MVNOLaunchpadSection (`src/components/sections/MVNOLaunchpadSection.astro`)

**Current Content**:

```
Heading: "CoilShield Protection - Cathodic protection prevents corrosion..."
```

**This section uses bento cards. Replace With (from content doc - Homepage "Install in Minutes")**:

```astro
Badge: "Simple Setup" Heading: "Install in Minutes, Protect for Years"
Description: "No complex wiring, no electrical work, no system modifications.
CoilShield installs in three simple steps and immediately begins protecting your
investment." Bento Cards (update howItWorksBenefits.ts): 1. "Prepare Copper
Surface" "Use the included sandpaper to clean a small area on the copper suction
line. Sand until you see bright, shiny copper for optimal electrical contact."
2. "Press Anode to Copper" "Press the magnesium anode firmly against the cleaned
copper surface. Direct metal-to-metal contact creates the protective electrical
connection." 3. "Wrap and Seal" "Wrap moistened cotton gauze around the anode
and copper, then seal with rubber tape. The gauze maintains the moisture bridge
needed for continuous protection." 4. "System Active & Protected" "Protection
begins immediately. Your coil is now defended against galvanic, acidic, and
formicary corrosion." CTA Button: "View Installation Guide" → Link to
installation documentation
```

**Files to Edit**:

- `/src/components/sections/MVNOLaunchpadSection.astro`
- `/src/data/howItWorksBenefits.ts` - Update with 4 installation steps

---

#### Section 1.6: AwardsSection (`src/components/sections/AwardsSection.astro`)

**Current Purpose**: Show certifications/awards

**Replace With (from content doc - Homepage "Protection in Two Ways" or "See CoilShield In Action")**:

**Option A - Benefits**:

```
Heading: "Protection in Two Ways"
Description: "CoilShield uses proven cathodic protection technology to continuously safeguard your HVAC coils from electrochemical corrosion."

Cards:
- "Sacrificial Anode - Passive protection, no power required"
- "ICCP Smart System - Active powered protection"
- "Both provide 24/7 continuous corrosion prevention"
```

**Option B - Social Proof**:

```
Heading: "See CoilShield In Action"
Description: "Watch real-world demonstrations and see how CoilShield protects HVAC coils from corrosion using proven cathodic protection technology."

- "Installation demonstration videos"
- "Real test results and long-term benefits"
- "See the science in action"
```

**Files to Edit**: `/src/components/sections/AwardsSection.astro`

---

#### Section 1.7: CTASection (`src/components/sections/CTASection.astro`)

**Current Content**:

```
Heading: "Ready to Protect Your Investment?"
Description: "Get started with CoilShield protection today..."
Button: "Shop Systems" → /services
```

**Keep This** - Already excellent CoilShield content! ✅

**Optional: Match content doc exactly**:

```astro
Heading: "Ready to Protect Your Investment?" Description: "Join thousands of
HVAC professionals and homeowners who trust CoilShield to extend the life of
their equipment." Button 1: "Browse Products" → /services (with arrow icon)
Button 2: "Learn More" → /solutions/mvno-launchpad (How It Works)
```

**Files to Edit**: `/src/components/sections/CTASection.astro`

---

### 2. Shop Page (`src/pages/services.astro`)

**Current Structure**: ✅ Already CoilShield shop page!

- Hero with "Choose Your CoilShield System"
- Products grid using `products.ts`

**Current Content**:

```
Badge: "Shop Protection Systems"
Heading: "Choose Your CoilShield System"
Description: "Protect your HVAC investment with industry-leading cathodic protection..."
```

**Replace With (from content doc - Shop Page Hero)**:

```astro
Badge: "Premium Protection Systems" (with Shield icon) Heading: "Protect Your
HVAC Investment" Description: "Marine-grade corrosion protection technology
engineered to prevent electrochemical damage and extend the life of your HVAC
systems." Button 1: "Shop Now" (scrolls to products) Button 2: "Learn More" →
/solutions/mvno-launchpad Trust Indicators (add above or below hero): - "10+
Years Proven" - "99% Protection Rate" - "2-Year Warranty"
```

**Additional Section to Add (from content doc - Shop Benefits)**:

```astro
<!-- Add before or after products grid -->
<section>
  Benefits: 1. "Free Shipping - On orders over $50" 2. "30-Day Returns - Easy
  returns & exchanges" 3. "2-Year Warranty - Full protection coverage"
</section>
```

**Files to Edit**:

- `/src/pages/services.astro`
- Add trust indicators
- Add benefits section
- Update hero text

---

### 3. Sacrificial Anode Page (`src/pages/solutions/mvno-launchpad.astro`)

**Current Structure**: Uses MVNO components

- MVNOHeroSection
- MVNOBentoSection
- MVNOHeroTimelineSection
- MVNOSolutionsSection
- MVNOPrettyImageSection
- Other MVNO sections

#### Section 3.1: MVNOHeroSection

**Current Content**:

```
"The most economical way to protect HVAC coils from corrosion..."
```

**Replace With (from content doc - Sacrificial Anode Hero)**:

```astro
Badge: "Passive Protection" (with Sparkles icon) Heading: "Sacrificial Anode
System" Description: "A magnesium anode corrodes in place of your coil,
providing passive cathodic protection. Based on technology used to protect ships
and offshore platforms." Button 1: "Add to Cart" → /services (shop) Button 2:
"Installation Guide" → Link to installation docs or PDF
```

**Files to Edit**: `/src/components/mvno/MVNOHeroSection.astro`

---

#### Section 3.2: MVNOBentoSection

**Current Content**:

```
"The most economical and effective way to protect your HVAC coils..."
```

**Replace With (from content doc - Sacrificial Anode Features)**:

```astro
Badge: "Key Features" Heading: "Why Choose Sacrificial Anodes" Description: "Our
sacrificial anode systems provide maintenance-free protection using proven
marine-grade technology. Install once and forget about coil corrosion for
years." Bento Cards (update sacrificialAnodeBento.ts): 1. "Maintenance-Free
Operation" "No power source required. No monitoring needed. Just install and let
physics do the work. The anode sacrifices itself to protect your coil." 2.
"Proven Marine Technology" "The same cathodic protection used to protect ships
and offshore platforms for decades. Now adapted for HVAC coils with high-purity
magnesium alloy." 3. "5-10 Year Service Life" "Depending on environmental
conditions and coil size, our anodes provide years of continuous protection.
Replacement is simple when the time comes."
```

**Files to Edit**:

- `/src/components/mvno/MVNOBentoSection.astro`
- `/src/data/sacrificialAnodeBento.ts`

---

#### Section 3.3: MVNOHeroTimelineSection

**Current Content**: Timeline with installation or history

**Replace With (from content doc - Sacrificial Anode "How It Works")**:

```astro
Badge: "The Principle" Heading: "Passive Galvanic Protection" Description: "The
sacrificial anode is more reactive than aluminum or copper. When condensate
bridges the anode and coil, a galvanic cell forms naturally." Timeline/Steps
(3-4 cards): 1. "Condensate Forms" "During normal AC operation, moisture
collects on your evaporator coil. This condensate acts as an electrolyte." 2.
"Galvanic Cell Activates" "The magnesium anode is more reactive than your coil
metals. It becomes the anode (corrodes) while your coil becomes the cathode
(protected)." 3. "Protection Continues" "As long as moisture bridges the anode
and coil, electrons flow from the magnesium to your coil surface, providing
continuous protection." Electrochemical Reactions (display in callout): Anode
(corrodes): Mg → Mg²⁺ + 2e⁻ Cathode (protected): O₂ + 2H₂O + 4e⁻ → 4OH⁻ Result:
"The anode corrodes while the coil receives electrons, making it cathodic and
unable to corrode."
```

**Files to Edit**: `/src/components/mvno/MVNOHeroTimelineSection.astro`

---

#### Section 3.4: MVNOSolutionsSection

**Current Content**:

```
"CoilShield's sacrificial anode system provides reliable protection..."
```

**Replace With (from content doc - Sacrificial Anode "Installation & Use")**:

```astro
Badge: "Installation & Use" Heading: "Simple Installation, Lasting Protection"
Description: "Our sacrificial anode systems are designed for quick installation
and work across residential, light commercial, and industrial HVAC
applications." Installation Process (4 steps): 1. "Prepare Copper Surface" "Sand
a small area on copper suction line until bright and shiny" 2. "Press Anode
Against Copper" "Firmly press magnesium anode directly onto cleaned copper
surface" 3. "Wrap with Moist Gauze" "Cover contact area with wet cotton gauze to
create moisture bridge" 4. "Seal with Rubber Tape" "Protection starts
immediately when condensate forms - no power required" Applications: -
Residential: "Single-family homes, condos, apartments" - Light Commercial:
"Small offices, retail spaces, restaurants" - Industrial: "Manufacturing
facilities, data centers, warehouses"
```

**Files to Edit**: `/src/components/mvno/MVNOSolutionsSection.astro`

---

#### Section 3.5: MVNOPrettyImageSection

**Current Content**:

```
"Join thousands of facility managers and homeowners who trust CoilShield..."
```

**Replace With (from content doc - Sacrificial Anode "Protection Coverage")**:

```astro
Badge: "Total Protection" Heading: "What CoilShield Protects Against"
Description: "Your coil faces multiple corrosion threats. Our sacrificial anode
system defends against all of them by making the coil cathodic—unable to
corrode." Threats (4 cards): 1. "Galvanic Corrosion" "Stops aluminum loss where
copper and aluminum meet. The anode becomes the sacrificial metal instead." 2.
"Acidic Attack" "Neutralizes corrosion even in acidic condensate from VOCs and
cleaning chemicals." 3. "Formicary Corrosion" "Slows or halts the growth of
microscopic acid-driven tunnels in metal surfaces." 4. "Environmental Factors"
"Protects during humidity swings, temperature cycles, and intermittent wet/dry
conditions." Science Callout Box: "The Science: Cathodic Protection When
condensate bridges the anode and coil, the magnesium anode corrodes instead of
your expensive aluminum and copper. The coil receives electrons, making it
cathodic and immune to metal loss—even in acidic or chloride-rich environments."
```

**Files to Edit**: `/src/components/mvno/MVNOPrettyImageSection.astro`

---

### 4. ICCP Device Page (`src/pages/solutions/mno-mobile-network-operator.astro`)

**Current Structure**: Uses MNO components

- MNOHeroSection
- MNOIconCardsSection
- MNOOSSBSSSection
- MNOStickyCardsSection
- MNOPrettyImageSection
- Other MNO sections

#### Section 4.1: MNOHeroSection

**Current Content**:

```
"Professional-grade impressed current cathodic protection (ICCP) system..."
```

**Replace With (from content doc - ICCP Device Hero)**:

```astro
Badge: "Advanced Technology" (with Sparkles icon) Heading: "ICCP Protection
Device" Description: "Powered by your HVAC system, ICCP actively delivers
protective current to the coil. The protection level can be adjusted for
different environments and system sizes." Button 1: "Request Quote" → /contact
Button 2: "Technical Specifications" → Scroll to specs or link to PDF
```

**Files to Edit**: `/src/components/mno/MNOHeroSection.astro`

---

#### Section 4.2: MNOIconCardsSection

**Current Content**:

```
"Our ICCP system provides advanced cathodic protection..."
```

**Replace With (from content doc - ICCP Device Features)**:

```astro
Badge: "ICCP Features" Heading: "Advanced Protection System" Description: "Our
ICCP system delivers professional-grade corrosion protection with precise
control and real-time monitoring capabilities." Feature Cards (update
iccpFeatures.ts): 1. "Precise Control" "System adjusts current output based on
environmental conditions." 2. "Status Indicators" "Visual status indicators and
diagnostics." 3. "Precision Control" "Variable current output ensures optimal
protection efficiency."
```

**Files to Edit**:

- `/src/components/mno/MNOIconCardsSection.astro`
- `/src/data/iccpFeatures.ts`

---

#### Section 4.3: MNOOSSBSSSection

**Current Content**:

```
"Our ICCP device provides active cathodic protection with precise current control..."
```

**Replace With (from content doc - ICCP Device "How It Works")**:

```astro
Badge: "How It Works" Heading: "Impressed Current Technology" Description:
"Instead of relying on anode depletion, ICCP uses external power to drive
protective current to your coil." 3-Step Process: 1. "Power Supply Generates
Current" "The device converts AC power from your HVAC control circuit to
controlled DC current." 2. "Current Flows to Coil" "Through an inert anode,
protective current flows to your coil surface via the condensate electrolyte."
3. "Continuous Protection" "The system maintains constant protective potential
regardless of condensate conductivity or environmental changes."
```

**Files to Edit**: `/src/components/mno/MNOOSSBSSSection.astro`

---

#### Section 4.4: MNOStickyCardsSection

**Current Content**:

```
"Our ICCP system provides comprehensive cathodic protection..."
```

**Replace With (from content doc - ICCP Device "Benefits")**:

```astro
Badge: "Performance Benefits" Heading: "Why Choose ICCP" Description: "ICCP
systems offer superior performance and reliability for commercial and industrial
applications where downtime is costly." Benefit Cards: 1. "Tunable Protection"
"Adjustable current output allows you to fine-tune protection levels based on
your specific environmental conditions and coil size." 2. "Active Monitoring"
"Real-time status indicators and optional remote monitoring ensure your system
is always working optimally." 3. "No Replacement Needed" "Unlike sacrificial
anodes, ICCP systems don't wear out. The protection current is generated
electronically, not from metal consumption."
```

**Files to Edit**: `/src/components/mno/MNOStickyCardsSection.astro`

---

#### Section 4.5: MNOPrettyImageSection

**Current Content**: Image section with description

**Replace With (from content doc - ICCP Device "Protection Coverage")**:

```astro
Badge: "Protection Coverage" Heading: "Complete Corrosion Protection"
Description: "ICCP technology delivers active protection against all major HVAC
coil corrosion mechanisms with impressed current that never needs replacement."
Science Callout Box: "Impressed Current Protection (ICCP) The ICCP device
connects to the coil circuit and delivers a steady protective current. This
keeps the coil surface polarized so it doesn't corrode, even if the condensate
water has low conductivity or the environment changes." Protection Types (4
cards): 1. "Galvanic Corrosion" "Maintains constant protective potential even
when water is low in conductivity. Active current delivery prevents aluminum
loss where copper and aluminum meet." 2. "Acidic Attack" "Precisely tuned
current neutralizes corrosion-driving potential in acidic condensate from VOCs
and building materials." 3. "Formicary Corrosion" "Active protection
dramatically slows microscopic acid-driven tunnels in metal. Significantly
reduces branching corrosion patterns before they progress." 4. "Aggressive
Environments" "Best for commercial and industrial systems where downtime is
costly. Tunable for larger systems and more aggressive corrosive conditions."
```

**Files to Edit**: `/src/components/mno/MNOPrettyImageSection.astro`

---

### 5. About Page (`src/pages/about.astro`)

**Current Structure**:

- SimpleHero
- TimelineSection
- TeamSection
- Custom section
- ProductPrettyImageSection
- TestimonialsSection
- AwardsSection
- CTASection

**Decision Needed**: Should this become "How It Works" page or stay as About?

**Option A - Convert to "How It Works"**:

Replace entire page with CoilShield technical content from content doc "How It Works Page":

```astro
SimpleHero: Badge: "The Science" (with Sparkles icon) Title: "How Cathodic
Protection Works" Description: "Understanding the electrochemistry behind
CoilShield and why this proven technology helps slow HVAC coil corrosion."
Button 1: "Browse Products" → /services Button 2: "Contact Support" → /contact
Then add 6 technical sections (would need to create new section components or
adapt existing ones): 1. Coil Failure Modes Section 2. Protection Principle
Section 3. Chemistry Explained Section 4. Core Principles Section 5. Formicary
Breakdown Section 6. Protection Technology Section
```

**Option B - Keep as About CoilShield**:

Update with CoilShield company info:

```astro
SimpleHero: Subtitle: "Marine-Grade Protection for HVAC" Title: "CoilShield:
Pioneering HVAC Corrosion Protection" Description: "Bringing decades-proven
cathodic protection technology from marine and pipeline industries to
residential and commercial HVAC systems." TimelineSection: Update timeline with
CoilShield milestones (if available) OR remove if no company history yet
TeamSection: Update with CoilShield team members (if available) OR remove if
team section not applicable Testimonials: Replace Effortel testimonials with
CoilShield customer testimonials OR use generic industry testimonials about
cathodic protection
```

**Files to Edit**: `/src/pages/about.astro`

---

### 6. Blog Page (`src/pages/categories/blog.astro`)

**Current Structure**:

- ResourceTabs
- Blog listing
- Has existing blog structure

**Replace With (from content doc - Blog Page)**:

```astro
Hero: Badge: "Knowledge Center" (with Sparkles icon) Heading: "CoilShield Blog"
Subheadline: "Practical articles on slowing HVAC coil corrosion, written by HVAC
service professionals." Button 1: "Get Expert Advice" → /contact Button 2:
"Browse FAQ" → /faq (if FAQ page created) Latest Articles Section: Heading:
"Latest Articles" Description: "Expert insights and practical guides from HVAC
professionals."
```

**Existing Blog Articles** (`src/pages/resources/*.astro`):

Current articles have Effortel/telecom content. Replace with CoilShield blog article content from comprehensive document:

1. `/resources/[article-1].astro` → "Complete Guide: Why HVAC Coils Leak (4 Main Causes)"
2. `/resources/[article-2].astro` → "Electrochemical Corrosion: The #1 HVAC Coil Killer"
3. `/resources/[article-3].astro` → "Environmental Factors That Destroy HVAC Coils"
4. `/resources/[article-4].astro` → "Mechanical vs Chemical Coil Failures: Diagnostic Guide"
5. `/resources/[article-5].astro` → "4 Reasons Your Thermostat is Blank"
6. `/resources/[article-6].astro` → "HVAC Warranties: What They Cover (and Don't)"
7. `/resources/[article-7].astro` → "11 HVAC Maintenance Tips to Prevent Breakdowns"
8. `/resources/[article-8].astro` → "Formicary Corrosion in HVAC: Causes & Fixes"
9. `/resources/[article-9].astro` → "Galvanic Corrosion in HVAC: Dissimilar Metals"

**Note**: There are 9 existing resource pages, and we have 9 blog articles in the content doc. Simply replace the content of each existing article with the corresponding CoilShield blog content.

**Files to Edit**:

- `/src/pages/categories/blog.astro` - Update hero
- `/src/pages/resources/*.astro` - Replace all article content (9 files)

---

### 7. Contact Page (`src/pages/contact.astro`)

**Current Structure**:

- ContactHero
- ContactForm
- Probably has existing layout

**Replace With (from content doc - Contact Page)**:

```astro
ContactHero: Badge: "Expert Support" (with Sparkles icon) Heading: "Get Expert
HVAC Protection Advice" Subheadline: "Our team is here to help you pick the
right CoilShield system and make sure your HVAC equipment gets the protection it
needs." Button 1: "Email Support Team" → mailto:support@coilshield.com Button 2:
"See How It Works" → /solutions/mvno-launchpad Contact Form Section: Badge:
"Contact Us" (with MessageCircle icon) Heading: "Send Us a Message" Description:
"Fill out the form and we'll get back to you within 24 hours." Form Fields
(should already exist): - Full Name * - Email Address * - Subject * - Message *
Info Cards Section (add if doesn't exist): Card 1: "24-Hour Response" "Our team
responds to all inquiries within one business day to ensure you get the support
you need." Card 2: "Expert Guidance" "Get advice from experienced HVAC service
professionals who understand corrosion protection systems." Card 3: "Ready to
Protect Your HVAC?" "Explore our protection systems or schedule a consultation
today." CTA Buttons: "Shop Now" | "Consult" Footer Contact Information: Phone:
1-800-COILSHIELD Hours: Mon-Fri, 8AM-6PM EST Email: support@coilshield.com
Response: within 24 hours
```

**Files to Edit**:

- `/src/pages/contact.astro`
- `/src/components/hero/ContactHero.astro`
- Add info cards section if missing

---

### 8. Case Studies Page (`src/pages/case-studies.astro`)

**Current Structure**:

- ResourceTabs
- TestimonialsSection (with Effortel testimonials)
- CaseStudiesGrid (with telecom case studies)
- PartnerLogosSection
- CTASection

**Decision**: This page may not be applicable to CoilShield initially

**Option A - Convert to Customer Success Stories**:

```astro
Update testimonials with CoilShield customer testimonials (if available) Update
case studies with HVAC installation success stories (if available) Update
partner logos with HVAC associations/certifications
```

**Option B - Repurpose as Resources/Learning Hub**:

```astro
Convert to showcase: - Blog articles - Installation guides - Video tutorials -
FAQ highlights - Technical documentation
```

**Option C - Remove or Hide**:

```
If no case studies available yet, consider removing this page temporarily
Or add "Coming Soon" content with CTA to contact sales
```

**Files to Edit**: `/src/pages/case-studies.astro`

---

## Data Files to Update

### 1. `src/data/products.ts`

**Current Content**: Has 2 products with basic info

**Update Prices and Details** (from content doc):

```typescript
{
  id: "sacrificial-anode",
  name: "Sacrificial Anode System",
  description: "Economical passive protection system that prevents coil corrosion with no power required. Perfect for residential and light commercial applications.",
  price: "$299", // Updated from content doc
  imageUrl: "[product-image-path]",
  href: "/solutions/mvno-launchpad",
  features: [
    "No power required",
    "Easy DIY installation",
    "5-10 year lifespan", // Updated
    "Prevents all corrosion types",
    "Universal compatibility"
  ],
  badge: "Most Popular",
  popular: true,
},
{
  id: "iccp-device",
  name: "ICCP Device",
  description: "Professional-grade active protection with adjustable current and real-time monitoring. Ideal for critical commercial and industrial facilities.",
  price: "Contact for Quote", // Updated - no fixed price in content doc
  imageUrl: "[product-image-path]",
  href: "/solutions/mno-mobile-network-operator",
  features: [
    "Real-time monitoring",
    "Adjustable current control",
    "Professional installation recommended", // Updated
    "No anode replacement needed", // Added
    "Comprehensive warranty"
  ],
  badge: "Professional",
}
```

---

### 2. `src/data/benefits.ts`

**Current Content**: General benefits

**Replace With** (from content doc - corrosion types or installation benefits):

```typescript
export const benefits = [
  {
    icon: "/assets/images/icons/galvanic-icon.svg",
    title: "Galvanic Corrosion",
    heading: "Stops Metal Contact Corrosion",
    description:
      "When copper and aluminum meet in the presence of moisture, an electrochemical reaction rapidly destroys the aluminum. Our cathodic protection reverses this process.",
    iconWrap: "is-bigger", // or appropriate class
  },
  {
    icon: "/assets/images/icons/acidic-icon.svg",
    title: "Acidic Attack",
    heading: "Neutralizes Chemical Breakdown",
    description:
      "VOCs from cleaning products and building materials form acids that eat through metal surfaces. We neutralize the corrosion potential before damage occurs.",
    iconWrap: "",
  },
  {
    icon: "/assets/images/icons/formicary-icon.svg",
    title: "Formicary Corrosion",
    heading: "Prevents Tunneling Damage",
    description:
      "The most insidious type—microscopic tunnels that branch through the metal like ant colonies. Our continuous protection stops it from starting.",
    iconWrap: "is-bigger",
  },
  {
    icon: "/assets/images/icons/environmental-icon.svg",
    title: "Environmental Protection",
    heading: "Comprehensive Coverage",
    description:
      "Protects during humidity swings, temperature cycles, and intermittent wet/dry conditions that accelerate corrosion.",
    iconWrap: "",
  },
];
```

---

### 3. `src/data/howItWorksBenefits.ts`

**Current Content**: Bento cards for how it works

**Update With** (from content doc - installation steps or protection benefits):

```typescript
export const howItWorksBenefits: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "Prepare Copper Surface",
    description:
      "Use the included sandpaper to clean a small area on the copper suction line. Sand until you see bright, shiny copper for optimal electrical contact.",
    imageUrl: "/assets/images/icons/prepare-icon.svg",
  },
  {
    row: 1,
    col: "66",
    title: "Press Anode to Copper",
    description:
      "Press the magnesium anode firmly against the cleaned copper surface. Direct metal-to-metal contact creates the protective electrical connection.",
    imageUrl: "/assets/images/icons/anode-icon.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "66",
    title: "Wrap and Seal",
    description:
      "Wrap moistened cotton gauze around the anode and copper, then seal with rubber tape. The gauze maintains the moisture bridge needed for continuous protection.",
    imageUrl: "/assets/images/icons/wrap-icon.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "33",
    title: "System Active & Protected",
    description:
      "Protection begins immediately when condensate forms during normal AC operation. No power required, no monitoring needed.",
    imageUrl: "/assets/images/icons/protected-icon.svg",
  },
];
```

---

### 4. `src/data/sacrificialAnodeFeatures.ts`

**Current Content**: Features for anode

**Update With** (from content doc - Sacrificial Anode Features):

```typescript
export const sacrificialAnodeFeatures = [
  {
    icon: "/assets/images/icons/maintenance-free.svg",
    title: "Maintenance-Free Operation",
    description:
      "No power source required. No monitoring needed. Just install and let physics do the work. The anode sacrifices itself to protect your coil.",
  },
  {
    icon: "/assets/images/icons/marine-tech.svg",
    title: "Proven Marine Technology",
    description:
      "The same cathodic protection used to protect ships and offshore platforms for decades. Now adapted for HVAC coils with high-purity magnesium alloy.",
  },
  {
    icon: "/assets/images/icons/longevity.svg",
    title: "5-10 Year Service Life",
    description:
      "Depending on environmental conditions and coil size, our anodes provide years of continuous protection. Replacement is simple when the time comes.",
  },
];
```

---

### 5. `src/data/iccpFeatures.ts`

**Current Content**: ICCP features

**Update With** (from content doc - ICCP Device Features):

```typescript
export const iccpFeatures = [
  {
    icon: "/assets/images/icons/precise-control.svg",
    title: "Precise Control",
    description:
      "System adjusts current output based on environmental conditions. Tunable protection for different coil sizes and corrosion environments.",
  },
  {
    icon: "/assets/images/icons/status-indicators.svg",
    title: "Status Indicators",
    description:
      "Visual status indicators and diagnostics. Real-time monitoring ensures your system is always working optimally.",
  },
  {
    icon: "/assets/images/icons/precision.svg",
    title: "No Replacement Needed",
    description:
      "Variable current output ensures optimal protection efficiency. Unlike sacrificial anodes, ICCP systems don't wear out.",
  },
];
```

---

### 6. `src/data/footerLinks.ts`

**Current Content**: Effortel footer links

**Replace With** (from content doc - Global Footer):

```typescript
export const footerLinks = {
  description:
    "Marine-grade corrosion protection technology for HVAC systems. Using proven cathodic protection principles to extend equipment life.",

  sections: [
    {
      title: "Products",
      links: [
        { text: "Sacrificial Anode", href: "/solutions/mvno-launchpad" },
        { text: "ICCP Device", href: "/solutions/mno-mobile-network-operator" },
        { text: "Shop All Products", href: "/services" },
      ],
    },
    {
      title: "Learn",
      links: [
        { text: "How It Works", href: "/solutions/mvno-launchpad" }, // or /how-it-works
        { text: "FAQ", href: "/faq" }, // if created
        { text: "Blog", href: "/categories/blog" },
        { text: "Resources", href: "/categories/blog" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "About Us", href: "/about" },
        { text: "Contact", href: "/contact" },
        { text: "Terms of Service", href: "/legal/terms-of-use" },
        { text: "Privacy Policy", href: "/legal/privacy-policy" },
      ],
    },
  ],

  copyright: "© 2025 CoilShield. All rights reserved.",

  contact: {
    phone: "1-800-COILSHIELD",
    phoneHours: "Mon-Fri, 8AM-6PM EST",
    email: "support@coilshield.com",
    emailResponse: "Response within 24 hours",
  },
};
```

---

## Navigation Updates

### `src/components/layout/Nav.astro`

**Current Content**: Already has "How CoilShield Works" text

**Update Links** (from content doc recommendations):

```astro
Main Navigation: - Home → / - How It Works → /solutions/mvno-launchpad (or
/how-it-works if created) - Products → Dropdown - Sacrificial Anode →
/solutions/mvno-launchpad - ICCP Device → /solutions/mno-mobile-network-operator
- Shop All → /services - Learn → Dropdown - FAQ → /faq (if created) - Blog →
/categories/blog - Resources → /categories/blog - Contact → /contact
```

**Files to Edit**: `/src/components/layout/Nav.astro`

---

## Summary Checklist

### High Priority - Core Pages ✅

- [ ] **Homepage** (`index.astro`)
  - [ ] Update Hero with subheadline
  - [ ] Update BSSOSSSection with corrosion types
  - [ ] Review InterfaceSection
  - [ ] Update MVNOLaunchpadSection with installation steps
  - [ ] Review AwardsSection content
  - [ ] Review CTASection (already good)

- [ ] **Shop Page** (`services.astro`)
  - [ ] Update hero text
  - [ ] Add trust indicators
  - [ ] Add benefits section

- [ ] **Sacrificial Anode Page** (`solutions/mvno-launchpad.astro`)
  - [ ] Update all MVNO components with anode content
  - [ ] Update hero, bento, timeline, solutions, pretty image sections

- [ ] **ICCP Device Page** (`solutions/mno-mobile-network-operator.astro`)
  - [ ] Update all MNO components with ICCP content
  - [ ] Update hero, icon cards, OSSBSS, sticky cards, pretty image sections

### Medium Priority - Supporting Content

- [ ] **Navigation** (`Nav.astro`)
  - [ ] Update menu links and structure

- [ ] **Footer** (`Footer.astro`)
  - [ ] Update company description
  - [ ] Update footer links
  - [ ] Add CoilShield contact info

- [ ] **Contact Page** (`contact.astro`)
  - [ ] Update hero content
  - [ ] Add info cards
  - [ ] Update contact information

- [ ] **Blog Page** (`categories/blog.astro`)
  - [ ] Update hero
  - [ ] Update descriptions

### Lower Priority - Blog Articles

- [ ] **Blog Articles** (9 files in `/resources/`)
  - [ ] Replace each with corresponding CoilShield article content
  - [ ] Can be done one at a time

### Data Files

- [ ] **products.ts** - Update prices and features
- [ ] **benefits.ts** - Replace with corrosion types
- [ ] **howItWorksBenefits.ts** - Update with installation steps
- [ ] **sacrificialAnodeFeatures.ts** - Update features
- [ ] **iccpFeatures.ts** - Update ICCP features
- [ ] **footerLinks.ts** - Complete footer rewrite

---

## Pages We're NOT Creating

Per your requirements, we are **NOT creating**:

- ❌ FAQ page (no existing page to map to)
- ❌ "How It Works" detailed page (unless we repurpose about.astro)
- ❌ New blog article pages (using existing resource pages only)
- ❌ Any new components or sections

We are **ONLY**:

- ✅ Replacing text in existing pages
- ✅ Updating existing components
- ✅ Updating existing data files
- ✅ Using existing structure and layout

---

## Quick Start Guide

**To begin content replacement**:

1. **Start with Homepage**:
   - Edit `/src/components/hero/Hero.astro`
   - Edit `/src/components/sections/BSSOSSSection.astro`
   - Edit `/src/data/benefits.ts`
   - Test homepage

2. **Then Product Pages**:
   - Edit `/src/components/mvno/*.astro` files (Sacrificial Anode)
   - Edit `/src/components/mno/*.astro` files (ICCP Device)
   - Update corresponding data files

3. **Then Navigation & Footer**:
   - Edit `/src/components/layout/Nav.astro`
   - Edit `/src/components/layout/Footer.astro`
   - Edit `/src/data/footerLinks.ts`

4. **Finally Blog & Contact**:
   - Edit `/src/pages/categories/blog.astro`
   - Edit `/src/pages/contact.astro`
   - Replace blog articles one by one

---

**Document Version**: 1.0 (Simplified)
**Last Updated**: 2025-12-04
**Status**: Ready for Implementation
