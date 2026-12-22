// Content for /ai and /ai/[service] — the AI practice (30% of the site focus).
// Same page schema as src/data/cyber/services.js, rendered by CyberServicePage.

const AI_CONSULTING = {
  slug: 'ai-consulting',
  navLabel: 'AI Strategy & Consulting',
  metaTitle: 'AI Strategy & Consulting Services | Absolute Solutions',
  metaDescription:
    'AI strategy and consulting: use-case discovery, readiness assessment, ROI business cases, AI governance and a practical roadmap from pilot to production.',
  keywords: ['AI consulting', 'AI strategy', 'AI readiness assessment', 'AI roadmap', 'AI governance', 'generative AI consulting'],
  eyebrow: 'AI · Strategy',
  title: 'AI Strategy &',
  titleAccent: 'Consulting',
  lead: 'Start with the problems worth solving, not the hype.',
  intro:
    'We help leadership find where AI creates real value, check whether your data and systems are ready, and build a safe, governed roadmap from first pilot to production.',
  stats: [
    { value: 'ROI', label: 'Led use-case selection' },
    { value: '4', label: 'Consulting tracks' },
    { value: 'Safe', label: 'Governance built in' },
  ],
  panelTitle: 'ai-roadmap · draft',
  panelStatus: 'planning',
  coversHeading: 'How we help you adopt AI',
  coversSub: 'From a one-day workshop to an ongoing AI advisory role.',
  covers: [
    { id: 'discovery', title: 'Use-Case Discovery', desc: 'Workshops with your teams to find and rank the processes where AI will help most.', points: ['Process & pain-point mapping', 'Value vs. effort scoring', 'Quick-win shortlist'] },
    { id: 'readiness', title: 'AI Readiness Assessment', desc: 'Is your data, infrastructure and team ready for AI? We measure it and close the gaps.', points: ['Data quality & access review', 'Infrastructure & security check', 'Skills assessment'] },
    { id: 'business-case', title: 'Business Case & Roadmap', desc: 'Costs, benefits and a phased plan leadership can approve.', points: ['ROI model', 'Build vs. buy analysis', 'Phased delivery plan'] },
    { id: 'governance', title: 'AI Governance & Policy', desc: 'Rules for safe, ethical and compliant AI use across the organisation.', points: ['Acceptable-use policy', 'Risk & bias controls', 'Data privacy alignment'] },
  ],
  steps: [
    { title: 'Listen', desc: 'We meet business and technical stakeholders to understand goals and constraints.' },
    { title: 'Discover', desc: 'Candidate use cases are gathered and mapped to processes and data.' },
    { title: 'Prioritise', desc: 'Each use case is scored for value, feasibility and risk.' },
    { title: 'Plan', desc: 'A roadmap with budget, team and governance is agreed.' },
    { title: 'Pilot', desc: 'We help launch the first pilot and measure the results.' },
  ],
  deliverables: [
    { title: 'AI Opportunity Map', audience: 'For leadership', desc: 'Ranked use cases with expected value and effort.' },
    { title: 'AI Roadmap', audience: 'For management & IT', desc: 'A phased plan from pilot to production with budget.', featured: true },
    { title: 'AI Policy Pack', audience: 'For all staff', desc: 'Governance rules for safe and responsible AI use.' },
  ],
  faqs: [
    { q: 'Where should a company start with AI?', a: 'Start with a small number of high-value, low-risk use cases where good data already exists — such as document processing, customer support or internal knowledge search — and prove value with a pilot.' },
    { q: 'Do we need a lot of data to use AI?', a: 'Not always. Modern large language models can deliver value using your existing documents and knowledge, while predictive models do need good historical data.' },
    { q: 'How do you keep AI use safe and compliant?', a: 'We put governance in place from day one: approved tools, data-handling rules, human review of critical decisions and alignment with privacy laws such as PDPL and GDPR.' },
  ],
  related: ['ai-development', 'ai-agents-chatbots', 'intelligent-automation'],
};

