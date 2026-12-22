// Content for /cybersecurity/vapt (VAPT Services main page).
// Section order follows the agreed layout:
// 1 Banner · 2 What we test · 3 Testing methods · 4 7-step process · 5 Deliverables · 6 Quote form (+ FAQ)

export const VAPT_SEO = {
  path: '/cybersecurity/vapt',
  metaTitle: 'VAPT Services — Web, Mobile, Network, API & Cloud | AbSol',
  metaDescription:
    'Vulnerability assessment and penetration testing for web apps, mobile apps, networks, APIs and AWS, Azure & Google Cloud. Fix-ready reports and a VAPT certificate.',
  focusKeyword: 'VAPT services',
  secondary: [
    'penetration testing services',
    'vulnerability assessment and penetration testing',
    'web application penetration testing',
    'network penetration testing',
    'API security testing',
    'mobile app security testing',
    'cloud security testing',
    'VAPT certificate',
  ],
};

export const VAPT_HERO = {
  eyebrow: 'Cybersecurity · VAPT',
  title: 'VAPT Services',
  lead: 'Find the weaknesses before attackers do.',
  intro:
    'Our certified testers assess your websites, mobile apps, networks, APIs and cloud the way a real attacker would — then show you exactly how to fix every finding, re-test it, and certify the result.',
  stats: [
    { value: '5', label: 'Attack surfaces covered' },
    { value: '7', label: 'Step proven process' },
    { value: '2003', label: 'Securing enterprises since' },
  ],
};

export const VAPT_TARGETS = [
  {
    id: 'web-application',
    icon: 'web',
    title: 'Web Application VAPT',
    plain: 'Security testing for your website and customer or staff portals.',
    covers: ['OWASP Top 10 & ASVS checks', 'Login, session & access control', 'Injection, XSS & business logic flaws', 'Payment & file-upload flows'],
  },
  {
    id: 'mobile',
    icon: 'mobile',
    title: 'Mobile App VAPT',
    plain: 'Testing for your Android and iOS apps and the servers behind them.',
    covers: ['OWASP MASVS / Mobile Top 10', 'Insecure data storage on device', 'Reverse engineering & tampering', 'App-to-server traffic'],
  },
  {
    id: 'network',
    icon: 'network',
    title: 'Network VAPT',
    plain: 'Testing of your office network, servers and firewall — inside and outside.',
    covers: ['External & internal network tests', 'Firewall & VPN configuration', 'Active Directory attack paths', 'Wi-Fi & segmentation checks'],
  },
  {
    id: 'api',
    icon: 'api',
    title: 'API Security Testing',
    plain: 'Testing of the REST, GraphQL and SOAP APIs your apps and partners rely on.',
    covers: ['OWASP API Security Top 10', 'Broken object & function authorization', 'Token, key & rate-limit abuse', 'Data exposure in responses'],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: 'Cloud Security VAPT',
    plain: 'Testing of your AWS, Microsoft Azure and Google Cloud environments.',
    covers: ['IAM roles & privilege escalation', 'Storage buckets & public exposure', 'Network & security group review', 'CIS benchmark misconfigurations'],
  },
];

export const VAPT_METHODS = [
  {
    id: 'black-box',
    name: 'Black-Box',
    access: 0,
    accessLabel: 'No access',
    tagline: 'Testing from the outside, with no access.',
    desc: 'We start with nothing but your domain or IP range — exactly what an outside attacker sees. Best for checking what the internet can reach.',
    bestFor: 'Public websites, external network perimeter',
  },
  {
    id: 'gray-box',
    name: 'Gray-Box',
    access: 1,
    accessLabel: 'User-level access',
    tagline: 'Testing with a normal user login.',
    desc: 'We log in like an ordinary customer or employee and try to reach data or functions that account should never see. Covers the most common real-world attacks.',
    bestFor: 'Portals, SaaS apps, mobile apps, APIs',
    recommended: true,
  },
  {
    id: 'white-box',
    name: 'White-Box',
    access: 2,
    accessLabel: 'Full access',
    tagline: 'Testing with full code and system access.',
    desc: 'With source code, architecture and admin access, we review the system from the inside for the deepest coverage — including flaws scanners and outsiders cannot see.',
    bestFor: 'Critical apps, pre-launch releases, compliance audits',
  },
];

