# Custom CSS Offload Audit

**Goal:** Find custom CSS (sizing, components, animations) that could be handled natively or by Tailwind so we rely less on custom CSS that keeps breaking.

**Findings:** Custom CSS is concentrated in `src/styles/custom.css` (~2,700 lines, **199 `!important`**), plus `utilities/components.css`, `layout.css`, `spacing.css`. Tailwind is already configured with your design tokens but **applyBaseStyles: false** — so Tailwind is available; the project just isn’t using it for most layout/sizing.

---

## 0. Webflow MCP server review (plan validated)

The plan was reviewed with the **Webflow MCP server** (webflow_guide_tool + ask_webflow_ai). Summary:

- **Do not modify exported Webflow CSS** — `webflow-framework.css`, `webflow-custom.css`, `webflow-pages.css` are auto-generated and will be overwritten on re-export. Any manual changes would be lost. Keep all overrides in separate files (e.g. `custom.css`, `site.css`).
- **Offload to Webflow where it already defines classes** — The Webflow framework already includes layout utilities (e.g. `.flex-vertical`, `.flex-horizontal`, `.flex-gap-0-25`, `.flex-gap-0-5`, `.flex-gap-1-5` in `webflow-framework.css`). Use these classes and **remove duplicate definitions** from `custom.css` so Webflow “owns” those styles and we don’t fight re-exports.
- **Use a separate override layer** — Load custom CSS after Webflow (as we do: variables → Webflow files → site → custom). For frameworks like Tailwind + Webflow, Webflow docs suggest `@layer base, components, utilities, devlink` so Webflow/DevLink styles can sit above Tailwind’s reset if needed.
- **Longhand CSS in overrides** — Webflow tooling does not support shorthand CSS; use longhand (e.g. `margin-top`, `grid-row-gap`) in our custom override CSS for consistency and to avoid conflicts with Webflow’s generated styles.
- **Stable targeting** — Prefer custom data attributes or attribute selectors (e.g. `[data-section-id="hero"]`) instead of overriding Webflow-generated IDs, so re-exports don’t break our overrides. Reuse Webflow’s exported CSS variables in our overrides where possible.

See **docs/WEBFLOW_CSS_GUIDE.md** for the full Webflow-focused guide.

---

## 1. Offload to Tailwind (sizing, spacing, layout, simple transitions)

Your **tailwind.config.cjs** already has:

- **Spacing:** `--common-used--size-*`, `--spacing-container--spacer-*`
- **maxWidth:** `60ch`, `70ch`, `80ch`, `container-small`, `container-full`
- **keyframes + animation:** `marquee`, `spin`

So these custom utilities can be replaced by Tailwind classes and theme.

| Current custom CSS                                                             | Tailwind equivalent / approach                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **utilities/layout.css**                                                       | Use Tailwind: `max-w-60ch`, `max-w-70ch`, `max-w-80ch`, etc. (already in theme). Remove `layout.css` and use Tailwind in components.                                                                                                                                          |
| **utilities/spacing.css**                                                      | Add theme keys if needed (e.g. `spacer-3` → `var(--spacing-container--spacer-3)`), then use `mt-section` → `mt-spacer-3`, `pt-section` → `pt-spacer-3`, etc. Or keep a tiny `spacing.css` that only references variables and use Tailwind for margins/padding where possible. |
| **utilities/components.css**                                                   | `full-width` → `w-full`, `full-height` → `h-full`, `full-size` → `w-full h-full`. `display-none` → `hidden`. Keep only truly component-specific classes (e.g. `bg-secondary` if you want a named semantic class).                                                             |
| **custom.css – flex gap** (`.flex-gap-0-25`, `.flex-gap-0-5`, `.flex-gap-1-5`) | Extend Tailwind `gap` with your variables (e.g. `gap-spacer-025`) or use arbitrary values `gap-[var(--spacing-container--spacer-025)]`. Then use `gap-*` in Astro instead of `.flex-gap-*`.                                                                                   |
| **custom.css – flex-vertical**                                                 | Use Tailwind: `flex flex-col`.                                                                                                                                                                                                                                                |
| **custom.css – flex-horizontal**                                               | Use Tailwind: `flex items-center`.                                                                                                                                                                                                                                            |
| **custom.css – min-width: 0** (overflow fix)                                   | Use Tailwind: `min-w-0` on flex/grid children.                                                                                                                                                                                                                                |
| **custom.css – text utilities**                                                | `.text-center` → Tailwind `text-center`; `.text-left` / `.text-right` → same.                                                                                                                                                                                                 |
| **custom.css – simple transitions**                                            | Many `transition: X 0.3s ease` can become Tailwind: `transition-all duration-300 ease-in-out` or `transition-[property] duration-300`.                                                                                                                                        |

**Recommendation:**

- Use Tailwind for **all new** layout/sizing/spacing (gap, max-width, margin, padding, flex, min-w-0).
- Migrate existing custom utility classes to Tailwind over time and delete or shrink `utilities/*.css` and the corresponding blocks in `custom.css`.

---

## 2. Handle natively (CSS-only, no Tailwind)

These can be plain CSS or native features instead of custom overrides.

