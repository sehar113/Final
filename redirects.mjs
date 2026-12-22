// Permanent (301) redirects — final website structure (Dec 2026).
// Every old URL goes to its closest current page in ONE hop (no chains).
// Industries go to https://www.raptoreye.net/ (external).
// Used by next.config.mjs. Keep in sync with ab-sol-net-redirects.csv.

// Current pages (Dec 2026 restructure): one VAPT page and one SOC Management page.
const VAPT = '/vapt';
const SOCM = '/soc-management';
const RAPTOR_EYE_PAGE = '/products/raptor-eye';
const HOME = '/';
// Industries live on the Raptor Eye website.
const RAPTOR = 'https://www.raptoreye.net/';
const IND = (s) => `${RAPTOR}industry-${s}`;

// Retired sections and their closest current page.
const ASSESS = VAPT;
const A = () => VAPT;
const SOC = SOCM;
const S = () => SOCM;
const SERVICE_MAP = {
  'managed-security-services': SOCM,
  'digital-forensics-incident-response': SOCM,
  'cloud-security-services': VAPT,
  'governance-risk-compliance': VAPT,
  'identity-access-management': HOME,
  'security-awareness-training': HOME,
};
const SOLUTION_MAP = {
  'enterprise-security': SOCM,
  'cyber-resilience': SOCM,
  'application-api-security': VAPT,
  'cloud-infrastructure-security': VAPT,
  'iot-ot-security': VAPT,
  'data-protection-privacy': HOME,
};
const SVC = HOME;
const SOL = HOME;
const C = (s) => SERVICE_MAP[s];
const L = (s) => SOLUTION_MAP[s];
const GRC = VAPT;
const BANKING = IND('banking');
const HEALTH = IND('healthcare');
const INFRA = VAPT;

const r = (source, destination) => ({ source, destination, permanent: true });

/* 1. Legacy flat slugs (old ab-sol.net site) */
const LEGACY_SLUGS = [
  ...['/best-inventory', '/inventory-management-system', '/document-management-system', '/dms', '/time-attendance', '/Time-Attendance', '/time-attendance-system', '/attendance-management-system', '/procurement-automation'].map((s) => r(s, HOME)),
  ...['/ai-development-outsourcing', '/maximo-outsourcing', '/ibm-solutions', '/quality-assurance-testing-services', '/visage-erp', '/case-management-system', '/legal-case-management-system', '/Software-Development', '/Web-Development', '/web-development', '/mobile-app'].map((s) => r(s, HOME)),
  r('/healthcare-services-outsourcing', HEALTH),
  ...['/Testing-Services', '/testing-services', '/VAPTServices', '/vapt-services'].map((s) => r(s, ASSESS)),
  ...['/anti-money', '/auction-bidding', '/billing', '/account-statement', '/cash-in-transit', '/federal-reporting', '/ipo', '/IPO', '/mci-link', '/customer-account-master-data'].map((s) => r(s, BANKING)),
  ...['/smartonco', '/Smartonco', '/SmartOnco', '/medical-registry', '/medical-healthcare-industries-solutions'].map((s) => r(s, HEALTH)),
  ...['/servers', '/servers-card', '/storages', '/network'].map((s) => r(s, INFRA)),
  r('/raptor-eye', RAPTOR_EYE_PAGE),
  r('/products', RAPTOR_EYE_PAGE),
  r('/cyber-security', SVC),
  r('/services', SVC),
  r('/soc', SOC),
  ...['/ccc', '/ccc-compliance', '/ccc-plus', '/nca-ecc', '/ciso-services'].map((s) => r(s, GRC)),
  r('/about-us', '/about'),
  r('/careers', '/about'),
  ...['/our-team', '/team', '/leadership', '/about/leadership'].map((s) => r(s, '/about')),
  r('/certifications', '/compliance-certificates'),
  r('/get-quote', '/contact'),
];

/* 2. Retired country pages */
const COUNTRIES = 'saudi-arabia|pakistan|usa|australia';
const COUNTRY_PAGES = [r(`/:country(${COUNTRIES})/about`, '/about'), r(`/:country(${COUNTRIES})`, HOME)];

/* 3. Old category hubs: /x, /x-in-saudi-arabia, /x-in-pakistan */
const hub = (slug) => [slug, `${slug}-in-saudi-arabia`, `${slug}-in-pakistan`];
const OLD_HUBS = [
  ...hub('business-applications').map((s) => r(`/${s}`, HOME)),
  ...hub('banking-finance').map((s) => r(`/${s}`, BANKING)),
  ...hub('healthcare').map((s) => r(`/${s}`, HEALTH)),
  ...hub('infrastructure').map((s) => r(`/${s}`, INFRA)),
  ...hub('enterprise-solutions').map((s) => r(`/${s}`, SVC)),
];

