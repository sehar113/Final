'use client';

import React, { useCallback, useRef, useState } from 'react';
import { EXPERTISE_DOMAINS, PHASES, SERVICES_DIRECTORY } from '../../data/home';
import { CONTAINER, SectionHead, ArrowLink, BTN_PRIMARY, BTN_GREY } from '../ui/primitives';
import { RevealSection, useScrollScrub } from '../ui/motion';
import ScrollTimeline from '../ui/ScrollTimeline';

const realHref = (h) => (h && h !== '#' ? h : null);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const CODE_BARS = [
  ['bg-white/80', 'w-[70%]'],
  ['bg-brand', 'w-[45%]'],
  ['bg-white/25', 'w-[85%]'],
  ['bg-white/25', 'w-[55%]'],
  ['bg-white/50', 'w-[62%]'],
];
const MODULE_TILES = ['AML', 'ERP', 'VAT', 'IPO', 'CIT', 'MCI', 'BPR', 'KYC'];
const CLOUD_NODES = ['AWS', 'Azure', 'GCP'];

function RadarArt() {
  const wrapRef = useRef(null);
  const ringRefs = useRef([]);
  const sweepRef = useRef(null);
  const pillRef = useRef(null);
  const blipRefs = useRef([]);

  const onProgress = useCallback((p) => {
    const e = easeOut(p);
    ringRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const local = easeOut(clamp((p - idx * 0.08) / 0.76, 0, 1));
      ring.style.transform = `scale(${(0.72 + local * 0.3).toFixed(3)})`;
      ring.style.opacity = (0.3 + local * 0.7).toFixed(3);
    });
    if (sweepRef.current) {
      sweepRef.current.style.transform = `rotate(${(p * 320).toFixed(1)}deg)`;
    }
    if (pillRef.current) {
      pillRef.current.style.transform = `scale(${(0.86 + e * 0.16).toFixed(3)})`;
    }
    blipRefs.current.forEach((blip, idx) => {
      if (!blip) return;
      const fade = clamp(1 - (p - (0.35 + idx * 0.18)) * 2.2, 0.15, 1);
      blip.style.opacity = fade.toFixed(2);
      blip.style.transform = `scale(${(0.75 + fade * 0.35).toFixed(2)})`;
    });
  }, []);

  useScrollScrub(wrapRef, onProgress);

  return (
    <div ref={wrapRef} className="relative flex h-full items-center justify-center" aria-hidden="true">
      {[176, 128, 82].map((s, idx) => (
        <span
          key={s}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          className="absolute rounded-full border border-white/10 will-change-transform"
          style={{ width: s, height: s }}
        />
      ))}
      <span
        ref={sweepRef}
        className="absolute h-[176px] w-[176px] rounded-full border-t-2 border-r border-brand/90 will-change-transform"
      />
      <span
        ref={(el) => {
          blipRefs.current[0] = el;
        }}
        className="absolute -translate-x-14 -translate-y-10 h-2 w-2 rounded-full bg-brand-soft will-change-transform"
      />
      <span
        ref={(el) => {
          blipRefs.current[1] = el;
        }}
        className="absolute translate-x-16 translate-y-8 h-1.5 w-1.5 rounded-full bg-white/70 will-change-transform"
      />
      <span
        ref={pillRef}
        className="relative rounded-2xl bg-brand px-4 py-2 text-[13px] font-medium text-white shadow-[0_10px_28px_-8px_rgba(133,19,10,0.85)] will-change-transform"
      >
        Threat blocked
      </span>
    </div>
  );
}

function CodeBarsArt() {
  const wrapRef = useRef(null);
  const barRefs = useRef([]);

  const onProgress = useCallback((p) => {
    CODE_BARS.forEach((_, idx) => {
      const el = barRefs.current[idx];
      if (!el) return;
      const delay = idx * 0.09;
      const local = easeOut(clamp((p - delay) / 0.62, 0, 1));
      el.style.transform = `scaleX(${(0.16 + local * 0.84).toFixed(3)})`;
      el.style.opacity = (0.35 + local * 0.65).toFixed(3);
    });
  }, []);

  useScrollScrub(wrapRef, onProgress);

  return (
    <div ref={wrapRef} className="flex h-full flex-col justify-center gap-2.5 px-2 font-mono text-[12px]" aria-hidden="true">
      {CODE_BARS.map(([c, w], k) => (
        <span key={k} className="flex items-center gap-3">
          <span className="w-4 text-right text-white/30">{k + 1}</span>
          <span
            ref={(el) => {
              barRefs.current[k] = el;
            }}
            className={`h-2.5 origin-left rounded-full will-change-transform ${c} ${w}`}
            style={{ transform: 'scaleX(0.16)' }}
          />
        </span>
      ))}
    </div>
  );
}

