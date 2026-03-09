---
description:
alwaysApply: true
---

# CLAUDE.md - AI Assistant Guide for CoilShield Website Project

## Critical Rules

These rules are **non-negotiable**. Follow them in every task:

1. **Use path aliases** for all imports — never use relative paths
2. **Use `@utils/logger`** — never use `console.log()` directly
3. **Preserve Webflow framework classes** (`w-layout-*`, `w-nav-*`, etc.) — do not modify `webflow-framework.css`, `webflow-custom.css`, or `webflow-pages.css`
4. **Never push directly to `main`** — always use feature branches + pull requests
5. **Run `npm run check` before committing** — TypeScript errors must be resolved
6. **Check reference HTML** before modifying any page — see `docs/plans/PAGE_MAPPING.md`
7. **Respect performance budgets** — Accessibility ≥90, SEO ≥90 (errors), Performance ≥80 (warn)

---

## Project Overview

**CoilShield** — HVAC coil protection solutions using cathodic protection technology (sacrificial anode and ICCP systems). This is an Astro static site converting Webflow reference HTML into a modern, performance-optimized application.

|                |                                              |
| -------------- | -------------------------------------------- |
| **Framework**  | Astro ^5.16.8 (SSG)                          |
| **Language**   | TypeScript ^5.7.3                            |
| **Styling**    | Tailwind CSS ^3.4.19 + Webflow Framework CSS |
| **Testing**    | Vitest (unit) + Playwright (e2e)             |
| **Hosting**    | Vercel (analytics + speed insights)          |
| **E-commerce** | Shopify Storefront API                       |
| **Dev Server** | http://localhost:4321                        |

---

## Commands

```bash
npm run dev              # Start dev server
npm run build            # Type check + production build
npm run preview          # Preview production build
npm run check            # Astro type checking
npm run format           # Format with Prettier
npm run format:check     # Check formatting

# Testing
npm run test             # Run unit tests (Vitest)
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
npm run test:e2e         # E2E tests (Playwright)

# Performance
npm run build:analyze    # Bundle analysis → dist/stats.html
npm run check:lighthouse # Lighthouse CI
```

---

## Path Aliases

Defined in `tsconfig.json` and `astro.config.mjs`:

| Alias           | Path               |
| --------------- | ------------------ |
| `@/*`           | `src/*`            |
| `@components/*` | `src/components/*` |
| `@utils/*`      | `src/utils/*`      |
| `@data/*`       | `src/data/*`       |
| `@types/*`      | `src/types/*`      |
| `@styles/*`     | `src/styles/*`     |
| `@config/*`     | `src/config/*`     |
| `@constants/*`  | `src/constants/*`  |
| `@templates/*`  | `src/templates/*`  |
| `@scripts/*`    | `src/scripts/*`    |

---

## Tech Stack

### Animation & Interactions

- **GSAP ^3.14.2** — Primary animation library (scroll triggers, timelines)
- **Lenis ^1.3.17** — Smooth scrolling
- **Rive Canvas ^2.33.3** — Interactive vector animations
- **Split Type ^0.3.4** — Text splitting for animation
- **Swiper ^12.0.3** — Touch slider/carousel

### Integrations

- **@astrojs/sitemap** — Automatic sitemap generation
- **@astrojs/rss** — RSS feed generation
- **@shopify/storefront-api-client** — Shopify e-commerce
- **@vercel/analytics + @vercel/speed-insights** — Production monitoring
- **Zod ^3.24.1** — Schema validation
- **sharp ^0.34.5** — Image optimization

### Dev Tools

- **Vitest ^2.1.9** — Unit testing
- **Playwright ^1.49.0** — E2E testing
- **Rollup Plugin Visualizer** — Bundle analysis
- **Lighthouse CI** — Performance testing
- **Prettier** — Code formatting

---

## Project Structure

