import React from 'react';
import { CONTAINER, Eyebrow } from './primitives';
import { RevealSection } from './motion';

/*
 * Long-form, on-page guide (1800+ words) used on every page for SEO, AEO, GEO and LLMO.
 * Copy supports two inline marks:
 *   [anchor text](/internal-path)  or  [anchor text](https://external.site)
 *   **bold**
 */

const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

export function Rich({ text, tone = 'light' }) {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:\/\//.test(href);
      return (
        <a
          key={i}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`font-medium underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand ${
            tone === 'light' ? 'text-ink hover:text-brand' : 'text-white hover:text-brand-soft'
          }`}
        >
          {label}
        </a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className={tone === 'light' ? 'font-semibold text-ink' : 'font-semibold text-white'}>{bold[1]}</strong>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

const slugify = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export default function SeoArticle({ article, id = 'guide' }) {
  if (!article) return null;
  const { eyebrow = 'Guide', heading, updated, takeaways = [], sections = [] } = article;
  return (
    <RevealSection id={id} as="section" className="bg-paper py-24 text-ink sm:py-32" aria-labelledby={`${id}-title`}>
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16`}>
        {/* Table of contents */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain pr-2" data-lenis-prevent>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/40">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-ink/10">
              {sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${slugify(s.h)}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[14px] leading-snug text-ink/55 transition-colors hover:border-brand hover:text-ink">
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[780px]">
          <div className="reveal">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
          </div>
          <h2 id={`${id}-title`} className="reveal mt-7 text-[clamp(32px,4.2vw,56px)] font-medium leading-[1.05]" style={{ '--d': '80ms' }}>
            {heading}
          </h2>
          {updated && (
            <p className="mt-4 text-[13px] text-ink/45">
              Last updated <time dateTime={updated}>{new Date(`${updated}-01`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</time> · Absolute Solutions, Riyadh
            </p>
          )}

          {takeaways.length > 0 && (
            <div className="reveal mt-10 rounded-[24px] bg-ink p-7 text-white sm:p-9" style={{ '--d': '120ms' }}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-soft">Key takeaways</p>
              <ul className="mt-5 space-y-3">
                {takeaways.map((t) => (
                  <li key={t.slice(0, 40)} className="flex gap-3 text-[16px] leading-[1.6] text-white/85">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>
                      <Rich text={t} tone="dark" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 space-y-12">
            {sections.map((s) => (
              <section key={s.h} id={slugify(s.h)} className="scroll-mt-28">
                <h3 className="text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.2]">{s.h}</h3>
                {s.p?.map((para) => (
                  <p key={para.slice(0, 50)} className="mt-4 text-[17px] leading-[1.8] text-ink/70">
                    <Rich text={para} />
                  </p>
                ))}
                {s.list?.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li.slice(0, 50)} className="flex gap-3 text-[16.5px] leading-[1.7] text-ink/75">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        <span>
                          <Rich text={li} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </RevealSection>
  );
}