export const VAPT_STEPS = [
  {
    title: 'Scoping',
    desc: 'We agree what will be tested, the testing method, timelines and rules of engagement, and sign an NDA before any work begins.',
  },
  {
    title: 'Information Gathering',
    desc: 'We collect basic information about your systems and website — domains, technologies, entry points and exposed services.',
  },
  {
    title: 'Vulnerability Scanning',
    desc: 'Automated tools and manual checks identify known weaknesses, outdated components and misconfigurations.',
  },
  {
    title: 'Penetration Testing',
    desc: 'Our testers think and act like a hacker to confirm whether each weakness can actually be used to break into the system.',
  },
  {
    title: 'Impact Check',
    desc: 'For every confirmed issue, we measure how much damage a real attack could cause — to data, operations and reputation.',
  },
  {
    title: 'Reporting',
    desc: 'You receive a clear report of every finding, ranked by risk, with step-by-step fixes your team can follow.',
  },
  {
    title: 'Re-Testing & Certificate',
    desc: 'Once fixes are in place we test again to confirm they work, then issue your VAPT certificate.',
  },
];

export const VAPT_DELIVERABLES = [
  {
    id: 'executive',
    icon: 'summary',
    title: 'Executive Summary Report',
    audience: 'For management & board',
    desc: 'A short, non-technical view of your overall risk, the most important findings and what to prioritise — ready to share with leadership.',
    points: ['Overall risk rating', 'Top business risks', 'Remediation priorities'],
  },
  {
    id: 'technical',
    icon: 'technical',
    title: 'Technical Fix Report',
    audience: 'For developers & IT',
    desc: 'Every vulnerability with its severity (CVSS), proof of concept, affected location and step-by-step remediation guidance.',
    points: ['CVSS severity scoring', 'Proof-of-concept evidence', 'Step-by-step fixes'],
  },
  {
    id: 'certificate',
    icon: 'certificate',
    title: 'VAPT Certificate',
    audience: 'For clients, auditors & regulators',
    desc: 'Issued after successful re-testing to show that the tested systems were assessed and the findings were closed.',
    points: ['Issued after re-test', 'Shareable with clients', 'Supports compliance audits'],
  },
];

export const VAPT_FAQS = [
  {
    q: 'What is VAPT?',
    a: 'VAPT stands for Vulnerability Assessment and Penetration Testing. The vulnerability assessment finds weaknesses in your systems; the penetration test proves whether those weaknesses can actually be exploited and how much damage they could cause.',
  },
  {
    q: 'How long does a VAPT take?',
    a: 'Most single web applications or small networks take 1 to 2 weeks from kick-off to report. Larger scopes with several applications, APIs or cloud accounts are planned during scoping, and re-testing is scheduled once your fixes are ready.',
  },
  {
    q: 'Will testing affect our live systems?',
    a: 'Testing is planned to avoid disruption. We agree testing windows and rules of engagement during scoping, avoid destructive tests on production unless approved, and can test on a staging environment instead.',
  },
  {
    q: 'Which testing method should we choose — black, gray or white box?',
    a: 'Gray-box is the most common choice because it covers attacks from both outsiders and logged-in users. Black-box suits checks of your public perimeter, while white-box gives the deepest coverage for critical or pre-launch systems.',
  },
  {
    q: 'Do you provide a VAPT certificate?',
    a: 'Yes. After your team fixes the findings, we re-test to confirm the fixes work and then issue a VAPT certificate you can share with clients, auditors and regulators.',
  },
  {
    q: 'How often should we run a VAPT?',
    a: 'At least once a year, and after any major release, infrastructure change or security incident. Many compliance frameworks, including NCA ECC in Saudi Arabia, ISO 27001 and PCI DSS, expect regular penetration testing.',
  },
];
