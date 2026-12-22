// /services/incident-response
export default {
  slug: 'incident-response',
  navLabel: 'Incident Response',
  metaTitle: 'Incident Response Services in Saudi Arabia | AbSol',
  metaDescription: 'Breach, ransomware or hacked email? Incident response from a Riyadh cybersecurity company: contain the attack, find the cause, recover and report with evidence.',
  keywords: ['incident response services', 'incident response Saudi Arabia', 'cyber incident response Riyadh', 'ransomware response', 'data breach response', 'business email compromise response'],
  eyebrow: 'Services · Professional Services',
  title: 'Incident response:',
  titleAccent: 'stop it, understand it, recover',
  lead: 'If something is wrong right now, call us first and switch nothing off yet.',
  intro: 'We help you contain the attack, protect the evidence and bring systems back in the right order. Afterwards you know what happened, what was affected and how to prevent it.',
  hero: {
    kind: 'timeline', title: 'Incident: finance server', alt: 'Timeline of an incident from the first alert, through isolation and investigation, to recovery',
    items: [{ time: '02:14', t: 'Files renamed on a finance server', s: 'high' }, { time: '02:31', t: 'Server isolated, memory copied', s: 'med' }, { time: '03:20', t: 'Entry point found: supplier VPN account', s: 'high' }, { time: '05:45', t: 'Account closed, two more devices cleaned', s: 'ok' }, { time: '11:00', t: 'Service restored from clean backup', s: 'ok' }],
  },
  what: {
    title: 'What is *incident response?*',
    paragraphs: [
      'Incident response is the organised way to deal with a cyberattack: confirm it, limit the damage, remove the attacker, restore the business and learn from the event. Speed matters, and so does order. Turning off a server too early can destroy the evidence that explains the attack.',
      'You do not need to be certain before you ask for help. Strange logins, a payment that nobody approved or a warning from a partner are good enough reasons to call.',
    ],
    points: [
      { title: 'Contain', desc: 'Stop the spread without losing the evidence.' },
      { title: 'Investigate', desc: 'Find the entry point, the path and the affected data.' },
      { title: 'Remove', desc: 'Close accounts, clean devices and fix the weakness.' },
      { title: 'Recover', desc: 'Restore in a safe order and watch closely.' },
    ],
  },
  why: {
    title: 'What goes wrong *without a plan*',
    sub: 'Common mistakes in the first hours make an incident longer and more expensive.',
    items: [
      { title: 'Evidence is wiped', desc: 'Devices are reinstalled quickly to get people working. Later, nobody can say how the attacker entered or what was taken.' },
      { title: 'The attacker returns', desc: 'One machine is cleaned while a second access point stays open. A few days later it starts again.' },
      { title: 'Reports are late', desc: 'Regulators, clients and insurers expect facts within set times. Without a timeline, you are left guessing.' },
    ],
  },
  features: {
    title: 'Help at *every stage*',
    sub: 'Technical work, coordination and clear communication from one team.',
    items: [
      {
        title: 'Emergency containment',
        desc: 'We join a call with your team, confirm the first facts and decide what to isolate. Remote work can start as soon as we have access. On-site help is arranged when the situation needs it.',
        points: ['Isolate devices, accounts and network paths', 'Keep essential services running where possible', 'Protect logs, memory and disk images'],
        visual: { kind: 'playbook', title: 'First actions', items: [{ t: 'Your call and the first facts', type: 'trigger' }, { t: 'Isolate two devices', type: 'action' }, { t: 'Block the attacker’s addresses', type: 'action' }, { t: 'Disconnect the branch link?', type: 'approval' }, { t: 'Spread stopped', type: 'done' }] },
      },
      {
        title: 'Investigation and digital forensics',
        desc: 'We rebuild the attack from logs, devices and cloud records. You learn where it began, how far it went and which data was viewed or copied, with a clear note on anything that cannot be proven.',
        points: ['Endpoint, server, cloud and email analysis', 'Search for the same signs across all systems', 'Evidence handled with a documented chain of custody'],
        link: { label: 'More about digital forensics', href: '/cybersecurity-services/digital-forensics-incident-response' },
        visual: { kind: 'graph', title: 'Path of the attacker', path: ['Supplier VPN', 'Jump server', 'Admin login', 'File server', 'Finance'], side: ['Email', 'HR', 'Backup', 'Website'] },
      },
      {
        title: 'Ransomware and recovery',
        desc: 'We identify the ransomware family, check whether backups are clean and plan the order of recovery with the business. Systems return to a protected network, not to the same conditions that let the attacker in.',
        points: ['Backup check before any restore', 'Rebuild of identity systems when needed', 'Closer monitoring after recovery'],
        link: { label: 'About ransomware protection', href: '/solutions/ransomware-protection' },
        visual: { kind: 'meters', title: 'Recovery progress', items: [{ t: 'Sign-in services', pct: 100, s: 'ok', tag: 'Live' }, { t: 'Finance system', pct: 85, s: 'ok', tag: 'Testing' }, { t: 'File shares', pct: 50, s: 'med', tag: 'Restoring' }, { t: 'Archive', pct: 12, s: 'high', tag: 'Waiting' }] },
      },
      {
        title: 'Reporting and communication',
        desc: 'We prepare factual updates for management and support your notices to regulators, clients and insurers. Under Saudi PDPL, a personal data breach that may cause harm has to be reported to SDAIA within 72 hours of becoming aware of it, so the timeline starts early.',
        points: ['A regular written status for leadership', 'Facts and evidence for official notices', 'Final report with causes and improvements'],
        visual: { kind: 'alerts', title: 'Who needs to know', items: [{ t: 'Management', note: 'Every four hours', s: 'ok', tag: 'Sent' }, { t: 'SDAIA, personal data involved', note: '72-hour limit', s: 'high', tag: 'Drafting' }, { t: 'Affected clients', note: 'After facts are confirmed', s: 'med', tag: 'Ready' }, { t: 'Insurer', note: 'Policy number noted', s: 'ok', tag: 'Sent' }] },
      },
    ],
  },
  steps: {
    title: 'What happens *when you call*',
    items: [
      { title: 'Talk', desc: 'Tell us what you see, when it started and what you have changed.' },
      { title: 'Agree', desc: 'Confirm scope, contacts, access and terms.' },
      { title: 'Contain', desc: 'Stop the spread and protect the evidence.' },
      { title: 'Investigate', desc: 'Find the cause and every affected system.' },
      { title: 'Recover', desc: 'Restore safely, report and improve.' },
    ],
  },
  deliverables: {
    title: 'Answers you *can rely on*',
    listTitle: 'At the end of the incident',
    list: ['Incident timeline', 'Root cause', 'List of affected systems', 'Data exposure findings', 'Indicators of compromise', 'Actions taken', 'Evidence record', 'Improvement plan'],
    cards: [
      { title: 'Two versions of the report', desc: 'A short one for leadership and partners, and a full technical one for IT, auditors and legal advisers.' },
      { title: 'A lessons-learned meeting', desc: 'An open review that looks for causes and improvements, not for someone to blame.' },
    ],
  },
  useCases: {
    title: 'Call us when you see *any of these*',
    items: [
      { title: 'Encrypted files or a ransom note', desc: 'Disconnect affected devices from the network, but leave them powered on.' },
      { title: 'A payment went to the wrong account', desc: 'Call your bank immediately, then ask us to check the mailboxes.' },
      { title: 'Unknown administrator accounts', desc: 'Do not delete them before the details are recorded.' },
      { title: 'Your data appears online', desc: 'We help you check whether it is real and where it came from.' },
      { title: 'A supplier has been attacked', desc: 'Find out whether their access to your systems was used.' },
      { title: 'A website was changed', desc: 'Restoring the page is not enough. The way in must be closed.' },
    ],
  },
  delivery: {
    title: 'Before the next one, *get ready*',
    text: 'The best time to choose a response team is before an incident. Access, contacts and terms are then settled, and work can begin sooner.',
    items: [
      { type: 'Service', title: 'Services retainer', desc: 'Agree on terms and response times in advance.', href: '/services/retainer' },
      { type: 'Service', title: 'SOC management', desc: 'Detect attacks earlier with 24/7 monitoring.', href: '/soc-management' },
      { type: 'Raptor Eye', title: 'SIEM, SOAR and XDR', desc: 'Keep the logs and automate the first response.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'VAPT', desc: 'Find the open doors before an attacker does.', href: '/vapt' },
    ],
  },
  compliance: {
    title: 'Incident duties *in Saudi Arabia*',
    sub: 'We provide facts and evidence. Your legal and compliance teams decide on the notices.',
    items: [
      { title: 'NCA ECC', desc: 'Includes controls on cybersecurity incident and threat management.' },
      { title: 'SAMA CSF', desc: 'Regulated firms inform SAMA immediately about incidents rated medium or high.' },
      { title: 'PDPL', desc: 'Notify SDAIA within 72 hours when a personal data breach may cause harm.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Annex A 5.24 to 5.28 cover incident planning, response, learning and evidence.' },
    ],
  },
  terms: [
    { t: 'Containment', d: 'Actions that stop an attack from spreading.' },
    { t: 'Indicator of compromise', d: 'A trace of an attack, such as a file hash, address or account name.' },
    { t: 'Root cause', d: 'The original weakness or action that made the incident possible.' },
    { t: 'Chain of custody', d: 'A record of who handled each piece of evidence and when.' },
  ],
  faqs: [
    { q: 'We think we have been hacked. What should we do first?', a: 'Disconnect the affected devices from the network but keep them switched on, stop using the suspicious accounts, write down what you see with the time, and call us. Do not reinstall anything yet.' },
    { q: 'Do you help organisations that are not existing clients?', a: 'Yes. Contact us by phone or WhatsApp and we will confirm availability and terms. Retainer clients go through this step in advance.' },
    { q: 'Should we pay a ransom?', a: 'We advise against it. Payment does not guarantee recovery, may encourage more attacks and can raise legal questions. The decision belongs to your leadership with legal advice, and we help you see the alternatives.' },
    { q: 'Can you work remotely?', a: 'Yes, much of the work can be done remotely with secure access. On-site support is arranged when devices need physical handling or the network is offline.' },
    { q: 'How long does an incident take to resolve?', a: 'A single compromised mailbox may take a day or two. A wide ransomware attack can take weeks. After the first review we give you an honest estimate.' },
    { q: 'What is the difference between this and digital forensics?', a: 'Incident response stops the attack and restores the business. Digital forensics examines the evidence in depth. We offer both, and most incidents need some of each.' },
  ],
};
