import { MapPin, Mail, Phone } from 'lucide-react';
import SiteNav from '../../../components/ui/SiteNav';
import SiteFooter from '../../../components/ui/SiteFooter';
import ContactForm from '../../../components/ui/ContactForm';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../components/ui/motion';
import { CONTAINER, Eyebrow } from '../../../components/ui/primitives';
import { OFFICES, SITE_URL, MAIN_PHONE, MAIN_PHONE_HREF, SALES_EMAIL } from '../../../data/site';
import { ALL_SERVICE_LABELS, QUOTE_HREF } from '../../../data/services';

export const metadata = {
  title: 'Request a Consultation: VAPT, SOC & Cybersecurity | AbSol',
  description:
    'Request a cybersecurity consultation: security assessment & testing (VAPT), SOC services, GRC, DFIR or the Raptor Eye platform. ISO 27001 certified, Riyadh HQ since 2003.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      'x-default': `${SITE_URL}/contact`,
      en: `${SITE_URL}/contact`,
      'ar-SA': `${SITE_URL}/ar/contact`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/contact`,
    title: 'Contact Absolute Solutions | Riyadh HQ & Global Offices',
    description: 'Speak with our solution architects in Riyadh, Lahore, USA or Australia.',
    images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: 'Contact Absolute Solutions' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
};

export default function ContactPage() {
  const contactLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact Absolute Solutions',
        url: `${SITE_URL}/contact`,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }} />
      <AnalyticsRegion contentGroup="contact" marketRegion="global" serviceCategory="contact" pageLanguage="en" />
      <SiteNav contactHref="#quote" regionId="global" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div className={`${CONTAINER} relative`}>
            <nav aria-label="Breadcrumb" className="reveal is-in mb-8 text-center text-[13px] text-white/45">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">Contact</span>
            </nav>

            <div className="text-center">
              <div className="reveal is-in">
                <Eyebrow>Request a Consultation · Riyadh HQ &amp; Global Desks</Eyebrow>
              </div>
              <h1 className="reveal is-in mx-auto mt-7 max-w-[960px] text-[clamp(38px,6vw,84px)] font-medium leading-[1.04] text-white">
                Tell us what you need <span className="text-brand">secured</span>
              </h1>
              <p className="reveal is-in mx-auto mt-6 max-w-[700px] text-[17px] leading-[1.72] text-white/65">
                Share your scope: a security assessment, SOC monitoring, a compliance programme or the Raptor Eye platform. Our Riyadh and
                Lahore teams reply within 2 business hours; US and Australian desks respond within 1 business day.
              </p>
            </div>

            <div id="quote" className="mt-14 grid scroll-mt-28 gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:p-16">
              <div>
                <Eyebrow>Direct channels</Eyebrow>
                <h2 className="mt-6 text-[clamp(26px,3.2vw,42px)] font-medium leading-[1.12] text-white">
                  Prefer email or a direct call?
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-white/60">
                  Reach our headquarters directly or choose your closest regional office below.
                </p>
                <div className="mt-8 space-y-3 text-[15.5px]">
                  <a href={`mailto:${SALES_EMAIL}`} className="flex items-center gap-3 text-white hover:text-brand-soft">
                    <Mail size={16} className="text-brand" />
                    <span>{SALES_EMAIL}</span>
                  </a>
                  <a href={MAIN_PHONE_HREF} className="flex items-center gap-3 text-white/80 hover:text-white">
                    <Phone size={16} className="text-brand" />
                    <span>{MAIN_PHONE}</span>
                  </a>
                </div>
              </div>

              <ContactForm regionId="sa" subject="Quote request" services={ALL_SERVICE_LABELS} />
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={CONTAINER}>
            <Eyebrow tone="light">Our locations</Eyebrow>
            <h2 className="mt-5 text-[clamp(28px,3.6vw,46px)] font-medium leading-[1.12] text-ink">
              Four offices across four time zones
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICES.map((o) => (
                <article key={o.country} className="rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-6">
                  <p className="text-[18px] font-medium text-ink">{o.country}</p>
                  <p className="mt-1 text-[13px] font-medium text-brand">{o.role}</p>
                  <p className="mt-3 flex items-start gap-2 text-[13.5px] leading-relaxed text-ink/65">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-ink/40" />
                    <span>{o.address}</span>
                  </p>
                  <a href={o.phoneHref} className="mt-4 block text-[13.5px] font-medium text-ink hover:text-brand">
                    {o.phone}
                  </a>
                  <a href={`mailto:${o.email}`} className="mt-1 block text-[13.5px] text-ink/70 hover:text-brand">
                    {o.email}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter contactHref={QUOTE_HREF} regionId="global" />
    </div>
  );
}
