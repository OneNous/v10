/**
 * Supabase client for authentication and data
 * Browser-safe client for sign-in, sign-up, session management, and realtime
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

let _client: SupabaseClient | null = null;

export function createSupabaseClient(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      "Missing Supabase environment variables: PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY",
    );
  }

  if (typeof window !== "undefined" && _client) {
    return _client;
  }

  _client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return _client;
}

/**
 * Server-side Supabase client (use in API routes or server context).
 * Uses anon key; pass user's access_token when you need auth context.
 */
export function createSupabaseServerClient(
  accessToken?: string,
): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Missing Supabase environment variables");
  }
  const options = accessToken
    ? { global: { headers: { Authorization: `Bearer ${accessToken}` } } }
    : {};
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, options);
}

export function isSupabaseConfigured(): boolean {
  return !!(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export type Notification = {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  link_url: string | null;
  read_at: string | null;
  created_at: string;
};
