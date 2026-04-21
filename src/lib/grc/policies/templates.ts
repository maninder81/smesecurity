import type { PolicyTemplate } from "../types";

export const POLICY_TEMPLATES: PolicyTemplate[] = [
  // ────────────────────────────────────────────────────────────────
  // 1. Acceptable Use Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-acceptable-use",
    title: "Acceptable Use Policy",
    description:
      "Defines the acceptable use of company IT resources including computers, email, internet, and mobile devices.",
    category: "IT Governance",
    linked_control_codes: ["CIS-09", "CIS-10", "CE-06", "ISO-04"],
    content: `# Acceptable Use Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0
**Industry:** {{industry}}

---

## 1. Purpose

This policy establishes the acceptable use of information technology resources at {{org_name}}. It is designed to protect our employees, partners, and the company from the risks associated with the misuse of IT systems.

## 2. Scope

This policy applies to all employees, contractors, consultants, and temporary workers at {{org_name}} who have access to company IT resources, including but not limited to computers, email, internet access, mobile devices, and cloud services.

## 3. Acceptable Use

### 3.1 General Use

- Company IT resources are provided primarily for business purposes
- Limited personal use is permitted provided it does not interfere with work duties, consume excessive resources, or violate any other policy
- Users must not use company resources for illegal activities, harassment, or any activity that could damage the company's reputation

### 3.2 Email and Communications

- Email should be used responsibly and professionally
- Do not open suspicious attachments or click on unverified links
- Do not use company email to distribute chain letters, spam, or non-business-related mass mailings
- Confidential information must not be sent via unencrypted email

### 3.3 Internet Use

- Internet access is provided for business-related research and communication
- Downloading or installing unauthorised software is prohibited
- Visiting websites that contain illegal, offensive, or inappropriate content is prohibited
- Streaming services should be limited to avoid excessive bandwidth consumption

### 3.4 Mobile Devices

- Mobile devices used to access company data must have screen lock enabled
- Lost or stolen devices must be reported to IT immediately
- Company data must not be stored on personal devices without authorisation

## 4. Prohibited Activities

The following activities are strictly prohibited:

- Attempting to gain unauthorised access to any system or data
- Sharing login credentials with others
- Installing unapproved software or browser extensions
- Using company resources to run a personal business
- Circumventing security controls such as firewalls or content filters
- Connecting unauthorised devices to the company network

## 5. Monitoring

{{org_name}} reserves the right to monitor the use of all IT resources to ensure compliance with this policy. Users should have no expectation of privacy when using company systems.

## 6. Enforcement

Violations of this policy may result in disciplinary action, up to and including termination of employment. Where illegal activity is suspected, {{org_name}} will cooperate fully with law enforcement authorities.

## 7. Review

This policy will be reviewed annually or when significant changes occur in our technology environment.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 2. Information Security Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-information-security",
    title: "Information Security Policy",
    description:
      "Establishes the overarching information security requirements and principles for the organisation.",
    category: "Security",
    linked_control_codes: ["ISO-01", "ISO-02", "CIS-01", "NIST-01"],
    content: `# Information Security Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy defines the information security principles, responsibilities, and minimum requirements that {{org_name}} will follow to protect its information assets against threats, whether internal or external, deliberate or accidental.

## 2. Scope

This policy applies to all information assets owned, controlled, or processed by {{org_name}}, and to all individuals who have access to these assets, including employees, contractors, and third-party service providers.

## 3. Information Security Principles

{{org_name}} is committed to:

- **Confidentiality** — Ensuring information is accessible only to those authorised to have access
- **Integrity** — Safeguarding the accuracy and completeness of information and processing methods
- **Availability** — Ensuring that authorised users have access to information and associated assets when required

## 4. Roles and Responsibilities

### 4.1 Management

- Approve and support the information security policy
- Allocate adequate resources for security initiatives
- Ensure security awareness across the organisation

### 4.2 All Employees

- Comply with all security policies and procedures
- Report security incidents and suspected breaches promptly
- Complete required security awareness training
- Protect credentials and access tokens

### 4.3 IT / Security Function

- Implement and maintain security controls
- Monitor systems for security events
- Manage vulnerability patching and updates
- Conduct periodic security assessments

## 5. Key Security Requirements

### 5.1 Access Control

- Access to information systems must be authorised and based on business need
- Multi-factor authentication must be enabled for all remote access and privileged accounts
- User access must be reviewed at least quarterly

### 5.2 Data Protection

- Sensitive data must be classified and handled according to its classification level
- Encryption must be used for data in transit and at rest where applicable
- Data backups must be performed regularly and tested for recoverability

### 5.3 Incident Management

- All security incidents must be reported to the designated security contact immediately
- Incidents must be investigated, documented, and resolved in a timely manner
- Lessons learned must be incorporated into security improvements

### 5.4 Physical Security

- Access to offices and server rooms must be controlled
- Visitors must be escorted in secure areas
- Equipment must be securely disposed of when no longer needed

## 6. Compliance

{{org_name}} will comply with all applicable laws, regulations, and contractual obligations related to information security, including those specific to our {{industry}} sector.

## 7. Policy Review

This policy will be reviewed at least annually and updated to reflect changes in the threat landscape, regulatory environment, or business operations.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 3. Incident Response Plan
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-incident-response",
    title: "Incident Response Plan",
    description:
      "Provides a structured approach for responding to and recovering from security incidents.",
    category: "Security",
    linked_control_codes: ["CIS-17", "NIST-23", "NIST-24", "HIPAA-06"],
    content: `# Incident Response Plan

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This plan establishes the procedures that {{org_name}} will follow to detect, respond to, recover from, and learn from security incidents. It ensures a consistent and effective approach to minimising the impact of security events on our business operations.

## 2. Scope

This plan covers all security incidents affecting {{org_name}}'s information systems, data, employees, and operations. This includes but is not limited to data breaches, malware infections, ransomware attacks, phishing compromises, unauthorised access, and denial-of-service events.

## 3. Incident Classification

### 3.1 Severity Levels

- **Critical** — Business operations severely impacted, data breach confirmed, ransomware active
- **High** — Potential data exposure, malware detected on multiple systems, account compromises
- **Medium** — Suspicious activity detected, single system compromise, phishing attempt partially successful
- **Low** — Failed attack attempts, policy violations, minor security events

## 4. Incident Response Team

| Role | Responsibility |
|------|---------------|
| Incident Lead | Coordinates the response effort and makes key decisions |
| IT Contact | Performs technical investigation and containment |
| Management | Authorises resource allocation and external communications |
| Legal/Compliance | Advises on regulatory notification requirements |

## 5. Response Phases

### 5.1 Detection and Identification

- Monitor alerts from security tools, employee reports, and third-party notifications
- Verify and classify the incident by severity
- Document initial findings including time, scope, and affected systems

### 5.2 Containment

- Isolate affected systems from the network to prevent spread
- Preserve evidence by taking system snapshots before remediation
- Change compromised credentials immediately
- Activate backup communication channels if primary systems are affected

### 5.3 Eradication

- Remove malware, unauthorised access, and other threats from affected systems
- Patch vulnerabilities that were exploited
- Verify that the threat has been fully eliminated before restoring services

### 5.4 Recovery

- Restore systems from clean backups where necessary
- Bring services back online in a controlled manner
- Monitor restored systems closely for signs of recurring issues
- Confirm business operations are fully functional

### 5.5 Post-Incident Review

- Conduct a post-incident review within 5 business days
- Document the timeline, root cause, actions taken, and impact
- Identify improvements to prevent recurrence
- Update this plan and related procedures based on lessons learned

## 6. Communication

- Internal stakeholders must be notified within 1 hour of a Critical incident
- Regulatory authorities must be notified within required timeframes (e.g., 72 hours for GDPR, as required by local regulations)
- Affected individuals must be notified if personal data was compromised
- External communications must be approved by management before release

## 7. Testing

This plan must be tested at least annually through a tabletop exercise or simulated incident.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 4. Data Classification Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-data-classification",
    title: "Data Classification Policy",
    description:
      "Defines how data should be classified, labelled, and handled based on its sensitivity level.",
    category: "Data Protection",
    linked_control_codes: ["ISO-04", "GDPR-05", "SOC-22", "CIS-03"],
    content: `# Data Classification Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy establishes a framework for classifying, labelling, and handling data at {{org_name}} based on its sensitivity and business value. Proper data classification helps us protect information appropriately and meet our regulatory obligations.

## 2. Scope

This policy applies to all data created, collected, stored, processed, or transmitted by {{org_name}}, regardless of format (digital or physical) or storage location (on-premises, cloud, or mobile devices).

## 3. Classification Levels

### 3.1 Public

- Information intended for public distribution
- No special handling requirements
- Examples: marketing materials, published blog posts, public website content

### 3.2 Internal

- Information intended for use within {{org_name}} only
- Should not be shared externally without authorisation
- Examples: internal procedures, meeting notes, general business correspondence

### 3.3 Confidential

- Sensitive business information that could cause harm if disclosed
- Access restricted to authorised personnel on a need-to-know basis
- Examples: financial records, employee personal data, customer databases, contracts

### 3.4 Restricted

- Highly sensitive information requiring the highest level of protection
- Access strictly limited and all access must be logged
- Examples: credentials and encryption keys, health records, payment card data, legal privilege material

## 4. Handling Requirements

| Requirement | Public | Internal | Confidential | Restricted |
|------------|--------|----------|-------------|------------|
| Encryption in transit | Optional | Recommended | Required | Required |
| Encryption at rest | No | Optional | Required | Required |
| Access control | None | Basic | Role-based | Named individuals |
| Sharing externally | Allowed | With approval | NDA required | Prohibited without executive approval |
| Disposal | Normal | Shred/delete | Secure shred/wipe | Certified destruction |

## 5. Labelling

- Electronic documents should include the classification level in the header or footer
- Email containing Confidential or Restricted data should be marked in the subject line
- Physical documents should be stamped or labelled with the appropriate classification

## 6. Responsibilities

- **Data Owners** are responsible for classifying data they create or manage
- **All Employees** must handle data according to its classification level
- **IT** must implement and maintain technical controls that support data classification

## 7. Review

Data classifications should be reviewed when data is shared, when its use changes, or at least annually.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 5. Password Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-password-policy",
    title: "Password Policy",
    description:
      "Sets the requirements for creating, managing, and protecting passwords across the organisation.",
    category: "Access Control",
    linked_control_codes: ["CIS-05", "CE-14", "ISO-20", "E8-MFA-01"],
    content: `# Password Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy establishes the password requirements for all {{org_name}} systems and services. Strong passwords are one of the most fundamental security controls protecting our business.

## 2. Scope

This policy applies to all employees, contractors, and third parties who access {{org_name}} information systems or hold accounts on company-managed platforms.

## 3. Password Requirements

### 3.1 Minimum Standards

- Minimum length: **12 characters**
- Must include a mix of uppercase letters, lowercase letters, numbers, and special characters
- Must not be a commonly used password (e.g., "Password123", "Welcome1")
- Must not contain the user's name, email address, or company name
- Must not reuse any of the previous **5 passwords**

### 3.2 Passphrase Option

- Passphrases of **16 or more characters** are encouraged as an alternative
- Example format: three or more unrelated words combined (e.g., "Correct-Horse-Battery-Staple")
- Passphrases are easier to remember and harder to crack

## 4. Multi-Factor Authentication (MFA)

- MFA must be enabled on all accounts that support it
- Authenticator apps are preferred over SMS-based MFA
- MFA is mandatory for:
  - Email accounts
  - Cloud services (Microsoft 365, Google Workspace, etc.)
  - Remote access (VPN, RDP)
  - Administrative and privileged accounts

## 5. Password Management

- Use a company-approved password manager to generate and store unique passwords
- Never write passwords on paper or store them in unencrypted files
- Never share passwords with anyone, including IT support (IT will never ask for your password)
- Use a unique password for every account — never reuse passwords across services

## 6. Account Lockout

- Accounts will be locked after **5 consecutive failed login attempts**
- Locked accounts require IT support or a verified self-service reset to unlock
- Account lockouts must be logged and reviewed for potential attack patterns

## 7. Password Changes

- Passwords must be changed immediately if a compromise is suspected
- Routine password rotation is not required when MFA is enabled and passwords meet minimum standards
- Passwords for shared or service accounts must be rotated when team members leave

## 8. Enforcement

Failure to comply with this policy may result in restricted system access and disciplinary action.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 6. Remote Work / BYOD Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-remote-work",
    title: "Remote Work & BYOD Policy",
    description:
      "Governs the security requirements for remote working and the use of personal devices for business purposes.",
    category: "IT Governance",
    linked_control_codes: ["CIS-01", "CE-03", "CI-02", "ISO-07"],
    content: `# Remote Work & BYOD Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy defines the security requirements for employees of {{org_name}} who work remotely or use personal devices (Bring Your Own Device — BYOD) for business purposes. With {{employee_count}} employees, maintaining security beyond the office is essential.

## 2. Scope

This policy applies to all employees and contractors who:

- Work from home or any location outside company premises
- Access company systems or data from personal devices
- Use company-provided laptops or mobile devices outside the office

## 3. Remote Work Security

### 3.1 Network Security

- Always connect to company systems using the approved VPN when on public or untrusted networks
- Home Wi-Fi networks must use WPA2 or WPA3 encryption with a strong password
- Public Wi-Fi (cafes, airports, hotels) must only be used with an active VPN connection
- Do not connect to unknown or unsecured wireless networks

### 3.2 Physical Security

- Lock your screen when stepping away from your device (Windows: Win+L, Mac: Ctrl+Cmd+Q)
- Do not leave devices unattended in public places
- Sensitive conversations should not take place where they can be overheard
- Paper documents containing confidential information should be stored securely or shredded after use

### 3.3 Software Requirements

- Keep your operating system and applications up to date with the latest patches
- Ensure antivirus software is installed, active, and up to date
- Only use approved software for business communication and file sharing

## 4. BYOD Requirements

### 4.1 Eligible Devices

Personal devices may be used for business purposes only if they meet these minimum requirements:

- Operating system is current and supported (receiving security updates)
- Screen lock is enabled with PIN, password, or biometric authentication
- Device encryption is enabled (FileVault on Mac, BitLocker on Windows, built-in on modern mobile OS)
- Antivirus software is installed (for Windows devices)

### 4.2 Restrictions

- Company data must not be stored locally on personal devices unless encrypted
- Personal devices must not be used to access Restricted-classified data
- {{org_name}} reserves the right to request a remote wipe of company data if a device is lost, stolen, or the employee departs
- Jailbroken or rooted devices are prohibited from accessing company systems

## 5. Incident Reporting

- Lost or stolen devices must be reported to IT within **1 hour** of discovery
- Any suspected compromise of a remote connection must be reported immediately
- Disconnect the device from the network pending investigation

## 6. Compliance

Failure to comply with this policy may result in loss of remote work privileges and disciplinary action.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 7. Data Retention Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-data-retention",
    title: "Data Retention Policy",
    description:
      "Defines how long different types of data should be retained and when they should be securely disposed of.",
    category: "Data Protection",
    linked_control_codes: ["GDPR-09", "PIP-09", "SOC-25", "ISO-04"],
    content: `# Data Retention Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy establishes the data retention and disposal requirements for {{org_name}}. Retaining data only as long as necessary reduces risk, ensures regulatory compliance, and minimises storage costs.

## 2. Scope

This policy applies to all data created, received, or maintained by {{org_name}}, including electronic records, paper documents, emails, databases, backups, and archived materials.

## 3. Retention Periods

| Data Category | Retention Period | Regulatory Basis |
|--------------|-----------------|-----------------|
| Employee records | Duration of employment + 7 years | Employment law |
| Financial records and tax documents | 7 years | Tax regulations |
| Customer contracts | Duration of contract + 6 years | Contract law |
| Customer personal data | Duration of relationship + 2 years | Privacy regulations |
| Marketing consent records | Duration of consent + 1 year | GDPR / privacy law |
| Security logs and audit trails | 1 year minimum | Security best practice |
| Email communications | 3 years | Business records |
| CCTV footage | 30 days | Privacy regulations |
| Backup data | 90 days rolling | Business continuity |
| Project files | Duration of project + 3 years | Business records |

## 4. Data Disposal

### 4.1 Electronic Data

- Data must be securely deleted using overwrite or cryptographic erasure methods
- Simply deleting files or formatting drives is not sufficient
- Decommissioned hardware must have storage media wiped or physically destroyed

### 4.2 Paper Documents

- Confidential and Restricted documents must be cross-cut shredded
- Internal documents should be shredded or placed in secure disposal bins
- Public documents may be recycled normally

### 4.3 Cloud Data

- Data stored in cloud services must be deleted from all instances, including trash and version history
- Confirm deletion with the service provider where necessary

## 5. Exceptions

- Data subject to a legal hold, active litigation, or regulatory investigation must be preserved regardless of the standard retention period
- Exceptions to standard retention periods must be approved by management and documented

## 6. Responsibilities

- **Data Owners** are responsible for ensuring data they manage is retained and disposed of according to this policy
- **IT** is responsible for implementing technical controls to support secure disposal
- **All Employees** must not retain business data beyond the specified retention periods

## 7. Review

This policy will be reviewed annually and updated when regulations or business needs change.

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },

  // ────────────────────────────────────────────────────────────────
  // 8. Vendor Management Policy
  // ────────────────────────────────────────────────────────────────
  {
    id: "tpl-vendor-management",
    title: "Vendor Management Policy",
    description:
      "Governs the security assessment and ongoing management of third-party vendors and service providers.",
    category: "Third-Party Risk",
    linked_control_codes: ["NIST-07", "SOC-08", "ISO-03", "CIS-15"],
    content: `# Vendor Management Policy

## {{org_name}}

**Effective Date:** {{date}}
**Version:** 1.0

---

## 1. Purpose

This policy defines the requirements for assessing, selecting, and managing third-party vendors who have access to {{org_name}}'s data, systems, or facilities. Third-party relationships introduce risk that must be identified and managed.

## 2. Scope

This policy applies to all third-party vendors, suppliers, service providers, and partners who:

- Access, process, or store {{org_name}} data
- Connect to {{org_name}} networks or systems
- Provide software or cloud services used by {{org_name}}
- Have physical access to {{org_name}} premises

## 3. Vendor Assessment

### 3.1 Pre-Engagement Assessment

Before engaging a new vendor, {{org_name}} must:

- Identify what data the vendor will access or process
- Classify the vendor risk level (High, Medium, Low) based on data sensitivity and access scope
- Review the vendor's security practices, certifications, and compliance status
- Request evidence of security controls (e.g., SOC 2 report, ISO 27001 certificate, penetration test results)
- Evaluate the vendor's data breach history and incident response capabilities

### 3.2 Risk Classification

| Risk Level | Criteria | Assessment Required |
|-----------|---------|-------------------|
| High | Access to Confidential/Restricted data, critical systems | Full security questionnaire + evidence review |
| Medium | Access to Internal data, non-critical systems | Security questionnaire |
| Low | No data access, limited scope | Basic due diligence |

## 4. Contractual Requirements

All vendor contracts must include:

- Data protection and confidentiality obligations
- Security requirements appropriate to the data classification
- Right to audit the vendor's security practices
- Incident notification requirements (within 24 hours of discovery)
- Data return and destruction obligations upon contract termination
- Compliance with applicable laws and regulations

## 5. Ongoing Monitoring

- High-risk vendors must be reassessed annually
- Medium-risk vendors must be reassessed every two years
- Monitor vendor security posture through service-level reporting and news alerts
- Review vendor access permissions quarterly and revoke access promptly when no longer needed

## 6. Vendor Offboarding

When a vendor relationship ends:

- Revoke all access to systems and data within 24 hours of contract end
- Confirm that the vendor has returned or destroyed all company data
- Obtain written confirmation of data destruction where applicable
- Update the vendor register to reflect the terminated relationship

## 7. Vendor Register

{{org_name}} must maintain a register of all active vendors that includes:

- Vendor name and primary contact
- Services provided
- Data classification level accessed
- Risk classification
- Contract dates and review schedule
- Last assessment date

---

*Approved by management of {{org_name}} on {{date}}.*`,
  },
];

export function getPolicyTemplate(id: string): PolicyTemplate | undefined {
  return POLICY_TEMPLATES.find((t) => t.id === id);
}
