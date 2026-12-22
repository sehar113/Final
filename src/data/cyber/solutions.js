// Content for /solutions and /solutions/[solution].
// Solutions are outcome-led programmes that combine several services.
// Sections: 1 Banner · 2 The challenge · 3 What's included (links to services) · 4 Outcomes
//           5 How we deliver · 6 Who it's for · 7 FAQ · 8 Related solutions · 9 Quote form

const S = (path) => `/cybersecurity/${path}`;

export const DELIVERY_STEPS = [
  { title: 'Assess', desc: 'We measure your current risk, controls and obligations.' },
  { title: 'Design', desc: 'A target architecture and roadmap built around your business.' },
  { title: 'Implement', desc: 'Controls, tools and processes rolled out in prioritised phases.' },
  { title: 'Operate & Improve', desc: 'Ongoing monitoring, testing and reporting to keep you secure.' },
];

const ENTERPRISE_CYBERSECURITY = {
  slug: 'enterprise-cybersecurity',
  navLabel: 'Enterprise Cybersecurity',
  metaTitle: 'Enterprise Cybersecurity Solutions | Absolute Solutions',
  metaDescription:
    'End-to-end enterprise cybersecurity: strategy, testing, 24/7 monitoring, identity, cloud and compliance in one programme from an ISO 27001 certified team.',
  keywords: ['enterprise cybersecurity solutions', 'enterprise security program', 'cybersecurity for enterprises', 'end-to-end cybersecurity'],
  eyebrow: 'Solutions · Enterprise',
  title: 'Enterprise',
  titleAccent: 'Cybersecurity',
  lead: 'One partner for your whole security programme.',
  intro:
    'Large organisations face many tools, many teams and many regulators. We bring strategy, testing, monitoring and compliance together into a single, measurable cybersecurity programme.',
  challenges: [
    { title: 'Too many disconnected tools', desc: 'Security products that do not talk to each other leave blind spots and alert fatigue.' },
    { title: 'Shortage of security talent', desc: 'Hiring and keeping experienced analysts and engineers is slow and expensive.' },
    { title: 'Rising regulatory pressure', desc: 'Boards and regulators expect proof of control, not just good intentions.' },
    { title: 'Unclear priorities', desc: 'Without a risk-based plan, budget goes to the loudest problem, not the biggest one.' },
  ],
  includes: [
    { title: 'Security Consulting & vCISO', desc: 'Strategy, roadmap and board reporting.', href: S('security-consulting') },
    { title: 'VAPT', desc: 'Regular testing of applications, networks and cloud.', href: S('vapt') },
    { title: 'Managed SOC', desc: 'Round-the-clock detection and response.', href: S('soc-management') },
    { title: 'Identity & Access Management', desc: 'SSO, MFA and privileged access control.', href: S('identity-access-management') },
    { title: 'Compliance Assessment', desc: 'NCA ECC, ISO 27001 and PCI DSS readiness.', href: S('security-compliance-assessment') },
  ],
  outcomes: [
    { title: 'One accountable partner', desc: 'A single team owns delivery, reporting and results.' },
    { title: 'Risk-based investment', desc: 'Budget goes to the controls that reduce the most risk.' },
    { title: 'Board-ready reporting', desc: 'Clear metrics leadership and regulators understand.' },
    { title: 'Continuous improvement', desc: 'Every test and incident makes your defences stronger.' },
  ],
  audience: ['Government entities', 'Banks & financial institutions', 'Healthcare providers', 'Large enterprises', 'Critical infrastructure'],
  faqs: [
    { q: 'What is an enterprise cybersecurity solution?', a: 'It is a coordinated programme of strategy, technology, processes and people that protects a large organisation’s systems and data, rather than a single product.' },
    { q: 'Can you work with our existing security tools?', a: 'Yes. We start from what you already own, integrate it and only recommend new tools where there is a real gap.' },
    { q: 'How do you measure progress?', a: 'We agree a maturity baseline and key metrics at the start, then report progress against them monthly and to the board quarterly.' },
  ],
  related: ['managed-security-operations', 'cyber-risk-resilience', 'security-compliance-governance'],
};

