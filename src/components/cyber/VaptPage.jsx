import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ContactForm from '../ui/ContactForm';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead } from '../ui/primitives';
import {
  VAPT_HERO,
  VAPT_TARGETS,
  VAPT_METHODS,
  VAPT_STEPS,
  VAPT_DELIVERABLES,
  VAPT_FAQS,
} from '../../data/cyber/vapt';

/* ------------------------------------------------------------------ */
/* Icons (inline, stroke = currentColor)                               */
/* ------------------------------------------------------------------ */

const ICON_PATHS = {
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      <path d="m9 13-2 2 2 2M15 13l2 2-2 2" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="2.5" width="6" height="5" rx="1.2" />
      <rect x="2.5" y="16.5" width="6" height="5" rx="1.2" />
      <rect x="15.5" y="16.5" width="6" height="5" rx="1.2" />
      <path d="M12 7.5v4.5M5.5 16.5V12h13v4.5" />
    </>
  ),
  api: (
    <>
      <path d="M8 4c-2 0-2.5 1-2.5 3v2c0 1.5-.8 2.5-2 3 1.2.5 2 1.5 2 3v2c0 2 .5 3 2.5 3" />
      <path d="M16 4c2 0 2.5 1 2.5 3v2c0 1.5.8 2.5 2 3-1.2.5-2 1.5-2 3v2c0 2-.5 3-2.5 3" />
      <path d="M10 12h.01M12 12h.01M14 12h.01" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9Z" />
      <path d="M12 12.5v3.5M10.5 14l1.5-1.5 1.5 1.5" />
    </>
  ),
  summary: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  technical: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M10 13l-2 2 2 2M14 13l2 2-2 2" />
    </>
  ),
  certificate: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m9.5 9 1.8 1.8L14.8 7.3M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero / top banner                                                */
/* ------------------------------------------------------------------ */

const SCAN_LINES = [
  { sev: 'Critical', tone: 'bg-brand text-white', text: 'SQL injection — /api/v2/orders?id=' },
  { sev: 'High', tone: 'bg-brand/25 text-brand-soft', text: 'Broken access control — /admin/users' },
  { sev: 'High', tone: 'bg-brand/25 text-brand-soft', text: 'S3 bucket publicly readable — backups-prod' },
  { sev: 'Medium', tone: 'bg-white/10 text-white/80', text: 'Missing rate limit — /auth/otp/verify' },
  { sev: 'Low', tone: 'bg-white/[0.06] text-white/55', text: 'Verbose server banner — nginx/1.18' },
];

