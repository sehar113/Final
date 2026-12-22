import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Icon } from './shared';
import { INDUSTRIES } from '../../data/services';

/* Content sections used by the VAPT and SOC main pages. */

const tones = {
  dark: { section: 'bg-ink', card: 'border-white/[0.08] bg-ink-2', text: 'text-white/60', head: 'dark' },
  dark2: { section: 'border-t border-white/[0.05] bg-ink-2', card: 'border-white/[0.08] bg-ink', text: 'text-white/60', head: 'dark' },
  light: { section: 'bg-paper text-ink', card: 'border-ink/[0.08] bg-white', text: 'text-ink/60', head: 'light' },
  light2: { section: 'bg-paper-2 text-ink', card: 'border-ink/[0.08] bg-white', text: 'text-ink/60', head: 'light' },
};

const COLS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };

/** "What is X?" section: heading on the left, paragraphs and key points on the right. */
export function IntroBlock({ id, eyebrow, title, paragraphs = [], points = [], tone = 'light' }) {
  const t = tones[tone];
  const light = t.head === 'light';
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
        <div>
          <div className="reveal">
            <Eyebrow tone={t.head}>{eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04] [&_em]:text-brand" style={{ '--d': '80ms' }}>
            {title}
          </h2>
        </div>
        <div>
          {paragraphs.map((p, i) => (
            <p key={i} className={`reveal text-[17px] leading-[1.75] ${t.text} ${i ? 'mt-5' : ''}`} style={{ '--d': `${120 + i * 60}ms` }}>
              {p}
            </p>
          ))}
          {points.length > 0 && (
            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {points.map((p, i) => (
                <li
                  key={p.title}
                  className={`reveal rounded-[22px] border p-6 ${t.card}`}
                  style={{ '--d': `${Math.min(i, 4) * 60}ms` }}
                >
                  <p className="text-[18px] font-medium leading-tight">{p.title}</p>
                  <p className={`mt-2 text-[14.5px] leading-[1.6] ${light ? 'text-ink/60' : 'text-white/55'}`}>{p.desc}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </RevealSection>
  );
}

/** Grid of cards with a heading. Items: { title, desc, href?, tag?, points? }. */
export function CardGrid({ id, eyebrow, title, sub, items, tone = 'dark', cols = 3, numbered = false, icon }) {
  const t = tones[tone];
  const light = t.head === 'light';
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={CONTAINER}>
        <SectionHead tone={t.head} eyebrow={eyebrow} title={title} sub={sub} size="md" />
        <div className={`mt-16 grid gap-3 ${COLS[cols]}`}>
          {items.map((it, i) => {
            const Tag = it.href ? 'a' : 'article';
            return (
              <Tag
                key={it.title}
                href={it.href}
                className={`reveal group flex flex-col rounded-[24px] border p-7 ${t.card} ${it.href ? 'transition-colors duration-500 hover:border-brand/40' : ''}`}
                style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
              >
                <span className="flex items-center justify-between gap-3">
                  {numbered ? (
                    <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, '0')}</span>
                  ) : (
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${light ? 'bg-brand/10' : 'bg-brand/15'} text-brand`}>
                      <Icon name={it.icon || icon || 'shield'} size={21} />
                    </span>
                  )}
                  {it.href && <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                  {it.tag && !it.href && (
                    <span className="rounded-full bg-brand px-3 py-1 text-[11.5px] font-medium text-white">{it.tag}</span>
                  )}
                </span>
                <h3 className="mt-6 text-[20px] font-medium leading-tight">{it.title}</h3>
                <p className={`mt-2.5 text-[15px] leading-[1.65] ${t.text}`}>{it.desc}</p>
                {it.points && (
                  <ul className="mt-5 grid gap-2">
                    {it.points.map((p) => (
                      <li key={p} className={`flex items-center gap-2.5 text-[14px] ${light ? 'text-ink/75' : 'text-white/75'}`}>
                        <Icon name="check" size={15} className="shrink-0 text-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </Tag>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}

/** Numbered steps in a row of cards (for short processes and maturity levels). */
export function StepRow({ id, eyebrow, title, sub, steps, tone = 'dark2', highlightLast = true }) {
  const t = tones[tone];
  const light = t.head === 'light';
  const cols = steps.length > 4 ? 'sm:grid-cols-2 lg:grid-cols-5' : 'sm:grid-cols-2 lg:grid-cols-4';
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={CONTAINER}>
        <SectionHead tone={t.head} eyebrow={eyebrow} title={title} sub={sub} size="md" />
        <ol className={`mt-16 grid list-none gap-3 p-0 ${cols}`}>
          {steps.map((s, i) => {
            const hot = highlightLast && i === steps.length - 1;
            return (
              <li
                key={s.title}
                className={`reveal flex flex-col rounded-[24px] border p-6 ${hot ? 'border-brand bg-brand text-white' : t.card}`}
                style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
              >
                <span className={`font-mono text-[12px] ${hot ? 'text-white/80' : 'text-brand'}`}>{s.num || String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-[19px] font-medium leading-tight">{s.title}</h3>
                <p className={`mt-2.5 text-[14.5px] leading-[1.6] ${hot ? 'text-white/85' : light ? 'text-ink/60' : 'text-white/60'}`}>{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </RevealSection>
  );
}

/** Industries We Serve: links to the industry pages on raptoreye.net. */
export function IndustriesServe({ id = 'industries', title, sub, descs = {}, tone = 'dark' }) {
  const t = tones[tone];
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={CONTAINER}>
        <SectionHead tone={t.head} eyebrow="Industries we serve" title={title} sub={sub} size="md" />
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.items.map((it, i) => (
            <a
              key={it.id}
              href={it.href}
              className={`reveal group flex min-h-[170px] flex-col rounded-[24px] border p-6 transition-colors duration-500 hover:border-brand/40 ${t.card}`}
              style={{ '--d': `${Math.min(i, 5) * 50}ms` }}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, '0')}</span>
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-auto pt-8 text-[18px] font-medium leading-tight">{it.label}</span>
              {descs[it.id] && <span className={`mt-2 text-[14px] leading-[1.55] ${t.text}`}>{descs[it.id]}</span>}
            </a>
          ))}
          <a
            href={INDUSTRIES.href}
            className="reveal group flex min-h-[170px] flex-col justify-between rounded-[24px] bg-brand p-6 text-white"
            style={{ '--d': '300ms' }}
          >
            <ArrowIcon className="self-end transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="text-[18px] font-medium leading-tight">All industries on Raptor Eye</span>
          </a>
        </div>
      </div>
    </RevealSection>
  );
}

/** Deliverables: a dark card listing what the client receives, plus supporting cards. */
export function Deliverables({ id = 'deliverables', eyebrow, title, sub, listTitle, list, cards = [], tone = 'light2' }) {
  const t = tones[tone];
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={CONTAINER}>
        <SectionHead tone={t.head} eyebrow={eyebrow} title={title} sub={sub} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <article className="reveal rounded-[var(--radius-card)] bg-ink p-8 text-white sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
              <Icon name="doc" />
            </span>
            <h3 className="mt-6 text-[24px] font-medium leading-tight">{listTitle}</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {list.map((r) => (
                <li key={r} className="flex items-center gap-2.5 text-[15px] text-white/80">
                  <Icon name="check" size={15} className="shrink-0 text-brand" />
                  {r}
                </li>
              ))}
            </ul>
          </article>
          <div className="grid gap-4">
            {cards.map((c, i) => (
              <article key={c.title} className={`reveal rounded-[var(--radius-card)] border p-8 ${t.card}`} style={{ '--d': `${(i + 1) * 80}ms` }}>
                <h3 className="text-[21px] font-medium leading-tight">{c.title}</h3>
                <p className={`mt-2.5 text-[15px] leading-[1.65] ${t.text}`}>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

/** Readable list of services: one row per service, title on the left, details on the right. */
export function ServiceList({ id = 'services', eyebrow, title, sub, items, bulletsTitle = 'What we cover', tone = 'dark2' }) {
  const t = tones[tone];
  const light = t.head === 'light';
  return (
    <RevealSection id={id} className={`scroll-mt-24 py-24 sm:py-32 ${t.section}`}>
      <div className={CONTAINER}>
        <SectionHead tone={t.head} eyebrow={eyebrow} title={title} sub={sub} size="md" />
        <ol className={`mt-16 list-none border-t p-0 ${light ? 'border-ink/10' : 'border-white/10'}`}>
          {items.map((it, i) => (
            <li
              key={it.title}
              id={it.id}
              className={`reveal grid scroll-mt-28 gap-6 border-b py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 ${light ? 'border-ink/10' : 'border-white/10'}`}
              style={{ '--d': `${Math.min(i, 3) * 50}ms` }}
            >
              <div className="flex gap-5">
                <span className="w-8 shrink-0 pt-1 font-mono text-[13px] text-brand">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium leading-tight">{it.title}</h3>
                  {it.lead && <p className={`mt-3 text-[16px] leading-[1.6] ${light ? 'text-ink/70' : 'text-white/70'}`}>{it.lead}</p>}
                </div>
              </div>
              <div className="pl-13 lg:pl-0">
                <p className={`text-[16px] leading-[1.75] ${t.text}`}>{it.overview}</p>
                {it.bullets?.length > 0 && (
                  <>
                    <p className={`mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] ${light ? 'text-ink/45' : 'text-white/45'}`}>{bulletsTitle}</p>
                    <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {it.bullets.map((b) => (
                        <li key={b} className={`flex items-start gap-2.5 text-[15px] leading-[1.5] ${light ? 'text-ink/80' : 'text-white/80'}`}>
                          <Icon name="check" size={15} className="mt-[3px] shrink-0 text-brand" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}
