# Main Site → Shopify Theme CSS: Weak Points & Blind Spots

Why the Shopify theme still doesn’t match the main site’s CSS, and what we’re not thinking about.

---

## 1. Structural / architectural weak points

### 1.1 We’re translating a subset, not the full design system

- **Main site:** Design lives in many layers: `variables.css` (tokens) + `webflow-framework.css` + `webflow-custom.css` + `webflow-pages.css` + `custom.css` + `utilities/*.css`. Specific classes (`.nav-component`, `.button_main`, `.section__heading`, `.et__card`, `.padding-section`, etc.) define layout, spacing, and components.
- **Theme:** We only send the **`:root` block** from `variables.css` (via `extract-shop-tokens.mjs`) and one override file (`coilshield-main.css`) that targets **Taste’s** class names (`.header`, `.button--primary`, `.card__inner`, etc.).
- **Gap:** We never translate the rest of the main site’s CSS. We don’t map “every rule that affects the main site” → “equivalent rule for Taste.” We do spot overrides for header, footer, buttons, cards, product form, and a few sections. Everything else (layout, spacing, typography scale, component variants, sections we never touched) is still 100% Taste.

### 1.2 DOM and class names don’t line up

- Main site uses Webflow-derived structure and class names; Taste uses its own BEM-style names and different DOM (e.g. different nav structure, different section wrappers).
- **THEME_CSS_MAPPING.md** is a one-way “main ↔ theme” map for the bits we chose. It does **not** list:
  - Every Taste selector that affects the store’s look.
  - Every main-site rule we haven’t translated yet.
- So we’re guessing “this Taste class is like that main-site thing” instead of systematically going through main-site styles and turning each into a Taste override (or documenting “no equivalent”).

### 1.3 One override file can’t replace a full stack

- `coilshield-main.css` is a single layer. The main site’s look comes from the **order and combination** of framework → custom → pages → utilities. Recreating that with one file means we either:
  - Keep adding rules until the file is huge and hard to maintain, or
  - Leave big gaps (which we’re doing now).

---

## 2. Token and variable weak points

### 2.1 Token export is incomplete

- **What we export:** Only the first contiguous `:root { ... }` block from `variables.css`. That includes colors, typography vars, spacing, border-radius (good).
- **What we don’t export:**
  - `@font-face` (Satoshi, Et Mono) — we handle fonts in `coilshield-brand.css` by loading from the main site; not in tokens.
  - `[color-mode="dark"]` (and grey/blue) overrides — theme has no color-mode; we only override `.color-4` / `.color-5` for dark sections.
  - `@media` overrides inside `variables.css` (e.g. `--container--small` at breakpoints) — script only grabs the single `:root` block, so responsive token changes never make it to the theme.
- **Result:** Theme has a static snapshot of `:root`. No responsive token behavior, no color-mode.

### 2.2 Taste’s variables win in many places

- Taste sets variables in two ways:
  1. **Theme settings → Liquid:** Inline CSS in `theme.liquid` from `settings.color_schemes` (we’ve set CoilShield colors in `settings_data.json`).
  2. **Section-level:** Sections get classes like `.color-1`, `.color-2`. Taste (and sometimes Liquid) set `--color-foreground`, `--color-background`, etc. on those classes.
- We override `:root` and `.color-4` / `.color-5` in `coilshield-main.css`. We do **not** override `.color-1`, `.color-2`, `.color-3` in that file; we rely on settings_data having the right hex values. That’s fine for scheme colors, but Taste also has **other** vars: `--font-body-scale`, `--font-heading-scale`, `--page-width`, `--section-*-padding`, `--buttons-radius`, etc. Many of those are set from Theme settings (e.g. `page_width: 1400`, `buttons_radius: 0`) and are output by Liquid. We override some in `:root` (e.g. `--buttons-radius: 0.25rem`) but not all. So **layout and typography scale** can still be Taste’s.

### 2.3 Semantic tokens vs Taste’s usage

- Main site uses semantic tokens (`--color--button-bg`, `--color--text-body`) and components reference them.
- Taste uses scheme-based vars (`--color-button`, `--color-foreground`) and often `rgba(var(--color-foreground), 0.75)`. We set Taste’s `:root` to RGB triplets so `rgba(var(--color-foreground), …)` looks right. But we don’t **replace** every Taste component’s use of Taste vars with CoilShield semantic tokens; we only override the vars and a subset of components. So some components never “see” our semantic system.

---

## 3. Specificity and cascade weak points

### 3.1 Load order and specificity

- Theme loads: base → coilshield-tokens → coilshield-brand → (many Taste component/section CSS files) → coilshield-main → coilshield-animations.
- We rely on “our file loads last” to win. But Taste’s CSS uses high specificity (e.g. `.card--standard .card__inner`) or sometimes `!important`. We use `!important` in coilshield-main in many places to force wins. Where we didn’t add `!important`, Taste can still win. We’ve never done a **specificity audit** (which Taste rules beat our overrides and where).

### 3.2 Section and block-level styles

- Sections can have their own settings (background, color scheme, padding). Taste (and Liquid) may output section- or block-specific styles. If those are inline or in a section-specific stylesheet, they can override our global rules for that section. We’re not auditing “every section type and every block” to ensure our overrides apply there too.

### 3.3 Breakpoints

- Main site and Taste may use different breakpoints (e.g. main 768/1024, Taste 750/990). Our overrides are often global or use our own media queries. We might be missing “mobile-only” or “desktop-only” rules that exist on the main site, or applying overrides at the wrong breakpoint.

---

## 4. What we’re not thinking about (blind spots)

### 4.1 No full visual audit

- We’ve never done a **page-by-page, element-by-element** comparison: “Main site collection page: container width X, section padding Y, card padding Z, heading size W … Theme: same or different?”
- Without that, we don’t know the real delta (e.g. “header is 60px on main, 80px on theme”) and we can’t systematically fix it.

