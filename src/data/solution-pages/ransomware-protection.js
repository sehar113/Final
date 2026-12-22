// /solutions/ransomware-protection
export default {
  slug: 'ransomware-protection',
  navLabel: 'Ransomware Protection',
  metaTitle: 'Ransomware Protection: Prevent, Detect, Recover | AbSol',
  metaDescription: 'Ransomware protection for Saudi organisations: close common entry points, spot attackers before encryption, contain them quickly and restore from clean backups.',
  keywords: ['ransomware protection', 'ransomware prevention', 'ransomware recovery', 'ransomware protection Saudi Arabia', 'immutable backup', 'ransomware detection and response'],
  eyebrow: 'Solutions · Defend with AI',
  title: 'Ransomware protection',
  titleAccent: 'before, during and after',
  lead: 'Encryption is the last step of the attack. There are many chances to stop it earlier.',
  intro: 'We help you close the usual entry points, notice the preparation, contain the spread and recover without depending on criminals.',
  hero: {
    kind: 'timeline', title: 'Typical ransomware attack', alt: 'Stages of a ransomware attack with the points at which it can be stopped before encryption',
    items: [{ time: 'Day 1', t: 'Entry with a stolen VPN password', s: 'med' }, { time: 'Day 2', t: 'Network explored, admin rights gained', s: 'high' }, { time: 'Day 4', t: 'Data copied, backups searched', s: 'high' }, { time: 'Day 5', t: 'Protection tools switched off', s: 'high' }, { time: 'Stop', t: 'SOC isolates the server before encryption', s: 'ok' }],
  },
  what: {
    title: 'What is *ransomware protection?*',
    paragraphs: [
      'Ransomware is malicious software that locks your files and demands money. Most groups now steal data first and threaten to publish it, so a good backup solves only half of the problem.',
      'Protection therefore covers the complete attack: keeping intruders out, spotting them while they prepare, limiting how far they can go and restoring your systems from copies they could not reach.',
    ],
    points: [
      { title: 'Prevent', desc: 'Strong sign-in, fast patches and safer email.' },
      { title: 'Detect', desc: 'Notice preparation, not only encryption.' },
      { title: 'Contain', desc: 'Isolate devices and accounts within minutes.' },
      { title: 'Recover', desc: 'Restore clean copies in a planned order.' },
    ],
  },
  why: {
    title: 'How ransomware *usually gets in*',
    sub: 'The entry points are well known, and that is good news for defenders.',
    items: [
      { title: 'Stolen or weak logins', desc: 'Remote access without MFA is still one of the easiest ways in. Passwords are bought, guessed or phished.' },
      { title: 'Unpatched public systems', desc: 'VPN devices, firewalls and web servers with known flaws are scanned all the time.' },
      { title: 'Harmful emails and downloads', desc: 'One attachment or fake update gives the attacker a first foothold on a laptop.' },
    ],
  },
  features: {
    title: 'Four chances to *stop it*',
    sub: 'If one layer fails, the next one is ready.',
    items: [
      {
        title: 'Close the entry points',
        desc: 'We review remote access, public systems, email protection and administrator accounts, then fix the weaknesses that ransomware groups use most.',
        points: ['MFA on all remote access', 'Priority patches for public systems', 'Office macros and unknown programs restricted'],
        link: { label: 'About VAPT', href: '/vapt' },
        visual: { kind: 'policy', title: 'Entry point checklist', items: [{ t: 'MFA on VPN and email', tag: 'On', s: 'ok' }, { t: 'Remote desktop closed to the internet', tag: 'On', s: 'ok' }, { t: 'Local administrator removed', tag: '80% done', s: 'med' }, { t: 'Old VPN accounts deleted', on: false, tag: 'Open', s: 'high' }] },
      },
      {
        title: 'Detect the preparation',
        desc: 'Before encryption, attackers search the network, collect passwords, switch off protection and look for backups. Raptor Eye links these signs, and our analysts check them day and night.',
        points: ['Alerts for disabled security tools', 'Unusual use of administrator programs', 'Large data transfers at odd hours'],
        link: { label: 'About SOC management', href: '/soc-management' },
        visual: { kind: 'alerts', title: 'Early warning signs', items: [{ t: 'Endpoint protection stopped', note: 'On two servers', s: 'high', tag: 'Critical' }, { t: 'Shadow copies deleted', note: 'Typical last step', s: 'high', tag: 'Critical' }, { t: 'Network scan from a laptop', note: 'Accounts department', s: 'med', tag: 'Check' }, { t: 'Backup job finished', note: 'Normal', s: 'ok', tag: 'OK' }] },
      },
      {
        title: 'Contain it within minutes',
        desc: 'When encryption begins, each minute counts. Playbooks isolate the device, block the account and stop connections between network zones, while an analyst follows the case.',
        points: ['Automatic isolation for clear cases', 'Segments that limit the spread', 'Emergency contacts and decisions agreed in advance'],
        visual: { kind: 'fleet', title: 'Spread stopped', hot: [17], warn: [16, 18, 29], legend: [{ t: 'Isolated', s: 'high' }, { t: 'Being checked', s: 'med' }, { t: 'Healthy', s: 'info' }], focus: { t: 'FIN-LAPTOP-17', note: 'Encryption started, network access cut', tag: 'Isolated' } },
      },
      {
        title: 'Recover with confidence',
        desc: 'We check your backup design against real attacks. At least one copy should be offline or unchangeable and should use separate accounts. Restore tests show how long recovery really takes.',
        points: ['The 3-2-1 rule, plus one unchangeable copy', 'Recovery order agreed with the business', 'Clean environment to check restored systems'],
        link: { label: 'About incident response', href: '/services/incident-response' },
        visual: { kind: 'meters', title: 'Restore test results', items: [{ t: 'Directory and sign-in', pct: 100, s: 'ok', tag: '3 hours' }, { t: 'ERP system', pct: 80, s: 'ok', tag: '9 hours' }, { t: 'File shares', pct: 48, s: 'med', tag: '2 days' }, { t: 'Old archive', pct: 10, s: 'high', tag: 'Failed' }] },
      },
    ],
  },
  steps: {
    title: 'Your protection *plan*',
    items: [
      { title: 'Check', desc: 'Review entry points, detection and backups.' },
      { title: 'Fix', desc: 'Close the most dangerous gaps first.' },
      { title: 'Monitor', desc: 'Watch for signs of preparation 24/7.' },
      { title: 'Practise', desc: 'Run a restore test and a management exercise.' },
      { title: 'Repeat', desc: 'Review after changes and at least once a year.' },
    ],
  },
  useCases: {
    title: 'Who feels ransomware *the most*',
    items: [
      { title: 'Hospitals and clinics', desc: 'Patient care depends on records and devices.' },
      { title: 'Factories', desc: 'Production stops and restarting is costly.' },
      { title: 'Schools and universities', desc: 'Open networks and small IT teams.' },
      { title: 'Retail and logistics', desc: 'Orders, payments and deliveries come to a halt.' },
      { title: 'Government bodies', desc: 'Public services and citizen data are at stake.' },
      { title: 'Small companies', desc: 'A long outage can threaten survival.' },
    ],
  },
  compare: {
    title: 'Is a backup *enough?*',
    sub: 'Backups are essential, but they are one part of the answer.',
    cols: ['', 'Backup only', 'Complete protection'],
    rows: [
      ['Files are encrypted', 'Restore, if the backup survived', 'Often stopped before this point'],
      ['Data is stolen', 'No help', 'Detected and limited earlier'],
      ['Attacker is still inside', 'May encrypt again', 'Found and removed'],
      ['Downtime', 'Unknown until tested', 'Measured in restore tests'],
      ['Evidence for authorities', 'Little', 'Logs and timeline available'],
    ],
  },
  delivery: {
    title: 'Help for *every stage*',
    text: 'You can begin with a short ransomware readiness review and add services where they are needed.',
    items: [
      { type: 'Raptor Eye', title: 'XDR, SOAR and patch management', desc: 'Find weaknesses, detect attacks and act automatically.', href: '/services/raptor-eye' },
      { type: 'Platform', title: 'Endpoint security', desc: 'Protection where encryption happens.', href: '/platform/endpoint-security' },
      { type: 'Service', title: 'Incident response', desc: 'Emergency help and recovery.', href: '/services/incident-response' },
      { type: 'Project', title: 'Ransomware readiness review', desc: 'Entry points, detection and backups checked, with scope agreed first.' },
    ],
  },
  compliance: {
    title: 'Backup and recovery *in the rules*',
    items: [
      { title: 'NCA ECC', desc: 'Includes controls for backup and recovery, malware protection and incident management.' },
      { title: 'SAMA CSF', desc: 'Expects incident management and tested protection for regulated firms.' },
      { title: 'PDPL', desc: 'Stolen or unavailable personal data may count as a breach that must be reported.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Annex A 8.7 covers malware and 8.13 covers backup.' },
    ],
  },
  terms: [
    { t: 'Double extortion', d: 'Stealing data before encrypting it and threatening to publish it.' },
    { t: 'Immutable backup', d: 'A copy that cannot be changed or deleted for a set period.' },
    { t: 'Dwell time', d: 'How long an attacker is inside before being discovered.' },
    { t: 'RTO and RPO', d: 'How quickly you must recover, and how much recent data you can afford to lose.' },
  ],
  faqs: [
    { q: 'What should we do if ransomware is running right now?', a: 'Disconnect affected devices from the network, leave them powered on, protect your backups by disconnecting them, stop using administrator accounts on infected machines and call for help. Do not contact the attackers on your own.' },
    { q: 'Should we pay the ransom?', a: 'We advise against it. Payment does not guarantee that files are restored or that data is deleted, and it may create legal problems. Leadership should decide with legal advice.' },
    { q: 'Can antivirus stop ransomware?', a: 'It stops some known types. Modern attacks use stolen logins and normal tools, so you also need behaviour-based detection, strong sign-in and monitoring.' },
    { q: 'What is the 3-2-1 backup rule?', a: 'Keep three copies of your data on two types of storage, with one copy away from your site. We also recommend one copy that cannot be changed and regular restore tests.' },
    { q: 'How do we know that our backups are safe?', a: 'Check that they use separate accounts, that at least one copy cannot be reached from the normal network, and that a full restore has been tested recently.' },
    { q: 'Do small businesses need ransomware protection?', a: 'Yes. Attackers look for easy access more than for famous names. MFA, updates, separate backups and basic monitoring already reduce the risk a great deal.' },
  ],
};
