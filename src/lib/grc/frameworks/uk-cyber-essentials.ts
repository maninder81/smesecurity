import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const UK_CYBER_ESSENTIALS_FRAMEWORK: FrameworkDefinition = {
  slug: "uk-cyber-essentials",
  name: "UK Cyber Essentials",
  description:
    "The UK government-backed Cyber Essentials certification scheme. Covers five key technical controls that protect against the most common cyber attacks.",
  version: "3.1",
  region: "gb" as const,
  regions_applicable: ["gb"] as Region[],
  category: "certification" as const,
  tier_required: "free" as const,
  sort_order: 50,
  metadata: {},
};

// ── Controls ────────────────────────────────────────────────────────

export const UK_CYBER_ESSENTIALS_CONTROLS: ControlDefinition[] = [
  // ─── Category 1: Firewalls & Internet Gateways ────────────────────

  {
    id: "uk-cyber-essentials-CE-01",
    framework_slug: "uk-cyber-essentials",
    code: "CE-01",
    title: "Deploy boundary firewalls at every internet connection",
    description:
      "All connections between your internal networks and the internet must pass through a boundary firewall. The firewall must inspect traffic and block connections that are not explicitly permitted by your firewall rules.",
    plain_english:
      "Think of a firewall as the front door lock for your business network. Every point where your office connects to the internet needs a firewall guarding it, just like every entrance to your building needs a lock.",
    guidance:
      "1. Identify every internet connection in your office, including broadband routers, 4G/5G backup links, and guest Wi-Fi access points. 2. Ensure each connection passes through a hardware or software firewall — most business-grade routers include one. 3. Log in to each firewall's admin console and confirm it is enabled and actively filtering traffic. 4. Document each firewall's make, model, and firmware version in a simple spreadsheet. 5. Set a calendar reminder to check these quarterly.",
    category: "Firewalls & Internet Gateways",
    effort_estimate: "half_day",
    sort_order: 1,
  },
  {
    id: "uk-cyber-essentials-CE-02",
    framework_slug: "uk-cyber-essentials",
    code: "CE-02",
    title: "Configure default-deny inbound firewall rules",
    description:
      "Firewall rules must follow a default-deny approach for inbound connections. Only traffic that is explicitly required for business purposes should be permitted; all other inbound traffic must be blocked by default.",
    plain_english:
      "Your firewall should start by blocking everything coming in from the internet, and you only open the specific doors you actually need. It is much safer to start locked-down and allow what is needed than to start open and try to block the bad stuff.",
    guidance:
      "1. Log in to your firewall or router admin panel. 2. Locate the inbound firewall rules section. 3. Ensure the final rule in the list is a 'deny all' or 'block all' rule — this catches anything not explicitly allowed. 4. Review each 'allow' rule above it and confirm there is a documented business reason for it. 5. Remove or disable any rules you cannot justify. 6. Test that your essential services (email, website, VPN) still work after tightening the rules.",
    category: "Firewalls & Internet Gateways",
    effort_estimate: "half_day",
    sort_order: 2,
  },
  {
    id: "uk-cyber-essentials-CE-03",
    framework_slug: "uk-cyber-essentials",
    code: "CE-03",
    title: "Protect firewall and router admin interfaces",
    description:
      "Administrative interfaces for firewalls and routers must not be accessible from the internet. Access should be restricted to authorised individuals on the internal network, protected by strong passwords and, where possible, multi-factor authentication.",
    plain_english:
      "The settings page for your router or firewall should never be reachable from the outside internet. Only trusted staff inside your office network should be able to change firewall settings, and they should use a strong password to do so.",
    guidance:
      "1. Attempt to access your router or firewall admin page from outside your network (e.g. from a mobile phone on 4G) — it should be unreachable. 2. If it is reachable, disable 'remote management' or 'WAN admin access' in the router settings immediately. 3. Change the default admin password to a strong, unique password of at least 12 characters. 4. Enable multi-factor authentication on the admin interface if your device supports it. 5. Restrict admin access to specific internal IP addresses where possible. 6. Record who has admin credentials in your password manager and review access quarterly.",
    category: "Firewalls & Internet Gateways",
    effort_estimate: "quick_win",
    sort_order: 3,
  },
  {
    id: "uk-cyber-essentials-CE-04",
    framework_slug: "uk-cyber-essentials",
    code: "CE-04",
    title: "Enable host-based firewalls on all devices",
    description:
      "All laptops, desktops, and servers must have a software-based (host) firewall enabled and configured to block unapproved inbound connections. This provides defence in depth beyond the boundary firewall.",
    plain_english:
      "Every computer and laptop in your business should have its own built-in firewall turned on — Windows Firewall or macOS Firewall. This is your second line of defence in case something gets past the main office firewall.",
    guidance:
      "1. On Windows machines, open Settings > Privacy & Security > Windows Security > Firewall & network protection and confirm it is enabled for all profiles (Domain, Private, Public). 2. On macOS, go to System Settings > Network > Firewall and turn it on. 3. Do not create broad 'allow all' exceptions — only allow specific applications that need network access. 4. Use Group Policy (Windows) or an MDM tool to enforce these settings across all company devices so staff cannot turn them off. 5. Spot-check a few machines each month to confirm firewalls remain active.",
    category: "Firewalls & Internet Gateways",
    effort_estimate: "half_day",
    sort_order: 4,
  },
  {
    id: "uk-cyber-essentials-CE-05",
    framework_slug: "uk-cyber-essentials",
    code: "CE-05",
    title: "Review and document firewall rules regularly",
    description:
      "Firewall rules must be reviewed at least annually to ensure they remain appropriate. Obsolete or overly permissive rules must be removed. A record of current rules and the business justification for each must be maintained.",
    plain_english:
      "At least once a year, sit down and go through every rule on your firewall. Ask 'Do we still need this?' for each one. Remove anything that is no longer required — old rules left in place are security holes waiting to be exploited.",
    guidance:
      "1. Export or screenshot your current firewall ruleset from the admin panel. 2. Create a simple spreadsheet listing each rule, the port or service it allows, and who requested it. 3. Contact the relevant staff member for each rule and confirm the service is still in use. 4. Delete or disable any rules that are no longer needed. 5. Sign and date the review record. 6. Schedule the next review in your calendar — at minimum every 12 months, but every 6 months is better.",
    category: "Firewalls & Internet Gateways",
    effort_estimate: "half_day",
    sort_order: 5,
  },

  // ─── Category 2: Secure Configuration ─────────────────────────────

  {
    id: "uk-cyber-essentials-CE-06",
    framework_slug: "uk-cyber-essentials",
    code: "CE-06",
    title: "Remove or disable unnecessary software and services",
    description:
      "All devices in scope must have unnecessary software, services, and system utilities removed or disabled. Only software required for the device to fulfil its business role should be installed, reducing the attack surface available to an attacker.",
    plain_english:
      "Every app or service on a computer is a potential way in for hackers. Go through your computers and uninstall anything your team does not actually use — trial software, old games, and pre-installed bloatware all need to go.",
    guidance:
      "1. Run an audit of installed software on each computer using the Control Panel (Windows) or Applications folder (Mac). 2. Create a list of approved business software with your team. 3. Uninstall anything not on the approved list, including trial software, manufacturer bloatware, and unused browser toolbars. 4. Disable any Windows features or services that are not required (e.g. Remote Desktop if not used, SMBv1). 5. Use your MDM or Group Policy to prevent users from installing unapproved software going forward.",
    category: "Secure Configuration",
    effort_estimate: "few_days",
    sort_order: 6,
  },
  {
    id: "uk-cyber-essentials-CE-07",
    framework_slug: "uk-cyber-essentials",
    code: "CE-07",
    title: "Change all default passwords on devices and software",
    description:
      "Default or factory-set passwords on all devices, applications, and accounts must be changed before the device or software is used in a production environment. Replacement passwords must be strong and unique.",
    plain_english:
      "Loads of devices ship with passwords like 'admin' or 'password123'. Hackers know every single default password. Before you use any new router, printer, camera, or piece of software, change the default login to something strong and unique.",
    guidance:
      "1. Make a list of all hardware and software in your business — routers, printers, CCTV, NAS drives, web apps, etc. 2. Check each one for default accounts (the manual or a quick web search will tell you). 3. Log in with the default credentials and immediately change the password to a strong unique passphrase of at least 12 characters. 4. Store the new credentials in your company password manager. 5. For any device that does not allow password changes, consider replacing it with one that does. 6. Include this step in your new equipment setup checklist.",
    category: "Secure Configuration",
    effort_estimate: "half_day",
    sort_order: 7,
  },
  {
    id: "uk-cyber-essentials-CE-08",
    framework_slug: "uk-cyber-essentials",
    code: "CE-08",
    title: "Disable auto-run and auto-play features",
    description:
      "Auto-run and auto-play functionality must be disabled on all devices to prevent malicious software from executing automatically when removable media such as USB drives or CDs are connected.",
    plain_english:
      "When someone plugs a USB stick into a computer, Windows can be set to automatically run programs on it — that is a classic way malware spreads. Turn this off so nothing runs automatically when external media is connected.",
    guidance:
      "1. On Windows, open Group Policy Editor (gpedit.msc) and navigate to Computer Configuration > Administrative Templates > Windows Components > AutoPlay Policies. 2. Set 'Turn off Autoplay' to Enabled for All Drives. 3. Also set 'Default behavior for AutoRun' to 'Do not execute any autorun commands'. 4. For machines not joined to a domain, apply the same settings through the Local Group Policy Editor or registry. 5. On macOS, auto-run is not a default behaviour, but verify no third-party tools have enabled it. 6. Test by inserting a USB stick and confirming no programs launch automatically.",
    category: "Secure Configuration",
    effort_estimate: "quick_win",
    sort_order: 8,
  },
  {
    id: "uk-cyber-essentials-CE-09",
    framework_slug: "uk-cyber-essentials",
    code: "CE-09",
    title: "Apply secure baseline configuration to all operating systems",
    description:
      "All operating systems must be configured with security in mind. This includes enabling built-in security features such as screen locks, encryption, and secure boot, and disabling features that are not needed for business operations.",
    plain_english:
      "Make sure every computer has basic security settings turned on — things like automatic screen lock after a few minutes of inactivity, full-disk encryption (BitLocker on Windows, FileVault on Mac), and a PIN or password to log in. These are simple settings that make a big difference.",
    guidance:
      "1. Enable full-disk encryption: BitLocker on Windows Pro/Enterprise, or FileVault on macOS. Store recovery keys securely in your password manager. 2. Set screens to lock automatically after 5 minutes of inactivity via Settings or Group Policy. 3. Require a password or PIN to unlock. 4. Enable Secure Boot in the BIOS/UEFI on all compatible machines. 5. Disable guest accounts and any sharing features (e.g. Network Discovery, File Sharing) that your business does not use. 6. Document your standard build configuration so new machines are set up consistently.",
    category: "Secure Configuration",
    effort_estimate: "few_days",
    sort_order: 9,
  },
  {
    id: "uk-cyber-essentials-CE-10",
    framework_slug: "uk-cyber-essentials",
    code: "CE-10",
    title: "Remove or disable unnecessary user accounts",
    description:
      "Unused, dormant, or unnecessary user accounts on all devices and services must be removed or disabled. This includes default accounts created during installation, accounts for former employees, and generic shared accounts that are no longer needed.",
    plain_english:
      "Old accounts from people who have left the company, or generic 'test' and 'admin' accounts nobody uses, are easy targets for hackers. Go through all your systems and get rid of any accounts that are not actively used by a real person.",
    guidance:
      "1. List all user accounts on your computers (Windows: net user or Computer Management; macOS: System Settings > Users). 2. Cross-reference with your current employee list. 3. Disable or delete accounts for anyone who has left the company. 4. Remove or rename default accounts like 'Administrator' or 'Guest' that are not in active use. 5. Repeat this process for cloud services (Microsoft 365, Google Workspace, etc.). 6. Schedule a quarterly review to catch leavers promptly.",
    category: "Secure Configuration",
    effort_estimate: "half_day",
    sort_order: 10,
  },

  // ─── Category 3: Access Control ───────────────────────────────────

  {
    id: "uk-cyber-essentials-CE-11",
    framework_slug: "uk-cyber-essentials",
    code: "CE-11",
    title: "Provide each user with their own individual account",
    description:
      "Every user must have their own unique account on all systems and services. Shared or generic accounts must not be used for day-to-day operations, ensuring actions can be attributed to a specific individual.",
    plain_english:
      "Everyone in your team should have their own username and password for each system. Sharing a single 'office' login means you can never tell who did what, and if that shared password leaks, everyone is compromised at once.",
    guidance:
      "1. Audit all systems for shared or generic accounts (e.g. 'reception', 'office', 'sales'). 2. Create individual accounts for each person who currently uses a shared account. 3. Transfer any data or permissions from the shared account to the relevant individual accounts. 4. Disable or remove the shared account once migration is complete. 5. Update your new starter checklist to always create individual accounts from day one. 6. Communicate to staff that account sharing is not permitted under company policy.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "uk-cyber-essentials-CE-12",
    framework_slug: "uk-cyber-essentials",
    code: "CE-12",
    title: "Restrict administrative privileges to authorised staff only",
    description:
      "Administrative or elevated privileges must only be granted to users who genuinely require them to perform their job role. Standard users should not have administrator rights on their devices or access to administrative functions in cloud services.",
    plain_english:
      "Admin access lets someone install software, change settings, and access everything. Most staff do not need this level of power to do their jobs. Only give admin rights to the people who genuinely need them, like your IT support person.",
    guidance:
      "1. Check which accounts have administrator rights on each computer (Windows: Computer Management > Local Users and Groups > Administrators). 2. Identify which users actually need admin rights to do their job — typically only IT staff. 3. Downgrade everyone else to standard user accounts. 4. Create a separate admin account for IT staff to use only when they need to install software or change settings — they should use a standard account for daily work. 5. Do the same in cloud services: review who has admin or owner roles in Microsoft 365, Google Workspace, and other platforms. 6. Document who has admin access and why.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "uk-cyber-essentials-CE-13",
    framework_slug: "uk-cyber-essentials",
    code: "CE-13",
    title: "Enforce multi-factor authentication on all cloud services and remote access",
    description:
      "Multi-factor authentication (MFA) must be enabled for all user accounts that access cloud services and for any remote access to the organisation's network or systems, such as VPN connections. This significantly reduces the risk of compromised passwords.",
    plain_english:
      "Passwords alone are not enough anymore. MFA adds a second step — like a code from an app on your phone — so even if someone steals your password, they still cannot get in. Turn this on for all your cloud accounts and remote access.",
    guidance:
      "1. Start with your most critical cloud service (usually Microsoft 365 or Google Workspace). Go to the admin console and enable MFA for all users. 2. Have each team member set up an authenticator app (Microsoft Authenticator, Google Authenticator, or Authy) on their phone. 3. Repeat for every other cloud service your business uses: accounting software, CRM, file storage, etc. 4. Enable MFA on your VPN if staff connect remotely. 5. Provide clear instructions to staff — a short one-page setup guide works well. 6. Disable SMS-based MFA where possible in favour of authenticator apps, which are more secure.",
    category: "Access Control",
    effort_estimate: "few_days",
    sort_order: 13,
  },
  {
    id: "uk-cyber-essentials-CE-14",
    framework_slug: "uk-cyber-essentials",
    code: "CE-14",
    title: "Enforce a strong password policy across all systems",
    description:
      "A password policy must be enforced that requires passwords to be of adequate length and complexity. Passwords must be at least 8 characters for accounts protected by MFA, or at least 12 characters where MFA is not available. Password reuse across different services must be discouraged.",
    plain_english:
      "Set minimum password rules so nobody can use 'password1' or their pet's name. Where MFA is in place, 8 characters is the minimum. Without MFA, insist on at least 12 characters. A password manager makes this easy for everyone.",
    guidance:
      "1. Deploy a company password manager (e.g. Bitwarden, 1Password) and require all staff to use it for work accounts. 2. Set minimum password length to 12 characters (or 8 where MFA is enabled) in your Active Directory, Microsoft 365, or Google Workspace admin settings. 3. Block common passwords using the built-in banned password lists in Azure AD / Entra ID or a similar feature. 4. Educate staff to use three-random-word passphrases (as recommended by the NCSC) instead of complex symbols. 5. Disable forced periodic password changes — the NCSC advises against this as it leads to weaker passwords. 6. Write a short password policy document and share it with all staff.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 14,
  },
  {
    id: "uk-cyber-essentials-CE-15",
    framework_slug: "uk-cyber-essentials",
    code: "CE-15",
    title: "Review user accounts and access privileges regularly",
    description:
      "User accounts and their associated access privileges must be reviewed on a regular basis to ensure they remain appropriate. Accounts for users who have left the organisation or changed roles must be promptly updated or removed.",
    plain_english:
      "People join, leave, and change roles in your business. Each time that happens, their computer access needs to change too. Do a regular check — at least every three months — to make sure only current staff have access, and only to what they need.",
    guidance:
      "1. Pull a list of all active user accounts from each system (Windows AD, Microsoft 365, Google Workspace, line-of-business apps). 2. Compare this list against your current employee roster. 3. Immediately disable any accounts belonging to people who have left the company. 4. Check that remaining accounts only have the access level appropriate for their current role. 5. Add account deactivation to your leaver process checklist so it happens on the last day of employment. 6. Repeat this review quarterly and keep a record of each review for your Cyber Essentials evidence.",
    category: "Access Control",
    effort_estimate: "half_day",
    sort_order: 15,
  },

  // ─── Category 4: Malware Protection ───────────────────────────────

  {
    id: "uk-cyber-essentials-CE-16",
    framework_slug: "uk-cyber-essentials",
    code: "CE-16",
    title: "Deploy anti-malware software on all devices",
    description:
      "Anti-malware software must be installed and active on all computers and devices that are in scope for Cyber Essentials. The software must be configured to scan files automatically on access and to prevent the execution of known malware.",
    plain_english:
      "Every computer in your business needs antivirus software running and active. On Windows 10 and 11, Microsoft Defender is built in and does a solid job — just make sure it has not been turned off or replaced by expired trial software.",
    guidance:
      "1. On Windows devices, confirm Microsoft Defender Antivirus is active by opening Windows Security > Virus & threat protection. If a third-party product is installed, ensure its subscription is current. 2. On macOS, consider installing a reputable anti-malware product such as Malwarebytes, Sophos Home, or CrowdStrike Falcon Go. 3. Ensure real-time protection (on-access scanning) is enabled — not just manual scans. 4. Verify that the anti-malware software is scanning all file types, not just executables. 5. Use Group Policy or MDM to prevent users from disabling the anti-malware software.",
    category: "Malware Protection",
    effort_estimate: "half_day",
    sort_order: 16,
  },
  {
    id: "uk-cyber-essentials-CE-17",
    framework_slug: "uk-cyber-essentials",
    code: "CE-17",
    title: "Implement application allow-listing or restrict app installation",
    description:
      "Measures must be in place to prevent users from running unauthorised applications. This can be achieved through application allow-listing, restricting app installation to administrator accounts, or only permitting applications from an approved app store.",
    plain_english:
      "Stop your team from installing random software they find on the internet. You can do this by making sure only admin accounts can install programs, or by only allowing apps from trusted sources like the Microsoft Store or your company's approved list.",
    guidance:
      "1. Ensure standard user accounts (not admin) are used for daily work — this already prevents most software installations. 2. On Windows, consider enabling Windows Defender Application Control (WDAC) or AppLocker if you have Windows Enterprise or Education editions. 3. Alternatively, configure devices to only install apps from the Microsoft Store via Settings > Apps > App installation preferences. 4. On macOS, set Gatekeeper to only allow apps from the App Store and identified developers (System Settings > Privacy & Security). 5. Maintain a short approved software list and communicate it to staff. 6. Review the list every six months and remove anything no longer needed.",
    category: "Malware Protection",
    effort_estimate: "few_days",
    sort_order: 17,
  },
  {
    id: "uk-cyber-essentials-CE-18",
    framework_slug: "uk-cyber-essentials",
    code: "CE-18",
    title: "Enable sandboxing or isolation for high-risk activities",
    description:
      "Where practical, applications that handle untrusted content — such as web browsers and email clients — should use sandboxing or isolation features to limit the damage that could be caused by malicious content.",
    plain_english:
      "Web browsers and email are the main ways nasty stuff gets onto your computers. Modern browsers already run each tab in a kind of sealed box (sandbox) so a dodgy website cannot easily reach your files. Make sure these built-in protections are turned on, not off.",
    guidance:
      "1. Ensure all staff use an up-to-date modern browser (Edge, Chrome, Firefox) which includes built-in sandboxing. 2. In Microsoft Edge or Chrome, verify that the browser's sandbox is not disabled (it is on by default — check that no one has launched it with the --no-sandbox flag). 3. Consider enabling Microsoft Defender Application Guard or Chrome Site Isolation for extra protection on sensitive machines. 4. Ensure email attachments are scanned before opening — if using Microsoft 365, enable Safe Attachments in Microsoft Defender for Office 365. 5. Educate staff not to disable security prompts when opening downloaded files.",
    category: "Malware Protection",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "uk-cyber-essentials-CE-19",
    framework_slug: "uk-cyber-essentials",
    code: "CE-19",
    title: "Configure automatic scanning of files and web pages",
    description:
      "Anti-malware software must be configured to automatically scan files when they are accessed, downloaded, or opened. Web traffic should also be scanned for malicious content where possible to intercept threats before they reach the endpoint.",
    plain_english:
      "Your antivirus should not just sit there waiting for you to run a scan manually. It needs to be checking files the moment they are downloaded, opened, or accessed — catching threats in real time before they can do any harm.",
    guidance:
      "1. Open your anti-malware settings and confirm 'Real-time protection' or 'On-access scanning' is enabled. 2. Ensure downloads are scanned automatically — in Windows Defender, this is on by default under Virus & threat protection settings. 3. Enable 'Cloud-delivered protection' and 'Automatic sample submission' in Windows Defender for faster detection of new threats. 4. If your business uses a web proxy or DNS filtering service (e.g. Cisco Umbrella, Cloudflare Gateway), enable malware scanning on web traffic. 5. Schedule a weekly full system scan during off-hours in addition to the real-time scanning. 6. Test your configuration by downloading the EICAR test file — your antivirus should block it immediately.",
    category: "Malware Protection",
    effort_estimate: "quick_win",
    sort_order: 19,
  },
  {
    id: "uk-cyber-essentials-CE-20",
    framework_slug: "uk-cyber-essentials",
    code: "CE-20",
    title: "Keep anti-malware signatures and engines up to date",
    description:
      "Anti-malware software must be configured to update its signatures (virus definitions) and scanning engine automatically and frequently — at minimum once per day. Out-of-date signatures leave devices vulnerable to newly discovered malware.",
    plain_english:
      "New viruses and malware appear every day. Your antivirus needs to download the latest threat definitions at least once a day to keep up. This is usually automatic, but worth checking that updates have not been turned off or are failing silently.",
    guidance:
      "1. Open your anti-malware software and check when definitions were last updated — it should be within the last 24 hours. 2. Confirm automatic updates are enabled (in Windows Defender: Virus & threat protection > Protection updates > Check for updates). 3. If updates are failing, check that the device has internet access and that no firewall rule is blocking update servers. 4. For centrally managed antivirus products, check the management console for any devices with outdated definitions. 5. Set up alerts in your antivirus management dashboard to notify you if any device goes more than 48 hours without an update. 6. Include a 'definition last updated' check in your monthly IT health review.",
    category: "Malware Protection",
    effort_estimate: "quick_win",
    sort_order: 20,
  },

  // ─── Category 5: Patch Management ─────────────────────────────────

  {
    id: "uk-cyber-essentials-CE-21",
    framework_slug: "uk-cyber-essentials",
    code: "CE-21",
    title: "Use only supported and licensed software",
    description:
      "All software installed on devices in scope must be currently supported by the vendor with regular security updates. Unsupported or end-of-life software such as Windows 7 or Office 2010 must be removed or replaced, as it no longer receives security patches.",
    plain_english:
      "If the software maker has stopped releasing security fixes for it, you need to stop using it. Running old, unsupported software like Windows 7 is like having a door with a lock the manufacturer no longer fixes when someone finds a way to pick it.",
    guidance:
      "1. Create an inventory of all software installed across your business, including operating systems, office suites, and line-of-business applications. 2. Check each product against the vendor's lifecycle page to confirm it is still in supported (receiving security updates) status. 3. Flag any end-of-life products — common culprits are old Windows versions, outdated PHP, Java, or .NET runtimes, and legacy accounting software. 4. Plan migration to supported alternatives for anything flagged, prioritising internet-facing software. 5. Budget for replacements in your next spending cycle if upgrades are not free. 6. Remove unsupported software immediately if no data or workflow depends on it.",
    category: "Patch Management",
    effort_estimate: "few_days",
    sort_order: 21,
  },
  {
    id: "uk-cyber-essentials-CE-22",
    framework_slug: "uk-cyber-essentials",
    code: "CE-22",
    title: "Apply critical and high-risk patches within 14 days",
    description:
      "Security patches rated as critical or high risk by the vendor must be applied within 14 days of release. This applies to all software in scope including operating systems, web browsers, office suites, and other applications.",
    plain_english:
      "When Microsoft, Apple, or any software vendor releases a security fix marked as critical, you have a two-week window to install it. After that, attackers have had plenty of time to write exploits for the vulnerability it fixes.",
    guidance:
      "1. Enable automatic updates on all operating systems (Windows Update, macOS Software Update) and set them to install updates as soon as they are available. 2. Subscribe to security advisory emails or RSS feeds from your key vendors (Microsoft, Adobe, etc.) so you know when critical patches drop. 3. Check Microsoft 365 admin centre or Google Workspace admin for pending updates across your cloud services. 4. After Patch Tuesday (second Tuesday of each month), verify within one week that critical patches have been applied to all devices. 5. For any patch that cannot be applied automatically, assign it to your IT person with a deadline of 14 days from release. 6. Keep a simple log of patch dates for your Cyber Essentials audit evidence.",
    category: "Patch Management",
    effort_estimate: "half_day",
    sort_order: 22,
  },
  {
    id: "uk-cyber-essentials-CE-23",
    framework_slug: "uk-cyber-essentials",
    code: "CE-23",
    title: "Keep operating systems patched and up to date",
    description:
      "Operating systems on all devices — including desktops, laptops, tablets, and smartphones — must be kept up to date with the latest security patches. Devices that cannot be updated should be isolated from the network or replaced.",
    plain_english:
      "Windows, macOS, iOS, Android — whatever your team uses, the operating system needs to be kept up to date. If a device is too old to get updates anymore, it needs to be replaced or at least disconnected from the company network.",
    guidance:
      "1. Check each device's operating system version: Windows (Settings > System > About), macOS (Apple menu > About This Mac), iOS/Android (Settings > About). 2. Ensure automatic OS updates are turned on. On Windows, go to Settings > Windows Update > Advanced Options and confirm updates are set to install automatically. 3. For company-managed mobile devices, use MDM to enforce OS updates and set a deadline for compliance. 4. Identify any devices running outdated OS versions that no longer receive security updates (e.g. Windows 8.1, Android 10 and below). 5. Replace or isolate these devices from the network. 6. Run a monthly check to confirm all devices are on a supported and patched OS version.",
    category: "Patch Management",
    effort_estimate: "half_day",
    sort_order: 23,
  },
  {
    id: "uk-cyber-essentials-CE-24",
    framework_slug: "uk-cyber-essentials",
    code: "CE-24",
    title: "Keep applications and browser plugins patched and up to date",
    description:
      "All applications, browser extensions, and plugins installed on in-scope devices must be kept up to date with the latest security patches. This is particularly important for web browsers, PDF readers, email clients, and office productivity software.",
    plain_english:
      "It is not just Windows or macOS that needs updating — every application on your computers does too. Web browsers, PDF readers, Zoom, Slack, and anything else you use can all have security holes. Keep them all up to date.",
    guidance:
      "1. Enable auto-update in your web browsers: Chrome and Edge update automatically by default — confirm by visiting chrome://settings/help or edge://settings/help. 2. Enable auto-update in other key applications: Adobe Reader, Zoom, Microsoft Office, and any other frequently used software. 3. Remove browser extensions or plugins that are no longer needed or maintained by the developer. 4. Use a tool like Windows Package Manager (winget upgrade --all) or Patch My PC to streamline third-party application updates. 5. Check for application updates weekly as part of your IT routine. 6. Pay particular attention to Java, Flash (which should be removed entirely), and any other browser plugins — these are historically common attack vectors.",
    category: "Patch Management",
    effort_estimate: "half_day",
    sort_order: 24,
  },
  {
    id: "uk-cyber-essentials-CE-25",
    framework_slug: "uk-cyber-essentials",
    code: "CE-25",
    title: "Enable automatic updates wherever possible",
    description:
      "Automatic update mechanisms must be enabled on all software and devices where available. Relying on manual patching is error-prone and increases the likelihood that critical vulnerabilities will remain unpatched beyond the 14-day window.",
    plain_english:
      "Turn on automatic updates for everything you can. People forget, get busy, or click 'remind me later' indefinitely. Automatic updates take the human element out of it and make sure security fixes are applied without anyone having to remember.",
    guidance:
      "1. On Windows, open Settings > Windows Update > Advanced Options and ensure 'Receive updates for other Microsoft products' is toggled on. Confirm 'Pause updates' is not active. 2. On macOS, go to System Settings > General > Software Update > Automatic Updates and enable all options including 'Install Security Responses and system files'. 3. In your web browsers, confirm auto-updates are enabled and that the browser restarts regularly to apply pending updates. 4. In Microsoft 365 apps, go to File > Account > Update Options and ensure 'Enable Updates' is selected. 5. For mobile devices, enable auto-update for apps in the App Store (iOS) or Google Play Store (Android). 6. Document any software where automatic updates are not available, and add manual update checks for those to your monthly IT calendar.",
    category: "Patch Management",
    effort_estimate: "quick_win",
    sort_order: 25,
  },
];