const MANAGED_SECURITY_OPERATIONS = {
  slug: 'managed-security-operations',
  navLabel: 'Managed Security Operations',
  metaTitle: 'Managed Security Operations (MSSP & MDR) | Absolute Solutions',
  metaDescription:
    'Managed security operations: outsourced SOC, SIEM and SOAR, managed detection and response, endpoint monitoring and monthly security reporting.',
  keywords: ['managed security operations', 'managed security services', 'MSSP', 'managed detection and response', 'MDR', 'SOC as a service'],
  eyebrow: 'Solutions · Managed Security',
  title: 'Managed Security',
  titleAccent: 'Operations',
  lead: 'A full security operations team, without building one.',
  intro:
    'We run the day-to-day of your security — monitoring, detection, response and reporting — so your IT team can focus on the business.',
  challenges: [
    { title: 'Alerts nobody has time to read', desc: 'Security tools generate thousands of alerts and real threats get lost.' },
    { title: 'No coverage after office hours', desc: 'Attackers often strike at night, on weekends and on holidays.' },
    { title: 'Costly in-house SOC', desc: 'Staffing a SOC around the clock needs many analysts and expensive platforms.' },
    { title: 'Slow response', desc: 'Without playbooks, incidents spread before anyone reacts.' },
  ],
  includes: [
    { title: 'Security Monitoring', desc: 'Continuous watch over servers, cloud and endpoints.', href: `${S('soc-management')}#security-monitoring` },
    { title: 'SIEM & SOAR Management', desc: 'Platform tuned and automated by our engineers.', href: `${S('soc-management')}#siem-management` },
    { title: 'Threat Hunting', desc: 'Proactive searches for hidden attackers.', href: `${S('soc-management')}#threat-hunting` },
    { title: 'Incident Response', desc: 'Containment and investigation when it matters.', href: `${S('soc-management')}#incident-response` },
    { title: 'Endpoint Security', desc: 'Managed EDR on laptops and servers.', href: S('endpoint-security') },
  ],
  outcomes: [
    { title: 'Always-on protection', desc: 'Threats are seen and handled around the clock.' },
    { title: 'Less noise, more signal', desc: 'Your team only hears about what really matters.' },
    { title: 'Predictable cost', desc: 'A fixed monthly service instead of hiring a full SOC team.' },
    { title: 'Audit-ready records', desc: 'Monitoring and incident evidence ready for regulators.' },
  ],
  audience: ['Mid-size organisations', 'Enterprises without a 24/7 team', 'Financial services', 'Healthcare', 'E-commerce & SaaS'],
  faqs: [
    { q: 'What are managed security operations?', a: 'Managed security operations means outsourcing the daily running of security — monitoring, detection, response and reporting — to a specialist provider with its own SOC.' },
    { q: 'What is the difference between an MSSP and MDR?', a: 'An MSSP typically manages security tools and monitoring, while MDR focuses on actively detecting and responding to threats. Our service combines both.' },
    { q: 'Do we lose control of our environment?', a: 'No. You define the rules of engagement, approve response actions and have full visibility through dashboards and reports.' },
  ],
  related: ['threat-detection-response', 'enterprise-cybersecurity', 'cloud-security'],
};

