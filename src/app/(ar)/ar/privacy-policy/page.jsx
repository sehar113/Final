import ArabicNav from '../../../../components/ui/ArabicNav';
import ArabicFooter from '../../../../components/ui/ArabicFooter';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { RevealSection } from '../../../../components/ui/motion';
import { CONTAINER, Eyebrow } from '../../../../components/ui/primitives';
import { REGIONS } from '../../../../data/regions';
import { SITE_URL } from '../../../../data/site';

export const metadata = {
  title: 'سياسة الخصوصية وحماية البيانات (PDPL) | AbSol',
  description:
    'كيف تجمع شركة Absolute Solutions بالرياض بيانات الاستفسارات وملفات تعريف الارتباط وتحميها وفق نظام حماية البيانات الشخصية السعودي (PDPL).',
  alternates: {
    canonical: `${SITE_URL}/ar/privacy-policy`,
    languages: {
      'x-default': `${SITE_URL}/privacy-policy`,
      en: `${SITE_URL}/privacy-policy`,
      'ar-SA': `${SITE_URL}/ar/privacy-policy`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `${SITE_URL}/ar/privacy-policy`,
    title: 'سياسة الخصوصية وحماية البيانات (PDPL) | AbSol',
    description: 'إشعار الخصوصية وحوكمة البيانات لشركة Absolute Solutions في المملكة العربية السعودية.',
    images: [{ url: '/images/og/og-sa.jpg', width: 1200, height: 630, alt: 'سياسة الخصوصية | Absolute Solutions' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/og-sa.jpg'] },
};

const AR_SECTIONS = [
  {
    h: '1. من نحن',
    p: 'شركة Absolute Solutions هي شركة متخصصة في الأمن السيبراني، مقرها الرئيسي في طريق الملك عبدالله، مخرج 10، الرياض، المملكة العربية السعودية، ومعتمدة وفق ISO/IEC 27001:2022 وISO 9001:2015.',
  },
  {
    h: '2. البيانات التي نجمعها',
    p: 'عند إرسال نموذج تواصل أو طلب عرض سعر أو التواصل عبر البريد الإلكتروني أو واتساب، نجمع فقط البيانات التي تزودنا بها: الاسم الكامل، البريد الإلكتروني للعمل، اسم الشركة، الخدمة المطلوبة، وتفاصيل المشروع.',
  },
  {
    h: '3. الغرض من معالجة البيانات',
    p: 'نستخدم بياناتك حصرياً للرد على استفسارك، وتقديم التقييم الفني والعروض التجارية، وتنسيق العروض التجريبية. لا نبيع أو نؤجر بياناتك الشخصية لأي طرف ثالث.',
  },
  {
    h: '4. ملفات تعريف الارتباط والموافقة',
    p: 'نلتزم بضوابط الموافقة على ملفات تعريف الارتباط (Google Consent Mode v2 وTikTok Consent). تبقى ملفات التحليلات والتسويق معطّلة افتراضياً حتى تختار الموافقة عبر شريط ملفات تعريف الارتباط.',
  },
  {
    h: '5. التوافق مع نظام حماية البيانات الشخصية السعودي (PDPL)',
    p: 'نلتزم بحماية بيانات زوارنا وعملائنا في المملكة بما يدعم متطلبات نظام حماية البيانات الشخصية السعودي (PDPL)، بما في ذلك حقوقك في الوصول إلى بياناتك أو تصحيحها أو طلب حذفها.',
  },
  {
    h: '6. أمن المعلومات ومدة الاحتفاظ',
    p: 'نطبق ضوابط أمن المعلومات المدققة وفق شهادة ISO/IEC 27001:2022، ونحتفظ ببيانات الاستفسارات فقط للمدة اللازمة لخدمة طلبك أو الالتزام بالمتطلبات النظامية.',
  },
];

export default function ArabicPrivacyPolicyPage() {
  const ar = REGIONS.ar;
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
      { '@type': 'ListItem', position: 2, name: 'سياسة الخصوصية', item: `${SITE_URL}/ar/privacy-policy` },
    ],
  };

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <AnalyticsRegion contentGroup="legal" marketRegion="ar" serviceCategory="company" pageLanguage="ar-SA" />
      <ArabicNav contactHref="/ar/contact" enHref="/privacy-policy" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className={`${CONTAINER} max-w-[900px]`}>
            <nav aria-label="مسار التنقل" className="reveal is-in mb-8 text-[13px] text-white/45">
              <a href="/ar" className="hover:text-white">
                الرئيسية
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">سياسة الخصوصية</span>
            </nav>
            <div className="reveal is-in flex flex-wrap items-center gap-3">
              <Eyebrow>الخصوصية وحماية البيانات (PDPL)</Eyebrow>
              <a
                href="/privacy-policy"
                lang="en"
                dir="ltr"
                className="rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-[12px] text-white hover:bg-brand/20"
              >
                Read in English
              </a>
            </div>
            <h1 className="reveal is-in mt-6 text-[clamp(34px,5.2vw,68px)] font-semibold leading-[1.15] text-white">
              سياسة <span className="text-brand">الخصوصية</span>
            </h1>
            <p className="reveal is-in mt-5 max-w-[700px] text-[17px] leading-[1.85] text-white/65">
              كيف تحمي شركة Absolute Solutions بياناتك الشخصية وبيانات الاستفسارات وفق نظام حماية البيانات الشخصية السعودي
              (PDPL) ومعايير ISO/IEC 27001:2022.
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={`${CONTAINER} max-w-[900px] space-y-10`}>
            {AR_SECTIONS.map((s) => (
              <section key={s.h} className="border-b border-ink/[0.08] pb-8 last:border-b-0">
                <h2 className="text-[22px] font-semibold text-ink">{s.h}</h2>
                <p className="mt-3 text-[16px] leading-[1.9] text-ink/75">{s.p}</p>
              </section>
            ))}

            <div className="rounded-2xl bg-paper-2 p-6 text-[14.5px] leading-relaxed text-ink/75">
              <strong className="block text-ink">للتواصل بخصوص الخصوصية والبيانات:</strong>
              {ar.office.fullAddress} ·{' '}
              <a href={`mailto:${ar.email}`} dir="ltr" className="text-brand underline">
                {ar.email}
              </a>{' '}
              ·{' '}
              <a href={ar.phoneHref} dir="ltr" className="text-ink underline">
                {ar.phone}
              </a>
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="/ar/contact" />
    </div>
  );
}
