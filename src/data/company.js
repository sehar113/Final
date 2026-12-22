// Resources pages about the company: /our-mission, /our-vision and /company-history.
// The mission and vision statements come from src/data/about.js, so there is one place to edit them.
// Only facts already published on this site are used here. Add new milestones to COMPANY_HISTORY.timeline.

import { ABOUT } from './about';

export const OUR_MISSION = {
  path: '/our-mission',
  navLabel: 'Our Mission',
  metaTitle: 'Our Mission: Find Weaknesses Before Attackers | AbSol',
  metaDescription: 'The mission of Absolute Solutions: help organisations find and fix security weaknesses before attackers do, and watch over their systems around the clock.',
  keywords: ['Absolute Solutions mission', 'cybersecurity company Riyadh', 'cybersecurity mission'],
  eyebrow: 'Our Mission',
  title: 'Find the weakness',
  titleAccent: 'before attackers do',
  lead: 'Security work should leave you calmer than before.',
  intro: 'Our mission guides which projects we accept, how we report and how long we stay with a client.',
  moreLabel: 'Read our mission',
  hero: {
    kind: 'playbook', real: true, title: 'Our mission in daily work', alt: 'Five steps from finding a weakness to staying with the client until it is fixed',
    items: [{ t: 'Find the weakness', type: 'trigger' }, { t: 'Explain it in clear words', type: 'action' }, { t: 'Client decides on the fix', type: 'approval' }, { t: 'Retest', type: 'action' }, { t: 'Keep watch', type: 'done' }],
  },
  statement: ABOUT.mission,
  sections: {
    title: 'What our mission means *in practice*',
    sub: 'Three promises, and what you can expect from each of them.',
    items: [
      { title: 'Find vulnerabilities first', desc: 'We test applications, networks, cloud and people the way an attacker would, with your permission and within agreed limits. Every finding has a priority and a way to fix it.', href: '/vapt' },
      { title: 'Keep watch day and night', desc: 'Our Security Operations Center follows events in your systems, confirms what is real and acts on it together with your team.', href: '/soc-management' },
      { title: 'Make evidence simple', desc: 'Reports, logs and controls are arranged so that auditors and regulators can follow them. We help with NCA ECC, SAMA CSF, PDPL and ISO 27001.', href: '/cybersecurity-services/governance-risk-compliance' },
    ],
  },
  principles: {
    title: 'How we *keep our word*',
    items: [
      { title: 'Clear reporting', desc: 'One summary for management, one detailed part for engineers, and no unnecessary jargon.' },
      { title: 'Certified processes', desc: 'Our work follows processes certified to ISO/IEC 27001:2022 and ISO 9001:2015.' },
      { title: 'Until the job is done', desc: 'We retest after the fix. A finding is closed when it is solved, not when the report is sent.' },
      { title: 'Your information stays yours', desc: 'We sign an NDA first and collect only what the work requires.' },
    ],
  },
};

export const OUR_VISION = {
  path: '/our-vision',
  navLabel: 'Our Vision',
  metaTitle: 'Our Vision: A Trusted Cybersecurity Partner | AbSol',
  metaDescription: 'The vision of Absolute Solutions: to be the most trusted cybersecurity partner in Saudi Arabia and the region, with security work that reduces real risk.',
  keywords: ['Absolute Solutions vision', 'cybersecurity partner Saudi Arabia', 'Saudi cybersecurity company'],
  eyebrow: 'Our Vision',
  title: 'The most trusted partner',
  titleAccent: 'in cybersecurity',
  lead: 'Trust is earned in small steps, and it can be measured.',
  intro: 'Our vision describes the company we are building in Saudi Arabia, and the standard that clients can hold us to.',
  moreLabel: 'Read our vision',
  hero: {
    kind: 'layers', real: true, title: 'What trust is built on', alt: 'Layers of trust: people, certified processes, our own platform and measurable results',
    items: [{ t: 'People who know your systems', note: 'Arabic and English', s: 'ok' }, { t: 'Certified processes', note: 'ISO 27001 and ISO 9001', s: 'ok' }, { t: 'Our own platform', note: 'Raptor Eye', s: 'info' }, { t: 'Results you can measure', note: 'Our goal for every client', s: 'high' }],
  },
  statement: ABOUT.vision,
  sections: {
    title: 'Where we are *heading*',
    sub: 'Three directions that shape our decisions.',
    items: [
      { title: 'Stronger regulated sectors', desc: 'Banks, hospitals, energy companies and public bodies carry a special responsibility. We want to be the team they call first.', href: '/solutions#industries' },
      { title: 'Technology built in the Kingdom', desc: 'With Raptor Eye we develop our own platform in Saudi Arabia, so clients can keep their security data close to home.', href: '/services/raptor-eye' },
      { title: 'Safe use of AI', desc: 'AI changes both attack and defence. We help organisations to benefit from it while people stay in control.', href: '/solutions#secure-ai' },
    ],
  },
  principles: {
    title: 'How we *measure progress*',
    items: [
      { title: 'Fewer open risks', desc: 'Critical findings that are closed count more than the number of pages in a report.' },
      { title: 'Faster detection', desc: 'We follow the time from the first sign to the first action, and work to shorten it.' },
      { title: 'Skills that stay', desc: 'Client teams should know more after a project than before it.' },
      { title: 'Long partnerships', desc: 'The best sign of trust is a client who comes back.' },
    ],
  },
};

