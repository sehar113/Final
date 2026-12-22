// The Platform section: /platform (hub, below) and /platform/[slug] (one file per page in this folder).
// Page order follows the Platform menu in src/data/services.js.

import endpointSecurity from './endpoint-security';
import identitySecurity from './identity-security';
import cloudSecurity from './cloud-security';
import saasSecurity from './saas-security';
import aiDetectionResponse from './ai-detection-response';
import aiObservability from './ai-observability';
import enterpriseBrowser from './enterprise-browser';
import dataSecurity from './data-security';
import nextGenSiem from './next-gen-siem';
import agenticSoar from './agentic-soar';
import aiSecurityAnalyst from './ai-security-analyst';
import dataPipelineManagement from './data-pipeline-management';
import threatIntelligenceHunting from './threat-intelligence-hunting';
import exposureManagement from './exposure-management';
import itAutomation from './it-automation';
import xiotSecurity from './xiot-security';

export const PLATFORM_PAGES = [
  endpointSecurity, identitySecurity, cloudSecurity, saasSecurity, aiDetectionResponse, aiObservability, enterpriseBrowser, dataSecurity,
  nextGenSiem, agenticSoar, aiSecurityAnalyst, dataPipelineManagement,
  threatIntelligenceHunting, exposureManagement, itAutomation, xiotSecurity,
];

export const PLATFORM_BY_SLUG = Object.fromEntries(PLATFORM_PAGES.map((p) => [p.slug, p]));

export const PLATFORM_HUB = {
  path: '/platform',
  navLabel: 'Platform',
  metaTitle: 'Cybersecurity Platform: Endpoint, Cloud, SIEM, AI | AbSol',
  metaDescription: 'One cybersecurity platform for endpoint, identity, cloud, data, AI, SIEM, SOAR and OT security, built around Raptor Eye and supported by our analysts.',
  keywords: ['cybersecurity platform', 'unified security platform', 'security operations platform', 'XDR SIEM SOAR platform', 'cybersecurity platform Saudi Arabia', 'Raptor Eye'],
  eyebrow: 'Platform',
  title: 'One cybersecurity platform,',
  titleAccent: 'every front covered',
  lead: 'Devices, identities, cloud, data and AI, seen together and watched by people.',
  intro: 'Raptor Eye, our own platform, is at the centre. Around it, our analysts and consultants cover sixteen areas of security, so you can begin with your biggest risk and grow from there.',
  hero: {
    kind: 'flow', title: 'How the platform fits together', alt: 'Signals from devices, identity, cloud and industrial systems joined in Raptor Eye and turned into response, fixes and reports',
    left: ['Devices', 'Identities', 'Cloud and SaaS', 'OT and IoT'], center: 'Raptor Eye', does: ['Collect', 'Correlate', 'Confirm'], right: ['Contain', 'Fix', 'Report'], hot: 'Contain',
  },
  what: {
    title: 'What is a *cybersecurity platform?*',
    paragraphs: [
      'A cybersecurity platform brings several security functions together on shared data, so a login, a laptop and a cloud server can be understood as parts of one event. It replaces a collection of separate tools that each show a fragment.',
      'Technology is half of it. Somebody has to tune the platform, judge what it finds and act at any hour. That is why every area below combines a tool with the people and process behind it, and why we say clearly where Raptor Eye does the job itself and where we help you choose and set up another product.',
    ],
    points: [
      { title: 'Shared data', desc: 'One record of users, devices and events, instead of many partial ones.' },
      { title: 'Connected response', desc: 'An alert in one area can trigger protection in another.' },
      { title: 'Your choice of model', desc: 'Fully managed, co-managed or run by your own team.' },
      { title: 'Local hosting', desc: 'On premises, in the cloud or hosted in the Kingdom.' },
    ],
  },
  groups: [
    { title: 'Cross-domain detection *and response*', sub: 'Protect the places where attacks begin and data lives, and see how an incident moves between them.' },
    { title: 'The *agentic SOC*', sub: 'Collect clean data, find what matters and respond quickly, with AI assisting and analysts deciding.' },
    { title: 'Threat and exposure *management*', sub: 'Stay ahead: learn who may attack, close the gaps they would use and keep every device in order.' },
  ],
  steps: {
    title: 'Start small, *grow with purpose*',
    items: [
      { title: 'Talk', desc: 'Tell us about your systems, worries and obligations.' },
      { title: 'Assess', desc: 'A short review shows where you are most exposed.' },
      { title: 'Choose', desc: 'We agree the one or two areas that reduce the most risk.' },
      { title: 'Deploy', desc: 'Set-up in stages, beginning with your critical systems.' },
      { title: 'Expand', desc: 'Add areas as needs change, on the same data and console.' },
    ],
  },
  compare: {
    title: 'One platform vs *separate tools*',
    sub: 'Separate tools can be excellent. The effort lies in making them work together.',
    cols: ['', 'Separate tools', 'Platform approach'],
    rows: [
      ['View of an attack', 'A fragment in each console', 'One incident with one timeline'],
      ['Alerts', 'Repeated by several products', 'Grouped and ranked'],
      ['Response', 'Manual steps in each tool', 'Playbooks across connected systems'],
      ['Audit evidence', 'Collected from many places', 'Reported from shared data'],
      ['Contracts and skills', 'Several vendors and trainings', 'Fewer to manage'],
      ['Best suited to', 'A very specialised need', 'Teams that want coverage and clarity'],
    ],
  },
  faqs: [
    { q: 'What is included in the Absolute Solutions platform?', a: 'Raptor Eye provides SIEM, SOAR, XDR, threat intelligence, device, identity and network security modules in one console. Our SOC, testing and consulting services complete it across sixteen areas, from endpoint security to XIoT security.' },
    { q: 'Do we have to buy everything?', a: 'No. Most clients start with one or two areas, such as endpoint security and SIEM, and add more later. We recommend an order based on your risks.' },
    { q: 'Is every area covered by Raptor Eye?', a: 'No, and each page says so. Raptor Eye covers detection, response, identity, devices, network and OT monitoring. For areas such as enterprise browsers or AI observability, we help you select and set up a suitable product and connect it where possible.' },
    { q: 'Can we keep our existing security products?', a: 'Yes. Raptor Eye takes in logs from many firewalls, endpoint tools, cloud services and applications. We replace a product only when there is a good reason.' },
    { q: 'Which area should we start with?', a: 'For many organisations the best start is strong sign-in for administrators, endpoint protection and central monitoring. A risk assessment will confirm whether that is right for you.' },
    { q: 'Does the platform support Saudi regulations?', a: 'It provides controls, records and reports that support NCA ECC, NCA OTCC, SAMA CSF and PDPL work. Compliance also depends on your policies and processes, and our GRC team can help with those.' },
    { q: 'Where can the platform be hosted?', a: 'On your premises, in the cloud, as a hybrid or on virtual infrastructure. In-Kingdom hosting is available when data has to stay in Saudi Arabia.' },
  ],
};
