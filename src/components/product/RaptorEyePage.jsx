import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, ArrowIcon } from '../ui/primitives';
import { Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import { IntroBlock, CardGrid, StepRow } from '../cyber/blocks';
import { RAPTOR_EYE as P, RAPTOR_EYE_SITE, RAPTOR_EYE_DOMAIN } from '../../data/products';

/* /products/raptor-eye: Raptor Eye product page. The platform's own site (raptoreye.net) is linked
   in the hero, in a full-width band and in the FAQs. */

function Hero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Product' }, { label: 'Raptor Eye' }]} />
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{P.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(44px,6.6vw,92px)] font-medium leading-[0.98]" style={{ '--d': '80ms' }}>
              {P.title} <span className="text-brand">{P.titleAccent}</span>
            </h1>
            <p className="reveal mt-6 text-[clamp(20px,2vw,26px)] font-medium leading-[1.3] text-white/85" style={{ '--d': '140ms' }}>
              {P.lead}
            </p>
            <p className="reveal mt-4 max-w-[580px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
              {P.intro}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '260ms' }}>
              <a href={RAPTOR_EYE_SITE} target="_blank" rel="noopener" className={BTN_PRIMARY}>
                Visit {RAPTOR_EYE_DOMAIN}
              </a>
              <a href="#quote" className={BTN_GREY}>
                Request a Demo
              </a>
            </div>
            <dl className="reveal mt-12 grid max-w-[540px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-7" style={{ '--d': '320ms' }}>
              {P.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="m-0 text-[clamp(26px,2.8vw,38px)] font-medium leading-none">{s.value}</dd>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
          <SiteCard />
        </div>
      </div>
    </RevealSection>
  );
}

/** Card pointing to the platform's own website. */
function SiteCard() {
  return (
    <a
      href={RAPTOR_EYE_SITE}
      target="_blank"
      rel="noopener"
      className="reveal group block rounded-[28px] border border-brand/30 bg-gradient-to-br from-brand/25 via-ink-2 to-ink-2 p-8 shadow-[0_40px_90px_-50px_rgba(133,19,10,0.6)] sm:p-10"
      style={{ '--d': '200ms' }}
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">Official website</p>
      <p className="mt-5 flex items-center gap-3 text-[clamp(30px,3.6vw,46px)] font-medium leading-none">
        {RAPTOR_EYE_DOMAIN}
        <ArrowIcon className="text-brand-soft transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </p>
      <p className="mt-5 max-w-[420px] text-[16px] leading-[1.7] text-white/65">{P.siteNote}</p>
      <ul className="mt-8 grid gap-2.5">
        {P.capabilities.map((c) => (
          <li key={c.title} className="flex items-center gap-3 rounded-2xl bg-white/[0.04] px-4 py-3 text-[14.5px] text-white/80">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />
            {c.title}
          </li>
        ))}
      </ul>
    </a>
  );
}

function SiteBand() {
  return (
    <RevealSection className="bg-ink pb-24 sm:pb-28">
      <div className={CONTAINER}>
        <div className="reveal flex flex-col items-start justify-between gap-6 rounded-[32px] bg-brand p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70">Learn more about Raptor Eye</p>
            <h2 className="mt-3 text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.08]">Explore the full platform at {RAPTOR_EYE_DOMAIN}</h2>
          </div>
          <a
            href={RAPTOR_EYE_SITE}
            target="_blank"
            rel="noopener"
            className="inline-flex h-14 shrink-0 items-center gap-2 rounded-2xl bg-white px-7 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
          >
            Visit {RAPTOR_EYE_DOMAIN} <ArrowIcon />
          </a>
        </div>
      </div>
    </RevealSection>
  );
}

export default function RaptorEyePage() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero />
        <IntroBlock
          id="what-is-raptor-eye"
          eyebrow="The platform"
          title={
            <>
              {P.whatIs.title} <em>{P.whatIs.titleAccent}</em>
            </>
          }
          paragraphs={P.whatIs.paragraphs}
          points={P.whatIs.points}
        />
        <CardGrid
          id="capabilities"
          eyebrow="Platform capabilities"
          title={
            <>
              One console for <em>detection and response</em>
            </>
          }
          items={P.capabilities}
          cols={4}
        />
        <CardGrid
          id="deployment"
          eyebrow="Ways to use Raptor Eye"
          title={
            <>
              Choose how you <em>run it</em>
            </>
          }
          items={P.models}
          tone="light2"
        />
        <StepRow
          id="onboarding"
          eyebrow="Getting started"
          title={
            <>
              From discovery to <em>full operation</em>
            </>
          }
          steps={P.steps}
        />
        <FaqSection title="Raptor Eye" faqs={P.faqs} contactHref="#quote" withSchema={false} />
        <SiteBand />
        <QuoteSection
          heading="Request a"
          accent="Raptor Eye Demo"
          text="Tell us your name, email and company. Our team will arrange a demo and recommend the right deployment model."
          services={['Raptor Eye through Managed SOC', 'Raptor Eye Co-Managed', 'Raptor Eye Self-Managed', 'Not sure yet, need advice']}
          subject="Raptor Eye demo request"
          points={['Live product demo', 'In-Kingdom deployment option', 'Proven in our own SOC']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
