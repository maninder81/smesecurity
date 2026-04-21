import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const SG_PDPA_FRAMEWORK: FrameworkDefinition = {
  slug: "sg-pdpa",
  name: "Singapore PDPA",
  description:
    "A simplified framework based on Singapore's Personal Data Protection Act 2012 (as amended in 2020). Covers the key obligations for organisations collecting, using, or disclosing personal data of individuals in Singapore, including the nine data protection obligations, mandatory data breach notification, and the enhanced accountability framework.",
  version: "2020",
  region: "sg" as const,
  regions_applicable: ["sg"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 130,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const SG_PDPA_CONTROLS: ControlDefinition[] = [
  // ─────────────────────────────────────────────────────────────────────
  // Accountability Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-01",
    framework_slug: "sg-pdpa",
    code: "PDPA-01",
    title: "Appoint a Data Protection Officer (DPO) and make contact details available",
    description:
      "Designate one or more individuals as Data Protection Officers (DPOs) responsible for ensuring the organisation complies with the PDPA. The DPO's contact information must be made available to the public (typically on the organisation's website or communications).",
    plain_english:
      "You must appoint at least one Data Protection Officer for your business. The DPO is responsible for making sure your business follows Singapore's data protection laws. Their contact details must be publicly available so that customers can reach them with data protection questions or requests.",
    guidance:
      "The DPO does not need to be a full-time role in a small business — it can be the owner, an office manager, or a part-time compliance staff member. The DPO's responsibilities include: overseeing data protection policies and practices; training staff; handling access and correction requests; managing data breach incidents; liaising with the Personal Data Protection Commission (PDPC) when required. Publish the DPO's name/title (or a generic 'Data Protection Officer') and contact email on your website (typically in the Privacy Policy or Contact Us page). Register the DPO on the PDPC's DPO Connect portal, which is available for Singapore-based organisations. Ensure the DPO receives adequate training — the PDPC offers free guides, webinars, and e-learning resources at pdpc.gov.sg.",
    category: "Accountability",
    effort_estimate: "quick_win",
    sort_order: 1,
  },
  {
    id: "sg-pdpa-PDPA-02",
    framework_slug: "sg-pdpa",
    code: "PDPA-02",
    title: "Develop and implement a Data Protection Policy and Management Programme",
    description:
      "Develop and implement a data protection policy that governs the collection, use, disclosure, and care of personal data within the organisation. The policy should be supported by a data protection management programme including internal procedures, staff training, and a complaints-handling process.",
    plain_english:
      "Write a data protection policy for your business and put it into practice. The policy should cover what personal data you collect, why, how you handle it, how you protect it, and how staff should behave. Make sure staff know the policy and follow it.",
    guidance:
      "A data protection policy for a small business does not need to be lengthy. Cover these key areas: what personal data is collected and why; how consent is obtained; how long data is kept; who can access it; how it is protected; how individuals can make access or correction requests; and how complaints are handled. Support the policy with: staff training at onboarding and annually; a data inventory mapping personal data to purposes, storage locations, and disposal timelines; vendor management procedures (checking that processors comply with PDPA); and a breach response plan. The PDPC provides a free Data Protection Toolkit for small businesses at pdpc.gov.sg — it includes policy templates, risk assessment tools, and training materials. Review and update the policy annually.",
    category: "Accountability",
    effort_estimate: "few_days",
    sort_order: 2,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Consent Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-03",
    framework_slug: "sg-pdpa",
    code: "PDPA-03",
    title: "Obtain valid consent before collecting, using, or disclosing personal data",
    description:
      "Obtain valid consent from individuals before collecting, using, or disclosing their personal data, unless an exception applies under the PDPA. Valid consent must be voluntarily given, specific, and informed. Deemed consent (where the individual voluntarily provides data for an obvious purpose) may apply in certain circumstances.",
    plain_english:
      "Get people's agreement before you collect, use, or share their personal information. The agreement must be genuine — do not use pre-ticked boxes or obscure consent in fine print. Explain clearly what information you want and why. In some situations, consent can be 'implied' when the purpose is obvious (e.g., collecting an email to send a booking confirmation), but always err on the side of making consent explicit.",
    guidance:
      "The PDPA 2020 amendments introduced 'deemed consent by conduct' (where a person voluntarily provides data for an obvious purpose) and 'deemed consent by contractual necessity' (where consent can be reasonably inferred from a contract). For clarity and risk management, explicit opt-in consent remains best practice. Implement consent mechanisms: unchecked opt-in boxes for marketing, clear descriptions of purpose at each collection point, and separate consent for different purposes. The PDPA also allows a number of exceptions to the consent requirement — including for evaluative purposes, life-threatening emergencies, publicly available information, research, news activity, and business transactions. Document which exception or consent basis applies to each processing activity. Keep records of consent including when it was given and the version of the Notice provided.",
    category: "Consent",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "sg-pdpa-PDPA-04",
    framework_slug: "sg-pdpa",
    code: "PDPA-04",
    title: "Allow individuals to withdraw consent and cease processing upon withdrawal",
    description:
      "Provide individuals with the ability to withdraw consent at any time on reasonable notice. Upon receiving withdrawal, cease to collect, use, or disclose the personal data unless an exception under the PDPA applies. Inform individuals of the consequences of withdrawal before they withdraw.",
    plain_english:
      "Make it easy for people to change their mind about how you use their data. When they withdraw consent, stop using their data for that purpose promptly. Before they withdraw, tell them what this means — for example, that you may no longer be able to provide a particular service.",
    guidance:
      "Provide at least one accessible channel for consent withdrawal (email, web form, or account settings). Inform individuals of withdrawal consequences at the time of withdrawal — for example: 'If you unsubscribe from marketing emails, we will remove you from our mailing list but will still contact you about your active orders.' Act on withdrawal requests within a reasonable time — PDPC guidance suggests within 30 business days for most cases. For withdrawal from marketing, action within 10 business days. After withdrawal, delete or anonymise data unless an exception applies (e.g., legal obligation, business improvement exception). Notify any Data Intermediaries (processors) to stop processing the data. Keep a withdrawal log. Note that withdrawal does not affect the lawfulness of processing prior to withdrawal.",
    category: "Consent",
    effort_estimate: "half_day",
    sort_order: 4,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Purpose Limitation Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-05",
    framework_slug: "sg-pdpa",
    code: "PDPA-05",
    title: "Collect, use, and disclose personal data only for purposes a reasonable person would consider appropriate",
    description:
      "Collect, use, and disclose personal data only for purposes that are (a) the purpose for which consent was given, (b) a purpose directly related to the consented purpose, or (c) a purpose that a reasonable person would consider appropriate in the circumstances.",
    plain_english:
      "Use personal data only for the reasons you collected it — and for reasons a reasonable person would think are appropriate given the context. Do not repurpose data without fresh consent. Think: 'Would my customer be surprised or upset if they knew I was using their data this way?'",
    guidance:
      "Document the purpose for each data collection activity. Before any new use of existing personal data, assess: (1) Does this fall within the original consent? (2) Is it directly related to the original purpose? (3) Would a reasonable person in the customer's position consider this appropriate? If the answer to all three is 'no', obtain fresh consent before proceeding. Common examples of appropriate secondary use: a retailer using a customer's address to deliver a replacement product under warranty; a professional services firm using a client's contact details to send a client satisfaction survey. Examples that would likely NOT be appropriate without fresh consent: sharing customer data with unrelated third parties for their marketing, using health data collected for one purpose for insurance assessments. Brief marketing and product teams on the purpose-limitation rule.",
    category: "Purpose Limitation",
    effort_estimate: "half_day",
    sort_order: 5,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Notification Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-06",
    framework_slug: "sg-pdpa",
    code: "PDPA-06",
    title: "Notify individuals of the purposes before or at the time of collection",
    description:
      "Before collecting personal data, or as soon as practicable after collection, notify the individual of the purposes for which the data is being collected, used, and disclosed. The notification must be in a form that is likely to come to the individual's attention.",
    plain_english:
      "Tell people why you are collecting their personal data before (or as soon as you) collect it. Use clear, plain language — not legal jargon buried in small print. A short notice on a web form, at the point of sale, or verbally over the phone is usually sufficient.",
    guidance:
      "Prepare a concise notification for each key collection point. At minimum, the notification should state: (1) the purposes for which the data is being collected; (2) that the individual's consent is required (if applicable); and (3) the contact for questions (typically the DPO's email). For websites: display a notification on signup, checkout, and contact forms. For phone collections: include a verbal notification script for staff. For retail: a sign at the point of sale or a statement on the receipt. The notification does not need to be exhaustive — link to your full Privacy Policy for detail. Review all collection points at least annually. Where the PDPA exception to notification applies (e.g., data collected from publicly available sources, law enforcement), document the exception applied.",
    category: "Notification",
    effort_estimate: "half_day",
    sort_order: 6,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Access and Correction Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-07",
    framework_slug: "sg-pdpa",
    code: "PDPA-07",
    title: "Respond to access requests for personal data within 30 calendar days",
    description:
      "Upon receiving a written access request, provide the individual with their personal data and information about how it has been used or disclosed in the past year. Respond within 30 calendar days, or within such extended period as communicated to the individual.",
    plain_english:
      "If someone asks to see the personal data you hold about them, you have 30 days to respond and provide the information. You can charge a reasonable fee for the work involved, but you must tell them the fee before they submit the request.",
    guidance:
      "Publish an access request process in your Privacy Policy — typically by contacting the DPO via email. Verify the identity of the requester (ask for NRIC, passport, or other reasonable identifier). Search all relevant systems: CRM, HR, email, accounting, paper files. Provide a clear summary of: the personal data held; the purposes for which it is used; any disclosures to third parties in the past 12 months. You may charge a reasonable fee — the PDPC guidelines suggest no more than S$10–S$20 for simple requests; inform the individual of the fee and obtain confirmation before proceeding. Respond within 30 calendar days. If more time is needed, notify the individual within 30 days and provide an extended timeline. Exceptions to access (e.g., data that would reveal evaluative information, legal privilege, or third-party personal data) must be documented. Log all access requests and outcomes.",
    category: "Access & Correction",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "sg-pdpa-PDPA-08",
    framework_slug: "sg-pdpa",
    code: "PDPA-08",
    title: "Correct inaccurate or incomplete personal data upon request",
    description:
      "Upon a correction request, correct personal data that the organisation believes is inaccurate or incomplete, and send the corrected data to organisations to which it was disclosed within the past year (unless it is not reasonable or practicable to do so).",
    plain_english:
      "When someone tells you their information is wrong or outdated, fix it promptly. If you shared the incorrect data with another organisation in the past year, let them know about the correction too.",
    guidance:
      "Publish a correction request process in your Privacy Policy. Respond within 30 calendar days. If the correction is clear (wrong phone number, changed address), update the record and confirm in writing. If you disagree with the correction request (e.g., because you believe the existing data is accurate), document your reasoning and inform the individual of your decision and their right to complain to the PDPC. When you correct data, notify any third parties to whom the incorrect data was disclosed in the past year, where practicable. Keep a correction log: date received, nature of the request, outcome, and any third-party notifications made. Train customer service staff to recognise and route correction requests to the DPO.",
    category: "Access & Correction",
    effort_estimate: "half_day",
    sort_order: 8,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Accuracy Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-09",
    framework_slug: "sg-pdpa",
    code: "PDPA-09",
    title: "Make reasonable efforts to ensure personal data is accurate and complete",
    description:
      "Take reasonable efforts to ensure that personal data collected is accurate and complete — especially if it will be used to make decisions that affect the individual, or if it will be disclosed to another organisation.",
    plain_english:
      "Make sure the personal information you hold is correct and current, particularly before you use it to make decisions about someone or share it with another company. Wrong information can harm individuals.",
    guidance:
      "Identify which data sets are used for decisions that affect individuals (eligibility assessments, billing, service delivery, employment). For these data sets, implement data quality checks: validation rules at the point of data entry (e.g., email format validation); periodic verification with the individual (e.g., at each annual renewal or service interaction); and cleansing of stale or unverified records. Provide individuals with a self-service way to update their information. When data is sourced from third parties (e.g., credit bureaus, data brokers), include accuracy warranties in supplier agreements. Before disclosing personal data to another organisation, conduct a quick accuracy check to avoid passing on incorrect information. Document your data quality review processes.",
    category: "Accuracy",
    effort_estimate: "half_day",
    sort_order: 9,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Protection Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-10",
    framework_slug: "sg-pdpa",
    code: "PDPA-10",
    title: "Implement reasonable security arrangements to protect personal data",
    description:
      "Make reasonable security arrangements to protect personal data in the organisation's possession or under its control, to prevent: unauthorised access, collection, use, disclosure, copying, modification, disposal, or similar risks.",
    plain_english:
      "Put proper security measures in place to protect personal data from hackers, accidental leaks, and insider misuse. Use strong passwords, encryption, access controls, and regular security updates. Smaller businesses need simpler controls, but 'reasonable' security is still required.",
    guidance:
      "Adopt a layered security posture. Technical: use strong unique passwords with a password manager; enable multi-factor authentication (MFA) on all business systems; encrypt personal data on laptops and mobile devices; keep all software and operating systems patched; use firewalls and endpoint protection; back up data regularly and test restores. Organisational: limit access to personal data to staff who need it (least privilege); conduct annual security awareness training; include data protection obligations in employment and vendor contracts; perform an annual security risk review. Physical: lock filing cabinets; restrict access to server rooms; enforce a clean-desk policy. For cloud and SaaS providers, review their security certifications and include security obligations in Data Processing Agreements. Align with PDPC's Data Protection Essentials (DPE) programme if you are a small business — it provides a structured baseline approach. Document all security controls.",
    category: "Protection",
    effort_estimate: "few_days",
    sort_order: 10,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Retention Limitation Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-11",
    framework_slug: "sg-pdpa",
    code: "PDPA-11",
    title: "Establish and enforce data retention schedules and secure disposal procedures",
    description:
      "Cease retaining personal data (or remove identifying information) as soon as it is reasonable to assume that the purpose for which it was collected is no longer served by its retention, and that retention is no longer necessary for legal or business purposes.",
    plain_english:
      "Do not keep personal data indefinitely. Decide how long you need each type of data, set those limits, and securely delete data when time is up. Shred paper files and permanently delete digital records rather than just deleting them — and make sure your cloud providers do the same.",
    guidance:
      "Create a retention schedule listing: the category of personal data, the retention period, the reason for retention (purpose, legal requirement, or business need), and the disposal method. Common Singapore retention obligations include: employment records (1 year after termination under Employment Act, though 7 years is safer for dispute purposes), financial records (5 years under the Income Tax Act), and corporate records (5 years under the Companies Act). Automate retention enforcement where systems support it. Use certified data deletion methods for digital files. For cloud providers, verify they support deletion within your retention schedule and provide deletion certificates. Cross-cut shred paper records. Schedule a quarterly deletion review. Document all disposal activities and retain the record of disposal (not the data itself) as an audit trail.",
    category: "Retention Limitation",
    effort_estimate: "few_days",
    sort_order: 11,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Transfer Limitation Obligation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-12",
    framework_slug: "sg-pdpa",
    code: "PDPA-12",
    title: "Ensure comparable protection before transferring personal data outside Singapore",
    description:
      "Before transferring personal data to a country or territory outside Singapore, ensure that the recipient organisation provides a standard of protection at least comparable to the PDPA, through binding legal instruments (e.g., contractual clauses) or by relying on a country approved as providing adequate protection.",
    plain_english:
      "If you send personal data to another country (e.g., using cloud services hosted in the US or EU, or sharing data with an overseas parent company), make sure the recipient country or organisation provides data protection at least as good as Singapore's PDPA. Use contractual agreements to lock this in.",
    guidance:
      "Create an inventory of all overseas transfers of personal data — cloud providers, overseas offices, international processors, third-party vendors hosted abroad. For each: check whether the PDPC has gazetted the destination country as providing adequate protection (check pdpc.gov.sg for the current list); if not gazetted, use binding contracts (including the PDPC's standard contractual clauses available on their website) to impose PDPA-equivalent obligations on the overseas recipient. Include transfer clauses in all vendor contracts involving personal data processed outside Singapore. When selecting new vendors, ask for their data residency locations at onboarding. Review your overseas transfer inventory annually. If you use platforms like AWS, Google Cloud, or Azure, check their Data Processing Addenda — most include Singapore-compliant transfer mechanisms.",
    category: "Transfer Limitation",
    effort_estimate: "few_days",
    sort_order: 12,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Data Breach Notification Obligation (2020 Amendment)
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-13",
    framework_slug: "sg-pdpa",
    code: "PDPA-13",
    title: "Implement a Breach Response Plan aligned with the mandatory notification obligation",
    description:
      "Develop and maintain a documented Data Breach Response Plan. Under the 2020 PDPA amendments, organisations must notify the PDPC of a data breach within 3 calendar days of assessment where it results in significant harm to affected individuals or involves at least 500 individuals. Notify affected individuals if the breach is likely to cause significant harm.",
    plain_english:
      "Have a plan ready for when a data breach happens. If a breach could seriously harm affected individuals, you must notify the PDPC within 3 calendar days of determining it is a notifiable breach, and tell affected individuals as soon as practicable. 'Significant harm' includes financial loss, physical harm, or embarrassment.",
    guidance:
      "Develop a Breach Response Plan covering: (1) Detection — who is responsible for identifying and escalating a potential breach; (2) Containment — immediate steps to stop the breach (revoke access, isolate affected systems, preserve evidence); (3) Assessment — within 30 calendar days of discovery, assess whether the breach is notifiable (significant harm to individuals, or 500+ individuals affected); (4) Notification — if notifiable, report to the PDPC within 3 calendar days of the assessment decision via the PDPC's online portal; notify affected individuals as soon as practicable; (5) Review — root cause analysis and implementation of corrective measures. Keep a breach register for all incidents, including near-misses. Define 'significant harm' for your business context — the PDPC's guidelines list examples including fraud, identity theft, financial loss, health impacts, and embarrassment. Test the Breach Response Plan at least annually via a tabletop exercise.",
    category: "Data Breach",
    effort_estimate: "few_days",
    sort_order: 13,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Data Portability Obligation (2020 Amendment)
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-14",
    framework_slug: "sg-pdpa",
    code: "PDPA-14",
    title: "Prepare for the data portability obligation and porting requests",
    description:
      "Under the 2020 PDPA amendments, the PDPC may prescribe a data portability obligation requiring organisations to transmit user personal data to another organisation in a common machine-readable format. Monitor PDPC guidance and prepare systems to support portability where required.",
    plain_english:
      "The PDPA now allows the government to require certain businesses to transfer a customer's personal data directly to another provider (like transferring your data from one bank to another). Monitor the PDPC's guidance on which sectors and data types will be subject to this requirement and prepare your systems to support it.",
    guidance:
      "Currently (as of 2024), the PDPC is developing the portability regulations and has indicated it will begin with the banking and insurance sector. If your business is in financial services, telecommunications, or utilities, monitor PDPC announcements closely. Practically, prepare by: (1) maintaining a clear data inventory so you know what data exists and where; (2) ensuring data is stored in structured formats where possible (not just scanned PDFs); (3) developing or planning technical APIs or export functions that can produce customer data in machine-readable formats (e.g., JSON, CSV). Even if portability is not yet mandated for your sector, this preparation improves your operational resilience and readiness for future regulation. Check pdpc.gov.sg for updates on portability notices and sector-specific guidance.",
    category: "Data Portability",
    effort_estimate: "few_days",
    sort_order: 14,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Do Not Call Registry
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-15",
    framework_slug: "sg-pdpa",
    code: "PDPA-15",
    title: "Check the Do Not Call (DNC) Registry before sending unsolicited marketing messages",
    description:
      "Before sending unsolicited voice calls, text messages, or fax messages for telemarketing purposes to Singapore telephone numbers, check whether the number is registered on the Do Not Call (DNC) Registry. Do not send marketing messages to registered numbers unless you have the recipient's clear and specific consent.",
    plain_english:
      "Before you call or text a Singapore phone number to sell or promote your products, check the DNC Registry. If the number is on the list, you cannot contact them — unless they have specifically agreed to receive your marketing. Fines for DNC violations can be significant.",
    guidance:
      "The DNC Registry is operated by the PDPC at dnc.pdpc.gov.sg. Register your business and purchase a checking package (fees are per number checked or per batch check). Always check numbers within 30 days before sending any marketing message, call, or fax. Keep records of your DNC checks including the date and result. Build DNC checking into your marketing workflows — automate where possible using the DNC API. Exceptions to DNC checking include: messages sent pursuant to an existing relationship where the individual has not opted out; messages sent to business numbers (not mobile or residential); and messages triggered by the individual's prior request. Train your marketing and telesales teams on DNC compliance. Fines for violations can reach S$10,000 per contravening message.",
    category: "Do Not Call",
    effort_estimate: "half_day",
    sort_order: 15,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Enhanced Accountability — DPIA
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-16",
    framework_slug: "sg-pdpa",
    code: "PDPA-16",
    title: "Conduct Data Protection Impact Assessments for high-risk processing activities",
    description:
      "For new or significantly changed processing activities that involve a high risk to individuals (e.g., processing large volumes of sensitive data, deploying new technologies like AI/analytics, sharing data with new categories of third parties), conduct a Data Protection Impact Assessment (DPIA) to identify and mitigate risks before the activity commences.",
    plain_english:
      "Before you start a new business activity that involves collecting or using a lot of personal data — or that uses it in new ways — do a quick risk assessment to identify privacy risks and decide how to address them. This is especially important for new apps, AI tools, or major system changes.",
    guidance:
      "A DPIA does not need to be a lengthy document for most SMEs. A practical approach: (1) Describe the new processing activity and the personal data involved; (2) Identify the necessity and proportionality of the data use; (3) Identify privacy risks (e.g., data breach, excessive collection, unlawful use, harm to individuals); (4) Assess the likelihood and severity of each risk; (5) Define measures to mitigate or eliminate each risk; (6) Document the outcome and get sign-off from the DPO or senior management before proceeding. PDPC provides a free DPIA guide and template at pdpc.gov.sg. Common triggers for a DPIA: deploying a new CRM or HR system, launching an app, using data analytics or AI, sharing data with a new third party, rolling out CCTV, or processing sensitive data (health, financial, biometric). Review DPIAs whenever the scope of the activity changes materially.",
    category: "Enhanced Accountability",
    effort_estimate: "few_days",
    sort_order: 16,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Vendor Management
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-17",
    framework_slug: "sg-pdpa",
    code: "PDPA-17",
    title: "Ensure Data Intermediaries (processors) are contractually bound to PDPA obligations",
    description:
      "When engaging a Data Intermediary (a vendor or service provider who processes personal data on your behalf), ensure the arrangement is governed by a written agreement that obliges the Data Intermediary to protect personal data to a standard at least equivalent to the PDPA.",
    plain_english:
      "If you hire another company to handle personal data on your behalf (e.g., an IT company, a cloud provider, a payroll bureau, a mailing house), make sure your contract with them includes data protection obligations. They must protect the data to the same standard that the PDPA requires of you.",
    guidance:
      "Review all vendor and service provider contracts that involve personal data. Include data protection clauses covering: the purpose and scope of processing; security requirements; restrictions on sub-processing; data retention and deletion obligations; notification of data breaches; cooperation with access and correction requests; return or deletion of data at contract end; and audit rights. The PDPC's model Data Processing Agreement (DPA) clauses are available at pdpc.gov.sg — use these as a starting point. For cloud providers, review their Data Processing Addenda — most major providers (AWS, Microsoft, Google) have Singapore-compliant DPAs available. Before onboarding a new vendor, include data protection due diligence in your procurement checklist. Review vendor DPAs at least annually or when contracts are renewed.",
    category: "Vendor Management",
    effort_estimate: "few_days",
    sort_order: 17,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Staff Training
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "sg-pdpa-PDPA-18",
    framework_slug: "sg-pdpa",
    code: "PDPA-18",
    title: "Train all staff on PDPA obligations and the organisation's data protection practices",
    description:
      "Ensure that all employees who handle personal data receive appropriate training on the PDPA, the organisation's data protection policy, and their individual responsibilities. Training should be provided at onboarding and refreshed at least annually.",
    plain_english:
      "Everyone in your business who handles customer or employee data needs to know about Singapore's data protection laws and your company's privacy procedures. Run training when new staff join and at least once a year for everyone. Make it practical — cover what data you collect, how to handle requests, and what to do if there is a breach.",
    guidance:
      "Develop a training programme covering: the key PDPA obligations (consent, purpose limitation, notification, access and correction, protection, retention limitation, transfer limitation, breach notification, DNC); the organisation's data protection policy; how to handle access, correction, and consent withdrawal requests; how to recognise and report a potential data breach; how to check the DNC Registry; and who the DPO is and how to contact them. Use PDPC's free e-learning resources and guides at pdpc.gov.sg — including the 'Privacy Ninja' training resources and the Data Protection Essentials programme. Keep attendance records. Include data protection training in onboarding checklists. Test staff knowledge periodically (a short quiz works well). Update training content when the PDPA or related regulations change.",
    category: "Staff Training",
    effort_estimate: "few_days",
    sort_order: 18,
  },
];
