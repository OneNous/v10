# Why the Shop Page Doesn’t Match the Reference (Holstee)

You have both the reference HTML and CSS, but the shop page still doesn’t look like the reference. Here’s what’s missing and how to fix it.

---

## 1. **The scraped CSS extract is only the base theme**

**What’s going on:**  
`shop-reference-extract.css` (and thus `shop-reference.css`) was built from the **main** Holstee theme (e.g. one big stylesheet or Project Wallace “all CSS”). That file mostly has:

- `@font-face`
- `:root` / `.color-scheme-*` variables
- Some global layout

It does **not** contain the **component** CSS that actually styles the shop:

- Product cards (`.product-card__wrapper`, `.product-card__image-wrapper`, `.product-card__badge`, `.product-card__info`, etc.)
- Featured collection section (grid, section header, spacing)
- Buttons (`.btn--primary`, `.btn--underline`), media wrapper, etc.

On the reference site, that component CSS is in **separate** assets, e.g.:

- `section-featured-collection.css` (linked in the collection HTML)
- Other section/component files

So even with “both the CSS and the HTML,” the CSS you pasted into the extract is the **wrong slice**: it’s the base theme, not the section/component CSS.

**Fix:**

- **Option A:** Add the **component** CSS (product cards, featured collection, buttons) from `docs/shop/shophome.css.txt` (and product page from `shopproduct.css.txt`) into the extract, then re-run `npm run scope-shop-reference` so `shop-reference.css` includes those rules (scoped under `.shop-layout`).
- **Option B:** Keep the extract as-is and fully replicate the reference look in `shop-theme.css` by copying the relevant rules from `shophome.css.txt` / `shopproduct.css.txt` and scoping them to `.shop-layout`.

---

## 2. **Global CSS is written for the dark site**

**What’s going on:**  
`src/styles/global.css` is written for the main (dark) site:

- `body { background-color: #22282a; color: var(--color--text-body); font-size: 1.14vw; }`
- `.main-wrapper { background-color: #22282a; }`

ShopLayout overrides **background** and **color** with inline styles on `body`, so the cream background and black text are correct. But **font-size: 1.14vw** is still applied to `body` from global.css, so on the shop page the base font can look wrong (too small or too large depending on viewport).

**Fix:**  
In `shop-theme.css`, add a body override for the shop so the reference typography wins, e.g.:

```css
.shop-layout body,
body.shop-layout {
  font-size: 16px; /* or use a ref-based value */
}
```

(Adjust to match the reference’s base font size if different.)

---

## 3. **Markup vs reference – small structural differences**

These don’t break the page but can make the scraped/section CSS not apply as on the reference.

| Item                    | Reference                                                                                                | Current                                                            | Impact                                                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Body classes            | `collection-template all-products-collection blocks-corner--slightly page-loaded`                        | `shop-layout blocks-corner--slightly` (+ `page-loaded` via script) | Ref CSS may target `.collection-template`; we don’t set it. Optional: add `collection-template` (and similar for product page) on body when on that route. |
| Section divider         | A `section-divider page-width` + `border-top no-empty` appears **before** the first featured collection. | We only add a divider **between** sections (`i > 0`).              | Visual: ref has a thin line above the first section too.                                                                                                   |
| Header                  | Dedicated shop header (sticky, menu drawer, search drawer, cart).                                        | Same site **Nav** as rest of site.                                 | Top of page (logo, nav, cart) will never look exactly like Holstee unless you use ShopHeader.astro or replicate that header.                               |
| Product card inner link | Ref wraps the **image** in an `<a href="...">` and has the whole card as a link in some cases.           | We use one `<a class="product-card">` wrapping the whole card.     | Semantics/UX slightly different; visuals can match.                                                                                                        |

---

## 4. **What _is_ aligned**

- **Layout:** ShopLayout uses a light canvas (`#f7f6f2`), `shop-layout__main`, and correct import order (global → shop-reference → shop-theme).
- **Markup:** CollectionSection and CollectionProductCard use the same class names as the reference (`section--featured-collection`, `page-width`, `color-scheme-1`, `product-card`, `product-card__wrapper`, `product-card__image-wrapper`, `product-card__badge`, `product-card__info`, `product-card__title`, `f-price`, `f-badge`, etc.).
- **shop-theme.css:** Already defines many of the same concepts (page-width, section padding, product card layout, f-grid, f-price, f-badge, section divider). What’s missing is the **full** set of ref rules (exact paddings, radii, hover, focus) that live in the ref’s component CSS.

---

## 5. **Recommended order of work**

1. **Stop the wrong font-size on shop:**  
   In `shop-theme.css`, override `body` font-size when `body.shop-layout` (or `.shop-layout body`) so the shop doesn’t use `1.14vw` from global.

2. **Bring in the reference component CSS:**  
   Either:
   - Paste the **product-card and featured-collection** chunks from `docs/shop/shophome.css.txt` (and product page from `shopproduct.css.txt`) into `shop-reference-extract.css`, run `npm run scope-shop-reference`, and keep one scoped ref file, or
   - Copy those same chunks into `shop-theme.css` under `.shop-layout` so product cards and sections match the reference without changing the extract.

3. **Optional:**  
   Add body class `collection-template` (and product-page equivalent) and the section divider before the first section so ref-specific selectors and spacing match.

4. **Optional:**  
   If you want the ref header look, use or adapt `ShopHeader.astro` and use it in ShopLayout instead of the current Nav for `/shop` and `/shop/[handle]`.

---

## Summary

- **Main issue:** The CSS you’re using (extract → shop-reference.css) is the **base** theme (variables, color schemes), not the **component** CSS (product cards, section layout, buttons). So the reference “look” never gets applied.
- **Quick wins:** Override body font-size on the shop, then add the reference product-card (and featured-collection) rules from `shophome.css.txt` into either the extract or `shop-theme.css` scoped under `.shop-layout`.
- **Optional:** Align body classes, section divider, and header if you want pixel-closer parity with the reference.
