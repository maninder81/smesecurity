"use client";

import { Bell, ExternalLink, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";

// ── Static regulatory update data ────────────────────────────────
// In production this would be fetched from a CMS / RSS feed

interface RegUpdate {
  id: string;
  framework: string;
  title: string;
  summary: string;
  impact: "low" | "medium" | "high";
  date: string;
  url: string;
  regions: string[];
  action_required: boolean;
  action_summary?: string;
}

const UPDATES: RegUpdate[] = [
  {
    id: "nist-csf-2-0",
    framework: "NIST Cybersecurity Framework",
    title: "NIST CSF 2.0 Released",
    summary: "NIST published CSF 2.0 in February 2024, adding a new 'Govern' function and expanding guidance for supply chain risk. The new version applies to all sectors, not just critical infrastructure.",
    impact: "high",
    date: "2024-02-26",
    url: "https://www.nist.gov/cyberframework",
    regions: ["us", "global"],
    action_required: true,
    action_summary: "Review Govern function requirements and update your NIST CSF controls to v2.0 if you reference this framework.",
  },
  {
    id: "eu-nis2",
    framework: "EU NIS2 Directive",
    title: "NIS2 Transposition Deadline Passed (Oct 2024)",
    summary: "EU member states were required to transpose NIS2 into national law by 17 October 2024. NIS2 significantly expands the scope of entities covered and introduces stricter security requirements, incident reporting (24h initial / 72h full report), and C-suite liability.",
    impact: "high",
    date: "2024-10-17",
    url: "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive",
    regions: ["eu"],
    action_required: true,
    action_summary: "Check if your organisation is in scope (essential or important entity). Implement NIS2 security measures and establish 24-hour incident notification process.",
  },
  {
    id: "eu-dora",
    framework: "EU DORA",
    title: "Digital Operational Resilience Act — Applied from Jan 2025",
    summary: "DORA became applicable on 17 January 2025. It requires financial entities and their ICT providers operating in the EU to maintain digital operational resilience with comprehensive ICT risk management, incident reporting, and TLPT testing.",
    impact: "high",
    date: "2025-01-17",
    url: "https://www.esma.europa.eu/digital-finance/digital-operational-resilience-act-dora",
    regions: ["eu"],
    action_required: true,
    action_summary: "Financial entities in the EU must comply now. Assess your ICT risk management framework and third-party ICT provider contracts.",
  },
  {
    id: "essential-eight-nov23",
    framework: "Australian Essential Eight",
    title: "Essential Eight Maturity Model — November 2023 Update",
    summary: "The ACSC updated the Essential Eight Maturity Model in November 2023. Key changes include strengthened patching timeframes, clarified MFA requirements for internet-facing services, and updated user application hardening guidance.",
    impact: "medium",
    date: "2023-11-01",
    url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight",
    regions: ["au"],
    action_required: true,
    action_summary: "Review patching timeframes — ML1 now requires patches within 2 weeks for internet-facing services. Update your MFA implementation to meet new requirements.",
  },
  {
    id: "india-dpdp-2023",
    framework: "India DPDP Act",
    title: "Digital Personal Data Protection Act 2023 Enacted",
    summary: "India's DPDP Act was signed into law in August 2023. Rules under the Act are expected to be notified in 2025. Businesses processing digital personal data of Indian residents must prepare for compliance.",
    impact: "high",
    date: "2023-08-11",
    url: "https://meity.gov.in/data-protection-framework",
    regions: ["in"],
    action_required: true,
    action_summary: "Begin preparing: appoint a Data Fiduciary, establish consent mechanisms, implement data breach notification processes (72-hour DPBI reporting).",
  },
  {
    id: "uk-cyber-essentials-2024",
    framework: "UK Cyber Essentials",
    title: "Cyber Essentials Requirements v3.1 (Montpellier)",
    summary: "The NCSC updated Cyber Essentials requirements in April 2023 (Montpellier release). Key changes include clarified cloud service scope, updated firmware patching requirements, and revised password manager guidance.",
    impact: "medium",
    date: "2023-04-01",
    url: "https://www.ncsc.gov.uk/cyberessentials/overview",
    regions: ["gb"],
    action_required: false,
    action_summary: "Review your Cyber Essentials controls against v3.1 requirements before your next certification.",
  },
  {
    id: "pci-dss-4",
    framework: "PCI DSS",
    title: "PCI DSS v4.0.1 — Full Enforcement from March 2025",
    summary: "PCI DSS v4.0.1 became the only active version from 31 March 2025. New requirements include customised implementation approach, 8-character password minimum, and enhanced e-commerce security controls.",
    impact: "high",
    date: "2024-04-01",
    url: "https://www.pcisecuritystandards.org/document_library/",
    regions: ["global", "us"],
    action_required: true,
    action_summary: "All organisations processing card payments must comply with v4.0.1. Review new future-dated requirements that became mandatory in March 2025.",
  },
  {
    id: "gdpr-ai-act",
    framework: "EU AI Act",
    title: "EU AI Act Published — Phased Implementation",
    summary: "The EU Artificial Intelligence Act entered into force in August 2024. Prohibited AI systems must be discontinued by February 2025. High-risk AI systems face requirements from August 2026. GPAI model requirements apply from August 2025.",
    impact: "medium",
    date: "2024-08-01",
    url: "https://artificialintelligenceact.eu/",
    regions: ["eu"],
    action_required: false,
    action_summary: "Inventory any AI systems used by your organisation. Identify if any are 'high risk' under the Act. Ensure prohibited practices are eliminated.",
  },
  {
    id: "sec-cyber-rule",
    framework: "SEC Cybersecurity Rule",
    title: "SEC Cybersecurity Disclosure Rules — Effective December 2023",
    summary: "The SEC adopted new cybersecurity disclosure rules requiring public companies to disclose material cybersecurity incidents within 4 business days and annual disclosures about cybersecurity risk management, strategy, and governance.",
    impact: "high",
    date: "2023-12-18",
    url: "https://www.sec.gov/securities-topics/cybersecurity",
    regions: ["us"],
    action_required: true,
    action_summary: "US public companies must have incident materiality assessment processes and Form 8-K filing procedures for cybersecurity incidents.",
  },
  {
    id: "sg-pdpa-2024",
    framework: "Singapore PDPA",
    title: "PDPC Advisory Guidelines on AI — 2024",
    summary: "The PDPC issued advisory guidelines on the use of personal data in AI and machine learning. Organisations using AI systems that process personal data should review data minimisation and purpose limitation obligations.",
    impact: "low",
    date: "2024-03-01",
    url: "https://www.pdpc.gov.sg/guidelines-and-consultation",
    regions: ["sg"],
    action_required: false,
  },
  {
    id: "iso27001-2022-transition",
    framework: "ISO 27001",
    title: "ISO/IEC 27001:2022 — Transition Deadline October 2025",
    summary: "The deadline to transition from ISO 27001:2013 to ISO 27001:2022 is 31 October 2025. Organisations certified to the 2013 version must complete their transition before this date. The 2022 version adds 11 new controls and restructures several existing ones.",
    impact: "medium",
    date: "2025-10-31",
    url: "https://www.iso.org/standard/27001",
    regions: ["global"],
    action_required: true,
    action_summary: "If ISO 27001:2013 certified, begin transition audit planning now. Review new Annex A controls (especially 5.7 Threat intelligence, 5.23 Cloud services, 8.8 Management of technical vulnerabilities).",
  },
];

const IMPACT_COLOUR = {
  low:    "bg-green/10 text-green-700 border-green/20",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  high:   "bg-red-50 text-red-700 border-red-200",
};

const IMPACT_ICON = {
  low:    CheckCircle,
  medium: Clock,
  high:   AlertTriangle,
};

export default function RegulatoryUpdatesPage() {
  const { isLoading, isDemo, org } = useGrcAuth();

  if (isLoading) return null;

  const region = org?.region ?? "global";

  // Filter to relevant + all global
  const relevant = UPDATES.filter(u => u.regions.includes(region) || u.regions.includes("global"));
  const other = UPDATES.filter(u => !u.regions.includes(region) && !u.regions.includes("global"));

  const actionRequired = relevant.filter(u => u.action_required);

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Regulatory Updates"
        description="Recent changes to frameworks and regulations relevant to your business."
      />

      {/* Action required banner */}
      {actionRequired.length > 0 && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <div className="flex items-center gap-2 text-amber-700">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <p className="text-sm font-medium">
              {actionRequired.length} update{actionRequired.length > 1 ? "s" : ""} require action from your organisation
            </p>
          </div>
        </div>
      )}

      {/* Relevant updates */}
      <div className="mb-8">
        <h3 className="text-base font-semibold text-navy mb-4">
          Relevant to Your Region ({relevant.length})
        </h3>
        <div className="space-y-4">
          {relevant.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(u => (
            <UpdateCard key={u.id} update={u} />
          ))}
        </div>
      </div>

      {/* Other regions */}
      {other.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-navy mb-4">Other Regions</h3>
          <div className="space-y-3">
            {other.map(u => (
              <UpdateCard key={u.id} update={u} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function UpdateCard({ update: u, compact = false }: { update: RegUpdate; compact?: boolean }) {
  const Icon = IMPACT_ICON[u.impact];

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", {
            "text-green": u.impact === "low",
            "text-amber-500": u.impact === "medium",
            "text-red-500": u.impact === "high",
          })} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-medium text-blue bg-blue/10 rounded px-2 py-0.5">{u.framework}</span>
              <span className={cn("rounded-full border px-2 py-0.5 text-xs font-medium capitalize", IMPACT_COLOUR[u.impact])}>
                {u.impact} impact
              </span>
              {u.action_required && (
                <span className="rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-xs font-medium">Action Required</span>
              )}
              <span className="text-xs text-muted-foreground">{new Date(u.date).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" })}</span>
            </div>
            <p className="font-semibold text-navy text-sm">{u.title}</p>
            {!compact && <p className="mt-1 text-sm text-muted-foreground">{u.summary}</p>}
            {!compact && u.action_required && u.action_summary && (
              <div className="mt-3 rounded-md bg-amber-50 border border-amber-200 px-3 py-2">
                <p className="text-xs font-medium text-amber-700 mb-0.5">What you should do:</p>
                <p className="text-xs text-amber-700">{u.action_summary}</p>
              </div>
            )}
            <a
              href={u.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs text-blue hover:underline"
            >
              Read more <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Need to import cn locally since we're using it in UpdateCard
import { cn } from "@/lib/utils";
