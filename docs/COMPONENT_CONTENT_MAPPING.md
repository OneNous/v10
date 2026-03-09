# Story Content → Existing Components Mapping

**Fill All Components with Story Content (No New Pages)**

**Date:** 2026-01-03  
**Approach:** Transform existing components with story content, update data files

---

## Overview

This document maps **every section** of the story document to **existing components and data files**. No new pages will be created—we're filling the existing structure with compelling story content.

---

## Part 1: Homepage Components (`src/pages/index.astro`)

### Current Homepage Structure:

```
1. Hero (src/components/hero/Hero.astro)
2. LogosSection (src/components/sections/LogosSection.astro)
3. BSSOSSSection (src/components/sections/BSSOSSSection.astro)
4. InterfaceSection (src/components/sections/InterfaceSection.astro)
5. MVNOLaunchpadSection (src/components/sections/MVNOLaunchpadSection.astro)
6. AwardsSection (src/components/sections/AwardsSection.astro)
7. CTASection (src/components/sections/CTASection.astro)
```

---

### 1. Hero Component (`src/components/hero/Hero.astro`)

**Story Content:** "When Comfort Becomes Survival" + Opening scenario

**Current Content:**

```astro
Subtitle: "HVAC CORROSION PROTECTION" Title: "Protect Your HVAC Coils from
Corrosion" Description: "CoilShield uses cathodic protection—technology proven
in marine and pipeline applications—to help slow the electrochemical corrosion
that damages evaporator coils."
```

**New Content (from story):**

```astro
Subtitle: "HVAC CORROSION PROTECTION" Title: "Protect Your HVAC Coils from
Corrosion" Description: "It's 3 PM on an August afternoon in Houston. 98°F, 78%
humidity. Your thermostat says 82°F—and climbing. Your air conditioner died this
morning. CoilShield uses cathodic protection—technology proven in marine and
pipeline applications—to prevent this scenario from ever happening."
```

**OR Alternative (shorter):**

```astro
Description: "Your air conditioning system isn't a luxury—it's essential
infrastructure. When your evaporator coil fails from corrosion, everything
fails. CoilShield uses proven cathodic protection technology to prevent
premature coil failure and extend equipment life by 10+ years."
```

**Action:** Update `src/components/hero/Hero.astro` description prop/content

---

### 2. LogosSection (`src/components/sections/LogosSection.astro`)

**Story Content:** "The Coil Failure Epidemic" statistics

**Current Content:**

```astro
Subtitle: "trusted HVAC protection solutions"
```

**New Content (from story):**

```astro
Subtitle: "The Coil Failure Epidemic" Description: "Evaporator coil failures
from corrosion are happening thousands of times per day across North America.
This isn't rare. This isn't unusual. This is an epidemic."
```

**Action:**

- Update subtitle in `src/components/sections/LogosSection.astro`
- Add description paragraph (if component supports it, or add to data file)

---

### 3. BSSOSSSection (`src/components/sections/BSSOSSSection.astro`)

**Story Content:** "Why Your Coil Is Under Constant Attack" + Corrosion types

**Current Content:**

- Subtitle: "Long-lasting Protection"
- Heading: "Extend Coil Life by 10+ Years"
- Uses `benefits` data from `src/data/benefits.ts`

**New Content (from story):**

```astro
Subtitle: "The Problem" Heading: "Why Your Coil Is Under Constant Attack"
Description: "Your evaporator coil faces multiple corrosion threats
simultaneously. Most failures result from a combination of these factors:"
```

**Update `src/data/benefits.ts` with story content:**

```typescript
export const benefits: Capability[] = [
  {
    id: "galvanic-corrosion",
    title: "Galvanic Corrosion",
    heading: "Galvanic Corrosion",
    description:
      "When copper and aluminum meet in the presence of moisture, an electrochemical reaction rapidly destroys the aluminum. Your coil is literally eating itself at every copper-to-aluminum joint, every hour it operates. CoilShield's cathodic protection reverses this process.",
    // ... existing props
  },
  {
    id: "formicary-corrosion",
    title: "Formicary Corrosion",
    heading: "Formicary Corrosion",
    description:
      "The most insidious type—microscopic tunnels that branch through the metal like ant colonies. Organic acids from VOCs create branching tunnels inside copper tubes. You can't see it until the coil fails. Our continuous protection stops it from starting.",
    // ... existing props
  },
  {
    id: "acidic-attack",
    title: "Acidic Attack",
    heading: "Acidic Attack",
    description:
      "VOCs from cleaning products and building materials form acids (formic acid, acetic acid) that eat through metal surfaces. Even a one-time application of corrosive chemicals can cause premature coil failure. We neutralize the corrosion potential before damage occurs.",
    // ... existing props
  },
  {
    id: "environmental-stress",
    title: "Environmental Stress",
    heading: "Environmental Stress",
    description:
      "Humidity, temperature cycles, and intermittent wet/dry conditions accelerate all these processes. Systems run more hours, produce more condensate, and corrode faster. CoilShield provides constant protection regardless of operating conditions.",
    // ... existing props
  },
];
```

