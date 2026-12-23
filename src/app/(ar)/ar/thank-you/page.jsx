import ArabicNav from '../../../../components/ui/ArabicNav';
import ArabicFooter from '../../../../components/ui/ArabicFooter';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../../components/ui/primitives';
import { REGIONS } from '../../../../data/regions';

// Arabic version of /thank-you. Noindex, nofollow and not in sitemap.xml.
// NOTE: `generate_lead` is NEVER fired on this page: it fires strictly on form submission / WhatsApp click.
export const metadata = {
  title: 'شكراً لك: تم استلام طلبك | Absolute Solutions',
  description: 'شكراً لتواصلك مع Absolute Solutions. سيرد عليك فريقنا قريباً.',
  robots: { index: false, follow: false },
};

export default function ArabicThankYouPage() {
  const ar = REGIONS.ar;
  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <ArabicNav contactHref="/ar/contact" enHref="/thank-you" />
      <main className="spotlight pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className={`${CONTAINER} max-w-[780px] text-center`}>
          <Eyebrow>تم استلام طلبك</Eyebrow>
          <h1 className="mt-7 text-[clamp(32px,5.4vw,64px)] font-semibold leading-[1.25] text-white">
            شكراً لتواصلك مع <span className="text-brand">Absolute Solutions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.9] text-white/65">
            وصلت تفاصيل طلبك إلى فريقنا. نسعى إلى الرد على طلبات الرياض خلال ساعتي عمل (الأحد إلى الخميس).
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="/ar" className={BTN_PRIMARY}>
              العودة إلى الصفحة الرئيسية
            </a>
            <a href="/ar/about" className={BTN_GREY}>
              تعرّف على الشركة
            </a>
          </div>

          <div className="mt-12 rounded-[28px] border border-white/[0.08] bg-ink-2 p-7 text-start sm:p-9">
            <p className="text-[13px] font-semibold text-brand-soft">هل تحتاج إلى رد عاجل؟</p>
            <p className="mt-2 text-[15.5px] leading-[1.9] text-white/75">
              اتصل بمقرنا الرئيسي في الرياض على{' '}
              <a href={ar.phoneHref} dir="ltr" className="inline-block text-white underline hover:text-brand-soft">
                {ar.phone}
              </a>{' '}
              أو راسلنا على{' '}
              <a href={`mailto:${ar.email}`} dir="ltr" className="inline-block text-white underline hover:text-brand-soft">
                {ar.email}
              </a>
            </p>
          </div>
        </div>
      </main>
      <ArabicFooter contactHref="/ar/contact" />
    </div>
  );
}
