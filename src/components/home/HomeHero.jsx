'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { SEO_SLIDES } from '../../data/home';
import { WHATSAPP_HREF } from '../../data/services';
import { HOME_HERO } from '../../data/homepage';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { RevealSection, useScrollScrub } from '../ui/motion';

const easeSmooth = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const FOCUS_ORIGINS = [
  { x: -1, y: 0, rot: -3.5 }, // 01: from left
  { x: 0, y: 1, rot: 0 },     // 02: from bottom-center
  { x: 1, y: 0, rot: 3.5 },   // 03: from right
];

const HERO_PARALLAX_ITEMS = [
  {
    src: '/hero-images/icon4/icon5.svg',
    width: 135,
    height: 135,
    speed: 0.28,
    className:
      'left-5 top-[185px] w-[148px] max-[1439px]:hidden', // below 1440px it would sit behind the heading
  },
  {
    src: '/hero-images/icon4/icon6.svg',
    width: 73,
    height: 55,
    speed: 0.18,
    className:
      'left-[124px] top-[368px] w-[70px] opacity-85 max-[1439px]:hidden',
  },
  {
    src: '/hero-images/icon4/icon3.svg',
    width: 277,
    height: 151,
    speed: 0.38,
    className:
      'left-2 top-[470px] w-[205px] xl:left-4 xl:top-[490px] xl:w-[250px]',
  },
  {
    src: '/hero-images/icon4/icon1.svg',
    width: 233,
    height: 181,
    speed: 0.32,
    className:
      'right-2 top-[385px] w-[180px] xl:right-4 xl:top-[415px] xl:w-[215px]',
  },
];

const BARS = [38, 52, 44, 66, 58, 74, 61, 82, 70, 88, 76, 92];
const EVENTS = [
  { t: '09:42', label: 'Critical SQL injection fixed: re-test passed', tone: 'bg-brand' },
  { t: '09:37', label: 'API security test finished: 0 critical', tone: 'bg-white' },
  { t: '09:31', label: 'Gray-box web application test started', tone: 'bg-white/40' },
  { t: '09:18', label: 'Cloud VAPT: public S3 bucket closed', tone: 'bg-white' },
];

const FINDINGS = [
  { sev: 'Critical', n: 0, w: '4%', tone: 'bg-brand' },
  { sev: 'High', n: 2, w: '22%', tone: 'bg-brand-soft' },
  { sev: 'Medium', n: 5, w: '48%', tone: 'bg-white/70' },
  { sev: 'Low', n: 9, w: '82%', tone: 'bg-white/30' },
];

const SURFACES = ['Web', 'Mobile', 'Network', 'API', 'Cloud'];

