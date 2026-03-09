/**
 * GET /api/shopify/customer-token
 *
 * Returns the Shopify customer access token from the httpOnly cookie.
 * Used by the cart script to pre-fill buyer identity before checkout.
 *
 * Returns: { customerAccessToken: string } or {}
 */
import type { APIRoute } from "astro";

const COOKIE_NAME = "shopify_customer_token";

export const GET: APIRoute = async ({ request }) => {
  const cookieHeader = request.headers.get("cookie") || "";
  const token = parseCookie(cookieHeader, COOKIE_NAME);

  if (token) {
    return new Response(JSON.stringify({ customerAccessToken: token }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "private, no-store",
      },
    });
  }

  return new Response(JSON.stringify({}), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "private, no-store",
    },
  });
};

function parseCookie(header: string, name: string): string | null {
  const match = header.match(
    new RegExp("(?:^|;\\s*)" + encodeURIComponent(name) + "=([^;]*)"),
  );
  return match ? decodeURIComponent(match[1]) : null;
}
