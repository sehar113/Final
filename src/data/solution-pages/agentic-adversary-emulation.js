// /solutions/agentic-adversary-emulation
export default {
  slug: 'agentic-adversary-emulation',
  navLabel: 'Agentic Adversary Emulation',
  quoteLabel: 'adversary emulation',
  metaTitle: 'Adversary Emulation & AI Red Teaming Exercises | AbSol',
  metaDescription: 'See how your defences cope with realistic attacks. AI-assisted adversary emulation run by human testers, mapped to MITRE ATT&CK, with fixes and a retest.',
  keywords: ['adversary emulation', 'agentic red teaming', 'red team exercise', 'purple team', 'breach and attack simulation', 'MITRE ATT&CK testing'],
  eyebrow: 'Solutions · Defend with AI',
  title: 'Adversary emulation:',
  titleAccent: 'rehearse the real attack',
  lead: 'Find out what your team would see, and what it would miss, before it matters.',
  intro: 'Our testers copy the methods of real attackers in your environment, under strict rules. AI agents help to plan and repeat the steps. People stay in charge from beginning to end.',
  hero: {
    kind: 'timeline', title: 'Exercise: day one', alt: 'Timeline of an emulated attack showing which steps were detected by the defending team and which were missed',
    items: [{ time: '09:05', t: 'Test email opened: detected', s: 'ok' }, { time: '09:40', t: 'Password copied from browser: missed', s: 'high' }, { time: '10:15', t: 'Login to file server: missed', s: 'high' }, { time: '11:30', t: 'New admin account: detected late', s: 'med' }, { time: '12:10', t: 'Data copy attempt: blocked', s: 'ok' }],
  },
  what: {
    title: 'What is *adversary emulation?*',
    paragraphs: [
      'Adversary emulation is a controlled exercise in which a security team repeats the known techniques of real attackers. It shows whether your tools, people and processes notice the attack and stop it.',
      'In agentic emulation, AI agents support the testers. They suggest the next step from what has been found, prepare variations and document everything. This allows more scenarios in the same time. Every action still follows a plan that a person has approved.',
    ],
    points: [
      { title: 'Realistic', desc: 'Based on threats to your sector and region.' },
      { title: 'Controlled', desc: 'Written rules, contacts and a stop signal.' },
      { title: 'Cooperative', desc: 'Your defenders learn during the exercise.' },
      { title: 'Measured', desc: 'Each step is recorded as detected, blocked or missed.' },
    ],
  },
  why: {
    title: 'Why test *the defenders?*',
    sub: 'A list of vulnerabilities does not tell you whether anyone would notice an intruder.',
    items: [
      { title: 'Tools are not always switched on', desc: 'A product can be installed and still send its alerts to an empty mailbox. Only a test shows this.' },
      { title: 'Alerts are not the same as action', desc: 'An alarm at night helps only if someone sees it, understands it and may act on it.' },
      { title: 'Attack methods change', desc: 'Rules written two years ago may not recognise the techniques in use today.' },
    ],
  },
  features: {
    title: 'Choose the *right exercise*',
    sub: 'From a one-day check to a full red team project.',
    items: [
      {
        title: 'Threat-based planning',
        desc: 'We begin with the question of who might attack you and what they want. Threat intelligence and the MITRE ATT&CK framework turn the answer into a test plan with clear goals.',
        points: ['Scenarios for your sector', 'Goals such as “reach the payment system”', 'Systems that must not be touched'],
        link: { label: 'About threat intelligence', href: '/cybersecurity-services/threat-intelligence' },
        visual: { kind: 'graph', title: 'Planned route', path: ['Email', 'Laptop', 'Stolen login', 'File server', 'Goal'], side: ['VPN', 'Website', 'Backup', 'Cloud'] },
      },
      {
        title: 'AI-assisted execution',
        desc: 'Agents help to analyse findings, propose paths and repeat techniques with small changes. They run inside a fence: approved targets, approved actions, limited speed and a complete log.',
        points: ['A tester approves risky steps', 'Harmless test files in place of real malware', 'Stop button available to both sides'],
        visual: { kind: 'policy', title: 'Rules for the test agent', items: [{ t: 'Read-only discovery', tag: 'Allowed', s: 'ok' }, { t: 'Use of a found password', tag: 'Tester approves', s: 'med' }, { t: 'Contact with production database', tag: 'Tester approves', s: 'med' }, { t: 'Delete or encrypt data', on: false, tag: 'Never', s: 'high' }] },
      },
      {
        title: 'Purple team sessions',
        desc: 'Attackers and defenders sit together. We run one technique, look at what the SOC sees, improve the rule and run it again. Your team leaves with better detections on the same day.',
        points: ['Direct learning for analysts', 'New and improved detection rules', 'Suitable for in-house and managed SOCs'],
        link: { label: 'About agentic SOC transformation', href: '/solutions/agentic-soc-transformation' },
        visual: { kind: 'alerts', title: 'Technique by technique', items: [{ t: 'Password copied from memory', note: 'Rule written, second try detected', s: 'ok', tag: 'Fixed' }, { t: 'Remote command tool', note: 'Alert arrived after 40 minutes', s: 'med', tag: 'Improve' }, { t: 'Scheduled task added', note: 'Log source missing', s: 'high', tag: 'Gap' }, { t: 'Test file downloaded', note: 'Blocked by endpoint', s: 'ok', tag: 'Good' }] },
      },
      {
        title: 'Results and retest',
        desc: 'You receive a map of what was seen, blocked and missed, with fixes in order of value. After the changes we repeat the missed steps to prove the improvement.',
        points: ['ATT&CK coverage before and after', 'Story of the attack for leadership', 'Retest of every missed step'],
        visual: { kind: 'meters', title: 'Steps detected', items: [{ t: 'First run', pct: 42, s: 'high', tag: '42%' }, { t: 'After rule changes', pct: 71, s: 'med', tag: '71%' }, { t: 'Retest', pct: 88, s: 'ok', tag: '88%' }] },
      },
    ],
  },
  steps: {
    title: 'How an *exercise runs*',
    items: [
      { title: 'Agree', desc: 'Goals, limits, dates, contacts and legal approval.' },
      { title: 'Plan', desc: 'Choose attackers, techniques and measures.' },
      { title: 'Execute', desc: 'Carry out the steps and record the times.' },
      { title: 'Review', desc: 'Compare both sides’ notes and find the gaps.' },
      { title: 'Improve', desc: 'Fix, retest and plan the next scenario.' },
    ],
  },
  useCases: {
    title: 'Good moments for *an exercise*',
    items: [
      { title: 'After building a SOC', desc: 'Prove that monitoring works in practice.' },
      { title: 'After regular penetration tests', desc: 'Move from finding holes to testing the response.' },
      { title: 'Before choosing a provider', desc: 'Compare detection quality with real techniques.' },
      { title: 'After a change of tools', desc: 'Confirm that nothing was lost in the move.' },
      { title: 'For leadership', desc: 'Show the risk as a story and not as a table.' },
      { title: 'For ransomware readiness', desc: 'Rehearse the steps before encryption starts.' },
    ],
  },
  compare: {
    title: 'Penetration test, red team *or emulation?*',
    cols: ['', 'Penetration test', 'Red team', 'Adversary emulation'],
    rows: [
      ['Question', 'What can be broken into?', 'Can a goal be reached unseen?', 'Do we detect known attacker methods?'],
      ['Defenders know', 'Usually', 'Only a few people', 'Often, and they take part'],
      ['Scope', 'Agreed systems', 'Whole organisation', 'Selected techniques'],
      ['Result', 'List of weaknesses', 'Attack story', 'Detection coverage and better rules'],
      ['Best for', 'Every organisation', 'Mature teams', 'Teams with monitoring in place'],
    ],
  },
  delivery: {
    title: 'What we *bring to the exercise*',
    text: 'Testers, analysts and platform engineers from one company work on both sides of the table.',
    items: [
      { type: 'Service', title: 'VAPT', desc: 'The right first step if you have never been tested.', href: '/vapt' },
      { type: 'Service', title: 'Cybersecurity consulting', desc: 'Table-top exercises for management.', href: '/services/cybersecurity-consulting' },
      { type: 'Raptor Eye', title: 'Detection platform', desc: 'See the test steps in SIEM and XDR and tune the rules.', href: '/services/raptor-eye' },
      { type: 'Project', title: 'Tailored red team exercise', desc: 'Scope, rules and scenarios agreed with you in writing.' },
    ],
  },
  terms: [
    { t: 'Red team', d: 'Testers who act as the attacker.' },
    { t: 'Blue team', d: 'The people who defend and monitor.' },
    { t: 'Purple team', d: 'Both sides working together to improve detection.' },
    { t: 'MITRE ATT&CK', d: 'A public knowledge base of real attacker tactics and techniques.' },
  ],
  faqs: [
    { q: 'Is adversary emulation safe for live systems?', a: 'It is planned to be. We agree on limits, avoid destructive actions, use harmless test files and keep a direct line to your team. The most sensitive systems can be excluded or tested in a copy.' },
    { q: 'Does an AI agent attack our network on its own?', a: 'No. Agents help with planning, analysis and repeated steps inside approved limits. A human tester supervises them and approves risky actions.' },
    { q: 'We have never had a penetration test. Should we start here?', a: 'Start with VAPT, because it finds the open doors. Emulation is most useful once you have monitoring and the basics in place.' },
    { q: 'Should we tell our SOC about the exercise?', a: 'It depends on the goal. For learning, tell them and work together. To measure real reactions, only a few managers know. We help you to choose.' },
    { q: 'How often should we run an exercise?', a: 'Once a year is a good start for many organisations, with smaller purple team sessions in between and after major changes.' },
    { q: 'Do we need written permission?', a: 'Yes. An authorised person signs the scope and the rules before any testing. If systems belong to a cloud or hosting provider, their rules must be respected too.' },
  ],
};
