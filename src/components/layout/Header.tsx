"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Search, Shield } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AuthStatus } from "./AuthStatus";
import { ThemeToggle } from "./ThemeToggle";

const topics = [
  { name: "AI Security", href: "/topics/ai-security" },
  { name: "Ransomware", href: "/topics/ransomware" },
  { name: "Phishing & Email", href: "/topics/phishing-email" },
  { name: "Data Breaches", href: "/topics/data-breaches" },
  { name: "Scams & Fraud", href: "/topics/scams-fraud" },
  { name: "Cloud & SaaS", href: "/topics/cloud-saas" },
  { name: "Vendors & Supply Chain", href: "/topics/vendor-supply-chain" },
  { name: "Compliance & Privacy", href: "/topics/compliance-privacy" },
];

const navigation = [
  { name: "Free tools", href: "/tools" },
  { name: "Resources", href: "/resources" },
  { name: "TrustGRC", href: "/grc" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-blue" />
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            SME Security
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/threats"
            className="rounded-md px-3 py-2 text-base font-medium text-foreground underline-offset-8 decoration-signal decoration-[3px] hover:underline"
          >
            Threats
          </Link>
          {/* News dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setNewsOpen(true)}
            onMouseLeave={() => setNewsOpen(false)}
          >
            <Link
              href="/news"
              className="flex items-center gap-1 rounded-md px-3 py-2 text-base font-medium text-foreground underline-offset-8 decoration-signal decoration-[3px] hover:underline"
            >
              News <ChevronDown className="h-3 w-3" />
            </Link>
            {newsOpen && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-border bg-background p-2 shadow-lg">
                <Link
                  href="/news"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                  onClick={() => setNewsOpen(false)}
                >
                  All news
                </Link>
                <div className="my-1 border-t border-border" />
                {topics.map((topic) => (
                  <Link
                    key={topic.href}
                    href={topic.href}
                    className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                    onClick={() => setNewsOpen(false)}
                  >
                    {topic.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded-md px-3 py-2 text-base font-medium text-foreground underline-offset-8 decoration-signal decoration-[3px] hover:underline"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <Link
            href="/news"
            aria-label="Search news"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Search className="h-4 w-4" />
          </Link>
          <ThemeToggle />
          <AuthStatus />
          <Link
            href="/#newsletter"
            className={cn(buttonVariants({ size: "sm" }), "ml-2 bg-blue hover:bg-blue/90")}
          >
            Subscribe
          </Link>
        </div>

        {/* Mobile nav */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto px-4">
              <div className="mb-6 mt-4 flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue" />
                <span className="text-lg font-bold text-foreground">
                  SME Security
                </span>
              </div>
              <nav aria-label="Main" className="flex flex-col gap-1">
                <Link
                  href="/threats"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-base font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Threats
                </Link>
                <Link
                  href="/news"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-base font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  News
                </Link>
                <div className="ml-3 flex flex-col gap-0.5 border-l border-border pl-3">
                  {topics.map((topic) => (
                    <Link
                      key={topic.href}
                      href={topic.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {topic.name}
                    </Link>
                  ))}
                </div>
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="mt-2 border-t border-border pt-2">
                  <AuthStatus />
                </div>
                <Link
                  href="/#newsletter"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants(), "mt-2 bg-blue hover:bg-blue/90")}
                >
                  Subscribe
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
