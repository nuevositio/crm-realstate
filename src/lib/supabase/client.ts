import { createBrowserClient } from "@supabase/ssr";

// Browser-side Supabase client.
// Instantiate once per component tree using useMemo or at module level.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
