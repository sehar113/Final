// Website navigation & page structure (Dec 2026).
// Navbar: Home · Cyber Services · Platform · Services · Solutions ·
//         Resources · About Us · [Request a Consultation]
// Navbar, footer, homepage and quote forms all read from this file.

export const QUOTE_HREF = '/contact#quote';
export const CTA_LABEL = 'Request a Consultation';

export const VAPT_PATH = '/vapt';
export const SOC_PATH = '/soc-management';
export const RAPTOR_EYE_PATH = '/services/raptor-eye';
export const WHATSAPP_NUMBER = '966508250090';
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Absolute Solutions, I would like to book a call about your cybersecurity services.')}`;

/** The two main services, shown in the footer and on the homepage. The menu is CYBER_SERVICES below. */
export const SERVICES = {
  id: 'services',
  label: 'Cybersecurity Services',
  href: VAPT_PATH,
  blurb: 'Vulnerability assessment & penetration testing, and 24/7 SOC management.',
  items: [
    { id: 'vapt', label: 'VAPT (Vulnerability Assessment & Penetration Testing)', short: 'VAPT', href: VAPT_PATH },
    { id: 'soc', label: 'SOC Management', short: 'SOC Management', href: SOC_PATH },
  ],
};

/** Main industries, shown in the footer, on the homepage and on the VAPT and SOC pages. The full list is under Solutions > By Industry below. */
export const INDUSTRIES = {
  id: 'industries',
  label: 'Industries',
  href: '/solutions#industries',
  blurb: 'Cybersecurity shaped by the regulations and threats of your sector.',
  items: [
    { id: 'banking', label: 'Banking & Financial Services', href: '/solutions/financial-services' },
    { id: 'healthcare', label: 'Healthcare & Life Sciences', href: '/solutions/healthcare' },
    { id: 'government', label: 'Government & Public Sector', href: '/solutions/federal-government' },
    { id: 'energy', label: 'Energy & Utilities', href: '/solutions/energy-utilities' },
    { id: 'telecom', label: 'Telecommunications', href: '/solutions/telecommunications' },
    { id: 'manufacturing', label: 'Manufacturing & Industrial', href: '/solutions/manufacturing' },
    { id: 'technology', label: 'Technology & SaaS', href: '/solutions/technology-saas' },
  ],
};

/*
 * Mega menus. Each has columns of links; `overview` is the link at the top of the dropdown.
 * To add a page: create its data file, add the link here, and check src/data/pages.js (sitemap).
 */
const link = (label, href, desc, icon) => ({ label, href, desc, icon });

const CS = '/cybersecurity-services';

/** Page text: src/data/cyber-services.js (VAPT: assessment.js, SOC: soc.js). */
export const CYBER_SERVICES = {
  id: 'cyber-services',
  label: 'Cyber Services',
  overview: link('Cyber Services overview', CS),
  columns: [
    {
      title: 'Assess & Comply',
      items: [
        link('VAPT', VAPT_PATH, 'Vulnerability assessment and penetration testing', 'vapt'),
        link('Risk Assessment', `${CS}/risk-assessment`, 'Rank your cyber risks and plan the fixes', 'risk'),
        link('Compliance & GRC', `${CS}/governance-risk-compliance`, 'NCA ECC, SAMA CSF, PDPL and ISO 27001', 'grc'),
      ],
    },
    {
      title: 'Detect & Respond',
      items: [
        link('SOC & 24/7 Monitoring', SOC_PATH, 'Security Operations Center run for you', 'soc'),
        link('Threat Intelligence', `${CS}/threat-intelligence`, 'Early warning on threats to your sector', 'hunting'),
        link('Incident Response & Forensics', `${CS}/digital-forensics-incident-response`, 'Contain, investigate and recover', 'incident'),
      ],
    },
    {
      title: 'Protect & Manage',
      items: [
        link('Cloud Security', `${CS}/cloud-security-services`, 'Secure AWS, Azure and Google Cloud', 'cloud'),
        link('Identity & Access Management', `${CS}/identity-access-management`, 'SSO, MFA and privileged access', 'identity'),
        link('Managed Security Services', `${CS}/managed-security-services`, 'Firewall, endpoint and email security', 'managed'),
        link('Security Awareness & Training', `${CS}/security-awareness-training`, 'Phishing simulations and staff training', 'training'),
      ],
    },
  ],
};

