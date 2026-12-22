// /platform/endpoint-security

export default {
  slug: 'endpoint-security',
  navLabel: 'Endpoint Security',
  metaTitle: 'Endpoint Security: EDR, XDR & Device Protection | AbSol',
  metaDescription: 'Endpoint security for laptops, servers and mobiles: EDR and XDR detection, device isolation, patching and 24/7 analysts, from Absolute Solutions.',
  keywords: ['endpoint security', 'endpoint detection and response', 'EDR', 'XDR', 'endpoint protection platform', 'managed EDR Saudi Arabia', 'ransomware protection'],
  eyebrow: 'Platform · Endpoint Security',
  title: 'Endpoint security',
  titleAccent: 'that acts early',
  lead: 'Protect every laptop, server and phone, and isolate the one that is under attack.',
  intro: 'Most attacks touch a device at some point. We watch how each device behaves, link that activity to the rest of your environment and contain a compromised machine before the attacker moves on.',
  hero: {
    kind: 'fleet', title: 'Device fleet', alt: 'Map of company devices with one laptop isolated from the network',
    hot: [19], warn: [6, 30, 41],
    legend: [{ t: 'Healthy', s: 'info' }, { t: 'Needs an update', s: 'med' }, { t: 'Isolated', s: 'high' }],
    focus: { t: 'FIN-LAPTOP-14', note: 'Office document started a script that encrypts files', tag: 'Isolated' },
  },
  what: {
    title: 'What is *endpoint security?*',
    paragraphs: [
      'Endpoint security is the practice of protecting the devices people and applications run on: laptops, desktops, servers, virtual machines, phones and tablets. It combines prevention, which blocks known malware and risky settings, with detection and response, which spots suspicious behaviour and stops it.',
      'Traditional antivirus compares files with a list of known threats. Many attacks no longer bring a file to check. They use stolen passwords and the tools already built into Windows, Linux or macOS. Endpoint detection and response (EDR) closes that gap by recording what happens on the device and judging the behaviour, not just the file.',
    ],
    points: [
      { title: 'Prevent', desc: 'Block known malware, apply secure settings and close missing updates.' },
      { title: 'Detect', desc: 'Record processes, logins, file changes and connections, and flag abnormal behaviour.' },
      { title: 'Respond', desc: 'Isolate the device, stop the process and disable the account.' },
      { title: 'Recover', desc: 'Find the root cause, remove what was left behind and check other devices.' },
    ],
  },
  why: {
    title: 'Why antivirus alone is *not enough*',
    sub: 'The device is where stolen passwords, phishing emails and unpatched software turn into an incident.',
    items: [
      { title: 'Attackers use your own tools', desc: 'PowerShell, remote desktop and admin utilities look legitimate. Only their behaviour in context shows that something is wrong.' },
      { title: 'Ransomware spreads sideways', desc: 'One infected laptop can reach file shares and servers. Fast isolation decides whether you lose one device or a department.' },
      { title: 'Devices leave the office', desc: 'Remote staff, contractors and personal phones sit outside the firewall, so protection has to travel with the device.' },
    ],
  },
  features: {
    title: 'What our endpoint security *covers*',
    sub: 'From the settings on a new laptop to the investigation after an alert.',
    items: [
      {
        title: 'Endpoint detection and response (EDR)',
        desc: 'A light agent reports security events from Windows, Linux and macOS. Raptor Eye compares them with normal activity and known attack techniques, then shows the full chain: which email, which process, which account and which connection.',
        points: ['Behaviour-based detection for fileless attacks', 'Techniques mapped to MITRE ATT&CK', 'Searchable history for investigations'],
        visual: { kind: 'timeline', title: 'Attack story: FIN-LAPTOP-14', items: [
          { time: '09:12', t: 'User opens an attachment from an unknown sender', s: 'info' },
          { time: '09:13', t: 'Word starts PowerShell with a hidden window', s: 'med' },
          { time: '09:14', t: 'Script contacts a newly registered domain', s: 'high' },
          { time: '09:14', t: 'Rapid file changes detected in Documents', s: 'high' },
          { time: '09:15', t: 'Device isolated and account sessions closed', s: 'ok' },
        ] },
      },
      {
        title: 'XDR: endpoint signals in context',
        desc: 'An alert on a laptop says little alone. Extended detection and response joins it with email, identity, network and cloud activity, so a phishing message, a risky click and an unusual login appear as one incident with one owner.',
        points: ['One incident instead of several unrelated alerts', 'Suspicious indicators checked on every other device', 'Fewer false positives reaching your team'],
        link: { label: 'See how the signals meet in the SIEM', href: '/platform/next-gen-siem' },
        visual: { kind: 'flow', title: 'Signals joined into one incident', left: ['Email', 'Laptop', 'Login', 'Cloud'], hot: 'Laptop', center: 'One incident', does: ['Correlated', 'Prioritised'], right: ['Isolate device', 'Reset account', 'Block domain'] },
      },
      {
        title: 'Hardening, patching and vulnerability checks',
        desc: 'The cheapest incident is the one that cannot start. We compare device settings with CIS benchmarks and your own policy, find known vulnerabilities and install the updates that matter most first.',
        points: ['Secure configuration checks', 'CVE-based patch priority for Windows, Linux and macOS', 'File integrity monitoring on sensitive systems'],
        link: { label: 'Read about IT automation', href: '/platform/it-automation' },
        visual: { kind: 'meters', title: 'Device posture', items: [
          { t: 'Disk encryption on', pct: 96, tag: '96%', s: 'ok' },
          { t: 'Critical patches installed', pct: 88, tag: '88%', s: 'med' },
          { t: 'Matches secure baseline', pct: 91, tag: '91%', s: 'ok' },
          { t: 'Local admin rights removed', pct: 64, tag: '64%', s: 'high' },
        ] },
      },
      {
        title: 'Mobile and personal device protection',
        desc: 'Phones and tablets hold the same email and files as a laptop. Device management enrols them, applies encryption and screen lock, and keeps company data in a separate work area on personal phones.',
        points: ['Company-owned and BYOD phones, tablets and laptops', 'Remote lock and wipe of work data only', 'Health check before a device joins the network'],
        visual: { kind: 'policy', title: 'Mobile policy', items: [
          { t: 'Require encryption and screen lock', on: true, tag: 'Enforced', s: 'ok' },
          { t: 'Keep work apps in a separate profile', on: true, tag: 'Enforced', s: 'ok' },
          { t: 'Copy from work apps to personal apps', on: false, tag: 'Blocked', s: 'high' },
          { t: 'Rooted or jailbroken phones', on: false, tag: 'Blocked', s: 'high' },
        ] },
      },
    ],
  },
  steps: {
    title: 'From roll-out to *round-the-clock cover*',
    items: [
      { title: 'Map', desc: 'We list your devices, operating systems and existing security tools.' },
      { title: 'Pilot', desc: 'The agent goes to a small group first, to check performance and compatibility.' },
      { title: 'Deploy', desc: 'Roll-out continues in waves, critical servers and high-risk users first.' },
      { title: 'Tune', desc: 'We learn what is normal and agree which actions may run automatically.' },
      { title: 'Watch', desc: 'Analysts monitor, investigate and contain, day and night.' },
    ],
  },
  useCases: {
    title: 'Where it *helps most*',
    items: [
      { title: 'Stopping ransomware', desc: 'Detect rapid encryption and backup tampering, then isolate the device and search for the same strain elsewhere.' },
      { title: 'Protecting remote staff', desc: 'Keep the same visibility and response when laptops work from home, hotels or client sites.' },
      { title: 'Securing servers', desc: 'Watch databases, domain controllers and Linux servers for new services, admin logins and file changes.' },
      { title: 'Replacing old antivirus', desc: 'Move to behaviour-based protection in stages without leaving devices uncovered.' },
      { title: 'Investigating an incident', desc: 'See how the attacker got in, what they touched and whether they are still there.' },
      { title: 'Proving control to auditors', desc: 'Report which devices are covered, encrypted and patched, with dates.' },
    ],
  },
  compare: {
    title: 'Antivirus vs EDR vs XDR *vs MDR*',
    sub: 'The names overlap, so here is what each one adds.',
    cols: ['', 'Antivirus / EPP', 'EDR', 'XDR', 'MDR'],
    rows: [
      ['Main job', 'Block known threats', 'Detect and investigate behaviour on devices', 'Join device, email, identity, network and cloud signals', 'Have experts run detection and response for you'],
      ['Finds fileless attacks', 'Limited', 'Yes', 'Yes, with wider context', 'Yes, confirmed by analysts'],
      ['Response', 'Quarantine a file', 'Isolate a device, stop a process', 'Act across several systems', 'Agreed actions taken by the provider'],
      ['Needs your own analysts', 'Little', 'Yes', 'Yes', 'No'],
      ['Best for', 'A basic first layer', 'Teams with security staff', 'Complex, mixed environments', 'Organisations without a 24/7 team'],
    ],
  },
  delivery: {
    title: 'Technology and people, *from one team*',
    text: 'Endpoint protection only works if somebody reacts to it. We provide the platform, the roll-out and the analysts, or we connect the endpoint tool you already own.',
    items: [
      { type: 'Raptor Eye', title: 'XDR, MDM / UEM and patch management', desc: 'The modules that watch, manage and update your devices from one console.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Analysts who triage endpoint alerts 24/7 and contain confirmed threats.', href: '/soc-management' },
      { type: 'Service', title: 'Managed security services', desc: 'We run endpoint, firewall and email protection for you.', href: '/cybersecurity-services/managed-security-services' },
      { type: 'Service', title: 'Incident response and forensics', desc: 'Help when a device has already been compromised.', href: '/cybersecurity-services/digital-forensics-incident-response' },
    ],
  },
  compliance: {
    title: 'Endpoint controls your *auditors ask about*',
    items: [
      { title: 'NCA ECC', desc: 'Supports controls for protecting workstations, servers and mobile devices, and for patching and event monitoring.' },
      { title: 'SAMA CSF', desc: 'Evidence of malware protection, secure configuration and incident handling for financial institutions.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports Annex A controls on user endpoint devices, malware and technical vulnerabilities.' },
      { title: 'PCI DSS', desc: 'Anti-malware, patching and log review for systems that touch card data.' },
    ],
  },
  terms: [
    { t: 'Endpoint', d: 'Any device that connects to your network and runs software, from a phone to a cloud server.' },
    { t: 'EPP', d: 'Endpoint protection platform: preventive controls such as antivirus, device control and a host firewall.' },
    { t: 'EDR', d: 'Endpoint detection and response: records activity on a device, detects threats and allows remote action.' },
    { t: 'Living off the land', d: 'Attacking with tools already installed on the system, which leaves no malicious file to scan.' },
    { t: 'Lateral movement', d: 'Moving from the first compromised device to other systems in the same network.' },
    { t: 'Device isolation', d: 'Cutting a device off from everything except the security console, so it can be examined safely.' },
  ],
  faqs: [
    { q: 'What is the difference between endpoint security and antivirus?', a: 'Antivirus is one part of endpoint security. It blocks files known to be malicious. Endpoint security also covers secure settings, patching, device management, behaviour-based detection and the ability to isolate and investigate a device.' },
    { q: 'Do I need EDR or XDR?', a: 'EDR is enough if your main concern is devices and you have people to run it. XDR suits organisations that also want email, identity, network and cloud signals joined together. If you have no 24/7 team, choose either one as a managed service.' },
    { q: 'Will an endpoint agent slow down our computers?', a: 'A modern agent is light, but the effect depends on the device and the other software on it. That is why we start with a pilot group and adjust the settings before the wider roll-out.' },
    { q: 'Can you work with the endpoint tool we already have?', a: 'Yes. Logs and alerts from many existing endpoint tools can be sent to Raptor Eye, so our analysts can monitor them alongside your other systems. We confirm compatibility during discovery.' },
    { q: 'Which operating systems do you cover?', a: 'The agent covers Windows, Linux and macOS, as well as virtual machines and Docker containers. Phones and tablets are handled through mobile device management.' },
    { q: 'Can endpoint security stop ransomware completely?', a: 'No tool can promise that. Good endpoint security makes an infection less likely, detects encryption early and limits how far it spreads. Tested offline backups are still essential.' },
    { q: 'Do you isolate devices without asking us?', a: 'Only where you have agreed to it. During onboarding we decide which devices may be isolated automatically and which, such as production servers, need your approval first.' },
  ],
};
