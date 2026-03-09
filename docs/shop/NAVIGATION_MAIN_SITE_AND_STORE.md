# Navigation: Main Site ↔ Themed Store

This doc maps how users move between the main website (coil-shield.com) and the Shopify themed store (e.g. shop.coil-shield.com), so no one gets stuck on the store with no way back. **The store theme must be configured with the main site URL** for “back” links to appear.

---

## 1. Required theme setting (store → main site)

**Theme settings → Brand information**

| Setting                     | Purpose                                                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Main website URL**        | Full URL of the main site (e.g. `https://coil-shield.com`). When set, the store shows “Go back” (or custom label) in header, mobile menu, and footer. |
| **Main website link label** | Optional. Default: `Go back` (≤2 words). Can be customized in Theme settings.                                                                         |

**If Main website URL is blank:** Users on the store will not see any explicit link back to the main site (they can still use the browser back button or type the main URL). **Always set this** for CoilShield so the store never feels like a dead end.

---

## 2. Main site → Store (entry points)

| From (main site)                    | To (store)           | How                                                                                     |
| ----------------------------------- | -------------------- | --------------------------------------------------------------------------------------- |
| **Nav**                             | Shop                 | “Shop” link → `{shopBaseUrl}/collections/all`                                           |
| **Nav**                             | Cart                 | Cart icon → `{shopBaseUrl}/cart` (or opens cart drawer if no shop URL)                  |
| **Nav**                             | Account              | Account icon → `{shopAccountUrl}` (store account/login)                                 |
| **Footer**                          | Shop                 | “Shop” under Products → `{shopBaseUrl}/collections/all`                                 |
| **Footer**                          | Contact / Newsletter | “Newsletter” (if configured) → `{shopBaseUrl}/contact`                                  |
| **Homepage**                        | Shop                 | Featured products CTA → store product/collection URLs                                   |
| **Shop index** (`/shop`)            | Store                | Redirect → `{shopBaseUrl}/collections/all`                                              |
| **Cart page** (`/cart`)             | Store cart           | Redirect → `{shopBaseUrl}/cart`                                                         |
| **Product page** (`/shop/[handle]`) | Store product        | Redirect → `{shopBaseUrl}/products/{handle}`                                            |
| **Contact form submit**             | Store                | Form `action` → `{shopBaseUrl}/contact` (browser follows Shopify redirect after submit) |

Config: `siteConfig.shopBaseUrl` and `siteConfig.shopAccountUrl` from `@config/site` (env: `PUBLIC_SHOP_URL` or `PUBLIC_SHOPIFY_STORE_DOMAIN`).

---

## 3. Store → Main site (exit points)

All of these **depend on Theme settings → Brand information → Main website URL** being set.

| Location                 | Where it appears                                                                                   | Markup / notes                                                                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Header**               | Desktop: last item in main nav (same row as Home, Catalog, Contact).                               | `header-mega-menu.liquid` / `header-dropdown-menu.liquid`: `header__menu-item list-menu__item link link--text`                                                              |
| **Mobile menu (drawer)** | When hamburger is open; first item in menu list.                                                   | `header-drawer.liquid`: `menu-drawer__menu-item link link--text list-menu__item`                                                                                            |
| **Footer**               | (1) Inside “Brand information” block if that block is present. (2) In footer bottom/copyright row. | `footer.liquid`: `link link--text`                                                                                                                                          |
| **404 page**             | On store 404 template.                                                                             | `main-404.liquid`: “Go back” + “Continue shopping” (see below)                                                                                                              |
| **Account (legacy)**     | Account index page (orders list). Next to "Log out".                                               | `main-account.liquid`: "Go back" (or custom label) when Main website URL is set. Styled in `coilshield-main.css` (`.customer__account-links`, `.customer__main-site-link`). |

**Styling:** Main-site links use the theme’s `link link--text` and CoilShield overrides in `coilshield-main.css` (`header nav item / menu-drawer__menu-item; footer uses `.footer .link`) so they match the rest of the theme (no random inline CSS).

---

## 4. Store-internal navigation (no main site link)

These are normal store pages; “back to main site” is still only via header, footer, and 404.

| Page type                                    | Has header/footer?                    | Back to main site                                                                            |
| -------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| Home (index)                                 | Yes                                   | Header + footer link                                                                         |
| Collections / products                       | Yes                                   | Header + footer link                                                                         |
| Cart                                         | Yes                                   | Header + footer link                                                                         |
| Checkout                                     | Shopify host (no theme header/footer) | No link; user returns to store or main site via email/order confirmation links or manual URL |
| Account (login, register, orders, addresses) | Yes                                   | Header + footer link                                                                         |
| Contact                                      | Yes (CoilShield contact section)      | Header + footer link                                                                         |
| 404                                          | Yes (theme layout)                    | Header + footer + **404 section** “Go back” button                                           |
| Password page                                | Custom layout                         | No theme footer; consider adding main site link in password template if needed               |

---

### Customer account dropdown (new Customer Accounts)

If the store uses **Shopify's new Customer Accounts** (Orders / Profile in the nav and the profile dropdown with Profile, Settings, Sign out), that dropdown is **controlled by Shopify**, not the theme. The theme cannot add or change items there.

To show a "Go back" or "Main site" option in that dropdown:

1. In **Shopify Admin** go to **Settings → Checkout and accounts** (or **Content → Menus**, depending on your Shopify version).
2. Find the **customer account menu** (header/navigation for the account area).
3. Add a new menu item with an **external URL** pointing to your main site (e.g. `https://coil-shield.com`) and a label like "Go back" or "Main site".

No theme code change is required; the link is managed in the admin.

---

## 5. Summary checklist

- [ ] **Theme settings:** Main website URL set (e.g. `https://coil-shield.com`). Label optional.
- [ ] **Main site:** `PUBLIC_SHOP_URL` (or `PUBLIC_SHOPIFY_STORE_DOMAIN`) set so Shop/Cart/Account point to the store.
- [ ] **Store header:** Main-site link visible on desktop; same style as other header links.
- [ ] **Store mobile menu:** Main-site link at top of drawer; same style as menu links.
- [ ] **Store footer:** Main-site link in brand block and/or copyright row; same style as footer links.
- [ ] **Store 404:** “Go back” and “Continue shopping” so users aren’t stuck.

Adding new “back to main site” buttons elsewhere (e.g. cart empty state, thank-you page) should use the same classes: `link link--text` and, if in header nav, `header__menu-item list-menu__item`, so they match the theme.
