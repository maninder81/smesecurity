import Link from "next/link";
import { Lock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export function PremiumGate({ slug }: { slug: string }) {
  const next = encodeURIComponent(`/news/${slug}`);
  return (
    <div className="relative mt-2">
      <div
        className="pointer-events-none absolute -top-24 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-background"
        aria-hidden
      />
      <div className="rounded-xl border border-blue/30 bg-blue/5 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue/10 text-blue">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-foreground">
          Keep reading with a free membership
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          This deep-dive is for members. Membership is free — no credit card —
          and includes all premium analysis, guides, and policy templates.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/register?next=${next}`}
            className={cn(buttonVariants(), "bg-blue hover:bg-blue/90")}
          >
            Create free account
          </Link>
          <Link
            href={`/login?next=${next}`}
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
