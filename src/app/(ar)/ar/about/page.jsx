import ArabicNav from '../../../../components/ui/ArabicNav';
import ArabicFooter from '../../../../components/ui/ArabicFooter';
import ContactForm from '../../../../components/ui/ContactForm';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import CertificateGallery from '../../../../components/ui/CertificateGallery';
import { RevealSection } from '../../../../components/ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../../components/ui/primitives';
import { REGIONS } from '../../../../data/regions';
import { SITE_URL } from '../../../../data/site';

export const metadata = {
  title: 'من نحن: شركة أمن سيبراني بالرياض منذ 2003 | AbSol',
  description:
    'تعرف على Absolute Solutions في الرياض: أكثر من 23 عاماً في الأمن السيبراني واختبار الاختراق ومراكز العمليات الأمنية، بشهادتي ISO/IEC 27001:2022 و ISO 9001:2015.',
  alternates: {
    canonical: `${SITE_URL}/ar/about`,
    languages: {
      'x-default': `${SITE_URL}/about`,
      en: `${SITE_URL}/about`,
      'ar-SA': `${SITE_URL}/ar/about`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `${SITE_URL}/ar/about`,
    title: 'من نحن: شركة Absolute Solutions في الرياض',
    description: 'أكثر من 23 عاماً من الخبرة في الأمن السيبراني واختبار الاختراق ومراكز العمليات الأمنية في المملكة العربية السعودية.',
    images: [{ url: '/images/og/og-sa.jpg', width: 1200, height: 630, alt: 'عن شركة Absolute Solutions بالرياض' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-sa.jpg'] },
};

const AR_STATS = [
  { value: '+23', label: 'عاماً في بناء وتشغيل الأنظمة المؤسسية منذ 2003' },
  { value: '+54', label: 'مهندساً ومستشاراً في البرمجة والأمن السيبراني' },
  { value: '+375', label: 'مشروعاً مؤسسياً ناجحاً في المملكة والعالم' },
  { value: 'ISO', label: 'معتمدون وفق ISO/IEC 27001:2022 و ISO 9001:2015' },
];

export default function ArabicAboutPage() {
  const ar = REGIONS.ar;

  const localBusinessLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'من نحن | Absolute Solutions بالرياض',
        url: `${SITE_URL}/ar/about`,
        inLanguage: 'ar-SA',
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
          { '@type': 'ListItem', position: 2, name: 'من نحن', item: `${SITE_URL}/ar/about` },
        ],
      },
      {
        '@type': 'LocalBusiness',
        name: ar.office.name,
        url: `${SITE_URL}/ar/about`,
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
    ],
  };

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }} />
      <AnalyticsRegion contentGroup="about" marketRegion="ar" serviceCategory="company" pageLanguage="ar-SA" />
      <ArabicNav contactHref="#contact" enHref="/about" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <nav aria-label="مسار التنقل" className="reveal mb-8 text-[13px] text-white/45">
              <a href="/ar" className="hover:text-white">
                الرئيسية
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">من نحن</span>
            </nav>

            <div className="reveal">
              <Eyebrow>المقر الرئيسي بالرياض · منذ 2003</Eyebrow>
            </div>
            <h1 className="reveal mx-auto mt-7 max-w-[980px] text-[clamp(34px,5.8vw,78px)] font-semibold leading-[1.15] text-white">
              شريكك الموثوق في <span className="text-brand">الأمن السيبراني</span> بالمملكة العربية السعودية
            </h1>
            <p className="reveal mx-auto mt-6 max-w-[740px] text-[17px] leading-[1.85] text-white/65">
              تأسست Absolute Solutions في مدينة الرياض عام 2003، ونقدّم اليوم خدمات اختبار الاختراق وتقييم الثغرات (VAPT)، وإدارة مراكز
              العمليات الأمنية (SOC)، والامتثال لضوابط NCA ECC، إلى جانب حلول الذكاء الاصطناعي والبرمجيات الآمنة وفق أعلى معايير أمن المعلومات.
            </p>
            <div className="reveal mt-9 flex flex-wrap justify-center gap-3">
              <a href="#contact" className={BTN_PRIMARY}>
                تحدث مع فريق الرياض
              </a>
              <a href="/vapt" className={BTN_GREY}>
                تقييم واختبار الأمن
              </a>
            </div>

            <div className="mt-16 grid gap-3 text-right sm:grid-cols-2 lg:grid-cols-4">
              {AR_STATS.map((st) => (
                <div key={st.label} className="rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7">
                  <p className="text-[clamp(30px,3.6vw,48px)] font-semibold text-white">{st.value}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-24 text-ink sm:py-32">
          <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center`}>
            <div>
              <Eyebrow tone="light">عن الشركة والاعتمادات</Eyebrow>
              <h2 className="mt-6 text-[clamp(28px,3.6vw,46px)] font-semibold leading-[1.2] text-ink">
                أكثر من عقدين من التنفيذ الميداني في الرياض وجدة والدمام
              </h2>
              <p className="mt-5 text-[16px] leading-[1.9] text-ink/75">
                نجمع بين الخبرة الهندسية العميقة والفهم الدقيق للمتطلبات التشغيلية والتنظيمية في السوق السعودي. نعمل عن قرب مع
                فرق تقنية المعلومات والمالية والأمن السيبراني لتسليم أنظمة مستقرة قابلة للتوسع مع دعم فني مباشر من مكتبنا في
                طريق الملك عبدالله بالرياض.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-paper-2 p-6">
                  <p className="text-[12px] font-semibold text-brand" dir="ltr">
                    ISO/IEC 27001:2022
                  </p>
                  <h3 className="mt-2 text-[18px] font-semibold text-ink">أمن المعلومات</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink/70">
                    إجراءات مدققة دولياً لحماية البيانات وإدارة المخاطر وأمن البرمجيات في جميع المشاريع.
                  </p>
                </div>
                <div className="rounded-2xl bg-paper-2 p-6">
                  <p className="text-[12px] font-semibold text-brand" dir="ltr">
                    ISO 9001:2015
                  </p>
                  <h3 className="mt-2 text-[18px] font-semibold text-ink">إدارة الجودة</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink/70">
                    منهجية تطوير واختبار وتوثيق معتمدة لضمان جودة التسليم واستمرارية الدعم بعد الإطلاق.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-white">
              <img
                src={ar.office.img}
                alt={ar.office.name}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-[13px] font-semibold text-brand">{ar.office.name}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/75">{ar.office.fullAddress}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-[14px] font-medium">
                  <a href={ar.phoneHref} dir="ltr" className="text-ink hover:text-brand">
                    {ar.phone}
                  </a>
                  <a href={`mailto:${ar.email}`} dir="ltr" className="text-ink/75 hover:text-brand">
                    {ar.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={`${CONTAINER} mt-16`}>
            <CertificateGallery lang="ar" tone="light" />
          </div>
        </RevealSection>


        <RevealSection id="contact" className="py-20 sm:py-28">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>تواصل معنا</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.8vw,50px)] font-semibold leading-[1.18] text-white">
                  جاهزون لمناقشة مشروعك القادم في <span className="text-brand">المملكة</span>؟
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.85] text-white/65">{ar.complianceNote}</p>
              </div>
              <ContactForm regionId="ar" subject="استفسار صفحة من نحن: الرياض" />
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="#contact" />
    </div>
  );
}
