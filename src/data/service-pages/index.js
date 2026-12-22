// The Services section: /services (overview, below) and /services/[slug] (one file per page in this folder).
// Raptor Eye has its own page and data file: src/data/raptor-eye.js

import frontierAi from './frontier-ai-readiness-resilience';
import shadowAi from './shadow-ai-visibility';
import aiSecurity from './ai-security-services';
import aiRemediation from './ai-vulnerability-remediation';
import incidentResponse from './incident-response';
import consulting from './cybersecurity-consulting';
import platformServices from './platform-services';
import insiderRisk from './insider-risk';
import retainer from './retainer';

export const SERVICE_DETAIL_PAGES = [frontierAi, shadowAi, aiSecurity, aiRemediation, incidentResponse, consulting, platformServices, insiderRisk, retainer];
export const SERVICE_BY_SLUG = Object.fromEntries(SERVICE_DETAIL_PAGES.map((p) => [p.slug, p]));

export const SERVICES_OVERVIEW = {
  path: '/services',
  navLabel: 'Services',
  metaTitle: 'Cybersecurity Services: Managed, AI & Expert Help | AbSol',
  metaDescription: 'Managed detection, AI security, incident response, consulting and retainers from Absolute Solutions, an ISO 27001 certified cybersecurity company in Riyadh.',
  keywords: ['cybersecurity services', 'managed security services Saudi Arabia', 'AI security services', 'incident response', 'cybersecurity company Riyadh'],
  eyebrow: 'Services',
  title: 'Cybersecurity services',
  titleAccent: 'for calm and crisis',
  lead: 'Everyday protection, specialist projects and urgent help from one team.',
  intro: 'Some clients want us to watch their systems day and night. Others need a single test, a plan or help with an incident. Start with the question you have today.',
  hero: {
    kind: 'flow', title: 'One team, three ways to work', alt: 'Needs such as monitoring, AI projects, advice and incidents lead to the Absolute Solutions team and on to managed, project and on-call services',
    left: ['Monitoring', 'AI projects', 'Advice', 'An incident'], center: 'Our team', does: ['Riyadh', 'Lahore'], right: ['Managed', 'Project', 'On call'], hot: 'An incident',
  },
  what: {
    title: 'How we *can help*',
    paragraphs: [
      'Absolute Solutions has worked from Riyadh since 2003. Our services combine our own Raptor Eye platform with analysts, testers and consultants who speak both Arabic and English.',
      'You can buy a result, such as round-the-clock monitoring, or a defined project with a clear end. In both cases we agree on scope, price and responsibilities in writing before the work begins.',
    ],
    points: [
      { title: 'Managed', desc: 'We run it for you, every day.' },
      { title: 'Project', desc: 'A fixed scope with a report and a plan.' },
      { title: 'On call', desc: 'A retainer that you use when needed.' },
      { title: 'Co-managed', desc: 'Your team and ours share the work.' },
    ],
  },
  groups: [
    { title: 'Managed *services*', sub: 'Our own platform and our own analysts, looking after your systems.' },
    { title: 'AI security *services*', sub: 'Use AI safely, test what you build and prepare for attackers who use it too.' },
    { title: 'Professional *services*', sub: 'Specialists for incidents, planning, technology and people.' },
  ],
  steps: {
    title: 'What happens *after you contact us*',
    items: [
      { title: 'A short call', desc: 'You explain the need. We ask a few practical questions.' },
      { title: 'NDA and scope', desc: 'We agree on systems, limits, dates and contacts.' },
      { title: 'Clear offer', desc: 'A written price with the results you will receive.' },
      { title: 'Delivery', desc: 'One contact person and regular updates.' },
      { title: 'Follow-up', desc: 'We check that the results are used and still work.' },
    ],
  },
  compare: {
    title: 'Which service *do you need?*',
    sub: 'A quick guide. If you are unsure, tell us the situation and we will suggest a starting point.',
    cols: ['Your situation', 'Start with', 'What you get'],
    rows: [
      ['We think we have been attacked', 'Incident Response', 'Containment, cause and recovery'],
      ['Nobody watches our systems at night', 'Raptor Eye with managed SOC', 'Monitoring and response 24/7'],
      ['We want a plan and priorities', 'Cybersecurity Consulting', 'Maturity rating and roadmap'],
      ['Staff use AI tools and we have no overview', 'Shadow AI Visibility', 'Inventory, risks and policy'],
      ['We are launching a chatbot or AI agent', 'AI Security Services', 'Test results and fixes'],
      ['We have too many open findings', 'AI Vulnerability Remediation Program', 'Weekly progress until they are closed'],
      ['We want experts ready in advance', 'Services Retainer', 'Agreed terms and reserved time'],
    ],
  },
  faqs: [
    { q: 'What cybersecurity services does Absolute Solutions offer?', a: 'We offer managed detection and response with Raptor Eye, SOC management, VAPT, AI security services, incident response, consulting, platform services, insider risk services and retainers, along with compliance, cloud, identity and training services.' },
    { q: 'Where is your team based?', a: 'Our headquarters is in Riyadh, with an engineering center in Lahore and contact offices in the United States and Australia. Many services are delivered remotely, and on-site work can be arranged.' },
    { q: 'Do you work with small and medium-sized companies?', a: 'Yes. We scale the scope to your size. A smaller company often starts with an assessment, protection for email and devices, and monitoring of key systems.' },
    { q: 'How are your services priced?', a: 'Projects have a price for an agreed scope. Managed services are normally a monthly or yearly fee that depends on the size of your environment. You receive a written offer before you decide.' },
    { q: 'Is our information kept confidential?', a: 'Yes. We sign an NDA before we start, and our information security management is certified to ISO/IEC 27001:2022.' },
    { q: 'What is the difference between Services and Cyber Services in your menu?', a: 'Cyber Services lists our core cybersecurity services, such as VAPT, SOC and compliance. Services covers our Raptor Eye platform, AI security and specialist help such as incident response and retainers.' },
  ],
};
