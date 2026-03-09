# Commit prep: Shopify theme + GitHub

**Date:** 2026-02-08  
**Branch:** `cursor`  
**Status:** All changes staged (`git add -A`). Ready to commit and push.

---

## Pre-commit checks

| Check                  | Result                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `npm run check`        | Passed (0 errors, 0 warnings)                                                         |
| `npm run format:check` | Some existing Prettier/parser warnings. Optional: run `npm run format` before commit. |

---

## Staged changes summary

- **Main site (Astro):** Modified components, pages, scripts, styles, config; removed shop components/scripts and test-results; new docs, scripts, and e2e test.
- **Shopify theme export:** Full theme in `docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/`, including:
  - **coilshield-main.css:** image-with-text heading 80px→60px; footer links no underline (Back to main website, Catalog, etc.).

---

## 1. Commit to GitHub

From repo root:

```bash
git commit -m "feat: main site updates + Shopify theme export (CoilShield CSS)

- Main site: layout, hero, ICCP/MVNO/sacrificial-anode sections, contact form,
  nav/footer, shop redirects; remove in-repo shop UI and cart scripts; content
  and config updates; new docs, scripts, e2e shop test
- Theme export: coilshield-main.css — image-with-text heading 60px, footer
  link underlines removed (main site link + menu items)
- Add docs/shop theme export snapshot and commit-prep notes"
```

Then push (do not push to `main` directly; use PR or push to `cursor`):

```bash
git push origin cursor
```

---

## 2. Deploy theme to Shopify

The theme source is in **docs/shop/theme_export**shop-coil-shield-com-taste**08FEB2026-1241pm/**.

**Option A – Shopify CLI (recommended)**  
From the theme directory or project root with CLI linked to your store:

```bash
cd docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm
shopify theme push
```

Or, if you use a different workflow (e.g. `shopify theme dev` then publish), run that from this folder.

**Option B – Manual upload**

1. Zip the folder `theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm` (or use existing `theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm.zip` if it matches).
2. In Shopify Admin: **Online Store → Themes → Add theme → Upload zip**.
3. Publish the new theme or replace the current one as needed.

**After deploy:** Confirm on the live store: “Need help choosing?” heading at 60px, footer “Back to main website” and menu links (e.g. Catalog) with no underline.

---

## Reference

- **CLAUDE.md:** Never push to `main`; use feature branches and PRs. Run `npm run check` before commit.
- **docs/shop/NAVIGATION_MAIN_SITE_AND_STORE.md:** Main site ↔ store navigation and theme “Main website URL” setting.
