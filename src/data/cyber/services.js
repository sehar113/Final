// Content for /cybersecurity/[service] pages (SOC Management + 8 additional services)
// and for the /cybersecurity hub. One object per page; CyberServicePage renders them all.
//
// Page sections (same rhythm as the VAPT page):
// 1 Banner · 2 What's covered · 3 Delivery models (optional) · 4 Process · 5 Deliverables · 6 FAQ · 7 Quote form

/* ------------------------------------------------------------------ */
/* SOC MANAGEMENT                                                      */
/* ------------------------------------------------------------------ */

const SOC_MANAGEMENT = {
  slug: 'soc-management',
  group: 'soc',
  navLabel: 'SOC Management',
  metaTitle: 'Managed SOC Services — SIEM, SOAR & Threat Hunting | AbSol',
  metaDescription:
    'Managed Security Operations Center: round-the-clock monitoring, SIEM management, SOAR, threat intelligence, threat hunting and incident response.',
  keywords: ['managed SOC services', 'SOC as a service', 'SIEM management', 'SOAR', 'threat hunting', 'incident response', 'managed detection and response'],
  eyebrow: 'Cybersecurity · SOC Management',
  title: 'SOC Management',
  titleAccent: 'Services',
  lead: 'Eyes on your environment, every hour of every day.',
  intro:
    'Our Security Operations Center watches your servers, cloud, endpoints and network, separates real attacks from noise, and responds before an incident becomes a breach — powered by our own Raptor Eye SIEM & SOAR platform.',
  stats: [
    { value: '24/7', label: 'Monitoring coverage' },
    { value: '8', label: 'SOC capabilities' },
    { value: 'L1–L3', label: 'Analyst tiers' },
  ],
  panelTitle: 'soc-console · live',
  coversHeading: 'Everything a modern SOC should do',
  coversSub: 'Take the full service or only the capabilities you are missing today.',
  covers: [
    { id: 'security-monitoring', title: 'Security Monitoring', desc: 'Continuous monitoring of logs and events across servers, cloud, endpoints, network devices and business applications.', points: ['Round-the-clock alert triage', 'Cloud, on-prem & hybrid sources', 'Asset-aware prioritisation'] },
    { id: 'siem-management', title: 'SIEM Management', desc: 'We deploy, tune and run your SIEM so it catches real threats instead of flooding your team with alerts.', points: ['Log source onboarding', 'Use-case & rule tuning', 'Retention for audits'] },
    { id: 'soar', title: 'SOAR', desc: 'Automated playbooks that enrich alerts and contain common threats in minutes, without waiting for a human.', points: ['Phishing & malware playbooks', 'Auto-blocking & isolation', 'Ticketing integration'] },
    { id: 'threat-detection-analysis', title: 'Threat Detection & Analysis', desc: 'Analysts investigate every high-risk alert, map it to MITRE ATT&CK and confirm whether it is a real attack.', points: ['MITRE ATT&CK mapping', 'False-positive reduction', 'Root-cause analysis'] },
    { id: 'threat-intelligence', title: 'Threat Intelligence', desc: 'Feeds and research on attackers targeting your region and sector, turned into detections and early warnings.', points: ['IOC & feed integration', 'Sector & regional advisories', 'Dark-web exposure checks'] },
    { id: 'threat-hunting', title: 'Threat Hunting', desc: 'Proactive, hypothesis-led searches for attackers who slipped past automated defences.', points: ['Hypothesis-driven hunts', 'Lateral-movement detection', 'New detection rules from findings'] },
    { id: 'incident-response', title: 'Incident Investigation & Response', desc: 'When something happens, we contain it, investigate how it happened and guide recovery.', points: ['Containment & eradication', 'Forensic investigation', 'Post-incident review'] },
    { id: 'security-reporting', title: 'Security Reporting', desc: 'Clear monthly and executive reports on threats, incidents, trends and the health of your defences.', points: ['Executive dashboards', 'Compliance-ready evidence', 'Monthly service reviews'] },
  ],
  modelsHeading: 'Choose how we work with your team',
  models: [
    { name: 'Fully Managed SOC', tagline: 'We run your security operations end to end.', desc: 'Our analysts, our platform, our playbooks. Ideal when you do not have an in-house security team.', bestFor: 'Mid-size organisations without a SOC', recommended: true },
    { name: 'Co-Managed SOC', tagline: 'We work alongside your security team.', desc: 'Your team keeps control; we add after-hours coverage, threat hunting and senior analysts.', bestFor: 'Enterprises with a small internal team' },
    { name: 'SIEM Management', tagline: 'We look after the platform, you handle alerts.', desc: 'We deploy, tune and maintain your SIEM and SOAR so your analysts can focus on investigations.', bestFor: 'Teams with analysts but no platform engineers' },
  ],
  steps: [
    { title: 'Assessment & Onboarding', desc: 'We review your environment, agree critical assets and connect your log sources.' },
    { title: 'Use-Case Design', desc: 'Detection rules and playbooks are built around your risks, regulations and business hours.' },
    { title: 'Baseline & Tuning', desc: 'We learn what normal looks like and tune out noise so only meaningful alerts remain.' },
    { title: 'Monitor & Detect', desc: 'Analysts watch, triage and investigate alerts around the clock.' },
    { title: 'Respond & Contain', desc: 'Confirmed threats are contained through SOAR playbooks and direct analyst action.' },
    { title: 'Report & Improve', desc: 'Monthly reviews turn every incident into better detections and stronger defences.' },
  ],
  deliverables: [
    { title: 'Real-Time Incident Alerts', audience: 'For your IT & security team', desc: 'Confirmed incidents with context, severity and recommended actions — not raw alerts.' },
    { title: 'Monthly SOC Report', audience: 'For management', desc: 'Threat trends, incidents handled, response times and the overall health of your defences.' },
    { title: 'Compliance Evidence', audience: 'For auditors & regulators', desc: 'Log retention, monitoring and incident records that support NCA ECC, ISO 27001 and PCI DSS audits.', featured: true },
  ],
  faqs: [
    { q: 'What is a managed SOC?', a: 'A managed Security Operations Center is an outsourced team and platform that monitors your IT environment for threats, investigates alerts and responds to incidents on your behalf, around the clock.' },
    { q: 'Do we need to buy a SIEM to use your SOC?', a: 'No. We can run the service on our Raptor Eye SIEM & SOAR platform, or manage the SIEM you already own, such as Microsoft Sentinel, Splunk or QRadar.' },
    { q: 'How long does SOC onboarding take?', a: 'Most organisations are onboarded in a few weeks, depending on the number of log sources and locations. Critical systems are connected first so monitoring starts early.' },
    { q: 'Does a managed SOC help with compliance?', a: 'Yes. Continuous monitoring, log retention and documented incident response are required by frameworks such as NCA ECC, SAMA CSF, ISO 27001 and PCI DSS, and our reports provide the evidence auditors ask for.' },
  ],
  related: ['vapt', 'digital-forensics', 'endpoint-security'],
};

