import ArabicNav from '../../../components/ui/ArabicNav';
import ArabicFooter from '../../../components/ui/ArabicFooter';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../components/ui/primitives';

/** 404 page for Arabic addresses. The English one is src/app/global-not-found.jsx. */
export default function ArabicNotFound() {
  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <ArabicNav contactHref="/ar/contact" enHref="/" />
      <main className="spotlight pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className={`${CONTAINER} max-w-[780px] text-center`}>
          <Eyebrow>خطأ 404</Eyebrow>
          <h1 className="mt-7 text-[clamp(32px,5.4vw,64px)] font-semibold leading-[1.25] text-white">
            الصفحة <span className="text-brand">غير موجودة</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.9] text-white/65">
            ربما تم نقل الصفحة أو أن العنوان غير صحيح. يمكنك العودة إلى الصفحة الرئيسية أو التواصل معنا.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="/ar" className={BTN_PRIMARY}>
              العودة إلى الصفحة الرئيسية
            </a>
            <a href="/ar/contact" className={BTN_GREY}>
              تواصل معنا
            </a>
          </div>
        </div>
      </main>
      <ArabicFooter contactHref="/ar/contact" />
    </div>
  );
}
