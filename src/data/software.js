// Content for /software-development and /software-development/[service] (10% of the site focus).
// Same page schema as src/data/cyber/services.js, rendered by CyberServicePage.

const CUSTOM_SOFTWARE = {
  slug: 'custom-software',
  navLabel: 'Custom Software Development',
  metaTitle: 'Custom Software Development Services | Absolute Solutions',
  metaDescription:
    'Custom software development for enterprises: business applications, portals and workflow systems built securely by an ISO 27001 certified team since 2003.',
  keywords: ['custom software development', 'enterprise software development', 'business application development', 'bespoke software', 'secure software development'],
  eyebrow: 'Software · Custom Development',
  title: 'Custom Software',
  titleAccent: 'Development',
  lead: 'Software that fits your business — and is secure from day one.',
  intro:
    'We design and build business applications, portals and workflow systems around how your organisation actually works, with security testing built into every release.',
  stats: [
    { value: '2003', label: 'Building software since' },
    { value: 'ISO', label: '27001 & 9001 certified' },
    { value: 'EN/AR', label: 'Bilingual interfaces' },
  ],
  panelTitle: 'build · release 2.4',
  panelStatus: 'deployed',
  coversHeading: 'What we build',
  coversSub: 'Delivered by our engineering center in Lahore with project leadership in Riyadh.',
  covers: [
    { id: 'business-apps', title: 'Business Applications', desc: 'Inventory, document management, HR, procurement and case management systems.', points: ['Workflow & approvals', 'Role-based access', 'Reporting & audit trails'] },
    { id: 'portals', title: 'Portals & Dashboards', desc: 'Customer, partner and employee portals connected to your back-office systems.', points: ['Self-service features', 'SSO integration', 'Responsive design'] },
    { id: 'modernisation', title: 'Legacy Modernisation', desc: 'Move ageing systems to modern, maintainable and secure platforms.', points: ['Re-architecture', 'Data migration', 'Phased cut-over'] },
    { id: 'secure-sdlc', title: 'Secure by Design', desc: 'Every project includes threat modelling, code review and security testing.', points: ['OWASP-aligned coding', 'Pre-release VAPT', 'Documented handover'] },
  ],
  steps: [
    { title: 'Discovery', desc: 'Requirements, users and integrations are documented.' },
    { title: 'Design', desc: 'Architecture, UX and security controls are agreed.' },
    { title: 'Build in Sprints', desc: 'Working features delivered every two weeks.' },
    { title: 'Test & Secure', desc: 'QA and security testing before every release.' },
    { title: 'Launch & Support', desc: 'Deployment, training and ongoing maintenance.' },
  ],
  deliverables: [
    { title: 'Production Application', audience: 'For your users', desc: 'Tested, secured and deployed software.', featured: true },
    { title: 'Source Code & Documentation', audience: 'For your IT team', desc: 'Full ownership of code, architecture and manuals.' },
    { title: 'Security Test Report', audience: 'For management & auditors', desc: 'Evidence the application passed security testing.' },
  ],
  faqs: [
    { q: 'How long does custom software development take?', a: 'A focused application can go live in two to four months; larger enterprise systems are delivered in phases so value arrives early.' },
    { q: 'Do we own the source code?', a: 'Yes. You receive the full source code, documentation and the rights to modify and maintain it.' },
    { q: 'How do you make sure the software is secure?', a: 'Security is built into our development process with threat modelling, secure code review and penetration testing before release.' },
  ],
  related: ['web-mobile-apps', 'qa-testing', 'enterprise-integration'],
};

