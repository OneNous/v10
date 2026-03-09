# Step 2: Webflow Selectors Used (Used Rules Only)

**Phase 1 – CSS Migration (Webflow → Astro-owned)**  
**Purpose**: List every selector in `webflow-framework.css`, `webflow-custom.css`, and `webflow-pages.css` that applies to **classes we actually use** (see `01-class-usage-inventory.md`). This is the set of rules that must be reimplemented or replaced in Astro-owned CSS.

---

## 1. webflow-framework.css

### Element reset / base (keep in Astro reset)

- `html`, `body`, `*` (box-sizing), `img`, `a`, `button`, `input`, `select`, `textarea`, etc.  
- **Action**: Reimplement in `src/styles/base/reset.css` (or keep a minimal normalize).

### Webflow classes we use (must replace)

| Selector / pattern | Purpose | Migration note |
|-------------------|--------|----------------|
| `.w-block` | display: block | Use utility or element |
| `.w-inline-block` | inline-block, max-width 100% | Own utility e.g. `.inline-block` |
| `.w-button` | Base button (color, padding, cursor) | Replace with `.button` in components |
| `.w-richtext` | Rich text (blog/legal content) | Own `.prose` or `.rich-text` |
| `.w-form`, `.w-form-done`, `.w-form-fail` | Form wrapper / states | Own form component styles |
| `.w-input`, `.w-select`, `.w-form-label` | Inputs, labels | Own in `components/buttons-forms.css` |
| `.w-checkbox`, `.w-checkbox-input`, `.w-radio`, `.w-radio-input` | Checkbox/radio | Own form controls |
| `.w-embed` | Embed wrapper (e.g. globe tooltips) | Own `.embed` or scoped |
| `.w-dyn-list`, `.w-dyn-items`, `.w-dyn-item` | CMS list markup | Rename to e.g. `.list`, `.list__items`, `.list__item` |
| `.w-variant-*` | Webflow variant UUIDs | Remove; use data attributes or BEM modifiers |
| `[class^="w-icon-"]`, `.w-icon-*` | Icon font | Replace with SVG or own icon class |

### Layout / section classes we use (defined in framework)

From framework (and referenced in custom.css notes):

- **`.section`** — Base section block. **Location**: webflow-framework.css (search `.section`).
- **`.padding-section`** — Section inner padding. **Location**: webflow-framework.css.
- **`.container-small`**, **`.container-full`** — Constrained width. **Location**: webflow-framework.css.
- **`.flex-section`** — Grid/flex section (grid-column-gap, grid-row-gap). **Location**: webflow-framework.css.
- **`.flex-vertical`**, **`.flex-horizontal`**, **`.flex-gap-0-25`**, **`.flex-gap-0-5`**, **`.flex-gap-1-5`** — Flex utilities. **Location**: webflow-framework.css.
- **`.subtitle`**, **`.heading-style-h1`** … **`.heading-style-h6`**, **`.p-body`**, **`.p-small`**, **`.p-large`** — Typography. **Location**: webflow-framework.css.

**Action**: Extract computed behavior for these from webflow-framework.css; reimplement in `layout/` and `base/typography.css` using variables.

### Other framework selectors used indirectly

- `.w-container`, `.w-row`, `.w-col*` — Not in our class list but some layout may depend on wrapper behavior; confirm and replace with `.container`, grid utilities.
- Dropdown / slider / lightbox `.w-*` — We use custom nav and sliders; only keep if any global `.w-*` affects our markup.

---

## 2. webflow-custom.css

### Global / theme

| Selector | Purpose | Migration note |
|---------|--------|----------------|
| `body` | font-size (vw), overflow-x, font-smoothing | Move to `base/typography.css` |
| `[color-mode="dark"]`, `[color-mode="grey"]`, `[color-mode="light"]` | CSS variable overrides for sections | Keep in Astro; already token-based |
| `input:-webkit-autofill`, `::selection`, `*` tap-highlight | Forms and selection | Keep in base or forms |