/* 4. Old service pages /category/service[-in-country] */
const OLD_SERVICES = [
  r('/business-applications/:slug(healthcare-services-outsourcing.*)', HEALTH),
  r('/business-applications/:slug*', HOME),
  r('/banking-finance/:slug*', BANKING),
  r('/healthcare/:slug*', HEALTH),
  r('/infrastructure/:slug*', INFRA),
  r('/enterprise-solutions/:slug(raptor-eye-cybersecurity.*)', RAPTOR_EYE_PAGE),
  r('/enterprise-solutions/:slug*', HOME),
];

/* Industry pages that moved to raptoreye.net */
const RAPTOR_EYE_PAGES = [
  r('/industries', RAPTOR),
  r('/industries/banking-financial-services', IND('banking')),
  r('/industries/healthcare-life-sciences', IND('healthcare')),
  r('/industries/government-public-sector', IND('government')),
  r('/industries/energy-utilities', IND('energy')),
  r('/industries/telecommunications', IND('telecom')),
  r('/industries/manufacturing-industrial', IND('manufacturing')),
  r('/industries/technology-saas', IND('it-technology')),
  r('/industries/:path*', RAPTOR),
];

/* 5. Pages from the interim redesign (Dec 2026) that the final structure replaced */
const INTERIM = [
  r('/cybersecurity/vapt', ASSESS),
  r('/cybersecurity/soc-management', S('managed-soc')),
  r('/cybersecurity/security-consulting', GRC),
  r('/cybersecurity/cloud-security-assessment', A('cloud-security-assessment')),
  r('/cybersecurity/network-security-assessment', A('network-security-testing')),
  r('/cybersecurity/application-security', A('web-application-security-testing')),
  r('/cybersecurity/endpoint-security', S('xdr')),
  r('/cybersecurity/identity-access-management', C('identity-access-management')),
  r('/cybersecurity/security-compliance-assessment', GRC),
  r('/cybersecurity/digital-forensics', C('digital-forensics-incident-response')),
  r('/cybersecurity/:slug*', SVC),
  r('/solutions/enterprise-cybersecurity', L('enterprise-security')),
  r('/solutions/managed-security-operations', C('managed-security-services')),
  r('/solutions/cyber-risk-resilience', L('cyber-resilience')),
  r('/solutions/cloud-security', INFRA),
  r('/solutions/network-security', INFRA),
  r('/solutions/application-api-security', L('application-api-security')),
  r('/solutions/identity-access-protection', C('identity-access-management')),
  r('/solutions/security-compliance-governance', GRC),
  r('/solutions/threat-detection-response', S('threat-detection-response')),
  r('/solutions/:slug*', SOL),
  r('/ai/ai-security', ASSESS),
  r('/ai/ai-powered-security', S('threat-detection-response')),
  r('/ai/:slug*', HOME),
  r('/software-development/:slug*', HOME),
];

/* 5b. Final-structure pages merged into /vapt and /soc-management (Dec 2026) */
const MERGED = [
  r('/security-assessment-testing', VAPT),
  r('/security-assessment-testing/:slug*', VAPT),
  r('/soc-services', SOCM),
  r('/soc-services/:slug*', SOCM),
  r('/cybersecurity-services', HOME),
  ...Object.entries(SERVICE_MAP).map(([slug, dest]) => r(`/cybersecurity-services/${slug}`, dest)),
  r('/cybersecurity-services/:slug*', HOME),
  r('/cybersecurity-solutions', HOME),
  ...Object.entries(SOLUTION_MAP).map(([slug, dest]) => r(`/cybersecurity-solutions/${slug}`, dest)),
  r('/cybersecurity-solutions/:slug*', HOME),
];

/* 6. Guides (retired) */
const GUIDES = [
  r('/guides/nca-ecc-controls-checklist-saudi-arabia', GRC),
  r('/guides/:slug*', HOME),
  r('/ar/guides/:slug*', '/ar'),
];

/* 7. Old Arabic category and service pages */
const AR_CATS = 'business-applications|banking-finance|healthcare|infrastructure|enterprise-solutions';
const ARABIC = [r(`/ar/:cat(${AR_CATS})/:slug*`, '/ar')];

export const REDIRECTS = [...LEGACY_SLUGS, ...COUNTRY_PAGES, ...OLD_HUBS, ...OLD_SERVICES, ...RAPTOR_EYE_PAGES, ...INTERIM, ...MERGED, ...GUIDES, ...ARABIC];
