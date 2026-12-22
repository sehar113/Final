import { SITE_URL } from '../../data/site';

/* Shared metadata + JSON-LD builders for hub and detail routes. */

const OG = '/images/og/og-global.jpg';
const faqLd = (faqs) => (faqs?.length ? [{ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []);

export function meta({ path, title, description, keywords, alt, image = OG }) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, images: [{ url: image, width: 1200, height: 630, alt: alt || title }] },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}

/** Hub page: CollectionPage + ItemList + BreadcrumbList + FAQPage. */
export function hubLd({ path, name, description, items, faqs }) {
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name,
        url,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: `${SITE_URL}${it.path}` })) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
      ...faqLd(faqs),
    ],
  };
}

/** Detail page: Service (or Product) + BreadcrumbList + FAQPage. */
export function detailLd({ path, name, description, parent, offers = [], faqs, type = 'Service', audience }) {
  const url = `${SITE_URL}${path}`;
  const main =
    type === 'SoftwareApplication'
      ? { '@type': 'SoftwareApplication', '@id': `${url}#product`, name, description, url, applicationCategory: 'SecurityApplication', operatingSystem: 'Web', publisher: { '@id': `${SITE_URL}/#organization` } }
      : {
          '@type': 'Service',
          '@id': `${url}#service`,
          name,
          serviceType: name,
          description,
          url,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['SA', 'PK', 'US', 'AU', 'GB'],
          ...(audience ? { audience: { '@type': 'Audience', audienceType: audience } } : {}),
          ...(offers.length
            ? { hasOfferCatalog: { '@type': 'OfferCatalog', name, itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })) } }
            : {}),
        };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      main,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          ...(parent ? [{ '@type': 'ListItem', position: 2, name: parent.name, item: `${SITE_URL}${parent.path}` }] : []),
          { '@type': 'ListItem', position: parent ? 3 : 2, name, item: url },
        ],
      },
      ...faqLd(faqs),
    ],
  };
}

/** Blog article: BlogPosting + BreadcrumbList + FAQPage. */
export function articleLd({ post, parent, image }) {
  const url = `${SITE_URL}${post.path}`;
  const org = { '@id': `${SITE_URL}/#organization` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        image: `${SITE_URL}${image}`,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        articleSection: post.category,
        keywords: post.keywords.join(', '),
        inLanguage: 'en',
        mainEntityOfPage: url,
        author: org,
        publisher: org,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: parent.name, item: `${SITE_URL}${parent.path}` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...faqLd(post.faqs),
    ],
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
