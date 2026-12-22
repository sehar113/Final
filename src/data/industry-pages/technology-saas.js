// /solutions/technology-saas
export default {
  slug: 'technology-saas',
  navLabel: 'Technology & SaaS',
  quoteLabel: 'software company security',
  metaTitle: 'Cybersecurity for SaaS & Technology Companies | AbSol',
  metaDescription: 'Cybersecurity for SaaS and software companies: test products and APIs, secure cloud and code, and answer enterprise security questionnaires with confidence.',
  keywords: ['SaaS security', 'cybersecurity for software companies', 'SaaS penetration testing', 'cloud security for startups', 'SOC 2 readiness', 'ISO 27001 for SaaS'],
  eyebrow: 'Solutions · Technology & SaaS',
  title: 'Technology and SaaS:',
  titleAccent: 'security that helps you sell',
  lead: 'Your customers trust your product with their data. Large customers will ask you to prove it.',
  intro: 'We help software companies, cloud providers and IT firms to build safer products, protect their cloud and get through security reviews without slowing down releases.',
  hero: { kind: 'playbook', title: 'Release check', alt: 'Security steps in a software release, from a code change to a safe launch', items: [{ t: 'Code change submitted', type: 'trigger' }, { t: 'Scan code, secrets and libraries', type: 'action' }, { t: 'AI explains the finding', type: 'ai' }, { t: 'Developer fixes, lead approves', type: 'approval' }, { t: 'Released with a record', type: 'done' }] },
  what: {
    title: 'Security as *part of the product*',
    paragraphs: [
      'For a software company, a security incident does not stay internal. One weakness can reach every customer at once, and the news travels quickly.',
      'We work with developers and not only with the security officer. Findings arrive with examples and suggestions, checks become part of the pipeline and evidence is collected on the way, ready for the next customer or audit.',
    ],
    points: [
      { title: 'SaaS providers', desc: 'Tenants, APIs, cloud and support access.' }, { title: 'Software houses', desc: 'Safe delivery for many clients.' }, { title: 'IT service firms', desc: 'Protection of your access to customers.' }, { title: 'Start-ups', desc: 'The right level for each stage.' },
    ],
  },
  why: { title: 'What puts *software companies* at risk', items: [
    { title: 'Broken tenant separation', desc: 'If one customer can see the data of another, the damage to trust is immediate.' },
    { title: 'Leaked keys and tokens', desc: 'A secret in a code repository or build log can open the entire cloud account.' },
    { title: 'Attacks through the supply chain', desc: 'Harmful packages, build tools and extensions reach your product through the back door.' },
  ] },
  features: { title: 'Support for *builders*', items: [
    { title: 'Tests of product and API', desc: 'Our testers learn how your product works and then look for ways around it: other tenants, higher roles, skipped payments and unsafe integrations.', points: ['Focus on tenant separation and permissions', 'Findings with steps, examples and fixes', 'Summary letter for your customers'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'alerts', title: 'Product test', items: [{ t: 'Tenant A can read tenant B', note: 'Export API', s: 'high', tag: 'Critical' }, { t: 'Old API version still active', note: 'No rate limit', s: 'med', tag: 'Medium' }, { t: 'Password reset flow', note: 'No weakness found', s: 'ok', tag: 'Good' }] } },
    { title: 'Secure cloud and pipeline', desc: 'We review cloud accounts, containers, secrets and build systems. You receive settings as code where possible, so improvements stay in place.', points: ['Least privilege for people and services', 'Secret scanning and key rotation', 'Library checks and SBOM'], link: { label: 'About cloud security', href: '/platform/cloud-security' }, visual: { kind: 'graph', title: 'From a token to production', path: ['Public code', 'Build token', 'Pipeline', 'Cloud role', 'Database'], side: ['Backups', 'Logs', 'Staging', 'Support tool'] } },
    { title: 'Ready for customer reviews and audits', desc: 'We prepare your policies, evidence and standard answers, so that a questionnaire takes hours instead of weeks. We also accompany you on the way to ISO 27001 or SOC 2.', points: ['Gap assessment and realistic plan', 'Library of answers and evidence', 'Support during the external audit'], link: { label: 'About compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, visual: { kind: 'meters', title: 'Enterprise readiness', items: [{ t: 'Policies', pct: 90, s: 'ok', tag: 'Approved' }, { t: 'Access reviews', pct: 75, s: 'ok', tag: 'Quarterly' }, { t: 'Incident plan', pct: 50, s: 'med', tag: 'Draft' }, { t: 'Supplier checks', pct: 25, s: 'high', tag: 'To do' }] } },
    { title: 'Monitoring and response for your product', desc: 'We collect signals from the cloud, the application, your code platform and staff accounts. If a customer account is taken over or a token is misused, you know which data was touched and what to tell your customers.', points: ['Rules for tokens, exports and support access', 'Audit logs that your customers can trust', 'Prepared incident messages and contacts'], link: { label: 'About next-gen SIEM', href: '/platform/next-gen-siem' }, visual: { kind: 'search', title: 'Exports per hour', query: 'app:export tenant:*', bars: [6, 8, 7, 9, 8, 7, 64, 91, 22, 8, 7, 6], hotBars: [6, 7], items: [{ t: 'One token exports 40 projects', note: '03:12', s: 'high' }, { t: 'Token revoked', note: '03:15', s: 'ok' }, { t: 'Affected customer identified', note: '03:40', s: 'info' }] } },
  ] },
  steps: { title: 'In step with *your releases*', items: [
    { title: 'Understand', desc: 'Product, customers and architecture.' }, { title: 'Test', desc: 'Product, API and cloud.' }, { title: 'Fix', desc: 'Work directly with developers.' }, { title: 'Automate', desc: 'Checks in the build process.' }, { title: 'Prove', desc: 'Evidence for sales and audits.' },
  ] },
  useCases: { title: 'Moments when *companies call us*', items: [
    { title: 'A large customer asks questions', desc: 'Questionnaire, test report and contract terms.' }, { title: 'A product launch', desc: 'Independent test before going live.' }, { title: 'New AI features', desc: 'Checks for prompt injection and data leaks.' }, { title: 'An investment round', desc: 'Clear answers for technical due diligence.' }, { title: 'A move to a new market', desc: 'Local rules on data and security.' }, { title: 'A leaked secret', desc: 'Replace keys and check for misuse.' },
  ] },
  delivery: { title: 'Choose *a first step*', text: 'A focused test of the most important feature is often the quickest way to useful results.', items: [
    { type: 'Service', title: 'VAPT', desc: 'Web, mobile, API and cloud.', href: '/vapt' }, { type: 'Service', title: 'Cloud security services', desc: 'Accounts, containers, keys and pipelines.', href: '/cybersecurity-services/cloud-security-services' }, { type: 'Solution', title: 'Automated AI security testing', desc: 'Repeatable tests for AI features.', href: '/solutions/automated-ai-security-testing' }, { type: 'Service', title: 'SOC management', desc: 'Monitoring of cloud and product.', href: '/soc-management' },
  ] },
  compliance: { title: 'What customers *ask for*', items: [
    { title: 'ISO/IEC 27001', desc: 'Internationally recognised certification for security management.' }, { title: 'SOC 2', desc: 'An auditor’s report that US customers often request.' }, { title: 'NCA CCC and PDPL', desc: 'Cloud controls and personal data rules in Saudi Arabia.' }, { title: 'EU Cyber Resilience Act', desc: 'For software products sold in the EU. Reporting duties have applied since 11 September 2026.' },
  ] },
  faqs: [
    { q: 'Should we choose ISO 27001 or SOC 2?', a: 'Ask your customers. ISO 27001 is common in the Middle East and Europe, while US companies often ask for SOC 2. Many controls overlap, so work on one helps with the other.' },
    { q: 'Can you issue the certificate or SOC 2 report?', a: 'No. Certificates come from accredited bodies and SOC 2 reports from licensed CPA firms. We help you prepare and support you during the audit.' },
    { q: 'How often should a SaaS product be tested?', a: 'At least once a year and after major changes, such as a new login, payment or API. Automated checks should run with every release.' },
    { q: 'Do you test AI features?', a: 'Yes. We check for prompt injection, data leaks, excessive permissions and unsafe output, based on the OWASP Top 10 for LLM applications.' },
    { q: 'We are a start-up. What should come first?', a: 'MFA, secret management, separate production access, tested backups and an independent test before your first large customer.' },
    { q: 'Do you need our source code?', a: 'Not always. Tests work without it. Access to selected code makes the work deeper and faster, and we protect it under an NDA.' },
  ],
};
