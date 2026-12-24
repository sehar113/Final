import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { QUOTE_HREF } from '../../data/services';
import { Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import { ProcessSteps, Frameworks } from '../assessment/sections';
import { IntroBlock, CardGrid, StepRow, IndustriesServe, ServiceList } from '../cyber/blocks';
import { SOC_HUB as H, SOC_PAGES, SOC_STEPS } from '../../data/soc';
import { ASSESSMENT_HUB } from '../../data/assessment';

/* /soc-management: the complete SOC Management page.
   Flow: Hero, What Is SOC Management, SOC as a Service, Why It Matters, Our SOC Services, Monitoring & Detection,
   Operations & Incident Response, Deployment Models, Technology & Tools, Maturity Levels,
   Compliance, Industries, Why Choose Us, SOC Management Process, FAQs, Final CTA. */

const ALERTS = [
  { sev: 'Critical', text: 'Ransomware behaviour blocked on FIN-SRV-02', state: 'Contained' },
  { sev: 'High', text: 'Impossible travel login, Microsoft 365', state: 'Investigating' },
  { sev: 'High', text: 'Outbound traffic to known C2 domain', state: 'Blocked' },
  { sev: 'Medium', text: 'New admin account created outside change window', state: 'Triaged' },
];

const SEV = { Critical: 'bg-brand text-white', High: 'bg-brand/25 text-brand-soft', Medium: 'bg-white/10 text-white/80' };

function SocPanel() {
  return (
    <div className="reveal rounded-[28px] border border-white/[0.08] bg-ink-2 p-6 shadow-[0_40px_90px_-50px_rgba(133,19,10,0.6)] sm:p-7" style={{ '--d': '200ms' }}>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[12.5px] text-white/55">raptor-eye · soc live</p>
        <span className="flex items-center gap-2 text-[12px] text-white/60">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
          24/7
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          ['18.4k', 'Events / min'],
          ['42', 'Alerts today'],
          ['4', 'Confirmed'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-2xl bg-white/[0.04] p-4 max-[400px]:px-2">
            <p className="text-[22px] font-medium leading-none max-[400px]:text-[18px]">{v}</p>
            <p className="mt-2 text-[12px] text-white/50 max-[400px]:text-[11px]">{l}</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 grid gap-2">
        {ALERTS.map((a) => (
          <li key={a.text} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl bg-white/[0.03] p-3.5 sm:flex-nowrap">
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${SEV[a.sev]}`}>{a.sev}</span>
            <span className="order-last w-full min-w-0 text-[13.5px] leading-snug sm:order-none sm:w-auto sm:flex-1 text-white/80">{a.text}</span>
            <span className="shrink-0 text-[12px] text-white/45">{a.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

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
                  <dd className="m-0 text-[clamp(26px,2.8vw,38px)] font-medium leading-none">{s.value}</dd>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
          <SocPanel />
        </div>
      </div>
    </RevealSection>
  );
}

const SERVICES_LIST = SOC_PAGES.map((p) => ({
  id: p.slug,
  title: p.navLabel,
  lead: p.lead,
  overview: p.intro,
  bullets: p.covers.map((c) => c.title),
}));

/** Main SOC FAQs plus the first question from each SOC service, without duplicates. */
const ALL_FAQS = [...H.faqs, ...SOC_PAGES.map((p) => p.faqs[0])].filter(
  (f, i, list) => f && list.findIndex((x) => x.q === f.q) === i,
);

export { ALL_FAQS as SOC_FAQS };

export default function SocHub() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2. What Is SOC Management? */}
        <IntroBlock
          id="what-is-soc-management"
          eyebrow="SOC management"
          title={
            <>
              {H.whatIs.title} <em>{H.whatIs.titleAccent}</em>
            </>
          }
          paragraphs={H.whatIs.paragraphs}
          points={H.whatIs.points}
        />
        {/* SOC as a service in Saudi Arabia: how to compare providers */}
        <IntroBlock
          id="soc-as-a-service"
          eyebrow="SOC as a service"
          title={
            <>
              {H.asAService.title} <em>{H.asAService.titleAccent}</em>
            </>
          }
          paragraphs={H.asAService.paragraphs}
          points={H.asAService.points}
          tone="light2"
        />
        {/* 3. Why SOC Management Is Important */}
        <CardGrid
          id="why-soc"
          eyebrow="Why it matters"
          title={
            <>
              Why SOC management is <em>important</em>
            </>
          }
          items={H.whyImportant}
        />
        {/* 4. Our SOC Services */}
        <ServiceList
          eyebrow="Our SOC services"
          title={
            <>
              Seven services, <em>one security operation</em>
            </>
          }
          sub="Take the full managed SOC or the individual services you need."
          items={SERVICES_LIST}
          bulletsTitle="What is included"
        />
        {/* 5. SOC Monitoring & Detection Capabilities */}
        <CardGrid
          id="capabilities"
          eyebrow="Monitoring & detection"
          title={
            <>
              Monitoring &amp; detection <em>capabilities</em>
            </>
          }
          sub="Visibility across endpoints, network, cloud, identity and applications."
          items={H.capabilities}
          tone="light"
          cols={4}
        />
        {/* 6. SOC Operations & Incident Response */}
        <ProcessSteps
          id="incident-response"
          eyebrow="Operations & incident response"
          heading={
            <>
              From alert to <span className="text-brand">resolved incident</span>
            </>
          }
          intro="Tiered analysts and SOAR playbooks take every alert through the same documented response process."
          steps={H.operations}
          cta={
            <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`} style={{ '--d': '220ms' }}>
              {H.cta}
            </a>
          }
        />
        {/* 7. SOC Deployment Models */}
        <CardGrid
          id="deployment-models"
          eyebrow="Deployment models"
          title={
            <>
              Choose how your SOC <em>is delivered</em>
            </>
          }
          items={H.models}
          tone="light2"
        />
        {/* 8. SOC Technology & Tools */}
        <CardGrid
          id="technology"
          eyebrow="Technology & tools"
          title={
            <>
              Powered by <em>Raptor Eye</em>
            </>
          }
          sub="Our own platform at the core, integrated with leading detection and response tools."
          items={H.tools}
          tone="dark2"
          cols={4}
        />
        {/* 9. SOC Maturity Levels */}
        <StepRow
          id="maturity"
          eyebrow="SOC maturity levels"
          title={
            <>
              Where is your SOC <em>today?</em>
            </>
          }
          sub="We assess your current maturity and move you up level by level."
          steps={H.maturity}
          tone="dark"
        />
        {/* 10. Compliance & Regulatory Standards */}
        <Frameworks intro={H.frameworksIntro} frameworks={ASSESSMENT_HUB.frameworks} />
        {/* 11. Industries We Serve */}
        <IndustriesServe
          title={
            <>
              SOC for <em>every sector</em>
            </>
          }
          sub="Monitoring shaped by the regulations and threats of your industry."
          descs={H.industryDescs}
        />
        {/* 12. Why Choose Absolute Solutions? */}
        <CardGrid
          id="why-absolute-solutions"
          eyebrow="Why choose us"
          title={
            <>
              Why choose <em>Absolute Solutions?</em>
            </>
          }
          items={H.whyChoose}
          tone="light"
        />
        {/* 13. SOC Management Process */}
        <StepRow
          id="process"
          eyebrow="SOC management process"
          title={
            <>
              How we <em>onboard and run</em> your SOC
            </>
          }
          steps={SOC_STEPS}
        />
        {/* 14. FAQs */}
        <FaqSection title="SOC management" faqs={ALL_FAQS} contactHref="#quote" withSchema={false} />
        {/* 15. Final CTA */}
        <QuoteSection
          heading="Request a"
          accent="SOC Consultation"
          text="Tell us your name, email and company, and what you would like monitored. A SOC consultant will reply with a recommended model and onboarding plan."
          services={SOC_PAGES.map((p) => p.navLabel).concat('Free consultation, not sure yet')}
          subject="SOC consultation request"
          points={['Onboarding in a few weeks', 'Fixed monthly pricing', 'Raptor Eye platform included']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
