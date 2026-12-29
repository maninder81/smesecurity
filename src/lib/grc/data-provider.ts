export type DataMode = "supabase" | "demo";

/**
 * TrustGRC accounts need grc_organisations and grc_team_members tables, and
 * the app's pages to save to them. Neither exists yet, so TrustGRC stays in
 * demo mode even when Supabase is connected for news and membership.
 */
const GRC_ACCOUNTS_READY: boolean = false;

export function getDataMode(): DataMode {
  return GRC_ACCOUNTS_READY &&
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ? "supabase"
    : "demo";
}

export function isDemo(): boolean {
  return getDataMode() === "demo";
}
