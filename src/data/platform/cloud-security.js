// /platform/cloud-security (focus: CNAPP / cloud security platform; the consulting service is /cybersecurity-services/cloud-security-services)

export default {
  slug: 'cloud-security',
  navLabel: 'Cloud Security',
  metaTitle: 'Cloud Security Platform: CNAPP, CSPM & CDR | AbSol',
  metaDescription: 'Cloud security platform approach explained: CNAPP, CSPM, CWPP, CIEM and CDR for AWS, Azure and Google Cloud, with 24/7 monitoring from Absolute Solutions.',
  keywords: ['cloud security platform', 'CNAPP', 'CSPM', 'CWPP', 'CIEM', 'cloud detection and response', 'multi-cloud security', 'cloud security Saudi Arabia'],
  eyebrow: 'Platform · Cloud Security',
  title: 'Cloud security from',
  titleAccent: 'code to runtime',
  lead: 'See every cloud account, fix what is exposed and catch attacks while they run.',
  intro: 'Cloud environments change by the hour. We connect AWS, Azure and Google Cloud to one view, so a risky setting, an over-powerful role and a strange login are judged together.',
  hero: {
    kind: 'layers', title: 'One application, five layers', alt: 'Five layers of a cloud application with a publicly exposed storage layer highlighted',
    items: [
      { t: 'Code and pipelines', note: 'Secrets and vulnerable libraries', s: 'ok' },
      { t: 'Identities and roles', note: 'Unused admin permissions', s: 'med' },
      { t: 'Workloads', note: 'Virtual machines, containers, functions', s: 'ok' },
      { t: 'Storage and databases', note: 'Backup bucket open to the internet', s: 'high' },
      { t: 'Cloud accounts and network', note: 'AWS, Azure, Google Cloud', s: 'ok' },
    ],
  },
  what: {
    title: 'What is a *cloud security platform?*',
    paragraphs: [
      'A cloud security platform protects applications, data and accounts that run in public cloud services. It checks how the cloud is configured, who has access, whether workloads are vulnerable and whether somebody is attacking them now. The industry name for this combination is a cloud-native application protection platform, or CNAPP.',
      'Cloud providers secure the buildings, hardware and core services. You remain responsible for your data, identities, settings and code. This is the shared responsibility model, and most of the work on this page happens on your side of that line.',
    ],
    points: [
      { title: 'Posture (CSPM)', desc: 'Finds public storage, open ports, missing encryption and disabled logs.' },
      { title: 'Entitlements (CIEM)', desc: 'Finds roles and keys with more access than they use.' },
      { title: 'Workloads (CWPP)', desc: 'Protects virtual machines, containers and serverless functions.' },
      { title: 'Detection (CDR)', desc: 'Spots active attacks in cloud logs and running workloads.' },
    ],
  },
  why: {
    title: 'What makes cloud *hard to secure*',
    sub: 'The tools are powerful, the defaults vary and anyone with the right role can change them.',
    items: [
      { title: 'One setting can expose everything', desc: 'A storage bucket, a database or a management port can be opened to the internet in seconds, often by accident.' },
      { title: 'Permissions pile up', desc: 'Projects end but their roles, keys and accounts stay. Attackers look for exactly these forgotten permissions.' },
      { title: 'Each cloud speaks differently', desc: 'AWS, Azure and Google Cloud use separate consoles, names and logs, so small gaps hide between them.' },
    ],
  },
  features: {
    title: 'Four views of risk, *one picture*',
    sub: 'A single weakness is rarely the problem. The combination is.',
    items: [
      {
        title: 'Cloud security posture management',
        desc: 'Your accounts are compared with CIS benchmarks and your own rules. Findings are ranked by exposure and by the data behind them, so a public customer database comes before a missing tag.',
        points: ['Checks across AWS, Azure and Google Cloud', 'Alerts when a safe setting is changed', 'Clear fix instructions for the cloud team'],
        visual: { kind: 'alerts', title: 'Posture findings by priority', items: [
          { t: 'Storage bucket readable by anyone', note: 'Contains customer exports', s: 'high', tag: 'Fix now' },
          { t: 'Remote desktop open to the internet', note: 'Test server, Azure', s: 'high', tag: 'Fix now' },
          { t: 'Database backup not encrypted', note: 'Internal access only', s: 'med', tag: 'This week' },
          { t: 'Audit logging enabled in all regions', note: 'AWS organisation', s: 'ok', tag: 'Passed' },
        ] },
      },
      {
        title: 'Attack paths, not lists',
        desc: 'A vulnerable web server is a concern. A vulnerable web server that is public and holds a role able to read your database is an emergency. We look at how weaknesses connect and break the chain at its easiest point.',
        points: ['Exposure, vulnerability and permission seen together', 'Shortest route to sensitive data shown first', 'One fix that closes several paths'],
        link: { label: 'More on exposure management', href: '/platform/exposure-management' },
        visual: { kind: 'graph', title: 'Route to customer data', path: ['Internet', 'Web server', 'App role', 'Secrets store', 'Customer DB'], side: ['CDN', 'Test account', 'Queue', 'Logs'] },
      },
      {
        title: 'Workload and container protection',
        desc: 'Virtual machines, Docker containers and Kubernetes clusters are checked before release and watched while they run. A shell opened inside a production container deserves attention even when no known malware is involved.',
        points: ['Image and dependency checks before release', 'Agent for Linux, Windows and Docker workloads', 'Detection of crypto-mining and unexpected processes'],
        visual: { kind: 'flow', title: 'From build to production', left: ['Source code', 'Base image', 'Settings'], center: 'Security checks', does: ['Scan', 'Approve', 'Monitor'], right: ['Containers', 'Virtual machines', 'Functions'], hot: 'Containers' },
      },
      {
        title: 'Cloud detection and response (CDR)',
        desc: 'Cloud logs record every action. Raptor Eye reads them with your identity and endpoint data to find new access keys, unusual regions, disabled logging and large downloads, then our analysts act.',
        points: ['AWS, Azure, Google Cloud and Microsoft 365 activity', 'Unusual API calls compared with normal use', 'Containment steps agreed with you in advance'],
        link: { label: 'See next-gen SIEM', href: '/platform/next-gen-siem' },
        visual: { kind: 'timeline', title: 'Stolen access key', items: [
          { time: '02:41', t: 'Key used from a new country', s: 'med' },
          { time: '02:43', t: 'Permissions listed across the account', s: 'med' },
          { time: '02:47', t: 'Attempt to switch off audit logging', s: 'high' },
          { time: '02:48', t: 'Key disabled and owner called', s: 'ok' },
          { time: '03:30', t: 'Review confirms no data was copied', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'How we bring your cloud *under control*',
    items: [
      { title: 'Connect', desc: 'Read-only access to your cloud accounts shows what exists, without changing anything.' },
      { title: 'Assess', desc: 'Settings, permissions and exposure are checked against benchmarks and your obligations.' },
      { title: 'Fix', desc: 'We work through the highest risks with your cloud and development teams.' },
      { title: 'Guard', desc: 'Rules stop the same mistakes returning, including in deployment templates.' },
      { title: 'Monitor', desc: 'Cloud logs flow to our SOC for detection and response.' },
    ],
  },
  useCases: {
    title: 'When organisations *call us*',
    items: [
      { title: 'Before a migration', desc: 'Build secure accounts, networks and roles first, so that new workloads land in a safe place.' },
      { title: 'After fast growth', desc: 'Regain an accurate inventory when teams have created accounts on their own.' },
      { title: 'Running several clouds', desc: 'Apply one set of rules and one view of risk across AWS, Azure and Google Cloud.' },
      { title: 'Securing Kubernetes', desc: 'Check cluster settings, image sources and permissions between services.' },
      { title: 'Preparing for an audit', desc: 'Map cloud settings to NCA CCC, ISO 27001 or PCI DSS and gather the evidence.' },
      { title: 'Suspected cloud breach', desc: 'Trace what a stolen key or account did and close the way in.' },
    ],
  },
  compare: {
    title: 'CSPM vs CWPP vs CIEM *vs CNAPP*',
    sub: 'CNAPP is the umbrella. The others are the parts underneath it.',
    cols: ['', 'Looks at', 'Finds', 'Example'],
    rows: [
      ['CSPM', 'Cloud settings', 'Misconfiguration and compliance gaps', 'A storage bucket is public'],
      ['CWPP', 'Servers, containers, functions', 'Vulnerabilities and runtime threats', 'A crypto-miner runs in a container'],
      ['CIEM', 'Roles, users, keys', 'Excess or unused permissions', 'A test role can delete production'],
      ['CDR', 'Logs and live activity', 'Attacks in progress', 'A stolen key copies a database'],
      ['CNAPP', 'All of the above, linked', 'The combinations that matter', 'A public server can reach customer data'],
    ],
  },
  delivery: {
    title: 'Platform, people *and practical fixes*',
    text: 'Raptor Eye monitors cloud activity. Our consultants handle the design, assessment and repair work, using your provider’s own security tools where they fit.',
    items: [
      { type: 'Raptor Eye', title: 'SIEM and XDR for cloud', desc: 'Monitoring for AWS, Azure and Google Cloud, linked to endpoint, email and identity events.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Cloud security services', desc: 'Architecture reviews, hardening and posture management by our consultants.', href: '/cybersecurity-services/cloud-security-services' },
      { type: 'Service', title: 'Cloud penetration testing', desc: 'Controlled attacks on your cloud set-up as part of VAPT.', href: '/vapt' },
      { type: 'Service', title: 'SOC management', desc: 'Round-the-clock monitoring and response for cloud alerts.', href: '/soc-management' },
    ],
  },
  compliance: {
    title: 'Cloud rules in *Saudi Arabia and beyond*',
    items: [
      { title: 'NCA CCC', desc: 'The Cloud Cybersecurity Controls apply to cloud service providers and to their customers. We help with the customer side.' },
      { title: 'NCA ECC-2:2024', desc: 'Data hosting rules changed in this version, so check your current obligations before choosing a region.' },
      { title: 'PDPL', desc: 'Know where personal data is stored, who can reach it and when it leaves the Kingdom.' },
      { title: 'CIS Benchmarks', desc: 'Recognised secure settings for AWS, Azure, Google Cloud and Kubernetes.' },
    ],
  },
  terms: [
    { t: 'CNAPP', d: 'Cloud-native application protection platform: posture, workload, permission and runtime security in one approach.' },
    { t: 'Shared responsibility', d: 'The provider secures the cloud itself. You secure what you put in it and how you configure it.' },
    { t: 'Misconfiguration', d: 'A setting that leaves a cloud resource exposed or without protection.' },
    { t: 'Agentless scanning', d: 'Checking cloud resources through provider APIs, without installing software on each one.' },
    { t: 'Infrastructure as code', d: 'Cloud resources defined in files, which can be checked for mistakes before they are created.' },
    { t: 'Toxic combination', d: 'Several modest weaknesses that together give an attacker a clear route.' },
  ],
  faqs: [
    { q: 'What is CNAPP in simple terms?', a: 'CNAPP is one approach to cloud security that joins checks on settings, permissions, workloads and live threats. Its value is in seeing how separate weaknesses combine into a real attack path.' },
    { q: 'What is the difference between CSPM and CNAPP?', a: 'CSPM checks cloud settings for mistakes. CNAPP includes CSPM and adds workload protection, permission management and often code scanning and runtime detection.' },
    { q: 'Doesn’t our cloud provider take care of security?', a: 'Only part of it. The provider protects its data centres and core services. Your data, user access, settings and applications are your responsibility.' },
    { q: 'Do you need to install software in our cloud?', a: 'Posture checks and log monitoring work through read-only access. An agent is recommended for important servers and containers, because it shows what is happening inside them.' },
    { q: 'Must our data stay in Saudi Arabia?', a: 'It depends on your sector, the type of data and which regulator applies. The rules have changed recently, so we review your case under NCA, PDPL and sector requirements before recommending a hosting region.' },
    { q: 'Can you secure more than one cloud provider?', a: 'Yes. We work with AWS, Azure and Google Cloud, and bring their logs into one place, so your team does not have to watch three consoles.' },
    { q: 'How is this page different from your cloud security service?', a: 'This page explains the platform and what it monitors. Our cloud security services cover the consulting work: architecture, hardening, assessments and ongoing management.' },
  ],
};
