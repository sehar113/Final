import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, Eyebrow } from '../ui/primitives';
import { TEAM_MEMBERS } from '../../data/team';

/* /about/leadership — Leadership & Team (simple grid, no animation-heavy hanging cards). */

function initials(name) {
  return name
    .replace(/^Mr\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function LeadershipView() {
  return (
    <>
      <RevealSection className="spotlight relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className={`${CONTAINER} relative`}>
          <nav aria-label="Breadcrumb" className="reveal is-in mb-10 text-center text-[13px] text-white/45">
            <a href="/" className="hover:text-white">
              Home
            </a>
            <span className="mx-2">/</span>
            <a href="/about" className="hover:text-white">
              About Us
            </a>
            <span className="mx-2">/</span>
            <span className="text-white/75">Leadership &amp; Team</span>
          </nav>
          <div className="mx-auto max-w-[900px] text-center">
            <div className="reveal is-in">
              <Eyebrow>About Us · Leadership &amp; Team</Eyebrow>
            </div>
            <h1 className="reveal is-in mt-7 text-[clamp(42px,6.4vw,90px)] font-medium leading-[0.98]">
              The people behind <span className="text-brand">the work</span>
            </h1>
            <p className="reveal is-in mx-auto mt-6 max-w-[640px] text-[17px] leading-[1.7] text-white/60">
              Executive leadership and team leads across our Riyadh headquarters and Lahore engineering center.
            </p>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-paper py-24 text-ink sm:py-28">
        <div className={`${CONTAINER} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {TEAM_MEMBERS.map((m, i) => (
            <article key={m.id} className="reveal flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink/[0.08] bg-white" style={{ '--d': `${(i % 4) * 70}ms` }}>
              <div className="relative flex aspect-[4/4] items-end justify-center overflow-hidden bg-gradient-to-b from-paper-2 to-[#f1e7e5]">
                {m.img ? (
                  <img src={m.img} alt={`${m.name} — ${m.role}`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                ) : (
                  <span className="mb-auto mt-auto flex h-28 w-28 items-center justify-center rounded-full bg-brand text-[34px] font-medium text-white" aria-hidden="true">
                    {initials(m.name)}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-[21px] font-medium leading-tight">{m.name}</h2>
                <p className="mt-1 text-[14px] font-medium text-brand">{m.role}</p>
                <p className="mt-1 text-[13.5px] text-ink/55">{m.location}</p>
                <div className="mt-auto flex gap-3 pt-5 text-[13.5px]">
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-ink/70 hover:text-brand">
                      LinkedIn
                    </a>
                  )}
                  {m.email && (
                    <a href={`mailto:${m.email}`} className="font-medium text-ink/70 hover:text-brand">
                      Email
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className={`${CONTAINER} mt-14 text-center`}>
          <a href="/contact#quote" className={BTN_PRIMARY}>
            Request a Consultation
          </a>
        </div>
      </RevealSection>
    </>
  );
}
