import ArabicHome from '../../../components/arabic/ArabicHome';
import { REGIONS } from '../../../data/regions';
import { AR_HOME } from '../../../data/arabic';
import { SITE_URL } from '../../../data/site';

export const metadata = {
  title: AR_HOME.metaTitle,
  description: AR_HOME.metaDescription,
  keywords: ['شركة أمن سيبراني في الرياض', 'اختبار الاختراق', 'تقييم الثغرات', 'مركز العمليات الأمنية', 'NCA ECC', 'VAPT السعودية'],
  alternates: {
    canonical: `${SITE_URL}/ar`,
    languages: {
      'x-default': SITE_URL,
      en: SITE_URL,
      'ar-SA': `${SITE_URL}/ar`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `${SITE_URL}/ar`,
    title: AR_HOME.metaTitle,
    description: AR_HOME.metaDescription,
    images: [{ url: '/images/og/og-sa.jpg', width: 1200, height: 630, alt: 'Absolute Solutions | الأمن السيبراني في الرياض' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-sa.jpg'] },
};

export default function ArabicHomePage() {
  const ar = REGIONS.ar;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: AR_HOME.metaTitle,
        url: `${SITE_URL}/ar`,
        inLanguage: 'ar-SA',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'LocalBusiness',
        name: ar.office.name,
        url: `${SITE_URL}/ar`,
        telephone: ar.phone,
        email: ar.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: ar.office.streetAddress,
          postalCode: ar.office.postalCode,
          addressLocality: ar.office.addressLocality,
          addressCountry: ar.office.addressCountry,
        },
        areaServed: ['SA'],
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        inLanguage: 'ar-SA',
        mainEntity: AR_HOME.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ArabicHome />
    </>
  );
}
