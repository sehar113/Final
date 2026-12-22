import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, SectionHead, ArrowIcon } from '../ui/primitives';
import { accent, SOFT_EM } from '../platform/PlatformPage';
import PlatformVisual from '../platform/PlatformVisual';

/*
 * One group of links on an overview page (/platform, /services, /solutions).
 * pages: [{ href, navLabel, lead, intro, hero }]. The first page is shown large with its illustration.
 * compact: show every page as a small card instead (used for the 13 industries).
 */
export default function HubGroup({ pages, text, id, tone = 'bg-ink', compact = false }) {
  const [first, ...rest] = pages;
  return (
    <RevealSection id={id} className={`scroll-mt-24 border-t border-white/[0.05] py-24 sm:py-32 ${tone}`}>
      <div className={CONTAINER}>
        <SectionHead align="left" title={accent(text.title)} sub={text.sub} size="md" className={SOFT_EM} />

        {compact ? (
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <li key={p.href} className="reveal">
                <a href={p.href} className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#e2786a]/50 sm:p-7">
                  <span className="flex items-start justify-between gap-4 text-[21px] font-medium leading-tight text-white">
                    {p.navLabel}
                    <ArrowIcon className="mt-1.5 shrink-0 text-brand-soft transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-3 block text-[15.5px] leading-[1.6] text-white/65">{p.lead}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <a href={first.href} className="reveal group mt-14 grid items-center gap-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-4 pt-6 transition-colors hover:border-[#e2786a]/50 sm:p-10 lg:grid-cols-2 lg:gap-14">
              <span>
                <span className="block text-[clamp(26px,3vw,40px)] font-medium leading-[1.08] text-white">{first.navLabel}</span>
                <span className="mt-4 block text-[17px] leading-[1.65] text-white/80">{first.lead}</span>
                <span className="mt-3 block text-[15.5px] leading-[1.7] text-white/65">{first.intro}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand-soft">
                  Explore {first.navLabel} <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
              <PlatformVisual v={first.hero} />
            </a>

            {rest.length > 0 && (
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {rest.map((p) => (
                  <li key={p.href} className="reveal border-b border-white/12">
                    <a href={p.href} className="group flex h-full items-start justify-between gap-5 py-7">
                      <span>
                        <span className="block text-[21px] font-medium leading-tight text-white">{p.navLabel}</span>
                        <span className="mt-2 block text-[15.5px] leading-[1.6] text-white/65">{p.lead}</span>
                      </span>
                      <ArrowIcon className="mt-2 shrink-0 text-brand-soft transition-transform group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </RevealSection>
  );
}
