"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  Mail,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Shield,
  ShieldCheck,
  ShieldAlert,
  RotateCcw,
  Eye,
  Fish,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { emailScenarios, type EmailScenario } from "@/lib/tools/phishing-quiz-data";

// ── Types ────────────────────────────────────────────────────────────────────

type QuizPhase = "welcome" | "active" | "results";

interface Answer {
  scenarioId: number;
  userSaidPhishing: boolean;
  correct: boolean;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function getRiskLevel(score: number) {
  if (score >= 9) return { label: "Security Savvy", color: "text-green", bg: "bg-green/10", border: "border-green/20", hex: "#10B981" };
  if (score >= 7) return { label: "Low Risk", color: "text-blue", bg: "bg-blue/10", border: "border-blue/20", hex: "#0B6B57" };
  if (score >= 4) return { label: "Moderate", color: "text-amber", bg: "bg-amber/10", border: "border-amber/20", hex: "#F59E0B" };
  return { label: "High Risk", color: "text-red", bg: "bg-red/10", border: "border-red/20", hex: "#EF4444" };
}

const COMMON_INDICATORS = [
  "Misspelt or lookalike sender domains (e.g. 'microsft' or 'natbank-secure.com')",
  "Urgent or threatening language pressuring immediate action",
  "Generic greetings like 'Dear User' or 'Dear Customer'",
  "Requests for credentials, banking details, or personal information via links",
  "Links pointing to domains that don't match the supposed sender",
  "Unexpected financial requests, especially from senior executives via personal email",
  "Offers that seem too good to be true, such as unexpected refunds",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function PhishingQuizPage() {
  const [phase, setPhase] = useState<QuizPhase>("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [expandedReview, setExpandedReview] = useState<number | null>(null);

  const currentScenario: EmailScenario | undefined = emailScenarios[currentIndex];
  const lastAnswer: Answer | undefined = answers[answers.length - 1];
  const score = answers.filter((a) => a.correct).length;

  const handleStart = useCallback(() => {
    setPhase("active");
    setCurrentIndex(0);
    setAnswers([]);
    setShowFeedback(false);
    setExpandedReview(null);
  }, []);

  const handleAnswer = useCallback(
    (userSaidPhishing: boolean) => {
      if (!currentScenario) return;
      const correct = userSaidPhishing === currentScenario.isPhishing;
      setAnswers((prev) => [
        ...prev,
        { scenarioId: currentScenario.id, userSaidPhishing, correct },
      ]);
      setShowFeedback(true);
    },
    [currentScenario],
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= emailScenarios.length) {
      setPhase("results");
    } else {
      setCurrentIndex((i) => i + 1);
    }
    setShowFeedback(false);
  }, [currentIndex]);

  // ── Welcome Screen ──────────────────────────────────────────────────────

  const renderWelcome = () => (
    <Card>
      <CardContent className="flex flex-col items-center gap-6 py-12 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-red/10">
          <Fish className="h-8 w-8 text-red" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-navy">Can You Spot a Phishing Email?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            You&apos;ll see 10 email scenarios based on real-world attacks targeting
            organisations. For each one, decide whether it&apos;s a <strong>legitimate</strong> email
            or a <strong>phishing</strong> attempt.
          </p>
        </div>
        <div className="mx-auto grid max-w-md gap-3 text-left text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
            <span>Each email is displayed as it would appear in your inbox</span>
          </div>
          <div className="flex items-start gap-2">
            <Eye className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
            <span>Pay close attention to sender addresses, links, and language</span>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
            <span>After each answer, you&apos;ll see a detailed breakdown of what to look for</span>
          </div>
        </div>
        <Button onClick={handleStart} size="lg" className="mt-2 bg-blue hover:bg-blue/90 text-white">
          Start the Quiz
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );

  // ── Active Quiz ─────────────────────────────────────────────────────────

  const renderQuiz = () => {
    if (!currentScenario) return null;
    const progressPercent = ((currentIndex + (showFeedback ? 1 : 0)) / emailScenarios.length) * 100;

    return (
      <div className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-navy">
              Email {currentIndex + 1} of {emailScenarios.length}
            </span>
            <span className="text-muted-foreground">
              {score} correct so far
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-blue transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Email Card */}
        <Card className="overflow-hidden">
          <div className="border-b bg-muted/30 px-4 py-3 sm:px-6">
            <div className="space-y-1 text-sm">
              <div className="flex flex-wrap gap-x-2">
                <span className="font-medium text-muted-foreground">From:</span>
                <span className="font-medium text-navy">{currentScenario.sender.name}</span>
                <span className="text-muted-foreground">
                  &lt;{currentScenario.sender.email}&gt;
                </span>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <span className="font-medium text-muted-foreground">Subject:</span>
                <span className="font-semibold text-navy">{currentScenario.subject}</span>
              </div>
            </div>
          </div>
          <CardContent className="py-6">
            <div
              className="text-sm leading-relaxed text-foreground"
              dangerouslySetInnerHTML={{ __html: currentScenario.body }}
            />
          </CardContent>
        </Card>

        {/* Answer Buttons or Feedback */}
        {!showFeedback ? (
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={() => handleAnswer(false)}
              variant="outline"
              size="lg"
              className="flex-1 border-green/40 text-green hover:bg-green/10 hover:text-green"
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              Legitimate
            </Button>
            <Button
              onClick={() => handleAnswer(true)}
              variant="outline"
              size="lg"
              className="flex-1 border-red/40 text-red hover:bg-red/10 hover:text-red"
            >
              <AlertTriangle className="mr-2 h-5 w-5" />
              Phishing
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Correct / Incorrect Banner */}
            {lastAnswer?.correct ? (
              <div className="flex items-center gap-3 rounded-lg border border-green/20 bg-green/10 p-4">
                <CheckCircle className="h-6 w-6 shrink-0 text-green" />
                <div>
                  <p className="font-semibold text-green">Correct!</p>
                  <p className="text-sm text-muted-foreground">
                    This email is{" "}
                    <strong>{currentScenario.isPhishing ? "phishing" : "legitimate"}</strong>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-lg border border-red/20 bg-red/10 p-4">
                <XCircle className="h-6 w-6 shrink-0 text-red" />
                <div>
                  <p className="font-semibold text-red">Incorrect</p>
                  <p className="text-sm text-muted-foreground">
                    This email is actually{" "}
                    <strong>{currentScenario.isPhishing ? "phishing" : "legitimate"}</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Explanation */}
            <Card>
              <CardContent className="space-y-3 py-4">
                <p className="text-sm text-muted-foreground">{currentScenario.explanation}</p>
                <div>
                  <p className="mb-2 text-sm font-semibold text-navy">
                    {currentScenario.isPhishing ? "Red Flags:" : "Trust Indicators:"}
                  </p>
                  <ul className="space-y-1.5">
                    {currentScenario.redFlags.map((flag, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        {currentScenario.isPhishing ? (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                        ) : (
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                        )}
                        <span className="text-muted-foreground">{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Next Button */}
            <Button onClick={handleNext} className="w-full bg-blue hover:bg-blue/90 text-white" size="lg">
              {currentIndex + 1 >= emailScenarios.length ? "See Your Results" : "Next Email"}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    );
  };

  // ── Results Screen ──────────────────────────────────────────────────────

  const renderResults = () => {
    const risk = getRiskLevel(score);

    return (
      <div className="space-y-8">
        {/* Score Card */}
        <Card>
          <CardContent className="flex flex-col items-center gap-6 py-10 text-center">
            <div className={`inline-flex h-20 w-20 items-center justify-center rounded-2xl ${risk.bg}`}>
              {score >= 7 ? (
                <ShieldCheck className="h-10 w-10" style={{ color: risk.hex }} />
              ) : (
                <ShieldAlert className="h-10 w-10" style={{ color: risk.hex }} />
              )}
            </div>

            <div>
              <p className="text-5xl font-bold text-navy">
                {score}
                <span className="text-2xl text-muted-foreground">/{emailScenarios.length}</span>
              </p>
              <Badge
                variant="outline"
                className={`mt-3 ${risk.bg} ${risk.color} ${risk.border}`}
              >
                {risk.label}
              </Badge>
            </div>

            <p className="mx-auto max-w-md text-muted-foreground">
              {score >= 9
                ? "Excellent work! You have a sharp eye for phishing attempts. Keep up the vigilance."
                : score >= 7
                  ? "Good job! You caught most of the phishing emails. Review the ones you missed to sharpen your skills."
                  : score >= 4
                    ? "You spotted some phishing emails, but missed a few. Cyber criminals exploit exactly these gaps — review the breakdown below."
                    : "Phishing emails got through your defences. This is common, but it means your organisation could be at risk. Review the breakdown below and consider team training."}
            </p>
          </CardContent>
        </Card>

        {/* Answer Review */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-navy">Your Answers</h2>
          {emailScenarios.map((scenario, index) => {
            const answer = answers.find((a) => a.scenarioId === scenario.id);
            const isExpanded = expandedReview === scenario.id;

            return (
              <Card key={scenario.id} className="overflow-hidden">
                <button
                  onClick={() => setExpandedReview(isExpanded ? null : scenario.id)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted/30 transition-colors sm:px-6"
                >
                  {answer?.correct ? (
                    <CheckCircle className="h-5 w-5 shrink-0 text-green" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-red" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-navy">
                      {index + 1}. {scenario.subject}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {scenario.sender.name} &lt;{scenario.sender.email}&gt;
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge
                      variant="outline"
                      className={
                        scenario.isPhishing
                          ? "bg-red/10 text-red border-red/20"
                          : "bg-green/10 text-green border-green/20"
                      }
                    >
                      {scenario.isPhishing ? "Phishing" : "Legitimate"}
                    </Badge>
                    <ArrowRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t px-4 py-4 sm:px-6">
                    <p className="mb-2 text-sm text-muted-foreground">
                      You said: <strong>{answer?.userSaidPhishing ? "Phishing" : "Legitimate"}</strong>
                      {" — "}
                      <span className={answer?.correct ? "text-green" : "text-red"}>
                        {answer?.correct ? "Correct" : "Incorrect"}
                      </span>
                    </p>
                    <p className="mb-3 text-sm text-muted-foreground">{scenario.explanation}</p>
                    <ul className="space-y-1.5">
                      {scenario.redFlags.map((flag, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          {scenario.isPhishing ? (
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                          ) : (
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                          )}
                          <span className="text-muted-foreground">{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Common Phishing Indicators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-navy">
              <AlertTriangle className="h-5 w-5 text-amber" />
              Common Phishing Indicators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {COMMON_INDICATORS.map((indicator, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  <span className="text-muted-foreground">{indicator}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={handleStart}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
          <Link href="/services" className={cn(buttonVariants({ size: "lg" }), "flex-1 bg-blue hover:bg-blue/90 text-white")}>
              Train Your Whole Team
              <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  };

  // ── Render ──────────────────────────────────────────────────────────────

  return (
    <ToolLayout
      title="Phishing Email Quiz"
      description="Can you spot a phishing email? Test your skills with 10 realistic scenarios."
      whatItChecks="This quiz tests your ability to identify phishing emails — the #1 way cyber criminals target businesses. Each scenario is based on real-world attacks targeting organisations worldwide."
    >
      {phase === "welcome" && renderWelcome()}
      {phase === "active" && renderQuiz()}
      {phase === "results" && renderResults()}
    </ToolLayout>
  );
}