/** VAPT-style security console used as the hero visual. Decorative only. */
function Console({ barRefs }) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[#0f0f11] shadow-[0_32px_80px_-28px_rgba(0,0,0,0.95)]" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-[13px] font-medium text-white/80">Security console · VAPT</span>
        </div>
        <div className="hidden gap-1 sm:flex">
          {['Overview', 'VAPT', 'SOC', 'Compliance'].map((t) => (
            <span key={t} className={`rounded-full px-3 py-1 text-[11px] ${t === 'VAPT' ? 'bg-white text-ink' : 'text-white/45'}`}>
              {t}
            </span>
          ))}
        </div>
        <span className="rounded-full bg-brand/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-soft">Testing</span>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_1.6fr] sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          {/* Security score */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
            <p className="text-[11px] text-white/45">Security score · after re-test</p>
            <p className="mt-1 text-[28px] font-medium leading-none text-white">
              96<span className="text-[14px] text-white/40">/100</span>
            </p>
            <p className="mt-2 text-[11px] text-brand-soft">↑ from 61 before VAPT</p>
          </div>

          {/* Open findings by severity */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
            <p className="text-[11px] text-white/45">Open findings by severity</p>
            <ul className="mt-2.5 space-y-1.5">
              {FINDINGS.map((f) => (
                <li key={f.sev} className="flex items-center gap-2 text-[11px]">
                  <span className="w-[52px] text-white/60">{f.sev}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span className={`block h-full rounded-full ${f.tone}`} style={{ width: f.w }} />
                  </span>
                  <span className="w-4 text-right font-medium text-white">{f.n}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Attack surfaces */}
          <div className="hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 sm:block">
            <p className="text-[11px] text-white/45">Attack surfaces tested</p>
            <p className="mt-1 text-[22px] font-medium leading-none text-white">
              5<span className="text-[13px] text-white/40">/5</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {SURFACES.map((x) => (
                <span key={x} className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-white/70">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[12px] text-white/60">Vulnerabilities fixed · last 12 months</p>
            <p className="text-[12px] text-white/40">OWASP · PTES · NIST</p>
          </div>
          <div className="mt-4 flex h-[130px] items-end gap-1.5 sm:h-[150px]">
            {BARS.map((h, i) => (
              <span
                key={i}
                ref={(el) => {
                  barRefs.current[i] = el;
                }}
                className={`flex-1 origin-bottom rounded-t-md will-change-transform ${
                  i === BARS.length - 1 ? 'bg-brand' : i % 3 === 0 ? 'bg-white/80' : 'bg-white/20'
                }`}
                style={{ height: `${h}%`, transform: 'scaleY(0.22)' }}
              />
            ))}
          </div>
          <ul className="mt-4 hidden space-y-2 sm:block">
            {EVENTS.map((e) => (
              <li key={e.label} className="flex items-center gap-3 text-[12px]">
                <span className="w-10 text-white/35">{e.t}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${e.tone}`} />
                <span className="text-white/75">{e.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Chip({ className = '', children, style }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-10 hidden rounded-2xl px-4 py-2.5 text-[13px] font-medium shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] md:inline-block ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

function FocusCards() {
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  const onProgress = useCallback((p) => {
    const mobile = window.innerWidth < 768;
    const dx = mobile ? 34 : 96;
    const dy = mobile ? 40 : 88;

    FOCUS_ORIGINS.forEach((origin, i) => {
      const el = cardRefs.current[i];
      if (!el) return;
      // Center card leads gently from bottom-center while left & right glide in symmetrically
      const raw = i === 1 ? clamp(p / 0.88, 0, 1) : clamp((p - 0.08) / 0.92, 0, 1);
      const local = easeSmooth(raw);
      const rest = 1 - local;
      el.style.transform = `translate3d(${(origin.x * dx * rest).toFixed(1)}px, ${(origin.y * dy * rest).toFixed(1)}px, 0) rotate(${(origin.rot * rest).toFixed(2)}deg) scale(${(0.93 + 0.07 * local).toFixed(4)})`;
      el.style.opacity = (0.18 + 0.82 * local).toFixed(3);
    });
  }, []);

  useScrollScrub(gridRef, onProgress, { start: 0.92, end: 0.22 });

  return (
    <section className="relative overflow-x-clip pb-10 pt-24 sm:pt-32">
      <div ref={gridRef} className={`${CONTAINER} grid gap-4 md:grid-cols-3`}>
        {SEO_SLIDES.map((s, i) => (
          <article
            key={s.heading}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="flex flex-col rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 will-change-transform transition-colors duration-300 hover:border-white/20"
          >
            <span className="text-[13px] font-medium text-brand-soft">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-white/40">{s.badge}</p>
            <h2 className="mt-3 text-[24px] font-medium leading-[1.2] text-white">{s.heading}</h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-white/55">{s.seoParagraph}</p>
            {s.href && (
              <a href={s.href} className="mt-auto pt-6 text-[14px] font-medium text-brand-soft hover:text-white">
                Learn more →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default function HomeHero() {
  const stageRef = useRef(null);
  const consoleTiltRef = useRef(null);
  const parallaxRefs = useRef([]);
  const barRefs = useRef([]);

  // Single GPU-only scroll loop (zero React re-renders, zero layout reflows).
  // Frame-locked to native/Lenis scroll so parallax widgets, console tilt, and chart bars glide smoothly.
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      if (consoleTiltRef.current) {
        consoleTiltRef.current.style.transform = 'rotateX(0deg) scale(1)';
      }
      barRefs.current.forEach((bar) => {
        if (bar) bar.style.transform = 'scaleY(1)';
      });
      return undefined;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const clampedY = Math.min(Math.max(y, 0), 1200);

      // 1. Floating left/right hero widgets smoothly glide upward on scroll
      for (let i = 0; i < HERO_PARALLAX_ITEMS.length; i += 1) {
        const el = parallaxRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(0, ${-(clampedY * HERO_PARALLAX_ITEMS[i].speed).toFixed(1)}px, 0)`;
        }
      }

      // 2. Console 3D tilt + bar chart scroll progress (0 -> 1 on scroll down, 1 -> 0 on scroll up)
      const stage = stageRef.current;
      if (stage) {
        const r = stage.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = r.height + vh * 0.8;
        const p = Math.min(1, Math.max(0, (vh - r.top) / total));

        if (consoleTiltRef.current) {
          const tilt = Math.max(0, 22 - p * 44);
          const scale = 0.9 + Math.min(1, p * 2) * 0.1;
          consoleTiltRef.current.style.transform = `rotateX(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        }

        // 3. Staggered GPU scaleY on the 12 bars: grows tall on scroll down, shrinks smoothly on scroll up
        const barProgress = Math.min(1, Math.max(0, (p - 0.16) / 0.56));
        const count = BARS.length;
        for (let i = 0; i < count; i += 1) {
          const bar = barRefs.current[i];
          if (bar) {
            const stagger = (i / (count - 1)) * 0.26;
            const local = Math.min(1, Math.max(0, (barProgress - stagger) / 0.74));
            const eased = 1 - Math.pow(1 - local, 3);
            const sy = 0.18 + 0.82 * eased;
            bar.style.transform = `scaleY(${sy.toFixed(4)})`;
          }
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <RevealSection id="home" className="relative overflow-hidden pt-36 sm:pt-44">
        {/* Floating left & right parallax widgets: bounded to max-w-[1440px] so they stay anchored on ultrawide/zoom-out */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden select-none lg:block"
        >
          <div className="relative mx-auto h-full w-full max-w-[1440px]">
            {HERO_PARALLAX_ITEMS.map((item, idx) => (
              <div
                key={item.src}
                ref={(el) => {
                  parallaxRefs.current[idx] = el;
                }}
                className={`absolute will-change-transform ${item.className}`}
              >
                <img
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Seamless Riyadh Kingdom Tower skyline backdrop: edge-blended into bg-ink. Phones get the smaller file */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[800px] overflow-hidden select-none [contain:layout_style_paint] sm:h-[900px]"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/bg-tower-mobile.webp" />
            <img
              src="/images/bg-tower.webp"
              alt=""
              width={1440}
              height={804}
              decoding="async"
              fetchPriority="high"
              className="absolute left-1/2 top-24 h-auto w-[115%] min-w-[760px] max-w-[1440px] -translate-x-1/2 object-contain opacity-[0.74] sm:top-16 sm:w-full sm:opacity-[0.8]"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background: [
                // Dark pool behind the heading and intro, so the tower lights never compete with the text
                'radial-gradient(ellipse 620px 330px at 50% 400px, rgba(10,10,11,0.78) 0%, rgba(10,10,11,0.66) 55%, transparent 100%)',
                'linear-gradient(180deg, rgba(10,10,11,0.72) 0%, rgba(10,10,11,0.16) 22%, rgba(10,10,11,0.16) 58%, rgba(10,10,11,0.86) 84%, #0a0a0b 100%)',
                'linear-gradient(90deg, #0a0a0b 0%, #0a0a0b 12%, rgba(10,10,11,0.65) 22%, transparent 34%, transparent 66%, rgba(10,10,11,0.65) 78%, #0a0a0b 88%, #0a0a0b 100%)',
              ].join(', '),
            }}
          />
        </div>

        {/* very subtle top red glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-260px] z-[1] h-[620px] w-[1100px] -translate-x-1/2 rounded-full"
          style={{
            background: 'radial-gradient(closest-side, rgba(133,19,10,0.05), transparent)',
          }}
        />
        <div className={`${CONTAINER} relative z-10 text-center`}>
          <div className="reveal is-in">
            <Eyebrow>{HOME_HERO.eyebrow}</Eyebrow>
          </div>
          <h1
            className="reveal is-in mx-auto mt-7 max-w-[1100px] text-[clamp(46px,8.6vw,128px)] font-medium leading-[0.95] text-white"
            style={{ '--d': '80ms' }}
          >
            {HOME_HERO.titleStart} <span className="text-brand">{HOME_HERO.titleAccent}</span> {HOME_HERO.titleEnd}
          </h1>
          <p className="reveal is-in mx-auto mt-7 max-w-[620px] text-[17px] leading-[1.65] text-white/65 sm:text-[19px]" style={{ '--d': '160ms' }}>
            {HOME_HERO.intro}
          </p>
          <div className="reveal is-in mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '240ms' }}>
            <a href="#contact" className={BTN_PRIMARY}>
              {HOME_HERO.primaryCta}
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={BTN_GREY}>
              Book a call
            </a>
          </div>
        </div>

        {/* Console visual */}
        <div ref={stageRef} className={`${CONTAINER} relative z-10 mt-16 sm:mt-24`} style={{ perspective: '1600px' }}>
          <div
            ref={consoleTiltRef}
            className="relative mx-auto max-w-[1060px] will-change-transform"
            style={{ transform: 'rotateX(12deg) scale(0.95)', transformOrigin: '50% 100%' }}
          >
            <Chip className="-left-6 top-10 animate-float bg-brand text-white">NCA ECC aligned</Chip>
            <Chip className="-right-8 top-24 animate-float-slow bg-white text-ink" style={{ animationDelay: '-2s' }}>
              ISO 27001:2022
            </Chip>
            <Chip className="-left-8 -bottom-5 animate-float-slow border border-white/10 bg-ink-4 text-white" style={{ animationDelay: '-4s' }}>
              Black · Gray · White-box
            </Chip>
            <Chip className="-right-4 -bottom-5 animate-float bg-[#f6dcd7] text-brand-deep" style={{ animationDelay: '-1s' }}>
              VAPT certificate issued ✓
            </Chip>
            <Console barRefs={barRefs} />
          </div>
        </div>
      </RevealSection>

      {/* What we are known for: the three focus areas, gliding in from left, bottom-center, and right */}
      <FocusCards />
    </>
  );
}
