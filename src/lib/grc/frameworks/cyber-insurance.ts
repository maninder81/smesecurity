import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ──────────────────────────────────────────

export const CYBER_INSURANCE_FRAMEWORK: FrameworkDefinition = {
  slug: "cyber-insurance-readiness",
  name: "Cyber Insurance Readiness",
  description:
    "Prepare your business for cyber insurance applications and renewals. Covers the key security controls that insurers evaluate when underwriting cyber policies.",
  version: "2024",
  region: "global" as const,
  regions_applicable: ["global"] as Region[],
  category: "insurance" as const,
  tier_required: "free" as const,
  sort_order: 30,
  metadata: {},
};

// ── Control Definitions ───────────────────────────────────────────

export const CYBER_INSURANCE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────
  // Access Controls
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-01",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-01",
    title: "MFA is enabled for all email accounts",
    description:
      "Multi-factor authentication (MFA) must be activated on every business email account to prevent unauthorized access through stolen or guessed passwords.",
    plain_english:
      "Everyone in your business should need more than just a password to log into their email. A second step -- like a code sent to their phone -- stops criminals even if they steal a password.",
    guidance:
      "1. Open your email provider's admin console (e.g. Microsoft 365 Admin Centre or Google Workspace Admin). 2. Navigate to the security or authentication settings. 3. Enable MFA as a requirement for all users -- do not leave it optional. 4. Choose an authenticator app (such as Microsoft Authenticator or Google Authenticator) as the preferred second factor; SMS is acceptable but less secure. 5. Give staff clear instructions and a deadline to enrol. 6. Verify enrolment is complete by checking the admin report for any users still without MFA.",
    category: "Access Controls",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "cyber-insurance-readiness-CI-02",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-02",
    title: "MFA is enabled for remote access (VPN, RDP)",
    description:
      "Any remote access method used to connect to the company network or systems -- including VPN and Remote Desktop Protocol (RDP) -- must require multi-factor authentication.",
    plain_english:
      "If anyone logs into your work systems from outside the office -- for example, working from home -- they should need a second verification step on top of their password.",
    guidance:
      "1. Identify every remote access path your business uses (VPN, Remote Desktop, cloud-hosted desktops, etc.). 2. For VPN, enable MFA in your VPN appliance or service settings; most modern solutions (e.g. Fortinet, Cisco AnyConnect, WireGuard with an identity provider) support this natively. 3. For RDP, never expose RDP directly to the internet; instead place it behind a VPN or use a gateway like Azure AD Application Proxy with MFA enforced. 4. Test remote login from outside the office to confirm the second factor is required. 5. Document the configuration so it is not accidentally removed later.",
    category: "Access Controls",
    effort_estimate: "half_day",
    sort_order: 2,
  },
  {
    id: "cyber-insurance-readiness-CI-03",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-03",
    title: "MFA is enabled for administrative/privileged accounts",
    description:
      "All accounts with elevated privileges -- such as domain administrators, cloud service administrators, and database administrators -- must use multi-factor authentication.",
    plain_english:
      "Admin accounts are the master keys to your IT systems. They absolutely must have a second login step because if an attacker gets into an admin account, they can do far more damage than with a normal account.",
    guidance:
      "1. List every account that has administrator or elevated privileges across your systems (Windows domain admins, Microsoft 365 Global Admins, AWS root/IAM admins, database admins, etc.). 2. Enable MFA on each one through the relevant platform's security settings. 3. Use phishing-resistant methods where possible (hardware security keys or authenticator apps rather than SMS). 4. Ensure break-glass or emergency accounts also have MFA, but store their recovery codes securely offline. 5. Review this list quarterly to catch any new admin accounts that may have been created without MFA.",
    category: "Access Controls",
    effort_estimate: "half_day",
    sort_order: 3,
  },
  {
    id: "cyber-insurance-readiness-CI-04",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-04",
    title: "Privileged accounts are limited and regularly reviewed",
    description:
      "The number of accounts with administrative or elevated privileges must be kept to a minimum, and those accounts must be reviewed on a regular schedule to ensure only authorised personnel retain access.",
    plain_english:
      "Only the people who truly need admin-level access should have it. Check the list regularly -- at least every few months -- and remove anyone who no longer needs those extra powers.",
    guidance:
      "1. Compile a complete list of all privileged accounts across every system (Active Directory, cloud platforms, financial software, etc.). 2. For each account, confirm the person still needs that level of access for their current role. 3. Remove or downgrade any accounts that are no longer justified. 4. Set a calendar reminder to repeat this review at least quarterly. 5. Where possible, use separate daily-driver and admin accounts so people only use elevated access when they need it. 6. Keep a written record of each review, including who approved continued access, as evidence for your insurer.",
    category: "Access Controls",
    effort_estimate: "half_day",
    sort_order: 4,
  },
  {
    id: "cyber-insurance-readiness-CI-05",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-05",
    title: "Former employee accounts are disabled promptly",
    description:
      "When an employee leaves the organisation, all of their accounts and access credentials must be disabled or removed on or before their last working day.",
    plain_english:
      "When someone leaves your business, turn off all of their logins the same day. An old account that still works is an open door that nobody is watching.",
    guidance:
      "1. Create a simple offboarding checklist that lists every system a departing employee might have access to (email, VPN, cloud apps, physical building access, shared passwords, etc.). 2. Coordinate with your manager or HR so that IT is notified before or on the employee's last day. 3. Disable (do not delete right away) the account in your identity provider and in each individual application. 4. Change any shared passwords the person knew. 5. Revoke any active VPN certificates or tokens. 6. After a retention period (e.g. 30 days), archive and then delete the account. 7. Log the date and actions taken for your records.",
    category: "Access Controls",
    effort_estimate: "quick_win",
    sort_order: 5,
  },

  // ────────────────────────────────────────────────────────────────
  // Endpoint Security
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-06",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-06",
    title: "Endpoint detection and response (EDR) or antivirus is deployed on all devices",
    description:
      "Every company-owned workstation, laptop, and server must run endpoint protection software -- either a traditional antivirus solution or a modern endpoint detection and response (EDR) agent.",
    plain_english:
      "Every computer and laptop your business uses should have security software installed that watches for viruses, ransomware, and other threats. Think of it as a burglar alarm for each device.",
    guidance:
      "1. Choose an endpoint protection product appropriate for your size. For most small businesses Microsoft Defender for Business, SentinelOne, or CrowdStrike Falcon Go are good options. 2. Deploy the agent to every Windows, Mac, and Linux device your company owns. 3. Ensure real-time protection is turned on, not just scheduled scans. 4. Confirm the product receives automatic signature/definition updates. 5. Check the management dashboard to verify all devices appear and are reporting a healthy status. 6. Include new device setup in your onboarding process so no machine is missed.",
    category: "Endpoint Security",
    effort_estimate: "few_days",
    sort_order: 6,
  },
  {
    id: "cyber-insurance-readiness-CI-07",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-07",
    title: "Endpoint protection is centrally managed and monitored",
    description:
      "Endpoint security software must be managed from a central console, with alerts monitored so that threats are detected and responded to in a timely manner.",
    plain_english:
      "Your security software should report to one central dashboard so you or your IT provider can see the health of every device at a glance and act quickly if something goes wrong.",
    guidance:
      "1. Use the cloud management portal that comes with your endpoint protection product (most modern solutions include one). 2. Ensure every device is enrolled and visible in the dashboard. 3. Configure alerts to be sent by email or to a Teams/Slack channel so someone is notified promptly when a threat is detected. 4. Assign a person or IT provider responsible for reviewing alerts at least daily. 5. Create a simple escalation rule: if a critical alert is not acknowledged within one hour, a second person is notified. 6. Run a monthly check to confirm no devices have gone offline or stopped reporting.",
    category: "Endpoint Security",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "cyber-insurance-readiness-CI-08",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-08",
    title: "Endpoints are encrypted (full disk encryption)",
    description:
      "All company laptops and workstations must use full-disk encryption so that data on lost or stolen devices cannot be read by unauthorised parties.",
    plain_english:
      "If a laptop is lost or stolen, the data on it should be scrambled so no one else can read it. Full-disk encryption does this automatically in the background without slowing you down.",
    guidance:
      "1. On Windows devices, enable BitLocker through Group Policy, Intune, or the device settings (BitLocker is included in Windows 10/11 Pro and Enterprise). 2. On macOS devices, enable FileVault in System Settings > Privacy & Security. 3. Store recovery keys centrally -- in Azure AD, your MDM solution, or a secure password manager -- so you can unlock a device if the user forgets their password. 4. Verify encryption status across all devices using your management console or by running a quick audit script. 5. Include encryption enablement in your new-device setup checklist.",
    category: "Endpoint Security",
    effort_estimate: "half_day",
    sort_order: 8,
  },
  {
    id: "cyber-insurance-readiness-CI-09",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-09",
    title: "Mobile device management (MDM) is in place for company mobile devices",
    description:
      "Company-owned and BYOD mobile devices that access business data must be enrolled in a mobile device management solution to enforce security policies and enable remote wipe.",
    plain_english:
      "If staff use phones or tablets for work email or files, you need a way to enforce a screen lock, push security settings, and wipe business data remotely if the device is lost.",
    guidance:
      "1. Choose an MDM solution. Microsoft Intune is a natural fit if you use Microsoft 365; other options include Jamf (Apple-focused), Google Endpoint Management, or Kandji. 2. Define a mobile security policy that requires at minimum: a six-digit PIN or biometric unlock, device encryption, and automatic screen lock after two minutes of inactivity. 3. Enrol all company-owned devices. For personal (BYOD) devices, use a work-profile approach so you manage only the business data, not personal apps. 4. Enable the ability to remotely wipe business data (selective wipe) if a device is lost or an employee leaves. 5. Test the remote wipe function on a test device to make sure it works before you need it in an emergency.",
    category: "Endpoint Security",
    effort_estimate: "few_days",
    sort_order: 9,
  },

  // ────────────────────────────────────────────────────────────────
  // Backup & Recovery
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-10",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-10",
    title: "Regular automated backups are performed",
    description:
      "Business-critical data and systems must be backed up on a regular automated schedule, with backup success and failure monitored.",
    plain_english:
      "Your important business files, emails, and systems should be backed up automatically -- at least once a day -- so you never lose more than a day's work if something goes wrong.",
    guidance:
      "1. Identify your critical data: files and folders, databases, email, accounting software data, CRM data, and any cloud SaaS data that is not automatically retained by the provider. 2. Set up automated daily backups using a backup tool (e.g. Veeam, Acronis, Backblaze for Business, or the built-in backup features of Microsoft 365 and Google Workspace via a third-party backup product). 3. Schedule backups to run outside business hours to avoid performance impacts. 4. Configure email notifications so you are alerted if a backup job fails. 5. Verify at least weekly that the latest backup completed successfully. 6. Keep records of backup schedules and success rates as evidence for insurers.",
    category: "Backup & Recovery",
    effort_estimate: "few_days",
    sort_order: 10,
  },
  {
    id: "cyber-insurance-readiness-CI-11",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-11",
    title: "Backups are stored offline or in immutable storage",
    description:
      "At least one copy of backups must be stored in a location that ransomware cannot reach -- either offline media, an air-gapped network, or cloud storage with immutability enabled.",
    plain_english:
      "Keep at least one copy of your backups somewhere that ransomware cannot touch. This might be a disconnected hard drive, a tape, or a cloud service that locks backups so they cannot be deleted or changed.",
    guidance:
      "1. Follow the 3-2-1 backup rule: keep three copies of data, on two different types of media, with one stored offsite or offline. 2. For cloud backups, enable immutability or object lock on your storage (e.g. AWS S3 Object Lock, Azure Immutable Blob Storage, Backblaze B2 with Object Lock). This prevents anyone -- including an attacker with admin credentials -- from deleting or encrypting the backup. 3. For on-premises backups, rotate an external hard drive offsite or use tape media stored in a secure location away from the office. 4. Ensure the offline or immutable copy is refreshed on the same schedule as your primary backup. 5. Test that you can restore from the immutable/offline copy, not just from the primary backup.",
    category: "Backup & Recovery",
    effort_estimate: "few_days",
    sort_order: 11,
  },
  {
    id: "cyber-insurance-readiness-CI-12",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-12",
    title: "Backup restoration is tested at least annually",
    description:
      "A test restore of backup data must be performed at least once per year to confirm that backups are complete, uncorrupted, and can be recovered within an acceptable timeframe.",
    plain_english:
      "A backup you have never tested is a backup you cannot trust. At least once a year, actually try restoring your data to make sure everything works and nothing is missing.",
    guidance:
      "1. Schedule a backup restoration test at least once a year -- put it in the calendar now. 2. Choose a meaningful test: restore a complete server image to a temporary virtual machine, or restore a critical database to a test environment, or recover a set of important files to a separate folder. 3. Time how long the restore takes and note the result. 4. Verify the restored data is complete and usable (e.g. open files, check database integrity, confirm email archives are searchable). 5. Document the test in writing: date, what was restored, how long it took, any issues found, and who performed it. 6. Fix any problems discovered and retest if necessary. This documentation is strong evidence for insurers.",
    category: "Backup & Recovery",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "cyber-insurance-readiness-CI-13",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-13",
    title: "A business continuity/disaster recovery plan exists",
    description:
      "The organisation must maintain a documented business continuity and disaster recovery plan that outlines how critical operations will continue during and after a major disruption.",
    plain_english:
      "Write down what your business would do if your systems were knocked out for days -- whether by a cyber attack, fire, flood, or hardware failure. Who does what, and how do you keep serving customers?",
    guidance:
      "1. Start simple: list your most critical business processes and the systems they depend on. 2. For each critical system, document: the maximum acceptable downtime (Recovery Time Objective), the maximum acceptable data loss (Recovery Point Objective), and the steps to restore the system. 3. Include contact details for key people, your IT provider, your insurance broker, and any critical vendors. 4. Describe manual workarounds for each critical process in case systems are unavailable for an extended period. 5. Store the plan somewhere accessible even if your main systems are down (e.g. printed copies, a personal phone, or a separate cloud account). 6. Review and update the plan at least annually or whenever there is a significant change to your systems or team.",
    category: "Backup & Recovery",
    effort_estimate: "few_days",
    sort_order: 13,
  },

  // ────────────────────────────────────────────────────────────────
  // Email Security
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-14",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-14",
    title: "Email filtering/gateway is in place to block malicious content",
    description:
      "An email security gateway or advanced filtering solution must be active to scan inbound messages for phishing links, malware attachments, and business email compromise attempts.",
    plain_english:
      "Your email system should automatically scan incoming messages and block dangerous links, attachments, and scam emails before they reach your staff's inboxes.",
    guidance:
      "1. If you use Microsoft 365, activate Exchange Online Protection (included) and consider upgrading to Microsoft Defender for Office 365 for advanced anti-phishing and safe links/safe attachments. 2. If you use Google Workspace, enable the built-in advanced phishing and malware protection in Admin > Security > Gmail settings. 3. Alternatively, use a dedicated email security gateway such as Proofpoint Essentials, Mimecast, or Barracuda Email Protection. 4. Enable safe links (URL rewriting and time-of-click scanning) and safe attachments (sandboxing) if available. 5. Review the quarantine regularly to release any legitimate emails that were incorrectly flagged. 6. Monitor the email security dashboard weekly for trends in blocked threats.",
    category: "Email Security",
    effort_estimate: "half_day",
    sort_order: 14,
  },
  {
    id: "cyber-insurance-readiness-CI-15",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-15",
    title: "SPF, DKIM, and DMARC are configured on the business domain",
    description:
      "The organisation's email domain must have SPF, DKIM, and DMARC DNS records properly configured to prevent attackers from spoofing the domain in phishing campaigns.",
    plain_english:
      "These three email security settings (SPF, DKIM, DMARC) are like return-address verification for your email. They stop criminals from sending fake emails that look like they come from your business domain.",
    guidance:
      "1. SPF: Add a DNS TXT record that lists the mail servers authorised to send email on behalf of your domain. For Microsoft 365 this is typically: v=spf1 include:spf.protection.outlook.com -all. 2. DKIM: Enable DKIM signing in your email provider's admin console. This adds a cryptographic signature to outgoing emails. In Microsoft 365, go to the Defender portal > Policies > DKIM and enable it for your domain. 3. DMARC: Add a DNS TXT record named _dmarc.yourdomain.com. Start with a monitoring policy: v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.com. 4. Monitor DMARC reports for a few weeks to ensure legitimate email is passing. 5. Once confident, tighten the DMARC policy to p=quarantine and eventually p=reject to actively block spoofed emails. 6. Use a free tool like MXToolbox or dmarcian to verify your records are correct.",
    category: "Email Security",
    automated_check_type: "email_security",
    effort_estimate: "half_day",
    sort_order: 15,
  },
  {
    id: "cyber-insurance-readiness-CI-16",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-16",
    title: "Staff receive phishing awareness training at least annually",
    description:
      "All employees must complete security awareness training focused on identifying and reporting phishing attacks at least once per year.",
    plain_english:
      "Train your team at least once a year on how to spot scam emails. People are often the last line of defence, and a five-minute training can stop a million-dollar mistake.",
    guidance:
      "1. Choose a security awareness platform. Affordable options for small businesses include KnowBe4 (free tier available), Curricula, or the built-in attack simulation in Microsoft Defender for Office 365 Plan 2. 2. Run an initial simulated phishing test to establish a baseline click rate. 3. Deliver a short training module (15-30 minutes) covering: how to spot phishing emails, what to do if they click a suspicious link, and how to report suspected phishing internally. 4. Follow up with periodic simulated phishing emails (at least quarterly) to reinforce the training. 5. Track completion rates and phishing test results. 6. Keep records of training dates, content covered, and completion -- insurers commonly ask for this evidence. 7. Make it part of onboarding for new employees.",
    category: "Email Security",
    effort_estimate: "half_day",
    sort_order: 16,
  },

  // ────────────────────────────────────────────────────────────────
  // Network Security
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-17",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-17",
    title: "Firewalls are configured and actively managed",
    description:
      "Network firewalls must be in place at the perimeter and configured with rules that restrict traffic to only what is required for business operations. Firewall rules must be reviewed periodically.",
    plain_english:
      "A firewall is a gatekeeper between your business network and the internet. Make sure one is in place, turned on, and that someone reviews the rules regularly so only the traffic you actually need is allowed through.",
    guidance:
      "1. Confirm you have a firewall at your network perimeter. Most business-grade routers (e.g. Ubiquiti, Fortinet, SonicWall, Meraki) include firewall functionality. A consumer-grade home router is not sufficient. 2. Review the firewall rules: start with a default-deny approach (block everything, then allow only what is needed). 3. Disable any rules that allow all inbound traffic or that were added temporarily and never removed. 4. Ensure no management ports (SSH, HTTPS admin panels) are exposed to the internet. 5. Enable logging so you have a record of blocked and allowed traffic. 6. Review firewall rules at least every six months and after any network change. 7. If you use a managed IT provider, ask them to provide a firewall rule review report.",
    category: "Network Security",
    effort_estimate: "half_day",
    sort_order: 17,
  },
  {
    id: "cyber-insurance-readiness-CI-18",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-18",
    title: "Remote access requires VPN or zero-trust network access",
    description:
      "Employees connecting to internal systems remotely must use a VPN or a zero-trust network access (ZTNA) solution. Direct exposure of internal services to the public internet is not permitted.",
    plain_english:
      "Staff working from home or travelling should connect to work systems through a secure tunnel (VPN) or a zero-trust service -- never by opening internal systems directly to the internet.",
    guidance:
      "1. If you do not already have a VPN, set one up. Options include: a VPN server built into your firewall, a cloud-hosted VPN like Tailscale or Cloudflare WARP, or a full zero-trust access solution like Cloudflare Access or Zscaler Private Access. 2. Ensure the VPN or ZTNA solution requires MFA (see CI-02). 3. Audit your public IP addresses and confirm that no internal services (RDP, file shares, admin panels) are directly reachable from the internet. Use an external port scanner like Shodan or nmap to verify. 4. Restrict VPN access to only the internal resources each user needs rather than granting full network access. 5. Keep the VPN software and appliance firmware up to date, as VPN vulnerabilities are frequently exploited.",
    category: "Network Security",
    effort_estimate: "few_days",
    sort_order: 18,
  },
  {
    id: "cyber-insurance-readiness-CI-19",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-19",
    title: "Network segmentation separates critical systems from general network",
    description:
      "The network must be segmented so that critical or sensitive systems (e.g. servers, payment systems, databases) are isolated from the general-purpose user network.",
    plain_english:
      "Do not put everything on one flat network. Separate your servers, payment systems, and sensitive data onto their own network segments so that if one area is compromised, an attacker cannot easily reach everything else.",
    guidance:
      "1. At minimum, create separate VLANs or subnets for: user workstations, servers and infrastructure, guest/visitor Wi-Fi, and any payment or point-of-sale devices. 2. Configure firewall rules between VLANs so that only necessary traffic is allowed (e.g. workstations can reach the file server on specific ports, but not the database server directly). 3. If your business is very small and uses only cloud services, segmentation may mean ensuring your guest Wi-Fi is isolated from your corporate Wi-Fi. 4. Use your managed switch and firewall to implement VLANs -- most business-grade network equipment supports this. 5. Document your network segments and the rules between them. 6. Review segmentation rules when adding new systems or services.",
    category: "Network Security",
    effort_estimate: "few_days",
    sort_order: 19,
  },
  {
    id: "cyber-insurance-readiness-CI-20",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-20",
    title: "Wireless networks use WPA3 or WPA2-Enterprise encryption",
    description:
      "All business wireless networks must use WPA3 or WPA2-Enterprise encryption with strong, unique passwords. Open or WEP-encrypted networks are not acceptable.",
    plain_english:
      "Your office Wi-Fi must be protected with modern encryption (WPA3 or WPA2-Enterprise). Old or open Wi-Fi is like leaving your front door wide open for anyone nearby to walk in.",
    guidance:
      "1. Log into your wireless access point or controller's admin interface. 2. Check the security mode for each SSID. Set it to WPA3-Personal (or WPA3-SAE) if all your devices support it, or WPA2-Enterprise (802.1X) if you have a RADIUS server. WPA2-Personal (PSK) with a strong passphrase is acceptable if WPA3 and Enterprise are not feasible. 3. Use a strong, unique Wi-Fi password of at least 16 characters. Do not use default or easily guessable passwords. 4. Create a separate guest network with its own password and client isolation enabled so guests cannot see your business devices. 5. Change Wi-Fi passwords when staff with knowledge of them leave the business. 6. Disable legacy protocols (WEP, WPA1) and ensure they are not enabled on any access point.",
    category: "Network Security",
    effort_estimate: "quick_win",
    sort_order: 20,
  },

  // ────────────────────────────────────────────────────────────────
  // Patch Management
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-21",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-21",
    title: "Critical security patches are applied within 14 days",
    description:
      "Security patches rated as critical or high severity must be applied to all affected systems within 14 days of release to close known vulnerabilities before they can be exploited.",
    plain_english:
      "When a software company releases an urgent security fix, apply it within two weeks. Attackers actively exploit known vulnerabilities, and delays leave your business exposed.",
    guidance:
      "1. Enable automatic updates for operating systems (Windows Update, macOS Software Update) and configure them to install critical patches promptly. 2. For business applications, subscribe to vendor security bulletins or RSS feeds so you know when patches are released. 3. Use a patch management tool if you have more than a handful of devices (e.g. Microsoft Intune, NinjaRMM, or Automox) to centrally deploy and track patches. 4. After patch deployment, verify installation by checking the update history on a sample of devices. 5. If a patch cannot be applied within 14 days due to compatibility concerns, document the reason and apply a temporary mitigation (e.g. disabling the affected feature or adding a firewall rule). 6. Track your patch compliance rate -- insurers may ask for metrics.",
    category: "Patch Management",
    effort_estimate: "half_day",
    sort_order: 21,
  },
  {
    id: "cyber-insurance-readiness-CI-22",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-22",
    title: "End-of-life software has been removed or isolated",
    description:
      "Software and operating systems that no longer receive security updates from the vendor must be replaced, upgraded, or isolated from the network to limit risk.",
    plain_english:
      "If any of your computers or software have stopped receiving security updates (e.g. Windows 7, old server versions), replace them or disconnect them from the network. Unsupported software is a sitting target.",
    guidance:
      "1. Inventory all operating systems and key applications across your devices. Your endpoint management or antivirus console often shows OS versions. 2. Check each product against the vendor's lifecycle page (e.g. Microsoft Lifecycle Policy, Adobe end-of-support dates) to identify anything that has reached end of life. 3. Plan upgrades or replacements for end-of-life systems. Prioritise internet-facing and business-critical systems first. 4. If immediate replacement is not possible, isolate the system: move it to a restricted network segment, remove internet access, and limit who can connect to it. 5. Document any end-of-life systems that remain, along with your mitigation plan and timeline for replacement. Insurers will ask about this.",
    category: "Patch Management",
    effort_estimate: "few_days",
    sort_order: 22,
  },
  {
    id: "cyber-insurance-readiness-CI-23",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-23",
    title: "Automatic updates are enabled where possible",
    description:
      "Automatic updates must be enabled for operating systems, browsers, and applications where the vendor supports it, ensuring patches are applied without relying on manual intervention.",
    plain_english:
      "Turn on automatic updates for your operating systems, web browsers, and apps wherever possible. This is the simplest way to keep your systems patched without having to remember to do it manually.",
    guidance:
      "1. On Windows, go to Settings > Windows Update and confirm automatic updates are enabled. Use Group Policy or Intune to enforce this across the business. 2. On macOS, enable automatic updates in System Settings > General > Software Update. 3. For web browsers (Chrome, Edge, Firefox), confirm auto-update is enabled -- it usually is by default, but verify it has not been disabled. 4. For business applications, enable auto-update where the option exists. 5. For applications that do not support auto-update, create a monthly calendar reminder to check for and install updates manually. 6. Monitor your devices to ensure updates are actually being applied, as automatic updates can silently fail if a device is always off at the scheduled time.",
    category: "Patch Management",
    effort_estimate: "quick_win",
    sort_order: 23,
  },

  // ────────────────────────────────────────────────────────────────
  // Incident Response
  // ────────────────────────────────────────────────────────────────
  {
    id: "cyber-insurance-readiness-CI-24",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-24",
    title: "A documented incident response plan exists",
    description:
      "The organisation must have a written incident response plan that describes the steps to follow when a cyber security incident is detected, including containment, eradication, recovery, and communication procedures.",
    plain_english:
      "Have a written plan for what to do when something goes wrong -- like a ransomware attack or a data breach. When people are panicking is not the time to figure out the steps.",
    guidance:
      "1. Create a document (even a simple one-page plan is a strong start) that covers: how to identify that an incident is occurring, immediate containment steps (e.g. disconnect affected devices from the network), who to contact (IT support, management, legal, insurer, law enforcement if needed), communication templates for staff and customers, eradication and recovery steps, and post-incident review. 2. Include specific contact details: your IT provider's emergency number, your cyber insurance policy number and claims hotline, and any incident response retainer you may have. 3. Store the plan somewhere accessible even if your main systems are compromised (printed copy, personal phone, separate cloud account). 4. Tailor the plan to your business -- a five-person office needs a different plan than a 50-person company with multiple locations.",
    category: "Incident Response",
    effort_estimate: "few_days",
    sort_order: 24,
  },
  {
    id: "cyber-insurance-readiness-CI-25",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-25",
    title: "Incident response roles and responsibilities are defined",
    description:
      "The incident response plan must clearly assign roles and responsibilities so that every team member knows their part during a security incident.",
    plain_english:
      "Make sure specific people know what they are responsible for during a cyber incident. Who leads the response? Who talks to customers? Who contacts the insurer? Decide this now, not during a crisis.",
    guidance:
      "1. Define the following roles at minimum: Incident Lead (coordinates the response and makes decisions), Technical Lead (handles containment and recovery -- often your IT provider), Communications Lead (handles internal and external messaging), and Executive Sponsor (authorises spending and strategic decisions). 2. Assign named individuals to each role, plus a backup for each in case the primary person is unavailable. 3. Include each person's phone number and personal email so they can be reached even if business email is down. 4. Write a brief description of what each role is responsible for during an incident. 5. Share the role assignments with everyone listed so there are no surprises. 6. Update assignments whenever someone leaves or changes role.",
    category: "Incident Response",
    effort_estimate: "half_day",
    sort_order: 25,
  },
  {
    id: "cyber-insurance-readiness-CI-26",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-26",
    title: "The incident response plan has been tested within the last 12 months",
    description:
      "The incident response plan must be exercised at least annually through a tabletop exercise or simulated incident to identify gaps and ensure the team is prepared.",
    plain_english:
      "Practice your incident response plan at least once a year. Sit down with your team, walk through a pretend scenario (like a ransomware attack), and see if everyone knows what to do. Fix any gaps you find.",
    guidance:
      "1. Schedule a tabletop exercise -- this is a discussion-based walkthrough, not a technical drill. It typically takes 60-90 minutes. 2. Choose a realistic scenario (e.g. an employee clicks a phishing link and ransomware encrypts your file server, or a vendor notifies you of a data breach affecting your customer data). 3. Walk through the scenario step by step, asking each person what they would do at each stage. 4. Note any gaps: missing contact details, unclear decision authority, steps that are not in the plan, or confusion about who does what. 5. After the exercise, update the incident response plan to address the gaps found. 6. Document that the exercise took place, who attended, the scenario used, and the improvements made. This is excellent evidence for insurers.",
    category: "Incident Response",
    effort_estimate: "half_day",
    sort_order: 26,
  },
  {
    id: "cyber-insurance-readiness-CI-27",
    framework_slug: "cyber-insurance-readiness",
    code: "CI-27",
    title: "Cyber insurance policy details and contact information are readily accessible",
    description:
      "The organisation's cyber insurance policy number, coverage summary, claims hotline, and broker contact details must be documented and accessible to key staff during an incident.",
    plain_english:
      "Make sure the people who would handle a cyber incident can quickly find your insurance policy number, the claims phone number, and your broker's contact details -- even if your email and files are down.",
    guidance:
      "1. Create a simple reference card with: your insurer's name, policy number, coverage period, claims hotline phone number, your broker's name, phone number, and email address, and any incident response services included in your policy (many policies include access to forensic investigators, legal counsel, and crisis communications). 2. Distribute this card to the Incident Lead, Executive Sponsor, and any other key decision-makers. 3. Store copies in multiple places: a printed card in a secure physical location, saved in the incident response plan document, and stored on a personal phone or separate cloud account. 4. Verify the information is current each time you renew your policy. 5. Remember: many cyber insurance policies require you to notify the insurer before engaging your own forensic investigators or paying a ransom, so having this information at hand is critical to avoiding coverage disputes.",
    category: "Incident Response",
    effort_estimate: "quick_win",
    sort_order: 27,
  },
];
