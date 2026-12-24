// /blogs/in-house-vs-managed-soc
export default {
  slug: 'in-house-vs-managed-soc',
  category: 'Security operations',
  date: '2026-12-22',
  title: 'In-house, managed or co-managed SOC?',
  metaTitle: 'In-House vs Managed vs Co-Managed SOC Compared | AbSol',
  metaDescription: 'Compare an in-house SOC, a managed SOC and a co-managed SOC by cost, staff, control and speed, and find the model that fits your organisation.',
  keywords: ['managed SOC vs in-house SOC', 'co-managed SOC', 'SOC as a service Saudi Arabia', 'SOC cost', 'build a SOC'],
  excerpt: 'Three ways to run a Security Operations Center, with a simple calculation of how many people you really need.',
  cover: { kind: 'flow', title: 'Who does what?', alt: 'Three SOC models: in-house, managed and co-managed, leading to detection and response', left: ['In-house', 'Managed', 'Co-managed'], center: 'Your SOC', does: ['24/7'], right: ['Detect', 'Investigate', 'Respond'], hot: 'Co-managed' },
  takeaways: ['One seat staffed around the clock needs about five people, before holidays and training.', 'A managed SOC starts faster. An in-house SOC gives the most control.', 'Many organisations are best served by a shared model.'],
  sections: [
    { h: 'What a SOC does', blocks: [
      'A Security Operations Center watches your systems, decides which alerts are real and acts on them. It needs three things: technology that collects events, procedures that define what to do, and people who are awake when something happens.',
      'The last point is the hardest. Attackers like nights, weekends and holidays.',
    ] },
    { h: 'The staffing calculation', blocks: [
      'A week has 168 hours. A full-time employee works around 40 of them, so a single seat needs a little more than four people. Add leave, illness and training, and five to six is realistic. If you want two analysts per shift, you need ten or more, along with a manager and engineers.',
      { note: 'This is why many “24/7” plans fail quietly. In reality, someone checks the alerts in the morning.' },
    ] },
    { h: 'The three models compared', blocks: [
      { table: { cols: ['', 'In-house', 'Managed', 'Co-managed'], rows: [['Start', 'Many months', 'Weeks', 'Weeks'], ['Staff', 'Your own team in shifts', 'Provider', 'Shared'], ['Knowledge of your business', 'Very good', 'Grows over time', 'Good'], ['Control', 'Highest', 'By contract', 'High'], ['Cost', 'High and fixed', 'Predictable fee', 'Medium'], ['Main risk', 'Loss of key people', 'Unclear responsibilities', 'Gaps between teams']] } },
    ] },
    { h: 'Which model fits you?', blocks: [
      '**In-house** suits large organisations with a mature team, special secrecy needs and a long-term budget.',
      '**Managed** suits companies without a security team, or with a small IT department that has other work to do.',
      '**Co-managed** suits organisations that have good people during the day and need cover at night, extra skills or a stronger platform. It is also a sensible first stage if you plan to build your own SOC later.',
      'In Saudi Arabia, check the staffing rules that apply to you. Entities under the NCA controls have to consider the requirement for Saudi professionals in cybersecurity roles when they decide which tasks to give to a provider.',
    ] },
    { h: 'Questions for every provider', blocks: [
      { list: ['Who looks at our alerts at three in the morning, and where are they?', 'Which actions may you take without asking us?', 'Where are our logs stored, and who owns them?', 'How do we get our data and rules back if we leave?', 'What will we see each month?', 'How do you tune the rules to our business?'] },
    ] },
    { h: 'How to start well', blocks: [
      { steps: ['Choose the ten most important log sources, not all of them.', 'Write down who may isolate a computer or lock an account.', 'Agree on phone numbers for nights and weekends.', 'Test the service with a harmless simulated attack.', 'Review the first month together and adjust the rules.'] },
      'Our [managed SOC service in Saudi Arabia](/soc-management) offers all three models and runs on our own platform, [Raptor Eye](/services/raptor-eye). If your analysts already have too many alerts, read about the [agentic SOC](/solutions/agentic-soc-transformation).',
    ] },
  ],
  faqs: [
    { q: 'Is a managed SOC cheaper than our own?', a: 'For most small and medium organisations, yes, because shifts, tools and training are shared among clients. Very large organisations may come to a different result.' },
    { q: 'Do we lose control with a managed SOC?', a: 'Not if the contract is clear. You decide which actions need approval, and you should have access to your own data at all times.' },
    { q: 'What is the difference between a SOC and MDR?', a: 'A SOC is the team and process behind security monitoring. MDR is a managed service that focuses on detecting and responding to attacks. The two often overlap.' },
  ],
  sources: [{ label: 'NIST SP 800-61, incident response recommendations', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' }, { label: 'National Cybersecurity Authority (NCA)', url: 'https://nca.gov.sa' }],
  related: [{ label: 'Managed SOC services', href: '/soc-management' }, { label: 'Raptor Eye', href: '/services/raptor-eye' }],
};
