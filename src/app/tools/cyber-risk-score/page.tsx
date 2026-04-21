"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  ShieldCheck,
  Calendar,
} from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScoreRing } from "@/components/tools/ScoreRing";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* ================================================================== */
/*  Types                                                              */
/* ================================================================== */
interface Option {
  label: string;
  score: number;
}

type Category =
  | "access"
  | "data"
  | "people"
  | "governance"
  | "incident";

interface Question {
  id: number;
  text: string;
  options: Option[];
  maxScore: number;
  category: Category;
}

interface CategoryMeta {
  label: string;
  description: string;
}

/* ================================================================== */
/*  Category metadata                                                  */
/* ================================================================== */
const CATEGORIES: Record<Category, CategoryMeta> = {
  access: {
    label: "Access & Authentication",
    description:
      "How well you control who can access your systems and verify identities.",
  },
  data: {
    label: "Data Protection & Backup",
    description:
      "How well your business data is protected, backed up, and recoverable.",
  },
  people: {
    label: "People & Training",
    description:
      "How prepared your team is to recognise and respond to cyber threats.",
  },
  governance: {
    label: "Governance & Policy",
    description:
      "Whether you have formal policies and risk management in place.",
  },
  incident: {
    label: "Incident Readiness",
    description:
      "Your ability to detect, respond to, and recover from a cybersecurity incident.",
  },
};

/* ================================================================== */
/*  Questions (15)                                                     */
/* ================================================================== */
const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How many employees does your business have?",
    options: [
      { label: "1\u20135", score: 5 },
      { label: "6\u201320", score: 4 },
      { label: "21\u201350", score: 3 },
      { label: "51\u2013200", score: 2 },
      { label: "200+", score: 1 },
    ],
    maxScore: 5,
    category: "governance",
  },
  {
    id: 2,
    text: "What industry are you in?",
    options: [
      { label: "Professional Services", score: 3 },
      { label: "Healthcare", score: 2 },
      { label: "Finance", score: 2 },
      { label: "Retail", score: 3 },
      { label: "Manufacturing", score: 3 },
      { label: "Technology", score: 4 },
      { label: "Other", score: 3 },
    ],
    maxScore: 4,
    category: "governance",
  },
  {
    id: 3,
    text: "Do you use multi-factor authentication (MFA) on all business accounts?",
    options: [
      { label: "Yes, all accounts", score: 10 },
      { label: "Some accounts", score: 5 },
      { label: "No", score: 1 },
      { label: "What\u2019s MFA?", score: 0 },
    ],
    maxScore: 10,
    category: "access",
  },
  {
    id: 4,
    text: "How often are your systems and software updated?",
    options: [
      { label: "Automatically", score: 10 },
      { label: "Weekly", score: 8 },
      { label: "Monthly", score: 5 },
      { label: "Rarely", score: 2 },
      { label: "Never", score: 0 },
    ],
    maxScore: 10,
    category: "access",
  },
  {
    id: 5,
    text: "Do you have a backup system for your business data?",
    options: [
      { label: "Yes, tested regularly", score: 10 },
      { label: "Yes, but untested", score: 6 },
      { label: "Partial backups only", score: 3 },
      { label: "No", score: 0 },
    ],
    maxScore: 10,
    category: "data",
  },
  {
    id: 6,
    text: "Is your backup stored offsite or in the cloud?",
    options: [
      { label: "Yes", score: 7 },
      { label: "No", score: 2 },
      { label: "Not sure", score: 1 },
    ],
    maxScore: 7,
    category: "data",
  },
  {
    id: 7,
    text: "Do you have a written cybersecurity policy?",
    options: [
      { label: "Yes, reviewed annually", score: 8 },
      { label: "Yes, but outdated", score: 4 },
      { label: "No", score: 0 },
    ],
    maxScore: 8,
    category: "governance",
  },
  {
    id: 8,
    text: "Have your employees received cybersecurity awareness training in the last 12 months?",
    options: [
      { label: "Yes", score: 8 },
      { label: "Partially", score: 4 },
      { label: "No", score: 0 },
    ],
    maxScore: 8,
    category: "people",
  },
  {
    id: 9,
    text: "Do you use a business-grade antivirus/endpoint protection solution?",
    options: [
      { label: "Yes, managed", score: 7 },
      { label: "Yes, basic", score: 4 },
      { label: "No", score: 0 },
      { label: "Not sure", score: 1 },
    ],
    maxScore: 7,
    category: "access",
  },
  {
    id: 10,
    text: "How do you manage employee access to systems when they leave?",
    options: [
      { label: "Formal offboarding process", score: 7 },
      { label: "Ad hoc", score: 3 },
      { label: "We don\u2019t", score: 0 },
    ],
    maxScore: 7,
    category: "people",
  },
  {
    id: 11,
    text: "Do you have cyber insurance?",
    options: [
      { label: "Yes", score: 5 },
      { label: "In progress", score: 3 },
      { label: "No", score: 0 },
      { label: "Not sure", score: 1 },
    ],
    maxScore: 5,
    category: "governance",
  },
  {
    id: 12,
    text: "Can your team work remotely? If so, do they use a VPN?",
    options: [
      { label: "VPN required", score: 5 },
      { label: "VPN optional", score: 3 },
      { label: "No VPN", score: 1 },
      { label: "Not applicable", score: 5 },
    ],
    maxScore: 5,
    category: "access",
  },
  {
    id: 13,
    text: "Do you collect or store customer personal information?",
    options: [
      { label: "Yes, significant amounts", score: 1 },
      { label: "Some", score: 3 },
      { label: "Minimal", score: 4 },
      { label: "No", score: 5 },
    ],
    maxScore: 5,
    category: "data",
  },
  {
    id: 14,
    text: "Have you experienced a cybersecurity incident in the past 2 years?",
    options: [
      { label: "Yes, significant", score: 1 },
      { label: "Yes, minor", score: 3 },
      { label: "No", score: 5 },
      { label: "Not sure", score: 2 },
    ],
    maxScore: 5,
    category: "incident",
  },
  {
    id: 15,
    text: "Do you have a documented incident response plan?",
    options: [
      { label: "Yes, tested", score: 8 },
      { label: "Yes, untested", score: 4 },
      { label: "No", score: 0 },
    ],
    maxScore: 8,
    category: "incident",
  },
];

