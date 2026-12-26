"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  FileText,
  Mail,
  Shield,
  AlertTriangle,
  Key,
  ClipboardList,
  Database,
  Building2,
  CheckCircle,
  Loader2,
} from "lucide-react";

const resources = [
  {
    title: "Incident Response Plan Template",
    description:
      "A step-by-step template to help your business respond to cyber security incidents quickly and effectively.",
    icon: AlertTriangle,
    category: "Policy",
  },
  {
    title: "Acceptable Use Policy Template",
    description:
      "Define how your employees should use business technology and systems. Covers internet, email, devices, and more.",
    icon: ClipboardList,
    category: "Policy",
  },
  {
    title: "Password Policy Template",
    description:
      "Set clear rules for creating, managing, and storing passwords across your organisation.",
    icon: Key,
    category: "Policy",
  },
  {
    title: "Vendor Risk Assessment Checklist",
    description:
      "A practical checklist for evaluating the cyber security posture of your suppliers and service providers.",
    icon: Building2,
    category: "Checklist",
  },
  {
    title: "Data Breach Response Plan",
    description:
      "Know exactly what to do if your business suffers a data breach. Covers containment, notification, and recovery.",
    icon: Database,
    category: "Policy",
  },
  {
    title: "Business Continuity Plan — Cyber Section",
    description:
      "The cyber security section of your business continuity plan. Covers critical systems, recovery priorities, and backup procedures.",
    icon: Shield,
    category: "Policy",
  },
];

export default function ResourcesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function openSignup() {
    setDialogOpen(true);
    setStatus("idle");
    setErrorMessage("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      const data = await res.json().catch(() => ({}));
      setErrorMessage(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setErrorMessage("We couldn't connect. Check your connection and try again.");
    }
    setStatus("idle");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">
          Free Resources & Templates
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Practical cyber security templates and checklists for small
          businesses. We&apos;re still finishing these, and subscribers will
          hear first when they&apos;re ready.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <Card key={resource.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue/10 p-2">
                    <Icon className="h-5 w-5 text-blue" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {resource.category}
                  </span>
                </div>
                <CardTitle className="mt-3 text-lg text-navy">
                  {resource.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="flex-1 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <p className="mt-4 text-sm font-medium text-navy">Coming soon</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 rounded-xl bg-navy p-8 text-center text-white">
        <FileText className="mx-auto h-10 w-10 text-blue" />
        <h2 className="mt-4 text-2xl font-bold">SME Security Starter Kit</h2>
        <p className="mt-2 text-gray-400">
          All the templates in one bundle, plus a getting started guide.
          Subscribe to our newsletter and we&apos;ll tell you when it&apos;s
          ready.
        </p>
        <Button
          onClick={openSignup}
          className="mt-6 bg-blue hover:bg-blue/90"
        >
          <Mail className="mr-2 h-4 w-4" />
          Tell Me When It&apos;s Ready
        </Button>
      </div>

      {/* Newsletter sign-up */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hear When Templates Are Ready</DialogTitle>
            <DialogDescription>
              This signs you up to our weekly newsletter, where we&apos;ll
              announce the templates.
            </DialogDescription>
          </DialogHeader>

          {status === "success" ? (
            <div className="py-6 text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-green" />
              <p className="mt-4 font-semibold text-navy">You&apos;re subscribed!</p>
              <p className="mt-1 text-sm text-muted-foreground">
                We&apos;ll email {email} when the templates are ready.
              </p>
              <Button
                onClick={() => setDialogOpen(false)}
                className="mt-4"
                variant="outline"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-blue hover:bg-blue/90"
              >
                {status === "loading" ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="mr-2 h-4 w-4" />
                )}
                Subscribe
              </Button>
              {errorMessage && (
                <p role="alert" className="text-sm text-red">{errorMessage}</p>
              )}
              <p className="text-xs text-center text-muted-foreground">
                Unsubscribe anytime.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
