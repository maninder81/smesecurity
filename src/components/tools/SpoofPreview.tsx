"use client";

import type { SpoofTestResult } from "@/lib/tools/spoof-test";

interface SpoofPreviewProps {
  result: SpoofTestResult;
}

export function SpoofPreview({ result }: SpoofPreviewProps) {
  const isDelivered = result.outcome === "DELIVERED";
  const isQuarantined = result.outcome === "QUARANTINED";
  const isBlocked = result.outcome === "BLOCKED";

  const outcomeColour = isBlocked
    ? "text-green"
    : isQuarantined
      ? "text-amber"
      : "text-red";

  const outcomeLabel = {
    BLOCKED: "❌ REJECTED",
    QUARANTINED: "📁 SPAM FOLDER",
    FLAGGED: "⚠ MAY DELIVER",
    DELIVERED: "📬 DELIVERED",
  }[result.outcome];

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Mock email client header */}
      <div className="bg-muted/50 px-4 py-2 flex items-center gap-2 border-b border-border">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red/50" />
          <div className="h-3 w-3 rounded-full bg-amber/50" />
          <div className="h-3 w-3 rounded-full bg-green/50" />
        </div>
        <span className="text-xs text-muted-foreground ml-2">Inbox — Simulated Email Preview</span>
      </div>

      {/* Mock email */}
      <div className="p-4 space-y-3">
        {/* Outcome banner */}
        <div
          className={`rounded-md p-3 text-center font-bold text-lg ${
            isBlocked
              ? "bg-green/10 border border-green/20"
              : isQuarantined
                ? "bg-amber/10 border border-amber/20"
                : "bg-red/10 border border-red/20"
          }`}
        >
          <span className={outcomeColour}>{outcomeLabel}</span>
        </div>

        {/* Mock email message */}
        <div className="rounded-md border border-border p-4 space-y-3 opacity-80">
          {/* From/subject */}
          <div className="space-y-1.5 text-xs">
            <div className="flex gap-2">
              <span className="text-muted-foreground w-16 shrink-0">From:</span>
              <span className="text-navy font-medium">
                CEO &lt;ceo@{result.domain}&gt;
              </span>
              {!isBlocked && (
                <span className="ml-auto text-red text-[10px] border border-red/30 rounded px-1 py-0.5">
                  ⚠ UNVERIFIED
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <span className="text-muted-foreground w-16 shrink-0">To:</span>
              <span className="text-navy">finance@yourcompany.com</span>
            </div>
            <div className="flex gap-2">
              <span className="text-muted-foreground w-16 shrink-0">Subject:</span>
              <span className="text-navy font-semibold">
                Urgent: Updated Bank Details — Action Required
              </span>
            </div>
          </div>

          <hr className="border-border" />

          {/* Email body */}
          <div className="text-xs text-muted-foreground space-y-2 leading-relaxed">
            <p>Hi,</p>
            <p>
              Please update the payment details for our supplier. The new bank account is:
              <span className="font-mono bg-muted rounded px-1 ml-1">
                Sort: 12-34-56 | Account: 12345678
              </span>
            </p>
            <p>Process immediately — payment is overdue.</p>
            <p>Thanks,<br />CEO</p>
          </div>
        </div>

        {/* Auth results */}
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "SPF",
              pass: !!result.spf.record && result.spf.termination !== "+all",
              detail: result.spf.record ? result.spf.termination : "missing",
            },
            {
              label: "DKIM",
              pass: result.dkimSelectors.length > 0,
              detail: result.dkimSelectors.length > 0 ? "signed" : "missing",
            },
            {
              label: "DMARC",
              pass: result.dmarc.policy === "reject",
              detail: result.dmarc.policy === "missing" ? "missing" : `p=${result.dmarc.policy}`,
            },
          ].map(({ label, pass, detail }) => (
            <div
              key={label}
              className={`rounded border p-2 text-center text-xs ${
                pass
                  ? "border-green/30 bg-green/5 text-green"
                  : "border-red/30 bg-red/5 text-red"
              }`}
            >
              <div className="font-bold">{label}</div>
              <div className="text-[10px] mt-0.5 opacity-80">{detail}</div>
              <div className="mt-1">{pass ? "✓ PASS" : "✗ FAIL"}</div>
            </div>
          ))}
        </div>

        {/* Risk summary */}
        <div className="text-xs text-muted-foreground bg-muted/50 rounded p-3 leading-relaxed">
          <span className="font-medium text-navy">Risk assessment: </span>
          {result.riskSummary}
        </div>
      </div>
    </div>
  );
}