/* ================================================================== */
/*  Scoring helpers                                                    */
/* ================================================================== */
const TOTAL_MAX = QUESTIONS.reduce((acc, q) => acc + q.maxScore, 0);

function computeScore(answers: Record<number, number>) {
  let rawTotal = 0;
  const categoryScores: Record<Category, { score: number; max: number }> = {
    access: { score: 0, max: 0 },
    data: { score: 0, max: 0 },
    people: { score: 0, max: 0 },
    governance: { score: 0, max: 0 },
    incident: { score: 0, max: 0 },
  };

  for (const q of QUESTIONS) {
    const answerScore = answers[q.id] ?? 0;
    rawTotal += answerScore;
    categoryScores[q.category].score += answerScore;
    categoryScores[q.category].max += q.maxScore;
  }

  const normalised = Math.round((rawTotal / TOTAL_MAX) * 100);
  return { overall: normalised, categories: categoryScores };
}

function getRiskLevel(score: number) {
  if (score >= 76) return { label: "Low Risk", colour: "text-green", bg: "bg-green/10" };
  if (score >= 51) return { label: "Medium Risk", colour: "text-blue", bg: "bg-blue/10" };
  if (score >= 26) return { label: "High Risk", colour: "text-amber", bg: "bg-amber/10" };
  return { label: "Critical Risk", colour: "text-red", bg: "bg-red/10" };
}

/* ================================================================== */
/*  Generate priority actions based on weak categories                 */
/* ================================================================== */
interface Action {
  title: string;
  description: string;
  category: Category;
  priority: number;
}

