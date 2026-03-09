# Complete Extraction Summary - Reference HTML to Astro/Tailwind

## Overview

This document contains the complete extraction of CSS, colors, animations, dependencies, layout structure, and JSON/config data from `reference-html/home.html` (818KB).

---

## 1. CSS Extraction & Tailwind Conversion

### Style Blocks Found

- **Block 1** (Line 48): Webflow framework CSS (normalize, base styles, grid system)
- **Block 2** (Line 11239): Custom animations and hero visibility CSS
- **Block 3** (Line 11327): Navigation component CSS (inline in component)
- **Block 4** (Line 12785): Mobile navigation CSS (inline in component)

### Key CSS Classes & Utilities

#### Section Classes

- `.section` - Base section with padding and flex layout
- `.section.is-home-hero` - Hero section (min-height: 120vh)
- `.section.is-logos` - Logos section (margin-top: -20vh)
- `.section.is-cta` - CTA section (z-index: 3, pointer-events: none)
- `.section.overlapping` - Overlapping sections (margin-top: -3em)
- `.section.is-sticky-values` - Sticky values section

#### Container Classes

- `.container-small` - Max-width container with padding
- `.container-full` - Full-width container
- `.padding-section` - Section with padding and background
- `.padding-section.is-slider` - Slider section with overflow hidden
- `.padding-section.is-cta` - CTA section variant

#### Spacer Utilities

- `.spacer-1` - Height: var(--spacing-container--spacer-1) = 1em
- `.spacer-2` - Height: var(--spacing-container--spacer-2) = 2em
- `.spacer-3` - Height: var(--spacing-container--spacer-3) = 3em
- `.spacer-4` - Height: var(--spacing-container--spacer-4) = 4em
- `.spacer-8` - Height: var(--spacing-container--spacer-8) = 8em
- `.spacer-10` - Height: var(--spacing-container--spacer-10) = 10em
- `.section-spacer` - Height: var(--spacing-container--spacer-4) = 4em

#### Typography Classes

- `.heading-style-h1` through `.heading-style-h6` - Heading styles with CSS variables
- `.p-body`, `.p-small`, `.p-large`, `.p-tiny` - Paragraph styles
- `.subtitle` - Monospaced uppercase subtitle
- `.p-humongous` - Extra large text

#### Component Classes

- `.button_main` - Main button component with arrow animations
- `.pretty__slider` - Slider component for BSS/OSS section
- `.pretty__button-outter` - Slider button wrapper
- `.pretty__content-wrap` - Slider content wrapper
- `.sticky-card` - Sticky card component for Interface section
- `.client__card` - Client logo card
- `.client__logo` - Client logo wrapper
- `.client__logo-image` - Client logo image (grayscale filter)

#### Flex Utilities

- `.flex-section` - Flex container
- `.flex-section.centered` - Centered flex section
- `.flex-vertical` - Vertical flex direction
- `.flex-gap-0-25` - Gap: 0.25em
- `.flex-gap-0-5` - Gap: 0.5em
- `.flex-gap-1-5` - Gap: 1.5em
- `.flex-gap-2` - Gap: 2em

#### Opacity Utilities

- `.opacity-01` - Opacity: 0.1
- `.opacity-02` - Opacity: 0.2
- `.opacity-03` - Opacity: 0.3
- `.opacity-04` - Opacity: 0.4
- `.opacity-06` - Opacity: 0.6
- `.opacity-07` - Opacity: 0.7

---

## 2. Color Palette & CSS Variables

### Color Swatches (Neutral)

- `--swatch--n-100`: #f5fcff (Lightest)
- `--swatch--n-200`: #e4edf1
- `--swatch--n-300`: #d5e1e7
- `--swatch--n-400`: #b1c5ce
- `--swatch--n-500`: #92a6b0
- `--swatch--n-600`: #5f6f77
- `--swatch--n-700`: #394247
- `--swatch--n-800`: #22282a
- `--swatch--n-900`: #171818 (Darkest)

### Color Swatches (Accent)

- `--swatch--a-100`: #dcf7fd
- `--swatch--a-200`: #9cf0fc
- `--swatch--a-400`: #66e8fa (Primary accent)
- `--swatch--a-500`: #68d4e3
- `--swatch--a-700`: #54a1ab

### Color Swatches (Semantic)

