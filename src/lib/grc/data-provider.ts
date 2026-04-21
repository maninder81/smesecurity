export type DataMode = "supabase" | "demo";

export function getDataMode(): DataMode {
  if (
    typeof window !== "undefined" &&
    (!process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  ) {
    return "demo";
  }

  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return "supabase";
  }

  return "demo";
}

export function isDemo(): boolean {
  return getDataMode() === "demo";
}
