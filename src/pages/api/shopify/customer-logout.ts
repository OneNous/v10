/**
 * POST /api/shopify/customer-logout
 *
 * Clears the Shopify customer access token cookie and optionally
 * revokes the token on Shopify's side.
 */
import type { APIRoute } from "astro";
import { deleteCustomerAccessToken } from "@utils/shopify-customer";

const COOKIE_NAME = "shopify_customer_token";

export const POST: APIRoute = async ({ request }) => {
  const cookieHeader = request.headers.get("cookie") || "";
  const token = parseCookie(cookieHeader, COOKIE_NAME);

  // Revoke the token on Shopify if we have one
  if (token) {
    await deleteCustomerAccessToken(token).catch(() => {
      // Best-effort; cookie is cleared regardless
    });
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      // Expire the cookie immediately
      "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
    },
  });
};

function parseCookie(header: string, name: string): string | null {
  const match = header.match(
    new RegExp("(?:^|;\\s*)" + encodeURIComponent(name) + "=([^;]*)"),
  );
  return match ? decodeURIComponent(match[1]) : null;
}
