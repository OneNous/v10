# CoilShield Site Map and Page Inventory

Generated: 2026-02-02 02:58 UTC

## Global Site Configuration

- Config: `src/config/site.ts`
- Content collections: `src/content/config.ts`

## Layouts

- Base layout: `src/layouts/BaseLayout.astro`
- Contact layout: `src/layouts/ContactLayout.astro`

## Global Navigation

- Source: `src/components/layout/Nav.astro`
- Unique links in nav: 22
  - `/`
  - `/account/sign-in`
  - `/cart`
  - `/case-studies`
  - `/categories/blog`
  - `/faq`
  - `/legal/cookie-policy`
  - `/products/ems`
  - `/products/ems/customer-management`
  - `/products/ems/maintenance`
  - `/products/ems/product-resource-management`
  - `/products/ems/real-time-service-management-control`
  - `/products/ems/third-party-integration`
  - `/resources/how-coilshield-works`
  - `/resources/prevention-beats-replacement`
  - `/shop`
  - `/solutions/iccp-device`
  - `/solutions/sacrificial-anode`
  - `https://www.facebook.com/CoilShield`
  - `https://www.linkedin.com/company/coilshield`
  - `https://www.linkedin.com/company/coilshield/posts/?feedView=all`
  - `https://x.com/CoilShield`

## Global Footer

- Source: `src/components/layout/Footer.astro`
- Footer links data: `src/data/footerLinks.ts`

## Global Scripts & Animations

- Init entry: `src/scripts/init-page-scripts-optimized.ts`
- Script modules:
  - `src/scripts/calendly.ts`
  - `src/scripts/global-scripts.ts`
  - `src/scripts/globe.ts`
  - `src/scripts/hero-animation.ts`
  - `src/scripts/init-page-scripts-optimized.ts`
  - `src/scripts/init-page-scripts.ts`
  - `src/scripts/lib-init-lazy.ts`
  - `src/scripts/lib-init.ts`
  - `src/scripts/logo-animation.ts`
  - `src/scripts/motion-cursor.ts`
  - `src/scripts/mvno-timeline-scroll.ts`
  - `src/scripts/nav-modules.ts`
  - `src/scripts/page-init-browser.ts`
  - `src/scripts/page-init-client.ts`
  - `src/scripts/rive-init.ts`
  - `src/scripts/sacrificial-anode-timeline-scroll.ts`
  - `src/scripts/scramble-text.ts`
  - `src/scripts/scroll-animations.ts`
  - `src/scripts/shop-product-card.ts`
  - `src/scripts/shopify-cart.ts`
  - `src/scripts/sliders.ts`
  - `src/scripts/smooth-scroll.ts`
  - `src/scripts/sticky-cards.ts`
  - `src/scripts/text-animations.ts`
  - `src/scripts/timeline-horizontal-scroll.ts`
  - `src/scripts/utils.ts`

## Pages

### /404

- File: `src/pages/404.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Page Not Found

### /about

- File: `src/pages/about.astro`
- Component/section usage:
  - `AwardsSection` → `src/components/sections/AwardsSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `Footer` → `src/components/layout/Footer.astro`
  - `Nav` → `src/components/layout/Nav.astro`
  - `ProductPrettyImageSection` → `src/components/product/ProductPrettyImageSection.astro`
  - `SimpleHero` → `src/components/hero/SimpleHero.astro`
  - `TimelineSection` → `src/components/sections/TimelineSection.astro`
- Inline headings:
  - `h2` The CoilShield Difference: Proven Protection for Every Application

### /book-a-meeting

- File: `src/pages/book-a-meeting.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BookAMeetingHero` → `src/components/hero/BookAMeetingHero.astro`
  - `OfficesSection` → `src/components/sections/OfficesSection.astro`

### /cart

