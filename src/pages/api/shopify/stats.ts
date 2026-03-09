/**
 * Store stats from Shopify Admin API (shop name, orders count).
 * Requires PUBLIC_SHOPIFY_STORE_DOMAIN and SHOPIFY_ADMIN_ACCESS_TOKEN.
 */

import type { APIRoute } from "astro";

const STORE_STATS_QUERY = `
  query StoreStats {
    shop { name }
    ordersCount(limit: 10000) { count }
  }
`;

const JSON_HEADERS = { "Content-Type": "application/json" } as const;

export const prerender = false;

function jsonResponse(body: object, status: number, cache?: string): Response {
  const headers = { ...JSON_HEADERS, ...(cache && { "Cache-Control": cache }) };
  return new Response(JSON.stringify(body), { status, headers });
}

export const GET: APIRoute = async () => {
  const storeDomain = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN as
    | string
    | undefined;
  const adminToken = import.meta.env.SHOPIFY_ADMIN_ACCESS_TOKEN as
    | string
    | undefined;

  if (!storeDomain || !adminToken) {
    return jsonResponse(
      { configured: false, error: "Admin API not configured" },
      503,
    );
  }

  const host = storeDomain.replace(/^https?:\/\//, "");
  const url = `https://${host}/admin/api/2024-01/graphql.json`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": adminToken,
      },
      body: JSON.stringify({ query: STORE_STATS_QUERY }),
    });

    if (!res.ok) {
      return jsonResponse(
        { configured: true, error: `Shopify API ${res.status}` },
        502,
      );
    }

    const json = (await res.json()) as {
      data?: { shop?: { name: string }; ordersCount?: { count: number } };
      errors?: Array<{ message: string }>;
    };

    if (json.errors?.length) {
      return jsonResponse(
        { configured: true, error: json.errors[0]?.message ?? "GraphQL error" },
        502,
      );
    }

    const shopName = json.data?.shop?.name ?? "";
    const ordersCount = json.data?.ordersCount?.count ?? 0;

    return jsonResponse(
      { configured: true, shopName, ordersCount },
      200,
      "private, max-age=60",
    );
  } catch (err) {
    return jsonResponse(
      {
        configured: true,
        error: err instanceof Error ? err.message : "Request failed",
      },
      502,
    );
  }
};
