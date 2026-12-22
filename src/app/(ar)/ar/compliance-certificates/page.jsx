import ArabicNav from '../../../../components/ui/ArabicNav';
import ArabicFooter from '../../../../components/ui/ArabicFooter';
import CertificateGallery from '../../../../components/ui/CertificateGallery';
import ContactForm from '../../../../components/ui/ContactForm';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../../components/ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../../components/ui/primitives';
import { REGIONS } from '../../../../data/regions';
import { SITE_URL } from '../../../../data/site';

export const metadata = {
  title: 'شهادات الامتثال والاعتماد (ISO 27001 و ISO 9001) | AbSol',
  description:
    'استعرض شهادات الاعتماد الدولية لشركة Absolute Solutions في الرياض: شهادة أمن المعلومات ISO/IEC 27001:2022 وشهادة الجودة ISO 9001:2015 المعتمدة من GIC و IAS.',
  alternates: {
    canonical: `${SITE_URL}/ar/compliance-certificates`,
    languages: {
      'x-default': `${SITE_URL}/compliance-certificates`,
      en: `${SITE_URL}/compliance-certificates`,
      'ar-SA': `${SITE_URL}/ar/compliance-certificates`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `${SITE_URL}/ar/compliance-certificates`,
    title: 'شهادات الامتثال والاعتماد الدولي | AbSol',
    description: 'شهادات ISO/IEC 27001:2022 و ISO 9001:2015 المعتمدة دولياً لشركة Absolute Solutions في الرياض.',
    images: [{ url: '/images/og/og-iso.jpg', width: 1200, height: 630, alt: 'شهادات ISO 27001 و ISO 9001 | Absolute Solutions' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-iso.jpg'] },
};

const AR_FRAMEWORKS = [
  {
    name: 'دعم ضوابط الأمن السيبراني (NCA ECC)',
    desc: 'معمارية الأنظمة وضوابط الصلاحيات وسجلات التدقيق ومنصة رابتور آي مصممة لمساعدة الجهات في المملكة على رفع الجاهزية وفق الضوابط الأساسية للأمن السيبراني.',
  },
  {
    name: 'اختبار الاختراق وتقييم الثغرات (VAPT)',
    desc: 'تقارير اختبار اختراق للتطبيقات والشبكات وواجهات API والسحابة مع إعادة الاختبار وشهادة VAPT، كدليل يطلبه المدققون والجهات التنظيمية.',
  },
  {
    name: 'حوكمة القطاع المالي والبنكي (ساما)',
    desc: 'سجلات تدقيق غير قابلة للتعديل، صلاحيات مزدوجة، ومراقبة مكافحة غسل الأموال والتقارير التنظيمية المصممة لدعم متطلبات المؤسسات المالية.',
  },
  {
    name: 'خصوصية البيانات (PDPL) وتوطين الاستضافة',
    desc: 'تشفير البيانات أثناء التخزين والنقل مع خيارات الاستضافة المحلية داخل مراكز البيانات في السعودية بما يدعم نظام حماية البيانات الشخصية.',
  },
];

export default function ArabicComplianceCertificatesPage() {
  const ar = REGIONS.ar;
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
      { '@type': 'ListItem', position: 2, name: 'من نحن', item: `${SITE_URL}/ar/about` },
      { '@type': 'ListItem', position: 3, name: 'شهادات الامتثال والاعتماد', item: `${SITE_URL}/ar/compliance-certificates` },
    ],
  };

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <AnalyticsRegion contentGroup="compliance" marketRegion="ar" serviceCategory="company" pageLanguage="ar-SA" />
      <ArabicNav contactHref="/ar/contact" enHref="/compliance-certificates" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <nav aria-label="مسار التنقل" className="reveal is-in mb-8 text-[13px] text-white/45">
              <a href="/ar" className="hover:text-white">
                الرئيسية
              </a>
              <span className="mx-2">/</span>
              <a href="/ar/about" className="hover:text-white">
                من نحن
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">شهادات الامتثال والاعتماد</span>
            </nav>

            <div className="reveal is-in">
              <Eyebrow>شهادات ISO المعتمدة دولياً · GIC / IAS</Eyebrow>
            </div>
            <h1 className="reveal is-in mx-auto mt-7 max-w-[960px] text-[clamp(34px,5.6vw,74px)] font-semibold leading-[1.15] text-white">
              شهادات الامتثال <span className="text-brand">والاعتماد الدولي</span>
            </h1>
            <p className="reveal is-in mx-auto mt-6 max-w-[720px] text-[17px] leading-[1.85] text-white/65">
              تحمل شركة Absolute Solutions شهادتي ISO/IEC 27001:2022 لإدارة أمن المعلومات وISO 9001:2015 لإدارة الجودة
              بإشراف جهة الاعتماد الدولية GIC / IAS. اضغط على أي شهادة لعرضها بالحجم الكامل.
            </p>
            <div className="reveal is-in mt-9 flex flex-wrap justify-center gap-3">
              <a href="/ar/contact" className={BTN_PRIMARY}>
                طلب ملف التأهيل والامتثال
              </a>
              <a href="/compliance-certificates" lang="en" dir="ltr" className={BTN_GREY}>
                View in English
              </a>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="pb-24 pt-4 sm:pb-32">
          <div className={CONTAINER}>
            <CertificateGallery lang="ar" tone="dark" />
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-24">
          <div className={CONTAINER}>
            <div className="max-w-[760px]">
              <Eyebrow tone="light">التوافق التنظيمي في المملكة</Eyebrow>
              <h2 className="mt-5 text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.2] text-ink">
                أنظمة مصممة لدعم متطلبات البيئات التنظيمية
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.85] text-ink/70">
                إلى جانب شهادتي ISO/IEC 27001:2022 وISO 9001:2015 المعتمدتين دولياً، نطوّر أنظمتنا لمساعدة الجهات في
                السعودية على تحقيق التوافق التقني مع اللوائح الوطنية.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {AR_FRAMEWORKS.map((f) => (
                <article key={f.name} className="rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-7">
                  <h3 className="text-[19px] font-semibold text-ink">{f.name}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.8] text-ink/70">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection id="contact" className="pb-16 pt-4">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>تأهيل الموردين</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.8vw,48px)] font-semibold leading-[1.2] text-white">
                  هل تحتاج نسخ الشهادات لملف <span className="text-brand">المشتريات والتأهيل</span>؟
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.85] text-white/65">{ar.complianceNote}</p>
              </div>
              <ContactForm regionId="ar" subject="طلب نسخ شهادات ISO وملف التأهيل" />
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="/ar/contact" />
    </div>
  );
}
