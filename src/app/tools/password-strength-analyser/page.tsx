"use client";

import { useState, useCallback } from "react";
import zxcvbn from "zxcvbn";
import {
  Eye,
  EyeOff,
  Lock,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* ------------------------------------------------------------------ */
/*  Small embedded word list for passphrase generation                 */
/* ------------------------------------------------------------------ */
const WORD_LIST = [
  "anchor", "breeze", "castle", "dragon", "ember", "falcon", "garden",
  "harbour", "island", "jungle", "kettle", "lantern", "marble", "nectar",
  "orchid", "pebble", "quartz", "ripple", "summit", "timber", "umbrella",
  "violet", "walrus", "xenon", "yellow", "zephyr", "acorn", "badger",
  "candle", "dagger", "eagle", "frosty", "galaxy", "hamper", "ivory",
  "jasper", "kitten", "locket", "meadow", "nutmeg", "osprey", "parrot",
  "quiver", "rocket", "silver", "trophy", "urchin", "velvet", "widget",
  "cobalt", "blaze", "cactus", "delta", "flint", "glider", "honey",
  "indigo", "jolly", "karma", "lotus", "mango", "nimble", "ocean",
  "plume", "quest", "rowan", "solar", "tango", "ultra", "vivid",
  "wander", "pixel", "zeal", "alpine", "bonfire", "cipher", "dusk",
  "eclipse", "fable", "grove", "haven", "iris", "jade", "kayak",
  "lemon", "mosaic", "noble", "olive", "prism", "quail", "raven",
  "scarlet", "torch", "unity", "vault", "willow", "coral", "zenith",
];

/* ------------------------------------------------------------------ */
/*  Strength metadata                                                  */
/* ------------------------------------------------------------------ */
const STRENGTH_LABELS = [
  "Very Weak",
  "Weak",
  "Fair",
  "Strong",
  "Very Strong",
] as const;

const STRENGTH_COLOURS = [
  "bg-red",     // 0 - Very Weak
  "bg-red",     // 1 - Weak
  "bg-amber",   // 2 - Fair
  "bg-green",   // 3 - Strong
  "bg-green",   // 4 - Very Strong
] as const;

const STRENGTH_TEXT_COLOURS = [
  "text-red",
  "text-red",
  "text-amber",
  "text-green",
  "text-green",
] as const;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function formatTime(seconds: number): string {
  if (seconds < 1) return "instant";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365;
  if (years < 1_000) return `${Math.round(years)} years`;
  if (years < 1_000_000) return `${Math.round(years / 1_000)}k years`;
  if (years < 1_000_000_000) return `${Math.round(years / 1_000_000)}M years`;
  return `${Math.round(years / 1_000_000_000)}B+ years`;
}

function estimateCrackTime(
  guesses: number,
  ratePerSecond: number
): string {
  return formatTime(guesses / ratePerSecond);
}

function generatePassphrase(): string {
  const words: string[] = [];
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(Math.random() * WORD_LIST.length);
    words.push(WORD_LIST[idx]);
  }
  return words.join("-");
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function PasswordStrengthAnalyserPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const result = password.length > 0 ? zxcvbn(password) : null;

  const handleGeneratePassphrase = useCallback(() => {
    setPassword(generatePassphrase());
    setShowPassword(true);
  }, []);

  return (
    <ToolLayout
      title="Password Strength Analyser"
      description="Test how strong your password is and get time-to-crack estimates across different attack scenarios."
      whatItChecks="This tool uses the zxcvbn library (developed by Dropbox) to evaluate password strength. It checks for common passwords, dictionary words, keyboard patterns, repeated characters, dates, and other predictable sequences. It then estimates how long an attacker would need to crack the password under various attack scenarios."
    >
      {/* Security notice */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-green/30 bg-green/5 p-4">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-green" />
        <div>
          <p className="text-sm font-semibold text-navy">
            100% Client-Side &mdash; Your Password Never Leaves Your Browser
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            This tool runs entirely in your browser. Your password is never sent
            to our servers or stored anywhere.
          </p>
        </div>
      </div>

      {/* Password input */}
      <Card>
        <CardContent className="pt-6">
          <label
            htmlFor="password-input"
            className="mb-2 block text-sm font-medium text-navy"
          >
            Enter a password to analyse
          </label>
          <div className="relative">
            <input
              id="password-input"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type or paste a password..."
              className="h-12 w-full rounded-lg border border-input bg-background px-4 pr-12 text-base outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-navy"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={handleGeneratePassphrase}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Generate Strong Passphrase
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-6">
          {/* Strength meter */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">Password Strength</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Bar segments */}
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-2.5 flex-1 rounded-full transition-colors ${
                      level <= result.score
                        ? STRENGTH_COLOURS[result.score]
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <p
                className={`mt-2 text-lg font-semibold ${STRENGTH_TEXT_COLOURS[result.score]}`}
              >
                {STRENGTH_LABELS[result.score]}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Estimated guesses required:{" "}
                <span className="font-mono font-medium text-navy">
                  {result.guesses.toLocaleString()}
                </span>
              </p>
            </CardContent>
          </Card>

          {/* Time to crack estimates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">
                Time-to-Crack Estimates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium text-navy">
                      Online Attack
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Throttled &mdash; 10 guesses/sec
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-navy">
                    {estimateCrackTime(result.guesses, 10)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium text-navy">
                      Offline Attack (MD5)
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Fast hash &mdash; 10 billion guesses/sec
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-navy">
                    {estimateCrackTime(result.guesses, 10_000_000_000)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium text-navy">
                      Offline Attack (bcrypt)
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Slow hash &mdash; 10,000 guesses/sec
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-navy">
                    {estimateCrackTime(result.guesses, 10_000)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          {(result.feedback.warning ||
            result.feedback.suggestions.length > 0) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-navy">
                  Feedback &amp; Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.feedback.warning && (
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                      <span className="text-sm text-navy">
                        {result.feedback.warning}
                      </span>
                    </li>
                  )}
                  {result.feedback.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span className="text-sm text-muted-foreground">
                        {suggestion}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">
                Tips for a Stronger Password
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {[
                  "Use a passphrase of 4+ random words (e.g. harbour-quartz-falcon-meadow)",
                  "Make it at least 14 characters long",
                  "Avoid personal information like names, birthdays, or pet names",
                  "Never reuse passwords across different accounts",
                  "Use a password manager to generate and store unique passwords",
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                    <span className="text-sm text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </ToolLayout>
  );
}
