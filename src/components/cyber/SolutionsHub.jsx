import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Breadcrumb, GridTexture, QuoteSection } from './shared';
import { CYBER_SOLUTIONS, CYBER_SOLUTION_BY_SLUG, SOLUTIONS_HUB, DELIVERY_STEPS } from '../../data/cyber/solutions';

function Hero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Solutions' }]} />
        <div className="mx-auto max-w-[980px] text-center">
          <div className="reveal">
            <Eyebrow>Solutions</Eyebrow>
          </div>
          <h1 className="reveal mt-7 text-[clamp(44px,7.2vw,104px)] font-medium leading-[0.96]" style={{ '--d': '80ms' }}>
            Cybersecurity <span className="text-brand">Solutions</span>
          </h1>
          <p className="reveal mt-6 text-[clamp(20px,2.2vw,28px)] font-medium text-white/85" style={{ '--d': '140ms' }}>
            {SOLUTIONS_HUB.lead}
          </p>
          <p className="reveal mx-auto mt-4 max-w-[680px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
            {SOLUTIONS_HUB.intro}
          </p>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '260ms' }}>
            <a href="#quote" className={BTN_PRIMARY}>Get a Quote</a>
            <a href="#all-solutions" className={BTN_GREY}>Browse solutions</a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function Groups() {
  let n = 0;
  return (
    <RevealSection id="all-solutions" className="scroll-mt-24 bg-ink pb-24 sm:pb-32">
      <div className={`${CONTAINER} grid gap-16`}>
        {SOLUTIONS_HUB.groups.map((g, gi) => (
          <div key={g.title}>
            <div className="reveal flex items-baseline gap-4 border-b border-white/[0.08] pb-5">
              <span className="font-mono text-[13px] text-brand-soft">0{gi + 1}</span>
              <h2 className="text-[clamp(24px,2.6vw,34px)] font-medium">{g.title}</h2>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {g.slugs.map((slug) => {
                const s = CYBER_SOLUTION_BY_SLUG[slug];
                n += 1;
                return (
                  <a
                    key={slug}
                    href={`/solutions/${slug}`}
                    className="reveal group relative flex min-h-[280px] flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-ink-2 p-7 transition-colors duration-500 hover:border-brand/40 sm:p-8"
                    style={{ '--d': `${(n % 3) * 80}ms` }}
                  >
                    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/15" />
                    <span className="relative flex items-center justify-between">
                      <span className="font-mono text-[12px] text-white/35">{String(n).padStart(2, '0')}</span>
                      <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="relative mt-auto pt-10 text-[24px] font-medium leading-tight">{s.navLabel}</span>
                    <span className="relative mt-2.5 text-[15px] leading-[1.6] text-white/55">{s.lead}</span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}

function Delivery() {
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="How we deliver" title={<>Every solution follows <em>the same four steps</em></>} size="md" />
        <ol className="mt-16 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STEPS.map((st, i) => (
            <li
              key={st.title}
              className={`reveal rounded-[24px] p-7 ${i === DELIVERY_STEPS.length - 1 ? 'bg-ink text-white' : 'bg-paper-2'}`}
              style={{ '--d': `${i * 80}ms` }}
            >
              <span className={`text-[40px] font-medium leading-none ${i === DELIVERY_STEPS.length - 1 ? 'text-brand' : 'text-ink/20'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-[21px] font-medium">{st.title}</h3>
              <p className={`mt-2 text-[15px] leading-[1.6] ${i === DELIVERY_STEPS.length - 1 ? 'text-white/60' : 'text-ink/60'}`}>{st.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}

export default function SolutionsHub() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero />
        <Groups />
        <Delivery />
        <FaqSection title="Solutions" faqs={SOLUTIONS_HUB.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection
          heading="Find the right"
          accent="solution"
          services={CYBER_SOLUTIONS.map((s) => s.navLabel).concat('Not sure yet — need advice')}
          subject="Solutions enquiry"
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
