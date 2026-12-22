// /solutions/federal-government
export default {
  slug: 'federal-government',
  navLabel: 'Federal Government',
  quoteLabel: 'government cybersecurity',
  metaTitle: 'Government Cybersecurity & NCA ECC Support | AbSol',
  metaDescription: 'Cybersecurity for ministries, authorities and national agencies: protect citizen data and digital services, monitor day and night and prepare NCA ECC evidence.',
  keywords: ['government cybersecurity', 'federal government cybersecurity', 'NCA ECC compliance', 'government SOC', 'citizen data protection', 'cybersecurity for ministries Saudi Arabia'],
  eyebrow: 'Solutions · National Government',
  title: 'Government cybersecurity',
  titleAccent: 'citizens can count on',
  lead: 'National services must stay open, and citizen data must stay private.',
  intro: 'We support ministries, authorities and national agencies with testing, monitoring and compliance work, using a platform built in Saudi Arabia that can run entirely inside the Kingdom.',
  hero: { kind: 'timeline', title: 'Agency SOC, last night', alt: 'Timeline of a contractor account that was stopped while trying to export citizen records', items: [{ time: '02:44', t: 'Contractor login from a new country', s: 'med' }, { time: '02:47', t: 'Citizen database opened, unusual volume', s: 'high' }, { time: '02:48', t: 'Session ended and account locked', s: 'ok' }, { time: '03:10', t: 'Analyst confirms that no export took place', s: 'ok' }] },
  what: {
    title: 'Security for *national institutions*',
    paragraphs: [
      'Government bodies hold identity, tax, health and location data for whole populations. They also run portals that people depend on every day. This makes them a target for espionage, crime and disruption.',
      'Protection has to work in a complex setting: older systems beside new digital services, many contractors, strict procurement and formal controls. We bring technology, people and documentation together, so that security and compliance support each other.',
    ],
    points: [
      { title: 'Hosted in the Kingdom', desc: 'On your premises or in a local data centre.' }, { title: 'Bilingual', desc: 'Arabic and English interface, training and reports.' }, { title: 'Evidence ready', desc: 'Logs and reports mapped to your controls.' }, { title: 'Long-term partner', desc: 'Based in Riyadh since 2003.' },
    ],
  },
  why: { title: 'Threats to *public institutions*', items: [
    { title: 'Patient, skilled attackers', desc: 'State-backed groups stay quiet for months, collect information and prepare access for later use.' },
    { title: 'Theft of citizen data', desc: 'A single database can hold millions of records. The harm to people and to public trust is hard to repair.' },
    { title: 'Entry through contractors', desc: 'System integrators and support companies have wide access. If one of them is attacked, the agency is next in line.' },
  ] },
  features: { title: 'Support across *the whole agency*', sub: 'From the public portal to the data centre.', items: [
    { title: 'Round-the-clock monitoring', desc: 'Raptor Eye links events from portals, databases, networks and cloud. Analysts work with your team in a fully managed or shared model, and escalation follows your own rules.', points: ['On-premises or air-gapped set-up possible', 'Threat intelligence for the region', 'Escalation path to your CISO and authorities'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'flow', title: 'Agency view', left: ['Citizen portal', 'Databases', 'Email', 'Contractor VPN'], center: 'Raptor Eye', does: ['In-Kingdom', '24/7'], right: ['Agency SOC', 'CISO', 'Audit report'], hot: 'Contractor VPN' } },
    { title: 'Safe digital services', desc: 'We test portals, mobile apps and APIs before launch and after major changes, looking for access flaws, weak identity checks and exposed data.', points: ['Web, mobile and API testing', 'Checks of single sign-on and permissions', 'Retest and confirmation letter'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'alerts', title: 'Portal test', items: [{ t: 'User can open another case file', note: 'Change of number in the address', s: 'high', tag: 'Critical' }, { t: 'No limit on login attempts', note: 'Citizen portal', s: 'med', tag: 'Medium' }, { t: 'Encryption settings', note: 'Meets policy', s: 'ok', tag: 'Good' }] } },
    { title: 'Controls and audit evidence', desc: 'Our GRC consultants compare your current state with the NCA controls, write the missing policies and prepare evidence. Dashboards show which items still need an owner.', points: ['Gap assessment and roadmap', 'Policies in Arabic and English', 'Evidence collected during normal work'], link: { label: 'About compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, visual: { kind: 'meters', title: 'Progress by control area', items: [{ t: 'Governance', pct: 86, s: 'ok', tag: '86%' }, { t: 'Defence', pct: 68, s: 'med', tag: '68%' }, { t: 'Resilience', pct: 55, s: 'med', tag: '55%' }, { t: 'Third party and cloud', pct: 34, s: 'high', tag: '34%' }] } },
    { title: 'Identities and cloud under control', desc: 'Agencies move services to the cloud while older systems stay in the data centre. We bring sign-in, administrator rights and cloud settings under one set of rules, so that access follows the role and ends with it.', points: ['Phishing-resistant MFA for staff and administrators', 'Time-limited rights for contractors', 'Cloud accounts checked against your baseline'], link: { label: 'About identity and access management', href: '/cybersecurity-services/identity-access-management' }, visual: { kind: 'policy', title: 'Access rules', items: [{ t: 'Security key for administrators', tag: 'Active', s: 'ok' }, { t: 'Contractor access ends with the project', tag: 'Active', s: 'ok' }, { t: 'Public cloud storage', on: false, tag: 'Blocked', s: 'high' }, { t: 'Yearly review of all roles', tag: 'Due soon', s: 'med' }] } },
  ] },
  steps: { title: 'Working with *government teams*', items: [
    { title: 'Understand', desc: 'Mandate, services, systems and rules.' }, { title: 'Assess', desc: 'Technical tests and a control review.' }, { title: 'Plan', desc: 'A roadmap that fits budget and procurement cycles.' }, { title: 'Deliver', desc: 'Staged work with clear documentation.' }, { title: 'Transfer', desc: 'Training, so knowledge stays in the agency.' },
  ] },
  useCases: { title: 'What we *help to protect*', items: [
    { title: 'Citizen portals and apps', desc: 'Available, private and well tested.' }, { title: 'National databases', desc: 'Every access recorded and checked for unusual use.' }, { title: 'Email and collaboration', desc: 'A frequent starting point for espionage.' }, { title: 'Shared government cloud', desc: 'Correct settings, keys and roles.' }, { title: 'Contractor access', desc: 'Limited, recorded and ended on time.' }, { title: 'Executive offices', desc: 'Extra care for senior officials and their devices.' },
  ] },
  delivery: { title: 'Where agencies *often begin*', text: 'Every project begins with a written scope, an NDA and an agreement on data handling.', items: [
    { type: 'Service', title: 'Compliance and GRC', desc: 'NCA ECC gap assessment and roadmap.', href: '/cybersecurity-services/governance-risk-compliance' }, { type: 'Raptor Eye', title: 'Platform in your data centre', desc: 'SIEM, SOAR and access control without leaving the Kingdom.', href: '/services/raptor-eye' }, { type: 'Service', title: 'Incident response', desc: 'Containment, forensics and reports.', href: '/services/incident-response' }, { type: 'Solution', title: 'State and local government', desc: 'For regions, cities and municipalities.', href: '/solutions/state-local-government' },
  ] },
  compliance: { title: 'Frameworks for *the public sector*', sub: 'We support your compliance work. The final assessment belongs to the authority in charge.', items: [
    { title: 'NCA ECC-2:2024', desc: 'Applies to government bodies and to private operators of critical national infrastructure.' }, { title: 'NCA CCC and DCC', desc: 'Controls for cloud computing and for data.' }, { title: 'PDPL and data governance', desc: 'Personal data rules, together with national data management standards.' }, { title: 'NIST CSF 2.0 and SP 800-53', desc: 'References used by US federal bodies and their suppliers.' },
  ] },
  faqs: [
    { q: 'Which government bodies do the NCA ECC apply to?', a: 'The controls apply to government entities in Saudi Arabia, such as ministries, authorities and establishments, with their companies and entities. They also apply to private organisations that own, operate or host critical national infrastructure.' },
    { q: 'What changed with ECC-2:2024?', a: 'The number of controls went from 114 to 108. The version also moved data localisation requirements out of the document and requires cybersecurity positions to be filled by full-time, qualified Saudi professionals. Please check the official NCA text for details.' },
    { q: 'If cybersecurity roles must be Saudi, can we still use a provider?', a: 'Many bodies combine their own Saudi team with outside services. How the requirement applies to your model should be confirmed with the NCA. We adapt roles, staffing and access to your decision.' },
    { q: 'Can the platform run without an internet connection?', a: 'Yes. Raptor Eye can be deployed on premises, including isolated networks. Updates and threat data are then brought in through a controlled process.' },
    { q: 'Do you support agencies outside Saudi Arabia?', a: 'Yes, subject to local rules on suppliers, data and security clearance. We confirm these points with you before making an offer.' },
    { q: 'Is Absolute Solutions certified?', a: 'We are certified to ISO/IEC 27001:2022 for information security and ISO 9001:2015 for quality. The certificates are published on our compliance page.' },
  ],
};
