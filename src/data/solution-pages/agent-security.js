// /solutions/agent-security
export default {
  slug: 'agent-security',
  navLabel: 'Agent Security',
  quoteLabel: 'AI agent security',
  metaTitle: 'AI Agent Security: Identity, Limits & Control | AbSol',
  metaDescription: 'AI agents can read, write and act. Secure them with their own identity, least privilege, human approval and full logs, guided by the OWASP agentic top 10.',
  keywords: ['AI agent security', 'agentic AI security', 'securing AI agents', 'OWASP Top 10 for Agentic Applications', 'AI agent identity', 'MCP security', 'non-human identity'],
  eyebrow: 'Solutions · Secure AI',
  title: 'AI agent security:',
  titleAccent: 'useful, but never unlimited',
  lead: 'An agent can do real work. It can also do real damage. Decide where the line is.',
  intro: 'We help you list your agents, give each one its own identity and minimum access, add approval steps for risky actions and keep a record that you can check later.',
  hero: {
    kind: 'flow', title: 'Purchasing agent: permissions', alt: 'A purchasing agent may read offers and draft an order, but payment needs human approval',
    left: ['Supplier email', 'Price list', 'Stock level'], center: 'Agent', does: ['Own identity', 'Every step logged'], right: ['Compare offers', 'Draft order', 'Pay: ask a person'], hot: 'Pay: ask a person',
  },
  what: {
    title: 'What is *AI agent security?*',
    paragraphs: [
      'An AI agent uses a language model to plan and complete a task. It can search files, call other systems, write code or send messages with little supervision. Agent security makes sure that it does only the job you gave it, with only the access it needs.',
      'Think of an agent as a very fast new employee who believes almost everything they read. You would not give that person the master key on the first day. The same common sense applies here.',
    ],
    points: [
      { title: 'Identity', desc: 'Every agent has its own account and a human owner.' },
      { title: 'Permission', desc: 'Small, specific and time-limited access.' },
      { title: 'Approval', desc: 'A person confirms actions that cannot be undone.' },
      { title: 'Evidence', desc: 'A log of prompts, tools, results and decisions.' },
    ],
  },
  why: {
    title: 'How agents *get into trouble*',
    sub: 'OWASP published a Top 10 for agentic applications because the risks differ from those of a simple chatbot.',
    items: [
      { title: 'Goal hijack', desc: 'Hidden text in an email or web page changes what the agent is trying to do. OWASP lists this first, as ASI01.' },
      { title: 'Misused tools and privileges', desc: 'A legitimate tool is used in a harmful way, or an agent acts with the broad rights of the person who created it.' },
      { title: 'Mistakes that spread', desc: 'One agent gives a wrong result to the next. In a chain of agents, a small error can grow quickly.' },
    ],
  },
  features: {
    title: 'Practical limits for *every agent*',
    sub: 'These controls work whichever AI model or framework you use.',
    items: [
      {
        title: 'Inventory and ownership',
        desc: 'You cannot protect agents that you do not know about. We search cloud accounts, low-code platforms, code stores and app permissions, then record the purpose, owner, data and tools of each agent.',
        points: ['Agents, bots, plug-ins and connectors', 'An owner and a review date for each', 'Unused agents switched off'],
        visual: { kind: 'alerts', title: 'Agent register', items: [{ t: 'Invoice reader', note: 'Owner: Finance, reviewed in May', s: 'ok', tag: 'Active' }, { t: 'Test agent from a workshop', note: 'No owner, can read all mail', s: 'high', tag: 'Disable' }, { t: 'Code review helper', note: 'Write access not needed', s: 'med', tag: 'Reduce' }, { t: 'Travel assistant', note: 'Owner: HR', s: 'ok', tag: 'Active' }] },
      },
      {
        title: 'Identity and least privilege',
        desc: 'Agents should never borrow an administrator’s account. Each one receives its own identity, short-lived credentials and access to named resources only.',
        points: ['No shared or hard-coded keys', 'Separate read and write permissions', 'Access that expires with the task'],
        link: { label: 'About identity security', href: '/platform/identity-security' },
        visual: { kind: 'policy', title: 'Travel assistant: access', items: [{ t: 'Read employee calendar', tag: 'Allowed', s: 'ok' }, { t: 'Search flights and hotels', tag: 'Allowed', s: 'ok' }, { t: 'Book above the travel budget', tag: 'Ask manager', s: 'med' }, { t: 'Open payroll files', on: false, tag: 'Never', s: 'high' }] },
      },
      {
        title: 'Safe tools and connectors',
        desc: 'Agents reach other systems through connectors, for example over the Model Context Protocol (MCP). We check who published a connector, what it can do and how it is updated, and we keep an approved list.',
        points: ['Source and version checks', 'Isolated execution for code', 'Outside content treated as untrusted'],
        link: { label: 'About supply chain security', href: '/solutions/supply-chain-security' },
        visual: { kind: 'layers', title: 'From request to action', items: [{ t: 'User request', note: 'Checked against the role', s: 'info' }, { t: 'Agent plan', note: 'Within its purpose', s: 'info' }, { t: 'Approved connector', note: 'Known source and version', s: 'ok' }, { t: 'Action gate', note: 'Risk decides who approves', s: 'high' }] },
      },
      {
        title: 'Monitoring and a stop button',
        desc: 'Agent activity goes to your SIEM like any other user’s. Unusual behaviour, such as new tools, many more actions or access at odd hours, raises an alert. One switch stops the agent and removes its credentials.',
        points: ['Complete record of each run', 'Limits on cost, time and number of actions', 'Tested stop procedure'],
        link: { label: 'About AI observability', href: '/platform/ai-observability' },
        visual: { kind: 'trace', title: 'One agent run', note: 'Stopped: export is outside the agent’s purpose', items: [{ t: 'Read customer email', from: 0, len: 18 }, { t: 'Search order', from: 18, len: 20, depth: 1 }, { t: 'Draft a reply', from: 38, len: 22, depth: 1 }, { t: 'Export all orders', from: 62, len: 28, depth: 1, s: 'high' }] },
      },
    ],
  },
  steps: {
    title: 'Bring agents *under control*',
    items: [
      { title: 'Find', desc: 'List existing agents and connected apps.' },
      { title: 'Rate', desc: 'Judge each by data, actions and independence.' },
      { title: 'Limit', desc: 'Set identity, permissions and approvals.' },
      { title: 'Test', desc: 'Try to misuse the agent before launch.' },
      { title: 'Monitor', desc: 'Watch its behaviour and review access.' },
    ],
  },
  useCases: {
    title: 'Agents that *need attention first*',
    items: [
      { title: 'Customer service agents', desc: 'They read messages from strangers and may change orders.' },
      { title: 'Finance and purchasing', desc: 'They prepare payments or alter supplier details.' },
      { title: 'IT operations', desc: 'They run scripts and restart systems.' },
      { title: 'Coding agents', desc: 'They change code and install packages.' },
      { title: 'Email and calendar helpers', desc: 'They read private messages and answer in your name.' },
      { title: 'Low-code automations', desc: 'They are built by business teams without a security review.' },
    ],
  },
  compare: {
    title: 'How much freedom should an agent *have?*',
    sub: 'Start on the left and move right only when tests and logs support it.',
    cols: ['', 'Suggests', 'Acts with approval', 'Acts alone'],
    rows: [
      ['Example', 'Drafts an answer', 'Prepares a refund for a click', 'Sorts incoming tickets'],
      ['Suitable for', 'New or unclear tasks', 'Money, access and external messages', 'Low-risk, reversible work'],
      ['Main control', 'The user reads the result', 'A named approver', 'Tight limits and monitoring'],
      ['If it is wrong', 'Nothing happens', 'The approver stops it', 'It must be easy to undo'],
    ],
  },
  delivery: {
    title: 'How we *can support you*',
    text: 'Bring us in before the first agent goes live, or let us review the ones you have.',
    items: [
      { type: 'Service', title: 'AI Security Services', desc: 'Architecture review and hands-on testing of agents.', href: '/services/ai-security-services' },
      { type: 'Raptor Eye', title: 'IAM, PAM and SIEM modules', desc: 'Manage identities, protect secrets and monitor activity.', href: '/services/raptor-eye' },
      { type: 'Platform', title: 'AI observability', desc: 'See each step, tool and decision.', href: '/platform/ai-observability' },
      { type: 'Solution', title: 'Automated AI security testing', desc: 'Repeat the tests after every change.', href: '/solutions/automated-ai-security-testing' },
    ],
  },
  terms: [
    { t: 'Goal hijack', d: 'Changing an agent’s objective with hidden or misleading input.' },
    { t: 'Non-human identity', d: 'An account used by software and not by a person.' },
    { t: 'MCP', d: 'Model Context Protocol: an open standard for connecting AI applications to tools and data.' },
    { t: 'Human in the loop', d: 'A person has to confirm before the system continues.' },
  ],
  faqs: [
    { q: 'What is the difference between a chatbot and an AI agent?', a: 'A chatbot answers. An agent also acts: it can use tools, change records or start other processes. That makes permissions and approvals much more important.' },
    { q: 'What is the OWASP Top 10 for Agentic Applications?', a: 'It is a list of the most important security risks for AI agents, published by the OWASP GenAI Security Project. It covers goal hijack, tool misuse, identity abuse, supply chain issues, memory poisoning, cascading failures and more.' },
    { q: 'Can we make an agent completely safe from prompt injection?', a: 'No method stops every case. Assume that an agent can be misled, and design it so that a misled agent cannot do serious harm.' },
    { q: 'Should an agent use the account of the employee it helps?', a: 'It is better to give the agent its own identity and let it act on behalf of the user with limited, visible permissions. Then you can see who did what and remove the agent’s access separately.' },
    { q: 'Do small automations need the same controls?', a: 'Match the effort to the risk. An agent that sorts public questions needs little. One that touches money, personal data or system settings needs the full set.' },
    { q: 'Can your SOC monitor our agents?', a: 'Yes, if the agent platform produces logs or offers an API. We connect it to the SIEM and agree on the alerts and on who may stop the agent.' },
  ],
};
