# Animation Mapping Report

Generated: 2026-02-02 03:23:06 UTC

**Total Pages Analyzed**: 54

## Animation Types Summary

- **Rive Animations**: 118 total
- **SVG Elements with Animations**: 0 total
- **Scroll Triggers**: 611 total

## Timeline Scroll Effect (MVNO Launchpad)

### Timeline Elements

- `class="mvno__timeline"`
- `class="timeline__progress"`
- `class="timeline__progess-indiator"`

### Implementation Details

**Location**: `src/scripts/mvno-timeline-scroll.ts`

**How it works:**

1. Uses Motion Plus library's `scroll()` function
2. Horizontal scroll animation as user scrolls vertically
3. Cards wrapper translates horizontally based on scroll progress
4. Progress indicator (`timeline__progess-indiator`) updates width based on scroll
5. Uses sticky positioning on `.cards__sticky-wapper`
6. Scroll range: 160vw (viewport width \* 1.6)

**Key Selectors:**

- `.section.mvno_hero` - Container
- `.sticky__trigger` - Scroll trigger element
- `.cards__sticky-wapper` - Sticky wrapper
- `.cards__wrapper.is-items-holder` - Cards container
- `.cs__card.is_sticky-card` - Individual timeline cards
- `.mvno__timeline` - Timeline element
- `.timeline__progess-indiator` - Progress bar

## Stacked Card Effect (Home Page)

### Sticky Elements

- `class="sticky-card-overlay"`
- `class="sticky__card-wrap"`
- `class="sticky-card"`

### Implementation Details

**Location**: `src/scripts/sticky-cards.ts`

**How it works:**

1. Uses GSAP ScrollTrigger with scrub: 2
2. Each card has its own ScrollTrigger
3. As card enters viewport (top 70%), previous cards animate:
   - Previous card (index - 1): y: -1em, scale: 0.9, overlay opacity: 0.6
   - Card before that (index - 2): y: -2em, scale: 0.8, overlay opacity: 1.0
4. Cards stack with z-index layering
5. Overlays fade in to create depth effect

**Key Selectors:**

- `.sticky__card-wrap` - Container
- `.sticky-card` - Individual cards
- `.sticky-card-overlay` - Overlay for depth effect

## Rive Animations

**Pages with Rive animations**: 53

### about.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### book-a-meeting.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### career.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### case-studies.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### categories-blog.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### categories-news.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-airtel.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-carrefour-mobile.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-daily-telecom.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-equitel.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-melita.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-neibo.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-optima.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-orange.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-tele2.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-telenet.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-undo.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-unomobile.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-vodafone.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### clients-voo.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### contact.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### events.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### home.html

- **Count**: 16 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67fcd6723fc31467b9091cee_Home_hero-riv.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive-home-hero`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdea5fc6f62a25a5bf00_home___slider___billing.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabde92e7cba31540a8e35_home___slider___charging.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - ... and 13 more

### legal-cookie-policy.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### legal-privacy-policy.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### legal-terms-of-use.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### legal-whistleblowing-protection.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### products-ems-customer-management.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### products-ems-product-resource-management.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### products-ems-real-time-service-management-control.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### products-ems-third-party-integration.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### products-ems.html

- **Count**: 5 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67ed2478edc45f9d6824a0f1_home___stack___customers.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdfc4740322102620c37_home___stack___userinterface.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - ... and 2 more

### resources-accelerating-5g-rollouts-with-cutting-edge-oss-bss-systems.html

- **Count**: 3 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c95ffa75697a5dd5f1f77e_BlogNew.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-empowering-seamless-connectivity-the-future-of-oss-bss.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-esim-and-5g-a-game-changer-for-mvnos-mnos.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-esim-as-a-business-enabler-for-enterprises.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-esim-in-connected-vehicles-and-automotive-innovation.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-how-mnos-and-mvnos-are-teaming-up-to-drive-growth-innovation-in-telecom.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-how-to-choose-the-right-mvne-partner-essential-services-technologies-to-look-for.html

- **Count**: 3 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67d2d16ae9aa2b3d513ea5d4_ChoseBlog.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-lowering-mvno-customer-acquisition-cost-cac-with-madgicx-in-meta-ads.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-mvne-vs-mvna-vs-mvno-whats-the-difference-and-which-one-do-you-need.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-mvno-customer-acquisition-strategies-growth-hacking-mobile-users.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-mvno-mobile-virtual-network-operator-the-ultimate-guide-for-businesses.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-regulatory-developments-reshaping-mvnes-mvnos-mnos-key-trends-impacts.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-revolutionizing-telecom-with-next-gen-oss-bss-solutions.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-streamlining-esim-adoption-effortels-oss-bss-solutions-for-efficient-deployment.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-the-mvno-surge-a-decade-of-disrupting-telecoms-globally.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-the-rise-of-iot-focused-mvnos-how-smart-connectivity-is-reshaping-industries.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-the-role-of-ai-and-automation-in-modernizing-oss-bss.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### resources-top-10-countries-to-launch-an-mvno-in-2025.html

- **Count**: 3 Rive animations
  - URL: ``State Machine:`State Machine 1`Element:`div`with class`rive\_\_bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `hidden_rive`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### services.html

