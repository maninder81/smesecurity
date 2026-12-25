"use client";

import { usePathname } from "next/navigation";
import { Info, User, Moon, Sun } from "lucide-react";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GlobalSearchTrigger } from "@/components/grc/GlobalSearch";
import { useTheme } from "@/components/grc/ThemeProvider";

const routeTitles: Record<string, string> = {
  "/grc/dashboard":          "Dashboard",
  "/grc/frameworks":         "Frameworks",
  "/grc/controls":           "Controls",
  "/grc/risks":              "Risk Register",
  "/grc/tasks":              "Tasks",
  "/grc/evidence":           "Evidence Library",
  "/grc/incidents":          "Incidents",
  "/grc/vendors":            "Vendors",
  "/grc/domain-checks":      "Domain Checks",
  "/grc/crosswalk":          "Control Crosswalk",
  "/grc/regulatory-updates": "Regulatory Updates",
  "/grc/scf-library":        "SCF Library",
  "/grc/audit-trail":        "Audit Trail",
  "/grc/billing":            "Billing & Plan",
  "/grc/reports":            "Reports",
  "/grc/policies":           "Policies",
  "/grc/settings":           "Settings",
  "/grc/onboarding":         "Getting Started",
};

function getBreadcrumb(pathname: string): string {
  if (routeTitles[pathname]) return routeTitles[pathname];
  for (const [route, title] of Object.entries(routeTitles)) {
    if (pathname.startsWith(route + "/")) return title;
  }
  return "TrustGRC";
}

export function GrcTopBar() {
  const pathname = usePathname();
  const { user, org, isDemo } = useGrcAuth();
  const { theme, toggle } = useTheme();
  const title = getBreadcrumb(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b bg-white dark:bg-slate-900 px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-navy dark:text-white">{title}</h1>
        {isDemo && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue/10 px-2.5 py-0.5 text-xs font-medium text-blue">
            <Info className="h-3 w-3" />
            Demo Mode
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <GlobalSearchTrigger />

        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {org && (
          <span className="hidden text-sm text-muted-foreground sm:block">{org.name}</span>
        )}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue/10">
          <User className="h-4 w-4 text-blue" />
        </div>
        {user && (
          <span className="hidden text-sm font-medium text-navy dark:text-white md:block">
            {user.name || user.email}
          </span>
        )}
      </div>
    </header>
  );
}
