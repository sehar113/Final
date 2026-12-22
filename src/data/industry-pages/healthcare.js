// /solutions/healthcare
export default {
  slug: 'healthcare',
  navLabel: 'Healthcare',
  quoteLabel: 'healthcare security',
  metaTitle: 'Healthcare Cybersecurity for Hospitals & Clinics | AbSol',
  metaDescription: 'Healthcare cybersecurity that keeps care running: protect patient records, medical devices and clinical systems, and be ready for ransomware and audits.',
  keywords: ['healthcare cybersecurity', 'hospital cybersecurity', 'medical device security', 'patient data protection', 'IoMT security', 'healthcare cybersecurity Saudi Arabia'],
  eyebrow: 'Solutions · Healthcare',
  title: 'Healthcare cybersecurity',
  titleAccent: 'that keeps care running',
  lead: 'When systems stop, patients wait. Security in a hospital is part of patient safety.',
  intro: 'We help hospitals, clinics, laboratories and health insurers to protect records and devices without slowing down the people who provide care.',
  hero: { kind: 'alerts', title: 'Patient record access', alt: 'Access to patient records with a night-time bulk export blocked and an emergency access logged', items: [{ t: '8,400 records exported at 02:14', note: 'Administrator account', s: 'high', tag: 'Blocked' }, { t: 'Record opened outside the care team', note: 'Another department', s: 'med', tag: 'Ask' }, { t: 'Emergency access used', note: 'Reason recorded', s: 'ok', tag: 'Logged' }, { t: 'Doctor opens own patient', note: 'Normal', s: 'ok', tag: 'OK' }] },
  what: {
    title: 'Safety for patients *and their data*',
    paragraphs: [
      'A hospital is open day and night. It shares information with many partners and uses devices that stay in service for ten years or more. Strict security that blocks a nurse in an emergency is not acceptable.',
      'Our approach follows the way care works: quick sign-in at the bedside, emergency access with a record, separate networks for medical devices and a tested plan for the hours when systems are not available.',
    ],
    points: [
      { title: 'Hospitals', desc: 'Records, imaging, pharmacy and operating rooms.' }, { title: 'Clinics', desc: 'Affordable basics and managed monitoring.' }, { title: 'Laboratories', desc: 'Results, analysers and partner links.' }, { title: 'Health insurers', desc: 'Claims, member data and portals.' },
    ],
  },
  why: { title: 'Why healthcare is *targeted*', items: [
    { title: 'Ransomware creates pressure', desc: 'Delayed operations and paper records make a quick payment look attractive. Attackers count on it.' },
    { title: 'Health data keeps its value', desc: 'A card number can be changed. A diagnosis cannot. Stolen records can be used for fraud and blackmail for years.' },
    { title: 'Devices that cannot be updated', desc: 'Scanners, monitors and pumps may run old software because changes need the manufacturer’s approval.' },
  ] },
  features: { title: 'Protection that respects *clinical work*', items: [
    { title: 'Patient record monitoring', desc: 'We watch who opens records and flag what does not fit: bulk exports, curious searches and accounts used in two places. Privacy officers receive a clear case, not raw logs.', points: ['Rules based on role and department', 'Emergency access allowed and recorded', 'Support for breach assessments'], link: { label: 'About data security', href: '/platform/data-security' }, visual: { kind: 'search', title: 'Records opened per hour', query: 'system:"EHR" user:"admin-12" action:export', bars: [4, 6, 5, 7, 6, 8, 90, 74, 5, 6, 7, 5], hotBars: [6, 7], items: [{ t: '8,400 records selected', note: '02:14', s: 'high' }, { t: 'Export stopped', note: '02:15', s: 'ok' }, { t: 'Usual rate: 12 per hour', note: 'Baseline', s: 'info' }] } },
    { title: 'Medical device security', desc: 'We find connected devices by listening to the network, without installing anything on them. Each group then gets its own zone and may talk only to the systems it needs.', points: ['Inventory with owner, model and risk', 'Passive monitoring, safe for patients', 'Controlled access for manufacturers'], link: { label: 'About XIoT security', href: '/platform/xiot-security' }, visual: { kind: 'fleet', title: 'Medical device map', hot: [14], warn: [15, 27, 28, 40], legend: [{ t: 'Isolated', s: 'high' }, { t: 'Old software', s: 'med' }, { t: 'As expected', s: 'info' }], focus: { t: 'Imaging workstation 3', note: 'Contacting an unknown address', tag: 'Isolated' } } },
    { title: 'Ready for downtime', desc: 'We prepare clinical and IT teams together. Who switches to paper, which systems return first and how are results transferred back? The answers are practised, not only written down.', points: ['Recovery order based on patient safety', 'Tested backups for records and imaging', 'Exercise with clinical leadership'], link: { label: 'About ransomware protection', href: '/solutions/ransomware-protection' }, visual: { kind: 'playbook', title: 'Record system is down', items: [{ t: 'Outage confirmed', type: 'trigger' }, { t: 'Wards switch to paper forms', type: 'action' }, { t: 'Redirect ambulances?', type: 'approval' }, { t: 'Restore records and pharmacy', type: 'action' }, { t: 'Paper notes entered and checked', type: 'done' }] } },
    { title: 'Around-the-clock detection and response', desc: 'Hospitals never close, and neither do attackers. Our SOC follows computers, accounts and servers day and night. Actions that could affect care are agreed with the ward or the duty manager first.', points: ['Alerts reviewed by analysts at any hour', 'Rules for systems that must never be isolated automatically', 'Reports for IT, privacy and management'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'chat', title: 'Night shift', items: [{ who: 'SOC analyst', t: 'A computer in radiology is contacting a known harmful address. Can we isolate it now?' }, { who: 'Duty manager', me: true, t: 'Yes. The second workstation is free, so the scan can continue there.' }], result: [{ t: 'Isolated', s: 'ok' }, { t: 'Care not interrupted', s: 'ok' }] } },
  ] },
  steps: { title: 'Step by step, *without disruption*', items: [
    { title: 'Walk the floor', desc: 'See how staff really work.' }, { title: 'Find', desc: 'List systems, devices and data flows.' }, { title: 'Separate', desc: 'Create zones and protect backups.' }, { title: 'Monitor', desc: 'Watch records, devices and accounts.' }, { title: 'Practise', desc: 'Exercise downtime procedures.' },
  ] },
  useCases: { title: 'What we *protect*', items: [
    { title: 'Electronic health records', desc: 'Private, correct and available.' }, { title: 'Imaging and laboratory', desc: 'Large files, old systems and outside partners.' }, { title: 'Connected medical devices', desc: 'Monitors, pumps and scanners.' }, { title: 'Telemedicine and patient apps', desc: 'Tested sign-in, video and messages.' }, { title: 'Pharmacy and supplies', desc: 'Orders, stock and temperature sensors.' }, { title: 'Building systems', desc: 'Doors, cooling and power.' },
  ] },
  delivery: { title: 'A good *first project*', text: 'A device inventory or a ransomware readiness review gives quick clarity without affecting care.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'Patient safety and data risks together.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'SOC management', desc: '24/7 monitoring, because care never stops.', href: '/soc-management' }, { type: 'Raptor Eye', title: 'NAC, SIEM and IoT monitoring', desc: 'Know every device and see unusual behaviour.', href: '/services/raptor-eye' }, { type: 'Service', title: 'Security awareness', desc: 'Short training suited to shifts.', href: '/cybersecurity-services/security-awareness-training' },
  ] },
  compliance: { title: 'Rules for *health data*', items: [
    { title: 'PDPL', desc: 'Treats health data as sensitive and sets stricter conditions for its use.' }, { title: 'NCA ECC', desc: 'Applies to government health bodies and critical infrastructure.' }, { title: 'HIPAA', desc: 'For US entities. An update to the Security Rule is proposed but not final, so the current rule applies.' }, { title: 'ISO/IEC 27001 and 27799', desc: 'Security management, and guidance for health information.' },
  ] },
  faqs: [
    { q: 'Can you monitor medical devices without touching them?', a: 'Yes. We observe network traffic passively and do not install software on the device. Active scans are used only when the manufacturer and your biomedical team agree.' },
    { q: 'Will stronger security slow down doctors and nurses?', a: 'It should not. Badge or single sign-on can even make access faster. Emergency access stays available and is reviewed afterwards.' },
    { q: 'What should a clinic do first?', a: 'Turn on MFA for email and remote access, separate the guest Wi-Fi, protect and test backups, and remove shared passwords.' },
    { q: 'Is a stolen laptop a data breach?', a: 'It can be, if it holds patient data. Full encryption and remote wipe reduce the risk. We help you assess whether a report is necessary.' },
    { q: 'Do you support US healthcare organisations?', a: 'Yes, remotely and through our contact office in Florida. We can support HIPAA security work, together with your compliance and legal advisers.' },
    { q: 'How do you work with device manufacturers?', a: 'We agree on safe changes with them, control their remote access and record which updates they support.' },
  ],
};
