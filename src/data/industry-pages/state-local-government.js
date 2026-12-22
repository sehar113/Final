// /solutions/state-local-government
export default {
  slug: 'state-local-government',
  navLabel: 'State & Local Government',
  quoteLabel: 'local government security',
  metaTitle: 'State & Local Government Cybersecurity | AbSol',
  metaDescription: 'Cybersecurity for regions, cities and municipalities. Keep local services running, protect resident data and make the most of a small IT team and budget.',
  keywords: ['state and local government cybersecurity', 'municipality cybersecurity', 'smart city security', 'local government ransomware', 'city cybersecurity services'],
  eyebrow: 'Solutions · State & Local Government',
  title: 'State and local government:',
  titleAccent: 'services that stay open',
  lead: 'Permits, water, traffic and payments all depend on systems that must not stop.',
  intro: 'We help regions, cities and municipalities to protect a wide mix of systems with a small team: shared monitoring, strong basics and support when something goes wrong.',
  hero: { kind: 'radar', title: 'City systems on the internet', alt: 'Radar of municipal systems found on the internet, two of them needing urgent attention', items: [{ t: 'Traffic camera login page', s: 'high' }, { t: 'Old permit system', s: 'high' }, { t: 'Library Wi-Fi portal', s: 'med' }, { t: 'Resident portal', s: 'ok' }, { t: 'Payment service', s: 'ok' }] },
  what: {
    title: 'Many services, *one small team*',
    paragraphs: [
      'A city runs more kinds of technology than most companies: payment desks, building permits, water pumps, traffic lights, schools and emergency services. Often only a few people look after all of it.',
      'Criminals know that an interrupted public service creates pressure to pay. Our approach is to protect the most essential services first and to share resources between departments wherever possible.',
    ],
    points: [
      { title: 'Essential first', desc: 'Services ranked by their effect on residents.' }, { title: 'Shared', desc: 'One platform for several departments or towns.' }, { title: 'Separate', desc: 'Each department sees only its own data.' }, { title: 'Practical', desc: 'Plans that fit public budgets.' },
    ],
  },
  why: { title: 'Pressures on *local government*', items: [
    { title: 'Ransomware', desc: 'Attackers expect a city to pay quickly when residents cannot get permits, pay bills or receive support.' },
    { title: 'Connected city systems', desc: 'Cameras, sensors and pumps are installed by different contractors and rarely updated.' },
    { title: 'Limited people and money', desc: 'Security competes with roads and schools, so each measure has to prove its value.' },
  ] },
  features: { title: 'Protection that *can be shared*', items: [
    { title: 'Shared monitoring', desc: 'Raptor Eye supports separate tenants. A region can offer monitoring to several towns while each one keeps its own data, users and reports.', points: ['24/7 analysts for all members', 'Costs shared between departments', 'Local IT stays in control'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'flow', title: 'One SOC, several towns', left: ['City hall', 'Water', 'Schools', 'Small towns'], center: 'Shared SOC', does: ['Separate data', '24/7'], right: ['Local IT', 'Region CISO', 'Emergency plan'], hot: 'Water' } },
    { title: 'Smart city and utility systems', desc: 'We find connected devices, separate them from the office network and watch their traffic without disturbing them. New projects receive security requirements before the tender is published.', points: ['Inventory of cameras, sensors and controllers', 'Network zones and safe remote access', 'Security clauses for suppliers'], link: { label: 'About XIoT security', href: '/platform/xiot-security' }, visual: { kind: 'graph', title: 'Unwanted route to the pumps', path: ['Camera', 'City Wi-Fi', 'Office PC', 'Control room', 'Pumps'], side: ['Traffic', 'Permits', 'Email', 'Backup'] } },
    { title: 'Continuity and recovery', desc: 'We plan how essential services continue on paper or on spare systems, test backups and practise with department heads. When a crisis comes, everybody knows their role.', points: ['Priority list of public services', 'Restore tests with real data volumes', 'Exercise with leadership and communications'], link: { label: 'About ransomware protection', href: '/solutions/ransomware-protection' }, visual: { kind: 'meters', title: 'Time to restore', items: [{ t: 'Emergency calls', pct: 98, s: 'ok', tag: 'No outage' }, { t: 'Water control', pct: 85, s: 'ok', tag: '2 hours' }, { t: 'Payments', pct: 55, s: 'med', tag: '1 day' }, { t: 'Building permits', pct: 20, s: 'high', tag: '6 days' }] } },
    { title: 'Safer accounts in every department', desc: 'Shared passwords at counters and forgotten accounts are common in local government. We introduce simple, strong sign-in and connect accounts to HR, so that joiners, movers and leavers are handled correctly.', points: ['MFA that also works for field and counter staff', 'Accounts closed on the last working day', 'Separate accounts for administration tasks'], link: { label: 'About identity security', href: '/platform/identity-security' }, visual: { kind: 'alerts', title: 'Account review', items: [{ t: '37 accounts of former staff', note: 'Three departments', s: 'high', tag: 'Close' }, { t: 'One password for the front desk', note: 'Permit office', s: 'med', tag: 'Replace' }, { t: 'MFA for finance', note: 'All users', s: 'ok', tag: 'Done' }] } },
  ] },
  steps: { title: 'A plan for *public budgets*', items: [
    { title: 'List', desc: 'Services, systems, suppliers and owners.' }, { title: 'Rank', desc: 'What residents need most.' }, { title: 'Secure', desc: 'Accounts, exposed systems and backups.' }, { title: 'Share', desc: 'Joint monitoring and training.' }, { title: 'Practise', desc: 'An exercise every year.' },
  ] },
  useCases: { title: 'Services we *help protect*', items: [
    { title: 'Permits and licences', desc: 'Applications, plans and personal files.' }, { title: 'Water and waste', desc: 'Pumps, treatment and control rooms.' }, { title: 'Traffic and parking', desc: 'Signals, cameras and payment machines.' }, { title: 'Payments and fines', desc: 'Card data and financial records.' }, { title: 'Schools and libraries', desc: 'Many users and shared devices.' }, { title: 'Emergency services', desc: 'Communication and coordination systems.' },
  ] },
  delivery: { title: 'First steps *with real effect*', text: 'A short assessment often shows improvements that cost little.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'Rank the services and their risks.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'Services retainer', desc: 'Incident help agreed in advance.', href: '/services/retainer' }, { type: 'Service', title: 'Security awareness and training', desc: 'For office staff, field teams and managers.', href: '/cybersecurity-services/security-awareness-training' }, { type: 'Raptor Eye', title: 'Multi-tenant platform', desc: 'Separate environments in one installation.', href: '/services/raptor-eye' },
  ] },
  compliance: { title: 'Common *requirements*', sub: 'The rules depend on the country and the service. We help you find out which ones apply.', items: [
    { title: 'NCA ECC', desc: 'Applies to Saudi government entities.' }, { title: 'PDPL', desc: 'Resident data needs a purpose, protection and time limits.' }, { title: 'PCI DSS', desc: 'For card payments at counters, online and in parking machines.' }, { title: 'CIS Controls and NIST CSF', desc: 'Widely used by US states, counties and cities as a practical guide.' },
  ] },
  faqs: [
    { q: 'Why do attackers target cities?', a: 'Because services are visible, systems are varied and security teams are small. An outage quickly affects many people, which increases the pressure to pay.' },
    { q: 'Can several municipalities share one service?', a: 'Yes. Our platform keeps the data, users and reports of each member separate while the monitoring team and the cost are shared.' },
    { q: 'How do we protect old systems that cannot be replaced yet?', a: 'Separate them from the rest of the network, allow access only through a controlled computer, monitor the traffic and plan a replacement date.' },
    { q: 'Our IT department has three people. What is realistic?', a: 'Focus on MFA, exposed systems, backups and an emergency plan. Let a managed service watch the alerts, so your team can look after residents.' },
    { q: 'How should we secure a smart city project?', a: 'Put the requirements into the tender: updates, unique passwords, separate networks, logs and an end-of-support date. Adding them later costs much more.' },
    { q: 'What is the difference between this page and Federal Government?', a: 'That page is for ministries and national agencies. This one covers regions, cities and municipalities, which have wider services and smaller teams.' },
  ],
};