export const COMPANY_HISTORY = {
  path: '/company-history',
  navLabel: 'Company History',
  metaTitle: 'Company History: Cybersecurity Since 2003 | AbSol',
  metaDescription: 'The history of Absolute Solutions: founded in Riyadh in 2003, creator of the Raptor Eye platform, ISO 27001 certified and focused on cybersecurity today.',
  keywords: ['Absolute Solutions history', 'cybersecurity company since 2003', 'Raptor Eye history', 'Riyadh technology company'],
  eyebrow: 'Company History',
  title: 'From Riyadh, 2003',
  titleAccent: 'to cybersecurity today',
  lead: ABOUT.storyHeading + '.',
  intro: 'We started by building systems that were not allowed to fail. Protecting them was the natural next step.',
  moreLabel: 'See the timeline',
  hero: {
    kind: 'timeline', real: true, title: 'Absolute Solutions', alt: 'Timeline of Absolute Solutions: 2003 founded in Riyadh, 2020 Raptor Eye begins, 2024 ISO certificates, today focused on cybersecurity',
    items: [{ time: '2003', t: 'Founded in Riyadh', s: 'high' }, { time: '2020', t: 'Raptor Eye begins as a SIEM', s: 'med' }, { time: '2024', t: 'ISO 27001 and ISO 9001 certificates', s: 'ok' }, { time: 'Today', t: 'Cybersecurity is all we do', s: 'ok' }],
  },
  story: ABOUT.story,
  timeline: [
    { year: '2003', title: 'Founded in Riyadh', desc: 'Absolute Solutions begins its work in Saudi Arabia, building and securing important systems for banks, government entities, healthcare providers and enterprises.' },
    { year: '2020', title: 'Raptor Eye begins', desc: 'We build a SIEM for a client in the USA. Step by step it grows into a complete platform that covers detection, response, access, devices and compliance.', href: '/services/raptor-eye', cta: 'See Raptor Eye' },
    { year: '2024', title: 'Current ISO certificates', desc: 'Our management systems are certified to ISO/IEC 27001:2022 for information security and ISO 9001:2015 for quality, valid from May 2024 to May 2027.', href: '/compliance-certificates', cta: 'View the certificates' },
    { year: 'Today', title: 'All about cybersecurity', desc: 'Testing, monitoring and expert services are our whole business, with offices in Saudi Arabia, Pakistan, the United States and Australia.', href: '/services', cta: 'Explore our services' },
  ],
  principles: {
    title: 'What has *stayed the same*',
    items: [
      { title: 'Close to clients', desc: 'You know the people who work on your systems, and they know you.' },
      { title: 'Responsibility', desc: 'We built systems that must not fail. We protect them with the same care.' },
      { title: 'Our own engineering', desc: 'We understand software because we write it. This helps us to find its weak points.' },
      { title: 'Curiosity', desc: 'Technology and attackers keep changing, so we keep learning.' },
    ],
  },
};

export const COMPANY_PAGES = [OUR_MISSION, OUR_VISION, COMPANY_HISTORY];
