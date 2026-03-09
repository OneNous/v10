# Reference CSS/Animation Alignment Audit

## Reference ↔ Astro Mapping (MVNO/MNO → Sacrificial Anode/ICCP)

| Reference page                               | Reference section (class/key)    | Astro page                                    | Astro section/component                  | Notes                                                                                       |
| -------------------------------------------- | -------------------------------- | --------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| `solutions-mvno-launchpad.html`              | `.mvno_hero` / sticky hero track | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodeHeroTimelineSection`    | Both use sticky hero timeline pattern (`sticky__track`, `cards__wrapper is--sticky-track`). |
| `solutions-mvno-launchpad.html`              | Bento grid                       | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodeBentoSection`           | Structure/animation triggers aligned to MVNO bento.                                         |
| `solutions-mvno-launchpad.html`              | Solutions cards                  | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodeSolutionsSection`       | Card hover/arrow animations should match MVNO solutions.                                    |
| `solutions-mvno-launchpad.html`              | Revolution graph                 | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodeRevolutionGraphSection` | Uses `.revolution__wrapper` and GSAP reveal.                                                |
| `solutions-mvno-launchpad.html`              | Key insights cards               | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodeKeyInsightsSection`     | Uses `.key__arrow-wrap` + ScrollTrigger.                                                    |
| `solutions-mvno-launchpad.html`              | Pretty image                     | `src/pages/solutions/sacrificial-anode.astro` | `SacrificialAnodePrettyImageSection`     | Fade/clip animation parity.                                                                 |
| `solutions-mno-mobile-network-operator.html` | MNO hero                         | `src/pages/solutions/iccp-device.astro`       | `ICCPHeroSection`                        | Rive hero container (`data-rive-url`) and hero animation.                                   |
| `solutions-mno-mobile-network-operator.html` | System section                   | `src/pages/solutions/iccp-device.astro`       | `ICCPSystemSection`                      | Icon cards/feature list.                                                                    |
| `solutions-mno-mobile-network-operator.html` | Pretty slider                    | `src/pages/solutions/iccp-device.astro`       | `ICCPPrettySliderSection`                | Swiper/slider parity.                                                                       |
| `solutions-mno-mobile-network-operator.html` | Sticky cards                     | `src/pages/solutions/iccp-device.astro`       | `ICCPStickyCardsSection`                 | Sticky stack animation.                                                                     |
| `solutions-mno-mobile-network-operator.html` | Pretty image                     | `src/pages/solutions/iccp-device.astro`       | `ICCPPrettyImageSection`                 | Fade/clip parity.                                                                           |
| `solutions-mno-mobile-network-operator.html` | Icon cards                       | `src/pages/solutions/iccp-device.astro`       | `ICCPIconCardsSection`                   | Uses `.icon__svg` + hover.                                                                  |
| `solutions-mno-mobile-network-operator.html` | Bento                            | `src/pages/solutions/iccp-device.astro`       | `ICCPBentoSection`                       | Bento structure/animations.                                                                 |
| `solutions-mno-mobile-network-operator.html` | Timeline                         | `src/pages/solutions/iccp-device.astro`       | `ICCPTimelineSection`                    | GSAP timeline parallax.                                                                     |

## Reference CSS Surface Area (Inline/W-Embed)

Reference inline style blocks include selectors used by:

- `.nav__plus`, `.m__plus`, `.arrow-wrap`, `.h-arrow-wrap` (nav + button arrow animations).
- `.key__arrow-wrap`, `.study__arrow-wrap`, `.client__arrow-wrap`, `.dynamic__arrow-wrap` (card/icon arrow animations).
- `.hidden__anim`, `.hidden__rive` (footer/hero split text and Rive visibility).

These selectors exist in the Webflow bundles:

- `src/styles/webflow-framework.css` (core layout + many of the selectors above).
- `src/styles/webflow-pages.css` (button hover, card hover, study arrow states).

## Reference Script Surface Area (from `home.html`)

Reference scripts include:

- Webflow runtime (jquery + `webflow.*.js`).
- GSAP plugins: `ScrollTrigger`, `CustomEase`, `Draggable`.
- `Swiper`, `Lenis`, `SplitType`.
- `Barba` + `barba-prefetch`.
- Inline modules: `barba`, `barba-animations`, `smooth-scroll`, `init` (`globalScripts`), `anm`, `anm2`, `nav`, `globe`.

## SVG Audit (Key Mismatches)

Observed SVG behavior expectations from reference:

- Icon cards use `.icon__svg` with currentColor styling.
- Buttons and nav rely on inline SVGs for rotation/opacity animations (`.nav__plus`, `.m__plus`, `.arrow-wrap`, `.h-arrow-wrap`).

Current Astro implementation:

- Uses `<img>` for most icon cards. This blocks `currentColor` fills and GSAP class-based color animation.
- Inline SVGs exist in nav/buttons and key insight arrows (parity OK).

## Rive Init Parity

Reference uses `data-rive-url` on hero wrappers and Rive Bento blocks.  
Ensure Astro markup keeps `data-rive-url` and that init checks for `[data-rive-url]` wrappers.

## Fix List (Prioritized)

1. **SVG icon cards**: Migrate icon cards to inline SVG (or ensure the source SVGs use `currentColor` + inline display).  
   Files: `src/components/iccp/ICCPIconCardsSection.astro`, `src/components/mno/MNOIconCardsSection.astro`, `src/components/sections/IconCardsSection.astro`, `src/components/product/WhyChooseEMSSection.astro`, `src/components/hero/ContactHero.astro`, `src/components/hero/BookAMeetingHero.astro`.

2. **Barba/Webflow parity**: Ensure page transitions re-initialize Webflow IX2 and `globalScripts` on enter.  
   Files: `src/scripts/init-page-scripts-optimized.ts` (and a dedicated Barba/Webflow bridge if re-added).

3. **Cursor visibility**: Cursor is hidden by default; ensure `cursorAnimations` / `cursorFadeIn` are called after transitions and `data-cursor` attributes exist.  
   Files: `src/scripts/global-scripts.ts`, `src/scripts/utils.ts`, `src/layouts/BaseLayout.astro`.

4. **Rive detection**: Confirm hero and bento wrappers have `data-rive-url` and `data-rive-canvas` is initialized.  
   Files: `src/scripts/rive-init.ts`, `src/components/hero/Hero.astro`, `src/components/iccp/ICCPHeroSection.astro`.