/** Page text: src/data/platform/ (one file per page). */
export const PLATFORM = {
  id: 'platform',
  label: 'Platform',
  overview: link('Platform overview', '/platform'),
  columns: [
    {
      title: 'Cross-Domain Detection & Response',
      split: true,
      items: [
        link('Endpoint Security', '/platform/endpoint-security', 'Protect laptops, servers and mobiles', 'endpoint'),
        link('Next-Gen Identity Security', '/platform/identity-security', 'Stop account takeover and misuse', 'identity'),
        link('Cloud Security', '/platform/cloud-security', 'Secure workloads across every cloud', 'cloud'),
        link('SaaS Security', '/platform/saas-security', 'Find risky settings in business apps', 'saas'),
        link('AI Detection & Response', '/platform/ai-detection-response', 'Watch over AI tools and their users', 'ai'),
        link('AI Observability', '/platform/ai-observability', 'Test AI agents and track what they do', 'observe'),
        // CrowdStrike's label: "Seraphic Enterprise Browser" (their product name)
        link('Secure Enterprise Browser', '/platform/enterprise-browser', 'Safe browsing on any device', 'browser'),
        link('Data Security', '/platform/data-security', 'Keep sensitive data from leaking', 'data'),
      ],
    },
    {
      title: 'Agentic SOC',
      items: [
        link('Next-Gen SIEM', '/platform/next-gen-siem', 'Search and correlate all your logs', 'siem'),
        link('Agentic SOAR', '/platform/agentic-soar', 'Automate investigation and response', 'soar'),
        // CrowdStrike's label: "Charlotte AI" (their product name)
        link('AI Security Analyst', '/platform/ai-security-analyst', 'AI help for every analyst', 'analyst'),
        link('Data Pipeline Management', '/platform/data-pipeline-management', 'Route and filter security data', 'pipeline'),
      ],
    },
    {
      title: 'Continuous Threat and Exposure Management',
      items: [
        link('Threat Intelligence & Hunting', '/platform/threat-intelligence-hunting', 'Know who is targeting you', 'hunting'),
        link('Exposure Management', '/platform/exposure-management', 'Fix the weaknesses that matter first', 'exposure'),
        link('IT Automation', '/platform/it-automation', 'Patch and manage devices at scale', 'automation'),
        link('XIoT Security', '/platform/xiot-security', 'Protect OT, IoT and medical devices', 'xiot'),
      ],
    },
  ],
};

/** Page text: src/data/service-pages/ (Raptor Eye: src/data/raptor-eye.js). */
export const SECURITY_SERVICES = {
  id: 'security-services',
  label: 'Services',
  overview: link('Services overview', '/services'),
  columns: [
    {
      title: 'Managed Services',
      items: [
        // Our own product. Page text: src/data/raptor-eye.js
        link('Raptor Eye', RAPTOR_EYE_PATH, 'Our own platform for round-the-clock detection and response'),
      ],
    },
    {
      title: 'AI Security Services',
      items: [
        link('Frontier AI Readiness and Resilience Service', '/services/frontier-ai-readiness-resilience', 'Prepare for AI-driven attacks'),
        link('Shadow AI Visibility Service', '/services/shadow-ai-visibility', 'Find unapproved AI use'),
        link('AI Security Services', '/services/ai-security-services', 'Test and secure your AI systems'),
        // CrowdStrike's label: "Project QuiltWorks" (their programme name)
        link('AI Vulnerability Remediation Program', '/services/ai-vulnerability-remediation', 'Find and fix flaws faster with AI'),
      ],
    },
    {
      title: 'Professional Services',
      items: [
        link('Incident Response', '/services/incident-response', 'Contain a breach and recover'),
        link('Cybersecurity Consulting', '/services/cybersecurity-consulting', 'Assess and improve your defences'),
        link('Platform Services', '/services/platform-services', 'Deployment, tuning and training'),
        link('Insider Risk Services', '/services/insider-risk', 'Detect threats from the inside'),
        link('Services Retainer', '/services/retainer', 'Experts on call when you need them'),
      ],
      more: link('All services', '/services'),
    },
  ],
};