const CYBER_RISK_RESILIENCE = {
  slug: 'cyber-risk-resilience',
  navLabel: 'Cyber Risk & Resilience',
  metaTitle: 'Cyber Risk & Resilience Solutions | Absolute Solutions',
  metaDescription:
    'Cyber risk and resilience: risk assessment, ransomware readiness, incident response planning, tabletop exercises and recovery testing.',
  keywords: ['cyber resilience', 'cyber risk management', 'ransomware readiness', 'incident response plan', 'tabletop exercise', 'business continuity cyber'],
  eyebrow: 'Solutions · Risk & Resilience',
  title: 'Cyber Risk &',
  titleAccent: 'Resilience',
  lead: 'Assume an attack will come. Be ready to recover.',
  intro:
    'No defence is perfect. We help you understand your cyber risks, prepare your people and systems for an incident, and prove you can recover quickly.',
  challenges: [
    { title: 'Ransomware risk', desc: 'One successful attack can stop operations for days or weeks.' },
    { title: 'No tested response plan', desc: 'Plans that have never been rehearsed rarely work under pressure.' },
    { title: 'Unknown business impact', desc: 'Leadership cannot see which systems matter most if they fail.' },
    { title: 'Untested backups', desc: 'Backups that have never been restored may not work when needed.' },
  ],
  includes: [
    { title: 'Cyber Risk Assessment', desc: 'Your critical assets, threats and risk register.', href: S('security-consulting') },
    { title: 'Incident Response Planning', desc: 'Roles, playbooks and communication plans.', href: `${S('soc-management')}#incident-response` },
    { title: 'Ransomware Readiness', desc: 'Controls and backups that limit the damage.', href: S('endpoint-security') },
    { title: 'Digital Forensics Retainer', desc: 'Investigators on standby when an incident occurs.', href: S('digital-forensics') },
  ],
  outcomes: [
    { title: 'Faster recovery', desc: 'Clear plans and tested backups shorten downtime.' },
    { title: 'Prepared leadership', desc: 'Executives know their role before a crisis, not during it.' },
    { title: 'Quantified risk', desc: 'Cyber risk expressed in business terms for the board.' },
    { title: 'Lower incident impact', desc: 'Attacks are contained before they spread.' },
  ],
  audience: ['Boards & executive teams', 'Operations-critical businesses', 'Banks & insurers', 'Hospitals', 'Manufacturing & logistics'],
  faqs: [
    { q: 'What is cyber resilience?', a: 'Cyber resilience is an organisation’s ability to prepare for, withstand and recover from cyberattacks while keeping critical operations running.' },
    { q: 'What is a tabletop exercise?', a: 'A tabletop exercise is a guided simulation of a cyber incident in which leaders and teams walk through their response, revealing gaps in plans before a real event.' },
    { q: 'How often should incident response plans be tested?', a: 'At least once a year, and after major organisational or technology changes.' },
  ],
  related: ['threat-detection-response', 'enterprise-cybersecurity', 'security-compliance-governance'],
};

const CLOUD_SECURITY = {
  slug: 'cloud-security',
  navLabel: 'Cloud Security Solutions',
  metaTitle: 'Cloud Security Solutions — AWS, Azure & GCP | AbSol',
  metaDescription:
    'Cloud security solutions for AWS, Microsoft Azure and Google Cloud: posture assessment, cloud penetration testing, identity controls and cloud monitoring.',
  keywords: ['cloud security solutions', 'AWS security', 'Azure security', 'Google Cloud security', 'cloud security posture management', 'CSPM'],
  eyebrow: 'Solutions · Cloud',
  title: 'Cloud Security',
  titleAccent: 'Solutions',
  lead: 'Move fast in the cloud without leaving doors open.',
  intro:
    'We secure your AWS, Azure and Google Cloud environments from configuration to monitoring — so your teams can build and scale with confidence.',
  challenges: [
    { title: 'Misconfigurations', desc: 'A single public bucket or open port can expose sensitive data.' },
    { title: 'Over-privileged identities', desc: 'Cloud roles and keys often have far more access than needed.' },
    { title: 'Multi-cloud complexity', desc: 'Different providers, consoles and security models to manage.' },
    { title: 'Limited visibility', desc: 'Teams cannot see attacks happening inside cloud accounts.' },
  ],
  includes: [
    { title: 'Cloud Security Assessment', desc: 'Configuration review against CIS benchmarks.', href: S('cloud-security-assessment') },
    { title: 'Cloud Penetration Testing', desc: 'Attack simulation on your cloud environment.', href: `${S('vapt')}#cloud` },
    { title: 'Cloud Identity Controls', desc: 'Least-privilege roles, MFA and key management.', href: S('identity-access-management') },
    { title: 'Cloud Monitoring', desc: 'Cloud logs connected to our SOC.', href: `${S('soc-management')}#security-monitoring` },
  ],
  outcomes: [
    { title: 'Secure by default', desc: 'Hardened baselines applied to every new resource.' },
    { title: 'Fewer exposures', desc: 'Public data and risky permissions found and fixed.' },
    { title: 'Visibility across clouds', desc: 'One view of risk across AWS, Azure and GCP.' },
    { title: 'Compliance in the cloud', desc: 'Evidence that cloud controls meet regulatory needs.' },
  ],
  audience: ['Cloud-first companies', 'SaaS providers', 'Enterprises migrating to cloud', 'FinTech', 'Government cloud users'],
  faqs: [
    { q: 'Who is responsible for security in the cloud?', a: 'Cloud providers secure the underlying infrastructure, while you are responsible for how you configure and use services, including identities, data and network settings.' },
    { q: 'Do you support multi-cloud environments?', a: 'Yes. We assess and monitor AWS, Microsoft Azure and Google Cloud, individually or together.' },
    { q: 'Can cloud security be automated?', a: 'Many checks can run continuously through posture management and infrastructure-as-code scanning, with experts reviewing the results.' },
  ],
  related: ['network-security', 'identity-access-protection', 'application-api-security'],
};

