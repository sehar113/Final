// /services/frontier-ai-readiness-resilience
export default {
  slug: 'frontier-ai-readiness-resilience',
  navLabel: 'Frontier AI Readiness and Resilience Service',
  quoteLabel: 'frontier AI readiness',
  metaTitle: 'Frontier AI Readiness & Resilience Assessment | AbSol',
  metaDescription: 'Can your defences cope with AI-driven attacks? A readiness assessment of exposure, patch speed, identity and recovery, with a clear plan to close the gaps.',
  keywords: ['frontier AI readiness', 'frontier AI cybersecurity', 'AI-driven attacks', 'AI cyber resilience assessment', 'AI threat readiness', 'cyber resilience Saudi Arabia'],
  eyebrow: 'Services · AI Security',
  title: 'Frontier AI readiness:',
  titleAccent: 'prepare for faster attacks',
  lead: 'AI helps attackers find and chain weaknesses in less time. Find out whether your defences can keep up.',
  intro: 'We measure how exposed you are, how quickly you fix problems and how well you would recover. Then we help you close the gaps, starting with the ones an automated attacker would reach first.',
  hero: {
    kind: 'meters', title: 'Readiness by area', alt: 'Bars showing readiness for AI-driven attacks, with patch speed and legacy systems needing the most work',
    items: [{ t: 'Internet-facing systems known', pct: 78, s: 'ok', tag: 'Good' }, { t: 'Strong sign-in for administrators', pct: 64, s: 'med', tag: 'Partial' }, { t: 'Tested backups', pct: 55, s: 'med', tag: 'Partial' }, { t: 'Speed of urgent patches', pct: 32, s: 'high', tag: 'Weak' }, { t: 'Unsupported systems removed', pct: 24, s: 'high', tag: 'Weak' }],
  },
  what: {
    title: 'What is *frontier AI readiness?*',
    paragraphs: [
      'Frontier AI means the most capable AI models available at a given time. Security agencies now warn that these models have become much better at finding software weaknesses, combining them and writing the code to use them. Work that once took a skilled team weeks can take far less.',
      'Readiness means your basics hold up at that speed. In December 2026 the UK’s National Cyber Security Centre said the advice itself is not new, but the urgency is. It told organisations to treat risk assessments from 2025 or earlier as probably out of date. This service gives you a current one.',
    ],
    points: [
      { title: 'Exposure', desc: 'What an automated attacker can see and reach today.' },
      { title: 'Speed', desc: 'How long you take to notice, decide and fix.' },
      { title: 'Containment', desc: 'How far an intruder could move after one mistake.' },
      { title: 'Recovery', desc: 'Whether you could rebuild from clean, tested backups.' },
    ],
  },
  why: {
    title: 'What AI changes *for defenders*',
    sub: 'The weaknesses are familiar. The time you have to fix them is shorter.',
    items: [
      { title: 'Less time to patch', desc: 'Once a flaw is public, AI can help turn it into a working attack quickly. A monthly patch cycle leaves a long gap for exposed systems.' },
      { title: 'Small gaps get combined', desc: 'An old server, a shared password and a flat network look minor on separate lists. Automated tools are good at joining them into one route.' },
      { title: 'More attackers can take part', desc: 'Tasks that needed specialist skill are easier with AI, so smaller organisations can expect more capable attacks than before.' },
    ],
  },
  features: {
    title: 'An assessment that *ends in action*',
    sub: 'Four parts, each with findings, owners and dates.',
    items: [
      {
        title: 'Edge and exposure review',
        desc: 'We map everything you have on the internet and ask one question of each item: does it need to be there? Whatever stays must have an owner, updates, strong sign-in and monitoring.',
        points: ['Domains, addresses, cloud services and remote access', 'Unknown and unowned systems found', 'A list of services to remove, protect or patch'],
        link: { label: 'About exposure management', href: '/platform/exposure-management' },
        visual: { kind: 'alerts', title: 'Edge review: decisions', items: [
          { t: 'Old supplier portal', note: 'No owner, not used since last year', s: 'high', tag: 'Remove' },
          { t: 'Remote desktop gateway', note: 'Reachable by anyone', s: 'high', tag: 'Restrict' },
          { t: 'VPN appliance', note: 'Two updates behind', s: 'med', tag: 'Patch' },
          { t: 'Customer website', note: 'Owned, updated and monitored', s: 'ok', tag: 'Keep' },
        ] },
      },
      {
        title: 'Response speed test',
        desc: 'We take a recent critical vulnerability and follow it through your organisation, from the first notice to a confirmed fix. The delays are rarely technical. They are usually approvals, missing owners and unclear change windows.',
        points: ['A timed walk-through with your real team', 'An emergency patch process that people agree to', 'Targets for exposed, internal and isolated systems'],
        visual: { kind: 'timeline', title: 'One urgent patch, step by step', items: [
          { time: '09:00', t: 'Vendor publishes the update', s: 'info' }, { time: '15:30', t: 'IT team sees the notice', s: 'med' }, { time: 'Day 2', t: 'Owner of the server identified', s: 'high' }, { time: 'Day 5', t: 'Change approved', s: 'high' }, { time: 'Day 6', t: 'Patched and confirmed', s: 'ok' },
        ] },
      },
      {
        title: 'Attack path and identity review',
        desc: 'Assume one laptop or account is lost. We trace how far that would take an attacker, then recommend the few changes that block most routes: separate administrator accounts, phishing-resistant sign-in and network segmentation.',
        points: ['Paths from an ordinary user to critical systems', 'Administrator, service and supplier accounts', 'Legacy systems that need to be separated'],
        link: { label: 'About identity security', href: '/platform/identity-security' },
        visual: { kind: 'graph', title: 'From one laptop to the core', path: ['Laptop', 'Old file server', 'Service account', 'Admin console', 'Core data'], side: ['Email', 'Printer', 'Backup', 'Cloud'] },
      },
      {
        title: 'Recovery and exercise',
        desc: 'We check that backups are separate, complete and restorable. Then we run a table-top exercise built on a fast-moving attack, so managers practise decisions with very little time and incomplete facts.',
        points: ['Restore test for the systems that matter most', 'Scenario based on your own environment', 'A short list of decisions to agree in advance'],
        visual: { kind: 'playbook', title: 'Exercise: first two hours', items: [{ t: 'Several alerts at the same time', type: 'trigger' }, { t: 'Isolate affected devices', type: 'action' }, { t: 'AI summary of what is known', type: 'ai' }, { t: 'Take the portal offline?', type: 'approval' }, { t: 'Restore from clean backup', type: 'done' }] },
      },
    ],
  },
  steps: {
    title: 'From first call to *retest*',
    items: [
      { title: 'Scope', desc: 'Agree on the business services, sites and systems to include.' },
      { title: 'Discover', desc: 'Map exposure, review settings and collect existing reports.' },
      { title: 'Test', desc: 'Time your response, trace attack paths and restore a backup.' },
      { title: 'Plan', desc: 'Rank the gaps and agree on owners, dates and quick wins.' },
      { title: 'Confirm', desc: 'Retest the fixes and update the readiness picture.' },
    ],
  },
  deliverables: {
    title: 'Clear for the board, *useful for IT*',
    listTitle: 'Your readiness pack',
    list: ['Readiness summary by area', 'Map of internet-facing assets', 'Ranked list of gaps', 'Attack path diagrams', 'Emergency patch process', 'Exercise report', '30, 60 and 90-day plan', 'Retest results'],
    cards: [
      { title: 'A briefing for leadership', desc: 'What has changed, what it means for your organisation and which decisions are needed, in plain language.' },
      { title: 'A working session with IT', desc: 'We go through each finding with the people who will fix it, so nothing is left unclear.' },
    ],
  },
  useCases: {
    title: 'Good reasons to *start now*',
    items: [
      { title: 'The board is asking about AI threats', desc: 'Give an answer based on your own systems instead of headlines.' },
      { title: 'Your last risk assessment is old', desc: 'Review risks that were accepted when attacks moved more slowly.' },
      { title: 'You run systems that cannot be patched', desc: 'Decide what to replace, separate or watch more closely.' },
      { title: 'Patching takes weeks', desc: 'Find out where the time goes and build a faster route for urgent fixes.' },
      { title: 'A regulator or client wants evidence', desc: 'Show that you have considered AI-driven threats and acted on them.' },
      { title: 'You are planning next year’s budget', desc: 'Spend first on the changes that remove the most risk.' },
    ],
  },
  delivery: {
    title: 'After the assessment, *help is close by*',
    text: 'You can take the plan and carry it out yourself. If you want support, the same company can test, monitor and respond.',
    items: [
      { type: 'Service', title: 'VAPT', desc: 'Regular testing of internet-facing and internal systems.', href: '/vapt' },
      { type: 'Service', title: 'SOC management', desc: 'Round-the-clock monitoring for signs of compromise.', href: '/soc-management' },
      { type: 'Raptor Eye', title: 'Patch, identity and network modules', desc: 'Faster updates, stronger access control and one place to investigate.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'AI Vulnerability Remediation Program', desc: 'Ongoing help to work through the findings.', href: '/services/ai-vulnerability-remediation' },
    ],
  },
  terms: [
    { t: 'Frontier AI', d: 'The most capable general AI models available at a given time.' },
    { t: 'Attack chaining', d: 'Combining several small weaknesses to reach a bigger goal.' },
    { t: 'Phishing-resistant sign-in', d: 'Passkeys and security keys, which cannot be typed into a fake website.' },
    { t: 'Table-top exercise', d: 'A guided discussion in which a team works through a pretend incident.' },
  ],
  faqs: [
    { q: 'Is this service about attacks on our own AI systems?', a: 'No. It looks at how ready you are for attackers who use AI. If you build or use AI and want it tested, see our AI Security Services.' },
    { q: 'Are AI-driven attacks already happening?', a: 'Criminals use AI today for phishing, research and code. Government agencies such as the UK NCSC have warned that the newest models can also find and combine weaknesses, and that similar abilities will become more widely available.' },
    { q: 'Do we need to buy AI tools to be ready?', a: 'Not at first. The biggest improvements normally come from removing unnecessary exposure, patching faster, protecting administrator accounts and testing backups.' },
    { q: 'How long does the assessment take?', a: 'It depends on the number of sites and systems. We agree on the timetable with you during scoping, before any work begins.' },
    { q: 'How is it different from a penetration test?', a: 'A penetration test shows whether specific systems can be broken into. A readiness assessment also looks at your speed, decisions, legacy systems and recovery. The two work well together.' },
    { q: 'Can you help us carry out the plan?', a: 'Yes. Our consultants can support your team with fixes, monitoring and retesting, or you can use the plan with your own staff or another supplier.' },
  ],
};