### Component overrides in webflow-custom

- **`.dotted-bg`** (inside color-mode) — Background pattern. **Action**: Keep in theme or component.
- **`.company_info`** — Hidden utility. **Action**: Own utility if still used.

Most of our **component** styling (buttons, nav, section headings, cards) is in **custom.css** (project) and **site.css**, not in webflow-custom.css. webflow-custom mainly provides body, color-mode, and a few overrides.

**Action**: Reimplement body and color-mode in Astro base/theme; drop `webflow-custom.css` once replaced.

---

## 3. webflow-pages.css

### Navigation (we use these)

| Selector | Purpose | Migration note |
|----------|--------|----------------|
| `.nav__module` | Initial visibility (hidden) | Nav component or `nav.css` |
| `.floating__nav-wrapper` | Clip-path, overflow (different nav pattern) | Keep only if used |
| `.dropdown__wrapper .button_nav` | Border reset | Nav component |
| `.nav__module-inner`, `.nav__module-text` | Transitions | Nav component |
| `.nav__module-inner.is-small` + children | Hover and size states | Nav component |

**Action**: Move all nav-related rules into `Nav.astro` scoped styles or `src/styles/components/nav.css`.

### Other in webflow-pages

- Many `.nav__*`, `.floating__*`, `.m-nav__*`, dropdown, mobile nav, blog thumb, search, slider overlays.  
- **Action**: Grep webflow-pages.css for every selector that matches our class list; list in a follow-up pass. Reimplement in Astro nav/components.

---

## 4. Where our “custom” classes live (current)

Not in Webflow files — in **site.css**, **custom.css**, **webflow-animations.css**:

- **site.css**: `.section__heading`, `.container-small`, `.flex-section.centered`, `.nav-component .nav__wrapper`, `.button_main .arrow-wrap`, etc.
- **custom.css**: `.section.is-home-hero`, `.button_main` variants, `.section:has(.pretty__slider)`, `.flex-vertical`, `.section__heading`, `.container-small`, `.padding-section`, `.flex-section`, `.nav__*`, `.section.footer`, color-mode overrides for typography/links, etc.
- **webflow-animations.css**: `.nav__inner`, `.section.mvno_hero`, `.flex-section.centered .flex-vertical`.

So a large part of “used” styling is **already in project CSS**; Webflow provides:

1. **webflow-framework.css**: Reset, `.w-*`, `.section`, `.padding-section`, `.container-small`, `.flex-*`, typography base (`.subtitle`, `.heading-style-*`, `.p-*`).
2. **webflow-custom.css**: Body, color-mode, autofill, selection.
3. **webflow-pages.css**: Nav and floating nav visibility/transitions.

---

## 5. Summary: “Used Webflow rules only”

| File | What to reimplement |
|------|---------------------|
| **webflow-framework.css** | Reset; `.w-inline-block`, `.w-button`, `.w-richtext`, `.w-form`/`.w-input`/`.w-form-label`/checkbox/radio; `.w-embed`, `.w-dyn-*`; `.section`, `.padding-section`, `.container-small`, `.flex-section`, `.flex-vertical`/`.flex-horizontal`, `.flex-gap-*`; `.subtitle`, `.heading-style-h1`–`h6`, `.p-body`, `.p-small`, `.p-large`. Drop `.w-variant-*` and `.w-icon-*` or replace with own. |
| **webflow-custom.css** | `body` (font-size, overflow, smoothing); `[color-mode]` (keep); autofill, selection, tap-highlight; `.dotted-bg` in color-mode. |
| **webflow-pages.css** | `.nav__module`, `.floating__nav-wrapper`, `.nav__module-inner`, `.nav__module-text`, `.dropdown__wrapper .button_nav`, and all nav/mobile-nav/blog/search rules that match our class list. |

---

## Next step

**Step 3**: Define visual/regression baseline (how to run the site and capture “correct” state) → `03-visual-baseline.md`.
