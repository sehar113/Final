import { BUSINESS } from './business';
import { BANKING } from './banking';
import { HEALTH } from './health';
import { INFRA } from './infra';
import { OTHER } from './other';
import { ARTICLES } from '../articles';
import { PAGE_SEO } from '../seo';
import { CATEGORIES, CATEGORY_BY_SLUG } from '../categories';
import { REGIONS } from '../regions';
import {
  CATALOG,
  CATALOG_BY_BASE,
  CATALOG_BY_CANONICAL,
  buildServicePath,
  passesPublishGate,
} from './catalog';
import { GLOBAL_NICHE_OVERRIDES } from './global-overrides';
import { PK_OVERRIDES } from './pk-overrides';
import { AR_SOLUTIONS } from './ar-solutions';
import { EN_GUIDES, AR_GUIDES } from '../guides';

const SITE_URL = 'https://ab-sol.com';

/**
 * Base 27 solutions (Saudi Arabia HQ flagship copy + long-form articles & FAQs).
 */
export const SOLUTIONS = [...BUSINESS, ...BANKING, ...HEALTH, ...INFRA, ...OTHER].map((s) => {
  const extra = ARTICLES[s.slug];
  return extra ? { ...s, article: extra.article, faqs: [...s.faqs, ...(extra.faqs || [])] } : s;
});

const BY_BASE_SLUG = Object.fromEntries(SOLUTIONS.map((s) => [s.slug, s]));

export const getSolution = (slug) => BY_BASE_SLUG[slug];
export const SOLUTION_SLUGS = SOLUTIONS.map((s) => s.slug);

/**
 * Default Saudi Arabia HQ local delivery block for SA English pages so every SA page
 * displays concrete Riyadh delivery details, local integrations and safe compliance wording.
 */
function buildSaudiLocalProof(base, entry) {
  const cat = CATEGORY_BY_SLUG[entry.categorySlug];
  const integrations = (base.integrations && base.integrations.length >= 3
    ? base.integrations
    : [
        'ZATCA Phase 2 / ERP Connectors',
        'SAP, Oracle & Microsoft Dynamics 365',
        'Active Directory & SSO',
        'Arabic & English Reporting Engine',
      ]
  ).slice(0, 6);

  return {
    localUseCase: {
      heading: `Enterprise ${base.navLabel} deployment across Riyadh, Jeddah & Dammam`,
      scenario: `Saudi organisations in ${cat?.shortName?.toLowerCase() || 'enterprise operations'} require bilingual Arabic/English interfaces, local data residency and dependable integration with existing ERP, banking or government gateways.`,
      outcome: `Delivered from our Riyadh headquarters in Al-Faisaliah Tower with on-site workshops, structured UAT and Sun–Thu AST support — helping teams move off manual spreadsheets into auditable production workflows.`,
    },
    localIntegrations: integrations,
    engagementModel: {
      heading: 'Riyadh HQ implementation & local AST support',
      delivery:
        'Delivered by our Riyadh headquarters and engineering team with on-site or hybrid workshops across Riyadh, Jeddah, Dammam and Al Khobar.',
      supportHours: 'Sunday–Thursday, 8:30 AM–5:30 PM AST with optional 24/7 enterprise SLA coverage.',
      pricingModel:
        'Fixed-scope milestone implementation or annual subscription — available on-premises in KSA or on Saudi-resident cloud.',
    },
    complianceNote: REGIONS.sa.complianceNote,
  };
}

/**
 * Build strict hreflang alternates for a catalog entry.
 * Rules:
 * - Include ONLY markets that are live and pass the Publish Gate.
 * - Include `x-default` ONLY when a neutral Global Niche page exists (NEVER point x-default to SA!).
 */
export function getHreflangForService(entry) {
  if (!entry) return {};
  const map = {};
  if (entry.markets.sa) {
    map['en-SA'] = `${SITE_URL}${buildServicePath(entry, 'sa')}`;
  }
  if (entry.markets.ar && passesPublishGate(AR_SOLUTIONS[entry.canonicalSlug])) {
    map['ar-SA'] = `${SITE_URL}${buildServicePath(entry, 'ar')}`;
  }
  if (entry.markets.pk && passesPublishGate(PK_OVERRIDES[entry.canonicalSlug])) {
    map['en-PK'] = `${SITE_URL}${buildServicePath(entry, 'pk')}`;
  }
  if (entry.markets.global && passesPublishGate(GLOBAL_NICHE_OVERRIDES[entry.canonicalSlug])) {
    map['x-default'] = `${SITE_URL}${buildServicePath(entry, 'global')}`;
  }
  return map;
}

