import ArabicNav from '../../../../components/ui/ArabicNav';
import ArabicFooter from '../../../../components/ui/ArabicFooter';
import ContactForm from '../../../../components/ui/ContactForm';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../../components/ui/motion';
import { CONTAINER, Eyebrow } from '../../../../components/ui/primitives';
import { REGIONS } from '../../../../data/regions';
import { SITE_URL } from '../../../../data/site';

export const metadata = {
  title: 'تواصل معنا: المقر الرئيسي بالرياض | Absolute Solutions',
  description:
    'تواصل مع فريق Absolute Solutions في الرياض لطلب عرض سعر لاختبار الاختراق (VAPT)، أو مركز العمليات الأمنية (SOC)، أو تقييم الامتثال، أو حلول الذكاء الاصطناعي.',
  alternates: {
    canonical: `${SITE_URL}/ar/contact`,
    languages: {
      'x-default': `${SITE_URL}/contact`,
      en: `${SITE_URL}/contact`,
      'ar-SA': `${SITE_URL}/ar/contact`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `${SITE_URL}/ar/contact`,
    title: 'تواصل مع Absolute Solutions في الرياض',
    description: 'فريقنا الهندسي في الرياض يرد خلال ساعتي عمل بتقييم وخارطة طريق واضحة.',
    images: [{ url: '/images/og/og-sa.jpg', width: 1200, height: 630, alt: 'تواصل مع Absolute Solutions بالرياض' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-sa.jpg'] },
};

const AR_STEPS = [
  {
    num: '01',
    title: 'تقييم فني أولي خلال ساعتي عمل',
    desc: 'يراجع مستشار الأمن السيبراني في مكتب الرياض متطلباتك وأنظمتك الحالية (التطبيقات والشبكات والسحابة) لتحديد نطاق الاختبار أو الخدمة الأنسب.',
  },
  {
    num: '02',
    title: 'عرض تجريبي مباشر لنظامك المطلوب',
    desc: 'نقدّم جلسة عملية باللغتين العربية والإنجليزية تستعرض الشاشات والتقارير وسيناريوهات التكامل داخل بيئة عمل مشابهة لمؤسستك.',
  },
  {
    num: '03',
    title: 'عرض فني ومالي واضح بمراحل تسليم',
    desc: 'تستلم خطة تنفيذ زمنية واضحة تشمل خيارات الاستضافة داخل المملكة، التدريب الميداني، واتفاقيات مستوى الخدمة (SLA).',
  },
];

export default function ArabicContactPage() {
  const ar = REGIONS.ar;
  const contactLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'تواصل مع Absolute Solutions في الرياض',
        url: `${SITE_URL}/ar/contact`,
        inLanguage: 'ar-SA',
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
          { '@type': 'ListItem', position: 2, name: 'تواصل معنا', item: `${SITE_URL}/ar/contact` },
        ],
      },
    ],
  };

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }} />
      <AnalyticsRegion contentGroup="contact" marketRegion="ar" serviceCategory="contact" pageLanguage="ar-SA" />
      <ArabicNav contactHref="/ar/contact" enHref="/contact" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className={`${CONTAINER} relative`}>
            <nav aria-label="مسار التنقل" className="reveal is-in mb-8 text-center text-[13px] text-white/45">
              <a href="/ar" className="hover:text-white">
                الرئيسية
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">تواصل معنا</span>
            </nav>

            <div className="text-center">
              <div className="reveal is-in">
                <Eyebrow>المقر الرئيسي بالرياض · المملكة العربية السعودية</Eyebrow>
              </div>
              <h1 className="reveal is-in mx-auto mt-7 max-w-[920px] text-[clamp(34px,5.6vw,74px)] font-semibold leading-[1.16] text-white">
                تواصل مع فريقنا الهندسي في <span className="text-brand">الرياض</span>
              </h1>
              <p className="reveal is-in mx-auto mt-6 max-w-[700px] text-[17px] leading-[1.85] text-white/65">
                شاركنا متطلبات مؤسستك وسيتواصل معك مهندسونا خلال ساعتي عمل (الأحد إلى الخميس) لعرض تجريبي وتقييم مبدئي مجاني.
              </p>
            </div>

            <div className="mt-14 grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:p-16">
              <div>
                <Eyebrow>بيانات التواصل المباشر</Eyebrow>
                <h2 className="mt-6 text-[26px] font-semibold text-white">{ar.office.name}</h2>
                <p className="mt-3 text-[15px] leading-[1.85] text-white/65">{ar.office.fullAddress}</p>
                <div className="mt-6 space-y-2 text-[15.5px]">
                  <a href={`mailto:${ar.email}`} dir="ltr" className="inline-block text-white hover:text-brand-soft">
                    {ar.email}
                  </a>
                  <br />
                  <a href={ar.phoneHref} dir="ltr" className="inline-block text-white/80 hover:text-white">
                    {ar.phone}
                  </a>
                </div>
                <p className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-[13.5px] leading-relaxed text-white/65">
                  {ar.complianceNote}
                </p>
              </div>

              <ContactForm regionId="ar" subject="استفسار من صفحة تواصل معنا: الرياض" />
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-24">
          <div className={CONTAINER}>
            <Eyebrow tone="light">ماذا يحدث بعد إرسال طلبك؟</Eyebrow>
            <h2 className="mt-5 text-[clamp(26px,3.4vw,42px)] font-semibold text-ink">
              خطوات واضحة من أول تواصل حتى الإطلاق
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {AR_STEPS.map((st) => (
                <article key={st.num} className="rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-7">
                  <span className="text-[13px] font-semibold text-brand">{st.num}</span>
                  <h3 className="mt-3 text-[19px] font-semibold text-ink">{st.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.8] text-ink/70">{st.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="/ar/contact" />
    </div>
  );
}
