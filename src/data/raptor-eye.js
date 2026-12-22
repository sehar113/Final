// Product: Raptor Eye by Absolute Solutions, /services/raptor-eye (Services > Managed Services).
// Facts come from the product website (raptoreye.net) and the previous /products/raptor-eye page.
// The product site also publishes client names, response-time figures and an "NCA approved" claim;
// they are left out here until Absolute Solutions confirms them for this page.

export const RAPTOR_EYE = {
  path: '/services/raptor-eye',
  slug: 'raptor-eye',
  navLabel: 'Raptor Eye',
  metaTitle: 'Raptor Eye: Managed Detection & Response Platform | AbSol',
  metaDescription:
    'Raptor Eye by Absolute Solutions: 12 security modules in one platform, from SIEM, SOAR and XDR to identity, devices and compliance. Run by our SOC or by your team.',
  keywords: ['Raptor Eye', 'managed detection and response', 'MDR Saudi Arabia', 'SIEM SOAR platform', 'managed SOC platform'],
  eyebrow: 'Managed Services · Raptor Eye',
  title: 'Raptor Eye',
  titleAccent: 'Cybersecurity Platform',
  lead: 'Our own platform, watched by our own analysts.',
  intro:
    'Raptor Eye is the cybersecurity platform built in Saudi Arabia by Absolute Solutions. Twelve modules share one console, AI correlation connects related events across them, and our SOC team can run it for you day and night.',
  stats: [
    { value: '12', label: 'Modules in one platform' },
    { value: '50+', label: 'Log sources supported' },
    { value: '30+', label: 'Tools and integrations' },
  ],
  panelTitle: 'raptor-eye · console',
  panelStatus: 'monitoring',
  covers: [
    { id: 'p1', title: 'SIEM & log management' },
    { id: 'p2', title: 'SOAR automation' },
    { id: 'p3', title: 'XDR & threat intelligence' },
    { id: 'p4', title: 'Identity & network access' },
    { id: 'p5', title: 'Compliance dashboards' },
  ],

  whatIs: {
    paragraphs: [
      'Most security teams work across a pile of separate tools: one for logs, one for endpoints, one for access, another for audit reports. Attackers move between them, and the full story is rarely visible in any single place.',
      'Raptor Eye brings that work together. It began in 2020 as a SIEM built for a client in the USA and has grown into a full platform that detects and responds to threats, manages devices and access, covers IoT and industrial systems and keeps the records your auditors ask for. Buy the outcome as a service, or run the platform yourself.',
    ],
    points: [
      { title: 'Built in Saudi Arabia', desc: 'Developed and supported by Absolute Solutions, headquartered in Riyadh.' },
      { title: 'One platform, one console', desc: 'Detection, response, access, devices and compliance share the same data.' },
      { title: 'Arabic and English', desc: 'Interface, documentation, training and support in both languages.' },
      { title: 'For any size', desc: 'Made to give small and medium businesses the protection large enterprises have.' },
    ],
  },

  lifecycle: [
    { title: 'Collect', desc: 'A light agent, or agentless collection, gathers events from devices, network, cloud and applications.' },
    { title: 'Correlate', desc: 'Events are put into one format and AI correlation links the ones that belong to the same attack.' },
    { title: 'Confirm', desc: 'Threat intelligence adds context, noise is filtered out and analysts verify what is real.' },
    { title: 'Contain', desc: 'Playbooks or analysts isolate devices, block traffic and reset accounts.' },
    { title: 'Report', desc: 'The incident, its evidence and its timeline are recorded for managers and auditors.' },
  ],

  modules: [
    { title: 'SIEM', lead: 'Security Information & Event Management', overview: 'The core of the platform. It collects events from servers, firewalls, cloud services, directories and industrial devices, converts them to one format and links related activity, so several small signals are recognised as one attack.', bullets: ['50+ log source types', 'Cross-source correlation', 'Learned baselines of normal activity', 'Full-text log search and timelines'] },
    { title: 'SOAR', lead: 'Security Orchestration, Automation & Response', overview: 'Turns a confirmed alert into action. A case opens with the evidence attached, suspicious files and addresses are analysed, and playbooks carry out the response steps you have approved.', bullets: ['Case management with TheHive', 'Indicator analysis with Cortex', 'Playbooks with Shuffle', 'Approval steps for sensitive actions'] },
    { title: 'Threat Intelligence', lead: 'Context for every suspicious indicator', overview: 'Checks your environment against more than a million threat indicators from global, community and internal sources. When a new indicator arrives, past logs are searched too, in case the attacker was already there.', bullets: ['Global and community feeds with MISP', 'YARA malware pattern rules', 'MITRE ATT&CK mapping', 'Look-back scans of past logs'] },
    { title: 'XDR', lead: 'Extended Detection & Response', overview: 'Studies endpoint, network, cloud and email signals together. A phishing email, a risky click and an unusual cloud login become one incident instead of three separate alerts, and unfamiliar threats are caught by how they behave.', bullets: ['Endpoint, network, cloud and email', 'Attack chain detection', 'False-positive filtering', 'Threat hunting with indicators'] },
    { title: 'MDM / UEM', lead: 'Mobile Device & Unified Endpoint Management', overview: 'Enrols, configures and protects phones, tablets and laptops. On personal phones, company data sits in a separate work area, so it can be wiped when someone leaves without touching private content.', bullets: ['Zero-touch set-up', 'Encryption and screen-lock policies', 'Separate work and personal data', 'Remote lock and wipe'] },
    { title: 'NMS', lead: 'Network Monitoring System', overview: 'Discovers the devices on your network, maps them and watches health, traffic and availability, so problems are visible before users report them.', bullets: ['Automatic device discovery', 'SNMP, NetFlow and sFlow', 'BGP, OSPF and STP monitoring', 'Bandwidth and uptime reports'] },
    { title: 'Patch Management', lead: 'Close known gaps in order of risk', overview: 'Scans devices for missing updates, ranks them by severity, active exploitation and business impact, then installs them in the background during the hours you choose.', bullets: ['Windows, Linux and macOS', 'CVE-based priority', 'Scheduled background installation', 'Patch compliance reports'] },
    { title: 'IAM', lead: 'Identity & Access Management', overview: 'Controls who can reach what, from the first working day to the last. Sign-ins are judged on the device, location and behaviour as well as the password.', bullets: ['Single sign-on', 'Adaptive multi-factor authentication', 'Role-based access', 'Joiner, mover and leaver automation'] },
    { title: 'PAM', lead: 'Privileged Access Management', overview: 'Puts tighter control around administrator, database and system accounts, which attackers value most. Access is granted for a limited time and every session can be reviewed.', bullets: ['Least-privilege access', 'Password vault and rotation', 'Just-in-time access', 'Session monitoring and recording'] },
    { title: 'NAC', lead: 'Network Access Control', overview: 'Checks each device before it joins the network. Healthy company devices get in, visitors get internet only, and unknown or unsafe devices are restricted or quarantined.', bullets: ['Device health checks', 'VLAN segmentation', 'Guest portal and BYOD', 'Rogue device quarantine'] },
    { title: 'Brand Protection', lead: 'Watch how your name is used online', overview: 'Looks for lookalike domains, fake social profiles and apps, and phishing campaigns that use your brand, then helps you request their removal.', bullets: ['Lookalike domain monitoring', 'Fake account and app detection', 'Phishing campaign alerts', 'Brand mention tracking'] },
    { title: 'Multi-Tenancy', lead: 'One installation, many separate environments', overview: 'Lets service providers and groups manage several clients or business units from one place, with the data, policies, users and reports of each kept apart.', bullets: ['Separate data per tenant', 'Policies per tenant', 'Role-based tenant access', 'Usage and client reporting'] },
  ],

  sources: [
    { icon: 'shield', title: 'With an agent', desc: 'Windows, Linux, macOS, Docker containers and virtual machines run a light agent that reports security events.' },
    { icon: 'radar', title: 'Without an agent', desc: 'Switches, routers, firewalls, IoT devices and SCADA systems are read over the protocols they already use.' },
    { icon: 'doc', title: 'Cloud, email and identity', desc: 'AWS, Azure, Google Cloud, Microsoft 365, GitHub and Active Directory activity.' },
    { icon: 'check', title: 'Applications and databases', desc: 'Business applications, MySQL, PostgreSQL, Oracle and SQL Server.' },
  ],

  builtIn: [
    { icon: 'radar', title: 'Vulnerability detection', desc: 'Finds known weaknesses on endpoints and rates them by CVE severity.' },
    { icon: 'check', title: 'Configuration assessment', desc: 'Compares system settings with CIS benchmarks and your own policies.' },
    { icon: 'doc', title: 'File integrity monitoring', desc: 'Records unexpected changes to important files.' },
    { icon: 'shield', title: 'Antivirus and firewall', desc: 'VirusTotal file checks and firewall logs analysed in the same console.' },
    { icon: 'shield', title: 'Data loss prevention', desc: 'Integrates with DLP tools to help stop sensitive data leaving.' },
    { icon: 'chart', title: 'KPI dashboards', desc: 'Live views of sign-ins, traffic, database activity, audits and compliance.' },
    { icon: 'radar', title: 'IoT security', desc: 'Collects device, sensor, network and physical security logs over MQTT, CoAP and AMQP.' },
    { icon: 'award', title: 'OT and SCADA security', desc: 'Monitors industrial systems over Modbus, OPC-UA, DNP3, IEC 61850 and BACnet/IP.' },
  ],

  threats: [
    { title: 'Ransomware', desc: 'Spots file-encryption behaviour early, isolates the device and searches other systems for the same strain.' },
    { title: 'Phishing', desc: 'Checks senders, links and attachments, and flags lookalike domains.' },
    { title: 'Business email compromise', desc: 'Looks for reply-to mismatches, impersonated names and suspicious sender infrastructure.' },
    { title: 'Credential theft', desc: 'Compares sign-ins with normal behaviour, then locks the account and forces a reset.' },
    { title: 'Data breach', desc: 'Flags unusual bulk access and blocks transfers to unknown destinations.' },
    { title: 'Insider threat', desc: 'Highlights access outside a person’s role and records privileged sessions.' },
    { title: 'SQL injection', desc: 'Detects malicious web requests, blocks the source and logs the weakness for repair.' },
    { title: 'OT and SCADA attacks', desc: 'Watches industrial traffic passively and links small anomalies across plant and office IT.' },
    { title: 'Cloud attacks', desc: 'Monitors AWS, Azure and Google Cloud for risky settings, unusual logins and large downloads.' },
    { title: 'DDoS', desc: 'Detects abnormal traffic patterns so the sources can be blocked.' },
  ],

  versions: [
    { icon: 'check', title: 'Version 1 (V-1)', desc: 'Built on the Elastic Stack, with the SOAR components included.', points: ['Threat hunting and response', 'File integrity and vulnerability checks', 'Kibana dashboards', 'TheHive, Cortex, Shuffle and MISP'] },
    { icon: 'radar', title: 'Version 2 (V-2)', tag: 'Latest', desc: 'Built on OpenSearch, with stronger anomaly detection and cloud coverage.', points: ['Machine-learning anomaly detection', 'AWS and Azure monitoring', 'Central view of IoT and OT devices', 'Built-in compliance reports'] },
  ],

  industries: [
    { title: 'Banking and finance', desc: 'Core banking, SWIFT and payment fraud, with SAMA and PCI DSS in mind.' },
    { title: 'Government', desc: 'Citizen services and data, aligned to NCA ECC.' },
    { title: 'Energy and power', desc: 'Grids, substations and SCADA networks.' },
    { title: 'Healthcare', desc: 'Patient records, clinical networks and connected medical devices.' },
    { title: 'Defence', desc: 'Isolated and air-gapped environments.' },
    { title: 'Manufacturing', desc: 'PLCs, robots and factory-floor sensors.' },
    { title: 'IT and technology', desc: 'SaaS, cloud, APIs and software pipelines.' },
    { title: 'Transport and logistics', desc: 'Fleet, port and aviation ground systems.' },
    { title: 'Telecom', desc: 'Core networks, signalling and SIM-swap fraud.' },
    { title: 'Retail and e-commerce', desc: 'Payment terminals, card data and online stores.' },
    { title: 'Oil and gas', desc: 'Refineries, control systems and safety systems.' },
    { title: 'Construction and real estate', desc: 'Smart buildings, project data and subcontractor access.' },
  ],

  deployment: [
    { icon: 'shield', title: 'On-premises', desc: 'Full control on your own infrastructure, including isolated networks without internet access.' },
    { icon: 'radar', title: 'Cloud', desc: 'Hosted on AWS or Azure and scaled as you grow.' },
    { icon: 'chart', title: 'Hybrid', desc: 'On-premises and cloud environments watched from one dashboard.' },
    { icon: 'doc', title: 'Virtual', desc: 'Runs on VMware, Docker and other virtualised platforms.' },
  ],

  integrations: ['Microsoft 365', 'Active Directory', 'Azure AD', 'Microsoft Teams', 'Slack', 'VirusTotal', 'MISP', 'TheHive', 'Cortex', 'Shuffle', 'Suricata', 'Snort', 'Elastic Stack', 'OpenSearch', 'Grafana', 'Cisco', 'Juniper', 'Palo Alto', 'Sophos', 'Barracuda', 'pfSense', 'VMware', 'Oracle', 'MySQL', 'PostgreSQL', 'SQL Server'],

  models: [
    { icon: 'shield', title: 'Fully managed', tag: 'Most chosen', desc: 'We run the platform and the analysts. You receive confirmed incidents, actions and reports.', points: ['No SOC team needed', '24/7 monitoring', 'Monthly reporting'] },
    { icon: 'radar', title: 'Co-managed', desc: 'Your analysts work in Raptor Eye with ours, who add after-hours cover and senior expertise.', points: ['Shared console', 'Shared playbooks', 'After-hours coverage'] },
    { icon: 'chart', title: 'Self-managed', desc: 'You run Raptor Eye for your own security operations, with our implementation and support.', points: ['On-premises or cloud', 'Implementation support', 'Training for your team'] },
  ],

  // Who does what in each model: [task, fully managed, co-managed, self-managed]
  responsibilities: [
    ['Platform set-up', 'We do it', 'We do it', 'We do it with you'],
    ['Platform upkeep and tuning', 'We do it', 'We do it', 'You, with our support'],
    ['Alert monitoring and triage', 'We do it', 'Shared', 'You'],
    ['Investigation and threat hunting', 'We do it', 'Shared', 'You'],
    ['Containment actions', 'We do it, as agreed', 'Shared', 'You'],
    ['Reports and audit evidence', 'We do it', 'We do it', 'You, from the dashboards'],
  ],

  steps: [
    { title: 'Discover', desc: 'We agree critical assets, log sources, regulations and the right model.' },
    { title: 'Deploy', desc: 'The platform is set up in the environment you choose.' },
    { title: 'Connect', desc: 'Sources are onboarded, starting with your most critical systems.' },
    { title: 'Tune', desc: 'Use cases, playbooks and dashboards are fitted to your normal activity.' },
    { title: 'Operate', desc: 'Monitoring runs, with regular reviews to keep improving it.' },
  ],

  deliverables: ['Confirmed incident alerts', 'Recommended actions', 'Incident reports with root cause', 'Threat hunting findings', 'Monthly service report', 'Executive dashboards', 'Compliance-mapped reports', 'Log retention records'],
  deliverableCards: [
    { title: 'For IT and security', desc: 'Verified incidents with context and severity, not a stream of raw alerts.' },
    { title: 'For management', desc: 'A clear monthly view of threats, incidents handled and progress.' },
    { title: 'For auditors', desc: 'Monitoring, retention and incident records in one place.' },
  ],

  frameworks: [
    { title: 'NCA ECC & CCC', desc: 'Logging, monitoring and incident handling for Saudi cybersecurity controls.' },
    { title: 'SAMA CSF', desc: 'Monitoring evidence for financial institutions regulated by the Saudi Central Bank.' },
    { title: 'ISO/IEC 27001', desc: 'Records that support logging, monitoring and incident management controls.' },
    { title: 'PCI DSS', desc: 'Log review and retention support for cardholder environments.' },
    { title: 'HIPAA', desc: 'Access records and audit trails for health information.' },
    { title: 'GDPR', desc: 'Visibility of access to personal data, and facts for breach reporting.' },
    { title: 'NIST', desc: 'Support for a risk-based security programme.' },
    { title: 'SOC 2', desc: 'Monitoring records to back up your control reports.' },
  ],

  faqs: [
    { q: 'What is Raptor Eye?', a: 'Raptor Eye is the security operations platform developed by Absolute Solutions. It brings 12 modules into one console, including SIEM, SOAR, XDR, threat intelligence, identity, device and network security, and can be delivered as a managed service.' },
    { q: 'How does Raptor Eye use AI?', a: 'AI correlation studies events from endpoints, network, cloud and email together, learns what is normal in your environment, links events that belong to the same attack and filters out false positives. Analysts confirm what matters.' },
    { q: 'Do we have to use all 12 modules?', a: 'No. We agree the modules you need during discovery, and more can be added later.' },
    { q: 'Do we need our own SOC team?', a: 'No. In the fully managed model our analysts monitor, investigate and respond for you. If you have a team, choose the co-managed or self-managed model.' },
    { q: 'How is Raptor Eye different from a SIEM?', a: 'A SIEM collects logs and raises alerts. Raptor Eye includes a SIEM and adds XDR, automated response, threat intelligence, access and device control and compliance dashboards, with analysts available to run it.' },
    { q: 'Can we keep the security tools we already have?', a: 'Yes. Raptor Eye takes in logs and telemetry from existing firewalls, endpoint tools, cloud services and applications. We confirm the exact sources during discovery.' },
    { q: 'Where is our data hosted?', a: 'Raptor Eye can be deployed on premises, in the cloud, in a hybrid setup or on virtual infrastructure, including in-Kingdom hosting in Saudi Arabia for data residency requirements.' },
    { q: 'What is the difference between V-1 and V-2?', a: 'V-1 is built on the Elastic Stack. V-2, the latest version, is built on OpenSearch and adds stronger anomaly detection and AWS and Azure monitoring. We recommend the right one during discovery.' },
    { q: 'Can Raptor Eye protect factories and industrial systems?', a: 'Yes. It monitors IoT and OT environments, including PLCs and SCADA, over protocols such as Modbus, OPC-UA, DNP3 and MQTT, alongside your office IT.' },
    { q: 'How long does onboarding take?', a: 'Most organisations are onboarded in a few weeks, depending on the number of sources. Critical systems are connected first so monitoring can start early.' },
    { q: 'Will you take action without asking us?', a: 'Only the actions you have agreed in advance. During onboarding we set which playbook steps run automatically and which need your approval.' },
    { q: 'Does Raptor Eye help with NCA ECC and SAMA requirements?', a: 'It provides logging, detection, response and reporting that support those controls, with dashboards mapped to the frameworks. Compliance also depends on your wider policies and processes.' },
    { q: 'Can one installation serve several companies or divisions?', a: 'Yes. Multi-tenancy keeps the data, policies, dashboards and reports of each client or business unit separate, which suits managed service providers and groups.' },
    { q: 'Can any platform stop every attack?', a: 'No, and you should be wary of anyone who says so. Raptor Eye is designed to reduce the chance of a successful attack and to limit the damage when something gets through.' },
    { q: 'How is Raptor Eye priced?', a: 'Pricing depends on the modules, the model, the number of sources and the data volume. Request a consultation and we will scope it with you.' },
  ],
};
