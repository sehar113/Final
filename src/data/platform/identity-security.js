// /platform/identity-security

export default {
  slug: 'identity-security',
  navLabel: 'Next-Gen Identity Security',
  metaTitle: 'Identity Security & ITDR: Stop Account Takeover | AbSol',
  metaDescription: 'Identity security that detects account takeover, limits admin rights and controls human, service and AI agent identities with ITDR, MFA and PAM.',
  keywords: ['identity security', 'identity threat detection and response', 'ITDR', 'account takeover protection', 'non-human identities', 'zero standing privileges', 'Active Directory security'],
  eyebrow: 'Platform · Identity Security',
  title: 'Identity security for',
  titleAccent: 'people, services and AI',
  lead: 'Attackers would rather log in than break in. Make a stolen password worth very little.',
  intro: 'We bring together strong sign-in, tight control of administrator rights and continuous detection of identity attacks, across Active Directory, Entra ID and the applications behind them.',
  hero: {
    kind: 'graph', title: 'Path from one account to the domain', alt: 'Attack path from a stolen contractor account to a domain administrator account',
    path: ['Contractor login', 'File server', 'Service account', 'Backup admin', 'Domain admin'], side: ['VPN', 'HR app', 'Entra ID', 'Database'],
  },
  what: {
    title: 'What is *identity security?*',
    paragraphs: [
      'Identity security protects every account that can sign in to your systems, checks that each one has only the access it needs, and detects when one is being misused. It covers employees and administrators, and also non-human identities: service accounts, API keys, scripts and, increasingly, AI agents.',
      'It is wider than identity and access management (IAM). IAM decides who should have access. Identity threat detection and response (ITDR) watches how that access is used, and reacts when a valid account starts to behave like an attacker.',
    ],
    points: [
      { title: 'Verify', desc: 'Strong authentication that considers the device, location and behaviour.' },
      { title: 'Limit', desc: 'Only the access each role needs, with admin rights granted for a set time.' },
      { title: 'Watch', desc: 'Detect password spraying, token theft and privilege abuse as they happen.' },
      { title: 'React', desc: 'End the session, force a reset and trace what the account touched.' },
    ],
  },
  why: {
    title: 'Why identity is now *the front line*',
    sub: 'Cloud and remote work removed the old network edge. The account is what remains.',
    items: [
      { title: 'A valid login raises no alarm', desc: 'Someone using a real username and password looks like staff. Without a baseline of normal behaviour, they can work unnoticed.' },
      { title: 'Not every account is a person', desc: 'Service accounts and API keys often have wide rights, passwords that never change and no named owner.' },
      { title: 'MFA can be bypassed', desc: 'Fake login pages that steal session tokens and repeated push requests get past weaker methods. MFA is essential, and still needs monitoring behind it.' },
    ],
  },
  features: {
    title: 'Controls for the *whole life of an account*',
    sub: 'From the first sign-in to the day access is removed.',
    items: [
      {
        title: 'Identity threat detection and response (ITDR)',
        desc: 'Raptor Eye compares each sign-in with the usual pattern for that person. Impossible travel, a new device, a burst of failed passwords or a sudden change in rights is linked to other activity and raised as one case.',
        points: ['Password spraying and credential stuffing', 'Unusual locations, devices and hours', 'Suspicious changes in Active Directory groups'],
        visual: { kind: 'alerts', title: 'Identity detections', items: [
          { t: 'Sign-in from two countries in 20 minutes', note: 'procurement.lead', s: 'high', tag: 'Session ended' },
          { t: 'Service account used interactively', note: 'svc-backup', s: 'high', tag: 'Investigating' },
          { t: 'User added to Domain Admins', note: 'Outside change window', s: 'med', tag: 'Verify' },
          { t: 'New phone enrolled for MFA', note: 'Confirmed with the user', s: 'ok', tag: 'Closed' },
        ] },
      },
      {
        title: 'Single sign-on and adaptive MFA',
        desc: 'One secure sign-in for your applications means fewer passwords to steal. Extra checks appear only when risk rises, so a known laptop in the office is not treated like an unknown phone abroad.',
        points: ['One login across cloud and on-premises applications', 'Risk-based checks on device, location and behaviour', 'Phishing-resistant methods for sensitive roles'],
        link: { label: 'Identity and access management services', href: '/cybersecurity-services/identity-access-management' },
        visual: { kind: 'policy', title: 'Sign-in rules', items: [
          { t: 'Managed laptop, usual location', on: true, tag: 'Allow', s: 'ok' },
          { t: 'New device or new country', on: true, tag: 'Extra check', s: 'med' },
          { t: 'Administrator sign-in', on: true, tag: 'Security key', s: 'med' },
          { t: 'Old protocols without MFA', on: false, tag: 'Blocked', s: 'high' },
        ] },
      },
      {
        title: 'Privileged access without standing rights',
        desc: 'Administrator accounts are the prize. Privileged access management stores their passwords in a vault, grants rights for a limited time and records the session, so a stolen admin password no longer opens every door.',
        points: ['Just-in-time access with approval', 'Password vault and automatic rotation', 'Session monitoring and recording'],
        visual: { kind: 'playbook', title: 'Request: database administrator', items: [
          { t: 'Engineer requests access and gives a reason', type: 'trigger' },
          { t: 'Device and identity checked', type: 'action' },
          { t: 'System owner approves', type: 'approval' },
          { t: 'Access opens for two hours, session recorded', type: 'action' },
          { t: 'Rights removed, password changed', type: 'done' },
        ] },
      },
      {
        title: 'Control of non-human and AI agent identities',
        desc: 'Service accounts, tokens and AI agents now act on behalf of people. We help you find them, give each one an owner, cut unused rights and alert when one does something outside its purpose.',
        points: ['Inventory of service accounts, keys and tokens', 'A named owner and expiry for each one', 'Alerts when an automated identity changes behaviour'],
        link: { label: 'See how we watch AI tools', href: '/platform/ai-detection-response' },
        visual: { kind: 'meters', title: 'Non-human identities under control', items: [
          { t: 'Has a named owner', pct: 82, tag: '82%', s: 'med' },
          { t: 'Secret changed in the last 90 days', pct: 71, tag: '71%', s: 'med' },
          { t: 'Rights match actual use', pct: 58, tag: '58%', s: 'high' },
          { t: 'Activity monitored', pct: 94, tag: '94%', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'A practical route to *better identity security*',
    items: [
      { title: 'Discover', desc: 'We list accounts, admin groups, service accounts and old sign-in methods.' },
      { title: 'Fix first', desc: 'Dormant accounts, weak MFA and excessive admin rights are dealt with early.' },
      { title: 'Connect', desc: 'Active Directory, Entra ID and key applications send their logs to Raptor Eye.' },
      { title: 'Control', desc: 'SSO, adaptive MFA and privileged access are introduced in stages.' },
      { title: 'Monitor', desc: 'Our SOC watches for misuse and reviews access with you regularly.' },
    ],
  },
  useCases: {
    title: 'Problems it is *built to solve*',
    items: [
      { title: 'Account takeover', desc: 'Spot a hijacked mailbox or cloud account from its behaviour and shut the session down.' },
      { title: 'Active Directory attacks', desc: 'Detect the group changes, ticket abuse and directory scans that come before a domain takeover.' },
      { title: 'Leavers who keep access', desc: 'Remove accounts, tokens and app access on the last working day, not weeks later.' },
      { title: 'Third-party access', desc: 'Give suppliers time-limited entry to one system, with a record of what they did.' },
      { title: 'Business email compromise', desc: 'Catch new forwarding rules and unusual logins before a false payment request goes out.' },
      { title: 'Zero trust projects', desc: 'Start with identity, which every other zero trust control depends on.' },
    ],
  },
  compare: {
    title: 'IAM vs PAM *vs ITDR*',
    sub: 'Three layers that work together. Skipping one leaves a gap the others cannot fill.',
    cols: ['', 'IAM', 'PAM', 'ITDR'],
    rows: [
      ['Question it answers', 'Who should have access?', 'Who may act as administrator, and when?', 'Is this account being misused right now?'],
      ['Covers', 'All users and applications', 'High-risk accounts', 'All identities and the identity systems themselves'],
      ['Typical controls', 'SSO, MFA, roles, joiner and leaver process', 'Vault, time-limited access, session recording', 'Behaviour analytics, detection rules, session termination'],
      ['When it works', 'Before and at sign-in', 'When powerful access is requested', 'During and after sign-in'],
      ['Without it', 'Too many people have too much access', 'One stolen admin password is enough', 'A valid login goes unnoticed'],
    ],
  },
  delivery: {
    title: 'Identity controls with *a SOC behind them*',
    text: 'We design the access model, set up the controls and then keep watching. Existing directories and sign-in tools can stay in place.',
    items: [
      { type: 'Raptor Eye', title: 'IAM, PAM and network access control', desc: 'Single sign-on, adaptive MFA, privileged access and device checks in one platform.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Identity and access management', desc: 'Design, roll-out and regular access reviews by our consultants.', href: '/cybersecurity-services/identity-access-management' },
      { type: 'Service', title: 'SOC management', desc: '24/7 monitoring of sign-ins, directory changes and admin activity.', href: '/soc-management' },
      { type: 'Service', title: 'VAPT', desc: 'Internal penetration testing that shows how far a stolen account could go.', href: '/vapt' },
    ],
  },
  compliance: {
    title: 'Access rules that *regulators check*',
    items: [
      { title: 'NCA ECC', desc: 'Supports identity and access controls, including multi-factor authentication for remote access and privileged accounts.' },
      { title: 'SAMA CSF', desc: 'Records for access reviews, privileged access and segregation of duties.' },
      { title: 'PDPL', desc: 'Limits who can open personal data and shows who did.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports controls on identity management, access rights and privileged access.' },
    ],
  },
  terms: [
    { t: 'ITDR', d: 'Identity threat detection and response: finding and stopping attacks that use or target accounts and identity systems.' },
    { t: 'Non-human identity', d: 'An account used by software instead of a person, such as a service account, API key, token or AI agent.' },
    { t: 'Zero standing privileges', d: 'Nobody holds permanent admin rights. They are granted for a task and then removed.' },
    { t: 'Session token', d: 'The proof that you are already signed in. If stolen, it can let an attacker in without a password or MFA.' },
    { t: 'Password spraying', d: 'Trying one common password against many accounts to avoid lockouts.' },
    { t: 'Least privilege', d: 'Giving each identity only the access it needs, and nothing extra.' },
  ],
  faqs: [
    { q: 'What is next-gen identity security?', a: 'It is an approach that combines access management, privileged access control and real-time threat detection for all identities, including service accounts and AI agents, instead of only checking the password at sign-in.' },
    { q: 'What is the difference between IAM and ITDR?', a: 'IAM sets who can access what. ITDR watches how those accounts behave and responds when one is stolen or misused. IAM reduces the chance of an attack and ITDR catches the one that gets through.' },
    { q: 'We already have MFA. Do we still need identity monitoring?', a: 'Yes. MFA stops many attacks, but stolen session tokens, push fatigue and social engineering of the help desk can bypass it. Monitoring shows what happens after sign-in.' },
    { q: 'Do you support Active Directory and Microsoft Entra ID?', a: 'Yes. Raptor Eye collects Active Directory and Azure AD (Entra ID) activity, so on-premises and cloud sign-ins can be viewed together.' },
    { q: 'How should we secure AI agent accounts?', a: 'Treat each agent as its own identity. Give it a named owner, the smallest set of permissions, short-lived credentials and logging. Never let it reuse an employee’s account.' },
    { q: 'Where should we start?', a: 'Start with administrator accounts, remote access and email. Turn on strong MFA, remove unused admin rights and connect sign-in logs to monitoring. These steps reduce the most risk for the least effort.' },
    { q: 'Will this make signing in harder for staff?', a: 'Usually easier. Single sign-on removes repeated logins, and adaptive checks appear only when something looks unusual.' },
  ],
};
