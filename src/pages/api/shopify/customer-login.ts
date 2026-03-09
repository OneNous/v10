/**
 * POST /api/shopify/customer-login
 *
 * Authenticates a Shopify customer via the Storefront API.
 * On success, sets an httpOnly cookie with the customer access token
 * and returns basic customer info.
 *
 * Body: { email: string, password: string }
 */
import type { APIRoute } from "astro";
import {
  createCustomerAccessToken,
  getCustomer,
} from "@utils/shopify-customer";

const COOKIE_NAME = "shopify_customer_token";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export const POST: APIRoute = async ({ request }) => {
  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const { email, password } = body;

  if (!email || !password) {
    return jsonResponse({ error: "Email and password are required" }, 400);
  }

  const { token, errors } = await createCustomerAccessToken(email, password);

  if (!token) {
    return jsonResponse({ error: errors[0] || "Authentication failed" }, 401);
  }

  // Fetch basic customer info to return to the client
  const customer = await getCustomer(token.accessToken);

  const cookieExpiry = new Date(token.expiresAt);
  const maxAge = Math.min(
    COOKIE_MAX_AGE_SECONDS,
    Math.floor((cookieExpiry.getTime() - Date.now()) / 1000),
  );

  return new Response(
    JSON.stringify({
      customer: customer
        ? {
            email: customer.email,
            firstName: customer.firstName,
            lastName: customer.lastName,
            displayName: customer.displayName,
          }
        : null,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": `${COOKIE_NAME}=${token.accessToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`,
      },
    },
  );
};

function jsonResponse(data: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
