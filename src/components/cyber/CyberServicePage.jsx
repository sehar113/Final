import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead } from '../ui/primitives';
import { Icon, Breadcrumb, GridTexture, RelatedServices, QuoteSection } from './shared';

/*
 * Template for every service page except VAPT (which has its own layout):
 * cybersecurity (src/data/cyber/services.js), AI (src/data/ai.js) and software (src/data/software.js).
 * `crumb` sets the middle breadcrumb, `cards` the lookup used for related services.
 */

/* ---------- 1. Banner ---------- */

function CoveragePanel({ page }) {
  const items = page.covers.slice(0, 6);
  return (
    <div className="reveal relative" style={{ '--d': '240ms' }} aria-hidden="true">
      <div className="absolute -inset-8 rounded-[40px] bg-brand/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 font-mono text-[12px] text-white/45">{page.panelTitle || `${page.slug} · active`}</span>
          <span className="anim-pulse ml-auto flex items-center gap-1.5 font-mono text-[11px] text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {page.panelStatus || 'protected'}
          </span>
        </div>

        <div className="grid grid-cols-[120px_1fr] gap-5 p-5 sm:grid-cols-[150px_1fr]">
          <div className="relative flex aspect-square items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.08)" />
              <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(255,255,255,.08)" />
              <circle cx="50" cy="50" r="16" fill="none" stroke="rgba(255,255,255,.08)" />
              <g className="anim-sweep">
                <circle cx="50" cy="50" r="46" fill="none" stroke="none" />
                <path d="M50 50 L50 4 A46 46 0 0 1 89 26 Z" fill="url(#sweep)" />
              </g>
              <defs>
                <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="rgba(133,19,10,0.55)" />
                  <stop offset="1" stopColor="rgba(133,19,10,0)" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="30" r="2.2" fill="#e2786a" className="anim-pulse" />
              <circle cx="34" cy="64" r="1.8" fill="#e2786a" className="anim-pulse" />
            </svg>
            <Icon name="shield" size={30} className="relative text-white" />
          </div>
          <ul className="grid content-center gap-2">
            {items.map((c, i) => (
              <li key={c.id} className="flex items-center gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === 1 ? 'bg-brand anim-pulse' : 'bg-white/40'}`} />
                <span className="truncate text-[12.5px] text-white/75">{c.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Hero({ page, crumb }) {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            ...(crumb ? [crumb] : []),
            { label: page.navLabel },
          ]}
        />
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{page.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(44px,6.6vw,92px)] font-medium leading-[0.98]" style={{ '--d': '80ms' }}>
              {page.title} <span className="text-brand">{page.titleAccent}</span>
            </h1>
            <p className="reveal mt-6 text-[clamp(20px,2vw,26px)] font-medium leading-[1.3] text-white/85" style={{ '--d': '140ms' }}>
              {page.lead}
            </p>
            <p className="reveal mt-4 max-w-[560px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
              {page.intro}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '260ms' }}>
              <a href="#quote" className={BTN_PRIMARY}>Request a Consultation</a>
              <a href="#covered" className={BTN_GREY}>What&apos;s covered</a>
            </div>
            <dl className="reveal mt-12 grid max-w-[520px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-7" style={{ '--d': '320ms' }}>
              {page.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="m-0 text-[clamp(26px,2.8vw,38px)] font-medium leading-none">{s.value}</dd>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
          <CoveragePanel page={page} />
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- 2. What's covered ---------- */

function Covered({ page }) {
  const many = page.covers.length > 4;
  return (
    <RevealSection id="covered" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="What's covered" title={page.coversHeading} sub={page.coversSub} size="md" />
        <div className={`mt-16 grid gap-4 md:grid-cols-2 ${many ? 'xl:grid-cols-4' : ''}`}>
          {page.covers.map((c, i) => (
            <article
              key={c.id}
              id={c.id}
              className={`reveal group relative scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink transition-colors duration-500 hover:border-brand/40 ${
                many ? 'p-7' : 'p-8 sm:p-10'
              }`}
              style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/15"
              />
              <span className="relative font-mono text-[12px] text-brand-soft">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={`relative mt-4 font-medium leading-tight ${many ? 'text-[20px]' : 'text-[26px]'}`}>{c.title}</h3>
              <p className="relative mt-3 text-[15px] leading-[1.6] text-white/60">{c.desc}</p>
              <ul className="relative mt-6 grid gap-2 border-t border-white/[0.07] pt-5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[14px] text-white/70">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand" />
                    {p}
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

/* ---------- 3. Delivery models (optional) ---------- */

function Models({ page }) {
  if (!page.models?.length) return null;
  return (
    <RevealSection id="models" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="Engagement models" title={page.modelsHeading} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {page.models.map((m, i) => (
            <article
              key={m.name}
              className={`reveal relative flex flex-col rounded-[var(--radius-card)] border p-8 sm:p-9 ${
                m.recommended ? 'border-brand/40 bg-white shadow-[0_30px_70px_-40px_rgba(133,19,10,0.55)]' : 'border-ink/[0.08] bg-paper-2'
              }`}
              style={{ '--d': `${i * 90}ms` }}
            >
              {m.recommended && (
                <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[11.5px] font-medium text-white">Most chosen</span>
              )}
              <span className="font-mono text-[13px] text-brand">0{i + 1}</span>
              <h3 className="mt-5 text-[26px] font-medium leading-tight">{m.name}</h3>
              <p className="mt-3 text-[16px] font-medium text-ink/80">{m.tagline}</p>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink/60">{m.desc}</p>
              <div className="mt-auto pt-8">
                <p className="border-t border-ink/[0.08] pt-5 text-[13.5px] text-ink/55">
                  <span className="font-medium text-ink/80">Best for: </span>
                  {m.bestFor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- 4. Process ---------- */

function Process({ page }) {
  return (
    <RevealSection id="process" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="reveal">
            <Eyebrow>Our process</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            How it works, in <span className="text-brand">{page.steps.length} steps</span>
          </h2>
          <p className="reveal mt-6 max-w-[420px] text-[16.5px] leading-[1.7] text-white/55" style={{ '--d': '160ms' }}>
            A clear, transparent path from the first call to measurable results.
          </p>
          <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`} style={{ '--d': '220ms' }}>
            Talk to a consultant
          </a>
        </div>
        <ol className="relative m-0 list-none p-0">
          <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-brand via-white/15 to-brand" />
          {page.steps.map((s, i) => (
            <li key={s.title} className="reveal relative flex gap-6 pb-10 last:pb-0" style={{ '--d': `${Math.min(i, 4) * 60}ms` }}>
              <span
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-[17px] font-medium ${
                  i === page.steps.length - 1 ? 'border-brand bg-brand text-white' : 'border-white/12 bg-ink-2 text-white'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="pt-2.5">
                <h3 className="text-[22px] font-medium leading-tight">{s.title}</h3>
                <p className="mt-2.5 max-w-[540px] text-[15.5px] leading-[1.65] text-white/60">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}

/* ---------- 5. Deliverables ---------- */

const DELIVERABLE_ICONS = ['chart', 'doc', 'award'];

function Deliverables({ page }) {
  return (
    <RevealSection id="deliverables" className="scroll-mt-24 bg-paper-2 py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="What you receive" title={<>Clear outputs for <em>every reader</em></>} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {page.deliverables.map((d, i) => (
            <article
              key={d.title}
              className={`reveal flex flex-col rounded-[var(--radius-card)] p-8 sm:p-9 ${d.featured ? 'bg-ink text-white' : 'border border-ink/[0.08] bg-white'}`}
              style={{ '--d': `${i * 90}ms` }}
            >
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${d.featured ? 'bg-brand text-white' : 'bg-brand/10 text-brand'}`}>
                <Icon name={DELIVERABLE_ICONS[i % 3]} />
              </span>
              <p className={`mt-7 text-[12px] font-semibold uppercase tracking-[0.14em] ${d.featured ? 'text-brand-soft' : 'text-brand'}`}>{d.audience}</p>
              <h3 className="mt-2 text-[24px] font-medium leading-tight">{d.title}</h3>
              <p className={`mt-3 text-[15px] leading-[1.65] ${d.featured ? 'text-white/60' : 'text-ink/60'}`}>{d.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- Page ---------- */

export default function CyberServicePage({ page, crumb, cards = {}, quoteText }) {
  const related = (page.related || []).map((slug) => cards[slug]).filter(Boolean);
  const quoteServices = page.covers.map((c) => c.title).concat('Not sure yet, need advice');
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={page} crumb={crumb} />
        <Covered page={page} />
        <Models page={page} />
        <Process page={page} />
        <Deliverables page={page} />
        <FaqSection title={page.navLabel} faqs={page.faqs} contactHref="#quote" withSchema={false} />
        <RelatedServices cards={related} />
        <QuoteSection
          heading="Request a"
          accent="Consultation"
          {...(quoteText ? { text: quoteText } : {})}
          services={quoteServices}
          subject={`${page.navLabel} quote request`}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
