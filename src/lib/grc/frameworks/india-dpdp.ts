import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const INDIA_DPDP_FRAMEWORK: FrameworkDefinition = {
  slug: "india-dpdp",
  name: "India DPDP Act",
  description:
    "A simplified framework based on India's Digital Personal Data Protection Act 2023 (DPDPA). Covers the key obligations for Data Fiduciaries (organisations) processing digital personal data of individuals in India, including consent, data principal rights, security safeguards, breach notification, and cross-border transfers.",
  version: "2023",
  region: "in" as const,
  regions_applicable: ["in"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 120,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const INDIA_DPDP_CONTROLS: ControlDefinition[] = [
  // ─────────────────────────────────────────────────────────────────────
  // Chapter I: Preliminary — Scope and Definitions
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-01",
    framework_slug: "india-dpdp",
    code: "DPDP-01",
    title: "Determine whether the DPDP Act applies to your organisation",
    description:
      "Assess whether the Digital Personal Data Protection Act 2023 applies to your organisation. The Act applies to processing of digital personal data within India, and to processing outside India if it involves offering goods or services to Data Principals in India.",
    plain_english:
      "The DPDP Act applies if your business: (a) processes personal data collected in India in digital form, or (b) offers products or services to individuals in India even if you are located overseas. Check whether the Act applies and document your assessment.",
    guidance:
      "The DPDP Act 2023 applies to digital personal data — data about an identifiable individual in digital form, or data that is digitised from non-digital form. It does not apply to personal data processed for personal or domestic purposes, or data made publicly available by the Data Principal. Determine whether your organisation qualifies as a 'Data Fiduciary' (an entity that determines the purpose and means of processing) or a 'Data Processor' (processes data on behalf of a fiduciary). Even if you are primarily a processor, you may have secondary obligations. Consult the Act and, where in doubt, seek legal advice. Document your assessment and revisit it annually or when your services change.",
    category: "Scope & Accountability",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "india-dpdp-DPDP-02",
    framework_slug: "india-dpdp",
    code: "DPDP-02",
    title: "Appoint a Data Protection Officer (or equivalent) for accountability",
    description:
      "Designate a responsible individual (Data Protection Officer or equivalent) who is accountable for the organisation's DPDP Act compliance, acts as the contact for Data Principals, and oversees privacy governance.",
    plain_english:
      "Appoint someone in your business to be responsible for data protection compliance under the DPDP Act. This person handles privacy questions, manages compliance activities, and is the first point of contact for individuals exercising their rights. Significant Data Fiduciaries are required to appoint a DPO by law; others should still designate a privacy lead.",
    guidance:
      "Under the DPDP Act, 'Significant Data Fiduciaries' (designated by the Central Government based on volume/sensitivity of data) must appoint a Data Protection Officer based in India who reports to the Board. Other organisations should designate a privacy lead even if not legally mandated. The DPO/privacy lead responsibilities include: overseeing compliance with the Act; managing Data Principal requests (access, correction, deletion, consent withdrawal); liaising with the Data Protection Board of India; and maintaining the Data Protection Impact Assessment process. Document the role, the person's name and contact details, and make the contact available to Data Principals (typically on your website).",
    category: "Scope & Accountability",
    effort_estimate: "quick_win",
    sort_order: 2,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter II: Obligations of Data Fiduciary — Notice and Consent
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-03",
    framework_slug: "india-dpdp",
    code: "DPDP-03",
    title: "Provide a clear and itemised Notice before or at the time of seeking consent",
    description:
      "Before or at the time of requesting consent, provide the Data Principal with a clear, plain-language Notice in English or any language specified in the Eighth Schedule of the Constitution, stating: the personal data to be collected, the purpose of processing, the manner of exercising Data Principal rights, and how to make a complaint to the Data Protection Board.",
    plain_english:
      "Before you ask anyone to consent to their data being processed, give them a notice in simple language explaining: what data you want, why you want it, how they can exercise their rights (access, correction, deletion, withdrawal), and how they can complain. The notice must be clear — not buried in legal jargon.",
    guidance:
      "Draft a concise Notice for each major data collection scenario (signup forms, mobile apps, service registrations). The Notice must be in plain language — avoid legalese. If you serve users who prefer a regional Indian language (Hindi, Tamil, Telugu, Bengali, etc.), consider providing the Notice in that language. The Notice must include: (1) the categories of personal data to be collected; (2) the specific purposes for which it will be processed; (3) a summary of the Data Principal's rights; and (4) a grievance contact / process. Link the Notice to your full Privacy Policy for detail. The Notice must be provided before consent is sought — not after. Store a record of what Notice was provided and when.",
    category: "Notice & Consent",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "india-dpdp-DPDP-04",
    framework_slug: "india-dpdp",
    code: "DPDP-04",
    title: "Obtain free, specific, informed, and unambiguous consent",
    description:
      "Process personal data only on the basis of free, specific, informed, and unambiguous consent given by a clear affirmative action by the Data Principal, or on one of the limited 'legitimate uses' specified in the Act.",
    plain_english:
      "Consent under the DPDP Act must be genuine — no pre-ticked boxes, no consent bundled with terms of service, and no coercion. Get separate consent for each distinct purpose. The individual must actively agree (click a button, sign a form, etc.) — silence or inaction does not count as consent.",
    guidance:
      "Implement explicit opt-in consent mechanisms: unchecked checkboxes, 'I agree' buttons with a clear description of what is being agreed to. Do not bundle consent for different purposes — get separate consent for marketing, analytics, and service delivery. The 'legitimate uses' under the DPDP Act (where consent is not required) include: the state performing functions under law, compliance with legal obligations, emergencies involving public order or health, and employment-related processing. Document which legal basis applies to each processing activity. Review consent flows whenever you launch new services or data-sharing arrangements. Keep records of consent including the time, method, and version of Notice provided.",
    category: "Notice & Consent",
    effort_estimate: "few_days",
    sort_order: 4,
  },
  {
    id: "india-dpdp-DPDP-05",
    framework_slug: "india-dpdp",
    code: "DPDP-05",
    title: "Allow Data Principals to withdraw consent easily at any time",
    description:
      "Provide a simple, accessible mechanism for Data Principals to withdraw consent at any time. Withdrawal must be as easy as giving consent. Upon withdrawal, cease processing the personal data within a reasonable time and notify Data Processors to do the same.",
    plain_english:
      "Make it just as easy for someone to withdraw their consent as it was to give it. An 'unsubscribe' button for marketing is not enough if you hold data for other purposes — give users a way to withdraw all consent and delete their data. Process withdrawals promptly and notify any third parties who process that person's data on your behalf.",
    guidance:
      "Build or implement a user-facing mechanism to withdraw consent — this could be an account settings page, a 'Delete my account' option, or a dedicated email address for consent withdrawal requests. When consent is withdrawn: (1) stop all processing not covered by a legitimate use; (2) notify Data Processors (vendors, cloud providers) within a defined timeframe (aim for 72 hours); (3) delete or anonymise the data unless retention is required by law; (4) confirm to the Data Principal that withdrawal has been actioned. Document withdrawal requests and actions taken. Note that withdrawal does not affect the lawfulness of processing carried out before withdrawal. Review your vendor agreements to ensure processors can accommodate timely data deletion.",
    category: "Notice & Consent",
    effort_estimate: "half_day",
    sort_order: 5,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter II: Purpose Limitation and Data Minimisation
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-06",
    framework_slug: "india-dpdp",
    code: "DPDP-06",
    title: "Process personal data only for the purpose specified in the Notice",
    description:
      "Ensure that personal data is collected only to the extent necessary for the specified purpose, and is not processed for any purpose other than the one for which it was collected and consented to.",
    plain_english:
      "Only use people's data for what you told them it would be used for. If you collected an email address for order confirmations, do not use it for advertising without getting separate consent. Do not collect extra data 'just in case' — only collect what you actually need right now.",
    guidance:
      "Maintain a data processing register that maps each category of personal data to its stated purpose and the consent/legal basis. Before any new use of existing data, cross-reference the register: if the new use falls outside the original purpose, you must obtain fresh consent or identify a valid legitimate use. Remove or disable data collection fields that cannot be tied to a documented purpose. Review the register quarterly and whenever new services or campaigns are launched. Brief staff — particularly in marketing and product teams — on the purpose-limitation rule. Include purpose-limitation clauses in contracts with Data Processors.",
    category: "Purpose Limitation & Data Minimisation",
    effort_estimate: "half_day",
    sort_order: 6,
  },
  {
    id: "india-dpdp-DPDP-07",
    framework_slug: "india-dpdp",
    code: "DPDP-07",
    title: "Delete personal data when the purpose is fulfilled or consent is withdrawn",
    description:
      "Erase personal data within a reasonable period after the purpose for which it was collected is fulfilled, or upon withdrawal of consent by the Data Principal, unless retention is required by applicable law.",
    plain_english:
      "Do not keep data forever. When you no longer need someone's personal data for the reason you collected it, delete it. Set clear retention periods, enforce them, and securely delete data when those periods expire. Keep records only for as long as required by law.",
    guidance:
      "Create a data retention schedule that specifies the retention period for each category of personal data, the reason for that period, and the secure deletion method. Common data types and suggested periods: customer transaction records (7 years for tax purposes), employee records (as required under labour laws), marketing leads (2 years after last contact or on consent withdrawal). Automate retention enforcement where possible (e.g., configure CRM archiving rules). For manual records, schedule quarterly deletion runs. Use certified data deletion methods for digital files (not just 'delete and empty recycle bin'). For cloud providers, verify they support data deletion within your retention schedule. Document all deletion activities.",
    category: "Purpose Limitation & Data Minimisation",
    effort_estimate: "few_days",
    sort_order: 7,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter II: Data Accuracy and Security
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-08",
    framework_slug: "india-dpdp",
    code: "DPDP-08",
    title: "Ensure accuracy and completeness of personal data that will affect the Data Principal",
    description:
      "Take reasonable steps to ensure that personal data that is likely to be used to make a decision that affects the Data Principal, or is likely to be disclosed to another Data Fiduciary, is accurate and complete.",
    plain_english:
      "Make sure the personal information you hold is correct, especially when you use it to make decisions (like approving a loan, offering a job, or delivering a service) or when you share it with another organisation. Inaccurate data can cause real harm to individuals.",
    guidance:
      "Identify which datasets are used for decisions affecting individuals (credit assessments, employment decisions, service eligibility). For these datasets, implement data quality checks: regular verification with the Data Principal, validation rules at the point of entry, and periodic audits. Provide users with a self-service way to update their information. When data is sourced from third parties, establish data quality standards in supplier agreements. Keep an audit trail of material changes to personal data. For data that is shared with other organisations (e.g., credit bureaus, partner companies), ensure the shared data is accurate before transmission and notify recipients of any subsequent corrections.",
    category: "Data Accuracy & Security",
    effort_estimate: "half_day",
    sort_order: 8,
  },
  {
    id: "india-dpdp-DPDP-09",
    framework_slug: "india-dpdp",
    code: "DPDP-09",
    title: "Implement reasonable security safeguards to prevent personal data breaches",
    description:
      "Implement appropriate technical and organisational security measures to prevent personal data breaches. Security measures must be proportionate to the nature and volume of personal data held and the risks involved.",
    plain_english:
      "Protect personal data with proper security. Use strong passwords, encryption, access controls, firewalls, and regular security updates. Ensure staff are trained to recognise phishing and other threats. The bigger the volume or sensitivity of data you hold, the stronger your protections need to be.",
    guidance:
      "Adopt a layered security approach. Technical safeguards: use encryption at rest and in transit for all personal data; implement multi-factor authentication (MFA) on all systems that hold personal data; keep operating systems and software patched; use endpoint protection; perform regular vulnerability assessments. Organisational safeguards: enforce least-privilege access (staff can only access data they need for their role); separate duties where possible; conduct annual security awareness training; include data protection clauses in employment agreements. Physical safeguards: lock server rooms and filing cabinets; enforce a clean-desk policy for sensitive documents. For cloud and SaaS services: review their security certifications (ISO 27001, SOC 2) and contractual security obligations before onboarding. Document your security controls and review them annually.",
    category: "Data Accuracy & Security",
    effort_estimate: "few_days",
    sort_order: 9,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter II: Data Breach Notification
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-10",
    framework_slug: "india-dpdp",
    code: "DPDP-10",
    title: "Notify the Data Protection Board and affected Data Principals of personal data breaches",
    description:
      "In the event of a personal data breach, notify the Data Protection Board of India and each affected Data Principal, in the manner prescribed by the Board. Notification must be made as soon as reasonably practicable following discovery of the breach.",
    plain_english:
      "If personal data is lost, stolen, or accessed without authorisation, you must notify the Data Protection Board of India and every affected individual as soon as possible. Do not delay — prepare a breach response plan in advance so you can act quickly when a breach occurs.",
    guidance:
      "Develop a Breach Response Plan that covers: (1) Detection — define how breaches will be identified and who is responsible for escalating them; (2) Containment — immediate steps to stop or limit the breach (isolate affected systems, revoke access credentials, preserve evidence); (3) Assessment — determine what data was involved, how many individuals are affected, and the likely harm; (4) Notification — prepare notifications for the Data Protection Board and affected individuals; the notification should describe the breach, the data involved, likely consequences, and steps being taken; (5) Review — conduct a post-incident review to identify root causes and implement corrective measures. Maintain a breach register for all incidents (including near-misses). Note that the specific timelines and format for notification will be set by the Data Protection Board in its regulations — monitor DPDPB guidance as it is issued.",
    category: "Data Breach",
    effort_estimate: "few_days",
    sort_order: 10,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter III: Rights of Data Principals
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-11",
    framework_slug: "india-dpdp",
    code: "DPDP-11",
    title: "Enable Data Principals to access information about their personal data",
    description:
      "Provide Data Principals with the right to obtain a summary of the personal data processed by the organisation, the identities of Data Processors and Data Fiduciaries with whom data has been shared, and any other information prescribed by the Act.",
    plain_english:
      "When a customer or user asks what personal data you hold about them, you must be able to tell them. This includes what data you have, who else you have shared it with, and for what purpose. Publish a process for making such requests and respond within a reasonable timeframe.",
    guidance:
      "Establish an access request process: publish it on your website and in your Privacy Policy. Verify the identity of the requester before disclosing any data. Compile a clear summary of: all personal data held (across CRM, email, billing, HR systems); the purposes for which it is processed; any third parties (Data Processors) with whom it has been shared; and the legal basis for processing. Respond within a reasonable timeframe — aim for 30 days. Train the Privacy Officer/DPO on how to handle access requests. Keep a log of all access requests and responses. If data is held by Data Processors (vendors, cloud providers), include their data in your response. Use access request templates to ensure consistent, complete responses.",
    category: "Data Principal Rights",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "india-dpdp-DPDP-12",
    framework_slug: "india-dpdp",
    code: "DPDP-12",
    title: "Enable Data Principals to correct, complete, update, and erase personal data",
    description:
      "Upon a request from a Data Principal, take reasonable steps to correct inaccurate personal data, complete incomplete data, update data that has changed, or erase data that is no longer needed for the original purpose or for compliance.",
    plain_english:
      "If someone asks you to fix, update, or delete their personal data, you must act on that request. Correct wrong information, fill in gaps, and erase data when there is no longer a valid reason to keep it. This applies even if you received the data from a third party.",
    guidance:
      "Build clear correction/erasure workflows: provide a dedicated channel (email, in-app form, or web portal) for Data Principals to submit requests. Verify the requester's identity. For correction requests: update the record, confirm in writing, and notify any Data Processors who hold a copy of the corrected data. For erasure requests: delete or anonymise the data from all systems, confirm deletion in writing, and notify Data Processors to do the same. Retention exceptions (legal obligation, active dispute resolution, enforcement of a right) allow continued retention even after an erasure request — document these exceptions when they apply. Keep a log of all correction/erasure requests and actions taken. Aim to complete requests within 30 days.",
    category: "Data Principal Rights",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "india-dpdp-DPDP-13",
    framework_slug: "india-dpdp",
    code: "DPDP-13",
    title: "Establish a grievance redressal mechanism for Data Principals",
    description:
      "Establish and publish an effective grievance redressal mechanism that allows Data Principals to raise concerns about violations of their rights or the organisation's obligations under the DPDP Act. Designate a point of contact and respond to grievances within the prescribed timeframe.",
    plain_english:
      "Give people a clear and easy way to raise complaints about how you handle their personal data. Publish the grievance process on your website. Respond to complaints promptly and take corrective action where warranted. Inform Data Principals of their right to escalate to the Data Protection Board if unsatisfied.",
    guidance:
      "Publish a grievance mechanism in your Privacy Policy and on your website. Provide at least two contact methods (e.g., email and online form). Acknowledge grievances within 5 business days. Assign the grievance to the DPO/Privacy Officer for investigation. Resolve and respond within the timeframe prescribed by the Data Protection Board (anticipated to be 30 days). If the grievance is justified, take corrective action and confirm the outcome in writing. If not, provide a clear explanation. Inform the Data Principal that if they are unsatisfied with your response, they can approach the Data Protection Board. Keep a grievance register: date received, nature, investigation steps, outcome, and closure date. Analyse grievance trends to identify systemic issues.",
    category: "Data Principal Rights",
    effort_estimate: "half_day",
    sort_order: 13,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter IV: Special Obligations — Children's Data
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-14",
    framework_slug: "india-dpdp",
    code: "DPDP-14",
    title: "Obtain verifiable parental consent before processing personal data of children",
    description:
      "Before processing personal data of a child (under 18 years of age), obtain verifiable consent from the parent or legal guardian. Do not process children's data in a manner that is detrimental to the child's wellbeing or track their behaviour.",
    plain_english:
      "If your service collects personal data from anyone under 18, you must get verified consent from their parent or legal guardian first — not just a checkbox that anyone could tick. Do not show targeted advertising to children or track their online behaviour.",
    guidance:
      "Determine whether your service is accessible to or intended for children under 18. If so: implement an age-verification mechanism at signup; for users identified as minors, route consent to the parent/guardian (e.g., email verification of a parent's address); do not process children's data for targeted advertising, tracking, or profiling that could affect their wellbeing. The Central Government may exempt certain Data Fiduciaries from the children's consent requirement (e.g., verifiable-purpose educational or health services) — monitor government notifications for exemptions. Ensure that default privacy settings for child accounts are set to the most restrictive available. Train moderation and product teams on child data protection obligations. Conduct a Data Protection Impact Assessment if you launch or redesign services for children.",
    category: "Children's Data",
    effort_estimate: "few_days",
    sort_order: 14,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter IV: Cross-Border Data Transfers
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-15",
    framework_slug: "india-dpdp",
    code: "DPDP-15",
    title: "Transfer personal data outside India only to permitted countries or with safeguards",
    description:
      "Personal data may be transferred outside India only to countries or territories notified by the Central Government as permissible for data transfers. Monitor and comply with the government's list of permitted jurisdictions.",
    plain_english:
      "You can only send Indian users' personal data to countries that the Indian government has approved. Watch for the government's list of permitted countries and ensure your cloud providers, processors, and data-sharing partners are located in approved jurisdictions.",
    guidance:
      "Create an inventory of all locations outside India where personal data is transferred or stored — cloud providers (US, EU, Singapore, etc.), overseas offices, international processing vendors. Once the Central Government publishes its list of permitted jurisdictions (expected under rules to be issued under the Act), cross-reference your inventory against it. For processors in permitted countries, include data transfer clauses in contracts. For processors in non-permitted countries, either relocate data processing or seek legal guidance. Until the permitted-countries list is published, apply existing contractual safeguards (standard contractual clauses or equivalent) and monitor MEITY/DPDPB announcements. Update your vendor inventory quarterly. Include data residency and transfer requirements in procurement/vendor evaluation criteria.",
    category: "Cross-Border Transfers",
    effort_estimate: "few_days",
    sort_order: 15,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter V: Significant Data Fiduciaries
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-16",
    framework_slug: "india-dpdp",
    code: "DPDP-16",
    title: "Assess whether your organisation qualifies as a Significant Data Fiduciary",
    description:
      "Determine whether the Central Government has designated your organisation as a 'Significant Data Fiduciary' based on volume of personal data processed, sensitivity of data, risk to Data Principals, or national security implications. Significant Data Fiduciaries have additional obligations including a mandatory DPO, Data Protection Impact Assessments, and periodic audits.",
    plain_english:
      "The government will designate certain large or high-risk data processors as 'Significant Data Fiduciaries' with extra legal obligations. Check whether your organisation has been or is likely to be designated, and if so, prepare for the additional requirements.",
    guidance:
      "Monitor announcements from the Ministry of Electronics and Information Technology (MEITY) and the Data Protection Board of India (DPDPB) for the list of Significant Data Fiduciary designations. Indicators that may trigger designation include: processing large volumes of personal data (millions of records), handling sensitive categories of personal data (health, financial, biometric), providing critical infrastructure services, or processing data that could affect national security. If designated, additional obligations apply: appoint an India-based DPO reporting to the Board; conduct a Data Protection Impact Assessment (DPIA) for new high-risk processing; submit to periodic audits by the DPDPB; maintain additional records of processing activities. Even if not designated, conducting a DPIA for new high-risk processing activities is good practice.",
    category: "Significant Data Fiduciary",
    effort_estimate: "half_day",
    sort_order: 16,
  },

  // ─────────────────────────────────────────────────────────────────────
  // Chapter VI: Staff Training and Compliance Culture
  // ─────────────────────────────────────────────────────────────────────
  {
    id: "india-dpdp-DPDP-17",
    framework_slug: "india-dpdp",
    code: "DPDP-17",
    title: "Train all staff on DPDP Act obligations and internal data protection procedures",
    description:
      "Ensure that all employees who process or have access to personal data receive training on the organisation's obligations under the DPDP Act, the internal privacy policies and procedures, and their individual responsibilities for data protection.",
    plain_english:
      "Everyone in your organisation who handles personal data needs to understand the basics of the DPDP Act and your company's data protection procedures. Run training at least once a year and for all new joiners. Make it practical — cover what data you collect, how to handle data requests, and how to report a suspected breach.",
    guidance:
      "Develop a structured privacy training programme: at onboarding for all new staff; annual refresher training; role-specific modules for high-risk roles (IT, marketing, HR, customer service). Topics to cover: what personal data is under the DPDP Act; the organisation's Privacy Policy and Notice; how to obtain and record consent; how to respond to access, correction, and erasure requests; how to recognise and report a potential data breach; and who the DPO/Privacy Officer is. Keep attendance records and make training completion part of the annual performance cycle. Use MEITY and NASSCOM guidance materials as a basis for training content. Update training content whenever the Act's rules are notified or when significant changes occur in your data practices.",
    category: "Compliance Culture",
    effort_estimate: "few_days",
    sort_order: 17,
  },
];
