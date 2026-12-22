// /services/shadow-ai-visibility
export default {
  slug: 'shadow-ai-visibility',
  navLabel: 'Shadow AI Visibility Service',
  quoteLabel: 'shadow AI',
  metaTitle: 'Shadow AI Detection & Visibility Service | AbSol',
  metaDescription: 'Find the AI tools your staff already use, the data they share and the agents nobody approved. Get an AI inventory, a fair policy and safe alternatives.',
  keywords: ['shadow AI', 'shadow AI detection', 'unapproved AI tools', 'AI usage policy', 'generative AI data leakage', 'AI governance Saudi Arabia'],
  eyebrow: 'Services · AI Security',
  title: 'Shadow AI:',
  titleAccent: 'see what is really in use',
  lead: 'Your teams are using AI tools. Do you know which ones, and what goes into them?',
  intro: 'We find the chatbots, browser add-ons, meeting recorders and AI agents that never passed through IT. You get a clear inventory, the real risks and a policy that people can follow.',
  hero: {
    kind: 'radar', title: 'AI tools found this month', alt: 'Radar listing AI tools discovered in a company, two of them handling sensitive data without approval',
    items: [{ t: 'Free chatbot, contract text pasted', s: 'high' }, { t: 'Meeting recorder in 9 calendars', s: 'high' }, { t: 'Browser add-on reading pages', s: 'med' }, { t: 'Code assistant, team licence', s: 'ok' }, { t: 'Office assistant, approved', s: 'ok' }],
  },
  what: {
    title: 'What is *shadow AI?*',
    paragraphs: [
      'Shadow AI is any artificial intelligence tool used for work without the knowledge or approval of the organisation. It can be a free chatbot on a personal account, an AI feature switched on inside an approved app, or an agent that a developer connected to company data.',
      'It is rarely malicious. People use these tools because they save time. The difficulty is that information can leave the company without any record of where it went, who can read it or how long it is kept.',
    ],
    points: [
      { title: 'Tools', desc: 'Chatbots, writing aids, image makers and meeting assistants.' },
      { title: 'Hidden features', desc: 'AI options added to software you already own.' },
      { title: 'Agents', desc: 'Automated helpers with access to email, files or code.' },
      { title: 'Accounts', desc: 'Work done through private logins that you cannot manage.' },
    ],
  },
  why: {
    title: 'Why a simple ban *does not work*',
    sub: 'Blocking everything moves the activity to personal phones, where you see even less.',
    items: [
      { title: 'Confidential data leaves quietly', desc: 'Contracts, customer lists, source code and salary data are easy to paste into a box. Free accounts may keep the text or use it for training.' },
      { title: 'Personal data has legal weight', desc: 'Sending customer or patient details to an unknown provider can conflict with PDPL and with your own contracts.' },
      { title: 'Agents hold real access', desc: 'An AI helper connected to a mailbox or a code store can read and act. If nobody approved it, nobody will switch it off either.' },
    ],
  },
  features: {
    title: 'Discover, understand *and decide*',
    sub: 'We use the logs and tools you have wherever possible, so results arrive quickly.',
    items: [
      {
        title: 'AI discovery',
        desc: 'We compare web, DNS, sign-in, endpoint and expense records with a list of known AI services. The result shows which tools are used, by which departments and how often.',
        points: ['Web and cloud services, desktop apps and add-ons', 'Third-party apps connected to Microsoft 365 or Google', 'Results by department, with names only when you need them'],
        visual: { kind: 'search', title: 'AI use by day', query: 'category:"generative AI" | group by service', bars: [22, 34, 30, 48, 52, 12, 10, 44, 60, 72, 66, 88, 20, 14], hotBars: [11], items: [{ t: 'Free chatbot', note: '41 users', s: 'high' }, { t: 'Slide generator', note: '12 users', s: 'med' }, { t: 'Approved assistant', note: '86 users', s: 'ok' }] },
      },
      {
        title: 'Data and account review',
        desc: 'Knowing the tool is half of the answer. We look at the type of information involved, the type of account and the provider’s terms, and separate the harmless cases from the ones that need action.',
        points: ['Sensitive uploads and large copy-and-paste actions', 'Personal accounts used for company work', 'Provider terms on storage, location and training'],
        link: { label: 'About data security', href: '/platform/data-security' },
        visual: { kind: 'alerts', title: 'What was shared', items: [
          { t: 'Customer list with phone numbers', note: 'Free account, Sales', s: 'high', tag: 'Act now' },
          { t: 'Source code', note: 'Personal login, IT', s: 'high', tag: 'Act now' },
          { t: 'Draft press release', note: 'Public text, Marketing', s: 'ok', tag: 'Accept' },
          { t: 'Meeting audio', note: 'Provider location unknown', s: 'med', tag: 'Review' },
        ] },
      },
      {
        title: 'AI agent and integration check',
        desc: 'We list the agents, bots and plug-ins that hold permissions in your systems: what they can read, what they can change and who is responsible for them.',
        points: ['Permissions granted to AI apps', 'Keys and tokens stored in scripts', 'Agents without an owner disabled with your approval'],
        link: { label: 'About agent security', href: '/solutions/agent-security' },
        visual: { kind: 'flow', title: 'What one agent can reach', left: ['Sales user', 'Old test token'], center: 'AI agent', does: ['Reads', 'Writes'], right: ['Mailbox', 'Shared drive', 'CRM records'], hot: 'CRM records' },
      },
      {
        title: 'Policy, alternatives and training',
        desc: 'We write a short policy with clear examples: what is fine, what needs approval and what is never allowed. We also help you offer approved tools, because a good alternative reduces shadow use more than a warning does.',
        points: ['Policy in English and Arabic', 'A quick approval route for new tools', 'Short training based on real cases from the review'],
        visual: { kind: 'policy', title: 'AI use rules', items: [{ t: 'Public text in any approved tool', tag: 'Allowed', s: 'ok' }, { t: 'Customer data in a company account', tag: 'Ask first', s: 'med' }, { t: 'Personal data in a free account', on: false, tag: 'Blocked', s: 'high' }, { t: 'New agent with file access', tag: 'Needs approval', s: 'med' }] },
      },
    ],
  },
  steps: {
    title: 'A review people *can trust*',
    items: [
      { title: 'Agree', desc: 'Set the scope, the privacy rules and who sees the results.' },
      { title: 'Collect', desc: 'Read existing logs and connect to key cloud services.' },
      { title: 'Analyse', desc: 'Match activity to AI tools and rate the risk of each.' },
      { title: 'Decide', desc: 'Approve, replace, restrict or remove, tool by tool.' },
      { title: 'Keep watch', desc: 'Repeat the check or move to continuous monitoring.' },
    ],
  },
  deliverables: {
    title: 'An inventory you can *act on*',
    listTitle: 'What we hand over',
    list: ['AI tool inventory', 'Use by department', 'Data exposure findings', 'List of connected agents', 'Provider terms summary', 'AI use policy', 'Approval form', 'Staff training material'],
    cards: [
      { title: 'Quick actions', desc: 'The few cases that need attention now, such as an exposed token or a sensitive upload, are reported as soon as we find them.' },
      { title: 'A register for the future', desc: 'The inventory becomes your AI register, which also helps with AI governance and audit questions.' },
    ],
  },
  useCases: {
    title: 'When a review is *most useful*',
    items: [
      { title: 'Before buying an AI assistant', desc: 'Learn what people need, so you choose the right licence.' },
      { title: 'After a data leak scare', desc: 'Check whether a tool was involved and what else was shared.' },
      { title: 'When you write an AI policy', desc: 'Base the rules on real behaviour in your company.' },
      { title: 'In regulated sectors', desc: 'Show banks, health authorities or auditors that AI use is under control.' },
      { title: 'When developers use code assistants', desc: 'Protect source code, secrets and customer data.' },
      { title: 'During a merger', desc: 'Find AI tools and agents that arrive with the new company.' },
    ],
  },
  compare: {
    title: 'Three ways to handle *AI at work*',
    sub: 'Most organisations end up in the third column.',
    cols: ['', 'Block everything', 'Allow everything', 'See and guide'],
    rows: [
      ['Visibility', 'Low, use moves to phones', 'Low, nobody looks', 'High, with a register'],
      ['Risk of data leaks', 'Hidden', 'High', 'Managed'],
      ['Productivity', 'Lost', 'Gained, with risk', 'Gained'],
      ['Staff reaction', 'Workarounds', 'Confusion', 'Clear rules and choices'],
      ['Audit answer', 'Hard to prove', 'None', 'Policy, register and logs'],
    ],
  },
  delivery: {
    title: 'Keep the picture *up to date*',
    text: 'New AI tools appear every week. A single review is a good start, and monitoring keeps it true.',
    items: [
      { type: 'Raptor Eye', title: 'Network, endpoint and cloud logs', desc: 'The same platform that watches for attacks can report on AI services.', href: '/services/raptor-eye' },
      { type: 'Platform', title: 'AI Detection & Response', desc: 'Ongoing rules and alerts for risky AI activity.', href: '/platform/ai-detection-response' },
      { type: 'Service', title: 'Security awareness and training', desc: 'Teach safe use of AI alongside phishing and passwords.', href: '/cybersecurity-services/security-awareness-training' },
      { type: 'Service', title: 'Compliance and GRC', desc: 'Connect the AI policy to PDPL, ISO 27001 and your other rules.', href: '/cybersecurity-services/governance-risk-compliance' },
    ],
  },
  terms: [
    { t: 'Generative AI', d: 'AI that creates text, images, code or audio from a prompt.' },
    { t: 'AI agent', d: 'Software that uses an AI model to carry out tasks and call other systems.' },
    { t: 'OAuth permission', d: 'Access that a user grants to an app, often with a single click.' },
    { t: 'AI register', d: 'A list of AI tools in use, with owners, purpose, data and status.' },
  ],
  faqs: [
    { q: 'Will you read what employees type into AI tools?', a: 'Not by default. We begin with metadata, such as the service used and the amount of data sent. Looking at content requires a valid reason, your approval and a check of the privacy rules that apply.' },
    { q: 'Do we need to install new software?', a: 'Usually not for the first review. Firewall, DNS, sign-in and cloud logs reveal a lot. If there are blind spots, we suggest options and you choose.' },
    { q: 'Is it legal to monitor AI use in Saudi Arabia?', a: 'Monitoring company systems is common, but it has to be fair, limited and explained to staff. We help you document the purpose and notice. For legal advice, please involve your legal team.' },
    { q: 'Should we block public chatbots?', a: 'Blocking can make sense for specific tools or departments. In general it works better to offer an approved tool, set clear rules and block only high-risk services.' },
    { q: 'How often should we repeat the review?', a: 'Every quarter is a sensible rhythm while AI tools are changing quickly. Organisations with sensitive data may prefer continuous monitoring.' },
    { q: 'Can you also check the AI we build ourselves?', a: 'Yes. That is covered by our AI Security Services, which include design review and testing of AI applications and agents.' },
  ],
};