### 4.2 Layout and spacing

- Main site: `--container--small`, `--spacing-container--spacer-*`, `.padding-section`, `.page-width` (or equivalent), section gaps.
- Theme: Taste’s `.page-width`, `--page-width`, `section-*-padding`, grid gaps. We **don’t** override `--page-width` or section padding to match main site. So content width and vertical rhythm can differ.

### 4.3 Typography scale, not just family

- We set **font-family** (and sometimes weight) for headings and body. We don’t consistently override **font-size** scale (e.g. main site’s `.heading-style-h1` vs Taste’s `.h1` / `.title` and `--font-heading-scale`). So headings can be bigger or smaller on the theme.

### 4.4 Components we never override

- Examples: slideshow, image-with-text, multicolumn, video section, featured-collection (grid columns/gap), facets/filters, search results list, login/customer account forms, cart drawer layout (we only set colors), modal/drawer corners and shadows. All of these still look like default Taste.

### 4.5 Forms beyond colors

- We set field colors and focus ring. We don’t fully align **form layout**: label position, input height, error state style, checkbox/radio style, select dropdown look. Main site likely has custom form CSS we never translated.

### 4.6 Shopify-owned UI

- Checkout, customer account, and some cart/payment UI are Shopify-hosted or use Shopify components. We can’t restyle them with our theme CSS. So “matching the main site” has a hard limit there.

### 4.7 JS-driven appearance

- Sticky header, drawer open/close, predictive search open, cart notification — often driven by JS that adds classes or inline styles. If Taste’s JS expects certain classes or structure, we only override CSS; we don’t change behavior. Sometimes the “wrong” look is from JS (e.g. fixed header height) not just CSS.

### 4.8 Font loading dependency

- Satoshi (and Et Mono if we add it) are loaded from the main site in `coilshield-brand.css`. If that origin is down or CORS blocks the font, the theme falls back to Work Sans. So “matching” depends on main site availability.

### 4.9 No “Taste selector inventory”

- We don’t have a list of “every Taste class that affects visible styling” and “we have / we don’t have an override.” So we don’t know how much of the theme is still untouched.

### 4.10 Mapping doc is not a todo list

- THEME_CSS_MAPPING is a reference (“when you override, use these Taste names”). It’s not “main site rule X → override Y (done/not done).” So we can’t tick off “we’ve translated 100% of headings” or “we’ve translated 0% of image-with-text.”

---

## 5. Summary: what would actually get us close

1. **Decide scope:** Either “theme looks like main site for these pages/elements” (and list them) or “theme uses main site tokens and key components everywhere” (and define “key”).
2. **Token export:** Extend export to include at least responsive `:root` overrides (and optionally `@font-face` or document that fonts are handled in brand.css).
3. **Override all scheme classes:** Explicitly set `.color-1`, `.color-2`, `.color-3` (and any other Taste scheme classes) to our palette in coilshield-main so no section uses Taste’s default scheme vars.
4. **Layout tokens:** Override Taste’s `--page-width`, section padding, and grid vars to match main site container/spacing (from variables.css and main site layout).
5. **Typography scale:** Override Taste’s heading/body scale and sizes (e.g. `.h0`–`.h2`, `.title`, `--font-heading-scale`) to match main site heading/body sizes.
6. **Section-by-section audit:** For each Taste section type used on the store (header, footer, featured-collection, main-product, image-with-text, etc.), list “main site equivalent” and “override done: yes/no.” Then add or fix overrides until done.
7. **Component inventory:** List Taste components that affect the store (cards, buttons, forms, facets, search, cart drawer, modals) and mark which have a CoilShield override. Prioritize the visible ones.
8. **Single source of override truth:** Consider splitting coilshield-main into smaller files (e.g. layout.css, typography.css, components.css) and loading them in a defined order so we can maintain and reason about overrides in chunks.
9. **Accept limits:** Document what we will **not** match (e.g. Shopify checkout, some customer account pages) so “matching the main site” is clearly scoped.

---

## 6. Files to change or add (for next steps)

| Goal                                   | Action                                                                                                                                           | Status                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| Stronger token coverage                | Extend `scripts/extract-shop-tokens.mjs` to include `@media` :root overrides (or a second “responsive tokens” file).                             | Done (responsive container block exported) |
| Scheme coverage                        | In `coilshield-main.css`, add `.color-1`, `.color-2`, `.color-3` with same RGB/semantic vars as :root (or point them to our tokens).             | Done                                       |
| Layout match                           | In `coilshield-main.css` (or new layout override), set `--page-width`, section padding, and grid vars from main site.                            | Done                                       |
| Typography scale                       | Override `--font-heading-scale`, `--font-body-scale`, and heading/body sizes in coilshield-main or coilshield-brand.                             | Done                                       |
| Audit                                  | Add a “THEME_CSS_AUDIT.md” or section in this doc: page types, section types, override status (done / partial / not started).                    | Done                                       |
| Mapping as checklist                   | In THEME_CSS_MAPPING or a new doc, add a “translation status” column per row (done / not done / N/A).                                            | Done (THEME_CSS_AUDIT Section 1)           |
| Section panels (rounded, no grey bars) | In coilshield-main.css: header/footer/announcement rounded corners; main sections with inset margin and border-radius; no straight border lines. | Done                                       |

This doc should be the starting point for any “get the theme to match the main site” work: fix the weak points and blind spots above, then iterate with [THEME_CSS_AUDIT.md](./THEME_CSS_AUDIT.md) and small, scoped overrides. Section 6 actions are implemented; see [THEME_BREAKPOINTS.md](./THEME_BREAKPOINTS.md) for breakpoint alignment.
