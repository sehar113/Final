// /platform/saas-security

export default {
  slug: 'saas-security',
  navLabel: 'SaaS Security',
  metaTitle: 'SaaS Security & SSPM: Secure Microsoft 365 & Apps | AbSol',
  metaDescription: 'SaaS security explained: find risky settings, connected apps and shadow SaaS in Microsoft 365 and business apps, with SSPM and 24/7 monitoring.',
  keywords: ['SaaS security', 'SaaS security posture management', 'SSPM', 'Microsoft 365 security', 'shadow SaaS', 'OAuth app security', 'SSPM vs CASB'],
  eyebrow: 'Platform · SaaS Security',
  title: 'SaaS security for the apps',
  titleAccent: 'your business runs on',
  lead: 'Your most valuable data lives in software you do not host. Keep control of it.',
  intro: 'Email, files, sales records and payroll now sit in applications run by other companies. We help you find those applications, correct risky settings, review connected apps and watch for misuse.',
  hero: {
    kind: 'flow', title: 'Who and what can reach your data', alt: 'Users and connected apps reaching Microsoft 365 data, with an unknown AI add-on highlighted',
    left: ['Employees', 'Guests', 'Leavers', 'AI add-on'], center: 'Business apps', does: ['Email', 'Files', 'CRM'], right: ['Contracts', 'Customer list', 'Payroll'], hot: 'AI add-on',
  },
  what: {
    title: 'What is *SaaS security?*',
    paragraphs: [
      'SaaS security protects the data, accounts and settings inside cloud applications such as Microsoft 365, Google Workspace, Salesforce, Slack and GitHub. The vendor keeps the service running. You decide who can sign in, what they can share and which other apps may connect.',
      'SaaS security posture management (SSPM) is the tool category built for this. It reads each application through its API, compares the settings with good practice and warns you when something becomes unsafe. A full programme adds discovery of unknown apps, control of integrations and detection of account misuse.',
    ],
    points: [
      { title: 'Discover', desc: 'Find approved apps, forgotten trials and tools staff signed up for themselves.' },
      { title: 'Harden', desc: 'Correct sharing, login and admin settings in each application.' },
      { title: 'Govern', desc: 'Review connected apps, tokens and guest accounts, and remove what is not needed.' },
      { title: 'Detect', desc: 'Watch for hijacked accounts, mass downloads and risky rule changes.' },
    ],
  },
  why: {
    title: 'The risks *hidden in plain sight*',
    sub: 'Nothing needs to be hacked when the door has been left open.',
    items: [
      { title: 'Settings drift over time', desc: 'An admin loosens sharing for one project and forgets to restore it. Each app has hundreds of options and nobody rechecks them all.' },
      { title: 'Apps connect to other apps', desc: 'One click on “Allow” can give an outside tool lasting access to mail and files. Changing the password does not remove it.' },
      { title: 'Staff adopt tools on their own', desc: 'Free trials and AI assistants often receive company data before IT knows they exist.' },
    ],
  },
  features: {
    title: 'What we check and *keep checking*',
    sub: 'A one-time review goes out of date quickly, so the important checks repeat.',
    items: [
      {
        title: 'Security posture for each application',
        desc: 'We compare login, sharing, admin and logging settings with recognised benchmarks and your own policy. Each gap comes with its effect, its owner and the steps to fix it.',
        points: ['MFA coverage and old sign-in methods', 'Public links and external sharing', 'Number of administrators and their protection'],
        visual: { kind: 'meters', title: 'Posture by application', items: [
          { t: 'Microsoft 365', pct: 86, tag: '6 items to fix', s: 'med' },
          { t: 'CRM', pct: 62, tag: '14 items to fix', s: 'high' },
          { t: 'Code repository', pct: 93, tag: '2 items to fix', s: 'ok' },
          { t: 'HR system', pct: 78, tag: '7 items to fix', s: 'med' },
        ] },
      },
      {
        title: 'Connected apps and OAuth permissions',
        desc: 'OAuth lets one application act inside another. It is useful and easy to forget. We list every connection, show what it can read or change, and help you remove the ones nobody can explain.',
        points: ['Inventory of third-party integrations', 'High-risk permissions such as “read all mail”', 'Approval process for new connections'],
        visual: { kind: 'alerts', title: 'Connected apps', items: [
          { t: 'Meeting notes AI', note: 'Can read all calendars and files', s: 'high', tag: 'Review' },
          { t: 'Old CRM connector', note: 'No use for 11 months', s: 'med', tag: 'Remove' },
          { t: 'E-signature app', note: 'Selected files only', s: 'ok', tag: 'Approved' },
          { t: 'Unknown publisher', note: 'Can send mail as the user', s: 'high', tag: 'Blocked' },
        ] },
      },
      {
        title: 'Shadow SaaS and shadow AI discovery',
        desc: 'Sign-in logs, email receipts, expense records and web traffic each show part of the picture. Together they reveal which tools are really in use, so you can approve, replace or block them with facts.',
        points: ['List of apps in use, with owners', 'Risk notes on data type and vendor', 'A safe alternative offered before blocking'],
        link: { label: 'How we handle AI tools', href: '/platform/ai-detection-response' },
        visual: { kind: 'radar', title: 'Apps found this month', items: [
          { t: 'AI transcription tool, 23 users', s: 'high' }, { t: 'File transfer site, 9 users', s: 'high' }, { t: 'Project board, 41 users', s: 'med' }, { t: 'Design tool, 12 users', s: 'info' },
        ] },
      },
      {
        title: 'Detection inside the application',
        desc: 'Audit logs from Microsoft 365, GitHub and other supported services feed Raptor Eye. Unusual sign-ins, new mail forwarding rules, mass downloads and privilege changes are compared with normal use and investigated.',
        points: ['Account takeover and business email compromise', 'Mass download before a resignation', 'Evidence kept for investigations'],
        visual: { kind: 'search', title: 'Search: Microsoft 365 activity', query: 'files downloaded by user, last 24 hours', bars: [18, 22, 14, 20, 25, 19, 16, 23, 21, 17, 88, 96, 72, 24], hotBars: [10, 11, 12], items: [
          { t: '1,240 files downloaded in 30 minutes', note: 'sales.manager', s: 'high' }, { t: 'New rule forwards mail outside', note: 'sales.manager', s: 'high' }, { t: 'Usual daily volume', note: '20 to 60', s: 'info' },
        ] },
      },
    ],
  },
  steps: {
    title: 'A clear path to *safer SaaS*',
    items: [
      { title: 'List', desc: 'We identify the applications in use and the data each one holds.' },
      { title: 'Rank', desc: 'Apps with sensitive data or many users come first.' },
      { title: 'Review', desc: 'Settings, admins, guests and integrations are checked against good practice.' },
      { title: 'Correct', desc: 'Your administrators apply the fixes with our guidance, or we apply them for you.' },
      { title: 'Monitor', desc: 'Important logs go to the SOC, and settings are rechecked on a schedule.' },
    ],
  },
  useCases: {
    title: 'Common *SaaS security projects*',
    items: [
      { title: 'Microsoft 365 hardening', desc: 'Close the usual gaps in Entra ID, Exchange, SharePoint and Teams.' },
      { title: 'Offboarding properly', desc: 'Remove sessions, tokens and shared links as well as the user account.' },
      { title: 'Guest and partner access', desc: 'Find old guests, limit what they see and set an end date.' },
      { title: 'Safe AI assistant roll-out', desc: 'Fix oversharing first, because an assistant can surface any file the user is allowed to open.' },
      { title: 'Supplier incident response', desc: 'When a vendor is breached, quickly see which of your apps and tokens are connected to it.' },
      { title: 'Audit preparation', desc: 'Show settings, access reviews and logs for the systems that hold regulated data.' },
    ],
  },
  compare: {
    title: 'SSPM vs CASB *vs CSPM*',
    sub: 'Similar names, different jobs. Many organisations use more than one.',
    cols: ['', 'SSPM', 'CASB', 'CSPM'],
    rows: [
      ['Protects', 'Settings, accounts and integrations inside SaaS apps', 'Traffic between users and cloud apps', 'Infrastructure in AWS, Azure and Google Cloud'],
      ['How it connects', 'Through each app’s API', 'As a proxy or through APIs', 'Through the cloud provider’s API'],
      ['Finds', 'Weak settings, risky OAuth apps, excess admins', 'Unapproved apps, risky uploads', 'Public storage, open ports, weak roles'],
      ['Usual blind spot', 'Apps it has no connector for', 'Direct app-to-app connections', 'Business applications'],
      ['Ask for it when', 'You depend on a few critical SaaS apps', 'You must control web use and uploads', 'You build or host in public cloud'],
    ],
  },
  delivery: {
    title: 'Start with the apps *that matter most*',
    text: 'We combine expert reviews with monitoring in Raptor Eye. Where continuous checks across many apps are needed, we help you choose and set up a suitable SSPM tool.',
    items: [
      { type: 'Raptor Eye', title: 'Microsoft 365 and GitHub monitoring', desc: 'Activity logs analysed alongside identity, endpoint and email events.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Microsoft 365 security testing', desc: 'A focused assessment of your tenant, delivered as part of VAPT.', href: '/vapt' },
      { type: 'Service', title: 'Identity and access management', desc: 'Single sign-on, MFA and joiner and leaver processes for your applications.', href: '/cybersecurity-services/identity-access-management' },
      { type: 'Project', title: 'SSPM selection and set-up', desc: 'Requirements, tool comparison and configuration, agreed with you before work starts.' },
    ],
  },
  compliance: {
    title: 'You stay accountable for *data in SaaS*',
    items: [
      { title: 'PDPL', desc: 'Know which vendors process personal data, where they hold it and on what terms.' },
      { title: 'NCA ECC and CCC', desc: 'Supports third-party and cloud controls, access management and event logging.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports the control on information security for use of cloud services.' },
      { title: 'SOC 2 reports', desc: 'We help you read a vendor’s report and spot what is left to you.' },
    ],
  },
  terms: [
    { t: 'SSPM', d: 'SaaS security posture management: continuous checks of the settings, users and integrations in SaaS apps.' },
    { t: 'CASB', d: 'Cloud access security broker: a control point between users and cloud services.' },
    { t: 'OAuth grant', d: 'Permission that lets one app act in another without sharing a password.' },
    { t: 'Shadow SaaS', d: 'Applications used for work without the approval or knowledge of IT.' },
    { t: 'Configuration drift', d: 'Settings slowly moving away from the approved, secure state.' },
    { t: 'Tenant', d: 'Your organisation’s own separate space within a SaaS service.' },
  ],
  faqs: [
    { q: 'What is SaaS security posture management?', a: 'SSPM continuously checks the security settings of applications such as Microsoft 365 or Salesforce. It reports weak settings, excessive permissions and risky connected apps, and helps you correct them.' },
    { q: 'Is SSPM the same as CASB?', a: 'No. A CASB controls traffic between users and cloud apps. SSPM looks inside the app at its settings, accounts and integrations. They cover different gaps and can be used together.' },
    { q: 'Isn’t the SaaS vendor responsible for security?', a: 'The vendor protects its platform. You are responsible for your users, permissions, sharing settings and connected apps, and that is where many SaaS incidents begin.' },
    { q: 'Which applications should we secure first?', a: 'Begin with email and files, then identity, finance, HR, CRM and code repositories. Rank them by how sensitive the data is and how many people can reach it.' },
    { q: 'How do you find applications that IT does not know about?', a: 'We compare several sources, such as single sign-on logs, OAuth grants, web traffic and expense records. No single source is complete, but together they give a reliable list.' },
    { q: 'Can you monitor our SaaS apps around the clock?', a: 'Yes, for applications that provide usable logs. Raptor Eye collects Microsoft 365 and GitHub activity, and we confirm support for other apps during discovery.' },
    { q: 'Do you need administrator access to our tenant?', a: 'A review normally needs read-only access. If you want us to apply the changes, we use a named, time-limited admin account that you control.' },
  ],
};
