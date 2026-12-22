import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { QUOTE_HREF } from '../../data/services';
import { Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import { ScanConsole, Methodologies, ProcessSteps, Frameworks } from './sections';
import { IntroBlock, CardGrid, IndustriesServe, Deliverables, ServiceList } from '../cyber/blocks';
import { ASSESSMENT_HUB as H, ASSESSMENT_PAGES } from '../../data/assessment';

/* /vapt: the complete VAPT page.
   Flow: Hero, What is VAPT, Why Choose Us, Services, Types, Methodology, Compliance,
   Industries, Deliverables, Why VAPT Is Important, FAQs, Final CTA. */

function Hero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: H.label }]} />
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{H.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(44px,6.6vw,92px)] font-medium leading-[0.98]" style={{ '--d': '80ms' }}>
              {H.title} <span className="text-brand">{H.titleAccent}</span>
            </h1>
            <p className="reveal mt-6 text-[clamp(20px,2vw,26px)] font-medium leading-[1.3] text-white/85" style={{ '--d': '140ms' }}>
              {H.lead}
            </p>
            <p className="reveal mt-4 max-w-[580px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
              {H.intro}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '260ms' }}>
              <a href="#quote" className={BTN_PRIMARY}>
                {H.cta}
              </a>
              <a href={QUOTE_HREF} className={BTN_GREY}>
                {H.ctaSecondary}
              </a>
            </div>
            <dl className="reveal mt-12 grid max-w-[540px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-7" style={{ '--d': '320ms' }}>
              {H.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="m-0 text-[clamp(28px,3vw,40px)] font-medium leading-none">{s.value}</dd>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
          <ScanConsole />
        </div>
      </div>
    </RevealSection>
  );
}

const SERVICES_LIST = ASSESSMENT_PAGES.map((p) => ({
  id: p.slug,
  title: p.navLabel,
  lead: p.lead,
  overview: p.overview,
  bullets: p.scope,
}));

/** Hub FAQs plus the first question from each testing service, without duplicates. */
const ALL_FAQS = [...H.faqs, ...ASSESSMENT_PAGES.map((p) => p.faqs[0])].filter(
  (f, i, list) => f && list.findIndex((x) => x.q === f.q) === i,
);

export { ALL_FAQS as VAPT_FAQS };

export default function AssessmentHub() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2. What is VAPT? */}
        <IntroBlock
          id="what-is-vapt"
          eyebrow="What is VAPT"
          title={
            <>
              {H.whatIs.title} <em>{H.whatIs.titleAccent}</em>
            </>
          }
          paragraphs={H.whatIs.paragraphs}
          points={H.whatIs.points}
        />
        {/* 3. Why Choose Absolute Solutions? */}
        <CardGrid
          id="why-absolute-solutions"
          eyebrow="Why choose us"
          title={
            <>
              Why choose <em>Absolute Solutions?</em>
            </>
          }
          sub="Since 2003 we have helped banks, government entities and enterprises in Saudi Arabia and Pakistan find and fix security weaknesses."
          items={H.whyChoose}
        />
        {/* 4. Our VAPT Services */}
        <ServiceList
          eyebrow="Our VAPT services"
          title={
            <>
              Eight testing services, <em>one clear view of risk</em>
            </>
          }
          sub="Choose one assessment or combine several into a single engagement."
          items={SERVICES_LIST}
          bulletsTitle="What we test"
        />
        {/* 5. Types of VAPT Testing */}
        <Methodologies methods={H.methods} title="Types of VAPT Testing" sub="We agree the right approach with you during Scope & Discovery." />
        {/* 6. Our VAPT Methodology */}
        <ProcessSteps
          eyebrow="Our VAPT methodology"
          heading={
            <>
              From scoping to <span className="text-brand">validated fixes</span>
            </>
          }
          intro="Seven transparent steps from assessment to the final report and retesting."
          steps={H.process}
          cta={
            <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`} style={{ '--d': '220ms' }}>
              {H.cta}
            </a>
          }
        />
        {/* 7. Compliance & Regulatory Standards */}
        <Frameworks intro={H.frameworksIntro} frameworks={H.frameworks} />
        {/* 8. Industries We Serve */}
        <IndustriesServe
          title={
            <>
              VAPT for <em>regulated industries</em>
            </>
          }
          sub="Testing shaped by the regulations and threats of your sector."
          descs={H.industryDescs}
        />
        {/* 9. VAPT Deliverables */}
        <Deliverables
          eyebrow="VAPT deliverables"
          title={
            <>
              What you receive <em>after testing</em>
            </>
          }
          sub={H.deliverablesSub}
          listTitle="Detailed VAPT Report"
          list={H.reportItems}
          cards={H.deliverableCards}
        />
        {/* 10. Why VAPT Is Important */}
        <CardGrid
          id="why-vapt"
          eyebrow="Why VAPT matters"
          title={
            <>
              Why VAPT is <em>important</em>
            </>
          }
          items={H.whyImportant}
          tone="dark2"
        />
        {/* 11. FAQs */}
        <FaqSection title="VAPT" faqs={ALL_FAQS} contactHref="#quote" withSchema={false} />
        {/* 12. Final CTA */}
        <QuoteSection
          heading="Request a"
          accent="VAPT Assessment"
          text="Tell us your name, email and company, and what you would like tested. A security consultant will reply with a proposed scope, or book a free consultation if you are not sure where to start."
          services={ASSESSMENT_PAGES.map((p) => p.navLabel).concat('Free consultation, not sure yet')}
          subject="VAPT assessment request"
          points={['NDA signed before any testing', 'Scope and price agreed upfront', 'Retesting & validation included']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
