import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow } from '../ui/primitives';

const REGION_LABEL = {
  sa: 'Saudi Arabia',
  pk: 'Pakistan',
  global: 'Global Niche',
  ar: 'السعودية',
};

/**
 * Clean Content Hub index view for /guides (EN) and /ar/guides (AR).
 */
export default function GuideIndexView({ guides = [], lang = 'en' }) {
  const isAr = lang === 'ar';

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="guides_index"
        marketRegion={isAr ? 'ar' : 'global'}
        serviceCategory="guides"
        pageLanguage={isAr ? 'ar-SA' : 'en'}
      />
      {isAr ? <ArabicNav contactHref="/ar/contact" enHref="/guides" /> : <SiteNav contactHref="/contact" />}

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="reveal mb-8 text-[13px] text-white/45">
              <a href={isAr ? '/ar' : '/'} className="hover:text-white">
                {isAr ? 'الرئيسية' : 'Home'}
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">{isAr ? 'الأدلة التقنية' : 'Guides & Resources'}</span>
            </nav>

            <div className="reveal">
              <Eyebrow>{isAr ? 'مركز المعرفة والأدلة العملية' : 'Technical & Compliance Hub'}</Eyebrow>
            </div>
            <h1
              className="reveal mx-auto mt-7 max-w-[960px] text-[clamp(36px,5.8vw,82px)] font-medium leading-[1.08] text-white"
              style={{ '--d': '80ms' }}
            >
              {isAr ? (
                <>
                  أدلة عملية في <span className="text-brand">التكامل والامتثال</span>
                </>
              ) : (
                <>
                  Practical guides for <span className="text-brand">enterprise IT</span>
                </>
              )}
            </h1>
            <p
              className="reveal mx-auto mt-6 max-w-[700px] text-[17px] leading-[1.75] text-white/65"
              style={{ '--d': '150ms' }}
            >
              {isAr
                ? 'أدلة مكتوبة بواسطة مهندسينا في الرياض حول الفوترة الإلكترونية زاتكا المرحلة الثانية، ضوابط الهيئة الوطنية للأمن السيبراني، واختيار الأنظمة المؤسسية.'
                : 'Implementation playbooks, compliance checklists, migration guides and cost breakdowns authored by Absolute Solutions engineers across Riyadh and Lahore.'}
            </p>
            <div className="reveal mt-7 flex justify-center gap-3" style={{ '--d': '200ms' }}>
              <a
                href={isAr ? '/guides' : '/ar/guides'}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13.5px] font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
              >
                {isAr ? 'Browse English Guides →' : 'تصفح الأدلة بالعربية ←'}
              </a>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={CONTAINER}>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((g, i) => (
                <a
                  key={g.slug}
                  href={isAr ? `/ar/guides/${g.slug}` : `/guides/${g.slug}`}
                  className="reveal group flex flex-col justify-between rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-8 transition-colors duration-300 hover:border-brand/50"
                  style={{ '--d': `${(i % 3) * 70}ms` }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand/10 px-3 py-1 text-[11.5px] font-semibold text-brand">
                        {g.type}
                      </span>
                      <span className="rounded-full bg-paper-2 px-3 py-1 text-[11.5px] font-medium text-ink/70">
                        {REGION_LABEL[g.region] || g.region}
                      </span>
                    </div>
                    <h2 className="mt-5 text-[22px] font-medium leading-[1.3] text-ink group-hover:text-brand">
                      {g.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-[1.75] text-ink/65">{g.shortAnswer}</p>
                  </div>

                  <div className="mt-7 border-t border-ink/[0.08] pt-4">
                    <p className="text-[13px] font-medium text-ink/80">{g.author?.name}</p>
                    <div className="mt-1 flex items-center justify-between text-[12.5px] text-ink/50">
                      <span>{g.updated}</span>
                      <span className="font-medium text-ink group-hover:text-brand">
                        {isAr ? 'اقرأ الدليل ←' : 'Read guide →'}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </RevealSection>
      </main>

      {isAr ? <ArabicFooter contactHref="/ar/contact" /> : <SiteFooter contactHref="/contact" />}
    </div>
  );
}
