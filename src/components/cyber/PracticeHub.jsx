import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Icon, Breadcrumb, GridTexture, QuoteSection } from './shared';

/*
 * Hub page for a section (SOC Services, Cybersecurity Services, Cybersecurity Solutions, Industries).
 * `hub` is the section's hub object, `pages` its page list.
 */

function Hero({ hub }) {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: hub.label }]} />
        <div className="mx-auto max-w-[980px] text-center">
          <div className="reveal">
            <Eyebrow>{hub.eyebrow}</Eyebrow>
          </div>
          <h1 className="reveal mt-7 text-[clamp(46px,7.6vw,110px)] font-medium leading-[0.96]" style={{ '--d': '80ms' }}>
            {hub.title} <span className="text-brand">{hub.titleAccent}</span>
          </h1>
          <p className="reveal mt-6 text-[clamp(20px,2.2vw,28px)] font-medium text-white/85" style={{ '--d': '140ms' }}>
            {hub.lead}
          </p>
          <p className="reveal mx-auto mt-4 max-w-[680px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
            {hub.intro}
          </p>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '260ms' }}>
            <a href="#quote" className={BTN_PRIMARY}>Request a Consultation</a>
            <a href="#services" className={BTN_GREY}>Explore services</a>
          </div>
        </div>

        <div className="mt-20 grid gap-3 md:grid-cols-3">
          {hub.pillars.map((p, i) => (
            <a
              key={p.num}
              href={p.href}
              className="reveal group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-ink-2/80 p-7 backdrop-blur transition-colors hover:border-brand/40"
              style={{ '--d': `${300 + i * 80}ms` }}
            >
              <span className="font-mono text-[12px] text-brand-soft">{p.num}</span>
              <span className="mt-4 flex items-center justify-between text-[24px] font-medium">
                {p.title}
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block text-[15px] leading-[1.6] text-white/55">{p.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Services({ hub, pages, basePath }) {
  return (
    <RevealSection id="services" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Services" title={hub.pillarsHeading} size="md" />
        <div className={`mt-16 grid gap-4 md:grid-cols-2 ${pages.length > 4 ? 'xl:grid-cols-3' : ''}`}>
          {pages.map((p, i) => (
            <a
              key={p.slug}
              href={p.href || `${basePath}/${p.slug}`}
              className="reveal group relative flex flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-ink p-7 transition-colors duration-500 hover:border-brand/40 sm:p-8"
              style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/15" />
              <span className="relative flex items-center justify-between">
                <span className="font-mono text-[12px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="relative mt-8 text-[24px] font-medium leading-tight">{p.navLabel}</span>
              <span className="relative mt-2.5 text-[15px] leading-[1.6] text-white/55">{p.lead}</span>
              <span className="relative mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-5">
                {(p.covers || p.includes || []).map((c) => (
                  <span key={c.id || c.title} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12.5px] text-white/65">
                    {c.title}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function WhyUs({ hub }) {
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="Why Absolute Solutions" title={hub.whyHeading || 'Why Absolute Solutions'} size="md" />
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {hub.why.map((w, i) => (
            <div key={w.title} className="reveal rounded-[24px] bg-paper-2 p-7" style={{ '--d': `${i * 70}ms` }}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon name="check" size={18} />
              </span>
              <h3 className="mt-5 text-[20px] font-medium leading-tight">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink/60">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export default function PracticeHub({ hub, pages, quoteText }) {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero hub={hub} />
        <Services hub={hub} pages={pages} basePath={hub.path} />
        <WhyUs hub={hub} />
        <FaqSection title={hub.label} faqs={hub.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection
          heading="Request a"
          accent="Consultation"
          text={quoteText}
          services={pages.map((p) => p.navLabel).concat('Not sure yet, need advice')}
          subject={`${hub.label} enquiry`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified team']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
