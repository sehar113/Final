import SiteNav from '../../../components/ui/SiteNav';
import SiteFooter from '../../../components/ui/SiteFooter';
import CertificateGallery from '../../../components/ui/CertificateGallery';
import ContactForm from '../../../components/ui/ContactForm';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../components/ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../components/ui/primitives';
import { SITE_URL, MAIN_PHONE, MAIN_PHONE_HREF, SALES_EMAIL } from '../../../data/site';

export const metadata = {
  title: 'ISO 27001 & ISO 9001 Compliance Certificates | AbSol',
  description:
    'Verify Absolute Solutions ISO/IEC 27001:2022 Information Security and ISO 9001:2015 Quality Management certificates accredited by GIC / IAS (MSCB-108).',
  alternates: {
    canonical: `${SITE_URL}/compliance-certificates`,
    languages: {
      'x-default': `${SITE_URL}/compliance-certificates`,
      en: `${SITE_URL}/compliance-certificates`,
      'ar-SA': `${SITE_URL}/ar/compliance-certificates`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/compliance-certificates`,
    title: 'ISO 27001 & ISO 9001 Compliance Certificates | AbSol',
    description:
      'Independently audited ISO/IEC 27001:2022 and ISO 9001:2015 certificates issued to Absolute Solutions Riyadh HQ.',
    images: [{ url: '/images/og/og-iso.jpg', width: 1200, height: 630, alt: 'Absolute Solutions ISO 27001 & ISO 9001 Certificates' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-iso.jpg'] },
};

const FRAMEWORKS = [
  {
    name: 'NCA ECC & CCC Support',
    desc: 'Architecture, access controls, logging and Raptor Eye SIEM/SOAR tooling designed to help Saudi organisations align with NCA Essential Cybersecurity Controls.',
  },
  {
    name: 'VAPT & Penetration Testing Evidence',
    desc: 'Executive and technical VAPT reports, re-testing and a VAPT certificate for web, mobile, network, API and cloud: the testing evidence auditors and regulators ask for.',
  },
  {
    name: 'SAMA & Banking Governance',
    desc: 'Audit trails, maker-checker approvals, AML monitoring and regulatory reporting engineered to support Saudi Central Bank and financial-sector requirements.',
  },
  {
    name: 'PDPL, CCPA & APP Privacy',
    desc: 'Role-based data governance, encryption at rest and in transit, and local Saudi data-residency hosting options supporting regional privacy laws.',
  },
];

export default function ComplianceCertificatesPage() {
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
      { '@type': 'ListItem', position: 3, name: 'Compliance Certificates', item: `${SITE_URL}/compliance-certificates` },
    ],
  };

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <AnalyticsRegion
        contentGroup="compliance"
        marketRegion="global"
        serviceCategory="company"
        pageLanguage="en"
      />
      <SiteNav contactHref="/contact" regionId="global" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <nav aria-label="Breadcrumb" className="reveal is-in mb-8 text-[13px] text-white/45">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <span className="mx-2">/</span>
              <a href="/about" className="hover:text-white">
                About
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">Compliance Certificates</span>
            </nav>

            <div className="reveal is-in">
              <Eyebrow>Verified ISO Certifications · GIC / IAS MSCB-108</Eyebrow>
            </div>
            <h1
              className="reveal is-in mx-auto mt-7 max-w-[1000px] text-[clamp(38px,6vw,84px)] font-medium leading-[1.04] text-white"
              style={{ '--d': '80ms' }}
            >
              Compliance &amp; <span className="text-brand">ISO Certificates</span>
            </h1>
            <p
              className="reveal is-in mx-auto mt-6 max-w-[740px] text-[17px] leading-[1.72] text-white/65 sm:text-[18.5px]"
              style={{ '--d': '150ms' }}
            >
              Absolute Solutions holds independently audited ISO/IEC 27001:2022 Information Security and ISO 9001:2015
              Quality Management certifications covering software engineering, cybersecurity, QA testing and enterprise
              support. Click any certificate below to inspect full details.
            </p>
            <div className="reveal is-in mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '200ms' }}>
              <a href="/contact" className={BTN_PRIMARY}>
                Request vendor compliance pack
              </a>
              <a href="/ar/compliance-certificates" lang="ar" dir="rtl" className={BTN_GREY}>
                عرض الشهادات بالعربية
              </a>
            </div>
          </div>
        </RevealSection>

        {/* Interactive Certificate Gallery */}
        <RevealSection className="pb-24 pt-4 sm:pb-32">
          <div className={CONTAINER}>
            <CertificateGallery lang="en" tone="dark" />
          </div>
        </RevealSection>

        {/* Regional Regulatory Alignment (accurate "supports / aligns with" wording) */}
        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={CONTAINER}>
            <div className="max-w-[760px]">
              <Eyebrow tone="light">Regulatory alignment</Eyebrow>
              <h2 className="mt-5 text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.12] text-ink">
                Built to support regulated enterprise environments
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-ink/65">
                Alongside our certified ISO/IEC 27001:2022 and ISO 9001:2015 management systems, our platforms and
                engineering processes are designed to help clients meet regional regulatory mandates.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {FRAMEWORKS.map((f) => (
                <article key={f.name} className="rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-8">
                  <h3 className="text-[21px] font-medium text-ink">{f.name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink/70">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Procurement / Vendor Pack Contact */}
        <RevealSection id="contact" className="py-20 sm:py-28">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>Vendor due diligence</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.1] text-white">
                  Need our ISO certificates or <span className="text-brand">security questionnaire</span>?
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-white/60">
                  Our Riyadh compliance and delivery team provides signed PDF copies, Statement of Applicability
                  summaries and vendor onboarding documentation upon request.
                </p>
                <div className="mt-8 space-y-2 text-[15px]">
                  <a href={`mailto:${SALES_EMAIL}`} className="block text-white hover:text-brand-soft">
                    {SALES_EMAIL}
                  </a>
                  <a href={MAIN_PHONE_HREF} className="block text-white/70 hover:text-white">
                    {MAIN_PHONE}
                  </a>
                </div>
              </div>
              <ContactForm regionId="sa" subject="Compliance & ISO Certificate Verification Request" />
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter contactHref="/contact" regionId="global" />
    </div>
  );
}
