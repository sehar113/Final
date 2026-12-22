// /solutions/small-business
export default {
  slug: 'small-business',
  navLabel: 'Small Business',
  quoteLabel: 'small business security',
  metaTitle: 'Cybersecurity for Small Business in Saudi Arabia | AbSol',
  metaDescription: 'Affordable cybersecurity for small and medium businesses: protect email, devices, payments and backups, with experts watching so you can run the company.',
  keywords: ['small business cybersecurity', 'SME cybersecurity Saudi Arabia', 'cybersecurity for small companies', 'managed security for SMB', 'SME cyber protection Riyadh'],
  eyebrow: 'Solutions · Small Business',
  title: 'Small business security',
  titleAccent: 'without the complexity',
  lead: 'You do not need a security department. You need the right basics and someone who keeps an eye on them.',
  intro: 'We protect your email, computers, payments and backups in a way that suits a small team and a careful budget. You get plain advice and one contact person.',
  hero: { kind: 'policy', title: 'Your essentials', alt: 'Checklist of security essentials for a small business, with backup testing still to do', items: [{ t: 'MFA on every mailbox', tag: 'Done', s: 'ok' }, { t: 'All laptops protected and updated', tag: 'Done', s: 'ok' }, { t: 'Payment changes confirmed by phone', tag: 'Done', s: 'ok' }, { t: 'Backup restore tested', on: false, tag: 'This week', s: 'high' }] },
  what: {
    title: 'Security that fits *a small team*',
    paragraphs: [
      'Many small companies believe that they are not interesting to attackers. In fact, most attacks are not personal. Automated tools try thousands of addresses and use whichever door is open.',
      'The good news is that a handful of well-chosen measures stops most of these attempts. We set them up with you, explain them to your staff and check regularly that they still work.',
    ],
    points: [
      { title: 'Simple', desc: 'Clear steps in Arabic or English.' },
      { title: 'Affordable', desc: 'Start with the measures that count most.' },
      { title: 'Watched', desc: 'Analysts look after alerts for you.' },
      { title: 'Ready to grow', desc: 'Add more when your company needs it.' },
    ],
  },
  why: { title: 'What hurts small companies *most*', sub: 'Three attacks cause much of the damage.', items: [
    { title: 'Fake invoices and payment changes', desc: 'A message that seems to come from a supplier asks you to use a new bank account.' },
    { title: 'Ransomware', desc: 'Files and accounting data are locked, and the only backup was connected to the same computer.' },
    { title: 'Stolen mailboxes', desc: 'With one password, a criminal reads your mail and writes to your customers in your name.' },
  ] },
  features: { title: 'A complete *starter protection*', sub: 'Four building blocks. Take them together or one by one.', items: [
    { title: 'Protected email and accounts', desc: 'Email is the centre of most small companies. We secure Microsoft 365 or Google Workspace, switch on MFA and set rules that stop fake senders.', points: ['MFA and safe recovery options', 'Protection against impersonation (SPF, DKIM and DMARC)', 'Quick removal of leavers’ accounts'], visual: { kind: 'alerts', title: 'Mailbox check', items: [{ t: 'Invoice from a lookalike domain', note: 'Moved to quarantine', s: 'high', tag: 'Stopped' }, { t: 'Old employee account', note: 'Not used for 5 months', s: 'med', tag: 'Remove' }, { t: 'MFA for all 18 users', note: 'Complete', s: 'ok', tag: 'Good' }] } },
    { title: 'Protected devices and data', desc: 'Laptops, phones and servers receive modern protection and automatic updates. Backups run on their own, with one copy that an attacker cannot reach.', points: ['Protection that spots unusual behaviour', 'Encryption in case a laptop is lost', 'Restore test, so you know it works'], link: { label: 'About endpoint security', href: '/platform/endpoint-security' }, visual: { kind: 'fleet', title: 'All company devices', hot: [9], warn: [22, 23], legend: [{ t: 'Needs action', s: 'high' }, { t: 'Update waiting', s: 'med' }, { t: 'Protected', s: 'info' }], focus: { t: 'SALES-LAPTOP-04', note: 'Missing encryption', tag: 'Fix today' } } },
    { title: 'Experts who watch and help', desc: 'Our SOC reviews the alerts, so you do not have to. If something serious happens, you get a call with clear instructions, not a technical report.', points: ['Monitoring around the clock', 'A short monthly summary', 'One number for security questions'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'chat', title: 'Message from the SOC', items: [{ who: 'SOC analyst', t: 'We blocked a login to your accounting mailbox from abroad. Please ask Sara to change her password today.' }, { who: 'Owner', me: true, t: 'Done. Is there anything else to do?' }, { who: 'SOC analyst', t: 'No. We checked the mailbox and nothing was changed.' }] } },
    { title: 'A plan for the worst day', desc: 'If files are locked or money is sent to the wrong account, the first hour matters. We write a one-page plan with you, keep the phone numbers up to date and restore your data from a tested backup.', points: ['Clear steps that anyone in the office can follow', 'Backups separated from daily computers', 'Contacts for the bank, the insurer and our team'], link: { label: 'About ransomware protection', href: '/solutions/ransomware-protection' }, visual: { kind: 'timeline', title: 'Monday morning', items: [{ time: '08:05', t: 'Files on one laptop will not open', s: 'high' }, { time: '08:09', t: 'Laptop taken off the network', s: 'med' }, { time: '08:20', t: 'SOC checks the other devices', s: 'info' }, { time: '11:30', t: 'Files restored from backup', s: 'ok' }] } },
  ] },
  steps: { title: 'Protected in *simple steps*', items: [
    { title: 'Talk', desc: 'Thirty minutes about your company and tools.' }, { title: 'Check', desc: 'A short review of accounts, devices and backups.' }, { title: 'Set up', desc: 'We put the essentials in place with you.' }, { title: 'Explain', desc: 'A practical session for your team.' }, { title: 'Look after', desc: 'We watch, update and review each quarter.' },
  ] },
  useCases: { title: 'What we *look after*', items: [
    { title: 'Email and calendars', desc: 'The key to all your other accounts.' }, { title: 'Accounting and payroll', desc: 'Money, salaries and tax records.' }, { title: 'Customer lists', desc: 'Personal data that you are responsible for.' }, { title: 'Online shop or website', desc: 'Orders, payments and reputation.' }, { title: 'Phones and laptops', desc: 'Used at home, in cafés and with clients.' }, { title: 'Wi-Fi and office network', desc: 'Guests kept apart from company devices.' },
  ] },
  compare: { title: 'What to do *first*', sub: 'If you do only a few things this month, choose from the first column.', cols: ['', 'This week', 'This quarter', 'This year'], rows: [
    ['Accounts', 'MFA on email and bank access', 'Password manager for the team', 'Review of all app access'], ['Devices', 'Install waiting updates', 'Modern protection and encryption', 'Replace unsupported devices'], ['Backups', 'Check that one exists', 'Add an offline copy and test it', 'Repeat the test'], ['People', 'Agree on a call-back rule for payments', 'Phishing training', 'Short exercise'], ['Help', 'Save our contact details', 'Monitoring of key systems', 'VAPT of public systems'],
  ] },
  delivery: { title: 'Good places *to begin*', text: 'You choose the pace. We will not sell you tools you do not need.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'A short version for smaller companies.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Service', title: 'Managed security services', desc: 'Firewall, email and device protection run by us.', href: '/cybersecurity-services/managed-security-services' }, { type: 'Service', title: 'Security awareness and training', desc: 'Help your team spot tricks.', href: '/cybersecurity-services/security-awareness-training' }, { type: 'Raptor Eye', title: 'One platform for the future', desc: 'Monitoring, devices and access in one place.', href: '/services/raptor-eye' },
  ] },
  compliance: { title: 'Rules that also apply *to small firms*', items: [
    { title: 'PDPL', desc: 'Applies to companies of any size that process personal data in the Kingdom.' }, { title: 'PCI DSS', desc: 'Applies if you accept card payments. The effort depends on how you take them.' }, { title: 'Client requirements', desc: 'Larger customers and government bodies may ask for proof of security.' },
  ] },
  faqs: [
    { q: 'How much does cybersecurity cost for a small business?', a: 'It depends on the number of people, devices and systems. Many essentials use features you already pay for. After a short call we send a clear offer, so you can decide what fits.' },
    { q: 'We have five employees. Do we need this?', a: 'You need the essentials: MFA, updates, separate backups, device protection and a payment rule. We can help you set these up without a long contract.' },
    { q: 'We already have antivirus. Is that enough?', a: 'It is a good start, but it does not protect a mailbox with a stolen password or stop a false invoice. Accounts, backups and habits matter as well.' },
    { q: 'Can you work with our IT company?', a: 'Yes. Your IT company can keep doing the daily support while we take care of security and monitoring.' },
    { q: 'What if we are attacked tonight?', a: 'Disconnect the affected computer from the network, leave it on and call or message us. If money was sent, contact your bank first.' },
    { q: 'Is cloud software safer than a server in the office?', a: 'It often is, because the provider looks after the systems. You are still responsible for accounts, settings and data, which is where we help.' },
  ],
};
