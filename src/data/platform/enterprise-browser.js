// /platform/enterprise-browser

export default {
  slug: 'enterprise-browser',
  navLabel: 'Secure Enterprise Browser',
  metaTitle: 'Secure Enterprise Browser: Safe Access & BYOD | AbSol',
  metaDescription: 'What a secure enterprise browser does: protect SaaS access, contractors and BYOD, stop phishing and data leaks, and when it can replace VDI or VPN.',
  keywords: ['secure enterprise browser', 'enterprise browser security', 'browser security', 'enterprise browser vs VDI', 'BYOD security', 'contractor access', 'browser data loss prevention'],
  eyebrow: 'Platform · Enterprise Browser',
  title: 'Secure enterprise browser for',
  titleAccent: 'work on any device',
  lead: 'Most work now happens in a browser tab. Put the protection there too.',
  intro: 'A secure enterprise browser checks the user, the device and the action inside the page. Staff and contractors keep working normally while downloads, copying and risky sites follow your rules.',
  hero: {
    kind: 'browser', title: 'Contractor session on a personal laptop', alt: 'Customer record open in a browser with sensitive fields masked and downloads blocked',
    url: 'crm.company.example/customers/1042', heading: 'Customer record',
    lines: [{ k: 'Company', v: 'Example Trading Co.' }, { k: 'National ID', v: '••••••••', masked: true }, { k: 'Mobile', v: '••••••••', masked: true }, { k: 'Status', v: 'Active' }],
    notice: 'This device is not managed by the company, so sensitive fields are hidden.',
    chips: [{ t: 'View: allowed', s: 'ok' }, { t: 'Copy: limited', s: 'med' }, { t: 'Download: blocked', s: 'high' }],
  },
  what: {
    title: 'What is a *secure enterprise browser?*',
    paragraphs: [
      'A secure enterprise browser is a web browser, or an extension for an existing one, that a company can control centrally. It applies security rules at the point where people open applications, type passwords, upload files and copy data.',
      'It sees what other tools often cannot. A network filter sees an encrypted connection. An endpoint agent sees a browser process. The enterprise browser sees that someone is about to paste customer records into an unapproved website, and can stop it.',
    ],
    points: [
      { title: 'Dedicated browser', desc: 'A separate application, usually based on Chromium. It gives deep control but asks people to change habits.' },
      { title: 'Browser extension', desc: 'Adds controls to Chrome, Edge or Firefox. It is quicker to roll out and suits mixed or unmanaged devices.' },
      { title: 'Access rules', desc: 'Decide which apps open, based on the person, device and location.' },
      { title: 'Data rules', desc: 'Control copy, paste, print, upload, download and screen capture.' },
    ],
  },
  why: {
    title: 'The browser is where *work and risk meet*',
    sub: 'Email, files, banking, HR and AI tools all open in the same window.',
    items: [
      { title: 'Phishing pages are short-lived', desc: 'A fake login page may exist for only a few hours. Blocklists arrive late, so the page itself has to be judged.' },
      { title: 'Extensions see everything', desc: 'A harmless-looking add-on may read every page a user opens, including email and customer records.' },
      { title: 'Personal devices need access', desc: 'Contractors and remote staff need one or two applications. Shipping a laptop or opening a VPN is more than the task requires.' },
    ],
  },
  features: {
    title: 'What it *can control*',
    sub: 'Rules follow the user and the data, not the office network.',
    items: [
      {
        title: 'Safe access for contractors and BYOD',
        desc: 'Give a supplier access to one internal application from their own laptop, without joining that laptop to your network. When the contract ends, the access ends with it.',
        points: ['Access to named applications only', 'Checks on user, device and location at each session', 'No company files left on the personal device'],
        visual: { kind: 'flow', title: 'Access for unmanaged devices', left: ['Contractor', 'Home laptop', 'Auditor'], center: 'Enterprise browser', does: ['Verify', 'Apply rules', 'Record'], right: ['CRM', 'Project portal', 'Finance app'], hot: 'Project portal' },
      },
      {
        title: 'Data protection inside the page',
        desc: 'Rules can differ by application and data type. A user might copy text between two company apps but not into personal webmail, or view a report without downloading it.',
        points: ['Copy, paste, print, upload and download controls', 'Masking and watermarks on sensitive pages', 'Limits on what is pasted into AI chatbots'],
        link: { label: 'Build a full data security plan', href: '/platform/data-security' },
        visual: { kind: 'policy', title: 'Browser data rules', items: [
          { t: 'Copy between company apps', on: true, tag: 'Allow', s: 'ok' },
          { t: 'Print payroll pages', on: true, tag: 'Watermark', s: 'med' },
          { t: 'Upload to personal storage', on: false, tag: 'Block', s: 'high' },
          { t: 'Paste client data into public AI', on: false, tag: 'Block', s: 'high' },
        ] },
      },
      {
        title: 'Protection from phishing and malicious pages',
        desc: 'The browser can study how a page looks and behaves: a copied login form, a new domain, a request to run a command. It can then warn the user or stop the password being submitted.',
        points: ['Fake login pages and lookalike domains', 'Pages that trick users into running commands', 'Harmful downloads and scripts'],
        visual: { kind: 'alerts', title: 'Browser threats today', items: [
          { t: 'Copy of the Microsoft sign-in page', note: 'Domain registered yesterday', s: 'high', tag: 'Blocked' },
          { t: 'Page asked the user to paste a command', note: 'Fake CAPTCHA', s: 'high', tag: 'Blocked' },
          { t: 'Download from an unknown site', note: 'Opened in isolation', s: 'med', tag: 'Contained' },
          { t: 'Supplier portal', note: 'Known and trusted', s: 'ok', tag: 'Allowed' },
        ] },
      },
      {
        title: 'Control of extensions and activity records',
        desc: 'You decide which extensions may run and see which ones are already installed. Session records help investigators understand what happened in a web app that has weak logs of its own.',
        points: ['Approved list for extensions', 'Records of important actions in sensitive apps', 'Events sent to your SIEM and SOC'],
        link: { label: 'See next-gen SIEM', href: '/platform/next-gen-siem' },
        visual: { kind: 'meters', title: 'Extensions in use', items: [
          { t: 'Approved', pct: 72, tag: '72%', s: 'ok' },
          { t: 'Waiting for review', pct: 19, tag: '19%', s: 'med' },
          { t: 'Can read all sites, not approved', pct: 9, tag: '9%', s: 'high' },
        ] },
      },
    ],
  },
  steps: {
    title: 'How a roll-out *usually runs*',
    items: [
      { title: 'Choose a group', desc: 'Start with one clear need, such as contractors or a call centre.' },
      { title: 'Pick the model', desc: 'We compare a dedicated browser and an extension for your devices.' },
      { title: 'Write the rules', desc: 'Set access and data rules for each application, beginning in monitor mode.' },
      { title: 'Pilot', desc: 'Fix broken pages and unclear messages with a small group.' },
      { title: 'Extend', desc: 'Add teams and applications, and send events to the SOC.' },
    ],
  },
  useCases: {
    title: 'When an enterprise browser *makes sense*',
    items: [
      { title: 'Contractors and suppliers', desc: 'Quick access to selected apps, with a clean end when the work finishes.' },
      { title: 'Call centres and branches', desc: 'Let staff see customer details without copying or saving them.' },
      { title: 'Reducing VDI', desc: 'Move people who only use web apps off costly virtual desktops.' },
      { title: 'Mergers and new offices', desc: 'Give new colleagues access on the first day, before networks are joined.' },
      { title: 'Safe use of AI tools', desc: 'Allow the approved assistant and control what is pasted into others.' },
      { title: 'Executives who travel', desc: 'Protect sessions on hotel and airport networks with stronger checks.' },
    ],
  },
  compare: {
    title: 'Enterprise browser vs VDI *vs VPN*',
    sub: 'The right answer depends on the applications people use.',
    cols: ['', 'Enterprise browser', 'VDI', 'VPN'],
    rows: [
      ['What the user gets', 'Protected web apps', 'A complete remote desktop', 'A connection to the network'],
      ['Works for', 'Web and SaaS applications', 'Web and older desktop applications', 'Any network application'],
      ['Control over data', 'Strong, inside each page', 'Strong, data stays on the server', 'Little once connected'],
      ['User experience', 'Close to a normal browser', 'Depends on connection and servers', 'Normal, plus a connection step'],
      ['Main limitation', 'Does not cover desktop software', 'Cost and maintenance', 'Often gives wider access than needed'],
    ],
  },
  delivery: {
    title: 'Advice first, *product second*',
    text: 'We do not sell our own browser. We help you decide whether you need one, choose a suitable product, set the rules and connect its events to your monitoring.',
    items: [
      { type: 'Project', title: 'Needs review and product selection', desc: 'Applications, user groups, devices and total cost compared side by side. Scope agreed with you.' },
      { type: 'Raptor Eye', title: 'IAM and network access control', desc: 'Sign-in and device checks that work together with browser rules.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Managed security services', desc: 'Ongoing operation of web, email and endpoint protection.', href: '/cybersecurity-services/managed-security-services' },
      { type: 'Service', title: 'Security awareness training', desc: 'Help people recognise fake login pages and risky extensions.', href: '/cybersecurity-services/security-awareness-training' },
    ],
  },
  compliance: {
    title: 'Support for *access and data rules*',
    items: [
      { title: 'NCA ECC', desc: 'Supports controls for remote access, web protection and data handling.' },
      { title: 'NCA telework controls', desc: 'Helps protect sessions when staff work away from the office.' },
      { title: 'PDPL', desc: 'Limits copying and downloading of personal data and records who viewed it.' },
      { title: 'PCI DSS', desc: 'Can reduce exposure of card data on support and call centre screens.' },
    ],
  },
  terms: [
    { t: 'Managed device', d: 'A device your company owns or controls and can check for security.' },
    { t: 'BYOD', d: 'Bring your own device: using a personal laptop or phone for work.' },
    { t: 'VDI', d: 'Virtual desktop infrastructure: a full desktop that runs on a server and is viewed remotely.' },
    { t: 'Remote browser isolation', d: 'Opening a web page on a separate server so that harmful code never reaches the device.' },
    { t: 'ZTNA', d: 'Zero trust network access: access to one application at a time after checking the user and device.' },
    { t: 'Session hijacking', d: 'Stealing the cookie or token that keeps a user signed in.' },
  ],
  faqs: [
    { q: 'What is the difference between an enterprise browser and a normal browser?', a: 'Both open the same websites. An enterprise browser adds central rules for access, data handling, extensions and logging, so the company can protect what happens inside each session.' },
    { q: 'Do staff have to stop using Chrome or Edge?', a: 'Not always. Some products are separate browsers and others are extensions for the browser people already use. We help you weigh control against convenience.' },
    { q: 'Can an enterprise browser replace a VPN or VDI?', a: 'It can for people who only use web and SaaS applications. If they need older desktop software or full network access, a VPN, ZTNA or VDI may still be needed for that group.' },
    { q: 'Is it safe for personal devices?', a: 'That is one of its strongest uses. Company rules apply only inside the work browser, and data can be kept from being saved to the personal device.' },
    { q: 'Does it replace endpoint security?', a: 'No. It protects activity in the browser. You still need endpoint security for malware, vulnerable software and attacks outside the browser.' },
    { q: 'Will it record employees’ private browsing?', a: 'It should not. Rules can be limited to work applications, and we recommend telling staff clearly what is recorded and why.' },
    { q: 'Which enterprise browser is best?', a: 'There is no single answer. It depends on your applications, how many devices are unmanaged, language needs and budget. We test a short list with your own applications before you decide.' },
  ],
};
