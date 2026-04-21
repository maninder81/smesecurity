import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const ISO27001_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "iso27001-lite",
  name: "ISO 27001 Lite",
  description:
    "A simplified version of key ISO/IEC 27001:2022 Annex A controls for small and medium businesses. Covers the most impactful information security controls across organisational, people, physical, and technological domains.",
  version: "2022",
  region: "global" as const,
  regions_applicable: ["global"] as Region[],
  category: "certification" as const,
  tier_required: "free" as const,
  sort_order: 100,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const ISO27001_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────────
  // Category: Information Security Policies
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-01",
    framework_slug: "iso27001-lite",
    code: "ISO-01",
    title: "Establish an information security policy",
    description:
      "Define, approve, and publish an information security policy that sets out the organisation's approach to managing information security, aligned with business objectives and applicable legal, regulatory, and contractual requirements.",
    plain_english:
      "Write a clear, short document that explains how your business protects its information. It does not need to be long — one or two pages is fine. The key is that leadership signs off on it and every employee knows it exists. Think of it as your business's promise to take security seriously.",
    guidance:
      "Draft a one-to-two-page policy that covers: purpose and scope, management commitment, key security principles (e.g. least privilege, need-to-know), roles and responsibilities at a high level, and a commitment to continuous improvement. Have the owner or managing director sign and date it. Store it somewhere all staff can access — a shared drive or intranet page works well. Use plain language so non-technical staff can understand it. Review and update it at least once a year or whenever there is a significant business change.",
    category: "Information Security Policies",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "iso27001-lite-ISO-02",
    framework_slug: "iso27001-lite",
    code: "ISO-02",
    title: "Review and update security policies on a regular schedule",
    description:
      "Establish a defined schedule for reviewing information security policies to ensure they remain relevant, adequate, and effective in the face of changing business needs, threats, and regulatory requirements.",
    plain_english:
      "Set a reminder to review your security policy at least once a year. Businesses change — you might move to a new cloud platform, hire remote workers, or face new regulations. Your policy needs to keep up. A quick annual check ensures nothing is outdated or missing.",
    guidance:
      "Put a recurring annual calendar entry for policy review. During the review, check whether the policy still reflects your current technology, staff structure, and business activities. Ask whether any new laws or regulations apply. Note any security incidents that occurred since the last review and whether the policy needs strengthening. Document the review date and any changes made. If the business undergoes a major change — such as an acquisition, new office, or cloud migration — trigger an ad-hoc review immediately rather than waiting for the annual cycle.",
    category: "Information Security Policies",
    effort_estimate: "quick_win",
    sort_order: 2,
  },
  {
    id: "iso27001-lite-ISO-03",
    framework_slug: "iso27001-lite",
    code: "ISO-03",
    title: "Ensure management actively supports and directs information security",
    description:
      "Senior management shall demonstrate leadership and commitment to information security by providing clear direction, allocating resources, and integrating security requirements into the organisation's processes.",
    plain_english:
      "Security only works if the boss cares. Management needs to visibly back the security programme — that means assigning budget, naming someone responsible, and talking about security in team meetings. If leadership treats security as an afterthought, staff will too.",
    guidance:
      "Have a senior leader (owner, director, or CEO) formally endorse the security policy. Include a brief security update as a standing item in monthly management meetings. Allocate a specific budget line for security activities, even if it is modest. Assign a named individual — it does not need to be a full-time role — as the information security lead. Ensure management reviews security performance metrics at least quarterly, such as incident counts, overdue tasks, and training completion rates. Lead by example: management should complete security training alongside everyone else.",
    category: "Information Security Policies",
    effort_estimate: "quick_win",
    sort_order: 3,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Organisation of Information Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-04",
    framework_slug: "iso27001-lite",
    code: "ISO-04",
    title: "Define information security roles and responsibilities",
    description:
      "Clearly define and assign information security responsibilities across the organisation so that every critical security function has a named owner and staff understand their individual obligations.",
    plain_english:
      "Everyone should know who is responsible for what when it comes to security. Who handles backups? Who deals with a suspected breach? Who approves new software? Write it down so there is no confusion when something goes wrong. In a small business, one person may wear several hats — that is fine, as long as it is documented.",
    guidance:
      "Create a simple RACI-style table (Responsible, Accountable, Consulted, Informed) covering key security activities: policy management, access control, incident response, backups, vendor management, and training. Assign each activity to a named person or role. Share this with all staff so everyone knows who to contact. Update the table when people join, leave, or change roles. Even if one person handles most security tasks, documenting it ensures continuity if they are unavailable.",
    category: "Organisation of Information Security",
    effort_estimate: "half_day",
    sort_order: 4,
  },
  {
    id: "iso27001-lite-ISO-05",
    framework_slug: "iso27001-lite",
    code: "ISO-05",
    title: "Implement segregation of duties for critical processes",
    description:
      "Separate conflicting duties and areas of responsibility to reduce opportunities for unauthorised or unintentional modification or misuse of the organisation's assets.",
    plain_english:
      "Do not let one person control everything end-to-end without any oversight. For example, the person who approves payments should not also be the one who sets up new suppliers. In a small team this can be tricky, but even simple checks — like requiring a second pair of eyes on financial transfers — make a big difference.",
    guidance:
      "Identify your highest-risk processes: financial transactions, user account creation, system administration, and data access changes. For each one, ensure at least two people are involved — one to perform the action and another to review or approve it. If your team is too small for full segregation, implement compensating controls such as detailed audit logs that a manager reviews weekly. Require dual authorisation for bank transfers above a defined threshold. Ensure that the person who grants system access is not the same person who audits access logs.",
    category: "Organisation of Information Security",
    effort_estimate: "half_day",
    sort_order: 5,
  },
  {
    id: "iso27001-lite-ISO-06",
    framework_slug: "iso27001-lite",
    code: "ISO-06",
    title: "Establish contact with relevant authorities and specialist groups",
    description:
      "Maintain appropriate contacts with relevant legal authorities, regulatory bodies, and specialist security groups to ensure the organisation can quickly obtain advice and coordinate responses during security events.",
    plain_english:
      "Know who to call when things go wrong. Keep a list of emergency contacts: your local cyber security agency, your IT support provider, your insurance company, and the relevant data protection authority if you handle personal data. Having these details ready before an incident saves critical time.",
    guidance:
      "Create an emergency contact sheet with: your national cyber security centre or CERT, the relevant data protection authority (e.g. ICO in the UK, OAIC in Australia), your cyber insurance provider's incident hotline, your IT managed service provider, and local law enforcement's cybercrime unit. Include phone numbers and email addresses, not just web links — you may need to call outside business hours. Store this document both digitally and as a printed copy in the office. Subscribe to threat alerts from your national cyber security agency. Consider joining a local industry information-sharing group or forum.",
    category: "Organisation of Information Security",
    effort_estimate: "quick_win",
    sort_order: 6,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Human Resource Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-07",
    framework_slug: "iso27001-lite",
    code: "ISO-07",
    title: "Conduct pre-employment screening and background checks",
    description:
      "Verify the backgrounds of all candidates for employment in proportion to the business requirements, the classification of information to be accessed, and the perceived risks.",
    plain_english:
      "Before hiring someone, do reasonable checks to make sure they are who they say they are. Verify their identity, check references, and confirm qualifications. For roles with access to sensitive data or finances, consider a police or background check. It is much easier to prevent a problem than to fix one after granting access.",
    guidance:
      "Define a standard pre-employment checklist: verify identity with a government-issued photo ID, confirm the right to work, check at least two professional references, and verify claimed qualifications for the role. For roles with access to financial systems or sensitive data, add a police/criminal background check where legally permitted. Document the checks completed for each hire and keep records securely. Include contractors and temporary staff in the screening process, not just permanent employees. Make sure your employment contracts include confidentiality and acceptable use clauses before the new starter receives any system access.",
    category: "Human Resource Security",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "iso27001-lite-ISO-08",
    framework_slug: "iso27001-lite",
    code: "ISO-08",
    title: "Provide regular security awareness training for all staff",
    description:
      "Ensure that all employees, contractors, and relevant third-party users receive appropriate security awareness education and regular updates on organisational policies and procedures relevant to their job function.",
    plain_english:
      "Teach everyone in the business the basics of staying safe online — how to spot phishing emails, why strong passwords matter, what to do if they suspect a breach. Do this when people join and at least once a year after that. It does not need to be a full-day course; short, regular sessions work better than one long annual lecture.",
    guidance:
      "Run a security induction session for every new starter covering: password hygiene, phishing awareness, acceptable use of company devices, reporting incidents, and physical security basics. Follow up with short refresher training at least annually — a 20-to-30-minute online module or team session is sufficient. Supplement formal training with regular reminders: monthly tips via email or Slack, simulated phishing tests, and posters in common areas. Track completion and follow up with anyone who has not completed their training. Tailor content to different roles — finance staff need extra training on invoice fraud, while developers need secure coding guidance.",
    category: "Human Resource Security",
    effort_estimate: "few_days",
    sort_order: 8,
  },
  {
    id: "iso27001-lite-ISO-09",
    framework_slug: "iso27001-lite",
    code: "ISO-09",
    title: "Define a disciplinary process for security policy violations",
    description:
      "Establish and communicate a formal disciplinary process to take action against employees who have committed an information security policy violation.",
    plain_english:
      "Staff need to know there are consequences for breaking security rules. This is not about creating fear — it is about making expectations clear. Include security violations in your existing disciplinary process and make sure everyone knows the policy. Most violations are accidental and can be addressed with additional training, but deliberate or repeated breaches need a formal response.",
    guidance:
      "Add information security violations to your existing employee disciplinary or code-of-conduct policy. Define a graduated response: first offence for minor violations might trigger additional training, while serious or repeated violations could lead to formal warnings or termination. Ensure the policy is communicated to all staff during onboarding and included in the employee handbook. Make it clear that reporting your own mistakes (e.g. clicking a phishing link) will not result in punishment — you want people to report incidents promptly. Document any disciplinary actions taken and the circumstances, in line with employment law. Review the process with your HR adviser or legal counsel.",
    category: "Human Resource Security",
    effort_estimate: "half_day",
    sort_order: 9,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Asset Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-10",
    framework_slug: "iso27001-lite",
    code: "ISO-10",
    title: "Maintain an inventory of information assets",
    description:
      "Identify, document, and maintain an inventory of all information assets — including hardware, software, data, and services — that are important to the organisation's information security.",
    plain_english:
      "Make a list of everything your business relies on for its information: laptops, servers, cloud services, databases, key spreadsheets, and paper files. You cannot protect what you do not know you have. A simple spreadsheet is a perfectly good starting point.",
    guidance:
      "Create an asset register spreadsheet with columns for: asset name, type (hardware/software/data/service), location, owner, classification level, and date added. Start with the most critical items — the systems and data that would cause the most damage if lost or compromised. Include cloud services like Microsoft 365, Google Workspace, accounting software, and CRM systems. Do not forget physical assets like filing cabinets with sensitive documents. Walk through each department or function to make sure nothing is missed. Review and update the register at least every six months and whenever new systems are introduced.",
    category: "Asset Management",
    effort_estimate: "half_day",
    sort_order: 10,
  },
  {
    id: "iso27001-lite-ISO-11",
    framework_slug: "iso27001-lite",
    code: "ISO-11",
    title: "Assign ownership for all information assets",
    description:
      "Assign a named owner for each identified information asset who is responsible for ensuring appropriate protection is maintained throughout the asset's lifecycle.",
    plain_english:
      "Every important asset needs a person who is responsible for it. The laptop fleet might be owned by IT, the CRM by the sales manager, and HR records by the HR lead. Ownership does not mean they do all the work — it means they make sure the right protections are in place and issues are addressed.",
    guidance:
      "For each entry in your asset register, assign a named individual as the owner. The owner should be someone with the authority and knowledge to make decisions about how the asset is used and protected. Document ownership in the asset register alongside the asset details. Owners are responsible for: ensuring access is appropriately restricted, reviewing who has access periodically, ensuring backups are in place where needed, and flagging when the asset is no longer needed. When an owner leaves or changes role, reassign ownership immediately. Review all asset ownership assignments during the annual policy review.",
    category: "Asset Management",
    effort_estimate: "quick_win",
    sort_order: 11,
  },
  {
    id: "iso27001-lite-ISO-12",
    framework_slug: "iso27001-lite",
    code: "ISO-12",
    title: "Define acceptable use rules for information assets",
    description:
      "Establish, document, and communicate rules for the acceptable use of information and other associated assets, including both company-owned and personal devices used for work purposes.",
    plain_english:
      "Write down the rules for how staff should use company equipment and data. Can they use work laptops for personal browsing? Are they allowed to store company files on personal USB drives? Can they install their own software? Having clear, written rules prevents misunderstandings and reduces risk.",
    guidance:
      "Draft an acceptable use policy covering: permitted use of company devices (work and limited personal use), rules around personal devices used for work (BYOD), restrictions on installing unapproved software, rules for using removable media (USB drives, external hard disks), expectations for internet and email use, and social media guidelines. Keep the language simple and provide examples of what is and is not acceptable. Have all staff sign the policy as part of onboarding. Include it in the employee handbook and make it easy to find on the intranet. Review it annually and update as technology and working practices change.",
    category: "Asset Management",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "iso27001-lite-ISO-13",
    framework_slug: "iso27001-lite",
    code: "ISO-13",
    title: "Classify information according to sensitivity",
    description:
      "Develop and implement an information classification scheme so that information is labelled and handled according to its sensitivity and the potential impact of unauthorised disclosure, modification, or loss.",
    plain_english:
      "Not all information is equally sensitive. A lunch menu is not the same as a client's financial records. Create a simple system — for example, Public, Internal, and Confidential — so staff know how to handle different types of information. This helps people make good decisions about sharing and storing data.",
    guidance:
      "Define three or four classification levels, such as: Public (freely shareable), Internal (for staff only, low impact if leaked), Confidential (significant harm if disclosed — e.g. customer personal data, financial records), and Restricted (severe harm — e.g. trade secrets, credentials). Provide clear examples for each level so staff can easily classify information. Define handling rules for each level: how it should be stored, shared, transmitted, and disposed of. For example, Confidential data must be encrypted at rest and in transit, and paper copies must be shredded. Label documents and folders with their classification where practical. Train staff on the scheme and include it in the acceptable use policy.",
    category: "Asset Management",
    effort_estimate: "half_day",
    sort_order: 13,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Access Control
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-14",
    framework_slug: "iso27001-lite",
    code: "ISO-14",
    title: "Establish an access control policy based on business requirements",
    description:
      "Define and enforce an access control policy based on business and security requirements, ensuring that access to information and systems is restricted to authorised users on a need-to-know basis.",
    plain_english:
      "People should only have access to the systems and data they actually need for their job. The receptionist does not need access to the payroll system, and the marketing team does not need admin rights on the server. Write down who should have access to what, and make 'least privilege' your default rule.",
    guidance:
      "Document an access control policy that states the principle of least privilege: users receive only the minimum access needed for their role. Define access levels for each key system (e.g. read-only, standard user, admin). Create a simple role-based access matrix mapping job roles to the systems and data they need. Require a formal request and approval process for granting access — even a short email trail is sufficient for a small business. Review all access rights when someone changes role or leaves. Conduct a full access review at least every six months to remove stale permissions.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 14,
  },
  {
    id: "iso27001-lite-ISO-15",
    framework_slug: "iso27001-lite",
    code: "ISO-15",
    title: "Manage user registration and de-registration for all systems",
    description:
      "Implement a formal user registration and de-registration process to enable the assignment and revocation of access rights across all information systems and services.",
    plain_english:
      "Have a clear process for setting up new users and, just as importantly, removing access when someone leaves. A checklist for starters and leavers ensures nothing is missed. Former employees who still have active accounts are one of the most common security gaps in small businesses.",
    guidance:
      "Create a joiner/mover/leaver checklist. For joiners: list every system that needs an account, who approves access, and what access level to grant. For leavers: list every system where access needs to be revoked, who collects company devices, and a deadline for completing all steps (ideally before or on the last working day). For movers (role changes): review and adjust access to match the new role, removing any permissions that are no longer needed. Assign responsibility for executing the checklist — typically IT or the line manager. Keep a log of all account creation and removal actions. Test the leaver process by auditing recently departed employees' accounts quarterly.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 15,
  },
  {
    id: "iso27001-lite-ISO-16",
    framework_slug: "iso27001-lite",
    code: "ISO-16",
    title: "Restrict and manage privileged access rights",
    description:
      "Control and restrict the allocation of privileged access rights (such as administrator accounts) through a formal authorisation process, and monitor their use.",
    plain_english:
      "Admin accounts can do serious damage if misused or compromised — they can delete data, install software, and change settings. Keep the number of admin accounts to an absolute minimum. Use separate accounts for admin work versus day-to-day tasks, and monitor what admin accounts are doing.",
    guidance:
      "Audit all systems to identify who currently holds administrator or elevated access. Remove admin rights from anyone who does not genuinely need them. Require administrators to use a separate admin account for privileged tasks — their everyday email and browsing should use a standard account. Require formal approval (documented via email or a ticket) before granting any new admin access. Enable logging on all admin actions so you can review what changes were made. Review privileged accounts quarterly and immediately revoke access when someone leaves or changes role. Where available, enable multi-factor authentication on all admin accounts as a priority.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 16,
  },
  {
    id: "iso27001-lite-ISO-17",
    framework_slug: "iso27001-lite",
    code: "ISO-17",
    title: "Enforce strong password management practices",
    description:
      "Implement a robust password management process including minimum complexity requirements, secure storage, and the use of multi-factor authentication where available.",
    plain_english:
      "Weak passwords are still one of the top ways attackers get in. Require strong, unique passwords for every system and encourage staff to use a password manager. Turn on multi-factor authentication (MFA) everywhere you can — especially email, cloud services, and VPNs. MFA alone stops the vast majority of account takeover attacks.",
    guidance:
      "Set a minimum password length of 12 characters and encourage passphrases (e.g. three or more random words). Do not require frequent password changes — this tends to lead to weaker passwords. Instead, require a change only when a compromise is suspected. Provide all staff with a company-approved password manager (e.g. 1Password, Bitwarden) and train them on how to use it. Enable MFA on all systems that support it, starting with email, cloud storage, VPN, and financial applications. Ban the reuse of passwords across different systems. Disable or change all default passwords on new hardware and software immediately upon deployment.",
    category: "Access Control",
    effort_estimate: "few_days",
    sort_order: 17,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Cryptography
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-18",
    framework_slug: "iso27001-lite",
    code: "ISO-18",
    title: "Define a policy on the use of cryptographic controls",
    description:
      "Develop and implement a policy on the use of cryptographic controls for the protection of information, specifying when encryption should be applied, what algorithms are acceptable, and how keys should be managed.",
    plain_english:
      "Decide where and how your business will use encryption. At a minimum, laptops should have full-disk encryption turned on, and sensitive data sent over the internet should be encrypted in transit (HTTPS, TLS). Write this down so it is consistent, not left to individual judgement.",
    guidance:
      "Draft a short cryptography policy covering: mandatory full-disk encryption on all laptops and portable devices (BitLocker for Windows, FileVault for Mac), encryption of sensitive data in transit using TLS 1.2 or higher, encryption at rest for databases and cloud storage containing confidential data, and approved encryption standards (e.g. AES-256 for data at rest, TLS 1.2+ for data in transit). Specify that obsolete protocols (SSL, TLS 1.0/1.1) must not be used. Address email encryption requirements for sending confidential information externally. Include the policy in your information security policy suite and review it annually.",
    category: "Cryptography",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "iso27001-lite-ISO-19",
    framework_slug: "iso27001-lite",
    code: "ISO-19",
    title: "Manage cryptographic keys securely throughout their lifecycle",
    description:
      "Establish processes for the generation, distribution, storage, rotation, and destruction of cryptographic keys to protect them from unauthorised access, loss, or compromise.",
    plain_english:
      "Encryption is only as strong as its keys. If someone gets hold of your encryption keys, they can unlock everything. Store keys securely, limit who can access them, rotate them periodically, and have a plan for what to do if a key is compromised.",
    guidance:
      "Identify all places where cryptographic keys are used in your business: disk encryption recovery keys, TLS/SSL certificates, API keys, database encryption keys, and SSH keys. Store encryption recovery keys (e.g. BitLocker recovery keys) in a secure, backed-up location separate from the encrypted devices — your identity provider's admin console or a secure vault. Limit access to key material to the minimum number of people necessary. Set expiry dates and rotation schedules for certificates and API keys — aim for at least annual rotation. Document a procedure for revoking and replacing keys if a compromise is suspected. Never store keys in plain text in code repositories, emails, or shared documents.",
    category: "Cryptography",
    effort_estimate: "few_days",
    sort_order: 19,
  },
  {
    id: "iso27001-lite-ISO-20",
    framework_slug: "iso27001-lite",
    code: "ISO-20",
    title: "Implement encryption for sensitive data at rest and in transit",
    description:
      "Apply encryption to sensitive information both when it is stored (at rest) and when it is transmitted (in transit) to protect against unauthorised access and interception.",
    plain_english:
      "Turn on encryption wherever sensitive data is stored or sent. Enable full-disk encryption on every laptop. Make sure your website and cloud services use HTTPS. Encrypt backups. If you send sensitive documents by email, use a secure file-sharing link rather than attaching them unprotected.",
    guidance:
      "Enable full-disk encryption on all company laptops and desktops: BitLocker on Windows (Pro/Enterprise editions) and FileVault on macOS. Verify that all company websites and web applications enforce HTTPS with valid TLS certificates. Check that your cloud services (email, file storage, CRM, accounting) encrypt data in transit and at rest — most reputable providers do this by default, but verify it in their security documentation. Encrypt backups, especially those stored offsite or in the cloud. When sharing sensitive files externally, use encrypted file-sharing services with password protection and expiry dates rather than plain email attachments. For databases containing confidential data, enable transparent data encryption (TDE) or equivalent.",
    category: "Cryptography",
    effort_estimate: "few_days",
    sort_order: 20,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Physical & Environmental Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-21",
    framework_slug: "iso27001-lite",
    code: "ISO-21",
    title: "Establish physical security perimeters and entry controls",
    description:
      "Define physical security perimeters around areas that contain sensitive information and information processing facilities, and control entry to these areas to ensure only authorised personnel have access.",
    plain_english:
      "Lock your doors — literally. Secure areas where servers, networking equipment, or sensitive documents are kept. Use locked doors, access cards, or key codes so that only the right people can enter. Visitors should be signed in and escorted. Even a small office benefits from basic physical security.",
    guidance:
      "Identify areas that need physical protection: server rooms or network cabinets, offices where sensitive documents are stored, and reception areas. Install locks on server rooms and cabinets — use keycard or combination locks where possible for better audit trails. Implement a visitor sign-in process: all visitors should be logged, issued a badge, and accompanied in secure areas. Ensure entry points are secured outside business hours. If you use a shared or co-working space, use lockable cabinets for sensitive equipment and documents. Review physical access lists regularly and remove former employees or contractors. Consider CCTV for high-value areas if the business warrants it.",
    category: "Physical & Environmental Security",
    effort_estimate: "few_days",
    sort_order: 21,
  },
  {
    id: "iso27001-lite-ISO-22",
    framework_slug: "iso27001-lite",
    code: "ISO-22",
    title: "Protect equipment from environmental threats and unauthorised access",
    description:
      "Protect information processing equipment from environmental hazards (power failures, fire, flooding) and unauthorised physical access to prevent damage, loss, or compromise.",
    plain_english:
      "Keep your servers, networking gear, and other critical equipment safe from both physical damage and tampering. Put equipment in a locked room, use surge protectors and UPS (uninterruptible power supplies), and make sure the room has adequate cooling and is not at risk of flooding.",
    guidance:
      "Place servers and network equipment in a dedicated, locked area — even a locked cupboard is better than an open office. Install an uninterruptible power supply (UPS) for critical equipment to protect against power surges and brief outages. Ensure adequate ventilation or air conditioning to prevent overheating. Keep equipment off the floor to reduce flood risk. Use cable locks for laptops in the office, especially in shared or open-plan spaces. Ensure fire extinguishers suitable for electrical equipment are nearby and staff know how to use them. Label cables and equipment for easy identification. If critical equipment is in a co-working space or third-party facility, verify the provider's physical security measures.",
    category: "Physical & Environmental Security",
    effort_estimate: "few_days",
    sort_order: 22,
  },
  {
    id: "iso27001-lite-ISO-23",
    framework_slug: "iso27001-lite",
    code: "ISO-23",
    title: "Securely dispose of or repurpose equipment containing data",
    description:
      "Ensure that all items of equipment containing storage media are verified to confirm that sensitive data has been securely erased or the media physically destroyed before disposal or re-use.",
    plain_english:
      "Before you throw out, sell, or give away old laptops, phones, hard drives, or printers, make sure all data has been completely wiped. Simply deleting files or formatting a drive is not enough — data can often be recovered. Use proper data destruction methods or engage a certified disposal service.",
    guidance:
      "Establish a disposal process: before any device leaves the business, all data must be securely erased. For hard drives (HDD), use a NIST-approved secure erase tool that overwrites the entire drive at least once, or physically destroy the drive. For solid-state drives (SSD), use the manufacturer's secure erase command or physical destruction — standard overwrite methods are less effective on SSDs. For mobile phones, perform a factory reset and verify the device is clean. For printers and copiers, clear internal storage before disposal — many modern devices store copies of printed documents. Keep a disposal log recording the device, serial number, disposal method, date, and who performed or witnessed the destruction. For large volumes, use a certified e-waste disposal company that provides certificates of destruction.",
    category: "Physical & Environmental Security",
    effort_estimate: "half_day",
    sort_order: 23,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Operations Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-24",
    framework_slug: "iso27001-lite",
    code: "ISO-24",
    title: "Document operating procedures for critical IT processes",
    description:
      "Document, maintain, and make available operating procedures for key IT activities such as backups, system monitoring, user account management, and incident response to ensure consistent and secure operations.",
    plain_english:
      "Write down the steps for your key IT tasks — how to run backups, how to set up a new user, how to check system health, and what to do if something breaks. If the one person who knows how to do something is on holiday or leaves the business, documented procedures keep things running.",
    guidance:
      "Identify your most critical and frequently performed IT procedures: daily backups, user account creation and removal, software updates, system monitoring, and incident response. For each one, write a step-by-step guide that someone with basic IT skills could follow. Include who is responsible, what tools or systems are involved, the expected outcome, and what to do if something goes wrong. Store procedures in a shared, accessible location — a wiki, shared drive, or printed folder. Review procedures at least annually and update them whenever systems or processes change. Test critical procedures (especially backup restoration and incident response) at least once a year to make sure they actually work.",
    category: "Operations Security",
    effort_estimate: "few_days",
    sort_order: 24,
  },
  {
    id: "iso27001-lite-ISO-25",
    framework_slug: "iso27001-lite",
    code: "ISO-25",
    title: "Manage changes to systems, networks, and applications",
    description:
      "Control changes to the organisation's information processing facilities, networks, and applications through a formal change management process to minimise the risk of disruption or security weaknesses.",
    plain_english:
      "Do not make changes to your IT systems on a whim. Before changing anything important — updating software, modifying firewall rules, migrating to a new service — plan it, test it if possible, and document what you did. That way, if something breaks, you can quickly figure out what changed and roll it back.",
    guidance:
      "Implement a simple change management process: before making a change, document what is being changed and why, assess the risk and potential impact, plan a rollback procedure in case things go wrong, and get approval from the system owner or manager. For critical systems, test changes in a non-production environment first where possible. After implementing the change, verify that everything works as expected and document the outcome. Keep a change log — a simple spreadsheet or shared document recording all changes, dates, who made them, and the result. This log is invaluable for troubleshooting and for auditors. Schedule changes outside peak business hours for critical systems.",
    category: "Operations Security",
    effort_estimate: "half_day",
    sort_order: 25,
  },
  {
    id: "iso27001-lite-ISO-26",
    framework_slug: "iso27001-lite",
    code: "ISO-26",
    title: "Monitor and manage system capacity to prevent outages",
    description:
      "Monitor the use of resources (storage, processing, bandwidth) and project future capacity needs to ensure that required system performance is maintained and outages due to resource exhaustion are prevented.",
    plain_english:
      "Keep an eye on how much storage, memory, and bandwidth your systems are using. Running out of disk space on a server can take your business offline. Set up alerts so you know before you hit a limit, and plan ahead for growth — especially if your business is scaling up.",
    guidance:
      "Identify your critical systems and their key resources: disk space on servers and cloud storage, email mailbox limits, database size limits, internet bandwidth, and cloud service quotas. Set up monitoring alerts at 80% capacity so you have time to act before hitting a limit. Most cloud providers (Microsoft 365, Google Workspace, AWS) have built-in dashboards and alerts — enable them. For on-premises servers, use free monitoring tools to track disk, CPU, and memory usage. Review capacity monthly and plan upgrades or cleanups before limits are reached. Archive or delete old data regularly to free up space. Factor capacity needs into budget planning — estimate growth based on hiring plans and business projections.",
    category: "Operations Security",
    effort_estimate: "half_day",
    sort_order: 26,
  },
  {
    id: "iso27001-lite-ISO-27",
    framework_slug: "iso27001-lite",
    code: "ISO-27",
    title: "Protect all systems against malware",
    description:
      "Implement and maintain anti-malware controls across all endpoints and servers, including regular signature updates, real-time scanning, and user awareness to prevent, detect, and recover from malware infections.",
    plain_english:
      "Install antivirus and anti-malware software on every computer in the business and keep it updated. Modern endpoint protection does more than just scan for viruses — it can detect ransomware, block malicious websites, and quarantine suspicious files. Combine this with training so staff know not to open dodgy attachments or click suspicious links.",
    guidance:
      "Deploy endpoint protection software on all company devices — Windows Defender (built into Windows 10/11) provides solid baseline protection at no extra cost. For better protection, consider a business-grade endpoint detection and response (EDR) solution. Ensure automatic updates are enabled so virus definitions are always current. Enable real-time scanning and scheduled full scans at least weekly. Configure email filtering to block or quarantine known malware attachments (e.g. executable files, macro-enabled documents). Block access to known malicious websites through DNS filtering or web proxy. Ensure that any removable media (USB drives) is scanned before use. Combine technical controls with user training — teach staff to recognise phishing emails, avoid downloading software from untrusted sources, and report any suspicious activity immediately.",
    category: "Operations Security",
    effort_estimate: "half_day",
    sort_order: 27,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Communications Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-28",
    framework_slug: "iso27001-lite",
    code: "ISO-28",
    title: "Manage and secure business networks",
    description:
      "Manage and control networks to protect information in systems and applications, including securing network infrastructure, monitoring traffic, and maintaining network documentation.",
    plain_english:
      "Your office network is the backbone of your IT. Secure it by changing default passwords on routers and switches, keeping firmware updated, using strong Wi-Fi encryption (WPA3 or WPA2), and restricting who can manage network equipment. If you use a managed service provider, make sure they follow these basics too.",
    guidance:
      "Change default administrator passwords on all network equipment (routers, switches, access points, firewalls) immediately upon deployment. Enable WPA3 (or at minimum WPA2-Enterprise) encryption on Wi-Fi networks. Keep firmware and software on network devices up to date — subscribe to vendor notifications for security patches. Restrict management access to network equipment to specific IP addresses or a dedicated management network. Enable logging on firewalls and critical network devices. Document your network layout — a simple diagram showing key components, IP ranges, and connections is sufficient. If using a managed service provider, include network security requirements in the contract and request regular security reports. Review firewall rules at least every six months and remove any that are no longer needed.",
    category: "Communications Security",
    effort_estimate: "few_days",
    sort_order: 28,
  },
  {
    id: "iso27001-lite-ISO-29",
    framework_slug: "iso27001-lite",
    code: "ISO-29",
    title: "Segregate networks to isolate critical systems and data",
    description:
      "Divide the organisation's network into separate segments or zones to control traffic flow, limit the blast radius of a security incident, and protect sensitive systems from general user traffic.",
    plain_english:
      "Do not put everything on one flat network. At a minimum, separate your guest Wi-Fi from your business network, and if possible, isolate critical systems (like servers or payment systems) on their own network segment. If an attacker compromises one part of your network, segregation stops them from easily reaching everything else.",
    guidance:
      "Start with the most impactful segregation: create a separate guest Wi-Fi network that cannot access internal resources. Most business routers support this out of the box. If you have servers or payment systems, place them on a separate VLAN (virtual LAN) with firewall rules controlling what can communicate with them. For businesses using cloud services, use the provider's network isolation features (e.g. AWS VPCs, Azure VNets). If your business handles payment card data, PCI DSS requires network segregation of the cardholder data environment. Document your network segments and the rules governing traffic between them. Review segregation rules when adding new systems or services. Even simple measures — like ensuring IoT devices (printers, cameras, smart TVs) are on a separate network — significantly reduce risk.",
    category: "Communications Security",
    effort_estimate: "few_days",
    sort_order: 29,
  },
  {
    id: "iso27001-lite-ISO-30",
    framework_slug: "iso27001-lite",
    code: "ISO-30",
    title: "Establish policies for secure information transfer",
    description:
      "Define and implement policies, procedures, and controls to protect the transfer of information through all types of communication channels, including electronic, physical, and verbal.",
    plain_english:
      "Have clear rules about how sensitive information can be shared — both inside and outside the business. Confidential data should not be emailed as unprotected attachments. Use secure file-sharing services, encrypted email, or password-protected documents. Also consider physical transfers — sensitive documents should not be left on the printer or sent by standard post without protection.",
    guidance:
      "Draft a short information transfer policy covering: approved methods for sharing confidential information (e.g. encrypted file-sharing links, secure portals, encrypted email), prohibited methods (e.g. personal email, unencrypted USB drives, public file-sharing services), requirements for large or bulk data transfers, and rules for physical document transfers. Provide staff with approved tools — for example, a company file-sharing platform with password protection and link expiry. Train staff on how to use these tools. Remind staff to verify the recipient before sending sensitive information — mis-addressed emails are a leading cause of data breaches. Include information transfer requirements in contracts with third parties who handle your data.",
    category: "Communications Security",
    effort_estimate: "half_day",
    sort_order: 30,
  },
  {
    id: "iso27001-lite-ISO-31",
    framework_slug: "iso27001-lite",
    code: "ISO-31",
    title: "Use confidentiality and non-disclosure agreements",
    description:
      "Identify, document, regularly review, and enforce confidentiality or non-disclosure agreement requirements that reflect the organisation's needs for the protection of information.",
    plain_english:
      "Use NDAs (non-disclosure agreements) or confidentiality clauses when sharing sensitive business information with contractors, suppliers, or partners. Your employment contracts should also include confidentiality obligations. This gives you legal protection if someone mishandles your information.",
    guidance:
      "Include a confidentiality clause in all employment contracts covering obligations during and after employment. For contractors, freelancers, and suppliers who will access sensitive information, require a signed NDA before granting access. Use a standard NDA template reviewed by a legal adviser — it should cover what information is confidential, obligations of the receiving party, duration of the obligation, and consequences of breach. Maintain a register of all active NDAs, including parties, dates, and expiry. Review NDAs annually and when contracts are renewed. Ensure NDAs are in place before sharing sensitive information — not after. For high-risk engagements, include specific data handling and destruction requirements in the NDA.",
    category: "Communications Security",
    effort_estimate: "half_day",
    sort_order: 31,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Incident Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "iso27001-lite-ISO-32",
    framework_slug: "iso27001-lite",
    code: "ISO-32",
    title: "Develop an incident management plan and assign responsibilities",
    description:
      "Establish and document an incident management plan that defines roles, responsibilities, procedures, and communication channels for detecting, reporting, assessing, and responding to information security incidents.",
    plain_english:
      "Have a written plan for what to do when a security incident happens — because eventually, something will happen. The plan should cover who does what, who to call, how to contain the problem, and how to communicate with staff and customers. Practise the plan so people know their roles before a real incident occurs.",
    guidance:
      "Create an incident response plan covering: definition of what constitutes an incident (e.g. malware infection, data breach, phishing success, system outage), an incident response team with named roles (incident lead, technical responder, communications lead), step-by-step procedures for each incident type, an escalation matrix showing when to involve senior management, legal, or external specialists, contact details for all relevant parties (IT support, cyber insurance, legal, regulators, law enforcement), communication templates for notifying staff, customers, and regulators, and evidence preservation guidelines. Keep the plan concise — aim for five to ten pages maximum. Store copies both digitally and in print (you may not have access to digital systems during an incident). Test the plan with a tabletop exercise at least annually — walk through a realistic scenario and identify gaps.",
    category: "Incident Management",
    effort_estimate: "few_days",
    sort_order: 32,
  },
  {
    id: "iso27001-lite-ISO-33",
    framework_slug: "iso27001-lite",
    code: "ISO-33",
    title: "Establish clear procedures for reporting security events",
    description:
      "Ensure that all employees, contractors, and third-party users are aware of their responsibility to report observed or suspected security events through defined reporting channels as quickly as possible.",
    plain_english:
      "Everyone in the business needs to know how to report a security concern — and they need to feel safe doing so. Whether it is a suspicious email, a lost laptop, or an unfamiliar person in the office, staff should know exactly who to tell and how. Make reporting easy and blame-free.",
    guidance:
      "Define a simple, easy-to-remember reporting process: tell staff to contact a specific person (e.g. IT lead, office manager) or use a specific channel (e.g. a dedicated email address like security@yourcompany.com or a Slack/Teams channel). Provide multiple reporting options so people can choose what is easiest for them. Clearly communicate that reporting mistakes (like clicking a phishing link) will not result in punishment — this is critical for getting timely reports. Include reporting procedures in the security awareness training and post reminders in common areas. Require third-party contractors to report incidents through a defined channel in their contracts. Acknowledge every report promptly so people know it was received and is being handled. Keep a log of all reported events, even those that turn out to be false alarms.",
    category: "Incident Management",
    effort_estimate: "half_day",
    sort_order: 33,
  },
  {
    id: "iso27001-lite-ISO-34",
    framework_slug: "iso27001-lite",
    code: "ISO-34",
    title: "Implement structured response and recovery procedures",
    description:
      "Establish documented procedures for responding to and recovering from information security incidents, including containment, eradication, recovery, and post-incident review activities.",
    plain_english:
      "When an incident happens, you need a step-by-step process: contain the damage, figure out what happened, fix it, recover your systems, and then review what went wrong so you can prevent it next time. Having this written down in advance prevents panic and ensures a methodical response.",
    guidance:
      "Structure your incident response into clear phases. Containment: isolate affected systems to stop the incident from spreading — disconnect compromised devices from the network, disable compromised accounts, and block malicious IP addresses. Eradication: identify and remove the root cause — remove malware, patch vulnerabilities, and reset compromised credentials. Recovery: restore systems from clean backups, verify that systems are functioning correctly, and monitor closely for recurrence. Post-incident review: conduct a review within one week of closing the incident. Document a timeline of the incident for each phase, actions taken, and who was involved. Assign a single incident coordinator who manages the response and keeps stakeholders informed. Preserve evidence — do not wipe or rebuild systems until you understand what happened and have captured logs and forensic data if needed.",
    category: "Incident Management",
    effort_estimate: "few_days",
    sort_order: 34,
  },
  {
    id: "iso27001-lite-ISO-35",
    framework_slug: "iso27001-lite",
    code: "ISO-35",
    title: "Learn from security incidents to improve controls",
    description:
      "Analyse information security incidents after resolution to identify root causes, lessons learned, and improvements to controls, procedures, or training that will reduce the likelihood or impact of future incidents.",
    plain_english:
      "After every security incident, no matter how small, take time to understand what happened and what you can do better. Did a phishing email get through because staff were not trained? Did a breach go undetected because there was no monitoring? Use each incident as a chance to strengthen your security.",
    guidance:
      "Conduct a post-incident review (also called a 'lessons learned' session) within one to two weeks of closing each significant incident. Involve everyone who participated in the response. Focus on: what happened and when (build a timeline), how the incident was detected, how effective the response was, what could have prevented the incident or reduced its impact, and specific actions to improve (e.g. additional training, new controls, process changes). Document findings and assign follow-up actions with owners and deadlines. Track these actions to completion. Share relevant lessons with all staff — anonymised if necessary — to raise awareness. Review incident trends quarterly: are you seeing repeated issues that indicate a systemic weakness? Feed findings into your risk register and control improvement plans. Use incidents as real-world case studies in security awareness training.",
    category: "Incident Management",
    effort_estimate: "half_day",
    sort_order: 35,
  },
];
