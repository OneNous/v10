# Theme Editor compatibility

This doc describes how the CoilShield theme is set up to work with the Shopify Theme Editor (customizer). Use it when adding or changing sections, CSS, or settings.

## Section targeting in CSS

- **Do not rely on section DOM IDs** for layout or styling when sections can be in a **group** (e.g. `header-group.json`). In that case the section wrapper’s `id` is like `shopify-section-sections--21080422875369__header`, not `shopify-section-header`.
- **Use the section schema `"class"`** so styles apply regardless of instance ID:
  - Header: schema has `"class": "section-header"` → use `.section-header` in CSS.
  - Announcement bar: schema has `"class": "announcement-bar-section"` → use `.announcement-bar-section`.
- In `assets/coilshield-main.css`, full-width header/announcement styling targets both the legacy IDs (`#shopify-section-header`, `#shopify-section-announcement-bar`) and the schema classes (`.section-header`, `.announcement-bar-section`) so it works in the Theme Editor and when sections are in groups.

## Section settings and snippets

- **Header**: Uses `section.settings` for logo position, menu type (drawer/dropdown/mega), sticky type, color scheme, menu color scheme, padding, etc. All of these are editable in the Theme Editor and reflected in the Liquid output.
- **Header drawer** (`snippets/header-drawer.liquid`): Rendered from `sections/header.liquid`, so it has access to `section` and uses:
  - `section.settings.menu_type_desktop` (data-breakpoint, drawer vs dropdown)
  - `section.settings.menu_color_scheme` (drawer color class)
  - `section.settings.menu` (nav links)
  - Global `settings.main_site_url` and `settings.main_site_label` (Back to main website).
- **Footer**: Uses `section.settings` and global `settings` (e.g. main_site_url). Block-level `shopify_attributes` are present so the Editor can highlight and edit blocks.

## Global settings

- **Theme settings** (`config/settings_schema.json`): Logo, colors, typography, spacing, etc. are driven by `settings.*` in Liquid and by CSS variables in `layout/theme.liquid` (e.g. `--spacing-sections-desktop: {{ settings.spacing_sections }}px`). Theme Editor changes to these settings are reflected live.
- **CoilShield overrides**: `assets/coilshield-main.css` and related CoilShield assets override a subset of theme variables (e.g. `--coilshield-link`, `.color-1` link color) to enforce brand. Changing the theme’s color scheme in the Editor still switches between schemes (e.g. scheme-1 vs scheme-4); the look is then shaped by CoilShield’s overrides for those schemes.

## Blocks and `shopify_attributes`

- Sections that have **blocks** (e.g. announcement-bar, footer, featured-product, rich-text) output `{{ block.shopify_attributes }}` on the block’s root or key element so the Theme Editor can select and show block settings. Do not remove these when editing sections.
- Custom sections (e.g. `coilshield-contact.liquid`, `coilshield-scrolling-text.liquid`) use `{{ section.shopify_attributes }}` and block attributes where applicable so they remain editable in the Editor.

## Dynamic section IDs in Liquid

- Sections and blocks use `section.id` and `block.id` for unique DOM IDs (e.g. `id="Slider-{{ section.id }}"`, `id="Details-{{ block.id }}-{{ section.id }}"`). This is correct for Theme Editor: each instance gets a stable, unique ID. Do not replace these with fixed strings.

## Checklist when adding or changing theme code

1. **New or modified section**: Prefer schema `"class"` and class-based selectors in CSS; avoid selectors that depend on a specific `#shopify-section-*` ID if the section can live in a group.
2. **New or modified blocks**: Ensure the block’s root (or the element that should be selectable) has `{{ block.shopify_attributes }}`.
3. **Settings used in Liquid**: Use `section.settings`, `block.settings`, or `settings` so the Theme Editor can change values and see updates in the preview.
4. **Layout/theme.liquid**: CoilShield assets are loaded after base theme assets; Theme Editor injects its own scripts and may add classes (e.g. for preview). Avoid JS or CSS that assumes the section wrapper ID is exactly `shopify-section-header` or `shopify-section-announcement-bar` when sections are in groups.
