import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import LeadTrackLink from '../ui/LeadTrackLink';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { getRegion } from '../../data/regions';

/**
 * Clean Category Hub page for EN (Global / SA / PK) and AR (/ar/{category}).
 */
export default function CategoryHubPage({
  category,
  regionId = 'global',
  services = [],
  guides = [],
  alternateEnHref = '/saudi-arabia',
}) {
  const region = getRegion(regionId);
  const isAr = region.dir === 'rtl';
  const homeHref = isAr ? '/ar' : region.slug ? `/${region.slug}` : '/';
  const homeLabel = isAr ? 'الرئيسية' : region.slug ? region.name : 'Home';
  const catTitle = isAr
    ? `${category.arName} في السعودية`
    : region.id === 'global'
      ? category.name
      : `${category.name} ${region.inPhrase}`;
  const catIntro = isAr ? category.arIntro : category.intro;

  const waHref = `https://wa.me/${region.whatsapp}?text=${encodeURIComponent(region.whatsappText)}`;

  return (
    <div dir={region.dir} className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="category_hub"
        marketRegion={region.id}
        serviceCategory={category.slug}
        pageLanguage={region.locale}
      />
      {isAr ? (
        <ArabicNav contactHref="#contact" enHref={alternateEnHref} />
      ) : (
        <SiteNav contactHref="#contact" regionId={region.id} />
      )}

      <main>
        {/* Hero */}
        <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="reveal mb-8 text-[13px] text-white/45">
              <a href={homeHref} className="hover:text-white">
                {homeLabel}
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">{isAr ? category.arName : category.shortName}</span>
            </nav>

            <div className="reveal">
              <Eyebrow>{isAr ? category.arEyebrow : `${category.eyebrow} · ${region.name}`}</Eyebrow>
            </div>
            <h1
              className="reveal mx-auto mt-7 max-w-[1000px] text-[clamp(36px,5.8vw,84px)] font-medium leading-[1.06] text-white"
              style={{ '--d': '80ms' }}
            >
              {catTitle}
            </h1>
            <p
              className="reveal mx-auto mt-6 max-w-[740px] text-[17px] leading-[1.75] text-white/65 sm:text-[18.5px]"
              style={{ '--d': '150ms' }}
            >
              {catIntro}
            </p>
            <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '220ms' }}>
              {region.ctaMode === 'whatsapp' ? (
                <>
                  <LeadTrackLink
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    method="whatsapp_click"
                    regionId={region.id}
                    serviceName={`hub:${category.slug}`}
                    className={BTN_PRIMARY}
                  >
                    {region.primaryCtaLabel}
                  </LeadTrackLink>
                  <a href="#contact" className={BTN_GREY}>
                    {region.secondaryCtaLabel}
                  </a>
                </>
              ) : (
                <>
                  <a href="#contact" className={BTN_PRIMARY}>
                    {region.primaryCtaLabel}
                  </a>
                  <a href={region.phoneHref} className={BTN_GREY}>
                    {region.phone}
                  </a>
                </>
              )}
            </div>
          </div>
        </RevealSection>

        {/* Live Services Grid */}
        <RevealSection className="bg-paper py-24 text-ink sm:py-32">
          <div className={CONTAINER}>
            <div className="max-w-[760px]">
              <Eyebrow tone="light">
                {isAr ? `${services.length} أنظمة متاحة` : `${services.length} solutions available`}
              </Eyebrow>
              <h2 className="mt-5 text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.12] text-ink">
                {isAr
                  ? `استكشف حلول ${category.arName}`
                  : `Explore ${category.shortName} ${region.id === 'global' ? 'worldwide' : region.inPhrase}`}
              </h2>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="reveal group flex flex-col justify-between rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-8 transition-colors duration-300 hover:border-brand/50"
                  style={{ '--d': `${(i % 3) * 70}ms` }}
                >
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-[22px] font-medium leading-[1.25] text-ink">{s.title}</h3>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-[1.7] text-ink/65">{s.intro}</p>
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-ink group-hover:text-brand">
                    {isAr ? 'عرض التفاصيل' : 'Explore solution'}
                    <span aria-hidden="true">{isAr ? '←' : '→'}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-paper-2 px-6 py-4 text-[13.5px] leading-relaxed text-ink/70">
              {region.complianceNote}
            </div>
          </div>
        </RevealSection>

        {/* Guides Strip (when available) */}
        {guides.length > 0 && (
          <RevealSection className="py-20 sm:py-24">
            <div className={CONTAINER}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow>{isAr ? 'أدلة تقنية' : 'Technical guides'}</Eyebrow>
                  <h2 className="mt-4 text-[clamp(26px,3.2vw,40px)] font-medium text-white">
                    {isAr ? 'أدلة ومراجع عملية' : 'Implementation & compliance guides'}
                  </h2>
                </div>
                <a
                  href={isAr ? '/ar/guides' : '/guides'}
                  className="text-[14px] font-medium text-brand-soft hover:text-white"
                >
                  {isAr ? 'تصفح جميع الأدلة ←' : 'View all guides →'}
                </a>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {guides.map((g) => (
                  <a
                    key={g.slug}
                    href={isAr ? `/ar/guides/${g.slug}` : `/guides/${g.slug}`}
                    className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
                  >
                    <div>
                      <p className="text-[12px] font-medium text-brand-soft">{g.type}</p>
                      <h3 className="mt-3 text-[19px] font-medium leading-[1.35] text-white">{g.title}</h3>
                      <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.65] text-white/60">{g.shortAnswer}</p>
                    </div>
                    <span className="mt-6 text-[13.5px] font-medium text-white group-hover:text-brand-soft">
                      {isAr ? 'اقرأ الدليل ←' : 'Read guide →'}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Contact */}
        <RevealSection id="contact" className="pb-12 pt-10">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>{isAr ? 'تواصل مع الفريق' : 'Speak with an architect'}</Eyebrow>
                <h2 className="mt-6 text-[clamp(30px,4vw,52px)] font-medium leading-[1.1] text-white">
                  {isAr ? (
                    <>
                      هل تحتاج استشارة حول <span className="text-brand">{category.arName}</span>؟
                    </>
                  ) : (
                    <>
                      Plan your <span className="text-brand">{category.shortName}</span> rollout
                    </>
                  )}
                </h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-white/60">
                  {isAr
                    ? 'شاركنا تفاصيل مشروعك وسيتواصل معك فريقنا الهندسي في الرياض بتقييم وخطة تنفيذ واضحة.'
                    : `Tell us about your requirements ${region.id === 'global' ? '' : region.inPhrase} and our engineering team will respond with an architecture review and next steps.`}
                </p>
                <div className="mt-8 space-y-2 text-[15px]">
                  <a href={`mailto:${region.email}`} dir="ltr" className="inline-block text-white hover:text-brand-soft">
                    {region.email}
                  </a>
                  <br />
                  <a href={region.phoneHref} dir="ltr" className="inline-block text-white/70 hover:text-white">
                    {region.phone}
                  </a>
                </div>
              </div>
              <ContactForm
                regionId={region.id}
                subject={`${catTitle} — hub enquiry`}
                services={services.map((s) => s.title)}
              />
            </div>
          </div>
        </RevealSection>
      </main>

      {isAr ? <ArabicFooter contactHref="#contact" /> : <SiteFooter contactHref="#contact" regionId={region.id} />}
    </div>
  );
}
