// /services/retainer
export default {
  slug: 'retainer',
  navLabel: 'Services Retainer',
  metaTitle: 'Incident Response & Cybersecurity Retainer | AbSol',
  metaDescription: 'A cybersecurity services retainer gives you experts on call. Agree on response terms in advance and use your days for testing, advice, training or emergencies.',
  keywords: ['incident response retainer', 'cybersecurity retainer', 'security services retainer', 'IR retainer Saudi Arabia', 'on-call cybersecurity experts'],
  eyebrow: 'Services · Professional Services',
  title: 'Services retainer:',
  titleAccent: 'experts on call',
  lead: 'Have the contract, contacts and access ready before you need them.',
  intro: 'A retainer reserves time with our responders, testers and consultants. Use it for an emergency, or spend it on work that makes an emergency less likely.',
  hero: {
    kind: 'meters', title: 'Your retainer this year', alt: 'Bars showing how retainer days were used for a penetration test, an exercise and advice, with days still reserved',
    items: [{ t: 'Penetration test', pct: 40, s: 'ok', tag: 'Used' }, { t: 'Table-top exercise', pct: 15, s: 'ok', tag: 'Used' }, { t: 'Cloud advice', pct: 10, s: 'med', tag: 'Planned' }, { t: 'Held for emergencies', pct: 35, s: 'high', tag: 'Reserved' }],
  },
  what: {
    title: 'What is a *cybersecurity retainer?*',
    paragraphs: [
      'A cybersecurity retainer is an agreement for a set number of days or hours of expert time during the year. Terms, prices, contacts and response expectations are settled in advance, so nobody has to negotiate in the middle of a crisis.',
      'Unlike an insurance policy, a retainer can be useful in a quiet year. Time that is not needed for an incident can go into testing, training, exercises or advice, as set out in your agreement.',
    ],
    points: [
      { title: 'Ready', desc: 'Contract, NDA and access arranged beforehand.' },
      { title: 'Familiar', desc: 'We already know your systems and your people.' },
      { title: 'Flexible', desc: 'Move days between services as needs change.' },
      { title: 'Predictable', desc: 'An annual cost that fits into a budget.' },
    ],
  },
  why: {
    title: 'What a crisis looks like *without one*',
    sub: 'The first day is often lost on paperwork.',
    items: [
      { title: 'Searching for help at night', desc: 'You compare unknown companies while systems are down and every hour costs money.' },
      { title: 'Legal and purchasing delays', desc: 'Contracts, confidentiality terms and supplier registration can take days.' },
      { title: 'A slow start', desc: 'New responders need network drawings, contacts and accounts before they can do anything useful.' },
    ],
  },
  features: {
    title: 'One agreement, *many uses*',
    sub: 'Choose the balance that suits your organisation.',
    items: [
      {
        title: 'Priority incident support',
        desc: 'You receive a contact route for emergencies and a response time written into the agreement. Our team joins your call, helps to contain the incident and begins the investigation.',
        points: ['Agreed response times for remote and on-site help', 'Named contacts on both sides', 'Extra days at a price fixed in advance'],
        link: { label: 'About incident response', href: '/services/incident-response' },
        visual: { kind: 'playbook', title: 'Emergency under a retainer', items: [{ t: 'You call the agreed number', type: 'trigger' }, { t: 'Responder joins your bridge call', type: 'action' }, { t: 'Access opened as prepared', type: 'action' }, { t: 'You approve the containment steps', type: 'approval' }, { t: 'Investigation under way', type: 'done' }] },
      },
      {
        title: 'Readiness onboarding',
        desc: 'In the first weeks we prepare for the bad day. We collect diagrams and contacts, check that logs are kept long enough, test remote access and review your incident plan.',
        points: ['Contact list and escalation steps', 'Log and backup check', 'Access method tested in advance'],
        visual: { kind: 'policy', title: 'Ready to respond', items: [{ t: 'Emergency contacts confirmed', tag: 'Done', s: 'ok' }, { t: 'Remote access tested', tag: 'Done', s: 'ok' }, { t: 'Logs kept for 90 days', tag: 'Improve', s: 'med' }, { t: 'Out-of-hours approver named', on: false, tag: 'Missing', s: 'high' }] },
      },
      {
        title: 'Proactive services',
        desc: 'Use planned days for work that lowers risk: a penetration test, a configuration review, phishing exercises or a workshop. We suggest a yearly plan and adjust it with you each quarter.',
        points: ['VAPT and retesting', 'Table-top and technical exercises', 'Policy, cloud and architecture reviews'],
        link: { label: 'About cybersecurity consulting', href: '/services/cybersecurity-consulting' },
        visual: { kind: 'timeline', title: 'Example year', items: [{ time: 'Q1', t: 'Onboarding and incident plan review', s: 'ok' }, { time: 'Q2', t: 'Penetration test of public systems', s: 'ok' }, { time: 'Q3', t: 'Ransomware exercise with management', s: 'med' }, { time: 'Q4', t: 'Retest and plan for next year', s: 'info' }] },
      },
      {
        title: 'Regular contact',
        desc: 'A short call each quarter keeps the relationship useful. We share relevant threats, review open actions and check what has changed in your environment.',
        points: ['Threat update for your sector', 'Balance of days and next steps', 'One consultant who knows your history'],
        link: { label: 'About threat intelligence', href: '/cybersecurity-services/threat-intelligence' },
        visual: { kind: 'chat', title: 'Quarterly review', items: [{ who: 'Consultant', t: 'You opened a new branch in Jeddah. Shall we add it to the incident plan?' }, { who: 'IT manager', me: true, t: 'Yes, and please move two days to a phishing exercise.' }], result: [{ t: 'Plan updated', s: 'ok' }, { t: '2 days moved', s: 'info' }] },
      },
    ],
  },
  steps: {
    title: 'Start in *five simple steps*',
    items: [
      { title: 'Discuss', desc: 'Your risks, team, working hours and obligations.' },
      { title: 'Choose', desc: 'Number of days, services and response times.' },
      { title: 'Sign', desc: 'One agreement and one NDA for the year.' },
      { title: 'Prepare', desc: 'Onboarding, contacts, access and log check.' },
      { title: 'Use it', desc: 'Planned work each quarter, help whenever needed.' },
    ],
  },
  deliverables: {
    title: 'Included in *every retainer*',
    listTitle: 'From the first month',
    list: ['Emergency contact route', 'Written response terms', 'Onboarding workshop', 'Incident plan review', 'Annual service plan', 'Quarterly review call', 'Record of days used', 'Fixed rates for extra time'],
    cards: [
      { title: 'Terms without surprises', desc: 'The agreement states how days are counted, what happens to unused time and how extra work is approved.' },
      { title: 'Easy to extend', desc: 'Add monitoring, a compliance project or a second site under the same relationship.' },
    ],
  },
  useCases: {
    title: 'Who benefits *most?*',
    items: [
      { title: 'Organisations without a security team', desc: 'One phone number for every security question.' },
      { title: 'Regulated companies', desc: 'Show that incident support is arranged and tested.' },
      { title: 'Companies with cyber insurance', desc: 'Check whether your insurer accepts your chosen responder.' },
      { title: 'Teams that need extra skills', desc: 'Bring in forensics or cloud experts when needed.' },
      { title: 'Businesses that never stop', desc: 'Factories, hospitals and online shops where downtime hurts.' },
      { title: 'Growing groups', desc: 'One agreement that covers several subsidiaries.' },
    ],
  },
  compare: {
    title: 'With and without *a retainer*',
    cols: ['', 'No retainer', 'Services retainer'],
    rows: [
      ['Finding help', 'During the crisis', 'Already arranged'],
      ['Response time', 'Depends on availability', 'Written into the agreement'],
      ['Contract and NDA', 'Negotiated under pressure', 'Signed in advance'],
      ['Knowledge of your systems', 'Starts from zero', 'Collected during onboarding'],
      ['Value in a quiet year', 'None', 'Testing, training and advice'],
      ['Cost', 'Unknown', 'Planned, with fixed rates for extra time'],
    ],
  },
  delivery: {
    title: 'Services you *can use*',
    text: 'Your days can be used for most of our professional services. These are the most common choices.',
    items: [
      { type: 'Service', title: 'Incident response', desc: 'Containment, investigation and recovery.', href: '/services/incident-response' },
      { type: 'Service', title: 'VAPT', desc: 'Testing of applications, networks, cloud and APIs.', href: '/vapt' },
      { type: 'Service', title: 'Cybersecurity consulting', desc: 'Assessments, strategy and exercises.', href: '/services/cybersecurity-consulting' },
      { type: 'Service', title: 'Security awareness and training', desc: 'Phishing simulations and staff sessions.', href: '/cybersecurity-services/security-awareness-training' },
    ],
  },
  faqs: [
    { q: 'How many days do we need?', a: 'It depends on your size and risk. A smaller company may begin with a few days for onboarding and one exercise, plus a reserve. We suggest a number after a short discussion.' },
    { q: 'What happens to unused days?', a: 'The idea is that nothing is wasted. We plan proactive work during the year, and the rules for any remaining time are written into your agreement before you sign.' },
    { q: 'What response time do you guarantee?', a: 'Response times are agreed with you and written into the contract, because they depend on location, working hours and the type of support you choose.' },
    { q: 'Is a retainer the same as a managed SOC?', a: 'No. A SOC watches your systems every day and raises alerts. A retainer gives you expert time when you ask for it. Many organisations use both.' },
    { q: 'Does it replace cyber insurance?', a: 'No. Insurance covers certain costs. A retainer provides people who do the work. Ask your insurer whether they need to approve the response company.' },
    { q: 'Can we use it outside Saudi Arabia?', a: 'Remote support can cover your international offices. For on-site work abroad we agree on the locations and terms in advance.' },
  ],
};
