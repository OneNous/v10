# CLAUDE_REFERENCE.md - Detailed Project Reference

Extended reference material for the CoilShield website project. For critical rules and quick-start info, see the root [CLAUDE.md](/CLAUDE.md).

---

## Full Directory Structure

```
v10/
├── astro.config.mjs            # Astro configuration
├── tailwind.config.cjs         # Tailwind theme (CSS variables, spacing, colors)
├── tsconfig.json               # TypeScript paths and compiler options
├── lighthouserc.js             # Lighthouse CI performance thresholds
├── package.json                # Dependencies and scripts
├── .env.example                # Environment variable template
│
├── public/                     # Static assets (served as-is)
│   └── assets/
│       ├── fonts/              # Web fonts
│       └── images/             # Static images
│
├── src/
│   ├── components/             # 96 Astro components
│   │   ├── blog/               # Blog/resource components (7)
│   │   ├── hero/               # Hero section variants (6)
│   │   ├── iccp/               # ICCP device solution components (11)
│   │   ├── layout/             # Nav, Footer (2)
│   │   ├── mno/                # MNO solution components (8)
│   │   ├── mvno/               # MVNO solution components (8)
│   │   ├── product/            # Product-specific components (3)
│   │   ├── sacrificial-anode/  # Sacrificial anode solution components (8)
│   │   ├── sections/           # Reusable page sections (13)
│   │   ├── shared/             # Generic UI components (12)
│   │   └── shop/               # Shopify shop components (14, includes blocks/)
│   │
│   ├── config/                 # Site config, constants, webflow page IDs (3 files)
│   ├── constants/              # Animation constants, breakpoints (3 files)
│   ├── content/                # Content collections
│   │   ├── config.ts           # Zod schemas for content collections
│   │   └── resources/          # 19 markdown resource articles
│   │
│   ├── data/                   # Static data files (16 TypeScript files)
│   │   ├── bentoCards.ts       # Bento card data
│   │   ├── benefits.ts         # Benefits data
│   │   ├── capabilities.ts     # Capabilities listing
│   │   ├── clients.ts          # Client case study data
│   │   ├── faq.ts              # FAQ content
│   │   ├── features.ts         # Feature definitions
│   │   ├── footerLinks.ts      # Footer navigation links
│   │   ├── howItWorksBenefits.ts
│   │   ├── iccpBentoCards.ts   # ICCP bento card data
│   │   ├── iccpFeatures.ts     # ICCP feature definitions
│   │   ├── mvnoTimeline.ts     # MVNO timeline data
│   │   ├── productShowcase.ts  # Product showcase data
│   │   ├── products.ts         # Product catalog data
│   │   ├── sacrificialAnodeBento.ts
│   │   ├── sacrificialAnodeFeatures.ts
│   │   └── sacrificialAnodeTimeline.ts
│   │
│   ├── layouts/                # Page layouts
│   │   ├── BaseLayout.astro    # Main layout wrapper (most pages)
│   │   └── ContactLayout.astro # Contact page layout
│   │
│   ├── pages/                  # 53 pages (file-based routing)
│   │   ├── index.astro         # Home page
│   │   ├── 404.astro           # Not found page
│   │   ├── about.astro
│   │   ├── book-a-meeting.astro
│   │   ├── cart.astro          # Shopping cart
│   │   ├── case-studies.astro
│   │   ├── contact.astro
│   │   ├── faq.astro
│   │   ├── shop.astro          # Shop landing page
│   │   ├── sitemap.astro
│   │   ├── categories/         # Blog/News category pages (2)
│   │   ├── clients/            # Client case studies (28 pages)
│   │   ├── legal/              # Privacy, cookie, terms (3)
│   │   ├── products/           # EMS product + 5 sub-pages (6)
│   │   ├── resources/          # Dynamic route [...slug].astro
│   │   ├── shop/               # Dynamic route [handle].astro
│   │   └── solutions/          # Sacrificial Anode, ICCP Device (2)
│   │
│   ├── scripts/                # 25 client-side TypeScript files
│   │   ├── global-scripts.ts   # Global initialization
│   │   ├── hero-animation.ts   # Hero animations
│   │   ├── nav-modules.ts      # Navigation behavior
│   │   ├── scroll-animations.ts # Scroll-triggered animations
│   │   ├── smooth-scroll.ts    # Lenis smooth scroll
│   │   ├── text-animations.ts  # Text animation effects
│   │   ├── sliders.ts          # Swiper sliders
│   │   ├── sticky-cards.ts     # Sticky card scroll effects
│   │   ├── rive-init.ts        # Rive animation init
│   │   ├── globe.ts            # 3D globe visualization
│   │   ├── shopify-cart.ts     # Shopify cart logic
│   │   ├── shop-product-card.ts # Product card interactions
│   │   └── ...                 # + 13 more (timeline, motion, scramble, etc.)
│   │
│   ├── styles/                 # 17 CSS files
│   │   ├── global.css          # Global styles
│   │   ├── variables.css       # CSS custom properties / design tokens
│   │   ├── custom.css          # Project-specific overrides
│   │   ├── accessibility.css   # Accessibility styles
│   │   ├── contact.css         # Contact page styles
│   │   ├── forms.css           # Form styles
│   │   ├── print.css           # Print styles
│   │   ├── webflow-framework.css  # Webflow base framework (~310KB) - DO NOT MODIFY
│   │   ├── webflow-custom.css     # Webflow custom classes - DO NOT MODIFY
│   │   ├── webflow-pages.css      # Webflow page styles - DO NOT MODIFY
│   │   ├── webflow-nav.css        # Navigation styles
│   │   ├── webflow-mobile-nav.css # Mobile navigation
│   │   ├── webflow-animations.css # Animation definitions
│   │   └── utilities/          # Utility CSS (components, layout, spacing, index)
│   │
│   ├── templates/              # Page templates
│   │   ├── ClientPage.astro    # Template for client case study pages
│   │   └── ProductPage.astro   # Template for product pages
│   │
│   ├── types/                  # TypeScript type definitions (7 files)
│   └── utils/                  # Utility functions (13 files + 6 test files)
│       ├── animations.ts       # Animation utilities
│       ├── content.ts          # Content helpers
│       ├── forms.ts            # Form utilities
│       ├── images.ts           # Image helpers
│       ├── imageOptimization.ts # Image optimization
│       ├── logger.ts           # Logger (use instead of console.log)
│       ├── navigation.ts       # Navigation utilities
│       ├── scriptLoader.ts     # Lazy script loading
│       ├── shopify.ts          # Shopify storefront API client
│       ├── thumbnailMap.ts     # Thumbnail mapping
│       ├── ui.ts               # UI utilities
│       └── index.ts            # Barrel exports
│
├── tests/                      # E2E tests
│   └── e2e/                    # Playwright tests (4 files)
│       ├── all-pages.spec.ts
│       ├── responsiveness.spec.ts
│       ├── smoke.spec.ts
│       └── user-stories.spec.ts
│
├── data/                       # Analysis/mapping JSON data (11 files)
│   ├── asset-mapping.json
│   ├── component-html-comparison.json
│   ├── content-comparison.json
│   ├── css-selector-overlaps.json
│   ├── detailed-content-differences.json
│   ├── image-svg-sizing-review.json
│   ├── meta-tag-issues.json
│   ├── missing-sections-about.json
│   ├── reference-content-extract.json
│   ├── reference-inline-style-audit.json
│   └── section-comparison-results.json
│
├── docs/                       # Documentation
│   ├── audits/                 # Technical audits (9 files)
│   ├── plans/                  # Planning docs (10 files)
│   ├── reports/                # Review reports including PAGE_REVIEWS/
│   ├── reviews/                # Code reviews
│   ├── summaries/              # Summary documents
│   ├── reference-html/         # Reference HTML files from Webflow
│   └── *.md                    # Implementation guides, checklists, etc.
│
└── scripts/                    # Build/migration/analysis scripts (11 files)
    ├── download-assets.js
    ├── migrate-resources.js
    ├── update-image-references.js
    ├── vitest-register.cjs     # Vitest module registration
    └── ...                     # + analysis scripts (Python, CJS)
```