- **Count**: 1 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`

### solutions-mno-mobile-network-operator.html

- **Count**: 6 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c5dd31800336515002eea6_MNOHero.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento is-mno`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c9d945e4880914fa5214ce_MNO_animation.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento is-mno`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eac1ba6a5ca8511c744bd1_mno___bento___flexible.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - ... and 3 more

### solutions-mvno-launchpad.html

- **Count**: 6 Rive animations
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04b8befb8a3707dc96_home___bento___flexibility.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67cebd4b6d9817dfa246bb8a_shield.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eac1fc7c6c8c7a7e024642_mvno___bento___partnership.riv`
    State Machine: `State Machine 1`
    Element: `div` with class `rive__bento`
  - ... and 3 more

## SVG + Animation Interactions

**Pages with animated SVGs**: 0

### Common SVG Animation Patterns

1. **Rive Canvas with SVG-like rendering**
   - Uses `<canvas>` elements with `data-rive-*` attributes
   - Rive files (.riv) contain vector animations
   - State machines control animation states

2. **Inline SVG with data-trigger**
   - SVGs can have `data-trigger` attributes for scroll animations
   - Often used with GSAP ScrollTrigger

3. **SVG in navigation/icons**
   - Static SVGs for icons
   - Animated via CSS transforms or GSAP

## Animation Scripts Analysis

### `src/scripts/global-scripts.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: True
- Uses Rive: False
- Key selectors: [data-trigger=, [data-trigger=

### `src/scripts/globe.ts`

- Uses GSAP: True
- Uses ScrollTrigger: False
- Uses Motion: False
- Uses Rive: False
- Key selectors: .globe, .globe**container, .globe**tooltips svg, .map**info-wrapper, .map**overlay

### `src/scripts/hero-animation.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: heroAnimation

### `src/scripts/init-page-scripts-optimized.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: True
- Uses Rive: True
- Key selectors: [data-trigger], [data-hero], .swiper, canvas[data-rive], .nav\_\_inner

### `src/scripts/init-page-scripts.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: True
- Uses Rive: True
- Key selectors: .nav**inner, .nav**spr

### `src/scripts/lib-init-lazy.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False

### `src/scripts/lib-init.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False

### `src/scripts/logo-animation.ts`

- Uses GSAP: True
- Uses ScrollTrigger: False
- Uses Motion: False
- Uses Rive: False
- Animation functions: initLogoAnimation

### `src/scripts/motion-cursor.ts`

- Uses GSAP: False
- Uses ScrollTrigger: False
- Uses Motion: True
- Uses Rive: False
- Key selectors: .cursor**wrap, .custom**cursor, .custom\_\_cursor-img

### `src/scripts/mvno-timeline-scroll.ts`

- Uses GSAP: False
- Uses ScrollTrigger: False
- Uses Motion: True
- Uses Rive: False
- Animation functions: initMVNOTimelineHorizontalScroll

### `src/scripts/nav-modules.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Key selectors: .nav**wrapper, .floating**nav-wrapper, .nav**overlay, .floating**nav-modules-outter, .mobile_nav

### `src/scripts/sacrificial-anode-timeline-scroll.ts`

- Uses GSAP: False
- Uses ScrollTrigger: False
- Uses Motion: True
- Uses Rive: False
- Animation functions: initSacrificialAnodeTimelineHorizontalScroll

### `src/scripts/scroll-animations.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: initScrollAnimations

### `src/scripts/sliders.ts`

- Uses GSAP: True
- Uses ScrollTrigger: False
- Uses Motion: False
- Uses Rive: False
- Animation functions: setupTimelineSlider, setupICCPTimelineSlider

### `src/scripts/smooth-scroll.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False

### `src/scripts/sticky-cards.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: initStickyCards
- Key selectors: .sticky-card-overlay

### `src/scripts/text-animations.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: initTextAnimations, createScrollTrigger, headingAnimation

### `src/scripts/timeline-horizontal-scroll.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: initTimelineHorizontalScroll

### `src/scripts/utils.ts`

- Uses GSAP: True
- Uses ScrollTrigger: True
- Uses Motion: False
- Uses Rive: False
- Animation functions: cursorAnimations, animateElement, initScrollTriggers
- Key selectors: .warning-message

## Data Trigger Types

Common trigger values:

- `clip-in`: appears in 6 pages
- `clip-in-nb`: appears in 2 pages
- `close-nav`: appears in 53 pages
- `demo-form`: appears in 53 pages
- `demo-form-close`: appears in 53 pages
- `fade-in-small`: appears in 45 pages
- `job-close`: appears in 53 pages
- `job-opening`: appears in 53 pages
- `parallax-pure`: appears in 53 pages
- `speed-one`: appears in 53 pages
- `speed-two`: appears in 53 pages
- `stagger`: appears in 53 pages
- `stagger-smaller`: appears in 53 pages
- `stagger-subtitle`: appears in 28 pages
