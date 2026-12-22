import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow, SectionHead } from '../ui/primitives';
import { Icon } from '../cyber/shared';

/* Sections shared by the Security Assessment & Testing hub and its individual pages. */

export const SCAN_LINES = [
  { sev: 'Critical', tone: 'bg-brand text-white', text: 'SQL injection: /api/v2/orders?id=' },
  { sev: 'High', tone: 'bg-brand/30 text-brand-soft', text: 'Broken access control: /admin/users' },
  { sev: 'High', tone: 'bg-brand/30 text-brand-soft', text: 'Storage bucket publicly readable: backups-prod' },
  { sev: 'Medium', tone: 'bg-white/10 text-white/80', text: 'Legacy authentication enabled: M365 tenant' },
  { sev: 'Low', tone: 'bg-white/[0.06] text-white/55', text: 'Verbose server banner: nginx/1.18' },
];

export function ScanConsole({ title = 'security-assessment · grey box' }) {
  return (
    <div className="reveal relative" style={{ '--d': '240ms' }} aria-hidden="true">
      <div className="absolute -inset-8 rounded-[40px] bg-brand/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 font-mono text-[12px] text-white/45">{title}</span>
          <span className="anim-pulse ml-auto flex items-center gap-1.5 font-mono text-[11px] text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> testing
          </span>
        </div>
        <div className="px-5 pb-5 pt-4">
          <div className="flex items-center justify-between font-mono text-[11.5px] text-white/45">
            <span>Assessment coverage</span>
            <span className="text-white/75">78%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-deep via-brand to-brand-soft" />
          </div>
          <ul className="mt-5 space-y-2">
            {SCAN_LINES.map((l) => (
              <li key={l.text} className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5">
                <span className={`w-[64px] shrink-0 rounded-md px-2 py-0.5 text-center text-[10.5px] font-semibold ${l.tone}`}>{l.sev}</span>
                <span className="truncate font-mono text-[12px] text-white/70">{l.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-4 gap-2 text-center">
            {[
              ['1', 'Critical'],
              ['2', 'High'],
              ['1', 'Medium'],
              ['1', 'Low'],
            ].map(([n, label]) => (
              <div key={label} className="rounded-xl bg-white/[0.03] py-2.5">
                <p className="text-[20px] font-medium leading-none">{n}</p>
                <p className="mt-1 text-[10.5px] uppercase tracking-wider text-white/40">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AccessMeter({ level }) {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`h-1.5 w-10 rounded-full ${i <= level ? 'bg-brand' : 'bg-ink/10'}`} />
      ))}
    </div>
  );
}

/** Black / Grey / White box testing methodologies (light section). */
export function Methodologies({ methods, recommended = 'grey-box', title = 'Testing Methodologies', sub }) {
  const shade = ['bg-ink text-white', 'bg-[#6b6b73] text-white', 'bg-white text-ink border border-ink/15'];
  return (
    <RevealSection id="methodology" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow="Testing methodology" title={title} sub={sub} size="md" />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {methods.map((m, i) => {
            const rec = m.id === recommended;
            return (
              <article
                key={m.id}
                className={`reveal relative flex flex-col rounded-[var(--radius-card)] border p-8 sm:p-9 ${
                  rec ? 'border-brand/40 bg-white shadow-[0_30px_70px_-40px_rgba(133,19,10,0.55)]' : 'border-ink/[0.08] bg-paper-2'
                }`}
                style={{ '--d': `${i * 90}ms` }}
              >
                {rec && <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[11.5px] font-medium text-white">Most chosen</span>}
                <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl text-[13px] font-semibold ${shade[i]}`}>
                  {m.name.split(' ')[0]}
                </span>
                <h3 className="mt-7 text-[26px] font-medium leading-tight">{m.name}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-ink/65">{m.desc}</p>
                <div className="mt-auto pt-8">
                  <div className="flex items-center justify-between border-t border-ink/[0.08] pt-5">
                    <span className="text-[13px] font-medium text-ink/55">{m.accessLabel}</span>
                    <AccessMeter level={m.access} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}

/** Numbered vertical process (dark section). */
export function ProcessSteps({ id = 'process', eyebrow = 'Our process', heading, intro, steps, cta }) {
  return (
    <RevealSection id={id} className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="reveal">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {heading}
          </h2>
          {intro && (
            <p className="reveal mt-6 max-w-[420px] text-[16.5px] leading-[1.7] text-white/55" style={{ '--d': '160ms' }}>
              {intro}
            </p>
          )}
          {cta}
        </div>
        <ol className="relative m-0 list-none p-0">
          <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-brand via-white/15 to-brand" />
          {steps.map((s, i) => (
            <li key={s.title} id={s.id} className="reveal relative flex scroll-mt-28 gap-6 pb-10 last:pb-0" style={{ '--d': `${Math.min(i, 4) * 60}ms` }}>
              <span
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-[17px] font-medium ${
                  i === steps.length - 1 ? 'border-brand bg-brand text-white' : 'border-white/12 bg-ink-2 text-white'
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

/** Compliance & regulatory frameworks grid. */
export function Frameworks({ intro, frameworks }) {
  return (
    <RevealSection id="compliance" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-28">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center`}>
        <div>
          <div className="reveal">
            <Eyebrow>Compliance</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.05]" style={{ '--d': '80ms' }}>
            Compliance &amp; Regulatory Frameworks
          </h2>
          <p className="reveal mt-5 max-w-[420px] text-[16px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
            {intro}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {frameworks.map((f, i) => (
            <div key={f.name} className="reveal rounded-[22px] border border-white/[0.08] bg-ink p-5" style={{ '--d': `${i * 60}ms` }}>
              <p className="text-[19px] font-medium">{f.name}</p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-white/50">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export { Icon };
