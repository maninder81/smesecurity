"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  ListChecks,
  AlertTriangle,
  ClipboardList,
  FileText,
  BookOpen,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Siren,
  Building2,
  Globe,
  GitMerge,
  Bell,
  Database,
  ClipboardList as AuditIcon,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const complianceNav = [
  { name: "Dashboard",  href: "/grc/dashboard",  icon: LayoutDashboard },
  { name: "Frameworks", href: "/grc/frameworks",  icon: Shield },
  { name: "Controls",   href: "/grc/controls",    icon: ListChecks },
  { name: "Risks",      href: "/grc/risks",        icon: AlertTriangle },
  { name: "Incidents",  href: "/grc/incidents",    icon: Siren },
  { name: "Vendors",    href: "/grc/vendors",      icon: Building2 },
  { name: "Tasks",      href: "/grc/tasks",        icon: ClipboardList },
  { name: "Evidence",   href: "/grc/evidence",     icon: FileText },
  { name: "Policies",   href: "/grc/policies",     icon: BookOpen },
  { name: "Reports",    href: "/grc/reports",      icon: BarChart3 },
];

const toolsNav = [
  { name: "Domain Checks",    href: "/grc/domain-checks",       icon: Globe },
  { name: "Crosswalk",        href: "/grc/crosswalk",           icon: GitMerge },
  { name: "Reg. Updates",     href: "/grc/regulatory-updates",  icon: Bell },
  { name: "SCF Library",      href: "/grc/scf-library",         icon: Database },
];

export function GrcSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  function NavLink({ item }: { item: { name: string; href: string; icon: React.ComponentType<{ className?: string }> } }) {
    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-blue/10 text-blue"
            : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )}
        title={collapsed ? item.name : undefined}
      >
        <item.icon className="h-4 w-4 shrink-0" />
        {!collapsed && <span>{item.name}</span>}
      </Link>
    );
  }

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r bg-sidebar transition-all duration-200",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo / Brand */}
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/grc/dashboard" className="flex items-center gap-2 overflow-hidden">
          <Shield className="h-6 w-6 shrink-0 text-blue" />
          {!collapsed && (
            <span className="text-base font-bold text-navy whitespace-nowrap">
              GRC<span className="text-blue"> Lite</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
        {/* Compliance section */}
        <div>
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Compliance
            </p>
          )}
          <div className="space-y-0.5">
            {complianceNav.map((item) => <NavLink key={item.href} item={item} />)}
          </div>
        </div>

        {/* Tools section */}
        <div>
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Tools
            </p>
          )}
          <div className="space-y-0.5">
            {toolsNav.map((item) => <NavLink key={item.href} item={item} />)}
          </div>
        </div>

        {/* Account section */}
        <div>
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Account
            </p>
          )}
          <div className="space-y-0.5">
            <NavLink item={{ name: "Audit Trail", href: "/grc/audit-trail", icon: AuditIcon }} />
            <NavLink item={{ name: "Billing & Plan", href: "/grc/billing", icon: CreditCard }} />
            <NavLink item={{ name: "Settings", href: "/grc/settings", icon: Settings }} />
          </div>
        </div>
      </nav>

      {/* Bottom actions */}
      <div className="border-t p-2 space-y-1">
        <Link
          href="/grc"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          title={collapsed ? "Back to Site" : undefined}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Back to Site</span>}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 shrink-0" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 shrink-0" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
