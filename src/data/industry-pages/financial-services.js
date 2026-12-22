// /solutions/financial-services
export default {
  slug: 'financial-services',
  navLabel: 'Financial Services',
  quoteLabel: 'financial sector security',
  metaTitle: 'Cybersecurity for Banks & Financial Services | AbSol',
  metaDescription: 'Cybersecurity for banks, insurers, finance companies and fintechs: detect fraud and account takeover, test critical systems and support SAMA CSF and PCI DSS.',
  keywords: ['cybersecurity for banks', 'financial services cybersecurity', 'SAMA cyber security framework', 'fintech security Saudi Arabia', 'PCI DSS', 'SWIFT security'],
  eyebrow: 'Solutions · Financial Services',
  title: 'Financial services security',
  titleAccent: 'built on trust',
  lead: 'Customers trust you with their money. Attackers know exactly where it is.',
  intro: 'We help banks, insurers, finance companies and fintechs to spot fraud and intrusions early, test the systems that move money and answer regulators with solid evidence.',
  hero: { kind: 'alerts', title: 'Payment monitoring', alt: 'Payment events in which an unusual transfer is held for review and a payroll run is cleared', items: [{ t: 'Transfer to a new beneficiary at night', note: 'Large amount, new device', s: 'high', tag: 'Held' }, { t: 'Five transfers in three minutes', note: 'One account', s: 'med', tag: 'Review' }, { t: 'Password reset, then new phone', note: 'Possible account takeover', s: 'high', tag: 'Locked' }, { t: 'Monthly payroll run', note: 'Known pattern', s: 'ok', tag: 'Cleared' }] },
  what: {
    title: 'Security at the speed *of money*',
    paragraphs: [
      'Financial firms face a double task. They must stop skilled criminals within seconds and prove to supervisors that their controls work every day.',
      'Fraud and cyberattacks now overlap. A stolen password becomes a fake transfer, and a hacked mailbox becomes a changed invoice. We bring security events and business events together, so both teams see the same picture.',
    ],
    points: [
      { title: 'Banks', desc: 'Core systems, channels, ATMs and payment networks.' }, { title: 'Insurance', desc: 'Claims, health data and partner portals.' }, { title: 'Finance companies', desc: 'Loan platforms and customer files.' }, { title: 'Fintech', desc: 'Apps, APIs and cloud environments.' },
    ],
  },
  why: { title: 'Threats that *cost the most*', items: [
    { title: 'Account takeover', desc: 'Criminals use stolen passwords, fake calls or SIM swaps to act as the customer.' },
    { title: 'Business email compromise', desc: 'A message in the name of a director or supplier leads to a real transfer.' },
    { title: 'Attacks on core systems', desc: 'Ransomware or misused administrator rights can stop branches, cards and apps at the same time.' },
  ] },
  features: { title: 'Protection for *money and data*', items: [
    { title: 'Connected monitoring', desc: 'Raptor Eye joins events from core banking, payment gateways, directories, endpoints and cloud. Unusual combinations are raised to analysts before the damage spreads.', points: ['Rules for beneficiary, time and device changes', 'Privileged sessions recorded', 'Alerts shared between fraud and security teams'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'timeline', title: 'Takeover attempt', items: [{ time: '21:02', t: 'Phone number changed', s: 'med' }, { time: '21:06', t: 'Login from a new device', s: 'high' }, { time: '21:09', t: 'New beneficiary added', s: 'high' }, { time: '21:09', t: 'Transfer held, customer called', s: 'ok' }] } },
    { title: 'Testing of channels and payment systems', desc: 'Our testers examine internet banking, mobile apps, APIs, internal networks and card environments. They look at business logic as well as technical flaws.', points: ['Limits, approvals and transfer flows', 'Open banking and partner APIs', 'Reports suited to auditors'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'meters', title: 'Test coverage this year', items: [{ t: 'Mobile banking', pct: 100, s: 'ok', tag: 'Tested' }, { t: 'Partner APIs', pct: 70, s: 'med', tag: '7 of 10' }, { t: 'Card environment', pct: 100, s: 'ok', tag: 'Tested' }, { t: 'Branch network', pct: 30, s: 'high', tag: 'Planned' }] } },
    { title: 'Support for SAMA and audit work', desc: 'We assess your maturity against the SAMA Cyber Security Framework, close gaps and prepare evidence. Log records, access reviews and incident files are collected as part of daily work.', points: ['Maturity assessment and target plan', 'Policies, standards and procedures', 'Preparation for reviews and self-assessments'], link: { label: 'About compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, visual: { kind: 'layers', title: 'SAMA CSF domains', items: [{ t: 'Leadership and governance', note: 'Roles, strategy, policy', s: 'ok' }, { t: 'Risk management and compliance', note: 'Assess and treat', s: 'ok' }, { t: 'Operations and technology', note: 'Largest gap today', s: 'high' }, { t: 'Third-party security', note: 'Contracts, outsourcing, cloud', s: 'med' }] } },
    { title: 'Cloud, partners and third parties', desc: 'Core banking providers, card processors and fintech partners all connect to your systems. We review these connections, check cloud settings and define what happens if a partner is attacked.', points: ['Register of critical providers and their access', 'Cloud settings compared with your policy', 'Exit and emergency plans for key partners'], link: { label: 'About supply chain security', href: '/solutions/supply-chain-security' }, visual: { kind: 'matrix', title: 'Provider risk', xLabel: 'Access to data', yLabel: 'Importance', items: [{ t: 'Card processor', x: 80, y: 84, s: 'high', left: true }, { t: 'Cloud host', x: 62, y: 66, s: 'med', left: true }, { t: 'SMS service', x: 44, y: 40, s: 'med' }, { t: 'Print shop', x: 14, y: 14, s: 'ok' }] } },
  ] },
  steps: { title: 'How we *start*', items: [
    { title: 'Map', desc: 'Critical services, payment flows and rules.' }, { title: 'Test', desc: 'Channels, internal access and response.' }, { title: 'Connect', desc: 'Bring key systems into monitoring.' }, { title: 'Prove', desc: 'Build evidence and reports.' }, { title: 'Rehearse', desc: 'Fraud and ransomware exercises.' },
  ] },
  useCases: { title: 'Systems *that matter*', items: [
    { title: 'Core banking', desc: 'Privileged access and changes under control.' }, { title: 'Mobile and internet banking', desc: 'Tested apps and safer sign-in.' }, { title: 'Payment networks', desc: 'Closely watched servers and operators.' }, { title: 'ATMs and branches', desc: 'Devices, networks and remote support.' }, { title: 'Partner APIs', desc: 'Keys, limits and unusual use.' }, { title: 'Customer data', desc: 'Access recorded and leaks detected.' },
  ] },
  delivery: { title: 'Useful *combinations*', text: 'Many firms begin with testing or a maturity assessment and add monitoring afterwards.', items: [
    { type: 'Raptor Eye', title: 'SIEM, PAM and brand protection', desc: 'Monitoring, privileged access and fake website detection.', href: '/services/raptor-eye' }, { type: 'Service', title: 'Threat intelligence', desc: 'Warnings about campaigns against your sector.', href: '/cybersecurity-services/threat-intelligence' }, { type: 'Service', title: 'Incident response', desc: 'Containment, evidence and reports.', href: '/services/incident-response' }, { type: 'Solution', title: 'Cross-domain attack protection', desc: 'Follow attackers from email to payment.', href: '/solutions/cross-domain-attack-protection' },
  ] },
  compliance: { title: 'Rules *you work with*', items: [
    { title: 'SAMA CSF', desc: 'The framework for banks, insurers and finance companies supervised by the Saudi Central Bank.' }, { title: 'PCI DSS 4.0.1', desc: 'Protection for cardholder data, including tests, logs and MFA.' }, { title: 'SWIFT CSCF', desc: 'Security controls for users of the SWIFT network, with a yearly attestation.' }, { title: 'PDPL', desc: 'Lawful and safe use of customer data.' },
  ] },
  faqs: [
    { q: 'What is the SAMA Cyber Security Framework?', a: 'It is a set of cybersecurity requirements from the Saudi Central Bank for the organisations that it supervises. It covers governance, risk, operations and third parties, and uses maturity levels to measure progress.' },
    { q: 'When must an incident be reported to SAMA?', a: 'The framework asks member organisations to inform SAMA immediately when an incident classified as medium or high has occurred and been identified, and to submit a formal report afterwards. Check the current SAMA rulebook for the exact process.' },
    { q: 'Can security monitoring detect fraud?', a: 'It can detect many warning signs, such as new devices, changed phone numbers and unusual access. It supports your fraud system and does not replace it.' },
    { q: 'Do you test live banking systems?', a: 'We prefer a realistic test environment. If live testing is needed, we agree on times, limits and contacts, and avoid actions that affect customers.' },
    { q: 'Do you work with fintech start-ups?', a: 'Yes. We can plan the work around licence applications, partner bank requirements and a small team.' },
    { q: 'Can logs and customer data stay in the Kingdom?', a: 'Yes. Raptor Eye can run on your premises or be hosted in Saudi Arabia.' },
  ],
};