const AI_DEVELOPMENT = {
  slug: 'ai-development',
  navLabel: 'Custom AI & LLM Development',
  metaTitle: 'Custom AI & LLM Development Services | Absolute Solutions',
  metaDescription:
    'Custom AI and LLM development: retrieval-augmented generation (RAG), fine-tuning, document AI and secure integration of AI into your enterprise systems.',
  keywords: ['custom AI development', 'LLM development', 'RAG development', 'generative AI development', 'AI integration', 'document AI'],
  eyebrow: 'AI · Development',
  title: 'Custom AI &',
  titleAccent: 'LLM Development',
  lead: 'AI built on your data, inside your security boundary.',
  intro:
    'Our engineers design, build and deploy AI applications powered by large language models and machine learning — connected to your systems and protected by the same security standards as the rest of your business.',
  stats: [
    { value: 'RAG', label: 'Grounded in your data' },
    { value: 'EN/AR', label: 'Bilingual AI apps' },
    { value: 'ISO', label: '27001 secure delivery' },
  ],
  panelTitle: 'llm-pipeline · running',
  panelStatus: 'online',
  coversHeading: 'What we build',
  coversSub: 'Cloud or on-premises, with commercial or open-source models.',
  covers: [
    { id: 'rag', title: 'Knowledge Assistants (RAG)', desc: 'AI that answers questions from your own documents, policies and systems — with sources.', points: ['Document ingestion & search', 'Source-cited answers', 'Role-based access'] },
    { id: 'document-ai', title: 'Document AI', desc: 'Read, classify and extract data from invoices, contracts, forms and scanned files.', points: ['Arabic & English OCR', 'Field extraction', 'Validation workflows'] },
    { id: 'fine-tuning', title: 'Model Fine-Tuning', desc: 'Adapt models to your terminology, tone and tasks for better accuracy.', points: ['Training data preparation', 'Evaluation benchmarks', 'Cost & latency tuning'] },
    { id: 'integration', title: 'AI Integration & MLOps', desc: 'Connect AI to your ERP, CRM and portals and run it reliably in production.', points: ['APIs & connectors', 'Monitoring & evaluation', 'Private / on-prem deployment'] },
  ],
  steps: [
    { title: 'Define', desc: 'We agree the use case, success metrics and data sources.' },
    { title: 'Prototype', desc: 'A working prototype proves value within weeks.' },
    { title: 'Build', desc: 'The production application is engineered with security and testing.' },
    { title: 'Evaluate', desc: 'Accuracy, safety and cost are measured against agreed benchmarks.' },
    { title: 'Deploy & Support', desc: 'We launch, monitor and keep improving the system.' },
  ],
  deliverables: [
    { title: 'Working AI Application', audience: 'For your users', desc: 'A production-ready AI solution integrated with your systems.', featured: true },
    { title: 'Evaluation Report', audience: 'For management', desc: 'Accuracy, safety and cost results against agreed benchmarks.' },
    { title: 'Source Code & Docs', audience: 'For your IT team', desc: 'Full documentation and handover so you stay in control.' },
  ],
  faqs: [
    { q: 'What is RAG (retrieval-augmented generation)?', a: 'RAG connects a large language model to your own documents and data, so it answers using your information and can cite its sources, which greatly reduces made-up answers.' },
    { q: 'Will our data be used to train public AI models?', a: 'No. We use enterprise model agreements or private deployments that do not train on your data, and we can host models fully on-premises if required.' },
    { q: 'Do your AI solutions support Arabic?', a: 'Yes. We build bilingual Arabic and English applications, including Arabic document processing and search.' },
  ],
  related: ['ai-agents-chatbots', 'ai-security', 'machine-learning-analytics'],
};

