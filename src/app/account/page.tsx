"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, LogOut } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setLoading(false);
      return;
    }
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.replace("/login?next=/account");
        return;
      }
      setUser(data.user);
      const { data: profile } = await supabase
        .from("profiles")
        .select("newsletter_opt_in")
        .eq("id", data.user.id)
        .maybeSingle();
      setNewsletterOptIn(Boolean(profile?.newsletter_opt_in));
      setLoading(false);
    });
  }, [router]);

  async function toggleNewsletter() {
    if (!user) return;
    setSaving(true);
    const supabase = createClient();
    const nextValue = !newsletterOptIn;
    const { error } = await supabase
      .from("profiles")
      .update({ newsletter_opt_in: nextValue })
      .eq("id", user.id);
    if (!error) setNewsletterOptIn(nextValue);
    setSaving(false);
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Your account</h1>

      <div className="mt-8 space-y-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <p className="mt-1 font-medium text-foreground">{user.email}</p>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
          <div>
            <p className="font-medium text-foreground">Weekly newsletter</p>
            <p className="text-sm text-muted-foreground">
              Threat alerts and SME security tips.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={newsletterOptIn}
            disabled={saving}
            onClick={toggleNewsletter}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              newsletterOptIn ? "bg-blue" : "bg-muted-foreground/30"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                newsletterOptIn ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        <Button variant="outline" onClick={signOut} className="w-full">
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    </div>
  );
}