function ModulesGridArt() {
  const wrapRef = useRef(null);
  const tileRefs = useRef([]);

  const onProgress = useCallback((p) => {
    MODULE_TILES.forEach((_, idx) => {
      const el = tileRefs.current[idx];
      if (!el) return;
      const delay = (idx / MODULE_TILES.length) * 0.34;
      const local = easeOut(clamp((p - delay) / 0.62, 0, 1));
      const highlightLift = idx === 2 ? -local * 5 : idx === 5 ? -local * 3 : 0;
      const y = (1 - local) * 18 + highlightLift;
      const scale = 0.86 + local * 0.14;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = (0.3 + local * 0.7).toFixed(3);
    });
  }, []);

  useScrollScrub(wrapRef, onProgress);

  return (
    <div ref={wrapRef} className="mx-auto grid h-full max-w-[360px] grid-cols-4 content-center gap-1.5 sm:gap-2" aria-hidden="true">
      {MODULE_TILES.map((t, k) => (
        <span
          key={t}
          ref={(el) => {
            tileRefs.current[k] = el;
          }}
          className={`flex h-[52px] items-center justify-center rounded-2xl text-[11px] font-semibold will-change-transform sm:h-[60px] sm:text-[12px] ${
            k === 2 ? 'bg-brand text-white shadow-[0_10px_24px_-8px_rgba(133,19,10,0.75)]' : k === 5 ? 'bg-white text-ink' : 'bg-white/[0.06] text-white/65'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function CloudNodesArt() {
  const wrapRef = useRef(null);
  const nodeRefs = useRef([]);
  const lineRef = useRef(null);

  const onProgress = useCallback((p) => {
    const e = easeOut(p);
    const left = nodeRefs.current[0];
    const mid = nodeRefs.current[1];
    const right = nodeRefs.current[2];
    if (left) {
      left.style.transform = `translate3d(${((1 - e) * 14).toFixed(1)}px, ${(14 - e * 6).toFixed(1)}px, 0) scale(${(0.9 + e * 0.1).toFixed(3)})`;
    }
    if (mid) {
      mid.style.transform = `translate3d(0, ${(12 - e * 26).toFixed(1)}px, 0) scale(${(0.9 + e * 0.14).toFixed(3)})`;
    }
    if (right) {
      right.style.transform = `translate3d(${(-(1 - e) * 14).toFixed(1)}px, ${(14 - e * 6).toFixed(1)}px, 0) scale(${(0.9 + e * 0.1).toFixed(3)})`;
    }
    if (lineRef.current) {
      lineRef.current.style.transform = `scaleX(${(0.2 + e * 0.8).toFixed(3)})`;
      lineRef.current.style.opacity = (0.2 + e * 0.8).toFixed(3);
    }
  }, []);

  useScrollScrub(wrapRef, onProgress);

  return (
    <div ref={wrapRef} className="relative flex h-full items-center justify-center gap-3 sm:gap-4" aria-hidden="true">
      <span
        ref={lineRef}
        className="pointer-events-none absolute h-[2px] w-[150px] origin-center rounded-full bg-gradient-to-r from-white/15 via-brand/70 to-white/15 will-change-transform sm:w-[190px]"
      />
      {CLOUD_NODES.map((t, k) => (
        <span
          key={t}
          ref={(el) => {
            nodeRefs.current[k] = el;
          }}
          className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-[20px] text-[13px] font-semibold will-change-transform sm:h-20 sm:w-20 sm:rounded-[22px] sm:text-[14px] ${
            k === 1
              ? 'bg-brand text-white shadow-[0_14px_34px_-10px_rgba(133,19,10,0.85)]'
              : 'border border-white/10 bg-ink-3 text-white/80'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* ---------- scroll-driven visuals for the four featured service cards ---------- */
function Art({ i }) {
  if (i === 0) return <RadarArt />;
  if (i === 1) return <CodeBarsArt />;
  if (i === 2) return <ModulesGridArt />;
  return <CloudNodesArt />;
}

function ServiceChips({ services, max }) {
  const shown = services.slice(0, max);
  const rest = services.length - shown.length;
  return (
    <ul className="mt-6 flex flex-wrap gap-1.5">
      {shown.map((s) => (
        <li key={s.name}>
          {realHref(s.href) ? (
            <a href={s.href} className="inline-block rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-white/70 transition-colors hover:border-white/30 hover:text-white">
              {s.name}
            </a>
          ) : (
            <span className="inline-block rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-white/70">{s.name}</span>
          )}
        </li>
      ))}
      {rest > 0 && <li className="rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] text-white/55">+{rest} more</li>}
    </ul>
  );
}

/** Bento grid of all 12 service domains. */
export function ServicesBento() {
  const featured = EXPERTISE_DOMAINS.slice(0, 4);
  const others = EXPERTISE_DOMAINS.slice(4);
  const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
  return (
    <RevealSection id="services" className="py-28 sm:py-40">
      <div className={CONTAINER}>
        <SectionHead
          size="xl"
          title="Services"
          sub="12 service domains, 60+ solutions. Whether you need a full-scale IT partner or a specialist team for one task, we've got you."
        />
        <div className="mt-16 grid gap-4 sm:mt-24 lg:grid-cols-12">
          {featured.map((d, i) => (
            <article
              key={d.name}
              className={`reveal flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 ${spans[i]}`}
              style={{ '--d': `${(i % 2) * 100}ms` }}
            >
              <div className="h-[200px] bg-gradient-to-b from-ink-3 to-ink-2 p-6">
                <Art i={i} />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <span className="text-[13px] text-white/35">{d.num}</span>
                <h3 className="mt-2 text-[clamp(26px,2.6vw,36px)] font-medium leading-[1.1] text-white">{d.name}</h3>
                <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-white/55">{d.desc}</p>
                <ServiceChips services={d.services} max={5} />
              </div>
            </article>
          ))}
          {others.map((d, i) => (
            <article
              key={d.name}
              className="reveal group flex flex-col rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors duration-300 hover:border-white/20 sm:col-span-1 lg:col-span-3"
              style={{ '--d': `${(i % 4) * 70}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-white/35">{d.num}</span>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-white/50">{d.services.length} services</span>
              </div>
              <h3 className="mt-8 text-[22px] font-medium leading-[1.15] text-white">{d.name}</h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-white/50">{d.desc}</p>
              <ServiceChips services={d.services} max={2} />
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

const PHASE_THEMES = [
  { bg: '#f4f4f6', text: '#0a0a0b', accent: '#85130A', tone: 'light' },
  { bg: '#85130A', text: '#ffffff', accent: '#ffffff', tone: 'dark' },
  { bg: '#ebe7df', text: '#0a0a0b', accent: '#85130A', tone: 'light' },
  { bg: '#141418', text: '#ffffff', accent: '#85130A', tone: 'dark' },
];

const PHASE_STEPS = PHASES.map((p, i) => ({
  label: `${p.num} / ${p.name} · ${p.duration}`,
  title: p.title,
  description: p.desc,
  bigText: p.num,
  points: p.points,
  cta: { label: `Start with phase ${p.num}`, href: '#contact' },
  ...PHASE_THEMES[i % PHASE_THEMES.length],
}));

/** Four engagement phases rendered as full-screen scroll-driven wiping panels. */
export function Phases() {
  return (
    <RevealSection id="phases" className="pt-28 sm:pt-40">
      <div className={`${CONTAINER} pb-12 sm:pb-16`}>
        <SectionHead
          eyebrow="How we engage"
          title={
            <>
              Four phases. <span className="text-white/35">Measurable results.</span>
            </>
          }
          sub="Measurable AI agent development & technology results. No long-term commitment at any of them."
        />
      </div>

      <ScrollTimeline steps={PHASE_STEPS} frameBg="#0a0a0b" />
    </RevealSection>
  );
}

/** AI consulting statement with the CTO / CIO split. */
export function AiConsulting() {
  return (
    <RevealSection className="py-28 sm:py-36">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start`}>
        <div>
          <p className="reveal text-[13px] font-medium uppercase tracking-[0.16em] text-brand-soft">Engineering intelligence software</p>
          <h2 className="reveal mt-5 text-[clamp(32px,4vw,54px)] font-medium leading-[1.06] text-white" style={{ '--d': '80ms' }}>
            Artificial Intelligence Consulting:{' '}
            <span className="text-white/40">Advanced Cloud-to-Cloud Integration &amp; AI Agent Development Services</span>
          </h2>
          <p className="reveal mt-6 max-w-[560px] text-[16px] leading-[1.75] text-white/55" style={{ '--d': '160ms' }}>
            Our Artificial Intelligence Consulting services help CTOs and CIOs adopt modern cloud technologies with secure, scalable
            solutions. We provide expert ai agent development services, generative ai consulting, and advanced cloud-to-cloud
            architectures to connect your applications and workflows seamlessly. We turn AI adoption into measurable engineering
            outcomes—improving operational efficiency without compromising enterprise security.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': '220ms' }}>
            <a href="#contact" className={BTN_PRIMARY}>
              Measure your delivery gap
            </a>
            <a href="#phases" className={BTN_GREY}>
              How we do it
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          {[
            { who: 'For CTOs', a: 'Engineers are faster.', b: 'Sprints are not.' },
            { who: 'For CIOs', a: 'AI tools are live but disconnected.', b: 'From the cloud, data, and security infrastructure they depend on.' },
          ].map((c, i) => (
            <div
              key={c.who}
              className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8"
              style={{ '--d': `${i * 120}ms` }}
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/40">
                0{i + 1} · {c.who}
              </p>
              <p className="mt-5 text-[28px] font-medium leading-[1.15] text-white">{c.a}</p>
              <p className="mt-2 text-[16px] text-white/50">{c.b}</p>
            </div>
          ))}
          <p className="reveal mt-2 text-[16px] leading-[1.7] text-white/55" style={{ '--d': '240ms' }}>
            <span className="text-white">Pragmatic AI Software Engineering</span> is Absolute Solution&apos;s position on both — measured
            on your <span className="text-white">actual codebase</span>, connected to your{' '}
            <span className="text-white">actual infrastructure</span>, before it scales.
          </p>
        </div>
      </div>
    </RevealSection>
  );
}

/** "What we do" — six practice areas with their solutions, on a light section. */
export function WhatWeDo() {
  const [tab, setTab] = useState(0);
  const cur = SERVICES_DIRECTORY[tab];
  return (
    <RevealSection id="what-we-do" className="bg-paper py-28 text-ink sm:py-36">
      <div className={CONTAINER}>
        <SectionHead
          tone="light"
          eyebrow="What we do"
          title={
            <>
              Full-spectrum IT &amp; cybersecurity services, <span className="text-ink/35">engineered around your business goals</span>
            </>
          }
          size="md"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-10">
          <div role="tablist" aria-label="Practice areas" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {SERVICES_DIRECTORY.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={tab === i}
                aria-controls={`wwd-${s.id}`}
                onClick={() => setTab(i)}
                className={`flex shrink-0 items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-[15px] font-medium transition-colors lg:w-full ${
                  tab === i ? 'bg-ink text-white' : 'bg-paper-2 text-ink/65 hover:text-ink'
                }`}
              >
                <span>
                  <span className={`mr-3 text-[12px] ${tab === i ? 'text-brand-soft' : 'text-ink/35'}`}>{s.num}</span>
                  {s.tab}
                </span>
              </button>
            ))}
          </div>

          <div id={`wwd-${cur.id}`} role="tabpanel" className="rounded-[var(--radius-card)] bg-paper-2 p-7 sm:p-10">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-brand">{cur.tag}</p>
            <h3 className="mt-3 text-[clamp(26px,3vw,40px)] font-medium leading-[1.1]">{cur.title}</h3>
            <p className="mt-4 max-w-[760px] text-[15px] leading-[1.75] text-ink/60">{cur.desc}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {cur.links.map((l) => (
                <li key={l.name} className="rounded-2xl bg-white p-5">
                  <p className="text-[16px] font-medium">{l.name}</p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-ink/55">{l.desc}</p>
                </li>
              ))}
            </ul>
            <ArrowLink href="#contact" tone="light" className="mt-8">
              {cur.cta.label}
            </ArrowLink>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