const NETWORK_SECURITY = {
  slug: 'network-security',
  navLabel: 'Network Security Solutions',
  metaTitle: 'Network Security Solutions | Absolute Solutions',
  metaDescription:
    'Network security solutions: architecture and segmentation, firewall audits, network penetration testing, secure remote access and network monitoring.',
  keywords: ['network security solutions', 'network segmentation', 'firewall management', 'network penetration testing', 'zero trust network'],
  eyebrow: 'Solutions · Network',
  title: 'Network Security',
  titleAccent: 'Solutions',
  lead: 'A network that contains attackers, not one that helps them move.',
  intro:
    'We design, test and monitor your network so a single compromised device cannot become a company-wide breach.',
  challenges: [
    { title: 'Flat networks', desc: 'Once inside, attackers can reach almost everything.' },
    { title: 'Firewall rule sprawl', desc: 'Years of exceptions quietly open up risky access.' },
    { title: 'Remote access risk', desc: 'VPNs and remote tools are prime targets for attackers.' },
    { title: 'Legacy devices', desc: 'Outdated firmware and protocols create easy entry points.' },
  ],
  includes: [
    { title: 'Network Security Assessment', desc: 'Architecture, segmentation and firewall review.', href: S('network-security-assessment') },
    { title: 'Network Penetration Testing', desc: 'Internal and external attack simulation.', href: `${S('vapt')}#network` },
    { title: 'Secure Remote Access', desc: 'VPN, MFA and access policies.', href: S('identity-access-management') },
    { title: 'Network Monitoring', desc: 'Network events analysed by our SOC.', href: `${S('soc-management')}#security-monitoring` },
  ],
  outcomes: [
    { title: 'Contained breaches', desc: 'Segmentation limits how far an attacker can go.' },
    { title: 'Clean firewall policy', desc: 'Only the access the business actually needs.' },
    { title: 'Safer remote work', desc: 'Strong authentication on every remote connection.' },
    { title: 'Early detection', desc: 'Suspicious traffic spotted before damage is done.' },
  ],
  audience: ['Multi-site organisations', 'Manufacturing & OT environments', 'Banks & branches', 'Hospitals', 'Data centres'],
  faqs: [
    { q: 'What is network segmentation?', a: 'Network segmentation divides a network into separate zones so that systems are only reachable by those that need them, limiting how far an attacker can move.' },
    { q: 'What is zero trust networking?', a: 'Zero trust means no device or user is trusted by default, even inside the network; every connection is verified based on identity, device and context.' },
    { q: 'Do you change our network devices?', a: 'Assessments are read-only. Changes are made only with your approval, in agreed maintenance windows, or by your own team with our guidance.' },
  ],
  related: ['cloud-security', 'threat-detection-response', 'identity-access-protection'],
};

