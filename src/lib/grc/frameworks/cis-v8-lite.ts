import type { FrameworkDefinition, ControlDefinition } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const CIS_CONTROLS_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "cis-controls-lite",
  name: "CIS Controls v8 Lite",
  description:
    "A prioritised set of cybersecurity safeguards based on the CIS Critical Security Controls Implementation Group 1 (IG1) — the essential cyber hygiene controls applicable to any organisation worldwide.",
  version: "8.0",
  region: "global",
  regions_applicable: ["global"],
  category: "best_practice",
  tier_required: "free",
  sort_order: 10,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const CIS_CONTROLS_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────────
  // Category: Inventory & Control of Enterprise Assets
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-01",
    framework_slug: "cis-controls-lite",
    code: "CIS-01",
    title: "Maintain an inventory of all business devices (laptops, desktops, phones, tablets)",
    description:
      "Establish and maintain an accurate, up-to-date inventory of all enterprise assets that are capable of storing or processing data, including laptops, desktops, mobile phones, tablets, and any other end-user devices.",
    plain_english:
      "Keep a list of every device your business uses — laptops, desktops, phones, and tablets. Think of it like a register: you need to know what you have before you can protect it. A simple spreadsheet with the device type, owner, and serial number is a great start.",
    guidance:
      "Create a spreadsheet or use a simple asset-tracking tool listing every device in the business. Record the device type, make/model, serial number, assigned user, and operating system. Update the list whenever a device is purchased, reassigned, or retired. Review the inventory at least quarterly to catch anything missing. Consider labelling devices with asset tags to make tracking easier.",
    category: "Inventory & Control of Enterprise Assets",
    effort_estimate: "half_day",
    sort_order: 1,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-02",
    framework_slug: "cis-controls-lite",
    code: "CIS-02",
    title: "Ensure only authorised devices can access the business network",
    description:
      "Implement controls to ensure that only inventoried and approved devices are able to connect to the organisation's network, reducing the risk posed by unknown or unmanaged hardware.",
    plain_english:
      "Only devices that your business knows about and has approved should be able to connect to your Wi-Fi or network. This stops unknown or personal devices from introducing security risks. It is similar to only giving office keys to people who actually work there.",
    guidance:
      "Set a strong, unique Wi-Fi password and do not share it publicly. Use MAC address filtering or a separate guest network to keep unapproved devices off the main business network. If you use a managed router or firewall, enable the feature that alerts you when a new device connects. Periodically review connected devices and remove any that are not recognised. For remote workers, require a VPN connection before accessing internal resources.",
    category: "Inventory & Control of Enterprise Assets",
    effort_estimate: "half_day",
    sort_order: 2,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-03",
    framework_slug: "cis-controls-lite",
    code: "CIS-03",
    title: "Address unauthorised devices within 1 week of discovery",
    description:
      "Establish a process to investigate and remediate any unauthorised device discovered on the network within one week, either by authorising, quarantining, or removing it.",
    plain_english:
      "If you spot a device on your network that should not be there, deal with it within a week. That might mean finding out who it belongs to and approving it, or disconnecting it. The longer an unknown device sits on your network, the bigger the risk.",
    guidance:
      "Define a simple procedure: when an unknown device is found, log it and assign someone to investigate within 48 hours. Determine whether the device should be authorised, moved to a guest network, or removed entirely. Block or quarantine the device until a decision is made. Keep a record of each incident and the action taken. Review this process during your quarterly inventory check to ensure it is working.",
    category: "Inventory & Control of Enterprise Assets",
    effort_estimate: "quick_win",
    sort_order: 3,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Inventory & Control of Software Assets
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-04",
    framework_slug: "cis-controls-lite",
    code: "CIS-04",
    title: "Maintain an inventory of all software used in the business",
    description:
      "Establish and maintain an accurate inventory of all software installed or used across the organisation, including operating systems, applications, and cloud services.",
    plain_english:
      "Make a list of every piece of software your business uses — from Microsoft Office to your accounting package to any free tools staff have downloaded. Knowing what software you have helps you keep it updated and spot anything that should not be there.",
    guidance:
      "Create a spreadsheet listing every application, its version, where it is installed, and who is responsible for it. Include cloud/SaaS tools (e.g. Xero, Slack, Google Workspace) as well as desktop software. Ask each team member to report what they use day-to-day — people often install tools the business does not know about. Review and update the list at least every six months. Use this list to identify software that needs updating or replacing.",
    category: "Inventory & Control of Software Assets",
    effort_estimate: "half_day",
    sort_order: 4,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-05",
    framework_slug: "cis-controls-lite",
    code: "CIS-05",
    title: "Ensure only authorised and licensed software is installed",
    description:
      "Implement controls to ensure that only approved and properly licensed software is installed on organisational assets, preventing the use of unauthorised or pirated applications.",
    plain_english:
      "Only software that the business has approved and paid for (where needed) should be on your devices. Unapproved software can contain malware, create legal issues, or open security holes. Think of it as a whitelist of tools your team is allowed to use.",
    guidance:
      "Publish a list of approved software and share it with all staff. Restrict the ability to install software to administrators only, where practical. On Windows, use standard (non-admin) user accounts so staff cannot install programs without approval. On Macs, enable Gatekeeper settings to allow only App Store and identified developer apps. Periodically audit installed software against the approved list and remove anything that is not authorised.",
    category: "Inventory & Control of Software Assets",
    effort_estimate: "half_day",
    sort_order: 5,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-06",
    framework_slug: "cis-controls-lite",
    code: "CIS-06",
    title: "Remove unsupported or end-of-life software",
    description:
      "Identify and remove or replace software that is no longer supported by the vendor, as unsupported software no longer receives security patches and presents ongoing risk.",
    plain_english:
      "If a piece of software is no longer getting security updates from the company that made it — like old versions of Windows or an accounting package that has been discontinued — you need to replace or remove it. Outdated software is one of the easiest ways for attackers to break in.",
    guidance:
      "Check each item on your software inventory for its support status — vendor websites usually publish end-of-life dates. Flag any software that is no longer receiving security updates. Create a plan to migrate to a supported alternative before support ends. If immediate replacement is not possible, isolate the system running the old software from the rest of the network. Set a calendar reminder to check software support dates every six months.",
    category: "Inventory & Control of Software Assets",
    effort_estimate: "few_days",
    sort_order: 6,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Data Protection
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-07",
    framework_slug: "cis-controls-lite",
    code: "CIS-07",
    title: "Identify and classify sensitive business data",
    description:
      "Identify the types of sensitive data the organisation holds, classify them by sensitivity level, and document where they are stored and processed.",
    plain_english:
      "Work out what important or sensitive information your business has — customer details, financial records, employee data, trade secrets — and note where it is kept. You cannot protect your data if you do not know what you have or where it lives.",
    guidance:
      "List the main types of data your business handles (e.g. customer personal information, payment details, employee records, intellectual property). For each type, note where it is stored — on laptops, in the cloud, in email, on paper. Assign a simple classification such as 'Public', 'Internal', or 'Confidential'. Focus first on data that would cause real harm if it were leaked or lost. Document this in a one-page data register and review it annually.",
    category: "Data Protection",
    effort_estimate: "half_day",
    sort_order: 7,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-08",
    framework_slug: "cis-controls-lite",
    code: "CIS-08",
    title: "Encrypt sensitive data on laptops and portable devices",
    description:
      "Enable full-disk encryption on all laptops, portable devices, and removable media that store sensitive organisational data, ensuring data remains protected if a device is lost or stolen.",
    plain_english:
      "Turn on encryption for laptops, tablets, and USB drives that hold business data. Encryption scrambles the data so that if a device is lost or stolen, nobody can read the files without the password. Most modern devices have this built in — you just need to switch it on.",
    guidance:
      "On Windows, enable BitLocker through Settings > Privacy & Security > Device Encryption (or BitLocker in Control Panel). On Mac, enable FileVault via System Settings > Privacy & Security > FileVault. On iPhones and modern Android phones, encryption is on by default as long as a passcode is set. For USB drives containing sensitive data, use BitLocker To Go or a similar encryption tool. Save recovery keys in a secure location (not on the same device).",
    category: "Data Protection",
    effort_estimate: "half_day",
    sort_order: 8,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-09",
    framework_slug: "cis-controls-lite",
    code: "CIS-09",
    title: "Encrypt sensitive data in transit (HTTPS, TLS for email)",
    description:
      "Ensure that sensitive data is encrypted when transmitted over networks by enforcing HTTPS on websites, TLS on email, and encrypted connections for remote access.",
    plain_english:
      "When data travels over the internet — whether someone is using your website, sending an email, or logging in remotely — it should be encrypted so nobody can intercept and read it. Look for the padlock icon in the browser and make sure your website uses HTTPS.",
    guidance:
      "Ensure your business website uses HTTPS by installing an SSL/TLS certificate (most hosting providers offer free certificates via Let's Encrypt). Configure your email provider to enforce TLS encryption for messages in transit. Use a VPN for staff accessing business systems remotely. Avoid transmitting sensitive data over unencrypted channels like plain HTTP or unprotected public Wi-Fi. Test your website at ssllabs.com to verify your encryption is configured correctly.",
    category: "Data Protection",
    effort_estimate: "half_day",
    sort_order: 9,
    automated_check_type: "website_scan",
  },
  {
    id: "cis-controls-lite-CIS-10",
    framework_slug: "cis-controls-lite",
    code: "CIS-10",
    title: "Securely dispose of data when no longer needed",
    description:
      "Establish processes to securely delete or destroy data and media when they are no longer required for business or regulatory purposes, preventing unauthorised recovery.",
    plain_english:
      "When you no longer need sensitive data — old customer records, a retired laptop, paper files — dispose of it properly. Simply deleting a file or throwing a hard drive in the bin is not enough; the data can often be recovered. Proper disposal means the data is truly gone.",
    guidance:
      "Use secure deletion software (e.g. Eraser for Windows, Secure Empty Trash alternatives for Mac) to wipe files rather than just deleting them. For retiring computers or hard drives, perform a full factory reset or use a disk-wiping tool that overwrites all data. Physically destroy hard drives or SSDs if they contained highly sensitive data. Shred paper documents containing sensitive information. Keep a disposal log recording what was destroyed, when, and by whom.",
    category: "Data Protection",
    effort_estimate: "quick_win",
    sort_order: 10,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Secure Configuration
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-11",
    framework_slug: "cis-controls-lite",
    code: "CIS-11",
    title: "Establish secure configurations for all business devices",
    description:
      "Develop, document, and apply standardised security configurations for all enterprise devices, including workstations, laptops, servers, and mobile devices.",
    plain_english:
      "Set up every business device with security in mind from the start. That means turning on firewalls, setting screen lock timeouts, enabling automatic updates, and making sure antivirus is running. Having a standard setup means every device gets the same level of protection.",
    guidance:
      "Create a simple checklist of security settings that every device should have: firewall enabled, screen lock after 5 minutes of inactivity, automatic OS updates turned on, antivirus/endpoint protection active, and guest accounts disabled. Apply this checklist whenever a new device is set up. For mobile devices, require a PIN or biometric lock and enable remote wipe capability. Document the standard configuration so anyone setting up a device can follow it consistently. Review and update the checklist annually.",
    category: "Secure Configuration",
    effort_estimate: "half_day",
    sort_order: 11,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-12",
    framework_slug: "cis-controls-lite",
    code: "CIS-12",
    title: "Establish secure configurations for all business software",
    description:
      "Apply security-focused configurations to all business software, including web browsers, email clients, office applications, and cloud services, reducing attack surface.",
    plain_english:
      "Configure your business software to be as secure as possible out of the gate. That includes things like turning off macros in Office documents, blocking pop-ups in browsers, and enabling the built-in security features that most software already offers but leaves turned off by default.",
    guidance:
      "Disable macros by default in Microsoft Office or Google Workspace (allow exceptions only when needed). Configure web browsers to block pop-ups and warn about dangerous downloads. Enable automatic updates for all applications. Turn on built-in spam and phishing filters in your email service. Review the security settings of major cloud services (e.g. Google Workspace Admin, Microsoft 365 Security Centre) and apply recommended hardening steps. Document each setting so it can be reapplied if software is reinstalled.",
    category: "Secure Configuration",
    effort_estimate: "half_day",
    sort_order: 12,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-13",
    framework_slug: "cis-controls-lite",
    code: "CIS-13",
    title: "Change all default passwords on systems and devices",
    description:
      "Replace all vendor-supplied or default passwords on network devices, operating systems, applications, and other systems with strong, unique credentials before deployment.",
    plain_english:
      "Every router, printer, security camera, and piece of software comes with a factory-set password like 'admin' or 'password'. Attackers know these defaults and try them first. Change every default password to something strong and unique before the device goes into use.",
    guidance:
      "Make a list of all devices and systems in your business that have passwords (routers, printers, Wi-Fi access points, NAS drives, security cameras, software admin panels). Check each one and change any that still use the factory default password. Use strong, unique passwords — at least 12 characters with a mix of letters, numbers, and symbols. Store the new passwords in a password manager, not on sticky notes. Include this step in your new-device setup checklist so it is never missed.",
    category: "Secure Configuration",
    effort_estimate: "quick_win",
    sort_order: 13,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-14",
    framework_slug: "cis-controls-lite",
    code: "CIS-14",
    title: "Remove or disable unnecessary services and features",
    description:
      "Identify and disable or uninstall unnecessary services, ports, protocols, and software features on all enterprise assets to reduce the attack surface.",
    plain_english:
      "Devices and software often come with extra features turned on that your business does not need — things like remote desktop, file sharing services, or Bluetooth. Every extra feature is another door an attacker could try to open. Turn off anything you are not actively using.",
    guidance:
      "Review each device for services you do not use: Remote Desktop, FTP, Telnet, Bluetooth (if not needed), unused sharing protocols. On Windows, check Settings > Apps to uninstall unused applications and Services to disable unneeded background services. On routers, disable remote management, UPnP, and WPS if not required. On servers or NAS devices, turn off any services you do not actively use. Document which services are intentionally enabled and why, so the next person knows it was a deliberate choice.",
    category: "Secure Configuration",
    effort_estimate: "half_day",
    sort_order: 14,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Account Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-15",
    framework_slug: "cis-controls-lite",
    code: "CIS-15",
    title: "Maintain an inventory of all user accounts",
    description:
      "Establish and maintain a comprehensive inventory of all user accounts across the organisation's systems and services, including local, cloud, and third-party accounts.",
    plain_english:
      "Keep a list of every user account across all your business systems — email, cloud services, accounting software, and so on. This helps you spot orphaned accounts, know who has access to what, and quickly disable access when someone leaves.",
    guidance:
      "Create a spreadsheet or use your identity provider's dashboard to list every account on every system. Include the person's name, their username/email, which system the account is on, and their role (admin, standard user, etc.). Cross-reference with your HR records to identify accounts for people who have left. Check for shared or generic accounts (e.g. info@, admin@) and note who actually uses them. Review the list at least quarterly.",
    category: "Account Management",
    effort_estimate: "half_day",
    sort_order: 15,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-16",
    framework_slug: "cis-controls-lite",
    code: "CIS-16",
    title: "Use unique accounts for each person (no shared logins)",
    description:
      "Ensure that every individual who accesses organisational systems has their own unique account, prohibiting the use of shared, group, or generic credentials.",
    plain_english:
      "Every person in your business should have their own login for each system they use. Sharing logins (like everyone using the same admin password) means you can never tell who did what, and you cannot revoke one person's access without affecting everyone else.",
    guidance:
      "Audit your systems for any shared accounts — common culprits include a shared 'admin' login, a generic email account password, or a single login for accounting software. Create individual accounts for each person who needs access. If a system has limited licences, investigate whether cheaper per-user plans are available rather than sharing a single login. Use a password manager so each person can manage their own unique, strong passwords. Make 'no shared accounts' a policy that is communicated to all staff.",
    category: "Account Management",
    effort_estimate: "half_day",
    sort_order: 16,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-17",
    framework_slug: "cis-controls-lite",
    code: "CIS-17",
    title: "Disable accounts for departed staff promptly",
    description:
      "Establish a process to disable or remove user accounts within 24 hours of an employee or contractor departing the organisation, preventing continued access to systems and data.",
    plain_english:
      "When someone leaves your business — whether they resign, are let go, or finish a contract — disable all their accounts on the same day. A former employee who still has access to your systems is a serious security risk, even if they left on good terms.",
    guidance:
      "Create a staff departure checklist that includes disabling accounts on every system the person used: email, cloud services, VPN, financial software, and internal tools. Ideally, account deactivation should happen on or before the person's last day. Change any shared passwords or Wi-Fi credentials the person knew. Reassign ownership of shared files and mailboxes. If you use a directory service like Google Workspace or Microsoft 365, disabling the main account will cascade to connected services. Review your account inventory quarterly to catch any accounts that were missed.",
    category: "Account Management",
    effort_estimate: "quick_win",
    sort_order: 17,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-18",
    framework_slug: "cis-controls-lite",
    code: "CIS-18",
    title: "Restrict administrator privileges to dedicated accounts",
    description:
      "Ensure that administrative access is limited to dedicated admin accounts that are used only for performing administrative tasks, separate from everyday user accounts.",
    plain_english:
      "People who need admin-level access (to install software, change settings, or manage users) should have a separate admin account for those tasks and use a normal account for everyday work like email and web browsing. This way, if their daily account is compromised, the attacker does not automatically get admin access too.",
    guidance:
      "Identify who currently has admin access across your systems. Create separate admin accounts for those people (e.g. john.admin@company.com) and standard accounts for their day-to-day work. Admin accounts should only be used when performing administrative tasks, never for email or web browsing. Limit the total number of admin accounts to the minimum necessary. Review who holds admin access at least quarterly and remove it from anyone who no longer needs it.",
    category: "Account Management",
    effort_estimate: "half_day",
    sort_order: 18,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-19",
    framework_slug: "cis-controls-lite",
    code: "CIS-19",
    title: "Require MFA for all remote and administrative access",
    description:
      "Enforce multi-factor authentication for all remote access to organisational systems (e.g. VPN, remote desktop) and all administrative or privileged account access.",
    plain_english:
      "Multi-factor authentication (MFA) means needing a second proof of identity — like a code from your phone — on top of your password. Require it for anyone logging in remotely or using an admin account. MFA stops most account takeovers because a stolen password alone is not enough.",
    guidance:
      "Enable MFA on all remote access points: VPN, remote desktop, cloud email, and any system accessible from the internet. Use an authenticator app (e.g. Microsoft Authenticator, Google Authenticator) rather than SMS codes where possible, as app-based MFA is more secure. Ensure all administrator accounts require MFA regardless of where they log in from. Provide staff with clear instructions on how to set up MFA on their devices. Keep backup codes or a recovery process in case someone loses their MFA device.",
    category: "Account Management",
    effort_estimate: "half_day",
    sort_order: 19,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Access Control Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-20",
    framework_slug: "cis-controls-lite",
    code: "CIS-20",
    title: "Define and enforce which data and systems each role can access",
    description:
      "Implement role-based access controls so that each user can only access the data and systems necessary for their role, following the principle of least privilege.",
    plain_english:
      "Not everyone in the business needs access to everything. Your accountant needs the financial system but probably not the HR files, and your marketing person needs the website CMS but not the payroll. Give people access only to what they need for their job.",
    guidance:
      "List the key roles in your business (e.g. owner, office manager, sales, accounts, IT) and document which systems and data each role needs access to. Configure access permissions in each system so people only see what they need. Most cloud services (Google Workspace, Microsoft 365, Xero) have built-in role or permission features — use them. When someone changes role internally, review and adjust their access. Conduct an access review at least twice a year to catch any permissions that are too broad.",
    category: "Access Control Management",
    effort_estimate: "half_day",
    sort_order: 20,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-21",
    framework_slug: "cis-controls-lite",
    code: "CIS-21",
    title: "Require MFA for externally-exposed applications",
    description:
      "Enforce multi-factor authentication on all applications and services that are accessible from outside the organisation's network, including web portals, email, and cloud services.",
    plain_english:
      "Any system that can be reached from the internet — your email, cloud file storage, accounting software, CRM — should require MFA to log in. These are the front doors of your business online, and a password alone is no longer good enough to protect them.",
    guidance:
      "List all applications your staff access over the internet (email, CRM, accounting, file storage, project management, etc.). Enable MFA on each one — most major cloud services support it in their security settings. Prioritise email and file storage first, as these are the most common targets. If a service does not support MFA, consider switching to one that does or placing it behind a VPN. Communicate the change to staff in advance and provide setup guides.",
    category: "Access Control Management",
    effort_estimate: "half_day",
    sort_order: 21,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-22",
    framework_slug: "cis-controls-lite",
    code: "CIS-22",
    title: "Require MFA for all administrative access",
    description:
      "Enforce multi-factor authentication for all accounts with administrative or elevated privileges across every system and service in the organisation.",
    plain_english:
      "Every admin account in every system — your email admin panel, your website hosting, your router, your cloud services — must use MFA. Admin accounts are the keys to the kingdom, and they are the first accounts attackers target.",
    guidance:
      "Identify every account in your business that has administrator or elevated privileges. Enable MFA on each one, using an authenticator app as the preferred method. If a system does not support MFA for admin accounts, document this as a risk and look for alternative protections (e.g. restricting admin access to specific IP addresses). Test MFA for each admin account to ensure it works correctly. Maintain a secure record of MFA recovery codes in case an admin loses access to their MFA device.",
    category: "Access Control Management",
    effort_estimate: "half_day",
    sort_order: 22,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Continuous Vulnerability Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-23",
    framework_slug: "cis-controls-lite",
    code: "CIS-23",
    title: "Apply critical security patches within 14 days",
    description:
      "Establish a process to apply critical and high-severity security patches to operating systems, applications, and firmware within 14 days of release.",
    plain_english:
      "When a software company releases an important security fix, apply it within two weeks. Attackers often start exploiting known weaknesses within days of a patch being announced, so speed matters. The longer you wait, the more exposed you are.",
    guidance:
      "Enable notifications for security updates from your major software vendors (Microsoft, Apple, Google, Adobe, etc.). When a critical patch is released, test it on one device first, then roll it out to all devices within 14 days. For cloud services, patches are usually applied automatically by the provider — verify this is the case. Keep a log of when patches were applied. If a patch cannot be applied within 14 days (e.g. compatibility issues), document the risk and implement a temporary workaround.",
    category: "Continuous Vulnerability Management",
    effort_estimate: "half_day",
    sort_order: 23,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-24",
    framework_slug: "cis-controls-lite",
    code: "CIS-24",
    title: "Enable automatic updates where possible",
    description:
      "Configure operating systems, applications, and firmware to automatically download and install security updates, reducing the window of exposure to known vulnerabilities.",
    plain_english:
      "Turn on automatic updates for everything you can — operating systems, web browsers, phone apps, and business software. Automatic updates ensure you get security fixes as soon as they are available without relying on someone remembering to do it manually.",
    guidance:
      "On Windows, go to Settings > Windows Update and enable automatic updates. On Mac, enable automatic updates in System Settings > General > Software Update. Enable auto-update in Chrome, Firefox, and Edge browsers. On mobile devices, enable automatic app updates in the App Store or Google Play settings. For business software that does not support automatic updates, set a monthly calendar reminder to check for and apply updates. Document any systems where auto-updates have been deliberately disabled and the reason why.",
    category: "Continuous Vulnerability Management",
    effort_estimate: "quick_win",
    sort_order: 24,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-25",
    framework_slug: "cis-controls-lite",
    code: "CIS-25",
    title: "Scan for vulnerabilities at least quarterly",
    description:
      "Perform vulnerability scans on all externally-facing and critical internal systems at least quarterly to identify and prioritise security weaknesses.",
    plain_english:
      "At least once every three months, run a scan to check your systems for known security weaknesses. Free and affordable tools exist that can check your website and network for common vulnerabilities. Think of it as a health check-up for your technology.",
    guidance:
      "For your website, use a free scanner like Qualys SSL Labs, Mozilla Observatory, or SecurityHeaders.com to check for common issues. For your network, consider an affordable vulnerability scanner such as Tenable Nessus Essentials (free for up to 16 IPs) or similar tools. Schedule scans quarterly and review the results, focusing on critical and high-severity findings first. Track remediation progress and re-scan after fixing issues to confirm they are resolved. If you lack in-house expertise, consider engaging an IT provider to run and interpret the scans.",
    category: "Continuous Vulnerability Management",
    effort_estimate: "half_day",
    sort_order: 25,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Audit Log Management
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-26",
    framework_slug: "cis-controls-lite",
    code: "CIS-26",
    title: "Enable logging on all critical business systems",
    description:
      "Enable audit logging on all critical enterprise assets and services, including servers, workstations, cloud platforms, and network devices, to support detection and investigation.",
    plain_english:
      "Turn on activity logging for your important systems — your email platform, cloud services, file servers, and network equipment. Logs are like CCTV for your IT systems: if something goes wrong, they help you work out what happened, when, and who was involved.",
    guidance:
      "For cloud services (Google Workspace, Microsoft 365), verify that audit logging is enabled in the admin console — it usually is by default, but check. For on-premises servers, enable Windows Event Logging or syslog on Linux systems. On your router or firewall, enable connection logging. Ensure logs are retained for at least 90 days (many cloud services retain them for longer by default). Confirm that log storage has enough capacity and will not be silently overwritten.",
    category: "Audit Log Management",
    effort_estimate: "half_day",
    sort_order: 26,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-27",
    framework_slug: "cis-controls-lite",
    code: "CIS-27",
    title: "Ensure logs include who, what, when, and where",
    description:
      "Configure audit logs to capture essential details for each event: the user identity, the action performed, the timestamp, and the source IP address or system involved.",
    plain_english:
      "Your logs should record four key things for every event: who did it, what they did, when they did it, and from where (which device or IP address). Without these details, a log entry is not very useful when you need to investigate a problem.",
    guidance:
      "Check the logging configuration of each critical system and ensure it captures: username or account, the action or event type, a timestamp with date and time, and the source IP address or device name. Most cloud platforms log this by default — verify by viewing a sample log entry. For on-premises systems, adjust logging levels if needed (e.g. Windows Security Audit Policy). Test by performing a sample action and checking that the log entry includes all four elements. Document your logging standards so they are applied consistently to any new system.",
    category: "Audit Log Management",
    effort_estimate: "quick_win",
    sort_order: 27,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-28",
    framework_slug: "cis-controls-lite",
    code: "CIS-28",
    title: "Review logs for suspicious activity regularly",
    description:
      "Establish a regular process to review audit logs for indicators of suspicious or unauthorised activity, with defined escalation procedures for identified anomalies.",
    plain_english:
      "Having logs is only useful if someone actually looks at them. Set up a regular habit — weekly or monthly — of checking your logs for anything unusual, like logins from unexpected locations, failed login attempts, or access at odd hours. Many cloud platforms can send you automatic alerts for suspicious events.",
    guidance:
      "Enable built-in alert features in your cloud platforms: Google Workspace has Alert Centre, Microsoft 365 has Security Alerts — configure them to email you about suspicious sign-ins and unusual activity. Set a weekly calendar reminder to briefly review alerts and any flagged events. Look for: multiple failed login attempts, logins from unusual locations or at unusual times, new admin accounts being created, and large-scale file downloads or deletions. Document what you consider 'normal' activity so that anomalies stand out more clearly. If you spot something suspicious, follow your incident response plan.",
    category: "Audit Log Management",
    effort_estimate: "half_day",
    sort_order: 28,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Email & Web Browser Protections
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-29",
    framework_slug: "cis-controls-lite",
    code: "CIS-29",
    title: "Use email filtering to block known malicious senders and attachments",
    description:
      "Implement email filtering and anti-malware capabilities to block messages from known malicious senders, quarantine suspicious attachments, and reduce phishing risk.",
    plain_english:
      "Use an email filtering service that automatically blocks known spam, phishing emails, and dangerous attachments before they reach your staff's inboxes. Most business email providers include this — you just need to make sure it is turned on and configured properly.",
    guidance:
      "If you use Google Workspace, review the spam and phishing protection settings in the Admin Console under Security. If you use Microsoft 365, configure Exchange Online Protection and anti-phishing policies in the Security Centre. Enable attachment scanning to block executable files (.exe, .bat, .js) and known malware. Consider enabling link scanning, which checks URLs in emails for known threats. Quarantine suspicious messages rather than delivering them, and review the quarantine regularly. Test your filtering by sending a test phishing email (use a service like KnowBe4 or Gophish).",
    category: "Email & Web Browser Protections",
    effort_estimate: "half_day",
    sort_order: 29,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-30",
    framework_slug: "cis-controls-lite",
    code: "CIS-30",
    title: "Configure web browsers to block known malicious websites",
    description:
      "Configure all web browsers to use safe browsing features that warn users about or block access to known malicious, phishing, and deceptive websites.",
    plain_english:
      "Make sure the web browsers your team uses (Chrome, Edge, Firefox, Safari) have their built-in safe browsing features turned on. These features warn you before you visit a website that is known to be dangerous — like a site that tries to steal passwords or install malware.",
    guidance:
      "In Google Chrome, go to Settings > Privacy and Security > Security and select 'Enhanced protection' or at minimum 'Standard protection'. In Microsoft Edge, enable Microsoft Defender SmartScreen via Settings > Privacy, search, and services. In Firefox, ensure 'Block dangerous and deceptive content' is enabled under Settings > Privacy & Security. In Safari, ensure 'Fraudulent sites' warning is enabled under Preferences > Security. Apply these settings across all company devices using group policy or device management if possible. Remind staff never to bypass browser security warnings without checking with IT first.",
    category: "Email & Web Browser Protections",
    effort_estimate: "quick_win",
    sort_order: 30,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-31",
    framework_slug: "cis-controls-lite",
    code: "CIS-31",
    title: "Configure SPF, DKIM, and DMARC on business email domains",
    description:
      "Implement SPF, DKIM, and DMARC email authentication records on all business-owned domains to prevent email spoofing and protect the organisation's brand from being used in phishing attacks.",
    plain_english:
      "SPF, DKIM, and DMARC are special settings on your domain that prove emails from your business are genuine and make it much harder for scammers to send fake emails that look like they come from you. Setting them up protects your customers and staff from phishing emails impersonating your business.",
    guidance:
      "Start with SPF: add a DNS TXT record listing the mail servers authorised to send email on behalf of your domain. Next, set up DKIM: your email provider (Google Workspace, Microsoft 365) will give you a DNS record to publish — follow their specific guide. Finally, create a DMARC record starting with a 'monitor' policy (p=none) so you can see reports without affecting email delivery, then gradually move to a 'quarantine' or 'reject' policy. Use free tools like MXToolbox or dmarcian to check your configuration. Ask your IT provider or domain registrar for help if you are not comfortable editing DNS records.",
    category: "Email & Web Browser Protections",
    effort_estimate: "half_day",
    sort_order: 31,
    automated_check_type: "email_security",
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Data Recovery
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-32",
    framework_slug: "cis-controls-lite",
    code: "CIS-32",
    title: "Perform regular automated backups of important data",
    description:
      "Implement automated backup processes to regularly back up all critical business data, including documents, databases, email, and configuration data.",
    plain_english:
      "Set up automatic backups so your important business data is copied regularly without anyone needing to remember to do it. If ransomware hits, a laptop is stolen, or someone accidentally deletes important files, backups are your safety net — they let you get back up and running.",
    guidance:
      "Identify your most critical data: financial records, customer data, email, key documents, and databases. Use an automated backup solution — cloud backup services (e.g. Backblaze, CrashPlan, or the backup features built into Google Workspace and Microsoft 365) are affordable and reliable. Set backups to run daily at minimum. Verify that backups are actually completing successfully by checking backup reports or logs weekly. Ensure backup data is encrypted, especially if stored in the cloud. Keep at least 30 days of backup history so you can recover from problems that are not discovered immediately.",
    category: "Data Recovery",
    effort_estimate: "half_day",
    sort_order: 32,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-33",
    framework_slug: "cis-controls-lite",
    code: "CIS-33",
    title: "Store at least one backup copy offsite or in the cloud",
    description:
      "Maintain at least one copy of critical backups in a geographically separate location or cloud service to protect against local disasters such as fire, flood, or theft.",
    plain_english:
      "Keep at least one copy of your backups somewhere other than your main office — in the cloud or at another physical location. If a fire, flood, or break-in destroys your office, an offsite backup means your data survives even if the building does not.",
    guidance:
      "If you already back up to a local drive or NAS, add a cloud backup as your offsite copy. Services like Backblaze B2, AWS S3, or built-in cloud backup in Google Workspace / Microsoft 365 work well. Follow the 3-2-1 rule: keep 3 copies of your data, on 2 different types of media, with 1 copy offsite. Ensure the offsite backup is encrypted and access is restricted with strong credentials and MFA. If using a physical offsite location (e.g. a safe deposit box for external drives), rotate the drives regularly. Test that you can actually access and restore from the offsite backup.",
    category: "Data Recovery",
    effort_estimate: "half_day",
    sort_order: 33,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-34",
    framework_slug: "cis-controls-lite",
    code: "CIS-34",
    title: "Test backup restoration at least annually",
    description:
      "Perform test restorations of backups at least annually to verify that backup data is intact, complete, and can be successfully recovered when needed.",
    plain_english:
      "Backups are worthless if they do not actually work when you need them. At least once a year, pick some important files and try restoring them from your backup to make sure the process works. You do not want to discover your backups are broken on the day you desperately need them.",
    guidance:
      "Schedule a backup restoration test at least once a year — put it in the calendar now. Pick a selection of critical files: some recent, some older. Restore them to a test location (not over the originals) and verify they are complete and usable. Test restoring from both your local and offsite/cloud backups. Document the test: what was restored, how long it took, and whether any issues were found. If the test reveals problems, fix them immediately and re-test. Consider testing more frequently (quarterly) if your business data changes rapidly.",
    category: "Data Recovery",
    effort_estimate: "half_day",
    sort_order: 34,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Security Awareness Training
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-35",
    framework_slug: "cis-controls-lite",
    code: "CIS-35",
    title: "Conduct security awareness training for all staff at least annually",
    description:
      "Deliver cybersecurity awareness training to all employees and contractors at least annually, covering current threats, organisational policies, and secure working practices.",
    plain_english:
      "Train everyone in your business on the basics of staying safe online — at least once a year. People are often the weakest link in security, so helping your team recognise threats and follow good practices is one of the most effective things you can do.",
    guidance:
      "Choose a training method that fits your business: online courses (KnowBe4, Proofpoint, or free resources from NCSC/ACSC), in-person sessions, or short video modules. Cover the essentials: recognising phishing, using strong passwords, reporting suspicious activity, safe use of public Wi-Fi, and handling sensitive data. Make training mandatory for all staff, including part-timers and contractors. Keep it practical and relevant — use real-world examples from your industry. Track completion and send reminders to anyone who has not finished. Refresh the content each year to cover new threats.",
    category: "Security Awareness Training",
    effort_estimate: "few_days",
    sort_order: 35,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-36",
    framework_slug: "cis-controls-lite",
    code: "CIS-36",
    title: "Train staff to recognise phishing and social engineering attacks",
    description:
      "Provide specific training on recognising and responding to phishing emails, social engineering attempts, and other deceptive tactics used by attackers to gain access or information.",
    plain_english:
      "Teach your team how to spot fake emails, dodgy links, and people trying to trick them into giving away passwords or sensitive information. Phishing is the number one way businesses get hacked, so this training really matters. Show real examples so people know what to watch out for.",
    guidance:
      "Include dedicated phishing awareness in your security training, using real-world examples of phishing emails (blur any sensitive details). Teach the key warning signs: unexpected urgency, requests for passwords or payment details, misspelled domains, and suspicious links. Show staff how to hover over links to check the real URL before clicking. Consider running simulated phishing tests (tools like KnowBe4 or Gophish) to measure awareness and provide learning moments. Make it easy and blame-free for staff to report suspicious emails — set up a 'report phishing' button in your email client if possible.",
    category: "Security Awareness Training",
    effort_estimate: "half_day",
    sort_order: 36,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-37",
    framework_slug: "cis-controls-lite",
    code: "CIS-37",
    title: "Establish a process for staff to report suspicious activity",
    description:
      "Create and communicate a clear, simple process for all employees to report suspected security incidents, phishing attempts, or any other suspicious activity.",
    plain_english:
      "Make sure everyone in your business knows exactly what to do if they see something suspicious — a weird email, a strange login prompt, or something that just does not feel right. The process should be simple, quick, and judgement-free. The faster people report problems, the faster you can respond.",
    guidance:
      "Define a simple reporting process: who to contact (e.g. the owner, IT person, or a dedicated email address like security@yourcompany.com), how to contact them (email, phone, chat), and what information to include (what happened, when, any screenshots). Communicate this process to all staff during onboarding and in annual security training. Post it somewhere visible — an intranet page, a poster in the office, or a pinned message in your team chat. Emphasise that reporting is encouraged and there is no punishment for false alarms. Acknowledge reports promptly so staff feel their vigilance is valued.",
    category: "Security Awareness Training",
    effort_estimate: "quick_win",
    sort_order: 37,
    automated_check_type: null,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Incident Response
  // ────────────────────────────────────────────────────────────────────
  {
    id: "cis-controls-lite-CIS-38",
    framework_slug: "cis-controls-lite",
    code: "CIS-38",
    title: "Document an incident response plan",
    description:
      "Develop and document an incident response plan that defines roles, responsibilities, communication procedures, and step-by-step actions for responding to cybersecurity incidents.",
    plain_english:
      "Write down a plan for what your business will do if a cyber incident happens — a data breach, a ransomware attack, or a compromised account. When things go wrong, people panic, and a written plan means you are not trying to figure out what to do under pressure.",
    guidance:
      "Create a straightforward document covering: what counts as a security incident, who is in charge of the response, the immediate steps to take (contain, assess, communicate), who needs to be notified (management, affected customers, regulators if required), and how to recover. It does not need to be long — two to four pages is fine for a small business. Include contact details for your IT provider, insurance company, and relevant authorities (e.g. ACSC in Australia, NCSC in the UK, CISA in the US). Store the plan somewhere accessible even if your main systems are down (e.g. printed copy, personal phone). Review and update the plan annually.",
    category: "Incident Response",
    effort_estimate: "few_days",
    sort_order: 38,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-39",
    framework_slug: "cis-controls-lite",
    code: "CIS-39",
    title: "Designate an incident response point of contact",
    description:
      "Designate a specific individual or role as the primary point of contact for coordinating the response to any cybersecurity incident within the organisation.",
    plain_english:
      "Pick one person in your business who will be the go-to person if a cyber incident happens. This does not mean they handle everything alone, but everyone needs to know who to call first. Having a single point of contact avoids confusion and speeds up the response.",
    guidance:
      "Choose someone who is reliable, reasonably tech-savvy, and available — often the business owner in a small company, or the most senior IT-literate person. Document their name, phone number, and email in the incident response plan. Ensure they understand the incident response plan and know the first steps to take. Designate a backup person in case the primary contact is unavailable. Share the contact details with all staff so everyone knows who to call. If your business uses an external IT provider, ensure the designated person knows how to escalate to them quickly.",
    category: "Incident Response",
    effort_estimate: "quick_win",
    sort_order: 39,
    automated_check_type: null,
  },
  {
    id: "cis-controls-lite-CIS-40",
    framework_slug: "cis-controls-lite",
    code: "CIS-40",
    title: "Test the incident response plan at least annually",
    description:
      "Conduct a test or exercise of the incident response plan at least annually to validate its effectiveness, identify gaps, and ensure all personnel understand their roles.",
    plain_english:
      "At least once a year, walk through your incident response plan as a team — either as a tabletop exercise (talking through a scenario) or a simulated drill. Testing reveals gaps in the plan and makes sure everyone knows what to do before a real incident happens.",
    guidance:
      "Schedule a 30-60 minute tabletop exercise annually: present a realistic scenario (e.g. 'We have received a ransomware demand' or 'A staff member clicked a phishing link and their email account was compromised') and walk through the response steps as a group. Discuss: Who does what? Who do we call? How do we communicate with customers? What if our email is down? Note any gaps, confusion, or outdated information in the plan and update it afterwards. Keep it informal and constructive — the goal is learning, not blame. If your business has an IT provider, invite them to participate. Document the exercise and the improvements made.",
    category: "Incident Response",
    effort_estimate: "half_day",
    sort_order: 40,
    automated_check_type: null,
  },
];