const AI_AGENTS_CHATBOTS = {
  slug: 'ai-agents-chatbots',
  navLabel: 'AI Agents & Chatbots',
  metaTitle: 'AI Agents & Chatbot Development | Absolute Solutions',
  metaDescription:
    'AI agents and chatbots for customer service, IT help desks and internal teams — on your website, WhatsApp and Microsoft Teams, in Arabic and English.',
  keywords: ['AI chatbot development', 'AI agents', 'customer service chatbot', 'WhatsApp chatbot', 'Arabic chatbot', 'AI virtual assistant'],
  eyebrow: 'AI · Agents',
  title: 'AI Agents &',
  titleAccent: 'Chatbots',
  lead: 'Assistants that answer, act and never sleep.',
  intro:
    'We build AI agents that understand questions in Arabic and English, look up real answers in your systems, and complete tasks — from booking and tracking to resetting passwords.',
  stats: [
    { value: '24/7', label: 'Always available' },
    { value: 'EN/AR', label: 'Bilingual by design' },
    { value: '3+', label: 'Channels supported' },
  ],
  panelTitle: 'agent · conversations',
  panelStatus: 'online',
  coversHeading: 'Agents for every team',
  coversSub: 'Deployed on your website, mobile app, WhatsApp or Microsoft Teams.',
  covers: [
    { id: 'customer-service', title: 'Customer Service Agents', desc: 'Answer common questions, track orders and hand complex cases to staff with full context.', points: ['Website & WhatsApp', 'Human hand-off', 'CRM integration'] },
    { id: 'it-helpdesk', title: 'IT & HR Help Desk', desc: 'Internal assistants that resolve routine IT and HR requests instantly.', points: ['Password & access requests', 'Policy questions', 'Ticket creation'] },
    { id: 'task-agents', title: 'Task-Completing Agents', desc: 'Agents that take actions in your systems, not just chat.', points: ['Bookings & approvals', 'Data lookups', 'Workflow triggers'] },
    { id: 'voice', title: 'Voice Assistants', desc: 'Natural voice interactions for call centres and IVR.', points: ['Speech-to-text', 'Call routing', 'Call summaries'] },
  ],
  steps: [
    { title: 'Design Conversations', desc: 'We map the questions, tasks and tone your agent should handle.' },
    { title: 'Connect Knowledge', desc: 'The agent is grounded in your FAQs, documents and systems.' },
    { title: 'Build & Guardrail', desc: 'Safety rules keep the agent on-topic and secure.' },
    { title: 'Test with Users', desc: 'Real users test it before go-live.' },
    { title: 'Launch & Learn', desc: 'Analytics show what to improve every month.' },
  ],
  deliverables: [
    { title: 'Live AI Agent', audience: 'For your customers & staff', desc: 'A deployed assistant on the channels you choose.', featured: true },
    { title: 'Admin Dashboard', audience: 'For your team', desc: 'Conversations, satisfaction and hand-off analytics.' },
    { title: 'Monthly Improvement Report', audience: 'For management', desc: 'What users asked and how the agent is getting better.' },
  ],
  faqs: [
    { q: 'What is the difference between a chatbot and an AI agent?', a: 'A traditional chatbot follows fixed scripts. An AI agent understands natural language, finds answers in your knowledge and can take actions in your systems.' },
    { q: 'Can the chatbot work on WhatsApp?', a: 'Yes. We deploy agents on websites, mobile apps, WhatsApp Business and Microsoft Teams.' },
    { q: 'How do you stop the AI from giving wrong answers?', a: 'Answers are grounded in your approved content, guardrails limit topics, and uncertain cases are handed to a human.' },
  ],
  related: ['ai-development', 'intelligent-automation', 'ai-security'],
};