/* ------------------------------------------------------------------ */
/* ADDITIONAL CYBERSECURITY SERVICES                                    */
/* ------------------------------------------------------------------ */

const SECURITY_CONSULTING = {
  slug: 'security-consulting',
  group: 'additional',
  navLabel: 'Security Consulting',
  metaTitle: 'Cybersecurity Consulting Services & vCISO | AbSol',
  metaDescription:
    'Cybersecurity consulting: security strategy, risk assessment, policies, architecture review and virtual CISO support for growing organisations.',
  keywords: ['cybersecurity consulting', 'security consulting services', 'virtual CISO', 'vCISO', 'cyber risk assessment', 'security strategy'],
  eyebrow: 'Cybersecurity · Consulting',
  title: 'Security',
  titleAccent: 'Consulting',
  lead: 'Senior security advice, without a full-time hire.',
  intro: 'We help leadership decide where to invest in security, build the right policies and architecture, and turn regulatory requirements into a practical roadmap.',
  stats: [
    { value: 'vCISO', label: 'On-demand leadership' },
    { value: '4', label: 'Consulting tracks' },
    { value: '2003', label: 'Advising enterprises since' },
  ],
  coversHeading: 'Where we help',
  coversSub: 'Engage us for a single project or as an ongoing security advisor.',
  covers: [
    { id: 'strategy', title: 'Security Strategy & Roadmap', desc: 'A prioritised, budgeted plan that ties security work to business risk.', points: ['Maturity assessment', '12–24 month roadmap', 'Budget & resourcing plan'] },
    { id: 'risk', title: 'Cyber Risk Assessment', desc: 'Identify your most valuable assets, the threats they face and the controls that matter most.', points: ['Asset & threat mapping', 'Risk register', 'Treatment plan'] },
    { id: 'policies', title: 'Policies & Procedures', desc: 'Practical security policies your staff can actually follow and auditors will accept.', points: ['Information security policy set', 'Incident response plan', 'Acceptable-use & access policies'] },
    { id: 'vciso', title: 'Virtual CISO (vCISO)', desc: 'An experienced security leader who joins your management meetings, guides your team and reports to the board.', points: ['Board-level reporting', 'Vendor & tool selection', 'Team mentoring'] },
  ],
  steps: [
    { title: 'Discovery', desc: 'Interviews and document review to understand your business, systems and obligations.' },
    { title: 'Assessment', desc: 'We measure current controls against a framework such as NIST CSF, ISO 27001 or NCA ECC.' },
    { title: 'Recommendations', desc: 'Gaps are prioritised by risk, cost and effort.' },
    { title: 'Roadmap', desc: 'A clear plan with owners, timelines and budget.' },
    { title: 'Guided Execution', desc: 'We stay involved to help your team deliver the roadmap.' },
  ],
  deliverables: [
    { title: 'Maturity Assessment', audience: 'For leadership', desc: 'Where you stand today, scored against a recognised framework.' },
    { title: 'Security Roadmap', audience: 'For management & IT', desc: 'Prioritised initiatives with timelines, owners and budget.', featured: true },
    { title: 'Policy Pack', audience: 'For staff & auditors', desc: 'Approved security policies and procedures tailored to your organisation.' },
  ],
  faqs: [
    { q: 'What does a cybersecurity consultant do?', a: 'A cybersecurity consultant assesses your current security, identifies the biggest risks and designs a practical plan of policies, controls and technology to reduce them.' },
    { q: 'What is a virtual CISO?', a: 'A virtual CISO is a part-time, outsourced Chief Information Security Officer who provides security leadership and board reporting without the cost of a full-time executive.' },
    { q: 'Which frameworks do you work with?', a: 'We commonly work with ISO 27001, NIST CSF, CIS Controls, PCI DSS and, in Saudi Arabia, NCA ECC, SAMA CSF and PDPL.' },
  ],
  related: ['security-compliance-assessment', 'vapt', 'soc-management'],
};