const WEB_MOBILE_APPS = {
  slug: 'web-mobile-apps',
  navLabel: 'Web & Mobile App Development',
  metaTitle: 'Web & Mobile App Development Services | Absolute Solutions',
  metaDescription:
    'Web and mobile app development: modern web applications and Android and iOS apps, bilingual Arabic/English, secure APIs and penetration tested before launch.',
  keywords: ['web application development', 'mobile app development', 'Android app development', 'iOS app development', 'Arabic app development'],
  eyebrow: 'Software · Web & Mobile',
  title: 'Web & Mobile',
  titleAccent: 'App Development',
  lead: 'Fast, beautiful apps your users can trust.',
  intro:
    'We build web applications and Android and iOS apps with clean design, bilingual support and secure back ends — tested by our own security team before launch.',
  stats: [
    { value: 'iOS', label: '& Android' },
    { value: 'RTL', label: 'Arabic-ready UI' },
    { value: 'VAPT', label: 'Before every launch' },
  ],
  panelTitle: 'app · build pipeline',
  panelStatus: 'shipping',
  coversHeading: 'What we deliver',
  coversSub: 'Native and cross-platform options, chosen to fit your goals and budget.',
  covers: [
    { id: 'web-apps', title: 'Web Applications', desc: 'Modern, responsive web apps and SaaS platforms.', points: ['React / Next.js', 'Fast & SEO-friendly', 'Accessible design'] },
    { id: 'mobile-apps', title: 'Mobile Apps', desc: 'Android and iOS apps, native or cross-platform.', points: ['Flutter / React Native', 'Native Swift & Kotlin', 'App store release'] },
    { id: 'apis', title: 'APIs & Back Ends', desc: 'Secure, scalable APIs that power your apps.', points: ['REST & GraphQL', 'Authentication & MFA', 'Cloud hosting'] },
    { id: 'ux', title: 'UX / UI Design', desc: 'Interfaces designed for real users in Arabic and English.', points: ['User research', 'Prototypes', 'Design systems'] },
  ],
  steps: [
    { title: 'Plan', desc: 'Goals, users and features are prioritised.' },
    { title: 'Design', desc: 'Wireframes and prototypes tested with users.' },
    { title: 'Develop', desc: 'Front end, back end and APIs built in sprints.' },
    { title: 'Test & Secure', desc: 'Functional, performance and security testing.' },
    { title: 'Launch & Grow', desc: 'Store release, analytics and continuous improvement.' },
  ],
  deliverables: [
    { title: 'Live Web / Mobile App', audience: 'For your customers', desc: 'Published and ready to use.', featured: true },
    { title: 'Design System', audience: 'For your product team', desc: 'Reusable components and guidelines.' },
    { title: 'Security Certificate', audience: 'For clients & partners', desc: 'VAPT report and certificate for the app.' },
  ],
  faqs: [
    { q: 'Should we build a native or cross-platform app?', a: 'Cross-platform frameworks such as Flutter suit most business apps and lower cost; native development is better for apps that need maximum performance or deep device features.' },
    { q: 'Do you support Arabic right-to-left interfaces?', a: 'Yes. We design and build bilingual apps with full right-to-left support for Arabic.' },
    { q: 'Do you publish apps to the App Store and Google Play?', a: 'Yes. We handle store preparation, submission and updates.' },
  ],
  related: ['custom-software', 'qa-testing', 'enterprise-integration'],
};

