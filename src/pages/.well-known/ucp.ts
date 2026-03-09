/**
 * UCP discovery endpoint: /.well-known/ucp
 * Returns the merchant discovery profile (capabilities, services) per https://ucp.dev
 */

import type { APIRoute } from "astro";
import { getUcpDiscoveryProfile } from "@config/ucp";

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  const origin = url.origin || request.headers.get("origin") || undefined;
  const profile = getUcpDiscoveryProfile(origin);

  return new Response(JSON.stringify(profile), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