const CLOUD_SECURITY_ASSESSMENT = {
  slug: 'cloud-security-assessment',
  group: 'additional',
  navLabel: 'Cloud Security Assessment',
  metaTitle: 'Cloud Security Assessment — AWS, Azure & Google Cloud | AbSol',
  metaDescription:
    'Cloud security assessment for AWS, Microsoft Azure and Google Cloud: IAM, storage, network, logging and CIS benchmark misconfiguration review.',
  keywords: ['cloud security assessment', 'AWS security assessment', 'Azure security assessment', 'GCP security review', 'cloud security posture', 'CIS benchmark'],
  eyebrow: 'Cybersecurity · Cloud',
  title: 'Cloud Security',
  titleAccent: 'Assessment',
  lead: 'Most cloud breaches start with a misconfiguration.',
  intro: 'We review your AWS, Azure and Google Cloud accounts for risky permissions, exposed data and weak configurations — and show your team how to fix them.',
  stats: [
    { value: '3', label: 'Major clouds covered' },
    { value: 'CIS', label: 'Benchmark aligned' },
    { value: 'IaC', label: 'Templates reviewed too' },
  ],
  coversHeading: 'What we review',
  coversSub: 'A configuration-level review of your cloud, complementary to cloud penetration testing.',
  covers: [
    { id: 'iam', title: 'Identity & Access (IAM)', desc: 'Over-privileged users, roles and keys that attackers use to escalate access.', points: ['Least-privilege review', 'MFA & root account checks', 'Unused keys & roles'] },
    { id: 'data', title: 'Data & Storage', desc: 'Publicly exposed buckets, unencrypted databases and weak backup settings.', points: ['Public exposure checks', 'Encryption at rest & in transit', 'Backup & retention'] },
    { id: 'network', title: 'Network & Workloads', desc: 'Security groups, VPC design, exposed services and container settings.', points: ['Open ports & services', 'Segmentation review', 'Kubernetes & container settings'] },
    { id: 'logging', title: 'Logging & Monitoring', desc: 'Whether you would actually see an attack in progress.', points: ['CloudTrail / Activity logs', 'Alerting coverage', 'Log retention'] },
  ],
  steps: [
    { title: 'Scoping & Read-Only Access', desc: 'We agree accounts and subscriptions and receive read-only access.' },
    { title: 'Automated Posture Scan', desc: 'Configuration is checked against CIS benchmarks and provider best practices.' },
    { title: 'Manual Expert Review', desc: 'Consultants validate findings and look for risky combinations tools miss.' },
    { title: 'Risk Rating', desc: 'Each finding is rated by exposure and business impact.' },
    { title: 'Report & Fix Workshop', desc: 'We walk your team through the fixes and priorities.' },
  ],
  deliverables: [
    { title: 'Cloud Risk Summary', audience: 'For management', desc: 'Overall cloud risk posture and the most urgent issues.' },
    { title: 'Misconfiguration Report', audience: 'For cloud engineers', desc: 'Every finding with affected resources and step-by-step remediation.', featured: true },
    { title: 'Hardening Checklist', audience: 'For DevOps teams', desc: 'A reusable baseline to keep new resources secure.' },
  ],
  faqs: [
    { q: 'What is a cloud security assessment?', a: 'It is a review of your cloud configuration — identities, storage, networks and logging — against security best practices to find misconfigurations that could lead to a breach.' },
    { q: 'How is this different from cloud penetration testing?', a: 'An assessment reviews configuration from the inside with read-only access, while a penetration test actively tries to exploit weaknesses. Many clients combine both.' },
    { q: 'Do you need admin access to our cloud?', a: 'No. Read-only access is enough for the assessment, and we never change anything in your environment.' },
  ],
  related: ['vapt', 'identity-access-management', 'network-security-assessment'],
};

