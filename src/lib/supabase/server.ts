import { createClient } from "@supabase/supabase-js";

// A Supabase client for server code. It uses the PUBLISHABLE key, which is safe to expose:
// what it can read or change is limited by the database's Row Level Security rules.
// Never put a secret key (sb_secret_...) or the database password in this project's code.
export function createSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Copy .env.example to .env.local and fill them in.",
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
