import React from 'react';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { SERVICES, INDUSTRIES, VAPT_PATH, SOC_PATH, CTA_LABEL } from '../../data/services';
import { ASSESSMENT_PAGES } from '../../data/assessment';
import { SOC_PAGES } from '../../data/soc';
import { HOME_COMPLIANCE, HOME_SERVICES } from '../../data/homepage';

/* Homepage sections (Dec 2026): services overview, VAPT, SOC Management, industries, compliance. */

function Arrow({ className = '' }) {
  return <ArrowIcon className={`text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`} />;
}

/** Numbered, readable two-column list of services. Each row links to its section on the full page. */
function ServiceRows({ items, base }) {
  return (
    <ol className="mt-14 grid list-none gap-x-10 p-0 md:grid-cols-2">
      {items.map((p, i) => (
        <li key={p.slug} className="reveal border-t border-white/10" style={{ '--d': `${Math.min(i, 5) * 40}ms` }}>
          <a href={`${base}#${p.slug}`} className="group flex items-start gap-5 py-6">
            <span className="w-7 shrink-0 pt-1 font-mono text-[13px] text-brand">{String(i + 1).padStart(2, '0')}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[19px] font-medium leading-snug text-white">{p.navLabel}</span>
              <span className="mt-1.5 block text-[15px] leading-[1.6] text-white/55">{p.lead}</span>
            </span>
            <Arrow className="mt-1.5 shrink-0" />
          </a>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Cybersecurity services overview ---------- */

export function ServicesOverview() {
  return (
    <RevealSection id="services" className="scroll-mt-24 bg-paper py-24 text-ink sm:py-32">
      <div className={CONTAINER}>
        <SectionHead tone="light" eyebrow={SERVICES.label} title={HOME_SERVICES.title} sub={HOME_SERVICES.sub} size="md" />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {HOME_SERVICES.cards.map((c, i) => (
            <a
              key={c.href}
              href={c.href}
              className={`reveal group flex flex-col rounded-[30px] p-8 sm:p-10 ${i === 0 ? 'bg-ink text-white' : 'bg-white text-ink shadow-[0_30px_60px_-45px_rgba(0,0,0,0.5)]'}`}
              style={{ '--d': `${i * 90}ms` }}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[12px] text-brand">0{i + 1}</span>
                <Arrow />
              </span>
              <span className="mt-8 text-[clamp(26px,2.6vw,34px)] font-medium leading-tight">{c.title}</span>
              <span className={`mt-3 text-[16px] leading-[1.7] ${i === 0 ? 'text-white/65' : 'text-ink/65'}`}>{c.desc}</span>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {c.points.map((pt) => (
                  <li key={pt} className={`flex items-center gap-2.5 text-[15px] ${i === 0 ? 'text-white/80' : 'text-ink/80'}`}>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {pt}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-9 text-[15px] font-medium text-brand group-hover:underline">{c.cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- VAPT ---------- */

export function AssessmentSection() {
  return (
    <RevealSection id="vapt" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <div className="reveal">
              <Eyebrow>VAPT services</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02]" style={{ '--d': '80ms' }}>
              Find vulnerabilities <span className="text-brand">before attackers do</span>
            </h2>
          </div>
          <div>
            <p className="reveal text-[16.5px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
              We test your applications, networks, cloud, Microsoft 365, mobile apps and APIs, show you which weaknesses matter most, and
              retest after you fix them.
            </p>
            <div className="reveal mt-6 flex flex-wrap gap-3" style={{ '--d': '200ms' }}>
              <a href={VAPT_PATH} className={BTN_PRIMARY}>
                Explore VAPT services
              </a>
            </div>
          </div>
        </div>
        <ServiceRows items={ASSESSMENT_PAGES} base={VAPT_PATH} />
      </div>
    </RevealSection>
  );
}

/* ---------- SOC Management ---------- */

export function SocSection() {
  return (
    <RevealSection id="soc" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <div className="reveal">
              <Eyebrow>Managed SOC services</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02]" style={{ '--d': '80ms' }}>
              Eyes on your environment, <span className="text-brand">24/7</span>
            </h2>
          </div>
          <div>
            <p className="reveal text-[16.5px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
              Our Security Operations Center monitors your systems around the clock, confirms real threats and responds before an incident
              becomes a breach.
            </p>
            <div className="reveal mt-6 flex flex-wrap gap-3" style={{ '--d': '200ms' }}>
              <a href={SOC_PATH} className={BTN_PRIMARY}>
                Explore managed SOC services
              </a>
              <a href="#contact" className={BTN_GREY}>
                {CTA_LABEL}
              </a>
            </div>
          </div>
        </div>
        <ServiceRows items={SOC_PAGES} base={SOC_PATH} />
      </div>
    </RevealSection>
  );
}

/* ---------- Industries ---------- */

export function IndustriesStrip() {
  return (
    <RevealSection id="industries" className="scroll-mt-24 bg-ink py-24 sm:py-28">
      <div className={CONTAINER}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <div className="reveal">
              <Eyebrow>{INDUSTRIES.label}</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.05]" style={{ '--d': '80ms' }}>
              Security shaped by <span className="text-brand">your sector</span>
            </h2>
          </div>
          <p className="reveal text-[16px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
            {INDUSTRIES.blurb} From SAMA and SBP in finance to NCA controls in government and OT.
          </p>
        </div>
        <div className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.items.map((it, i) => (
            <a
              key={it.href}
              href={it.href}
              className="reveal group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-ink-2 px-5 py-5 text-[16px] font-medium transition-colors hover:border-brand/40"
              style={{ '--d': `${Math.min(i, 5) * 50}ms` }}
            >
              {it.label}
              <Arrow className="shrink-0" />
            </a>
          ))}
          <a href={INDUSTRIES.href} className="reveal group flex items-center justify-between gap-3 rounded-2xl bg-brand px-5 py-5 text-[16px] font-medium text-white">
            See all industries
            <ArrowIcon className="shrink-0" />
          </a>
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- Compliance ---------- */

export function ComplianceStrip() {
  return (
    <RevealSection id="compliance" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-28">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center`}>
        <div>
          <div className="reveal">
            <Eyebrow>{HOME_COMPLIANCE.eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.05]" style={{ '--d': '80ms' }}>
            {HOME_COMPLIANCE.heading}
          </h2>
          <p className="reveal mt-5 max-w-[420px] text-[16px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
            {HOME_COMPLIANCE.sub}
          </p>
          <a href="/vapt#compliance" className="reveal mt-6 inline-flex text-[15px] font-medium text-brand hover:text-white" style={{ '--d': '200ms' }}>
            How our testing supports compliance →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {HOME_COMPLIANCE.frameworks.map((f, i) => (
            <div key={f.name} className="reveal rounded-[22px] border border-white/[0.08] bg-ink p-5" style={{ '--d': `${i * 60}ms` }}>
              <p className="text-[20px] font-medium">{f.name}</p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-white/50">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
