// Canonical catalog mapping every base solution (from src/data/solutions/*.js) to:
// - canonicalSlug: clean SEO-friendly slug used across all new URLs
// - categorySlug: one of the 5 canonical category slugs
// - legacySlugs: old flat URLs that 301-redirect to the new SA canonical URL
// - phase1Markets: strict Phase 1 rollout gates (only live markets listed!)
//   * sa: all 27 pages
//   * ar: 10 priority Saudi Arabic pages
//   * pk: 12 core Pakistan pages
//   * global: 6 niche global pages (x-default)

export const CATALOG = [
  // ---- Business Applications (9) ----
  {
    baseSlug: 'inventory-management-system',
    canonicalSlug: 'inventory-management-system',
    categorySlug: 'business-applications',
    legacySlugs: ['best-inventory', 'inventory-management-system'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'document-management-system',
    canonicalSlug: 'document-management-system',
    categorySlug: 'business-applications',
    legacySlugs: ['document-management-system', 'dms'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'time-attendance',
    canonicalSlug: 'time-attendance-system',
    categorySlug: 'business-applications',
    legacySlugs: ['time-attendance', 'Time-Attendance', 'time-attendance-system', 'attendance-management-system'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'procurement-automation',
    canonicalSlug: 'procurement-automation',
    categorySlug: 'business-applications',
    legacySlugs: ['procurement-automation'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'ai-development-outsourcing',
    canonicalSlug: 'ai-development-outsourcing',
    categorySlug: 'business-applications',
    legacySlugs: ['ai-development-outsourcing'],
    markets: { sa: true, ar: false, pk: true, global: true },
  },
  {
    baseSlug: 'maximo-outsourcing',
    canonicalSlug: 'maximo-outsourcing',
    categorySlug: 'business-applications',
    legacySlugs: ['maximo-outsourcing'],
    markets: { sa: true, ar: false, pk: false, global: true },
  },
  {
    baseSlug: 'healthcare-services-outsourcing',
    canonicalSlug: 'healthcare-services-outsourcing',
    categorySlug: 'business-applications',
    legacySlugs: ['healthcare-services-outsourcing'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'quality-assurance-testing-services',
    canonicalSlug: 'quality-assurance-testing',
    categorySlug: 'business-applications',
    legacySlugs: ['quality-assurance-testing-services', 'Testing-Services'],
    markets: { sa: true, ar: false, pk: true, global: true },
  },
  {
    baseSlug: 'ibm-solutions',
    canonicalSlug: 'ibm-websphere-message-broker',
    categorySlug: 'business-applications',
    legacySlugs: ['ibm-solutions'],
    markets: { sa: true, ar: false, pk: false, global: true },
  },

  // ---- Banking & Financial Solutions (8) ----
  {
    baseSlug: 'anti-money',
    canonicalSlug: 'anti-money-laundering',
    categorySlug: 'banking-finance',
    legacySlugs: ['anti-money'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'auction-bidding',
    canonicalSlug: 'auction-bidding-system',
    categorySlug: 'banking-finance',
    legacySlugs: ['auction-bidding'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'billing',
    canonicalSlug: 'billing-tax-automation',
    categorySlug: 'banking-finance',
    legacySlugs: ['billing', 'account-statement'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },
  {
    baseSlug: 'cash-in-transit',
    canonicalSlug: 'cash-in-transit-tracker',
    categorySlug: 'banking-finance',
    legacySlugs: ['cash-in-transit'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'federal-reporting',
    canonicalSlug: 'regulatory-reporting',
    categorySlug: 'banking-finance',
    legacySlugs: ['federal-reporting'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'ipo',
    canonicalSlug: 'ipo-management-system',
    categorySlug: 'banking-finance',
    legacySlugs: ['ipo', 'IPO'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'mci-link',
    canonicalSlug: 'mci-link',
    categorySlug: 'banking-finance',
    legacySlugs: ['mci-link'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'customer-account-master-data',
    canonicalSlug: 'customer-master-data',
    categorySlug: 'banking-finance',
    legacySlugs: ['customer-account-master-data'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },

  // ---- Healthcare Solutions (3) ----
  {
    baseSlug: 'smartonco',
    canonicalSlug: 'smartonco-oncology-platform',
    categorySlug: 'healthcare',
    legacySlugs: ['smartonco', 'Smartonco', 'SmartOnco'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'medical-registry',
    canonicalSlug: 'medical-registry-software',
    categorySlug: 'healthcare',
    legacySlugs: ['medical-registry'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'medical-healthcare-industries-solutions',
    canonicalSlug: 'hospital-information-systems',
    categorySlug: 'healthcare',
    legacySlugs: ['medical-healthcare-industries-solutions'],
    markets: { sa: true, ar: true, pk: true, global: false },
  },

  // ---- IT Infrastructure (3) ----
  {
    baseSlug: 'servers',
    canonicalSlug: 'enterprise-servers',
    categorySlug: 'infrastructure',
    legacySlugs: ['servers', 'servers-card'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'storages',
    canonicalSlug: 'enterprise-storage',
    categorySlug: 'infrastructure',
    legacySlugs: ['storages'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },
  {
    baseSlug: 'network',
    canonicalSlug: 'network-infrastructure',
    categorySlug: 'infrastructure',
    legacySlugs: ['network'],
    markets: { sa: true, ar: false, pk: false, global: false },
  },

  // ---- Cybersecurity & Enterprise Platforms (4) ----
  {
    baseSlug: 'raptor-eye',
    canonicalSlug: 'raptor-eye-cybersecurity',
    categorySlug: 'enterprise-solutions',
    legacySlugs: ['raptor-eye', 'cyber-security', 'VAPTServices', 'ccc', 'ccc-compliance', 'ccc-plus', 'nca-ecc', 'ciso-services'],
    markets: { sa: true, ar: true, pk: true, global: true },
  },
  {
    baseSlug: 'visage-erp',
    canonicalSlug: 'visage-erp',
    categorySlug: 'enterprise-solutions',
    legacySlugs: ['visage-erp'],
    markets: { sa: true, ar: true, pk: true, global: true },
  },
  {
    baseSlug: 'case-management-system',
    canonicalSlug: 'case-management-system',
    categorySlug: 'enterprise-solutions',
    legacySlugs: ['case-management-system'],
    markets: { sa: true, ar: true, pk: false, global: false },
  },
  {
    baseSlug: 'legal-case-management-system',
    canonicalSlug: 'legal-case-management',
    categorySlug: 'enterprise-solutions',
    legacySlugs: ['legal-case-management-system'],
    markets: { sa: true, ar: false, pk: true, global: false },
  },
];

export const CATALOG_BY_BASE = Object.fromEntries(CATALOG.map((c) => [c.baseSlug, c]));
export const CATALOG_BY_CANONICAL = Object.fromEntries(CATALOG.map((c) => [c.canonicalSlug, c]));

/** Build canonical path for a catalog item in a specific market. */
export function buildServicePath(entry, market) {
  if (!entry) return '/';
  if (market === 'ar') return `/ar/${entry.categorySlug}/${entry.canonicalSlug}`;
  if (market === 'sa') return `/${entry.categorySlug}/${entry.canonicalSlug}-in-saudi-arabia`;
  if (market === 'pk') return `/${entry.categorySlug}/${entry.canonicalSlug}-in-pakistan`;
  return `/${entry.categorySlug}/${entry.canonicalSlug}`;
}

/**
 * Publish Gate validator — prevents thin/doorway pages from ever going live.
 * Requires authentic local use case, local integrations, engagement model, and 4+ local FAQs.
 */
export function passesPublishGate(override) {
  if (!override) return false;
  const hasUseCase = Boolean(override.localUseCase?.scenario && override.localUseCase?.outcome);
  const hasIntegrations = Array.isArray(override.localIntegrations) && override.localIntegrations.length >= 3;
  const hasEngagement = Boolean(override.engagementModel?.delivery && override.engagementModel?.supportHours);
  const hasFaqs = Array.isArray(override.localFaqs || override.faqs) && (override.localFaqs || override.faqs).length >= 4;
  return hasUseCase && hasIntegrations && hasEngagement && hasFaqs;
}
