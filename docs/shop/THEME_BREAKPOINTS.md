# Theme Breakpoints: Taste vs Main Site

Reference for aligning mobile/desktop overrides. Taste’s CSS uses these breakpoints; our overrides in `coilshield-main.css` and `coilshield-animations.css` should match where viewport-specific behavior is needed.

## Taste theme (Liquid)

| Breakpoint      | Value              | Typical use                                 |
| --------------- | ------------------ | ------------------------------------------- |
| Small (mobile)  | `max-width: 749px` | Single column, stacked sections, mobile nav |
| Medium (tablet) | `min-width: 750px` | 2 columns, some layout changes              |
| Large (desktop) | `min-width: 990px` | Full grid, desktop nav, hover effects       |

Taste’s `theme.liquid` and section CSS often use **750px** and **990px**. Section/component CSS files (e.g. `component-image-with-text.css`) use `750px` and sometimes `990px`.

## Main site (Astro / Tailwind)

| Breakpoint | Tailwind | Typical use         |
| ---------- | -------- | ------------------- |
| sm         | 640px    | Small layout tweaks |
| md         | 768px    | 2-col, nav          |
| lg         | 1024px   | Desktop layout      |
| xl         | 1280px   | Wide content        |

Global and Webflow-derived CSS on the main site may use other values (e.g. 767px, 991px in `variables.css` responsive container overrides).

## Alignment

- **Theme overrides:** Use Taste’s **750px** and **990px** when adding `@media` in `coilshield-main.css` or `coilshield-animations.css` so behavior matches Taste’s layout (e.g. “below 990px” for card media zoom in animations).
- **Token export:** Main site `variables.css` uses `991px` and `767px` for responsive container; those are exported in `coilshield-tokens.css`. Theme layout (grid, sections) still follows Taste’s 750/990 where Taste’s CSS applies.
- **Mobile-first:** Prefer `min-width` for “from this size up” and `max-width` for “up to this size” so overrides don’t conflict with Taste’s own media queries.

## Where we use breakpoints

| File                      | Breakpoint                             | Purpose                                                                    |
| ------------------------- | -------------------------------------- | -------------------------------------------------------------------------- |
| coilshield-animations.css | `max-width: 989px`                     | Product card media zoom (avoid double scale with Taste’s 990px image zoom) |
| coilshield-tokens.css     | `max-width: 991px`, `max-width: 767px` | Responsive container (from variables.css)                                  |

No other CoilShield theme overrides currently need breakpoint-specific rules; section/component layout is left to Taste at 750/990.