const AI_POWERED_SECURITY = {
  slug: 'ai-powered-security',
  navLabel: 'AI-Powered Threat Detection',
  metaTitle: 'AI-Powered Threat Detection & Security Analytics | AbSol',
  metaDescription:
    'AI-powered threat detection: machine-learning anomaly detection, user behaviour analytics and AI-assisted SOC investigation to catch attacks earlier.',
  keywords: ['AI threat detection', 'AI cybersecurity', 'UEBA', 'anomaly detection', 'AI SOC', 'machine learning security'],
  eyebrow: 'AI · Security',
  title: 'AI-Powered',
  titleAccent: 'Threat Detection',
  lead: 'Machine learning that spots what rules miss.',
  intro:
    'We combine our SOC expertise with machine learning to detect unusual behaviour, prioritise real threats and help analysts investigate faster.',
  stats: [
    { value: 'ML', label: 'Behaviour baselines' },
    { value: 'UEBA', label: 'User & entity analytics' },
    { value: 'SOC', label: 'Analyst-verified' },
  ],
  panelTitle: 'anomaly-engine · live',
  panelStatus: 'watching',
  coversHeading: 'Where AI strengthens your defences',
  coversSub: 'Works with our managed SOC or your existing SIEM.',
  covers: [
    { id: 'anomaly', title: 'Anomaly Detection', desc: 'Models learn normal activity and flag what does not fit.', points: ['Network & login baselines', 'Data exfiltration signals', 'Low-and-slow attacks'] },
    { id: 'ueba', title: 'User & Entity Behaviour Analytics', desc: 'Spot compromised accounts and insider threats from behaviour changes.', points: ['Impossible travel', 'Privilege misuse', 'Unusual data access'] },
    { id: 'triage', title: 'AI-Assisted Triage', desc: 'Alerts enriched, grouped and scored so analysts see the real threats first.', points: ['Alert clustering', 'Risk scoring', 'Auto-enrichment'] },
    { id: 'investigation', title: 'AI Investigation Copilot', desc: 'Natural-language summaries and next steps for every incident.', points: ['Incident summaries', 'Suggested actions', 'Faster reporting'] },
  ],
  steps: [
    { title: 'Connect Data', desc: 'Logs from identity, endpoints, network and cloud are collected.' },
    { title: 'Learn Baselines', desc: 'Models learn what normal looks like for your environment.' },
    { title: 'Detect', desc: 'Anomalies are scored and correlated with threat intelligence.' },
    { title: 'Verify', desc: 'SOC analysts confirm real threats and remove noise.' },
    { title: 'Respond & Retrain', desc: 'Threats are contained and models improve from every case.' },
  ],
  deliverables: [
    { title: 'Behavioural Detections', audience: 'For your SOC', desc: 'Machine-learning detections tuned to your environment.', featured: true },
    { title: 'Risk Dashboards', audience: 'For security leaders', desc: 'Risky users, devices and trends in one view.' },
    { title: 'Monthly Threat Report', audience: 'For management', desc: 'What was detected, investigated and stopped.' },
  ],
  faqs: [
    { q: 'How does AI improve threat detection?', a: 'AI learns normal behaviour across users, devices and networks and highlights unusual activity that fixed rules miss, while helping analysts prioritise and investigate alerts faster.' },
    { q: 'Does AI replace security analysts?', a: 'No. AI handles volume and pattern-finding; experienced analysts verify findings, make decisions and respond.' },
    { q: 'Can this work with our existing SIEM?', a: 'Yes. We can add AI analytics to platforms such as Microsoft Sentinel, Splunk or QRadar, or deliver it through our managed SOC.' },
  ],
  related: ['ai-security', 'ai-development', 'machine-learning-analytics'],
};