function generateActions(
  answers: Record<number, number>,
  categories: Record<Category, { score: number; max: number }>
): Action[] {
  const actions: Action[] = [];

  // MFA
  if ((answers[3] ?? 0) < 10) {
    actions.push({
      title: "Enable multi-factor authentication on all accounts",
      description:
        "MFA is the single most effective control against account compromise. Start with email, banking, and cloud services.",
      category: "access",
      priority: 1,
    });
  }

  // Backups
  if ((answers[5] ?? 0) < 10 || (answers[6] ?? 0) < 7) {
    actions.push({
      title: "Implement and test a 3-2-1 backup strategy",
      description:
        "Keep 3 copies of data on 2 different media types with 1 offsite copy. Test your restores quarterly.",
      category: "data",
      priority: 2,
    });
  }

  // Training
  if ((answers[8] ?? 0) < 8) {
    actions.push({
      title: "Deliver cybersecurity awareness training to all staff",
      description:
        "Annual training covering phishing, password hygiene, and safe browsing reduces human-error incidents by up to 70%.",
      category: "people",
      priority: 3,
    });
  }

  // Policy
  if ((answers[7] ?? 0) < 8) {
    actions.push({
      title: "Create or update your cybersecurity policy",
      description:
        "A written policy sets expectations for your team and demonstrates due diligence to insurers, regulators, and customers.",
      category: "governance",
      priority: 4,
    });
  }

  // Incident response
  if ((answers[15] ?? 0) < 8) {
    actions.push({
      title: "Develop and test an incident response plan",
      description:
        "Know who to call, what to isolate, and how to communicate when an incident occurs. Test it with a tabletop exercise at least annually.",
      category: "incident",
      priority: 5,
    });
  }

  // Updates
  if ((answers[4] ?? 0) < 8) {
    actions.push({
      title: "Enable automatic updates for all systems and software",
      description:
        "Unpatched vulnerabilities are one of the top attack vectors. Automated patching reduces your exposure window.",
      category: "access",
      priority: 6,
    });
  }

  // Offboarding
  if ((answers[10] ?? 0) < 7) {
    actions.push({
      title: "Formalise your employee offboarding process",
      description:
        "Ensure departing employees have access revoked from all systems immediately. Use a checklist covering email, cloud apps, VPN, and physical access.",
      category: "people",
      priority: 7,
    });
  }

  // Endpoint protection
  if ((answers[9] ?? 0) < 7) {
    actions.push({
      title: "Deploy business-grade endpoint protection",
      description:
        "Consumer antivirus is not sufficient for business use. Managed endpoint detection and response (EDR) provides real-time threat monitoring.",
      category: "access",
      priority: 8,
    });
  }

  // Cyber insurance
  if ((answers[11] ?? 0) < 5) {
    actions.push({
      title: "Investigate cyber insurance coverage",
      description:
        "Cyber insurance can cover incident response costs, business interruption, and liability. Many insurers also provide free risk assessments.",
      category: "governance",
      priority: 9,
    });
  }

  // VPN
  if ((answers[12] ?? 0) < 5) {
    actions.push({
      title: "Require VPN for all remote workers",
      description:
        "A VPN encrypts traffic between remote workers and your network, preventing eavesdropping on public or home Wi-Fi.",
      category: "access",
      priority: 10,
    });
  }

  return actions.sort((a, b) => a.priority - b.priority).slice(0, 5);
}