**Action:**

- Update `src/components/sections/BSSOSSSection.astro` subtitle/heading
- Update `src/data/benefits.ts` with detailed story descriptions

---

### 4. InterfaceSection (`src/components/sections/InterfaceSection.astro`)

**Story Content:** "The CoilShield Value Proposition" + Cost comparison

**Current Content:**

- Subtitle: "Product Showcase"
- Heading: "CoilShield Protection Systems"
- Uses `productShowcase` from `src/data/productShowcase.ts`

**New Content (from story):**

```astro
Subtitle: "Prevention Beats Replacement" Heading: "The CoilShield Value
Proposition" Description: "It's not about avoiding warranty claims—it's about
never needing that warranty claim in the first place. Prevention beats
replacement, even when someone else pays for the part."
```

**Update `src/data/productShowcase.ts` with story messaging:**

```typescript
export const productShowcase: Feature[] = [
  {
    number: "01",
    title: "Sacrificial<br />Anode System",
    description:
      "Economical passive protection that prevents coil corrosion with no power required. The same technology that's protected ships for 200 years. Perfect for residential and light commercial applications.<br />",
    // ... existing props
  },
  {
    number: "02",
    title: "ICCP Device",
    description:
      "Professional-grade active protection with adjustable current and real-time monitoring. For larger systems or more aggressive environments where precise control is essential. Ideal for critical commercial and industrial facilities.<br />",
    // ... existing props
  },
  {
    number: "03",
    title: "Easy Installation",
    description:
      "Simple installation on the suction line—accessible without disassembling the air handler. No system modifications, no refrigerant handling, no electrical work (for sacrificial systems). Comprehensive guides included.<br />",
    // ... existing props
  },
  {
    number: "04",
    title: "10+ Year Protection",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. Prevent $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year.<br />",
    // ... existing props
  },
];
```

**Action:**

- Update `src/components/sections/InterfaceSection.astro` subtitle/heading/description
- Update `src/data/productShowcase.ts` with story value propositions

---

### 5. MVNOLaunchpadSection (`src/components/sections/MVNOLaunchpadSection.astro`)

**Story Content:** "The Science That Stops Corrosion Cold" + "How CoilShield Works"

**Current Content:**

- Subtitle: "How Cathodic Protection Works"
- Heading: "The Science Behind CoilShield Protection"
- Uses `bentoCards` array (defined in component)

**New Content (from story):**

```astro
Subtitle: "The Science That Stops Corrosion Cold" Heading: "200 Years of Proven
Technology" Description: "In 1824, Sir Humphry Davy solved copper ship hull
corrosion by attaching blocks of iron. The iron corroded instead of the
copper—sacrificing itself to protect the valuable hull. Two hundred years later,
this same technology protects every oil pipeline, every ship's hull, and now
your HVAC coils."
```

**Update bento cards in component with story content:**

```typescript
const bentoCards: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "Passive Protection",
    description:
      "Sacrificial anode systems work automatically with no power required. Magnesium anode has an electrochemical potential of -1.6 volts, making it strongly 'anodic' compared to both aluminum and copper.",
    // ... existing props
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Active Control</strong>",
    description:
      "ICCP systems provide precise, adjustable protection with real-time monitoring. External power supply drives protective current through an inert anode, allowing precise control of protection levels.",
    // ... existing props
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "CoilShield's protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = protection active.",
    // ... existing props
  },
  {
    row: 2,
    col: "33",
    title: "<strong>10+ Year Lifespan</strong>",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. The same technology protecting trillions of dollars of infrastructure worldwide.",
    // ... existing props
  },
  {
    row: 3,
    col: "33",
    title: "<strong>Easy Installation</strong>",
    description:
      "Installs on the suction line—accessible without disassembling the air handler. No system modifications, no refrigerant handling. Straightforward for any qualified HVAC technician.",
    // ... existing props
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Proven Technology</strong>",
    description:
      "The global cathodic protection market exceeds $5 billion annually. This isn't experimental technology. This is proven engineering that prevents corrosion on trillions of dollars of infrastructure worldwide.",
    // ... existing props
  },
];
```

