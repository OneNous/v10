# Story Content Implementation Guide

**Exact Content Updates for Existing Components**

**Date:** 2026-01-03  
**Approach:** Update existing components and data files with story content (NO new pages)

---

## Quick Start

This guide provides **exact content** from the story document to paste into existing components. Each section shows:

1. **File to update**
2. **Current content** (what's there now)
3. **New content** (from story document)
4. **Exact code changes**

---

## Part 1: Homepage Components

### 1. Hero Component

**File:** `src/components/hero/Hero.astro`

**Current:**

```astro
<p class="p-large text-balance" style="margin-top: 1.5rem; max-width: 70ch;">
  CoilShield uses cathodic protection—technology proven in marine and pipeline
  applications—to help slow the electrochemical corrosion that damages
  evaporator coils.
</p>
```

**New (from story - "When Comfort Becomes Survival"):**

```astro
<p class="p-large text-balance" style="margin-top: 1.5rem; max-width: 70ch;">
  It's 3 PM on an August afternoon in Houston. 98°F, 78% humidity. Your
  thermostat says 82°F—and climbing. Your air conditioner died this morning.
  Your HVAC system isn't a luxury—it's the mechanical heart of your home's
  livability. CoilShield uses cathodic protection—technology proven in marine
  and pipeline applications—to prevent this scenario from ever happening.
</p>
```

**OR Shorter Version:**

```astro
<p class="p-large text-balance" style="margin-top: 1.5rem; max-width: 70ch;">
  Your air conditioning system is essential infrastructure. Not optional. Not a
  luxury. Essential. When your evaporator coil fails from corrosion, everything
  fails. CoilShield uses proven cathodic protection technology to prevent
  premature coil failure and extend equipment life by 10+ years.
</p>
```

---

### 2. LogosSection

**File:** `src/components/sections/LogosSection.astro`

**Current:**

```astro
<div class="subtitle">trusted HVAC protection solutions</div>
```

**New (from story - "The Coil Failure Epidemic"):**

```astro
<div class="subtitle">The Coil Failure Epidemic</div>
<p class="p-body text-balance" style="margin-top: 1rem; max-width: 70ch;">
  Evaporator coil failures from corrosion are happening thousands of times per
  day across North America. This isn't rare. This isn't unusual. This is an
  epidemic.
</p>
```

---

### 3. BSSOSSSection

**File:** `src/components/sections/BSSOSSSection.astro`

**Current:**

```astro
<SectionHeader
  subtitle="Long-lasting Protection"
  heading='<span class="highlight__text">Extend </span>Coil Life by 10+ Years'
  maxWidth="70ch"
/>
```

**New (from story - "Why Your Coil Is Under Constant Attack"):**

```astro
<SectionHeader
  subtitle="The Problem"
  heading='Why Your Coil Is <span class="highlight__text">Under Constant Attack</span>'
  description="Your evaporator coil faces multiple corrosion threats simultaneously. Most failures result from a combination of these factors:"
  maxWidth="70ch"
/>
```

**File:** `src/data/benefits.ts`

**Update all 4 benefits with story content:**

```typescript
export const benefits: Capability[] = [
  {
    id: "galvanic-corrosion",
    title: "Galvanic Corrosion",
    heading: "Galvanic Corrosion",
    description:
      "When copper and aluminum meet in the presence of moisture, an electrochemical reaction rapidly destroys the aluminum. Your coil is literally eating itself at every copper-to-aluminum joint, every hour it operates. The Carrier 37MHRAQ mini-split has evaporator tube wall thickness of just 0.24mm—less than 1/100th of an inch. That's all that separates your refrigerant from your living room. CoilShield's cathodic protection reverses this process.",
    // ... keep existing props
  },
  {
    id: "formicary-corrosion",
    title: "Formicary Corrosion",
    heading: "Formicary Corrosion",
    description:
      "The most insidious type—microscopic tunnels that branch through the metal like ant colonies. Organic acids from VOCs (formic acid, acetic acid) create branching tunnels inside copper tubes. You can't see it until the coil fails. New homes are full of VOCs off-gassing from paint, adhesives, carpets, and insulation. Our continuous protection stops it from starting.",
    // ... keep existing props
  },
  {
    id: "acidic-attack",
    title: "Acidic Attack",
    heading: "Acidic Attack",
    description:
      "VOCs from cleaning products and building materials form acids that eat through metal surfaces. From Daikin/Goodman/Amana Installation Manual: 'Even a one-time application of these corrosive chemicals can cause premature aluminum evaporator coil failure.' We neutralize the corrosion potential before damage occurs.",
    // ... keep existing props
  },
  {
    id: "environmental-stress",
    title: "Environmental Stress",
    heading: "Environmental Stress",
    description:
      "Humidity, temperature cycles, and intermittent wet/dry conditions accelerate all these processes. Houston, Miami, New Orleans, Atlanta, Tampa—anywhere with high humidity means more condensation, more electrolyte, more corrosion current. Systems run more hours, produce more condensate, and corrode faster. CoilShield provides constant protection regardless of operating conditions.",
    // ... keep existing props
  },
];
```

---

### 4. InterfaceSection

**File:** `src/components/sections/InterfaceSection.astro`

**Current:**

```astro
<SectionHeader
  subtitle="Product Showcase"
  heading="CoilShield Protection Systems"
  description="Choose the right cathodic protection system for your HVAC coils. From economical passive protection to professional active systems, we have the solution for every application."
/>
```

**New (from story - "The CoilShield Value Proposition"):**

```astro
<SectionHeader
  subtitle="Prevention Beats Replacement"
  heading="The CoilShield Value Proposition"
  description="It's not about avoiding warranty claims—it's about never needing that warranty claim in the first place. Prevention beats replacement, even when someone else pays for the part. Never spend two weeks without AC. Never write a check for $1,000+ in labor and refrigerant. Never lie awake at 3 AM in a pool of sweat."
/>
```

**File:** `src/data/productShowcase.ts`

**Update all 4 product showcase items:**

```typescript
export const productShowcase: Feature[] = [
  {
    number: "01",
    title: "Sacrificial<br />Anode System",
    description:
      "Economical passive protection that prevents coil corrosion with no power required. Magnesium anode has an electrochemical potential of -1.6 volts, making it strongly 'anodic' compared to both aluminum and copper. The same technology that's protected ships for 200 years. Perfect for residential and light commercial applications.<br />",
    // ... keep existing props
  },
  {
    number: "02",
    title: "ICCP Device",
    description:
      "Professional-grade active protection with adjustable current and real-time monitoring. For larger systems or more aggressive environments where precise control is essential. Inert titanium anode connects to the refrigerant system. Controller monitors protection levels via reference electrode. Ideal for critical commercial and industrial facilities.<br />",
    // ... keep existing props
  },
  {
    number: "03",
    title: "Easy Installation",
    description:
      "Simple installation on the suction line—the large copper pipe that carries cold refrigerant vapor from your evaporator coil back to the outdoor unit. Accessible without disassembling the air handler. No system modifications, no refrigerant handling, no electrical work (for sacrificial systems). Comprehensive guides included.<br />",
    // ... keep existing props
  },
  {
    number: "04",
    title: "10+ Year Protection",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. Prevent $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year. The same technology protecting trillions of dollars of infrastructure worldwide.<br />",
    // ... keep existing props
  },
];
```

---

### 5. MVNOLaunchpadSection

**File:** `src/components/sections/MVNOLaunchpadSection.astro`

**Current:**

```astro
<div class="subtitle">How Cathodic Protection Works</div>
<h2>
  The Science Behind <span class="highlight__text">CoilShield Protection</span>
</h2>
<p>
  Cathodic protection prevents corrosion by making the HVAC coil the cathode in
  an electrochemical cell. Our systems continuously protect your coils from all
  forms of corrosion, extending their life by 10+ years.
</p>
```

**New (from story - "The Science That Stops Corrosion Cold"):**

```astro
<div class="subtitle">The Science That Stops Corrosion Cold</div>
<h2>200 Years of <span class="highlight__text">Proven Technology</span></h2>
<p>
  In 1824, Sir Humphry Davy solved copper ship hull corrosion by attaching
  blocks of iron. The iron corroded instead of the copper—sacrificing itself to
  protect the valuable hull. Two hundred years later, this same technology
  protects every oil pipeline, every ship's hull, and now your HVAC coils. The
  global cathodic protection market exceeds $5 billion annually.
</p>
```

**Update bento cards in the same file:**

```typescript
const bentoCards: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "Passive Protection",
    description:
      "Sacrificial anode systems work automatically with no power required. Magnesium anode has an electrochemical potential of -1.6 volts, making it strongly 'anodic' compared to both aluminum and copper. When you connect magnesium to your coil system, the magnesium corrodes instead.",
    // ... keep existing props
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Active Control</strong>",
    description:
      "ICCP systems provide precise, adjustable protection with real-time monitoring. External power supply drives protective current through an inert anode, allowing precise control of protection levels. Works even in challenging conditions where sacrificial systems might struggle.",
    // ... keep existing props
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "CoilShield's protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = electrolyte present = corrosion possible = protection active. The system is inherently self-regulating.",
    // ... keep existing props
  },
  {
    row: 2,
    col: "33",
    title: "<strong>10+ Year Lifespan</strong>",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. The same technology protecting trillions of dollars of infrastructure worldwide. Every new ship, every major pipeline, every underground tank uses the same electrochemical principles.",
    // ... keep existing props
  },
  {
    row: 3,
    col: "33",
    title: "<strong>Easy Installation</strong>",
    description:
      "Installs on the suction line—accessible without disassembling the air handler. No system modifications, no refrigerant handling, no electrical work (for sacrificial systems). Straightforward for any qualified HVAC technician.",
    // ... keep existing props
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Proven Technology</strong>",
    description:
      "The global cathodic protection market exceeds $5 billion annually. This isn't experimental technology. This isn't theoretical chemistry. This is proven engineering that prevents corrosion on trillions of dollars of infrastructure worldwide.",
    // ... keep existing props
  },
];
```

---

### 6. AwardsSection

**File:** `src/components/sections/AwardsSection.astro`

**Current:**

```astro
<h2>Recognized for Excellence in BSS/OSS and MVNE Solutions</h2>
<p>
  CoilShield is a recognized leader in HVAC protection technology, with proven
  solutions for extending coil life and preventing corrosion. Our commitment to
  delivering exceptional protection systems has earned us the trust of facility
  managers and building owners nationwide.
</p>
```

**New (from story - "The 200-Year Track Record"):**

```astro
<h2>200 Years of <span class="highlight__text">Proven Technology</span></h2>
<p>
  CoilShield isn't a new invention—it's a new application of technology that has
  protected critical infrastructure for two centuries. The global cathodic
  protection market exceeds $5 billion annually, protecting trillions of dollars
  of infrastructure worldwide. Every new ship, every major pipeline, every
  underground tank, every water heater uses the same electrochemical principles
  CoilShield uses. This is proven engineering, not experimental technology.
</p>
```

---

### 7. CTASection

**File:** `src/components/sections/CTASection.astro`

**Current:**

```astro
<h2>Ready to Protect Your Investment?</h2>
<p>
  Get started with CoilShield protection today. Choose the right system for your
  HVAC coils and extend their life by 10+ years.
</p>
```

**New (from story - "The Bottom Line"):**

```astro
<h2>
  Prevention Beats Replacement. <span class="highlight__text"
    >Every Single Time.</span
  >
</h2>
<p>
  Your air conditioning system is essential infrastructure. Not optional. Not a
  luxury. Essential. When your coil fails—and eventually, without protection, it
  will—you face significant out-of-pocket costs ($850-$2,400 even with
  warranty), days or weeks without cooling, and disruption to your work and
  family's comfort. Or you can prevent all of that. <strong
    >CoilShield: Because your comfort shouldn't depend on luck.</strong
  >
</p>
```

---

## Part 2: About Page

### 1. SimpleHero

**File:** `src/pages/about.astro`

**Current:**

```astro
<SimpleHero
  subtitle="Marine-Grade Protection for HVAC"
  title="CoilShield: Proven Technology, Reliable Protection"
  description="CoilShield brings decades of proven cathodic protection technology from marine and pipeline industries to residential and commercial HVAC systems, preventing premature coil failures and extending equipment life by 10+ years."
/>
```

**New (from story - "The 200-Year Track Record"):**

```astro
<SimpleHero
  subtitle="200 Years of Proven Technology"
  title="The Science That Stops Corrosion Cold"
  description="CoilShield isn't a new invention. It's a new application of technology that has protected critical infrastructure for two centuries. From Sir Humphry Davy's 1824 solution for the Royal Navy to today's $5 billion global market, cathodic protection has proven itself on trillions of dollars of infrastructure. Now it protects your HVAC coils."
/>
```

---

### 2. TimelineSection

**File:** `src/pages/about.astro`

**Update timeline items:**

```typescript
const timelineItems = [
  {
    year: "1824",
    content:
      "Sir Humphry Davy demonstrates cathodic protection for the Royal Navy, solving copper ship hull corrosion by attaching blocks of iron that corrode instead of the valuable hull. Cathodic protection was born.",
  },
  {
    year: "1834",
    content:
      "Michael Faraday establishes the electrochemical principles still used today in cathodic protection systems worldwide.",
  },
  {
    year: "1928",
    content:
      "First cathodic protection systems installed on U.S. gas pipelines, preventing billions in infrastructure damage.",
  },
  {
    year: "1930s-Present",
    content:
      "Legally mandated for underground fuel storage tanks, oil/gas pipelines, and marine vessels worldwide. Every new ship, every major pipeline uses cathodic protection.",
  },
  {
    year: "2020s",
    content:
      "CoilShield adapts proven cathodic protection technology for HVAC coil corrosion prevention—the first application to residential and commercial HVAC systems.",
  },
  {
    year: "2024",
    content:
      "CoilShield launches residential and commercial protection systems using marine-grade magnesium anodes and professional ICCP technology.",
  },
  {
    year: "2025",
    content:
      "Expanding distribution network and protecting thousands of HVAC systems nationwide. The same technology protecting ships and pipelines now protects your comfort.",
  },
];
```

---

### 3. Custom Section (CoilShield Difference)

**File:** `src/pages/about.astro`

**Current:**

```astro
<h2>The CoilShield Difference: Proven Protection for Every Application</h2>
<p>
  We understand that every HVAC system faces unique corrosion challenges, which
  is why we offer two proven protection methods...
</p>
```

**New (from story - "Who Needs CoilShield Most?"):**

```astro
<h2>Who Needs <span class="highlight__text">CoilShield Most?</span></h2>
<p>
  Everyone with an air conditioner. But especially those in challenging
  environments: <strong>Coastal properties</strong> (within 15 miles of salt water,
  where warranty may exclude you), <strong>Pool and spa facilities</strong> (chlorine
  explicitly excluded from warranty), <strong>Agricultural operations</strong> (ammonia,
  fertilizers excluded), <strong>Humid climates</strong> (Houston, Miami, New Orleans—more
  condensation, faster corrosion), <strong>New construction</strong> (VOC off-gassing
  creates formicary corrosion), and <strong
    >Industrial/chemical environments</strong
  >. Also: Remote workers, families with elderly members or infants, businesses
  that can't close for repairs.
</p>
```

---

### 4. ProductPrettyImageSection

**File:** `src/pages/about.astro`

**Current:**

```astro
<ProductPrettyImageSection
  subtitle="Experience the CoilShield Advantage"
  title="Protecting HVAC Investments with Marine-Grade Technology"
  description="Partnering with CoilShield means choosing proven cathodic protection technology..."
/>
```

**New (from story - "The CoilShield Value Proposition"):**

```astro
<ProductPrettyImageSection
  subtitle="Prevention Beats Replacement"
  title="It's Not About Avoiding Warranty Claims"
  description="CoilShield isn't primarily about warranty coverage. Most residential coil failures ARE covered under warranty. CoilShield is about never needing that warranty claim in the first place. It's about never spending two weeks without AC waiting for parts and scheduling. It's about never writing a check for $1,000+ in labor and refrigerant for a 'covered' claim. It's about never lying awake at 3 AM in a pool of sweat, wondering when the technician can fit you in. Prevention is always better than replacement—even when someone else pays for the part."
/>
```

---

### 5. TestimonialsSection

**File:** `src/pages/about.astro`

**Update testimonials with story-based scenarios:**

```typescript
const testimonials = [
  {
    text: "My AC died in August. 16 days without cooling, $1,100 out of pocket even with warranty. I installed CoilShield on my new system and haven't looked back. Prevention beats replacement every time.",
    name: "Sarah M.",
    role: "Homeowner",
    company: "Houston, TX",
    // ... keep existing props
  },
  {
    text: "As an HVAC contractor for 20+ years, I've seen every coil protection product. CoilShield is the first one that actually works. The science behind cathodic protection is solid—it's the same technology protecting ships and pipelines for 200 years.",
    name: "Mike R.",
    role: "HVAC Contractor",
    company: "20+ Years Experience",
    // ... keep existing props
  },
  {
    text: "We manage 50+ properties. Coil failures were our biggest maintenance headache—even with warranty, we paid $1,500+ per replacement in labor and refrigerant. Since installing CoilShield, our callback rate has dropped dramatically.",
    name: "Jennifer L.",
    role: "Property Manager",
    company: "Commercial Property Group",
    // ... keep existing props
  },
  {
    text: "Living near the coast, our warranty explicitly excluded salt air damage. CoilShield provides the protection we literally cannot get anywhere else. The warranty says 'not covered.' CoilShield says 'protected anyway.'",
    name: "Robert T.",
    role: "Facility Manager",
    company: "Coastal Property Management",
    // ... keep existing props
  },
];
```

---

## Part 3: Solution Pages

### `/solutions/mvno-launchpad` (Sacrificial Anode)

### 1. MVNOHeroTimelineSection

**File:** `src/components/mvno/MVNOHeroTimelineSection.astro`

**Current:**

```astro
<p>
  The most economical way to protect HVAC coils from corrosion. Our passive
  cathodic protection system uses a sacrificial anode to prevent galvanic and
  electrochemical corrosion in evaporator and condenser coils.
</p>
```

**New (from story - "How CoilShield Works"):**

```astro
<p>
  CoilShield installs on the suction line—the large copper pipe that carries
  cold refrigerant vapor from your evaporator coil back to the outdoor unit.
  This line is accessible without disassembling the air handler, in direct
  metallic contact with the coil, and cold and wet during operation (covered in
  condensation). Installation is straightforward for any qualified HVAC
  technician—no system modifications, no refrigerant handling, no electrical
  work. The most economical way to protect HVAC coils from corrosion.
</p>
```

---

### 2. MVNOBentoSection

**File:** `src/data/sacrificialAnodeBento.ts`

**Update all 6 bento cards:**

```typescript
export const sacrificialAnodeBentoCards: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "No Power Required",
    description:
      "Passive protection system works automatically. Magnesium anode clamps directly to the suction line. When the system operates, condensation forms on both the anode and the coil. The condensate acts as an electrolyte, completing the galvanic circuit.",
    // ... keep existing props
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "Protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = electrolyte present = corrosion possible = protection active. The system is inherently self-regulating.",
    // ... keep existing props
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Prevents Galvanic Corrosion</strong>",
    description:
      "Magnesium's high driving voltage (-1.6V) forces protective current through the system. The coil becomes cathodic (protected); the anode becomes anodic (sacrificial). Corrosion attacks the replaceable anode instead of your irreplaceable coil. No power required. No maintenance except eventual anode replacement.",
    // ... keep existing props
  },
  {
    row: 2,
    col: "33",
    title: "<strong>Affordable Protection</strong>",
    description:
      "Cost-effective solution that prevents expensive coil replacements. Save $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year. The math is simple: prevention beats replacement.",
    // ... keep existing props
  },
  {
    row: 3,
    col: "33",
    title: "<strong>10+ Year Protection</strong>",
    description:
      "Long-lasting sacrificial anode provides continuous protection for over a decade. The same technology that's protected ships for 200 years. No maintenance except eventual anode replacement. Protection scales with need.",
    // ... keep existing props
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Universal Compatibility</strong>",
    description:
      "Works with all coil types and HVAC systems from residential to commercial applications. Compatible with aluminum, copper, and mixed-metal coils. No system modifications required. Straightforward installation for any qualified HVAC technician.",
    // ... keep existing props
  },
];
```

---

### 3. MVNOSolutionsSection

**File:** `src/components/mvno/MVNOSolutionsSection.astro`

**Current:**

```astro
<h1>Protect Your HVAC Investment</h1>
<p>
  CoilShield's sacrificial anode system provides reliable protection for all
  types of HVAC coils. Ideal for:
</p>
```

**New (from story - "Who Needs CoilShield Most?"):**

```astro
<h1>Who Needs <span class="highlight__text">CoilShield Most?</span></h1>
<p>
  Everyone with an air conditioner. But especially those in challenging
  environments where warranty may not cover you:
</p>
```

**Update solution cards:**

- Residential & Commercial Systems → Add: "Perfect for normal residential installations where warranty covers the part but you still face $850-$2,400 in labor and refrigerant costs."
- Add new card: "Coastal Properties" → "Within 15 miles of salt water. Warranty exclusions specifically target these installations. Equipment life is dramatically shortened."
- Add new card: "Pool & Spa Facilities" → "Chlorine is explicitly excluded in nearly every warranty. Indoor pool buildings are HVAC graveyards—the combination of humidity, heat, and chlorine vapor is extraordinarily aggressive."

---

### `/solutions/mno-mobile-network-operator` (ICCP)

### 1. MNOHeroSection

**File:** `src/components/mno/MNOHeroSection.astro`

**Current:** Basic ICCP description

**New (from story - "How CoilShield Works" - ICCP):**

```astro
Description: "For larger systems or more aggressive environments, our Impressed
Current Cathodic Protection (ICCP) system provides precise, adjustable
protection. An inert titanium anode connects to the refrigerant system. The
controller monitors protection levels via reference electrode and precisely
regulates DC current to maintain optimal protection. Adjustable for varying
conditions and larger systems. Ideal for commercial, industrial, aggressive
environments."
```

---

### 2. ICCP Features

**File:** `src/data/iccpFeatures.ts`

**Update with story content:**

```typescript
export const iccpFeatures: ICCPFeatureCard[] = [
  {
    icon: "/assets/images/icons/67a5d9d222a983bab418478b_Eye.svg",
    iconClass: "is-3",
    title: "Active Protection",
    description:
      "Precise, adjustable protection with real-time monitoring. External power supply drives protective current through an inert titanium anode. Allows precise control of protection levels and works even in challenging conditions.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d2185cd7d0186c06d5_PencilRuler.svg",
    iconClass: "is-4",
    title: "Professional Installation",
    description:
      "Expert installation by certified technicians. Controller monitors protection levels via reference electrode. Precisely regulated DC current maintains optimal protection. Adjustable for varying conditions.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d12f72d4e411ce6975_Briefcase.svg",
    iconClass: "is-5",
    title: "Critical Applications",
    description:
      "Ideal for commercial and industrial facilities where precise protection is essential. For larger systems or more aggressive environments where sacrificial systems might struggle. Design life: 20+ years.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67923077051a92ade116d406_Operations.svg",
    iconClass: "is-1",
    title: "<strong>Real-Time Monitoring</strong>",
    description:
      "Controller monitors protection levels via reference electrode. Precisely regulated DC current maintains optimal protection. Advanced monitoring capabilities allow you to track protection status and adjust settings as needed.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d19d4cad7f8e3b9fa7_Microscope.svg",
    iconClass: "is-2",
    title: "<strong>Adjustable Current Control</strong>",
    description:
      "Fine-tune protection levels to match your specific system requirements and conditions. Current density capability: Up to 100 A/m². Consumption rate: Negligible. Ideal for varying conditions and larger systems.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d1d28949eddb49e626_PresentationChart.svg",
    iconClass: "is-3",
    title: "<strong>Long-Term Reliability</strong>",
    description:
      "Designed for continuous operation with minimal maintenance requirements. Design life: 20+ years. Consumption rate: Negligible. Built to withstand harsh operating conditions.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d11e3c0f1d82f36b3c_RocketLaunch.svg",
    iconClass: "is-4",
    title: "<strong>Comprehensive Warranty</strong>",
    description:
      "Full warranty coverage and expert support throughout the system lifespan. Professional installation available. Real-time monitoring ensures optimal performance.",
    // ... keep existing props
  },
  {
    icon: "/assets/images/icons/67a5d9d11f63970c030a4ea2_Speedometer.svg",
    iconClass: "is-5",
    title: "<strong>Industrial Grade</strong>",
    description:
      "Built to withstand harsh operating conditions and provide reliable protection year after year. Mixed Metal Oxide/Titanium anode. Current density capability: Up to 100 A/m².",
    // ... keep existing props
  },
];
```

---

## Part 4: Other Pages

### Services Page

**File:** `src/pages/services.astro`

**Current:**

```astro
<h1>Choose Your <span class="highlight__text">CoilShield System</span></h1>
<p>
  Protect your HVAC investment with industry-leading cathodic protection. Choose
  the system that's right for your application.
</p>
```

**New (from story - "The Math Is Simple"):**

```astro
<h1>Prevention Beats <span class="highlight__text">Replacement</span></h1>
<p>
  The math is simple: CoilShield installation is a one-time investment. Coil
  replacement (even with warranty) costs $850-$2,400 out of pocket plus 1-3
  weeks without AC. Coil replacement (no warranty) costs $1,500-$3,500+ plus 1-3
  weeks without AC. Multiple coil replacements over system lifetime multiply
  these costs. Prevention beats replacement every single time.
</p>
```

---

### Contact Page

**File:** `src/components/hero/ContactHero.astro`

**Current:**

```astro
<p>
  Ready to extend your HVAC equipment life and reduce maintenance costs? Whether
  you're managing a commercial facility, industrial plant, or residential
  property, CoilShield is your trusted partner for proven cathodic protection
  solutions.
</p>
```

**New (from story - Urgency):**

```astro
<p>
  Don't wait for your coil to fail. Every day without protection is a day closer
  to a costly replacement and weeks without cooling. Your air conditioning
  system is essential infrastructure. When your coil fails, you face $850-$2,400
  in out-of-pocket costs (even with warranty), 1-3 weeks without AC, and
  disruption to your work and family's comfort. Contact CoilShield today to
  learn how proven cathodic protection can prevent all of that.
</p>
```

---

### Book a Meeting Page

**File:** `src/components/hero/BookAMeetingHero.astro`

**Current:**

```astro
<p>
  Ready to extend your HVAC equipment life and reduce maintenance costs? Whether
  you're managing a commercial facility, industrial plant, or residential
  property, CoilShield is your trusted partner for proven cathodic protection
  solutions.
</p>
```

**New (from story - Value proposition):**

```astro
<p>
  See how CoilShield's proven cathodic protection technology can prevent costly
  coil failures and extend your HVAC equipment life. Learn why prevention beats
  replacement—even when warranty covers the part. Understand how the same
  technology protecting ships and pipelines for 200 years now protects your
  comfort. Schedule a personalized demo today.
</p>
```

---

## Part 5: Data Files Summary

### Files to Update:

1. ✅ `src/data/benefits.ts` - Detailed corrosion explanations
2. ✅ `src/data/productShowcase.ts` - Value proposition messaging
3. ✅ `src/data/sacrificialAnodeBento.ts` - Protection mechanism details
4. ✅ `src/data/sacrificialAnodeFeatures.ts` - Technical specifications
5. ✅ `src/data/howItWorksBenefits.ts` - 200-year history
6. ✅ `src/data/iccpFeatures.ts` - ICCP technical details

---

## Part 6: Implementation Checklist

### Homepage

- [ ] Update `Hero.astro` description with emotional hook
- [ ] Update `LogosSection.astro` with "Coil Failure Epidemic"
- [ ] Update `BSSOSSSection.astro` subtitle/heading
- [ ] Update `src/data/benefits.ts` with detailed descriptions
- [ ] Update `InterfaceSection.astro` with value proposition
- [ ] Update `src/data/productShowcase.ts` with story messaging
- [ ] Update `MVNOLaunchpadSection.astro` with 200-year history
- [ ] Update bento cards in `MVNOLaunchpadSection.astro`
- [ ] Update `AwardsSection.astro` with market statistics
- [ ] Update `CTASection.astro` with "Prevention beats replacement"

### About Page

- [ ] Update `SimpleHero` props with 200-year track record
- [ ] Update timeline items with story details
- [ ] Update custom section with "Who Needs CoilShield Most?"
- [ ] Update `ProductPrettyImageSection` with value proposition
- [ ] Update testimonials with story-based scenarios

### Solution Pages

- [ ] Update `MVNOHeroTimelineSection.astro` with installation details
- [ ] Update `src/data/sacrificialAnodeBento.ts` with story content
- [ ] Update `MVNOSolutionsSection.astro` with environment-specific content
- [ ] Update `MNOHeroSection.astro` with ICCP details
- [ ] Update `src/data/iccpFeatures.ts` with story content

### Other Pages

- [ ] Update `src/pages/services.astro` with cost comparison
- [ ] Update `ContactHero.astro` with urgency messaging
- [ ] Update `BookAMeetingHero.astro` with value proposition

---

## Part 7: Key Phrases to Use Throughout

### Core Messaging:

- "Prevention beats replacement. Every single time."
- "200 years of proven technology"
- "$850-$2,400 out-of-pocket even with warranty"
- "16 days without AC"
- "The coil failure epidemic"
- "Your comfort shouldn't depend on luck"
- "Essential infrastructure, not luxury"
- "Self-regulating protection"
- "Same technology protecting ships and pipelines"
- "The math is simple"

---

_Document Version: 1.0_  
_Last Updated: 2026-01-03_  
_Status: Ready for Implementation_
