# Themed Store: Commerce Lives on Shopify

The main CoilShield site (Astro) is **marketing only**. All commerce and customer account flows live on the **themed Shopify store** (e.g. `https://shop.coil-shield.com`). This keeps one source of truth and lets Shopify do the work.

---

## What the theme/store handles

| Area                     | Where it lives                               | Main site                                                                                                                                                           |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Collection pages**     | Store `/collections/*`                       | Links to store (e.g. Shop → `/collections/all`)                                                                                                                     |
| **Product pages**        | Store `/products/*`                          | Redirects or links to store                                                                                                                                         |
| **Cart**                 | Store `/cart`                                | Redirect; nav Cart link → store                                                                                                                                     |
| **Checkout**             | Shopify checkout                             | Store cart → checkout                                                                                                                                               |
| **Customer account**     | Store `/account`                             | Nav Account → store; `/account` and `/auth/*` redirect to store when `PUBLIC_SHOP_URL` is set                                                                       |
| **Search**               | Store search (theme or `/search`)            | Can link to store search URL                                                                                                                                        |
| **Policies**             | Store policy pages (refunds, shipping, etc.) | Link from footer or legal                                                                                                                                           |
| **Blog**                 | Store blog (if enabled) or main site         | Optional: link "Blog" to store when using Shopify blog                                                                                                              |
| **Newsletter / contact** | Shopify Email or store form; Inbox for chat  | Main site can link to store; see [SHOPIFY_ADMIN_NOCODE.md](./SHOPIFY_ADMIN_NOCODE.md) (Email, Inbox). Contact form can post to store when `PUBLIC_SHOP_URL` is set. |

---

## What the main site does

- **Marketing:** Home, About, Solutions, Case studies, Contact, FAQ, Legal, Book a meeting.
- **Links only:** Shop, Cart, Account, product URLs → all point to the store when `PUBLIC_SHOP_URL` (or `shopAccountUrl`) is set.
- **No personal data:** Login and account are on the store; we don’t store customer auth or order sync on the main site.

---

## Admin API use

- **Back-office:** Orders, customers, inventory, apps, reports in Shopify Admin.
- **Not for rendering:** The main marketing site does not rely on Admin API for customer-facing pages; the themed store and Shopify’s own features handle that.

---

## Theme export

The current theme is in `docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/`. Customize collection/product/cart/account/search and policies there so that all commerce behavior lives in one place.

---

## Sitemap and SEO

- **Main site sitemap** (`/sitemap` and `@astrojs/sitemap`): Covers marketing pages. When `PUBLIC_SHOP_URL` is set, it includes a **Store** section (Shop, Cart, Account) so one place lists both marketing and store entry points.
- **Store domain**: Shopify provides its own sitemap for product/collection URLs on the store domain. Rely on that for store SEO, or keep the main sitemap’s Store section as entry points only.
- **Canonicals**: Product and collection pages live on the store; canonicals should point to the store URLs so Shopify “does the work” for SEO there.
