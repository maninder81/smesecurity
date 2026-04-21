import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SME Security collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  const lastUpdated = "April 2025";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">1. Who We Are</h2>
          <p>
            SME Security (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the website at{" "}
            <a href="https://smesecurity.com" className="text-blue hover:underline">smesecurity.com</a>.
            We provide free cybersecurity tools, educational resources, and advisory services for small and medium businesses.
          </p>
          <p className="mt-2">
            For privacy enquiries, contact us at{" "}
            <a href="mailto:hello@smesecurity.com" className="text-blue hover:underline">hello@smesecurity.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">2. Information We Collect</h2>
          <h3 className="font-semibold text-slate-700 mt-4 mb-1">Information you provide directly</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Contact form submissions:</strong> name, email address, company name, company size, service interest, and message content</li>
            <li><strong>Newsletter subscriptions:</strong> email address and the source page where you subscribed</li>
          </ul>

          <h3 className="font-semibold text-slate-700 mt-4 mb-1">Information collected automatically</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Usage analytics:</strong> pages visited, time on site, and referring pages — collected via Plausible Analytics (privacy-preserving, no cookies, no personal data)</li>
            <li><strong>Tool inputs:</strong> domain names or email addresses you enter into our free security tools are used only to perform the scan you requested and are not stored</li>
          </ul>

          <h3 className="font-semibold text-slate-700 mt-4 mb-1">GRC Tool (if used)</h3>
          <p>
            Our GRC compliance tool stores all data locally in your browser&apos;s localStorage. We do not transmit or store any GRC data on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">3. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To respond to enquiries submitted through our contact form</li>
            <li>To send newsletters and security updates you have subscribed to</li>
            <li>To send welcome emails and resource links when you subscribe or download resources</li>
            <li>To understand how our website is used (aggregated, anonymous analytics only)</li>
            <li>To improve our tools and content</li>
          </ul>
          <p className="mt-2">We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">4. Email Communications</h2>
          <p>
            If you subscribe to our newsletter, you will receive periodic emails containing security updates, threat alerts, and guides relevant to SMEs. You can unsubscribe at any time using the unsubscribe link in any email, or by contacting us at{" "}
            <a href="mailto:hello@smesecurity.com" className="text-blue hover:underline">hello@smesecurity.com</a>.
          </p>
          <p className="mt-2">
            We use <a href="https://resend.com" className="text-blue hover:underline" target="_blank" rel="noopener noreferrer">Resend</a> to send transactional and newsletter emails. Resend processes your email address on our behalf as a data processor.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">5. Third-Party Services</h2>
          <p>We use the following third-party services:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Resend</strong> — email delivery (resend.com)</li>
            <li><strong>Plausible Analytics</strong> — privacy-first website analytics (plausible.io) — no cookies, no personal data</li>
            <li><strong>Vercel</strong> — website hosting (vercel.com)</li>
          </ul>
          <p className="mt-2">
            Our security tools may make calls to third-party APIs (such as Have I Been Pwned for breach checking). Domain names and email addresses you submit to these tools are processed subject to the privacy policies of those services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">6. Data Retention</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Contact form submissions:</strong> retained for up to 2 years</li>
            <li><strong>Newsletter subscriber list:</strong> retained until you unsubscribe</li>
            <li><strong>Tool inputs:</strong> not retained (processed in real time only)</li>
            <li><strong>Analytics data:</strong> aggregated and anonymous — no retention limit applies</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">7. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Withdraw consent to marketing communications (unsubscribe)</li>
            <li>Lodge a complaint with your national privacy regulator</li>
          </ul>
          <p className="mt-2">
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:hello@smesecurity.com" className="text-blue hover:underline">hello@smesecurity.com</a>.
            We will respond within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">8. Children&apos;s Privacy</h2>
          <p>
            Our website is not directed to children under 16. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">9. Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal information. All data is transmitted over encrypted connections (HTTPS/TLS). However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The &quot;last updated&quot; date at the top of this page reflects the most recent revision. Material changes will be communicated via email to newsletter subscribers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy mb-2">11. Contact</h2>
          <p>
            For any privacy-related questions or requests, contact us at:{" "}
            <a href="mailto:hello@smesecurity.com" className="text-blue hover:underline">hello@smesecurity.com</a>
          </p>
          <p className="mt-2">
            <strong>Regulator:</strong> For Australian residents, the regulator is the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.
            For UK/EU residents, the regulator is the Information Commissioner&apos;s Office (ICO) at ico.org.uk.
          </p>
        </section>

      </div>
    </div>
  );
}
