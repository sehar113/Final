// /services/insider-risk
export default {
  slug: 'insider-risk',
  navLabel: 'Insider Risk Services',
  metaTitle: 'Insider Risk & Insider Threat Services | AbSol',
  metaDescription: 'Reduce insider risk with access reviews, fair monitoring and discreet investigations. Protect data from mistakes and misuse while respecting your staff.',
  keywords: ['insider risk services', 'insider threat detection', 'insider threat program', 'user behaviour analytics', 'data theft investigation', 'privileged access monitoring'],
  eyebrow: 'Services · Professional Services',
  title: 'Insider risk services',
  titleAccent: 'that are firm and fair',
  lead: 'Most insiders mean no harm. Good controls catch the few who do and help everyone else avoid mistakes.',
  intro: 'We help you see unusual access to sensitive data, limit what each role can reach and investigate concerns discreetly, with HR and legal involved from the start.',
  hero: {
    kind: 'alerts', title: 'Unusual access this week', alt: 'List of unusual user activities, including a large download by a leaving employee',
    items: [{ t: '4,200 drawings downloaded', note: 'Leaving on Thursday, Engineering', s: 'high', tag: 'Review' }, { t: 'HR files opened by IT account', note: 'Outside the support ticket', s: 'med', tag: 'Ask' }, { t: 'Login from two countries', note: 'Account may be stolen', s: 'high', tag: 'Locked' }, { t: 'Large print job', note: 'Matches a tender deadline', s: 'ok', tag: 'Normal' }],
  },
  what: {
    title: 'What is *insider risk?*',
    paragraphs: [
      'Insider risk is the chance that someone with legitimate access harms the organisation, on purpose or by accident. Employees, contractors, partners and former staff with a forgotten account all count as insiders.',
      'It is a sensitive subject. Heavy surveillance damages trust and may break privacy rules. No oversight at all leaves your most valuable information unprotected. The right programme sits in between: focused on important data, transparent and proportionate.',
    ],
    points: [
      { title: 'The careless', desc: 'Sends a file to the wrong person or uses a private account.' },
      { title: 'The malicious', desc: 'Takes data to a competitor or damages systems.' },
      { title: 'The compromised', desc: 'An outsider who is using a stolen login.' },
      { title: 'The forgotten', desc: 'A former employee or supplier whose access was never removed.' },
    ],
  },
  why: {
    title: 'Why insiders are *hard to spot*',
    sub: 'They already have a key, so they do not need to break a window.',
    items: [
      { title: 'Activity looks normal', desc: 'Opening a file is part of the job. Only the amount, the time or the combination shows that something is unusual.' },
      { title: 'Access grows over the years', desc: 'People change roles and keep their old permissions. Long-serving staff can often reach far more than they need.' },
      { title: 'Concerns come too late', desc: 'HR knows that a person is leaving and IT sees the downloads, but the two facts never meet.' },
    ],
  },
  features: {
    title: 'A balanced *insider risk programme*',
    sub: 'Prevention first, then detection, then careful investigation.',
    items: [
      {
        title: 'Programme review and design',
        desc: 'We look at your policies, joiner and leaver process, access rights and logs, then help you define who decides what. A small group from HR, legal, IT and security keeps decisions fair.',
        points: ['Roles, rules and escalation steps', 'Written notice and privacy checks', 'A list of the data that truly needs protection'],
        visual: { kind: 'playbook', title: 'When a concern is raised', items: [{ t: 'Alert or report from a colleague', type: 'trigger' }, { t: 'Check for a normal explanation', type: 'action' }, { t: 'HR and legal approve a review', type: 'approval' }, { t: 'Limited investigation', type: 'action' }, { t: 'Decision recorded', type: 'done' }] },
      },
      {
        title: 'Access review and clean-up',
        desc: 'We compare each role with the access it holds. Old groups, shared accounts and unused administrator rights are removed step by step, with the agreement of the business owner.',
        points: ['Joiner, mover and leaver process', 'Privileged accounts in a password vault', 'Regular confirmation by data owners'],
        link: { label: 'About identity and access management', href: '/cybersecurity-services/identity-access-management' },
        visual: { kind: 'meters', title: 'Access compared with need', items: [{ t: 'Finance team', pct: 88, s: 'ok', tag: 'Matches' }, { t: 'Contractors', pct: 60, s: 'med', tag: 'Some extra' }, { t: 'Long-serving staff', pct: 40, s: 'high', tag: 'Too much' }, { t: 'Leavers still active', pct: 14, s: 'high', tag: '6 accounts' }] },
      },
      {
        title: 'Behaviour monitoring',
        desc: 'Raptor Eye learns what is normal for a user or role and flags meaningful changes, such as bulk downloads, access at unusual hours or files outside the person’s area. Analysts check the context before anyone is contacted.',
        points: ['Focus on sensitive systems, not on private life', 'Several weak signals combined into one case', 'Names hidden from analysts until a review is approved, where the tools allow it'],
        link: { label: 'About data security', href: '/platform/data-security' },
        visual: { kind: 'search', title: 'Files opened per day, one user', query: 'user:"E-1042" action:download share:"Projects"', bars: [12, 14, 10, 16, 13, 4, 3, 15, 12, 18, 70, 92, 6, 4], hotBars: [10, 11], items: [{ t: '4,200 files copied to USB', note: 'Wed', s: 'high' }, { t: 'Resignation recorded', note: 'Sun', s: 'med' }, { t: 'Usual daily files: 60', note: 'Baseline', s: 'ok' }] },
      },
      {
        title: 'Discreet investigation',
        desc: 'When there is a real concern, our forensic specialists collect evidence properly and quietly. The report separates facts from assumptions, so HR and legal can make a fair decision.',
        points: ['Written approval and limited scope', 'Devices, email, cloud and log analysis', 'Evidence record suitable for legal use'],
        link: { label: 'About digital forensics', href: '/cybersecurity-services/digital-forensics-incident-response' },
        visual: { kind: 'timeline', title: 'Case facts', items: [{ time: 'Sun', t: 'Resignation received by HR', s: 'info' }, { time: 'Tue', t: 'New USB device connected', s: 'med' }, { time: 'Wed', t: '4,200 drawings copied', s: 'high' }, { time: 'Thu', t: 'USB access blocked, laptop collected', s: 'ok' }] },
      },
    ],
  },
  steps: {
    title: 'Build the programme *in five steps*',
    items: [
      { title: 'Align', desc: 'Bring HR, legal, IT and business owners together.' },
      { title: 'Identify', desc: 'List critical data and the people who can reach it.' },
      { title: 'Reduce', desc: 'Remove extra access and improve the leaver process.' },
      { title: 'Watch', desc: 'Monitor sensitive systems within agreed limits.' },
      { title: 'Review', desc: 'Test the process and report to leadership.' },
    ],
  },
  deliverables: {
    title: 'A programme that stands up *to questions*',
    listTitle: 'What you receive',
    list: ['Insider risk assessment', 'Programme charter', 'Critical data list', 'Access review results', 'Leaver checklist', 'Monitoring use cases', 'Investigation procedure', 'Staff notice template'],
    cards: [
      { title: 'Privacy built in', desc: 'Each monitoring rule has a purpose, a limit and an owner. That supports PDPL principles and keeps employees informed.' },
      { title: 'Training for managers', desc: 'How to notice concerns, support people and raise a question without making accusations.' },
    ],
  },
  useCases: {
    title: 'Situations we *help with*',
    items: [
      { title: 'Employees who are leaving', desc: 'Protect designs, client lists and code during the notice period.' },
      { title: 'Privileged administrators', desc: 'Record sessions and separate duties.' },
      { title: 'Contractors and outsourcing', desc: 'Limit access by project and end date.' },
      { title: 'A suspected data leak', desc: 'Find out what happened without alarming the whole office.' },
      { title: 'Restructuring', desc: 'Support people and protect data in a tense period.' },
      { title: 'High-value research', desc: 'Watch closely over a small group of important files.' },
    ],
  },
  delivery: {
    title: 'Controls that *work together*',
    text: 'No single tool solves insider risk. Identity, data protection, monitoring and people skills all play a part.',
    items: [
      { type: 'Raptor Eye', title: 'IAM and PAM modules', desc: 'Least privilege, recorded sessions and automatic removal of leavers.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Analysts who check the context behind each alert.', href: '/soc-management' },
      { type: 'Service', title: 'Security awareness', desc: 'Fewer accidents through short, regular training.', href: '/cybersecurity-services/security-awareness-training' },
      { type: 'Service', title: 'Shadow AI visibility', desc: 'See when company data goes to unapproved AI tools.', href: '/services/shadow-ai-visibility' },
    ],
  },
  terms: [
    { t: 'Insider threat', d: 'A person with legitimate access who may cause harm.' },
    { t: 'UEBA', d: 'User and entity behaviour analytics: finding activity that differs from normal.' },
    { t: 'Least privilege', d: 'Giving each person only the access they need for their work.' },
    { t: 'Data exfiltration', d: 'Moving information out of the organisation without permission.' },
  ],
  faqs: [
    { q: 'What is the difference between insider risk and insider threat?', a: 'Insider risk covers every way in which people with access could cause harm, including accidents. An insider threat is a specific person or account that is likely to cause it.' },
    { q: 'Is employee monitoring allowed in Saudi Arabia?', a: 'Organisations can protect their systems, but personal data must be handled according to PDPL and employment rules. We help you define a clear purpose, limits and notice. Please confirm the details with your legal adviser.' },
    { q: 'Will employees feel spied on?', a: 'Not if it is done well. Explain what is monitored and why, focus on sensitive systems and involve HR. Avoid collecting private information that you do not need.' },
    { q: 'Can you investigate one specific case?', a: 'Yes. We can carry out a single, limited investigation with written approval, without a full programme.' },
    { q: 'What should we do when a key employee resigns?', a: 'Review their access on the same day, check recent large downloads, remind them politely of their confidentiality duties and plan the return of devices. Remove all access when the last working day ends.' },
    { q: 'Do small companies need this?', a: 'They need the basics: no shared accounts, a leaver checklist, limited access to important folders and a record of administrator activity.' },
  ],
};
