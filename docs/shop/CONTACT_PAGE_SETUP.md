# Contact Page (Main Site + Shopify)

## Main site (Astro)

- **Component:** `src/components/hero/ContactHero.astro`
- **Behavior:** Form submits directly to Shopify.
  - **Action:** `{shopBaseUrl}/contact` (from `PUBLIC_SHOP_URL` or `PUBLIC_SHOPIFY_STORE_DOMAIN`).
  - **Method:** `post`
  - **Fields (Shopify names):** `contact[first_name]`, `contact[last_name]`, `contact[email]`, `contact[company]`, `contact[phone]`, `contact[website]`, `contact[country]`, `contact[body]`
- **After submit:** Browser follows Shopify’s redirect (user may land on the shop’s thank-you/contact page). To keep users on the main site and show the existing thank-you experience, you’d need a proxy (main site API receives the form, POSTs to Shopify, then returns success).

## Shopify theme (Taste)

- **Section:** `sections/coilshield-contact.liquid`
- **Styles:** `assets/coilshield-contact.css` (uses `coilshield-tokens.css`)
- **Template:** The default Contact page template is `templates/page.contact.json`, which uses the CoilShield contact section (heading, benefit cards, same form fields). An alternate template `page.contact-coilshield.json` is also available.
- **To use the CoilShield contact layout:** Ensure the Contact page in Shopify admin uses the **contact** template (default). If you created a separate “Contact” page, assign template **contact** (or **contact-coilshield** if you added it) to that page.
- **Form:** `{% form 'contact' %}` with the same field names as the main site so submissions appear consistently in Shopify admin (Contacts / contact form submissions).

## Field alignment

| Main site (ContactHero) | Shopify (coilshield-contact) | Shopify admin |
| ----------------------- | ---------------------------- | ------------- |
| contact[first_name]     | contact[first_name]          | ✓             |
| contact[last_name]      | contact[last_name]           | ✓             |
| contact[email]          | contact[email]               | ✓             |
| contact[company]        | contact[company]             | ✓             |
| contact[phone]          | contact[phone]               | ✓             |
| contact[website]        | contact[website]             | ✓             |
| contact[country]        | contact[country]             | ✓             |
| contact[body]           | contact[body]                | ✓             |

Privacy/Cookie checkboxes on the main site are for UX only; they are not sent to Shopify.
