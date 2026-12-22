// /solutions/manufacturing
export default {
  slug: 'manufacturing',
  navLabel: 'Manufacturing',
  quoteLabel: 'manufacturing security',
  metaTitle: 'Manufacturing Cybersecurity & OT Security | AbSol',
  metaDescription: 'Manufacturing cybersecurity for factories: see every machine, separate office and production, control remote maintenance and keep lines running during an attack.',
  keywords: ['manufacturing cybersecurity', 'OT security', 'factory cybersecurity', 'industrial control system security', 'IEC 62443', 'smart factory security Saudi Arabia'],
  eyebrow: 'Solutions · Manufacturing',
  title: 'Manufacturing security',
  titleAccent: 'that keeps lines running',
  lead: 'In a factory, one hour of downtime costs more than most security measures.',
  intro: 'We protect production, engineering data and suppliers with methods made for industrial systems: careful observation first, and no change without the plant’s agreement.',
  hero: { kind: 'graph', title: 'Route to the production line', alt: 'Possible attack path from an office laptop to a production controller, with other systems beside it', path: ['Email', 'Office PC', 'File server', 'Engineering PC', 'Line 2 PLC'], side: ['ERP', 'Quality', 'Robots', 'Warehouse'] },
  what: {
    title: 'Safety for *people, machines and plans*',
    paragraphs: [
      'Factories connect more machines each year to improve quality and planning. Many of those machines were built long before anybody thought of cyberattacks, and they may run for another fifteen years.',
      'Industrial security follows different rules from office IT. Availability and safety come first, updates wait for a maintenance window and a simple scan can disturb a controller. We plan every step with your engineers.',
    ],
    points: [
      { title: 'Production first', desc: 'Work is done in agreed windows.' }, { title: 'Passive', desc: 'We listen before we touch anything.' }, { title: 'Office and plant', desc: 'Both worlds in one picture.' }, { title: 'Practical', desc: 'Solutions for old machines, too.' },
    ],
  },
  why: { title: 'Main risks *for factories*', items: [
    { title: 'Ransomware stops production', desc: 'Even when only the office is hit, plants often stop because orders, labels and recipes are missing.' },
    { title: 'Open remote maintenance', desc: 'Machine builders keep permanent connections, sometimes with one password for all customers.' },
    { title: 'Theft of know-how', desc: 'Drawings, recipes and prices can be copied without anyone noticing.' },
  ] },
  features: { title: 'Security *for the shop floor*', items: [
    { title: 'Know every machine', desc: 'A passive sensor listens to network traffic and builds a list of controllers, robots, screens and computers. You see which devices talk to each other and which ones should not.', points: ['No software on the machines', 'Known weaknesses for each device', 'Alerts on new devices and changes'], link: { label: 'About XIoT security', href: '/platform/xiot-security' }, visual: { kind: 'fleet', title: 'Plant 1 devices', hot: [20], warn: [21, 33, 34], legend: [{ t: 'Unexpected', s: 'high' }, { t: 'Unsupported system', s: 'med' }, { t: 'Known', s: 'info' }], focus: { t: 'Unknown laptop, line 2', note: 'Connected to a controller', tag: 'Check now' } } },
    { title: 'Separate the plant from the office', desc: 'We design zones and controlled connections based on IEC 62443. A problem in the office then stays in the office, and production data still reaches your planning system.', points: ['Zones for lines, quality and engineering', 'A buffer zone between office and plant', 'Old machines protected by their surroundings'], link: { label: 'About managed security services', href: '/cybersecurity-services/managed-security-services' }, visual: { kind: 'layers', title: 'Zones in the plant', items: [{ t: 'Office and ERP', note: 'Internet and email', s: 'info' }, { t: 'Buffer zone', note: 'Controlled exchange', s: 'ok' }, { t: 'Operations', note: 'Planning and quality', s: 'med' }, { t: 'Lines and controllers', note: 'No direct access', s: 'high' }] } },
    { title: 'Controlled remote maintenance', desc: 'Service companies get access when you allow it, to one machine and for a limited time. The session is recorded, and the plant can end it at any moment.', points: ['Personal accounts with MFA', 'Approval by the shift leader', 'Recording for quality and evidence'], link: { label: 'Raptor Eye privileged access', href: '/services/raptor-eye' }, visual: { kind: 'playbook', title: 'Service session', items: [{ t: 'Machine builder asks for access', type: 'trigger' }, { t: 'Shift leader approves', type: 'approval' }, { t: 'One hour, press 4 only', type: 'action' }, { t: 'Session recorded', type: 'action' }, { t: 'Connection closed', type: 'done' }] } },
    { title: 'Detection and response for office and plant', desc: 'Attacks on factories usually begin in the office. We watch email, accounts, servers and cloud services together with signals from the plant, so an intruder is noticed before reaching production.', points: ['One team for office and production alerts', 'Response steps agreed with the plant manager', 'Threat hunting for quiet intruders'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'timeline', title: 'Stopped before the line', items: [{ time: '22:14', t: 'Stolen password used for VPN', s: 'med' }, { time: '22:31', t: 'Search for engineering files', s: 'high' }, { time: '22:33', t: 'Account locked by the SOC', s: 'ok' }, { time: '22:40', t: 'Plant confirms normal operation', s: 'ok' }] } },
  ] },
  steps: { title: 'With engineers, *not against them*', items: [
    { title: 'Visit', desc: 'Walk the plant and meet the team.' }, { title: 'Listen', desc: 'Record traffic without interference.' }, { title: 'Rank', desc: 'Risks by safety, downtime and cost.' }, { title: 'Protect', desc: 'Changes during maintenance windows.' }, { title: 'Practise', desc: 'Run a line without IT, then restore it.' },
  ] },
  useCases: { title: 'What we *protect*', items: [
    { title: 'Controllers and robots', desc: 'Changes to programs are noticed.' }, { title: 'Engineering data', desc: 'Drawings, recipes and models.' }, { title: 'Planning and ERP', desc: 'Orders and material flow.' }, { title: 'Quality systems', desc: 'Measurements that you can trust.' }, { title: 'Warehouses', desc: 'Scanners, vehicles and labels.' }, { title: 'Supplier links', desc: 'Limited and checked connections.' },
  ] },
  delivery: { title: 'A sensible *beginning*', text: 'Most plants begin with one line or one site. The results then guide the next locations.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'Office and production together.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'SOC management', desc: 'Alerts from office and plant in one place.', href: '/soc-management' }, { type: 'Solution', title: 'Ransomware protection', desc: 'Contain attacks and recover in the right order.', href: '/solutions/ransomware-protection' }, { type: 'Solution', title: 'Supply chain security', desc: 'Checks on suppliers and machine software.', href: '/solutions/supply-chain-security' },
  ] },
  compliance: { title: 'Standards for *industry*', items: [
    { title: 'IEC 62443', desc: 'The main international series for the security of industrial systems.' }, { title: 'NCA OTCC', desc: 'Saudi controls for operational technology in critical facilities.' }, { title: 'ISO/IEC 27001', desc: 'Security management that customers often ask for.' }, { title: 'EU Cyber Resilience Act', desc: 'For makers of connected products sold in the EU. Reporting duties have applied since 11 September 2026.' },
  ] },
  faqs: [
    { q: 'Will your work stop our production?', a: 'Our first step is passive and does not send anything to the machines. Later changes take place only in agreed maintenance windows and with a way back.' },
    { q: 'What is the difference between IT and OT security?', a: 'IT security protects data and office systems. OT security protects machines and processes, where safety and availability come first and updates are rare.' },
    { q: 'Our machines run on old Windows versions. What can we do?', a: 'Isolate them, limit who can connect, block USB drives and watch the traffic. This lowers the risk until the machine is replaced.' },
    { q: 'Do small factories need OT security?', a: 'Yes, in a suitable size. Separate networks, controlled remote access and backups of machine programs already help a lot.' },
    { q: 'Do you back up controller programs?', a: 'We help you set up versioned backups of PLC and robot programs, together with your engineers or the machine builder, and test the restore.' },
    { q: 'Does the Cyber Resilience Act affect us?', a: 'It can, if you sell products with digital elements in the EU. Reporting duties already apply, and most other duties follow on 11 December 2027. We help with the technical preparation. Legal advice should come from your lawyer.' },
  ],
};
