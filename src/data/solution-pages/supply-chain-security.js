// /solutions/supply-chain-security
export default {
  slug: 'supply-chain-security',
  navLabel: 'Supply Chain Security',
  quoteLabel: 'supply chain security',
  metaTitle: 'Software Supply Chain Security & Vendor Risk | AbSol',
  metaDescription: 'Reduce third-party risk in software, AI models and suppliers. SBOMs, dependency checks, protected build pipelines, vendor reviews and monitored access.',
  keywords: ['supply chain security', 'software supply chain security', 'third-party risk management', 'SBOM', 'vendor risk assessment', 'Cyber Resilience Act', 'AI supply chain'],
  eyebrow: 'Solutions · Secure AI',
  title: 'Supply chain security:',
  titleAccent: 'trust, but check',
  lead: 'Your software contains code you did not write, and your suppliers hold keys you gave them.',
  intro: 'We help you see what is inside your applications and AI systems, check the companies behind them and watch the access they have to your network.',
  hero: {
    kind: 'graph', title: 'How one package reaches production', alt: 'Path from a compromised open-source package through the build system to the live customer application',
    path: ['Open-source package', 'Developer laptop', 'Build server', 'Release', 'Customer app'], side: ['AI model', 'Code store', 'Cloud keys', 'Supplier VPN'],
  },
  what: {
    title: 'What is *supply chain security?*',
    paragraphs: [
      'Supply chain security protects you from weaknesses in the products, code and companies that you depend on. An attacker who cannot enter through your front door may use a software update, a small library or a maintenance company.',
      'AI has made the chain longer. Models, datasets, plug-ins and agent connectors all come from somewhere, and many are downloaded with little checking.',
    ],
    points: [
      { title: 'Code', desc: 'Open-source packages and commercial components.' },
      { title: 'Build', desc: 'Repositories, build servers and release keys.' },
      { title: 'AI parts', desc: 'Models, datasets, plug-ins and connectors.' },
      { title: 'Suppliers', desc: 'Companies with your data or access to your systems.' },
    ],
  },
  why: {
    title: 'Why attackers like *the supply chain*',
    sub: 'One successful attack can open many doors.',
    items: [
      { title: 'It arrives with trust', desc: 'A signed update or a known supplier account rarely raises suspicion, so malicious activity stays hidden for longer.' },
      { title: 'It is hard to see', desc: 'An application may include hundreds of components. When a flaw becomes public, many teams cannot say whether they use the affected version.' },
      { title: 'Contracts are vague', desc: 'Agreements often say little about security, breach notices or how access ends when the work is finished.' },
    ],
  },
  features: {
    title: 'Cover the *whole chain*',
    sub: 'Begin with the part that carries the most risk for you.',
    items: [
      {
        title: 'Know your components (SBOM)',
        desc: 'A software bill of materials lists every component and version in an application. We help you create one automatically with each release and use it to answer questions in minutes.',
        points: ['CycloneDX or SPDX format', 'Known vulnerabilities and licences checked', 'Search across all your applications'],
        visual: { kind: 'search', title: 'Where do we use it?', query: 'component:"image-parser" version:<2.4', bars: [10, 12, 10, 14, 12, 16, 60, 84, 40, 20, 14, 12], hotBars: [6, 7], items: [{ t: 'Customer portal', note: '2.1, public', s: 'high' }, { t: 'Mobile API', note: '2.3, public', s: 'high' }, { t: 'Internal reports', note: '2.4, fixed', s: 'ok' }] },
      },
      {
        title: 'Protect code and builds',
        desc: 'We review the path from a developer’s laptop to the live system. The usual improvements are strong sign-in, protected branches, short-lived secrets, signed releases and a short waiting period before new packages are used.',
        points: ['Secrets removed from code and history', 'Package names and versions pinned', 'Build servers separated and monitored'],
        link: { label: 'About application testing', href: '/vapt' },
        visual: { kind: 'playbook', title: 'A protected release', items: [{ t: 'Developer proposes a change', type: 'trigger' }, { t: 'Secret and package scan', type: 'action' }, { t: 'AI review of risky lines', type: 'ai' }, { t: 'Second person approves', type: 'approval' }, { t: 'Signed and released', type: 'done' }] },
      },
      {
        title: 'Check AI models and add-ons',
        desc: 'Models and agent connectors deserve the same care as code. We check the source, file format, licence and permissions, then test behaviour in a separate environment before use.',
        points: ['Approved sources and versions', 'Safe model formats without hidden code', 'Permission review for each connector'],
        link: { label: 'About agent security', href: '/solutions/agent-security' },
        visual: { kind: 'policy', title: 'Before a model is used', items: [{ t: 'Publisher verified', tag: 'Passed', s: 'ok' }, { t: 'File format cannot run code', tag: 'Passed', s: 'ok' }, { t: 'Licence allows business use', tag: 'Check', s: 'med' }, { t: 'Downloads a second file', on: false, tag: 'Stop', s: 'high' }] },
      },
      {
        title: 'Manage supplier risk',
        desc: 'Not every supplier needs a long questionnaire. We sort them by data and access, review the critical ones in depth and limit how each of them connects.',
        points: ['Risk tiers with matching checks', 'Security terms for contracts', 'Time-limited, recorded remote access'],
        link: { label: 'About compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' },
        visual: { kind: 'matrix', title: 'Supplier tiers', xLabel: 'Access to systems', yLabel: 'Sensitivity of data', items: [{ t: 'Payroll provider', x: 58, y: 88, s: 'high', left: true }, { t: 'IT support company', x: 90, y: 66, s: 'high', left: true }, { t: 'Marketing agency', x: 30, y: 40, s: 'med' }, { t: 'Office supplies', x: 6, y: 12, s: 'info' }] },
      },
    ],
  },
  steps: {
    title: 'Improve in *a sensible order*',
    items: [
      { title: 'List', desc: 'Applications, components, AI parts and suppliers.' },
      { title: 'Rank', desc: 'Sort by data, access and business impact.' },
      { title: 'Check', desc: 'Review the critical items in depth.' },
      { title: 'Control', desc: 'Add technical limits and contract terms.' },
      { title: 'Monitor', desc: 'Watch for new flaws and unusual access.' },
    ],
  },
  useCases: {
    title: 'Situations we *see often*',
    items: [
      { title: 'A new critical library flaw', desc: 'Find the affected systems on the same day.' },
      { title: 'Selling software to the EU', desc: 'Prepare SBOMs and vulnerability handling for the Cyber Resilience Act.' },
      { title: 'Outsourced development', desc: 'Set security rules and test what is delivered.' },
      { title: 'Remote maintenance', desc: 'Control when and how equipment vendors connect.' },
      { title: 'A breached supplier', desc: 'Check quickly whether you were affected.' },
      { title: 'Client questionnaires', desc: 'Prove that you manage your own suppliers.' },
    ],
  },
  delivery: {
    title: 'Tools and people *for the job*',
    text: 'Many improvements need process more than new products. We say which is which.',
    items: [
      { type: 'Service', title: 'VAPT', desc: 'Test applications, APIs and supplier connections.', href: '/vapt' },
      { type: 'Raptor Eye', title: 'PAM and NAC modules', desc: 'Give suppliers limited, recorded access.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Threat intelligence', desc: 'Early warning when a supplier is attacked.', href: '/cybersecurity-services/threat-intelligence' },
      { type: 'Project', title: 'Secure development review', desc: 'A check of repositories, pipelines and release keys, with scope agreed first.' },
    ],
  },
  compliance: {
    title: 'What the rules *expect*',
    items: [
      { title: 'NCA ECC', desc: 'Contains a domain on third-party and cloud computing cybersecurity.' },
      { title: 'SAMA CSF', desc: 'Covers contracts, outsourcing and cloud providers.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Annex A 5.19 to 5.23 address suppliers, the ICT supply chain and cloud services.' },
      { title: 'EU Cyber Resilience Act', desc: 'Reporting duties for product makers began on 11 September 2026. Most other duties apply from 11 December 2027.' },
    ],
  },
  terms: [
    { t: 'SBOM', d: 'Software bill of materials: a list of the components in a piece of software.' },
    { t: 'Dependency', d: 'Code from someone else that your application needs to run.' },
    { t: 'Typosquatting', d: 'Publishing a harmful package under a name that looks like a popular one.' },
    { t: 'Fourth party', d: 'A supplier of your supplier.' },
  ],
  faqs: [
    { q: 'What is a software supply chain attack?', a: 'It is an attack on something you trust, such as a library, an update or a service provider. The attacker uses it to reach many organisations at once.' },
    { q: 'Do we need an SBOM if we only buy software?', a: 'It helps to ask critical vendors for one. If you cannot get it, ask how they find and report vulnerabilities and how quickly they will inform you.' },
    { q: 'Does the EU Cyber Resilience Act affect companies outside Europe?', a: 'Yes, if they place products with digital elements on the EU market under their own name. Since 11 September 2026, actively exploited vulnerabilities and severe incidents must be reported, with an early warning due within 24 hours.' },
    { q: 'How many suppliers should we assess?', a: 'Start with those that hold sensitive data, connect to your network or would stop your business if they failed. For many companies that is a short list.' },
    { q: 'Can AI-generated code add supply chain risk?', a: 'Yes. AI tools may suggest outdated packages, or names that do not exist and that an attacker can register. Scans and human review remain necessary.' },
    { q: 'What if a supplier refuses to answer questions?', a: 'Look at public certificates and reports, limit their access and data, and record the risk. For a critical service, it may be time to look at alternatives.' },
  ],
};
