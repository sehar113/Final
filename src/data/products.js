// Product: Raptor Eye Cybersecurity Platform, /products/raptor-eye.
// The platform's own website is https://www.raptoreye.net/ (linked prominently on the page).

export const RAPTOR_EYE_SITE = 'https://www.raptoreye.net/';
export const RAPTOR_EYE_DOMAIN = 'raptoreye.net';

export const RAPTOR_EYE = {
  path: '/products/raptor-eye',
  navLabel: 'Raptor Eye Cybersecurity Platform',
  metaTitle: 'Raptor Eye Cybersecurity Platform: SIEM, SOAR & Threat Intelligence | AbSol',
  metaDescription:
    'Raptor Eye is the cybersecurity platform by Absolute Solutions: SIEM, SOAR automation, threat intelligence and compliance dashboards in one console. Visit raptoreye.net.',
  keywords: ['Raptor Eye', 'Raptor Eye cybersecurity platform', 'raptoreye.net', 'SIEM SOAR platform', 'Saudi SIEM', 'security operations platform'],
  eyebrow: 'Product · Raptor Eye',
  title: 'Raptor Eye',
  titleAccent: 'Cybersecurity Platform',
  lead: 'Detection, response and visibility in one platform.',
  intro:
    'Raptor Eye is our own cybersecurity platform. It brings together SIEM log management, SOAR automation, threat intelligence and vulnerability and compliance visibility, and it powers our SOC Management service. Use it through our managed SOC or deploy it for your own team.',
  siteNote: 'Raptor Eye has its own website with full product details, industry solutions and demos.',
  stats: [
    { value: 'SIEM', label: 'and SOAR in one console' },
    { value: '24/7', label: 'Proven in our SOC' },
    { value: 'Local', label: 'In-Kingdom deployment option' },
  ],
  whatIs: {
    title: 'What is',
    titleAccent: 'Raptor Eye?',
    paragraphs: [
      'Raptor Eye is a security operations platform developed by Absolute Solutions. It collects logs and events from across your environment, correlates them to detect attacks, automates the response and shows your security and compliance posture on clear dashboards.',
      'Our own SOC analysts use Raptor Eye every day to monitor client environments, so every feature is built from real operational experience in Saudi Arabia and the wider region.',
    ],
    points: [
      { title: 'Detect', desc: 'Correlation rules and threat intelligence find attacks early.' },
      { title: 'Respond', desc: 'SOAR playbooks contain threats in minutes.' },
      { title: 'Report', desc: 'Dashboards mapped to NCA ECC, SAMA CSF and ISO 27001.' },
      { title: 'Scale', desc: 'From a single site to multi-entity groups.' },
    ],
  },
  capabilities: [
    { icon: 'radar', title: 'SIEM & Log Management', desc: 'Collect, normalise and correlate logs from servers, network devices, cloud and applications.', points: ['Broad log source support', 'Correlation rules', 'Long-term retention'] },
    { icon: 'check', title: 'SOAR Automation', desc: 'Playbooks that enrich alerts and automate containment and ticketing.', points: ['Automated playbooks', 'Case management', 'Ticketing integration'] },
    { icon: 'shield', title: 'Threat Intelligence', desc: 'Indicators and threat context built into detection and investigation.', points: ['IOC feeds', 'Alert enrichment', 'Watchlists'] },
    { icon: 'chart', title: 'Vulnerability & Compliance Visibility', desc: 'Dashboards that connect findings and controls to regulatory frameworks.', points: ['Vulnerability tracking', 'NCA ECC mapped reports', 'Executive dashboards'] },
  ],
  models: [
    { icon: 'shield', title: 'Through our Managed SOC', tag: 'Most chosen', desc: 'We run the platform and the analysts. You get the outcomes without operating the platform.', points: ['No SOC team needed', '24/7 monitoring', 'Monthly reporting'] },
    { icon: 'radar', title: 'Co-Managed', desc: 'Your analysts work in Raptor Eye alongside our SOC for after-hours cover and expertise.', points: ['Shared console', 'Shared playbooks', 'After-hours coverage'] },
    { icon: 'chart', title: 'Self-Managed Deployment', desc: 'Deploy Raptor Eye for your own security operations, with our implementation and support.', points: ['On-premises or cloud', 'Implementation support', 'Training for your team'] },
  ],
  steps: [
    { title: 'Discovery', desc: 'Requirements, log sources and deployment model agreed.' },
    { title: 'Deploy', desc: 'Platform installed in your chosen environment.' },
    { title: 'Onboard Sources', desc: 'Log sources connected and parsed.' },
    { title: 'Configure', desc: 'Use cases, playbooks and dashboards set up for you.' },
    { title: 'Operate & Support', desc: 'Ongoing tuning, updates and support.' },
  ],
  faqs: [
    { q: 'What is Raptor Eye?', a: 'Raptor Eye is the cybersecurity platform developed by Absolute Solutions, combining SIEM, SOAR, threat intelligence and vulnerability and compliance visibility in one console.' },
    { q: 'Where can I find more about Raptor Eye?', a: 'Raptor Eye has its own website at raptoreye.net, with full product details, industry solutions and demo requests.' },
    { q: 'Do we need a SOC team to use Raptor Eye?', a: 'No. Most organisations use Raptor Eye through our managed SOC. It can also be co-managed or deployed for your own team.' },
    { q: 'Can Raptor Eye be deployed locally?', a: 'Yes. Deployment options can meet data residency requirements, including in-Kingdom hosting in Saudi Arabia.' },
    { q: 'Does Raptor Eye help with NCA ECC?', a: 'Raptor Eye provides the logging, detection, response and reporting capabilities that support NCA ECC controls, with dashboards mapped to the framework.' },
  ],
};
