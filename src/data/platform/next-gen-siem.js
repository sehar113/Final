// /platform/next-gen-siem

export default {
  slug: 'next-gen-siem',
  navLabel: 'Next-Gen SIEM',
  metaTitle: 'Next-Gen SIEM Platform & Managed SIEM | AbSol',
  metaDescription: 'Next-gen SIEM from Absolute Solutions: 50+ log sources, AI correlation, behaviour analytics and fast search in Raptor Eye, run by you or by our 24/7 SOC.',
  keywords: ['next-gen SIEM', 'SIEM', 'managed SIEM', 'SIEM Saudi Arabia', 'security information and event management', 'UEBA', 'log management', 'SIEM vs XDR'],
  eyebrow: 'Platform · Next-Gen SIEM',
  title: 'Next-gen SIEM that',
  titleAccent: 'finds the story in your logs',
  lead: 'Bring every log together, link what belongs to the same attack and search it in seconds.',
  intro: 'Raptor Eye began as a SIEM, and it is still the core of the platform. It collects events from devices, network, cloud and applications, learns what is normal and shows analysts complete incidents.',
  hero: {
    kind: 'search', title: 'Log search', alt: 'Log search showing a spike of failed logins followed by one successful login',
    query: 'failed logins by source, last 6 hours', bars: [12, 16, 11, 14, 18, 13, 15, 12, 64, 92, 98, 81, 34, 16, 13, 12], hotBars: [8, 9, 10, 11],
    items: [{ t: '2,300 failed logins against the VPN', note: '02:10', s: 'high' }, { t: 'One success, account of a former supplier', note: '02:31', s: 'high' }, { t: 'New process on the file server', note: '02:36', s: 'med' }],
  },
  what: {
    title: 'What is a *next-gen SIEM?*',
    paragraphs: [
      'SIEM stands for security information and event management. A SIEM collects logs from across your systems, stores them, looks for signs of attack and gives investigators and auditors one place to search. It is the memory of your security team.',
      'A next-gen SIEM keeps that purpose and removes the old limits. It handles cloud-scale volumes, uses behaviour analytics as well as fixed rules, enriches events with threat intelligence, and connects directly to response tools. The aim is fewer alerts, with more meaning in each one.',
    ],
    points: [
      { title: 'Collect', desc: 'Agents, syslog and APIs bring in events from 50+ log source types.' },
      { title: 'Normalise', desc: 'Different formats become one, so a user or address can be followed everywhere.' },
      { title: 'Correlate', desc: 'Related events across systems are joined into one incident.' },
      { title: 'Investigate', desc: 'Fast full-text search and timelines answer what, when and who.' },
    ],
  },
  why: {
    title: 'Where older SIEMs *let teams down*',
    sub: 'Many organisations own a SIEM. Fewer get value from it.',
    items: [
      { title: 'Too many alerts', desc: 'Fixed rules fire on normal activity. Analysts close alerts by habit and the real one is lost among them.' },
      { title: 'Logs left out to save money', desc: 'High storage costs push teams to drop cloud or endpoint logs, which are exactly what an investigation needs.' },
      { title: 'Nobody has time to tune it', desc: 'A SIEM needs new sources, rules and content every month. Without that care it slowly becomes an expensive archive.' },
    ],
  },
  features: {
    title: 'Inside the *Raptor Eye SIEM*',
    sub: 'Built for daily use by our own analysts as well as yours.',
    items: [
      {
        title: 'One place for every log',
        desc: 'Servers, firewalls, cloud platforms, directories, databases, email and industrial devices report into one store. Events are converted to a common format and kept for the period you need.',
        points: ['Windows, Linux, macOS, network and security devices', 'AWS, Azure, Google Cloud and Microsoft 365', 'On-premises, cloud or hybrid hosting'],
        link: { label: 'Control log volume with data pipelines', href: '/platform/data-pipeline-management' },
        visual: { kind: 'flow', title: 'Sources to answers', left: ['Endpoints', 'Firewalls', 'Cloud', 'Identity'], center: 'Raptor Eye SIEM', does: ['Normalise', 'Correlate', 'Store'], right: ['Incidents', 'Searches', 'Reports'], hot: 'Incidents' },
      },
      {
        title: 'Correlation and behaviour analytics',
        desc: 'Rules catch known techniques. Learned baselines catch the unusual: a server that talks to a new country, or an accountant who logs in at 3 a.m. AI correlation then links signals that would mean little on their own.',
        points: ['User and entity behaviour analytics (UEBA)', 'Detections mapped to MITRE ATT&CK', 'Alerts scored by risk and asset importance'],
        visual: { kind: 'graph', title: 'Five weak signals, one incident', path: ['VPN login', 'New device', 'Admin tool', 'File server', 'Large upload'], side: ['HR record', 'Email', 'DNS', 'Backup'] },
      },
      {
        title: 'Search and investigation',
        desc: 'Analysts start with a name, an address or a file and see everything connected to it. When a new threat is announced, past logs are searched as well, to check whether it was already there.',
        points: ['Full-text search and timelines', 'Look-back checks for new threat indicators', 'Case notes and evidence kept together'],
        link: { label: 'Threat intelligence and hunting', href: '/platform/threat-intelligence-hunting' },
        visual: { kind: 'timeline', title: 'Timeline: former supplier account', items: [
          { time: '02:10', t: 'Failed logins begin from 40 addresses', s: 'med' },
          { time: '02:31', t: 'Successful login, no MFA on this account', s: 'high' },
          { time: '02:36', t: 'Remote tool installed on file server', s: 'high' },
          { time: '02:38', t: 'Analyst confirms and starts containment', s: 'ok' },
          { time: '02:41', t: 'Account disabled, server isolated', s: 'ok' },
        ] },
      },
      {
        title: 'Dashboards and audit-ready reports',
        desc: 'Security leads see open incidents and trends. IT sees what needs fixing. Auditors see that logs are collected, kept and reviewed. Each group gets its own view of the same data.',
        points: ['Views for NCA ECC, SAMA CSF, ISO 27001 and PCI DSS', 'Alerts when a log source goes silent', 'Scheduled reports in English and Arabic'],
        visual: { kind: 'meters', title: 'Monitoring coverage', items: [
          { t: 'Critical servers sending logs', pct: 98, tag: '98%', s: 'ok' },
          { t: 'Cloud accounts connected', pct: 100, tag: '100%', s: 'ok' },
          { t: 'ATT&CK techniques covered', pct: 71, tag: '71%', s: 'med' },
          { t: 'Alerts reviewed on time', pct: 95, tag: '95%', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'SIEM set-up *without the long wait*',
    items: [
      { title: 'Prioritise', desc: 'We choose the threats to detect first, then the logs needed to see them.' },
      { title: 'Connect', desc: 'Identity, endpoint, firewall and cloud sources are onboarded first.' },
      { title: 'Tune', desc: 'We learn normal activity and remove noise before alerts reach your team.' },
      { title: 'Respond', desc: 'Playbooks and contacts are agreed for each type of incident.' },
      { title: 'Improve', desc: 'New detections and sources are added as threats and systems change.' },
    ],
  },
  useCases: {
    title: 'What teams *use it for*',
    items: [
      { title: 'Detecting intrusions', desc: 'Follow an attacker from first login to attempted data theft across several systems.' },
      { title: 'Meeting log requirements', desc: 'Collect, protect and retain logs for the period your regulator expects.' },
      { title: 'Finding insider misuse', desc: 'Notice access that does not match a person’s role or working pattern.' },
      { title: 'Replacing an old SIEM', desc: 'Move sources and useful rules in stages, with both systems running for a time.' },
      { title: 'Monitoring cloud and office together', desc: 'Stop switching between consoles to understand one event.' },
      { title: 'Supporting investigations', desc: 'Give responders reliable history, even if an attacker deleted local logs.' },
    ],
  },
  compare: {
    title: 'Legacy SIEM vs next-gen SIEM *vs XDR*',
    sub: 'XDR and SIEM overlap, but they are not the same.',
    cols: ['', 'Legacy SIEM', 'Next-gen SIEM', 'XDR'],
    rows: [
      ['Data', 'Logs, often limited by cost', 'Logs and telemetry from any source', 'Mostly endpoint, email, identity and cloud signals'],
      ['Detection', 'Fixed rules', 'Rules, behaviour analytics and AI correlation', 'Built-in detections'],
      ['Response', 'Separate tools', 'Connected to SOAR and XDR', 'Built in for connected products'],
      ['Compliance and retention', 'Yes', 'Yes', 'Limited'],
      ['Main effort', 'Hardware, rules and upkeep', 'Choosing sources and tuning', 'Lower, but less flexible'],
    ],
  },
  delivery: {
    title: 'Run it yourself *or let us run it*',
    text: 'The same platform is available in three ways, so your choice depends on your team and not on the technology.',
    items: [
      { type: 'Raptor Eye', title: 'SIEM, SOAR and XDR modules', desc: 'Our own platform, built in Saudi Arabia, with on-premises and in-Kingdom hosting options.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Fully managed SIEM and SOC', desc: 'Our L1 to L3 analysts monitor, investigate and respond 24/7.', href: '/soc-management' },
      { type: 'Service', title: 'Co-managed or bring your own SIEM', desc: 'We share the work with your team, or operate the SIEM you already own.', href: '/soc-management#deployment-models' },
      { type: 'Service', title: 'Threat intelligence', desc: 'Indicators and context that sharpen your detections.', href: '/cybersecurity-services/threat-intelligence' },
    ],
  },
  compliance: {
    title: 'Logging that *stands up to review*',
    items: [
      { title: 'NCA ECC', desc: 'Supports the controls on event logs and monitoring, including central collection and retention.' },
      { title: 'SAMA CSF', desc: 'Evidence of security event management for regulated financial institutions.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports the logging and monitoring activities controls in Annex A.' },
      { title: 'PCI DSS', desc: 'Log review and retention for systems in card data environments.' },
    ],
  },
  terms: [
    { t: 'SIEM', d: 'Security information and event management: central collection, analysis and storage of security logs.' },
    { t: 'UEBA', d: 'User and entity behaviour analytics: finding activity that differs from a person’s or system’s normal pattern.' },
    { t: 'Correlation', d: 'Linking events from different systems that belong to the same activity.' },
    { t: 'Use case', d: 'A specific threat the SIEM should detect, with its data, rule and response.' },
    { t: 'EPS', d: 'Events per second, a common way to size a SIEM.' },
    { t: 'False positive', d: 'An alert about activity that turns out to be harmless.' },
  ],
  faqs: [
    { q: 'What is a next-gen SIEM?', a: 'It is a modern SIEM that adds behaviour analytics, AI correlation, threat intelligence, automated response and flexible storage to traditional log collection and reporting.' },
    { q: 'Does XDR replace SIEM?', a: 'Not for most organisations. XDR is strong at detecting and responding within its connected products. A SIEM also takes in any log, keeps it for compliance and supports custom detections. Raptor Eye includes both.' },
    { q: 'How many log sources do you support?', a: 'Raptor Eye supports more than 50 log source types, including operating systems, firewalls, cloud platforms, databases, Microsoft 365 and industrial systems. We confirm your list during discovery.' },
    { q: 'Can the SIEM be hosted in Saudi Arabia?', a: 'Yes. Raptor Eye can run on your premises, in the cloud, as a hybrid or on virtual infrastructure, and in-Kingdom hosting is available for data residency needs.' },
    { q: 'How long should we keep logs?', a: 'It depends on your regulator, sector and investigation needs. Many organisations keep recent logs quickly searchable and older ones in cheaper storage. We set the periods with your compliance team.' },
    { q: 'How do you reduce false positives?', a: 'We baseline normal activity, add asset and user context, tune rules with your feedback and have analysts verify alerts before they are passed to you.' },
    { q: 'What affects the cost of a SIEM?', a: 'Mainly data volume, retention period, number of sources and whether we run it for you. Filtering low-value logs before storage can lower the volume considerably.' },
  ],
};
