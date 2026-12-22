import SiteNav from '../../components/ui/SiteNav';
import SiteFooter from '../../components/ui/SiteFooter';
import HomeHero from '../../components/home/HomeHero';
import { Stats } from '../../components/home/HomeStory';
import { ServicesOverview, AssessmentSection, SocSection, IndustriesStrip, ComplianceStrip } from '../../components/home/HomeFocus';
import { Clients, Certificates, Reviews, Offices, Contact } from '../../components/home/HomeProof';
import FaqSection from '../../components/ui/FaqSection';
import AnalyticsRegion from '../../components/ui/AnalyticsRegion';
import { HOME_FAQS } from '../../data/homepage';
import { seoFor } from '../../data/seo';
import { SITE_URL } from '../../data/site';

const SEO = seoFor('/');

export const metadata = {
  title: SEO.metaTitle,
  description: SEO.metaDescription,
  keywords: [SEO.focusKeyword, ...SEO.secondary],
  alternates: {
    canonical: SITE_URL,
    languages: {
      'x-default': SITE_URL,
      en: SITE_URL,
      'ar-SA': `${SITE_URL}/ar`,
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: SEO.metaTitle,
    description: SEO.metaDescription,
    images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: 'Absolute Solutions | Cybersecurity, VAPT & SOC Services' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion contentGroup="home" marketRegion="global" serviceCategory="home" pageLanguage="en" />
      <SiteNav contactHref="#contact" regionId="global" />
      <main>
        {/* Dec 2026: Cybersecurity services overview · VAPT · SOC Management · Industries · Compliance */}
        <HomeHero />
        <ServicesOverview />
        <AssessmentSection />
        <SocSection />
        <IndustriesStrip />
        <ComplianceStrip />
        <Stats />
        <Clients />
        <Certificates />
        <Reviews />
        <Offices />
        <FaqSection title="Absolute Solutions" faqs={HOME_FAQS} contactHref="#contact" />
        <Contact />
      </main>
      <SiteFooter contactHref="#contact" regionId="global" />
    </div>
  );
}
