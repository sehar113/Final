// /solutions/cross-domain-attack-protection
export default {
  slug: 'cross-domain-attack-protection',
  navLabel: 'Cross-Domain Attack Protection',
  metaTitle: 'Cross-Domain Attack Protection: Identity to Cloud | AbSol',
  metaDescription: 'Attackers move between email, identity, devices and cloud. Connect the signals, see the whole attack and stop it early with XDR and 24/7 analysts.',
  keywords: ['cross-domain attacks', 'lateral movement detection', 'XDR', 'identity threat detection', 'hybrid cloud attack', 'attack correlation'],
  eyebrow: 'Solutions · Defend with AI',
  title: 'Cross-domain attacks:',
  titleAccent: 'see the whole path',
  lead: 'An odd login, a small download, a new cloud key. Alone they look harmless. Together they are an attack.',
  intro: 'We connect the signals from email, identity, devices, network and cloud, so an intruder cannot hide in the gaps between your tools or your teams.',
  hero: {
    kind: 'graph', title: 'One attack, five systems', alt: 'Attack path from a phishing email through a login, a laptop and a cloud key to stored data',
    path: ['Email', 'User login', 'Laptop', 'Cloud key', 'Storage'], side: ['Chat', 'VPN', 'HR system', 'Backup'],
  },
  what: {
    title: 'What is a *cross-domain attack?*',
    paragraphs: [
      'A cross-domain attack moves through several parts of your environment. It may begin with an email, continue with a stolen login, use a laptop for a short time and finish in a cloud account. Each step can look like normal work to the tool that sees it.',
      'Protection means looking at these steps as one story. For that you need shared data, rules that link events across systems and analysts who understand all of them.',
    ],
    points: [
      { title: 'Email', desc: 'The first contact or a fake sign-in page.' },
      { title: 'Identity', desc: 'Stolen passwords, tokens and approvals.' },
      { title: 'Devices', desc: 'Laptops, servers and phones used as a step.' },
      { title: 'Cloud', desc: 'Keys, storage and business applications.' },
    ],
  },
  why: {
    title: 'Why separate tools *miss it*',
    sub: 'Attackers know where one team’s responsibility ends and another’s begins.',
    items: [
      { title: 'No malware to find', desc: 'With a valid login, attackers use the same tools as your administrators. Antivirus has nothing to block.' },
      { title: 'Each alert looks small', desc: 'The email team sees one message, the cloud team sees one new key. Neither knows about the other.' },
      { title: 'Different names for one person', desc: 'A user may appear as an email address, a login name and a cloud ID. Without matching, the events never meet.' },
    ],
  },
  features: {
    title: 'Close the gaps *between systems*',
    sub: 'Keep your existing products and connect them where possible.',
    items: [
      {
        title: 'One timeline from all sources',
        desc: 'Raptor Eye collects events from email, directories, endpoints, network and cloud, converts them to one format and matches users and devices. An investigation starts with the full story.',
        points: ['Users, devices and cloud IDs matched', '50+ types of log source', 'Search across months of history'],
        link: { label: 'About next-gen SIEM', href: '/platform/next-gen-siem' },
        visual: { kind: 'timeline', title: 'One incident, one timeline', items: [{ time: '08:51', t: 'Email: link to a fake sign-in page', s: 'med' }, { time: '08:58', t: 'Identity: login from a new country', s: 'high' }, { time: '09:07', t: 'Mail: hidden forwarding rule', s: 'high' }, { time: '09:22', t: 'Cloud: new access key created', s: 'high' }, { time: '09:24', t: 'Response: key and session removed', s: 'ok' }] },
      },
      {
        title: 'Identity at the centre',
        desc: 'Most cross-domain attacks use a real account. We watch for unusual sign-ins, stolen sessions, new administrator rights and risky app approvals, and tighten the rules that allow them.',
        points: ['Sign-in risk by device, place and behaviour', 'Service accounts and API keys included', 'Fast reset of sessions as well as passwords'],
        link: { label: 'About identity security', href: '/platform/identity-security' },
        visual: { kind: 'alerts', title: 'Identity signals', items: [{ t: 'Impossible travel', note: 'Riyadh, then abroad in 12 minutes', s: 'high', tag: 'High' }, { t: 'New app reads all mail', note: 'Approved by one user', s: 'high', tag: 'High' }, { t: 'Old service account used', note: 'First time in 200 days', s: 'med', tag: 'Medium' }, { t: 'Password changed', note: 'By the user, in the office', s: 'ok', tag: 'Normal' }] },
      },
      {
        title: 'Barriers between zones',
        desc: 'We make movement difficult. Network segments, separate administrator accounts and limited cloud roles mean that one lost laptop does not open the rest of the company.',
        points: ['Segments for servers, users and guests', 'No shared administrator between office and cloud', 'Just-in-time access for sensitive tasks'],
        visual: { kind: 'policy', title: 'Rules between zones', items: [{ t: 'User laptop to file server', tag: 'Allowed', s: 'ok' }, { t: 'User laptop to backup server', on: false, tag: 'Blocked', s: 'high' }, { t: 'Office admin to cloud admin', on: false, tag: 'Separated', s: 'high' }, { t: 'Supplier to one machine', tag: '4 hours only', s: 'med' }] },
      },
      {
        title: 'Joined-up response',
        desc: 'If only the laptop is cleaned, the attacker still has the cloud key. Our playbooks act on every affected system in the right order, with approval where the business could be disturbed.',
        points: ['Actions on device, account, mail and cloud', '24/7 analysts who confirm the case', 'Check for remaining access after the response'],
        link: { label: 'About agentic SOAR', href: '/platform/agentic-soar' },
        visual: { kind: 'playbook', title: 'Close every door', items: [{ t: 'Linked incident confirmed', type: 'trigger' }, { t: 'End all sessions of the user', type: 'action' }, { t: 'Isolate the laptop', type: 'action' }, { t: 'Remove cloud key in production', type: 'approval' }, { t: 'No remaining access found', type: 'done' }] },
      },
    ],
  },
  steps: {
    title: 'From separate alerts to *one defence*',
    items: [
      { title: 'Map', desc: 'Systems, tools, owners and blind spots.' },
      { title: 'Connect', desc: 'Bring the key sources together.' },
      { title: 'Match', desc: 'Link users, devices and cloud identities.' },
      { title: 'Rehearse', desc: 'Test a cross-domain attack safely.' },
      { title: 'Operate', desc: 'Monitor and respond around the clock.' },
    ],
  },
  useCases: {
    title: 'Attack paths *we look for*',
    items: [
      { title: 'Phishing to cloud data', desc: 'A stolen login leads to shared files.' },
      { title: 'Laptop to domain control', desc: 'A saved password opens the central directory.' },
      { title: 'Supplier to server', desc: 'A maintenance account is used outside its hours.' },
      { title: 'Office network to factory', desc: 'An intruder crosses from IT into OT.' },
      { title: 'App approval to mailbox', desc: 'A harmful app gains permission to read mail.' },
      { title: 'Developer key to production', desc: 'A key in a code store opens the live system.' },
    ],
  },
  compare: {
    title: 'Separate views *vs a connected view*',
    cols: ['', 'Separate tools', 'Connected protection'],
    rows: [
      ['First sign', 'Several unrelated alerts', 'One incident with a story'],
      ['Finding the start', 'Manual search in many consoles', 'Timeline built automatically'],
      ['User identity', 'Different in each tool', 'Matched to one person'],
      ['Response', 'One system at a time', 'All affected systems, in order'],
      ['Remaining access', 'Easy to overlook', 'Checked before closing'],
    ],
  },
  delivery: {
    title: 'The pieces *that make it work*',
    text: 'Start with identity and email, the usual entrance, then add devices, network and cloud.',
    items: [
      { type: 'Raptor Eye', title: 'XDR, SIEM and SOAR', desc: 'Correlation and response across domains.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Analysts who follow an attack from start to finish.', href: '/soc-management' },
      { type: 'Platform', title: 'Cloud security', desc: 'Keys, roles and workloads under watch.', href: '/platform/cloud-security' },
      { type: 'Solution', title: 'Agentic adversary emulation', desc: 'Test whether the connected view works.', href: '/solutions/agentic-adversary-emulation' },
    ],
  },
  terms: [
    { t: 'Lateral movement', d: 'Moving from the first compromised system to others.' },
    { t: 'XDR', d: 'Extended detection and response across devices, identity, email, network and cloud.' },
    { t: 'Session token', d: 'A small file that keeps you signed in. If stolen, it can bypass the password.' },
    { t: 'Segmentation', d: 'Dividing a network so that systems reach only what they need.' },
  ],
  faqs: [
    { q: 'What is an example of a cross-domain attack?', a: 'A user enters a password on a fake page. The attacker signs in to email, approves a harmful app, finds a cloud key in a message and copies stored data. Four systems are involved and no malware is needed.' },
    { q: 'Do we need to replace our current security tools?', a: 'Usually not. We connect what you have to one platform and recommend changes only for the important gaps.' },
    { q: 'Is MFA enough to stop these attacks?', a: 'MFA stops many attacks, but some steal the session after sign-in or trick the user into approving it. Use phishing-resistant methods for sensitive accounts and monitor sessions.' },
    { q: 'What is the difference between XDR and SIEM?', a: 'SIEM collects and searches logs from almost any source. XDR focuses on detection and response across key security layers. Raptor Eye includes both.' },
    { q: 'Which sources should we connect first?', a: 'Begin with identity, email and endpoints. Then add firewalls, cloud accounts and critical business applications.' },
    { q: 'Can this include our factory or OT network?', a: 'Yes. Raptor Eye can read industrial traffic passively. See our XIoT security page for details.' },
  ],
};
