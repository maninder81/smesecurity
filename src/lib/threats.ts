export interface ThreatSource {
  label: string;
  url: string;
}

export interface Threat {
  slug: string;
  name: string;
  /** What AI changed, in one line. */
  change: string;
  /** The one thing to do first. */
  first: string;
  /** The opening scene on the threat page. */
  intro: string;
  happening: string[];
  signs: string[];
  today: string[];
  month: string[];
  ifItHappens: string;
  tools: string[];
  topic: string;
  sources: ThreatSource[];
}

/** Date the facts and sources below were last checked. */
export const THREATS_REVIEWED = "27 December 2026";

const ASD_SMALL: ThreatSource = {
  label: "ASD, AI-enabled attacks: guidance for small businesses, July 2026",
  url: "https://www.cyber.gov.au/publication/defending-against-ai-enabled-cyber-attacks-guidance-for-small-businesses",
};
const FBI_SCAMS: ThreatSource = {
  label: "FBI, cryptocurrency and AI scams, April 2026",
  url: "https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions",
};
const FBI_PSA: ThreatSource = {
  label: "FBI, warning on automated AI attacks, December 2026",
  url: "https://www.ic3.gov/PSA/2026/PSA261205",
};
const VERIZON: ThreatSource = {
  label: "Verizon, Data Breach Investigations Report, May 2026",
  url: "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds",
};
const IVANTI: ThreatSource = {
  label: "Cybersecurity Dive, Ivanti incident, 22 December 2026",
  url: "https://www.cybersecuritydive.com/news/ivanti-suspends-itsm-cloud-services-ai-attacker-steals-creden/886566/",
};

