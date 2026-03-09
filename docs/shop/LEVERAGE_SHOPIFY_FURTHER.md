# Other Ways to Leverage Shopify

Beyond the current setup (themed store for commerce, main site for marketing + links), here are additional ways to leverage Shopify. Pick what fits your roadmap and plan (Basic/Shopify/Advanced/Plus).

---

## 1. **Shopify Markets (multi‑region / multi‑currency)**

- **What:** Sell to multiple countries from one store with localized prices, domains/subfolders, and languages. Geolocation or a country/language selector on the store.
- **Leverage:** If you sell outside the US (or in CAD, etc.), enable Markets in Shopify Admin and configure currencies/regions. The themed store will show the right prices and checkout experience; no main-site code required.
- **Storefront API:** Supports `localization`, `availableCountries`, and cart/checkout in a market context if you ever need it from the main site.
- **Docs:** [Shopify Markets](https://shopify.dev/docs/apps/build/markets), [Storefront API markets](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/markets).

---

## 2. **Shopify B2B (Plus)**

- **What:** Company accounts, company locations, catalogs, payment terms, draft orders, and B2B-only pricing.
- **Leverage:** If CoilShield sells to contractors or businesses (wholesale, net terms), enable B2B in Admin. The themed store can show a separate B2B storefront or login; orders and catalogs are managed in Shopify. Main site can link “For businesses” or “Wholesale” to the store’s B2B entry (e.g. `/account` or a B2B landing page on the store).
- **Note:** B2B is Shopify Plus only.
- **Docs:** [Apps and B2B](https://shopify.dev/docs/apps/build/b2b).

---

## 3. **Subscriptions (Shopify Plus or subscription apps)**

- **What:** Recurring orders (e.g. maintenance plans, anode replacement schedules). Shopify has native subscription features and eligibility flags (`eligibleForSubscriptions`, etc.).
- **Leverage:** If you offer recurring plans, configure them in Shopify (or via an app). Themed store handles signup and management; main site can link “Subscribe” or “Maintenance plans” to the store.
- **Docs:** Subscription contracts and Storefront API subscription support; check plan eligibility.

---

## 4. **Shopify Email / marketing on Shopify**

- **What:** Shopify Email for transactional and marketing emails (order confirmation, abandoned cart, post-purchase, newsletters).
- **Leverage:** Move or duplicate newsletter signup to the store (e.g. footer form that adds customers to a “Newsletter” segment). Use Shopify’s abandoned cart and post-purchase flows instead of building your own. Reduces reliance on main-site newsletter/contact APIs if desired (see [THEMED_STORE_COMMERCE.md](./THEMED_STORE_COMMERCE.md)).
- **Checklist:** [SHOPIFY_ADMIN_NOCODE.md](./SHOPIFY_ADMIN_NOCODE.md#1-shopify-email--marketing).
- **Docs:** Shopify Admin → Marketing; [marketing automations](https://shopify.dev/docs/apps/build/marketing-analytics/automations) if you build app triggers/actions.

---

## 5. **Webhooks (Admin API)**

- **What:** HTTP callbacks when events happen (e.g. `orders/create`, `customers/create`, `products/update`).
- **Leverage:** From a small backend or serverless function (not the main Astro site), subscribe to webhooks to: sync orders to a CRM, update analytics, trigger internal notifications, or keep a read-only mirror for reporting. Keeps “source of truth” in Shopify and avoids storing full order/customer data on the main site.
- **Docs:** [Webhooks](https://shopify.dev/docs/api/admin-rest/latest/resources/webhook); requires a persistent endpoint (e.g. Vercel serverless or a small app).

---

## 6. **Shopify Flow (Plus)**

- **What:** No-code automations in Admin (e.g. “When order is created and total > X, tag customer and send Slack message”).
- **Leverage:** Use Flow for back-office: tag high-value customers, notify team on large orders, low-stock alerts, etc. No main-site code; all in Admin.
- **Checklist:** [SHOPIFY_ADMIN_NOCODE.md](./SHOPIFY_ADMIN_NOCODE.md#2-shopify-flow-plus-only).
- **Docs:** [About Flow](https://shopify.dev/docs/apps/build/flow); you can also build custom Flow triggers/actions via apps.

---

## 7. **Metaobjects + Storefront API (content on main site)**

- **What:** Custom content models in Shopify Admin (e.g. “Sizing guide”, “FAQ set”, “Installation tips”) with Storefront API access when `access.storefront = "public_read"`.
- **Leverage:** Store structured, editable content in Shopify and fetch it from the main site via Storefront API (e.g. sizing guide, product-specific FAQs). One CMS for both store and marketing site.
- **Docs:** [Metaobjects](https://shopify.dev/docs/apps/build/metaobjects), [Storefront API metaobject queries](https://shopify.dev/changelog/storefront-api-metaobject-queries).

---

## 8. **Predictive search**

- **What:** Search suggestions (products, collections, pages, articles) as the customer types. Available in Liquid (theme) and via Storefront API `predictiveSearch`.
- **Leverage:** Your `shopify.ts` already has `PREDICTIVE_SEARCH_QUERY`. You could: (a) ensure the **themed store** uses predictive search in the theme (Search & Discovery / theme sections), and/or (b) add a “Search the store” link from the main site to the store’s search URL (e.g. `shopBaseUrl/search?q=...`) so users get full store search and results on Shopify.
- **Docs:** [Predictive search in themes](https://shopify.dev/docs/storefronts/themes/navigation-search/search/predictive-search), Storefront API `predictiveSearch` query.

---

## 9. **Shopify Blog (and articles)**

- **What:** Built-in blog and articles on the store with Liquid and Storefront API.
- **Leverage:** Use the store’s blog for product updates, installation tips, or news; link “Blog” or “Resources” from the main site to the store blog. Keeps content and commerce in one place. Optionally fetch selected articles via Storefront API for highlights on the main site.
- **Docs:** Storefront API `blog`, `article`; theme blog templates.

---

## 10. **Gift cards, discount codes, promo rules**

- **What:** Native gift cards and discount codes (and, on Plus, scriptable discounts and cart/checkout scripts).
- **Leverage:** All handled on the store: create and manage in Admin; theme and checkout show them. No main-site logic needed; main site can link to a “Gift cards” or “Offers” page on the store if desired.

---

## 11. **Shopify Inbox / live chat**

- **What:** Live chat and messaging for the store.
- **Leverage:** Enable Inbox (or similar) on the store so support happens where customers shop. Main site Contact form can post to the store when `PUBLIC_SHOP_URL` is set; an optional “Contact us on the store” link (shown when store URL is set) lets users open the store for chat.
- **Checklist:** [SHOPIFY_ADMIN_NOCODE.md](./SHOPIFY_ADMIN_NOCODE.md#3-shopify-inbox-live-chat-on-the-store).

---

## 12. **Analytics and reports**

- **What:** Built-in analytics, dashboards, and reports in Admin; also Sales and Customer API for custom reporting.
- **Leverage:** Use Admin for day-to-day reporting. If you need a custom internal dashboard, a small app or serverless job can use the Admin API (read-only) to pull orders, revenue, and customers and display them elsewhere—without duplicating order storage on the main site.
- **Checklist:** [SHOPIFY_ADMIN_NOCODE.md](./SHOPIFY_ADMIN_NOCODE.md#4-analytics-and-reports).

---

## 13. **POS (if you do events or retail)**

- **What:** Shopify POS for in-person sales, events, pop-ups.
- **Leverage:** Same products and inventory as the online store; orders and customers stay in Shopify. Main site can link “Find us at events” or “Visit a partner” to a store page or map.

---

## 14. **Product recommendations**

- **What:** “You might also like” / related products. Storefront API has `productRecommendations(productId)`; themes and apps can surface these.
- **Leverage:** Your `shopify.ts` already has a product recommendations query. Themed store can show recommendations on product pages. If you ever add a small “Featured products” or “Related” block on the main site (e.g. on EMS or solution pages), you could call the Storefront API server-side and link to the store for add-to-cart.

---

## 15. **UCP (Unified Checkout / future use)**

- **What:** Unified Checkout Protocol for interoperable checkout and order data.
- **Leverage:** You already have `buildUcpCheckoutCreateFromShopifyCart` and UCP types. If you integrate with a UCP-compliant provider later, you can validate payloads with the UCP MCP and keep using Shopify as the cart/order source while conforming to UCP for that provider.

---

## Quick reference by “where it lives”

| Leverage                                                                    | Where it’s configured                    | Main site change                                             |
| --------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------ |
| Markets, B2B, Subscriptions, Email, Flow, Gift cards, Inbox, Analytics, POS | Shopify Admin (and theme where relevant) | Optional: add links (e.g. Blog, Wholesale, Contact) to store |
| Webhooks                                                                    | Your backend / serverless                | New endpoint to receive webhooks                             |
| Metaobjects for content                                                     | Admin + Storefront API                   | Optional: fetch metaobjects in Astro for sizing/FAQ blocks   |
| Predictive search                                                           | Theme + optional Storefront API          | Optional: store search URL or API-driven search link         |
| Product recommendations                                                     | Theme; already in `shopify.ts`           | Optional: “Related products” block linking to store          |

---

**Summary:** Most leverage is “turn it on in Shopify and point the main site at the store where needed.” Deeper integration (webhooks, metaobjects, reporting) is optional and can be added incrementally. See [THEMED_STORE_COMMERCE.md](./THEMED_STORE_COMMERCE.md) for the current split of responsibilities.