- File: `src/pages/cart.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Your Cart

### /case-studies

- File: `src/pages/case-studies.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `CaseStudiesGrid` → `src/components/blog/CaseStudiesGrid.astro`
  - `PartnerLogosSection` → `src/components/sections/PartnerLogosSection.astro`
  - `ResourceTabs` → `src/components/blog/ResourceTabs.astro`
  - `TestimonialsSection` → `src/components/sections/TestimonialsSection.astro`
- Inline headings:
  - `h1` Customer Reviews & Success Stories

### /categories/blog

- File: `src/pages/categories/blog.astro`
- Layout: `BaseLayout`
- Content imports:
  - `{ getCollection }` from `astro:content`
- Utility imports:
  - `{ getThumbnailForSlug }` from `@utils/thumbnailMap`
- Component/section usage:
  - `BaseLayout`
  - `BlogHeroSlider` → `src/components/blog/BlogHeroSlider.astro`
  - `BlogListingSection` → `src/components/blog/BlogListingSection.astro`
  - `ResourceTabs` → `src/components/blog/ResourceTabs.astro`

### /categories/news

- File: `src/pages/categories/news.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogHeroSlider` → `src/components/blog/BlogHeroSlider.astro`
  - `BlogListingSection` → `src/components/blog/BlogListingSection.astro`
  - `ResourceTabs` → `src/components/blog/ResourceTabs.astro`
- Inline headings:
  - `h1` CoilShield News & Updates

### /clients/agricultural-operation

- File: `src/pages/clients/agricultural-operation.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/coastal-facility

- File: `src/pages/clients/coastal-facility.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/commercial-portfolio

- File: `src/pages/clients/commercial-portfolio.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/data-center

- File: `src/pages/clients/data-center.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/healthcare-facility

- File: `src/pages/clients/healthcare-facility.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/hotel-chain

- File: `src/pages/clients/hotel-chain.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/houston-residential

- File: `src/pages/clients/houston-residential.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/hvac-contractor

- File: `src/pages/clients/hvac-contractor.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/indoor-pool-facility

- File: `src/pages/clients/indoor-pool-facility.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/manufacturing-facility

- File: `src/pages/clients/manufacturing-facility.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/multi-unit-complex

- File: `src/pages/clients/multi-unit-complex.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/new-construction

- File: `src/pages/clients/new-construction.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/restaurant-chain

- File: `src/pages/clients/restaurant-chain.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /clients/school-district

- File: `src/pages/clients/school-district.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`

### /contact

- File: `src/pages/contact.astro`
- Layout: `ContactLayout`
- Component/section usage:
  - `ContactLayout`

### /faq

- File: `src/pages/faq.astro`
- Layout: `BaseLayout`
- Data imports:
  - `{ faqs, faqCategories }` from `@data/faq`
- Component/section usage:
  - `BaseLayout`
  - `SimpleHero` → `src/components/hero/SimpleHero.astro`
- Inline headings:
  - `h2` Quick Navigation
  - `h2` {categoryData.name}
  - `h2` Still have questions? We're here to help.
  - `h3` {faq.question}

### /

- File: `src/pages/index.astro`
- Layout: `BaseLayout`
- Home content rendered via `BaseLayout` when `showHomeContent` is true
- Component/section usage:
  - `BaseLayout`

### /legal/cookie-policy

- File: `src/pages/legal/cookie-policy.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Cookie policy
  - `h2` What are Cookies?
  - `h2` How We Use Cookies
  - `h2` Types of Cookies We Use
  - `h2` Managing Cookies
  - `h2` Contact Us

### /legal/privacy-policy

- File: `src/pages/legal/privacy-policy.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Privacy policy
  - `h2` Information We Collect
  - `h2` How We Use Your Information
  - `h2` Information Sharing
  - `h2` Data Security
  - `h2` Your Rights
  - `h2` Contact Us

### /legal/terms-of-use

- File: `src/pages/legal/terms-of-use.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Terms of use
  - `h2` Acceptance of Terms
  - `h2` Use License
  - `h2` Restrictions
  - `h2` Disclaimer
  - `h2` Limitations
  - `h2` Revisions
  - `h2` Contact Us

