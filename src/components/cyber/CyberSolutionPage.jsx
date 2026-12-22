import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Icon, Breadcrumb, GridTexture, RelatedServices, QuoteSection } from './shared';
import { linkFor } from '../../data/services';

/*
 * Template for /cybersecurity-solutions/[solution] and /industries/[industry].
 * Props: solution (page object), crumb {label, href}, basePath, bySlug (for related), steps (delivery steps).
 */

function Hero({ s, crumb }) {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, crumb, { label: s.navLabel }]} />
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{s.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(42px,6.2vw,88px)] font-medium leading-[0.98]" style={{ '--d': '80ms' }}>
              {s.title} <span className="text-brand">{s.titleAccent}</span>
            </h1>
            <p className="reveal mt-6 text-[clamp(20px,2vw,26px)] font-medium leading-[1.3] text-white/85" style={{ '--d': '140ms' }}>
              {s.lead}
            </p>
            <p className="reveal mt-4 max-w-[560px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
              {s.intro}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '260ms' }}>
              <a href="#quote" className={BTN_PRIMARY}>Request a Consultation</a>
              <a href="#included" className={BTN_GREY}>What&apos;s included</a>
            </div>
          </div>

          {/* Outcome card */}
          <div className="reveal relative" style={{ '--d': '240ms' }}>
            <div aria-hidden="true" className="absolute -inset-8 rounded-[40px] bg-brand/10 blur-3xl" />
            <div className="relative rounded-[28px] border border-white/10 bg-ink-2/90 p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">What you get</p>
              <ul className="mt-5 grid gap-3">
                {s.outcomes.map((o) => (
                  <li key={o.title} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                      <Icon name="check" size={15} />
                    </span>
                    <span>
                      <span className="block text-[15.5px] font-medium">{o.title}</span>
                      <span className="mt-0.5 block text-[13.5px] leading-[1.5] text-white/55">{o.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function Challenges({ s }) {
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="The challenge" title={<>What we hear from <em>organisations like yours</em></>} size="md" />
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.challenges.map((c, i) => (
            <article key={c.title} className="reveal rounded-[24px] bg-paper-2 p-7" style={{ '--d': `${i * 70}ms` }}>
              <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[20px] font-medium leading-tight">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink/60">{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Included({ s }) {
  return (
    <RevealSection id="included" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="reveal">
            <Eyebrow>What&apos;s included</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            The services behind <span className="text-brand">the solution</span>
          </h2>
          <p className="reveal mt-6 max-w-[420px] text-[16.5px] leading-[1.7] text-white/55" style={{ '--d': '140ms' }}>
            Each part is delivered by a specialist team and can be scaled up or down to fit your needs.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-3 p-0">
          {s.includes.map((it, i) => (
            <li key={it.title} className="reveal" style={{ '--d': `${Math.min(i, 4) * 60}ms` }}>
              <a
                href={linkFor(it.href)}
                className="group flex items-center gap-5 rounded-[22px] border border-white/[0.08] bg-ink-2 p-5 transition-colors hover:border-brand/40 sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] font-mono text-[13px] text-brand-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[19px] font-medium leading-tight">{it.title}</span>
                  <span className="mt-1 block text-[14.5px] text-white/55">{it.desc}</span>
                </span>
                <ArrowIcon className="shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

function Delivery({ s, steps }) {
  return (
    <RevealSection className="border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="How we deliver" title={<>From assessment to <em>always-on protection</em></>} size="md" />
        <ol className="mt-16 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li
              key={st.title}
              className={`reveal rounded-[24px] border p-7 ${i === steps.length - 1 ? 'border-brand/50 bg-brand/10' : 'border-white/[0.08] bg-ink'}`}
              style={{ '--d': `${i * 80}ms` }}
            >
              <span className="text-[40px] font-medium leading-none text-white/20">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-[21px] font-medium">{st.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/55">{st.desc}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-16 flex flex-col items-center gap-5 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">{s.audienceLabel || 'Built for'}</p>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
            {s.audience.map((a) => (
              <li key={a} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[14px] text-white/80">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  );
}

export default function CyberSolutionPage({ solution: s, crumb, basePath, bySlug = {}, steps = [] }) {
  const related = (s.related || [])
    .map((slug) => bySlug[slug])
    .filter(Boolean)
    .map((r) => ({ slug: r.slug, href: `${basePath}/${r.slug}`, title: r.navLabel, desc: r.lead }));
  const quoteServices = s.includes.map((i) => i.title).concat(s.navLabel, 'Not sure yet, need advice');

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero s={s} crumb={crumb} />
        <Challenges s={s} />
        <Included s={s} />
        <Delivery s={s} steps={steps} />
        <FaqSection title={s.navLabel} faqs={s.faqs} contactHref="#quote" withSchema={false} />
        <RelatedServices cards={related} title={`Related ${crumb.label.toLowerCase()}`} />
        <QuoteSection heading="Request a" accent="Consultation" services={quoteServices} subject={`${s.navLabel}: consultation request`} />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