const QA_TESTING = {
  slug: 'qa-testing',
  navLabel: 'QA & Software Testing',
  metaTitle: 'QA & Software Testing Services — Automation | AbSol',
  metaDescription:
    'QA and software testing services: test automation, functional, performance and regression testing, plus dedicated QA teams for enterprise software.',
  keywords: ['QA testing services', 'software testing services', 'test automation', 'performance testing', 'regression testing', 'QA outsourcing'],
  eyebrow: 'Software · Quality Assurance',
  title: 'QA & Software',
  titleAccent: 'Testing',
  lead: 'Release with confidence, every time.',
  intro:
    'Our QA engineers test your web, mobile and enterprise applications — manually and with automation — so bugs are caught before your users ever see them.',
  stats: [
    { value: 'Auto', label: 'Test automation' },
    { value: '4', label: 'Testing types' },
    { value: 'CI/CD', label: 'Pipeline ready' },
  ],
  panelTitle: 'test-suite · 1,248 passed',
  panelStatus: 'passing',
  coversHeading: 'Testing we provide',
  coversSub: 'As project-based testing or a dedicated QA team.',
  covers: [
    { id: 'automation', title: 'Test Automation', desc: 'Automated test suites that run on every build.', points: ['Selenium, Playwright, Cypress', 'API test automation', 'CI/CD integration'] },
    { id: 'functional', title: 'Functional & Regression', desc: 'Make sure every feature works — and keeps working after changes.', points: ['Test case design', 'Regression packs', 'UAT support'] },
    { id: 'performance', title: 'Performance & Load', desc: 'Check your system stays fast under real-world load.', points: ['Load & stress tests', 'Bottleneck analysis', 'Capacity planning'] },
    { id: 'dedicated-qa', title: 'Dedicated QA Teams', desc: 'Experienced QA engineers embedded in your delivery team.', points: ['Flexible team size', 'Your tools & process', 'Daily reporting'] },
  ],
  steps: [
    { title: 'Assess', desc: 'We review your application, risks and current testing.' },
    { title: 'Plan', desc: 'Test strategy, coverage and tools are agreed.' },
    { title: 'Design & Automate', desc: 'Test cases written and automated where it pays off.' },
    { title: 'Execute', desc: 'Testing runs in each sprint and release cycle.' },
    { title: 'Report', desc: 'Clear defect and quality reports for every release.' },
  ],
  deliverables: [
    { title: 'Test Strategy', audience: 'For project managers', desc: 'Scope, approach, tools and coverage targets.' },
    { title: 'Automated Test Suite', audience: 'For developers', desc: 'Maintainable tests running in your pipeline.', featured: true },
    { title: 'Release Quality Report', audience: 'For management', desc: 'Defects, coverage and go/no-go recommendation.' },
  ],
  faqs: [
    { q: 'What is the difference between QA testing and security testing?', a: 'QA testing checks that software works as intended; security testing checks that it cannot be misused by attackers. We offer both, and recommend combining them before major releases.' },
    { q: 'Which test automation tools do you use?', a: 'We commonly use Selenium, Playwright, Cypress, Appium, Postman and JMeter, and can work with the tools you already use.' },
    { q: 'Can you provide a dedicated QA team?', a: 'Yes. We provide dedicated QA engineers who work within your process and tools, scaling up or down as needed.' },
  ],
  related: ['custom-software', 'web-mobile-apps', 'enterprise-integration'],
};

const ENTERPRISE_INTEGRATION = {
  slug: 'enterprise-integration',
  navLabel: 'Enterprise Integration (IBM MQ / Maximo)',
  shortLabel: 'Enterprise Integration',
  metaTitle: 'Enterprise Integration — IBM MQ, ACE & Maximo | AbSol',
  metaDescription:
    'Enterprise integration services: IBM MQ and App Connect (ACE) middleware, IBM Maximo managed services, API integration and secure system-to-system messaging.',
  keywords: ['enterprise integration', 'IBM MQ consulting', 'IBM App Connect', 'IBM Maximo managed services', 'middleware integration', 'API integration'],
  eyebrow: 'Software · Integration',
  title: 'Enterprise',
  titleAccent: 'Integration',
  lead: 'Connect your systems reliably and securely.',
  intro:
    'Our IBM middleware and Maximo specialists keep your critical systems talking to each other — with secure messaging, well-designed APIs and expert support.',
  stats: [
    { value: 'IBM', label: 'Middleware specialists' },
    { value: 'MQ', label: '& App Connect' },
    { value: 'MAS', label: 'Maximo support' },
  ],
  panelTitle: 'mq-broker · queues healthy',
  panelStatus: 'connected',
  coversHeading: 'What we integrate and support',
  coversSub: 'Design, implementation, upgrades and managed support.',
  covers: [
    { id: 'ibm-mq', title: 'IBM MQ & App Connect', desc: 'Reliable, secure messaging and integration between enterprise systems.', points: ['Design & implementation', 'Upgrades & migration', 'TLS & access hardening'] },
    { id: 'maximo', title: 'IBM Maximo Managed Services', desc: 'Support, upgrades and enhancements for IBM Maximo and Maximo Application Suite.', points: ['MAS upgrades', 'Configuration & reports', 'Ongoing support'] },
    { id: 'api', title: 'API Integration', desc: 'Modern APIs that connect ERPs, CRMs, portals and partners.', points: ['API design & gateways', 'Event-driven integration', 'Partner connectivity'] },
    { id: 'security', title: 'Secure Integration', desc: 'Integrations reviewed and tested by our security team.', points: ['Encryption & certificates', 'API security testing', 'Monitoring & alerts'] },
  ],
  steps: [
    { title: 'Assess', desc: 'Current integrations, platforms and pain points are reviewed.' },
    { title: 'Design', desc: 'Integration architecture and security controls agreed.' },
    { title: 'Implement', desc: 'Integrations built, configured and tested.' },
    { title: 'Secure & Test', desc: 'Performance and security testing before go-live.' },
    { title: 'Support', desc: 'Managed support and monitoring after launch.' },
  ],
  deliverables: [
    { title: 'Integration Architecture', audience: 'For architects', desc: 'Target design for messaging and APIs.' },
    { title: 'Working Integrations', audience: 'For operations', desc: 'Tested, monitored and documented connections.', featured: true },
    { title: 'Support Reports', audience: 'For IT management', desc: 'Incidents, changes and platform health.' },
  ],
  faqs: [
    { q: 'What is IBM MQ used for?', a: 'IBM MQ is enterprise messaging middleware that reliably moves data between applications, guaranteeing delivery even when systems are busy or temporarily offline. It is widely used in banking and government.' },
    { q: 'Do you support upgrades to IBM Maximo Application Suite (MAS)?', a: 'Yes. Our Maximo specialists plan and deliver upgrades to MAS, along with configuration, reporting and ongoing managed support.' },
    { q: 'Can you integrate non-IBM systems?', a: 'Yes. We integrate ERPs, CRMs, cloud services and partner systems through modern APIs and event-driven architecture.' },
  ],
  related: ['custom-software', 'qa-testing', 'web-mobile-apps'],
};