const AI_SECURITY = {
  slug: 'ai-security',
  navLabel: 'AI & LLM Security Testing',
  metaTitle: 'AI & LLM Security Testing — AI Red Teaming | AbSol',
  metaDescription:
    'AI and LLM security testing: prompt injection, data leakage and jailbreak tests, AI red teaming and secure AI architecture review, aligned to OWASP LLM Top 10.',
  keywords: ['AI security testing', 'LLM security', 'AI red teaming', 'prompt injection testing', 'OWASP LLM Top 10', 'AI penetration testing'],
  eyebrow: 'AI · Security Testing',
  title: 'AI & LLM',
  titleAccent: 'Security Testing',
  lead: 'Your AI is a new attack surface. Test it like one.',
  intro:
    'Chatbots, copilots and AI agents can be tricked into leaking data or taking harmful actions. Our testers attack your AI systems the way real adversaries do — and show you how to fix them.',
  stats: [
    { value: 'OWASP', label: 'LLM Top 10 aligned' },
    { value: '4', label: 'Testing areas' },
    { value: 'VAPT', label: 'Same rigour as' },
  ],
  panelTitle: 'ai-redteam · testing',
  panelStatus: 'testing',
  coversHeading: 'What we test in your AI',
  coversSub: 'For in-house AI apps and third-party AI tools you have integrated.',
  covers: [
    { id: 'prompt-injection', title: 'Prompt Injection & Jailbreaks', desc: 'Can attackers override your instructions or bypass safety rules?', points: ['Direct & indirect injection', 'Jailbreak techniques', 'System prompt leakage'] },
    { id: 'data-leakage', title: 'Data Leakage', desc: 'Can the AI reveal confidential data, other users’ information or secrets?', points: ['Sensitive data exposure', 'Cross-user leakage', 'Training data extraction'] },
    { id: 'agent-abuse', title: 'Agent & Tool Abuse', desc: 'Can an AI agent be manipulated into harmful actions in connected systems?', points: ['Excessive permissions', 'Unsafe tool calls', 'Insecure output handling'] },
    { id: 'architecture', title: 'Secure AI Architecture Review', desc: 'Design review of models, data pipelines and integrations.', points: ['Access control', 'Supply chain & models', 'Logging & monitoring'] },
  ],
  steps: [
    { title: 'Scoping', desc: 'AI systems, models, tools and data in scope are agreed under NDA.' },
    { title: 'Threat Modelling', desc: 'We map how your AI could be abused.' },
    { title: 'Adversarial Testing', desc: 'Manual and automated attacks against prompts, data and tools.' },
    { title: 'Impact Analysis', desc: 'Each finding is rated by business impact.' },
    { title: 'Report & Re-Test', desc: 'Fixes are guided and then verified.' },
  ],
  deliverables: [
    { title: 'AI Risk Summary', audience: 'For leadership', desc: 'How exposed your AI systems are, in business terms.' },
    { title: 'Technical Findings', audience: 'For AI engineers', desc: 'Reproducible attacks with recommended guardrails and fixes.', featured: true },
    { title: 'Re-Test Confirmation', audience: 'For auditors & clients', desc: 'Evidence that findings have been fixed.' },
  ],
  faqs: [
    { q: 'What is AI red teaming?', a: 'AI red teaming is adversarial testing of AI systems, where specialists try to make models and agents misbehave — leaking data, ignoring rules or taking unsafe actions — so weaknesses can be fixed before attackers find them.' },
    { q: 'What is prompt injection?', a: 'Prompt injection is an attack where malicious instructions, typed by a user or hidden in documents or web pages, trick an AI into ignoring its original instructions.' },
    { q: 'Do you test third-party AI tools like Microsoft Copilot?', a: 'We test how third-party AI tools are configured and connected to your data, focusing on access permissions and data exposure.' },
  ],
  related: ['ai-powered-security', 'ai-development', 'ai-agents-chatbots'],
};

