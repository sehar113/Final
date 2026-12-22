// /solutions/agentic-soc-transformation
export default {
  slug: 'agentic-soc-transformation',
  navLabel: 'Agentic SOC Transformation',
  quoteLabel: 'modernising your SOC',
  metaTitle: 'Agentic SOC Transformation & SOC Modernisation | AbSol',
  metaDescription: 'Move from alert overload to an AI-assisted SOC. A practical roadmap for data, automation, AI agents and people, with analysts in charge of every key decision.',
  keywords: ['agentic SOC', 'SOC transformation', 'SOC modernization', 'AI SOC', 'autonomous SOC', 'SOC automation Saudi Arabia'],
  eyebrow: 'Solutions · Defend with AI',
  title: 'Agentic SOC transformation:',
  titleAccent: 'let analysts do the thinking',
  lead: 'AI gathers the facts and does the repetitive work. Your people make the decisions.',
  intro: 'We help security teams move from manual alert handling to an AI-assisted operation, one step at a time, without losing control or replacing everything at once.',
  hero: {
    kind: 'playbook', title: 'One alert in a modern SOC', alt: 'An alert is investigated automatically, summarised by AI and approved by an analyst',
    items: [{ t: 'Suspicious login detected', type: 'trigger' }, { t: 'Collect user, device and location facts', type: 'action' }, { t: 'Summary and suggested verdict', type: 'ai' }, { t: 'Analyst confirms the block', type: 'approval' }, { t: 'Account secured, case written', type: 'done' }],
  },
  what: {
    title: 'What is an *agentic SOC?*',
    paragraphs: [
      'An agentic SOC is a security operations center in which AI agents carry out parts of an investigation: collecting evidence, comparing it with known attacks and proposing the next step. Analysts review, decide and handle the difficult cases.',
      'It is more than adding a chatbot to a SIEM. The change needs clean data, connected tools, clear rules on what AI may do and people who know how to question its answers.',
    ],
    points: [
      { title: 'Data', desc: 'The right logs, complete and in one format.' },
      { title: 'Automation', desc: 'Reliable playbooks for common events.' },
      { title: 'AI agents', desc: 'Help with triage, search and reports.' },
      { title: 'People', desc: 'New skills, clear roles and final responsibility.' },
    ],
  },
  why: {
    title: 'Why traditional SOCs *struggle*',
    sub: 'Attackers automate. A team that works by hand falls behind.',
    items: [
      { title: 'Too many alerts', desc: 'Analysts spend their day closing false alarms, and some real warnings are never opened.' },
      { title: 'Too many screens', desc: 'A single case may need five consoles. Copying details from one to another costs time and causes errors.' },
      { title: 'Too few people', desc: 'Skilled analysts are difficult to hire and easy to lose when the work is repetitive.' },
    ],
  },
  features: {
    title: 'Four building blocks *of change*',
    sub: 'Each one is useful alone. Together they change how the SOC feels to work in.',
    items: [
      {
        title: 'A solid data foundation',
        desc: 'AI cannot reason about logs that are missing. We review your sources against the attacks you care about, fix gaps, remove low-value data and bring everything into a common format.',
        points: ['Coverage mapped to MITRE ATT&CK', 'Storage costs under control', 'Alerts when a source goes silent'],
        link: { label: 'About data pipeline management', href: '/platform/data-pipeline-management' },
        visual: { kind: 'meters', title: 'Coverage by attack stage', items: [{ t: 'Initial access', pct: 82, s: 'ok', tag: 'Good' }, { t: 'Credential theft', pct: 64, s: 'med', tag: 'Partial' }, { t: 'Lateral movement', pct: 38, s: 'high', tag: 'Weak' }, { t: 'Data theft', pct: 45, s: 'med', tag: 'Partial' }] },
      },
      {
        title: 'Automation you can trust',
        desc: 'We choose the five to ten events that take the most time and build tested playbooks for them. Simple actions run alone. Anything that could disturb the business waits for approval.',
        points: ['Phishing, stolen accounts, malware and more', 'Approval rules by risk and asset', 'A rollback for each action'],
        link: { label: 'About agentic SOAR', href: '/platform/agentic-soar' },
        visual: { kind: 'policy', title: 'What may run by itself', items: [{ t: 'Collect evidence', tag: 'Automatic', s: 'ok' }, { t: 'Block a known bad address', tag: 'Automatic', s: 'ok' }, { t: 'Disable a user account', tag: 'Analyst', s: 'med' }, { t: 'Isolate a core server', on: false, tag: 'Manager', s: 'high' }] },
      },
      {
        title: 'AI agents with clear limits',
        desc: 'Agents help with triage, log searches, summaries and reports. Each has a defined task and read-only access unless there is a good reason. Its reasoning and sources are recorded, so an analyst can check them.',
        points: ['Evidence shown beside each conclusion', 'Quality measured on past cases', 'Protection against misleading text in logs'],
        link: { label: 'About the AI security analyst', href: '/platform/ai-security-analyst' },
        visual: { kind: 'chat', title: 'Triage assistant', items: [{ who: 'Analyst', me: true, t: 'Why do you think this login is harmless?' }, { who: 'Assistant', t: 'The user is travelling according to HR, used a company laptop and passed MFA. I could not check the hotel network.' }], result: [{ t: '3 sources cited', s: 'ok' }, { t: '1 open point', s: 'med' }] },
      },
      {
        title: 'People, process and measures',
        desc: 'Roles change when routine work disappears. We train analysts to supervise AI, hunt for threats and improve detections, and we agree on a few honest measures of success.',
        points: ['Training on your own cases', 'Shift, escalation and handover rules', 'Time to detect, time to contain and quality of closure'],
        visual: { kind: 'layers', title: 'How the work shifts', items: [{ t: 'Threat hunting', note: 'More time', s: 'ok' }, { t: 'Investigation', note: 'AI prepares, people decide', s: 'ok' }, { t: 'Improving detections', note: 'Weekly habit', s: 'info' }, { t: 'Closing false alarms', note: 'Mostly automated', s: 'high' }] },
      },
    ],
  },
  steps: {
    title: 'A realistic *roadmap*',
    items: [
      { title: 'Measure', desc: 'Review alerts, tools, skills and time spent.' },
      { title: 'Clean', desc: 'Fix log sources and noisy rules.' },
      { title: 'Automate', desc: 'Build playbooks for the most common events.' },
      { title: 'Assist', desc: 'Add AI agents beside analysts and compare results.' },
      { title: 'Expand', desc: 'Give more freedom only where the results prove it.' },
    ],
  },
  useCases: {
    title: 'Who this *is for*',
    items: [
      { title: 'A SOC with alert overload', desc: 'Cut the noise before adding people.' },
      { title: 'A small team without night cover', desc: 'Combine automation with our 24/7 analysts.' },
      { title: 'An ageing SIEM', desc: 'Plan the move to a modern platform.' },
      { title: 'A new SOC', desc: 'Design it well from the first day.' },
      { title: 'Groups with several subsidiaries', desc: 'One way of working, with separate data.' },
      { title: 'Service providers', desc: 'Serve more clients with consistent quality.' },
    ],
  },
  compare: {
    title: 'Three stages *of a SOC*',
    cols: ['', 'Manual', 'Automated', 'Agentic'],
    rows: [
      ['Triage', 'By hand', 'Fixed rules', 'AI prepares, analyst confirms'],
      ['Investigation', 'Search in each tool', 'Data collected automatically', 'Questions in plain language, with sources'],
      ['Response', 'Manual steps', 'Playbooks', 'Playbooks chosen to fit the case'],
      ['New situations', 'Depends on experience', 'Playbook may not fit', 'AI suggests, people decide'],
      ['Main risk', 'Slow and tiring', 'Rigid', 'Over-trust in AI'],
    ],
  },
  delivery: {
    title: 'Build it, buy it *or share it*',
    text: 'You can modernise your own SOC with our help, use ours or combine the two.',
    items: [
      { type: 'Raptor Eye', title: 'SIEM, SOAR and XDR in one', desc: 'The platform for data, playbooks and correlation.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Fully managed or co-managed, 24/7.', href: '/soc-management' },
      { type: 'Service', title: 'Platform services', desc: 'Deployment, tuning and training.', href: '/services/platform-services' },
      { type: 'Platform', title: 'Next-gen SIEM', desc: 'How modern log search and correlation work.', href: '/platform/next-gen-siem' },
    ],
  },
  terms: [
    { t: 'Triage', d: 'The first check that decides how serious an alert is.' },
    { t: 'MTTD and MTTR', d: 'Average time to detect a threat and to respond to it.' },
    { t: 'Playbook', d: 'A fixed series of steps for a type of incident.' },
    { t: 'Detection engineering', d: 'Writing, testing and improving detection rules.' },
  ],
  faqs: [
    { q: 'Will AI replace SOC analysts?', a: 'No. It reduces repetitive work. Decisions that affect the business, unusual attacks and communication still need experienced people.' },
    { q: 'Where should we start?', a: 'Begin with data and noise. If important logs are missing or half of the alerts are false, AI will only make poor decisions faster.' },
    { q: 'Do we have to replace our SIEM?', a: 'Not always. We first check whether your current platform can support better data, automation and AI. If it cannot, we plan a gradual move.' },
    { q: 'How do we stop AI from making a harmful change?', a: 'Limit its permissions, require approval for risky actions, record each step and test it on past incidents before you give it more freedom.' },
    { q: 'How long does a transformation take?', a: 'You can see the first improvements after the noisiest alerts and most common playbooks are handled. The full change is a programme of several stages, planned around your team.' },
    { q: 'Can our security data stay in Saudi Arabia?', a: 'Yes. Raptor Eye can be hosted on your premises or in the Kingdom. We also check where any AI service processes data before it is used.' },
  ],
};
