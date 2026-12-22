// /blogs/shadow-ai-policy
export default {
  slug: 'shadow-ai-policy',
  category: 'AI security',
  date: '2026-12-22',
  title: 'Shadow AI: write a policy people will follow',
  metaTitle: 'Shadow AI Policy: Simple Rules People Follow | AbSol',
  metaDescription: 'Employees use AI tools with or without permission. How to find shadow AI, sort data into three colours and write a one-page AI policy that works in daily life.',
  keywords: ['shadow AI', 'AI policy for employees', 'AI usage policy template', 'generative AI data leakage', 'AI governance'],
  excerpt: 'A ban sends AI use into hiding. A one-page policy with approved tools and three colours works better.',
  cover: { kind: 'policy', title: 'AI rules on one page', alt: 'Example AI policy with allowed and forbidden uses', items: [{ t: 'Public text in approved tools', tag: 'Green', s: 'ok' }, { t: 'Internal notes in company account', tag: 'Yellow', s: 'med' }, { t: 'Meeting bots without consent', on: false, tag: 'Ask first', s: 'med' }, { t: 'Customer data in private accounts', on: false, tag: 'Red', s: 'high' }] },
  takeaways: ['Most shadow AI comes from good intentions: people want to work faster.', 'Offer an approved tool before you block others.', 'Three data colours are easier to remember than ten pages of rules.'],
  sections: [
    { h: 'What is shadow AI?', blocks: [
      'Shadow AI is the use of AI tools at work without the knowledge or approval of the organisation. An employee puts a contract into a chatbot to get a summary. A developer adds an AI extension to the code editor. A meeting assistant records a confidential call.',
      'Nobody means harm. Even so, company data leaves your control, and you may not know where it is stored or who can read it.',
    ] },
    { h: 'What are the risks?', blocks: [
      { list: ['**Leaks:** personal data, prices, source code or passwords in prompts', '**Legal trouble:** the PDPL and customer contracts limit where data may go', '**Wrong results:** invented facts in reports or offers', '**Hidden access:** browser extensions that can read every page'] },
    ] },
    { h: 'Step 1: find out what is in use', blocks: [
      'Start with a friendly survey. Tell people that nobody will be punished, and ask which tools save them time. Then compare the answers with technical sources: DNS and proxy logs, sign-ins with company accounts, browser extensions and expense claims.',
      'Look at tools and patterns first, not at individuals. Involve legal, HR and, where necessary, employee representatives.',
    ] },
    { h: 'Step 2: use three colours for data', blocks: [
      { table: { cols: ['Colour', 'Examples', 'Rule'], rows: [['Green', 'Published texts, general questions', 'Any approved tool'], ['Yellow', 'Internal notes, drafts, code without secrets', 'Company account only'], ['Red', 'Personal data, passwords, contracts, health or bank data', 'Not in AI tools, unless a specific use is approved']] } },
    ] },
    { h: 'Step 3: write one page', blocks: [
      'A useful policy fits on one page and answers six questions:',
      { steps: ['Which tools are approved?', 'Which data may I use? (the three colours)', 'Which uses are never allowed?', 'When must a person check the result?', 'When do I have to say that AI was used?', 'Whom can I ask, and how do I request a new tool?'] },
      { note: 'Promise a quick answer to requests, for example within five working days. If approval takes three months, people will find their own way.' },
    ] },
    { h: 'Step 4: support it with technology', blocks: [
      'Provide a company version of an AI tool with suitable data terms. Block the few services that are clearly dangerous, control browser extensions and warn people before they paste sensitive data. A short warning at the right moment teaches more than an annual presentation.',
      'Review the list every quarter, because tools and terms change quickly.',
      'Our [Shadow AI Visibility Service](/services/shadow-ai-visibility) produces the inventory and a draft policy. For permanent control, look at [AI detection and response](/platform/ai-detection-response) and the [secure enterprise browser](/platform/enterprise-browser).',
    ] },
  ],
  faqs: [
    { q: 'Should we block all AI tools?', a: 'A complete ban rarely works. People use private phones instead, and you lose sight of it. Offer a safe option and block selected services.' },
    { q: 'Is a paid AI account automatically safe?', a: 'No. Business versions often have better terms, but you should still check storage location, use of your data for training, access rights and logs.' },
    { q: 'Who should own the AI policy?', a: 'One person should be responsible, often the CISO or CIO, together with legal, HR and the business departments.' },
  ],
  sources: [{ label: 'OWASP GenAI Security Project', url: 'https://genai.owasp.org' }, { label: 'Saudi Data and AI Authority (SDAIA)', url: 'https://sdaia.gov.sa' }],
  related: [{ label: 'Shadow AI Visibility Service', href: '/services/shadow-ai-visibility' }, { label: 'AI Security Services', href: '/services/ai-security-services' }],
};
