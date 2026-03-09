# Webflow CSS guide (Astro + exported Webflow)

This project uses **exported Webflow CSS** (framework, custom, pages) plus **Tailwind** and **custom overrides**. This guide aligns with Webflow MCP server guidance and keeps re-exports from breaking our site.

---

## 1. Do not modify Webflow export files

| File                                                                  | Action                                               |
| --------------------------------------------------------------------- | ---------------------------------------------------- |
| `webflow-framework.css`                                               | **Do not edit.** Re-export overwrites it.            |
| `webflow-custom.css`                                                  | **Do not edit.** Re-export overwrites it.            |
| `webflow-pages.css`                                                   | **Do not edit.** Re-export overwrites it.            |
| `webflow-animations.css`, `webflow-nav.css`, `webflow-mobile-nav.css` | **Do not edit** if they are part of the same export. |

All project-specific overrides and new styles belong in:

- `custom.css` (overrides and component fixes)
- `site.css` (site-level layout/UI)
- `utilities/*.css` (optional; prefer Tailwind where possible)
- Tailwind utility classes in components

---

## 2. Offload to Webflow: use existing framework classes

The Webflow framework already defines many layout utilities. Use them instead of redefining in `custom.css`.

**Prefer Webflow classes when they exist:**

- **Flex:** `.flex-vertical`, `.flex-horizontal` (in `webflow-framework.css`)
- **Gap:** `.flex-gap-0-25`, `.flex-gap-0-5`, `.flex-gap-1-5`, `.flex-gap-1`, `.flex-gap-2`, `.flex-gap-3` (framework uses `grid-column-gap` / `grid-row-gap`)

So:

- Keep using `class="flex-vertical flex-gap-0-5"` etc. in Astro.
- **Remove** duplicate definitions of these from `custom.css` so the framework is the single source. Only add custom rules that truly override (e.g. a specific section that needs different behavior).

If we later move to Tailwind for new components, we’d use `flex flex-col gap-0-5` etc. and leave Webflow classes for legacy or Webflow-dependent sections.

---

## 3. Custom override CSS: longhand only

Webflow tooling expects **longhand** CSS. In our override files (`custom.css`, `site.css`, etc.) use longhand so we don’t conflict with Webflow’s generated styles and stay consistent with the Designer.

| Avoid (shorthand)      | Use (longhand)                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `margin: 1em 0`        | `margin-top: 1em; margin-bottom: 1em;`                                                           |
| `padding: 1em 2em`     | `padding-top: 1em; padding-right: 2em; padding-bottom: 1em; padding-left: 2em;`                  |
| `gap: 1em`             | `grid-column-gap: 1em; grid-row-gap: 1em;` (or keep `gap` if we’re not touching Webflow exports) |
| `transition: all 0.3s` | `transition-property: …; transition-duration: 0.3s;` (or Tailwind)                               |

For **Tailwind**: Tailwind generates its own CSS; we don’t need to change Tailwind’s output. This rule applies to **our** custom CSS files.

---

## 4. Target elements in a re-export-safe way

- Prefer **data attributes** for styling hooks instead of relying on Webflow-generated IDs (which can change on re-export).
- Use **attribute selectors** when you need to target by ID pattern, e.g. `[id*="FeaturedSection"]`, so small ID changes don’t break overrides.
- Reuse **Webflow’s CSS variables** (e.g. `var(--common-used--size-1)`, `var(--color--text)`) in overrides so we stay aligned with the design system after re-exports.

Example:

```css
/* Prefer: data attribute */
[data-section="hero"] {
  margin-top: 0;
}

/* Or: attribute selector if ID is from Webflow */
[id*="hero-section"] {
  margin-top: 0;
}
```

---

## 5. Load order and layers

Current order in `global.css`:

1. `variables.css`
2. Webflow (framework → animations → nav → custom → pages)
3. `site.css`
4. `print.css`

Custom overrides run **after** Webflow, so they win when specificity is equal. If we introduce Tailwind layers, we can do:

```css
@layer base, components, utilities, devlink;
```

so that Webflow/DevLink styles can sit above Tailwind’s base if we ever need that. Right now we use `applyBaseStyles: false` in Tailwind, so Webflow provides the base.

---

## 6. Summary: what to offload where

| Responsibility                                                         | Where                                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Layout utilities already in Webflow (flex-vertical, flex-gap-\*, etc.) | **Webflow** — use framework classes; remove duplicates from `custom.css`.                        |
| New layout/sizing (max-width, gap, spacing)                            | **Tailwind** — use theme (e.g. `max-w-70ch`, `gap-0-5`) in components.                           |
| Overrides that must beat Webflow                                       | **custom.css** or **overrides.css** — longhand only; use data attributes or attribute selectors. |
| Exported Webflow CSS                                                   | **Never edit** — re-export overwrites.                                                           |

This keeps the plan consistent with the Webflow MCP server and keeps re-exports safe.
