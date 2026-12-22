// /platform/ai-security-analyst

export default {
  slug: 'ai-security-analyst',
  navLabel: 'AI Security Analyst',
  metaTitle: 'AI Security Analyst: AI SOC Triage & Support | AbSol',
  metaDescription: 'What an AI security analyst can do in a SOC: triage alerts, gather evidence, explain incidents in plain language, and where human analysts must decide.',
  keywords: ['AI security analyst', 'AI SOC analyst', 'AI SOC', 'alert triage automation', 'AI in cybersecurity', 'agentic SOC', 'AI threat detection'],
  eyebrow: 'Platform · AI Security Analyst',
  title: 'AI security analyst:',
  titleAccent: 'support for every shift',
  lead: 'Let AI do the reading and sorting, so people have time for the decisions.',
  intro: 'AI can link related events, sum up an incident and suggest what to check next. Our analysts verify the result. This page explains what works today, what does not and how we use it.',
  hero: {
    kind: 'chat', title: 'Investigation assistant', alt: 'An analyst asks an AI assistant about an alert and receives a summary with evidence and a suggested next step',
    items: [
      { who: 'Analyst', me: true, t: 'Is the alert on HR-PC-07 connected to anything else today?' },
      { who: 'AI analyst', t: 'Yes. The same user opened a reported phishing email at 08:52. A new scheduled task appeared at 09:03. No other device shows this file.' },
      { who: 'AI analyst', t: 'Suggested next step: isolate the device and reset the password. This needs your approval.' },
    ],
    result: [{ t: '3 linked events', s: 'info' }, { t: 'High severity', s: 'high' }, { t: 'Waiting for analyst', s: 'med' }],
  },
  what: {
    title: 'What is an *AI security analyst?*',
    paragraphs: [
      'An AI security analyst is software that uses artificial intelligence to carry out parts of a security analyst’s job. It reviews alerts, gathers evidence from connected systems, explains what probably happened and recommends a response.',
      'It is also called an AI SOC analyst. It differs from a chatbot because it works with your live security data, and from a fixed automation because it can adjust its questions to the case. It does not carry responsibility. A trained person confirms important conclusions and approves actions.',
    ],
    points: [
      { title: 'Triage', desc: 'Sort new alerts by likely risk and close clear duplicates.' },
      { title: 'Investigate', desc: 'Collect the logins, processes and connections around an alert.' },
      { title: 'Explain', desc: 'Turn technical events into a summary people can act on.' },
      { title: 'Recommend', desc: 'Suggest next steps, with the evidence behind them.' },
    ],
  },
  why: {
    title: 'The problem *it helps with*',
    sub: 'Security teams rarely lack data. They lack time.',
    items: [
      { title: 'More alerts than hours', desc: 'When every alert takes a manual check, some wait too long and others are never opened.' },
      { title: 'Experienced people are scarce', desc: 'Senior analysts are hard to hire and keep. Junior staff need guidance at 3 a.m. as much as at noon.' },
      { title: 'Attacks move faster', desc: 'Attackers use AI and automation too. Defenders need the first facts in minutes.' },
    ],
  },
  features: {
    title: 'How AI supports *our security operations*',
    sub: 'AI correlation is built into Raptor Eye. Our analysts confirm what matters.',
    items: [
      {
        title: 'Alert triage with reasons',
        desc: 'Events from endpoints, network, cloud and email are studied together. Related alerts are grouped, likely false positives are filtered out and the remaining incidents are ranked by risk.',
        points: ['Grouping by user, device and technique', 'Ranking by severity and importance of the asset', 'The reason for each score kept visible'],
        visual: { kind: 'alerts', title: 'Queue after triage', items: [
          { t: 'Possible ransomware on a file server', note: '6 linked events', s: 'high', tag: 'First' },
          { t: 'Unusual admin login', note: '3 linked events', s: 'med', tag: 'Next' },
          { t: 'Vulnerability scan from inside', note: 'Matches approved test', s: 'ok', tag: 'Closed' },
          { t: '41 copies of the same alert', note: 'Joined into one', s: 'info', tag: 'Grouped' },
        ] },
      },
      {
        title: 'Faster investigations',
        desc: 'The slow part of an investigation is collecting facts from many places. Automated steps gather the user, device, process history and threat intelligence, so the analyst starts with a full picture.',
        points: ['Evidence gathered from connected tools', 'Timeline built automatically', 'Known indicators checked against threat feeds'],
        link: { label: 'See agentic SOAR', href: '/platform/agentic-soar' },
        visual: { kind: 'trace', title: 'Investigation steps', items: [
          { t: 'Investigate HR-PC-07', from: 0, len: 100 },
          { t: 'Identify user and device', from: 2, len: 14, depth: 1 },
          { t: 'Read process history', from: 17, len: 28, depth: 1 },
          { t: 'Check file reputation', from: 30, len: 20, depth: 1, s: 'high' },
          { t: 'Search other devices', from: 52, len: 26, depth: 1 },
          { t: 'Write summary', from: 80, len: 18, depth: 1 },
        ], note: 'File matches a known password stealer.' },
      },
      {
        title: 'Plain-language summaries',
        desc: 'A manager does not need event codes. We turn an incident into a few clear sentences: what happened, what is affected, what has been done and what you need to decide. AI can prepare the draft and an analyst checks it.',
        points: ['Versions for technical teams and for management', 'English and Arabic reporting', 'Links back to the original evidence'],
        visual: { kind: 'chat', title: 'Summary for management', items: [
          { who: 'Draft, checked by an analyst', t: 'One HR computer was infected through a phishing email. It was isolated within minutes. No sign that employee data was copied. The computer will be reinstalled today.' },
          { who: 'Decision needed', t: 'Approve a reminder to all staff about this type of email.' },
        ], result: [{ t: 'Evidence attached', s: 'ok' }, { t: 'Reviewed', s: 'ok' }] },
      },
      {
        title: 'Human judgement where it counts',
        desc: 'AI can be wrong and sound certain. We decide in advance what it may do alone, what needs approval and what stays with people. We also check a sample of its closed alerts, so mistakes are found.',
        points: ['Approval for actions that affect the business', 'Regular quality checks on AI decisions', 'Access limited to the data needed for the task'],
        link: { label: 'Keep AI systems accountable', href: '/platform/ai-observability' },
        visual: { kind: 'policy', title: 'Who decides what', items: [
          { t: 'Join duplicate alerts', on: true, tag: 'AI', s: 'ok' },
          { t: 'Close a low-risk alert', on: true, tag: 'AI, sampled', s: 'ok' },
          { t: 'Isolate a server', on: true, tag: 'Analyst', s: 'med' },
          { t: 'Declare a data breach', on: false, tag: 'Client and SOC', s: 'high' },
        ] },
      },
    ],
  },
  steps: {
    title: 'Introducing AI to *a security team*',
    items: [
      { title: 'Fix the data', desc: 'AI is only as good as the logs it reads, so coverage and quality come first.' },
      { title: 'Observe', desc: 'AI makes suggestions while people decide everything. We compare the results.' },
      { title: 'Assist', desc: 'It prepares evidence and summaries for real cases.' },
      { title: 'Delegate', desc: 'Low-risk, well-tested tasks run without waiting.' },
      { title: 'Review', desc: 'Accuracy, missed cases and time saved are checked regularly.' },
    ],
  },
  useCases: {
    title: 'Tasks that *suit AI well*',
    items: [
      { title: 'Phishing triage', desc: 'Read reported emails, check links and separate real threats from newsletters.' },
      { title: 'Night and weekend cover', desc: 'Prepare the facts so the analyst on call can decide quickly.' },
      { title: 'Search in plain language', desc: 'Ask a question in normal words and receive the matching log search.' },
      { title: 'Shift handover', desc: 'Summarise open cases, actions taken and points to watch.' },
      { title: 'Training junior analysts', desc: 'Show the reasoning behind a conclusion, so people learn as they work.' },
      { title: 'Detection ideas', desc: 'Suggest rules for a newly published attack technique, for an engineer to test.' },
    ],
  },
  compare: {
    title: 'AI analyst vs *human analyst*',
    sub: 'A strong SOC uses the strengths of both.',
    cols: ['Task', 'AI is good at', 'People are better at'],
    rows: [
      ['Volume', 'Checking thousands of alerts in the same way', 'Noticing when the question itself is wrong'],
      ['Speed', 'Collecting facts in seconds', 'Slowing down when a decision is serious'],
      ['Context', 'Remembering earlier cases and indicators', 'Knowing the business, its people and its politics'],
      ['New attacks', 'Spotting differences from normal', 'Understanding intent and creative tricks'],
      ['Responsibility', 'Recording what it did', 'Being accountable for the outcome'],
    ],
  },
  delivery: {
    title: 'AI in the platform, *analysts at the desk*',
    text: 'You do not have to buy an AI product to benefit. AI correlation is part of Raptor Eye, and our SOC team works with its results every day.',
    items: [
      { type: 'Raptor Eye', title: 'AI correlation and anomaly detection', desc: 'Learns normal activity, links related events and filters noise.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'L1 to L3 analysts who verify, investigate and respond around the clock.', href: '/soc-management' },
      { type: 'Platform', title: 'Next-gen SIEM', desc: 'The data foundation every AI-assisted SOC needs.', href: '/platform/next-gen-siem' },
      { type: 'Project', title: 'AI readiness review for your SOC', desc: 'Check data, processes and suitable first tasks before you invest. Scope agreed with you.' },
    ],
  },
  compliance: {
    title: 'Using AI *responsibly in security*',
    items: [
      { title: 'Human oversight', desc: 'Serious actions are approved by a person, and the approval is recorded.' },
      { title: 'PDPL', desc: 'Security logs contain personal data. Access, purpose and retention must be defined for AI as well.' },
      { title: 'NCA ECC', desc: 'Monitoring and incident handling duties stay the same, whether or not AI helps.' },
      { title: 'ISO/IEC 42001', desc: 'A framework for managing AI systems, including those used for security.' },
    ],
  },
  terms: [
    { t: 'AI SOC analyst', d: 'AI that performs alert triage, investigation and reporting tasks in a security operations center.' },
    { t: 'Triage', d: 'Deciding quickly which alerts are real, urgent or safe to close.' },
    { t: 'Agentic SOC', d: 'A security operations center in which AI agents carry out some tasks under human supervision.' },
    { t: 'Alert fatigue', d: 'Loss of attention caused by too many alerts, many of them unimportant.' },
    { t: 'Explainability', d: 'Being able to see why an AI system reached a conclusion.' },
    { t: 'L1, L2, L3', d: 'Analyst levels: first review, deeper investigation and expert response.' },
  ],
  faqs: [
    { q: 'What does an AI security analyst do?', a: 'It reviews alerts, collects related evidence, summarises what happened and suggests a response. In a well-run SOC, human analysts check its work and approve important actions.' },
    { q: 'Will AI replace SOC analysts?', a: 'It is replacing some tasks, mainly repeated first-level checks. People are still needed for judgement, unusual attacks, communication and responsibility. Their work moves towards investigation and improvement.' },
    { q: 'Can AI make mistakes in security?', a: 'Yes. It can miss an attack or explain a harmless event convincingly but wrongly. That is why evidence should be visible, results sampled and serious actions approved by a person.' },
    { q: 'How does Raptor Eye use AI?', a: 'Its AI correlation studies events from endpoints, network, cloud and email together, learns what is normal, links events that belong to the same attack and filters out false positives.' },
    { q: 'Is our data used to train public AI models?', a: 'Ask this of any AI provider before you share security logs. We agree where data is processed, who can see it and how long it is kept before any AI service is connected.' },
    { q: 'Do we need our own SOC to benefit from AI?', a: 'No. With a managed SOC you receive the results, such as faster triage and clearer reports, without running the tools yourself.' },
    { q: 'What should be in place before we adopt AI?', a: 'Good log coverage, an accurate asset list, agreed response steps and a way to measure results. Without these, AI only produces unreliable answers more quickly.' },
  ],
};
