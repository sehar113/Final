// /blogs/frontier-ai-cyber-defence
export default {
  slug: 'frontier-ai-cyber-defence',
  category: 'AI security',
  date: '2026-12-22',
  title: 'Frontier AI and cyberattacks: how to prepare',
  metaTitle: 'Frontier AI and Cyberattacks: How to Prepare | AbSol',
  metaDescription: 'Advanced AI helps attackers find and use weaknesses faster. What the UK NCSC advised in December 2026, and seven steps that make a real difference.',
  keywords: ['frontier AI cybersecurity', 'AI cyberattacks', 'AI-powered attacks', 'NCSC AI guidance', 'patch management AI'],
  excerpt: 'The time between a new weakness and its first attack is getting shorter. The answer is less exotic than you might think.',
  cover: { kind: 'search', title: 'Time to patch', alt: 'Example chart that shows attack attempts rising sharply soon after a weakness is published', query: 'weakness:published attempts:per-hour', bars: [3, 4, 3, 5, 24, 52, 78, 92, 88, 70, 61, 55], hotBars: [6, 7, 8], items: [{ t: 'Weakness published', note: 'Hour 0', s: 'info' }, { t: 'First attempts seen', note: 'Hour 4', s: 'high' }, { t: 'Patch installed', note: 'Hour 9', s: 'ok' }] },
  takeaways: ['AI mainly makes known attacks faster, cheaper and more numerous.', 'Risk assessments from 2025 or earlier should be reviewed.', 'Fewer exposed systems and faster patching help more than any single product.'],
  sections: [
    { h: 'What has changed?', blocks: [
      'The most capable AI models, often called frontier models, can read code, find weaknesses and write programs. These abilities help defenders and developers. They also help attackers.',
      'On 1 December 2026 the UK National Cyber Security Centre described a major step change in the offensive cyber capability of AI. It advised organisations to look again at risk assessments made in 2025 or earlier, because the assumptions behind them may no longer hold.',
    ] },
    { h: 'What attackers gain', blocks: [
      { list: ['**Speed:** published weaknesses can be turned into attacks sooner', '**Volume:** many targets can be examined at the same time', '**Language:** convincing messages in good Arabic and English', '**Skill:** less experienced criminals can do more'] },
      'It is important to stay realistic. Most successful attacks still use stolen passwords, missing updates and open systems. AI makes it harder to get away with these gaps.',
    ] },
    { h: 'Seven steps that make a difference', blocks: [
      { steps: ['**Reduce what is visible.** Remove old systems, test servers and admin pages from the internet.', '**Patch in hours, not weeks,** when a serious weakness affects a system on the internet. Prepare an emergency process now.', '**Replace old technology.** Systems without updates need an end date.', '**Use passkeys or strong MFA,** starting with administrators and email.', '**Limit movement.** Separate networks and remove unnecessary rights.', '**Watch day and night.** An automated attack does not wait for office hours.', '**Test your backups.** Recovery is your last line of defence.'] },
    ] },
    { h: 'Use AI for defence, with care', blocks: [
      'AI can summarise alerts, connect events and suggest the next step. This gives analysts time for the difficult questions. Important actions, such as shutting down a production system, should remain with people, and each automated step should be recorded.',
      { note: 'Your own AI tools are also part of the attack surface. Give AI agents only the access they need, and test them for prompt injection.' },
    ] },
    { h: 'Questions for your next management meeting', blocks: [
      { list: ['Which of our systems can be reached from the internet, and who owns them?', 'How long did our last critical patch take?', 'Who may switch off a system at night?', 'When did we last restore a complete system?', 'Which AI tools have access to our data?'] },
      'If you cannot answer them, that is a good place to start. Our [Frontier AI Readiness and Resilience Service](/services/frontier-ai-readiness-resilience) works through these questions with you, and [exposure management](/platform/exposure-management) shows what attackers can see.',
    ] },
  ],
  faqs: [
    { q: 'Can AI carry out an attack completely on its own?', a: 'AI can automate many steps, and its abilities are growing quickly. In most cases people still choose targets and goals. For your defence, speed is the main difference.' },
    { q: 'Do we need special AI security products?', a: 'Begin with the basics: fewer exposed systems, quick patching, strong sign-in and monitoring. Products can help afterwards.' },
    { q: 'How often should we review our risk assessment?', a: 'At least once a year and after major changes. The current development of AI is a good reason to bring the next review forward.' },
  ],
  sources: [{ label: 'UK National Cyber Security Centre', url: 'https://www.ncsc.gov.uk' }, { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' }],
  related: [{ label: 'Frontier AI readiness', href: '/services/frontier-ai-readiness-resilience' }, { label: 'Exposure management', href: '/platform/exposure-management' }],
};