const NETWORK_SECURITY_ASSESSMENT = {
  slug: 'network-security-assessment',
  group: 'additional',
  navLabel: 'Network Security Assessment',
  metaTitle: 'Network Security Assessment & Firewall Review | AbSol',
  metaDescription:
    'Network security assessment: architecture and segmentation review, firewall rule audit, configuration hardening and wireless security checks.',
  keywords: ['network security assessment', 'firewall audit', 'firewall rule review', 'network architecture review', 'network segmentation'],
  eyebrow: 'Cybersecurity · Network',
  title: 'Network Security',
  titleAccent: 'Assessment',
  lead: 'Know exactly how your network is exposed.',
  intro: 'We review your network design, firewalls, switches, VPNs and Wi-Fi to find weak points, unnecessary access and risky configurations.',
  stats: [
    { value: '4', label: 'Review areas' },
    { value: 'CIS', label: 'Hardening baseline' },
    { value: '0', label: 'Downtime required' },
  ],
  coversHeading: 'What we assess',
  coversSub: 'A design and configuration review — pair it with network penetration testing for full assurance.',
  covers: [
    { id: 'architecture', title: 'Architecture & Segmentation', desc: 'Whether critical systems are properly separated from users, guests and the internet.', points: ['Zone & VLAN design', 'DMZ review', 'East-west traffic paths'] },
    { id: 'firewall', title: 'Firewall Rule Audit', desc: 'Over-permissive, unused and conflicting rules that quietly widen your attack surface.', points: ['Any-any & shadow rules', 'Unused rule clean-up', 'Change process review'] },
    { id: 'devices', title: 'Device Hardening', desc: 'Routers, switches, VPN gateways and load balancers checked against hardening baselines.', points: ['Firmware & patch levels', 'Admin access & protocols', 'Configuration backups'] },
    { id: 'wireless', title: 'Wireless & Remote Access', desc: 'Wi-Fi, guest networks and VPN configuration.', points: ['Encryption & authentication', 'Guest isolation', 'VPN & MFA settings'] },
  ],
  steps: [
    { title: 'Scoping', desc: 'Sites, devices and network zones to include are agreed.' },
    { title: 'Documentation Review', desc: 'Network diagrams, asset lists and policies are reviewed.' },
    { title: 'Configuration Analysis', desc: 'Firewall and device configurations are analysed with tools and by hand.' },
    { title: 'Validation', desc: 'Key findings are validated with safe, non-disruptive checks.' },
    { title: 'Report & Debrief', desc: 'Findings and fixes are presented to your network team.' },
  ],
  deliverables: [
    { title: 'Network Risk Summary', audience: 'For management', desc: 'The overall exposure of your network in plain language.' },
    { title: 'Firewall & Config Findings', audience: 'For network engineers', desc: 'Rule-by-rule and device-by-device recommendations.', featured: true },
    { title: 'Target Architecture', audience: 'For IT leadership', desc: 'A recommended segmentation design to grow into.' },
  ],
  faqs: [
    { q: 'What is included in a network security assessment?', a: 'Typically an architecture and segmentation review, a firewall rule audit, device hardening checks and a review of Wi-Fi and remote access.' },
    { q: 'Will the assessment disrupt our network?', a: 'No. The assessment is based on configuration review and safe, non-disruptive checks that are scheduled with your team.' },
    { q: 'How often should firewall rules be reviewed?', a: 'At least once a year, and after major network changes. Many standards, including PCI DSS, require a review every six months.' },
  ],
  related: ['vapt', 'cloud-security-assessment', 'endpoint-security'],
};

const APPLICATION_SECURITY = {
  slug: 'application-security',
  group: 'additional',
  navLabel: 'Application Security',
  metaTitle: 'Application Security — Code Review & DevSecOps | AbSol',
  metaDescription:
    'Application security services: secure code review, SAST/DAST, threat modelling, DevSecOps pipeline integration and secure coding training.',
  keywords: ['application security services', 'secure code review', 'DevSecOps', 'SAST DAST', 'threat modelling', 'secure SDLC'],
  eyebrow: 'Cybersecurity · AppSec',
  title: 'Application',
  titleAccent: 'Security',
  lead: 'Build security into your software, not on top of it.',
  intro: 'We help development teams find and fix vulnerabilities early — through code review, automated testing in the pipeline, threat modelling and developer training.',
  stats: [
    { value: 'Shift', label: 'Left security' },
    { value: 'OWASP', label: 'Aligned testing' },
    { value: 'CI/CD', label: 'Pipeline integration' },
  ],
  coversHeading: 'How we secure your applications',
  coversSub: 'Works with web, mobile and API projects across all major languages and frameworks.',
  covers: [
    { id: 'code-review', title: 'Secure Code Review', desc: 'Manual and tool-assisted review of source code for security flaws.', points: ['Injection & auth flaws', 'Secrets in code', 'Insecure dependencies'] },
    { id: 'devsecops', title: 'DevSecOps Integration', desc: 'Security testing built into your CI/CD so every release is checked automatically.', points: ['SAST, DAST & SCA tools', 'Build-breaking rules', 'Container image scanning'] },
    { id: 'threat-modelling', title: 'Threat Modelling', desc: 'Find design-level weaknesses before a single line of code is written.', points: ['Data-flow diagrams', 'STRIDE analysis', 'Security requirements'] },
    { id: 'training', title: 'Secure Coding Training', desc: 'Hands-on training that helps developers avoid the most common vulnerabilities.', points: ['OWASP Top 10 workshops', 'Language-specific labs', 'Security champions programme'] },
  ],
  steps: [
    { title: 'Understand the App', desc: 'Architecture, data flows and tech stack are mapped with your developers.' },
    { title: 'Threat Model', desc: 'Likely attacks and design weaknesses are identified.' },
    { title: 'Test & Review', desc: 'Code review and automated testing uncover implementation flaws.' },
    { title: 'Fix with Developers', desc: 'We pair with your team to fix issues and avoid repeats.' },
    { title: 'Automate', desc: 'Security checks are added to the pipeline for every future release.' },
  ],
  deliverables: [
    { title: 'Code Review Report', audience: 'For developers', desc: 'Findings with file, line, severity and fix guidance.', featured: true },
    { title: 'Threat Model', audience: 'For architects', desc: 'Documented threats and the controls that address them.' },
    { title: 'Pipeline Playbook', audience: 'For DevOps', desc: 'Configured security tools and the rules for passing a build.' },
  ],
  faqs: [
    { q: 'What is application security?', a: 'Application security is the practice of finding, fixing and preventing vulnerabilities in software throughout its lifecycle — from design and coding to testing and deployment.' },
    { q: 'What is the difference between code review and penetration testing?', a: 'Code review examines the source code from the inside, while penetration testing attacks the running application from the outside. Together they give the most complete picture.' },
    { q: 'Which languages do you review?', a: 'We review all mainstream languages and frameworks, including Java, .NET/C#, JavaScript/TypeScript, Python, PHP, Go, Kotlin and Swift.' },
  ],
  related: ['vapt', 'security-consulting', 'identity-access-management'],
};

