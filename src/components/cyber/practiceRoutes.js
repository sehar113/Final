import { SITE_URL } from '../../data/site';

/* Shared metadata + JSON-LD builders for the AI and Software Development routes. */

const OG = '/images/og/og-global.jpg';

export function hubMetadata(hub) {
  const url = `${SITE_URL}${hub.path}`;
  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    keywords: hub.keywords,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: hub.metaTitle, description: hub.metaDescription, images: [{ url: OG, width: 1200, height: 630, alt: `${hub.label} — Absolute Solutions` }] },
    twitter: { card: 'summary_large_image', images: [OG] },
  };
}

export function hubJsonLd(hub, pages) {
  const url = `${SITE_URL}${hub.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${hub.label} Services`,
        url,
        description: hub.metaDescription,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: pages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.navLabel, url: `${url}/${p.slug}` })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: hub.label, item: url },
        ],
      },
      { '@type': 'FAQPage', mainEntity: hub.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

export function pageMetadata(hub, page) {
  const url = `${SITE_URL}${hub.path}/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: page.metaTitle, description: page.metaDescription, images: [{ url: OG, width: 1200, height: 630, alt: `${page.navLabel} — Absolute Solutions` }] },
    twitter: { card: 'summary_large_image', images: [OG] },
  };
}

export function pageJsonLd(hub, page) {
  const url = `${SITE_URL}${hub.path}/${page.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.navLabel,
        serviceType: page.navLabel,
        description: page.metaDescription,
        url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: ['SA', 'PK', 'US', 'AU', 'GB'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: page.navLabel,
          itemListElement: page.covers.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, description: c.desc, url: `${url}#${c.id}` } })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: hub.label, item: `${SITE_URL}${hub.path}` },
          { '@type': 'ListItem', position: 3, name: page.navLabel, item: url },
        ],
      },
      { '@type': 'FAQPage', mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
