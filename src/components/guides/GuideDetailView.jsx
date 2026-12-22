import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { getRegion } from '../../data/regions';

/**
 * Clean Content Hub detail view for /guides/[slug] and /ar/guides/[slug].
 * Built for E-E-A-T, AI Overviews (short-answer box), and service conversion.
 */
export default function GuideDetailView({ guide, relatedGuides = [], lang = 'en' }) {
  const isAr = lang === 'ar';
  const region = getRegion(isAr ? 'ar' : guide.region || 'global');
  const altHref = isAr
    ? guide.hasEnglish
      ? `/guides/${guide.slug}`
      : '/guides'
    : guide.hasArabic
      ? `/ar/guides/${guide.slug}`
      : null;

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="guide"
        marketRegion={region.id}
        serviceCategory="guides"
        pageLanguage={isAr ? 'ar-SA' : 'en'}
      />
      {isAr ? (
        <ArabicNav contactHref="#contact" enHref={altHref || '/guides'} />
      ) : (
        <SiteNav contactHref="#contact" regionId={region.id} />
      )}

      <main>
        {/* Guide Hero */}
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className={`${CONTAINER} relative max-w-[960px]`}>
            <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="reveal mb-8 text-[13px] text-white/45">
              <a href={isAr ? '/ar' : '/'} className="hover:text-white">
                {isAr ? 'الرئيسية' : 'Home'}
              </a>
              <span className="mx-2">/</span>
              <a href={isAr ? '/ar/guides' : '/guides'} className="hover:text-white">
                {isAr ? 'الأدلة التقنية' : 'Guides'}
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">{guide.type}</span>
            </nav>

            <div className="reveal flex flex-wrap items-center gap-2.5">
              <Eyebrow>{guide.type}</Eyebrow>
              {guide.updated && (
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-white/70">
                  {isAr ? `آخر تحديث: ${guide.updated}` : `Last updated: ${guide.updated}`}
                </span>
              )}
              {altHref && (
                <a
                  href={altHref}
                  className="rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-brand/20"
                >
                  {isAr ? 'Read in English' : 'اقرأ بالعربية'}
                </a>
              )}
            </div>

            <h1
              className="reveal mt-6 text-[clamp(32px,5vw,64px)] font-medium leading-[1.12] text-white"
              style={{ '--d': '80ms' }}
            >
              {guide.title}
            </h1>

            {/* Short Answer Box (AI Overviews & Executive Summary) */}
            <div
              className="reveal mt-8 rounded-[24px] border border-brand/35 bg-brand/[0.08] p-6 sm:p-8"
              style={{ '--d': '140ms' }}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
                {isAr ? 'الخلاصة السريعة' : 'Short answer'}
              </p>
              <p className="mt-2.5 text-[16px] leading-[1.8] text-white/90 sm:text-[17px]">{guide.shortAnswer}</p>
            </div>

            {/* Author Bio + Regulator Note */}
            {guide.author && (
              <div
                className="reveal mt-6 flex flex-col justify-between gap-4 rounded-[22px] border border-white/[0.08] bg-ink-2 p-5 sm:flex-row sm:items-center sm:p-6"
                style={{ '--d': '180ms' }}
              >
                <div>
                  <p className="text-[15px] font-medium text-white">{guide.author.name}</p>
                  <p className="text-[13px] text-brand-soft">{guide.author.role}</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">{guide.author.bio}</p>
                </div>
                {guide.targetService && (
                  <a href={guide.targetService.href} className={`${BTN_PRIMARY} shrink-0 text-[14px]`}>
                    {isAr ? 'عرض الخدمة المرتبطة' : 'Explore service'}
                  </a>
                )}
              </div>
            )}

            {guide.reviewedRegulator && (
              <p className="reveal mt-4 text-[12.5px] leading-relaxed text-white/55" style={{ '--d': '200ms' }}>
                {guide.reviewedRegulator}
              </p>
            )}
          </div>
        </RevealSection>

        {/* Checklist & Body */}
        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={`${CONTAINER} max-w-[960px]`}>
            {guide.checklist?.length > 0 && (
              <div className="reveal rounded-[28px] border border-ink/10 bg-paper-2 p-7 sm:p-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">
                  {isAr ? 'قائمة التحقق العملية' : 'Actionable checklist'}
                </p>
                <h2 className="mt-2 text-[24px] font-medium text-ink sm:text-[28px]">
                  {isAr ? 'الخطوات الأساسية للتنفيذ' : 'Key steps before you deploy'}
                </h2>
                <ol className="mt-6 space-y-3.5">
                  {guide.checklist.map((item, idx) => (
                    <li key={item} className="flex gap-3.5 text-[15.5px] leading-[1.7] text-ink/85">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-white">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Structured Guide Sections */}
            <article className="mt-14 space-y-12">
              {guide.sections?.map((sec) => (
                <section key={sec.h} className="reveal">
                  <h2 className="text-[clamp(24px,3vw,34px)] font-medium leading-[1.2] text-ink">{sec.h}</h2>
                  <p className="mt-4 text-[16.5px] leading-[1.85] text-ink/75">{sec.p}</p>
                  {sec.list?.length > 0 && (
                    <ul className="mt-5 space-y-2.5 rounded-2xl bg-paper-2 p-6">
                      {sec.list.map((li) => (
                        <li key={li} className="flex gap-3 text-[15px] leading-[1.7] text-ink/80">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>

            {/* Target Service Conversion Banner */}
            {guide.targetService && (
              <div className="reveal mt-16 flex flex-col justify-between gap-6 rounded-[28px] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-10">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
                    {isAr ? 'الخدمة المرتبطة بهذا الدليل' : 'Need engineering support?'}
                  </p>
                  <h3 className="mt-2 text-[24px] font-medium text-white">{guide.targetService.label}</h3>
                  <p className="mt-2 max-w-[520px] text-[14.5px] leading-relaxed text-white/65">
                    {isAr
                      ? 'استكشف قدرات النظام الكاملة، التكاملات المحلية في السعودية، وخيارات التنفيذ مع فريقنا.'
                      : 'Explore the full platform architecture, local integrations, delivery model and request a tailored walkthrough.'}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <a href={guide.targetService.href} className={BTN_PRIMARY}>
                    {isAr ? 'استكشف الخدمة' : 'View service page'}
                  </a>
                  <a href="#contact" className={BTN_GREY}>
                    {isAr ? 'اطلب استشارة' : 'Talk to an expert'}
                  </a>
                </div>
              </div>
            )}

            {/* FAQs */}
            {guide.faqs?.length > 0 && (
              <div className="mt-16 border-t border-ink/10 pt-14">
                <Eyebrow tone="light">{isAr ? 'الأسئلة الشائعة' : 'Frequently asked questions'}</Eyebrow>
                <div className="mt-7 space-y-3">
                  {guide.faqs.map((f, i) => (
                    <details
                      key={f.q}
                      className="group rounded-[20px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.3)]"
                      {...(i === 0 ? { open: true } : {})}
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-medium leading-[1.45] [&::-webkit-details-marker]:hidden">
                        <span>{f.q}</span>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[15px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3.5 text-[15px] leading-[1.8] text-ink/70">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </RevealSection>

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <RevealSection className="py-20">
            <div className={CONTAINER}>
              <h2 className="text-[28px] font-medium text-white">
                {isAr ? 'أدلة أخرى قد تهمك' : 'More guides from Absolute Solutions'}
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {relatedGuides.map((rg) => (
                  <a
                    key={rg.slug}
                    href={isAr ? `/ar/guides/${rg.slug}` : `/guides/${rg.slug}`}
                    className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
                  >
                    <div>
                      <p className="text-[12px] font-medium text-brand-soft">{rg.type}</p>
                      <h3 className="mt-3 text-[18px] font-medium leading-[1.35] text-white">{rg.title}</h3>
                    </div>
                    <span className="mt-5 text-[13.5px] font-medium text-white group-hover:text-brand-soft">
                      {isAr ? 'اقرأ الدليل ←' : 'Read guide →'}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Contact / Lead Magnet Form */}
        <RevealSection id="contact" className="pb-12 pt-6">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>{isAr ? 'استشارة فنية مجانية' : 'Speak with our engineers'}</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.12] text-white">
                  {isAr
                    ? 'هل ترغب بتطبيق خطوات هذا الدليل في مؤسستك؟'
                    : 'Ready to implement this architecture?'}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-white/60">
                  {isAr
                    ? 'تواصل مع فريقنا في الرياض للحصول على جلسة تقييم مجانية وخارطة طريق مخصصة لمشروعك.'
                    : 'Request a technical walkthrough with our engineering team and receive a tailored scoping assessment.'}
                </p>
              </div>
              <ContactForm
                regionId={region.id}
                subject={`Guide enquiry: ${guide.title}`}
                defaultService={guide.targetService?.label || ''}
              />
            </div>
          </div>
        </RevealSection>
      </main>

      {isAr ? <ArabicFooter contactHref="#contact" /> : <SiteFooter contactHref="#contact" regionId={region.id} />}
    </div>
  );
}