const APPLICATION_API_SECURITY = {
  slug: 'application-api-security',
  navLabel: 'Application & API Security',
  metaTitle: 'Application & API Security Solutions | Absolute Solutions',
  metaDescription:
    'Application and API security: web, mobile and API penetration testing, secure code review, DevSecOps and API protection for modern software teams.',
  keywords: ['application security solutions', 'API security', 'API protection', 'web application security', 'DevSecOps', 'mobile app security'],
  eyebrow: 'Solutions · Applications',
  title: 'Application &',
  titleAccent: 'API Security',
  lead: 'Your apps and APIs are where your data lives.',
  intro:
    'From design to production, we secure the websites, mobile apps and APIs your customers and partners rely on — without slowing your releases.',
  challenges: [
    { title: 'APIs everywhere', desc: 'Every new integration adds endpoints attackers can abuse.' },
    { title: 'Fast release cycles', desc: 'Security testing struggles to keep up with weekly deployments.' },
    { title: 'Business logic flaws', desc: 'Scanners miss the flaws only a human tester can find.' },
    { title: 'Third-party code', desc: 'Open-source libraries bring inherited vulnerabilities.' },
  ],
  includes: [
    { title: 'Web Application VAPT', desc: 'Manual testing against OWASP Top 10 and beyond.', href: `${S('vapt')}#web-application` },
    { title: 'API Security Testing', desc: 'OWASP API Top 10 and authorisation testing.', href: `${S('vapt')}#api` },
    { title: 'Mobile App VAPT', desc: 'Android and iOS security testing.', href: `${S('vapt')}#mobile` },
    { title: 'Secure Code Review & DevSecOps', desc: 'Security built into the development pipeline.', href: S('application-security') },
  ],
  outcomes: [
    { title: 'Safer releases', desc: 'Vulnerabilities caught before they reach production.' },
    { title: 'Protected customer data', desc: 'Strong authorisation on every API and screen.' },
    { title: 'Faster fixes', desc: 'Developers get clear, code-level guidance.' },
    { title: 'Client confidence', desc: 'Certificates and reports you can share with customers.' },
  ],
  audience: ['SaaS & software companies', 'Banks & FinTech', 'E-commerce', 'Government portals', 'Mobile-first businesses'],
  faqs: [
    { q: 'Why is API security important?', a: 'APIs expose data and business functions directly, so weaknesses such as broken authorisation can let attackers read or change data belonging to other users.' },
    { q: 'How often should applications be tested?', a: 'Test before major releases and at least once a year, with automated checks in your CI/CD pipeline for every change.' },
    { q: 'Can testing happen on staging?', a: 'Yes. Testing on a staging environment that mirrors production is often preferred to avoid any impact on live users.' },
  ],
  related: ['identity-access-protection', 'cloud-security', 'enterprise-cybersecurity'],
};

const IDENTITY_ACCESS_PROTECTION = {
  slug: 'identity-access-protection',
  navLabel: 'Identity & Access Protection',
  metaTitle: 'Identity & Access Protection Solutions | Absolute Solutions',
  metaDescription:
    'Identity and access protection: MFA, single sign-on, privileged access management, Active Directory hardening and identity threat detection.',
  keywords: ['identity protection', 'identity threat detection', 'privileged access management', 'Active Directory security', 'MFA', 'zero trust identity'],
  eyebrow: 'Solutions · Identity',
  title: 'Identity & Access',
  titleAccent: 'Protection',
  lead: 'Identity is the new perimeter.',
  intro:
    'Most attacks today begin with a stolen login. We protect your users, admins and service accounts — and detect when an identity is being misused.',
  challenges: [
    { title: 'Phishing & stolen passwords', desc: 'Credentials are the easiest way into most organisations.' },
    { title: 'Too many admins', desc: 'Privileged accounts with permanent, unmonitored access.' },
    { title: 'Active Directory weaknesses', desc: 'Hidden attack paths that lead straight to domain admin.' },
    { title: 'Leavers keep access', desc: 'Old accounts remain active long after people leave.' },
  ],
  includes: [
    { title: 'SSO & MFA', desc: 'Strong, simple sign-in for every app.', href: `${S('identity-access-management')}#sso-mfa` },
    { title: 'Privileged Access Management', desc: 'Vaulted, time-limited admin access.', href: `${S('identity-access-management')}#pam` },
    { title: 'Active Directory Security', desc: 'Attack path analysis and hardening.', href: `${S('identity-access-management')}#ad-security` },
    { title: 'Identity Threat Monitoring', desc: 'Risky sign-ins detected by our SOC.', href: `${S('soc-management')}#threat-detection-analysis` },
  ],
  outcomes: [
    { title: 'Phishing-resistant logins', desc: 'Stolen passwords alone are no longer enough.' },
    { title: 'Least privilege', desc: 'Admins get access only when they need it.' },
    { title: 'Clean directories', desc: 'No orphaned or forgotten accounts.' },
    { title: 'Faster audits', desc: 'Access reviews and evidence ready on demand.' },
  ],
  audience: ['Hybrid workforces', 'Microsoft 365 & Entra ID users', 'Banks & insurers', 'Government', 'Large enterprises'],
  faqs: [
    { q: 'What is identity threat detection?', a: 'It is the monitoring of sign-ins, privilege changes and directory activity to spot attackers using stolen or misused identities.' },
    { q: 'Is MFA enough to stop account takeover?', a: 'MFA blocks most attacks, but phishing-resistant methods, conditional access and monitoring are needed to stop more advanced techniques.' },
    { q: 'Do you support Microsoft Entra ID and on-prem Active Directory?', a: 'Yes. We secure both cloud and on-premises directories and the connections between them.' },
  ],
  related: ['cloud-security', 'application-api-security', 'security-compliance-governance'],
};