| Current custom CSS          | Native / simpler approach                                                                                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Marquee animation**       | Already in Tailwind `keyframes` + `animation`. The duplicate `@keyframes marquee` in `custom.css` and `webflow-pages.css` can be removed; use Tailwind’s `animate-marquee` and a single definition.                                                                                        |
| **Scroll-linked effects**   | Where you don’t need GSAP, use **Scroll-driven Animations** (e.g. `animation-timeline: view()`, `animation-range`) for enter/exit on scroll. Still limited support (Chrome); keep GSAP ScrollTrigger as fallback for critical sections.                                                    |
| **Reduced motion**          | You already have `accessibility.css` with `animation-duration: 0.01ms` and `transition-duration: 0.01ms` for `prefers-reduced-motion`. Keep that; ensure any new animations respect it.                                                                                                    |
| **Container padding**       | Use **container queries** (`@container`) for component-level breakpoints instead of only viewport media queries where it makes sense. Use **CSS `clamp()`** for fluid padding (e.g. `padding-inline: clamp(1rem, 5vw, 2.5em)`) to replace some of the many `padding-left/right` overrides. |
| **Section vertical rhythm** | Replace ad-hoc padding with a small set of **CSS variables** (e.g. `--section-block-padding`) and use them in one place so you don’t need dozens of overrides.                                                                                                                             |

---

## 3. Animations: what to offload vs keep

- **GSAP (ScrollTrigger, timelines):** Keep for hero, scroll-driven storytelling, and complex sequences. Don’t reimplement those in custom CSS.
- **Simple hover/focus transitions:** Move to Tailwind: `transition-colors`, `transition-transform`, `duration-300`, etc. Example: button arrow width/transform transitions in `custom.css` could be Tailwind classes on the button component.
- **Button “pretty” animations** (arrow wrap, text shift): Either keep as a small, well-scoped block in `custom.css` or define as Tailwind `@layer components` with a single class (e.g. `.btn-pretty`) so you’re not fighting the framework.
- **View Transitions (Astro):** If you enable `ViewTransitions`, you can use the **View Transition API** for page transitions and reduce custom enter/exit CSS.

---

## 4. Reduce `!important` and framework fights

- **199 `!important`** in `custom.css` is a sign of overriding Webflow framework. Long-term:
  - Prefer **Tailwind utilities** on the same element so you don’t need overrides (Tailwind’s specificity is predictable).
  - For overrides you must keep, isolate them in a **single overlay file** (e.g. `overrides.css`) and use **one class per component** (e.g. `.hero-overrides`) on a wrapper so you don’t scatter `!important` globally.
- **Bento / sticky / hero:** These sections have the most complex custom CSS. Consider:
  - Defining a **Tailwind @layer components** (e.g. `.bento-card`, `.hero-rive-wrap`) that uses your variables and Tailwind spacing/sizing, and keep only the minimal overrides that Webflow forces (e.g. one or two `!important` rules in a single place).

---

## 5. Concrete “offload” list

**Can be moved to Tailwind or removed soon:**

1. **utilities/layout.css** – use `max-w-60ch`, `max-w-70ch`, etc.
2. **utilities/components.css** – use `w-full`, `h-full`, `hidden`; keep only semantic color classes if desired.
3. **utilities/spacing.css** – use Tailwind spacing theme (and variables) + `mt-*`, `pt-*`, etc.
4. **custom.css – Flex utilities** (`.flex-vertical`, `.flex-horizontal`, `.flex-gap-*`) – use Tailwind flex/gap.
5. **custom.css – Text align** (`.text-center`, `.text-left`, `.text-right`) – use Tailwind.
6. **custom.css – Marquee** – use Tailwind `animate-marquee`; remove duplicate `@keyframes` elsewhere.
7. **custom.css – Simple transitions** – replace with Tailwind `transition-*` and `duration-*` where it’s just one property.

**Keep in CSS but centralize:**

- Rive/SVG show-hide logic (needs `!important` vs framework).
- Hero full-bleed and stacking (`.section.is-home-hero`, `.rive__hero`, etc.) – consider one `.hero-root` class and keep overrides there.
- Bento grid (`.et__card.is__bento`, grid rows, min-heights) – consider one `.bento-card` component layer.
- Button “pretty” arrow/inset transitions – one component class.
- Color mode (e.g. `[color-mode="dark"]`) – keep in CSS; ensure variables are the single source of truth.

**Consider native / platform:**

- Scroll-driven animations (where support is acceptable).
- Container queries for cards/sections.
- View Transitions API (Astro) for page transitions.
- `clamp()` for fluid container padding.

---

## 6. Suggested order of work

1. **Extend Tailwind theme** for any missing spacing (e.g. `spacer-1`, `spacer-2`, … from `variables.css`) so you can use `gap-spacer-2`, `pt-spacer-3`, etc.
2. **Replace utility classes in a few high-traffic components** (e.g. one layout and one section) with Tailwind; delete or trim `utilities/layout.css`, `utilities/components.css`, `utilities/spacing.css` as you go.
3. **Move flex/gap/text-align from custom.css to Tailwind** and remove those blocks from `custom.css`.
4. **Deduplicate marquee** (Tailwind only) and remove from `custom.css` / `webflow-pages.css`.
5. **Introduce one “overrides” layer** (e.g. `overrides.css` or `@layer components`) for hero, bento, and buttons so the rest of custom.css can stay minimal and avoid new `!important`.

If you want, next step can be: (a) a short Tailwind theme snippet for the spacer/gap tokens, or (b) a single component (e.g. `SectionHeader` or a card) fully switched to Tailwind as a template for the rest.
