"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";

interface ScannerDisclaimerProps {
  onAuthorised: (authorised: boolean) => void;
}

export function ScannerDisclaimer({ onAuthorised }: ScannerDisclaimerProps) {
  const [checked, setChecked] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setChecked(e.target.checked);
    onAuthorised(e.target.checked);
  }

  return (
    <div className="rounded-lg border border-amber/30 bg-amber/5 p-4">
      <div className="flex gap-3">
        <ShieldAlert className="h-5 w-5 text-amber shrink-0 mt-0.5" />
        <div className="space-y-2">
          <p className="text-sm font-medium text-navy">
            Non-Intrusive Security Check
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            This tool performs non-intrusive, external checks only — the same
            information any visitor to your website would see. No exploit
            attempts, no fuzzing, and no invasive testing is performed. All
            checks use publicly available information (DNS records, HTTP
            responses, certificate data).
          </p>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded border-input text-blue accent-blue"
            />
            <span className="text-xs text-navy">
              I confirm I have authorisation to scan the entered domain, and I
              understand this is a passive, read-only assessment.
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