/** In the order we suggest a small business tackles them (an editorial view). */
export const THREATS: Threat[] = [
  {
    slug: "unpatched-software",
    name: "Unpatched websites and software",
    change: "AI finds known holes and tries them on many businesses at once.",
    first: "Turn on automatic updates.",
    intro:
      "A flaw is announced in a plugin you use. Attackers no longer need weeks to work out how to use it, and they do not care how small you are.",
    happening: [
      "Using a software flaw is now the most common way into a business. It starts 31% of breaches in Verizon's 2026 report, ahead of stolen passwords for the first time.",
      "The same report says AI has cut the time attackers need to use a known flaw from months to hours. A monthly update habit is no longer quick enough for anything on the internet.",
    ],
    signs: [
      "Update notices that nobody owns.",
      "An old website, test site or booking page that is still online.",
      "A plugin, router or firewall whose maker has stopped releasing updates.",
    ],
    today: [
      "Turn on automatic updates for computers, phones, browsers and website plugins.",
      "Name one person or supplier who looks after your website.",
      "Take down sites and pages you no longer need.",
    ],
    month: [
      "List everything you have on the internet: websites, remote access, routers, cameras.",
      "Replace anything that no longer gets security updates.",
      "Ask your web person how fast they apply security updates, and how they would restore the site.",
    ],
    ifItHappens:
      "Take the site offline, keep a copy of the logs, and ask your web provider to restore a clean backup. Update everything before it goes back online, and change its passwords.",
    tools: ["vulnerability-scanner", "website-security-scanner", "wordpress-scanner"],
    topic: "ransomware",
    sources: [VERIZON, ASD_SMALL],
  },
  {
    slug: "stolen-logins",
    name: "Stolen logins",
    change: "Automated tools test passwords in bulk, then move fast once inside.",
    first: "Use passkeys or multi-factor login.",
    intro:
      "A password someone reused years ago turns up in a leak. Software tries it on your email, your accounting system and your file storage, all in the same minute.",
    happening: [
      "The FBI's December 2026 warning describes tools that try common passwords across many accounts and check stolen ones automatically, then use each new login as soon as they find it.",
      "It is not only people's accounts. Attackers also go after the logins that apps use to talk to each other, because those rarely get watched.",
    ],
    signs: [
      "A login prompt on your phone that you did not ask for.",
      "Sign-ins from places or times that make no sense.",
      "New forwarding rules in an email account.",
    ],
    today: [
      "Turn on multi-factor login or passkeys for email, then banking, accounting and admin accounts.",
      "Change any password that is used in more than one place.",
      "Tell staff never to approve a login they did not start.",
    ],
    month: [
      "Give the team a password manager.",
      "Remove accounts of people who have left.",
      "Review which apps are connected to Microsoft 365 or Google Workspace, and disconnect the ones you do not use.",
    ],
    ifItHappens:
      "Change the password, sign the account out everywhere, and check for new forwarding rules and connected apps. Then check the other accounts that shared that password.",
    tools: ["password-strength-analyser", "data-breach-checker"],
    topic: "data-breaches",
    sources: [FBI_PSA, IVANTI],
  },
  {
    slug: "ai-phishing",
    name: "Phishing with no mistakes",
    change: "Fluent, personal messages, written from what is public about you.",
    first: "Confirm payment changes by phone.",
    intro:
      "The email has your supplier's name, the right job and perfect grammar. The only thing wrong is the bank account.",
    happening: [
      "Australia's cyber agency says AI is making attacks easier, faster and more convincing. Bad spelling is no longer a useful warning sign.",
      "Phishing has moved to phones too. In Verizon's 2026 report, attacks by text and voice worked about 40% more often than ordinary email phishing.",
    ],
    signs: [
      "New bank details, or a new way to pay.",
      "A deadline, with a reason why you cannot call.",
      "An address that is one letter different from the real one.",
    ],
    today: [
      "Make a rule: any change of bank details is checked by calling a number you already have.",
      "Show the team one example of a well-written fake.",
      "Agree on one place to report a suspicious message.",
    ],
    month: [
      "Set up SPF, DKIM and DMARC so that others cannot easily send email as you.",
      "Run the phishing quiz as a team, and talk about the ones people missed.",
      "Need two people to approve large or unusual payments.",
    ],
    ifItHappens:
      "If money was sent, call your bank straight away. If a password was typed in, change it and sign the account out everywhere. Warn anyone who may get the same message from you.",
    tools: ["phishing-quiz", "email-security-checker", "spoof-test"],
    topic: "phishing-email",
    sources: [ASD_SMALL, VERIZON],
  },
  {
    slug: "voice-and-video-fakes",
    name: "Cloned voices and fake video",
    change: "A call that sounds like the boss, asking for money or a code.",
    first: "Hang up and call back.",
    intro:
      "A call sounds exactly like your boss or your biggest supplier. They need a payment, a code or a password, and they need it now.",
    happening: [
      "The FBI received 22,364 complaints that involved AI in 2025, with losses of nearly US$893 million. It lists cloned voices, fake profiles, fake IDs and believable videos among the tricks used.",
      "Do not rely on odd lips or a robotic voice to give it away. A good fake may have neither.",
    ],
    signs: [
      "Pressure to act before you can check.",
      "A request to keep it quiet, or to skip the normal steps.",
      "A new number, a new account or a new app to install.",
    ],
    today: [
      "Tell everyone: hang up and call back on a number you already have.",
      "Agree that nobody will be in trouble for checking, whoever is asking.",
      "Never read out a login code to a caller.",
    ],
    month: [
      "Write down how payments and bank changes are approved.",
      "Run a five-minute practice call with the team.",
      "Need two people to approve a new payee.",
    ],
    ifItHappens:
      "Call your bank straight away. Then change any password or code you gave out, and write down the time, the number and what was said while you remember it.",
    tools: ["phishing-quiz"],
    topic: "scams-fraud",
    sources: [FBI_SCAMS],
  },
  {
    slug: "supplier-breach",
    name: "A supplier gets hacked",
    change: "Attackers use the access your suppliers and apps have to your systems.",
    first: "List who has access, and remove the rest.",
    intro:
      "You did nothing wrong. The company that runs your help desk was broken into, and it held a key to your email.",
    happening: [
      "Another company was involved in 48% of breaches in Verizon's 2026 report, up 60% on the year before.",
      "In December 2026, Ivanti suspended a cloud service after an attacker using AI tools stole customer logins from it. Some were then used to get into customers' Microsoft 365 accounts.",
    ],
    signs: [
      "A supplier announces an incident, or goes quiet when you ask.",
      "An app asks for more access than it needs.",
      "Nobody can say which outside companies can log in to your systems.",
    ],
    today: [
      "List the suppliers and apps that can reach your email, files or customer data.",
      "Remove access that nobody uses.",
      "Check that you have a contact for security problems at your most important supplier.",
    ],
    month: [
      "Ask key suppliers how they protect your data and how soon they would tell you about a breach.",
      "Give each supplier its own login, with only the access it needs.",
      "Plan how you would work for a week without your most important supplier.",
    ],
    ifItHappens:
      "Turn off the supplier's access first. Change any passwords or keys it held, then look for sign-ins and changes made through its account.",
    tools: ["domain-intel", "cloud-exposure"],
    topic: "vendor-supply-chain",
    sources: [VERIZON, IVANTI],
  },
  {
    slug: "fast-ransomware",
    name: "Ransomware at machine speed",
    change: "Automation shortens the time from break-in to stolen or locked files.",
    first: "Keep a backup offline, and test it.",
    intro:
      "It used to take days for a break-in to become a crisis. Now it can be over before anyone reads the alert.",
    happening: [
      "Australia's cyber agency warns that AI lets criminals target many systems at once and move quickly from the first break-in to data theft or extortion.",
      "The FBI says these attacks run much faster than people can, and advises setting up the first response, such as cutting off a stolen login, to happen automatically.",
    ],
    signs: [
      "Files that will not open or have strange names.",
      "Security software that has been switched off.",
      "Large uploads late at night.",
    ],
    today: [
      "Keep one backup that is not connected to your network.",
      "Restore one file from it, to prove that it works.",
      "Write the phone numbers you would need on paper.",
    ],
    month: [
      "Turn on automatic blocking in your security software, not only alerts.",
      "Decide who may switch systems off, day or night.",
      "Practise working for a day without your main system.",
    ],
    ifItHappens:
      "Disconnect affected computers from the network, but do not wipe them. Get help before you reply to anyone. Restore only from a backup made before the break-in.",
    tools: ["vulnerability-scanner", "cyber-risk-score"],
    topic: "ransomware",
    sources: [ASD_SMALL, FBI_PSA],
  },
  {
    slug: "ai-tools-at-work",
    name: "Your own AI tools",
    change: "Private data gets pasted in, or hidden text tricks an assistant into acting.",
    first: "Write a one-page AI rule.",
    intro:
      "Someone pastes a customer list into a free chatbot to tidy it up. Elsewhere, an email assistant reads an invoice with instructions hidden inside.",
    happening: [
      "The share of staff who often use AI tools at work rose from 15% to 45% in a year, Verizon reports. Use of tools the business has not approved is now the third most common way data leaks by accident.",
      "The FBI warns that attackers hide instructions in emails, invoices and customer tickets. An AI tool that reads them can be tricked into doing something it should not.",
    ],
    signs: [
      "Nobody knows which AI tools the team uses.",
      "Customer or staff details going into personal AI accounts.",
      "An assistant that can send, pay or delete without asking.",
    ],
    today: [
      "Ask the team which AI tools they use, with no blame.",
      "Say what must never be pasted in: customer data, passwords, contracts, health details.",
      "Make sure that no AI tool can pay, delete or change settings without a person saying yes.",
    ],
    month: [
      "Pick one approved AI tool with a business account, and check what it does with your data.",
      "Write the rule on one page and add it to new starter training.",
      "Review what each assistant can reach, and cut it back.",
    ],
    ifItHappens:
      "Delete the chat or upload if the tool lets you, and note what was shared. If it included personal details, get advice on whether you must tell the people affected.",
    tools: ["cyber-risk-score"],
    topic: "ai-security",
    sources: [VERIZON, FBI_PSA],
  },
];

export function getThreat(slug: string): Threat | undefined {
  return THREATS.find((t) => t.slug === slug);
}

export function getThreatsForTool(toolSlug: string): Threat[] {
  return THREATS.filter((t) => t.tools.includes(toolSlug));
}

/**
 * A short hand-written reading of one recent story. Shown on the home page
 * until the news desk has published stories of its own. Keep the date current.
 */
export const BRIEFING = {
  title:
    "Ivanti suspends ITSM cloud services after AI-enabled attacker steals credentials",
  source: "Cybersecurity Dive",
  date: "22 December 2026",
  url: IVANTI.url,
  meaning:
    "When a supplier is broken into, the logins it holds for your systems can be used against you. Check which companies and apps can reach your Microsoft 365, and remove what you no longer use.",
  threat: "supplier-breach",
};
