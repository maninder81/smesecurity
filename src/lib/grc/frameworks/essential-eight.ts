import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const ESSENTIAL_EIGHT_FRAMEWORK: FrameworkDefinition = {
  slug: "essential-eight",
  name: "ASD Essential Eight",
  description:
    "The Australian Signals Directorate's Essential Eight mitigation strategies — the most effective baseline cyber security controls recommended for all Australian organisations.",
  version: "July 2024",
  region: "au" as const,
  regions_applicable: ["au", "nz"] as Region[],
  category: "best_practice" as const,
  tier_required: "free" as const,
  sort_order: 20,
  metadata: { maturity_levels: [1, 2, 3] },
};

// ── ML1 Controls ────────────────────────────────────────────────────

export const ESSENTIAL_EIGHT_CONTROLS: ControlDefinition[] = [
  // ─── Strategy 1: Application Control ────────────────────────────
  {
    id: "essential-eight-E8-AC-01",
    framework_slug: "essential-eight",
    code: "E8-AC-01",
    title: "Application control is implemented on workstations",
    description:
      "Application control is deployed on all workstations to restrict the execution of software to an approved set, preventing unauthorised or malicious programs from running.",
    plain_english:
      "Only approved software can run on your team's computers. If someone accidentally downloads a dodgy program, it simply won't be allowed to start.",
    guidance:
      "Enable Windows Defender Application Control (WDAC) or a third-party application whitelisting tool on every workstation. Start by auditing which applications are currently in use, build an allow list, test in audit mode, then enforce. Review the allow list whenever new software is needed.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 1,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-AC-02",
    framework_slug: "essential-eight",
    code: "E8-AC-02",
    title:
      "Application control restricts executables, software libraries, scripts, and installers",
    description:
      "Application control rules cover executables, software libraries (DLLs), scripts (e.g. PowerShell, VBScript), and installer packages to prevent unauthorised code from running in any form.",
    plain_english:
      "Your application control doesn't just block unknown programs -- it also blocks unknown scripts, plugins, and installers so attackers can't sneak code in through a back door.",
    guidance:
      "Ensure your application control policy covers .exe, .dll, .ps1, .vbs, .bat, .cmd, .msi, and .msp file types at a minimum. Use publisher-based or hash-based rules rather than path-based rules where possible. Test thoroughly in audit mode before enforcing.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 2,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-AC-03",
    framework_slug: "essential-eight",
    code: "E8-AC-03",
    title:
      "Application control rules are validated annually or more frequently",
    description:
      "Application control rulesets are reviewed and validated on at least an annual basis to ensure they remain current, removing rules for software no longer required and adding rules for newly approved software.",
    plain_english:
      "At least once a year, someone checks the list of approved software to remove anything you no longer use and add anything new your team needs.",
    guidance:
      "Schedule an annual review of your application control allow list. Cross-reference it against software inventory and licence records. Remove entries for decommissioned applications. Document the review date, who performed it, and what changed. Consider quarterly reviews if your environment changes frequently.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 3,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-AC-04",
    framework_slug: "essential-eight",
    code: "E8-AC-04",
    title: "Microsoft's recommended block rules are implemented",
    description:
      "Microsoft's recommended application block rules are implemented to prevent known vulnerable or commonly abused executables and libraries from running.",
    plain_english:
      "Microsoft publishes a list of programs that attackers love to misuse. You add those to your block list so they can never run on your machines.",
    guidance:
      "Download Microsoft's recommended block rules from the WDAC documentation (search for 'Microsoft recommended block rules'). Merge these into your existing WDAC policy or equivalent tool. Keep the list updated whenever Microsoft publishes changes -- subscribe to their security update notifications.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 4,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-AC-05",
    framework_slug: "essential-eight",
    code: "E8-AC-05",
    title: "Microsoft's recommended driver block rules are implemented",
    description:
      "Microsoft's recommended vulnerable driver block list is implemented to prevent known vulnerable kernel drivers from being loaded, reducing the risk of kernel-level exploitation.",
    plain_english:
      "Drivers are low-level software that talk directly to your hardware. Microsoft keeps a list of drivers with known security holes, and you block all of them so attackers can't exploit them.",
    guidance:
      "Enable the Microsoft Vulnerable Driver Blocklist via Windows Security settings or Group Policy. For WDAC environments, merge Microsoft's recommended driver block rules into your policy. Verify enforcement with a test driver from the list. Review for updates quarterly.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 5,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-AC-06",
    framework_slug: "essential-eight",
    code: "E8-AC-06",
    title: "Allowed and blocked execution events are logged",
    description:
      "Events relating to allowed and blocked application execution attempts are centrally logged to support monitoring, incident investigation, and compliance reporting.",
    plain_english:
      "Every time a program is allowed or blocked from running, that event is recorded in a log. This helps you spot suspicious activity and prove your controls are working.",
    guidance:
      "Configure your application control tool to log both allowed and blocked execution events. Forward these logs to your SIEM or central log management system. Set up alerts for repeated blocked execution attempts from a single workstation, which may indicate compromise attempts. Retain logs for at least 12 months.",
    category: "Application Control",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 6,
    automated_check_type: null,
  },

  // ─── Strategy 2: Patch Applications ─────────────────────────────
  {
    id: "essential-eight-E8-PA-01",
    framework_slug: "essential-eight",
    code: "E8-PA-01",
    title:
      "A vulnerability scanner is used at least fortnightly to identify missing patches for internet-facing services",
    description:
      "An automated vulnerability scanner is run at least every two weeks against all internet-facing services to identify missing patches and known vulnerabilities.",
    plain_english:
      "Every two weeks (at minimum), you run an automated scan on anything your business exposes to the internet -- like your website or email server -- to find missing security updates.",
    guidance:
      "Deploy a vulnerability scanner such as Nessus, Qualys, or OpenVAS. Configure scheduled scans at least fortnightly targeting all internet-facing IP addresses and services. Review scan results promptly and feed findings into your patching workflow. Document scan schedules and retain reports for audit purposes.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 7,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-02",
    framework_slug: "essential-eight",
    code: "E8-PA-02",
    title:
      "Patches for internet-facing services are applied within 2 weeks of release",
    description:
      "Security patches, updates, and vendor mitigations for vulnerabilities in internet-facing services are applied within two weeks of release, or within 48 hours if an exploit exists.",
    plain_english:
      "When a security update comes out for any of your internet-facing systems, you install it within two weeks. If attackers are already exploiting the vulnerability, you patch within 48 hours.",
    guidance:
      "Maintain an inventory of all internet-facing services and their software versions. Subscribe to vendor security advisories. Establish a fast-track patching process for critical vulnerabilities with known exploits. Use a change management process that allows emergency patching within 48 hours when needed. Track patch compliance and escalate overdue items.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 8,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-03",
    framework_slug: "essential-eight",
    code: "E8-PA-03",
    title:
      "A vulnerability scanner is used at least fortnightly for office productivity suites, web browsers, email clients, PDF software and security products",
    description:
      "An automated vulnerability scanner is run at least every two weeks to identify missing patches for office productivity suites, web browsers, email clients, PDF viewers, and security products installed on workstations and servers.",
    plain_english:
      "Every two weeks, you scan the everyday software your team uses -- like Microsoft Office, Chrome, Outlook, Adobe Reader, and your antivirus -- to check for missing security patches.",
    guidance:
      "Extend your vulnerability scanning to cover all endpoint software, focusing on commonly targeted applications: Office suites, browsers, email clients, PDF readers, and security tools. Use agent-based scanning for accurate results on laptops that may be off-network. Compare results against vendor release notes to confirm coverage.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 9,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-04",
    framework_slug: "essential-eight",
    code: "E8-PA-04",
    title:
      "Patches for the above are applied within one month of release",
    description:
      "Security patches for office productivity suites, web browsers, email clients, PDF software, and security products are applied within one month of release, or within 48 hours if an exploit exists.",
    plain_english:
      "Security updates for your everyday desktop software are installed within a month of being released. If there is an active attack exploiting the vulnerability, you patch within 48 hours.",
    guidance:
      "Use a patch management tool (e.g. WSUS, Intune, SCCM, or a third-party solution) to deploy patches to workstations and servers. Configure automatic updates where feasible. For manual patching, establish a monthly patching cycle with clear ownership. Maintain a fast-track process for zero-day or actively exploited vulnerabilities. Report on compliance rates weekly.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 10,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-05",
    framework_slug: "essential-eight",
    code: "E8-PA-05",
    title:
      "Applications that are no longer supported by vendors are removed",
    description:
      "Applications that have reached end-of-life and are no longer receiving security patches from their vendors are identified and removed or replaced with supported alternatives.",
    plain_english:
      "If a piece of software is so old that the company who made it has stopped releasing security updates, you uninstall it and switch to a supported alternative.",
    guidance:
      "Maintain a software inventory that tracks vendor support and end-of-life dates. Check vendor lifecycle pages at least quarterly. Plan migrations away from end-of-life software well in advance. Where immediate removal is not possible, document a risk acceptance and implement compensating controls (e.g. network isolation). Prioritise removal of internet-facing end-of-life software.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 11,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-06",
    framework_slug: "essential-eight",
    code: "E8-PA-06",
    title: "Vulnerability scanning activities and results are logged",
    description:
      "Vulnerability scanning activities, including scan execution times, targets, and results, are centrally logged to provide an audit trail and support remediation tracking.",
    plain_english:
      "Every vulnerability scan you run is recorded -- when it happened, what it scanned, and what it found -- so you can prove you are staying on top of patching.",
    guidance:
      "Configure your vulnerability scanner to export results to a central log store or SIEM. Retain scan reports for at least 12 months. Include scan metadata (date, scope, scanner version) alongside findings. Use log data to generate trend reports showing vulnerability remediation over time.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 12,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PA-07",
    framework_slug: "essential-eight",
    code: "E8-PA-07",
    title: "Patching activities are logged",
    description:
      "All patching activities, including successful installations and failures, are centrally logged to maintain an audit trail and enable verification of patch compliance.",
    plain_english:
      "Every time a patch is installed (or fails to install), that event is written to a log so you can track what has been updated and quickly spot anything that was missed.",
    guidance:
      "Ensure your patch management tool logs all deployment activities, including target device, patch identifier, timestamp, and outcome (success or failure). Forward these logs to your central logging system. Set up alerts for repeated patch failures on specific devices. Use this data to produce monthly compliance reports.",
    category: "Patch Applications",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 13,
    automated_check_type: null,
  },

  // ─── Strategy 3: Configure Microsoft Office Macros ──────────────
  {
    id: "essential-eight-E8-MM-01",
    framework_slug: "essential-eight",
    code: "E8-MM-01",
    title:
      "Microsoft Office macros are disabled for users who do not have a business requirement",
    description:
      "Microsoft Office macros are disabled by default for all users who do not have a demonstrated and approved business requirement to use them, reducing the attack surface for macro-based malware.",
    plain_english:
      "Most of your team probably never needs Office macros. For those people, macros are completely switched off so a malicious document can't trick their computer into running harmful code.",
    guidance:
      "Use Group Policy or Intune to set the 'VBA Macro Notification Settings' to 'Disable all macros without notification' for the majority of users. Identify users with a legitimate business need for macros (e.g. finance staff using complex spreadsheets) and place them in a separate policy group with more permissive settings. Document the business justification for each exception.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 14,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MM-02",
    framework_slug: "essential-eight",
    code: "E8-MM-02",
    title:
      "Microsoft Office macros in files from the internet are blocked",
    description:
      "Microsoft Office is configured to block macros in documents that originate from the internet (i.e. documents with the Mark of the Web), preventing a common malware delivery mechanism.",
    plain_english:
      "If someone downloads an Office file from the internet or receives one via email, any macros inside it are automatically blocked. This stops one of the most common ways attackers deliver malware.",
    guidance:
      "Enable the 'Block macros from running in Office files from the internet' Group Policy setting for all Office applications (Word, Excel, PowerPoint). This leverages the Windows Mark of the Web (MOTW) feature. Test with common business workflows to ensure legitimate files from trusted sources still work -- use Trusted Locations or Trusted Publishers for exceptions where necessary.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 15,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MM-03",
    framework_slug: "essential-eight",
    code: "E8-MM-03",
    title: "Microsoft Office macro antivirus scanning is enabled",
    description:
      "Microsoft Office is configured to use antivirus scanning for macros via the Antimalware Scan Interface (AMSI), enabling real-time detection of malicious macro code at execution time.",
    plain_english:
      "When a macro does run, your antivirus software inspects the code in real time to catch anything malicious before it can do damage.",
    guidance:
      "Ensure the 'Macro Runtime Scan Scope' Group Policy is enabled, which activates AMSI integration for Office macros. Verify that your antivirus product supports AMSI (Windows Defender, most major vendors do). Test by using the EICAR test macro to confirm detection. Keep antivirus definitions up to date to maximise detection effectiveness.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "quick_win",
    sort_order: 16,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MM-04",
    framework_slug: "essential-eight",
    code: "E8-MM-04",
    title:
      "Microsoft Office macro security settings cannot be changed by users",
    description:
      "Users are prevented from modifying Microsoft Office macro security settings, ensuring that centrally configured macro policies cannot be weakened or bypassed at the endpoint level.",
    plain_english:
      "Your team members cannot change the macro security settings on their own computers, so they cannot accidentally (or deliberately) weaken the protections you have put in place.",
    guidance:
      "Use Group Policy to enforce macro security settings and hide the relevant options from users in the Office Trust Center. Set the policies to 'Enabled' rather than 'Not Configured' so they cannot be overridden locally. Verify enforcement by logging into a test workstation as a standard user and confirming the settings are greyed out in the Trust Center.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "quick_win",
    sort_order: 17,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MM-05",
    framework_slug: "essential-eight",
    code: "E8-MM-05",
    title: "Allowed and blocked macro execution events are logged",
    description:
      "Events relating to allowed and blocked Microsoft Office macro execution attempts are centrally logged to support monitoring, incident investigation, and compliance verification.",
    plain_english:
      "Every time a macro is allowed or blocked, that event is recorded. This gives you visibility into macro usage patterns and helps you investigate if something suspicious occurs.",
    guidance:
      "Enable Office macro execution logging via Group Policy (under Office Telemetry or Microsoft 365 Apps audit logging). Forward events to your SIEM or central log management. Set up alerts for unusual patterns such as a sudden spike in blocked macro events, which could indicate a phishing campaign targeting your organisation. Retain logs for at least 12 months.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 18,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MM-06",
    framework_slug: "essential-eight",
    code: "E8-MM-06",
    title:
      "Only macros running from within a sandboxed environment, a Trusted Location, or digitally signed by a trusted publisher are allowed",
    description:
      "For users who require macros, execution is restricted to macros that run in a sandboxed environment, originate from a designated Trusted Location, or are digitally signed by an approved trusted publisher.",
    plain_english:
      "For the small number of people who genuinely need macros, only macros from a trusted and verified source are allowed to run -- everything else is blocked.",
    guidance:
      "Configure Trusted Locations in Group Policy, limiting them to network shares with restricted write access (so only authorised staff can place files there). Alternatively, set up a code-signing certificate and require all approved macros to be digitally signed. Avoid using local Trusted Locations as they are harder to control. Combine with AMSI scanning for defence in depth.",
    category: "Configure Microsoft Office Macros",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 19,
    automated_check_type: null,
  },

  // ─── Strategy 4: User Application Hardening ─────────────────────
  {
    id: "essential-eight-E8-UH-01",
    framework_slug: "essential-eight",
    code: "E8-UH-01",
    title: "Web browsers do not process Java from the internet",
    description:
      "Web browsers are configured to block Java content originating from the internet, eliminating a historically significant attack vector for drive-by downloads and exploit kits.",
    plain_english:
      "Java applets in web browsers were a favourite target for attackers. Your browsers are configured so Java content from websites simply will not run.",
    guidance:
      "Uninstall the Java browser plugin from all workstations if it is present. If Java Runtime Environment is required for local applications, ensure the browser plugin is disabled. In Chrome, Java NPAPI plugins are already blocked by default. For legacy applications requiring Java in-browser, isolate them to a dedicated browser or virtual environment. Document any exceptions.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 20,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-UH-02",
    framework_slug: "essential-eight",
    code: "E8-UH-02",
    title:
      "Web browsers do not process web advertisements from the internet",
    description:
      "Web browsers are configured to block web advertisements, mitigating the risk of malvertising -- malicious advertisements that can deliver malware or redirect users to phishing sites.",
    plain_english:
      "Online ads are a common way attackers deliver malware (called 'malvertising'). Your browsers block ads so your team is protected from this threat while browsing.",
    guidance:
      "Deploy an enterprise ad-blocking solution via browser extension policy (e.g. uBlock Origin managed via Group Policy or Intune). Alternatively, use DNS-based ad blocking or a web proxy with ad-filtering capabilities. Ensure the solution is centrally managed so users cannot disable it. Whitelist any internal or business-critical advertising platforms if needed.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 21,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-UH-03",
    framework_slug: "essential-eight",
    code: "E8-UH-03",
    title: "Internet Explorer 11 is disabled or removed",
    description:
      "Internet Explorer 11 is disabled or removed from all workstations, as it is an end-of-life browser with known unpatched vulnerabilities that is frequently targeted by attackers.",
    plain_english:
      "Internet Explorer is outdated and no longer receives security updates. It is completely disabled or uninstalled from all your computers so no one can accidentally use it.",
    guidance:
      "Disable Internet Explorer 11 via Group Policy ('Disable Internet Explorer 11 as a standalone browser') or remove it as a Windows feature. Redirect any legacy internal applications that require IE to use Edge's IE Mode, which provides compatibility in a more secure environment. Test critical business applications before disabling IE and document any that require IE Mode.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 22,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-UH-04",
    framework_slug: "essential-eight",
    code: "E8-UH-04",
    title: "Web browser security settings cannot be changed by users",
    description:
      "Web browser security settings are enforced centrally and users are prevented from modifying them, ensuring consistent security posture across all workstations.",
    plain_english:
      "Your IT team sets the browser security settings centrally, and individual staff members cannot weaken them -- for example, they cannot re-enable pop-ups or install unapproved extensions.",
    guidance:
      "Use Group Policy (for Edge and Chrome) or a mobile device management tool to enforce browser security settings: disable developer mode extensions, enforce Safe Browsing, block dangerous downloads, and restrict extension installation to an approved list. Verify settings are locked by testing on a standard user workstation. Review enforced settings annually.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 23,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-UH-05",
    framework_slug: "essential-eight",
    code: "E8-UH-05",
    title: "Microsoft Office is blocked from creating child processes",
    description:
      "Microsoft Office applications are configured to prevent the creation of child processes, blocking a common technique used by macro-based and exploit-based malware to execute arbitrary code.",
    plain_english:
      "Office apps like Word and Excel are prevented from launching other programs. This stops malware that tries to use an Office document as a stepping stone to run malicious software on your computer.",
    guidance:
      "Enable the 'Block Office applications from creating child processes' Attack Surface Reduction (ASR) rule via Microsoft Defender for Endpoint, Group Policy, or Intune. The ASR rule GUID is d4f940ab-401b-4efc-aadc-ad5f3c50688a. Test in audit mode first to identify any legitimate workflows that spawn child processes, and create exclusions only where strictly necessary.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 24,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-UH-06",
    framework_slug: "essential-eight",
    code: "E8-UH-06",
    title:
      "Allowed and blocked user application hardening events are logged",
    description:
      "Events relating to user application hardening controls -- including blocked Java, blocked ads, blocked child processes, and browser security enforcement -- are centrally logged.",
    plain_english:
      "All the hardening measures you have put in place generate logs when they block something. These logs are collected centrally so you can monitor threats and demonstrate compliance.",
    guidance:
      "Enable logging for ASR rules in Windows Defender (Event ID 1121 for blocked, 1122 for audit). Configure browser policy logging for extension blocks and setting enforcement. Forward all logs to your SIEM. Create dashboards to visualise blocked events by type and workstation. Investigate any workstation with significantly higher block rates than its peers.",
    category: "User Application Hardening",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 25,
    automated_check_type: null,
  },

  // ─── Strategy 5: Restrict Administrative Privileges ─────────────
  {
    id: "essential-eight-E8-RA-01",
    framework_slug: "essential-eight",
    code: "E8-RA-01",
    title:
      "Requests for privileged access are validated when first requested",
    description:
      "All requests for privileged (administrative) access are formally validated against a demonstrated business requirement before access is granted, ensuring the principle of least privilege is maintained.",
    plain_english:
      "Before anyone gets admin rights on any system, their manager or IT lead confirms there is a genuine business reason. No one gets admin access 'just in case'.",
    guidance:
      "Establish a formal process for requesting privileged access that includes business justification, approval by a manager or security lead, and documentation. Use a ticketing system to track requests. Review and re-validate all existing privileged accounts against this process. Consider implementing time-limited privileged access (just-in-time administration) for routine tasks.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 26,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-RA-02",
    framework_slug: "essential-eight",
    code: "E8-RA-02",
    title:
      "Privileged accounts are not used for reading email and web browsing",
    description:
      "Privileged (administrative) accounts are not used for routine activities such as reading email, browsing the web, or accessing documents, reducing the risk of credential theft through phishing or drive-by attacks.",
    plain_english:
      "People with admin accounts never use those accounts for everyday tasks like checking email or browsing the web. This way, if they click a phishing link, the attacker does not get admin-level access.",
    guidance:
      "Issue separate standard user accounts to all administrators for daily activities. Configure privileged accounts so they cannot access email clients or web browsers (e.g. via Software Restriction Policies or AppLocker rules on the admin account). Use Privileged Access Workstations (PAWs) or jump servers for administrative tasks. Educate administrators on why this separation matters.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 27,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-RA-03",
    framework_slug: "essential-eight",
    code: "E8-RA-03",
    title:
      "Privileged accounts (excluding local admin accounts) are prevented from accessing the internet",
    description:
      "Privileged accounts, with the exception of local administrator accounts used for workstation management, are blocked from accessing the internet to prevent credential exposure through web-based attacks.",
    plain_english:
      "Admin accounts used to manage servers and infrastructure are completely blocked from accessing the internet, so even if an attacker compromises one, they cannot use it to phone home or download tools.",
    guidance:
      "Configure firewall rules or web proxy policies to block internet access for all privileged/admin accounts (by user or group membership). Local admin accounts may retain internet access for workstation management purposes only. Test by logging into a server with an admin account and confirming internet access is blocked. Document exceptions and review them quarterly.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 28,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-RA-04",
    framework_slug: "essential-eight",
    code: "E8-RA-04",
    title:
      "Privileged users use separate accounts for privileged and unprivileged activities",
    description:
      "Users who require administrative access are provisioned with separate accounts for privileged and unprivileged activities, enforcing a clear boundary between daily work and administrative operations.",
    plain_english:
      "Anyone who needs admin access has two accounts: one for normal daily work (email, documents, browsing) and a separate one strictly for admin tasks. They switch between them as needed.",
    guidance:
      "Create a naming convention for privileged accounts (e.g. 'adm-jsmith' alongside 'jsmith'). Ensure privileged accounts are in a separate OU with distinct Group Policy settings. Do not assign mailboxes or Microsoft 365 licences to privileged accounts. Audit regularly to ensure privileged accounts are not being used for non-administrative activities via sign-in logs.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 29,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-RA-05",
    framework_slug: "essential-eight",
    code: "E8-RA-05",
    title: "Privileged access events are logged",
    description:
      "All privileged access events, including logons, logoffs, and actions performed using privileged accounts, are centrally logged to enable monitoring and investigation of administrative activities.",
    plain_english:
      "Every time someone logs in with an admin account or performs an admin action, it is recorded. This creates an audit trail that helps you detect misuse and investigate incidents.",
    guidance:
      "Enable advanced audit policies for logon/logoff events, privilege use, and object access on all servers and workstations. Forward these events to your SIEM. Set up alerts for privileged logons outside business hours, logons from unexpected locations, and failed privileged logon attempts. Review privileged access logs weekly as part of your security operations.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 30,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-RA-06",
    framework_slug: "essential-eight",
    code: "E8-RA-06",
    title:
      "Privileged account and group management events are logged",
    description:
      "Events relating to the creation, modification, and deletion of privileged accounts and security groups are centrally logged to detect unauthorised changes to administrative access.",
    plain_english:
      "Any time an admin account is created, changed, or deleted -- or someone is added to or removed from an admin group -- that change is logged so you can catch unauthorised privilege escalation.",
    guidance:
      "Enable audit policies for 'User Account Management' and 'Security Group Management' in Windows Advanced Audit Policy Configuration. Forward events (Event IDs 4720, 4722, 4724, 4728, 4732, 4756, etc.) to your SIEM. Set up real-time alerts for any changes to Domain Admins, Enterprise Admins, and other high-privilege groups. Investigate unexpected changes immediately.",
    category: "Restrict Administrative Privileges",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 31,
    automated_check_type: null,
  },

  // ─── Strategy 6: Patch Operating Systems ────────────────────────
  {
    id: "essential-eight-E8-PO-01",
    framework_slug: "essential-eight",
    code: "E8-PO-01",
    title:
      "A vulnerability scanner is used at least fortnightly to identify missing patches for operating systems of internet-facing services",
    description:
      "An automated vulnerability scanner is run at least every two weeks against the operating systems of all internet-facing servers and services to identify missing security patches.",
    plain_english:
      "Every two weeks, you scan the operating systems running your internet-facing servers (like web servers or mail servers) to check for missing security updates.",
    guidance:
      "Configure your vulnerability scanner to perform authenticated OS-level scans of all internet-facing servers at least fortnightly. Use credentialed scans for accurate patch detection. Prioritise findings by severity and exploitability. Feed results directly into your patching workflow and track remediation progress. Retain scan reports for compliance evidence.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 32,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-02",
    framework_slug: "essential-eight",
    code: "E8-PO-02",
    title:
      "Patches for operating systems of internet-facing services are applied within 2 weeks of release",
    description:
      "Security patches for the operating systems of internet-facing services are applied within two weeks of release, or within 48 hours if an exploit exists in the wild.",
    plain_english:
      "When a security update is released for the operating system on your internet-facing servers, you install it within two weeks. If attackers are already exploiting the flaw, you patch within 48 hours.",
    guidance:
      "Maintain a register of internet-facing servers with their OS versions and patch levels. Subscribe to OS vendor security bulletins (e.g. Microsoft Patch Tuesday, Ubuntu Security Notices). Establish a patching schedule that meets the two-week SLA, with an emergency process for zero-days. Use staged rollouts (test, then production) but ensure the entire process completes within the timeframe.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 33,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-03",
    framework_slug: "essential-eight",
    code: "E8-PO-03",
    title:
      "A vulnerability scanner is used at least fortnightly for operating systems of workstations, servers and network devices",
    description:
      "An automated vulnerability scanner is run at least every two weeks against the operating systems of all workstations, internal servers, and network devices to identify missing patches.",
    plain_english:
      "Every two weeks, you scan the operating systems on all your internal computers, servers, and network equipment (like routers and switches) to find missing security updates.",
    guidance:
      "Extend your vulnerability scanning programme to cover all internal assets: workstations, servers, and network devices (routers, switches, firewalls, access points). Use authenticated scans where possible. For network devices, ensure the scanner supports the relevant platforms (e.g. Cisco IOS, Fortinet). Segment large environments into scan groups to manage load.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 34,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-04",
    framework_slug: "essential-eight",
    code: "E8-PO-04",
    title:
      "Patches for operating systems of the above are applied within one month of release",
    description:
      "Security patches for the operating systems of workstations, internal servers, and network devices are applied within one month of release, or within 48 hours if an exploit exists.",
    plain_english:
      "Security updates for the operating systems on your internal computers, servers, and network gear are installed within one month. Actively exploited vulnerabilities are patched within 48 hours.",
    guidance:
      "Use your patch management platform to schedule monthly OS patching for all internal assets. For Windows, align with Patch Tuesday plus a one-week testing window. For Linux and network devices, follow vendor release cycles. Maintain an emergency patching runbook for critical vulnerabilities. Track compliance by device and escalate devices that fall behind.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 35,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-05",
    framework_slug: "essential-eight",
    code: "E8-PO-05",
    title:
      "Operating systems that are no longer supported by vendors are replaced",
    description:
      "Operating systems that have reached end-of-life and are no longer receiving security patches from their vendors are identified and replaced with supported versions.",
    plain_english:
      "If a computer or server is running an operating system that no longer gets security updates (like old Windows versions), you upgrade or replace it with a supported version.",
    guidance:
      "Maintain an inventory of all operating systems in use, including version numbers and vendor end-of-life dates. Plan upgrade projects well before support ends (ideally 6-12 months in advance). Prioritise internet-facing and business-critical systems. For systems that cannot be immediately upgraded, implement compensating controls such as network isolation and enhanced monitoring, and document a formal risk acceptance.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "major_project",
    sort_order: 36,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-06",
    framework_slug: "essential-eight",
    code: "E8-PO-06",
    title: "Vulnerability scanning activities and results are logged",
    description:
      "OS vulnerability scanning activities and their results are centrally logged to maintain an audit trail, support trend analysis, and demonstrate compliance with patching requirements.",
    plain_english:
      "Every OS vulnerability scan is recorded -- when it ran, what it covered, and what it found -- giving you a clear history of your patching efforts for audits and trend tracking.",
    guidance:
      "Configure your vulnerability scanner to automatically archive scan results and forward summary data to your central logging platform. Retain results for at least 12 months. Generate monthly trend reports showing the number of outstanding OS vulnerabilities over time, broken down by severity. Use this data in management reporting to demonstrate continuous improvement.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 37,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-PO-07",
    framework_slug: "essential-eight",
    code: "E8-PO-07",
    title: "Operating system patching activities are logged",
    description:
      "All operating system patching activities, including successful installations and failures, are centrally logged to enable compliance verification and troubleshooting.",
    plain_english:
      "Every OS patch installation (whether it succeeds or fails) is logged so you have a complete record of what has been updated and can quickly identify machines that missed an update.",
    guidance:
      "Ensure your patch management tool and OS update mechanisms log all activity. For Windows, forward Windows Update and WSUS/Intune logs to your SIEM. For Linux, capture package manager logs (apt, yum). For network devices, log firmware update activities. Set up alerts for devices that have not reported a successful patch within the expected timeframe.",
    category: "Patch Operating Systems",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 38,
    automated_check_type: null,
  },

  // ─── Strategy 7: Multi-Factor Authentication ────────────────────
  {
    id: "essential-eight-E8-MFA-01",
    framework_slug: "essential-eight",
    code: "E8-MFA-01",
    title:
      "MFA is used to authenticate users of internet-facing services",
    description:
      "Multi-factor authentication is required for all users when authenticating to internet-facing services operated by the organisation, such as webmail, VPN portals, and cloud applications.",
    plain_english:
      "Whenever your team logs into anything that is accessible from the internet -- like your webmail, cloud apps, or remote access portal -- they must use a second factor (like a code from their phone) in addition to their password.",
    guidance:
      "Enable MFA on all internet-facing services: email (Microsoft 365, Google Workspace), VPN, remote desktop gateways, cloud applications, and any customer-facing portals with staff access. Use Conditional Access policies to enforce MFA at login. Start with a pilot group, then roll out organisation-wide with clear user communication and support. Provide backup MFA methods (e.g. backup codes) for account recovery.",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 39,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MFA-02",
    framework_slug: "essential-eight",
    code: "E8-MFA-02",
    title:
      "MFA is used to authenticate users of cloud-based services",
    description:
      "Multi-factor authentication is enforced for all users when accessing third-party cloud-based services that process, store, or transmit the organisation's sensitive data.",
    plain_english:
      "Any cloud service your business uses -- file storage, accounting software, CRM, project management tools -- requires MFA so a stolen password alone cannot give an attacker access to your data.",
    guidance:
      "Inventory all cloud services (SaaS) used by the organisation. For services that support SSO, federate them through your identity provider (e.g. Entra ID, Okta) with MFA enforced at the IdP level. For services that do not support SSO, enable their native MFA. Prioritise services containing sensitive data. Maintain a register of cloud services and their MFA status.",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 40,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MFA-03",
    framework_slug: "essential-eight",
    code: "E8-MFA-03",
    title:
      "MFA is used to authenticate remote users of non-internet-facing services (e.g. VPN)",
    description:
      "Multi-factor authentication is required for remote users accessing the organisation's internal (non-internet-facing) services via VPN, remote desktop, or similar remote access technologies.",
    plain_english:
      "When staff working remotely connect to your internal network (for example through a VPN), they must verify their identity with MFA before they can access anything inside your network.",
    guidance:
      "Configure MFA on your VPN gateway, remote desktop gateway, and any other remote access solutions. For Microsoft environments, use Entra ID MFA with Conditional Access or NPS Extension. For other VPN vendors, integrate with your identity provider's MFA capability. Test the user experience thoroughly, including edge cases like poor mobile reception (offer offline codes or hardware tokens as alternatives).",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 41,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MFA-04",
    framework_slug: "essential-eight",
    code: "E8-MFA-04",
    title:
      "MFA uses phishing-resistant methods (e.g. security keys, passkeys) or at minimum an authenticator app",
    description:
      "MFA implementations use phishing-resistant methods such as FIDO2 security keys or passkeys where possible, or at minimum a time-based one-time password (TOTP) authenticator application. SMS-based MFA is not considered sufficient.",
    plain_english:
      "Your MFA uses strong methods like security keys, passkeys, or an authenticator app -- not just text messages, which can be intercepted. The strongest options are hardware security keys or passkeys that are resistant to phishing attacks.",
    guidance:
      "Prefer FIDO2 security keys (e.g. YubiKey) or device-bound passkeys as the primary MFA method, especially for privileged users. As a minimum, deploy authenticator apps (Microsoft Authenticator, Google Authenticator) for all users. Disable SMS-based MFA where possible, or at least ensure it is not the only available method. Provide users with two MFA methods for redundancy.",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 42,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MFA-05",
    framework_slug: "essential-eight",
    code: "E8-MFA-05",
    title: "MFA events are logged",
    description:
      "All MFA-related events, including successful authentications, failed attempts, and MFA enrolment changes, are centrally logged to support security monitoring and incident investigation.",
    plain_english:
      "Every MFA login attempt (successful or failed) and any changes to MFA settings are recorded. This helps you spot attacks like MFA fatigue bombing and investigate compromised accounts.",
    guidance:
      "Enable MFA audit logging in your identity provider (e.g. Entra ID sign-in logs, Okta system logs). Forward these to your SIEM. Set up alerts for: multiple failed MFA attempts (possible MFA fatigue attack), MFA method changes, MFA being disabled for a user, and successful logins from unusual locations. Retain MFA logs for at least 12 months.",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 43,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-MFA-06",
    framework_slug: "essential-eight",
    code: "E8-MFA-06",
    title: "MFA is verified for important data repositories",
    description:
      "Multi-factor authentication is enforced when accessing important data repositories, ensuring that sensitive business data has an additional layer of authentication protection beyond standard access controls.",
    plain_english:
      "Your most important data stores -- like customer databases, financial systems, or document repositories containing sensitive information -- require MFA before anyone can access them, adding an extra layer of protection.",
    guidance:
      "Identify your organisation's important data repositories (file shares, databases, SharePoint sites, cloud storage buckets). Implement MFA step-up authentication or Conditional Access policies that require MFA when accessing these resources. For on-premises systems, consider using a reverse proxy with MFA integration. Document which repositories are classified as 'important' and review the classification annually.",
    category: "Multi-Factor Authentication",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 44,
    automated_check_type: null,
  },

  // ─── Strategy 8: Regular Backups ────────────────────────────────
  {
    id: "essential-eight-E8-BK-01",
    framework_slug: "essential-eight",
    code: "E8-BK-01",
    title:
      "Backups of important data, software, and configuration settings are performed and retained",
    description:
      "Regular backups are performed of important data, software, and configuration settings, and retained in accordance with business requirements to enable recovery from data loss events, including ransomware attacks.",
    plain_english:
      "You regularly back up your important business data, the software you rely on, and the configuration of your systems. These backups are kept long enough to be useful if you ever need to restore after an incident like a ransomware attack.",
    guidance:
      "Identify all important data, applications, and system configurations that need backing up. Implement automated backup schedules (daily for data, weekly for full system images is a good starting point). Define retention periods based on business needs and any regulatory requirements (e.g. 30-day rolling for daily backups, 12-month retention for monthly backups). Document your backup scope and schedule in a backup policy.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 45,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-02",
    framework_slug: "essential-eight",
    code: "E8-BK-02",
    title:
      "Backups of important data are synchronised to enable restoration to a common point in time",
    description:
      "Backups of related data sets are synchronised so that they can be restored to a consistent, common point in time, preventing data integrity issues during recovery.",
    plain_english:
      "Your backups are coordinated so that if you need to restore, all your systems come back to the same point in time. This prevents mismatches -- like having a database from Tuesday but application files from Monday.",
    guidance:
      "Align backup schedules so that related systems (e.g. application server and its database) are backed up within the same time window. Use application-aware backup tools that can quiesce databases before taking snapshots. For cloud services, coordinate backup schedules across related SaaS platforms. Test restoration of related systems together to verify consistency.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 46,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-03",
    framework_slug: "essential-eight",
    code: "E8-BK-03",
    title:
      "Backups are stored offline, or online but in a non-rewritable and non-erasable manner",
    description:
      "Backup copies are stored either offline (disconnected from the network) or in an online storage system that enforces immutability (write-once-read-many), protecting backups from being encrypted or deleted by ransomware.",
    plain_english:
      "At least one copy of your backups is stored in a way that ransomware cannot reach -- either physically disconnected from the network, or in storage that prevents anyone from modifying or deleting the data once written.",
    guidance:
      "Implement at least one of: (1) offline backups using removable media (e.g. external drives rotated offsite), (2) air-gapped backup infrastructure with no network path from production, or (3) immutable cloud storage (e.g. AWS S3 Object Lock, Azure Immutable Blob Storage). For cloud backups, enable versioning and set retention locks. Follow the 3-2-1 rule: three copies, two different media types, one offsite.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 47,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-04",
    framework_slug: "essential-eight",
    code: "E8-BK-04",
    title:
      "Unprivileged accounts cannot access backups belonging to other accounts",
    description:
      "Access controls are configured so that unprivileged user accounts cannot access or read backup data belonging to other accounts or systems, limiting the blast radius of a compromised standard account.",
    plain_english:
      "Regular staff accounts cannot see or access anyone else's backup data. This means if an attacker compromises a normal user account, they cannot steal or tamper with backups.",
    guidance:
      "Configure backup storage permissions so that only dedicated backup service accounts and authorised backup administrators can access backup repositories. Remove any default permissions that grant broad read access. For cloud backups, use IAM policies to restrict access. For on-premises solutions, ensure backup shares are not browsable by standard users. Audit backup access permissions quarterly.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 48,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-05",
    framework_slug: "essential-eight",
    code: "E8-BK-05",
    title:
      "Unprivileged accounts are prevented from modifying or deleting backups",
    description:
      "Access controls ensure that unprivileged user accounts cannot modify, overwrite, or delete backup data, protecting backup integrity from both insider threats and compromised accounts.",
    plain_english:
      "Normal user accounts have absolutely no ability to change or delete backup data. Even if an attacker takes over a regular account, they cannot destroy your backups.",
    guidance:
      "Enforce write-protection on backup storage for all non-backup-admin accounts. Use RBAC (role-based access control) to separate backup operators from general users. Where possible, use immutable storage that prevents even backup administrators from deleting data before the retention period expires. For tape or removable media, implement physical access controls. Test by attempting deletion with a standard account.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 49,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-06",
    framework_slug: "essential-eight",
    code: "E8-BK-06",
    title:
      "Restoration of important data from backups is tested at least annually",
    description:
      "Backup restoration procedures are tested at least annually by performing actual data restoration from backups, verifying that the process works and that the restored data is complete and usable.",
    plain_english:
      "At least once a year, you actually restore data from your backups to make sure the process works and the data is intact. A backup you have never tested is a backup you cannot rely on.",
    guidance:
      "Schedule annual (or more frequent) backup restoration tests. Restore to a separate, isolated environment -- never overwrite production data. Test restoration of different data types: files, databases, system images, and application configurations. Measure and document the time taken to restore (Recovery Time Objective) and verify data integrity. Record results, including any issues encountered and how they were resolved.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "few_days",
    sort_order: 50,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-07",
    framework_slug: "essential-eight",
    code: "E8-BK-07",
    title:
      "When restoring from backups, backup data is scanned for malicious code",
    description:
      "Backup data is scanned for malware and malicious code before or during restoration to prevent reintroducing threats that may have been present at the time the backup was created.",
    plain_english:
      "Before putting backup data back onto your systems, you scan it for viruses and malware. This prevents you from accidentally restoring the very threat that caused the problem in the first place.",
    guidance:
      "Integrate malware scanning into your backup restoration process. Use up-to-date antivirus or endpoint detection and response (EDR) tools to scan restored data before it goes live. For system image restores, boot the restored image in an isolated environment and run a full scan before connecting it to the production network. Document the scanning step in your restoration runbook.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 51,
    automated_check_type: null,
  },
  {
    id: "essential-eight-E8-BK-08",
    framework_slug: "essential-eight",
    code: "E8-BK-08",
    title: "Backup activities (including any failures) are logged",
    description:
      "All backup activities, including successful completions, partial completions, and failures, are centrally logged to enable monitoring of backup health and prompt investigation of issues.",
    plain_english:
      "Every backup job -- whether it succeeds, partially completes, or fails -- is logged and monitored. This ensures you know immediately if backups stop working, rather than finding out during a crisis.",
    guidance:
      "Configure your backup solution to send logs and alerts to a central monitoring system or SIEM. Set up immediate alerts for backup failures and warnings for partial completions. Review backup logs daily (or at minimum weekly) to ensure all scheduled backups are completing successfully. Track backup success rates over time and investigate any downward trends. Retain backup logs for at least 12 months.",
    category: "Regular Backups",
    maturity_level: 1,
    effort_estimate: "half_day",
    sort_order: 52,
    automated_check_type: null,
  },
];
