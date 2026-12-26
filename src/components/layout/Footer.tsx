import Link from "next/link";
import { Shield } from "lucide-react";

const footerLinks = {
  Threats: [
    { name: "All threats", href: "/threats" },
    { name: "Phishing with no mistakes", href: "/threats/ai-phishing" },
    { name: "Cloned voices and fake video", href: "/threats/voice-and-video-fakes" },
    { name: "Ransomware at machine speed", href: "/threats/fast-ransomware" },
    { name: "Your own AI tools", href: "/threats/ai-tools-at-work" },
  ],
  News: [
    { name: "All News", href: "/news" },
    { name: "Topics", href: "/topics" },
    { name: "AI Security", href: "/topics/ai-security" },
    { name: "Ransomware", href: "/topics/ransomware" },
    { name: "RSS Feed", href: "/feed.xml" },
  ],
  Tools: [
    { name: "All Free Tools", href: "/tools" },
    { name: "Email Security Checker", href: "/tools/email-security-checker" },
    { name: "Website Security Scanner", href: "/tools/website-security-scanner" },
    { name: "Data Breach Checker", href: "/tools/data-breach-checker" },
    { name: "Cyber Risk Score", href: "/tools/cyber-risk-score" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "TrustGRC", href: "/grc" },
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
    <footer className="border-t border-white/15 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue" />
              <span className="text-xl font-bold">
                SME Security
              </span>
            </Link>
            <p className="mt-4 text-sm text-white/75">
              AI-era cyber threats explained for small business, with free checks
              to see where you stand.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold text-white">
                {title}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/70">
              &copy; {new Date().getFullYear()} SME Security. All rights reserved.
            </p>
            <p className="text-xs text-white/70">
              Powered by{" "}
              <a
                href="https://cybin.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white"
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