/* ================================================================== */
/*  Component                                                          */
/* ================================================================== */
export default function CyberRiskScorePage() {
  const [step, setStep] = useState(0); // 0-14 = questions, 15 = results
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = QUESTIONS[step] as Question | undefined;
  const isResults = step >= QUESTIONS.length;
  const progress = Math.round((step / QUESTIONS.length) * 100);

  const results = useMemo(() => {
    if (!isResults) return null;
    const { overall, categories } = computeScore(answers);
    const actions = generateActions(answers, categories);
    return { overall, categories, actions, risk: getRiskLevel(overall) };
  }, [isResults, answers]);

  function handleSelectOption(score: number) {
    setSelectedOption(score);
  }

  function handleNext() {
    if (selectedOption === null || !currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: selectedOption }));
    setSelectedOption(null);
    setStep((s) => s + 1);
  }

  function handlePrevious() {
    if (step <= 0) return;
    const prevQuestion = QUESTIONS[step - 1];
    setSelectedOption(answers[prevQuestion.id] ?? null);
    setStep((s) => s - 1);
  }

  function handleRestart() {
    setStep(0);
    setAnswers({});
    setSelectedOption(null);
  }

  /* ---------------------------------------------------------------- */
  /*  Results view                                                     */
  /* ---------------------------------------------------------------- */
  if (isResults && results) {
    const { overall, categories, actions, risk } = results;

    return (
      <ToolLayout
        title="Cyber Risk Score"
        description="Get a personalised cyber risk score and action plan for your business."
        whatItChecks="This assessment evaluates your business across five key cybersecurity domains: Access & Authentication, Data Protection & Backup, People & Training, Governance & Policy, and Incident Readiness. It generates a risk score and prioritised action plan based on industry frameworks (e.g., NIST, ISO 27001, Essential Eight, GDPR)."
      >
        <div className="space-y-8">
          {/* Overall score */}
          <Card>
            <CardContent className="flex flex-col items-center py-8 sm:flex-row sm:gap-10 sm:py-10">
              <ScoreRing
                score={overall}
                size={160}
                strokeWidth={12}
                label="Overall Score"
              />
              <div className="mt-6 text-center sm:mt-0 sm:text-left">
                <span
                  className={`inline-block rounded-full px-4 py-1.5 text-sm font-semibold ${risk.bg} ${risk.colour}`}
                >
                  {risk.label}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-navy">
                  Your Cyber Risk Score: {overall}/100
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  {overall >= 76
                    ? "Great work! Your business has strong cybersecurity foundations. Focus on continuous improvement and staying ahead of emerging threats."
                    : overall >= 51
                      ? "Your business has some security measures in place, but there are notable gaps that could be exploited. Address the priority actions below."
                      : overall >= 26
                        ? "Your business has significant cybersecurity gaps that need urgent attention. We recommend addressing the actions below as soon as possible."
                        : "Your business is at critical risk. Immediate action is needed to protect your data, systems, and customers. Start with the top actions below."}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Category breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">
                Risk Breakdown by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {(Object.entries(categories) as [Category, { score: number; max: number }][]).map(
                  ([key, { score, max }]) => {
                    const pct = max > 0 ? Math.round((score / max) * 100) : 0;
                    const meta = CATEGORIES[key];
                    const barColour =
                      pct >= 76
                        ? "bg-green"
                        : pct >= 51
                          ? "bg-blue"
                          : pct >= 26
                            ? "bg-amber"
                            : "bg-red";

                    return (
                      <div key={key}>
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-navy">
                            {meta.label}
                          </span>
                          <span className="text-sm font-semibold text-navy">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-muted">
                          <div
                            className={`h-2.5 rounded-full transition-all duration-700 ${barColour}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {meta.description}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            </CardContent>
          </Card>

          {/* Priority actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">
                Your Top Priority Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {actions.map((action, i) => (
                  <li
                    key={i}
                    className="flex gap-4 rounded-lg border p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {action.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {action.description}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {CATEGORIES[action.category].label}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="rounded-2xl bg-navy p-8 text-center text-white sm:p-10">
            <ShieldCheck className="mx-auto h-10 w-10 text-blue" />
            <h3 className="mt-4 text-xl font-bold sm:text-2xl">
              Want a detailed risk review from our experts?
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-blue-200">
              Book a free 30-minute cyber risk review call. We&apos;ll walk
              through your results, answer your questions, and outline a
              practical roadmap for your business.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "gap-2 bg-blue hover:bg-blue/90 text-white")}>
                  <Calendar className="h-4 w-4" />
                  Book a Risk Review Call
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={handleRestart}
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Retake Assessment
              </Button>
            </div>
          </div>
        </div>
      </ToolLayout>
    );
  }

  /* ---------------------------------------------------------------- */
  /*  Quiz wizard view                                                 */
  /* ---------------------------------------------------------------- */
  return (
    <ToolLayout
      title="Cyber Risk Score"
      description="Get a personalised cyber risk score and action plan for your business."
      whatItChecks="This assessment evaluates your business across five key cybersecurity domains: Access & Authentication, Data Protection & Backup, People & Training, Governance & Policy, and Incident Readiness. It generates a risk score and prioritised action plan based on industry frameworks (e.g., NIST, ISO 27001, Essential Eight, GDPR)."
    >
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-navy">
            Question {step + 1} of {QUESTIONS.length}
          </span>
          <span className="text-muted-foreground">{progress}% complete</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-muted">
          <div
            className="h-2.5 rounded-full bg-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      {currentQuestion && (
        <Card>
          <CardContent className="py-8">
            <h2 className="text-lg font-semibold text-navy sm:text-xl">
              {currentQuestion.text}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option.score;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => handleSelectOption(option.score)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-blue bg-blue/5 text-navy"
                        : "border-border hover:border-blue/40 hover:bg-muted/50"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        isSelected
                          ? "border-blue bg-blue"
                          : "border-muted-foreground/40"
                      }`}
                    >
                      {isSelected && (
                        <CheckCircle className="h-3.5 w-3.5 text-white" />
                      )}
                    </span>
                    <span className="font-medium">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={step === 0}
                className="gap-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={selectedOption === null}
                className="gap-1 bg-blue hover:bg-blue/90"
              >
                {step === QUESTIONS.length - 1 ? "See Results" : "Next"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security note */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue/20 bg-blue/5 p-4">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
        <p className="text-sm text-muted-foreground">
          Your answers are processed entirely in your browser. No data is stored
          or sent to our servers.
        </p>
      </div>
    </ToolLayout>
  );
}
