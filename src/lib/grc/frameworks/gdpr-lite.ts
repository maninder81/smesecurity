import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ──────────────────────────────────────────

export const GDPR_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "gdpr-lite",
  name: "GDPR Lite",
  description:
    "A simplified General Data Protection Regulation compliance framework for small and medium businesses. Covers the key obligations for organisations handling personal data of EU/EEA residents.",
  version: "2024",
  region: "eu" as const,
  regions_applicable: ["eu", "gb"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 60,
  metadata: {},
};

// ── Control Definitions ───────────────────────────────────────────

export const GDPR_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────
  // Lawful Basis & Consent
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-01",
    framework_slug: "gdpr-lite",
    code: "GDPR-01",
    title: "Identify and document a lawful basis for each processing activity",
    description:
      "For every activity that involves personal data, determine and record which of the six GDPR lawful bases applies (consent, contract, legal obligation, vital interests, public task, or legitimate interests). This must be decided before processing begins.",
    plain_english:
      "Before you collect or use anyone's personal data, you need a valid legal reason. Write down which reason applies for each thing you do with personal data — for example, you need a customer's address to deliver their order (contract), or you're required by law to keep payroll records (legal obligation). A simple table listing each activity and its lawful basis is enough to start.",
    guidance:
      "Create a register or spreadsheet with columns for: processing activity, categories of personal data, lawful basis chosen, and a brief justification. Review this whenever you start a new project or service that involves personal data. For legitimate interests, document a balancing test showing the interest does not override individuals' rights. Keep this document accessible so you can respond to regulator queries.",
    category: "Lawful Basis & Consent",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "gdpr-lite-GDPR-02",
    framework_slug: "gdpr-lite",
    code: "GDPR-02",
    title: "Implement clear and specific consent mechanisms where consent is the lawful basis",
    description:
      "Where consent is relied upon as the lawful basis, ensure it is freely given, specific, informed, and unambiguous. Use plain language, provide granular options, and do not bundle consent with terms of service or use pre-ticked boxes.",
    plain_english:
      "If you need someone's permission to use their data, ask clearly. Don't bury it in small print or tick boxes that are already checked. Each purpose should have its own separate tick box, and people must actively opt in — not be opted in by default. For example, 'I agree to receive marketing emails' should be a separate, unticked checkbox.",
    guidance:
      "Design consent forms with one checkbox per purpose (e.g., marketing emails, analytics, third-party sharing). Use plain language that a non-expert can understand. Record when and how consent was given (timestamp, form version, IP address if online). Avoid 'consent walls' where someone must agree to everything to use your service. Review cookie consent banners to ensure they meet the same standards.",
    category: "Lawful Basis & Consent",
    effort_estimate: "half_day",
    sort_order: 2,
  },
  {
    id: "gdpr-lite-GDPR-03",
    framework_slug: "gdpr-lite",
    code: "GDPR-03",
    title: "Maintain auditable records of consent",
    description:
      "Keep a verifiable record of each individual's consent, including who consented, when, how, what they were told, and what they consented to. These records must be sufficient to demonstrate compliance if challenged.",
    plain_english:
      "You need to be able to prove that someone actually gave you consent. Save a record of exactly what they agreed to, when they agreed, and which version of your consent form they saw. If a regulator or customer asks, you should be able to pull up this evidence quickly.",
    guidance:
      "Store consent records in a database or structured log that captures: the individual's identifier (email, user ID), the timestamp, the specific consent text or form version shown, the method (web form, paper, verbal), and any IP address or device info if online. Retain these records for as long as the processing continues and a reasonable period afterwards. Implement a process to regularly verify that consent records are intact and retrievable.",
    category: "Lawful Basis & Consent",
    effort_estimate: "few_days",
    sort_order: 3,
  },
  {
    id: "gdpr-lite-GDPR-04",
    framework_slug: "gdpr-lite",
    code: "GDPR-04",
    title: "Provide an easy mechanism for individuals to withdraw consent",
    description:
      "Make it as easy to withdraw consent as it was to give it. Provide clear instructions and accessible mechanisms (e.g., unsubscribe links, account settings, or a simple email request) and act on withdrawal requests without undue delay.",
    plain_english:
      "If someone gave you permission to use their data, they must be able to take it back just as easily. If they signed up with one click, they should be able to opt out with one click too. Put unsubscribe links in every marketing email and give people a clear way to change their preferences in their account settings.",
    guidance:
      "Include unsubscribe links in all marketing communications. Provide a self-service preference centre in your app or website where users can toggle individual consents on and off. Ensure withdrawal is processed within 48 hours at most. When consent is withdrawn, stop the relevant processing immediately and document the withdrawal. Do not penalise or inconvenience people who withdraw consent beyond what is strictly necessary.",
    category: "Lawful Basis & Consent",
    effort_estimate: "half_day",
    sort_order: 4,
  },

  // ────────────────────────────────────────────────────────────────
  // Data Mapping & Records
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-05",
    framework_slug: "gdpr-lite",
    code: "GDPR-05",
    title: "Create and maintain a personal data inventory",
    description:
      "Build a comprehensive inventory of all personal data your organisation holds, including what data you collect, where it is stored, who has access, and how long it is retained. This inventory forms the foundation of your GDPR compliance programme.",
    plain_english:
      "Make a list of every type of personal data your business collects and stores — names, emails, addresses, payment details, employee records, and so on. For each type, note where it lives (e.g., CRM, email, filing cabinet), who can access it, and how long you keep it. Think of it as a map of all the personal data in your business.",
    guidance:
      "Start with a spreadsheet listing each data category, the systems or locations where it is stored, the teams or roles that access it, and the retention period. Walk through each department or business function and ask what personal data they handle. Include data held by third-party processors (e.g., cloud services, payroll providers). Update this inventory at least annually or whenever you introduce a new system, service, or process.",
    category: "Data Mapping & Records",
    effort_estimate: "few_days",
    sort_order: 5,
  },
  {
    id: "gdpr-lite-GDPR-06",
    framework_slug: "gdpr-lite",
    code: "GDPR-06",
    title: "Document all processing activities in a Record of Processing Activities (ROPA)",
    description:
      "Maintain a formal Record of Processing Activities as required by Article 30 of the GDPR. The record must include the purposes of processing, categories of data subjects and personal data, recipients, international transfers, retention periods, and a general description of security measures.",
    plain_english:
      "The GDPR requires most businesses to keep a written record of everything they do with personal data. This is called a ROPA. It lists each processing activity (like sending newsletters or running payroll), what data is involved, why you process it, who you share it with, and how long you keep it. It sounds formal, but a well-structured spreadsheet is perfectly acceptable.",
    guidance:
      "Use the ICO or EDPB ROPA template as a starting point. For each processing activity, document: the controller/processor name and contact details, purposes of processing, categories of data subjects, categories of personal data, recipients (including processors), details of international transfers, retention periods, and a description of technical and organisational security measures. Assign an owner responsible for keeping the ROPA up to date. Review it quarterly.",
    category: "Data Mapping & Records",
    effort_estimate: "few_days",
    sort_order: 6,
  },
  {
    id: "gdpr-lite-GDPR-07",
    framework_slug: "gdpr-lite",
    code: "GDPR-07",
    title: "Identify and document all personal data flows",
    description:
      "Map how personal data moves through your organisation — from the point of collection, through processing and storage, to deletion or transfer to third parties. Include internal flows between teams and systems as well as external flows to processors, partners, and other recipients.",
    plain_english:
      "Draw a simple diagram or write up how personal data travels through your business. For example: a customer fills in a web form, the data goes into your CRM, is shared with your email marketing tool, and eventually gets archived or deleted. Understanding these flows helps you spot risks, like data being sent somewhere it shouldn't be.",
    guidance:
      "For each major processing activity, create a data flow diagram (even a simple box-and-arrow drawing is fine). Show where data enters the organisation, which internal systems process it, where it is stored, who it is shared with externally, and when it is deleted. Pay special attention to flows that cross borders or involve third-party processors. Use this mapping to identify unnecessary data sharing, excessive retention, or weak points in security.",
    category: "Data Mapping & Records",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "gdpr-lite-GDPR-08",
    framework_slug: "gdpr-lite",
    code: "GDPR-08",
    title: "Classify personal data by sensitivity and risk",
    description:
      "Categorise the personal data you process according to its sensitivity — distinguishing between ordinary personal data, special category data (e.g., health, biometric, ethnic origin), and criminal offence data. Apply proportionate protections based on classification.",
    plain_english:
      "Not all personal data is equal. A customer's name is less sensitive than their medical records. Go through your data inventory and tag each type as 'standard' or 'sensitive'. The GDPR calls certain types 'special category data' — things like health information, ethnic origin, political opinions, and biometric data — and these need extra protection.",
    guidance:
      "Add a sensitivity classification column to your data inventory. Use at least three levels: standard personal data, special category data (Article 9), and criminal offence data (Article 10). For special category data, ensure you have an additional legal basis (e.g., explicit consent, employment law obligation). Apply stronger access controls and encryption to higher-sensitivity categories. Review classifications when new data types are introduced.",
    category: "Data Mapping & Records",
    effort_estimate: "half_day",
    sort_order: 8,
  },

  // ────────────────────────────────────────────────────────────────
  // Data Protection Impact Assessments
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-09",
    framework_slug: "gdpr-lite",
    code: "GDPR-09",
    title: "Define screening criteria to determine when a DPIA is required",
    description:
      "Establish clear, documented criteria for identifying processing activities that require a Data Protection Impact Assessment. High-risk processing includes systematic profiling, large-scale processing of special category data, and large-scale public monitoring.",
    plain_english:
      "You need a simple checklist to decide whether a new project or system needs a formal privacy risk assessment (called a DPIA). If you're doing something like profiling customers, processing health data at scale, or monitoring public areas with CCTV, you almost certainly need one. Write down the triggers so everyone in the business knows when to flag a new project for review.",
    guidance:
      "Create a DPIA screening checklist based on the EDPB guidelines and your supervisory authority's published list of processing types that require a DPIA. Common triggers include: automated decision-making with legal effects, large-scale processing of special category data, systematic monitoring of public areas, use of new technologies, and combining datasets in unexpected ways. Require project owners to complete the screening checklist before any new processing begins. If two or more triggers are met, a full DPIA is mandatory.",
    category: "Data Protection Impact Assessments",
    effort_estimate: "half_day",
    sort_order: 9,
  },
  {
    id: "gdpr-lite-GDPR-10",
    framework_slug: "gdpr-lite",
    code: "GDPR-10",
    title: "Conduct DPIAs for all high-risk processing activities",
    description:
      "Carry out a Data Protection Impact Assessment before beginning any processing that is likely to result in a high risk to individuals' rights and freedoms. The DPIA must describe the processing, assess necessity and proportionality, evaluate risks, and identify mitigating measures.",
    plain_english:
      "When your screening checklist flags a project as high-risk, sit down and do a proper assessment before you start. Write down what data you'll process and why, what could go wrong for the people whose data it is, and what you'll do to reduce those risks. If the risks are still too high after mitigation, you must consult your supervisory authority before proceeding.",
    guidance:
      "Use a structured DPIA template (the ICO and CNIL publish free templates). At minimum, include: a description of the processing and its purposes, an assessment of necessity and proportionality, an identification and assessment of risks to individuals, the measures planned to mitigate those risks, and sign-off from an appropriate decision-maker. Involve your DPO (if you have one) and seek input from affected individuals where practicable. If residual risk remains high, consult the relevant supervisory authority under Article 36.",
    category: "Data Protection Impact Assessments",
    effort_estimate: "few_days",
    sort_order: 10,
  },
  {
    id: "gdpr-lite-GDPR-11",
    framework_slug: "gdpr-lite",
    code: "GDPR-11",
    title: "Document DPIA outcomes and track remediation actions",
    description:
      "Record the findings, decisions, and risk mitigation actions from each DPIA. Maintain a register of all DPIAs conducted, their outcomes, and the status of any remediation actions. Review and update DPIAs when the nature of processing changes.",
    plain_english:
      "After you've done a DPIA, don't just file it away. Keep a log of every DPIA you've done, what you found, what you decided to do about the risks, and whether those actions have actually been completed. If the project changes significantly later on, revisit the DPIA and update it.",
    guidance:
      "Maintain a DPIA register (spreadsheet or tool) that records: the project or processing activity name, the date of the DPIA, the risk level before and after mitigation, the specific actions agreed, owners for each action, deadlines, and completion status. Schedule reviews of existing DPIAs at least annually or when there is a significant change to the processing (e.g., new data categories, new technology, change of processor). Retain completed DPIAs for the lifetime of the processing activity plus a reasonable period.",
    category: "Data Protection Impact Assessments",
    effort_estimate: "half_day",
    sort_order: 11,
  },

  // ────────────────────────────────────────────────────────────────
  // Breach Notification
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-12",
    framework_slug: "gdpr-lite",
    code: "GDPR-12",
    title: "Establish a personal data breach detection and reporting process",
    description:
      "Implement internal procedures to detect, report, and investigate personal data breaches. Ensure all staff know how to recognise a potential breach and who to report it to. Define clear roles and escalation paths.",
    plain_english:
      "Everyone in your business should know what a data breach looks like and who to tell if they spot one. A breach isn't just a hacking incident — it includes things like sending an email to the wrong person, losing a laptop, or accidentally deleting records. Write a short, simple procedure: 'If you think personal data has been lost, stolen, or shared with the wrong person, tell [named person] immediately.'",
    guidance:
      "Draft a one-page breach response procedure that covers: what counts as a personal data breach (confidentiality, integrity, and availability breaches), who the internal breach lead is, how to report (email, phone, form), the initial assessment steps, and the escalation path. Distribute this to all staff and include it in onboarding. Run a tabletop exercise at least once a year to test the process. Ensure your IT team has monitoring in place to detect technical breaches (e.g., unusual access patterns, data exfiltration alerts).",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "gdpr-lite-GDPR-13",
    framework_slug: "gdpr-lite",
    code: "GDPR-13",
    title: "Notify the supervisory authority within 72 hours of becoming aware of a qualifying breach",
    description:
      "Where a personal data breach is likely to result in a risk to individuals' rights and freedoms, notify the relevant supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of the breach. If notification is delayed beyond 72 hours, provide reasons for the delay.",
    plain_english:
      "If you have a data breach that could cause harm to people — for example, their financial details are exposed or their health records are leaked — you must report it to your data protection authority (like the ICO in the UK or your national DPA) within 72 hours. That clock starts ticking from the moment you become aware of the breach, not when you've finished investigating it.",
    guidance:
      "Prepare a draft notification template in advance so you are not scrambling during an incident. The notification must include: the nature of the breach, approximate number of individuals and records affected, the name and contact details of your DPO or contact point, the likely consequences, and the measures taken or proposed to address the breach. Familiarise yourself with your supervisory authority's online notification portal. If you don't have all the information within 72 hours, submit what you have and provide updates in phases as permitted by Article 33(4).",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 13,
  },
  {
    id: "gdpr-lite-GDPR-14",
    framework_slug: "gdpr-lite",
    code: "GDPR-14",
    title: "Notify affected data subjects when a breach poses a high risk to their rights",
    description:
      "When a personal data breach is likely to result in a high risk to the rights and freedoms of individuals, communicate the breach to those individuals without undue delay. The communication must be in clear and plain language and include specific information about the breach and recommended protective actions.",
    plain_english:
      "If a breach is serious enough that it could cause real harm to the people whose data was affected — like identity theft, financial loss, or reputational damage — you must tell them directly. Be honest, be clear, and tell them what they can do to protect themselves (e.g., change passwords, watch for suspicious activity).",
    guidance:
      "Prepare a template data subject notification letter or email. It must describe: the nature of the breach in plain language, the name and contact details of your DPO or contact point, the likely consequences, and the steps individuals can take to protect themselves. Send notifications through a channel that reaches individuals directly (email, letter, or in-app notification). If individual notification is disproportionately difficult, use a public communication such as a prominent website notice. Document the decision-making process for whether individual notification is required.",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 14,
  },
  {
    id: "gdpr-lite-GDPR-15",
    framework_slug: "gdpr-lite",
    code: "GDPR-15",
    title: "Maintain a breach register documenting all personal data breaches",
    description:
      "Keep an internal register of all personal data breaches regardless of whether they are notifiable to the supervisory authority. Record the facts of each breach, its effects, and the remedial actions taken. This register must be available for inspection by the supervisory authority.",
    plain_english:
      "Keep a log of every data breach, even the small ones you don't need to report to the regulator. For each incident, write down what happened, what data was affected, how many people were impacted, what you did about it, and the outcome. This is a legal requirement under GDPR and regulators can ask to see it at any time.",
    guidance:
      "Create a breach register (spreadsheet or dedicated tool) with columns for: date discovered, date reported internally, description of the breach, categories of data and data subjects affected, approximate number of individuals affected, likely consequences, actions taken to contain and remediate, whether the supervisory authority was notified (and if not, the justification), whether data subjects were notified, and lessons learned. Review the register quarterly to identify patterns and improve prevention measures.",
    category: "Breach Notification",
    effort_estimate: "quick_win",
    sort_order: 15,
  },

  // ────────────────────────────────────────────────────────────────
  // Data Subject Rights
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-16",
    framework_slug: "gdpr-lite",
    code: "GDPR-16",
    title: "Implement a process to handle Subject Access Requests (SARs)",
    description:
      "Establish a documented process to receive, verify, and respond to data subject access requests within one calendar month. Individuals have the right to obtain confirmation of whether their personal data is being processed and, if so, to receive a copy of that data along with supplementary information.",
    plain_english:
      "Anyone whose data you hold can ask you for a copy of it — this is called a Subject Access Request. You need a clear process for handling these: who receives the request, how you verify the person's identity, how you gather the data from your systems, and how you send it back. You have one month to respond, so don't leave it to the last minute.",
    guidance:
      "Designate a mailbox or form for receiving SARs (e.g., privacy@yourcompany.com). Create a step-by-step procedure: (1) log the request and start the one-month clock, (2) verify the requester's identity, (3) search all systems in your data inventory for their data, (4) review the data for third-party information that may need redacting, (5) compile the response including the supplementary information required by Article 15, (6) send securely. Train front-line staff to recognise SARs even when the person doesn't use the term. Track progress to ensure you meet the deadline.",
    category: "Data Subject Rights",
    effort_estimate: "few_days",
    sort_order: 16,
  },
  {
    id: "gdpr-lite-GDPR-17",
    framework_slug: "gdpr-lite",
    code: "GDPR-17",
    title: "Implement a process for right to erasure (right to be forgotten) requests",
    description:
      "Establish a process to receive and act on requests for erasure of personal data. Assess whether an exemption applies (e.g., legal obligation to retain), and where erasure is required, delete the data from all systems including backups where feasible within one month.",
    plain_english:
      "People can ask you to delete their personal data. You need a way to handle these requests: check if you're legally allowed or required to keep the data, and if not, delete it from everywhere — your CRM, email lists, backups, and any third parties you've shared it with. You have one month to complete this.",
    guidance:
      "Create a checklist for erasure requests: (1) log and acknowledge the request, (2) verify identity, (3) check whether any exemption applies (e.g., legal obligation, public interest, ongoing contract), (4) if erasure is required, identify all locations where the data exists (use your data inventory), (5) delete or anonymise the data in each location, (6) notify any third parties you've shared the data with, (7) confirm completion to the requester. Where backup deletion is technically infeasible, document this and ensure the data is excluded from any future restore. Keep a record of the erasure for accountability.",
    category: "Data Subject Rights",
    effort_estimate: "few_days",
    sort_order: 17,
  },
  {
    id: "gdpr-lite-GDPR-18",
    framework_slug: "gdpr-lite",
    code: "GDPR-18",
    title: "Implement a process for right to rectification requests",
    description:
      "Establish a process to correct inaccurate personal data and complete incomplete personal data when requested by a data subject. Corrections must be made without undue delay and communicated to any third parties to whom the data has been disclosed.",
    plain_english:
      "If someone tells you their data is wrong — for example, a misspelled name or old address — you need to fix it promptly. Check your records, make the correction in all your systems, and let any third parties you've shared the data with know about the update. Give the person confirmation that you've made the change.",
    guidance:
      "Provide an easy way for individuals to request corrections (account settings, email, or form). When a correction request comes in: (1) verify the requester's identity, (2) confirm what needs to be corrected, (3) update the data in all relevant systems, (4) notify any recipients of the data (e.g., third-party processors) per Article 19, (5) confirm to the requester that the correction has been made. Respond within one month. If you disagree that the data is inaccurate, explain your reasoning and inform the individual of their right to complain to the supervisory authority.",
    category: "Data Subject Rights",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "gdpr-lite-GDPR-19",
    framework_slug: "gdpr-lite",
    code: "GDPR-19",
    title: "Implement a process for data portability requests",
    description:
      "Enable data subjects to receive their personal data in a structured, commonly used, and machine-readable format, and to transmit that data to another controller without hindrance. This applies where processing is based on consent or contract and carried out by automated means.",
    plain_english:
      "When someone asks for their data in a portable format — so they can take it to a competitor, for example — you need to give it to them in a standard, machine-readable format like CSV or JSON. This only applies to data they provided to you and only where the processing is based on consent or a contract.",
    guidance:
      "Identify which data falls within the scope of portability (data provided by the individual, processed by automated means, on the basis of consent or contract). Build or configure an export function that produces data in a structured format (CSV, JSON, or XML). Ensure the export includes all relevant data fields but excludes derived or inferred data that goes beyond what the individual provided. Respond within one month. Where technically feasible and requested, transmit the data directly to another controller.",
    category: "Data Subject Rights",
    effort_estimate: "few_days",
    sort_order: 19,
  },
  {
    id: "gdpr-lite-GDPR-20",
    framework_slug: "gdpr-lite",
    code: "GDPR-20",
    title: "Implement a process for right to object requests",
    description:
      "Establish a process to handle objections to processing, particularly for direct marketing (where the right is absolute) and processing based on legitimate interests or public task (where you must demonstrate compelling legitimate grounds). Stop processing immediately for direct marketing objections.",
    plain_english:
      "People have the right to object to you using their data in certain ways. If they object to direct marketing, you must stop immediately — no questions asked. For other types of processing based on legitimate interests, you can continue only if you can demonstrate compelling reasons that override their rights. Have a process in place so these objections are handled quickly and correctly.",
    guidance:
      "For direct marketing objections: stop all direct marketing to the individual immediately upon receiving the objection and confirm this to them. Ensure your suppression list is checked before every campaign. For legitimate interests objections: conduct a balancing test to determine whether your compelling legitimate grounds override the individual's rights. Document the assessment and communicate the outcome within one month. Provide information about the right to object in your privacy notice and at the point of first communication.",
    category: "Data Subject Rights",
    effort_estimate: "half_day",
    sort_order: 20,
  },

  // ────────────────────────────────────────────────────────────────
  // International Transfers
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-21",
    framework_slug: "gdpr-lite",
    code: "GDPR-21",
    title: "Identify and document all international personal data transfers",
    description:
      "Map and record every instance where personal data is transferred outside the EU/EEA, including transfers to cloud services, SaaS platforms, group companies, and third-party processors hosted in third countries. Include the destination country and the legal mechanism relied upon.",
    plain_english:
      "Work out if any personal data leaves the EU/EEA. This is more common than you might think — if you use US-based cloud services like AWS, Google Workspace, or Salesforce, you're probably transferring data internationally. Make a list of every service or partner that processes personal data outside the EU/EEA, and note which country the data goes to.",
    guidance:
      "Review your data inventory and processor list to identify all services, tools, and partners that process personal data outside the EU/EEA. For each, record: the recipient organisation, the destination country, the categories of data transferred, and the transfer mechanism relied upon (adequacy decision, Standard Contractual Clauses, binding corporate rules, or a derogation). Pay particular attention to sub-processors — your direct processor may be in the EU but use sub-processors in third countries. Update this register whenever you onboard a new service or processor.",
    category: "International Transfers",
    effort_estimate: "half_day",
    sort_order: 21,
  },
  {
    id: "gdpr-lite-GDPR-22",
    framework_slug: "gdpr-lite",
    code: "GDPR-22",
    title: "Implement adequate safeguards for international transfers (SCCs or equivalent)",
    description:
      "For transfers to countries without an adequacy decision, put in place appropriate safeguards — most commonly the European Commission's Standard Contractual Clauses (SCCs). Ensure the correct module of the SCCs is used and that supplementary measures are applied where needed.",
    plain_english:
      "If you're sending personal data to a country the EU hasn't approved as having adequate data protection, you need a legal safety net. The most common one is Standard Contractual Clauses — a set of pre-approved contract terms you sign with the recipient. Make sure you're using the right version (post-2021 SCCs) and the right module for your situation (e.g., controller-to-processor).",
    guidance:
      "For each international transfer identified, determine the appropriate safeguard. In most cases for SMEs, this will be the European Commission's 2021 Standard Contractual Clauses. Select the correct module: Module 1 (controller-to-controller), Module 2 (controller-to-processor), Module 3 (processor-to-processor), or Module 4 (processor-to-controller). Execute the SCCs with each data importer. Where the destination country's laws may undermine the protections (e.g., government surveillance), apply supplementary technical measures such as encryption. Keep signed copies of all SCCs on file.",
    category: "International Transfers",
    effort_estimate: "few_days",
    sort_order: 22,
  },
  {
    id: "gdpr-lite-GDPR-23",
    framework_slug: "gdpr-lite",
    code: "GDPR-23",
    title: "Conduct Transfer Impact Assessments for international data transfers",
    description:
      "Assess the laws and practices of the destination country to determine whether they provide an essentially equivalent level of data protection. Document the assessment and identify any supplementary measures needed to ensure the transferred data remains adequately protected.",
    plain_english:
      "Before you rely on SCCs, you need to check whether the receiving country's laws could let its government access the data in ways that undermine GDPR protections. This is called a Transfer Impact Assessment (TIA). For each transfer, document what laws apply in the destination country, whether they affect the data you're transferring, and what extra technical measures (like strong encryption) you're putting in place.",
    guidance:
      "For each transfer relying on SCCs or other Article 46 safeguards, conduct a TIA. Assess: (1) the nature and context of the transfer (data types, sector, purpose), (2) the relevant laws and practices of the destination country (especially government access and surveillance laws), (3) whether those laws impinge on the safeguards in the SCCs, and (4) what supplementary measures (technical, contractual, or organisational) are needed. Sources for country assessments include the EDPB recommendations, government transparency reports from major tech companies, and legal analyses from law firms. Document the TIA and review it annually or when relevant laws change.",
    category: "International Transfers",
    effort_estimate: "few_days",
    sort_order: 23,
  },

  // ────────────────────────────────────────────────────────────────
  // Data Protection Officer
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-24",
    framework_slug: "gdpr-lite",
    code: "GDPR-24",
    title: "Assess whether your organisation is required to appoint a DPO",
    description:
      "Evaluate whether your organisation meets the criteria for mandatory appointment of a Data Protection Officer under Article 37: public authority processing, core activities requiring large-scale regular and systematic monitoring, or core activities involving large-scale processing of special category data.",
    plain_english:
      "Not every business needs a Data Protection Officer, but you need to formally check whether you do. You must appoint one if you're a public body, if your core business involves regularly and systematically monitoring people on a large scale, or if you process sensitive data (like health records) on a large scale. Even if it's not mandatory, having someone responsible for data protection is good practice.",
    guidance:
      "Review Article 37 criteria against your organisation's activities. Consider: Are you a public authority? Do your core activities involve regular and systematic monitoring of individuals on a large scale (e.g., online behavioural tracking, CCTV)? Do your core activities involve large-scale processing of special category data? Also check whether your national law imposes additional DPO requirements (some EU member states have lower thresholds). Document your assessment and conclusion. Even if a DPO is not required, designate someone as your data protection lead.",
    category: "Data Protection Officer",
    effort_estimate: "quick_win",
    sort_order: 24,
  },
  {
    id: "gdpr-lite-GDPR-25",
    framework_slug: "gdpr-lite",
    code: "GDPR-25",
    title: "Appoint a DPO or designated data protection representative",
    description:
      "If a DPO is required, formally appoint one with the necessary professional qualities, expert knowledge of data protection law, and ability to fulfil the tasks set out in Article 39. If not required, designate a data protection lead or representative to coordinate GDPR compliance.",
    plain_english:
      "If you need a DPO, appoint someone who knows data protection law and give them the authority and resources to do the job. This can be an existing employee (as long as there's no conflict of interest) or an external consultant. If you don't need a formal DPO, still pick someone in the business to be your go-to person for data protection matters.",
    guidance:
      "The DPO must have expert knowledge of data protection law and can be an employee or external service provider. Ensure there is no conflict of interest — the DPO should not hold a role that determines the purposes and means of processing (e.g., head of IT, head of marketing, or CEO in a small firm may have conflicts). Publish the DPO's contact details in your privacy notice and communicate them to your supervisory authority. Ensure the DPO has sufficient resources, access to senior management, and access to all processing operations. For smaller businesses not requiring a DPO, appoint a data protection lead and document their responsibilities.",
    category: "Data Protection Officer",
    effort_estimate: "half_day",
    sort_order: 25,
  },
  {
    id: "gdpr-lite-GDPR-26",
    framework_slug: "gdpr-lite",
    code: "GDPR-26",
    title: "Ensure DPO independence and direct reporting to senior management",
    description:
      "Guarantee that the DPO operates independently, is not dismissed or penalised for performing their duties, reports directly to the highest level of management, and is involved in all data protection matters in a timely manner.",
    plain_english:
      "Your DPO must be free to do their job without being told what conclusions to reach. They should report directly to senior management (not be buried under layers of middle management), and they can't be fired or punished for doing their job properly. Make sure they're brought into discussions about new projects, systems, or processes that involve personal data early enough to have meaningful input.",
    guidance:
      "Formalise the DPO's reporting line to the board, CEO, or equivalent senior management. Include DPO independence provisions in their contract or role description. Establish a process to involve the DPO early in new projects (e.g., require DPO sign-off on DPIA screening, new processor contracts, and new processing activities). Ensure the DPO is not given instructions regarding the exercise of their tasks. Provide a budget for ongoing training and professional development. If using an external DPO, ensure the service agreement reflects these independence requirements.",
    category: "Data Protection Officer",
    effort_estimate: "quick_win",
    sort_order: 26,
  },

  // ────────────────────────────────────────────────────────────────
  // Security of Processing
  // ────────────────────────────────────────────────────────────────
  {
    id: "gdpr-lite-GDPR-27",
    framework_slug: "gdpr-lite",
    code: "GDPR-27",
    title: "Implement appropriate technical and organisational security measures",
    description:
      "Apply security measures proportionate to the risk, including as appropriate: pseudonymisation and encryption, the ability to ensure ongoing confidentiality, integrity, availability, and resilience of processing systems, the ability to restore data in a timely manner, and a process for regularly testing and evaluating effectiveness.",
    plain_english:
      "The GDPR doesn't prescribe exactly which security measures you must use — it says they must be 'appropriate' to the risk. For most SMEs, this means having solid basics: strong passwords, up-to-date software, antivirus, firewalls, backups, and staff training. The more sensitive the data, the stronger the protections need to be.",
    guidance:
      "Conduct a risk assessment to determine the appropriate level of security for each type of processing. At minimum, implement: regular software patching and updates, endpoint protection (antivirus/anti-malware), network firewalls, regular backups with tested restore procedures, staff security awareness training, and physical security for offices and server rooms. Document your security measures and review them at least annually. Consider frameworks like CIS Controls or ISO 27001 for a structured approach to identifying and implementing security controls.",
    category: "Security of Processing",
    effort_estimate: "major_project",
    sort_order: 27,
  },
  {
    id: "gdpr-lite-GDPR-28",
    framework_slug: "gdpr-lite",
    code: "GDPR-28",
    title: "Implement access controls for personal data",
    description:
      "Restrict access to personal data to only those employees and processors who need it for their specific role or task. Implement the principle of least privilege, use role-based access controls, and maintain logs of who accesses personal data.",
    plain_english:
      "Not everyone in your business needs access to all personal data. Your marketing team doesn't need to see payroll data, and your finance team doesn't need access to customer support tickets. Set up user roles and permissions so people can only see the data they need for their job. Review these permissions regularly, especially when someone changes role or leaves.",
    guidance:
      "Implement role-based access control (RBAC) in all systems that contain personal data. Define roles based on job functions and assign the minimum permissions needed for each role. Enforce the principle of least privilege — start with no access and add only what is needed. Use individual user accounts (never shared accounts) and require strong authentication. Conduct access reviews at least quarterly, and immediately revoke access when someone leaves or changes role. Enable and monitor access logs for systems containing sensitive personal data.",
    category: "Security of Processing",
    effort_estimate: "few_days",
    sort_order: 28,
  },
  {
    id: "gdpr-lite-GDPR-29",
    framework_slug: "gdpr-lite",
    code: "GDPR-29",
    title: "Encrypt personal data in transit and at rest",
    description:
      "Apply encryption to personal data both when it is being transmitted over networks and when it is stored on devices, servers, and in cloud services. Use industry-standard encryption protocols and manage encryption keys securely.",
    plain_english:
      "Encrypt personal data so that even if someone intercepts it or steals a device, they can't read it. Use HTTPS for your website and any data sent over the internet, enable full-disk encryption on laptops and mobile devices, and make sure your cloud services encrypt stored data. Think of encryption as a locked box around the data — even if someone gets the box, they can't open it without the key.",
    guidance:
      "For data in transit: enforce TLS 1.2 or higher on all web services, APIs, and email. Disable older protocols (SSL, TLS 1.0, TLS 1.1). Use a VPN for remote access to internal systems. For data at rest: enable full-disk encryption on all laptops and mobile devices (BitLocker on Windows, FileVault on Mac). Ensure cloud storage services use server-side encryption (most major providers do this by default, but verify). For databases containing sensitive personal data, consider column-level or field-level encryption. Manage encryption keys separately from the encrypted data. Document your encryption standards and review them annually.",
    category: "Security of Processing",
    effort_estimate: "few_days",
    sort_order: 29,
  },
  {
    id: "gdpr-lite-GDPR-30",
    framework_slug: "gdpr-lite",
    code: "GDPR-30",
    title: "Regularly test and evaluate the effectiveness of security measures",
    description:
      "Establish a schedule for testing and evaluating the technical and organisational measures that ensure the security of personal data processing. This includes vulnerability scanning, penetration testing where appropriate, review of access controls, and testing of backup and recovery procedures.",
    plain_english:
      "Don't just set up security measures and forget about them. Regularly check that they're actually working. Run vulnerability scans on your systems, test that your backups can actually be restored, review who has access to what, and consider getting a penetration test done annually. Treat security as an ongoing process, not a one-off project.",
    guidance:
      "Create a security testing schedule: (1) run automated vulnerability scans monthly on internet-facing systems, (2) conduct an annual penetration test (external testers are recommended for objectivity), (3) test backup restoration quarterly to ensure data can be recovered, (4) review access controls quarterly, (5) test incident response procedures annually through a tabletop exercise, (6) review and update security policies annually. Document the results of all tests and track remediation of any issues found. For SMEs with limited budgets, free vulnerability scanning tools and phishing simulation platforms are a good starting point.",
    category: "Security of Processing",
    effort_estimate: "few_days",
    sort_order: 30,
  },
];