export const SOFTWARE_PAGES = [CUSTOM_SOFTWARE, WEB_MOBILE_APPS, QA_TESTING, ENTERPRISE_INTEGRATION];

export const SOFTWARE_PAGE_BY_SLUG = Object.fromEntries(SOFTWARE_PAGES.map((p) => [p.slug, p]));

export const SOFTWARE_CARDS = Object.fromEntries(
  SOFTWARE_PAGES.map((p) => [p.slug, { slug: p.slug, href: `/software-development/${p.slug}`, title: p.shortLabel || p.navLabel, desc: p.lead }])
);

export const SOFTWARE_HUB = {
  path: '/software-development',
  label: 'Software Development',
  metaTitle: 'Secure Software Development Services | Absolute Solutions',
  metaDescription:
    'Secure software development: custom business applications, web and mobile apps, QA and test automation, and IBM MQ / Maximo enterprise integration.',
  keywords: ['software development company', 'secure software development', 'custom software', 'mobile app development', 'QA testing', 'IBM MQ'],
  eyebrow: 'Software Development',
  title: 'Software',
  titleAccent: 'Development',
  lead: 'Secure software, engineered since 2003.',
  intro:
    'Alongside our security practice, our engineers build and maintain the applications, apps and integrations enterprises rely on — every one tested by our own security team.',
  pillarsHeading: 'Built, tested and secured in-house',
  pillars: [
    { num: '01', title: 'Build', desc: 'Custom applications, web and mobile apps.', href: '/software-development/custom-software' },
    { num: '02', title: 'Test', desc: 'QA, automation and performance testing.', href: '/software-development/qa-testing' },
    { num: '03', title: 'Connect', desc: 'IBM MQ, Maximo and API integration.', href: '/software-development/enterprise-integration' },
  ],
  why: [
    { title: 'Security built in', desc: 'Every release is reviewed and tested by our cybersecurity team.' },
    { title: 'Long track record', desc: 'Enterprise software delivered across Saudi Arabia and beyond since 2003.' },
    { title: 'Certified quality', desc: 'ISO 9001 and ISO 27001 certified processes.' },
    { title: 'You own the code', desc: 'Full source code and documentation handed over.' },
  ],
  faqs: [
    { q: 'What software development services do you offer?', a: 'We offer custom software development, web and mobile app development, QA and software testing, and enterprise integration including IBM MQ, App Connect and IBM Maximo.' },
    { q: 'Where is your development team based?', a: 'Our engineering center is in Lahore, Pakistan, with project leadership and client teams at our Riyadh headquarters.' },
    { q: 'Do you maintain software after launch?', a: 'Yes. We provide support and maintenance agreements covering fixes, updates, security patches and new features.' },
  ],
};