const MACHINE_LEARNING_ANALYTICS = {
  slug: 'machine-learning-analytics',
  navLabel: 'Machine Learning & Data Analytics',
  metaTitle: 'Machine Learning & Data Analytics Services | AbSol',
  metaDescription:
    'Machine learning and data analytics: forecasting, predictive models, fraud and anomaly detection, data engineering and executive dashboards.',
  keywords: ['machine learning services', 'data analytics services', 'predictive analytics', 'demand forecasting', 'fraud detection', 'data engineering'],
  eyebrow: 'AI · Data & ML',
  title: 'Machine Learning &',
  titleAccent: 'Data Analytics',
  lead: 'Turn your data into decisions.',
  intro:
    'We build data pipelines, dashboards and predictive models that help you forecast demand, detect fraud and understand your business in real time.',
  stats: [
    { value: 'ML', label: 'Predictive models' },
    { value: 'BI', label: 'Executive dashboards' },
    { value: 'ETL', label: 'Data pipelines' },
  ],
  panelTitle: 'model-training · epoch 12',
  panelStatus: 'training',
  coversHeading: 'What we deliver',
  coversSub: 'From raw data to models running in production.',
  covers: [
    { id: 'forecasting', title: 'Forecasting & Prediction', desc: 'Predict demand, churn, cash flow or maintenance needs.', points: ['Demand forecasting', 'Customer churn models', 'Predictive maintenance'] },
    { id: 'fraud', title: 'Fraud & Anomaly Detection', desc: 'Find suspicious transactions and unusual patterns automatically.', points: ['Transaction scoring', 'Rule + ML hybrid', 'Case management'] },
    { id: 'data-engineering', title: 'Data Engineering', desc: 'Reliable pipelines that bring data from many systems into one place.', points: ['Data warehouse / lakehouse', 'ETL / ELT pipelines', 'Data quality checks'] },
    { id: 'dashboards', title: 'BI & Dashboards', desc: 'Clear dashboards for leadership and operations.', points: ['Power BI & Tableau', 'KPI design', 'Self-service reporting'] },
  ],
  steps: [
    { title: 'Understand the Question', desc: 'We define the decision the data needs to support.' },
    { title: 'Prepare Data', desc: 'Data is collected, cleaned and secured.' },
    { title: 'Model & Visualise', desc: 'Models and dashboards are built and validated.' },
    { title: 'Deploy', desc: 'Results flow into your systems and daily work.' },
    { title: 'Monitor', desc: 'Accuracy is tracked and models retrained as data changes.' },
  ],
  deliverables: [
    { title: 'Predictive Models', audience: 'For operations', desc: 'Models deployed and connected to your systems.', featured: true },
    { title: 'Executive Dashboards', audience: 'For leadership', desc: 'Live KPIs and insights in one place.' },
    { title: 'Data Platform', audience: 'For IT', desc: 'Documented pipelines and data models.' },
  ],
  faqs: [
    { q: 'What is the difference between data analytics and machine learning?', a: 'Data analytics explains what has happened and why, while machine learning uses historical data to predict what will happen or to classify new information automatically.' },
    { q: 'How much data do we need for machine learning?', a: 'It depends on the problem. Many forecasting and classification models work well with one to two years of reasonably clean historical data.' },
    { q: 'Which tools do you use?', a: 'We work with Python, SQL, modern cloud data platforms and BI tools such as Power BI and Tableau, choosing what fits your environment.' },
  ],
  related: ['ai-development', 'intelligent-automation', 'ai-powered-security'],
};

const INTELLIGENT_AUTOMATION = {
  slug: 'intelligent-automation',
  navLabel: 'Intelligent Process Automation',
  metaTitle: 'Intelligent Process Automation (AI + RPA) | Absolute Solutions',
  metaDescription:
    'Intelligent process automation that combines AI, document processing and RPA to automate approvals, data entry and back-office workflows.',
  keywords: ['intelligent process automation', 'IPA', 'RPA', 'AI automation', 'workflow automation', 'business process automation'],
  eyebrow: 'AI · Automation',
  title: 'Intelligent Process',
  titleAccent: 'Automation',
  lead: 'Let software handle the repetitive work.',
  intro:
    'We combine AI, document understanding and workflow automation to remove manual data entry, speed up approvals and free your people for higher-value work.',
  stats: [
    { value: 'AI+RPA', label: 'Combined approach' },
    { value: '4', label: 'Automation areas' },
    { value: 'Audit', label: 'Trail on every step' },
  ],
  panelTitle: 'workflow · automated',
  panelStatus: 'running',
  coversHeading: 'What we automate',
  coversSub: 'Typical candidates are high-volume, rule-heavy, document-driven processes.',
  covers: [
    { id: 'documents', title: 'Document-Driven Workflows', desc: 'Invoices, claims, applications and forms read and processed automatically.', points: ['AI data extraction', 'Validation rules', 'Exception handling'] },
    { id: 'approvals', title: 'Approvals & Routing', desc: 'Requests routed, checked and approved with full traceability.', points: ['Smart routing', 'SLA tracking', 'Mobile approvals'] },
    { id: 'data-entry', title: 'Data Entry & Reconciliation', desc: 'Software robots move and reconcile data between systems.', points: ['ERP & CRM updates', 'Bank reconciliation', 'Report generation'] },
    { id: 'communications', title: 'Customer Communications', desc: 'AI drafts, classifies and routes emails and requests.', points: ['Email triage', 'Draft responses', 'Case creation'] },
  ],
  steps: [
    { title: 'Process Discovery', desc: 'We map current processes and measure time and errors.' },
    { title: 'Select & Design', desc: 'The best automation candidates are designed end to end.' },
    { title: 'Build', desc: 'AI and automation components are built and integrated.' },
    { title: 'Test & Launch', desc: 'Automations run in parallel before full switch-over.' },
    { title: 'Measure', desc: 'Time saved and accuracy are tracked and reported.' },
  ],
  deliverables: [
    { title: 'Process Assessment', audience: 'For management', desc: 'Automation opportunities ranked by value.' },
    { title: 'Live Automations', audience: 'For operations', desc: 'Working automated workflows with monitoring.', featured: true },
    { title: 'Benefits Report', audience: 'For leadership', desc: 'Hours saved, error reduction and payback.' },
  ],
  faqs: [
    { q: 'What is intelligent process automation?', a: 'Intelligent process automation combines robotic process automation (RPA) with AI capabilities such as document understanding and language models to automate processes that involve unstructured information and judgement.' },
    { q: 'Which processes should we automate first?', a: 'Start with high-volume, repetitive processes with clear rules and digital inputs, such as invoice processing, onboarding or report preparation.' },
    { q: 'Will automation replace our staff?', a: 'Automation removes repetitive tasks so your people can focus on customers, exceptions and decisions that need human judgement.' },
  ],
  related: ['ai-agents-chatbots', 'ai-development', 'ai-consulting'],
};

