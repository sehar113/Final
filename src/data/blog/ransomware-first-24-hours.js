// /blogs/ransomware-first-24-hours
export default {
  slug: 'ransomware-first-24-hours',
  category: 'Incident response',
  date: '2026-12-22',
  title: 'Ransomware: what to do in the first 24 hours',
  metaTitle: 'Ransomware Response: The First 24 Hours, Step by Step | AbSol',
  metaDescription: 'A calm, practical ransomware plan for the first 24 hours: what to disconnect, what to leave alone, whom to call and how to begin a safe recovery.',
  keywords: ['ransomware response', 'ransomware first 24 hours', 'what to do ransomware attack', 'ransomware recovery steps', 'incident response plan'],
  excerpt: 'The decisions made in the first hours shape the next weeks. Print this page and keep it where you can find it without a computer.',
  cover: { kind: 'timeline', title: 'The first day', alt: 'Timeline of the first day of a ransomware response', items: [{ time: '00:00', t: 'Files do not open, ransom note found', s: 'high' }, { time: '00:20', t: 'Affected systems isolated', s: 'med' }, { time: '02:00', t: 'Response team on a call', s: 'info' }, { time: '08:00', t: 'Way in identified', s: 'med' }, { time: '20:00', t: 'Clean restore begins', s: 'ok' }] },
  takeaways: ['Disconnect affected computers from the network, but do not switch them off if you can avoid it.', 'Protect the backups before you do anything else with them.', 'Find out how the attackers came in before you restore. Otherwise they may come back.'],
  sections: [
    { h: 'The first hour: stop the spread', blocks: [
      { steps: ['Disconnect affected computers from cable and Wi-Fi. Leave them switched on, because memory can hold important traces.', 'Take the backup system off the network.', 'Block remote access, such as VPN and remote desktop, if you do not know the way in.', 'Take photos of the ransom note and write down times.', 'Call your incident response team and your management.', 'Move to another way of talking. The attackers may be reading your email.'] },
      { note: 'Do not delete files, do not run random “cleaning” tools and do not reply to the attackers yet.' },
    ] },
    { h: 'Hours 2 to 8: understand', blocks: [
      'Now you need facts. Which systems are encrypted? Which accounts did the attackers use? Are they still inside? Was data copied before the encryption? In many current attacks it was, and then backups alone do not solve the problem.',
      'Change the passwords of administrators from a clean computer. Save logs from firewalls, directories, email and cloud, because some are overwritten within days.',
    ] },
    { h: 'Hours 8 to 24: decide and prepare recovery', blocks: [
      'Make a list of the systems your business needs first. Directory services and network come before applications, and applications come before convenience. Check the backups in a separate environment and look for signs of the attackers there as well.',
      'At the same time, prepare short messages for staff, customers and partners. Say what you know, what you are doing and when you will report again. Do not guess.',
    ] },
    { h: 'Whom do you have to inform?', blocks: [
      { table: { cols: ['Who', 'When', 'Note'], rows: [['Your cyber insurer', 'Immediately', 'Many policies require it before you engage others'], ['SDAIA, under the PDPL', 'Within 72 hours if a personal data breach may cause harm', 'Individuals may also have to be informed'], ['SAMA, for its member organisations', 'Immediately for medium and high incidents', 'A formal report follows'], ['NCA and sector authorities', 'According to the rules that apply to you', 'Keep the contact details ready'], ['Police', 'As early as possible', 'Also helps with insurance and bank matters']] } },
      'Check these duties with your legal adviser. They differ by sector and change over time.',
    ] },
    { h: 'Should you pay?', blocks: [
      'We advise against it. Payment does not guarantee working keys or the deletion of stolen data, it finances the next attack and it can break sanctions law. If lives or the survival of the company are at risk, the decision belongs to management, with legal advice and the authorities involved.',
      'Before anybody discusses payment, check whether a free decryption tool exists. The No More Ransom project, supported by Europol, collects them.',
    ] },
    { h: 'What to prepare today', blocks: [
      { list: ['One backup copy that cannot be changed or reached from the network', 'A restore test at least twice a year', 'MFA for remote access, email and administrators', 'A printed contact list and response plan', 'A yearly exercise with management'] },
      'We help with preparation through our [ransomware protection solution](/solutions/ransomware-protection) and support you in an emergency with [incident response](/services/incident-response). A [retainer](/services/retainer) settles the contract before you need it.',
    ] },
  ],
  faqs: [
    { q: 'Should we switch off infected computers?', a: 'Disconnect them from the network and leave them on, if possible. Switch a computer off only if encryption is still running and you cannot disconnect it.' },
    { q: 'How long does recovery take?', a: 'First services can often return within days if clean backups exist. Full recovery of a larger company usually takes weeks.' },
    { q: 'Can encrypted files be recovered without paying?', a: 'Sometimes. Backups are the best way. For some types of ransomware, free tools exist. Keep the encrypted files, because a tool may appear later.' },
  ],
  sources: [{ label: 'No More Ransom', url: 'https://www.nomoreransom.org' }, { label: 'CISA StopRansomware guide', url: 'https://www.cisa.gov/stopransomware' }, { label: 'SAMA Rulebook', url: 'https://rulebook.sama.gov.sa' }],
  related: [{ label: 'Incident response', href: '/services/incident-response' }, { label: 'Ransomware protection', href: '/solutions/ransomware-protection' }],
};