const ENDPOINT_SECURITY = {
  slug: 'endpoint-security',
  group: 'additional',
  navLabel: 'Endpoint Security',
  metaTitle: 'Endpoint Security Services — EDR, Hardening & Patching | AbSol',
  metaDescription:
    'Endpoint security services: EDR/XDR deployment and management, device hardening, patch management and ransomware protection for laptops and servers.',
  keywords: ['endpoint security services', 'EDR', 'XDR', 'managed EDR', 'ransomware protection', 'patch management'],
  eyebrow: 'Cybersecurity · Endpoint',
  title: 'Endpoint',
  titleAccent: 'Security',
  lead: 'Every laptop and server is a front door.',
  intro: 'We deploy and manage modern endpoint protection, harden devices and keep them patched — so ransomware and malware are stopped at the device.',
  stats: [
    { value: 'EDR', label: 'Detection & response' },
    { value: '4', label: 'Protection layers' },
    { value: 'SOC', label: 'Linked monitoring' },
  ],
  coversHeading: 'Layers of endpoint protection',
  coversSub: 'Covers Windows, macOS and Linux workstations and servers.',
  covers: [
    { id: 'edr', title: 'EDR / XDR', desc: 'Selection, deployment and tuning of endpoint detection and response tools.', points: ['Vendor selection', 'Policy tuning', 'SOC integration'] },
    { id: 'hardening', title: 'Device Hardening', desc: 'Secure baseline configuration for operating systems and common software.', points: ['CIS baseline policies', 'Local admin removal', 'USB & macro controls'] },
    { id: 'patching', title: 'Patch & Vulnerability Management', desc: 'Keeping operating systems and applications up to date, with reporting.', points: ['Patch cycles & SLAs', 'Third-party app patching', 'Compliance dashboards'] },
    { id: 'ransomware', title: 'Ransomware Readiness', desc: 'Controls and backups that limit the damage if ransomware gets in.', points: ['Backup & recovery tests', 'Application allow-listing', 'Tabletop exercise'] },
  ],
  steps: [
    { title: 'Inventory', desc: 'Every endpoint is discovered and classified.' },
    { title: 'Gap Assessment', desc: 'Current protection, configuration and patch levels are measured.' },
    { title: 'Deploy & Harden', desc: 'Protection tools and secure baselines are rolled out in stages.' },
    { title: 'Monitor', desc: 'Endpoint alerts flow into our SOC for analysis and response.' },
    { title: 'Maintain', desc: 'Patching, policy updates and monthly health reports.' },
  ],
  deliverables: [
    { title: 'Endpoint Coverage Report', audience: 'For IT management', desc: 'Which devices are protected, patched and compliant.' },
    { title: 'Hardening Baseline', audience: 'For system administrators', desc: 'Documented secure configuration for each platform.', featured: true },
    { title: 'Monthly Health Report', audience: 'For leadership', desc: 'Threats blocked, patch status and open risks.' },
  ],
  faqs: [
    { q: 'What is endpoint security?', a: 'Endpoint security protects laptops, desktops, servers and mobile devices from malware, ransomware and attackers, using tools such as EDR together with secure configuration and patching.' },
    { q: 'Is antivirus enough?', a: 'Traditional antivirus only catches known malware. EDR also detects suspicious behaviour, records what happened and lets analysts contain a device remotely.' },
    { q: 'Can you manage the EDR tool we already have?', a: 'Yes. We can tune and manage your existing platform or help you select a new one.' },
  ],
  related: ['soc-management', 'digital-forensics', 'network-security-assessment'],
};