/**
 * Returns every live Phase 1 English service route for `src/app/(en)/[segment]/[sub]/page.jsx`.
 * Total: 27 SA + 12 PK + 6 Global Niche = 45 static EN service pages.
 */
export function getAllEnServiceRoutes() {
  const routes = [];
  for (const entry of CATALOG) {
    if (entry.markets.sa) {
      routes.push({
        segment: entry.categorySlug,
        sub: `${entry.canonicalSlug}-in-saudi-arabia`,
        market: 'sa',
        canonicalSlug: entry.canonicalSlug,
        baseSlug: entry.baseSlug,
      });
    }
    if (entry.markets.pk && passesPublishGate(PK_OVERRIDES[entry.canonicalSlug])) {
      routes.push({
        segment: entry.categorySlug,
        sub: `${entry.canonicalSlug}-in-pakistan`,
        market: 'pk',
        canonicalSlug: entry.canonicalSlug,
        baseSlug: entry.baseSlug,
      });
    }
    if (entry.markets.global && passesPublishGate(GLOBAL_NICHE_OVERRIDES[entry.canonicalSlug])) {
      routes.push({
        segment: entry.categorySlug,
        sub: entry.canonicalSlug,
        market: 'global',
        canonicalSlug: entry.canonicalSlug,
        baseSlug: entry.baseSlug,
      });
    }
  }
  return routes;
}

/**
 * Returns every live Phase 1 Arabic service route for `src/app/(ar)/ar/[category]/[slug]/page.jsx`.
 * Total: 10 static AR service pages.
 */
export function getAllArServiceRoutes() {
  const routes = [];
  for (const entry of CATALOG) {
    if (entry.markets.ar && passesPublishGate(AR_SOLUTIONS[entry.canonicalSlug])) {
      routes.push({
        category: entry.categorySlug,
        slug: entry.canonicalSlug,
        baseSlug: entry.baseSlug,
      });
    }
  }
  return routes;
}

/**
 * Resolve canonical href for a baseSlug in the preferred market (falling back cleanly to live URLs).
 */
export function getCanonicalHrefForBaseSlug(baseSlug, preferredMarket = 'sa') {
  const entry = CATALOG_BY_BASE[baseSlug];
  if (!entry) return '/saudi-arabia';
  if (preferredMarket === 'ar' && entry.markets.ar && passesPublishGate(AR_SOLUTIONS[entry.canonicalSlug])) {
    return buildServicePath(entry, 'ar');
  }
  if (preferredMarket === 'pk' && entry.markets.pk && passesPublishGate(PK_OVERRIDES[entry.canonicalSlug])) {
    return buildServicePath(entry, 'pk');
  }
  if (preferredMarket === 'global' && entry.markets.global && passesPublishGate(GLOBAL_NICHE_OVERRIDES[entry.canonicalSlug])) {
    return buildServicePath(entry, 'global');
  }
  return buildServicePath(entry, 'sa');
}

