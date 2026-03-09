# Step 4: CSS Architecture (Naming + Structure)

**Phase 1 – CSS Migration (Webflow → Astro-owned)**  
**Purpose**: One-page reference for how we name classes and where we put styles so the rest of the migration stays consistent and we keep full control.

---

## 1. Naming convention: BEM + utility

- **Components and blocks**: **BEM** — `.block`, `.block__element`, `.block--modifier`.  
  - Example: `.page-header`, `.page-header__title`, `.page-header--compact`.
- **Layout and spacing**: **Utility-style** (we own the names).  
  - Example: `.container`, `.container--narrow`, `.section`, `.stack`, `.cluster`, `.gap-1`, `.gap-2`.
- **State and visibility**: **Utility** — `.is-hidden`, `.hide-on-mobile`, `.opacity-30`, or data attributes.  
  - Prefer `.is-*` for state so we don’t clash with Webflow’s `is-*` during migration; later we can keep or rename.
- **No** Webflow prefixes: no `w-*` in new classes. Replace with our own (e.g. `.btn`, `.embed`, `.form-input`).

---

## 2. File and folder structure

New Astro-owned CSS lives under `src/styles/` with this layout:

```
src/styles/
├── variables.css          # Keep; extend with any new tokens (Step 5)
├── base/
│   ├── reset.css          # Minimal reset (Step 6)
│   └── typography.css     # Body, headings, prose (Step 7)
├── layout/
│   ├── containers.css     # .container, .container--narrow (Step 8)
│   ├── flex-grid.css      # Flex/grid utilities (Step 9)
│   └── spacing.css        # Section padding, .stack, .gap-* (Step 10)
├── components/
│   ├── buttons-forms.css  # Buttons, inputs, labels (Step 13)
│   └── nav.css            # Optional; or keep nav in Nav.astro scoped (Steps 11–12)
├── animations.css         # Animation-related rules (Step 17)
├── site.css               # Existing; gradually trim overrides as we migrate
├── custom.css             # Existing; same
└── global.css             # Entry; imports (after Step 18) only our files + variables
```

- **Per-component styles**: Prefer **scoped** `<style>` inside each `.astro` component for component-specific rules (e.g. `.card__item`, `.pretty__slider`). Only put in `components/*.css` if shared across multiple components.
- **Order in `global.css`**: variables → base → layout → components → animations → site → custom → print. No Webflow imports after Step 18.

---

## 3. Design tokens (variables.css)

- **Keep** existing `--swatch-*`, `--color-*`, typography, spacing in `variables.css`.
- **Step 5** will add any missing tokens (e.g. breakpoints as custom properties, shadows, radii). All new CSS should use variables, not hardcoded px/colors for theme values.

---

## 4. Breakpoints

- Use the same breakpoints as today (see `src/constants/breakpoints.ts` and current media queries).
- Prefer **mobile-first** media queries in new CSS. Optionally expose breakpoint values as CSS custom properties in `variables.css` for consistency.

---

## 5. Scoped styles in Astro

- In `.astro` files, use `<style>` for component-specific rules. Astro scopes these by default.
- For shared components (e.g. buttons, nav), either:
  - Shared file in `src/styles/components/`, or
  - One “primary” component that owns the `<style>` and the others use the same class names.

---

## 6. What we don’t do

- Don’t add new `w-*` classes.
- Don’t depend on Webflow’s `.w-variant-*` UUIDs; use data attributes or BEM modifiers instead.
- Don’t duplicate Webflow’s framework in our files; we **replace** it with the structure above.

---

## 7. Summary

| Concern | Decision |
|--------|----------|
| **Naming** | BEM for components; utilities for layout/spacing/state; no `w-*`. |
| **Structure** | `base/`, `layout/`, `components/`, `animations.css`; scoped `<style>` in `.astro` where appropriate. |
| **Tokens** | All theme values from `variables.css`. |
| **Entry** | `global.css` imports only our layers (after migration). |

---

**Phase 1 complete.** Proceed to **Phase 2** (Steps 5–7: design tokens, base reset, base typography).
