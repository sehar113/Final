import SiteNav from '../../../components/ui/SiteNav';
import SiteFooter from '../../../components/ui/SiteFooter';
import FaqSection from '../../../components/ui/FaqSection';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { AboutHero, AboutStory, AboutMissionVision, AboutIso, AboutPractices, AboutValues } from '../../../components/about/AboutView';
import { Stats } from '../../../components/home/HomeStory';
import { Certificates, Offices, Contact } from '../../../components/home/HomeProof';
import { ABOUT } from '../../../data/about';
import { seoFor } from '../../../data/seo';
import { SITE_URL } from '../../../data/site';

const SEO = seoFor('/about');

export const metadata = {
  title: SEO.metaTitle,
  description: SEO.metaDescription,
  keywords: [SEO.focusKeyword, ...SEO.secondary],
  alternates: {
    canonical: `${SITE_URL}/about`,
    languages: {
      'x-default': `${SITE_URL}/about`,
      en: `${SITE_URL}/about`,
      'ar-SA': `${SITE_URL}/ar/about`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/about`,
    title: SEO.metaTitle,
    description: SEO.metaDescription,
    images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: 'About Absolute Solutions' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
};

const aboutLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      name: SEO.metaTitle,
      description: SEO.metaDescription,
      url: `${SITE_URL}/about`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
      ],
    },
  ],
};

export default function AboutRoutePage() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }} />
      <AnalyticsRegion contentGroup="about" marketRegion="global" serviceCategory="company" pageLanguage="en" />
      <SiteNav contactHref="#contact" regionId="global" />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutMissionVision />
        <AboutPractices />
        <Stats />
        <AboutValues />
        <AboutIso />
        <Certificates />
        <Offices />
        <FaqSection title="About Absolute Solutions" faqs={ABOUT.faqs} contactHref="#contact" />
        <Contact />
      </main>
      <SiteFooter contactHref="#contact" regionId="global" />
    </div>
  );
}