```
src/
├── components/          # 96 Astro components
│   ├── blog/            # Blog/resource components (7)
│   ├── hero/            # Hero section variants (6)
│   ├── iccp/            # ICCP device solution components (11)
│   ├── layout/          # Nav, Footer (2)
│   ├── mno/             # MNO solution components (8)
│   ├── mvno/            # MVNO solution components (8)
│   ├── product/         # Product-specific components (3)
│   ├── sacrificial-anode/ # Sacrificial anode components (8)
│   ├── sections/        # Reusable sections (13)
│   ├── shared/          # Generic UI components (12)
│   └── shop/            # Shopify shop components (14)
├── config/              # Site config, constants, page IDs
├── constants/           # Animation constants, breakpoints
├── content/resources/   # 19 markdown articles (Zod-validated)
├── data/                # 16 TypeScript data files
├── layouts/             # BaseLayout, ContactLayout
├── pages/               # 53 pages (file-based routing)
├── scripts/             # 25 client-side TypeScript files
├── styles/              # 17 CSS files (Webflow + custom + utilities)
├── templates/           # ClientPage, ProductPage templates
├── types/               # TypeScript type definitions (7 files)
└── utils/               # Utility functions (13 files)
```

**Pages breakdown (53 total):** 10 core, 28 clients, 6 products, 2 solutions, 2 categories, 3 legal, 2 dynamic routes (resources, shop)

**Tests:** 43 unit tests (co-located `*.test.ts`) + 4 e2e tests (`tests/e2e/`)

---

## Conventions

### File Naming

- **Components**: PascalCase (`HeroSection.astro`)
- **TypeScript**: camelCase (`logger.ts`)
- **CSS**: kebab-case (`webflow-framework.css`)
- **Pages**: kebab-case (`book-a-meeting.astro`)

### Styling Approach

Hybrid system — **do not break the layering order**:

1. **Webflow Framework CSS** — Preserved from reference design. **DO NOT modify** `webflow-framework.css`, `webflow-custom.css`, `webflow-pages.css`
2. **Tailwind CSS** — `applyBaseStyles: false` to preserve Webflow styles. Uses CSS variable tokens from `variables.css` for theme extension
3. **Custom CSS** — `custom.css`, `contact.css`, `forms.css`, `accessibility.css`, `print.css`
4. **CSS Variables** — Design tokens in `src/styles/variables.css` (colors, spacing, typography)

### Component Organization

- `components/layout/` — Nav, Footer (used on all pages)
- `components/sections/` — Reusable page sections (Awards, CTA, Testimonials, etc.)
- `components/shared/` — Generic UI (forms, cards, images, modals)
- `components/hero/` — Hero variants per page type
- `components/[domain]/` — Domain-specific (blog, product, iccp, sacrificial-anode, shop, mno, mvno)

### Content Management

- **Static data**: TypeScript files in `src/data/`
- **Content collections**: Markdown in `src/content/resources/` with Zod schemas in `src/content/config.ts`
- **Shopify products**: Via Storefront API (`src/utils/shopify.ts`)

### Git Workflow

- Branch from `main`, use conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`)
- All changes via Pull Request — never push to `main` directly
- Run pre-commit checks: `npm run check && npm run format:check`

---

## Environment Variables

Copy `.env.example` to `.env` (gitignored):

```env
PUBLIC_SITE_URL=         # Site URL for sitemap/structured data
PUBLIC_GA_ID=            # Optional - Google Analytics
PUBLIC_HUBSPOT_API_KEY=  # Optional - HubSpot integration
```

---

## Pre-Commit Checklist

1. `npm run check` — TypeScript passes
2. `npm run format:check` — Formatting correct
3. `npm run test` — Unit tests pass
4. `npm run build` — Build succeeds
5. Lighthouse scores acceptable (for performance-critical changes)

---

## Reference Documentation

For detailed directory listings, page inventory, troubleshooting, and documentation index, see **[docs/CLAUDE_REFERENCE.md](docs/CLAUDE_REFERENCE.md)**.

Key docs:

- `docs/plans/PAGE_MAPPING.md` — Complete page inventory and HTML-to-Astro mapping
- `docs/plans/COMPREHENSIVE_FIX_PLAN.md` — Current status and priorities
- `docs/plans/SETUP.md` — Full setup instructions
- `docs/audits/CSS_AUDIT_REPORT.md` — CSS analysis and findings
- `docs/reference-html/` — Original Webflow HTML files

---

**Last Updated**: 2026-02-08
**Version**: 2.0.0
