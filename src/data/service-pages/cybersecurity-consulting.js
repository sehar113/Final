// /services/cybersecurity-consulting
export default {
  slug: 'cybersecurity-consulting',
  navLabel: 'Cybersecurity Consulting',
  metaTitle: 'Cybersecurity Consulting Services in Riyadh | AbSol',
  metaDescription: 'Cybersecurity consulting for Saudi organisations: maturity assessment, strategy, architecture review, exercises and advisory support from Riyadh consultants.',
  keywords: ['cybersecurity consulting', 'cybersecurity consulting Riyadh', 'cybersecurity consultant Saudi Arabia', 'security maturity assessment', 'cybersecurity strategy', 'virtual CISO'],
  eyebrow: 'Services · Professional Services',
  title: 'Cybersecurity consulting',
  titleAccent: 'with a clear next step',
  lead: 'Know where you stand, decide what matters and get it done.',
  intro: 'Our consultants look at your people, processes and technology, then build a plan that fits your budget. You receive advice you can use next week, not a shelf of theory.',
  hero: {
    kind: 'meters', title: 'Security maturity', alt: 'Bars comparing security areas, with monitoring and supplier risk rated lowest',
    items: [{ t: 'Governance', pct: 70, s: 'ok', tag: 'Level 3 to 4' }, { t: 'Identity and access', pct: 58, s: 'med', tag: 'Level 3' }, { t: 'Protection', pct: 62, s: 'med', tag: 'Level 3' }, { t: 'Monitoring', pct: 34, s: 'high', tag: 'Level 2' }, { t: 'Supplier risk', pct: 20, s: 'high', tag: 'Level 1' }],
  },
  what: {
    title: 'What does a *cybersecurity consultant* do?',
    paragraphs: [
      'A cybersecurity consultant gives you an outside view. They compare your security with your risks and obligations, explain the gaps and help you choose the order in which to close them.',
      'Good consulting is practical. It respects the systems you already own, the size of your team and the way your business makes money. It also says when something is good enough.',
    ],
    points: [
      { title: 'Assess', desc: 'Current controls, real risks and legal obligations.' },
      { title: 'Design', desc: 'Strategy, architecture, policies and roles.' },
      { title: 'Practise', desc: 'Exercises that test decisions and technology.' },
      { title: 'Support', desc: 'A senior adviser when you have no full-time CISO.' },
    ],
  },
  why: {
    title: 'When security spending *misses the target*',
    sub: 'Many organisations own good tools and still have serious gaps.',
    items: [
      { title: 'Tools before priorities', desc: 'Products are bought after a news story or a sales meeting. Basic risks, such as shared administrator passwords, stay open.' },
      { title: 'Several rules at once', desc: 'NCA, SAMA, PDPL and client contracts overlap. Without a common view, teams answer the same question four times.' },
      { title: 'No one with enough time', desc: 'The IT manager is also the security manager. Daily support always comes first.' },
    ],
  },
  features: {
    title: 'Consulting services *we offer*',
    sub: 'Take one as a short project or combine them over a year.',
    items: [
      {
        title: 'Security maturity assessment',
        desc: 'Through interviews, documents and technical samples we rate each area of your programme. The result shows your level today, a sensible target and the distance between them.',
        points: ['Based on NIST CSF 2.0, ISO 27001 or NCA ECC', 'Interviews with business teams as well as IT', 'Ratings supported by evidence'],
        link: { label: 'About risk assessment', href: '/cybersecurity-services/risk-assessment' },
        visual: { kind: 'layers', title: 'Maturity levels', items: [{ t: 'Improving', note: 'Measured and adjusted', s: 'info' }, { t: 'Managed', note: 'Your target in 18 months', s: 'ok' }, { t: 'Defined', note: 'Written and followed', s: 'med' }, { t: 'You are here', note: 'Done, but not consistently', s: 'high' }] },
      },
      {
        title: 'Strategy and roadmap',
        desc: 'We turn the gaps into a plan of 12 to 36 months. Each project has a purpose, an owner, an estimated cost and the risk it reduces, so leadership can approve it with confidence.',
        points: ['Quick wins for the first 90 days', 'Budget options at different levels', 'A one-page summary for the board'],
        visual: { kind: 'timeline', title: 'Roadmap extract', items: [{ time: 'Q1', t: 'Strong sign-in for all administrators', s: 'high' }, { time: 'Q2', t: 'Central monitoring of key systems', s: 'med' }, { time: 'Q3', t: 'Supplier access review', s: 'med' }, { time: 'Q4', t: 'Recovery exercise with management', s: 'ok' }] },
      },
      {
        title: 'Architecture and technical review',
        desc: 'Our engineers review networks, cloud accounts, directory services and remote access. We look for simple changes with a large effect, such as separating backups or removing old trust relationships.',
        points: ['Network segmentation and remote access', 'Active Directory, Entra ID and Microsoft 365', 'AWS, Azure and Google Cloud set-up'],
        link: { label: 'About cloud security services', href: '/cybersecurity-services/cloud-security-services' },
        visual: { kind: 'alerts', title: 'Architecture findings', items: [{ t: 'Backups use the main domain login', note: 'Separate this week', s: 'high', tag: 'High' }, { t: 'Flat network between branches', note: 'Segment in stages', s: 'med', tag: 'Medium' }, { t: 'Old trust to a closed subsidiary', note: 'Remove', s: 'med', tag: 'Medium' }, { t: 'Cloud logging enabled', note: 'No action', s: 'ok', tag: 'Good' }] },
      },
      {
        title: 'Exercises and advisory support',
        desc: 'A table-top exercise lets leaders practise a crisis in a meeting room. A technical exercise checks whether your team sees and stops a simulated attack. For ongoing needs, a senior consultant can act as your part-time security adviser.',
        points: ['Exercises for management, IT and communications', 'Red and blue team sessions', 'Virtual CISO days each month'],
        link: { label: 'About adversary emulation', href: '/solutions/agentic-adversary-emulation' },
        visual: { kind: 'chat', title: 'Table-top exercise', items: [{ who: 'Facilitator', t: 'It is Thursday evening. A journalist asks about a leak of customer data. What do you say?' }, { who: 'Communications', me: true, t: 'We confirm that we are investigating. Who approves the text?' }], result: [{ t: 'No approver named', s: 'high' }, { t: 'Contact list up to date', s: 'ok' }] },
      },
    ],
  },
  steps: {
    title: 'A typical *consulting project*',
    items: [
      { title: 'Listen', desc: 'Your goals, worries, projects and obligations.' },
      { title: 'Review', desc: 'Interviews, documents and technical checks.' },
      { title: 'Discuss', desc: 'Share early findings so there are no surprises.' },
      { title: 'Recommend', desc: 'A ranked plan with effort and cost ranges.' },
      { title: 'Support', desc: 'Help with delivery and a progress check later.' },
    ],
  },
  deliverables: {
    title: 'Documents people *actually use*',
    listTitle: 'Depending on the project',
    list: ['Maturity report', 'Risk register', 'Security strategy', 'Roadmap with costs', 'Architecture diagrams', 'Policies and standards', 'Exercise report', 'Board presentation'],
    cards: [
      { title: 'Plain language', desc: 'Reports explain what a finding means for the business before they explain the technology.' },
      { title: 'Vendor-neutral advice', desc: 'We tell you when a tool you own is good enough, and when a process change is better than a purchase.' },
    ],
  },
  useCases: {
    title: 'Moments when advice *pays off*',
    items: [
      { title: 'New head of IT or security', desc: 'Get an independent starting point in the first months.' },
      { title: 'Before a large investment', desc: 'Check that the project solves the right problem.' },
      { title: 'After an incident', desc: 'Fix the causes and rebuild trust.' },
      { title: 'New rules apply to you', desc: 'Understand what NCA, SAMA or PDPL requires in practice.' },
      { title: 'Merger or acquisition', desc: 'Know the risks before you connect networks.' },
      { title: 'A client asks hard questions', desc: 'Answer security questionnaires with facts.' },
    ],
  },
  compare: {
    title: 'Which form of advice *suits you?*',
    cols: ['', 'Single project', 'Virtual CISO', 'Full-time CISO'],
    rows: [
      ['Best for', 'One clear question', 'Growing organisations', 'Large or regulated organisations'],
      ['Commitment', 'Weeks', 'Agreed days each month', 'Permanent role'],
      ['Strength', 'Fast and focused', 'Continuity at lower cost', 'Always present, deep knowledge'],
      ['Limit', 'Ends with the report', 'Limited days', 'Cost and hiring time'],
    ],
  },
  delivery: {
    title: 'Advice connected *to real work*',
    text: 'Our consultants sit next to testers and SOC analysts, so recommendations reflect what attackers do today.',
    items: [
      { type: 'Service', title: 'Risk assessment', desc: 'Rank cyber risks in business terms.', href: '/cybersecurity-services/risk-assessment' },
      { type: 'Service', title: 'Compliance and GRC', desc: 'Policies, controls and audit preparation.', href: '/cybersecurity-services/governance-risk-compliance' },
      { type: 'Service', title: 'VAPT', desc: 'Test whether the controls work.', href: '/vapt' },
      { type: 'Service', title: 'Services retainer', desc: 'Reserve consulting days through the year.', href: '/services/retainer' },
    ],
  },
  compliance: {
    title: 'Frameworks we *can use*',
    items: [
      { title: 'NCA ECC-2:2024', desc: 'Essential controls for Saudi government bodies and critical infrastructure.' },
      { title: 'SAMA CSF', desc: 'The framework for banks, insurers and finance companies.' },
      { title: 'NIST CSF 2.0', desc: 'Govern, Identify, Protect, Detect, Respond and Recover.' },
      { title: 'ISO/IEC 27001:2022', desc: 'An information security management system that can be certified.' },
    ],
  },
  faqs: [
    { q: 'What does a cybersecurity consulting project cost?', a: 'It depends on the size of the organisation, the number of sites and the depth of the review. After a short call we send a written scope and a price, so you know the cost before you decide.' },
    { q: 'Do you work with small companies?', a: 'Yes. For smaller companies we use a shorter assessment that focuses on accounts, email, backups, devices and suppliers.' },
    { q: 'What is a virtual CISO?', a: 'A senior security adviser who works with you for an agreed number of days each month. They guide priorities, attend management meetings and support audits, without the cost of a full-time hire.' },
    { q: 'Will you recommend your own products?', a: 'Only when they fit, and we say clearly that they are ours. You are free to choose any supplier for the actions in the plan.' },
    { q: 'Can the work be done in Arabic?', a: 'Yes. Interviews, reports and presentations can be prepared in Arabic, English or both.' },
    { q: 'How is consulting different from GRC services?', a: 'GRC focuses on rules, policies and audit evidence. Consulting is wider and includes strategy, architecture, exercises and advice. Many projects use both.' },
  ],
};