const IDENTITY_ACCESS_MANAGEMENT = {
  slug: 'identity-access-management',
  group: 'additional',
  navLabel: 'Identity & Access Management',
  metaTitle: 'Identity & Access Management — SSO, MFA & PAM | AbSol',
  metaDescription:
    'Identity and access management services: SSO, multi-factor authentication, privileged access management, access reviews and Active Directory security.',
  keywords: ['identity and access management', 'IAM services', 'privileged access management', 'PAM', 'MFA', 'single sign-on', 'Active Directory security'],
  eyebrow: 'Cybersecurity · Identity',
  title: 'Identity & Access',
  titleAccent: 'Management',
  lead: 'The right people, the right access, nothing more.',
  intro: 'Stolen passwords and excessive permissions are behind most breaches. We design and implement identity controls that keep access tight without slowing people down.',
  stats: [
    { value: 'MFA', label: 'For every user' },
    { value: 'PAM', label: 'For admin accounts' },
    { value: 'SSO', label: 'For every app' },
  ],
  coversHeading: 'Identity controls we deliver',
  coversSub: 'Works with Microsoft Entra ID, Active Directory, Okta and leading PAM platforms.',
  covers: [
    { id: 'sso-mfa', title: 'SSO & Multi-Factor Authentication', desc: 'One secure login for every application, protected by strong MFA.', points: ['SSO integration', 'Phishing-resistant MFA', 'Conditional access'] },
    { id: 'pam', title: 'Privileged Access Management', desc: 'Control, record and time-limit administrator access.', points: ['Password vaulting', 'Just-in-time access', 'Session recording'] },
    { id: 'governance', title: 'Access Governance & Reviews', desc: 'Joiner-mover-leaver processes and periodic access reviews.', points: ['Role-based access design', 'Access certification', 'Orphaned account clean-up'] },
    { id: 'ad-security', title: 'Active Directory Security', desc: 'Find and close the attack paths that let attackers take over your domain.', points: ['Attack path analysis', 'Tiered admin model', 'Legacy protocol removal'] },
  ],
  steps: [
    { title: 'Identity Assessment', desc: 'Users, admins, applications and access paths are mapped.' },
    { title: 'Design', desc: 'Target roles, policies and technology are agreed.' },
    { title: 'Implement', desc: 'SSO, MFA and PAM are rolled out in phases with minimal disruption.' },
    { title: 'Govern', desc: 'Access reviews and lifecycle processes are put in place.' },
    { title: 'Monitor', desc: 'Suspicious sign-ins and privilege use are monitored by our SOC.' },
  ],
  deliverables: [
    { title: 'Identity Risk Report', audience: 'For management', desc: 'Where identity weaknesses expose the organisation today.' },
    { title: 'IAM Architecture', audience: 'For IT & security', desc: 'Target design for SSO, MFA, PAM and roles.', featured: true },
    { title: 'Access Review Pack', audience: 'For auditors', desc: 'Evidence of regular access certification.' },
  ],
  faqs: [
    { q: 'What is identity and access management?', a: 'IAM is the set of processes and technologies that make sure only the right people can access the right systems and data, at the right time, with proof of who they are.' },
    { q: 'What is privileged access management?', a: 'PAM protects administrator and other high-privilege accounts by vaulting their credentials, granting access only when needed and recording what is done.' },
    { q: 'Will MFA slow our employees down?', a: 'Modern MFA with conditional access only asks for extra verification when risk is higher, and SSO reduces the number of passwords people need.' },
  ],
  related: ['cloud-security-assessment', 'soc-management', 'security-compliance-assessment'],
};