function localizeTextForMarket(str, market) {
  if (typeof str !== 'string' || market === 'sa') return str;
  if (market === 'pk') {
    return str
      .replace(/\bZATCA Phase 2\b/gi, 'FBR Digital Invoicing')
      .replace(/\bZATCA\b/gi, 'FBR')
      .replace(/\bSAMA-aligned\b/gi, 'SBP-aligned')
      .replace(/\bSAMA\b/gi, 'SBP')
      .replace(/\bNCA ECC(?:-2:2024)?\b/gi, 'ISO 27001')
      .replace(/\bSaudi Arabia\b/gi, 'Pakistan')
      .replace(/\bKSA\b/g, 'Pakistan')
      .replace(/\bRiyadh\b/gi, 'Lahore')
      .replace(/\bJeddah\b/gi, 'Karachi')
      .replace(/\bDammam\b/gi, 'Islamabad')
      .replace(/\bSaudi\b/gi, 'Pakistani')
      .replace(/\bthe Kingdom\b/gi, 'Pakistan')
      .replace(/\bKingdom\b/g, 'Pakistan')
      .replace(/\bSAR\b/g, 'PKR');
  }
  // Global neutral international copy
  return str
    .replace(/\bin Saudi Arabia\b/gi, 'worldwide')
    .replace(/\bacross Saudi Arabia\b/gi, 'worldwide')
    .replace(/\bSaudi Arabia\b/gi, 'global markets')
    .replace(/\bRiyadh\b/gi, 'global delivery centers')
    .replace(/\bKSA\b/g, 'global')
    .replace(/\bZATCA Phase 2\b/gi, 'regional e-invoicing')
    .replace(/\bZATCA\b/gi, 'e-invoicing')
    .replace(/\bSAMA\b/gi, 'regulatory')
    .replace(/\bNCA ECC(?:-2:2024)?\b/gi, 'ISO 27001')
    .replace(/\bSaudi\b/gi, 'enterprise')
    .replace(/\bthe Kingdom\b/gi, 'enterprise environments');
}

function deepLocalize(val, market) {
  if (market === 'sa' || val == null) return val;
  if (typeof val === 'string') return localizeTextForMarket(val, market);
  if (Array.isArray(val)) return val.map((item) => deepLocalize(item, market));
  if (typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      if (k === 'slug' || k === 'href' || k === 'img' || k === 'visual' || k === 'id') out[k] = v;
      else out[k] = deepLocalize(v, market);
    }
    return out;
  }
  return val;
}

/**
 * Resolve a live EN service page by `(categorySlug, sub)`.
 * Returns null if the route does not exist or fails the Publish Gate (triggering HTTP 404).
 */
