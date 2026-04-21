import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using SME Security's website, tools, and services.",
};

export default function TermsPage() {
  const lastUpdated = "April 2025";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy mb-2">Terms of Service</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the SME Security website at smesecurity.com (the &quot;Site&quot;) and our tools and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our Site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">2. Description of Services</h2>
          <p>SME Security provides:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Free cybersecurity scanning tools (email security checker, website scanner, etc.)</li>
            <li>Educational content including blog articles, guides, and templates</li>
            <li>A free GRC (Governance, Risk, Compliance) tool for self-assessment</li>
            <li>Newsletter and email security updates</li>
            <li>Professional cybersecurity advisory services (paid engagements)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">3. Free Tools — Permitted Use and Limitations</h2>
          <p>Our free security tools are provided for <strong>legitimate security assessment of systems you own or have explicit authorisation to test</strong>. By using these tools you confirm:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>You are the owner of, or have explicit permission to scan, the domain, IP, or system being tested</li>
            <li>You will not use the tools for any unlawful purpose, including unauthorised access to third-party systems</li>
            <li>You understand the results are informational only and not a guarantee of security</li>
          </ul>
          <p className="mt-2">
            SME Security reserves the right to limit, suspend, or terminate access to the tools for any user who violates these conditions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">4. Accuracy of Information</h2>
          <p>
            The information provided on this Site — including scan results, blog articles, and templates — is for <strong>general informational and educational purposes only</strong>. It does not constitute professional legal, accounting, or cybersecurity advice for your specific situation.
          </p>
          <p className="mt-2">
            Scan results reflect information publicly available at the time of the scan. Results may be incomplete, delayed, or inaccurate. Do not rely solely on our tool results to assess your security posture — engage a qualified security professional for formal assessments.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">5. Disclaimer of Warranties</h2>
          <p>
            THE SITE AND ALL SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
          </p>
          <p className="mt-2">
            We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. We do not warrant the accuracy, completeness, or currency of any information on the Site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">6. Limitation of Liability</h2>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, SME SECURITY AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, ARISING FROM YOUR USE OF OR INABILITY TO USE THE SITE OR SERVICES.
          </p>
          <p className="mt-2">
            Our total liability to you for any claim arising from use of the free services shall not exceed $100 AUD. Our liability for paid services is governed by the relevant service agreement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">7. Intellectual Property</h2>
          <p>
            All content on this Site — including text, graphics, tools, templates, and code — is the property of SME Security or our licensors and is protected by copyright and other intellectual property laws.
          </p>
          <p className="mt-2">
            Our free templates and resources are provided for use within your organisation. You may not resell, redistribute, or publish them as your own work.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">8. Third-Party Links and Services</h2>
          <p>
            The Site may contain links to third-party websites and services. We are not responsible for the content, privacy practices, or terms of these third-party sites. Links do not constitute endorsement.
          </p>
          <p className="mt-2">
            Our security tools may use third-party APIs. Use of data through these APIs is subject to the terms of those services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">9. Prohibited Conduct</h2>
          <p>You may not:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Use the Site or tools for any unlawful purpose or in violation of any applicable laws</li>
            <li>Attempt to scan, probe, or test systems you do not own or have permission to test</li>
            <li>Attempt to circumvent, disable, or interfere with security features of the Site</li>
            <li>Scrape, harvest, or extract data from the Site using automated means without written permission</li>
            <li>Impersonate SME Security or any employee, agent, or user of the Site</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">10. Professional Services</h2>
          <p>
            Paid cybersecurity advisory and assessment services are governed by separate service agreements entered into between SME Security and the client. These Terms of Service apply to your use of the free website and tools only.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">11. Governing Law</h2>
          <p>
            These Terms of Service are governed by the laws of New South Wales, Australia. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of New South Wales.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">12. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of the Site after changes constitutes acceptance of the updated Terms. Material changes will be noted on this page with an updated &quot;last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">13. Contact</h2>
          <p>
            For questions about these Terms, contact us at:{" "}
            <a href="mailto:hello@smesecurity.com" className="text-blue hover:underline">hello@smesecurity.com</a>
          </p>
        </section>

      </div>
    </div>
  );
}
