import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow, ArrowIcon, ArrowLink } from '../ui/primitives';
import { QuoteSection } from '../cyber/shared';
import { CardGrid } from '../cyber/blocks';
import { meta, JsonLd } from '../cyber/routeHelpers';
import { Hero, accent } from '../platform/PlatformPage';
import { SITE_URL } from '../../data/site';
import { COMPANY_PAGES } from '../../data/company';

/* Template for /our-mission, /our-vision and /company-history. Text: src/data/company.js */

export const companyMeta = (page) =>
  meta({ path: page.path, title: page.metaTitle, description: page.metaDescription, keywords: page.keywords, image: `/images/og/company${page.path}.jpg`, alt: `${page.title} ${page.titleAccent}` });

function companyLd(page) {
  const url = `${SITE_URL}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'AboutPage', name: page.metaTitle, description: page.metaDescription, url, isPartOf: { '@id': `${SITE_URL}/#website` }, mainEntity: { '@id': `${SITE_URL}/#organization` } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
          { '@type': 'ListItem', position: 3, name: page.navLabel, item: url },
        ],
      },
    ],
  };
}

/** The mission or vision sentence, large, with its three points. */
function Statement({ page }) {
  const s = page.statement;
  return (
    <RevealSection id="capabilities" className="scroll-mt-20 bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <div className="reveal">
          <Eyebrow tone="light">{s.title}</Eyebrow>
        </div>
        <h2 className="reveal mt-8 max-w-[1100px] text-[clamp(27px,3.7vw,52px)] font-medium leading-[1.18]" style={{ '--d': '80ms' }}>
          {s.text}
        </h2>
        <ul className="mt-12 grid gap-3 md:grid-cols-3">
          {s.points.map((pt) => (
            <li key={pt} className="reveal border-t-2 border-brand pt-5 text-[18px] font-medium leading-snug">
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

function History({ page }) {
  return (
    <>
      <RevealSection id="capabilities" className="scroll-mt-20 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
        <div className={CONTAINER}>
          <h2 className="reveal text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]">
            Our <span className="text-brand-soft">timeline</span>
          </h2>
          <ol className="mt-14 border-t border-white/12">
            {page.timeline.map((m) => (
              <li key={m.year} className="reveal grid gap-4 border-b border-white/12 py-10 md:grid-cols-[220px_1fr] md:gap-12 lg:grid-cols-[320px_1fr]">
                <p className="text-[clamp(40px,5vw,72px)] font-medium leading-none text-brand-soft">{m.year}</p>
                <div>
                  <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-tight">{m.title}</h3>
                  <p className="mt-3 max-w-[640px] text-[16.5px] leading-[1.7] text-white/70">{m.desc}</p>
                  {m.href && (
                    <ArrowLink href={m.href} className="mt-5">
                      {m.cta}
                    </ArrowLink>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </RevealSection>
      <RevealSection id="story" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <h2 className="reveal text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]">
            The story <span className="text-brand">so far</span>
          </h2>
          <div className="grid gap-5">
            {page.story.map((p) => (
              <p key={p} className="reveal text-[17px] leading-[1.8] text-ink/70">
                {p}
              </p>
            ))}
          </div>
        </div>
      </RevealSection>
    </>
  );
}

function MoreAboutUs({ page }) {
  const others = [...COMPANY_PAGES.filter((p) => p.path !== page.path).map((p) => ({ label: p.navLabel, href: p.path, text: p.lead })), { label: 'About Us', href: '/about', text: 'Our work, values, offices and certificates.' }];
  return (
    <RevealSection className="border-t border-white/[0.05] bg-ink-2 py-20 sm:py-24">
      <div className={CONTAINER}>
        <h2 className="reveal text-[clamp(26px,3vw,40px)] font-medium leading-tight">More about Absolute Solutions</h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.href} className="reveal">
              <a href={o.href} className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#e2786a]/50">
                <span className="flex items-start justify-between gap-4 text-[21px] font-medium leading-tight">
                  {o.label}
                  <ArrowIcon className="mt-1.5 shrink-0 text-brand-soft" />
                </span>
                <span className="mt-3 text-[15.5px] leading-[1.6] text-white/65">{o.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

export default function CompanyPage({ page }) {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <JsonLd data={companyLd(page)} />
      <AnalyticsRegion contentGroup="company" marketRegion="global" serviceCategory={page.path.slice(1)} pageLanguage="en" />
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={page} crumb={{ label: 'About Us', href: '/about' }} moreLabel={page.moreLabel} />
        {page.statement ? (
          <>
            <Statement page={page} />
            <CardGrid id="in-practice" eyebrow="In practice" title={accent(page.sections.title)} sub={page.sections.sub} items={page.sections.items} tone="dark" cols={3} icon="shield" />
          </>
        ) : (
          <History page={page} />
        )}
        <CardGrid id="principles" eyebrow="Our principles" title={accent(page.principles.title)} items={page.principles.items} tone="light2" cols={4} icon="check" />
        <MoreAboutUs page={page} />
        <QuoteSection
          heading="Work with"
          accent="our team"
          text="Tell us your name, email and company, and what you need. A security consultant will reply with next steps."
          services={['VAPT', 'SOC Management', 'Raptor Eye demo', 'Not sure yet, need advice']}
          subject={`${page.navLabel} enquiry`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
