/**
 * @deprecated Account and orders are managed on the Shopify store. When PUBLIC_SHOP_URL
 * (or shopAccountUrl) is set, the main site redirects /account and /auth/* to the store.
 * This API was used only for Supabase-authenticated users to sync/view orders via Admin API.
 * All identity and order history now live in Shopify; this route returns 410 Gone.
 *
 * Legacy: Shopify sync – orders and customer link for Supabase users.
 * UCP: mapShopifyOrderToUcpOrder (src/utils/ucp.ts).
 */

import type { APIRoute } from "astro";

const DEPRECATED_MESSAGE =
  "Account and orders are managed on the Shopify store. Sign in at the store's account page.";

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({ deprecated: true, error: DEPRECATED_MESSAGE }),
    { status: 410, headers: { "Content-Type": "application/json" } },
  );
};

export const POST: APIRoute = async () => {
  return new Response(
    JSON.stringify({ deprecated: true, error: DEPRECATED_MESSAGE }),
    { status: 410, headers: { "Content-Type": "application/json" } },
  );
};
