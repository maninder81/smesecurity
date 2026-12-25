import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Server-side current-user lookup. Returns null when Supabase is not
 * configured (demo mode) or the visitor is signed out.
 *
 * NOTE: calling this reads cookies, which makes the page dynamic — only use
 * it on pages that need auth (premium articles, /account).
 */
export async function getUser(): Promise<User | null> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return null;
  }
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}