export const AI_PAGES = [
  AI_CONSULTING,
  AI_DEVELOPMENT,
  AI_AGENTS_CHATBOTS,
  AI_POWERED_SECURITY,
  AI_SECURITY,
  MACHINE_LEARNING_ANALYTICS,
  INTELLIGENT_AUTOMATION,
];

export const AI_PAGE_BY_SLUG = Object.fromEntries(AI_PAGES.map((p) => [p.slug, p]));

export const AI_CARDS = Object.fromEntries(
  AI_PAGES.map((p) => [p.slug, { slug: p.slug, href: `/ai/${p.slug}`, title: p.navLabel, desc: p.lead }])
);

export const AI_HUB = {
  path: '/ai',
  label: 'Artificial Intelligence',
  metaTitle: 'AI Services — Development, Agents & AI Security | AbSol',
  metaDescription:
    'AI services from Absolute Solutions: AI strategy, custom LLM development, AI agents and chatbots, machine learning, automation and AI security testing.',
  keywords: ['AI services', 'AI development company', 'generative AI services', 'AI agents', 'AI security', 'AI Saudi Arabia'],
  eyebrow: 'Artificial Intelligence',
  title: 'AI',
  titleAccent: 'Services',
  lead: 'Practical AI, built securely.',
  intro:
    'We help organisations use AI where it pays off — from assistants and automation to predictive analytics — and, as a cybersecurity company, we make sure every AI system is safe, governed and tested.',
  pillarsHeading: 'From idea to secure production',
  pillars: [
    { num: '01', title: 'Plan', desc: 'Find the use cases worth building and set up governance.', href: '/ai/ai-consulting' },
    { num: '02', title: 'Build', desc: 'Custom AI, agents, analytics and automation.', href: '/ai/ai-development' },
    { num: '03', title: 'Secure', desc: 'AI-powered defence and security testing of your AI.', href: '/ai/ai-security' },
  ],
  why: [
    { title: 'Security-first AI', desc: 'Built by a cybersecurity company, with data protection from day one.' },
    { title: 'Arabic & English', desc: 'Bilingual assistants, search and document processing.' },
    { title: 'Your data stays yours', desc: 'Private and on-premises deployment options available.' },
    { title: 'Measured results', desc: 'Every project has agreed success metrics and evaluation.' },
  ],
  faqs: [
    { q: 'What AI services does Absolute Solutions provide?', a: 'We provide AI strategy and consulting, custom AI and LLM development, AI agents and chatbots, AI-powered threat detection, AI and LLM security testing, machine learning and data analytics, and intelligent process automation.' },
    { q: 'How long does an AI project take?', a: 'A focused prototype can usually be delivered in a few weeks, with a production rollout following over one to three months depending on integrations and scale.' },
    { q: 'Is our data safe when using AI?', a: 'Yes. We use enterprise agreements that do not train on your data, apply strict access controls, and can deploy models privately or on-premises.' },
  ],
};
