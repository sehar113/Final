// /platform/data-security

export default {
  slug: 'data-security',
  navLabel: 'Data Security',
  metaTitle: 'Data Security: DLP, DSPM & PDPL Protection | AbSol',
  metaDescription: 'Data security for Saudi and global businesses: discover and classify sensitive data, control access, stop leaks with DLP and DSPM, and support PDPL compliance.',
  keywords: ['data security', 'data loss prevention', 'DLP', 'DSPM', 'data classification', 'PDPL compliance', 'data protection Saudi Arabia', 'insider threat'],
  eyebrow: 'Platform · Data Security',
  title: 'Data security that',
  titleAccent: 'follows the data',
  lead: 'Know what you hold, who can reach it and where it is going.',
  intro: 'Customer records, contracts and designs move between laptops, email, cloud storage and AI tools all day. We help you find the data that matters, protect it in proportion and notice when it starts to leave.',
  hero: {
    kind: 'flow', title: 'Sensitive data in motion', alt: 'Data moving from company sources through a policy check to email, partners and a blocked public AI tool',
    left: ['Database', 'File share', 'Laptop'], center: 'Data policy', does: ['Classify', 'Check', 'Decide'], right: ['Partner portal', 'Company email', 'Public AI tool'], hot: 'Public AI tool',
  },
  what: {
    title: 'What is *data security?*',
    paragraphs: [
      'Data security is the set of controls that keep information confidential, accurate and available to the right people. It covers data at rest in databases and files, in motion through email and the web, and in use on a screen or in an application.',
      'Two technologies lead the field. Data security posture management (DSPM) finds sensitive data and shows who can access it. Data loss prevention (DLP) watches data as it moves and stops transfers that break policy. One tells you where the risk is and the other acts when data is about to leave.',
    ],
    points: [
      { title: 'Discover', desc: 'Find sensitive data in servers, cloud storage, SaaS and laptops.' },
      { title: 'Classify', desc: 'Label it by type and importance, so rules can be precise.' },
      { title: 'Restrict', desc: 'Remove open access and encrypt what needs it.' },
      { title: 'Monitor', desc: 'Detect unusual access and stop risky transfers.' },
    ],
  },
  why: {
    title: 'Why data leaks *are easy to miss*',
    sub: 'Most data does not leave through a dramatic break-in.',
    items: [
      { title: 'Copies are everywhere', desc: 'A database is well protected until someone exports it to a spreadsheet, emails it and saves it on a laptop.' },
      { title: 'Too many people have access', desc: 'Shared folders open to everyone, old project sites and public links build up over the years.' },
      { title: 'Insiders look normal', desc: 'A leaver copying a client list uses permitted access. Only the timing and volume give it away.' },
    ],
  },
  features: {
    title: 'Controls from *discovery to response*',
    sub: 'Protection in proportion, so that staff can still do their jobs.',
    items: [
      {
        title: 'Data discovery and classification',
        desc: 'We locate national IDs, bank details, health records, contracts and source code, then group them into a few clear classes. Simple labels that people understand work better than a complex scheme nobody follows.',
        points: ['Structured databases and unstructured files', 'Arabic and English content', 'An owner assigned to each important data set'],
        visual: { kind: 'meters', title: 'Where sensitive data was found', items: [
          { t: 'Core databases', pct: 90, tag: 'Expected', s: 'ok' },
          { t: 'Shared folders', pct: 64, tag: 'Too open', s: 'high' },
          { t: 'Cloud storage', pct: 47, tag: 'Review access', s: 'med' },
          { t: 'Laptops', pct: 28, tag: 'Copies to remove', s: 'med' },
        ] },
      },
      {
        title: 'Data loss prevention that people accept',
        desc: 'Rules begin in monitor mode, so you learn how data really moves. Then we warn, ask for a reason or block, depending on the sensitivity. This avoids the flood of false alarms that causes many DLP projects to be switched off.',
        points: ['Email, web, cloud, USB and print channels', 'Different actions for each data class', 'Coaching messages for honest mistakes'],
        visual: { kind: 'policy', title: 'Data loss rules', items: [
          { t: 'Price list to a known customer', on: true, tag: 'Allow', s: 'ok' },
          { t: 'Contract to a new recipient', on: true, tag: 'Ask reason', s: 'med' },
          { t: 'National IDs to personal email', on: false, tag: 'Block', s: 'high' },
          { t: 'Source code to a USB drive', on: false, tag: 'Block', s: 'high' },
        ] },
      },
      {
        title: 'Insider risk and unusual access',
        desc: 'Raptor Eye compares file, database and login activity with normal patterns. Bulk access at night, downloads before a resignation or an admin opening HR files is raised for a careful, private review.',
        points: ['Unusual volume, time or location', 'Privileged sessions recorded', 'Evidence handled confidentially'],
        link: { label: 'Identity security', href: '/platform/identity-security' },
        visual: { kind: 'timeline', title: 'Case: possible data theft', items: [
          { time: 'Mon', t: 'Employee gives notice', s: 'info' },
          { time: 'Tue', t: 'Opens 600 client files, usually 15 a day', s: 'med' },
          { time: 'Tue', t: 'Tries to upload an archive to personal storage', s: 'high' },
          { time: 'Tue', t: 'Upload blocked and manager informed', s: 'ok' },
          { time: 'Wed', t: 'HR and legal decide the next steps', s: 'ok' },
        ] },
      },
      {
        title: 'Generative AI data protection',
        desc: 'AI tools are a new exit for data, and also a new way to find it. We control what is pasted into public chatbots and correct over-shared files before a company assistant can bring them up in an answer.',
        points: ['Sensitive content checks on AI prompts', 'Access clean-up before a copilot roll-out', 'Clear rules on approved tools'],
        link: { label: 'AI detection and response', href: '/platform/ai-detection-response' },
        visual: { kind: 'chat', title: 'Prompt check', items: [
          { who: 'Employee', me: true, t: 'Rewrite this complaint reply. Customer: [name], ID 10••••••••, account 44••••' },
          { who: 'Data protection', t: 'This prompt includes an ID and an account number. Remove them, or use the company assistant.' },
        ], result: [{ t: 'Personal data found', s: 'high' }, { t: 'User guided', s: 'ok' }] },
      },
    ],
  },
  steps: {
    title: 'A data security programme *in five stages*',
    items: [
      { title: 'Prioritise', desc: 'Agree the data that would hurt most if it were lost, leaked or changed.' },
      { title: 'Discover', desc: 'Find where it is, who has access and how it moves.' },
      { title: 'Reduce', desc: 'Delete old copies, close open folders and remove excess access.' },
      { title: 'Protect', desc: 'Apply labels, encryption and DLP rules, starting with monitoring.' },
      { title: 'Respond', desc: 'Investigate alerts and rehearse what to do in a breach.' },
    ],
  },
  useCases: {
    title: 'Projects we *often see*',
    items: [
      { title: 'PDPL readiness', desc: 'Map personal data, set retention and prepare for access requests and breach reporting.' },
      { title: 'Protecting customer data', desc: 'Limit who can export records from CRM, billing and support systems.' },
      { title: 'Securing designs and source code', desc: 'Control how valuable intellectual property is shared and copied.' },
      { title: 'Leaver monitoring', desc: 'Apply closer checks during notice periods, following HR policy.' },
      { title: 'Cloud storage clean-up', desc: 'Find public links, unused copies and sensitive files in the wrong place.' },
      { title: 'Supplier data sharing', desc: 'Send only what is needed, through a channel you can track.' },
    ],
  },
  compare: {
    title: 'DLP vs DSPM: *what is the difference?*',
    sub: 'They solve two halves of the same problem.',
    cols: ['', 'DSPM', 'DLP'],
    rows: [
      ['Main question', 'Where is our sensitive data and who can reach it?', 'Is sensitive data about to go somewhere it should not?'],
      ['Focus', 'Data at rest', 'Data in motion and in use'],
      ['Where it works', 'Cloud, SaaS and storage', 'Endpoints, email, web and cloud apps'],
      ['Typical result', 'Fix access, delete copies, encrypt', 'Allow, warn, mask or block'],
      ['Effort', 'Light to run, needs owners to fix findings', 'Needs regular tuning of rules'],
      ['Start here when', 'You do not know where the data is', 'You know what to protect and how it leaves'],
    ],
  },
  delivery: {
    title: 'Policy, technology *and follow-up*',
    text: 'Data security fails when it is treated as a product alone. We work with data owners, set up the controls and watch the alerts with you.',
    items: [
      { type: 'Raptor Eye', title: 'File integrity, database monitoring and DLP integration', desc: 'Unusual access and changes detected centrally, with alerts from supported DLP tools.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Compliance and GRC', desc: 'PDPL gap assessment, policies and records of processing.', href: '/cybersecurity-services/governance-risk-compliance' },
      { type: 'Service', title: 'Incident response and forensics', desc: 'Establish what left, how and what must be reported.', href: '/cybersecurity-services/digital-forensics-incident-response' },
      { type: 'Project', title: 'DLP and DSPM selection and set-up', desc: 'Tool choice, rule design and tuning, with scope agreed before work begins.' },
    ],
  },
  compliance: {
    title: 'Data protection rules *we work with*',
    items: [
      { title: 'Saudi PDPL', desc: 'The Personal Data Protection Law, supervised by SDAIA. Breaches likely to cause harm must be reported to SDAIA within 72 hours, and draft changes from 2026 would widen that duty.' },
      { title: 'NCA data controls', desc: 'Classification, protection and handling requirements for national and sensitive data.' },
      { title: 'GDPR', desc: 'Security of processing and breach notification for data about people in the EU.' },
      { title: 'PCI DSS', desc: 'Storage limits, encryption and access control for cardholder data.' },
    ],
  },
  terms: [
    { t: 'DLP', d: 'Data loss prevention: detects and controls sensitive data as it moves or is used.' },
    { t: 'DSPM', d: 'Data security posture management: finds sensitive data and checks its exposure and access.' },
    { t: 'Data classification', d: 'Grouping information by sensitivity, for example public, internal, confidential and secret.' },
    { t: 'Exfiltration', d: 'Unauthorised copying of data out of an organisation.' },
    { t: 'Data minimisation', d: 'Collecting and keeping only the data you really need.' },
    { t: 'Data subject', d: 'The person that personal data is about.' },
  ],
  faqs: [
    { q: 'What is the difference between DLP and DSPM?', a: 'DSPM finds sensitive data at rest and shows who can access it. DLP controls that data as it moves through email, web, devices and apps. DSPM helps you decide what to protect, and DLP enforces it.' },
    { q: 'Do we need both DLP and DSPM?', a: 'Many organisations benefit from both over time. If you do not know where your sensitive data is, start with discovery. If you have a clear leak channel, such as email or USB, start with DLP there.' },
    { q: 'How does data security help with PDPL?', a: 'PDPL expects you to know what personal data you hold, protect it, limit its use and report certain breaches. Discovery, access control and monitoring provide the facts and evidence for that. Legal advice may also be needed.' },
    { q: 'Will DLP slow our staff down?', a: 'Badly tuned DLP does. We start in monitor mode, block only clear violations and use warnings elsewhere, so normal work continues.' },
    { q: 'Can you find Arabic documents and Saudi ID numbers?', a: 'Yes, detection rules can include Arabic terms and Saudi formats such as national ID, Iqama and IBAN. Accuracy depends on the tool, so we test it on samples of your own data.' },
    { q: 'How do we protect data from AI tools?', a: 'Offer an approved AI tool, check prompts for sensitive content, block high-risk services and correct over-shared folders before connecting an assistant to your files.' },
    { q: 'What should we do first after a suspected leak?', a: 'Keep the evidence, stop further loss and record what you know with times. Then bring in incident response, legal and data protection contacts quickly, because reporting deadlines may be short.' },
  ],
};
