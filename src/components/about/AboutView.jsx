import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { ABOUT } from '../../data/about';

/* About page (redesign, Dec 2026): cybersecurity-first company story. No team section. */

export function AboutHero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      <div className={`${CONTAINER} relative`}>
        <nav aria-label="Breadcrumb" className="reveal is-in mb-10 text-center text-[13px] text-white/45">
          <a href="/" className="hover:text-white">
            Home
          </a>
          <span className="mx-2">/</span>
          <span className="text-white/75">About Us</span>
        </nav>
        <div className="mx-auto max-w-[1000px] text-center">
          <div className="reveal is-in">
            <Eyebrow>{ABOUT.eyebrow}</Eyebrow>
          </div>
          <h1 className="reveal is-in mt-7 text-[clamp(42px,6.8vw,96px)] font-medium leading-[0.98]">
            {ABOUT.titleStart} <span className="text-brand">{ABOUT.titleAccent}</span>
          </h1>
          <p className="reveal is-in mx-auto mt-6 max-w-[720px] text-[17px] leading-[1.7] text-white/60">{ABOUT.intro}</p>
          <div className="reveal is-in mt-9 flex flex-wrap justify-center gap-3">
            <a href="#contact" className={BTN_PRIMARY}>
              Request a Consultation
            </a>
            <a href="/compliance-certificates" className={BTN_GREY}>
              Certifications &amp; Accreditations
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function AboutStory() {
  return (
    <RevealSection id="history" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
        <div>
          <div className="reveal">
            <Eyebrow tone="light">{ABOUT.storyEyebrow}</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {ABOUT.storyHeading}
          </h2>
        </div>
        <div className="space-y-5">
          {ABOUT.story.map((p, i) => (
            <p key={i} className="reveal text-[17px] leading-[1.8] text-ink/65" style={{ '--d': `${i * 70}ms` }}>
              {p}
            </p>
          ))}
          <ul className="reveal grid gap-3 pt-4 sm:grid-cols-3">
            {ABOUT.milestones.map((m) => (
              <li key={m.label} className="rounded-[20px] bg-paper-2 p-5">
                <p className="text-[28px] font-medium leading-none text-brand">{m.value}</p>
                <p className="mt-2 text-[13.5px] leading-snug text-ink/60">{m.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  );
}

export function AboutPractices() {
  return (
    <RevealSection className="bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="What we do" title={<>Cybersecurity is <em>all we do</em></>} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {ABOUT.practices.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              className={`reveal group flex flex-col rounded-[30px] border p-8 transition-colors duration-500 hover:border-brand/50 sm:p-10 ${
                i === 0 ? 'border-brand/30 bg-gradient-to-br from-brand/20 via-ink-2 to-ink-2' : 'border-white/[0.08] bg-ink-2'
              }`}
              style={{ '--d': `${i * 90}ms` }}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[12px] text-brand">0{i + 1}</span>
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-8 text-[28px] font-medium leading-tight">{p.title}</span>
              <span className="mt-3 text-[15.5px] leading-[1.65] text-white/60">{p.desc}</span>
              <span className="mt-6 flex flex-wrap gap-1.5">
                {p.items.map((it) => (
                  <span key={it} className="rounded-full bg-white/[0.05] px-3 py-1 text-[12.5px] text-white/70">
                    {it}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function AboutValues() {
  return (
    <RevealSection className="border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Why clients choose us" title={<>How we <em>work</em></>} size="md" />
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.values.map((v, i) => (
            <div key={v.title} className="reveal rounded-[24px] border border-white/[0.08] bg-ink p-7" style={{ '--d': `${i * 70}ms` }}>
              <span className="font-mono text-[12px] text-brand">0{i + 1}</span>
              <h3 className="mt-5 text-[20px] font-medium leading-tight">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/55">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/** Our Mission and Our Vision, side by side. */
export function AboutMissionVision() {
  return (
    <RevealSection className="bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-4 lg:grid-cols-2`}>
        {[
          { id: 'mission', ...ABOUT.mission, hot: true },
          { id: 'vision', ...ABOUT.vision },
        ].map((b, i) => (
          <article
            key={b.id}
            id={b.id}
            className={`reveal scroll-mt-28 rounded-[var(--radius-card)] p-8 sm:p-12 ${b.hot ? 'bg-brand text-white' : 'border border-white/[0.08] bg-ink-2'}`}
            style={{ '--d': `${i * 90}ms` }}
          >
            <h2 className={`text-[12px] font-semibold uppercase tracking-[0.16em] ${b.hot ? 'text-white/70' : 'text-brand-soft'}`}>{b.title}</h2>
            <p className="mt-6 text-[clamp(22px,2.3vw,30px)] font-medium leading-[1.3]">{b.text}</p>
            <ul className="mt-8 grid gap-2.5">
              {b.points.map((pt) => (
                <li key={pt} className={`flex items-center gap-3 text-[15px] ${b.hot ? 'text-white/85' : 'text-white/70'}`}>
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${b.hot ? 'bg-white' : 'bg-brand'}`} />
                  {pt}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}

/** ISO Certification intro, shown above the certificate gallery. */
export function AboutIso() {
  return (
    <RevealSection id="iso-certification" className="scroll-mt-24 bg-paper py-20 text-ink sm:py-24">
      <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-end lg:gap-20`}>
        <div>
          <div className="reveal">
            <Eyebrow tone="light">ISO certified</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {ABOUT.iso.title}
          </h2>
        </div>
        <div>
          <p className="reveal text-[17px] leading-[1.8] text-ink/65">{ABOUT.iso.text}</p>
          <a href="/compliance-certificates" className={`reveal mt-7 ${BTN_PRIMARY}`} style={{ '--d': '120ms' }}>
            View our certificates
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