const SECURITY_COMPLIANCE_GOVERNANCE = {
  slug: 'security-compliance-governance',
  navLabel: 'Security Compliance & Governance',
  metaTitle: 'Security Compliance & Governance (GRC) | Absolute Solutions',
  metaDescription:
    'Security governance, risk and compliance: NCA ECC, SAMA CSF, PDPL, ISO 27001 and PCI DSS programmes, policies, audits and ongoing compliance management.',
  keywords: ['security compliance', 'GRC', 'governance risk and compliance', 'NCA ECC', 'SAMA CSF', 'ISO 27001 implementation', 'PDPL compliance'],
  eyebrow: 'Solutions · GRC',
  title: 'Security Compliance &',
  titleAccent: 'Governance',
  lead: 'Turn regulation into a routine, not a fire drill.',
  intro:
    'We build and run your security governance — policies, risk management, controls and audits — so compliance becomes part of how you operate, all year round.',
  challenges: [
    { title: 'Overlapping regulations', desc: 'NCA, SAMA, PDPL, ISO and PCI each ask for similar things differently.' },
    { title: 'Audit scramble', desc: 'Evidence is collected in a rush every time an audit comes.' },
    { title: 'Policies on paper only', desc: 'Documents exist but are not followed in practice.' },
    { title: 'No single view of risk', desc: 'Risks are tracked in scattered spreadsheets.' },
  ],
  includes: [
    { title: 'Compliance Assessment', desc: 'Gap analysis against your frameworks.', href: S('security-compliance-assessment') },
    { title: 'Policies & vCISO', desc: 'Governance, policy set and security leadership.', href: S('security-consulting') },
    { title: 'Testing for Compliance', desc: 'VAPT evidence required by regulators.', href: S('vapt') },
    { title: 'Monitoring Evidence', desc: 'Log retention and incident records from our SOC.', href: `${S('soc-management')}#security-reporting` },
  ],
  outcomes: [
    { title: 'Audit-ready all year', desc: 'Evidence collected continuously, not at the last minute.' },
    { title: 'One control, many frameworks', desc: 'Mapped controls reduce duplicated effort.' },
    { title: 'Clear accountability', desc: 'Owners, deadlines and reporting for every control.' },
    { title: 'Regulator confidence', desc: 'Demonstrable, documented security practice.' },
  ],
  audience: ['Saudi government & semi-government', 'SAMA-regulated entities', 'Payment & card businesses', 'Healthcare', 'Companies pursuing ISO 27001'],
  faqs: [
    { q: 'What is security governance, risk and compliance (GRC)?', a: 'GRC is the framework of policies, risk management and controls that ensures security supports business goals and meets legal and regulatory requirements.' },
    { q: 'Can you help us achieve ISO 27001 certification?', a: 'Yes. We run gap assessments, build the ISMS documentation, perform internal audits and prepare you for the certification audit. We are ISO 27001 certified ourselves.' },
    { q: 'Which Saudi regulations do you cover?', a: 'We work with NCA ECC and related NCA controls, SAMA Cyber Security Framework and the Personal Data Protection Law (PDPL).' },
  ],
  related: ['enterprise-cybersecurity', 'cyber-risk-resilience', 'identity-access-protection'],
};

