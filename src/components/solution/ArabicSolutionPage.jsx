import React from 'react';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import LeadTrackLink from '../ui/LeadTrackLink';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { REGIONS } from '../../data/regions';
import SolutionVisual from './SolutionVisual';

function Check({ light = false }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${
        light ? 'bg-brand/10 text-brand' : 'bg-brand text-white'
      }`}
    >
      ✓
    </span>
  );
}

/**
 * Clean RTL Arabic service page template for /ar/{category}/{slug}.
 * Matches the dark/paper/brand-red editorial design system with zero bloated animations.
 */
export default function ArabicSolutionPage({ solution, relatedSolutions = [], relatedGuides = [] }) {
  const region = REGIONS.ar;
  const waHref = `https://wa.me/${region.whatsapp}?text=${encodeURIComponent(
    `السلام عليكم فريق Absolute Solutions، أرغب في الاستفسار عن ${solution.navLabel || solution.title}.`
  )}`;

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="service"
        marketRegion="ar"
        serviceCategory={solution.categorySlug}
        pageLanguage="ar-SA"
      />
      <ArabicNav contactHref="#contact" enHref={solution.enPath || '/saudi-arabia'} />

      <main>
        {/* Hero */}
        <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className={`${CONTAINER} relative`}>
            <nav aria-label="مسار التنقل" className="reveal mb-8 text-center text-[13px] text-white/50">
              <a href="/ar" className="hover:text-white">
                الرئيسية
              </a>
              <span className="mx-2">/</span>
              <a href={`/ar/${solution.categorySlug}`} className="hover:text-white">
                {solution.categoryAr}
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/80">{solution.navLabel}</span>
            </nav>

            <div className="text-center">
              <div className="reveal">
                <Eyebrow>{solution.eyebrow}</Eyebrow>
              </div>
              <h1
                className="reveal mx-auto mt-7 max-w-[1000px] text-[clamp(34px,5.6vw,74px)] font-semibold leading-[1.16] text-white"
                style={{ '--d': '80ms' }}
              >
                {solution.title}
              </h1>
              <p
                className="reveal mx-auto mt-6 max-w-[740px] text-[17px] leading-[1.85] text-white/70 sm:text-[18.5px]"
                style={{ '--d': '150ms' }}
              >
                {solution.intro}
              </p>
              <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '220ms' }}>
                <LeadTrackLink
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  method="whatsapp_click"
                  regionId="ar"
                  serviceName={solution.canonicalSlug}
                  className={BTN_PRIMARY}
                >
                  {region.primaryCtaLabel}
                </LeadTrackLink>
                <a href="#contact" className={BTN_GREY}>
                  {region.secondaryCtaLabel}
                </a>
              </div>
              <p className="reveal mt-4 text-[13px] text-white/50" style={{ '--d': '260ms' }}>
                {region.responsePromise}
              </p>

              {solution.badges?.length > 0 && (
                <ul className="reveal mx-auto mt-10 flex max-w-[900px] flex-wrap justify-center gap-2" style={{ '--d': '300ms' }}>
                  {solution.badges.map((b, i) => (
                    <li
                      key={b}
                      className={`rounded-full px-4 py-2 text-[13px] font-medium ${
                        i === 0
                          ? 'bg-brand text-white'
                          : i === 1
                            ? 'bg-white text-ink'
                            : 'border border-white/12 bg-white/[0.04] text-white/85'
                      }`}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {solution.visual && (
              <div dir="ltr" className="reveal mx-auto mt-16 max-w-[1060px]" style={{ '--d': '340ms' }}>
                <SolutionVisual s={solution} />
              </div>
            )}

            {solution.stats?.length > 0 && (
              <div className={`mt-6 grid gap-3 sm:grid-cols-2 ${solution.stats.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                {solution.stats.map((st, i) => (
                  <div
                    key={st.label}
                    className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
                    style={{ '--d': `${i * 70}ms` }}
                  >
                    <p className="text-[clamp(28px,3.2vw,44px)] font-semibold leading-none text-white">{st.value}</p>
                    <p className="mt-3 text-[14px] leading-relaxed text-white/60">{st.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </RevealSection>

        {/* Overview */}
        {solution.overview && (
          <RevealSection className="bg-paper py-24 text-ink sm:py-32">
            <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
              <div>
                <div className="reveal">
                  <Eyebrow tone="light">نظرة عامة</Eyebrow>
                </div>
                <h2 className="reveal mt-6 text-[clamp(28px,3.6vw,48px)] font-semibold leading-[1.22]" style={{ '--d': '80ms' }}>
                  {solution.overview.heading}
                </h2>
                <div className="reveal mt-6 space-y-5 text-[16.5px] leading-[1.9] text-ink/75" style={{ '--d': '150ms' }}>
                  {solution.overview.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </div>
              {solution.overview.glance?.length > 0 && (
                <div className="reveal self-start rounded-[var(--radius-card)] bg-paper-2 p-8 sm:p-10" style={{ '--d': '180ms' }}>
                  <p className="text-[12.5px] font-semibold text-ink/50">أبرز المزايا</p>
                  <ul className="mt-6 space-y-4">
                    {solution.overview.glance.map((g) => (
                      <li key={g} className="flex gap-3 text-[15.5px] leading-[1.65] text-ink/85">
                        <Check light />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </RevealSection>
        )}

        {/* Features */}
        {solution.features?.length > 0 && (
          <RevealSection className="py-24 sm:py-32">
            <div className={CONTAINER}>
              <div className="max-w-[780px]">
                <Eyebrow>المزايا والقدرات</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.8vw,50px)] font-semibold leading-[1.2] text-white">
                  {solution.featuresHeading || 'كل ما تحتاجه مؤسستك في منصة واحدة'}
                </h2>
              </div>
              <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {solution.features.map((f, i) => (
                  <article
                    key={f.title}
                    className={`reveal flex flex-col rounded-[var(--radius-card)] border p-8 transition-colors duration-300 ${
                      i === 0 ? 'border-brand/40 bg-brand/[0.08]' : 'border-white/[0.08] bg-ink-2 hover:border-white/20'
                    }`}
                    style={{ '--d': `${(i % 3) * 70}ms` }}
                  >
                    <span className="text-[13px] text-white/40">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-5 text-[21px] font-semibold leading-[1.35] text-white">{f.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-[1.8] text-white/65">{f.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Flow */}
        {solution.flow?.steps?.length > 0 && (
          <RevealSection className="pb-24 sm:pb-32">
            <div className={CONTAINER}>
              <div className="max-w-[780px]">
                <Eyebrow>آلية العمل</Eyebrow>
                <h2 className="mt-5 text-[clamp(26px,3.6vw,46px)] font-semibold leading-[1.2] text-white">
                  {solution.flow.heading}
                </h2>
              </div>
              <ol
                className={`mt-12 grid gap-4 sm:grid-cols-2 ${
                  solution.flow.steps.length >= 5
                    ? 'lg:grid-cols-5'
                    : solution.flow.steps.length === 4
                      ? 'lg:grid-cols-4'
                      : 'lg:grid-cols-3'
                }`}
              >
                {solution.flow.steps.map((st, i) => (
                  <li
                    key={st.title}
                    className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
                    style={{ '--d': `${i * 70}ms` }}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold ${
                        i === solution.flow.steps.length - 1 ? 'bg-brand text-white' : 'bg-white/[0.08] text-white'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-7 text-[19px] font-semibold leading-[1.35] text-white">{st.title}</h3>
                    {st.desc && <p className="mt-2 text-[14px] leading-[1.75] text-white/60">{st.desc}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </RevealSection>
        )}

        {/* Local Saudi Use Case, Integrations & Engagement Model */}
        <RevealSection className="bg-paper py-24 text-ink sm:py-32">
          <div className={CONTAINER}>
            <div className="max-w-[780px]">
              <Eyebrow tone="light">التطبيق العملي في المملكة</Eyebrow>
              <h2 className="mt-6 text-[clamp(28px,3.6vw,48px)] font-semibold leading-[1.22] text-ink">
                سيناريو التطبيق، التكاملات ونموذج التعاقد في السعودية
              </h2>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {solution.localUseCase && (
                <article className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8">
                  <p className="text-[12.5px] font-semibold text-brand">حالة استخدام في السعودية</p>
                  <h3 className="mt-3 text-[20px] font-semibold leading-[1.35] text-ink">
                    {solution.localUseCase.heading || solution.localUseCase.sector}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-ink/75">{solution.localUseCase.scenario}</p>
                  <div className="mt-5 rounded-2xl bg-white p-4 text-[14.5px] leading-[1.7] text-ink/85">
                    <strong className="block text-ink">النتيجة التشغيلية:</strong>
                    {solution.localUseCase.outcome}
                  </div>
                </article>
              )}

              {solution.localIntegrations?.length > 0 && (
                <article className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8" style={{ '--d': '80ms' }}>
                  <p className="text-[12.5px] font-semibold text-brand">التكامل مع الأنظمة المحلية</p>
                  <h3 className="mt-3 text-[20px] font-semibold text-ink">تكامل سلس مع بيئة عملك</h3>
                  <ul className="mt-5 space-y-3">
                    {solution.localIntegrations.map((item) => (
                      <li key={item} className="flex gap-3 text-[14.5px] leading-[1.65] text-ink/80">
                        <Check light />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {solution.engagementModel && (
                <article className="reveal rounded-[var(--radius-card)] bg-ink p-8 text-white" style={{ '--d': '160ms' }}>
                  <p className="text-[12.5px] font-semibold text-brand-soft">نموذج التنفيذ والدعم</p>
                  <h3 className="mt-3 text-[20px] font-semibold text-white">
                    {solution.engagementModel.heading || 'تسليم محلي من فريق الرياض'}
                  </h3>
                  <dl className="mt-5 space-y-4 text-[14.5px]">
                    <div>
                      <dt className="text-white/50">أسلوب التنفيذ</dt>
                      <dd className="mt-1 leading-relaxed text-white/90">{solution.engagementModel.delivery}</dd>
                    </div>
                    <div>
                      <dt className="text-white/50">ساعات الدعم الفني</dt>
                      <dd className="mt-1 leading-relaxed text-white/90">{solution.engagementModel.supportHours}</dd>
                    </div>
                    {(solution.engagementModel.pricingModel || solution.engagementModel.commercialModel) && (
                      <div>
                        <dt className="text-white/50">النموذج التجاري</dt>
                        <dd className="mt-1 leading-relaxed text-white/90">
                          {solution.engagementModel.pricingModel || solution.engagementModel.commercialModel}
                        </dd>
                      </div>
                    )}
                  </dl>
                </article>
              )}
            </div>

            <div className="mt-8 rounded-2xl border border-ink/10 bg-white px-6 py-4 text-[13.5px] leading-relaxed text-ink/70">
              {solution.complianceNote || region.complianceNote}
            </div>
          </div>
        </RevealSection>

        {/* Related Arabic Guides */}
        {relatedGuides.length > 0 && (
          <RevealSection className="py-20 sm:py-24">
            <div className={CONTAINER}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow>أدلة ومراجع تقنية</Eyebrow>
                  <h2 className="mt-4 text-[clamp(26px,3.2vw,40px)] font-semibold text-white">
                    مقالات وأدلة مرتبطة بهذه الخدمة
                  </h2>
                </div>
                <a href="/ar/guides" className="text-[14.5px] font-medium text-brand-soft hover:text-white">
                  تصفح جميع الأدلة ←
                </a>
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {relatedGuides.map((g) => (
                  <a
                    key={g.slug}
                    href={`/ar/guides/${g.slug}`}
                    className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
                  >
                    <div>
                      <p className="text-[12px] font-medium text-brand-soft">{g.readingTime}</p>
                      <h3 className="mt-3 text-[19px] font-semibold leading-[1.4] text-white">{g.title}</h3>
                      <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.75] text-white/60">{g.shortAnswer}</p>
                    </div>
                    <span className="mt-6 text-[13.5px] font-medium text-white group-hover:text-brand-soft">
                      اقرأ الدليل الكامل ←
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* FAQs */}
        {solution.faqs?.length > 0 && (
          <RevealSection id="faq" className="bg-paper py-24 text-ink sm:py-32">
            <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Eyebrow tone="light">الأسئلة الشائعة</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,3.4vw,46px)] font-semibold leading-[1.2] text-ink">
                  إجابات واضحة قبل بدء المشروع
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.8] text-ink/65">
                  هل لديك سؤال إضافي؟ فريقنا الهندسي في الرياض جاهز لمساعدتك.
                </p>
              </div>
              <div className="space-y-3">
                {solution.faqs.map((f, i) => (
                  <details
                    key={f.q}
                    className="group rounded-[22px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:px-8"
                    {...(i === 0 ? { open: true } : {})}
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-semibold leading-[1.5] [&::-webkit-details-marker]:hidden">
                      <span>{f.q}</span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-[15px] leading-[1.85] text-ink/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Related Arabic Services */}
        {relatedSolutions.length > 0 && (
          <RevealSection className="py-20 sm:py-28">
            <div className={CONTAINER}>
              <Eyebrow>حلول أخرى من Absolute Solutions</Eyebrow>
              <h2 className="mt-5 text-[clamp(26px,3.4vw,44px)] font-semibold text-white">أنظمة مكملة لعملك</h2>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {relatedSolutions.map((r) => (
                  <a
                    key={r.canonicalSlug}
                    href={`/ar/${r.categorySlug}/${r.canonicalSlug}`}
                    className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
                  >
                    <div>
                      <p className="text-[12px] font-medium text-brand-soft">{r.categoryAr}</p>
                      <h3 className="mt-3 text-[20px] font-semibold leading-[1.35] text-white">{r.navLabel}</h3>
                      <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.75] text-white/60">{r.intro}</p>
                    </div>
                    <span className="mt-6 text-[14px] font-medium text-white group-hover:text-brand-soft">
                      استكشف النظام ←
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Contact */}
        <RevealSection id="contact" className="pb-12 pt-8">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
              <div>
                <Eyebrow>تقييم وعرض تجريبي مجاني</Eyebrow>
                <h2 className="mt-6 text-[clamp(28px,4vw,52px)] font-semibold leading-[1.18] text-white">
                  تحدث مع فريقنا حول <span className="text-brand">{solution.navLabel}</span>
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.85] text-white/65">
                  شاركنا متطلبات مؤسستك وسيقوم مهندسونا في مكتب الرياض بالرد عليك خلال ساعتي عمل بتقييم مبدئي وخطوات التنفيذ.
                </p>
                <div className="mt-8 space-y-2 text-[15px]">
                  <p className="text-white/60">{region.office.fullAddress}</p>
                  <a href={`mailto:${region.email}`} dir="ltr" className="inline-block text-white hover:text-brand-soft">
                    {region.email}
                  </a>
                  <br />
                  <a href={region.phoneHref} dir="ltr" className="inline-block text-white/75 hover:text-white">
                    {region.phone}
                  </a>
                </div>
              </div>
              <ContactForm
                regionId="ar"
                subject={`${solution.navLabel} — استفسار عربي`}
                defaultService={solution.navLabel}
              />
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="#contact" />
    </div>
  );
}