const SECURITY_COMPLIANCE_ASSESSMENT = {
  slug: 'security-compliance-assessment',
  group: 'additional',
  navLabel: 'Security Compliance Assessment',
  metaTitle: 'Compliance Assessment — NCA ECC, ISO 27001, PCI | AbSol',
  metaDescription:
    'Security compliance gap assessments and audit readiness for NCA ECC, SAMA CSF, PDPL, ISO 27001, PCI DSS and SOC 2.',
  keywords: ['security compliance assessment', 'NCA ECC compliance', 'SAMA cyber security framework', 'ISO 27001 gap assessment', 'PCI DSS readiness', 'compliance audit'],
  eyebrow: 'Cybersecurity · Compliance',
  title: 'Security Compliance',
  titleAccent: 'Assessment',
  lead: 'Be ready before the auditor arrives.',
  intro: 'We measure your controls against the regulations and standards you must meet, close the gaps with you, and prepare the evidence auditors expect — from an ISO 27001 certified team.',
  stats: [
    { value: '6+', label: 'Frameworks covered' },
    { value: 'ISO', label: '27001 certified team' },
    { value: 'KSA', label: 'Regulation specialists' },
  ],
  coversHeading: 'Frameworks we assess',
  coversSub: 'Single framework or mapped across several, so one control satisfies many requirements.',
  covers: [
    { id: 'nca-ecc', title: 'NCA ECC & SAMA CSF', desc: 'Saudi National Cybersecurity Authority controls and the SAMA framework for financial institutions.', points: ['Control-by-control gap analysis', 'Self-assessment support', 'Remediation tracking'] },
    { id: 'iso-27001', title: 'ISO/IEC 27001', desc: 'Readiness for certification of your Information Security Management System.', points: ['ISMS gap assessment', 'Statement of Applicability', 'Internal audit'] },
    { id: 'pci-dss', title: 'PCI DSS', desc: 'Protection of cardholder data for merchants and payment providers.', points: ['Scope reduction', 'Requirement gap review', 'Evidence preparation'] },
    { id: 'privacy', title: 'Data Protection (PDPL / GDPR)', desc: 'Privacy controls for personal data under Saudi PDPL and GDPR.', points: ['Data mapping', 'Privacy controls review', 'Policy & notice updates'] },
  ],
  steps: [
    { title: 'Scope & Framework', desc: 'We confirm which regulations apply and which systems are in scope.' },
    { title: 'Evidence Collection', desc: 'Policies, configurations and records are gathered and reviewed.' },
    { title: 'Gap Analysis', desc: 'Each requirement is rated compliant, partial or missing.' },
    { title: 'Remediation Plan', desc: 'Gaps are prioritised with clear owners and deadlines.' },
    { title: 'Audit Readiness', desc: 'A final check and mock audit before the real one.' },
  ],
  deliverables: [
    { title: 'Compliance Scorecard', audience: 'For the board', desc: 'Your compliance level per domain, in one page.' },
    { title: 'Gap Analysis Report', audience: 'For compliance & IT', desc: 'Every requirement, its status and how to close it.', featured: true },
    { title: 'Remediation Roadmap', audience: 'For project owners', desc: 'A plan to reach full compliance on time.' },
  ],
  faqs: [
    { q: 'What is a security compliance assessment?', a: 'It compares your current security controls with the requirements of a regulation or standard, such as NCA ECC or ISO 27001, and identifies the gaps you must close.' },
    { q: 'Who must comply with NCA ECC in Saudi Arabia?', a: 'NCA Essential Cybersecurity Controls apply to government organisations and private-sector organisations that own, operate or host critical national infrastructure, and are widely adopted as a baseline by others.' },
    { q: 'Can you assess several frameworks at once?', a: 'Yes. We map overlapping requirements so that a single control and piece of evidence can satisfy several frameworks, saving time and audit effort.' },
  ],
  related: ['security-consulting', 'vapt', 'soc-management'],
};

const DIGITAL_FORENSICS = {
  slug: 'digital-forensics',
  group: 'additional',
  navLabel: 'Digital Forensics',
  metaTitle: 'Digital Forensics & Incident Investigation Services | AbSol',
  metaDescription:
    'Digital forensics services: evidence acquisition, endpoint, memory and log analysis, malware analysis and court-ready investigation reports.',
  keywords: ['digital forensics services', 'DFIR', 'incident investigation', 'malware analysis', 'computer forensics', 'forensic investigation'],
  eyebrow: 'Cybersecurity · Forensics',
  title: 'Digital',
  titleAccent: 'Forensics',
  lead: 'Find out exactly what happened — and prove it.',
  intro: 'After a breach, fraud or insider incident, our investigators preserve the evidence, reconstruct the attacker’s steps and produce findings you can act on and defend.',
  stats: [
    { value: 'DFIR', label: 'Forensics & response' },
    { value: 'Chain', label: 'Of custody maintained' },
    { value: '4', label: 'Evidence sources' },
  ],
  coversHeading: 'What we investigate',
  coversSub: 'Evidence handled with a documented chain of custody.',
  covers: [
    { id: 'acquisition', title: 'Evidence Acquisition', desc: 'Forensically sound collection from laptops, servers, cloud and mobile devices.', points: ['Disk & memory imaging', 'Cloud & email evidence', 'Chain-of-custody records'] },
    { id: 'analysis', title: 'Endpoint & Log Analysis', desc: 'Timeline reconstruction of the attacker’s actions across your systems.', points: ['Timeline analysis', 'Lateral movement tracing', 'Data exfiltration checks'] },
    { id: 'malware', title: 'Malware Analysis', desc: 'Understanding what malicious code did and how to detect it elsewhere.', points: ['Static & dynamic analysis', 'IOC extraction', 'Detection rules'] },
    { id: 'insider', title: 'Fraud & Insider Investigations', desc: 'Discreet investigations into misuse of systems or data by staff or partners.', points: ['User activity review', 'Email & file analysis', 'HR & legal support'] },
  ],
  steps: [
    { title: 'Triage', desc: 'We understand the incident and advise on immediate containment.' },
    { title: 'Preserve', desc: 'Evidence is collected and secured with chain of custody.' },
    { title: 'Analyse', desc: 'Investigators reconstruct what happened, when and how.' },
    { title: 'Conclude', desc: 'Root cause, impact and affected data are confirmed.' },
    { title: 'Report & Recover', desc: 'Findings are reported and recovery and hardening steps agreed.' },
  ],
  deliverables: [
    { title: 'Executive Incident Brief', audience: 'For management & legal', desc: 'What happened, the impact and the decisions required.' },
    { title: 'Forensic Report', audience: 'For investigators & counsel', desc: 'Detailed findings, timeline and supporting evidence.', featured: true },
    { title: 'Indicators & Fixes', audience: 'For IT & SOC', desc: 'Indicators of compromise and the actions to prevent a repeat.' },
  ],
  faqs: [
    { q: 'What is digital forensics?', a: 'Digital forensics is the collection and analysis of electronic evidence to find out what happened during a security incident, fraud or misuse, in a way that preserves the evidence’s integrity.' },
    { q: 'What should we do first after a suspected breach?', a: 'Avoid switching off or wiping affected systems, isolate them from the network if possible, and contact an incident response team so evidence can be preserved.' },
    { q: 'Can your findings be used in legal proceedings?', a: 'We follow documented chain-of-custody procedures and produce detailed reports that can support legal, regulatory and HR processes.' },
  ],
  related: ['soc-management', 'endpoint-security', 'security-consulting'],
};

