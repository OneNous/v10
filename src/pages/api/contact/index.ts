/**
 * Contact form API - dual-writes to Supabase (backup)
 * HubSpot submission happens client-side; this stores a backup.
 * Optional: you can also link Contact to a store page or use a Shopify form
 * so contact lives in the themed store (see docs/shop/THEMED_STORE_COMMERCE.md).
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
      JSON.stringify({ success: false, error: "Supabase not configured" }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, message } = body;

    if (!email || !message) {
      return new Response(
        JSON.stringify({ success: false, error: "Email and message required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { error } = await supabase.from("contact_submissions").insert({
      first_name: firstName || "",
      last_name: lastName || "",
      email,
      phone: phone || null,
      message,
      source: "contact-form",
    });

    if (error) {
      return new Response(
        JSON.stringify({ success: false, error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Submitted" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid request" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