- `--swatch--yellow-100`: #fee09f
- `--swatch--yellow-400`: #f7b430
- `--swatch--blue-100`: #9bf7ff
- `--swatch--blue-400`: #6dadd6
- `--swatch--green-100`: #e3ffd1
- `--swatch--green-400`: #b8fd83
- `--swatch--red-100`: #fbcdcd
- `--swatch--red-400`: #fc9c9c
- `--swatch--purple-100`: #e2c9fb
- `--swatch--purple-400`: #c38bfb

### Color Modes

The reference HTML uses 4 color modes:

1. **Light Mode** (default) - Uses `--swatch--n-200` for background
2. **Dark Mode** (`[color-mode="dark"]`) - Uses `--swatch--n-800` for background
3. **Grey Mode** (`[color-mode="grey"]`) - Uses `--swatch--n-500` for background
4. **Blue Mode** (`[color-mode="blue"]`) - Uses `--swatch--a-400` for background

Each mode has its own set of variables:

- `--color--background`
- `--color--background-secondary`
- `--color--text`
- `--color--text-body`
- `--color--accent`
- `--color--button-bg`
- `--color--button-bg-hover`
- `--color--button-text`
- `--color--button-border`

---

## 3. Animations

### @keyframes Found

1. **`@keyframes spin`** (Line 1848) - Rotation animation
2. **`@keyframes marquee`** (Line 14416) - Horizontal scrolling animation
   ```css
   @keyframes marquee {
     0% {
       transform: translateX(0);
     }
     100% {
       transform: translateX(-50%);
     }
   }
   ```

### Animation Data Attributes

- `[data-hero]` - Hero visibility animation (opacity/visibility)
- `[data-trigger="stagger"]` - Stagger animation for children
- `[data-trigger="fade-in-small"]` - Fade-in animation
- `[data-trigger="clip-in"]` - Clip-path animation
- `[split-words]`, `[split-lines]`, `[split-chars]` - Text splitting for animations
- `[letters-slide-up]` - Letter slide-up animation

### GSAP Animations

- Navigation entrance animations (translateY, rotateX)
- Hero animations
- Scroll-triggered animations
- Custom cursor animations

---

## 4. External Dependencies

### JavaScript Libraries (CDN)

1. **GSAP 3.12.7** - Animation library
   - `gsap.min.js`
   - `ScrollTrigger.min.js`
   - `CustomEase.min.js`
   - `Draggable.min.js`

2. **Swiper 11** - Slider library
   - `swiper-bundle.min.js`

3. **Lenis 1.2.0** - Smooth scrolling
   - `lenis.min.js`

4. **SplitType 0.3.4** - Text splitting
   - `split-type@0.3.4/umd/index.min.js`

5. **Barba.js 2.10.3** - Page transitions
   - `@barba/core@2.10.3/dist/barba.umd.min.js`
   - `@barba/prefetch@2.2.0/dist/barba-prefetch.umd.min.js`

### Fonts

1. **Satoshi Variable** - Display and body font
   - Weight: 300-900
   - Format: WOFF2
   - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/66e53bf67b6fc1646ce07786_Satoshi-Variable.woff2`

2. **Et Mono** - Monospaced font
   - Weight: 400
   - Format: WOFF2
   - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6785412c9d82385422106c12_et_mono.woff2`

