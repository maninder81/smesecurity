import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { TOOL_GROUPS } from "@/lib/tools-catalog";

export const metadata: Metadata = {
  title: "14 free cybersecurity checks for small business",
  description:
    "See what an attacker would find. Free checks for your website, email, passwords, cloud storage and team, with no account needed.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHero
        title="Check your business, free"
        description="Attackers use AI to look for easy ways in. These 14 checks show you some of what they would find. No account needed."
      />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {TOOL_GROUPS.map((group) => (
          <section
            key={group.question}
            className="grid gap-x-16 gap-y-4 border-t-2 border-foreground pt-6 lg:grid-cols-[1fr_1.7fr]"
          >
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {group.question}
            </h2>
            <ul className="divide-y divide-border lg:-mt-4">
              {group.tools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="group block py-4">
                    <span className="text-xl font-bold text-blue underline-offset-4 group-hover:underline">
                      {tool.name}
                    </span>
                    <span className="mt-0.5 block text-muted-foreground">{tool.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="max-w-prose text-muted-foreground">
          Only scan websites and domains that you own or have permission to test.
          A clean result is a good sign, not a guarantee. If you want a person to
          look,{" "}
          <Link href="/services" className="font-semibold text-blue underline underline-offset-4">
            see our services
          </Link>
          .
        </p>
      </div>
    </>
  );
}
