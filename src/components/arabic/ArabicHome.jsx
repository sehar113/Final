import React from 'react';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, externalProps } from '../ui/primitives';
import { AR_HOME } from '../../data/arabic';

/* Arabic homepage (/ar): cybersecurity first, matching the English redesign. */

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" className="text-brand transition-transform duration-300 group-hover:-translate-x-0.5">
      <path d="M12 8H4m3.5-3.5L4 8l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ArabicHome() {
  const h = AR_HOME;
  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion contentGroup="home" marketRegion="ar" serviceCategory="home" pageLanguage="ar-SA" />
      <ArabicNav contactHref="#contact" enHref="/" />

      <main>
        {/* Hero */}
        <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className={`${CONTAINER} relative text-center`}>
            <div className="reveal is-in">
              <Eyebrow>{h.eyebrow}</Eyebrow>
            </div>
            <h1 className="reveal is-in mx-auto mt-7 max-w-[1000px] text-[clamp(36px,6.2vw,84px)] font-semibold leading-[1.15]">
              {h.titleStart} <span className="text-brand">{h.titleAccent}</span> {h.titleEnd}
            </h1>
            <p className="reveal is-in mx-auto mt-6 max-w-[760px] text-[17px] leading-[1.9] text-white/65">{h.intro}</p>
            <div className="reveal is-in mt-9 flex flex-wrap justify-center gap-3">
              <a href="#contact" className={BTN_PRIMARY}>
                {h.primaryCta}
              </a>
              <a href="/vapt" className={BTN_GREY}>
                {h.secondaryCta}
              </a>
            </div>
            <ul className="reveal is-in mx-auto mt-12 flex max-w-[760px] flex-wrap justify-center gap-2">
              {h.badges.map((b) => (
                <li key={b} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[13.5px] text-white/80">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>

        {/* Cyber services */}
        <RevealSection id="services" className="border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
          <div className={CONTAINER}>
            <div className="mx-auto max-w-[860px] text-center">
              <div className="reveal">
                <Eyebrow>{h.servicesEyebrow}</Eyebrow>
              </div>
              <h2 className="reveal mt-6 text-[clamp(30px,4vw,54px)] font-semibold leading-[1.2]">{h.servicesHeading}</h2>
              <p className="reveal mx-auto mt-5 max-w-[640px] text-[16px] leading-[1.85] text-white/60">{h.servicesSub}</p>
            </div>
            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {h.services.map((s, i) => (
                <a
                  key={s.title}
                  href={s.href}
                  {...externalProps(s.href)}
                  className="reveal group flex flex-col rounded-[26px] border border-white/[0.08] bg-ink p-7 transition-colors duration-500 hover:border-brand/40"
                  style={{ '--d': `${Math.min(i, 5) * 60}ms` }}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[12px] text-brand" dir="ltr">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Arrow />
                  </span>
                  <span className="mt-8 text-[21px] font-semibold leading-snug">{s.title}</span>
                  <span className="mt-2 text-[14.5px] leading-[1.8] text-white/55">{s.desc}</span>
                </a>
              ))}
            </div>
            <p className="reveal mt-8 text-center text-[13px] text-white/45">{h.englishNote}</p>
          </div>
        </RevealSection>

        {/* VAPT steps */}
        <RevealSection className="bg-ink py-24 sm:py-32">
          <div className={CONTAINER}>
            <div className="mx-auto max-w-[860px] text-center">
              <div className="reveal">
                <Eyebrow>{h.vaptEyebrow}</Eyebrow>
              </div>
              <h2 className="reveal mt-6 text-[clamp(30px,4vw,54px)] font-semibold leading-[1.2]">{h.vaptHeading}</h2>
            </div>
            <ol className="mt-14 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {h.vaptSteps.map((s, i) => (
                <li
                  key={s.title}
                  className={`reveal rounded-[24px] p-6 ${i === h.vaptSteps.length - 1 ? 'bg-brand text-white' : 'border border-white/[0.08] bg-ink-2'}`}
                  style={{ '--d': `${Math.min(i, 4) * 60}ms` }}
                >
                  <span className="font-mono text-[13px] opacity-60" dir="ltr">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-[19px] font-semibold">{s.title}</h3>
                  <p className={`mt-2 text-[14px] leading-[1.8] ${i === h.vaptSteps.length - 1 ? 'text-white/85' : 'text-white/55'}`}>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </RevealSection>

        {/* Compliance */}
        <RevealSection className="bg-paper py-24 text-ink sm:py-32">
          <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center`}>
            <div>
              <div className="reveal">
                <Eyebrow tone="light">{h.complianceEyebrow}</Eyebrow>
              </div>
              <h2 className="reveal mt-6 text-[clamp(28px,3.6vw,48px)] font-semibold leading-[1.25]">{h.complianceHeading}</h2>
              <p className="reveal mt-5 text-[16px] leading-[1.85] text-ink/60">{h.complianceSub}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {h.frameworks.map((f, i) => (
                <div key={f.name} className="reveal rounded-[22px] bg-paper-2 p-5" style={{ '--d': `${i * 60}ms` }}>
                  <p className="text-[19px] font-semibold" dir="ltr">
                    {f.name}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.7] text-ink/60">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* AI + Software */}
        <RevealSection className="bg-ink py-24 sm:py-28">
          <div className={`${CONTAINER} grid gap-4 lg:grid-cols-2`}>
            {h.beyond.map((b, i) => (
              <a
                key={b.title}
                href={b.href}
                {...externalProps(b.href)}
                className="reveal group rounded-[28px] border border-white/[0.08] bg-ink-2 p-8 transition-colors hover:border-brand/40"
                style={{ '--d': `${i * 90}ms` }}
              >
                <span className="flex items-center justify-between">
                  <span className="text-[24px] font-semibold">{b.title}</span>
                  <Arrow />
                </span>
                <span className="mt-3 block text-[15px] leading-[1.8] text-white/55">{b.desc}</span>
              </a>
            ))}
          </div>
        </RevealSection>

        {/* FAQ */}
        <RevealSection className="bg-paper py-24 text-ink sm:py-28">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
            <h2 className="reveal text-[clamp(30px,3.8vw,50px)] font-semibold leading-[1.2]">الأسئلة الشائعة</h2>
            <div className="space-y-3">
              {h.faqs.map((f, i) => (
                <details
                  key={f.q}
                  className="reveal group rounded-[22px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]"
                  {...(i === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-semibold leading-[1.5] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-[15.5px] leading-[1.9] text-ink/65">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Contact */}
        <RevealSection id="contact" className="py-20 sm:py-28">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>{h.contactEyebrow}</Eyebrow>
                <h2 className="mt-6 text-[clamp(30px,3.8vw,50px)] font-semibold leading-[1.2]">{h.contactHeading}</h2>
                <p className="mt-5 text-[16px] leading-[1.85] text-white/60">{h.contactSub}</p>
              </div>
              <ContactForm regionId="ar" subject="طلب عرض سعر: الصفحة الرئيسية" services={h.formServices} />
            </div>
          </div>
        </RevealSection>
      </main>

      <ArabicFooter contactHref="#contact" />
    </div>
  );
}