---

## Page Inventory (53 pages)

### Core Pages (10)

| Page           | File                             |
| -------------- | -------------------------------- |
| Home           | `src/pages/index.astro`          |
| 404            | `src/pages/404.astro`            |
| About          | `src/pages/about.astro`          |
| Contact        | `src/pages/contact.astro`        |
| Case Studies   | `src/pages/case-studies.astro`   |
| Book a Meeting | `src/pages/book-a-meeting.astro` |
| FAQ            | `src/pages/faq.astro`            |
| Cart           | `src/pages/cart.astro`           |
| Shop           | `src/pages/shop.astro`           |
| Sitemap        | `src/pages/sitemap.astro`        |

### Client Pages (28)

**Telecom Clients (14):** Airtel, Carrefour Mobile, Daily Telecom, Equitel, Melita, Neibo, Optima, Orange, Tele2, Telenet, Undo, Unomobile, Vodafone, Voo

**HVAC/Industry Clients (14):** Agricultural Operation, Coastal Facility, Commercial Portfolio, Data Center, Healthcare Facility, Houston Residential, Hotel Chain, HVAC Contractor, Indoor Pool Facility, Manufacturing Facility, Multi-unit Complex, New Construction, Restaurant Chain, School District

### Product Pages (6)

| Page                    | File                                                                |
| ----------------------- | ------------------------------------------------------------------- |
| EMS (main)              | `src/pages/products/ems.astro`                                      |
| Customer Management     | `src/pages/products/ems/customer-management.astro`                  |
| Maintenance             | `src/pages/products/ems/maintenance.astro`                          |
| Product Resource Mgmt   | `src/pages/products/ems/product-resource-management.astro`          |
| Real-time Service Mgmt  | `src/pages/products/ems/real-time-service-management-control.astro` |
| Third-party Integration | `src/pages/products/ems/third-party-integration.astro`              |

