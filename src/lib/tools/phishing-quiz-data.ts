// ── Types ────────────────────────────────────────────────────────────────────

export interface EmailScenario {
  id: number;
  sender: { name: string; email: string };
  subject: string;
  body: string;
  isPhishing: boolean;
  redFlags: string[];
  explanation: string;
}

// ── Scenarios ────────────────────────────────────────────────────────────────

export const emailScenarios: EmailScenario[] = [
  {
    id: 1,
    sender: { name: "Microsoft 365 Team", email: "security@microsft-365alerts.com" },
    subject: "URGENT: Your password expires in 2 hours",
    body: `Dear User,<br><br>Your Microsoft 365 password will expire in <strong>2 hours</strong>. If you do not reset your password immediately, your account will be locked and you will lose access to all files and emails. Click the link below to reset your password now.<br><br><span style="color:#3B82F6;text-decoration:underline">https://microsft-365alerts.com/reset-password</span><br><br>Thank you,<br>Microsoft 365 Security Team`,
    isPhishing: true,
    redFlags: [
      "Misspelt sender domain — 'microsft-365alerts.com' instead of 'microsoft.com'",
      "Artificial urgency — '2 hours' deadline to pressure quick action",
      "Generic greeting — 'Dear User' instead of your actual name",
      "Threatening language — warns of account lockout and data loss",
      "Suspicious link — URL does not point to a legitimate Microsoft domain",
    ],
    explanation:
      "This is a classic credential-harvesting phishing email. Microsoft would never send password reset notices from a third-party domain. The misspelt domain ('microsft'), extreme urgency, and generic greeting are hallmarks of a phishing attack designed to steal your login credentials.",
  },
  {
    id: 2,
    sender: { name: "Xero", email: "no-reply@xero.com" },
    subject: "Invoice INV-0042 from Smith & Co Consulting",
    body: `Hi there,<br><br>Smith & Co Consulting has sent you invoice INV-0042 for $2,750.00, due on 15 March 2026. You can view and pay the invoice by logging into your Xero account at <span style="color:#3B82F6;text-decoration:underline">https://go.xero.com/AccountsPayable</span>.<br><br>If you have any questions about this invoice, please contact Smith & Co Consulting directly.<br><br>Regards,<br>The Xero Team`,
    isPhishing: false,
    redFlags: [
      "Legitimate sender domain — 'xero.com' is the official Xero domain",
      "No urgent or threatening language — standard business communication",
      "Specific invoice details — includes invoice number, amount, and due date",
      "Directs you to log into your own Xero account rather than clicking a suspicious link",
      "Professional, measured tone consistent with genuine Xero notifications",
    ],
    explanation:
      "This is a legitimate invoice notification from Xero. The sender domain is correct (xero.com), the email includes specific invoice details, and it directs you to log into your own Xero account rather than asking you to click a suspicious link or provide credentials.",
  },
  {
    id: 3,
    sender: { name: "National Tax Authority", email: "refunds@tax-authority-gov.net" },
    subject: "You are eligible for a tax refund of $1,847.30",
    body: `Dear Taxpayer,<br><br>After reviewing your most recent tax return, we have determined that you are eligible for a refund of <strong>$1,847.30</strong>. To claim your refund, you must verify your identity and banking details within 5 business days.<br><br>Click here to claim your refund: <span style="color:#3B82F6;text-decoration:underline">https://tax-authority-gov.net/claim-refund</span><br><br>Sincerely,<br>National Tax Authority — Refund Processing Department`,
    isPhishing: true,
    redFlags: [
      "Fake domain — 'tax-authority-gov.net' is not an official government domain",
      "Tax authorities never ask you to 'claim' refunds via email links",
      "Requests banking details — legitimate tax agencies use their official portals",
      "Artificial deadline — '5 business days' to create urgency",
      "Generic greeting — 'Dear Taxpayer' instead of your real name",
    ],
    explanation:
      "Tax authorities never send emails asking you to click links to claim refunds. Legitimate communications direct you to their official portal. The fraudulent domain, request for banking details, and urgency are clear phishing indicators.",
  },
  {
    id: 4,
    sender: { name: "FedEx", email: "noreply@fedex.com" },
    subject: "Your package is on its way — tracking 7489 2031 5847",
    body: `Hi,<br><br>Great news! Your package (tracking number 7489 2031 5847) has been dispatched and is on its way. You can track your delivery at <span style="color:#3B82F6;text-decoration:underline">https://fedex.com/tracking?tracknumbers=748920315847</span>.<br><br>Estimated delivery: 2-4 business days. If you need to change your delivery preferences, please log into your FedEx account.<br><br>Thank you,<br>FedEx Delivery Notifications`,
    isPhishing: false,
    redFlags: [
      "Official sender domain — 'fedex.com' is the legitimate FedEx domain",
      "Realistic tracking number format matching FedEx conventions",
      "Link points to the genuine fedex.com domain",
      "No urgency, threats, or requests for personal information",
      "Consistent branding and tone for FedEx notifications",
    ],
    explanation:
      "This is a genuine shipping notification from FedEx. The sender domain (fedex.com), tracking number format, and link destination are all consistent with legitimate FedEx communications. There are no requests for personal details or suspicious urgency.",
  },
  {
    id: 5,
    sender: { name: "David Reynolds — CEO", email: "d.reynolds@outlook.com" },
    subject: "Urgent — Confidential wire transfer needed",
    body: `Hi,<br><br>I need you to process a wire transfer of $38,500 to a new supplier urgently. I'm in back-to-back meetings all day so I can't call, but this needs to go through before 3pm today. I'll send the account details in my next email — please confirm you can handle this right away.<br><br>Thanks,<br>David Reynolds<br>CEO`,
    isPhishing: true,
    redFlags: [
      "Sent from a personal email (outlook.com) instead of the company domain",
      "Extreme urgency — 'before 3pm today' with no prior discussion",
      "Requests a large financial transfer with no supporting documentation",
      "Deliberately avoids phone verification — 'in meetings all day'",
      "Asks for confirmation before providing full details — a social engineering tactic",
    ],
    explanation:
      "This is a textbook Business Email Compromise (BEC) attack. Scammers impersonate a CEO or senior executive and pressure staff into making urgent wire transfers. The use of a personal email address, avoidance of phone calls, and extreme urgency are classic warning signs. Always verify financial requests via a known phone number.",
  },
  {
    id: 6,
    sender: { name: "Google Calendar", email: "calendar-notification@google.com" },
    subject: "Invitation: Q2 Planning Meeting — Wed 18 Mar, 10:00am",
    body: `<strong>Sarah Mitchell</strong> has invited you to an event.<br><br><strong>Q2 Planning Meeting</strong><br>Wednesday, 18 March 2026, 10:00 am – 11:30 am<br>Location: Level 5 Boardroom / Google Meet<br><br>Going? <span style="color:#10B981">Yes</span> &nbsp; <span style="color:#F59E0B">Maybe</span> &nbsp; <span style="color:#EF4444">No</span><br><br>View your event at <span style="color:#3B82F6;text-decoration:underline">https://calendar.google.com/event?eid=abc123</span>`,
    isPhishing: false,
    redFlags: [
      "Official Google domain — 'calendar-notification@google.com'",
      "Standard calendar invite format with date, time, and location",
      "Includes a named organiser rather than a generic sender",
      "Link points to the genuine calendar.google.com domain",
      "No requests for credentials, payments, or personal information",
    ],
    explanation:
      "This is a legitimate Google Calendar invitation. The sender address is from the official google.com domain, the format matches standard Google Calendar notifications, and the link directs to the genuine Google Calendar site. There are no suspicious requests or urgency.",
  },
  {
    id: 7,
    sender: { name: "Chase Bank Security", email: "alerts@chase-secure-login.com" },
    subject: "Security Alert: Unusual activity detected on your account",
    body: `Dear Customer,<br><br>We have detected unusual activity on your Chase account. For your protection, your account has been temporarily <strong>locked</strong>. To restore access, please verify your identity immediately by clicking the link below.<br><br><span style="color:#3B82F6;text-decoration:underline">https://chase-secure-login.com/verify-identity</span><br><br>If you do not verify within 24 hours, your account will be permanently restricted.<br><br>Chase Bank Security Team`,
    isPhishing: true,
    redFlags: [
      "Fraudulent domain — 'chase-secure-login.com' instead of the official 'chase.com'",
      "Threatening language — 'permanently restricted' to create fear",
      "Generic greeting — 'Dear Customer' instead of your real name",
      "Urgency — 24-hour deadline to pressure action",
      "Banks never ask you to verify identity via an email link",
    ],
    explanation:
      "Your bank will never send emails asking you to click a link to verify your identity. This phishing email uses a lookalike domain, threatening language, and a tight deadline to trick you into entering your banking credentials on a fake website. Always navigate directly to your bank's official website or use their official app.",
  },
  {
    id: 8,
    sender: { name: "Google Drive", email: "drive-shares@google-docs-share.com" },
    subject: "Document shared with you: 'Q1 Financial Report 2026.xlsx'",
    body: `<strong>Alex Turner</strong> has shared a document with you.<br><br><strong>Q1 Financial Report 2026.xlsx</strong><br><br>This document contains sensitive financial data. Please review the attached report at your earliest convenience.<br><br><span style="color:#3B82F6;text-decoration:underline">https://google-docs-share.com/d/view/q1-financial-report</span><br><br>Open in Google Docs`,
    isPhishing: true,
    redFlags: [
      "Fake domain — 'google-docs-share.com' instead of official Google domains",
      "Legitimate Google Drive shares come from 'drive-shares-dm-noreply@google.com'",
      "Link does not point to docs.google.com or drive.google.com",
      "Mentions 'sensitive financial data' to entice curiosity and clicks",
      "Generic sharing format that doesn't match actual Google Drive notifications",
    ],
    explanation:
      "Fake Google Drive sharing notifications are a common phishing technique. Real Google Drive share emails come from google.com addresses and link directly to docs.google.com or drive.google.com. This email uses a lookalike domain designed to steal credentials when you 'log in' to view the document.",
  },
  {
    id: 9,
    sender: { name: "Canva", email: "billing@canva.com" },
    subject: "Your Canva Pro subscription renews on 22 March 2026",
    body: `Hi there,<br><br>Just a heads-up that your Canva Pro subscription ($19.99/month) will automatically renew on 22 March 2026 using the payment method on file. No action is needed from your end.<br><br>If you'd like to update your billing details or cancel, you can manage your subscription at <span style="color:#3B82F6;text-decoration:underline">https://www.canva.com/settings/billing</span>.<br><br>Thanks for using Canva!<br>The Canva Team`,
    isPhishing: false,
    redFlags: [
      "Official sender domain — 'canva.com' is the legitimate Canva domain",
      "No urgency — simply an informational renewal notice",
      "Specific subscription details including amount and renewal date",
      "Link points to the official canva.com billing page",
      "States 'no action is needed' — no pressure to click anything",
    ],
    explanation:
      "This is a genuine subscription renewal notification from Canva. The email comes from the official canva.com domain, provides specific billing details, and does not pressure you to take immediate action. The link directs to the legitimate Canva billing settings page.",
  },
  {
    id: 10,
    sender: { name: "LinkedIn", email: "notifications@linkedIn-mail.com" },
    subject: "You have 1 new connection request",
    body: `Hi,<br><br>You have a new connection request from <strong>James Parker, Senior Business Development Manager</strong> at a leading firm. James wants to connect with you to discuss potential business opportunities in your area.<br><br><span style="color:#3B82F6;text-decoration:underline">https://linkedIn-mail.com/accept-connection?id=849271</span><br><br>Accept or ignore this request. This invitation will expire in 7 days.<br><br>LinkedIn Notifications`,
    isPhishing: true,
    redFlags: [
      "Fake domain — 'linkedIn-mail.com' instead of 'linkedin.com'",
      "Legitimate LinkedIn emails come from '@linkedin.com' addresses",
      "Vague description — 'leading firm' with no actual company name",
      "Generic connection message designed to appeal broadly",
      "Link directs to a fraudulent domain, not linkedin.com",
    ],
    explanation:
      "Real LinkedIn notifications always come from @linkedin.com and link directly to linkedin.com. This phishing email uses a lookalike domain ('linkedIn-mail.com') and a deliberately vague, appealing connection request to lure you into clicking. Always navigate directly to LinkedIn to check connection requests.",
  },
];
