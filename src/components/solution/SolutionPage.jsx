import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import LeadTrackLink from '../ui/LeadTrackLink';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowLink } from '../ui/primitives';
import { getSolution } from '../../data/solutions';
import { getRegion } from '../../data/regions';
import SolutionVisual from './SolutionVisual';
import SeoArticle from '../ui/SeoArticle';

function Highlighted({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) return text;
  const [a, b] = text.split(highlight);
  return (
    <>
      {a}
      <span className="text-brand">{highlight}</span>
      {b}
    </>
  );
}

function Check({ light = false }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${
        light ? 'bg-brand/10 text-brand' : 'bg-brand text-white'
      }`}
    >
      ✓
    </span>
  );
}

function Chips({ items, tone = 'dark' }) {
  const c = tone === 'dark' ? 'border-white/10 text-white/70' : 'border-ink/10 text-ink/70';
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className={`rounded-full border px-3 py-1.5 text-[12.5px] ${c}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

function Hero({ s, region }) {
  const homeHref = region.slug ? `/${region.slug}` : '/';
  const homeLabel = region.slug ? region.name : 'Home';
  const waHref = `https://wa.me/${region.whatsapp}?text=${encodeURIComponent(
    `Hello Absolute Solutions (${region.shortLabel}), I would like to discuss ${s.navLabel}.`
  )}`;

  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      <div className={`${CONTAINER} relative`}>
        <nav aria-label="Breadcrumb" className="reveal mb-8 text-center text-[13px] text-white/45">
          <a href={homeHref} className="hover:text-white">
            {homeLabel}
          </a>
          <span className="mx-2">/</span>
          <a href={s.categoryHubHref || '/saudi-arabia'} className="hover:text-white">
            {s.categoryName || s.category}
          </a>
          <span className="mx-2">/</span>
          <span className="text-white/75">{s.navLabel}</span>
        </nav>

        <div className="text-center">
          <div className="reveal flex flex-wrap items-center justify-center gap-2.5">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            {s.arPath && (
              <a
                href={s.arPath}
                lang="ar"
                dir="rtl"
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-white/85 transition-colors hover:border-brand/50 hover:text-white"
              >
                عرض بالعربية
              </a>
            )}
          </div>

          <h1
            className="reveal mx-auto mt-7 max-w-[1100px] text-[clamp(38px,6.8vw,96px)] font-medium leading-[1.01] text-white"
            style={{ '--d': '80ms' }}
          >
            <Highlighted text={s.title} highlight={s.highlight} />
          </h1>

          <p
            className="reveal mx-auto mt-7 max-w-[740px] text-[17px] leading-[1.68] text-white/65 sm:text-[18.5px]"
            style={{ '--d': '160ms' }}
          >
            {s.intro}
          </p>

          <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '240ms' }}>
            {region.ctaMode === 'whatsapp' ? (
              <>
                <LeadTrackLink
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  method="whatsapp_click"
                  regionId={region.id}
                  serviceName={s.canonicalSlug || s.slug}
                  className={BTN_PRIMARY}
                >
                  {region.primaryCtaLabel}
                </LeadTrackLink>
                <a href="#contact" className={BTN_GREY}>
                  {region.secondaryCtaLabel}
                </a>
              </>
            ) : (
              <>
                <a href="#contact" className={BTN_PRIMARY}>
                  {region.primaryCtaLabel}
                </a>
                {s.external ? (
                  <a href={s.external.href} target="_blank" rel="noopener noreferrer" className={BTN_GREY}>
                    {s.external.label}
                  </a>
                ) : (
                  <LeadTrackLink
                    href={region.phoneHref}
                    method="phone_click"
                    regionId={region.id}
                    serviceName={s.canonicalSlug || s.slug}
                    className={BTN_GREY}
                  >
                    {region.phone}
                  </LeadTrackLink>
                )}
              </>
            )}
          </div>

          <p className="reveal mt-4 text-[13px] text-white/45" style={{ '--d': '270ms' }}>
            {region.responsePromise}
          </p>

          {s.badges?.length > 0 && (
            <ul className="reveal mx-auto mt-10 flex max-w-[900px] flex-wrap justify-center gap-2" style={{ '--d': '300ms' }}>
              {s.badges.map((b, i) => (
                <li
                  key={b}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium ${
                    i === 0
                      ? 'bg-brand text-white'
                      : i === 1
                        ? 'bg-white text-ink'
                        : 'border border-white/12 bg-white/[0.04] text-white/80'
                  }`}
                >
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="reveal mx-auto mt-16 max-w-[1060px]" style={{ '--d': '360ms' }}>
          <SolutionVisual s={s} />
        </div>

        {s.stats?.length > 0 && (
          <div className={`mt-4 grid gap-3 sm:grid-cols-2 ${s.stats.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {s.stats.map((st, i) => (
              <div
                key={st.label}
                className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
                style={{ '--d': `${i * 80}ms` }}
              >
                <p
                  className={`font-medium leading-none tracking-[-0.04em] text-white ${
                    st.value.length > 7 ? 'text-[clamp(26px,2.4vw,34px)]' : 'text-[clamp(36px,4vw,54px)]'
                  }`}
                >
                  {st.value}
                </p>
                <p className="mt-3 text-[14px] text-white/50">{st.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  );
}

function LocalProof({ s, region }) {
  if (!s.localUseCase && !s.engagementModel) return null;
  return (
    <RevealSection className="bg-paper py-20 text-ink sm:py-28">
      <div className={CONTAINER}>
        <SectionHead
          tone="light"
          eyebrow={`Delivery & integrations · ${region.name}`}
          title={
            region.id === 'global'
              ? 'Global implementation, integrations & engagement model'
              : `Built for enterprise teams ${region.inPhrase}`
          }
          size="md"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {s.localUseCase && (
            <article className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">
                {region.id === 'global' ? 'Enterprise use case' : `${region.shortLabel} use case`}
              </p>
              <h3 className="mt-3 text-[20px] font-medium leading-[1.3] text-ink">{s.localUseCase.heading}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-ink/70">{s.localUseCase.scenario}</p>
              <div className="mt-5 rounded-2xl bg-white p-4 text-[14.5px] leading-[1.65] text-ink/85">
                <strong className="block text-ink">Measured outcome:</strong>
                {s.localUseCase.outcome}
              </div>
            </article>
          )}

          {s.localIntegrations?.length > 0 && (
            <article className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8" style={{ '--d': '80ms' }}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">Key integrations</p>
              <h3 className="mt-3 text-[20px] font-medium leading-[1.3] text-ink">
                Connects with your existing stack
              </h3>
              <ul className="mt-5 space-y-3">
                {s.localIntegrations.map((item) => (
                  <li key={item} className="flex gap-3 text-[14.5px] leading-[1.55] text-ink/80">
                    <Check light />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}

          {s.engagementModel && (
            <article className="reveal rounded-[var(--radius-card)] bg-ink p-8 text-white" style={{ '--d': '160ms' }}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft">Engagement model</p>
              <h3 className="mt-3 text-[20px] font-medium leading-[1.3] text-white">{s.engagementModel.heading}</h3>
              <dl className="mt-5 space-y-4 text-[14.5px]">
                <div>
                  <dt className="text-[12px] uppercase tracking-[0.12em] text-white/45">Delivery</dt>
                  <dd className="mt-1 leading-relaxed text-white/85">{s.engagementModel.delivery}</dd>
                </div>
                <div>
                  <dt className="text-[12px] uppercase tracking-[0.12em] text-white/45">Support hours</dt>
                  <dd className="mt-1 leading-relaxed text-white/85">{s.engagementModel.supportHours}</dd>
                </div>
                {s.engagementModel.pricingModel && (
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.12em] text-white/45">Commercial options</dt>
                    <dd className="mt-1 leading-relaxed text-white/85">{s.engagementModel.pricingModel}</dd>
                  </div>
                )}
              </dl>
            </article>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-ink/10 bg-white px-6 py-4 text-[13.5px] leading-relaxed text-ink/70">
          {s.complianceNote || region.complianceNote}
        </div>
      </div>
    </RevealSection>
  );
}

function Overview({ s }) {
  const o = s.overview;
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
        <div>
          <div className="reveal">
            <Eyebrow tone="light">Overview</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {o.heading}
          </h2>
          <div className="reveal mt-7 space-y-5 text-[17px] leading-[1.75] text-ink/65" style={{ '--d': '160ms' }}>
            {o.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
        {o.glance?.length > 0 && (
          <div className="reveal self-start rounded-[var(--radius-card)] bg-paper-2 p-8 sm:p-10" style={{ '--d': '200ms' }}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/45">At a glance</p>
            <ul className="mt-6 space-y-4">
              {o.glance.map((g) => (
                <li key={g} className="flex gap-3 text-[16px] leading-[1.5] text-ink/85">
                  <Check light />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </RevealSection>
  );
}

function Features({ s }) {
  return (
    <RevealSection className="py-24 sm:py-36">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Key features"
          title={s.featuresHeading || 'Everything you need, in one platform'}
          sub={s.featuresSub}
        />
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {s.features.map((f, i) => (
            <article
              key={f.title}
              className={`reveal flex flex-col rounded-[var(--radius-card)] border p-8 transition-colors duration-300 ${
                i === 0 ? 'border-brand/40 bg-brand/[0.08]' : 'border-white/[0.08] bg-ink-2 hover:border-white/20'
              }`}
              style={{ '--d': `${(i % 3) * 80}ms` }}
            >
              <span className="text-[13px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-[24px] font-medium leading-[1.15] text-white">{f.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-white/55">{f.desc}</p>
              {f.tags?.length > 0 && (
                <div className="mt-6">
                  <Chips items={f.tags} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Flow({ s }) {
  const steps = s.flow.steps;
  return (
    <RevealSection className="pb-24 sm:pb-36">
      <div className={CONTAINER}>
        <SectionHead eyebrow="How it works" title={s.flow.heading} sub={s.flow.sub} size="md" />
        <ol
          className={`mt-12 grid gap-4 sm:grid-cols-2 ${
            steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {steps.map((st, i) => (
            <li
              key={st.title}
              className="reveal relative rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
              style={{ '--d': `${i * 90}ms` }}
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-medium ${
                  i === steps.length - 1 ? 'bg-brand text-white' : 'bg-white/[0.08] text-white'
                }`}
              >
                {i + 1}
              </span>
              <h3 className="mt-8 text-[20px] font-medium leading-[1.2] text-white">{st.title}</h3>
              {st.desc && <p className="mt-2 text-[14px] leading-[1.65] text-white/50">{st.desc}</p>}
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}

function Details({ s }) {
  const d = s.details;
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="In depth" title={d.heading} sub={d.sub} size="md" />
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {d.groups.map((g, i) => (
            <article key={g.title} className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8 sm:p-10" style={{ '--d': `${(i % 2) * 100}ms` }}>
              <h3 className="text-[24px] font-medium leading-[1.2]">{g.title}</h3>
              <ul className="mt-6 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15.5px] leading-[1.55] text-ink/75">
                    <Check light />
                    {it}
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

function DataTable({ t, tone }) {
  return (
    <RevealSection className={tone === 'light' ? 'bg-paper pb-24 text-ink sm:pb-32' : 'py-24 sm:py-32'}>
      <div className={CONTAINER}>
        <SectionHead tone={tone} title={t.heading} sub={t.sub} size="md" />
        <div
          className={`reveal mt-12 overflow-x-auto rounded-[var(--radius-card)] border ${
            tone === 'light' ? 'border-ink/[0.08] bg-white' : 'border-white/[0.08] bg-ink-2'
          }`}
        >
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className={tone === 'light' ? 'bg-paper-2' : 'bg-white/[0.03]'}>
                {t.columns.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                      tone === 'light' ? 'text-ink/50' : 'text-white/45'
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r[0]} className={`border-t ${tone === 'light' ? 'border-ink/[0.06]' : 'border-white/[0.06]'}`}>
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-6 py-4 align-top text-[15px] leading-[1.6] ${
                        j === 0
                          ? tone === 'light'
                            ? 'font-medium text-ink'
                            : 'font-medium text-white'
                          : tone === 'light'
                            ? 'text-ink/65'
                            : 'text-white/60'
                      }`}
                    >
                      {cell}
                    </td>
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

function Benefits({ s }) {
  return (
    <RevealSection className="py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Business benefits" title={s.benefitsHeading || 'Why it matters'} />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {s.benefits.map((b, i) => (
            <article
              key={b.title}
              className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8 sm:p-10"
              style={{ '--d': `${(i % 2) * 100}ms` }}
            >
              <span className="text-[36px] font-medium leading-none tracking-[-0.04em] text-white/[0.16]">0{i + 1}</span>
              <h3 className="mt-5 text-[26px] font-medium leading-[1.15] text-white">{b.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-white/60">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Ecosystem({ s }) {
  const blocks = [
    s.industries?.length && { title: s.industriesHeading || 'Who it is for', items: s.industries },
    s.integrations?.length && { title: s.integrationsHeading || 'Integrations & technology', items: s.integrations },
    s.standards?.length && { title: s.standardsHeading || 'Standards & frameworks supported', items: s.standards },
  ].filter(Boolean);
  if (!blocks.length) return null;
  return (
    <RevealSection className="pb-24 pt-10 sm:pb-32">
      <div className={`${CONTAINER} grid gap-4 ${blocks.length === 3 ? 'lg:grid-cols-3' : blocks.length === 2 ? 'lg:grid-cols-2' : ''}`}>
        {blocks.map((b, i) => (
          <div key={b.title} className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8" style={{ '--d': `${i * 90}ms` }}>
            <h2 className="text-[22px] font-medium text-white">{b.title}</h2>
            <div className="mt-6">
              <Chips items={b.items} />
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}

function RelatedGuides({ guides }) {
  if (!guides?.length) return null;
  return (
    <RevealSection className="py-20">
      <div className={CONTAINER}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Implementation guides</Eyebrow>
            <h2 className="mt-4 text-[clamp(26px,3.2vw,40px)] font-medium text-white">Related technical resources</h2>
          </div>
          <a href="/guides" className="text-[14px] font-medium text-brand-soft hover:text-white">
            Browse all guides →
          </a>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {guides.map((g) => (
            <a
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
            >
              <div>
                <p className="text-[12px] font-medium text-brand-soft">{g.type}</p>
                <h3 className="mt-3 text-[18px] font-medium leading-[1.35] text-white">{g.title}</h3>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.65] text-white/55">{g.shortAnswer}</p>
              </div>
              <span className="mt-6 text-[13.5px] font-medium text-white group-hover:text-brand-soft">Read guide →</span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Plans({ s }) {
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="Pricing" title={s.plans.heading} sub={s.plans.sub} size="md" />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {s.plans.items.map((p, i) => (
            <article
              key={p.name}
              className={`reveal flex flex-col rounded-[var(--radius-card)] p-8 ${i === 1 ? 'bg-ink text-white' : 'bg-paper-2'}`}
              style={{ '--d': `${i * 90}ms` }}
            >
              <p className={`text-[14px] font-medium ${i === 1 ? 'text-brand-soft' : 'text-brand'}`}>{p.name}</p>
              <p className="mt-4 text-[44px] font-medium leading-none tracking-[-0.04em]">
                {p.price}
                {p.period && <span className={`text-[16px] ${i === 1 ? 'text-white/50' : 'text-ink/45'}`}>{p.period}</span>}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className={`flex gap-3 text-[15px] ${i === 1 ? 'text-white/80' : 'text-ink/75'}`}>
                    <Check light={i !== 1} />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`${i === 1 ? BTN_PRIMARY : 'inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[15px] font-medium text-white hover:bg-ink-4'} mt-8`}
              >
                Get started
              </a>
            </article>
          ))}
        </div>
        {s.plans.note && <p className="mt-6 text-center text-[13px] text-ink/45">{s.plans.note}</p>}
      </div>
    </RevealSection>
  );
}

function Faq({ s, region }) {
  return (
    <RevealSection id="faq" className="bg-paper py-24 text-ink sm:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="reveal">
            <Eyebrow tone="light">FAQ</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {s.navLabel} <span className="text-ink/35">questions, answered</span>
          </h2>
          <p className="reveal mt-6 max-w-[380px] text-[16px] leading-[1.7] text-ink/55" style={{ '--d': '160ms' }}>
            Can&apos;t find your answer? Our {region.name} specialists are ready to help.
          </p>
          <ArrowLink href="#contact" tone="light" className="reveal mt-6">
            Ask our experts
          </ArrowLink>
        </div>
        <div className="space-y-3">
          {s.faqs.map((f, i) => (
            <details
              key={f.q}
              className="reveal group rounded-[22px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:px-8"
              style={{ '--d': `${Math.min(i, 4) * 60}ms` }}
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-medium leading-[1.35] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Related({ s }) {
  const items = s.relatedItems || [];
  if (!items.length) return null;
  return (
    <RevealSection className="py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Related solutions" title="Explore more from Absolute Solutions" size="md" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map((r, i) => (
            <a
              key={r.href}
              href={r.href}
              className="reveal group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8 transition-colors duration-300 hover:border-white/25"
              style={{ '--d': `${i * 90}ms` }}
            >
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-brand-soft">{r.category}</p>
                <h3 className="mt-4 text-[24px] font-medium leading-[1.15] text-white">{r.navLabel}</h3>
                <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.65] text-white/50">{r.intro}</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-white">
                Learn more
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

function Contact({ s, region }) {
  return (
    <RevealSection id="contact" className="pb-10 pt-8">
      <div className={CONTAINER}>
        <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
          <div>
            <div className="reveal">
              <Eyebrow>Free assessment</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.04] text-white" style={{ '--d': '80ms' }}>
              Talk to us about <span className="text-brand">{s.navLabel}</span>
            </h2>
            <p className="reveal mt-6 max-w-[460px] text-[16px] leading-[1.7] text-white/60" style={{ '--d': '160ms' }}>
              Tell us what you need and a specialist from our {region.name} team will reply with an assessment, integration plan and next steps.
            </p>
            <div className="reveal mt-8 space-y-2 text-[15.5px]" style={{ '--d': '220ms' }}>
              {region.office?.fullAddress && <p className="text-[14px] text-white/55">{region.office.fullAddress}</p>}
              <a href={`mailto:${region.email}`} className="block text-white hover:text-brand-soft">
                {region.email}
              </a>
              <a href={region.phoneHref} className="block text-white/70 hover:text-white">
                {region.phone}
              </a>
            </div>
          </div>
          <div className="reveal" style={{ '--d': '120ms' }}>
            <ContactForm
              regionId={region.id}
              subject={`${s.title} — enquiry`}
              defaultService={s.navLabel}
            />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export default function SolutionPage({ slug, solution }) {
  const s = solution || getSolution(slug);
  if (!s) return null;
  const region = s.region || getRegion(s.market || 'sa');

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="service"
        marketRegion={region.id}
        serviceCategory={s.categorySlug || 'solutions'}
        pageLanguage={region.locale}
      />
      <SiteNav contactHref="#contact" regionId={region.id} />
      <main>
        <Hero s={s} region={region} />
        <LocalProof s={s} region={region} />
        {s.overview && <Overview s={s} />}
        {s.features?.length > 0 && <Features s={s} />}
        {s.flow && <Flow s={s} />}
        {s.details && <Details s={s} />}
        {s.tables?.map((t) => (
          <DataTable key={t.heading} t={t} tone="light" />
        ))}
        {s.benefits?.length > 0 && <Benefits s={s} />}
        <Ecosystem s={s} />
        {s.article && <SeoArticle article={s.article} />}
        <RelatedGuides guides={s.relatedGuides} />
        {s.plans && <Plans s={s} />}
        {s.faqs?.length > 0 && <Faq s={s} region={region} />}
        <Related s={s} />
        <Contact s={s} region={region} />
      </main>
      <SiteFooter contactHref="#contact" regionId={region.id} />
    </div>
  );
}
