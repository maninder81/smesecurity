import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { RelatedThreats } from "@/components/threats/RelatedThreats";

interface ToolLayoutProps {
  title: string;
  description: string;
  whatItChecks: string;
  children: React.ReactNode;
}

export function ToolLayout({ title, description, whatItChecks, children }: ToolLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/tools"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        All free tools
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">{title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      </div>

      {children}

      <div className="mt-12 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold text-navy">What this checks</h2>
        <p className="mt-2 text-muted-foreground">{whatItChecks}</p>
      </div>

      <RelatedThreats />

      <div className="mt-8 rounded-xl bg-blue/5 border border-blue/20 p-6 text-center">
        <h3 className="text-lg font-semibold text-navy">
          Want a comprehensive assessment?
        </h3>
        <p className="mt-1 text-muted-foreground">
          Our experts can perform a thorough review and provide a detailed remediation plan.
        </p>
        <Link href="/contact" className={cn(buttonVariants(), "mt-4 bg-blue text-white hover:bg-blue/90")}>
          Talk to Our Team
        </Link>
      </div>
    </div>
  );
}