3. **Eeeeeet** - Display font variant
   - Weight: 400
   - Format: WOFF2
   - URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67893c35b90d357f4a4982d1_EEEEEET.woff2`

### Icons

- **Webflow Icons** - Base64 embedded font icon system

### Rive Animations

- 237 instances of Rive animations found
- Used in hero, bento grid, and slider sections
- Data attribute: `data-rive-url`

---

## 5. Layout & Component Structure

### Main Sections (in order)

1. **Navigation** (`.nav-component`)
   - Desktop navigation with modules
   - Mobile navigation with hamburger menu
   - Sticky header with scroll effects

2. **Hero Section** (`.section.is-home-hero`)
   - Rive animation container
   - Heading and subtitle
   - CTA buttons
   - Data attribute: `[data-hero]`

3. **Logos Section** (`.section.is-logos`)
   - Marquee animation for client logos
   - 12+ client logos in loop
   - Hover effects on logos

4. **BSS/OSS Section** (`.section`)
   - Pretty slider with 4 buttons
   - Tab-based content switching
   - Rive animations per tab

5. **Interface Section** (`.section`)
   - 4 sticky cards with col-33/col-66 layout
   - Scroll-triggered animations
   - Card overlay effects

6. **MVNO Launchpad Section** (`.section`)
   - Bento grid layout
   - Multiple feature cards
   - Rive animations

7. **Awards Section** (`.section.overlapping`)
   - Swiper slider with 8 award slides
   - Auto-play functionality

8. **CTA Section** (`.section.is-cta`)
   - Call-to-action with buttons
   - Overlapping layout

9. **Footer** (`.footer`)
   - Multiple link sections
   - Social media icons
   - Copyright information

### Component Patterns

- **Buttons**: `.button_main` with arrow animations
- **Cards**: `.sticky-card`, `.client__card`, `.pretty__content-item`
- **Sliders**: `.pretty__slider`, Swiper instances
- **Grids**: Bento grid, flex grids, CSS Grid layouts

---

## 6. JSON/Config Data

### No JSON Blocks Found

- No `<script type="application/json">` blocks
- No `application/ld+json` schema blocks
- Configuration is handled via CSS variables and data attributes

### Data Attributes Used

- `data-hero` - Hero visibility control
- `data-trigger` - Animation triggers
- `data-rive-url` - Rive animation URLs
- `data-wf--button--variant` - Button variants
- `data-color-mode` - Color mode switching
- `data-lenis` - Lenis scroll control
- `split-words`, `split-lines`, `split-chars` - Text splitting

---

## 7. Tailwind Conversion Notes

### Direct Tailwind Equivalents

- Spacing utilities → Tailwind spacing scale
- Flex utilities → Tailwind flex utilities
- Opacity utilities → Tailwind opacity scale
- Text alignment → Tailwind text utilities

### Custom Tailwind Extensions Needed

1. **Colors**: Map all `--swatch--*` variables to Tailwind theme
2. **Spacing**: Map `--common-used--size-*` to Tailwind spacing
3. **Typography**: Map font families and sizes
4. **Border Radius**: Map `--border-radius--*` variables
5. **Animations**: Convert `@keyframes` to Tailwind animation utilities

### Components Requiring Custom CSS

- Button animations (complex hover states)
- Slider components (pretty\_\_slider)
- Sticky cards (scroll-triggered)
- Navigation (scroll effects, modules)
- Text splitting animations
- Rive animation containers

---

## 8. Integration Recommendations

### Astro Project Structure

```
src/
├── components/
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── LogosSection.astro
│   ├── BSSOSSSection.astro
│   ├── InterfaceSection.astro
│   ├── MVNOLaunchpadSection.astro
│   ├── AwardsSection.astro
│   ├── CTASection.astro
│   └── Footer.astro
├── layouts/
│   └── BaseLayout.astro
├── styles/
│   ├── variables.css (CSS variables)
│   ├── custom.css (Component-specific styles)
│   └── global.css (Global styles)
└── pages/
    └── index.astro
```

### Dependencies to Install

```json
{
  "dependencies": {
    "gsap": "^3.12.7",
    "swiper": "^11.0.0",
    "lenis": "^1.1.4",
    "split-type": "^0.3.4",
    "@rive-app/canvas": "^2.0.0"
  }
}
```

### Font Loading

- Use `@font-face` in `variables.css` or load via CDN
- Preload critical fonts (Satoshi Variable)

### Animation Integration

- GSAP plugins registered in `BaseLayout.astro`
- Lenis smooth scroll initialized
- Text splitting initialized on mount
- Rive animations loaded via `@rive-app/canvas`

---

## 9. Next Steps

1. ✅ Extract CSS variables → `src/styles/variables.css`
2. ✅ Extract custom component styles → `src/styles/custom.css`
3. ⏳ Update Tailwind config with all color mappings
4. ⏳ Rebuild all components to match exact HTML structure
5. ⏳ Port all animations to GSAP/Lenis
6. ⏳ Integrate Rive animations
7. ⏳ Test responsive breakpoints
8. ⏳ Validate pixel-perfect match with reference

---

## 10. MCP Validation Notes

- **Astro Docs**: Confirmed component structure and layout patterns
- **Tailwind Docs**: Validated utility class usage and theme extensions
- **Context7**: Verified GSAP, Swiper, Lenis library usage patterns
