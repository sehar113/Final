// /platform/exposure-management

export default {
  slug: 'exposure-management',
  navLabel: 'Exposure Management',
  metaTitle: 'Exposure Management & CTEM: Fix What Matters | AbSol',
  metaDescription: 'Exposure management and CTEM explained: find assets, vulnerabilities and attack paths, rank them by real risk, prove they are exploitable and get them fixed.',
  keywords: ['exposure management', 'CTEM', 'continuous threat exposure management', 'vulnerability management', 'attack surface management', 'attack path analysis', 'risk-based vulnerability management'],
  eyebrow: 'Platform · Exposure Management',
  title: 'Exposure management:',
  titleAccent: 'fix what matters first',
  lead: 'You will never patch everything. Find the few weaknesses an attacker would really use.',
  intro: 'A scanner can list thousands of findings. We add what a scanner does not know: which systems matter, which weaknesses are being attacked and how they connect. Then we help you close them.',
  hero: {
    kind: 'matrix', title: 'Findings by real risk', alt: 'Chart placing vulnerabilities by business impact and likelihood of attack, with a public VPN flaw at the top right',
    xLabel: 'Likelihood of attack', yLabel: 'Business impact',
    items: [{ t: 'Public VPN flaw', x: 88, y: 86, s: 'high', left: true }, { t: 'Shared admin password', x: 74, y: 66, s: 'high', left: true }, { t: 'Old test site', x: 62, y: 30, s: 'med' }, { t: 'Database behind firewall', x: 14, y: 78, s: 'med' }, { t: 'Printer firmware', x: 10, y: 20, s: 'info' }],
  },
  what: {
    title: 'What is *exposure management?*',
    paragraphs: [
      'Exposure management is a continuous way to find, rank and reduce everything an attacker could use against you. That includes software vulnerabilities, but also weak settings, excessive permissions, forgotten systems, leaked passwords and gaps in security controls.',
      'Continuous threat exposure management (CTEM) is the best-known method for running it. It works in five repeating stages: scoping, discovery, prioritisation, validation and mobilisation. The goal is fewer ways in, and not simply a longer report.',
    ],
    points: [
      { title: 'See everything', desc: 'Internet-facing, internal, cloud and unmanaged assets.' },
      { title: 'Judge the risk', desc: 'Active exploitation, exposure and business value together.' },
      { title: 'Prove it', desc: 'Test whether a weakness can really be used.' },
      { title: 'Get it fixed', desc: 'An owner, a deadline and a check that the fix worked.' },
    ],
  },
  why: {
    title: 'Why scan-and-patch *falls behind*',
    sub: 'The list grows faster than any IT team can work through it.',
    items: [
      { title: 'Severity is not risk', desc: 'A “critical” flaw on an isolated test machine may matter less than a “medium” one on your public payment site.' },
      { title: 'Unknown assets are never scanned', desc: 'Old subdomains, trial servers and supplier systems stay online without an owner, and attackers find them first.' },
      { title: 'Attackers combine small gaps', desc: 'A weak password, an open share and an old server look minor one by one. Together they may lead to your main database.' },
    ],
  },
  features: {
    title: 'From endless findings *to a short list*',
    sub: 'Every item should come with a reason, an owner and a next step.',
    items: [
      {
        title: 'Attack surface discovery',
        desc: 'We map what the internet can see: domains, addresses, cloud services, login pages and certificates. Then we compare it with your own inventory. The differences are often the most interesting part.',
        points: ['External assets, including forgotten ones', 'Internal devices found through network monitoring', 'An owner agreed for every asset'],
        visual: { kind: 'radar', title: 'Internet-facing assets', items: [
          { t: 'Old booking site, no owner', s: 'high' }, { t: 'Remote desktop open to all', s: 'high' }, { t: 'Certificate expires in 6 days', s: 'med' }, { t: 'Main website', s: 'ok' }, { t: 'Customer portal', s: 'ok' },
        ] },
      },
      {
        title: 'Risk-based prioritisation',
        desc: 'We combine CVE severity with signs of real attacks, such as CISA’s Known Exploited Vulnerabilities list and the EPSS likelihood score. We then add your context: exposure, business value and existing protection.',
        points: ['CVSS, EPSS and known exploitation considered together', 'Business owners help to rate the assets', 'A short list for this week and not 4,000 lines'],
        visual: { kind: 'alerts', title: 'This week’s list', items: [
          { t: 'VPN gateway flaw', note: 'Exploited in the wild, public', s: 'high', tag: '1' },
          { t: 'Same admin password on 60 PCs', note: 'No CVE, easy to abuse', s: 'high', tag: '2' },
          { t: 'Web server library', note: 'Exploit published, public', s: 'med', tag: '3' },
          { t: '3,912 other findings', note: 'Handled by normal patching', s: 'ok', tag: 'Later' },
        ] },
      },
      {
        title: 'Attack path analysis',
        desc: 'We trace how an attacker could move from a first foothold to something valuable. Often one change, such as removing a permission or separating a server, closes many routes at once.',
        points: ['Paths to your most critical systems', 'The point where one fix blocks most routes', 'Easy to explain to managers and auditors'],
        link: { label: 'Reduce identity risk', href: '/platform/identity-security' },
        visual: { kind: 'graph', title: 'Shortest path to the ERP', path: ['Old website', 'Web server', 'Saved password', 'Admin PC', 'ERP'], side: ['Mail', 'File share', 'Backup', 'HR'] },
      },
      {
        title: 'Validation by real testers',
        desc: 'A finding on paper can be wrong. Our penetration testers check safely whether the weakness can be used, and whether your monitoring notices. After the repair, they test it again.',
        points: ['Controlled exploitation with agreed rules', 'Check that alerts reach the SOC', 'Retest and written confirmation'],
        link: { label: 'VAPT services', href: '/vapt' },
        visual: { kind: 'timeline', title: 'Validation: VPN gateway', items: [
          { time: 'Day 1', t: 'Weakness reported by the scan', s: 'med' },
          { time: 'Day 2', t: 'Tester confirms access is possible', s: 'high' },
          { time: 'Day 2', t: 'SOC did not receive an alert', s: 'high' },
          { time: 'Day 3', t: 'Update installed and new detection added', s: 'ok' },
          { time: 'Day 4', t: 'Retest: attack fails and alert appears', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'The five stages *of CTEM*',
    items: [
      { title: 'Scope', desc: 'Choose the services and data that matter most to the business for this cycle.' },
      { title: 'Discover', desc: 'Find assets, vulnerabilities, weak settings and risky permissions.' },
      { title: 'Prioritise', desc: 'Rank by likelihood of attack, exposure and business impact.' },
      { title: 'Validate', desc: 'Test which exposures can be used and whether defences respond.' },
      { title: 'Mobilise', desc: 'Assign owners, fix, retest and begin the next cycle.' },
    ],
  },
  useCases: {
    title: 'Where exposure management *helps*',
    items: [
      { title: 'A growing patch backlog', desc: 'Give IT a realistic list, based on what attackers use today.' },
      { title: 'Reporting to the board', desc: 'Show risk going down with a few clear measures, not raw counts.' },
      { title: 'New critical flaw in the news', desc: 'Answer quickly whether you have it, where it is and whether it is exposed.' },
      { title: 'Buying a company', desc: 'See what you are taking on before the networks are connected.' },
      { title: 'Between yearly penetration tests', desc: 'Keep finding changes during the months when nobody is testing.' },
      { title: 'Supplier exposure', desc: 'Review internet-facing risks of partners who connect to you.' },
    ],
  },
  compare: {
    title: 'Vulnerability management *vs exposure management*',
    sub: 'Vulnerability management remains essential. Exposure management builds on it.',
    cols: ['', 'Vulnerability management', 'Exposure management (CTEM)'],
    rows: [
      ['Looks for', 'Known software flaws (CVEs)', 'CVEs, settings, permissions, unknown assets, leaked passwords'],
      ['Scope', 'Assets in the scanner', 'Business services, inside and outside'],
      ['Ranks by', 'Technical severity', 'Likelihood of attack and business impact'],
      ['Proof', 'Usually none', 'Tested in the validation stage'],
      ['Who takes part', 'IT and security', 'IT, security and business owners'],
      ['Measure of success', 'Patches installed', 'Attack paths closed'],
    ],
  },
  delivery: {
    title: 'Tools find it, *people finish it*',
    text: 'We can run one assessment or the whole cycle. Many clients begin with VAPT and move to continuous management once the first results are in.',
    items: [
      { type: 'Service', title: 'VAPT', desc: 'Vulnerability assessment and penetration testing for networks, applications, cloud and APIs.', href: '/vapt' },
      { type: 'Raptor Eye', title: 'Vulnerability detection and patch management', desc: 'Continuous checks on endpoints and updates ranked by risk.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Cyber risk assessment', desc: 'Rate risks in business terms and agree on treatment.', href: '/cybersecurity-services/risk-assessment' },
      { type: 'Project', title: 'CTEM programme design', desc: 'Scope, roles, tools and reporting for a repeating cycle, agreed with your team.' },
    ],
  },
  compliance: {
    title: 'Testing and patching *that auditors expect*',
    items: [
      { title: 'NCA ECC', desc: 'Supports the subdomains on vulnerability management and penetration testing.' },
      { title: 'SAMA CSF', desc: 'Evidence of regular testing, ranking and repair.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports the control on management of technical vulnerabilities (Annex A 8.8).' },
      { title: 'PCI DSS', desc: 'Vulnerability scans, penetration tests and timely patching for card environments.' },
    ],
  },
  terms: [
    { t: 'CTEM', d: 'Continuous threat exposure management: a five-stage, repeating programme for reducing exposure.' },
    { t: 'Attack surface', d: 'Every point where someone could try to get in.' },
    { t: 'CVE', d: 'Common Vulnerabilities and Exposures: a public ID for a known software flaw.' },
    { t: 'CVSS', d: 'A score from 0 to 10 for the technical severity of a vulnerability.' },
    { t: 'EPSS', d: 'Exploit Prediction Scoring System: an estimate of how likely a flaw is to be attacked soon.' },
    { t: 'KEV', d: 'Known Exploited Vulnerabilities: a list kept by the US agency CISA of flaws used in real attacks.' },
  ],
  faqs: [
    { q: 'What is the difference between exposure management and vulnerability management?', a: 'Vulnerability management focuses on known software flaws. Exposure management also covers weak settings, excessive access, unknown assets and leaked passwords, and tests which of them can really be used.' },
    { q: 'What does CTEM stand for?', a: 'CTEM stands for continuous threat exposure management. It is a repeating programme with five stages: scoping, discovery, prioritisation, validation and mobilisation.' },
    { q: 'Do we still need penetration testing?', a: 'Yes. Penetration testing is one of the best ways to validate exposures. CTEM adds the continuous work before and after the test.' },
    { q: 'Which vulnerabilities should we fix first?', a: 'Start with flaws that are being exploited and are reachable from the internet, then those on the way to critical systems. A high severity score alone is not a good enough reason.' },
    { q: 'What if a system cannot be patched?', a: 'Reduce the exposure in another way. Separate it on the network, limit access, add monitoring and record the accepted risk with a review date.' },
    { q: 'Is this suitable for a small IT team?', a: 'Yes, and a small team may gain the most, because a short and realistic list saves its time. Start with internet-facing systems and administrator accounts.' },
    { q: 'How do we measure progress?', a: 'Useful measures include the time to fix exploited flaws, the number of unknown assets, open paths to critical systems and the share of fixes confirmed by a retest.' },
  ],
};