export function resolveEnService(categorySlug, sub) {
  let market = 'global';
  let canonicalSlug = sub;

  if (sub.endsWith('-in-saudi-arabia')) {
    market = 'sa';
    canonicalSlug = sub.slice(0, -'-in-saudi-arabia'.length);
  } else if (sub.endsWith('-in-pakistan')) {
    market = 'pk';
    canonicalSlug = sub.slice(0, -'-in-pakistan'.length);
  }

  const entry = CATALOG_BY_CANONICAL[canonicalSlug];
  if (!entry || entry.categorySlug !== categorySlug) return null;

  const base = BY_BASE_SLUG[entry.baseSlug];
  if (!base) return null;

  let override = null;
  if (market === 'sa') {
    if (!entry.markets.sa) return null;
  } else if (market === 'pk') {
    override = PK_OVERRIDES[canonicalSlug];
    if (!entry.markets.pk || !passesPublishGate(override)) return null;
  } else {
    override = GLOBAL_NICHE_OVERRIDES[canonicalSlug];
    if (!entry.markets.global || !passesPublishGate(override)) return null;
  }

  const region = REGIONS[market] || REGIONS.global;
  const cat = CATEGORY_BY_SLUG[categorySlug];
  const canonicalPath = buildServicePath(entry, market);
  const seoBase = PAGE_SEO[`/${entry.baseSlug}`];

  // Safe SA metadata (append Saudi Arabia when absent from legacy metaTitle)
  const defaultSaTitle = seoBase?.metaTitle || `${base.navLabel} in Saudi Arabia | AbSol`;
  const saMetaTitle = /saudi|ksa|riyadh/i.test(defaultSaTitle)
    ? defaultSaTitle
    : `${base.navLabel} in Saudi Arabia | AbSol`;
  const saMetaDescription =
    seoBase?.metaDescription ||
    `${base.navLabel} in Saudi Arabia by Absolute Solutions Riyadh — ISO 27001 certified enterprise software and local implementation.`;

  const saTitle = /saudi|ksa/i.test(base.title) ? base.title : `${base.title} in Saudi Arabia`;
  const saProof = buildSaudiLocalProof(base, entry);

  // Build localized related solutions (strictly live links!)
  const relatedItems = (base.related || [])
    .map((relBaseSlug) => {
      const relEntry = CATALOG_BY_BASE[relBaseSlug];
      const relBase = BY_BASE_SLUG[relBaseSlug];
      if (!relEntry || !relBase) return null;
      const href = getCanonicalHrefForBaseSlug(relBaseSlug, market);
      return {
        slug: relEntry.canonicalSlug,
        navLabel: relBase.navLabel,
        category: CATEGORY_BY_SLUG[relEntry.categorySlug]?.shortName || relBase.category,
        intro: localizeTextForMarket(relBase.intro, market),
        href,
      };
    })
    .filter(Boolean)
    .slice(0, 3);

  // Matching EN guides linking to this service or same market
  const relatedGuides = EN_GUIDES.filter(
    (g) => g.targetService?.href === canonicalPath || (g.region === market && g.targetService?.href?.includes(entry.canonicalSlug))
  ).slice(0, 3);

  const categoryHubHref =
    market === 'sa'
      ? `/${categorySlug}-in-saudi-arabia`
      : market === 'pk'
        ? `/${categorySlug}-in-pakistan`
        : `/${categorySlug}`;

  // Strictly prevent KSA article & KSA FAQs from leaking onto Pakistan or Global pages
  const localizedBase = market === 'sa' ? base : deepLocalize(base, market);
  const mergedFaqs = market === 'sa' ? base.faqs || [] : override?.localFaqs || [];

  const arPath =
    entry.markets.ar && passesPublishGate(AR_SOLUTIONS[canonicalSlug])
      ? buildServicePath(entry, 'ar')
      : null;

  return {
    ...localizedBase,
    article: market === 'sa' ? base.article : null,
    baseSlug: entry.baseSlug,
    canonicalSlug,
    categorySlug,
    categoryName: cat?.shortName || base.category,
    categoryHubHref,
    market,
    region,
    canonicalPath,
    arPath,
    hreflangMap: getHreflangForService(entry),
    metaTitle: override?.metaTitle || saMetaTitle,
    metaDescription: override?.metaDescription || saMetaDescription,
    eyebrow: override?.eyebrow || `${base.eyebrow} · Saudi Arabia`,
    title: override?.title || saTitle,
    highlight: override?.highlight || base.highlight,
    intro: override?.intro || base.intro,
    localUseCase: override?.localUseCase || saProof.localUseCase,
    localIntegrations: override?.localIntegrations || saProof.localIntegrations,
    engagementModel: override?.engagementModel || saProof.engagementModel,
    complianceNote: override?.complianceNote || saProof.complianceNote,
    faqs: mergedFaqs,
    relatedItems,
    relatedGuides,
  };
}

/**
 * Resolve a live Arabic service page by `(categorySlug, slug)`.
 */
export function resolveArService(categorySlug, slug) {
  const entry = CATALOG_BY_CANONICAL[slug];
  if (!entry || entry.categorySlug !== categorySlug || !entry.markets.ar) return null;

  const ar = AR_SOLUTIONS[slug];
  if (!passesPublishGate(ar)) return null;

  const base = BY_BASE_SLUG[entry.baseSlug];
  const cat = CATEGORY_BY_SLUG[categorySlug];

  const relatedSolutions = (ar.related || [])
    .map((relSlug) => {
      const relEntry = CATALOG_BY_CANONICAL[relSlug];
      const relAr = AR_SOLUTIONS[relSlug];
      if (!relEntry || !relAr) return null;
      return {
        canonicalSlug: relSlug,
        categorySlug: relEntry.categorySlug,
        categoryAr: CATEGORY_BY_SLUG[relEntry.categorySlug]?.arName || '',
        navLabel: relAr.navLabel,
        intro: relAr.intro,
      };
    })
    .filter(Boolean)
    .slice(0, 3);

  const canonicalPath = buildServicePath(entry, 'ar');
  const relatedGuides = AR_GUIDES.filter(
    (g) => g.targetService?.href === canonicalPath || g.targetService?.href?.includes(slug)
  ).slice(0, 3);

  return {
    ...ar,
    canonicalSlug: slug,
    baseSlug: entry.baseSlug,
    categorySlug,
    categoryAr: cat?.arName || '',
    visual: base?.visual || null,
    canonicalPath,
    enPath: buildServicePath(entry, 'sa'),
    hreflangMap: getHreflangForService(entry),
    complianceNote: REGIONS.ar.complianceNote,
    relatedSolutions,
    relatedGuides,
  };
}