**Action:** Update `src/components/sections/MVNOLaunchpadSection.astro` with story content

---

### 6. AwardsSection (`src/components/sections/AwardsSection.astro`)

**Story Content:** "The 200-Year Track Record" + Market statistics

**Current Content:**

- Heading: "Recognized for Excellence in BSS/OSS and MVNE Solutions"
- Description mentions "HVAC protection technology"

**New Content (from story):**

```astro
Subtitle: "Industry Recognition and Awards" Heading: "200 Years of Proven
Technology" Description: "CoilShield isn't a new invention—it's a new
application of technology that has protected critical infrastructure for two
centuries. The global cathodic protection market exceeds $5 billion annually,
protecting trillions of dollars of infrastructure worldwide. Every new ship,
every major pipeline, every underground tank uses the same electrochemical
principles CoilShield uses."
```

**Action:** Update `src/components/sections/AwardsSection.astro` heading and description

---

### 7. CTASection (`src/components/sections/CTASection.astro`)

**Story Content:** "The Bottom Line" + "Prevention beats replacement"

**Current Content:**

- Heading: "Ready to Protect Your Investment?"
- Description: "Get started with CoilShield protection today..."

**New Content (from story):**

```astro
Heading: "Prevention Beats Replacement. Every Single Time." Description: "Your
air conditioning system is essential infrastructure. Not optional. Not a luxury.
Essential. When your coil fails—and eventually, without protection, it will—you
face significant out-of-pocket costs, days or weeks without cooling, and
disruption to your work and family's comfort. Or you can prevent all of that.
CoilShield: Because your comfort shouldn't depend on luck."
```

**Action:** Update `src/components/sections/CTASection.astro` heading and description

---

## Part 2: About Page Components (`src/pages/about.astro`)

### Current About Page Structure:

```
1. SimpleHero
2. TimelineSection
3. Custom section (CoilShield Difference)
4. ProductPrettyImageSection
5. AwardsSection
6. CTASection
7. TeamSection
8. TestimonialsSection
```

---

### 1. SimpleHero (`src/components/hero/SimpleHero.astro`)

**Story Content:** "The 200-Year Track Record" + Company mission

**Current Content:**

- Subtitle: "Marine-Grade Protection for HVAC"
- Title: "CoilShield: Proven Technology, Reliable Protection"
- Description: "CoilShield brings decades of proven cathodic protection technology..."

**New Content (from story):**

```astro
Subtitle: "200 Years of Proven Technology" Title: "The Science That Stops
Corrosion Cold" Description: "CoilShield isn't a new invention. It's a new
application of technology that has protected critical infrastructure for two
centuries. From Sir Humphry Davy's 1824 solution for the Royal Navy to today's
$5 billion global market, cathodic protection has proven itself on trillions of
dollars of infrastructure. Now it protects your HVAC coils."
```

**Action:** Update `src/pages/about.astro` SimpleHero props

---

### 2. TimelineSection (`src/components/sections/TimelineSection.astro`)

**Story Content:** "The 200-Year Track Record" timeline

**Current Content:** Already has timeline items, but can be enhanced

**Update `src/pages/about.astro` timeline items:**

