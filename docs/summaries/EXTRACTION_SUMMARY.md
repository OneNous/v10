# CSS & Assets Extraction Summary

## Overview

Complete extraction and conversion of reference HTML (`reference-html/home.html`) into Astro + Tailwind components.

## Files Created

### Components (`src/components/`)

- **Nav.astro** - Navigation with logo, links, and CTA button
- **Hero.astro** - Hero section with Rive animation placeholder
- **LogosSection.astro** - Client logos marquee/carousel
- **BSSOSSSection.astro** - BSS/OSS capabilities slider with 4 tabs
- **InterfaceSection.astro** - Interface features with sticky cards (4 items)
- **MVNOLaunchpadSection.astro** - MVNO Launchpad benefits grid
- **CTASection.astro** - Call-to-action section
- **Footer.astro** - Footer with links and social icons

### Styles (`src/styles/`)

- **variables.css** - Complete CSS variable system:
  - Color swatches (neutral, accent, semantic colors)
  - Color modes (dark, grey, blue)
  - Typography tokens (fonts, sizes, weights, line-heights, letter-spacing)
  - Spacing system (common sizes, containers, spacers)
  - Border radius tokens
- **custom.css** - Component-specific styles:
  - Button animations and hover states
  - Navigation module styles
  - Progress bar styles
  - Pretty slider styles
  - Sticky card styles
  - Search & filter styles
  - Typography utilities
  - Flex and container utilities
- **global.css** - Global behaviors:
  - Hero visibility animations
  - Text-splitting visibility rules
  - Lenis smooth scroll styles
  - Navigation animations
  - Cursor styles
  - Scrollbar customization
  - Form autofill
  - Selection styles

### Layouts (`src/layouts/`)

- **BaseLayout.astro** - Main layout wrapper with:
  - All external script dependencies (GSAP, Lenis, SplitType)
  - Meta tags and SEO
  - Component imports
  - Animation script initialization

### Pages (`src/pages/`)

- **index.astro** - Home page using BaseLayout

### Scripts (`src/scripts/`)

- **animations.ts** - Animation initialization:
  - Hero reveal
  - Lenis smooth scroll setup
  - GSAP nav animations
  - Custom cursor follow

### Configuration

- **tailwind.config.cjs** - Tailwind config with:
  - Brand color tokens mapped to CSS variables
  - Custom max-width utilities (60ch, 70ch, 80ch, 10ch)
  - Content paths for Astro/React files

- **package.json** - Dependencies:
  - Astro 4.15.0
  - Tailwind CSS 3.4.1
  - GSAP 3.12.7
  - Lenis 1.2.0
  - SplitType 0.3.4

## Inline Styles Converted

All 29 inline `style="..."` attributes converted to Tailwind utilities:

- `style="max-width: 70ch"` → `max-w-[70ch]`
- `style="max-width: 80ch"` → `max-w-[80ch]`
- `style="max-width: 60ch"` → `max-w-[60ch]`
- `style="width: 10ch"` → `w-[10ch]`
- `style="height: 100%; width: 100%"` → `h-full w-full`
- `style="width:100%;height:50vh;max-height:50vh;"` → `w-full h-[50vh] max-h-[50vh]`
- Complex Rive transform → `translate-y-[2em] opacity-0`
- GTM iframe → `hidden`

## CSS Blocks Extracted

### Main Style Blocks Processed:

1. **Webflow Base CSS** (lines 48-11191) - Reset/normalize styles (replaced by Tailwind preflight)
2. **Hero/Animation CSS** (lines 11239-11321) - Hero visibility, stagger, fade-in, clip-in, Lenis
3. **Nav CSS** (lines 11327-11519) - Desktop navigation transitions and modules
4. **Mobile Nav CSS** (lines 12785-12804) - Mobile navigation clip-path animations
5. **Global CSS** (lines 13186-13719) - Color modes, body font-size, form autofill, selection, cursor
6. **Custom CSS** (lines 13722-15276) - Navigation modules, buttons, progress bar, search/filter
7. **Page CSS** (lines 15279-15284) - Page-specific overrides

## Color System

### Base Swatches

- Neutral: n-100 through n-900 (9 shades)
- Accent: a-100, a-200, a-400, a-500, a-700
- Semantic: yellow, blue, green, red, purple variants

### Color Modes

- **Default (Light)**: Uses n-200 background, n-800 text
- **Dark**: Uses n-800 background, n-300 text, a-400 accent
- **Grey**: Uses n-500 background, n-800 text
- **Blue**: Uses a-400 background, n-800 text

All modes map to `--color--*` variables that components reference.

## Dependencies Extracted

### External Scripts (CDN)

- GSAP 3.12.7 (core, ScrollTrigger, CustomEase, Draggable)
- Swiper 11
- Lenis 1.2.0
- SplitType 0.3.4
- Barba Core 2.10.3
- Barba Prefetch 2.2.0
- Webflow runtime scripts (jQuery-based, not ported)

### Analytics

- Google Analytics (gtag) - GA4
- Google Tag Manager (GTM-P9TM72S3)

## Animations Extracted

### GSAP Animations

- Nav inner reveal (translateY + rotateX)
- Custom cursor follow mouse
- Hero reveal (opacity + visibility)
- Stagger animations for lists

### CSS Transitions

- Button arrow wrap width/transform
- Navigation module hover states
- Progress bar hover
- Tab/filter transitions
- Search item hover effects

### Lenis Smooth Scroll

- Smooth wheel scrolling
- Touch support
- Scroll prevention on specific elements

## Layout Structure

```
BaseLayout
├── Nav (fixed header)
├── Main (data-barba="container")
│   ├── Hero
│   ├── LogosSection
│   ├── BSSOSSSection
│   ├── InterfaceSection
│   ├── MVNOLaunchpadSection
│   └── CTASection
└── Footer
```

## Next Steps

1. **Install dependencies**: `npm install`
2. **Add Rive runtime**: Install `@rive-app/rive-wasm` for Rive animations
3. **Wire up GSAP**: Complete animation setup in `animations.ts`
4. **Add fonts**: Load "Satoshi Variable" and "Et Mono" fonts
5. **Test animations**: Verify GSAP/Lenis integration
6. **Polish**: Fine-tune spacing, colors, and responsive breakpoints

## Notes

- All Webflow-specific classes (`.w-*`) removed or replaced
- Rive animations use data attributes (ready for Rive runtime integration)
- Color system fully extracted and mapped to Tailwind theme
- All inline styles converted to Tailwind utilities
- Component structure matches original HTML hierarchy
- Responsive breakpoints preserved (767px, 991px, 1024px, 1921px)
