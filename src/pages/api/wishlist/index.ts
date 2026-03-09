/**
 * Wishlist API - add/remove/list products
 * Requires authenticated user
 */

import type { APIRoute, APIContext } from "astro";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

function getAuthHeader(request: Request): string | null {
  return request.headers.get("Authorization");
}

async function getUserId(authHeader: string | null): Promise<string | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !authHeader?.startsWith("Bearer "))
    return null;
  const token = authHeader.slice(7);
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const {
    data: { user },
  } = await supabase.auth.getUser(token);
  return user?.id ?? null;
}

export const prerender = false;

export const GET: APIRoute = async (context: APIContext) => {
  const { request } = context;
  const userId = await getUserId(getAuthHeader(request));
  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
  const { data, error } = await supabase
    .from("wishlists")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ items: data ?? [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

export const POST: APIRoute = async (context: APIContext) => {
  const { request } = context;
  const userId = await getUserId(getAuthHeader(request));
  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await request.json().catch(() => ({}));
  const { product_handle, product_name, product_image_url } = body;

  if (!product_handle) {
    return new Response(JSON.stringify({ error: "product_handle required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
  const { data, error } = await supabase
    .from("wishlists")
    .upsert(
      {
        user_id: userId,
        product_handle,
        product_name: product_name ?? null,
        product_image_url: product_image_url ?? null,
      },
      { onConflict: "user_id,product_handle" },
    )
    .select()
    .single();

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ item: data }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

export const DELETE: APIRoute = async (context: APIContext) => {
  const { request } = context;
  const userId = await getUserId(getAuthHeader(request));
  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const url = new URL(request.url);
  const productHandle = url.searchParams.get("product_handle");
  if (!productHandle) {
    return new Response(JSON.stringify({ error: "product_handle required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
  await supabase
    .from("wishlists")
    .delete()
    .eq("user_id", userId)
    .eq("product_handle", productHandle);

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
