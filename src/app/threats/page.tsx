import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { GetHelp } from "@/components/threats/GetHelp";
import { ThreatList } from "@/components/threats/ThreatList";
import { THREATS_REVIEWED } from "@/lib/threats";

export const metadata: Metadata = {
  title: "Top AI-era cyber threats to small business",
  description:
    "Seven cyber threats that AI has made faster or more convincing, what to do first for each, and a free check to run.",
};

export default function ThreatsPage() {
  return (
    <>
      <PageHero
        title="Top AI-era threats to small business"
        description="The tricks are mostly old. AI makes them faster, cheaper and harder to spot. Here are seven to plan for, and the one thing to do first for each."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ThreatList showTools />
        <p className="mt-6 max-w-prose text-sm text-muted-foreground">
          The order is our view of where a small business should start. Each page
          lists its sources. Last checked {THREATS_REVIEWED}.
        </p>
      </section>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <GetHelp />
        </div>
      </section>
    </>
  );
}
