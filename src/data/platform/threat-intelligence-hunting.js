// /platform/threat-intelligence-hunting (focus: threat hunting; the intelligence service is /cybersecurity-services/threat-intelligence)

export default {
  slug: 'threat-intelligence-hunting',
  navLabel: 'Threat Intelligence & Hunting',
  metaTitle: 'Threat Hunting & Threat Intelligence Platform | AbSol',
  metaDescription: 'Threat hunting and intelligence from Absolute Solutions: know who targets your sector, search for hidden attackers and turn each finding into new detections.',
  keywords: ['threat hunting', 'threat hunting services', 'cyber threat intelligence', 'proactive threat hunting', 'MITRE ATT&CK', 'indicators of compromise', 'dark web monitoring', 'brand protection'],
  eyebrow: 'Platform · Threat Intelligence & Hunting',
  title: 'Threat hunting led by',
  titleAccent: 'real intelligence',
  lead: 'Learn who may target you, then go and check whether they are already inside.',
  intro: 'Alerts catch what the rules expect. Hunters look for the rest. We combine global, community and internal threat intelligence with analysts who search your data for quiet signs of an intruder.',
  hero: {
    kind: 'radar', title: 'Threat watch', alt: 'Radar view of threats relevant to an organisation, with lookalike domains and leaked passwords highlighted',
    items: [{ t: 'Lookalike domain registered', s: 'high' }, { t: 'Staff password in a leak', s: 'high' }, { t: 'New phishing kit in your sector', s: 'med' }, { t: 'Exploit released for your VPN model', s: 'med' }, { t: 'Scan from a known research group', s: 'info' }],
  },
  what: {
    title: 'What are threat intelligence *and threat hunting?*',
    paragraphs: [
      'Cyber threat intelligence is verified, analysed information about attackers: who they are, what they want, which techniques they use and which signs they leave. Good intelligence is specific enough to change a decision, such as what to patch first or which domain to block.',
      'Threat hunting is the active search for attackers who have avoided your existing alerts. A hunter starts with a question, for example “If someone were stealing passwords here, what would we see?”, and then tests it in the logs. Intelligence suggests where to look, and hunting shows whether the threat is real in your environment.',
    ],
    points: [
      { title: 'Strategic', desc: 'Trends and risks for management and planning.' },
      { title: 'Tactical', desc: 'Attacker techniques, mapped to MITRE ATT&CK.' },
      { title: 'Operational', desc: 'Details of current campaigns against your sector.' },
      { title: 'Technical', desc: 'Domains, addresses and file hashes for immediate detection.' },
    ],
  },
  why: {
    title: 'Why waiting for an alert *is risky*',
    sub: 'Silence in the console may mean that all is well. It may also mean that nobody has looked.',
    items: [
      { title: 'Careful attackers blend in', desc: 'They use valid accounts and normal admin tools, work slowly and avoid actions that trigger rules.' },
      { title: 'Raw feeds overwhelm', desc: 'Millions of indicators with no context create more noise. Relevance to your sector and systems is what counts.' },
      { title: 'Your name is a target too', desc: 'Fake domains, false social profiles and leaked passwords harm customers before anything touches your network.' },
    ],
  },
  features: {
    title: 'Know more, *find it sooner*',
    sub: 'Four activities that feed each other.',
    items: [
      {
        title: 'Intelligence that fits your organisation',
        desc: 'We begin with your sector, country, technology and suppliers, then collect from global feeds, communities and our own investigations. You receive short advisories that say what happened, whether it affects you and what to do.',
        points: ['More than a million indicators checked in Raptor Eye', 'Sharing through MISP and YARA rules', 'Advisories rated by relevance to you'],
        link: { label: 'Threat intelligence service', href: '/cybersecurity-services/threat-intelligence' },
        visual: { kind: 'alerts', title: 'Advisories this week', items: [
          { t: 'Active exploitation of a VPN flaw', note: 'You use this product', s: 'high', tag: 'Act today' },
          { t: 'Phishing with fake courier notices', note: 'Arabic text, retail sector', s: 'med', tag: 'Warn staff' },
          { t: 'Malware aimed at Linux servers', note: 'Indicators added to SIEM', s: 'med', tag: 'Monitoring' },
          { t: 'Flaw in software you do not use', note: 'No action needed', s: 'ok', tag: 'For information' },
        ] },
      },
      {
        title: 'Hypothesis-driven threat hunting',
        desc: 'Each hunt has a clear question, a data source and an end. Hunters look at rare processes, unusual connections, dormant accounts that wake up and tools that do not belong, then confirm or close each lead.',
        points: ['Hunts based on ATT&CK techniques and current campaigns', 'Endpoint, identity, network and cloud data', 'Written result, even when nothing is found'],
        visual: { kind: 'timeline', title: 'Hunt: hidden remote access', items: [
          { time: 'Step 1', t: 'Question: is an unapproved remote tool in use?', s: 'info' },
          { time: 'Step 2', t: 'Search all devices for known remote tools', s: 'info' },
          { time: 'Step 3', t: 'One found on a warehouse PC, no request on record', s: 'high' },
          { time: 'Step 4', t: 'Confirmed: installed by an old supplier', s: 'med' },
          { time: 'Step 5', t: 'Removed, and a new detection added', s: 'ok' },
        ] },
      },
      {
        title: 'Look-back checks on past activity',
        desc: 'News of an attack often arrives weeks after it began. When a new indicator appears, Raptor Eye searches stored logs as well as live data, so you can tell whether you were affected before the warning came out.',
        points: ['Old logs searched automatically for new indicators', 'First and last contact shown for each match', 'Clear answer for management: affected or not'],
        visual: { kind: 'search', title: 'Look-back: newly reported domain', query: 'dns = "update-check.example" last 90 days', bars: [4, 4, 5, 4, 4, 38, 4, 5, 42, 4, 4, 36, 5, 4], hotBars: [5, 8, 11], items: [
          { t: 'First contact 46 days ago', note: '1 device', s: 'high' }, { t: 'Repeats every 14 days', note: 'Possible beacon', s: 'high' }, { t: 'No large uploads found', note: 'Checked', s: 'ok' },
        ] },
      },
      {
        title: 'Brand and exposure monitoring',
        desc: 'Criminals copy logos, register similar domains and sell stolen passwords. We look for signs that your name or accounts are being misused, and help you request removal or force a reset.',
        points: ['Lookalike domains and fake websites', 'False social profiles and mobile apps', 'Company passwords found in leaked data'],
        visual: { kind: 'flow', title: 'From outside signal to action', left: ['Fake domain', 'Leaked login', 'Fake profile'], center: 'Analyst check', does: ['Verify', 'Rate', 'Act'], right: ['Takedown request', 'Password reset', 'Staff warning'], hot: 'Fake domain' },
      },
    ],
  },
  steps: {
    title: 'The hunting cycle, *step by step*',
    items: [
      { title: 'Ask', desc: 'Form a question from intelligence, a recent incident or a gap in detection.' },
      { title: 'Search', desc: 'Query endpoint, identity, network and cloud data for supporting signs.' },
      { title: 'Confirm', desc: 'Separate harmless oddities from real threats, with help from your IT team.' },
      { title: 'Act', desc: 'Contain what is found and trace its origin.' },
      { title: 'Improve', desc: 'Turn the method into an automatic detection, and move to the next question.' },
    ],
  },
  useCases: {
    title: 'Good reasons *to start a hunt*',
    items: [
      { title: 'After a breach at a partner', desc: 'Check whether the attacker used the connection to reach you.' },
      { title: 'A critical flaw is announced', desc: 'Find out whether it was used against you before you patched it.' },
      { title: 'Before a merger', desc: 'Look for intruders before two networks are joined.' },
      { title: 'High-risk periods', desc: 'Raise attention during major events, holidays or product launches.' },
      { title: 'After an incident', desc: 'Confirm that the attacker is really gone and left no way back.' },
      { title: 'Protecting your brand', desc: 'Find fake sites that collect your customers’ details.' },
    ],
  },
  compare: {
    title: 'Intelligence vs hunting *vs detection*',
    sub: 'Each answers a different question, and each improves the others.',
    cols: ['', 'Threat intelligence', 'Threat hunting', 'Threat detection'],
    rows: [
      ['Question', 'Who might attack us, and how?', 'Is someone already here unseen?', 'Did a known sign just appear?'],
      ['Started by', 'Outside events and research', 'A person with a hypothesis', 'A rule or model'],
      ['Runs', 'Continuously, with regular reports', 'In planned hunts or after an event', 'All the time'],
      ['Result', 'Advisories, indicators, priorities', 'Findings and new detections', 'Alerts'],
      ['Needs', 'Good sources and analysis', 'Skilled people and rich logs', 'Tuned rules and coverage'],
    ],
  },
  delivery: {
    title: 'Hunters, feeds and data *in one team*',
    text: 'Hunting works best next to the SOC, because hunters and monitoring analysts share data, context and results.',
    items: [
      { type: 'Raptor Eye', title: 'Threat intelligence, XDR and brand protection', desc: 'Indicator matching, look-back scans and lookalike domain monitoring.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Threat intelligence', desc: 'Regular briefings and advisories shaped to your sector and suppliers.', href: '/cybersecurity-services/threat-intelligence' },
      { type: 'Service', title: 'SOC management', desc: 'Monitoring with threat hunting by experienced analysts.', href: '/soc-management' },
      { type: 'Service', title: 'Incident response and forensics', desc: 'Immediate support when a hunt finds an active intruder.', href: '/cybersecurity-services/digital-forensics-incident-response' },
    ],
  },
  compliance: {
    title: 'Where frameworks *ask for it*',
    items: [
      { title: 'NCA ECC', desc: 'Supports the controls on incident and threat management, including the use of threat intelligence.' },
      { title: 'SAMA CSF', desc: 'Supports threat management expectations for financial institutions.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Threat intelligence is a control in its own right (Annex A 5.7).' },
      { title: 'MITRE ATT&CK', desc: 'Common language for techniques, coverage and hunt reports.' },
    ],
  },
  terms: [
    { t: 'IOC', d: 'Indicator of compromise: a sign of an attack, such as a file hash, domain or address.' },
    { t: 'TTPs', d: 'Tactics, techniques and procedures: how an attacker behaves. They are harder to change than an address.' },
    { t: 'MITRE ATT&CK', d: 'A public knowledge base of attacker techniques seen in real incidents.' },
    { t: 'Beaconing', d: 'Regular, small connections from an infected device to an attacker’s server.' },
    { t: 'Dwell time', d: 'How long an attacker stays in a network before being found.' },
    { t: 'YARA', d: 'A rule format for recognising malware by patterns in files or memory.' },
  ],
  faqs: [
    { q: 'What is the difference between threat intelligence and threat hunting?', a: 'Threat intelligence tells you about attackers and their methods. Threat hunting uses that knowledge to search your own systems for signs that they have already got in.' },
    { q: 'How is threat hunting different from monitoring?', a: 'Monitoring reacts to alerts. Hunting starts without one. A person forms a question and searches for evidence that automated rules may have missed.' },
    { q: 'How often should we run threat hunts?', a: 'Many organisations begin with a monthly or quarterly hunt, plus extra ones after major threat news. With a managed SOC, hunting can be part of regular operations.' },
    { q: 'What data do you need for a hunt?', a: 'Endpoint, sign-in, DNS and firewall logs give a strong start. Cloud and email logs widen the view. Around 90 days of history makes a hunt far more useful.' },
    { q: 'What if a hunt finds nothing?', a: 'That is still a useful result. It shows which techniques were checked, often reveals missing logs and usually leads to better detections.' },
    { q: 'Do you monitor the dark web?', a: 'We look for leaked company credentials and mentions of your organisation in sources available to us. No provider can see everything, so this works best together with strong MFA and monitoring.' },
    { q: 'Can a small company benefit from threat intelligence?', a: 'Yes, if it is filtered. A small company needs a few relevant warnings with clear actions and not a raw feed. A managed service does the filtering for you.' },
  ],
};
