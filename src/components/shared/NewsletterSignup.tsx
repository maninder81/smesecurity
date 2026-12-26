"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle, Loader2 } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("We couldn't connect. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section className="bg-navy py-16">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <Mail className="mx-auto h-10 w-10 text-blue" />
        <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          Stay Ahead of Cyber Threats
        </h2>
        <p className="mt-2 text-gray-400">
          Get weekly threat alerts and SME security tips — free.
        </p>
        {status === "success" ? (
          <div className="mt-6 flex items-center justify-center gap-2 text-green">
            <CheckCircle className="h-5 w-5" />
            <span>You&apos;re subscribed!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex gap-2 sm:mx-auto sm:max-w-md">
            <Input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
            />
            <Button
              type="submit"
              disabled={status === "loading"}
              className="bg-blue hover:bg-blue/90 shrink-0"
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Subscribe"
              )}
            </Button>
          </form>
        )}
        {status === "error" && (
          <p role="alert" className="mt-2 text-sm text-red">{errorMessage}</p>
        )}
      </div>
    </section>
  );
}
