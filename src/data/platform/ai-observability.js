// /platform/ai-observability

export default {
  slug: 'ai-observability',
  navLabel: 'AI Observability',
  metaTitle: 'AI Observability: Monitor LLMs & AI Agents | AbSol',
  metaDescription: 'AI observability explained: trace every step of an AI agent, test quality before launch, detect drift and hallucinations, and keep records auditors can follow.',
  keywords: ['AI observability', 'LLM observability', 'AI agent monitoring', 'LLM evaluation', 'AI agent tracing', 'hallucination detection', 'model drift', 'OpenTelemetry GenAI'],
  eyebrow: 'Platform · AI Observability',
  title: 'AI observability:',
  titleAccent: 'see why it did that',
  lead: 'When an AI agent gives a wrong answer or takes a strange step, you should be able to find out why.',
  intro: 'AI systems can fail quietly. The service is up, the reply is fluent and the content is wrong. Observability records each step, measures quality and warns you when behaviour changes.',
  hero: {
    kind: 'trace', title: 'Trace: refund request agent', alt: 'Step by step trace of an AI agent, with a failed policy lookup highlighted',
    items: [
      { t: 'Handle refund request', from: 0, len: 100 },
      { t: 'Understand the request', from: 2, len: 16, depth: 1 },
      { t: 'Look up the order', from: 19, len: 14, depth: 1 },
      { t: 'Search refund policy', from: 34, len: 24, depth: 1, s: 'high' },
      { t: 'Draft the answer', from: 59, len: 26, depth: 1, s: 'med' },
      { t: 'Ask a person to approve', from: 86, len: 13, depth: 1 },
    ],
    note: 'The policy search returned an outdated document, so the draft quoted the wrong time limit.',
  },
  what: {
    title: 'What is *AI observability?*',
    paragraphs: [
      'AI observability is the ability to understand what an AI system is doing and why, from the data it produces. For a language model or an agent, that means recording prompts, retrieved documents, tool calls, answers, response times and cost, and then measuring whether the results were good.',
      'Normal application monitoring asks whether the service is running and fast. AI observability also asks whether the answer was correct, safe and based on the right source. A system can pass the first test and fail the second.',
    ],
    points: [
      { title: 'Traces', desc: 'Every step an agent took, in order, with the inputs and outputs you choose to record.' },
      { title: 'Metrics', desc: 'Speed, errors, token use and cost by model, feature or team.' },
      { title: 'Evaluations', desc: 'Scores for accuracy, relevance, safety and tone, from tests and human review.' },
      { title: 'Feedback', desc: 'Ratings and corrections from users that become new test cases.' },
    ],
  },
  why: {
    title: 'Why AI needs *its own monitoring*',
    sub: 'The same question can produce different answers, so a single test tells you little.',
    items: [
      { title: 'Errors sound confident', desc: 'A made-up answer reads as well as a true one. Users may not notice, and no error message appears.' },
      { title: 'Behaviour changes over time', desc: 'A new model version, an edited prompt or a changed document can alter results without any change in your code.' },
      { title: 'Agents hide their steps', desc: 'One request can trigger many model calls and tools. Without a trace, nobody can say which step went wrong.' },
    ],
  },
  features: {
    title: 'From first test to *daily operation*',
    sub: 'Observability is most useful when it starts before launch.',
    items: [
      {
        title: 'Evaluate before you release',
        desc: 'We build a test set from real questions, edge cases and known attacks, and agree what a good answer looks like. Each change to a prompt, model or data source is scored against it before users see it.',
        points: ['Accuracy and grounding in the right source', 'Safety, bias and data leakage checks', 'Arabic and English test cases'],
        visual: { kind: 'meters', title: 'Release check: version 7', items: [
          { t: 'Correct and complete', pct: 92, tag: '92%', s: 'ok' },
          { t: 'Based on an approved source', pct: 89, tag: '89%', s: 'med' },
          { t: 'Safe refusals', pct: 97, tag: '97%', s: 'ok' },
          { t: 'Arabic answers', pct: 74, tag: '74%, hold release', s: 'high' },
        ] },
      },
      {
        title: 'Trace every decision',
        desc: 'Each request becomes a trace: the model called, the documents found, the tools used and the time each step took. Open standards such as OpenTelemetry keep this data portable between products.',
        points: ['Agent, model and tool steps in one view', 'Token use and delay at each step', 'Choice of what content is stored and what is masked'],
        visual: { kind: 'timeline', title: 'What happened, step by step', items: [
          { time: '0.0 s', t: 'Question received from the service desk', s: 'info' },
          { time: '0.4 s', t: 'Three policy documents retrieved', s: 'ok' },
          { time: '1.9 s', t: 'Agent called the HR system', s: 'ok' },
          { time: '2.2 s', t: 'HR system refused: missing permission', s: 'high' },
          { time: '3.1 s', t: 'Agent told the user it could not check', s: 'ok' },
        ] },
      },
      {
        title: 'Detect drift and quality problems in production',
        desc: 'A sample of live answers is scored continuously. If quality falls, refusals rise or cost jumps, the owner gets an alert with examples, not just a graph.',
        points: ['Alerts on quality, cost, delay and error rate', 'Possible hallucinations sent for review', 'Comparison by model version and language'],
        visual: { kind: 'search', title: 'Answer quality, last 14 days', query: 'answers scored "not based on source"', bars: [14, 12, 16, 13, 15, 14, 12, 15, 48, 62, 70, 58, 20, 15], hotBars: [8, 9, 10, 11], items: [
          { t: 'Policy library was reorganised', note: 'Day 9', s: 'high' }, { t: 'Search index rebuilt', note: 'Day 12', s: 'ok' }, { t: 'Quality back to normal', note: 'Day 13', s: 'ok' },
        ] },
      },
      {
        title: 'Keep records you can explain',
        desc: 'Managers, auditors and customers may ask why an AI system made a decision. We help you store enough evidence to answer, without keeping more personal data than you need.',
        points: ['Version history for prompts, models and data', 'Access control and retention periods for traces', 'Summaries for risk and audit teams'],
        link: { label: 'Governance, risk and compliance services', href: '/cybersecurity-services/governance-risk-compliance' },
        visual: { kind: 'alerts', title: 'Decision record 2041', items: [
          { t: 'Model and prompt version', note: 'Recorded', s: 'ok', tag: 'Complete' },
          { t: 'Sources used in the answer', note: '2 documents', s: 'ok', tag: 'Complete' },
          { t: 'Human approval', note: 'Finance supervisor', s: 'ok', tag: 'Complete' },
          { t: 'Customer ID in the prompt', note: 'Replaced with a reference', s: 'med', tag: 'Masked' },
        ] },
      },
    ],
  },
  steps: {
    title: 'Building observability *into your AI*',
    items: [
      { title: 'Define', desc: 'Agree what a good result is, what must never happen and who owns the system.' },
      { title: 'Instrument', desc: 'Add tracing to prompts, retrieval, tools and model calls.' },
      { title: 'Baseline', desc: 'Measure quality, speed and cost on a realistic test set.' },
      { title: 'Alert', desc: 'Set limits and send important signals to the right team.' },
      { title: 'Improve', desc: 'Turn real failures into new tests, so they do not come back.' },
    ],
  },
  useCases: {
    title: 'Where teams *use it*',
    items: [
      { title: 'Customer service assistants', desc: 'Find wrong or unhelpful answers before complaints do.' },
      { title: 'Internal knowledge search', desc: 'Check that answers quote the current policy and not an old copy.' },
      { title: 'AI agents with tools', desc: 'See which systems an agent touched and why it chose each action.' },
      { title: 'Changing models', desc: 'Compare a new or cheaper model on your own questions before you switch.' },
      { title: 'Controlling AI cost', desc: 'Find the feature, loop or prompt that uses the most tokens.' },
      { title: 'Investigating an incident', desc: 'Give security the full record when an AI system may have been manipulated.' },
    ],
  },
  compare: {
    title: 'Application monitoring vs AI observability *vs AIDR*',
    sub: 'They share data but answer different questions.',
    cols: ['', 'Application monitoring', 'AI observability', 'AI detection & response'],
    rows: [
      ['Main question', 'Is the service up and fast?', 'Is the AI correct and why did it do that?', 'Is the AI being misused or attacked?'],
      ['Main data', 'Requests, errors, servers', 'Prompts, sources, tool calls, scores', 'Prompts, permissions, agent actions, policy'],
      ['Typical alert', 'Error rate above 2%', 'Answers no longer match the source', 'Hidden instruction in a document'],
      ['Main users', 'Operations', 'AI, product and risk teams', 'Security and the SOC'],
      ['Best started', 'At launch', 'During development', 'Before staff or customers use it'],
    ],
  },
  delivery: {
    title: 'Set up around *your AI projects*',
    text: 'AI observability is project work, because each system measures success differently. We advise on the design, the tests and the tools, and connect security signals to your SOC.',
    items: [
      { type: 'Project', title: 'Observability design and set-up', desc: 'Tracing plan, evaluation set, dashboards and tool selection, with the scope agreed before we start.' },
      { type: 'Platform', title: 'AI detection and response', desc: 'The security view of the same AI systems.', href: '/platform/ai-detection-response' },
      { type: 'Raptor Eye', title: 'Security alerts in the SIEM', desc: 'Log-based events from AI services can be reviewed with your other security data.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'Governance, risk and compliance', desc: 'Policies, risk registers and evidence for AI use.', href: '/cybersecurity-services/governance-risk-compliance' },
    ],
  },
  compliance: {
    title: 'Evidence for *AI governance*',
    items: [
      { title: 'ISO/IEC 42001', desc: 'Supports the monitoring, measurement and record-keeping an AI management system needs.' },
      { title: 'NIST AI RMF', desc: 'Provides the data for its “measure” and “manage” functions.' },
      { title: 'SDAIA AI Ethics Principles', desc: 'Helps you show transparency and accountability for AI in Saudi Arabia.' },
      { title: 'PDPL', desc: 'Traces can contain personal data, so we plan masking, access and retention from the start.' },
    ],
  },
  terms: [
    { t: 'Trace', d: 'The full record of one request, made of smaller steps called spans.' },
    { t: 'Token', d: 'A small piece of text that a model reads or writes. Usage and price are usually counted in tokens.' },
    { t: 'Hallucination', d: 'An answer that sounds right but is false or has no support in the source.' },
    { t: 'Drift', d: 'A gradual change in inputs or behaviour that lowers quality.' },
    { t: 'Grounding', d: 'Basing an answer on specific, trusted sources that can be checked.' },
    { t: 'OpenTelemetry', d: 'An open standard for traces, metrics and logs, with conventions for generative AI under active development.' },
  ],
  faqs: [
    { q: 'What is AI observability in simple terms?', a: 'It is a way to see what an AI system did, step by step, and to measure whether the result was good. It helps you find the cause of wrong answers, high costs and unexpected actions.' },
    { q: 'How is LLM observability different from normal monitoring?', a: 'Normal monitoring checks uptime, speed and errors. LLM observability adds the content and quality of answers, the sources used and the steps an agent took.' },
    { q: 'Can observability stop hallucinations?', a: 'It cannot remove them completely. It helps you detect them, understand what caused them, such as poor search results or a vague prompt, and check that a fix worked.' },
    { q: 'Do we have to store every prompt?', a: 'No. You can record only technical data by default, mask personal details, or keep full content for a small sample with strict access and a short retention period.' },
    { q: 'When should we start?', a: 'During development. A test set and basic tracing are easier to add before launch, and they give you a baseline to compare with later.' },
    { q: 'Is this useful if we only buy AI tools and do not build them?', a: 'Partly. You will have less access to internal steps, but you can still test answers, watch usage and cost, and ask the vendor for logs. For staff use of AI tools, AI detection and response is usually the better starting point.' },
    { q: 'Which tools do you recommend?', a: 'It depends on your models, hosting and data rules. We prefer tools that support OpenTelemetry, so that you are not tied to a single vendor.' },
  ],
};