/* ------------------------------------------------------------------ */
/* Exports                                                             */
/* ------------------------------------------------------------------ */

export const CYBER_SERVICE_PAGES = [
  SOC_MANAGEMENT,
  SECURITY_CONSULTING,
  CLOUD_SECURITY_ASSESSMENT,
  NETWORK_SECURITY_ASSESSMENT,
  APPLICATION_SECURITY,
  ENDPOINT_SECURITY,
  IDENTITY_ACCESS_MANAGEMENT,
  SECURITY_COMPLIANCE_ASSESSMENT,
  DIGITAL_FORENSICS,
];

export const CYBER_SERVICE_BY_SLUG = Object.fromEntries(CYBER_SERVICE_PAGES.map((p) => [p.slug, p]));

// Short cards used for "Related services" and on the hub. VAPT lives on its own page.
export const CYBER_CARDS = {
  vapt: { slug: 'vapt', href: '/cybersecurity/vapt', title: 'VAPT Services', desc: 'Penetration testing for web, mobile, network, API and cloud.' },
  ...Object.fromEntries(
    CYBER_SERVICE_PAGES.map((p) => [p.slug, { slug: p.slug, href: `/cybersecurity/${p.slug}`, title: p.navLabel, desc: p.lead }])
  ),
};

/* ------------------------------------------------------------------ */
/* /cybersecurity hub                                                  */
/* ------------------------------------------------------------------ */

export const CYBER_HUB = {
  metaTitle: 'Cybersecurity Services — VAPT, Managed SOC & Consulting | AbSol',
  metaDescription:
    'Cybersecurity services from an ISO 27001 certified team: VAPT, managed SOC, cloud and network assessments, IAM, compliance and digital forensics.',
  keywords: ['cybersecurity services', 'cybersecurity company', 'VAPT', 'managed SOC', 'cybersecurity Saudi Arabia', 'NCA ECC'],
  eyebrow: 'Cybersecurity',
  lead: 'Test it. Watch it. Prove it.',
  intro:
    'We find the gaps attackers would use, watch your environment around the clock, and help you prove to regulators and clients that you are secure — from Riyadh, since 2003.',
  pillars: [
    { num: '01', title: 'Test', desc: 'Find weaknesses before attackers do with VAPT and security assessments.', href: '/cybersecurity/vapt' },
    { num: '02', title: 'Monitor & Respond', desc: 'Detect and stop attacks with our managed SOC, SIEM and SOAR.', href: '/cybersecurity/soc-management' },
    { num: '03', title: 'Govern & Comply', desc: 'Policies, identity and compliance programmes that satisfy auditors.', href: '/cybersecurity/security-compliance-assessment' },
  ],
  why: [
    { title: 'ISO 27001:2022 certified', desc: 'We hold ourselves to the same standard we help you reach.' },
    { title: 'Own SIEM & SOAR platform', desc: 'Raptor Eye gives our SOC full control over detection and response.' },
    { title: 'Saudi regulation expertise', desc: 'Hands-on experience with NCA ECC, SAMA CSF and PDPL requirements.' },
    { title: 'Fix-ready reporting', desc: 'Every finding comes with clear, prioritised remediation steps.' },
  ],
  faqs: [
    { q: 'Which cybersecurity services does Absolute Solutions offer?', a: 'We offer VAPT (web, mobile, network, API and cloud), managed SOC services including SIEM, SOAR and threat hunting, and additional services covering consulting, cloud and network assessments, application and endpoint security, identity and access management, compliance assessments and digital forensics.' },
    { q: 'Where do you provide cybersecurity services?', a: 'Our headquarters is in Riyadh, Saudi Arabia, with an engineering center in Lahore, Pakistan and contact offices in the United States and Australia. Most testing and SOC services can be delivered remotely worldwide.' },
    { q: 'Where should we start?', a: 'Most organisations start with a VAPT or a compliance gap assessment to understand their current risk, then move to continuous protection with a managed SOC.' },
    { q: 'Do you sign an NDA before starting?', a: 'Yes. An NDA and agreed rules of engagement are signed before any testing or assessment work begins.' },
  ],
};
