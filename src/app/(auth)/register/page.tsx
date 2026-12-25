import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create a free account",
  description:
    "Free SME Security membership: member-only analysis, downloadable policy templates, and premium guides.",
};

const perks = [
  "Member-only deep-dive analysis and guides",
  "Downloadable policy templates and checklists",
  "Weekly threat briefing in your inbox",
];

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Create your free account</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Membership is free — no credit card, no spam.
      </p>
      <ul className="mt-4 space-y-2">
        {perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2 text-sm text-foreground">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
            {perk}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Suspense>
          <AuthForm mode="register" />
        </Suspense>
      </div>
    </div>
  );
}
