import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ──────────────────────────────────────────

export const NIST_CSF_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "nist-csf-lite",
  name: "NIST CSF Lite",
  description:
    "A simplified version of the NIST Cybersecurity Framework designed for small and medium businesses. Covers the five core functions: Identify, Protect, Detect, Respond, and Recover.",
  version: "2.0",
  region: "us" as const,
  regions_applicable: ["us", "ca", "global"] as Region[],
  category: "best_practice" as const,
  tier_required: "free" as const,
  sort_order: 40,
  metadata: {},
};

// ── Control Definitions ───────────────────────────────────────────

export const NIST_CSF_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────
  // Identify
  // ────────────────────────────────────────────────────────────────
  {
    id: "nist-csf-lite-NIST-01",
    framework_slug: "nist-csf-lite",
    code: "NIST-01",
    title: "Maintain an inventory of physical devices and systems",
    description:
      "The organisation must create and maintain a current inventory of all physical devices, hardware assets, and systems that connect to the network or process business data. This inventory forms the foundation for managing and protecting your technology environment.",
    plain_english:
      "Make a list of every computer, laptop, phone, printer, router, and server your business uses. You cannot protect what you do not know about, so keeping this list up to date is the first step to good security.",
    guidance:
      "1. Create a simple spreadsheet with columns for: device name, type (laptop, server, phone, etc.), serial number, operating system, assigned user, location, and purchase date. 2. Walk through your office and record every device you find, including network equipment like routers and switches. 3. Check with staff about any personal devices they use for work (BYOD). 4. Include cloud-hosted virtual machines and any IoT devices such as security cameras or smart TVs. 5. Assign someone to update this list whenever a new device is purchased or an old one is retired. 6. Review the full inventory at least quarterly to ensure it remains accurate.",
    category: "Identify",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "nist-csf-lite-NIST-02",
    framework_slug: "nist-csf-lite",
    code: "NIST-02",
    title: "Maintain an inventory of software and services",
    description:
      "The organisation must maintain a current inventory of all software applications, cloud services, and SaaS platforms used for business operations. This includes licensed software, free tools, and any shadow IT discovered during the inventory process.",
    plain_english:
      "Write down every piece of software and online service your business uses -- from your accounting app to the free PDF tool someone downloaded. Knowing what software you run helps you keep everything patched and licensed.",
    guidance:
      "1. Start with a spreadsheet listing: software or service name, vendor, version, licence type (paid, free, trial), number of users, and who manages it. 2. Check installed programs on company devices using Settings > Apps on Windows or the Applications folder on Mac. 3. Review browser bookmarks and password manager entries to find cloud services staff use regularly. 4. Ask each team member to list any tools they use for work that IT may not know about. 5. Categorise each entry as business-critical, important, or optional. 6. Review and update this inventory at least every six months and whenever a new tool is adopted.",
    category: "Identify",
    effort_estimate: "half_day",
    sort_order: 2,
  },
  {
    id: "nist-csf-lite-NIST-03",
    framework_slug: "nist-csf-lite",
    code: "NIST-03",
    title: "Identify and document business-critical processes",
    description:
      "The organisation must identify and document the key business processes that are essential for delivering products or services to customers. Understanding these processes and their technology dependencies is necessary for prioritising security efforts and planning disaster recovery.",
    plain_english:
      "Figure out which parts of your business absolutely must keep running -- like taking orders, paying staff, or communicating with customers. Once you know what matters most, you can focus your security efforts there first.",
    guidance:
      "1. List your core business activities (e.g. sales, invoicing, customer support, manufacturing, payroll). 2. For each activity, note the technology it depends on (e.g. invoicing depends on your accounting software, internet connection, and email). 3. Rank each process by how quickly it needs to be restored if it went down: immediately, within hours, within days, or can wait. 4. Identify who is responsible for each process and who can step in as a backup. 5. Use this information to prioritise which systems get the strongest security protections and backup schedules. 6. Review this document annually or whenever your business model changes significantly.",
    category: "Identify",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "nist-csf-lite-NIST-04",
    framework_slug: "nist-csf-lite",
    code: "NIST-04",
    title: "Establish cybersecurity roles and responsibilities",
    description:
      "The organisation must define and communicate who is responsible for cybersecurity activities, including day-to-day security tasks, incident response, and compliance oversight. Roles may be assigned to internal staff or an external IT provider.",
    plain_english:
      "Decide who in your business is in charge of security -- even if it is just one person wearing multiple hats or your IT provider. Everyone should know who to call when something seems wrong.",
    guidance:
      "1. Assign a cybersecurity lead -- this could be the business owner, an office manager, or your external IT provider. 2. Document what the cybersecurity lead is responsible for: monitoring alerts, managing patches, handling incidents, and maintaining compliance records. 3. If you use a managed IT provider, clarify in writing exactly which security tasks they handle and which remain your responsibility. 4. Make sure all staff know who to contact if they suspect a security issue. 5. Review these assignments at least annually and whenever staff or providers change.",
    category: "Identify",
    effort_estimate: "quick_win",
    sort_order: 4,
  },
  {
    id: "nist-csf-lite-NIST-05",
    framework_slug: "nist-csf-lite",
    code: "NIST-05",
    title: "Conduct a basic risk assessment",
    description:
      "The organisation must perform a risk assessment to identify the most significant cybersecurity threats and vulnerabilities facing the business. The assessment should consider the likelihood and potential impact of each risk and result in a prioritised list of actions.",
    plain_english:
      "Take some time to think about what could go wrong -- ransomware, a stolen laptop, a phishing scam -- and how badly it would hurt your business. This helps you focus your time and money on the biggest risks first.",
    guidance:
      "1. List the top threats relevant to your business (e.g. ransomware, phishing, data breach, hardware failure, insider threat, vendor compromise). 2. For each threat, rate the likelihood on a scale of 1 to 5 (1 = rare, 5 = almost certain) and the impact on a scale of 1 to 5 (1 = minor inconvenience, 5 = business-threatening). 3. Multiply likelihood by impact to get a risk score. Sort by highest score first. 4. For each high-priority risk, write down what controls you already have in place and what gaps remain. 5. Create a simple action plan to address the top three to five risks over the next quarter. 6. Repeat this assessment at least annually or after any significant incident or business change.",
    category: "Identify",
    effort_estimate: "few_days",
    sort_order: 5,
  },
  {
    id: "nist-csf-lite-NIST-06",
    framework_slug: "nist-csf-lite",
    code: "NIST-06",
    title: "Identify and classify sensitive data",
    description:
      "The organisation must identify where sensitive data is stored, processed, and transmitted. Sensitive data includes customer personal information, financial records, employee records, intellectual property, and any data subject to regulatory requirements.",
    plain_english:
      "Work out where your most important and sensitive information lives -- customer details, financial records, employee data, trade secrets. If you do not know where it is, you cannot protect it properly.",
    guidance:
      "1. List the types of sensitive data your business handles (e.g. customer names and addresses, credit card numbers, health information, employee payroll data, proprietary designs). 2. For each data type, note where it is stored (local file server, cloud drive, SaaS app, email, paper files). 3. Note who has access to each data type and whether that access is appropriate. 4. Classify data into at least two levels: sensitive (requires strong protection) and general (standard protection is fine). 5. Check whether any data is subject to specific regulations (e.g. privacy laws, PCI DSS for payment card data, HIPAA for health data). 6. Use this information to prioritise encryption, access controls, and backup for your most sensitive data first.",
    category: "Identify",
    effort_estimate: "half_day",
    sort_order: 6,
  },
  {
    id: "nist-csf-lite-NIST-07",
    framework_slug: "nist-csf-lite",
    code: "NIST-07",
    title: "Assess and document supply chain and vendor risks",
    description:
      "The organisation must identify key third-party vendors and service providers that have access to business systems or data, and assess the cybersecurity risks they introduce. Vendor risk management should be proportionate to the level of access and data each vendor handles.",
    plain_english:
      "Make a list of the outside companies that have access to your systems or data -- your IT provider, cloud software vendors, payment processor, and so on. If one of them gets hacked, it could affect your business too.",
    guidance:
      "1. List all vendors and service providers that access, store, or process your business data (e.g. IT managed services provider, cloud hosting, payroll provider, CRM vendor, payment processor). 2. For each vendor, note what data they can access and what level of system access they have. 3. Rank each vendor as high, medium, or low risk based on the sensitivity of the data they handle and the criticality of their service. 4. For high-risk vendors, ask about their security practices: Do they have certifications like SOC 2 or ISO 27001? Do they require MFA? How do they handle incidents? 5. Review vendor access at least annually and revoke access for vendors you no longer use. 6. Include a security clause in contracts with new vendors requiring them to notify you of any breach that may affect your data.",
    category: "Identify",
    effort_estimate: "few_days",
    sort_order: 7,
  },

  // ────────────────────────────────────────────────────────────────
  // Protect
  // ────────────────────────────────────────────────────────────────
  {
    id: "nist-csf-lite-NIST-08",
    framework_slug: "nist-csf-lite",
    code: "NIST-08",
    title: "Enforce multi-factor authentication on all critical accounts",
    description:
      "Multi-factor authentication (MFA) must be enabled on all business-critical accounts, including email, cloud services, VPN, remote access, and any account with administrative privileges. MFA significantly reduces the risk of account compromise from stolen or guessed passwords.",
    plain_english:
      "Turn on two-step login for every important account -- email, cloud apps, admin accounts, and remote access. Even if someone steals a password, they still cannot get in without the second step.",
    guidance:
      "1. Start with the highest-value targets: email accounts (Microsoft 365 or Google Workspace), cloud admin consoles, and any remote access tools (VPN, RDP gateways). 2. Enable MFA in each platform's admin or security settings and make it mandatory for all users, not optional. 3. Use an authenticator app (Microsoft Authenticator, Google Authenticator, or Authy) as the primary method; SMS is acceptable but less secure. 4. For admin accounts, consider hardware security keys (e.g. YubiKey) for the strongest protection. 5. Provide staff with clear setup instructions and a deadline to enrol. 6. Verify enrolment is complete by checking the admin dashboard for any users without MFA enabled.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 8,
  },
  {
    id: "nist-csf-lite-NIST-09",
    framework_slug: "nist-csf-lite",
    code: "NIST-09",
    title: "Implement least-privilege access controls",
    description:
      "Access to systems, data, and administrative functions must be granted based on the principle of least privilege, ensuring users only have the minimum access necessary to perform their job duties. Privileged accounts must be tightly controlled and regularly reviewed.",
    plain_english:
      "Only give people access to the systems and data they actually need for their job. Not everyone needs admin rights or access to every file. Keeping access tight limits the damage if an account is compromised.",
    guidance:
      "1. Review each staff member's access rights across your key systems (email, file shares, cloud apps, accounting software, CRM). 2. Remove access that is not needed for their current role -- for example, does every employee really need access to the finance folder? 3. Ensure admin accounts are limited to the few people who truly need them, and use separate standard accounts for daily work. 4. When someone changes role, update their access to reflect their new responsibilities. 5. Disable or remove accounts for anyone who has left the business on or before their last day. 6. Set a calendar reminder to review access rights at least every quarter.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 9,
  },
  {
    id: "nist-csf-lite-NIST-10",
    framework_slug: "nist-csf-lite",
    code: "NIST-10",
    title: "Deliver cybersecurity awareness training to all staff",
    description:
      "All employees must receive cybersecurity awareness training at onboarding and at least annually thereafter. Training should cover phishing identification, password hygiene, safe browsing, social engineering, and how to report suspected security incidents.",
    plain_english:
      "Train your team to spot scams, use strong passwords, and know what to do if something looks suspicious. People are often the weakest link in security, but good training turns them into your first line of defence.",
    guidance:
      "1. Choose a training platform suited to small businesses (e.g. KnowBe4 free tier, Curricula, or Microsoft's built-in attack simulation training). 2. Cover at least these topics: how to recognise phishing emails and suspicious links, creating and managing strong passwords, safe use of public Wi-Fi and personal devices, social engineering tactics (phone scams, impersonation), and how to report a suspected incident internally. 3. Keep sessions short (20-30 minutes) to maintain engagement. 4. Follow up with simulated phishing tests at least quarterly to reinforce the training. 5. Make security training part of the onboarding process for new hires. 6. Track completion rates and keep records as evidence of your training programme.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 10,
  },
  {
    id: "nist-csf-lite-NIST-11",
    framework_slug: "nist-csf-lite",
    code: "NIST-11",
    title: "Encrypt sensitive data at rest and in transit",
    description:
      "Sensitive business data must be encrypted both when stored on devices or servers (at rest) and when transmitted across networks (in transit). Encryption ensures that data remains unreadable to unauthorised parties even if it is intercepted or a device is stolen.",
    plain_english:
      "Scramble your sensitive data so that even if someone steals a laptop or intercepts a file, they cannot read it. Turn on full-disk encryption on all devices and make sure your websites and email use secure connections.",
    guidance:
      "1. Enable full-disk encryption on all laptops and workstations: BitLocker on Windows (Pro/Enterprise) and FileVault on macOS. 2. Store BitLocker and FileVault recovery keys in a central, secure location (Azure AD, your MDM, or a password manager). 3. Ensure your business website and web applications use HTTPS (TLS certificates). 4. Confirm that your email provider uses TLS for email transmission (most major providers like Microsoft 365 and Google Workspace do this by default). 5. For files shared externally that contain sensitive data, use encrypted zip files, password-protected PDFs, or a secure file sharing service. 6. Verify encryption settings on mobile devices through your MDM solution.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "nist-csf-lite-NIST-12",
    framework_slug: "nist-csf-lite",
    code: "NIST-12",
    title: "Establish and enforce a password policy",
    description:
      "The organisation must implement a password policy that requires strong, unique passwords for all business accounts. The policy should mandate minimum length, discourage password reuse, and encourage or require the use of a password manager.",
    plain_english:
      "Set clear rules for passwords: make them long (at least 12 characters), never reuse them across different accounts, and use a password manager so nobody has to memorise dozens of complicated passwords.",
    guidance:
      "1. Set a minimum password length of 12 characters for all business accounts. Longer is better; consider encouraging passphrases (e.g. three or four random words). 2. Enforce this in your identity provider (Azure AD, Google Workspace, Active Directory) through password policies. 3. Deploy a business password manager (e.g. 1Password, Bitwarden, Keeper) and train all staff to use it. 4. Prohibit password reuse across different services and sharing passwords via email, chat, or sticky notes. 5. Disable legacy password complexity rules that encourage predictable patterns (e.g. requiring exactly one uppercase and one symbol). Modern guidance favours length over complexity. 6. Combine this with MFA (NIST-08) so that passwords are only one layer of protection.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "nist-csf-lite-NIST-13",
    framework_slug: "nist-csf-lite",
    code: "NIST-13",
    title: "Apply security patches and updates promptly",
    description:
      "All operating systems, applications, and firmware must be kept up to date with the latest security patches. Critical patches must be applied within 14 days of release, and automatic updates should be enabled wherever feasible.",
    plain_english:
      "Keep everything updated -- your computers, phones, apps, and network equipment. When a security patch comes out, apply it quickly. Most attacks exploit known vulnerabilities that already have a fix available.",
    guidance:
      "1. Enable automatic updates for operating systems (Windows Update, macOS Software Update) on all devices. 2. Enable automatic updates for web browsers (Chrome, Edge, Firefox) and verify they are not disabled. 3. For business applications, subscribe to vendor security advisories and apply critical patches within 14 days. 4. Use a patch management tool if you have more than ten devices (e.g. Microsoft Intune, NinjaRMM, Automox) to centrally manage and track patching. 5. Do not forget firmware updates for routers, firewalls, printers, and other network equipment -- these are frequently overlooked. 6. Remove or replace any software or systems that have reached end of life and no longer receive security updates.",
    category: "Protect",
    effort_estimate: "half_day",
    sort_order: 13,
  },
  {
    id: "nist-csf-lite-NIST-14",
    framework_slug: "nist-csf-lite",
    code: "NIST-14",
    title: "Perform regular backups with offsite or immutable copies",
    description:
      "Business-critical data must be backed up on a regular automated schedule. At least one copy of backups must be stored offsite, offline, or in immutable cloud storage to ensure recoverability in the event of ransomware, hardware failure, or natural disaster.",
    plain_english:
      "Back up your important data every day, automatically. Keep at least one backup copy somewhere that ransomware cannot reach -- like a disconnected drive or a cloud service that locks files so they cannot be deleted.",
    guidance:
      "1. Identify your critical data: business files, databases, email, accounting data, CRM data, and any SaaS data not automatically retained. 2. Set up automated daily backups using a reliable backup solution (e.g. Veeam, Acronis, Backblaze for Business). 3. Follow the 3-2-1 rule: three copies of your data, on two different media types, with one stored offsite or offline. 4. Enable immutability or object lock on cloud backup storage (e.g. AWS S3 Object Lock, Azure Immutable Blob Storage) to prevent ransomware from encrypting or deleting backups. 5. Test backup restoration at least annually to verify data can be recovered completely and within an acceptable timeframe. 6. Monitor backup job results daily and investigate any failures immediately.",
    category: "Protect",
    effort_estimate: "few_days",
    sort_order: 14,
  },
  {
    id: "nist-csf-lite-NIST-15",
    framework_slug: "nist-csf-lite",
    code: "NIST-15",
    title: "Secure network perimeter with firewall and segmentation",
    description:
      "A properly configured firewall must protect the network perimeter, and the internal network should be segmented to limit lateral movement in the event of a breach. Guest and IoT devices must be isolated from business-critical systems.",
    plain_english:
      "Put a firewall between your business network and the internet, and do not put everything on one network. Separate your guest Wi-Fi, IoT devices, and servers so that if one area is compromised, an attacker cannot easily reach everything else.",
    guidance:
      "1. Ensure you have a business-grade firewall at the network perimeter (e.g. Fortinet, SonicWall, Ubiquiti, Meraki). Consumer-grade routers are not adequate. 2. Configure the firewall with a default-deny policy: block everything inbound and only allow traffic you explicitly need. 3. Create separate VLANs or network segments for: staff workstations, servers, guest Wi-Fi, and IoT devices. 4. Set firewall rules between segments so only necessary traffic flows between them. 5. Ensure no management interfaces (router admin panels, server RDP) are exposed to the internet. 6. Review firewall rules and segmentation at least every six months or after any network change.",
    category: "Protect",
    effort_estimate: "few_days",
    sort_order: 15,
  },

  // ────────────────────────────────────────────────────────────────
  // Detect
  // ────────────────────────────────────────────────────────────────
  {
    id: "nist-csf-lite-NIST-16",
    framework_slug: "nist-csf-lite",
    code: "NIST-16",
    title: "Deploy endpoint detection and response on all devices",
    description:
      "Every company-owned workstation, laptop, and server must run endpoint detection and response (EDR) or modern antivirus software that provides real-time threat detection, alerting, and response capabilities. The solution must be centrally managed.",
    plain_english:
      "Install security software on every computer and server that watches for threats in real time. Use a product with a central dashboard so you can see the health of all devices at a glance and act fast when something is detected.",
    guidance:
      "1. Choose an EDR or advanced antivirus product suitable for small businesses (e.g. Microsoft Defender for Business, SentinelOne, CrowdStrike Falcon Go, Bitdefender GravityZone). 2. Deploy the agent to every Windows, Mac, and Linux device the company owns. 3. Ensure real-time protection and cloud-based threat intelligence are enabled. 4. Configure alerts to be sent by email or to a messaging channel so someone is notified when a threat is detected. 5. Assign a person or IT provider responsible for reviewing alerts daily and responding to critical detections within one hour. 6. Run a monthly audit to confirm all devices are enrolled, reporting healthy, and receiving definition updates.",
    category: "Detect",
    effort_estimate: "few_days",
    sort_order: 16,
  },
  {
    id: "nist-csf-lite-NIST-17",
    framework_slug: "nist-csf-lite",
    code: "NIST-17",
    title: "Enable and centralise security logging",
    description:
      "Security-relevant logs from critical systems -- including authentication events, firewall logs, endpoint alerts, and cloud service audit logs -- must be enabled and collected in a central location for review and investigation.",
    plain_english:
      "Turn on security logs for your important systems and send them to one place. If something goes wrong, logs are your security camera footage -- they help you figure out what happened, when, and how.",
    guidance:
      "1. Enable audit logging on your identity provider (Azure AD sign-in logs, Google Workspace audit log). 2. Enable logging on your firewall and ensure logs are retained for at least 90 days. 3. Confirm that your endpoint protection solution is logging detections and response actions. 4. If you use cloud services (AWS, Azure, GCP), enable their audit and activity logging (e.g. AWS CloudTrail, Azure Activity Log). 5. Collect these logs in a central location -- this could be a SIEM product (e.g. Microsoft Sentinel, Wazuh) or even a dedicated log storage account if a full SIEM is beyond your budget. 6. Set up basic alerts for high-risk events: failed login attempts, admin account changes, firewall rule modifications, and new device enrolments.",
    category: "Detect",
    effort_estimate: "few_days",
    sort_order: 17,
  },
  {
    id: "nist-csf-lite-NIST-18",
    framework_slug: "nist-csf-lite",
    code: "NIST-18",
    title: "Monitor for unauthorised access attempts",
    description:
      "The organisation must actively monitor for signs of unauthorised access, including repeated failed login attempts, logins from unusual locations or times, and attempts to access resources outside a user's normal pattern.",
    plain_english:
      "Watch for warning signs that someone is trying to break in -- things like multiple failed password attempts, logins from strange locations, or someone accessing files they do not normally use. Set up alerts so you know right away.",
    guidance:
      "1. Enable sign-in risk alerts in your identity provider (Azure AD Identity Protection, Google Workspace security alerts). 2. Configure alerts for: more than five failed login attempts in a short period, logins from countries where you have no staff, logins outside normal business hours for sensitive accounts, and impossible travel events (logins from two distant locations within minutes). 3. Review these alerts daily -- assign an owner responsible for triage. 4. When an alert fires, follow a standard response: verify with the user whether the activity was legitimate, reset their password and MFA if it was not, and investigate the scope of any access. 5. Tune alert thresholds over the first few weeks to reduce false positives without missing real threats.",
    category: "Detect",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "nist-csf-lite-NIST-19",
    framework_slug: "nist-csf-lite",
    code: "NIST-19",
    title: "Monitor email for phishing and business email compromise",
    description:
      "The organisation must use email security tools to continuously monitor inbound and outbound email for phishing attempts, malware, and business email compromise (BEC) indicators such as spoofed addresses or unusual payment requests.",
    plain_english:
      "Use email filtering to automatically catch phishing emails and scams before they reach your staff. Also watch for signs that someone has taken over a real email account and is using it to trick people into sending money.",
    guidance:
      "1. Enable advanced phishing and malware protection in your email platform (Microsoft Defender for Office 365 or Google Workspace advanced protections). 2. Turn on safe links (time-of-click URL scanning) and safe attachments (sandboxing) if available. 3. Enable alerts for business email compromise indicators: emails from recently registered domains, display name spoofing of executives, and messages requesting wire transfers or payment changes. 4. Configure an external sender banner or warning tag so staff can easily identify emails from outside the organisation. 5. Review the email security quarantine regularly to release legitimate messages and learn from the types of threats being blocked. 6. Encourage staff to report suspicious emails using a built-in report button and recognise those who do.",
    category: "Detect",
    effort_estimate: "half_day",
    sort_order: 19,
  },
  {
    id: "nist-csf-lite-NIST-20",
    framework_slug: "nist-csf-lite",
    code: "NIST-20",
    title: "Scan for vulnerabilities on a regular schedule",
    description:
      "The organisation must conduct vulnerability scans of its network, systems, and web applications on a regular basis to identify security weaknesses before attackers can exploit them. Scans should be performed at least quarterly.",
    plain_english:
      "Run regular security scans on your network and systems to find weaknesses before the bad guys do. Think of it like a health check-up for your IT -- it catches problems early when they are easier to fix.",
    guidance:
      "1. Choose a vulnerability scanning tool appropriate for your size: free options include Nessus Essentials (up to 16 hosts) or OpenVAS; paid options include Qualys, Tenable, or Rapid7 InsightVM. 2. Run internal scans against all devices on your network at least quarterly. 3. If you have public-facing systems (websites, email servers, VPN endpoints), run external scans against your public IP addresses as well. 4. After each scan, review the results and prioritise critical and high-severity vulnerabilities for remediation within 14 days. 5. Track remediation progress and re-scan to verify fixes were effective. 6. Keep scan reports as evidence of your vulnerability management programme.",
    category: "Detect",
    effort_estimate: "half_day",
    sort_order: 20,
  },
  {
    id: "nist-csf-lite-NIST-21",
    framework_slug: "nist-csf-lite",
    code: "NIST-21",
    title: "Establish a process for staff to report security concerns",
    description:
      "The organisation must provide a clear, easy-to-use mechanism for all employees to report suspected security incidents, phishing emails, unusual system behaviour, or any other security concerns without fear of blame.",
    plain_english:
      "Make it easy and safe for your team to report anything suspicious -- a weird email, a pop-up, a missing device. The sooner someone speaks up, the sooner you can stop a problem from getting worse.",
    guidance:
      "1. Create a dedicated reporting channel: this could be an email alias (e.g. security@yourcompany.com), a shared Teams/Slack channel, or a button in your email client that reports phishing directly. 2. Communicate to all staff what to report: suspicious emails, unexpected pop-ups, lost or stolen devices, unusual system behaviour, or requests for sensitive information that feel off. 3. Emphasise that reporting is encouraged and there will be no blame for false alarms -- better to report something harmless than to stay silent about a real threat. 4. Ensure someone monitors the reporting channel and acknowledges reports within a few hours. 5. Include the reporting process in your onboarding and annual security training. 6. Track the number of reports received and share positive outcomes (e.g. a phishing email caught thanks to a staff report) to reinforce the behaviour.",
    category: "Detect",
    effort_estimate: "quick_win",
    sort_order: 21,
  },
  {
    id: "nist-csf-lite-NIST-22",
    framework_slug: "nist-csf-lite",
    code: "NIST-22",
    title: "Review detection capabilities and alert rules periodically",
    description:
      "The organisation must periodically review and test its detection tools, alert configurations, and monitoring processes to ensure they remain effective against current threats and are not generating excessive false positives.",
    plain_english:
      "Check that your security alarms are actually working every few months. Make sure alerts are not being ignored because there are too many false alarms, and that your tools are tuned to catch the threats that matter most.",
    guidance:
      "1. Schedule a quarterly review of all active security alerts and detection rules across your endpoint protection, email security, firewall, and identity provider. 2. Check alert volumes: if a particular alert fires hundreds of times a week, it may need tuning or it is being ignored -- both are problems. 3. Verify that critical alerts are reaching the right people and being acted on. Check response times for recent alerts. 4. Test at least one detection capability each quarter (e.g. send a test phishing email, run EICAR test files on endpoints, attempt a login from an unusual location). 5. Update detection rules based on new threat intelligence or incidents that occurred in your industry. 6. Document the review findings and any changes made to alert configurations.",
    category: "Detect",
    effort_estimate: "half_day",
    sort_order: 22,
  },

  // ────────────────────────────────────────────────────────────────
  // Respond
  // ────────────────────────────────────────────────────────────────
  {
    id: "nist-csf-lite-NIST-23",
    framework_slug: "nist-csf-lite",
    code: "NIST-23",
    title: "Create and maintain an incident response plan",
    description:
      "The organisation must have a documented incident response plan that outlines the steps to follow when a cybersecurity incident is detected, including containment, eradication, recovery, and communication procedures tailored to the business size and risk profile.",
    plain_english:
      "Write down a step-by-step plan for what to do when a cyber incident happens -- who does what, how to contain the damage, how to communicate with staff and customers, and how to get back to normal. Do not wait until a crisis to figure this out.",
    guidance:
      "1. Create a written incident response plan covering: how incidents are detected and reported, initial triage and severity classification (critical, high, medium, low), containment steps (e.g. isolate affected devices, disable compromised accounts), eradication steps (remove malware, patch vulnerabilities), recovery steps (restore from backups, verify systems are clean), and communication procedures (staff, customers, regulators, insurer). 2. Include a contact list with phone numbers for: your IT provider, cyber insurance broker, legal counsel, and law enforcement. 3. Define clear escalation criteria so staff know when to call in outside help. 4. Store the plan where it can be accessed even if your main systems are down (printed copy, personal phone, separate cloud account). 5. Review and update the plan at least annually.",
    category: "Respond",
    effort_estimate: "few_days",
    sort_order: 23,
  },
  {
    id: "nist-csf-lite-NIST-24",
    framework_slug: "nist-csf-lite",
    code: "NIST-24",
    title: "Define incident response roles and communication channels",
    description:
      "The incident response plan must assign clear roles and responsibilities to specific individuals and establish communication channels that will function during an incident, including out-of-band channels that do not depend on potentially compromised systems.",
    plain_english:
      "Make sure specific people know their job during a security incident -- who leads the response, who handles technical work, who talks to customers, and who contacts the insurer. Set up a way to communicate that does not rely on your regular email in case it is compromised.",
    guidance:
      "1. Assign these key roles: Incident Commander (leads the response and makes decisions), Technical Lead (performs containment and recovery -- often your IT provider), Communications Lead (notifies staff, customers, and stakeholders), and Executive Sponsor (authorises spending and strategic decisions). 2. Name a primary and backup person for each role. 3. Collect personal mobile numbers and non-business email addresses so you can reach people even if business systems are down. 4. Establish an out-of-band communication channel (e.g. a WhatsApp or Signal group, a personal email thread) for incident coordination. 5. Share the role assignments and communication plan with everyone involved. 6. Update the assignments whenever someone leaves or changes role.",
    category: "Respond",
    effort_estimate: "half_day",
    sort_order: 24,
  },
  {
    id: "nist-csf-lite-NIST-25",
    framework_slug: "nist-csf-lite",
    code: "NIST-25",
    title: "Establish containment procedures for common incident types",
    description:
      "The organisation must document specific containment procedures for the most likely incident types, such as ransomware, phishing compromise, data breach, and denial of service, so that responders can act quickly and decisively under pressure.",
    plain_english:
      "Write short checklists for the most likely types of attacks your business might face -- ransomware, a hacked email account, a data leak. When panic sets in, a clear checklist helps people do the right thing fast.",
    guidance:
      "1. Create a one-page containment checklist for each of the following common scenarios: ransomware (disconnect affected devices from the network immediately, do not pay the ransom without consulting your insurer, preserve evidence), compromised email account (reset password and MFA, review sent items and mail rules for signs of abuse, notify recipients of any fraudulent messages), data breach (identify what data was exposed, preserve logs, determine notification obligations), and stolen or lost device (remotely wipe or lock the device via MDM, change passwords for any accounts logged in on the device). 2. Keep the checklists short and action-oriented -- no more than ten steps each. 3. Store them alongside your incident response plan. 4. Walk through each checklist with the relevant team members so they know where to find it and what to do.",
    category: "Respond",
    effort_estimate: "half_day",
    sort_order: 25,
  },
  {
    id: "nist-csf-lite-NIST-26",
    framework_slug: "nist-csf-lite",
    code: "NIST-26",
    title: "Notify relevant parties during and after an incident",
    description:
      "The organisation must have pre-defined procedures for notifying internal stakeholders, customers, regulators, law enforcement, and the cyber insurance provider during and after a security incident, in compliance with applicable breach notification laws.",
    plain_english:
      "Know who you need to tell if a security incident happens and how quickly you need to tell them. This includes your staff, your insurer, affected customers, and possibly regulators or law enforcement depending on what happened.",
    guidance:
      "1. Identify your notification obligations: check whether your state or country has breach notification laws that specify deadlines (e.g. many US states require notification within 30-60 days; GDPR requires 72 hours for personal data breaches). 2. Prepare communication templates in advance: internal all-staff notification, customer notification letter, regulator notification form, and insurer claims notification. 3. Include your cyber insurance claims hotline number and policy number in the plan -- many policies require you to notify the insurer before engaging outside forensic investigators. 4. Determine who authorises external communications (typically the Executive Sponsor). 5. For law enforcement, identify the relevant contact: local police, the FBI's IC3 portal, or your country's equivalent. 6. Test the notification process during your annual tabletop exercise.",
    category: "Respond",
    effort_estimate: "half_day",
    sort_order: 26,
  },
  {
    id: "nist-csf-lite-NIST-27",
    framework_slug: "nist-csf-lite",
    code: "NIST-27",
    title: "Investigate and analyse incidents to determine root cause",
    description:
      "When a security incident occurs, the organisation must conduct an investigation to understand how the incident happened, what systems and data were affected, and what the root cause was, so that effective remediation and prevention measures can be implemented.",
    plain_english:
      "After a security incident, figure out what actually happened -- how did the attacker get in, what did they access, and why did your defences not stop it. Understanding the root cause is the only way to prevent it from happening again.",
    guidance:
      "1. Preserve evidence before making changes: take screenshots, save log files, and note the exact time events occurred. Do not wipe or rebuild systems until evidence has been collected. 2. Review relevant logs: authentication logs (who logged in, from where), email logs (what was sent or received), endpoint detection logs (what was blocked or allowed), and firewall logs (what traffic was permitted). 3. Determine the attack vector: was it a phishing email, an unpatched vulnerability, a compromised vendor, stolen credentials, or something else? 4. Assess the scope: which systems were affected, what data was accessed or exfiltrated, and how many users were impacted. 5. Document your findings in a written incident report. 6. If the incident exceeds your in-house capabilities, engage a professional incident response firm (your cyber insurance policy may cover this).",
    category: "Respond",
    effort_estimate: "few_days",
    sort_order: 27,
  },
  {
    id: "nist-csf-lite-NIST-28",
    framework_slug: "nist-csf-lite",
    code: "NIST-28",
    title: "Apply mitigations to prevent recurrence of incidents",
    description:
      "After investigating an incident, the organisation must implement specific mitigations to address the root cause and prevent the same type of incident from recurring. Mitigations should be tracked and verified for effectiveness.",
    plain_english:
      "Once you know how an incident happened, fix the weakness so it does not happen again. If someone got in through a phishing email, strengthen your email filtering and training. If it was an unpatched system, improve your patching process.",
    guidance:
      "1. Based on the incident investigation, create a list of specific remediation actions (e.g. patch the exploited vulnerability, reset compromised credentials, add a firewall rule, enable MFA on the affected service). 2. Assign each action to a responsible person with a clear deadline. 3. Implement the fixes and verify they are working (e.g. re-scan for the vulnerability, confirm the new rule is active). 4. Consider whether the mitigation should be applied more broadly (e.g. if one system was unpatched, check all systems for the same vulnerability). 5. Update your security controls, policies, or training based on lessons learned. 6. Track all remediation actions and their completion status in your incident report.",
    category: "Respond",
    effort_estimate: "few_days",
    sort_order: 28,
  },
  {
    id: "nist-csf-lite-NIST-29",
    framework_slug: "nist-csf-lite",
    code: "NIST-29",
    title: "Conduct a post-incident review and update the response plan",
    description:
      "After every significant security incident, the organisation must hold a post-incident review (lessons learned session) to evaluate the effectiveness of the response, identify areas for improvement, and update the incident response plan accordingly.",
    plain_english:
      "After an incident is resolved, sit down with the team and honestly review what went well and what did not. Use those lessons to update your plan so you handle the next incident even better.",
    guidance:
      "1. Schedule a post-incident review within one to two weeks of the incident being resolved, while details are still fresh. 2. Include everyone who played a role in the response: technical, communications, and executive staff. 3. Walk through the timeline of the incident from detection to resolution and discuss: What went well? What could have been done faster or better? Were there gaps in the plan, tools, or skills? Were communication channels effective? 4. Document the findings in a lessons-learned report. 5. Assign action items to address each improvement area, with owners and deadlines. 6. Update the incident response plan, containment checklists, and contact lists based on the lessons learned. Keep the updated plan accessible to all relevant staff.",
    category: "Respond",
    effort_estimate: "half_day",
    sort_order: 29,
  },

  // ────────────────────────────────────────────────────────────────
  // Recover
  // ────────────────────────────────────────────────────────────────
  {
    id: "nist-csf-lite-NIST-30",
    framework_slug: "nist-csf-lite",
    code: "NIST-30",
    title: "Develop and document a recovery plan for critical systems",
    description:
      "The organisation must maintain a documented recovery plan that outlines the steps required to restore critical business systems and data after a cybersecurity incident, hardware failure, or natural disaster, including defined recovery time and recovery point objectives.",
    plain_english:
      "Write down exactly how you would rebuild your most important systems if they were destroyed by a cyber attack or disaster. Include how long it should take and how much data loss is acceptable so you can plan your backups accordingly.",
    guidance:
      "1. For each critical system identified in NIST-03, document: the steps to restore it from backup or rebuild it from scratch, the recovery time objective (RTO -- how quickly it must be back online), and the recovery point objective (RPO -- how much data loss is acceptable, e.g. last 24 hours). 2. Include specific technical details: where the backups are stored, what credentials are needed, what order systems should be restored in (e.g. domain controller before file server), and any dependencies. 3. Identify who is responsible for executing each recovery step. 4. Store the recovery plan alongside your incident response plan in a location accessible even if main systems are down. 5. Test the plan at least annually by performing a recovery drill. 6. Update the plan whenever you add, remove, or significantly change a critical system.",
    category: "Recover",
    effort_estimate: "few_days",
    sort_order: 30,
  },
  {
    id: "nist-csf-lite-NIST-31",
    framework_slug: "nist-csf-lite",
    code: "NIST-31",
    title: "Test backup restoration at least annually",
    description:
      "The organisation must test the restoration of backup data at least once per year to verify that backups are complete, uncorrupted, and can be recovered within the defined recovery time objectives. Results must be documented.",
    plain_english:
      "A backup you have never tested is a backup you cannot trust. At least once a year, actually try restoring your critical data from backup to make sure everything works and nothing important is missing or corrupt.",
    guidance:
      "1. Schedule an annual backup restoration test -- add it to your calendar now. 2. Choose a meaningful test scenario: restore a full server image to a temporary virtual machine, recover a critical database to a test environment, or restore a set of important files from your immutable backup to a separate folder. 3. Time how long the restoration takes and compare it to your recovery time objective. 4. Verify the restored data is complete and usable: open files, check database integrity, confirm applications function correctly with the restored data. 5. Document the test: date performed, what was restored, time taken, issues encountered, and who performed it. 6. If the test reveals problems (corrupted data, slow restoration, missing files), fix the root cause and retest before signing off.",
    category: "Recover",
    effort_estimate: "half_day",
    sort_order: 31,
  },
  {
    id: "nist-csf-lite-NIST-32",
    framework_slug: "nist-csf-lite",
    code: "NIST-32",
    title: "Establish manual workarounds for critical business processes",
    description:
      "The organisation must identify and document manual workarounds or alternative procedures that allow critical business operations to continue while technology systems are being restored after an incident.",
    plain_english:
      "Figure out how your business would keep running if your computers were down for days. Could you take orders by phone? Process payments manually? Email customers from a personal account? Having these workarounds ready keeps your business alive during recovery.",
    guidance:
      "1. For each critical business process (from NIST-03), brainstorm how it could continue without your normal technology: Can orders be taken by phone or paper forms? Can invoices be created manually using a template on a personal laptop? Can customer communication happen via personal mobile phones or a separate email account? 2. Document each workaround with step-by-step instructions that any staff member could follow. 3. Identify what supplies or resources are needed for manual operations (e.g. printed price lists, paper receipt books, a personal hotspot for internet access). 4. Keep these workaround instructions with your recovery plan, accessible even if main systems are down. 5. Practice at least one manual workaround during your annual recovery drill.",
    category: "Recover",
    effort_estimate: "half_day",
    sort_order: 32,
  },
  {
    id: "nist-csf-lite-NIST-33",
    framework_slug: "nist-csf-lite",
    code: "NIST-33",
    title: "Communicate recovery status to stakeholders",
    description:
      "During recovery from a cybersecurity incident, the organisation must provide regular status updates to internal staff, customers, business partners, and other relevant stakeholders about the progress of restoration efforts and expected timelines.",
    plain_english:
      "While you are recovering from an incident, keep everyone in the loop -- your staff, your customers, and your partners. Regular updates reduce panic, maintain trust, and prevent people from making up their own stories about what happened.",
    guidance:
      "1. Prepare communication templates in advance for: internal staff updates, customer-facing status messages, business partner notifications, and social media or website status page updates. 2. During an incident, assign the Communications Lead to send updates at defined intervals (e.g. every four hours for a major incident, daily for ongoing recovery). 3. Be honest about what you know and do not know. Avoid speculation but provide realistic timelines for restoration. 4. Include what affected parties should do in the meantime (e.g. alternative contact methods, temporary manual processes). 5. When recovery is complete, send a final communication confirming normal operations have resumed and summarising what happened at an appropriate level of detail. 6. Review the effectiveness of recovery communications in your post-incident review.",
    category: "Recover",
    effort_estimate: "quick_win",
    sort_order: 33,
  },
  {
    id: "nist-csf-lite-NIST-34",
    framework_slug: "nist-csf-lite",
    code: "NIST-34",
    title: "Update recovery plans based on lessons learned",
    description:
      "After each incident or recovery drill, the organisation must review and update its recovery plans, procedures, and contact lists based on lessons learned to continuously improve recovery readiness and reduce future recovery times.",
    plain_english:
      "Every time you go through a real incident or practice drill, use what you learned to make your recovery plan better. Fix the gaps, update the contacts, and adjust the timelines based on real experience rather than guesswork.",
    guidance:
      "1. After every incident recovery or annual drill, hold a recovery-focused review session (this can be combined with the post-incident review in NIST-29). 2. Evaluate: Did we meet our recovery time objectives? Were the recovery steps accurate and complete? Were the right people available? Did we have the credentials and access needed? Were there any dependencies or steps we missed? 3. Update the recovery plan to address each gap or inaccuracy found. 4. Update contact lists, vendor information, and system details that may have changed. 5. If recovery took longer than expected, investigate whether you need better backups, more automation, or additional skills. 6. Share the updated plan with all responsible parties and confirm they have access to the latest version.",
    category: "Recover",
    effort_estimate: "half_day",
    sort_order: 34,
  },
  {
    id: "nist-csf-lite-NIST-35",
    framework_slug: "nist-csf-lite",
    code: "NIST-35",
    title: "Review and maintain cyber insurance coverage",
    description:
      "The organisation must review its cyber insurance policy at least annually to ensure coverage is adequate for its current risk profile, and that policy requirements (such as minimum security controls) are being met to avoid coverage denials during a claim.",
    plain_english:
      "Check your cyber insurance policy at least once a year to make sure it still fits your business. Insurers can deny claims if you are not meeting the security requirements in your policy, so make sure you know what is expected and that you are actually doing it.",
    guidance:
      "1. Review your cyber insurance policy annually, ideally a few months before renewal. 2. Check that the coverage limits are appropriate for your current business size and risk profile (consider revenue, data volume, and number of customers). 3. Understand what your policy requires you to have in place -- common requirements include MFA, endpoint protection, backups, and an incident response plan. 4. Verify that you are actually meeting all policy requirements; document evidence of each control. 5. Keep your broker's and insurer's contact information in your incident response plan so you can notify them quickly during an incident. 6. Discuss any changes to your business (new locations, services, data types) with your broker to ensure coverage remains adequate.",
    category: "Recover",
    effort_estimate: "half_day",
    sort_order: 35,
  },
];
