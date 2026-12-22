// Website navigation & page structure (Dec 2026).
// Navbar: Home · Cybersecurity Services (VAPT, SOC Management) · Product (Raptor Eye) ·
//         Industries (raptoreye.net) · About Us · [Request a Consultation]
// Navbar, footer, homepage and quote forms all read from this file.

export const QUOTE_HREF = '/contact#quote';
export const CTA_LABEL = 'Request a Consultation';

/** Raptor Eye's own website: the Industries menu links there. */
export const RAPTOR_EYE_URL = 'https://www.raptoreye.net/';
const RE = (page) => `${RAPTOR_EYE_URL}${page}`;

export const VAPT_PATH = '/vapt';
export const SOC_PATH = '/soc-management';
export const RAPTOR_EYE_PATH = '/products/raptor-eye';
export const WHATSAPP_NUMBER = '966508250090';
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Absolute Solutions, I would like to book a call about your cybersecurity services.')}`;

/** Cybersecurity Services: two complete service pages. */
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

export const INDUSTRIES = {
  id: 'industries',
  label: 'Industries',
  href: RAPTOR_EYE_URL,
  external: true,
  blurb: 'Cybersecurity shaped by the regulations and threats of your sector.',
  items: [
    { id: 'banking', label: 'Banking & Financial Services', href: RE('industry-banking') },
    { id: 'healthcare', label: 'Healthcare & Life Sciences', href: RE('industry-healthcare') },
    { id: 'government', label: 'Government & Public Sector', href: RE('industry-government') },
    { id: 'energy', label: 'Energy & Utilities', href: RE('industry-energy') },
    { id: 'telecom', label: 'Telecommunications', href: RE('industry-telecom') },
    { id: 'manufacturing', label: 'Manufacturing & Industrial', href: RE('industry-manufacturing') },
    { id: 'technology', label: 'Technology & SaaS', href: RE('industry-it-technology') },
  ],
};

export const PRODUCTS = {
  id: 'products',
  label: 'Product',
  href: RAPTOR_EYE_PATH,
  blurb: 'Raptor Eye, our own cybersecurity platform (raptoreye.net).',
  items: [
    { id: 'raptor-eye', label: 'Raptor Eye Cybersecurity Platform', href: RAPTOR_EYE_PATH },
    { id: 'raptor-eye-site', label: 'Visit raptoreye.net', href: RAPTOR_EYE_URL },
  ],
};

export const ABOUT_MENU = {
  id: 'about',
  label: 'About Us',
  href: '/about',
  blurb: 'ISO 27001 certified cybersecurity company, Riyadh, since 2003.',
  items: [
    { id: 'history', label: 'Company History', href: '/about#history' },
    { id: 'mission', label: 'Our Mission', href: '/about#mission' },
    { id: 'vision', label: 'Our Vision', href: '/about#vision' },
    { id: 'iso', label: 'ISO Certification', href: '/compliance-certificates' },
  ],
};

/** Footer legal links. */
export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

/** Dropdown menus in navbar order (Home and the CTA button are added by the navbar). */
export const MENU = [SERVICES, PRODUCTS, INDUSTRIES, ABOUT_MENU];

const isLocal = (href) => href.startsWith('/');

/** All built pages on this site. linkFor() falls back to the quote form for anything not listed. */
export const READY_PAGES = new Set([
  '/',
  '/contact',
  ...LEGAL_LINKS.map((l) => l.href),
  ...MENU.flatMap((m) => [m.href, ...m.items.map((i) => i.href.split('#')[0])]).filter(isLocal),
]);

export function linkFor(href, fallback = QUOTE_HREF) {
  if (!href) return fallback;
  if (href.startsWith(RAPTOR_EYE_URL)) return href;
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