### /products/ems/customer-management

- File: `src/pages/products/ems/customer-management.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `IconCardsSection` → `src/components/sections/IconCardsSection.astro`
  - `ProductDetailHero` → `src/components/hero/ProductDetailHero.astro`

### /products/ems/maintenance

- File: `src/pages/products/ems/maintenance.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `IconCardsSection` → `src/components/sections/IconCardsSection.astro`
  - `ProductDetailHero` → `src/components/hero/ProductDetailHero.astro`

### /products/ems/product-resource-management

- File: `src/pages/products/ems/product-resource-management.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `IconCardsSection` → `src/components/sections/IconCardsSection.astro`
  - `ProductDetailHero` → `src/components/hero/ProductDetailHero.astro`

### /products/ems/real-time-service-management-control

- File: `src/pages/products/ems/real-time-service-management-control.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `IconCardsSection` → `src/components/sections/IconCardsSection.astro`
  - `ProductDetailHero` → `src/components/hero/ProductDetailHero.astro`

### /products/ems/third-party-integration

- File: `src/pages/products/ems/third-party-integration.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `IconCardsSection` → `src/components/sections/IconCardsSection.astro`
  - `ProductDetailHero` → `src/components/hero/ProductDetailHero.astro`

### /products/ems

- File: `src/pages/products/ems.astro`
- Layout: `BaseLayout`
- Data imports:
  - `{ products }` from `@data/products`
- Component/section usage:
  - `BaseLayout`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `SimpleHero` → `src/components/hero/SimpleHero.astro`
- Inline headings:
  - `h3` {product.name}

### /resources/[...slug]

- File: `src/pages/resources/[...slug].astro`
- Layout: `BaseLayout`
- Content imports:
  - `{ getCollection }` from `astro:content`
- Component/section usage:
  - `BaseLayout`
  - `BlogContentSection` → `src/components/blog/BlogContentSection.astro`
  - `CaseStudyHero` → `src/components/blog/CaseStudyHero.astro`
  - `Content`

### /rss.xml

- File: `src/pages/rss.xml.ts`

### /shop/[handle]

- File: `src/pages/shop/[handle].astro`
- Layout: `BaseLayout`
- Data imports:
  - `{ products as staticProducts }` from `@data/products`
- Utility imports:
  - `{ getShopifyProductByHandle, getShopifyProducts, isShopifyConfigured }` from `@utils/shopify`
- Component/section usage:
  - `BaseLayout`
  - `ShopProductDetail` → `src/components/shop/ShopProductDetail.astro`
- Inline headings:
  - `h1` Product not found

### /shop

- File: `src/pages/shop.astro`
- Layout: `BaseLayout`
- Data imports:
  - `{ products }` from `@data/products`
- Utility imports:
  - `{ getShopifyProducts, isShopifyConfigured }` from `@utils/shopify`
- Component/section usage:
  - `BaseLayout`
  - `MainCollection` → `src/components/shop/MainCollection.astro`

### /sitemap

- File: `src/pages/sitemap.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `BaseLayout`
- Inline headings:
  - `h1` Sitemap
  - `h2` {section}

### /solutions/iccp-device

