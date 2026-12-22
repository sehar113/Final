import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Icon, Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import { IntroBlock, CardGrid, StepRow } from '../cyber/blocks';
import { PLATFORM } from '../../data/services';
import PlatformVisual from './PlatformVisual';

/*
 * Building blocks for detail pages, plus the template for every page under /platform/[slug].
 * All text and illustrations come from one file per page: src/data/platform/<slug>.js
 * The Services, Solutions and industry pages use the same blocks: src/components/content/ContentPage.jsx
 */

/** "Know what is *running*" → the part between asterisks is shown in the brand colour. */
export const accent = (text) => text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

/** The brand red is too dark to read on a dark background, so headings there use the lighter tint. */
export const SOFT_EM = '[&_h2_em]:!text-brand-soft';

export function Hero({ page, crumb, moreLabel = 'See what it does' }) {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, ...(crumb ? [crumb] : []), { label: page.navLabel }]} />
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <div className="reveal is-in">
              <Eyebrow>{page.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal is-in mt-7 text-[clamp(40px,5.4vw,76px)] font-medium leading-[1]">
              {page.title} <span className="text-brand-soft">{page.titleAccent}</span>
            </h1>
            <p className="reveal is-in mt-6 text-[clamp(19px,1.8vw,24px)] font-medium leading-[1.35] text-white/90">{page.lead}</p>
            <p className="reveal is-in mt-4 max-w-[580px] text-[17px] leading-[1.7] text-white/70">{page.intro}</p>
            <div className="reveal is-in mt-9 flex flex-wrap gap-3">
              <a href="#quote" className={BTN_PRIMARY}>Request a Consultation</a>
              <a href="#capabilities" className={BTN_GREY}>{moreLabel}</a>
            </div>
          </div>
          <div className="reveal is-in relative">
            <div aria-hidden="true" className="absolute -inset-8 rounded-[60px] bg-brand/25 blur-3xl" />
            <PlatformVisual v={page.hero} />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

/** Alternating rows: text on one side, an illustration on the other. */
export function Features({ id = 'capabilities', eyebrow = 'Capabilities', title, sub, items }) {
  return (
    <RevealSection id={id} className="scroll-mt-24 border-t border-white/[0.05] bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow={eyebrow} title={accent(title)} sub={sub} size="md" className={SOFT_EM} />
        <div className="mt-20 grid gap-24 lg:gap-32">
          {items.map((f, i) => (
            <article key={f.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <h3 className="reveal text-[clamp(26px,2.8vw,40px)] font-medium leading-[1.1]">{f.title}</h3>
                <p className="reveal mt-5 text-[16.5px] leading-[1.75] text-white/70" style={{ '--d': '80ms' }}>{f.desc}</p>
                <ul className="reveal mt-7 grid gap-3" style={{ '--d': '140ms' }}>
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15.5px] leading-[1.5] text-white/85">
                      <Icon name="check" size={17} className="mt-[3px] shrink-0 text-brand-soft" />
                      {p}
                    </li>
                  ))}
                </ul>
                {f.link && (
                  <a href={f.link.href} className="reveal group mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-brand-soft hover:text-white" style={{ '--d': '200ms' }}>
                    {f.link.label}
                    <ArrowIcon />
                  </a>
                )}
              </div>
              <div className="reveal" style={{ '--d': '120ms' }}>
                <PlatformVisual v={f.visual} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/** Comparison table. Scrolls sideways on small screens. */
export function Compare({ title, sub, cols, rows }) {
  return (
    <RevealSection id="compare" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Compare" title={accent(title)} sub={sub} size="md" className={SOFT_EM} />
        <div className="reveal mt-14 overflow-x-auto rounded-[24px] border border-white/[0.1] bg-ink" tabIndex={0} role="region" aria-label={title.replaceAll('*', '')}>
          <table className={`w-full text-left text-[15px] leading-[1.55] ${cols.length > 3 ? 'min-w-[860px]' : 'min-w-[640px]'}`}>
            <thead>
              <tr className="border-b border-white/15">
                {cols.map((c) => (
                  <th key={c} scope="col" className="p-5 text-[16px] font-medium text-white">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([head, ...cells]) => (
                <tr key={head} className="border-b border-white/[0.07] last:border-b-0">
                  <th scope="row" className="p-5 align-top font-medium text-white/90">{head}</th>
                  {cells.map((c, i) => (
                    <td key={i} className="p-5 align-top text-white/70">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </RevealSection>
  );
}

/** What Absolute Solutions brings: Raptor Eye modules, services and project work. */
export function Delivery({ page, eyebrow = 'How we deliver it' }) {
  const d = page.delivery;
  return (
    <RevealSection id="delivery" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="reveal">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4vw,54px)] font-medium leading-[1.05] [&_em]:text-brand-soft">{accent(d.title)}</h2>
          <p className="reveal mt-6 max-w-[460px] text-[16.5px] leading-[1.75] text-white/70">{d.text}</p>
          <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`}>Talk to a consultant</a>
        </div>
        <ul className="border-t border-white/12">
          {d.items.map((it) => {
            const Tag = it.href ? 'a' : 'div';
            return (
              <li key={it.title} className="reveal border-b border-white/12">
                <Tag href={it.href} className="group grid gap-2 py-7 sm:grid-cols-[130px_1fr_auto] sm:gap-6">
                  <span className="pt-1 text-[13px] text-brand-soft">{it.type}</span>
                  <span>
                    <span className="block text-[20px] font-medium leading-tight text-white">{it.title}</span>
                    <span className="mt-2 block text-[15px] leading-[1.65] text-white/65">{it.desc}</span>
                  </span>
                  {it.href && <ArrowIcon className="mt-2 text-brand-soft transition-transform group-hover:translate-x-1 max-sm:hidden" />}
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    </RevealSection>
  );
}

export function Terms({ page }) {
  return (
    <RevealSection id="key-terms" className="scroll-mt-24 bg-paper-2 py-24 text-ink sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20`}>
        <h2 className="reveal text-[clamp(30px,3.4vw,46px)] font-medium leading-[1.06]">{page.navLabel}: key terms</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {page.terms.map((x) => (
            <div key={x.t} className="reveal border-t border-ink/15 pt-5">
              <dt className="text-[18px] font-medium">{x.t}</dt>
              <dd className="m-0 mt-2 text-[15px] leading-[1.65] text-ink/70">{x.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </RevealSection>
  );
}

/** Links to every page of a section, so readers and search engines can move between them. */
export function SectionDirectory({ title, columns, current }) {
  return (
    <RevealSection id="section-pages" className="border-t border-white/[0.05] bg-ink-2 py-20 sm:py-24">
      <div className={CONTAINER}>
        <h2 className="reveal text-[clamp(26px,3vw,40px)] font-medium leading-tight">{title}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title} className="reveal">
              <h3 className="text-[14px] leading-snug text-white/60">{c.title}</h3>
              <ul className="mt-4 grid border-t border-white/10">
                {c.items.map((l) => (
                  <li key={l.href} className="border-b border-white/10">
                    {l.href === current ? (
                      <span aria-current="page" className="block py-3 text-[16px] text-brand-soft">{l.label}</span>
                    ) : (
                      <a href={l.href} className="group flex items-center justify-between gap-3 py-3 text-[16px] text-white/90 hover:text-white">
                        {l.label}
                        <ArrowIcon className="shrink-0 text-brand-soft transition-transform group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export default function PlatformPage({ page }) {
  const path = `/platform/${page.slug}`;
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={page} crumb={{ label: 'Platform', href: '/platform' }} />
        <IntroBlock id="what-is" eyebrow="The basics" title={accent(page.what.title)} paragraphs={page.what.paragraphs} points={page.what.points} />
        <CardGrid id="why" eyebrow="Why it matters" title={accent(page.why.title)} sub={page.why.sub} items={page.why.items} tone="light2" cols={3} icon="radar" />
        <Features title={page.features.title} sub={page.features.sub} items={page.features.items} />
        <StepRow id="how-it-works" eyebrow="How it works" title={accent(page.steps.title)} steps={page.steps.items} tone="light" />
        <CardGrid id="use-cases" eyebrow="Use cases" title={accent(page.useCases.title)} items={page.useCases.items} tone="light2" cols={3} icon="check" />
        <Compare {...page.compare} />
        <Delivery page={page} />
        <CardGrid id="compliance" eyebrow="Compliance" title={accent(page.compliance.title)} sub={page.compliance.sub} items={page.compliance.items} tone="light" cols={page.compliance.items.length === 3 ? 3 : 4} icon="award" />
        <Terms page={page} />
        <FaqSection title={page.navLabel} faqs={page.faqs} contactHref="#quote" withSchema={false} />
        <SectionDirectory title="Explore the rest of the platform" columns={PLATFORM.columns} current={path} />
        <QuoteSection
          heading="Talk to us about"
          accent={page.navLabel}
          text="Tell us your name, email and company, and what you need to protect. A security consultant will reply with next steps."
          services={[page.navLabel, 'Raptor Eye demo', 'Not sure yet, need advice']}
          subject={`${page.navLabel} enquiry`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
