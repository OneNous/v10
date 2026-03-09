# Shopify Taste Theme – Font & Color Alignment with Main Site

The Taste theme at `shop.coil-shield.com` is aligned with the main CoilShield site (`coil-shield.com`) so the store feels like part of the same brand.

## Design tokens (single source of truth)

Design tokens (colors, typography, spacing, borders) are sourced from **`src/styles/variables.css`** on the main site. The theme consumes them via a generated file so both sites stay aligned.

- **Export script:** Run `npm run export-shop-tokens` to regenerate the theme’s `coilshield-tokens.css` from `variables.css`. The script writes to the theme’s `assets` folder (default: `docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/assets/`). Use `--out path/to/theme/assets` or `THEME_ASSETS_PATH` if your theme export lives elsewhere.
- **When to re-run:** After changing colors, spacing, or typography in `variables.css` on the main site, or when repackaging the theme for upload. The theme’s brand overrides in `coilshield-brand.css` use `var(--color--accent)`, `var(--color--text)`, etc., so updated tokens flow through automatically once you re-export and redeploy the theme.

## Colors (from `src/styles/variables.css`)

| Use          | Main site token   | Hex       | Theme usage                         |
| ------------ | ----------------- | --------- | ----------------------------------- |
| Primary bg   | `--swatch--n-200` | `#e4edf1` | scheme-1 (pages, header, cards)     |
| Secondary bg | `--swatch--n-300` | `#d5e1e7` | scheme-2 (alternate sections)       |
| Light bg     | `--swatch--n-100` | `#f5fcff` | scheme-3                            |
| Dark bg      | `--swatch--n-800` | `#22282a` | scheme-4 (footer, announcement bar) |
| Darker       | `--swatch--n-900` | `#171818` | scheme-5                            |
| Text         | `--swatch--n-800` | `#22282a` | All schemes’ text                   |
| Body text    | `--swatch--n-600` | `#5f6f77` | (optional; theme uses same as text) |
| Button bg    | `--swatch--n-700` | `#394247` | scheme-1–3 buttons                  |
| Button text  | `--swatch--n-200` | `#e4edf1` | scheme-1–3 button labels            |
| Accent (CTA) | `--swatch--a-400` | `#66e8fa` | scheme-4–5 buttons (dark sections)  |

All of these are set in **Theme settings → Color scheme** (`config/settings_data.json` presets).

## Fonts

- **Main site:** **Satoshi Variable** (headings and body), **Et Mono** (buttons/labels).
- **Theme settings:** Header and body are set to **Work Sans** in the theme editor (`type_header_font` / `type_body_font`) as a fallback that’s close to Satoshi and is in the Shopify font library.
- **Exact match:** The file `assets/coilshield-brand.css` loads **Satoshi Variable** from the main site and overrides the theme’s font variables so the store can match the main site when the font loads.
  - Font URL: `https://coil-shield.com/assets/fonts/Satoshi-Variable.woff2`
  - If this fails (e.g. CORS or main site down), the theme falls back to Work Sans from settings.
  - To host Satoshi in the theme: add `Satoshi-Variable.woff2` to the theme’s `assets` and change `coilshield-brand.css` to use the theme asset URL (e.g. via a Liquid snippet with `asset_url`) instead of the main site URL.

## Files changed

- `config/settings_data.json` – Color schemes and `type_header_font` / `type_body_font`.
- `assets/coilshield-tokens.css` – Generated from `src/styles/variables.css` via `npm run export-shop-tokens`; contains `:root` design tokens (swatches, semantic colors, typography, spacing, borders). Do not edit by hand.
- `assets/coilshield-brand.css` – Satoshi `@font-face`, font-family overrides, and product-form button overrides (accent CTA). Edit here for font loading or product-page primary/secondary button look only.
- `assets/coilshield-main.css` – **Main-site identical layer:** loaded **last** in the head so it overrides all Taste CSS. It (1) overrides Taste’s `:root` variables (`--color-foreground`, `--color-background`, `--color-button`, etc.) with CoilShield RGB values so Taste components inherit our palette, and (2) adds high-specificity rules (and `!important` where needed) for body, header, footer, cards, buttons, badges, product page, and sections. Edit here for global store look. See **`docs/shop/THEME_CSS_MAPPING.md`** for the main-site ↔ Liquid selector mapping.
- `layout/theme.liquid` – Load order: `base.css` → `coilshield-tokens.css` → `coilshield-brand.css` → (Taste component CSS) → `coilshield-main.css` (loaded last so overrides win).

## Main-site identical CSS (coilshield-main.css)

To make the Shopify theme **visually identical** to the main website without changing Liquid markup, the theme loads `coilshield-main.css` after `coilshield-brand.css`. It applies main-site colors, typography, and component styles to Taste’s existing class names (e.g. `.card__heading`, `.button--primary`, `.badge`, `.footer`). All rules use tokens from `coilshield-tokens.css` so one run of `npm run export-shop-tokens` keeps the store in sync with `variables.css`. The mapping of main-site components to Liquid selectors is documented in **`docs/shop/THEME_CSS_MAPPING.md`**.

## Optional: match main site even more

- In Theme editor → Typography, you can try other fonts from the Shopify library (e.g. **DM Sans**, **Inter**) if Work Sans doesn’t suit; Satoshi will still apply when `coilshield-brand.css` loads it.
- For **Et Mono** on buttons, add rules in `coilshield-main.css` (or coilshield-brand) that target `.button` and set `font-family: var(--font-family--monospaced);` plus an `@font-face` for Et Mono (hosted on main site or in theme assets).