- File: `src/pages/solutions/iccp-device.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `AwardsSection` → `src/components/sections/AwardsSection.astro`
  - `BaseLayout`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `ICCPBentoSection` → `src/components/iccp/ICCPBentoSection.astro`
  - `ICCPHeroSection` → `src/components/iccp/ICCPHeroSection.astro`
  - `ICCPIconCardsSection` → `src/components/iccp/ICCPIconCardsSection.astro`
  - `ICCPPrettyImageSection` → `src/components/iccp/ICCPPrettyImageSection.astro`
  - `ICCPPrettySliderSection` → `src/components/iccp/ICCPPrettySliderSection.astro`
  - `ICCPStickyCardsSection` → `src/components/iccp/ICCPStickyCardsSection.astro`
  - `ICCPSystemSection` → `src/components/iccp/ICCPSystemSection.astro`
  - `ICCPTimelineSection` → `src/components/iccp/ICCPTimelineSection.astro`

### /solutions/sacrificial-anode

- File: `src/pages/solutions/sacrificial-anode.astro`
- Layout: `BaseLayout`
- Component/section usage:
  - `AwardsSection` → `src/components/sections/AwardsSection.astro`
  - `BaseLayout`
  - `CTASection` → `src/components/sections/CTASection.astro`
  - `SacrificialAnodeBentoSection` → `src/components/sacrificial-anode/SacrificialAnodeBentoSection.astro`
  - `SacrificialAnodeHeroTimelineSection` → `src/components/sacrificial-anode/SacrificialAnodeHeroTimelineSection.astro`
  - `SacrificialAnodeKeyInsightsSection` → `src/components/sacrificial-anode/SacrificialAnodeKeyInsightsSection.astro`
  - `SacrificialAnodePrettyImageSection` → `src/components/sacrificial-anode/SacrificialAnodePrettyImageSection.astro`
  - `SacrificialAnodeRevolutionGraphSection` → `src/components/sacrificial-anode/SacrificialAnodeRevolutionGraphSection.astro`
  - `SacrificialAnodeSolutionsSection` → `src/components/sacrificial-anode/SacrificialAnodeSolutionsSection.astro`

## Resource Content (Markdown Collection)

- Directory: `src/content/resources`

### /resources/agricultural-hvac-protection

- File: `src/content/resources/agricultural-hvac-protection.md`
- title: Agricultural HVAC Protection: When Ammonia and Fertilizers Destroy Your System
- description: Livestock facilities generate ammonia. Fertilizer storage releases corrosive vapors. These environments are explicitly excluded from warranty coverage. CoilShield provides protection when manufacturers say 'not covered.'
- publishDate: 2025-03-15
- readTime: 7
- tags: ["Agricultural", "Warranty", "Commercial"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Agricultural Operations Face Unique Challenges
  - Manufacturer Warranty Exclusions
  - Why Agricultural Environments Are So Aggressive
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/coastal-hvac-protection

- File: `src/content/resources/coastal-hvac-protection.md`
- title: Coastal HVAC Protection: When Warranty Doesn't Cover Salt Air Damage
- description: If you live within 15 miles of salt water, your HVAC warranty may explicitly exclude salt air damage. CoilShield provides the protection you literally cannot get anywhere else when manufacturers say 'not covered.'
- publishDate: 2025-03-05
- readTime: 8
- tags: ["Coastal", "Warranty", "Environment"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Salt Air Doesn't Stop at the Beach
  - Manufacturer Warranty Exclusions
  - Why Coastal Environments Are So Aggressive
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/extending-hvac-equipment-life

- File: `src/content/resources/extending-hvac-equipment-life.md`
- title: Extending HVAC Equipment Life: How CoilShield Adds 10+ Years of Protection
- description: CoilShield's cathodic protection systems extend HVAC coil life by 10+ years, preventing costly replacements and avoiding weeks without cooling. Learn how proven technology protects your investment.
- publishDate: 2025-03-30
- readTime: 8
- tags: ["Equipment Life", "Protection", "Benefits"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - 10+ Years of Continuous Protection
  - How CoilShield Extends Equipment Life
  - The Financial Benefits
  - Proven Technology
  - Self-Regulating Protection
  - Universal Compatibility
  - Prevention Beats Replacement

### /resources/how-coilshield-works

- File: `src/content/resources/how-coilshield-works.md`
- title: How CoilShield Works: Installation and Protection Mechanism Explained
- description: CoilShield installs on the suction line—accessible without disassembling the air handler. Learn how our sacrificial anode and ICCP systems provide continuous protection against all forms of corrosion.
- publishDate: 2025-02-10
- readTime: 9
- tags: ["Installation", "How It Works", "Protection"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The Installation Point
  - Sacrificial Anode System: How It Works
  - ICCP System: Professional Active Protection
  - Self-Regulating Protection
  - Universal Compatibility
  - 10+ Year Protection

### /resources/hvac-corrosion-in-humid-climates

- File: `src/content/resources/hvac-corrosion-in-humid-climates.md`
- title: HVAC Corrosion in Humid Climates: Why More Condensation Means Faster Failure
- description: Houston, Miami, New Orleans, Atlanta, Tampa—anywhere with high humidity means more condensation, more electrolyte, more corrosion current. Systems run more hours, produce more condensate, and corrode faster.
- publishDate: 2025-03-25
- readTime: 7
- tags: ["Humid Climates", "Environment", "Corrosion"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Humidity Accelerates Corrosion
  - Why Humid Climates Are More Aggressive
  - The Chemistry of High Humidity
  - Real-World Impact
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/iccp-vs-sacrificial-anode

- File: `src/content/resources/iccp-vs-sacrificial-anode.md`
- title: ICCP vs Sacrificial Anode: Choosing the Right CoilShield Protection System
- description: CoilShield offers two proven protection methods: economical sacrificial anode systems for residential applications, and professional ICCP systems for commercial and industrial facilities. Learn which system is right for your application.
- publishDate: 2025-03-01
- readTime: 10
- tags: ["ICCP", "Sacrificial Anode", "Comparison"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Two Proven Protection Methods
  - Sacrificial Anode System: Economical Passive Protection
  - ICCP Device: Professional Active Protection
  - Which System Is Right for You?
  - Both Systems Provide Proven Protection

### /resources/industrial-hvac-protection

- File: `src/content/resources/industrial-hvac-protection.md`
- title: Industrial HVAC Protection: When Chemical Exposure Destroys Your System
- description: Any commercial or industrial setting with chemical exposure—manufacturing facilities, water treatment plants, laboratories—falls outside warranty protection. CoilShield provides protection when manufacturers say 'not covered.'
- publishDate: 2025-04-05
- readTime: 7
- tags: ["Industrial", "Commercial", "Warranty"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Industrial Environments Face Unique Challenges
  - Manufacturer Warranty Exclusions
  - Why Industrial Environments Are So Aggressive
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/manufacturer-corrosion-warnings

- File: `src/content/resources/manufacturer-corrosion-warnings.md`
- title: Manufacturer Corrosion Warnings: What HVAC OEMs Say About Coil Failure
- description: Every major HVAC manufacturer either explicitly warns about corrosion in their installation manuals or excludes corrosive environments from warranty coverage. This comprehensive guide documents all manufacturer warnings and warranty exclusions.
- publishDate: 2025-02-20
- readTime: 12
- tags: ["Warranty", "Manufacturers", "Corrosion", "Installation Manuals"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Manufacturers Know Corrosion Is a Problem
  - Installation Manual Warnings
  - Warranty Exclusions: The Universal Gap
  - The Contradiction
  - CoilShield's Solution

### /resources/new-construction-and-vocs

- File: `src/content/resources/new-construction-and-vocs.md`
- title: New Construction and VOCs: How Formicary Corrosion Destroys HVAC Coils
- description: New homes are full of volatile organic compounds off-gassing from paint, adhesives, carpets, and insulation. These compounds include formic acid and acetic acid—drivers of formicary corrosion that creates microscopic tunnels through copper tubing.
- publishDate: 2025-03-20
- readTime: 8
- tags: ["New Construction", "VOCs", "Formicary Corrosion"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The Hidden Threat in New Homes
  - What Is Formicary Corrosion?
  - Why New Construction Is Vulnerable
  - Spray Foam Insulation: The Hidden Corrosion Accelerator
  - The Invisible Threat
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/pool-and-spa-facility-protection

- File: `src/content/resources/pool-and-spa-facility-protection.md`
- title: Pool and Spa Facility Protection: When Chlorine Destroys Your HVAC System
- description: Indoor pool buildings are HVAC graveyards. The combination of high humidity, elevated temperatures, and chlorine vapor is extraordinarily aggressive—and explicitly excluded from warranty coverage. CoilShield provides protection when warranty doesn't.
- publishDate: 2025-03-10
- readTime: 7
- tags: ["Pools", "Chlorine", "Commercial"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Indoor Pools Are HVAC Graveyards
  - Manufacturer Warranty Exclusions
  - Why Pool Environments Are So Aggressive
  - The CoilShield Solution
  - Prevention Beats Replacement

### /resources/prevention-beats-replacement

- File: `src/content/resources/prevention-beats-replacement.md`
- title: Prevention Beats Replacement: The CoilShield Value Proposition
- description: It's not about avoiding warranty claims—it's about never needing that warranty claim in the first place. Prevention beats replacement, even when someone else pays for the part. Never spend two weeks without AC.
- publishDate: 2025-02-20
- readTime: 8
- tags: ["Value Proposition", "Prevention", "Cost"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - It's Not About Avoiding Warranty Claims
  - The Math Is Simple
  - For Challenging Environments: Real Protection When You Have None
  - For Contractors: Stop the Callback Cycle
  - The Bottom Line

### /resources/the-coil-failure-epidemic

- File: `src/content/resources/the-coil-failure-epidemic.md`
- title: The Coil Failure Epidemic: Why Thousands of HVAC Coils Fail Daily
- description: Evaporator coil failures from corrosion are happening thousands of times per day across North America. This isn't rare. This isn't unusual. This is an epidemic.
- publishDate: 2025-01-20
- readTime: 7
- tags: ["Coil Failure", "Corrosion", "HVAC Protection"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - An Epidemic Hiding in Plain Sight
  - Why Modern Coils Are Vulnerable
  - How Thin Is the Line Between Working and Leaking?
  - The Chemistry of Cooling
  - Multiple Corrosion Threats
  - The Solution: Proven Protection Technology

### /resources/the-real-cost-of-coil-failure

- File: `src/content/resources/the-real-cost-of-coil-failure.md`
- title: The Real Cost of Coil Failure: Dollars, Days, and Disruption
- description: The real cost of coil failure isn't just the invoice. It's the days without cooling, the disruption to work and family, and the risk to vulnerable household members. Learn why prevention beats replacement every time.
- publishDate: 2025-04-01
- readTime: 9
- tags: ["Cost", "Failure", "Prevention"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The Real Cost Isn't Dollars—It's Days
  - The 16-Day Timeline
  - The Human Cost
  - The Financial Cost
  - Prevention Beats Replacement

### /resources/the-science-that-stops-corrosion-cold

- File: `src/content/resources/the-science-that-stops-corrosion-cold.md`
- title: The Science That Stops Corrosion Cold: 200 Years of Proven Technology
- description: In 1824, Sir Humphry Davy solved copper ship hull corrosion by attaching blocks of iron. Two hundred years later, this same technology protects your HVAC coils. Learn how cathodic protection works and why it's proven on trillions of dollars of infrastructure.
- publishDate: 2025-02-05
- readTime: 10
- tags: ["Cathodic Protection", "Science", "Technology"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The 200-Year Solution
  - How It Works
  - Sacrificial Anode Method
  - Impressed Current Cathodic Protection (ICCP)
  - The 200-Year Track Record
  - Self-Regulating Protection
  - Proven on Trillions of Dollars of Infrastructure

### /resources/understanding-galvanic-corrosion

- File: `src/content/resources/understanding-galvanic-corrosion.md`
- title: Understanding Galvanic Corrosion: The Hidden Threat to Your HVAC Coils
- description: When copper and aluminum meet in the presence of moisture, an electrochemical reaction rapidly destroys the aluminum. Learn how galvanic corrosion works and why modern HVAC coils are particularly vulnerable.
- publishDate: 2025-02-25
- readTime: 9
- tags: ["Galvanic Corrosion", "Chemistry", "HVAC"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The Galvanic Cell in Your Air Handler
  - How Galvanic Corrosion Works
  - The Condensate Electrolyte
  - How Thin Is the Line?
  - The Solution: Cathodic Protection
  - Prevention Beats Replacement

### /resources/warranty-reality-what-coverage-actually-means

- File: `src/content/resources/warranty-reality-what-coverage-actually-means.md`
- title: But My Warranty Covers That... Right? The Reality of HVAC Warranty Coverage
- description: For most normal residential installations, manufacturers DO honor warranty claims for coil failures. But here's what warranty coverage actually means in practice—and why you'll still pay $850-$2,400 out of pocket.
- publishDate: 2025-01-25
- readTime: 10
- tags: ["Warranty", "Cost", "HVAC Protection"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - The Warranty Promise vs. Reality
  - What Warranty Typically Covers
  - What Warranty Typically Does NOT Cover
  - The 16-Day Timeline
  - The Universal Warranty Gap
  - When Warranty Doesn't Cover You At All
  - The Bottom Line
  - Prevention Beats Replacement

### /resources/when-comfort-becomes-survival

- File: `src/content/resources/when-comfort-becomes-survival.md`
- title: When Comfort Becomes Survival: The Real Cost of HVAC Failure
- description: It's 3 PM on an August afternoon in Houston. 98°F, 78% humidity. Your thermostat says 82°F—and climbing. Your air conditioner died this morning. This isn't just discomfort—it's dangerous.
- publishDate: 2025-01-15
- readTime: 8
- tags: ["HVAC Protection", "Coil Failure", "Emergency"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - When Your AC Dies in August
  - This Isn't Discomfort—It's Dangerous
  - The Real-World Timeline of Coil Failure
  - The Cost Isn't Just Dollars—It's Days
  - Prevention Beats Replacement

### /resources/who-needs-coilshield-most

- File: `src/content/resources/who-needs-coilshield-most.md`
- title: Who Needs CoilShield Most? Environment-Specific Protection Guide
- description: Everyone with an air conditioner needs CoilShield. But especially those in challenging environments where warranty may not cover you: coastal properties, pool facilities, agricultural operations, humid climates, new construction, and industrial settings.
- publishDate: 2025-02-15
- readTime: 11
- tags: ["Environments", "Warranty", "Protection"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Everyone With an Air Conditioner
  - Especially: Challenging Environments
  - Especially: Anyone Who Values Their Time and Comfort
  - The Bottom Line

### /resources/why-your-coil-is-under-constant-attack

- File: `src/content/resources/why-your-coil-is-under-constant-attack.md`
- title: Why Your Coil Is Under Constant Attack: Understanding HVAC Corrosion
- description: Your evaporator coil faces multiple corrosion threats simultaneously. Most failures result from a combination of these factors. Learn about galvanic corrosion, formicary corrosion, acidic attack, and environmental stress.
- publishDate: 2025-02-01
- readTime: 12
- tags: ["Corrosion", "Galvanic Corrosion", "HVAC Protection"]
- category: blog
- thumbnailColor: #e32429
- draft: false
- Headings:
  - Your Coil Is Under Constant Attack
  - The Chemistry of Cooling
  - The Galvanic Corrosion Problem
  - How Thin Is the Line Between Working and Leaking?
  - Formicary Corrosion: The Invisible Threat
  - The Aluminum Vulnerability
  - Environmental Stress
  - The Solution: Cathodic Protection
