import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const PIPEDA_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "pipeda-lite",
  name: "PIPEDA Lite",
  description:
    "A simplified framework for Canada's Personal Information Protection and Electronic Documents Act. Covers the 10 Fair Information Principles that govern how businesses collect, use, and disclose personal information.",
  version: "2024",
  region: "ca" as const,
  regions_applicable: ["ca"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 80,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const PIPEDA_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────────
  // Principle 1: Accountability
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-01",
    framework_slug: "pipeda-lite",
    code: "PIP-01",
    title: "Designate a privacy officer responsible for PIPEDA compliance",
    description:
      "Appoint an individual within the organisation who is accountable for the company's compliance with PIPEDA and all related privacy obligations. This person serves as the primary contact for privacy matters both internally and externally.",
    plain_english:
      "Pick someone in your business to be the go-to person for privacy. In a small company this is often the owner or office manager. They do not need a law degree — they just need to understand what personal information you collect, why you collect it, and how to handle questions or complaints. Their name and contact details should be available to anyone who asks.",
    guidance:
      "Choose someone senior enough to make decisions about how personal information is handled. Document their name, title, and contact information. Make sure this person understands the basics of PIPEDA — the Office of the Privacy Commissioner of Canada (OPC) offers free guides and online resources. Add their contact details to your privacy policy and your website. Even if you outsource data processing to a third party, your privacy officer remains accountable for how that data is handled.",
    category: "Accountability",
    effort_estimate: "quick_win",
    sort_order: 1,
  },
  {
    id: "pipeda-lite-PIP-02",
    framework_slug: "pipeda-lite",
    code: "PIP-02",
    title: "Implement a privacy management program",
    description:
      "Establish and maintain a documented privacy management program that includes policies, procedures, and training to protect personal information throughout its lifecycle — from collection to disposal.",
    plain_english:
      "Put together a simple plan for how your business handles personal information. This does not need to be a binder full of legalese — a short document covering what data you collect, where you store it, who can access it, and when you delete it is a solid start. Make sure your team knows the plan and follows it.",
    guidance:
      "Start by mapping out what personal information you collect (names, emails, payment info, etc.) and where it lives (spreadsheets, CRM, email, paper files). Write a short internal privacy policy that covers collection, use, storage, sharing, and disposal. Train employees on the basics at least once a year — even a 30-minute session helps. Review and update the program annually or whenever your business processes change. Keep a record of when training was completed and by whom.",
    category: "Accountability",
    effort_estimate: "few_days",
    sort_order: 2,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 2: Identifying Purposes
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-03",
    framework_slug: "pipeda-lite",
    code: "PIP-03",
    title: "Document the purposes for collecting personal information",
    description:
      "Before or at the time of collection, identify and document the specific purposes for which personal information is being collected. Each purpose must be clearly defined and directly related to a legitimate business need.",
    plain_english:
      "Before you ask anyone for their personal information, write down exactly why you need it. For example: 'We collect email addresses to send order confirmations' or 'We collect phone numbers to schedule service appointments.' If you cannot clearly state why you need a piece of information, you probably should not be collecting it.",
    guidance:
      "Create a simple table listing each type of personal information you collect alongside the specific reason you collect it. Common purposes include: fulfilling orders, providing customer support, processing payroll, sending marketing communications, and meeting legal requirements. Review this table every time you launch a new service, product, or marketing campaign. Store the document where your privacy officer and relevant staff can easily access it. This table also makes it much easier to write your public privacy policy.",
    category: "Identifying Purposes",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "pipeda-lite-PIP-04",
    framework_slug: "pipeda-lite",
    code: "PIP-04",
    title: "Notify individuals of the purposes before or at the time of collection",
    description:
      "Inform individuals of the purposes for which their personal information is being collected before or at the time of collection, using clear and understandable language.",
    plain_english:
      "Tell people why you are collecting their information before they hand it over. This could be a short notice on a signup form, a brief explanation at the point of sale, or a clearly linked privacy statement. Use plain language — avoid legal jargon that nobody reads.",
    guidance:
      "Add a brief purpose statement wherever you collect personal information: website forms, paper intake forms, phone scripts, and email signup pages. For example, beside an email field you might say: 'We will use your email to send your receipt and occasional updates. You can unsubscribe anytime.' For in-person collection, train staff to verbally explain why information is needed. Link to your full privacy policy for those who want more detail. Review all collection points at least annually to ensure the notices are accurate and up to date.",
    category: "Identifying Purposes",
    effort_estimate: "half_day",
    sort_order: 4,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 3: Consent
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-05",
    framework_slug: "pipeda-lite",
    code: "PIP-05",
    title: "Obtain meaningful consent for collection, use, and disclosure",
    description:
      "Obtain the knowledge and consent of individuals for the collection, use, or disclosure of their personal information, except where exempted by law. Consent must be meaningful — individuals must understand what they are consenting to.",
    plain_english:
      "Make sure people genuinely understand and agree to how you will use their information. Do not bury consent in pages of fine print. For sensitive information like health data or financial details, get explicit consent (e.g., a checkbox or signature). For less sensitive routine information, implied consent may be acceptable — but only if the purpose is obvious.",
    guidance:
      "Use clear, specific language when requesting consent. Avoid pre-checked boxes — let individuals actively opt in. For sensitive information (health, financial, biometric), always obtain express consent in writing or through a clear affirmative action. For routine business transactions, implied consent is acceptable when the purpose is obvious (e.g., collecting a shipping address to deliver a product). Document how and when consent was obtained. Make it easy for people to ask questions about what they are consenting to. Remember that consent for minors may require parental involvement.",
    category: "Consent",
    effort_estimate: "half_day",
    sort_order: 5,
  },
  {
    id: "pipeda-lite-PIP-06",
    framework_slug: "pipeda-lite",
    code: "PIP-06",
    title: "Provide a clear mechanism to withdraw consent",
    description:
      "Provide individuals with a straightforward and accessible way to withdraw their consent at any time, subject to legal or contractual restrictions. Inform individuals of the implications of withdrawing consent.",
    plain_english:
      "If someone wants to stop you from using their information, make it easy for them to say so. Put an unsubscribe link in every marketing email. Let customers contact your privacy officer to withdraw consent for other uses. Tell them what will change if they withdraw — for example, you might not be able to provide a particular service anymore.",
    guidance:
      "Include an unsubscribe link in all marketing emails and newsletters. Provide a clear process on your website or in your privacy policy for withdrawing consent for other types of data use. When someone withdraws consent, act on it promptly — within 30 days at most. Explain any consequences (e.g., 'If you withdraw consent for us to store your address, we will not be able to ship future orders without collecting it again'). Keep a record of withdrawal requests and when they were fulfilled. Note that some information may need to be retained for legal or contractual reasons even after consent is withdrawn — be transparent about this.",
    category: "Consent",
    effort_estimate: "half_day",
    sort_order: 6,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 4: Limiting Collection
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-07",
    framework_slug: "pipeda-lite",
    code: "PIP-07",
    title: "Collect only the personal information that is necessary",
    description:
      "Limit the collection of personal information to that which is necessary for the purposes identified. Do not collect information indiscriminately or as a precaution against possible future needs.",
    plain_english:
      "Only ask for information you actually need right now. If you run a plumbing business, you probably need a customer's name, address, and phone number — you do not need their date of birth or social insurance number. Collecting extra data 'just in case' creates unnecessary risk and violates PIPEDA.",
    guidance:
      "Review every form, intake process, and data collection point in your business. For each field, ask: 'Do we actually need this to provide the service or complete the transaction?' Remove any fields that are not necessary. Mark truly optional fields as optional so people know they can skip them. Be especially careful with government-issued IDs, dates of birth, and financial information — only collect these when there is a clear, documented reason. Revisit your forms whenever you change your services or processes.",
    category: "Limiting Collection",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "pipeda-lite-PIP-08",
    framework_slug: "pipeda-lite",
    code: "PIP-08",
    title: "Regularly review data collection practices",
    description:
      "Periodically review data collection practices across the organisation to ensure that only necessary personal information is being collected and that collection methods remain appropriate and compliant.",
    plain_english:
      "At least once a year, take a fresh look at what information you are collecting and ask whether you still need all of it. Businesses change over time — you might have added a form field years ago that nobody uses anymore. Cleaning up unnecessary collection reduces your risk and simplifies compliance.",
    guidance:
      "Schedule an annual review of all data collection points: website forms, paper forms, phone intake scripts, POS systems, employee onboarding paperwork, and third-party integrations. Compare what you collect against your documented purposes (PIP-03). Remove or disable any fields that no longer serve a clear purpose. Check that third-party tools and plugins are not collecting data you did not intend to gather (e.g., analytics tools, chatbots, embedded forms). Document the results of each review and any changes made.",
    category: "Limiting Collection",
    effort_estimate: "half_day",
    sort_order: 8,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 5: Limiting Use, Disclosure, and Retention
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-09",
    framework_slug: "pipeda-lite",
    code: "PIP-09",
    title: "Use and disclose personal information only for the stated purposes",
    description:
      "Personal information must not be used or disclosed for purposes other than those for which it was collected, except with the consent of the individual or as required by law.",
    plain_english:
      "Use people's information only for what you told them you would use it for. If you collected an email address to send invoices, do not add it to your marketing list without asking first. If a third party asks for customer data, make sure sharing it is either something the customer agreed to or something the law requires.",
    guidance:
      "Cross-reference any new use of personal information against the purposes you documented in PIP-03. If a new use does not match an existing purpose, obtain fresh consent before proceeding. Before sharing personal information with a vendor, partner, or government body, verify that the disclosure is covered by the original consent or a legal obligation. Include data-use restrictions in contracts with third-party service providers. Train staff to question requests for customer data that seem outside normal business operations. Keep a log of any disclosures to third parties, noting the reason and legal basis.",
    category: "Limiting Use, Disclosure & Retention",
    effort_estimate: "half_day",
    sort_order: 9,
  },
  {
    id: "pipeda-lite-PIP-10",
    framework_slug: "pipeda-lite",
    code: "PIP-10",
    title: "Establish and follow data retention and disposal schedules",
    description:
      "Define how long personal information will be retained based on the purpose for which it was collected, and implement secure disposal procedures once the retention period expires or the information is no longer needed.",
    plain_english:
      "Do not keep personal information forever. Decide how long you need each type of data and get rid of it when that time is up. For example, you might keep customer invoices for seven years for tax purposes but delete marketing leads after two years of inactivity. When you dispose of data, do it securely — shred paper files and permanently delete digital records.",
    guidance:
      "Create a simple retention schedule listing each type of personal information, how long it should be kept, and the reason for that timeframe. Common Canadian retention periods include: tax records (6-7 years), employee records (varies by province), and customer transaction records (as required by your industry). Use secure deletion methods for digital data — emptying the recycle bin is not enough; use a file-shredding tool or ensure cloud providers permanently delete data upon request. Cross-cut shred paper records containing personal information. Set calendar reminders to trigger periodic disposal reviews. Document when records are destroyed and by whom.",
    category: "Limiting Use, Disclosure & Retention",
    effort_estimate: "few_days",
    sort_order: 10,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 6: Accuracy
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-11",
    framework_slug: "pipeda-lite",
    code: "PIP-11",
    title: "Keep personal information accurate, complete, and up to date",
    description:
      "Ensure that personal information is sufficiently accurate, complete, and up to date to fulfil the purposes for which it is used, minimising the possibility that inappropriate information is used to make decisions about an individual.",
    plain_english:
      "Make sure the personal information you hold is correct and current. Wrong information can lead to real problems — sending invoices to the wrong address, contacting the wrong emergency contact, or making poor business decisions. Give people easy ways to update their details and fix mistakes.",
    guidance:
      "Allow customers and employees to update their own information through a self-service portal, email, or phone. Verify key details (address, phone number, email) at regular touchpoints — for example, when a customer places a new order or when an employee completes an annual review. Do not update personal information based on third-party sources without verifying with the individual first. Flag records that have not been verified in over 12 months for review. Pay special attention to accuracy when information is used to make decisions that affect individuals (e.g., credit assessments, employment decisions).",
    category: "Accuracy",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "pipeda-lite-PIP-12",
    framework_slug: "pipeda-lite",
    code: "PIP-12",
    title: "Establish a procedure for individuals to request corrections",
    description:
      "Implement a clear and accessible process that allows individuals to challenge the accuracy and completeness of their personal information and have it amended as appropriate.",
    plain_english:
      "If someone tells you their information is wrong, you need a way to fix it. This could be as simple as an email to your privacy officer or a form on your website. When someone asks for a correction, look into it promptly and update the record if they are right. If you disagree with the correction, note the dispute on the file.",
    guidance:
      "Publish a clear correction request process in your privacy policy — include who to contact and how. Respond to correction requests within 30 days. If the correction is straightforward (e.g., a misspelled name or outdated address), update the record and confirm the change with the individual. If you have reason to believe the existing information is accurate, attach a note of disagreement to the record and inform the individual of their right to complain to the OPC. When information is corrected, notify any third parties to whom the incorrect information was previously disclosed, where practicable. Keep a log of correction requests and outcomes.",
    category: "Accuracy",
    effort_estimate: "half_day",
    sort_order: 12,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 7: Safeguards
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-13",
    framework_slug: "pipeda-lite",
    code: "PIP-13",
    title: "Implement security safeguards appropriate to the sensitivity of the information",
    description:
      "Protect personal information with physical, organisational, and technological security safeguards appropriate to the sensitivity of the information, the amount of information, its distribution, format, and method of storage.",
    plain_english:
      "Put proper security measures in place to protect the personal information you hold. More sensitive data needs stronger protection. At a minimum, use strong passwords, keep software updated, encrypt sensitive files, and lock up paper records. The goal is to prevent unauthorised access, theft, loss, or accidental disclosure.",
    guidance:
      "Implement a layered approach to safeguards. Physical: lock filing cabinets, restrict office access, use a clean-desk policy. Technological: use strong unique passwords with a password manager, enable multi-factor authentication on all business accounts, encrypt laptops and mobile devices, keep operating systems and software patched, use a firewall and antivirus, and back up data regularly. Organisational: limit who can access personal information to those who need it for their job, include privacy clauses in employment agreements, and conduct background checks where appropriate. Review your safeguards at least annually. Report any data breaches to the OPC and affected individuals as required by the mandatory breach reporting rules.",
    category: "Safeguards",
    effort_estimate: "few_days",
    sort_order: 13,
  },
  {
    id: "pipeda-lite-PIP-14",
    framework_slug: "pipeda-lite",
    code: "PIP-14",
    title: "Restrict employee access to personal information on a need-to-know basis",
    description:
      "Limit access to personal information to only those employees who need it to perform their job duties. Implement role-based access controls and regularly review access permissions.",
    plain_english:
      "Not everyone in your business needs to see all customer or employee data. Your marketing person does not need access to payroll information, and your bookkeeper does not need to read customer support tickets. Set up your systems so people can only see the data they need to do their jobs.",
    guidance:
      "Review each system that holds personal information (CRM, accounting software, HR system, email, file shares) and configure role-based access. Create user roles that match job functions and assign the minimum permissions needed. Remove access immediately when an employee changes roles or leaves the company. Avoid sharing login credentials between team members — each person should have their own account. Audit access permissions at least every six months. For paper records, use locked storage and restrict key access to authorised personnel only. Log and monitor access to sensitive data where your systems support it.",
    category: "Safeguards",
    effort_estimate: "half_day",
    sort_order: 14,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 8: Openness
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-15",
    framework_slug: "pipeda-lite",
    code: "PIP-15",
    title: "Publish a clear and comprehensive privacy policy",
    description:
      "Make available a privacy policy that clearly describes the organisation's personal information handling practices, including what information is collected, why, how it is used, who it may be shared with, how it is protected, and how individuals can exercise their rights.",
    plain_english:
      "Write a privacy policy that real people can actually understand and publish it on your website. It should explain what information you collect, why you collect it, how you use it, who you share it with, how you keep it safe, and how someone can contact you with questions. Skip the legal jargon — plain language builds trust.",
    guidance:
      "Draft your privacy policy in plain language at a Grade 8 reading level or below. Cover these topics at a minimum: what personal information you collect, the purposes for collection, how you obtain consent, who you share information with (and why), how you protect it, how long you keep it, individual rights (access, correction, complaints), and contact details for your privacy officer. Post the policy prominently on your website — typically in the footer and linked from any data collection forms. Review and update the policy at least annually or whenever your practices change. Include the date of the last update. Consider providing a short summary or FAQ version for quick reference.",
    category: "Openness",
    effort_estimate: "few_days",
    sort_order: 15,
  },
  {
    id: "pipeda-lite-PIP-16",
    framework_slug: "pipeda-lite",
    code: "PIP-16",
    title: "Make privacy practices and policies easily accessible",
    description:
      "Ensure that information about the organisation's privacy policies and practices is readily available to individuals in a format that is easy to find, read, and understand.",
    plain_english:
      "Do not hide your privacy information. Put it where people can actually find it — on your website footer, at the front counter, or in your app's settings menu. If someone calls and asks how you handle their data, your team should be able to point them to the right information quickly.",
    guidance:
      "Link your privacy policy in the footer of every page on your website. Include a link or reference on all forms that collect personal information. Train front-line staff to answer basic privacy questions and to direct more detailed inquiries to the privacy officer. If you have a physical storefront, make a printed copy of the privacy policy available on request. For mobile apps, include a link to the privacy policy in the app settings and during onboarding. Ensure your privacy contact details (email, phone, mailing address) are current and monitored. Respond to general privacy inquiries within a reasonable timeframe — aim for within 10 business days.",
    category: "Openness",
    effort_estimate: "quick_win",
    sort_order: 16,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 9: Individual Access
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-17",
    framework_slug: "pipeda-lite",
    code: "PIP-17",
    title: "Provide individuals with access to their personal information upon request",
    description:
      "Upon request, inform individuals of the existence, use, and disclosure of their personal information and give them access to that information. Provide the information in a format that is generally understandable.",
    plain_english:
      "If a customer or employee asks what personal information you have about them, you must be able to tell them and show them. This means you need to know where all their data lives across your systems and be able to pull it together in a readable format. You cannot charge an unreasonable fee for this.",
    guidance:
      "Establish a process for handling access requests. Verify the identity of the requester to prevent unauthorised disclosure — ask for enough identifying information to confirm who they are, but do not demand excessive documentation. Search all relevant systems (CRM, email, paper files, backups) for the individual's personal information. Provide the information in a clear, readable format (e.g., a PDF summary or printed letter). Respond within 30 days as required by PIPEDA. If you need more time due to the complexity of the request, notify the individual and explain why. You may charge a minimal fee to cover administrative costs, but it must be reasonable and communicated in advance. Log all access requests and your responses.",
    category: "Individual Access",
    effort_estimate: "half_day",
    sort_order: 17,
  },
  {
    id: "pipeda-lite-PIP-18",
    framework_slug: "pipeda-lite",
    code: "PIP-18",
    title: "Respond to access requests within the timeframe required by PIPEDA",
    description:
      "Implement procedures to ensure that all access requests are acknowledged, processed, and responded to within 30 days of receipt, as required by PIPEDA. Track requests to ensure no request is lost or delayed.",
    plain_english:
      "When someone asks to see their information, you have 30 days to respond. Set up a simple system to track these requests so nothing falls through the cracks. Even if you need more time, let the person know within 30 days and explain the delay.",
    guidance:
      "Create a simple access request log — a spreadsheet works well for small businesses. Record: the date received, the requester's name, what was requested, the assigned handler, key dates, and the final outcome. Set up calendar reminders at the 15-day and 25-day marks to ensure timely responses. Prepare a template acknowledgement letter to send within a few days of receiving a request. If you must refuse access (e.g., the information relates to a third party or is subject to solicitor-client privilege), document the reason and inform the individual of their right to complain to the OPC. Track your average response time and aim to improve it over time. Brief all staff on how to recognise and route access requests to the privacy officer.",
    category: "Individual Access",
    effort_estimate: "half_day",
    sort_order: 18,
  },

  // ────────────────────────────────────────────────────────────────────
  // Principle 10: Challenging Compliance
  // ────────────────────────────────────────────────────────────────────
  {
    id: "pipeda-lite-PIP-19",
    framework_slug: "pipeda-lite",
    code: "PIP-19",
    title: "Establish a privacy complaint procedure",
    description:
      "Develop and publish a straightforward procedure that enables individuals to raise concerns or lodge complaints about the organisation's handling of their personal information. Ensure the process is accessible and easy to use.",
    plain_english:
      "Give people a clear, easy way to complain if they think you have mishandled their personal information. This could be a dedicated email address, a form on your website, or a mailing address. Make sure the process is described in your privacy policy so people know how to use it.",
    guidance:
      "Include a 'How to make a privacy complaint' section in your privacy policy. Provide at least two contact methods (e.g., email and mailing address). Acknowledge complaints within 5 business days with an estimated timeline for investigation. Designate the privacy officer as the person responsible for handling complaints. Create a complaint log to track the date received, nature of the complaint, investigation steps, outcome, and date resolved. Ensure the process is available at no cost to the complainant. Inform individuals that if they are unsatisfied with your response, they have the right to file a complaint with the Office of the Privacy Commissioner of Canada.",
    category: "Challenging Compliance",
    effort_estimate: "half_day",
    sort_order: 19,
  },
  {
    id: "pipeda-lite-PIP-20",
    framework_slug: "pipeda-lite",
    code: "PIP-20",
    title: "Investigate and resolve all privacy complaints",
    description:
      "Investigate all privacy complaints thoroughly and take appropriate corrective action where a complaint is found to be justified. Document the investigation process, findings, and any remedial steps taken.",
    plain_english:
      "Take every privacy complaint seriously and look into it properly. Even if you think the complaint is minor, document what happened, what you found, and what you did about it. If you made a mistake, fix it and take steps to prevent it from happening again. This shows good faith and helps you avoid bigger problems down the road.",
    guidance:
      "For each complaint, follow a consistent process: (1) Acknowledge receipt and assign an investigator (typically the privacy officer). (2) Gather the facts — review the relevant records, talk to the staff involved, and examine any relevant systems or processes. (3) Determine whether the complaint is justified based on PIPEDA requirements. (4) If justified, take corrective action — this could include updating records, changing a process, retraining staff, or improving safeguards. (5) Communicate the outcome to the complainant in writing, including what you found and what action you have taken. (6) If the complaint is not justified, explain your reasoning clearly. Aim to resolve complaints within 30 days. Track trends in complaints to identify systemic issues. Use complaint data to continuously improve your privacy management program.",
    category: "Challenging Compliance",
    effort_estimate: "half_day",
    sort_order: 20,
  },
];