### Solution Pages (2)

- Sacrificial Anode: `src/pages/solutions/sacrificial-anode.astro`
- ICCP Device: `src/pages/solutions/iccp-device.astro`

### Resource Pages (dynamic)

- Dynamic route: `src/pages/resources/[...slug].astro`
- Content: 19 markdown articles in `src/content/resources/`

### Shop Pages (dynamic)

- Dynamic route: `src/pages/shop/[handle].astro`
- Powered by Shopify Storefront API

### Other Pages

- Categories: Blog, News (2)
- Legal: Privacy Policy, Cookie Policy, Terms of Use (3)

---

## Troubleshooting

### Build Failures

| Issue                | Solution                                |
| -------------------- | --------------------------------------- |
| TypeScript errors    | Run `npm run check` for detailed errors |
| Missing dependencies | Run `npm install`                       |
| Motion Plus errors   | Check `MOTION_PLUS_TOKEN` in `.env`     |

### Development Issues

| Issue               | Solution                                                            |
| ------------------- | ------------------------------------------------------------------- |
| Styles not applying | Check Webflow class preservation, verify CSS import order in layout |
| Component not found | Verify path alias usage, check `tsconfig.json` paths                |
| Images not loading  | Check path (public/ vs src/ assets), verify asset mapping           |

### Performance Issues

| Issue                     | Solution                                                           |
| ------------------------- | ------------------------------------------------------------------ |
| Large bundle size         | Run `npm run build:analyze`, lazy load heavy deps                  |
| Lighthouse scores failing | Check `lighthouserc.js` thresholds, optimize images, defer scripts |

---

## Key Documentation Index

### Configuration Files

- `astro.config.mjs` - Astro build config, integrations, Vite aliases
- `tailwind.config.cjs` - Tailwind theme (CSS variable tokens, spacing, colors)
- `tsconfig.json` - TypeScript paths and compiler options
- `lighthouserc.js` - Performance thresholds

### Planning & Audits

- `docs/plans/PAGE_MAPPING.md` - Complete page inventory
- `docs/plans/COMPREHENSIVE_FIX_PLAN.md` - Current status and priorities
- `docs/plans/SETUP.md` - Setup instructions
- `docs/audits/CSS_AUDIT_REPORT.md` - CSS analysis and findings
- `docs/audits/CSS_INVESTIGATION_REPORT.md` - CSS investigation
- **Home hero / sticky cards broken:** `docs/REFERENCE_HTML_LOCK.md` (rules), `docs/HOME_PAGE_36BBADFE_DIFF.md` (commit 36bbadfe vs local diff and fixes)

### Reference Data

- `data/component-html-comparison.json` - Component counts vs reference
- `data/section-comparison-results.json` - Section analysis
- `data/asset-mapping.json` - Asset tracking
- `docs/reference-html/` - Original Webflow HTML files

---

**Last Updated**: 2026-02-08