/** Page text: src/data/solution-pages/ and, for By Industry, src/data/industry-pages/. */
export const SOLUTIONS = {
  id: 'solutions',
  label: 'Solutions',
  overview: link('Solutions overview', '/solutions'),
  columns: [
    {
      title: 'Secure AI',
      items: [
        link('AI Detection & Response', '/solutions/ai-detection-response', 'Secure how your people use AI'),
        link('Agent Security', '/solutions/agent-security', 'Keep AI agents within safe limits'),
        link('Supply Chain Security', '/solutions/supply-chain-security', 'Reduce third-party software risk'),
        link('Automated AI Security Testing', '/solutions/automated-ai-security-testing', 'Check AI models and apps for flaws'),
      ],
    },
    {
      title: 'Defend with AI',
      items: [
        link('Agentic SOC Transformation', '/solutions/agentic-soc-transformation', 'Modernise security operations'),
        link('Frontier AI Readiness & Resilience', '/solutions/frontier-ai-readiness-resilience', 'Stay ahead of AI-powered threats'),
        link('Agentic Adversary Emulation', '/solutions/agentic-adversary-emulation', 'Simulate real attacks on your systems'),
        link('Cross-Domain Attack Protection', '/solutions/cross-domain-attack-protection', 'Stop attacks that move between systems'),
        link('Ransomware Protection', '/solutions/ransomware-protection', 'Prevent, detect and recover'),
        link('Defender Environment Protection', '/solutions/defender-environment-protection', 'Strengthen Microsoft Defender setups'),
      ],
    },
    {
      title: 'By Industry',
      compact: true,
      items: [
        link('Small Business', '/solutions/small-business'),
        link('Federal Government', '/solutions/federal-government'),
        link('Department of War', '/solutions/department-of-war'),
        link('State & Local Government', '/solutions/state-local-government'),
        link('Financial Services', '/solutions/financial-services'),
        link('Healthcare', '/solutions/healthcare'),
        link('Election Security', '/solutions/election-security'),
        link('Education', '/solutions/education'),
        link('Retail', '/solutions/retail'),
        link('Manufacturing', '/solutions/manufacturing'),
        // Moved from the old Industries menu (not on CrowdStrike's list)
        link('Energy & Utilities', '/solutions/energy-utilities'),
        link('Telecommunications', '/solutions/telecommunications'),
        link('Technology & SaaS', '/solutions/technology-saas'),
      ],
    },
  ],
};

/** Blog articles: src/data/blog/. Mission, Vision and History: src/data/company.js. */
export const RESOURCES = {
  id: 'resources',
  label: 'Resources',
  columns: [
    {
      items: [
        link('Blogs', '/blogs'),
        link('Compliance & Certificates', '/compliance-certificates'),
        link('Our Mission', '/our-mission'),
        link('Our Vision', '/our-vision'),
        link('Company History', '/company-history'),
      ],
    },
  ],
};

export const ABOUT_LINK = { id: 'about', label: 'About Us', href: '/about' };

/** Footer legal links. */
export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

/** Navbar order (Home and the CTA button are added by the navbar). No columns = a plain link. */
export const MENU = [
  CYBER_SERVICES,
  PLATFORM,
  SECURITY_SERVICES,
  SOLUTIONS,
  RESOURCES,
  ABOUT_LINK,
];

/** Every link inside a dropdown, overview included. */
export const menuLinks = (m) => [
  ...(m.overview ? [m.overview] : []),
  ...(m.columns || []).flatMap((c) => c.items),
];

/** All built pages on this site. linkFor() falls back to the quote form for anything not listed. */
export const READY_PAGES = new Set([
  '/',
  '/contact',
  RAPTOR_EYE_PATH,
  ...LEGAL_LINKS.map((l) => l.href),
  ...MENU.flatMap((m) => [m, ...menuLinks(m)])
    .filter((l) => l.href?.startsWith('/'))
    .map((l) => l.href.split('#')[0]),
]);

export function linkFor(href, fallback = QUOTE_HREF) {
  if (!href) return fallback;
  const base = href.split('#')[0];
  return READY_PAGES.has(base) ? href : fallback;
}

/** Service list for the "Service you need" dropdown in quote forms. */
export const ALL_SERVICE_LABELS = [
  'VAPT (Vulnerability Assessment & Penetration Testing)',
  'SOC Management',
  'Raptor Eye Cybersecurity Platform',
  'Not sure yet, need advice',
];
