import { createClient } from "@supabase/supabase-js";

/**
 * Creates a Supabase client for the environment selected in `.env.local`.
 * The same code works against the local CLI stack or a hosted project.
 */
export function createSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.");
  }

  return createClient(url, anonKey);
}

