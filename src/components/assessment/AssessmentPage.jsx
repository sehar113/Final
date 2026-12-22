import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead } from '../ui/primitives';
import { Breadcrumb, GridTexture, RelatedServices, QuoteSection } from '../cyber/shared';
import { ScanConsole, Methodologies, ProcessSteps, Icon } from './sections';
import { ASSESSMENT_HUB as H, ASSESSMENT_BY_SLUG, LIFECYCLE } from '../../data/assessment';

/*
 * Individual assessment page (final plan, section 4):
 * Overview · Why it matters · Assessment Scope · Testing Methodology · focus areas (e.g. OWASP, AuthN/AuthZ, Business Logic) ·
 * Vulnerability Identification · Exploitation & Validation · Risk Classification · Reporting & Recommendations ·
 * Remediation Support · Retesting & Validation · FAQs · Request an Assessment.
 */

function Hero({ p }) {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: H.label, href: H.path }, { label: p.navLabel }]} />
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{H.label}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(40px,5.8vw,82px)] font-medium leading-[1]" style={{ '--d': '80ms' }}>
              {p.navLabel}
            </h1>
            <p className="reveal mt-6 max-w-[600px] text-[clamp(19px,1.9vw,24px)] font-medium leading-[1.35] text-white/85" style={{ '--d': '140ms' }}>
              {p.lead}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '220ms' }}>
              <a href="#quote" className={BTN_PRIMARY}>
                Request an Assessment
              </a>
              <a href="#overview" className={BTN_GREY}>
                Overview
              </a>
            </div>
          </div>
          <ScanConsole title={`${p.slug} · assessment`} />
        </div>
      </div>
    </RevealSection>
  );
}

function OverviewWhy({ p }) {
  return (
    <RevealSection id="overview" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
        <div>
          <div className="reveal">
            <Eyebrow tone="light">Overview</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.06]" style={{ '--d': '80ms' }}>
            What is {p.navLabel.toLowerCase()}?
          </h2>
          <p className="reveal mt-6 text-[17px] leading-[1.8] text-ink/65" style={{ '--d': '140ms' }}>
            {p.overview}
          </p>
        </div>
        <div>
          <h3 className="reveal text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/45">Why {p.navLabel} matters</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.why.map((w, i) => (
              <div key={w.title} className="reveal rounded-[22px] bg-paper-2 p-6" style={{ '--d': `${i * 70}ms` }}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon name="check" size={16} />
                </span>
                <h4 className="mt-4 text-[18px] font-medium leading-tight">{w.title}</h4>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-ink/60">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function Scope({ p }) {
  return (
    <RevealSection id="scope" className="scroll-mt-24 bg-ink py-24 sm:py-28">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Assessment scope" title={<>What we <em>assess</em></>} size="md" />
        <ul className="mt-14 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {p.scope.map((s, i) => (
            <li
              key={s}
              className="reveal flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-2 px-5 py-4 text-[15px]"
              style={{ '--d': `${Math.min(i, 5) * 50}ms` }}
            >
              <Icon name="check" size={16} className="shrink-0 text-brand" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

function FocusAreas({ p }) {
  return (
    <RevealSection id="focus" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="How we test" title={<>Where we look <em>hardest</em></>} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {p.focusAreas.map((f, i) => (
            <article
              key={f.title}
              className="reveal group relative overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink p-8 transition-colors duration-500 hover:border-brand/40"
              style={{ '--d': `${i * 80}ms` }}
            >
              <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[23px] font-medium leading-tight">{f.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/60">{f.desc}</p>
              <ul className="mt-6 grid gap-2 border-t border-white/[0.07] pt-5">
                {f.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[14px] text-white/75">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand" />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export default function AssessmentPage({ slug }) {
  const p = ASSESSMENT_BY_SLUG[slug];
  const lifecycle = LIFECYCLE.map((l) => ({ ...l, desc: l.desc.replace('{t}', p.target) }));
  const related = p.related
    .map((s) => ASSESSMENT_BY_SLUG[s])
    .filter(Boolean)
    .map((r) => ({ slug: r.slug, href: `${H.path}/${r.slug}`, title: r.navLabel, desc: r.lead }));

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero p={p} />
        <OverviewWhy p={p} />
        <Scope p={p} />
        <Methodologies methods={H.methods} sub={`Black, grey or white box, agreed with you for your ${p.target}.`} />
        <FocusAreas p={p} />
        <ProcessSteps
          id="lifecycle"
          eyebrow="From finding to fix"
          heading={
            <>
              Identify, validate, <span className="text-brand">resolve</span>
            </>
          }
          intro="Every engagement follows the same path from vulnerability identification to validated remediation."
          steps={lifecycle}
          cta={
            <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`} style={{ '--d': '220ms' }}>
              Request an Assessment
            </a>
          }
        />
        <FaqSection title={p.navLabel} faqs={p.faqs} contactHref="#quote" withSchema={false} />
        <RelatedServices cards={related} title="Related assessments" />
        <QuoteSection
          heading="Request an"
          accent="Assessment"
          text={`Tell us your name, email and company and what you would like tested. A security consultant will reply with a proposed scope for your ${p.navLabel.toLowerCase()}.`}
          services={[p.navLabel, ...related.map((r) => r.title), 'Not sure yet, need advice']}
          subject={`${p.navLabel}: assessment request`}
          points={['NDA signed before any testing', 'Scope and price agreed upfront', 'Retesting & validation included']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
