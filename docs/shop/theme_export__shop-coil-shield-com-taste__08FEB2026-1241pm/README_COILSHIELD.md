# CoilShield Taste theme

Homepage and theme settings copy are aligned with the CoilShield story (prevention beats replacement, 200-year proven tech, warranty reality, coastal/industrial protection). See the main repo’s `docs/STORY_AND_THEME.md` for messaging guidelines.

## Schema alignment (collection & product pages)

The theme’s **collection** and **product** pages are styled to match the schema spec (`docs/collection_page_section_schema.md`, `docs/product_page_section_schema.md`) via **coilshield-main.css**:

- **Canvas:** Background `#22282b` (cream) for body, main content, and light sections.
- **Colors:** Text `#2B2B2B`, link/accent `#2F5D50`, badge `#E8B04A`, card inner/placeholder `#F1ECE2`.
- **Product cards:** White card, rounded corners, soft shadow; media area uses cream-inner; badges use schema gold.
- **Collection grid:** 2 cols (mobile) → 3 (tablet) → 5 (desktop), gap 1.5rem; section header flex with title and “View all” link.
- **Product page:** Gallery and info use schema text color; gallery has white background, rounded corners, shadow; two-column hero gap 3rem; FAQ/collapsible sections use white accordion panels; related products heading centered.

All of the above are CSS-only overrides in `assets/coilshield-main.css`; no Liquid section structure was changed for schema (Taste’s existing sections and snippets are used).

Theme Editor compatibility (section IDs in groups, schema classes, settings, and blocks) is documented in **docs/THEME_EDITOR_COMPATIBILITY.md**. When changing sections or CSS, use that doc so the customizer keeps working.

## Local development (theme dev)

To run the theme locally (e.g. at `http://127.0.0.1:9292`), use the Shopify CLI from this theme directory:

```bash
cd docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm
shop theme dev --store coil-shield.myshopify.com
```

(or `shopify theme dev` if you use the older CLI).

**If you see “The access token provided is expired, revoked, malformed, or invalid”:**

The CLI’s stored auth for the store has expired. Re-authenticate:

1. Stop the dev server (Ctrl+C).
2. Log out: `shop auth logout` (or `shopify auth logout`).
3. Start theme dev again: `shop theme dev --store coil-shield.myshopify.com`.
4. Complete the browser login when prompted; the CLI will store a new token.

Then reload `http://127.0.0.1:9292`.

---

After uploading this theme:

1. **Use actual CoilShield products (required)**  
   The main site expects these product handles. Create them in **Shopify Admin → Products** with matching handles, real titles, descriptions, prices, and product images (no placeholder t‑shirts or example copy):

   | Handle (URL slug)   | Example title / use                    |
   | ------------------- | -------------------------------------- |
   | `iccp-device`       | ICCP device / impressed current system |
   | `commercial-anode`  | Commercial sacrificial anode           |
   | `residential-anode` | Residential sacrificial anode          |
   | `minisplit-anode`   | Mini-split anode                       |

   Then **delete or unpublish** Shopify’s default onboarding product (“Product”, $19.99, t‑shirt) so it never appears on the store.

   The homepage “Featured products” grid shows your **all** collection; once the default product is gone and these products exist, that grid will show only real CoilShield products. To spotlight specific products, add a “Featured product” section in the theme editor and choose a product.

2. **Announcement bar**  
   The bar text and “Go back” are set in **Theme settings** and in the **Header → Announcement** block. Change the announcement text there if needed.

3. **Button labels**  
   Any section that has a button (e.g. image banners, rich text) uses “Learn more” as the default label. Edit the section in the theme editor to set the correct button text and link.
