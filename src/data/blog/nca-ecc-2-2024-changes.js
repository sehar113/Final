// /blogs/nca-ecc-2-2024-changes
export default {
  slug: 'nca-ecc-2-2024-changes',
  category: 'Compliance',
  date: '2026-12-22',
  title: 'NCA ECC-2:2024: what changed and what to do',
  metaTitle: 'NCA ECC-2:2024 Explained: Key Changes and Checklist | AbSol',
  metaDescription: 'The second version of the NCA Essential Cybersecurity Controls in plain language: who must comply, what changed from ECC-1 and a practical checklist to begin.',
  keywords: ['NCA ECC-2:2024', 'Essential Cybersecurity Controls', 'NCA ECC compliance', 'ECC 2 changes', 'NCA ECC checklist'],
  excerpt: 'Fewer controls, a new rule on staffing and a different approach to data localisation. A plain-language guide with a checklist.',
  cover: { kind: 'meters', title: 'ECC gap assessment', alt: 'Example progress for the main domains of the NCA ECC', items: [{ t: 'Governance', pct: 84, s: 'ok', tag: '84%' }, { t: 'Defence', pct: 66, s: 'med', tag: '66%' }, { t: 'Resilience', pct: 58, s: 'med', tag: '58%' }, { t: 'Third party and cloud', pct: 32, s: 'high', tag: '32%' }] },
  takeaways: ['ECC-2:2024 has 108 controls, down from 114.', 'Cybersecurity positions must be filled by full-time, qualified Saudi professionals.', 'Data localisation is no longer set out in the ECC itself, but other national and sector rules can still require it.'],
  sections: [
    { h: 'What are the Essential Cybersecurity Controls?', blocks: [
      'The Essential Cybersecurity Controls, or ECC, are the minimum cybersecurity requirements of the Saudi National Cybersecurity Authority. The first version appeared in 2018. The second version, ECC-2:2024, replaced it.',
      'The controls are more than a technical list. They cover leadership, policies, people, suppliers and recovery as well as firewalls and passwords.',
    ] },
    { h: 'Who has to comply?', blocks: [
      'The ECC apply to government entities in Saudi Arabia, including ministries, authorities and establishments and their companies, also when they operate outside the Kingdom. They apply equally to private organisations that own, operate or host critical national infrastructure.',
      'Other organisations are encouraged to use the controls. In practice, many private companies meet them in contracts, because their government customers ask for them.',
    ] },
    { h: 'What changed from the first version?', blocks: [
      { table: { cols: ['Topic', 'ECC-1:2018', 'ECC-2:2024'], rows: [['Number of controls', '114', '108'], ['Data localisation', 'Requirements on hosting inside the Kingdom', 'Removed from the ECC. Other national data rules and sector rules may still apply'], ['Staffing', 'Saudi professionals required for certain senior and critical roles', 'All cybersecurity positions filled by full-time, qualified Saudi professionals']] } },
      { note: 'This is a summary, not legal advice. Always work from the official document on the NCA website, and ask the NCA if your situation is unclear.' },
    ] },
    { h: 'What does this mean for your organisation?', blocks: [
      '**Do not start again from zero.** Work done for the first version is still useful. Map your old evidence to the new numbering and see what is left.',
      '**Look at your team early.** The staffing requirement takes time. Recruiting, training and career plans belong in the budget of the coming year. If you use outside providers, define clearly which tasks stay with your own staff.',
      '**Do not assume that data may now go anywhere.** Banks, health bodies and government entities often have separate rules. Personal data is also covered by the Personal Data Protection Law.',
    ] },
    { h: 'A practical checklist', blocks: [
      { steps: ['Confirm which NCA documents apply to you: ECC and possibly the cloud, data, critical systems or operational technology controls.', 'Name one owner for the programme, with access to senior management.', 'List critical systems, suppliers and data.', 'Assess each control honestly: in place, partly in place, missing or not applicable.', 'Rank the gaps by risk and effort. Begin with MFA, backups, logging and exposed systems.', 'Write short policies that people can follow.', 'Collect evidence as part of daily work, not in the week before the review.', 'Repeat the assessment at least once a year.'] },
    ] },
    { h: 'Common mistakes', blocks: [
      { list: ['Policies that were copied and do not match reality', 'Screenshots without a date or owner', 'Suppliers that nobody has checked', 'A recovery plan that has never been tested', 'One person who holds all the knowledge'] },
      'Our [Compliance and GRC team](/cybersecurity-services/governance-risk-compliance) can carry out a gap assessment, and [SOC monitoring](/soc-management) helps with the controls on logs and incidents. Government bodies will find more on our page about [government cybersecurity](/solutions/federal-government).',
    ] },
  ],
  faqs: [
    { q: 'Is there an official ECC certificate?', a: 'The ECC are requirements with assessments and reviews, not a certificate that you can buy. Be careful with offers that promise one.' },
    { q: 'How long does it take to comply?', a: 'It depends on the starting point. A gap assessment usually takes several weeks, while closing the gaps can take many months.' },
    { q: 'Does ISO 27001 cover the ECC?', a: 'It helps a great deal, because many topics overlap. It does not replace the ECC, which contain specific national requirements.' },
  ],
  sources: [{ label: 'National Cybersecurity Authority (NCA)', url: 'https://nca.gov.sa' }, { label: 'Saudi Data and AI Authority (SDAIA)', url: 'https://sdaia.gov.sa' }],
  related: [{ label: 'Compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, { label: 'Government cybersecurity', href: '/solutions/federal-government' }],
};
