// /solutions/election-security
export default {
  slug: 'election-security',
  navLabel: 'Election Security',
  quoteLabel: 'election security',
  metaTitle: 'Election Security Services for Public Bodies | AbSol',
  metaDescription: 'Election security for public bodies: protect voter registers, results websites and staff accounts, spot fake pages early and practise for election day.',
  keywords: ['election security', 'election cybersecurity', 'voter registration security', 'election website protection', 'election tabletop exercise', 'DDoS protection for elections'],
  eyebrow: 'Solutions · Election Security',
  title: 'Election security',
  titleAccent: 'that protects confidence',
  lead: 'An election has a fixed date. Its systems have to be ready, tested and watched before that day comes.',
  intro: 'We help election authorities and the public bodies around them to secure registers, websites, staff accounts and communication, and to practise their response. The work is technical and strictly neutral.',
  hero: { kind: 'timeline', title: 'Results night', alt: 'Timeline of results night in which a traffic flood and a fake results page are handled', items: [{ time: '20:00', t: 'Polls close, monitoring team doubled', s: 'info' }, { time: '20:18', t: 'Traffic flood against the results website', s: 'high' }, { time: '20:21', t: 'Filter active, website available', s: 'ok' }, { time: '20:47', t: 'Fake results page found, takedown requested', s: 'med' }] },
  what: {
    title: 'Systems, people *and public trust*',
    paragraphs: [
      'Election technology is more than voting equipment. Registers, candidate lists, staff mailboxes, transport plans and results websites all matter, and many of them are ordinary IT systems with ordinary weaknesses.',
      'Even a small incident can create doubt. That is why we protect the systems and also prepare clear evidence and communication, so that officials can explain what happened and what did not.',
    ],
    points: [
      { title: 'Neutral', desc: 'We protect the process and never take sides.' }, { title: 'On time', desc: 'Planned backwards from election day.' }, { title: 'Provable', desc: 'Logs and records kept for later review.' }, { title: 'Practised', desc: 'Exercises for IT, officials and press teams.' },
    ],
  },
  why: { title: 'What can *go wrong*', items: [
    { title: 'Attacks on availability', desc: 'A flood of traffic can take a register or results page offline at the very moment when everybody looks at it.' },
    { title: 'Stolen staff accounts', desc: 'Phishing messages sent to election workers can open the door to lists, schedules and internal mail.' },
    { title: 'Fake websites and messages', desc: 'Copies of official pages spread wrong dates, places or results.' },
  ] },
  features: { title: 'Support before, during *and after*', items: [
    { title: 'Tests well before the date', desc: 'We examine websites, registers, networks and suppliers early enough to fix what we find. After an agreed date, changes are frozen and only urgent fixes are allowed.', points: ['Testing of public portals and registration systems', 'Load tests agreed with your hosting provider', 'Retest before the change freeze'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'meters', title: 'Readiness', items: [{ t: 'Voter register', pct: 100, s: 'ok', tag: 'Retested' }, { t: 'Results website', pct: 80, s: 'ok', tag: 'Load test done' }, { t: 'Staff accounts', pct: 65, s: 'med', tag: 'MFA rollout' }, { t: 'Suppliers', pct: 35, s: 'high', tag: '3 open' }] } },
    { title: 'Monitoring during the critical days', desc: 'Our SOC watches the agreed systems with more people on duty. Contacts, thresholds and decisions are defined in advance, so no time is lost at night.', points: ['Direct line between SOC and election office', 'Known routes to hosting and network providers', 'Regular status reports for officials'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'flow', title: 'Election operations room', left: ['Register', 'Results website', 'Staff email', 'Hotline'], center: 'Operations room', does: ['24/7', 'One log'], right: ['Officials', 'Hosting provider', 'Press team'], hot: 'Results website' } },
    { title: 'Detection of impersonation', desc: 'We look for new domains, copied pages and false accounts that imitate the authority. Your team decides on the public answer, and we collect the evidence for a takedown request.', points: ['Watch for lookalike domains', 'Screenshots and technical records', 'Takedown requests to providers'], link: { label: 'About threat intelligence', href: '/cybersecurity-services/threat-intelligence' }, visual: { kind: 'browser', title: 'Copied page', url: 'election-results-live.example', heading: 'Official results', lines: [{ k: 'Domain age', v: '2 days' }, { k: 'Logo', v: 'Copied' }, { k: 'Data', v: 'Not official' }], notice: 'Reported to the hosting provider', chips: ['Evidence saved', 'Press team informed'] } },
    { title: 'Exercises for everyone involved', desc: 'We rehearse difficult situations with IT, officials, the press team and hosting partners: a website outage, a leaked list, a false report on results night. Each exercise ends with a short list of improvements.', points: ['Realistic scenarios in Arabic or English', 'Prepared statements and clear approval steps', 'Contact list tested before the critical days'], link: { label: 'About cybersecurity consulting', href: '/services/cybersecurity-consulting' }, visual: { kind: 'playbook', title: 'Exercise: website offline', items: [{ t: 'Results page does not load', type: 'trigger' }, { t: 'Switch to the backup page', type: 'action' }, { t: 'Approve the public statement', type: 'approval' }, { t: 'Inform partners and media', type: 'action' }, { t: 'Note the lessons', type: 'done' }] } },
  ] },
  steps: { title: 'A calendar *that ends on time*', items: [
    { title: 'Months before', desc: 'Map systems, suppliers and responsibilities.' }, { title: 'Test', desc: 'Find and fix weaknesses.' }, { title: 'Practise', desc: 'Exercise outages, leaks and false reports.' }, { title: 'Watch', desc: 'Extra monitoring in the critical days.' }, { title: 'Review', desc: 'Secure the records and note the lessons.' },
  ] },
  useCases: { title: 'What we *help to protect*', items: [
    { title: 'Voter registers', desc: 'Correct data, limited access and full logs.' }, { title: 'Results websites', desc: 'Able to handle peaks and attacks.' }, { title: 'Staff email', desc: 'MFA, training and quick reporting.' }, { title: 'Temporary workers', desc: 'Accounts with little access and an end date.' }, { title: 'Office networks', desc: 'Sensitive systems kept separate.' }, { title: 'Suppliers', desc: 'Security checks and emergency contacts.' },
  ] },
  delivery: { title: 'Suitable *first steps*', text: 'Start early. A review several months before the date leaves enough time for changes.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'All election systems and suppliers in one view.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'Services retainer', desc: 'Response support reserved for the critical period.', href: '/services/retainer' }, { type: 'Service', title: 'Awareness training', desc: 'Short sessions for permanent and temporary staff.', href: '/cybersecurity-services/security-awareness-training' }, { type: 'Solution', title: 'State and local government', desc: 'Protection for the offices behind the election.', href: '/solutions/state-local-government' },
  ] },
  compliance: { title: 'Rules and *references*', sub: 'National election law always comes first. We work within the instructions of the responsible authority.', items: [
    { title: 'National election law', desc: 'Defines systems, approvals, records and who may have access.' }, { title: 'Data protection law', desc: 'Voter data needs a clear purpose, strong protection and limits.' }, { title: 'NIST CSF and CIS Controls', desc: 'Practical guides that also suit election offices.' },
  ] },
  faqs: [
    { q: 'What is election security?', a: 'It is the protection of the systems, data, people and information used to run an election. It includes registers, websites, staff accounts, equipment, suppliers and official communication.' },
    { q: 'Do you test or certify voting machines?', a: 'Certification belongs to the authorised national bodies. We focus on the IT around the election, such as networks, websites, accounts and processes.' },
    { q: 'How early should we begin?', a: 'Six months or more is comfortable. With less time, we start with staff accounts, public websites, backups and an emergency plan.' },
    { q: 'Can you stop false information?', a: 'We can find technical impersonation, such as fake websites and accounts, and collect evidence. We do not judge political opinions, and the public answer is yours.' },
    { q: 'Do you work for parties or candidates?', a: 'This service is for public bodies that organise elections. Neutrality is a condition of our work.' },
    { q: 'What happens after the election?', a: 'We help to preserve logs, close temporary accounts and write a report with lessons for the next election.' },
  ],
};
