import type { FrameworkDefinition, ControlDefinition, Region } from "../types";

// ── Framework Definition ────────────────────────────────────────────

export const SOC2_LITE_FRAMEWORK: FrameworkDefinition = {
  slug: "soc2-lite",
  name: "SOC 2 Lite",
  description:
    "A simplified SOC 2 compliance framework covering the five Trust Service Criteria. Designed for small SaaS companies and service providers preparing for their first SOC 2 Type I or Type II audit.",
  version: "2024",
  region: "global" as const,
  regions_applicable: ["global"] as Region[],
  category: "certification" as const,
  tier_required: "free" as const,
  sort_order: 90,
  metadata: {},
};

// ── Control Definitions ─────────────────────────────────────────────

export const SOC2_LITE_CONTROLS: ControlDefinition[] = [
  // ────────────────────────────────────────────────────────────────────
  // Category: Security
  // ────────────────────────────────────────────────────────────────────
  {
    id: "soc2-lite-SOC-01",
    framework_slug: "soc2-lite",
    code: "SOC-01",
    title: "Enforce logical access controls for all systems and applications",
    description:
      "Implement role-based access controls across all production systems, SaaS tools, and internal applications to ensure users can only access resources required for their role. Maintain a documented access control policy and review access rights regularly.",
    plain_english:
      "Make sure every person in your company can only access the systems and data they actually need for their job. A junior developer should not have admin access to your billing system, and a marketing intern should not be able to read customer database records. Set up roles, assign permissions to those roles, and give each person the right role.",
    guidance:
      "Start by listing every system and application your team uses (cloud dashboards, code repositories, databases, SaaS tools). For each one, define two or three roles — e.g. admin, editor, viewer. Assign staff to the most restrictive role that still lets them do their job. Enable multi-factor authentication on every system that supports it. Remove access immediately when someone leaves the company or changes roles. Review all access grants at least quarterly and document who approved each change.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 1,
  },
  {
    id: "soc2-lite-SOC-02",
    framework_slug: "soc2-lite",
    code: "SOC-02",
    title: "Protect the network perimeter with firewalls and segmentation",
    description:
      "Deploy and maintain firewall rules, network segmentation, and intrusion detection capabilities to protect production infrastructure from unauthorised external and lateral access.",
    plain_english:
      "Think of your network like an office building. A firewall is the locked front door — it controls who gets in and out. Segmentation is like having separate key cards for different floors so that a visitor in the lobby cannot wander into the server room. Even if you run everything in the cloud, you still need security groups and access rules to keep things separated.",
    guidance:
      "If you use a cloud provider (AWS, Azure, GCP), configure security groups and network ACLs so that only necessary ports are open. Place your database in a private subnet that is not reachable from the internet. Use a web application firewall (WAF) in front of public-facing services. For on-premises setups, configure your router/firewall to deny all inbound traffic by default and only allow specific, documented exceptions. Review firewall rules every quarter and remove any that are no longer needed. Enable logging on all firewall deny events.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 2,
  },
  {
    id: "soc2-lite-SOC-03",
    framework_slug: "soc2-lite",
    code: "SOC-03",
    title: "Implement a formal change management process",
    description:
      "Establish a documented change management process for all changes to production systems, including code deployments, infrastructure changes, and configuration updates. Changes must be reviewed, tested, and approved before deployment.",
    plain_english:
      "Before anyone pushes code to production or changes a server setting, there should be a clear process: write down what you are changing, have someone else review it, test it, and get approval. This stops accidental outages and makes it easy to trace back what happened if something breaks.",
    guidance:
      "Use pull requests in your code repository — require at least one approval before merging to the main branch. Tag each change with a ticket or issue number so you can trace it later. Run automated tests in a CI/CD pipeline before deploying. For infrastructure changes, use infrastructure-as-code tools (Terraform, Pulumi) so changes are versioned and reviewable. Keep a changelog or deployment log. For emergency changes, allow a fast-track process but require a retrospective review within 48 hours. Review your change management process every six months.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 3,
  },
  {
    id: "soc2-lite-SOC-04",
    framework_slug: "soc2-lite",
    code: "SOC-04",
    title: "Conduct regular risk assessments",
    description:
      "Perform a formal risk assessment at least annually to identify, evaluate, and prioritise threats and vulnerabilities to the organisation's information assets, services, and operations.",
    plain_english:
      "Sit down at least once a year and ask: what could go wrong? Think about things like data breaches, outages, key employees leaving, vendor failures, or a ransomware attack. Rate each risk by how likely it is and how bad it would be, then decide what you are going to do about the top ones.",
    guidance:
      "Create a simple risk register — a spreadsheet works fine. List potential threats (data breach, DDoS attack, insider misuse, vendor outage, natural disaster). For each threat, score the likelihood (1–5) and impact (1–5) and multiply them for a risk score. Focus on the highest-scoring risks first. For each, decide whether to mitigate (reduce the risk), transfer (buy insurance), accept (live with it), or avoid (stop the activity). Assign an owner to each high-priority risk and set a review date. Update the register when your business or technology changes significantly.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 4,
  },
  {
    id: "soc2-lite-SOC-05",
    framework_slug: "soc2-lite",
    code: "SOC-05",
    title: "Establish and test an incident response plan",
    description:
      "Develop, document, and periodically test an incident response plan that defines roles, communication channels, escalation procedures, and remediation steps for security incidents.",
    plain_english:
      "When something goes wrong — a data breach, a server compromise, or a phishing attack that succeeds — you need a playbook. Who do you call first? Who talks to customers? Who pulls the plug on a compromised server? Write this down before an incident happens, and practice it at least once a year so the team knows what to do under pressure.",
    guidance:
      "Write a one- or two-page incident response plan covering: (1) how to detect and report an incident, (2) who is on the response team and their roles, (3) how to contain the damage, (4) how to investigate and remediate, (5) how and when to notify customers, partners, and regulators, (6) how to do a post-incident review. Store the plan somewhere accessible even if your main systems are down (e.g. a printed copy or a separate cloud account). Run a tabletop exercise once a year where you walk through a hypothetical scenario. Update the plan after every real incident or exercise.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 5,
  },
  {
    id: "soc2-lite-SOC-06",
    framework_slug: "soc2-lite",
    code: "SOC-06",
    title: "Monitor systems and review logs for anomalies",
    description:
      "Implement centralised logging and monitoring for production systems, applications, and security events. Establish alerting thresholds and review logs regularly to detect unauthorised access or anomalous behaviour.",
    plain_english:
      "Your systems should be keeping records of what happens — who logged in, what changed, what errors occurred. Collect those logs in one place and set up alerts for suspicious activity like failed login attempts, access from unusual locations, or unexpected configuration changes. Someone on your team should review alerts at least weekly.",
    guidance:
      "Enable audit logging on your cloud provider, code repository, CI/CD pipeline, and all SaaS tools that support it. Send logs to a centralised location — a SIEM tool, a log aggregator like Datadog or an ELK stack, or even a dedicated S3 bucket. Set up alerts for high-priority events: multiple failed logins, new admin users created, access from countries where you have no employees, large data exports. Assign someone to triage alerts at least weekly. Retain logs for a minimum of 90 days (12 months is ideal for audit purposes). Document what you monitor and your alert thresholds.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 6,
  },
  {
    id: "soc2-lite-SOC-07",
    framework_slug: "soc2-lite",
    code: "SOC-07",
    title: "Assess and manage third-party vendor risks",
    description:
      "Maintain an inventory of third-party vendors that process, store, or transmit customer data. Evaluate each vendor's security posture before onboarding and review it periodically.",
    plain_english:
      "Your security is only as strong as the weakest link in your supply chain. If you use Stripe for payments, AWS for hosting, or a third-party analytics tool, you need to know what data they handle and whether they keep it safe. Before you sign up for a new vendor, check their security credentials. Review your critical vendors at least once a year.",
    guidance:
      "Create a vendor register listing every third-party service that touches customer data. For each vendor, record what data they access, where it is stored, and whether they have a SOC 2 report, ISO 27001 certificate, or similar attestation. Before onboarding a new vendor, request their latest security report and review it. Include security requirements in vendor contracts — data handling, breach notification timelines, and the right to audit. Review critical vendors annually and flag any that cannot demonstrate adequate security controls. Have a plan to migrate away from vendors that fail to meet your standards.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 7,
  },
  {
    id: "soc2-lite-SOC-08",
    framework_slug: "soc2-lite",
    code: "SOC-08",
    title: "Document and maintain information security policies",
    description:
      "Create, approve, and maintain a set of information security policies that define the organisation's security objectives, acceptable use standards, and employee responsibilities. Communicate policies to all staff and review them at least annually.",
    plain_english:
      "Write down the rules of the road for security at your company. This includes things like acceptable use of company devices, password requirements, how to handle sensitive data, and what happens if someone violates the policy. Make sure every employee reads and acknowledges these policies, and review them once a year to keep them current.",
    guidance:
      "At a minimum, create the following policies: Information Security Policy (overarching), Acceptable Use Policy, Access Control Policy, Data Classification Policy, and Incident Response Policy. Keep them short and practical — two to four pages each is plenty for a small company. Store them in a shared location everyone can access (e.g. Notion, Confluence, Google Drive). Have each employee acknowledge them in writing (an email confirmation or e-signature). Review and update policies annually or whenever there is a significant change in your business or technology. Track policy versions and approval dates.",
    category: "Security",
    effort_estimate: "few_days",
    sort_order: 8,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Availability
  // ────────────────────────────────────────────────────────────────────
  {
    id: "soc2-lite-SOC-09",
    framework_slug: "soc2-lite",
    code: "SOC-09",
    title: "Plan and monitor system capacity to meet demand",
    description:
      "Establish capacity planning processes to monitor resource utilisation (CPU, memory, storage, bandwidth) and ensure that systems can handle current and anticipated workloads without degradation.",
    plain_english:
      "Keep an eye on how much of your server resources you are using. If your database is running at 90% capacity on a quiet day, you are going to have problems when traffic spikes. Set up dashboards to track CPU, memory, disk space, and bandwidth, and have a plan to scale up before you hit limits.",
    guidance:
      "Use your cloud provider's monitoring tools (CloudWatch, Azure Monitor, GCP Monitoring) or a third-party tool like Datadog to track resource utilisation. Set alerts at 70% and 90% thresholds for CPU, memory, and disk. Review utilisation trends monthly and plan scaling actions before resources reach critical levels. If you use auto-scaling, test that it works correctly under load. Document your expected growth and the scaling plan for the next 12 months. Review capacity plans quarterly.",
    category: "Availability",
    effort_estimate: "half_day",
    sort_order: 9,
  },
  {
    id: "soc2-lite-SOC-10",
    framework_slug: "soc2-lite",
    code: "SOC-10",
    title: "Maintain and test a disaster recovery plan",
    description:
      "Develop and document a disaster recovery (DR) plan that defines recovery time objectives (RTO), recovery point objectives (RPO), and the procedures to restore critical systems after a major outage or disaster. Test the plan at least annually.",
    plain_english:
      "If your data centre catches fire or your cloud region goes down, how quickly can you get back online and how much data can you afford to lose? Your disaster recovery plan answers these questions. Write it down, and test it at least once a year so you know it actually works when you need it.",
    guidance:
      "Identify your critical systems and rank them by business impact. For each, define an RTO (how fast you need it back) and RPO (how much data loss is acceptable). Document step-by-step recovery procedures — who does what, in what order, and using what tools. Store the DR plan outside your primary environment (e.g. a separate cloud account or printed copy). Test recovery at least annually — restore from backup to a test environment and verify the data is intact and the application works. After each test, document what went well and what needs improvement. Update the plan whenever your architecture changes.",
    category: "Availability",
    effort_estimate: "major_project",
    sort_order: 10,
  },
  {
    id: "soc2-lite-SOC-11",
    framework_slug: "soc2-lite",
    code: "SOC-11",
    title: "Perform and verify regular data backups",
    description:
      "Implement automated backup procedures for all critical data and systems. Verify backup integrity regularly and ensure backups are stored in a separate location from production systems.",
    plain_english:
      "Back up your data automatically and regularly. But a backup you have never tested is not really a backup — it is just a hope. Verify that your backups actually work by restoring them periodically. Store backups somewhere separate from your production systems so that a single incident cannot wipe out both.",
    guidance:
      "Enable automated daily backups for databases, file storage, and configuration. Use your cloud provider's built-in backup features (RDS snapshots, Azure Backup, GCP snapshots) or a dedicated backup tool. Store backups in a different region or account from production. Enable encryption on all backups. Test a full restore at least quarterly — spin up a test environment from a backup and verify the data is complete and the application functions correctly. Monitor backup jobs daily and alert on failures. Retain backups according to your data retention policy (30 days minimum for operational backups, longer for compliance).",
    category: "Availability",
    effort_estimate: "half_day",
    sort_order: 11,
  },
  {
    id: "soc2-lite-SOC-12",
    framework_slug: "soc2-lite",
    code: "SOC-12",
    title: "Define and monitor service level agreements (SLAs)",
    description:
      "Establish internal or external SLAs for system uptime and performance. Monitor adherence to SLA targets using automated tooling and report on SLA compliance regularly.",
    plain_english:
      "Set clear targets for how available your service should be — for example, 99.9% uptime. Track whether you are meeting those targets with real data, not guesswork. If you promise your customers a certain level of availability in your contracts, you need to prove you are delivering it.",
    guidance:
      "Define uptime targets for each customer-facing service (e.g. 99.9% monthly uptime). Set up synthetic monitoring or health checks using tools like Pingdom, UptimeRobot, or your cloud provider's monitoring. Calculate actual uptime monthly and compare against targets. Create a simple status page (e.g. using Instatus or Statuspage) so customers can see current and historical availability. If you miss an SLA target, conduct a root cause analysis and document corrective actions. Review SLA targets annually to ensure they are still appropriate for your service and customer base.",
    category: "Availability",
    effort_estimate: "half_day",
    sort_order: 12,
  },
  {
    id: "soc2-lite-SOC-13",
    framework_slug: "soc2-lite",
    code: "SOC-13",
    title: "Implement redundancy for critical system components",
    description:
      "Deploy redundant infrastructure for critical system components including application servers, databases, and networking to eliminate single points of failure and ensure continued availability during component failures.",
    plain_english:
      "Do not let your entire service depend on a single server, database, or network connection. If that one thing fails, everything goes down. Set up redundancy so that if one component breaks, another takes over automatically. For a small SaaS company, this often means using multiple availability zones in the cloud and a replicated database.",
    guidance:
      "Deploy your application across at least two availability zones in your cloud provider. Use a load balancer to distribute traffic across multiple instances. Set up database replication — a primary with at least one read replica or standby in a different zone. Use managed services where possible, as they often include built-in redundancy. Test failover by simulating a component failure and verifying the service stays up. Document your architecture's single points of failure and create a plan to address the highest-risk ones first. Review redundancy arrangements whenever you make significant infrastructure changes.",
    category: "Availability",
    effort_estimate: "major_project",
    sort_order: 13,
  },
  {
    id: "soc2-lite-SOC-14",
    framework_slug: "soc2-lite",
    code: "SOC-14",
    title: "Communicate incidents and planned maintenance to stakeholders",
    description:
      "Establish a communication process for notifying customers, partners, and internal stakeholders about service incidents, degraded performance, and planned maintenance windows in a timely manner.",
    plain_english:
      "When something breaks or you need to take the service down for maintenance, tell your customers before they find out the hard way. Have a status page, an email template, and a clear process for who communicates what and when. Customers can tolerate downtime — what they cannot tolerate is being left in the dark.",
    guidance:
      "Set up a public status page (Instatus, Statuspage, or a simple static page). Define communication templates for: planned maintenance, minor incidents, major incidents, and post-incident summaries. Establish a timeline for notifications — e.g. planned maintenance announced 72 hours in advance, incident updates every 30 minutes during an active issue. Assign a communication lead for each incident (this can be the same person triaging the incident for small teams). After every significant incident, publish a post-mortem or incident summary within 48 hours. Review your communication process after each incident to identify improvements.",
    category: "Availability",
    effort_estimate: "half_day",
    sort_order: 14,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Processing Integrity
  // ────────────────────────────────────────────────────────────────────
  {
    id: "soc2-lite-SOC-15",
    framework_slug: "soc2-lite",
    code: "SOC-15",
    title: "Validate all data inputs at system boundaries",
    description:
      "Implement input validation controls on all data entry points — APIs, web forms, file uploads, and integrations — to ensure data is complete, accurate, and within expected parameters before processing.",
    plain_english:
      "Never trust data coming into your system. Whether it is from a user filling in a form, an API call from a partner, or a file upload, always check that the data looks right before you process it. This means checking types, lengths, formats, and ranges. Bad input is the root cause of most bugs and many security vulnerabilities.",
    guidance:
      "Implement server-side validation on every API endpoint and form submission — do not rely solely on client-side checks. Validate data types, required fields, string lengths, numeric ranges, and allowed characters. Use schema validation libraries (e.g. Zod, Joi, JSON Schema) to define and enforce input contracts. Sanitise inputs to prevent injection attacks (SQL injection, XSS). For file uploads, validate file type, size, and scan for malware where practical. Log and reject invalid inputs with clear error messages. Review validation rules when you add new features or change data models.",
    category: "Processing Integrity",
    effort_estimate: "few_days",
    sort_order: 15,
  },
  {
    id: "soc2-lite-SOC-16",
    framework_slug: "soc2-lite",
    code: "SOC-16",
    title: "Monitor data processing pipelines for errors and anomalies",
    description:
      "Implement monitoring and alerting on data processing workflows, batch jobs, and integration pipelines to detect processing failures, data anomalies, and unexpected deviations in a timely manner.",
    plain_english:
      "If your system processes data in the background — billing runs, report generation, data syncs between systems — you need to know when something goes wrong. Set up monitoring so that if a job fails, produces unexpected results, or takes much longer than usual, someone gets an alert right away instead of finding out days later from an angry customer.",
    guidance:
      "Instrument all background jobs and data pipelines with logging that records start time, end time, records processed, errors encountered, and final status. Set up alerts for job failures, jobs that run significantly longer than expected, and unusual record counts (e.g. zero records processed when you normally process thousands). Use a job scheduler that provides visibility into run history (e.g. cron with monitoring, Sidekiq dashboard, or a managed service). Review processing metrics weekly. Investigate and resolve any anomalies within your defined SLA. Keep a log of processing incidents and their root causes.",
    category: "Processing Integrity",
    effort_estimate: "few_days",
    sort_order: 16,
  },
  {
    id: "soc2-lite-SOC-17",
    framework_slug: "soc2-lite",
    code: "SOC-17",
    title: "Implement error handling and exception management",
    description:
      "Define and implement consistent error handling patterns across all applications and services. Ensure errors are caught, logged, and surfaced appropriately without exposing sensitive system details to end users.",
    plain_english:
      "When something goes wrong in your application, it should fail gracefully — not crash, not show a stack trace to the user, and not silently swallow the error. Catch errors, log them with enough detail to debug later, show the user a friendly message, and alert the team if it is something serious.",
    guidance:
      "Implement a global error handler in each application that catches unhandled exceptions and logs them with full context (stack trace, user ID, request details). Use an error tracking service (Sentry, Bugsnag, or similar) to aggregate and prioritise errors. Never expose stack traces, database queries, or internal paths to end users — return generic error messages with a reference ID they can quote to support. Define retry strategies for transient failures in integrations and background jobs. Categorise errors by severity and set up alerting thresholds (e.g. alert immediately on critical errors, summarise warnings daily). Review the top errors weekly and prioritise fixes for recurring issues.",
    category: "Processing Integrity",
    effort_estimate: "few_days",
    sort_order: 17,
  },
  {
    id: "soc2-lite-SOC-18",
    framework_slug: "soc2-lite",
    code: "SOC-18",
    title: "Verify output completeness and accuracy",
    description:
      "Implement checks to verify that system outputs — reports, data exports, invoices, notifications — are complete, accurate, and delivered to the intended recipients. Reconcile outputs against inputs where applicable.",
    plain_english:
      "When your system generates a report, sends an invoice, or exports data, make sure the output is actually correct and complete. If a customer export should contain 1,000 records, verify it does. If a billing run should charge 50 customers, check that all 50 were processed. Reconciliation catches problems before your customers do.",
    guidance:
      "Add record counts and checksums to data exports so recipients can verify completeness. For billing and financial processes, implement reconciliation checks — compare the number of transactions processed against the number expected. For reports, add summary totals and cross-check them against source data. Log all outputs with metadata (timestamp, record count, recipient). For critical outputs like invoices, implement a review step before delivery. Set up alerts when output counts deviate significantly from historical norms. Review reconciliation results monthly.",
    category: "Processing Integrity",
    effort_estimate: "half_day",
    sort_order: 18,
  },
  {
    id: "soc2-lite-SOC-19",
    framework_slug: "soc2-lite",
    code: "SOC-19",
    title: "Implement quality assurance procedures for system changes",
    description:
      "Establish QA procedures including code reviews, automated testing, and staging environment validation to ensure that system changes do not introduce defects or compromise data processing integrity.",
    plain_english:
      "Before any code change goes live, it should be tested. At a minimum, have another developer review the code and run it in a staging environment that mirrors production. Automated tests catch regressions before they reach customers. The goal is to make sure changes work correctly and do not break anything that was already working.",
    guidance:
      "Require code reviews (pull request approvals) for all changes. Maintain a staging environment that closely mirrors production data and configuration. Write automated tests for critical business logic — start with the most important flows (signup, payment, core features) and expand over time. Run automated tests in your CI/CD pipeline and block deployments if tests fail. For significant changes, perform manual QA testing in staging before promoting to production. Track defect rates and use them to identify areas that need more test coverage. Review and update your QA process quarterly.",
    category: "Processing Integrity",
    effort_estimate: "few_days",
    sort_order: 19,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Confidentiality
  // ────────────────────────────────────────────────────────────────────
  {
    id: "soc2-lite-SOC-20",
    framework_slug: "soc2-lite",
    code: "SOC-20",
    title: "Classify data by sensitivity level",
    description:
      "Establish a data classification scheme that categorises information assets by sensitivity (e.g. public, internal, confidential, restricted) and define handling requirements for each classification level.",
    plain_english:
      "Not all data is created equal. Your public marketing content does not need the same protection as customer payment details or employee records. Create simple categories — like public, internal, confidential, and restricted — and label your data accordingly. Once you know what is sensitive, you can focus your strongest protections where they matter most.",
    guidance:
      "Define three to four classification levels with clear criteria: Public (no restrictions), Internal (company use only), Confidential (sensitive business or customer data), Restricted (highly sensitive — credentials, PII, financial records). Create a one-page guide with examples for each level. Label databases, file storage locations, and document folders with their classification. Train staff to classify new data as they create or receive it. Map your classification levels to handling requirements (encryption, access controls, retention, disposal). Review and update your classification scheme annually.",
    category: "Confidentiality",
    effort_estimate: "half_day",
    sort_order: 20,
  },
  {
    id: "soc2-lite-SOC-21",
    framework_slug: "soc2-lite",
    code: "SOC-21",
    title: "Encrypt sensitive data at rest",
    description:
      "Apply encryption to all sensitive and confidential data at rest, including databases, file storage, backups, and portable media. Use industry-standard encryption algorithms and manage encryption keys securely.",
    plain_english:
      "If someone gains access to your hard drive, database files, or backup tapes, encryption ensures they cannot read the data without the key. Enable encryption on your databases, file storage, and backups. Most cloud providers make this easy — it is often just a checkbox. The important thing is to turn it on and manage the keys properly.",
    guidance:
      "Enable encryption at rest on all databases (RDS encryption, Azure SQL TDE, or equivalent). Enable server-side encryption on object storage (S3 SSE, Azure Blob encryption). Encrypt all backups. Use AES-256 or equivalent as the encryption standard. Use your cloud provider's key management service (KMS) to manage encryption keys — avoid storing keys alongside the encrypted data. Rotate encryption keys according to your provider's recommendations (typically annually). For laptops and workstations, enable full-disk encryption (BitLocker on Windows, FileVault on macOS). Document which systems are encrypted and which key management approach is used.",
    category: "Confidentiality",
    effort_estimate: "half_day",
    sort_order: 21,
  },
  {
    id: "soc2-lite-SOC-22",
    framework_slug: "soc2-lite",
    code: "SOC-22",
    title: "Encrypt data in transit using TLS",
    description:
      "Enforce transport-layer encryption (TLS 1.2 or higher) for all data transmitted over networks, including web traffic, API communications, database connections, and internal service-to-service calls.",
    plain_english:
      "Whenever data moves between systems — from a user's browser to your server, between your microservices, or from your app to the database — it should travel through an encrypted tunnel. This means HTTPS everywhere, TLS on your API endpoints, and encrypted database connections. If someone intercepts the traffic, all they see is gibberish.",
    guidance:
      "Enforce HTTPS on all web traffic — redirect HTTP to HTTPS and set HSTS headers. Use TLS 1.2 or 1.3 and disable older protocol versions (SSL 3.0, TLS 1.0, TLS 1.1). Obtain certificates from a trusted certificate authority (Let's Encrypt is free and widely accepted). Encrypt database connections using SSL/TLS — most managed database services support this. For internal service-to-service communication, use TLS or a service mesh that handles encryption. Scan your domains with an SSL testing tool (e.g. SSL Labs) and fix any issues. Set up certificate expiry monitoring to avoid unexpected outages. Review your TLS configuration at least annually.",
    category: "Confidentiality",
    effort_estimate: "half_day",
    sort_order: 22,
  },
  {
    id: "soc2-lite-SOC-23",
    framework_slug: "soc2-lite",
    code: "SOC-23",
    title: "Restrict access to confidential data on a need-to-know basis",
    description:
      "Implement access restrictions that limit access to confidential and restricted data to only those individuals who require it for their job function. Log and monitor all access to sensitive data stores.",
    plain_english:
      "Just because someone works at your company does not mean they need access to every piece of sensitive data. Customer financial records, employee salaries, and security credentials should be accessible only to the specific people who need them. Lock down access to these data stores and keep a log of who accesses them and when.",
    guidance:
      "Identify all data stores that contain confidential or restricted data (customer PII, financial data, credentials, health records). For each store, define who needs access and why. Implement the principle of least privilege — grant the minimum access necessary. Use database-level access controls, not just application-level controls. Enable audit logging on all sensitive data stores so you can see who accessed what and when. Review access lists quarterly and revoke access that is no longer justified. Use separate credentials for production database access (not shared accounts). Alert on unusual access patterns such as bulk data exports or access outside business hours.",
    category: "Confidentiality",
    effort_estimate: "few_days",
    sort_order: 23,
  },
  {
    id: "soc2-lite-SOC-24",
    framework_slug: "soc2-lite",
    code: "SOC-24",
    title: "Securely dispose of confidential data when no longer needed",
    description:
      "Implement procedures for the secure disposal of confidential data, including digital data deletion (with verification), physical media destruction, and secure decommissioning of hardware and cloud resources.",
    plain_english:
      "When you no longer need sensitive data — whether it is an old customer database, a decommissioned laptop, or expired backup tapes — make sure it is properly destroyed, not just deleted. Dragging a file to the recycle bin does not actually remove it. Use proper deletion tools and verify the data is gone.",
    guidance:
      "Define data disposal procedures for each storage type: for cloud storage, use the provider's deletion tools and verify the data is removed from all replicas and backups. For databases, use secure delete commands and confirm deletion in audit logs. For physical hard drives, use a certified data destruction service or NIST-compliant wiping software. For paper documents, use cross-cut shredding. When decommissioning cloud resources, remove all data before terminating instances or deleting accounts. Maintain a disposal log recording what was destroyed, when, how, and by whom. Review disposal procedures annually.",
    category: "Confidentiality",
    effort_estimate: "half_day",
    sort_order: 24,
  },
  {
    id: "soc2-lite-SOC-25",
    framework_slug: "soc2-lite",
    code: "SOC-25",
    title: "Manage NDAs and confidentiality agreements with third parties",
    description:
      "Require non-disclosure agreements (NDAs) or equivalent confidentiality clauses in contracts with employees, contractors, and third-party vendors who access confidential information.",
    plain_english:
      "Anyone who has access to your sensitive data — employees, contractors, freelancers, vendors — should have signed an agreement promising not to disclose it. This gives you legal protection if something goes wrong. Make it a standard part of onboarding and vendor procurement, not an afterthought.",
    guidance:
      "Include confidentiality clauses or a standalone NDA in every employment contract, contractor agreement, and vendor agreement. Have a standard NDA template reviewed by legal counsel that covers: what is considered confidential, obligations of the receiving party, duration of the obligation, and consequences of breach. Maintain a register of all signed NDAs and their expiry dates. Ensure NDAs are signed before granting access to confidential data — not after. For vendors, include data handling and breach notification requirements in the agreement. Review NDA templates annually to ensure they reflect current business practices. Set up reminders for NDAs that are approaching expiry so they can be renewed.",
    category: "Confidentiality",
    effort_estimate: "half_day",
    sort_order: 25,
  },

  // ────────────────────────────────────────────────────────────────────
  // Category: Privacy
  // ────────────────────────────────────────────────────────────────────
  {
    id: "soc2-lite-SOC-26",
    framework_slug: "soc2-lite",
    code: "SOC-26",
    title: "Publish and maintain a clear privacy notice",
    description:
      "Publish a privacy notice that clearly describes what personal data is collected, why it is collected, how it is used, who it is shared with, how long it is retained, and how individuals can exercise their privacy rights.",
    plain_english:
      "Tell your users what data you collect, why you collect it, and what you do with it — in plain language, not legal jargon. Your privacy policy should be easy to find on your website and easy to understand. If your data practices change, update the notice and let your users know.",
    guidance:
      "Write a privacy notice that covers: types of personal data collected, purposes for collection and processing, legal basis for processing (especially if you serve EU customers), third parties the data is shared with, data retention periods, individual rights (access, deletion, correction), and how to contact you about privacy concerns. Publish it on your website and link to it from sign-up forms. Use clear, plain language — avoid dense legal text. Review and update the notice at least annually or whenever your data practices change significantly. Include the effective date on the notice. If you make material changes, notify existing users proactively.",
    category: "Privacy",
    effort_estimate: "half_day",
    sort_order: 26,
  },
  {
    id: "soc2-lite-SOC-27",
    framework_slug: "soc2-lite",
    code: "SOC-27",
    title: "Obtain and record user consent for data collection",
    description:
      "Implement mechanisms to obtain, record, and manage user consent for data collection and processing activities. Ensure consent is freely given, specific, informed, and easy to withdraw.",
    plain_english:
      "Before you collect personal data, get clear permission from the user. Do not bury consent in a wall of terms and conditions — make it obvious what they are agreeing to. Keep a record of when and how consent was given, and make it just as easy to withdraw consent as it was to give it.",
    guidance:
      "Use clear opt-in mechanisms for data collection — pre-ticked checkboxes do not count as valid consent in many jurisdictions. Separate consent for different processing activities (e.g. essential service use vs. marketing emails). Record the timestamp, method, and scope of each consent. Provide a straightforward way for users to withdraw consent (e.g. an unsubscribe link, a settings page, or a support request). When consent is withdrawn, stop the relevant processing promptly and confirm to the user. Do not bundle consent for the core service with consent for optional data uses. Review consent flows whenever you introduce new data collection. Implement a cookie consent banner that complies with applicable regulations.",
    category: "Privacy",
    effort_estimate: "few_days",
    sort_order: 27,
  },
  {
    id: "soc2-lite-SOC-28",
    framework_slug: "soc2-lite",
    code: "SOC-28",
    title: "Limit data collection and restrict use to stated purposes",
    description:
      "Apply the principle of data minimisation by collecting only the personal data that is directly necessary for the stated processing purpose. Ensure that collected data is used only for the purposes communicated to individuals and implement controls to prevent unauthorised secondary use.",
    plain_english:
      "Only collect the personal data you actually need, and only use it for what you said you would. If you do not need a user's date of birth to provide your service, do not ask for it. If you told users you collect their email for order confirmations, do not start sending marketing emails without asking. Every extra piece of data is another liability, and every unannounced use erodes trust.",
    guidance:
      "Audit your data collection points (sign-up forms, checkout flows, contact forms, analytics) and remove any fields that are not strictly necessary. For each data point, document why it is needed and which business process uses it. Map each category of personal data to its stated purpose (as documented in your privacy notice). When a new use case arises for existing data, evaluate whether it is compatible with the original purpose — if not, obtain fresh consent. Review analytics and tracking tools and disable any that collect more data than you use. Train staff to check with the privacy lead before using personal data for new purposes. Include purpose limitation in data processing agreements with vendors. Review data collection and use practices at least annually.",
    category: "Privacy",
    effort_estimate: "half_day",
    sort_order: 28,
  },
  {
    id: "soc2-lite-SOC-29",
    framework_slug: "soc2-lite",
    code: "SOC-29",
    title: "Define and enforce data retention and deletion schedules",
    description:
      "Establish data retention policies that define how long personal data is kept for each processing purpose. Implement automated or procedural controls to delete or anonymise data once the retention period expires.",
    plain_english:
      "Do not keep personal data forever. Decide how long you need to keep each type of data, write it down, and stick to it. When the retention period is up, delete or anonymise the data. Old data you no longer need is just risk sitting around waiting for a breach.",
    guidance:
      "Create a data retention schedule listing each category of personal data, the retention period, and the justification (e.g. legal requirement, business need, contract obligation). Common examples: customer account data retained for the life of the account plus 30 days, financial records retained for 7 years per tax law, support tickets retained for 2 years, server logs retained for 12 months. Implement automated deletion where possible — e.g. database jobs that purge expired records. For data that cannot be deleted (legal holds), document the reason and review quarterly. Audit retention compliance at least annually. When a user deletes their account, ensure their personal data is removed from all systems within the timeframe stated in your privacy notice.",
    category: "Privacy",
    effort_estimate: "few_days",
    sort_order: 29,
  },
  {
    id: "soc2-lite-SOC-30",
    framework_slug: "soc2-lite",
    code: "SOC-30",
    title: "Support individual privacy rights requests (access, deletion, correction)",
    description:
      "Implement processes and technical capabilities to respond to individual rights requests — including data access (subject access requests), data deletion (right to erasure), and data correction — within regulatory timeframes.",
    plain_english:
      "Your users have rights over their personal data. They can ask to see what data you hold about them, ask you to fix it if it is wrong, or ask you to delete it. You need a process to handle these requests promptly. Under GDPR you typically have 30 days; under CCPA you have 45 days. Even if you are not legally required to comply, supporting these requests builds customer trust.",
    guidance:
      "Create a documented process for handling privacy rights requests: designate a contact point (e.g. privacy@yourcompany.com), define who triages and fulfils requests, and set internal deadlines that allow time to respond within regulatory timeframes. Build or configure the ability to export all of a user's data in a common format (CSV or JSON). Build or configure the ability to delete a user's data across all systems (production database, backups, analytics, third-party tools). For correction requests, have a process to verify the requested change and update all relevant systems. Log all rights requests, actions taken, and response times. Test your rights fulfilment process at least annually by running a mock request end-to-end.",
    category: "Privacy",
    effort_estimate: "few_days",
    sort_order: 30,
  },
];
