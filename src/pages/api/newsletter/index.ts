/**
 * Newsletter signup API - stores in Supabase.
 * Optional: use Shopify Email or a store form for newsletter; link from main site
 * to avoid duplicating (see docs/shop/THEMED_STORE_COMMERCE.md).
 */

import type { APIRoute, APIContext } from "astro";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const prerender = false;

export const POST: APIRoute = async (context: APIContext) => {
  const { request } = context;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return new Response(
      JSON.stringify({ success: false, error: "Newsletter not configured" }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  try {
    const body = await request.json();
    const email = body?.email?.trim();

    if (!email) {
      return new Response(
        JSON.stringify({ success: false, error: "Email required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { error } = await supabase.from("newsletter_subscribers").upsert(
      {
        email,
        source: body.source || "website",
        opted_in_at: new Date().toISOString(),
        unsubscribed_at: null,
      },
      { onConflict: "email" },
    );

    if (error) {
      return new Response(
        JSON.stringify({ success: false, error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Subscribed" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid request" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
