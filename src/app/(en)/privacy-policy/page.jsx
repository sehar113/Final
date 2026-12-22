import SiteNav from '../../../components/ui/SiteNav';
import SiteFooter from '../../../components/ui/SiteFooter';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../components/ui/motion';
import { CONTAINER, Eyebrow } from '../../../components/ui/primitives';
import { SITE_URL, SALES_EMAIL, MAIN_PHONE, MAIN_PHONE_HREF } from '../../../data/site';

export const metadata = {
  title: 'Privacy Policy (PDPL, CCPA & APP) | AbSol',
  description:
    'How Absolute Solutions collects, uses and protects enquiry and cookie data in alignment with Saudi PDPL, US CCPA and Australian Privacy Principles (APP).',
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
    languages: {
      'x-default': `${SITE_URL}/privacy-policy`,
      en: `${SITE_URL}/privacy-policy`,
      'ar-SA': `${SITE_URL}/ar/privacy-policy`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/privacy-policy`,
    title: 'Privacy Policy (PDPL, CCPA & APP) | AbSol',
    description: 'Privacy notice and cookie governance for Absolute Solutions across Saudi Arabia, Pakistan, USA and Australia.',
    images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: 'Absolute Solutions Privacy Policy' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
};

const SECTIONS = [
  {
    h: '1. Who we are',
    p: 'Absolute Solutions ("AbSol", "we", "us") is an ISO/IEC 27001:2022 and ISO 9001:2015 certified cybersecurity company headquartered at King Abdullah Road, Exit 10, P.O. Box 7021, Riyadh 12482, Saudi Arabia, with an engineering center in Lahore, Pakistan and regional contact offices in the United States and Australia.',
  },
  {
    h: '2. Information we collect',
    p: 'When you submit an enquiry form, request a technical demo or contact us via email, phone or WhatsApp, we collect only the details you choose to provide: full name, work email address, company name, service of interest, project requirements and optional campaign attribution parameters (UTM tags and landing page URL).',
  },
  {
    h: '3. How we use your information',
    p: 'We use your enquiry details strictly to respond to your request, prepare technical scoping or proposals, schedule demonstrations and provide requested compliance documentation. We do not sell, rent or trade personal information to third-party data brokers.',
  },
  {
    h: '4. Cookies, analytics and consent',
    p: 'We operate Google Consent Mode v2 and TikTok Pixel consent controls. Analytics and advertising storage remain denied by default until you click "Accept" on our cookie banner. You can change your preference at any time by clearing site storage in your browser.',
  },
  {
    h: '5. Regional privacy frameworks (PDPL, CCPA & APP)',
    p: 'For visitors in Saudi Arabia, we process personal data in alignment with the Saudi Personal Data Protection Law (PDPL). For visitors in the United States and Australia, we respect applicable access, correction and deletion rights under the California Consumer Privacy Act (CCPA) and the Australian Privacy Principles (APP).',
  },
  {
    h: '6. Data security and retention',
    p: 'Our internal security practices are audited under ISO/IEC 27001:2022. Enquiry records are retained only for as long as needed to support active business discussions, client delivery or legal recordkeeping obligations.',
  },
  {
    h: '7. Your rights & privacy contact',
    p: `You may request access to, correction of, or deletion of your personal data at any time by emailing ${SALES_EMAIL} or calling ${MAIN_PHONE}. We verify identity before fulfilling requests and respond within statutory timeframes.`,
  },
];

export default function PrivacyPolicyPage() {
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy` },
    ],
  };

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <AnalyticsRegion contentGroup="legal" marketRegion="global" serviceCategory="company" pageLanguage="en" />
      <SiteNav contactHref="/contact" regionId="global" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className={`${CONTAINER} max-w-[900px]`}>
            <nav aria-label="Breadcrumb" className="reveal is-in mb-8 text-[13px] text-white/45">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">Privacy Policy</span>
            </nav>
            <div className="reveal is-in flex flex-wrap items-center gap-3">
              <Eyebrow>Privacy &amp; Data Protection</Eyebrow>
              <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-[12px] text-white/70">
                Last updated: December 2026
              </span>
              <a
                href="/ar/privacy-policy"
                lang="ar"
                dir="rtl"
                className="rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-[12px] text-white hover:bg-brand/20"
              >
                اقرأ بالعربية
              </a>
            </div>
            <h1 className="reveal is-in mt-6 text-[clamp(36px,5.5vw,72px)] font-medium leading-[1.06] text-white">
              Privacy <span className="text-brand">Policy</span>
            </h1>
            <p className="reveal is-in mt-5 max-w-[700px] text-[17px] leading-[1.75] text-white/65">
              How Absolute Solutions protects personal and business enquiry data across Saudi Arabia (PDPL), Pakistan,
              the United States (CCPA) and Australia (APP).
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={`${CONTAINER} max-w-[900px] space-y-10`}>
            {SECTIONS.map((s) => (
              <section key={s.h} className="border-b border-ink/[0.08] pb-8 last:border-b-0">
                <h2 className="text-[24px] font-medium text-ink">{s.h}</h2>
                <p className="mt-3 text-[16px] leading-[1.8] text-ink/75">{s.p}</p>
              </section>
            ))}

            <div className="rounded-2xl bg-paper-2 p-6 text-[14.5px] leading-relaxed text-ink/75">
              <strong className="block text-ink">Privacy Contact | Absolute Solutions</strong>
              King Abdullah Road, Exit 10, P.O. Box 7021, Code 12482, Riyadh, Saudi Arabia ·{' '}
              <a href={`mailto:${SALES_EMAIL}`} className="text-brand underline">
                {SALES_EMAIL}
              </a>{' '}
              ·{' '}
              <a href={MAIN_PHONE_HREF} className="text-ink underline">
                {MAIN_PHONE}
              </a>
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter contactHref="/contact" regionId="global" />
    </div>
  );
}
