"use client";

import { useEffect, useState } from "react";
import { ArticleBody } from "./ArticleBody";
import { PremiumGate } from "./PremiumGate";
import { createClient } from "@/lib/supabase/client";

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

/**
 * Soft membership gate for premium articles. The server ships only the
 * preview; signed-in members fetch the full body client-side. Keeps the
 * article page fully static/ISR (no cookies on the server render).
 */
export function PremiumArticleView({
  slug,
  previewMd,
}: {
  slug: string;
  previewMd: string;
}) {
  const [fullMd, setFullMd] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    if (!supabaseConfigured) {
      setSignedIn(false);
      return;
    }
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        setSignedIn(false);
        return;
      }
      setSignedIn(true);
      const { data: article } = await supabase
        .from("articles")
        .select("body_md")
        .eq("slug", slug)
        .maybeSingle();
      if (article?.body_md) setFullMd(article.body_md);
    });
  }, [slug]);

  return (
    <>
      <ArticleBody markdown={fullMd ?? previewMd} />
      {signedIn === false && <PremiumGate slug={slug} />}
    </>
  );
}
