import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowIcon } from '../ui/primitives';
import { Icon, Breadcrumb, GridTexture, QuoteSection } from './shared';
import { VAPT, SOC, ADDITIONAL_CYBER, ALL_SERVICE_LABELS } from '../../data/services';
import { CYBER_HUB, CYBER_CARDS } from '../../data/cyber/services';

/* ---------- 1. Banner + three pillars ---------- */

function Hero() {
  return (
    <RevealSection className="spotlight relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <GridTexture />
      <div className={`${CONTAINER} relative`}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Cybersecurity' }]} />
        <div className="mx-auto max-w-[980px] text-center">
          <div className="reveal">
            <Eyebrow>{CYBER_HUB.eyebrow}</Eyebrow>
          </div>
          <h1 className="reveal mt-7 text-[clamp(46px,7.6vw,110px)] font-medium leading-[0.96]" style={{ '--d': '80ms' }}>
            Cybersecurity <span className="text-brand">Services</span>
          </h1>
          <p className="reveal mt-6 text-[clamp(20px,2.2vw,28px)] font-medium text-white/85" style={{ '--d': '140ms' }}>
            {CYBER_HUB.lead}
          </p>
          <p className="reveal mx-auto mt-4 max-w-[660px] text-[17px] leading-[1.7] text-white/60" style={{ '--d': '200ms' }}>
            {CYBER_HUB.intro}
          </p>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={{ '--d': '260ms' }}>
            <a href="#quote" className={BTN_PRIMARY}>Get a Quote</a>
            <a href="#services" className={BTN_GREY}>Explore services</a>
          </div>
        </div>

        <div className="mt-20 grid gap-3 md:grid-cols-3">
          {CYBER_HUB.pillars.map((p, i) => (
            <a
              key={p.num}
              href={p.href}
              className="reveal group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-ink-2/80 p-7 backdrop-blur transition-colors hover:border-brand/40"
              style={{ '--d': `${300 + i * 80}ms` }}
            >
              <span className="font-mono text-[12px] text-brand-soft">{p.num}</span>
              <span className="mt-4 flex items-center justify-between text-[24px] font-medium">
                {p.title}
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block text-[15px] leading-[1.6] text-white/55">{p.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- 2. Core services: VAPT + SOC ---------- */

function CoreCard({ group, icon, delay }) {
  return (
    <article
      className="reveal group relative flex flex-col overflow-hidden rounded-[32px] border border-white/[0.08] bg-ink p-8 transition-colors duration-500 hover:border-brand/40 sm:p-11"
      style={{ '--d': delay }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative flex items-start justify-between">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white">
          <Icon name={icon} size={26} />
        </span>
        <span className="font-mono text-[13px] text-white/35">{group.num}</span>
      </div>
      <h3 className="relative mt-8 text-[clamp(30px,3.2vw,44px)] font-medium leading-[1.05]">{group.longTitle}</h3>
      <p className="relative mt-3 max-w-[460px] text-[16px] leading-[1.65] text-white/60">{group.blurb}</p>
      <ul className="relative mt-8 flex flex-wrap gap-2">
        {group.items.map((it) => (
          <li key={it.id}>
            <a
              href={it.href}
              className="inline-flex rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-white/75 transition-colors hover:border-brand/50 hover:text-white"
            >
              {it.short || it.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto pt-10">
        <a href={group.href} className={BTN_PRIMARY}>
          Explore {group.title}
          <ArrowIcon />
        </a>
      </div>
    </article>
  );
}

function CoreServices() {
  return (
    <RevealSection id="services" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Core services"
          title={<>Two services at the <em>heart</em> of our practice</>}
          sub="Penetration testing tells you where you are exposed. A managed SOC makes sure you know the moment someone tries."
          size="md"
        />
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <CoreCard group={VAPT} icon="radar" delay="0ms" />
          <CoreCard group={SOC} icon="shield" delay="100ms" />
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- 3. Additional services ---------- */

function Additional() {
  return (
    <RevealSection id="additional-services" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <div className="reveal">
              <Eyebrow>{ADDITIONAL_CYBER.num} · Additional services</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
              Close every gap, <span className="text-brand">end to end</span>
            </h2>
          </div>
          <p className="reveal max-w-[420px] text-[16px] leading-[1.7] text-white/55" style={{ '--d': '140ms' }}>
            {ADDITIONAL_CYBER.blurb} Each service can stand alone or support your VAPT and SOC programme.
          </p>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADDITIONAL_CYBER.items.map((it, i) => {
            const card = CYBER_CARDS[it.id];
            return (
              <a
                key={it.id}
                href={it.href}
                className="reveal group flex min-h-[210px] flex-col rounded-[24px] border border-white/[0.08] bg-ink-2 p-6 transition-colors hover:border-brand/40"
                style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
              >
                <span className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowIcon className="text-brand opacity-60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
                <span className="mt-auto pt-8 text-[20px] font-medium leading-tight">{it.label}</span>
                {card && <span className="mt-2 text-[14px] leading-[1.55] text-white/50">{card.desc}</span>}
              </a>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---------- 4. Why us ---------- */

function WhyUs() {
  return (
    <RevealSection className="bg-paper py-24 text-ink sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <div>
          <div className="reveal">
            <Eyebrow tone="light">Why Absolute Solutions</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            Security partner since <span className="text-brand">2003</span>
          </h2>
          <p className="reveal mt-6 max-w-[420px] text-[16.5px] leading-[1.7] text-ink/55" style={{ '--d': '140ms' }}>
            Headquartered in Riyadh with an engineering center in Lahore, we protect enterprises, government entities and financial institutions.
          </p>
          <a href="/compliance-certificates" className="reveal mt-6 inline-flex text-[15px] font-medium text-brand hover:text-ink" style={{ '--d': '200ms' }}>
            View our certificates →
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {CYBER_HUB.why.map((w, i) => (
            <div key={w.title} className="reveal rounded-[24px] bg-paper-2 p-7" style={{ '--d': `${i * 70}ms` }}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon name="check" size={18} />
              </span>
              <h3 className="mt-5 text-[20px] font-medium leading-tight">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink/60">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export default function CybersecurityHub() {
  const cyberServices = ALL_SERVICE_LABELS.slice(0, VAPT.items.length + SOC.items.length + ADDITIONAL_CYBER.items.length);
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero />
        <CoreServices />
        <Additional />
        <WhyUs />
        <FaqSection title="Cybersecurity" faqs={CYBER_HUB.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection heading="Get your" accent="cybersecurity quote" services={cyberServices} subject="Cybersecurity quote request" />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
