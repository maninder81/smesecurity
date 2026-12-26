"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Loader2 } from "lucide-react";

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
    <div className="text-white">
      <h2 className="text-2xl font-extrabold sm:text-3xl">New threats, in plain English</h2>
      {status === "success" ? (
        <p role="status" className="mt-4 flex items-center gap-2 text-lg font-semibold">
          <CheckCircle className="h-5 w-5 text-signal" />
          You&apos;re subscribed.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3 max-w-lg">
          <label htmlFor="newsletter-email" className="text-white/80">
            Get an email when there is something worth acting on.
          </label>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Your email address"
              className="h-12 min-w-0 flex-[1_1_14rem] border-0 bg-white text-lg text-[#16211D] placeholder:text-[#4C5B54] dark:bg-white"
            />
            <Button
              type="submit"
              disabled={status === "loading"}
              className="h-12 bg-signal px-6 text-lg font-bold text-[#16211D] hover:bg-[#FFC44D]"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="sr-only">Subscribing</span>
                </>
              ) : (
                "Subscribe"
              )}
            </Button>
          </div>
        </form>
      )}
      {status === "error" && (
        <p role="alert" className="mt-3 font-semibold text-signal">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
