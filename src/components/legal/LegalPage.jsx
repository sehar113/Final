import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow } from '../ui/primitives';
import { SITE_URL, SALES_EMAIL, MAIN_PHONE, MAIN_PHONE_HREF } from '../../data/site';

/* Shared layout for Terms & Conditions and Disclaimer. */

export function legalMeta({ path, title, description }) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, images: [{ url: '/images/og/og-global.jpg', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', images: ['/images/og/og-global.jpg'] },
  };
}

export default function LegalPage({ path, name, titleStart, titleAccent, eyebrow, intro, sections, updated = 'December 2026' }) {
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <AnalyticsRegion contentGroup="legal" marketRegion="global" serviceCategory="company" pageLanguage="en" />
      <SiteNav contactHref="/contact" regionId="global" />

      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className={`${CONTAINER} max-w-[900px]`}>
            <nav aria-label="Breadcrumb" className="reveal is-in mb-8 text-[13px] text-white/45">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <span className="mx-2">/</span>
              <span className="text-white/75">{name}</span>
            </nav>
            <div className="reveal is-in flex flex-wrap items-center gap-3">
              <Eyebrow>{eyebrow}</Eyebrow>
              <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-[12px] text-white/70">Last updated: {updated}</span>
            </div>
            <h1 className="reveal is-in mt-6 text-[clamp(36px,5.5vw,72px)] font-medium leading-[1.06] text-white">
              {titleStart} <span className="text-brand">{titleAccent}</span>
            </h1>
            <p className="reveal is-in mt-5 max-w-[700px] text-[17px] leading-[1.75] text-white/65">{intro}</p>
          </div>
        </RevealSection>

        <RevealSection className="bg-paper py-20 text-ink sm:py-28">
          <div className={`${CONTAINER} max-w-[900px] space-y-10`}>
            {sections.map((s) => (
              <section key={s.h} className="border-b border-ink/[0.08] pb-8 last:border-b-0">
                <h2 className="text-[24px] font-medium text-ink">{s.h}</h2>
                {[].concat(s.p).map((para, i) => (
                  <p key={i} className="mt-3 text-[16px] leading-[1.8] text-ink/75">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="rounded-2xl bg-paper-2 p-6 text-[14.5px] leading-relaxed text-ink/75">
              <strong className="block text-ink">Questions about this page</strong>
              Absolute Solutions, King Abdullah Road, Exit 10, P.O. Box 7021, Code 12482, Riyadh, Saudi Arabia ·{' '}
              <a href={`mailto:${SALES_EMAIL}`} className="text-brand underline">
                {SALES_EMAIL}
              </a>{' '}
              ·{' '}
              <a href={MAIN_PHONE_HREF} className="text-ink underline">
                {MAIN_PHONE}
              </a>
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter contactHref="/contact" regionId="global" />
    </div>
  );
}