function ScanConsole() {
  return (
    <div className="reveal relative" style={{ '--d': '240ms' }} aria-hidden="true">
      <div className="absolute -inset-8 rounded-[40px] bg-brand/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 font-mono text-[12px] text-white/45">vapt-engagement · gray-box</span>
          <span className="anim-pulse ml-auto flex items-center gap-1.5 font-mono text-[11px] text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> testing
          </span>
        </div>

        <div className="px-5 pb-5 pt-4">
          <div className="flex items-center justify-between font-mono text-[11.5px] text-white/45">
            <span>Attack surface coverage</span>
            <span className="text-white/75">78%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-deep via-brand to-brand-soft" />
          </div>

          <ul className="mt-5 space-y-2">
            {SCAN_LINES.map((l) => (
              <li
                key={l.text}
                className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5"
              >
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

function Hero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]"
      />
      <div className={`${CONTAINER} relative`}>
        <nav aria-label="Breadcrumb" className="reveal is-in mb-10 text-[13px] text-white/45">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <a href="/cybersecurity" className="hover:text-white">Cybersecurity</a>
          <span className="mx-2">/</span>
          <span className="text-white/75">VAPT Services</span>
        </nav>

        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>{VAPT_HERO.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal mt-7 text-[clamp(48px,7.4vw,104px)] font-medium leading-[0.96]" style={{ '--d': '80ms' }}>
              VAPT <span className="text-brand">Services</span>
            </h1>
            <p className="reveal mt-6 text-[clamp(20px,2vw,26px)] font-medium leading-[1.3] text-white/85" style={{ '--d': '140ms' }}>
              {VAPT_HERO.lead}
            </p>
            <p className="reveal mt-4 max-w-[560px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
              {VAPT_HERO.intro}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '260ms' }}>
              <a href="#quote" className={BTN_PRIMARY}>Get a Quote</a>
              <a href="#what-we-test" className={BTN_GREY}>What we test</a>
            </div>
            <dl className="reveal mt-12 grid max-w-[520px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-7" style={{ '--d': '320ms' }}>
              {VAPT_HERO.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="m-0 text-[clamp(28px,3vw,40px)] font-medium leading-none">{s.value}</dd>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>

          <ScanConsole />
        </div>
      </div>
    </RevealSection>
  );
}

/* ------------------------------------------------------------------ */
/* 2. What we test — 5 boxes                                           */
/* ------------------------------------------------------------------ */

function Targets() {
  return (
    <RevealSection id="what-we-test" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="What we test"
          title={<>Five attack surfaces, <em>one engagement</em></>}
          sub="Pick one area or combine them. Each test follows recognised methodologies such as OWASP, PTES and NIST SP 800-115."
          size="md"
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {VAPT_TARGETS.map((t, i) => (
            <article
              key={t.id}
              id={t.id}
              className={`reveal group relative scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors duration-500 hover:border-brand/40 sm:p-8 ${
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
              style={{ '--d': `${i * 70}ms` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/15"
              />
              <div className="relative flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-soft">
                  <Icon name={t.icon} />
                </span>
                <span className="font-mono text-[12px] text-white/30">0{i + 1}</span>
              </div>
              <h3 className="relative mt-7 text-[24px] font-medium leading-tight">{t.title}</h3>
              <p className="relative mt-2.5 text-[15px] leading-[1.6] text-white/60">{t.plain}</p>
              <ul className="relative mt-6 grid gap-2 border-t border-white/[0.07] pt-5">
                {t.covers.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[14px] text-white/70">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand" />
                    {c}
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

/* ------------------------------------------------------------------ */
/* 3. Testing methods — black / gray / white box                       */
/* ------------------------------------------------------------------ */

function AccessMeter({ level }) {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`h-1.5 w-10 rounded-full ${i <= level ? 'bg-brand' : 'bg-ink/10'}`} />
      ))}
    </div>
  );
}

function Methods() {
  const shade = ['bg-ink text-white', 'bg-[#6b6b73] text-white', 'bg-white text-ink border border-ink/15'];
  return (
    <RevealSection id="methods" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead
          tone="light"
          eyebrow="Testing methods"
          title={<>How much do we <em>know</em> before we start?</>}
          sub="We choose the method with you during scoping, based on what you want to prove."
          size="md"
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {VAPT_METHODS.map((m, i) => (
            <article
              key={m.id}
              className={`reveal relative flex flex-col rounded-[var(--radius-card)] border p-8 sm:p-9 ${
                m.recommended ? 'border-brand/40 bg-white shadow-[0_30px_70px_-40px_rgba(133,19,10,0.55)]' : 'border-ink/[0.08] bg-paper-2'
              }`}
              style={{ '--d': `${i * 90}ms` }}
            >
              {m.recommended && (
                <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[11.5px] font-medium text-white">Most chosen</span>
              )}
              <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl text-[13px] font-semibold ${shade[i]}`}>
                {m.name.split('-')[0]}
              </span>
              <h3 className="mt-7 text-[28px] font-medium leading-none">{m.name}</h3>
              <p className="mt-3 text-[16px] font-medium text-ink/80">{m.tagline}</p>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink/60">{m.desc}</p>
              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between border-t border-ink/[0.08] pt-5">
                  <span className="text-[13px] font-medium text-ink/55">{m.accessLabel}</span>
                  <AccessMeter level={m.access} />
                </div>
                <p className="mt-4 text-[13.5px] text-ink/55">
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

/* ------------------------------------------------------------------ */
/* 4. Process — 7 steps                                                */
/* ------------------------------------------------------------------ */

function Process() {
  return (
    <RevealSection id="process" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="reveal">
            <Eyebrow>Our process</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            VAPT in <span className="text-brand">7 steps</span>
          </h2>
          <p className="reveal mt-6 max-w-[420px] text-[16.5px] leading-[1.7] text-white/55" style={{ '--d': '160ms' }}>
            From signing the NDA to handing over your certificate — every engagement follows the same transparent path, so you always know what happens next.
          </p>
          <a href="#quote" className={`reveal mt-8 ${BTN_PRIMARY}`} style={{ '--d': '220ms' }}>
            Start with scoping
          </a>
        </div>

        <ol className="relative m-0 list-none p-0">
          <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-brand via-white/15 to-brand" />
          {VAPT_STEPS.map((s, i) => (
            <li key={s.title} className="reveal relative flex gap-6 pb-10 last:pb-0" style={{ '--d': `${Math.min(i, 4) * 60}ms` }}>
              <span
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-[17px] font-medium ${
                  i === VAPT_STEPS.length - 1 ? 'border-brand bg-brand text-white' : 'border-white/12 bg-ink-2 text-white'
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

/* ------------------------------------------------------------------ */
/* 5. Deliverables                                                     */
/* ------------------------------------------------------------------ */

function Deliverables() {
  return (
    <RevealSection id="deliverables" className="scroll-mt-24 bg-paper-2 py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead
          tone="light"
          eyebrow="What you receive"
          title={<>Reports built for <em>every reader</em></>}
          sub="Leadership sees the risk, developers see the fix, and your clients see the certificate."
          size="md"
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {VAPT_DELIVERABLES.map((d, i) => {
            const featured = d.id === 'certificate';
            return (
              <article
                key={d.id}
                className={`reveal flex flex-col rounded-[var(--radius-card)] p-8 sm:p-9 ${featured ? 'bg-ink text-white' : 'border border-ink/[0.08] bg-white'}`}
                style={{ '--d': `${i * 90}ms` }}
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                    featured ? 'bg-brand text-white' : 'bg-brand/10 text-brand'
                  }`}
                >
                  <Icon name={d.icon} />
                </span>
                <p className={`mt-7 text-[12px] font-semibold uppercase tracking-[0.14em] ${featured ? 'text-brand-soft' : 'text-brand'}`}>{d.audience}</p>
                <h3 className="mt-2 text-[26px] font-medium leading-tight">{d.title}</h3>
                <p className={`mt-3 text-[15px] leading-[1.65] ${featured ? 'text-white/60' : 'text-ink/60'}`}>{d.desc}</p>
                <div className="mt-auto pt-8">
                  <ul className={`grid gap-2 border-t pt-6 ${featured ? 'border-white/10' : 'border-ink/[0.08]'}`}>
                    {d.points.map((p) => (
                      <li key={p} className={`flex items-center gap-2.5 text-[14px] ${featured ? 'text-white/80' : 'text-ink/75'}`}>
                        <Icon name="check" size={16} className="shrink-0 text-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Quote form                                                       */
/* ------------------------------------------------------------------ */

function Quote() {
  const services = VAPT_TARGETS.map((t) => t.title).concat('Not sure yet — need advice');
  return (
    <RevealSection id="quote" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:p-16">
          <div>
            <div className="reveal">
              <Eyebrow>Get a Quote</Eyebrow>
            </div>
            <h2 className="reveal mt-6 text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.06]" style={{ '--d': '80ms' }}>
              Get your <span className="text-brand">VAPT quote</span>
            </h2>
            <p className="reveal mt-5 max-w-[440px] text-[16px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
              Tell us your name, email and company, and what you want tested. A security consultant will reply with a scope and a fixed quote.
            </p>
            <ul className="reveal mt-8 grid gap-3" style={{ '--d': '200ms' }}>
              {['NDA signed before any testing', 'Fixed price agreed after scoping', 'Free re-test of fixed findings'].map((x) => (
                <li key={x} className="flex items-center gap-3 text-[15px] text-white/80">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <Icon name="check" size={14} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ '--d': '160ms' }}>
            <ContactForm regionId="sa" subject="VAPT quote request" services={services} />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export default function VaptPage() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero />
        <Targets />
        <Methods />
        <Process />
        <Deliverables />
        <FaqSection title="VAPT" faqs={VAPT_FAQS} contactHref="#quote" withSchema={false} />
        <Quote />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
