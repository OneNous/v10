# Shop subdomain DNS setup (shop.coil-shield.com → Shopify)

This guide gets `shop.coil-shield.com` pointing to your Shopify store (Spotlight theme) and fixes the Cloudflare Error 1001.

---

## 1. Stop Vercel from claiming shop.coil-shield.com

**Problem:** If `shop.coil-shield.com` is added in Vercel and set to “Connect to an environment” (e.g. Production), Vercel tells you to point the subdomain to Vercel. That conflicts with Shopify—the subdomain must point to Shopify only.

**Fix:**

1. In **Vercel** → your project → **Settings** → **Domains**.
2. Find **shop.coil-shield.com**.
3. Click **Edit** (or the three dots) → **Remove** and confirm.

Do **not** add `shop.coil-shield.com` back to Vercel. Your main site stays on `coil-shield.com` and `www.coil-shield.com`; only the shop subdomain goes to Shopify.

---

## 2. Where is DNS actually managed?

You have both **IONOS** and **Cloudflare** in the mix. DNS only works from one place per “delegation” (usually the place whose nameservers are set at your registrar).

- **Cloudflare Error 1001** on `shop.coil-shield.com` means the request is hitting Cloudflare, so either:
  - Your domain’s **nameservers** are at Cloudflare (e.g. `*.ns.cloudflare.com`), or
  - The subdomain is CNAME’d to something that goes through Cloudflare.

**You must change DNS in the place that is authoritative** (where the nameservers point):

- If nameservers are **Cloudflare** → manage the `shop` record in **Cloudflare**.
- If nameservers are **IONOS** → manage the `shop` record in **IONOS**.

To see who is authoritative: at your **domain registrar** (where you bought coil-shield.com), check “Nameservers” or “DNS”. If they show Cloudflare (e.g. `xxx.ns.cloudflare.com`), use Cloudflare for all DNS. If they show IONOS, use IONOS.

---

## 3. Set the correct DNS record for shop

Shopify’s instructions in your screenshot:

- **Remove** any existing **A** record for **shop** that has value **216.150.1.1** (or any other old IP).
- **Add or update** so that you have **exactly one** A record:
  - **Name/Host:** `shop` (for shop.coil-shield.com)
  - **Type:** A
  - **Value/Points to:** `23.227.38.65`

Do this in the same place that is authoritative (Cloudflare or IONOS).

### If DNS is managed in **IONOS**

1. Log in to IONOS → **Domains** → select **coil-shield.com** → **Manage** → **DNS** (or “DNS settings”).
2. Filter or find records for **shop** (shop.coil-shield.com).
3. **Delete** any A record for `shop` that does **not** point to `23.227.38.65` (e.g. 216.150.1.1 or 216.150.16.193).
4. If there is no A record for `shop`, **Add**:
   - Type: **A**
   - Host/Name: **shop**
   - Value: **23.227.38.65**
5. If there is already an A record for `shop` with a different IP, **Edit** it and set the value to **23.227.38.65**.
6. Save. Leave MX/TXT/CNAME for `shop` (mail, etc.) as they are unless you have a specific reason to change them.

### If DNS is managed in **Cloudflare**

1. Log in to Cloudflare → select the zone **coil-shield.com**.
2. Go to **DNS** → **Records**.
3. Find any **A** record whose **Name** is `shop` (or `shop.coil-shield.com`).
4. **Delete** A records for `shop` that point to anything other than `23.227.38.65`.
5. **Add** (or **Edit** the existing one) so you have exactly one A record:
   - **Type:** A
   - **Name:** `shop`
   - **IPv4 address:** `23.227.38.65`
   - **Proxy status:** **DNS only** (grey cloud). Do **not** proxy (orange cloud) the shop subdomain to Cloudflare; Shopify will handle SSL and hosting.
6. Save.

---

## 4. Wait for propagation and verify in Shopify

- DNS can take from a few minutes up to 24–48 hours (often 5–30 minutes).
- In **Shopify** → **Settings** → **Domains**, open **shop.coil-shield.com** and click **Verify** (or wait for the automatic “Next check”).
- When verification succeeds, status will change from “Needs setup” to “Connected”. Shopify will then provision TLS for the subdomain.

---

## 5. If you still see Cloudflare Error 1001

- **Check nameservers:** At the registrar for coil-shield.com, confirm whether nameservers point to Cloudflare or IONOS. All DNS for `shop` must be edited in that place.
- **No CNAME for shop to Vercel:** After removing the domain from Vercel, ensure there is no CNAME record for `shop` pointing to Vercel (e.g. `cname.vercel-dns.com`). If there is, remove it and use only the A record to `23.227.38.65`.
- **Cloudflare proxy:** If `shop` is in Cloudflare, set the A record to **DNS only** (grey cloud), not proxied (orange).

---

## 6. After shop.coil-shield.com is connected

- In Shopify, you can set **shop.coil-shield.com** as the primary domain (or leave coil-shield.myshopify.com as primary; both work).
- Publish your **Spotlight** theme so the storefront is served at shop.coil-shield.com.
- In this project’s `.env` set:
  ```env
  PUBLIC_SHOP_URL=https://shop.coil-shield.com
  ```
  so all “Shop” / “Cart” / product links on the main site go to the Shopify store.

---

## Quick checklist

| Step | Action                                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------------- |
| 1    | Remove **shop.coil-shield.com** from Vercel project domains.                                             |
| 2    | Confirm whether DNS is authoritative at **Cloudflare** or **IONOS** (nameservers at registrar).          |
| 3    | In that system, ensure **one** A record: **shop** → **23.227.38.65**. Remove other A records for `shop`. |
| 4    | In Cloudflare (if used), set the `shop` A record to **DNS only** (grey cloud).                           |
| 5    | Wait 5–30 min (or up to 48 h), then in Shopify Domains click **Verify** for shop.coil-shield.com.        |
| 6    | Set `PUBLIC_SHOP_URL=https://shop.coil-shield.com` in `.env` and redeploy the main site if needed.       |
