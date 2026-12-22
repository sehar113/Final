// /blogs/pdpl-breach-notification
export default {
  slug: 'pdpl-breach-notification',
  category: 'Compliance',
  date: '2026-12-22',
  title: 'PDPL breach notification: the 72-hour rule',
  metaTitle: 'PDPL Breach Notification: The 72-Hour Rule Explained | AbSol',
  metaDescription: 'When a personal data breach in Saudi Arabia must be reported to SDAIA, what the 72-hour rule means and how to prepare a process that works under pressure.',
  keywords: ['PDPL breach notification', 'SDAIA 72 hours', 'Saudi personal data protection law', 'data breach Saudi Arabia', 'PDPL compliance'],
  excerpt: 'Three days are short when nobody knows who decides. Here is how the rule works and what to prepare in advance.',
  cover: { kind: 'playbook', title: 'Breach process', alt: 'Steps from the discovery of a personal data breach to notification and review', items: [{ t: 'Breach discovered', type: 'trigger' }, { t: 'Collect the facts', type: 'action' }, { t: 'Could people be harmed?', type: 'approval' }, { t: 'Notify SDAIA and individuals', type: 'action' }, { t: 'Review and improve', type: 'done' }] },
  takeaways: ['Report to SDAIA within 72 hours of becoming aware of a breach that may cause harm.', 'You do not need every detail to report. Missing facts can follow.', 'A draft published in October 2026 would widen the duty. It was not in force when we wrote this article.'],
  sections: [
    { h: 'What counts as a personal data breach?', blocks: [
      'A breach is more than a hacker stealing a database. It also includes loss, damage, wrong access or accidental disclosure of personal data. Typical examples are:',
      { list: ['an email with a customer list sent to the wrong company', 'a lost laptop without encryption', 'a cloud folder that was open to the public', 'an employee who opened records without a reason', 'ransomware that copied or locked personal data'] },
    ] },
    { h: 'When must you report?', blocks: [
      'Under the implementing regulation of the Personal Data Protection Law, the organisation in control of the data has to notify the Saudi Data and AI Authority (SDAIA) within 72 hours of becoming aware of the breach, if it may harm the data or the people concerned, or conflicts with their rights or interests.',
      'The people themselves must be told without undue delay if the breach may cause damage to their data or conflict with their rights. The message should be simple and should tell them what they can do.',
      { note: 'In October 2026 SDAIA published draft changes that would remove the harm threshold for reports to the authority. Check the current status before you rely on this article.' },
    ] },
    { h: 'What belongs in the report?', blocks: [
      { list: ['what happened, when, and when you noticed it', 'what types of data and how many people are affected, as far as you know', 'the possible consequences', 'what you have done and what you plan to do', 'whether the people have been informed', 'a contact person'] },
      'If you do not have all the information within 72 hours, send what you have, explain the reason and complete it later.',
    ] },
    { h: 'A plan for the 72 hours', blocks: [
      { table: { cols: ['Time', 'Task', 'Who'], rows: [['0 to 4 hours', 'Stop the breach, save evidence, write down the time of discovery', 'IT and SOC'], ['4 to 24 hours', 'Find out which data and people are affected', 'IT, data owner'], ['24 to 48 hours', 'Assess the harm, prepare the report and messages', 'Privacy officer, legal'], ['48 to 72 hours', 'Approve and send', 'Management']] } },
    ] },
    { h: 'What to prepare now', blocks: [
      { steps: ['Know where personal data is stored and who is responsible for it.', 'Name the person who decides, and a deputy.', 'Prepare templates in Arabic and English.', 'Put notification duties into supplier contracts, so that they tell you quickly.', 'Keep a register of all breaches, including those you did not report, with your reasons.', 'Practise once a year.'] },
    ] },
    { h: 'Other rules may apply at the same time', blocks: [
      'Banks and insurers supervised by SAMA have separate and faster duties. Companies that handle data of people in the EU may also fall under the GDPR, which has its own 72-hour rule. Make one table with all authorities, limits and contacts.',
      'We help you to find personal data with [data security](/platform/data-security), to build the process with [Compliance and GRC](/cybersecurity-services/governance-risk-compliance) and to investigate with [incident response](/services/incident-response). This article is general information and not legal advice.',
    ] },
  ],
  faqs: [
    { q: 'When does the 72-hour period begin?', a: 'When your organisation becomes aware of the breach. Write down this moment, because it will be one of the first questions.' },
    { q: 'Do we report if the lost data was encrypted?', a: 'Strong encryption with safe keys can reduce the risk of harm considerably. Assess the case, document your reasons and ask your legal adviser.' },
    { q: 'Does the PDPL apply to companies outside Saudi Arabia?', a: 'It can. The law also covers the processing of personal data of people living in the Kingdom by organisations abroad.' },
  ],
  sources: [{ label: 'Saudi Data and AI Authority (SDAIA)', url: 'https://sdaia.gov.sa' }, { label: 'SAMA Rulebook', url: 'https://rulebook.sama.gov.sa' }],
  related: [{ label: 'Compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, { label: 'Data security', href: '/platform/data-security' }],
};