const THREAT_DETECTION_RESPONSE = {
  slug: 'threat-detection-response',
  navLabel: 'Threat Detection & Response',
  metaTitle: 'Threat Detection & Response (MDR / XDR) | Absolute Solutions',
  metaDescription:
    'Threat detection and response: SIEM and XDR detection, threat intelligence, threat hunting, SOAR automation, incident response and forensics.',
  keywords: ['threat detection and response', 'TDR', 'MDR', 'XDR', 'threat hunting', 'incident response services'],
  eyebrow: 'Solutions · Detection & Response',
  title: 'Threat Detection &',
  titleAccent: 'Response',
  lead: 'Find attackers fast. Stop them faster.',
  intro:
    'We combine detection technology, threat intelligence and experienced analysts to find attacks early and contain them before they cause real damage.',
  challenges: [
    { title: 'Attackers stay hidden', desc: 'Intrusions often go unnoticed for weeks or months.' },
    { title: 'Too slow to respond', desc: 'Manual processes let incidents spread across systems.' },
    { title: 'No threat context', desc: 'Alerts without intelligence are hard to prioritise.' },
    { title: 'Unclear root cause', desc: 'Without investigation, the same attack happens again.' },
  ],
  includes: [
    { title: 'Threat Detection & Analysis', desc: 'SIEM and XDR detections tuned to your risks.', href: `${S('soc-management')}#threat-detection-analysis` },
    { title: 'Threat Intelligence', desc: 'Regional and sector threat insight.', href: `${S('soc-management')}#threat-intelligence` },
    { title: 'Threat Hunting', desc: 'Proactive search for hidden attackers.', href: `${S('soc-management')}#threat-hunting` },
    { title: 'SOAR Automation', desc: 'Automated containment playbooks.', href: `${S('soc-management')}#soar` },
    { title: 'Incident Response & Forensics', desc: 'Investigation and recovery.', href: S('digital-forensics') },
  ],
  outcomes: [
    { title: 'Earlier detection', desc: 'Attacks found in their first stages.' },
    { title: 'Rapid containment', desc: 'Automated and analyst-led response in minutes.' },
    { title: 'Root cause known', desc: 'Every incident investigated and closed properly.' },
    { title: 'Stronger every month', desc: 'New detections built from each investigation.' },
  ],
  audience: ['Organisations with an existing SIEM', 'Banks & FinTech', 'Government', 'Healthcare', 'Energy & utilities'],
  faqs: [
    { q: 'What is threat detection and response?', a: 'It is the combination of tools, intelligence and people used to identify malicious activity in your environment and act quickly to contain and remove it.' },
    { q: 'What is XDR?', a: 'Extended Detection and Response correlates data from endpoints, network, cloud and identity in one place, giving analysts a fuller view of an attack.' },
    { q: 'Can you respond to an incident that is happening now?', a: 'Yes. Contact us immediately — our incident response and forensics team can help contain the attack and preserve evidence.' },
  ],
  related: ['managed-security-operations', 'cyber-risk-resilience', 'network-security'],
};

export const CYBER_SOLUTIONS = [
  ENTERPRISE_CYBERSECURITY,
  MANAGED_SECURITY_OPERATIONS,
  CYBER_RISK_RESILIENCE,
  CLOUD_SECURITY,
  NETWORK_SECURITY,
  APPLICATION_API_SECURITY,
  IDENTITY_ACCESS_PROTECTION,
  SECURITY_COMPLIANCE_GOVERNANCE,
  THREAT_DETECTION_RESPONSE,
];

export const CYBER_SOLUTION_BY_SLUG = Object.fromEntries(CYBER_SOLUTIONS.map((s) => [s.slug, s]));

export const SOLUTIONS_HUB = {
  metaTitle: 'Cybersecurity Solutions for Enterprises | Absolute Solutions',
  metaDescription:
    'Nine cybersecurity solutions — from managed security operations and cloud security to identity, compliance and threat detection — built around your business.',
  keywords: ['cybersecurity solutions', 'enterprise security solutions', 'managed security', 'cloud security solutions', 'security compliance solutions'],
  lead: 'Security programmes built around your business.',
  intro:
    'Services solve one problem. Solutions combine the right services, tools and people to deliver a complete outcome — from protecting your cloud to passing your next audit.',
  groups: [
    { title: 'Protect the organisation', slugs: ['enterprise-cybersecurity', 'managed-security-operations', 'cyber-risk-resilience'] },
    { title: 'Secure the environment', slugs: ['cloud-security', 'network-security', 'application-api-security'] },
    { title: 'Control & respond', slugs: ['identity-access-protection', 'security-compliance-governance', 'threat-detection-response'] },
  ],
  faqs: [
    { q: 'What is the difference between a service and a solution?', a: 'A service, such as a penetration test, addresses one specific need. A solution combines several services, tools and processes into a programme that delivers a complete business outcome.' },
    { q: 'Can solutions be customised?', a: 'Yes. Every solution is scoped to your environment, regulations and budget, and can start small and grow over time.' },
    { q: 'Which solution should we start with?', a: 'Most organisations start with an assessment. From there we recommend the solution that reduces your biggest risk first — often managed security operations or compliance and governance.' },
  ],
};