/**
 * Services inside a Category Hub for a given market (`global`, `sa`, `pk`, `ar`).
 */
export function getServicesForCategory(categorySlug, market) {
  const items = [];
  for (const entry of CATALOG) {
    if (entry.categorySlug !== categorySlug) continue;

    if (market === 'ar') {
      const ar = AR_SOLUTIONS[entry.canonicalSlug];
      if (!entry.markets.ar || !passesPublishGate(ar)) continue;
      items.push({
        slug: entry.canonicalSlug,
        title: ar.title,
        navLabel: ar.navLabel,
        intro: ar.intro,
        href: buildServicePath(entry, 'ar'),
        categoryName: CATEGORY_BY_SLUG[categorySlug]?.arName || '',
      });
      continue;
    }

    const base = BY_BASE_SLUG[entry.baseSlug];
    if (!base) continue;

    if (market === 'sa' && entry.markets.sa) {
      items.push({
        slug: entry.canonicalSlug,
        title: base.navLabel,
        navLabel: base.navLabel,
        intro: base.intro,
        href: buildServicePath(entry, 'sa'),
        categoryName: CATEGORY_BY_SLUG[categorySlug]?.shortName || base.category,
      });
    } else if (market === 'pk' && entry.markets.pk && passesPublishGate(PK_OVERRIDES[entry.canonicalSlug])) {
      const ov = PK_OVERRIDES[entry.canonicalSlug];
      items.push({
        slug: entry.canonicalSlug,
        title: ov.title,
        navLabel: base.navLabel,
        intro: ov.intro,
        href: buildServicePath(entry, 'pk'),
        categoryName: CATEGORY_BY_SLUG[categorySlug]?.shortName || base.category,
      });
    } else if (market === 'global' && entry.markets.global && passesPublishGate(GLOBAL_NICHE_OVERRIDES[entry.canonicalSlug])) {
      const ov = GLOBAL_NICHE_OVERRIDES[entry.canonicalSlug];
      items.push({
        slug: entry.canonicalSlug,
        title: ov.title,
        navLabel: base.navLabel,
        intro: ov.intro,
        href: buildServicePath(entry, 'global'),
        categoryName: CATEGORY_BY_SLUG[categorySlug]?.shortName || base.category,
      });
    }
  }
  return items;
}

/**
 * Active category hubs for a given market (only categories with ≥1 live service).
 * - SA: 5 hubs
 * - PK: 4 hubs (no infrastructure)
 * - AR: 4 hubs (no infrastructure)
 * - Global: 2 niche hubs (business-applications & enterprise-solutions) -> or all 5 if linking SA fallback?
 *   We strictly return categories with ≥1 live service in that market so zero empty hubs exist!
 */
export function getActiveCategoryHubs(market) {
  return CATEGORIES.map((cat) => {
    const list = getServicesForCategory(cat.slug, market);
    if (!list.length) return null;
    const href =
      market === 'ar'
        ? `/ar/${cat.slug}`
        : market === 'sa'
          ? `/${cat.slug}-in-saudi-arabia`
          : market === 'pk'
            ? `/${cat.slug}-in-pakistan`
            : `/${cat.slug}`;
    return {
      slug: cat.slug,
      name: market === 'ar' ? cat.arName : cat.shortName,
      intro: market === 'ar' ? cat.arIntro : cat.intro,
      count: list.length,
      href,
    };
  }).filter(Boolean);
}

/**
 * All live services to display on a Country Homepage (`/saudi-arabia`, `/pakistan`, `/usa`, `/australia`, `/ar`).
 * For US & AU, surfaces the 6 Global Niche practices cleanly (avoiding thin duplicate US/AU doorway pages).
 */
export function getServicesForMarket(market) {
  const effectiveMarket = market === 'us' || market === 'au' ? 'global' : market;
  return CATEGORIES.flatMap((cat) => getServicesForCategory(cat.slug, effectiveMarket));
}
