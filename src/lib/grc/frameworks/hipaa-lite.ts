import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const HIPAA_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "hipaa-lite",
  name: "HIPAA Lite",
  description:
    "A simplified HIPAA compliance framework for small healthcare organisations, clinics, and business associates. Covers the essential Security Rule safeguards and Breach Notification requirements.",
  version: "2024",
  region: "us" as const,
  regions_applicable: ["us"] as Region[],
  category: "regulatory" as const,
  tier_required: "free" as const,
  sort_order: 70,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const HIPAA_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────────
  // Category: Administrative Safeguards
  // ────────────────────────────────────────────────────────────────────
  {
    id: "hipaa-lite-HIPAA-01",
    framework_slug: "hipaa-lite",
    code: "HIPAA-01",
    title: "Conduct a security risk assessment of all systems that handle patient data",
    description:
      "Perform a thorough assessment of potential risks and vulnerabilities to the confidentiality, integrity, and availability of electronic protected health information (ePHI) held by the organisation. Document the findings and use them to drive security decisions.",
    plain_english:
      "Look at every place you store or handle patient information — your EHR system, email, file shares, even paper forms that get scanned — and ask 'what could go wrong here?' Write down the risks you find and rank them by how likely they are and how bad it would be. This is the foundation of your entire HIPAA programme.",
    guidance:
      "Use a simple spreadsheet or the free HHS Security Risk Assessment Tool (SRA Tool) to walk through each system that touches patient data. For each system, list what ePHI it holds, who can access it, and what threats exist (e.g. lost laptop, phishing email, disgruntled employee). Rate each risk as high, medium, or low based on likelihood and impact. Document your findings and create an action plan for anything rated medium or high. Repeat this assessment at least once a year or whenever you add a new system.",
    category: "Administrative Safeguards",
    effort_estimate: "few_days",
    sort_order: 1,
  },
  {
    id: "hipaa-lite-HIPAA-02",
    framework_slug: "hipaa-lite",
    code: "HIPAA-02",
    title: "Designate a Security Officer responsible for HIPAA compliance",
    description:
      "Assign a specific individual as the organisation's HIPAA Security Officer who is responsible for developing, implementing, and enforcing security policies and procedures. This person serves as the central point of contact for all security-related matters.",
    plain_english:
      "Pick one person to be in charge of HIPAA security. In a small clinic this is often the practice manager or office manager — it does not need to be a dedicated full-time role. This person makes sure policies exist, staff follow them, and someone is accountable when questions come up.",
    guidance:
      "Formally appoint the Security Officer in writing and communicate the appointment to all staff. Document the role's responsibilities: maintaining policies, coordinating training, managing risk assessments, handling incidents, and liaising with any business associates. Ensure the person has enough authority and time to carry out the role. If you are a sole practitioner, you are the Security Officer — document that fact. Review the appointment annually and update it if the person leaves or changes roles.",
    category: "Administrative Safeguards",
    effort_estimate: "quick_win",
    sort_order: 2,
  },
  {
    id: "hipaa-lite-HIPAA-03",
    framework_slug: "hipaa-lite",
    code: "HIPAA-03",
    title: "Implement workforce security clearance and access authorisation procedures",
    description:
      "Establish policies and procedures to ensure that all members of the workforce have appropriate access to electronic protected health information based on their role, and to prevent access by those who should not have it. This includes background checks where appropriate and role-based access decisions.",
    plain_english:
      "Before giving someone access to patient records, make sure they actually need it for their job. A receptionist might need to look up appointments but does not need to see clinical notes. When someone leaves or changes roles, remove or adjust their access the same day. If your state allows it, consider basic background checks for new hires who will handle sensitive data.",
    guidance:
      "Create a simple access matrix that maps each job role to the systems and data it needs. When onboarding a new employee, use this matrix to grant only the necessary permissions. Implement a checklist for offboarding that includes revoking all system access, collecting keys or badges, and disabling email accounts. Review access levels every six months to catch any drift. Document each access decision and keep records of who approved it.",
    category: "Administrative Safeguards",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "hipaa-lite-HIPAA-04",
    framework_slug: "hipaa-lite",
    code: "HIPAA-04",
    title: "Restrict access to ePHI based on job role and minimum necessary standard",
    description:
      "Implement policies that limit access to electronic protected health information to only those persons and software programmes that require access to perform their job functions, applying the minimum necessary standard to all access decisions.",
    plain_english:
      "People should only see the patient data they need to do their job — nothing more. Your billing clerk needs insurance details but not therapy notes. Your IT support person might need system access but should not browse patient charts. Set up your systems so that each person only sees what they need.",
    guidance:
      "Configure role-based access controls in your EHR and any other systems that store ePHI. Create at least three or four access tiers: clinical staff (full chart access), front desk (demographics and scheduling), billing (financial and insurance data), and admin/IT (system configuration without patient data access). Audit access logs quarterly to ensure people are only accessing records relevant to their role. Use your EHR's built-in audit reports or break-the-glass alerts to flag unusual access patterns.",
    category: "Administrative Safeguards",
    effort_estimate: "half_day",
    sort_order: 4,
  },
  {
    id: "hipaa-lite-HIPAA-05",
    framework_slug: "hipaa-lite",
    code: "HIPAA-05",
    title: "Deliver regular security awareness and HIPAA training to all staff",
    description:
      "Provide initial and ongoing security awareness training to all workforce members, covering HIPAA requirements, organisational security policies, common threats such as phishing, and procedures for reporting security incidents. Document all training and attendance.",
    plain_english:
      "Every person who works in your practice — doctors, nurses, reception staff, cleaners, even volunteers — needs to understand the basics of protecting patient data. Train everyone when they start, and then at least once a year after that. Cover the big stuff: do not share passwords, lock your screen, watch out for phishing emails, and know who to call if something goes wrong.",
    guidance:
      "Develop a short training programme (30 to 60 minutes) that covers: what ePHI is, why it matters, your key policies, how to spot phishing, password rules, physical security basics, and how to report an incident. Deliver training within 30 days of a new hire's start date and annually for all staff. Use a sign-in sheet or online learning platform to document attendance. Consider sending a brief quarterly reminder or simulated phishing email to keep awareness high. Keep all training records for at least six years.",
    category: "Administrative Safeguards",
    effort_estimate: "half_day",
    sort_order: 5,
  },
  {
    id: "hipaa-lite-HIPAA-06",
    framework_slug: "hipaa-lite",
    code: "HIPAA-06",
    title: "Establish security incident detection and response procedures",
    description:
      "Develop and implement policies and procedures to detect, report, respond to, and mitigate security incidents involving electronic protected health information. Define what constitutes a security incident and ensure all staff know how to report one.",
    plain_english:
      "Have a clear plan for what to do when something goes wrong — a lost laptop, a phishing email someone clicked, a suspicious login, or a ransomware attack. Everyone should know who to call and what steps to follow. Write it down and practise it so people are not guessing in a crisis.",
    guidance:
      "Create a one-page incident response plan that covers: (1) how to recognise an incident, (2) who to contact immediately (Security Officer, IT support, legal), (3) steps to contain the damage (disconnect a compromised device, reset passwords), (4) how to investigate and document what happened, (5) when and how to notify affected patients and HHS. Keep a simple incident log — even a shared document works — and record every incident regardless of size. Review the plan annually and after every real incident. Test the plan with a tabletop exercise at least once a year.",
    category: "Administrative Safeguards",
    effort_estimate: "half_day",
    sort_order: 6,
  },
  {
    id: "hipaa-lite-HIPAA-07",
    framework_slug: "hipaa-lite",
    code: "HIPAA-07",
    title: "Create and test a contingency plan for data backup and disaster recovery",
    description:
      "Establish and maintain a contingency plan that includes data backup procedures, disaster recovery procedures, and an emergency mode operation plan to ensure the availability of electronic protected health information during and after an emergency.",
    plain_english:
      "What happens if your server crashes, your office floods, or ransomware encrypts all your files? You need a plan to keep operating and get your data back. Back up patient data regularly, store backups somewhere safe (offsite or cloud), and test that you can actually restore from them.",
    guidance:
      "Implement automatic daily backups of all ePHI. Follow the 3-2-1 rule: three copies of your data, on two different types of media, with one copy stored offsite or in a HIPAA-compliant cloud service. Test a full restore from backup at least quarterly — do not just assume backups work. Document a disaster recovery plan covering: who is responsible, recovery time targets, how to operate in emergency mode (e.g. paper-based processes), and how to communicate with staff and patients during an outage. Review and update the plan annually.",
    category: "Administrative Safeguards",
    effort_estimate: "few_days",
    sort_order: 7,
  },
  {
    id: "hipaa-lite-HIPAA-08",
    framework_slug: "hipaa-lite",
    code: "HIPAA-08",
    title: "Perform periodic evaluations of security policies and controls",
    description:
      "Conduct periodic technical and non-technical evaluations of the organisation's security controls and policies to determine the extent to which they are implemented correctly and are effective in protecting electronic protected health information.",
    plain_english:
      "At least once a year, step back and honestly evaluate whether your security measures are actually working. Are people following the policies you wrote? Are your backups actually restorable? Has anything changed — new systems, new staff, new threats — that means you need to update your approach?",
    guidance:
      "Schedule an annual review that covers: (1) re-read all policies and check if they match current practice, (2) verify that the risk assessment is up to date, (3) review access logs and incident reports from the past year, (4) test a backup restore, (5) check that all staff training records are current, (6) verify that business associate agreements are in place for all vendors. Document findings and create action items for any gaps. Consider hiring an external consultant every two to three years for an independent evaluation, especially if you handle large volumes of patient data.",
    category: "Administrative Safeguards",
    effort_estimate: "few_days",
    sort_order: 8,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Physical Safeguards
  // ────────────────────────────────────────────────────────────────────
  {
    id: "hipaa-lite-HIPAA-09",
    framework_slug: "hipaa-lite",
    code: "HIPAA-09",
    title: "Implement facility access controls to protect areas where ePHI is stored",
    description:
      "Establish physical safeguards to limit access to the facilities and areas where electronic protected health information is stored or accessed. This includes controlling who can enter server rooms, records areas, and workstations that display patient data.",
    plain_english:
      "Lock the doors to rooms where servers, computers, or paper records containing patient information are kept. Not everyone who walks into your building should be able to wander into the server closet or the records room. Use locks, badge access, or sign-in sheets to control who goes where.",
    guidance:
      "Identify every area in your facility where ePHI is stored or accessible — server rooms, filing cabinets, workstations in treatment rooms, and check-in desks. Ensure server rooms and records storage areas have locked doors with access limited to authorised personnel. Use a visitor log for non-staff entering restricted areas. Position workstation screens so that patients and visitors cannot see them. If you share a building with other tenants, ensure your suite has its own access control. Review physical access permissions whenever staff change roles or leave the organisation.",
    category: "Physical Safeguards",
    effort_estimate: "half_day",
    sort_order: 9,
  },
  {
    id: "hipaa-lite-HIPAA-10",
    framework_slug: "hipaa-lite",
    code: "HIPAA-10",
    title: "Establish workstation use policies that protect patient data on screen",
    description:
      "Define policies governing the proper use of workstations that access electronic protected health information, including their physical location, how they should be used, and the procedures for securing them when unattended.",
    plain_english:
      "Set clear rules for how computers that show patient data should be used. Screens should face away from public areas, computers should lock automatically after a few minutes of inactivity, and staff should never walk away from an unlocked screen showing patient information.",
    guidance:
      "Write a short workstation use policy covering: screens must face away from patient or public view, computers must lock after five minutes of inactivity (or less), staff must manually lock screens (Windows key + L, or Ctrl + Command + Q on Mac) when stepping away, no personal web browsing on clinical workstations, and no unauthorised software installations. Position monitors at check-in desks so they are not visible to patients in the waiting room. Use privacy screens on laptops and workstations in shared or open areas. Include workstation rules in new-hire orientation.",
    category: "Physical Safeguards",
    effort_estimate: "quick_win",
    sort_order: 10,
  },
  {
    id: "hipaa-lite-HIPAA-11",
    framework_slug: "hipaa-lite",
    code: "HIPAA-11",
    title: "Physically secure all workstations and portable devices",
    description:
      "Implement physical security measures to protect workstations and portable devices from theft, tampering, and unauthorised access. This includes securing desktops, laptops, tablets, and any other devices that store or access electronic protected health information.",
    plain_english:
      "Make sure computers and devices cannot easily be stolen or tampered with. Desktop computers in treatment rooms should be secured to desks. Laptops should be locked in drawers or cabinets when not in use. Tablets used for patient intake should be tracked and stored securely overnight.",
    guidance:
      "Use cable locks to secure desktop computers and docking stations to desks or furniture. Store laptops and tablets in a locked cabinet or drawer at the end of each day. Enable full-disk encryption on all portable devices so that data is protected even if the device is stolen. Implement remote wipe capability on all mobile devices and laptops. Maintain a log of which portable devices are assigned to which staff member. Report any lost or stolen device to the Security Officer immediately — treat it as a potential breach until proven otherwise.",
    category: "Physical Safeguards",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "hipaa-lite-HIPAA-12",
    framework_slug: "hipaa-lite",
    code: "HIPAA-12",
    title: "Control the movement and receipt of devices and electronic media containing ePHI",
    description:
      "Implement policies governing the receipt, transfer, removal, and disposal of electronic media and hardware that contain electronic protected health information, including USB drives, external hard drives, backup tapes, and decommissioned computers.",
    plain_english:
      "Keep track of any device or storage media that has patient data on it — USB drives, external hard drives, old computers, even photocopier hard drives. Know where they are, who has them, and what happens when you no longer need them. Never just throw a device with patient data in the rubbish bin.",
    guidance:
      "Maintain a log of all electronic media that contains or has contained ePHI. Before moving any device or media offsite (e.g. sending a laptop for repair, moving to a new office), ensure the data is encrypted or securely wiped. When receiving new equipment, record it in your asset inventory before loading any ePHI. When transferring devices between staff, update the assignment log. For devices being returned to a vendor or leasing company, verify that all ePHI has been removed using a certified data destruction method and obtain a certificate of destruction.",
    category: "Physical Safeguards",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "hipaa-lite-HIPAA-13",
    framework_slug: "hipaa-lite",
    code: "HIPAA-13",
    title: "Securely dispose of devices and media containing patient data",
    description:
      "Implement procedures for the final disposal of electronic protected health information and the hardware or electronic media on which it is stored. Ensure that ePHI cannot be recovered from disposed media through degaussing, destruction, or certified wiping.",
    plain_english:
      "When you are done with a computer, hard drive, USB stick, or any other device that had patient data on it, destroy the data properly before disposing of it. Simply deleting files is not enough — the data can be recovered. Either physically destroy the drive, use professional data-wiping software, or hire a certified disposal service.",
    guidance:
      "Establish a disposal procedure that specifies approved methods: certified data wiping using software that meets NIST 800-88 guidelines, degaussing for magnetic media, or physical destruction (shredding, drilling, crushing) for drives that cannot be wiped. Use a certified e-waste or data destruction vendor and obtain a certificate of destruction for each item. Maintain a disposal log recording the device type, serial number, disposal method, date, and who performed or verified the destruction. Apply the same procedures to photocopiers and printers with internal hard drives when they are returned or decommissioned. Never donate or recycle a device without first verifying that all ePHI has been permanently removed.",
    category: "Physical Safeguards",
    effort_estimate: "half_day",
    sort_order: 13,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Technical Safeguards
  // ────────────────────────────────────────────────────────────────────
  {
    id: "hipaa-lite-HIPAA-14",
    framework_slug: "hipaa-lite",
    code: "HIPAA-14",
    title: "Implement access controls to restrict ePHI to authorised users",
    description:
      "Deploy technical mechanisms to control access to electronic protected health information, ensuring that only authorised individuals and software programmes can access data based on their assigned permissions and roles.",
    plain_english:
      "Set up your systems so that only the right people can get in. This means proper user accounts, strong passwords, and access controls in your EHR and file systems. No shared logins, no sticky notes with passwords on monitors, and no generic 'admin' accounts that everyone uses.",
    guidance:
      "Configure your EHR, file servers, and cloud services with individual named accounts for every user — never allow shared or generic accounts. Enforce a minimum password length of 12 characters and encourage the use of passphrases. Enable multi-factor authentication on all systems that support it, especially for remote access and cloud services. Set up role-based access so that users can only reach the data they need. Disable or delete accounts for terminated staff on the same day they leave. Review all active accounts and their permissions at least every six months.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 14,
  },
  {
    id: "hipaa-lite-HIPAA-15",
    framework_slug: "hipaa-lite",
    code: "HIPAA-15",
    title: "Enable audit logging on all systems that store or process ePHI",
    description:
      "Implement hardware, software, and procedural mechanisms to record and examine access and activity in information systems that contain or use electronic protected health information. Maintain audit logs and review them regularly for suspicious activity.",
    plain_english:
      "Turn on logging so you can see who accessed what patient data and when. If something goes wrong — a breach, a nosy employee, a mistake — you need a trail of evidence. Most EHR systems have this built in; you just need to make sure it is switched on and that someone actually looks at the logs.",
    guidance:
      "Enable audit logging in your EHR system, email platform, file servers, and any cloud services that handle ePHI. At a minimum, logs should capture: user ID, date and time of access, what data was accessed or modified, and whether the action succeeded or failed. Store logs for at least six years (the HIPAA retention requirement). Protect logs from tampering by restricting write access and backing them up separately. Assign someone to review logs at least monthly, looking for: access outside normal hours, excessive record access, access by former employees, and failed login attempts. Use your EHR's built-in reporting features to generate regular access reports.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 15,
  },
  {
    id: "hipaa-lite-HIPAA-16",
    framework_slug: "hipaa-lite",
    code: "HIPAA-16",
    title: "Implement controls to protect the integrity of ePHI",
    description:
      "Put in place electronic measures to confirm that electronic protected health information has not been improperly altered or destroyed. Implement mechanisms to detect unauthorised changes to data and to protect against corruption.",
    plain_english:
      "Make sure patient data cannot be changed or deleted without you knowing about it. This means using systems that track edits (so you can see what was changed, by whom, and when), keeping reliable backups, and protecting databases from corruption or tampering.",
    guidance:
      "Use an EHR system that maintains a full audit trail of all changes to patient records, including who made the change and when. Do not allow direct database edits — all changes should go through the application. Enable file integrity monitoring on servers that store ePHI if your IT setup supports it. Implement daily automated backups with integrity verification (checksums) to detect corruption. Configure your antivirus and endpoint protection to prevent malware that could alter or encrypt files. Test data restores quarterly to confirm that backed-up data is intact and usable.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 16,
  },
  {
    id: "hipaa-lite-HIPAA-17",
    framework_slug: "hipaa-lite",
    code: "HIPAA-17",
    title: "Require unique user identification for every person accessing ePHI",
    description:
      "Assign a unique user identifier (user name or number) to each workforce member who accesses electronic protected health information, enabling individual accountability and accurate audit trails.",
    plain_english:
      "Every single person who logs into a system with patient data must have their own username and password. No sharing accounts, no 'front desk' logins, no passing around a single password. If you cannot tell who did what in the system, you cannot hold anyone accountable or investigate a problem.",
    guidance:
      "Create individual user accounts for every staff member in every system that handles ePHI — your EHR, email, file shares, and cloud services. Use a consistent naming convention (e.g. first initial + last name) to make management easier. Never create shared or generic accounts such as 'reception' or 'nurse1'. If a system has a limited number of licences, purchase enough for all users rather than sharing credentials. When staff leave, disable their unique account immediately. Maintain a master list of all user accounts mapped to the individuals they belong to.",
    category: "Technical Safeguards",
    effort_estimate: "quick_win",
    sort_order: 17,
  },
  {
    id: "hipaa-lite-HIPAA-18",
    framework_slug: "hipaa-lite",
    code: "HIPAA-18",
    title: "Verify the identity of users before granting access to ePHI systems",
    description:
      "Implement authentication mechanisms to verify that a person or entity seeking access to electronic protected health information is who they claim to be. This goes beyond a simple password to include stronger authentication methods.",
    plain_english:
      "Before someone can see patient data, make sure they are who they say they are. A password alone is the minimum — adding a second factor like a code from a phone app or a hardware token makes it much harder for someone to break in with a stolen password.",
    guidance:
      "Enforce multi-factor authentication (MFA) on all systems that hold ePHI, starting with remote access, cloud EHR systems, and email. Use a reputable authenticator app (such as Microsoft Authenticator, Google Authenticator, or Duo) rather than SMS codes where possible. Require MFA for all administrative accounts without exception. For on-site systems where MFA is not practical, enforce strong passwords (at least 12 characters) and implement account lockout after five failed attempts. Educate staff on why MFA matters and how to use it. Review authentication settings whenever you add a new system or vendor.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "hipaa-lite-HIPAA-19",
    framework_slug: "hipaa-lite",
    code: "HIPAA-19",
    title: "Protect ePHI transmitted over electronic networks with encryption",
    description:
      "Implement technical security measures to guard against unauthorised access to electronic protected health information that is being transmitted over electronic communication networks, including the internet, email, and wireless connections.",
    plain_english:
      "Whenever patient data travels over a network — whether it is an email to a specialist, a connection to your cloud EHR, or data syncing between offices — it must be encrypted so that no one can intercept and read it in transit. Think of encryption as a sealed envelope versus a postcard.",
    guidance:
      "Ensure all web-based access to systems containing ePHI uses HTTPS (TLS 1.2 or higher). Configure your email system to use TLS for server-to-server connections and use encrypted email or a secure patient portal for sending ePHI to patients or other providers. When staff work remotely, require a VPN or use a cloud service that encrypts all connections by default. Secure your office Wi-Fi with WPA3 (or WPA2 at minimum) and a strong password. Disable unencrypted protocols such as plain FTP or HTTP for any system that handles patient data. Verify encryption settings whenever you set up a new vendor connection or integration.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 19,
  },
  {
    id: "hipaa-lite-HIPAA-20",
    framework_slug: "hipaa-lite",
    code: "HIPAA-20",
    title: "Encrypt ePHI stored on all devices and media",
    description:
      "Implement a mechanism to encrypt electronic protected health information at rest on all devices, workstations, servers, and removable media. While encryption at rest is addressable under HIPAA, it is considered essential for small organisations due to the high risk of device theft or loss.",
    plain_english:
      "Encrypt the hard drives on every laptop, desktop, and server that holds patient data. That way, if a device is lost or stolen, the data on it is unreadable without the encryption key. This is one of the most important things you can do — and it can also give you a safe harbour from breach notification if a device is stolen.",
    guidance:
      "Enable full-disk encryption on all computers: BitLocker on Windows, FileVault on Mac, and LUKS on Linux. Ensure encryption is turned on before any ePHI is stored on the device. For servers, use the operating system's built-in encryption or your cloud provider's encryption-at-rest feature. Encrypt any USB drives or external hard drives used for backups or data transfer — or better yet, prohibit the use of unencrypted removable media entirely. Store encryption recovery keys securely and separately from the devices they protect. Document your encryption status for each device in your asset inventory. Remember: if an encrypted device is lost or stolen, HIPAA treats it differently from an unencrypted one for breach notification purposes.",
    category: "Technical Safeguards",
    effort_estimate: "half_day",
    sort_order: 20,
  },
  {
    id: "hipaa-lite-HIPAA-21",
    framework_slug: "hipaa-lite",
    code: "HIPAA-21",
    title: "Configure automatic logoff on all systems that access ePHI",
    description:
      "Implement electronic procedures that terminate an electronic session after a predetermined time of inactivity, preventing unauthorised users from accessing electronic protected health information on an unattended workstation.",
    plain_english:
      "Set your computers and applications to lock or log out automatically after a short period of inactivity. If a nurse walks away from a workstation and forgets to lock the screen, the system should do it for them within a few minutes. This prevents the next person who walks by from seeing or accessing patient data.",
    guidance:
      "Configure all workstations to lock the screen after no more than five minutes of inactivity. Set your EHR application to require re-authentication after 10 to 15 minutes of inactivity (check your EHR vendor's recommendations). For workstations in high-traffic areas like reception desks or treatment rooms, consider a shorter timeout of two to three minutes. Configure mobile devices to lock after one to two minutes of inactivity. Apply these settings through group policy (Windows), configuration profiles (Mac), or mobile device management (MDM) so that individual users cannot override them. Test the settings on each workstation to confirm they are working correctly.",
    category: "Technical Safeguards",
    effort_estimate: "quick_win",
    sort_order: 21,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Breach Notification
  // ────────────────────────────────────────────────────────────────────
  {
    id: "hipaa-lite-HIPAA-22",
    framework_slug: "hipaa-lite",
    code: "HIPAA-22",
    title: "Establish a breach risk assessment process to evaluate security incidents",
    description:
      "Develop a documented process to assess whether a security incident constitutes a breach of unsecured protected health information under HIPAA. Apply the four-factor risk assessment to determine the probability that the data has been compromised.",
    plain_english:
      "Not every security incident is a breach, but you need a consistent way to figure out which ones are. When something happens — a misdirected fax, a lost phone, a hacking attempt — evaluate it using HIPAA's four-factor test to decide whether you need to notify patients and the government.",
    guidance:
      "Document a breach risk assessment procedure that evaluates each incident against the four factors required by the HIPAA Breach Notification Rule: (1) the nature and extent of the ePHI involved, (2) who improperly accessed or received the ePHI, (3) whether the ePHI was actually viewed or acquired, and (4) the extent to which the risk has been mitigated. Create a simple assessment template or checklist that your Security Officer can complete for each incident. If the assessment determines a low probability of compromise, document the reasoning thoroughly and retain it. If the assessment cannot rule out compromise, treat it as a reportable breach. Consult legal counsel for borderline cases. Retain all breach risk assessments for at least six years.",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 22,
  },
  {
    id: "hipaa-lite-HIPAA-23",
    framework_slug: "hipaa-lite",
    code: "HIPAA-23",
    title: "Notify affected individuals within 60 days of discovering a breach",
    description:
      "Establish procedures to notify each individual whose unsecured protected health information has been or is reasonably believed to have been accessed, acquired, used, or disclosed as a result of a breach. Notification must occur without unreasonable delay and no later than 60 calendar days from discovery.",
    plain_english:
      "If patient data is breached, you must tell the affected patients within 60 days. The notification must include specific information: what happened, what data was involved, what you are doing about it, and what they can do to protect themselves. Have a template ready so you are not scrambling to write one during a crisis.",
    guidance:
      "Prepare a breach notification letter template in advance that includes all required elements: a description of the breach, the types of information involved, steps individuals should take to protect themselves, what your organisation is doing in response, and contact information for questions. Send notifications by first-class mail to the last known address of each affected individual. If you have email consent, you may use email as well. For breaches affecting more than 500 residents of a single state, you must also notify prominent local media. If contact information is insufficient for 10 or more individuals, post a notice on your website for 90 days or provide notice through major print or broadcast media. Start the notification process as soon as the breach is confirmed — do not wait until day 59.",
    category: "Breach Notification",
    effort_estimate: "few_days",
    sort_order: 23,
  },
  {
    id: "hipaa-lite-HIPAA-24",
    framework_slug: "hipaa-lite",
    code: "HIPAA-24",
    title: "Report breaches to the HHS Office for Civil Rights as required",
    description:
      "Establish procedures to report breaches of unsecured protected health information to the U.S. Department of Health and Human Services (HHS) Secretary through the Office for Civil Rights (OCR) breach reporting portal. Reporting timelines differ based on the number of individuals affected.",
    plain_english:
      "In addition to telling patients, you must report the breach to the federal government. If fewer than 500 people are affected, you can report it in an annual log due within 60 days of the end of the calendar year. If 500 or more people are affected, you must report it within 60 days of discovery — and the breach will be posted publicly on the HHS 'Wall of Shame.'",
    guidance:
      "Bookmark the HHS Breach Reporting Portal and ensure your Security Officer knows how to use it. For breaches affecting fewer than 500 individuals, maintain a log throughout the year and submit all entries through the portal no later than 60 days after the end of the calendar year in which they were discovered. For breaches affecting 500 or more individuals, submit the report through the portal within 60 days of discovery — this is a firm deadline. The report must include: the nature of the ePHI involved, the number of individuals affected, a description of the breach, steps taken in response, and contact details. Prepare the report content during your breach risk assessment so it is ready to submit quickly. Have your Security Officer and legal counsel review the report before submission.",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 24,
  },
  {
    id: "hipaa-lite-HIPAA-25",
    framework_slug: "hipaa-lite",
    code: "HIPAA-25",
    title: "Maintain a breach notification log and retain all documentation",
    description:
      "Maintain detailed records of all security incidents, breach risk assessments, breach notifications, and related correspondence. Retain all breach-related documentation for a minimum of six years as required by the HIPAA administrative simplification rules.",
    plain_english:
      "Keep a written record of every security incident and breach, including the ones that turned out not to be reportable. Document what happened, what you did about it, and all the notifications you sent. Store these records for at least six years — if HHS audits you, this is exactly what they will ask for.",
    guidance:
      "Create a breach and incident log (a spreadsheet is fine for small organisations) that captures: incident date, discovery date, description, individuals affected, type of ePHI involved, breach risk assessment results, notification actions taken (dates of patient notifications, HHS report submission), and corrective actions implemented. For each entry, link to or attach supporting documents: risk assessment worksheets, copies of notification letters, screenshots of portal submissions, and internal investigation notes. Store the log and supporting documents in a secure location with restricted access. Set a retention schedule of six years from the date of creation or the date the policy was last in effect, whichever is later. Back up breach documentation separately from regular operational backups to ensure it is never accidentally deleted.",
    category: "Breach Notification",
    effort_estimate: "half_day",
    sort_order: 25,
  },
];
