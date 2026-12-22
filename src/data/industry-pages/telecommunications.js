// /solutions/telecommunications
export default {
  slug: 'telecommunications',
  navLabel: 'Telecommunications',
  quoteLabel: 'telecom security',
  metaTitle: 'Telecom Cybersecurity for Operators & ISPs | AbSol',
  metaDescription: 'Telecom cybersecurity for operators, ISPs and data centres: protect core networks and subscriber data, reduce SIM fraud and prepare for the CST framework.',
  keywords: ['telecom cybersecurity', 'telecommunications security', 'ISP security', '5G security', 'SIM swap fraud prevention', 'CST cybersecurity regulatory framework'],
  eyebrow: 'Solutions · Telecommunications',
  title: 'Telecom cybersecurity',
  titleAccent: 'for networks that never sleep',
  lead: 'Everyone else’s security depends on the networks you run.',
  intro: 'We help operators, internet providers and data centres to protect core networks, subscriber data and customer portals, and to see trouble in very large volumes of events.',
  hero: { kind: 'search', title: 'Core network events', alt: 'Search across network events that shows a spike of unusual router logins', query: 'device:core-router event:admin-login', bars: [5, 6, 5, 7, 6, 5, 6, 71, 88, 12, 6, 5], hotBars: [7, 8], items: [{ t: 'Logins from an unknown jump host', note: '01:40', s: 'high' }, { t: 'Configuration read, not changed', note: '01:43', s: 'med' }, { t: 'Account locked, keys replaced', note: '01:52', s: 'ok' }] },
  what: {
    title: 'Protect the network *and its customers*',
    paragraphs: [
      'Telecom companies are attacked for two reasons. They hold valuable data about people and their communication, and they offer a path to all the organisations they connect.',
      'At the same time the technology is changing. Networks are becoming software, 5G connects factories and hospitals, and more partners get access to interfaces. We help to keep the overview and to set clear limits.',
    ],
    points: [
      { title: 'Mobile operators', desc: 'Core, radio, SIM processes and shops.' }, { title: 'Internet providers', desc: 'Routers, DNS and customer devices.' }, { title: 'Data centres', desc: 'Tenants, management networks and buildings.' }, { title: 'Digital services', desc: 'Apps, wallets and partner APIs.' },
    ],
  },
  why: { title: 'Current threats *to operators*', items: [
    { title: 'Long-term espionage', desc: 'Skilled groups hide in routers and management systems to observe communication.' },
    { title: 'SIM swap and account fraud', desc: 'Criminals convince shops or support staff to move a number, and then receive the customer’s codes.' },
    { title: 'Traffic floods', desc: 'DDoS attacks hit the operator, its customers or its DNS service.' },
  ] },
  features: { title: 'Security *at network scale*', items: [
    { title: 'Management access under control', desc: 'Routers, switches and virtual network functions are managed by many teams and suppliers. We bring this access into one controlled path with approval, MFA and recording.', points: ['Personal accounts instead of shared ones', 'Alerts for unexpected configuration changes', 'Emergency access with later review'], link: { label: 'Raptor Eye privileged access', href: '/services/raptor-eye' }, visual: { kind: 'policy', title: 'Router management', items: [{ t: 'Access through the jump host only', tag: 'Active', s: 'ok' }, { t: 'MFA for all engineers', tag: 'Active', s: 'ok' }, { t: 'Sessions recorded', tag: 'Active', s: 'ok' }, { t: 'Shared supplier account', on: false, tag: 'Remove', s: 'high' }] } },
    { title: 'Monitoring for large volumes', desc: 'We choose the events that count, connect network and IT sources and write rules for telecom scenarios. Analysts then see cases instead of millions of lines.', points: ['Signals from core, IT, shops and apps', 'Rules for SIM changes followed by risky actions', 'Shared picture for SOC and network operations'], link: { label: 'About next-gen SIEM', href: '/platform/next-gen-siem' }, visual: { kind: 'timeline', title: 'SIM swap attempt', items: [{ time: '16:10', t: 'Support reset requested', s: 'med' }, { time: '16:14', t: 'New SIM ordered in another city', s: 'high' }, { time: '16:15', t: 'Change paused, extra check', s: 'ok' }, { time: '16:31', t: 'Customer confirms fraud attempt', s: 'ok' }] } },
    { title: 'Testing of portals and partner interfaces', desc: 'Customer apps, shop systems and partner APIs can reveal subscriber data when one check is missing. We test them with a focus on permissions and mass queries.', points: ['Customer, shop and partner roles', 'Limits against mass collection of data', 'Checks of test and legacy systems'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'alerts', title: 'API test', items: [{ t: 'Subscriber data without login', note: 'Old partner API', s: 'high', tag: 'Critical' }, { t: 'No limit on number lookups', note: 'Shop system', s: 'med', tag: 'High' }, { t: 'Customer app sign-in', note: 'Works as planned', s: 'ok', tag: 'Good' }] } },
    { title: 'Suppliers and cloud-based networks', desc: 'Network functions now run as software on shared platforms, delivered by several suppliers. We review images, interfaces and update paths, and separate the areas that do not need to talk to each other.', points: ['Checks of containers, settings and secrets', 'Clear limits for supplier connections', 'Security requirements for new contracts'], link: { label: 'About cloud security', href: '/platform/cloud-security' }, visual: { kind: 'graph', title: 'Route through a supplier', path: ['Supplier VPN', 'Update server', 'Orchestrator', 'Core function'], side: ['Billing', 'Customer app', 'Monitoring', 'Test lab'] } },
  ] },
  steps: { title: 'A structured *approach*', items: [
    { title: 'Map', desc: 'Networks, services, data and partners.' }, { title: 'Prioritise', desc: 'Core functions and subscriber data.' }, { title: 'Harden', desc: 'Management access and exposed systems.' }, { title: 'Connect', desc: 'Network and IT events in one SOC.' }, { title: 'Test', desc: 'Regular checks and exercises.' },
  ] },
  useCases: { title: 'What we *protect*', items: [
    { title: 'Core and transport network', desc: 'Safe configuration and watched access.' }, { title: 'Subscriber data', desc: 'Every query has a reason and a record.' }, { title: 'SIM and number changes', desc: 'Extra checks for risky requests.' }, { title: 'DNS and routing', desc: 'Correct, available and monitored.' }, { title: 'Customer apps', desc: 'Tested sign-in and payment steps.' }, { title: 'Shops and call centres', desc: 'Training and limited rights.' },
  ] },
  delivery: { title: 'Where to *begin*', text: 'A review of management access is a quick first project with a clear result.', items: [
    { type: 'Service', title: 'Threat intelligence', desc: 'Information about groups that target operators.', href: '/cybersecurity-services/threat-intelligence' }, { type: 'Service', title: 'SOC management', desc: 'Managed or shared monitoring.', href: '/soc-management' }, { type: 'Platform', title: 'Threat intelligence and hunting', desc: 'Search for hidden attackers in the network.', href: '/platform/threat-intelligence-hunting' }, { type: 'Solution', title: 'Cross-domain attack protection', desc: 'Follow attackers across networks, identity and cloud.', href: '/solutions/cross-domain-attack-protection' },
  ] },
  compliance: { title: 'Rules for *the sector*', items: [
    { title: 'CST Cybersecurity Regulatory Framework', desc: 'For ICT and postal service providers in Saudi Arabia, with several compliance levels.' }, { title: 'NCA ECC', desc: 'For operators of critical national infrastructure.' }, { title: 'PDPL', desc: 'For subscriber, location and usage data.' }, { title: 'ISO/IEC 27011', desc: 'Security guidance for telecommunications organisations.' },
  ] },
  faqs: [
    { q: 'What is the CST Cybersecurity Regulatory Framework?', a: 'It is a set of requirements from the Saudi Communications, Space and Technology Commission for providers of ICT and postal services. It uses compliance levels. Check the official CST documents for the scope that applies to you.' },
    { q: 'How can an operator reduce SIM swap fraud?', a: 'With stronger identity checks, a waiting time for risky changes, alerts to the old number, limited staff rights and monitoring for unusual combinations.' },
    { q: 'Can your platform handle telecom volumes?', a: 'We size the platform for your event volume and choose sources by their value. A pilot with real data shows the required capacity before you decide.' },
    { q: 'Do you test 5G core networks?', a: 'We review architecture, management access and exposed interfaces. Active tests of core functions need a laboratory or an agreed window together with your supplier.' },
    { q: 'Do you stop DDoS attacks?', a: 'We help you to plan, detect and coordinate. Filtering large floods happens in the network, with your own equipment or a specialised provider.' },
    { q: 'Do you also support smaller internet providers?', a: 'Yes. For smaller teams we begin with router security, MFA, backups of configurations and managed monitoring.' },
  ],
};
