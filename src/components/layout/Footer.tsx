import Link from "next/link";
import { Shield } from "lucide-react";

const footerLinks = {
  Tools: [
    { name: "Email Security Checker", href: "/tools/email-security-checker" },
    { name: "Website Security Scanner", href: "/tools/website-security-scanner" },
    { name: "Password Strength Analyser", href: "/tools/password-strength-analyser" },
    { name: "Phishing Quiz", href: "/tools/phishing-quiz" },
    { name: "Data Breach Checker", href: "/tools/data-breach-checker" },
    { name: "Cyber Risk Score", href: "/tools/cyber-risk-score" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue" />
              <span className="text-xl font-bold">
                SME<span className="text-blue">Security</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-400">
              Cybersecurity made simple for small and medium businesses.
              Free tools, expert guidance, and ongoing protection.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                {title}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} SME Security. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Powered by{" "}
              <a
                href="https://cybin.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
              >
                Cybin.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