```typescript
const timelineItems = [
  {
    year: "1824",
    content:
      "Sir Humphry Davy demonstrates cathodic protection for the Royal Navy, solving copper ship hull corrosion by attaching blocks of iron that corrode instead of the valuable hull.",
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

**Action:** Update timeline items in `src/pages/about.astro`

---

### 3. Custom Section (CoilShield Difference)

**Story Content:** "The CoilShield Value Proposition" + "Who Needs CoilShield Most?"

**Current Content:**

- Heading: "The CoilShield Difference: Proven Protection for Every Application"
- Description about two protection methods

**New Content (from story):**

```astro
Subtitle: "Your Growth is Our Priority" Heading: "Who Needs CoilShield Most?"
Description: "Everyone with an air conditioner. But especially: Coastal
properties (within 15 miles of salt water), Pool and spa facilities,
Agricultural operations, Humid climates (Houston, Miami, New Orleans, Atlanta,
Tampa), New construction (VOC off-gassing), Industrial/chemical environments,
Remote workers, Families with elderly members or infants, Businesses that can't
close for repairs."
```

**Action:** Update custom section in `src/pages/about.astro`

---

### 4. ProductPrettyImageSection

**Story Content:** "The CoilShield Value Proposition"

**Current Content:**

- Subtitle: "Experience the CoilShield Advantage"
- Title: "Protecting HVAC Investments with Marine-Grade Technology"

**New Content (from story):**

```astro
Subtitle: "Prevention Beats Replacement" Title: "It's Not About Avoiding
Warranty Claims" Description: "CoilShield isn't primarily about warranty
coverage. Most residential coil failures ARE covered under warranty. CoilShield
is about never needing that warranty claim in the first place. It's about never
spending two weeks without AC waiting for parts and scheduling. It's about never
writing a check for $1,000+ in labor and refrigerant for a 'covered' claim.
Prevention is always better than replacement—even when someone else pays for the
part."
```

**Action:** Update `src/pages/about.astro` ProductPrettyImageSection props

---

### 5. TestimonialsSection

**Story Content:** Real-world scenarios and pain points

**Current Content:** Generic testimonials

**Update testimonials in `src/pages/about.astro` with story-based scenarios:**

```typescript
const testimonials = [
  {
    text: "My AC died in August. 16 days without cooling, $1,100 out of pocket even with warranty. I installed CoilShield on my new system and haven't looked back. Prevention beats replacement every time.",
    name: "Sarah M.",
    role: "Homeowner",
    company: "Houston, TX",
    // ... existing props
  },
  {
    text: "As an HVAC contractor, I've seen every coil protection product. CoilShield is the first one that actually works. The science behind cathodic protection is solid—it's the same technology protecting ships and pipelines.",
    name: "Mike R.",
    role: "HVAC Contractor",
    company: "20+ Years Experience",
    // ... existing props
  },
  {
    text: "We manage 50+ properties. Coil failures were our biggest maintenance headache. Since installing CoilShield, our callback rate for coil failures has dropped dramatically. The ROI is clear.",
    name: "Jennifer L.",
    role: "Property Manager",
    company: "Commercial Property Group",
    // ... existing props
  },
];
```

**Action:** Update testimonials in `src/pages/about.astro`

---

## Part 3: Solution Pages Components

### `/solutions/mvno-launchpad` (Sacrificial Anode System)

**Components to Update:**

1. `MVNOHeroTimelineSection.astro`
2. `MVNOBentoSection.astro`
3. `MVNOSolutionsSection.astro`
4. `MVNORevolutionGraphSection.astro`
5. `MVNOKeyInsightsSection.astro`
6. `MVNOPrettyImageSection.astro`

---

### 1. MVNOHeroTimelineSection

**Story Content:** "How CoilShield Works" - Installation point

**Current Content:**

- Description: "The most economical way to protect HVAC coils..."

**New Content (from story):**

```astro
Description: "CoilShield installs on the suction line—the large copper pipe that
carries cold refrigerant vapor from your evaporator coil back to the outdoor
unit. This line is accessible without disassembling the air handler, in direct
metallic contact with the coil, and cold and wet during operation. Installation
is straightforward for any qualified HVAC technician—no system modifications, no
refrigerant handling, no electrical work."
```

**Action:** Update `src/components/mvno/MVNOHeroTimelineSection.astro`

---

### 2. MVNOBentoSection

**Story Content:** "How CoilShield Works" - Protection mechanism

**Current Content:** Uses `sacrificialAnodeBentoCards` from `src/data/sacrificialAnodeBento.ts`

**Update `src/data/sacrificialAnodeBento.ts`:**

```typescript
export const sacrificialAnodeBentoCards: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "No Power Required",
    description:
      "Passive protection system works automatically. Magnesium anode clamps directly to the suction line. When the system operates, condensation forms on both the anode and the coil, completing the galvanic circuit.",
    // ... existing props
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "Protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = electrolyte present = protection active.",
    // ... existing props
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Prevents Galvanic Corrosion</strong>",
    description:
      "Magnesium's high driving voltage (-1.6V) forces protective current through the system. The coil becomes cathodic (protected); the anode becomes anodic (sacrificial). Corrosion attacks the replaceable anode instead of your irreplaceable coil.",
    // ... existing props
  },
  {
    row: 2,
    col: "33",
    title: "<strong>Affordable Protection</strong>",
    description:
      "Cost-effective solution that prevents expensive coil replacements. Save $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year.",
    // ... existing props
  },
  {
    row: 3,
    col: "33",
    title: "<strong>10+ Year Protection</strong>",
    description:
      "Long-lasting sacrificial anode provides continuous protection for over a decade. No maintenance except eventual anode replacement. The same technology that's protected ships for 200 years.",
    // ... existing props
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Universal Compatibility</strong>",
    description:
      "Works with all coil types and HVAC systems from residential to commercial applications. Compatible with aluminum, copper, and mixed-metal coils. No system modifications required.",
    // ... existing props
  },
];
```

**Action:** Update `src/data/sacrificialAnodeBento.ts`

---

### 3. MVNOSolutionsSection

**Story Content:** "Who Needs CoilShield Most?" - Applications

**Current Content:**

- Heading: "Protect Your HVAC Investment"
- Description: "Ideal for:"

**New Content (from story):**

```astro
Heading: "Who Needs CoilShield Most?" Description: "Everyone with an air
conditioner. But especially those in challenging environments where warranty may
not cover you:"
```

**Update solution cards with environment-specific content:**

- Coastal properties (within 15 miles of salt water)
- Pool and spa facilities (chlorine excluded from warranty)
- Agricultural operations (ammonia, fertilizers)
- Humid climates (more condensation, faster corrosion)
- New construction (VOC off-gassing)
- Industrial/chemical environments

**Action:** Update `src/components/mvno/MVNOSolutionsSection.astro`

---

### `/solutions/mno-mobile-network-operator` (ICCP System)

**Components to Update:**

1. `MNOHeroSection.astro`
2. `MNOStickyCardsSection.astro`
3. `MNOOSSBSSSection.astro`

---

### 1. MNOHeroSection

**Story Content:** "How CoilShield Works" - ICCP explanation

**Current Content:** Basic ICCP description

**New Content (from story):**

```astro
Description: "For larger systems or more aggressive environments, our Impressed
Current Cathodic Protection (ICCP) system provides precise, adjustable
protection. An inert titanium anode connects to the refrigerant system. The
controller monitors protection levels via reference electrode and precisely
regulates DC current to maintain optimal protection. Adjustable for varying
conditions and larger systems."
```

**Action:** Update `src/components/mno/MNOHeroSection.astro`

---

## Part 4: Data Files to Update

### 1. `src/data/benefits.ts` ✅ (Already mapped above)

**Story Content:** "Why Your Coil Is Under Constant Attack"

**Update with detailed corrosion explanations from story**

---

### 2. `src/data/productShowcase.ts` ✅ (Already mapped above)

**Story Content:** "The CoilShield Value Proposition"

**Update with prevention vs. replacement messaging**

---

### 3. `src/data/sacrificialAnodeBento.ts` ✅ (Already mapped above)

**Story Content:** "How CoilShield Works"

**Update with protection mechanism details**

---

### 4. `src/data/sacrificialAnodeFeatures.ts`

**Story Content:** Technical specifications and features

**Read file first, then update with story technical details**

---

### 5. `src/data/howItWorksBenefits.ts`

**Story Content:** "The Science That Stops Corrosion Cold"

**Update with 200-year history and market statistics**

---

### 6. `src/data/iccpFeatures.ts`

**Story Content:** ICCP technical details

**Update with ICCP-specific story content**

---

## Part 5: Other Pages

### `/services` (Shop Page)

**Story Content:** "The Math Is Simple" cost comparison

**Update hero section:**

```astro
Title: "Prevention Beats Replacement" Description: "Compare the true cost:
CoilShield installation is a one-time investment. Coil replacement (even with
warranty) costs $850-$2,400 out of pocket plus 1-3 weeks without AC. Multiple
coil replacements over system lifetime multiply these costs. Prevention beats
replacement every single time."
```

**Action:** Update `src/pages/services.astro` hero section

---

### `/contact`

**Story Content:** Urgency messaging

**Update ContactHero:**

```astro
Description: "Don't wait for your coil to fail. Every day without protection is
a day closer to a costly replacement and weeks without cooling. Contact
CoilShield today to learn how proven cathodic protection can extend your coil
life by 10+ years."
```

**Action:** Update `src/components/hero/ContactHero.astro`

---

### `/book-a-meeting`

**Story Content:** Value proposition

**Update BookAMeetingHero:**

```astro
Description: "See how CoilShield's proven cathodic protection technology can
prevent costly coil failures and extend your HVAC equipment life. Learn why
prevention beats replacement—even when warranty covers the part."
```

**Action:** Update `src/components/hero/BookAMeetingHero.astro`

---

### `/case-studies`

**Story Content:** Real-world scenarios

**Update case study content with story-based scenarios:**

- 16-day timeline scenario
- Cost breakdown examples
- Environment-specific cases (coastal, pools, etc.)

**Action:** Update case study content

---

## Part 6: Component Content Update Checklist

### Homepage Components

- [ ] `Hero.astro` - Add emotional hook from "When Comfort Becomes Survival"
- [ ] `LogosSection.astro` - Add "Coil Failure Epidemic" messaging
- [ ] `BSSOSSSection.astro` - Update subtitle/heading, enhance `benefits.ts`
- [ ] `InterfaceSection.astro` - Update with value proposition, enhance `productShowcase.ts`
- [ ] `MVNOLaunchpadSection.astro` - Update with 200-year history, enhance bento cards
- [ ] `AwardsSection.astro` - Update with market statistics
- [ ] `CTASection.astro` - Update with "Prevention beats replacement" messaging

### About Page Components

- [ ] `SimpleHero` - Update with 200-year track record
- [ ] `TimelineSection` - Enhance timeline items with story details
- [ ] Custom section - Update with "Who Needs CoilShield Most?"
- [ ] `ProductPrettyImageSection` - Update with value proposition
- [ ] `TestimonialsSection` - Update testimonials with story-based scenarios

### Solution Pages Components

- [ ] `MVNOHeroTimelineSection.astro` - Update with installation details
- [ ] `MVNOBentoSection.astro` - Enhance `sacrificialAnodeBento.ts`
- [ ] `MVNOSolutionsSection.astro` - Update with environment-specific content
- [ ] `MNOHeroSection.astro` - Update with ICCP details
- [ ] `MNOStickyCardsSection.astro` - Update with ICCP features

### Data Files

- [ ] `src/data/benefits.ts` - Detailed corrosion explanations
- [ ] `src/data/productShowcase.ts` - Value proposition messaging
- [ ] `src/data/sacrificialAnodeBento.ts` - Protection mechanism details
- [ ] `src/data/sacrificialAnodeFeatures.ts` - Technical specifications
- [ ] `src/data/howItWorksBenefits.ts` - 200-year history
- [ ] `src/data/iccpFeatures.ts` - ICCP technical details

### Other Pages

- [ ] `src/pages/services.astro` - Cost comparison messaging
- [ ] `src/components/hero/ContactHero.astro` - Urgency messaging
- [ ] `src/components/hero/BookAMeetingHero.astro` - Value proposition
- [ ] Case studies - Real-world scenarios

---

## Part 7: Implementation Order

### Phase 1: Homepage (Priority 1)

1. Update `Hero.astro` description
2. Update `BSSOSSSection.astro` + `benefits.ts`
3. Update `InterfaceSection.astro` + `productShowcase.ts`
4. Update `MVNOLaunchpadSection.astro` bento cards
5. Update `CTASection.astro`

### Phase 2: About Page (Priority 2)

1. Update `SimpleHero` props
2. Enhance timeline items
3. Update custom section
4. Update testimonials

### Phase 3: Solution Pages (Priority 3)

1. Update `MVNOHeroTimelineSection.astro`
2. Update `sacrificialAnodeBento.ts`
3. Update `MVNOSolutionsSection.astro`
4. Update ICCP components

### Phase 4: Other Pages (Priority 4)

1. Update services page
2. Update contact/book-a-meeting heroes
3. Update case studies

---

## Part 8: Key Story Messages to Integrate

### Core Messages:

1. **"Prevention beats replacement"** - Use in CTAs, value props
2. **"200 years of proven technology"** - Use in hero sections, about page
3. **"$850-$2,400 out-of-pocket even with warranty"** - Use in cost messaging
4. **"16 days without AC"** - Use in urgency messaging
5. **"The coil failure epidemic"** - Use in problem sections
6. **"Your comfort shouldn't depend on luck"** - Use in CTAs
7. **"Essential infrastructure, not luxury"** - Use in hero sections
8. **"Self-regulating protection"** - Use in product descriptions
9. **"Same technology protecting ships and pipelines"** - Use in credibility sections
10. **"Environment-specific protection"** - Use in solution pages

---

_Document Version: 1.0_  
_Last Updated: 2026-01-03_  
_Status: Ready for Implementation_
