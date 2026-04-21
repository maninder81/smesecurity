import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  variant?: "blue" | "navy";
}

export function CTABanner({
  title,
  description,
  buttonText,
  buttonHref,
  variant = "blue",
}: CTABannerProps) {
  return (
    <section
      className={`py-16 ${variant === "navy" ? "bg-navy text-white" : "bg-blue text-white"}`}
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mt-2 text-lg opacity-90">{description}</p>
        <Link
          href={buttonHref}
          className={cn(buttonVariants({ size: "lg" }), "mt-6 bg-white text-navy hover:bg-gray-100")}
        >
          {buttonText}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
