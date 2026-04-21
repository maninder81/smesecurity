import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const AU_PRIVACY_ACT_FRAMEWORK: FrameworkDefinition = {
  slug: "au-privacy-act",
  name: "Australian Privacy Act",
  description:
    "A simplified framework based on the Australian Privacy Act 1988 and the 13 Australian Privacy Principles (APPs). Covers key obligations for organisations handling personal information of Australians, including collection, use, disclosure, data quality, and individual rights.",
  version: "2024",
  region: "au" as const,
  regions_applicable: ["au", "nz"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 110,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const AU_PRIVACY_ACT_CONTROLS: ControlDefinition[] = [
  // ─────────────────────────────────────────────────────────────────────
  // APP 1: Open and Transparent Management
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-01",
    framework_slug: "au-privacy-act",
    code: "APP-01",
    title: "Publish a Privacy Policy that meets APP 1 requirements",
    description:
      "Maintain a clearly expressed and up-to-date Privacy Policy that covers the kinds of personal information collected, how it is collected, the purposes of collection, how individuals can access or correct their information, how complaints are handled, and whether information is disclosed overseas.",
    plain_english:
      "Write a privacy policy that clearly explains what personal information you collect, why you collect it, how you use it, who you share it with, and how someone can access or fix their details. Put it on your website where people can easily find it. Update it whenever your practices change.",
    guidance:
      "Your Privacy Policy must be free, easily accessible, and written in plain language. At minimum cover: the types of personal information you collect and hold; how and why you collect it; how individuals can access, correct, or complain about their information; any overseas disclosures; and whether the Privacy Act applies to your organisation. For small businesses (turnover under $3M), the Privacy Act may not apply unless you are a health service provider, trade in personal information, or have opted in — check with the Office of the Australian Information Commissioner (OAIC). Update your policy when you introduce new services, systems, or data-sharing arrangements. Link to the policy from all web forms and data collection points.",
    category: "Open & Transparent Management",
    effort_estimate: "few_days",
    sort_order: 1,
  },
  {
    id: "au-privacy-act-APP-02",
    framework_slug: "au-privacy-act",
    code: "APP-02",
    title: "Designate a Privacy Officer to manage compliance",
    description:
      "Appoint a responsible individual within the organisation to manage privacy compliance, handle enquiries and complaints, and ensure the organisation's personal information practices remain lawful and up to date.",
    plain_english:
      "Choose someone in your business to be the privacy contact person. They do not need to be a lawyer — they just need to understand how your business handles personal information and be the first point of call when someone has a question or complaint.",
    guidance:
      "In a small business, this is often the owner or office manager. Document the role formally (even in a brief job description or role note). Make sure the Privacy Officer knows the basics of the Australian Privacy Principles, is aware of your data flows, and can respond to access requests and complaints. List their contact details in your Privacy Policy. Brief all staff on who the Privacy Officer is and how to route privacy questions. Review the role and responsibilities at least annually.",
    category: "Open & Transparent Management",
    effort_estimate: "quick_win",
    sort_order: 2,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 2 & 3: Anonymity and Collection of Solicited Information
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-03",
    framework_slug: "au-privacy-act",
    code: "APP-03",
    title: "Offer anonymity or pseudonymity where practicable",
    description:
      "Where lawful and practicable, give individuals the option to interact with the organisation anonymously or using a pseudonym, rather than requiring them to identify themselves.",
    plain_english:
      "If someone can browse your website, ask a question, or access a service without giving you their real name, let them. Do not collect more identity information than you genuinely need. For example, you might let customers enquire about prices without registering an account.",
    guidance:
      "Review every interaction point with customers and ask whether identification is truly necessary. Common areas where anonymity may be practicable include: website browsing, general enquiries, feedback forms, and browsing FAQs. Where a service genuinely requires identification (e.g., placing an order, making a warranty claim), identification is appropriate. Document which services require identification and why, so you can demonstrate this is necessary rather than just convenient.",
    category: "Collection Practices",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "au-privacy-act-APP-04",
    framework_slug: "au-privacy-act",
    code: "APP-04",
    title: "Collect only personal information that is necessary for a stated purpose",
    description:
      "Only collect personal information that is reasonably necessary for, or directly related to, one or more of the organisation's functions or activities. The means of collection must be lawful and fair, and sensitive information requires consent.",
    plain_english:
      "Only ask for information you actually need to deliver your product or service. If you run a cleaning business, you need a customer's address and phone number — not their date of birth or driver's licence. If you do collect sensitive information (health, ethnicity, criminal history, etc.), you must get the person's consent.",
    guidance:
      "Audit every form and data collection point: web forms, paper intakes, phone scripts, and app registrations. For each field, document why it is necessary. Remove fields that cannot be justified. Sensitive information under the Privacy Act includes: health information, racial or ethnic origin, political opinions, religious beliefs, sexual orientation, criminal records, and biometric data. Sensitive information requires explicit consent. For health service providers, additional obligations apply under APP 3(a). Train staff to explain to customers why information is requested and what will happen with it.",
    category: "Collection Practices",
    effort_estimate: "half_day",
    sort_order: 4,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 4: Unsolicited Information
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-05",
    framework_slug: "au-privacy-act",
    code: "APP-05",
    title: "Establish a process for handling unsolicited personal information",
    description:
      "When personal information is received that was not solicited (e.g., mistakenly sent by a third party, included in a job application beyond what was requested, or received in an unsolicited email), determine whether it could have been collected under APP 3. If not, destroy or de-identify it as soon as practicable.",
    plain_english:
      "Sometimes you will receive personal information you did not ask for — like a CV with more details than you need or a document accidentally sent to you. You need a process to decide quickly whether you are allowed to keep that information. If you could not have collected it legitimately, you must destroy or anonymise it promptly.",
    guidance:
      "Create a simple internal procedure: when unsolicited personal information is received, the privacy officer (or the employee who received it) must: (1) assess within 5 business days whether the organisation could have collected it under APP 3 for a current business function; (2) if yes, retain it and treat it under the normal APP framework; (3) if no, destroy or de-identify it securely and document the action taken. Common scenarios: a job applicant attaches medical records you did not request; a customer accidentally sends someone else's personal details; a third party sends a spreadsheet of contacts. Include this process in your staff privacy training.",
    category: "Collection Practices",
    effort_estimate: "quick_win",
    sort_order: 5,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 5: Notification of Collection
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-06",
    framework_slug: "au-privacy-act",
    code: "APP-06",
    title: "Notify individuals at the time of collection (Collection Notice)",
    description:
      "At or before the time personal information is collected (or as soon as practicable afterwards), notify the individual of: who is collecting it, the purposes of collection, the consequences of not providing it, any third parties to whom it may be disclosed, overseas disclosure, and how they can access or correct their information.",
    plain_english:
      "Whenever you collect personal information, tell people who you are, why you need their information, what happens if they do not provide it, and who you might share it with. This notice should be in plain language and easy to find — typically on the form or at the point of collection.",
    guidance:
      "Prepare a Collection Notice for each key collection point (website signup, paper intake form, phone call, checkout). The notice must include: the name of your organisation; the fact that personal information is being collected; the purposes of collection; the consequences of not providing the information; any usual disclosures to third parties (including overseas); and how to access the Privacy Policy, lodge a complaint, or request access/correction. Keep notices concise — link to your full Privacy Policy for detail. For phone collections, verbally read a brief notice or refer to the Privacy Policy. Audit all collection points at least annually to ensure notices are current.",
    category: "Notification",
    effort_estimate: "half_day",
    sort_order: 6,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 6: Use or Disclosure
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-07",
    framework_slug: "au-privacy-act",
    code: "APP-07",
    title: "Use and disclose personal information only for the primary purpose or with consent",
    description:
      "Personal information must only be used or disclosed for the primary purpose for which it was collected, or for a secondary purpose if the individual would reasonably expect the use/disclosure and it is directly related to the primary purpose, or if the individual consents, or if a specific exception applies (e.g., legal obligation, law enforcement, serious threat to health).",
    plain_english:
      "Only use people's information for what you told them you would use it for. If a customer gave you their email to receive an invoice, do not add them to a marketing list without asking. If you want to share their information with a third party, make sure the customer either agreed to this or that a clear legal exception applies.",
    guidance:
      "Before any new use or disclosure of personal information, cross-reference against the original purpose documented in your Collection Notice. Secondary use without consent is only permitted in limited circumstances: it is directly related to the primary purpose (e.g., a healthcare provider sharing patient info with a specialist); there is a serious and imminent threat to life; it is required or authorised by law; or it is necessary for law enforcement. Document each new use or disclosure and the legal basis for it. Include data-use restrictions in vendor contracts. Brief staff on the rule that customer data cannot be used for new purposes without approval from the Privacy Officer. Keep a log of any third-party disclosures.",
    category: "Use & Disclosure",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "au-privacy-act-APP-08",
    framework_slug: "au-privacy-act",
    code: "APP-08",
    title: "Do not use personal information for direct marketing without consent or opt-out mechanism",
    description:
      "Personal information must not be used for direct marketing unless consent has been obtained (or the individual is an existing customer and reasonably expects it and the information was collected directly). Every direct marketing communication must include a simple opt-out mechanism that is actioned within a reasonable time.",
    plain_english:
      "Do not send marketing messages to people who have not agreed to receive them. For your existing customers, you may be able to email them about similar products, but only if they would reasonably expect it and every message includes an easy unsubscribe option. Always action opt-outs promptly — within 5 business days is good practice.",
    guidance:
      "Review your email marketing practices. For direct B2C marketing: use opt-in by default (tick-box on signup forms, not pre-checked). For existing customers contacted about similar goods/services: include an unsubscribe link and ensure opt-outs are processed within 5 business days. Do not sell customer contact lists. If you use a third-party email marketing platform, check that it enforces opt-out rules. For business contacts (B2B), the Spam Act 2003 also applies — ensure you have inferred or express consent. Remove opted-out individuals from all marketing lists, not just one campaign. Document your consent collection method for each list. APP 7 also applies to sensitive information — consent must be express for any direct marketing using health data.",
    category: "Use & Disclosure",
    effort_estimate: "half_day",
    sort_order: 8,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 8: Cross-Border Disclosure
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-09",
    framework_slug: "au-privacy-act",
    code: "APP-09",
    title: "Ensure comparable privacy protections before disclosing personal information overseas",
    description:
      "Before disclosing personal information to an overseas recipient, take reasonable steps to ensure the recipient will handle the information in a way that is consistent with the Australian Privacy Principles. If this is not possible, the individual must consent to the overseas disclosure with awareness that APP protections will not apply.",
    plain_english:
      "If you share personal information with a company or service based in another country (including cloud providers, payroll systems, or CRM tools hosted overseas), you need to be satisfied that the overseas party will treat the data at least as well as the Australian Privacy Principles require. If you use US-based SaaS tools that store Australian customer data, check their privacy commitments.",
    guidance:
      "Create an inventory of all overseas recipients of personal information — this commonly includes: cloud software providers (US, EU), overseas parent or sister companies, international payroll processors, overseas IT support, and email providers. For each: review their privacy policy and standard contractual terms; look for adherence to recognised frameworks (e.g., GDPR, ISO 27001, or equivalent); include data protection clauses in contracts. If you cannot satisfy yourself that protections are adequate, obtain express consent from individuals before disclosure and inform them that Australian protections may not apply. Document your assessment for each overseas recipient. Review this assessment annually or when you onboard new overseas vendors.",
    category: "Cross-Border Disclosure",
    effort_estimate: "few_days",
    sort_order: 9,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 10 & 11: Data Quality and Security
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-10",
    framework_slug: "au-privacy-act",
    code: "APP-10",
    title: "Keep personal information accurate, up to date, and complete",
    description:
      "Take reasonable steps to ensure that personal information collected, used, or disclosed is accurate, up to date, and complete, having regard to the purpose for which it is held.",
    plain_english:
      "Make sure the personal information you hold is correct and current. Wrong information can harm individuals — sending communications to the wrong address, making poor service decisions, or recording incorrect health data. Provide easy ways for people to update their details and review records periodically.",
    guidance:
      "Allow customers and employees to update their details through a self-service portal, by phone, or by emailing the Privacy Officer. Verify key details (address, phone, email) at regular touchpoints such as when a customer places a new order or an employee completes an annual review. Flag records that have not been verified in over 12 months for review. For health service providers, accuracy is particularly critical — ensure clinical records are kept current and that corrections are documented. Train staff not to act on unverified secondhand information about a customer or employee. Keep a simple audit trail of updates to important personal data fields.",
    category: "Data Quality & Security",
    effort_estimate: "half_day",
    sort_order: 10,
  },
  {
    id: "au-privacy-act-APP-11",
    framework_slug: "au-privacy-act",
    code: "APP-11",
    title: "Implement security safeguards to protect personal information from misuse and loss",
    description:
      "Take reasonable steps to protect personal information from misuse, interference, loss, unauthorised access, modification, or disclosure. When information is no longer needed (and retention is not required by law), take reasonable steps to destroy or de-identify it.",
    plain_english:
      "Protect the personal information you hold with proper security measures — strong passwords, encryption, access controls, and secure disposal. When you no longer need data, get rid of it properly. Shred paper records and permanently delete digital files rather than just emptying the recycle bin.",
    guidance:
      "Implement layered safeguards: Physical — lock filing cabinets and restrict office access; use a clean-desk policy for sensitive files. Technological — use strong unique passwords with a manager; enable multi-factor authentication (MFA) on all business systems; encrypt laptops and mobile devices; keep all software patched and updated; use endpoint protection; back up data regularly and test restores. Organisational — restrict access to personal information to staff who need it; include privacy clauses in employment contracts; train all staff on data security basics annually. For retention: create a retention schedule (see also APP-13); use secure deletion software for digital files and cross-cut shredders for paper. If a data breach occurs, you may be required to notify under the Notifiable Data Breaches (NDB) scheme — see APP-14.",
    category: "Data Quality & Security",
    effort_estimate: "few_days",
    sort_order: 11,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 11 (continued): Retention Schedules
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-12",
    framework_slug: "au-privacy-act",
    code: "APP-12",
    title: "Establish and follow data retention and disposal schedules",
    description:
      "Define how long each category of personal information will be retained, ensuring alignment with legal requirements and business necessity. Implement secure disposal procedures once the retention period expires or the information is no longer needed for the purpose it was collected.",
    plain_english:
      "Do not keep personal information forever. Decide how long you need each type of data, stick to it, and safely dispose of data when that time is up. For example, financial records in Australia must typically be kept for 7 years, but marketing leads may only need to be retained for 2 years after last contact.",
    guidance:
      "Create a retention schedule listing: the category of personal information, the retention period, the legal or business reason for that period, and the disposal method. Common Australian retention obligations include: tax records (5 years under the Income Tax Assessment Act), employment records (7 years under the Fair Work Act), health records (7 years from last service, or until a patient turns 25 if they were a minor). Use secure deletion tools for digital data — simply deleting a file and emptying the recycle bin is not sufficient. Cross-cut shred paper records. When cloud providers hold data, check that their deletion processes meet your retention policy and confirm deletion with a certificate where possible. Schedule a review of the retention register at least annually.",
    category: "Data Quality & Security",
    effort_estimate: "few_days",
    sort_order: 12,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 12: Access to Personal Information
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-13",
    framework_slug: "au-privacy-act",
    code: "APP-13",
    title: "Provide individuals with access to their personal information upon request",
    description:
      "Upon written request, provide an individual with access to the personal information held about them within a reasonable period (generally 30 days). Access may only be refused in limited circumstances specified in APP 12 (e.g., where access would pose a serious threat to safety, prejudice legal proceedings, or where information relates to other individuals).",
    plain_english:
      "If a customer, employee, or other individual asks to see what personal information you hold about them, you must provide it within a reasonable time — generally 30 days. You cannot charge an unreasonable fee. Only refuse access in very limited circumstances, and if you do, explain why in writing.",
    guidance:
      "Establish a clear access request process: publish how to make a request (email, letter, or form) in your Privacy Policy. Verify the requester's identity before providing information. Search all relevant systems — CRM, emails, paper files, accounting software, HR systems. Compile the information in a clear and readable format. Respond within 30 days; if more time is needed, notify the individual within 30 days and provide an estimate. You may charge a fee to cover reasonable administrative costs — but not excessive fees designed to discourage requests. If you refuse, provide written reasons and inform the individual of their right to complain to the OAIC. Log all access requests and outcomes. Train reception staff to recognise and route access requests to the Privacy Officer.",
    category: "Individual Rights",
    effort_estimate: "half_day",
    sort_order: 13,
  },

  // ─────────────────────────────────────────────────────────────────────
  // APP 13: Correction of Personal Information
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-14",
    framework_slug: "au-privacy-act",
    code: "APP-14",
    title: "Establish a process for individuals to request correction of their personal information",
    description:
      "Take reasonable steps to correct personal information that is inaccurate, out of date, incomplete, irrelevant, or misleading, within 30 days of a correction request. If correction is refused, provide the individual with written reasons and associate a notation of the disputed information with the record.",
    plain_english:
      "When someone tells you their information is wrong, act on it within 30 days. Update the record, notify any third parties to whom incorrect data was sent, and confirm the correction with the individual. If you disagree with the request, add a note to the file that the individual disputes the accuracy.",
    guidance:
      "Publish a correction request process in your Privacy Policy — include who to contact and how. Respond within 30 days. If the correction is straightforward (misspelled name, outdated address), update the record and confirm in writing to the individual. If you have reason to believe the existing information is accurate, document your reasoning and associate a correction statement with the record. Notify any third parties to whom incorrect data was previously disclosed, where practicable. Complaints about refused corrections can be lodged with the OAIC. Keep a log of all correction requests, outcomes, and any third-party notifications. Include correction request handling in annual privacy training for staff.",
    category: "Individual Rights",
    effort_estimate: "half_day",
    sort_order: 14,
  },

  // ─────────────────────────────────────────────────────────────────────
  // NDB Scheme: Notifiable Data Breaches
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-15",
    framework_slug: "au-privacy-act",
    code: "APP-15",
    title: "Implement a Data Breach Response Plan aligned with the NDB scheme",
    description:
      "Establish a documented response plan for eligible data breaches. Under the Notifiable Data Breaches (NDB) scheme, APP entities must notify affected individuals and the OAIC when a data breach is likely to result in serious harm to any individuals whose personal information is involved.",
    plain_english:
      "Have a plan ready for when a data breach happens. If personal information is lost, stolen, or accessed without authorisation, and it could cause serious harm to the affected person, you must notify both that person and the Australian Information Commissioner. You generally have 30 days to assess whether a breach is notifiable.",
    guidance:
      "Create a Breach Response Procedure that covers: (1) Detection — who to notify internally if a breach is suspected; (2) Containment — immediate steps to stop the breach (e.g., revoke access, isolate systems); (3) Assessment — within 30 days, assess whether the breach meets the threshold for notification (personal information involved + likely to result in serious harm); (4) Notification — if notifiable, prepare a written statement to the OAIC (via the OAIC website) and notify affected individuals either directly or via a public statement; (5) Review — identify root cause and implement measures to prevent recurrence. Test your Breach Response Procedure at least annually. Keep a register of all suspected breaches, even those assessed as not notifiable. The NDB scheme applies to organisations with turnover over $3M and certain others — confirm whether it applies to you.",
    category: "Data Breach",
    effort_estimate: "few_days",
    sort_order: 15,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Complaints
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-16",
    framework_slug: "au-privacy-act",
    code: "APP-16",
    title: "Establish and publish an internal privacy complaint procedure",
    description:
      "Develop and make available a clear process that enables individuals to raise privacy concerns or complaints about the organisation's personal information handling practices. Investigate and respond to complaints promptly, and inform individuals of their right to escalate to the OAIC.",
    plain_english:
      "Give people a clear way to complain if they think you have mishandled their personal information. Explain the process in your Privacy Policy. When a complaint comes in, investigate it properly and respond within a reasonable time. If you cannot resolve it, tell the person they can take it to the OAIC.",
    guidance:
      "Include a 'How to make a privacy complaint' section in your Privacy Policy. Provide at least two contact options (email and postal address). Acknowledge complaints within 5 business days and provide an estimated resolution timeline. Designate the Privacy Officer to handle all complaints. Keep a complaints register: date received, nature of complaint, investigation steps, outcome, and date resolved. If the complaint is justified, take corrective action and confirm the outcome in writing. If not justified, explain your reasoning clearly and advise the individual they can complain to the OAIC at www.oaic.gov.au if they are dissatisfied. Learn from complaint trends to improve your privacy practices.",
    category: "Complaints & Accountability",
    effort_estimate: "half_day",
    sort_order: 16,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Staff Training
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "au-privacy-act-APP-17",
    framework_slug: "au-privacy-act",
    code: "APP-17",
    title: "Train all staff on the Australian Privacy Principles",
    description:
      "Ensure that all staff who handle personal information receive appropriate training on the organisation's privacy obligations under the Privacy Act and the Australian Privacy Principles, and understand their individual responsibilities.",
    plain_english:
      "Make sure everyone in your business who handles customer or employee data understands the basics of privacy law and your company's privacy procedures. Run a brief training session at least once a year and when new staff join.",
    guidance:
      "Develop a simple privacy training module — even a 30-minute session or slide deck covering: what personal information is; the organisation's Privacy Policy; how to handle access and correction requests; how to recognise and report a potential data breach; and who the Privacy Officer is. Tailor the training to each role — a salesperson needs to know about consent for marketing; an IT admin needs to understand data security. Keep attendance records. Repeat training annually and whenever there are significant changes to privacy obligations or company data practices. Onboarding checklists for new staff should include privacy training completion. Consider supplementing with OAIC's free resources at www.oaic.gov.au.",
    category: "Complaints & Accountability",
    effort_estimate: "few_days",
    sort_order: 17,
  },
];
