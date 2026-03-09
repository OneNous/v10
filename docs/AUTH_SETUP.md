# Auth & Shopify Sync Setup

This document describes how to configure Supabase authentication and Shopify order/customer sync.

## Supabase Full Integration

In addition to auth and profiles, we support:

- **Profiles** – Extended with phone, company, newsletter_opt_in
- **Notifications** – Realtime in-app notifications
- **Contact form backup** – Dual-write to Supabase alongside HubSpot
- **Newsletter** – `/api/newsletter` for email capture
- **Wishlists** – Add/remove products when signed in
- **Resource feedback** – "Was this helpful?" on resource pages

Run `docs/supabase-full-migrations.sql` in Supabase SQL Editor to create all tables. Enable Realtime for `notifications` in Database → Replication.

## Environment Variables Summary

Add these to your `.env` file:

```env
# Supabase (required for auth)
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Shopify (you already have Storefront; add Admin for sync)
PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
# Shopify Admin API - required for orders/customers sync (different from Storefront token)
SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_xxxxxxxxxxxx
```

## Supabase Setup

1. Create a [Supabase](https://supabase.com) project.

2. Add environment variables to `.env` (see above).

   Get these from **Project Settings → API** in the Supabase dashboard.

3. Configure **Auth → URL Configuration** in Supabase:
   - **Site URL**: `https://yourdomain.com` (or `http://localhost:4321` for dev)
   - **Redirect URLs**: Add:
     - `https://yourdomain.com/auth/callback`
     - `https://yourdomain.com/auth/reset-password`
     - `http://localhost:4321/auth/callback`
     - `http://localhost:4321/auth/reset-password`

4. (Optional) Disable email confirmation for faster testing: **Auth → Providers → Email → Confirm email** = off.

## Shopify + Supabase Sync (Orders & Customers)

The **Storefront API** (your existing token) does **not** support orders or customer create. Sync uses the **Admin API** with a separate token.

### Step 1: Create a Shopify Custom App

1. In **Shopify Admin** go to **Settings** (gear) → **Apps and sales channels**.
2. Click **Develop apps** → **Create an app** → **Create app manually**.
3. Name it (e.g. “CoilShield Account Sync”) and click **Create app**.

### Step 2: Configure Admin API Scopes

1. Open the app → **Configuration** → **Admin API integration** → **Edit**.
2. Under **Admin API access scopes** enable:
   - **read_customers** – to look up customers and orders by email
   - **write_customers** – to create a Shopify customer when a user signs up/syncs
   - **read_orders** – to fetch order history
3. Click **Save**.

### Step 3: Install the App and Get the Token

1. Go to **API credentials** (or **Install app**).
2. Click **Install app** and confirm.
3. Under **Admin API access token** click **Reveal token once** and copy it (starts with `shpat_`).
4. Add to `.env` (no quotes, no spaces):
   ```env
   SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_xxxxxxxxxxxx
   ```

**Important:** This token is secret. Use it only in server-side code (the sync API). Never expose it in the browser or in client bundles.

### Step 4: Supabase Profiles Table (Optional but Recommended)

To store the link between Supabase users and Shopify customers (and auto-create profiles on signup):

1. In **Supabase Dashboard** go to **SQL Editor**.
2. Run the migration from **`docs/supabase-profiles-migration.sql`** (copy/paste the full file contents and run).

This creates a `profiles` table with `shopify_customer_id` and a trigger that creates a profile row when a user signs up. The sync API will save the Shopify customer id to `profiles` when the user clicks **Sync now** on the account page.

### Sync Flow

1. User signs in with Supabase → goes to **Account** (`/account`).
2. **GET** `/api/shopify/sync` runs on page load and fetches orders by the user’s email (if Admin API is configured).
3. User clicks **Sync now** → **POST** `/api/shopify/sync`:
   - Finds or creates a Shopify customer by email (and optional full name).
   - Saves `shopify_customer_id` to Supabase `profiles` if the table exists.
   - Returns updated orders.

Without `SHOPIFY_ADMIN_ACCESS_TOKEN` set, the account page still works; the Shopify section will show a message that sync requires Admin API configuration.

**Quick sync checklist**

1. Create a Custom App in Shopify Admin and add scopes: `read_customers`, `write_customers`, `read_orders`.
2. Install the app, copy the Admin API access token, and set `SHOPIFY_ADMIN_ACCESS_TOKEN` in `.env`.
3. (Optional) Run `docs/supabase-profiles-migration.sql` in Supabase SQL Editor to add the `profiles` table and auto-create profile on signup.
4. Restart the dev server so it picks up the new env var. Sign in, open **Account**, and click **Sync now**.

### Shopify app credentials (v10.2)

- **Client ID** is in `shopify.app.toml` (`client_id`). Do not commit the app secret.
- **App secret** goes in `.env` only (never commit):
  ```env
  SHOPIFY_APP_API_SECRET_KEY=shpss_xxxxxxxxxxxx
  ```
  Get it from **Shopify Partner Dashboard** → your app → **App setup** → **Client credentials** → **Client secret**. Used for webhook verification and OAuth; keep server-side only.

After changing `shopify.app.toml` (e.g. scopes, URLs), run `shopify app deploy` to push config to Shopify.

### Shopify CLI: link app config

To link this repo’s `shopify.app.toml` to a Shopify app (e.g. **v10.2** in the CoilShield org):

1. **Windows PowerShell:** If `shopify` commands fail with “running scripts is disabled”, run in the same session:
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   ```
2. From the project root run:
   ```bash
   shopify app config link
   ```
3. Choose your **organization** (e.g. CoilShield) and **app name** (e.g. v10.2). The CLI will confirm that `shopify.app.toml` is now linked to that app.
4. To push config changes to Shopify later: `shopify app deploy`.

### Edit and build the app (`shopify app dev`)

With the app linked, you can run **`shopify app dev`** to develop locally. The CLI will tunnel to your dev server and (if applicable) build extensions.

**What’s in the repo**

| Item                   | Location                       | Purpose                                                                                                                                                                                                           |
| ---------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **App config**         | `shopify.app.toml`             | Client ID, `application_url` (e.g. `/app`), scopes (includes `read_products` for Admin block), redirect URLs.                                                                                                     |
| **Theme extension**    | `extensions/coilshield-theme/` | **CoilShield badge** (section block) and **CoilShield** (app embed). Add in **Online Store → Themes → Customize** (Apps section or Theme settings → App embeds). Edit `blocks/*.liquid` and schemas to customize. |
| **Admin UI extension** | `extensions/coilshield-admin/` | Block on **Product details** in Shopify Admin. Merchants pin **CoilShield** on product pages. Edit `src/BlockExtension.jsx` and `locales/en.default.json`.                                                        |
| **App home**           | `src/pages/app/index.astro`    | Page shown when the app is opened in Shopify Admin (iframe). Linked from `application_url`.                                                                                                                       |

**Workflow**

1. Run **`shopify app dev`** (and keep **`npm run dev`** running so the Astro site is available).
2. Use the URL the CLI prints to open the app in your dev store Admin.
3. **Theme:** Edit `extensions/coilshield-theme/blocks/*.liquid` – CLI rebuilds on change. In the theme editor, add the CoilShield badge block or enable the CoilShield app embed.
4. **Admin block:** Open a product in Admin → add/pin the **CoilShield** block. Edit `extensions/coilshield-admin/src/BlockExtension.jsx` and reload.
5. Deploy when ready: **`shopify app deploy`**.

To add more extensions, run **`shopify app generate extension`** and choose the template (e.g. `theme`, `admin_block`, `admin_action`).

## Auth Pages

- **Sign in**: `/auth/sign-in`
- **Sign up**: `/auth/sign-up`
- **Forgot password**: `/auth/forgot-password`
- **Reset password**: `/auth/reset-password` (from email link)
- **Callback**: `/auth/callback` (email confirmation redirect)
- **Account**: `/account` (protected, requires sign-in)

## Auth Route Testing Checklist

| Route                   | Expected behavior                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `/auth/sign-in`         | Form loads; invalid credentials show "Invalid login credentials"; valid creds redirect to `/account`.  |
| `/auth/sign-up`         | Form loads; submit creates user or shows "Check your email" if confirmation is required.               |
| `/auth/forgot-password` | Form loads; submit sends reset email or shows success/error.                                           |
| `/auth/reset-password`  | Form loads; used after clicking email link to set new password.                                        |
| `/auth/callback`        | With no hash/session, redirects to `/auth/sign-in`; after email confirmation, redirects to `/account`. |
| `/account`              | When not signed in, redirects to `/auth/sign-in`; when signed in, shows profile and Shopify sync.      |

Run the dev server (`npm run dev`) and open each route to verify.

## Production Notes

- Keep `SHOPIFY_ADMIN_ACCESS_TOKEN` server-side only.
- Configure Supabase redirect URLs for your production domain.
- Use strong passwords; Supabase enforces minimum length.
- Consider rate limiting the sync API in production.
