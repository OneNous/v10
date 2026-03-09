# Shopify Admin: No-Code Leverage (Email, Flow, Inbox, Analytics)

These four areas are configured entirely in **Shopify Admin** (and, where noted, on the **themed store**). No changes to the main CoilShield (Astro) codebase are required—only optional links from the main site to the store.

---

## 1. Shopify Email / marketing

**What:** Newsletters, abandoned cart, post-purchase, and other marketing emails from Shopify.

**Steps:**

1. **Shopify Admin → Marketing → Shopify Email**  
   Create campaigns and automations (e.g. welcome series, abandoned cart, post-purchase).

2. **Newsletter on the store**  
   Add a newsletter signup (footer or dedicated section) on the **themed store** so signups become customers/contacts in Shopify and can be used in Shopify Email. Optionally link “Newsletter” from the main site footer to a store page that has the signup form.

3. **Main site**  
   Current: `src/pages/api/newsletter/index.ts` writes to Supabase. You can keep it as-is, or phase it out and link “Newsletter” to the store so one source of truth lives in Shopify.

**Result:** One place for email lists and campaigns; no main-site code for sending.

---

## 2. Shopify Flow (Plus only)

**What:** No-code automations (triggers → conditions → actions) in Admin.

**Steps:**

1. **Shopify Admin → Apps → Shopify Flow** (or **Settings → Automation** depending on plan).  
   Install/enable Flow if available.

2. **Examples:**
   - When **order created** and total > $X → tag customer “high-value”, send Slack/email to team.
   - When **inventory low** → send internal notification.
   - When **customer created** → add to a “Newsletter” segment or tag.

**Result:** Back-office automations without any code on the main site.

**Docs:** [About Flow](https://shopify.dev/docs/apps/build/flow).

---

## 3. Shopify Inbox (live chat on the store)

**What:** Live chat and messaging for visitors on the online store.

**Steps:**

1. **Shopify Admin → Inbox** (or **Sales channels → Inbox**).  
   Enable Inbox and connect channels (e.g. Shopify Inbox app, Messenger if desired).

2. **Themed store**  
   Inbox typically appears as a chat widget on the storefront (theme or app). No main-site code needed.

3. **Main site Contact**
   - **Option A:** Keep the main-site contact form (current behavior); form can post to store `/contact` when `PUBLIC_SHOP_URL` is set (see ContactHero).
   - **Option B:** Add a line on the contact page: “Prefer chat? [Contact us on the store](store URL)” so users can use Inbox on the store.  
     The main site already supports both: form submits to store when configured; we can add an optional “chat on the store” link (see below).

**Result:** Support/chat happens where customers shop; Contact can point to main-site form and/or store (form + chat).

---

## 4. Analytics and reports

**What:** Built-in analytics, dashboards, and reports in Admin; optional custom dashboard via Admin API.

**Steps:**

1. **Shopify Admin → Analytics / Reports**  
   Use out-of-the-box reports (sales, customers, inventory, etc.). No code.

2. **Optional: custom dashboard**  
   If you need a separate internal dashboard (e.g. on another subdomain or tool), use the **Admin API** (read-only) from a small app or serverless job to pull orders, revenue, customers. That backend is separate from the main Astro site; the main site does not need to call the Admin API for analytics.

**Result:** Day-to-day reporting in Admin; optional custom reporting without touching the main marketing site.

---

## Quick checklist

| Item              | Where to configure    | Main site change                        |
| ----------------- | --------------------- | --------------------------------------- |
| Shopify Email     | Admin → Marketing     | Optional: link Newsletter to store      |
| Shopify Flow      | Admin → Flow (Plus)   | None                                    |
| Shopify Inbox     | Admin → Inbox + theme | Optional: “Chat on the store” link      |
| Analytics/reports | Admin → Analytics     | None; optional custom dashboard via API |

---

See also: [THEMED_STORE_COMMERCE.md](./THEMED_STORE_COMMERCE.md), [LEVERAGE_SHOPIFY_FURTHER.md](./LEVERAGE_SHOPIFY_FURTHER.md).
