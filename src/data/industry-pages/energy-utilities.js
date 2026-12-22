// /solutions/energy-utilities
export default {
  slug: 'energy-utilities',
  navLabel: 'Energy & Utilities',
  quoteLabel: 'energy sector security',
  metaTitle: 'Energy & Utilities Cybersecurity, OT and SCADA | AbSol',
  metaDescription: 'Cybersecurity for energy, oil and gas, power and water: protect SCADA and control rooms, watch remote sites and prepare for NCA ECC and OTCC requirements.',
  keywords: ['energy cybersecurity', 'oil and gas cybersecurity', 'SCADA security', 'utilities cybersecurity', 'NCA OTCC', 'critical infrastructure protection Saudi Arabia'],
  eyebrow: 'Solutions · Energy & Utilities',
  title: 'Energy cybersecurity',
  titleAccent: 'for critical supply',
  lead: 'Power, water, oil and gas must keep flowing, even while someone tries to interrupt them.',
  intro: 'We help operators to protect control rooms, field sites and business systems as one, with monitoring that can run entirely on your own premises.',
  hero: { kind: 'alerts', title: 'Control room security', alt: 'Security events from an energy operator, including a blocked change to a pump controller', items: [{ t: 'New command to pump controller', note: 'Outside the work order', s: 'high', tag: 'Verify' }, { t: 'Contractor VPN at 03:20', note: 'Remote station 14', s: 'high', tag: 'Ended' }, { t: 'Station 9 lost contact', note: 'Power cut confirmed', s: 'med', tag: 'Known' }, { t: 'Program backup finished', note: 'All controllers', s: 'ok', tag: 'OK' }] },
  what: {
    title: 'From control room *to remote station*',
    paragraphs: [
      'Energy and water networks stretch over large distances. Hundreds of unmanned stations, long-lived controllers and many contractors have to work together, day and night.',
      'Attackers rarely begin with the controller. They come through email, a supplier or an office computer and look for a way across. We help you to close that way and to notice early when somebody tries it.',
    ],
    points: [
      { title: 'Oil and gas', desc: 'Fields, pipelines, terminals and refineries.' }, { title: 'Electricity', desc: 'Generation, grid and smart meters.' }, { title: 'Water', desc: 'Desalination, pumps and treatment.' }, { title: 'Renewables', desc: 'Solar and wind sites with remote control.' },
    ],
  },
  why: { title: 'Why operators *are a target*', items: [
    { title: 'Large effect', desc: 'An outage touches homes, hospitals and industry. This interests states and criminals alike.' },
    { title: 'Old and new side by side', desc: 'Controllers from the last century now send data to the cloud.' },
    { title: 'Distance', desc: 'Remote stations have few visitors, simple locks and shared connections.' },
  ] },
  features: { title: 'Protection for *critical operations*', items: [
    { title: 'Monitoring of IT and OT together', desc: 'Raptor Eye collects events from the office, the control room and remote sites. Analysts can follow an attacker from the first email to the attempted jump into the control network.', points: ['Passive sensors in industrial networks', 'On-premises operation, also without internet', 'Procedures agreed with the control room'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'flow', title: 'One operational picture', left: ['Office IT', 'Control room', 'Remote stations', 'Contractors'], center: 'Raptor Eye', does: ['On premises', '24/7'], right: ['SOC', 'Shift engineer', 'Authority report'], hot: 'Remote stations' } },
    { title: 'Zones and safe connections', desc: 'We check how data moves between office, control room and field, remove forgotten connections and define what may pass. Critical commands need a clear path and a clear owner.', points: ['Design based on IEC 62443', 'Jump servers with MFA and recording', 'One-way transfer where it makes sense'], link: { label: 'About XIoT security', href: '/platform/xiot-security' }, visual: { kind: 'policy', title: 'Allowed connections', items: [{ t: 'Control room to stations', tag: 'Allowed', s: 'ok' }, { t: 'Measurements to the office', tag: 'One way', s: 'ok' }, { t: 'Contractor to one station', tag: 'By approval', s: 'med' }, { t: 'Office to controllers', on: false, tag: 'Blocked', s: 'high' }] } },
    { title: 'Response made for operations', desc: 'In a plant you cannot simply disconnect everything. We write response plans with your engineers, including manual operation, safe shutdown and restart, and practise them together.', points: ['Decisions divided between SOC and operations', 'Backups of controller programs', 'Joint exercises for each shift'], link: { label: 'About incident response', href: '/services/incident-response' }, visual: { kind: 'playbook', title: 'Suspicious command', items: [{ t: 'Command without work order', type: 'trigger' }, { t: 'Call the shift engineer', type: 'action' }, { t: 'Switch to manual?', type: 'approval' }, { t: 'Close the remote connection', type: 'action' }, { t: 'Check program against backup', type: 'done' }] } },
    { title: 'Contractor and field access', desc: 'Maintenance crews and suppliers need access to stations, often at short notice. We replace permanent connections and shared passwords with requests that are approved, limited and recorded.', points: ['Access linked to a work order', 'Personal accounts and checked devices', 'Session recording for critical systems'], link: { label: 'About identity and access management', href: '/cybersecurity-services/identity-access-management' }, visual: { kind: 'playbook', title: 'Repair at station 14', items: [{ t: 'Work order created', type: 'trigger' }, { t: 'Check person and laptop', type: 'action' }, { t: 'Control room approves', type: 'approval' }, { t: 'Two hours, one controller', type: 'action' }, { t: 'Access closed, log saved', type: 'done' }] } },
  ] },
  steps: { title: 'Careful steps in *critical facilities*', items: [
    { title: 'Agree', desc: 'Safety rules, permits and contacts.' }, { title: 'Discover', desc: 'Sites, devices and connections.' }, { title: 'Assess', desc: 'Risk to supply, people and environment.' }, { title: 'Secure', desc: 'Zones, access and monitoring.' }, { title: 'Exercise', desc: 'Control room, IT and management.' },
  ] },
  useCases: { title: 'What we *help protect*', items: [
    { title: 'SCADA and control rooms', desc: 'Operators, screens and servers.' }, { title: 'Remote stations', desc: 'Secure links and local devices.' }, { title: 'Contractor access', desc: 'By name, for a task and for a time.' }, { title: 'Smart meters', desc: 'Data, keys and central systems.' }, { title: 'Engineering computers', desc: 'The machines that can change controllers.' }, { title: 'Business systems', desc: 'Trading, billing and customer portals.' },
  ] },
  delivery: { title: 'Ways *to begin*', text: 'A pilot at one site shows the effort and value before a wider roll-out.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'Business and operational risks in one report.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'Compliance and GRC', desc: 'Gap assessment for ECC and OTCC.', href: '/cybersecurity-services/governance-risk-compliance' }, { type: 'Raptor Eye', title: 'Platform on your premises', desc: 'SIEM, access control and automation.', href: '/services/raptor-eye' }, { type: 'Solution', title: 'Agentic adversary emulation', desc: 'Safe rehearsals of realistic attack paths.', href: '/solutions/agentic-adversary-emulation' },
  ] },
  compliance: { title: 'Requirements for *critical infrastructure*', items: [
    { title: 'NCA ECC-2:2024', desc: 'The baseline for operators of critical national infrastructure in Saudi Arabia.' }, { title: 'NCA OTCC', desc: 'Additional controls for operational technology in critical facilities.' }, { title: 'IEC 62443', desc: 'International standards for industrial security.' }, { title: 'NERC CIP', desc: 'Mandatory standards for the bulk electric system in North America.' },
  ] },
  faqs: [
    { q: 'What is SCADA security?', a: 'SCADA systems monitor and control equipment over long distances, such as pipelines and power grids. SCADA security protects the servers, networks, controllers and people that keep this equipment working safely.' },
    { q: 'What are the NCA OTCC?', a: 'The Operational Technology Cybersecurity Controls are requirements by the Saudi National Cybersecurity Authority for industrial control systems in critical facilities. They build on the ECC. Your exact scope should be checked against the official text.' },
    { q: 'Is it safe to monitor industrial networks?', a: 'Yes, if it is done passively. Our sensors receive a copy of the traffic and send nothing to the controllers.' },
    { q: 'Can monitoring data remain on our site?', a: 'Yes. Raptor Eye can be installed on your premises, including networks without internet access.' },
    { q: 'Do you perform penetration tests on live plants?', a: 'We are very careful here. We prefer test systems, reviews and tests of the surrounding IT. Active tests on live control systems take place only with the written agreement of operations.' },
    { q: 'How do you secure remote stations?', a: 'With encrypted links, separate zones, unique accounts, physical checks and alerts for new devices or unusual commands.' },
  ],
};
