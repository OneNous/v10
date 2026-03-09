/**
 * Resource feedback API - "Was this helpful?"
 * Anonymous or authenticated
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
      JSON.stringify({ success: false, error: "Not configured" }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  try {
    const body = await request.json();
    const { resource_slug, helpful } = body;

    if (!resource_slug || typeof helpful !== "boolean") {
      return new Response(
        JSON.stringify({
          success: false,
          error: "resource_slug and helpful (boolean) required",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    let userId: string | null = null;
    const authHeader = request.headers.get("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      const {
        data: { user },
      } = await supabase.auth.getUser(authHeader.slice(7));
      userId = user?.id ?? null;
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    await supabase.from("resource_feedback").insert({
      resource_slug,
      helpful,
      user_id: userId,
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid request" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
