// /platform/it-automation

export default {
  slug: 'it-automation',
  navLabel: 'IT Automation',
  metaTitle: 'IT Automation: Patch & Endpoint Management | AbSol',
  metaDescription: 'IT automation for security: patch Windows, Linux and macOS, enrol devices, correct configuration drift and keep an accurate inventory from one console.',
  keywords: ['IT automation', 'patch management', 'automated patch management', 'unified endpoint management', 'UEM', 'MDM Saudi Arabia', 'configuration drift', 'endpoint management'],
  eyebrow: 'Platform · IT Automation',
  title: 'IT automation that',
  titleAccent: 'keeps devices in shape',
  lead: 'Patch, configure and check every device without chasing each one by hand.',
  intro: 'Much of security is good housekeeping: updates installed, settings correct, old software gone. We automate that work across laptops, servers and phones, so your IT team can concentrate on people and projects.',
  hero: {
    kind: 'meters', title: 'Monthly update cycle', alt: 'Progress of a monthly software update across pilot, office, server and remote device groups',
    items: [{ t: 'Pilot group, 25 devices', pct: 100, tag: 'Complete', s: 'ok' }, { t: 'Office laptops', pct: 94, tag: '94%', s: 'ok' }, { t: 'Remote laptops', pct: 81, tag: '81%', s: 'med' }, { t: 'Servers, Friday night window', pct: 60, tag: 'In progress', s: 'med' }, { t: 'Not seen for 30 days', pct: 6, tag: 'Follow up', s: 'high' }],
  },
  what: {
    title: 'What is *IT automation in security?*',
    paragraphs: [
      'IT automation uses software to carry out routine IT tasks in a consistent way and with little manual work. In security, the most valuable tasks are patching, secure configuration, device enrolment, software inventory and removing access.',
      'It closes the distance between security and IT operations. Security finds a problem and IT has to fix it. When both work from the same device data and the same tool, a known weakness can be repaired in days, without spreadsheets and reminder emails.',
    ],
    points: [
      { title: 'Know', desc: 'A live inventory of devices, software and versions.' },
      { title: 'Patch', desc: 'Updates tested, scheduled and installed in the background.' },
      { title: 'Configure', desc: 'One secure baseline, and an alert when a device moves away from it.' },
      { title: 'Prove', desc: 'Reports that show what was done, where and when.' },
    ],
  },
  why: {
    title: 'The cost of doing it *by hand*',
    sub: 'Manual work is slow, and it is hard to prove afterwards.',
    items: [
      { title: 'Known flaws stay open', desc: 'Many attacks use weaknesses for which an update already exists. The problem is getting it onto every device.' },
      { title: 'Remote devices are missed', desc: 'A laptop that never visits the office may go months without updates when patching depends on the local network.' },
      { title: 'Settings change quietly', desc: 'Someone turns off a firewall to solve a problem and forgets to turn it back on. Multiply that by hundreds of devices.' },
    ],
  },
  features: {
    title: 'Daily IT work, *automated safely*',
    sub: 'With Raptor Eye’s patch management, device management and network monitoring modules.',
    items: [
      {
        title: 'Automated patch management',
        desc: 'Devices are scanned for missing updates. These are ranked by severity, active exploitation and business impact, tested on a small group and installed at the times you choose.',
        points: ['Windows, Linux and macOS', 'Pilot group first, then wider waves', 'Quiet installation outside working hours'],
        link: { label: 'How we rank vulnerabilities', href: '/platform/exposure-management' },
        visual: { kind: 'playbook', title: 'Workflow: critical update', items: [
          { t: 'New update rated critical', type: 'trigger' },
          { t: 'Installed on the pilot group', type: 'action' },
          { t: 'IT confirms that key apps still work', type: 'approval' },
          { t: 'Rolled out to all laptops overnight', type: 'action' },
          { t: 'Report: installed, failed, missing', type: 'done' },
        ] },
      },
      {
        title: 'Device enrolment and management',
        desc: 'A new laptop or phone can be ready on the first morning. It receives its apps, encryption, Wi-Fi and security settings by itself. If it is lost, it can be locked or wiped remotely.',
        points: ['Zero-touch set-up for new devices', 'Unified management of phones, tablets and laptops', 'Company data kept separate on personal phones'],
        visual: { kind: 'timeline', title: 'First day, new laptop', items: [
          { time: '08:30', t: 'Employee signs in for the first time', s: 'info' },
          { time: '08:32', t: 'Disk encryption and firewall switched on', s: 'ok' },
          { time: '08:45', t: 'Work apps installed for the role', s: 'ok' },
          { time: '08:50', t: 'Security agent reports to the SOC', s: 'ok' },
          { time: '08:55', t: 'Ready to work', s: 'ok' },
        ] },
      },
      {
        title: 'Configuration baselines and drift',
        desc: 'We agree a secure standard for each type of device, using CIS benchmarks as a starting point. Devices are checked against it regularly, and any change is corrected or reported.',
        points: ['Baselines for laptops, servers and special roles', 'Alerts for risky changes', 'Recorded exceptions with an end date'],
        visual: { kind: 'policy', title: 'Laptop baseline', items: [
          { t: 'Disk encryption', on: true, tag: 'Correct', s: 'ok' },
          { t: 'Host firewall', on: true, tag: 'Restored today', s: 'med' },
          { t: 'Local administrator rights', on: false, tag: 'Removed', s: 'ok' },
          { t: 'Unapproved remote access tool', on: false, tag: 'Found on 2', s: 'high' },
        ] },
      },
      {
        title: 'Inventory and network visibility',
        desc: 'You can only manage what you know about. Network monitoring discovers devices automatically, maps their connections and watches health and capacity, so problems are often visible before users call.',
        points: ['Automatic discovery of devices', 'Software, version and end-of-life information', 'Bandwidth, uptime and capacity reports'],
        visual: { kind: 'search', title: 'Inventory search', query: 'devices with operating system out of support', bars: [70, 66, 61, 58, 52, 47, 40, 34, 29, 22, 16, 11], hotBars: [], items: [
          { t: 'Reception PCs', note: '4 devices', s: 'high' }, { t: 'Meeting room screens', note: '6 devices', s: 'med' }, { t: 'Replaced since January', note: '59 devices', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'How we introduce *automation*',
    items: [
      { title: 'Count', desc: 'Build a reliable list of devices, systems and owners.' },
      { title: 'Standardise', desc: 'Agree baselines, update times and exceptions.' },
      { title: 'Pilot', desc: 'Automate patching for a small, mixed group and correct problems.' },
      { title: 'Roll out', desc: 'Extend by department, then to servers with agreed windows.' },
      { title: 'Report', desc: 'Review coverage and failures every month and improve.' },
    ],
  },
  useCases: {
    title: 'Work you can *stop doing by hand*',
    items: [
      { title: 'Monthly patching', desc: 'Replace manual checks and reminders with scheduled, reported updates.' },
      { title: 'Emergency updates', desc: 'Find affected devices and push a fix the same day.' },
      { title: 'New starters and leavers', desc: 'Prepare devices and access quickly, and recover both when people leave.' },
      { title: 'Branch offices', desc: 'Manage sites without local IT staff from one place.' },
      { title: 'Operating system upgrades', desc: 'Check readiness, move in waves and track the devices that are left.' },
      { title: 'Audit evidence', desc: 'Produce patch, encryption and software reports without a week of work.' },
    ],
  },
  compare: {
    title: 'MDM vs UEM *vs patch management*',
    sub: 'Related tools, each with its own focus.',
    cols: ['', 'MDM', 'UEM', 'Patch management'],
    rows: [
      ['Manages', 'Phones and tablets', 'Phones, tablets, laptops and desktops', 'Operating systems and applications'],
      ['Main job', 'Enrol, set policy, lock, wipe', 'One policy and view for all devices', 'Find, test and install updates'],
      ['Security value', 'Protects data on lost or personal phones', 'Consistent settings everywhere', 'Closes known vulnerabilities'],
      ['Usual gap', 'Laptops and servers', 'Servers may need other tools', 'Does not manage settings or access'],
      ['In Raptor Eye', 'Included in MDM / UEM', 'Included in MDM / UEM', 'Separate module, same console'],
    ],
  },
  delivery: {
    title: 'Security and IT on *the same page*',
    text: 'We can give your IT team the platform and training, or run patching and device management for you as a service.',
    items: [
      { type: 'Raptor Eye', title: 'Patch management, MDM / UEM and NMS', desc: 'Updates, devices and network health in one console.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Managed security services', desc: 'We operate patching, endpoint and firewall protection for you.', href: '/cybersecurity-services/managed-security-services' },
      { type: 'Platform', title: 'Endpoint security', desc: 'Detection and response on the same devices.', href: '/platform/endpoint-security' },
      { type: 'Service', title: 'VAPT', desc: 'An independent check that patches and settings really hold.', href: '/vapt' },
    ],
  },
  compliance: {
    title: 'Proof of *good housekeeping*',
    items: [
      { title: 'NCA ECC', desc: 'Supports controls on asset management, system protection, mobile devices and vulnerabilities.' },
      { title: 'SAMA CSF', desc: 'Evidence for secure configuration, change and patch management.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports configuration management and technical vulnerability controls.' },
      { title: 'CIS Controls', desc: 'Covers the first basics: device inventory, software inventory and secure configuration.' },
    ],
  },
  terms: [
    { t: 'Patch', d: 'An update that repairs a flaw or improves software.' },
    { t: 'UEM', d: 'Unified endpoint management: one tool for managing computers, phones and tablets.' },
    { t: 'Baseline', d: 'The agreed, secure settings that a device should have.' },
    { t: 'Configuration drift', d: 'Gradual change away from the baseline.' },
    { t: 'Maintenance window', d: 'An agreed time in which changes and restarts are allowed.' },
    { t: 'Zero-touch enrolment', d: 'A device sets itself up when it is first switched on and connected.' },
  ],
  faqs: [
    { q: 'What is automated patch management?', a: 'It is software that finds missing updates, ranks them, installs them on schedule and reports the result. People still decide the rules, approve sensitive changes and handle exceptions.' },
    { q: 'Could an automatic update break our systems?', a: 'It is possible with any update. A pilot group, planned waves, backups and a way to pause reduce the risk. Critical servers get their own schedule and approval.' },
    { q: 'How quickly should critical patches be installed?', a: 'As fast as is safe. Flaws that are being attacked on internet-facing systems should be treated as urgent, within days or sooner. Other updates can follow the normal monthly cycle. Check any deadlines set by your regulator.' },
    { q: 'What is the difference between MDM and UEM?', a: 'MDM was made for phones and tablets. UEM manages laptops and desktops as well, with one set of policies and one view.' },
    { q: 'Can you manage employees’ personal phones?', a: 'Yes, with separation. Work apps and data sit in their own area. The company can remove that area but cannot see private photos, messages or apps.' },
    { q: 'Which operating systems are supported?', a: 'Patch management covers Windows, Linux and macOS. Phones and tablets are handled by device management. We confirm versions during discovery.' },
    { q: 'Do we need this if we already use Microsoft Intune?', a: 'Perhaps not all of it. Intune covers many device tasks. We can help you configure it well, fill gaps such as servers or network devices, and add monitoring.' },
  ],
};
