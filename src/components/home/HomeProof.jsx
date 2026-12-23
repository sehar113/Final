'use client';

import React, { useState } from 'react';
import { GOOGLE_REVIEWS, CONTACT_SERVICES } from '../../data/home';
import { TRUST_LOGOS, PARTNERS, OFFICES, SALES_EMAIL, MAIN_PHONE, MAIN_PHONE_HREF } from '../../data/site';
import { CONTAINER, SectionHead, ArrowLink, Stars, Eyebrow } from '../ui/primitives';
import { RevealSection } from '../ui/motion';
import ContactForm from '../ui/ContactForm';
import CertificateGallery from '../ui/CertificateGallery';

function LogoTile({ logo, i }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="reveal flex aspect-[16/10] items-center justify-center rounded-[22px] border border-ink/[0.08] bg-white p-6 transition-colors duration-300 hover:border-ink/20"
      style={{ '--d': `${(i % 5) * 60}ms` }}
    >
      {failed ? (
        <span className="text-[15px] font-semibold tracking-wide text-ink/60">{logo.fallback || logo.name}</span>
      ) : (
        <img
          src={logo.img}
          alt={logo.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="max-h-12 w-auto max-w-[70%] object-contain opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        />
      )}
    </div>
  );
}

/** Client and partner logos on a light section. */
export function Clients() {
  return (
    <RevealSection className="bg-paper pb-24 pt-28 text-ink sm:pt-36">
      <div className={CONTAINER}>
        <SectionHead
          tone="light"
          size="md"
          title="Trusted by enterprises and technology partners across the region"
        />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_LOGOS.map((l, i) => (
            <LogoTile key={l.name} logo={l} i={i} />
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center gap-6 border-t border-ink/[0.08] pt-12 text-center">
          <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink/45">
            Certified partner across cloud, security &amp; enterprise platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {PARTNERS.map((p) => (
              <img key={p.name} src={p.img} alt={p.name} loading="lazy" className="h-9 w-auto object-contain opacity-75 grayscale" />
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function Certificates() {
  return (
    <RevealSection id="certificates" className="py-28 sm:py-40">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Compliance & certifications"
          title={
            <>
              Our compliance <span className="text-white/35">&amp; global certificates</span>
            </>
          }
          sub="Our commitment to excellence, security, and quality is validated by international standards."
        />
        <div className="mt-16">
          <CertificateGallery lang="en" tone="dark" />
        </div>
      </div>
    </RevealSection>
  );
}

/** Google reviews. */
export function Reviews() {
  return (
    <RevealSection id="google-reviews" className="pb-28 sm:pb-40">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16`}>
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Google reviews</Eyebrow>
          <p className="mt-8 text-[120px] font-medium leading-none tracking-[-0.06em] text-white">4.4</p>
          <Stars n={4.4} className="mt-3 text-brand" />
          <p className="mt-3 text-[15px] text-white/50">Based on 14 Google reviews</p>
          <p className="mt-6 text-[20px] leading-snug text-white/85">What global clients say about our offshore software development services.</p>
          <ArrowLink href="https://www.google.com/maps/search/Absolute+Solutions+Riyadh" target="_blank" rel="noopener noreferrer" className="mt-7">
            Read all reviews on Google
          </ArrowLink>
        </div>
        <div className="columns-1 gap-4 sm:columns-2">
          {GOOGLE_REVIEWS.map((r, i) => (
            <figure
              key={r.name}
              className="reveal mb-4 break-inside-avoid rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
              style={{ '--d': `${(i % 2) * 100}ms` }}
            >
              <Stars n={r.stars} className="text-brand" />
              <blockquote className="mt-5 text-[18px] leading-[1.5] text-white/90">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-semibold text-white"
                  style={{ background: r.color }}
                  aria-hidden="true"
                >
                  {r.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-white">{r.name.trim()}</span>
                  <span className="block text-[13px] text-white/40">
                    {r.meta} · {r.time}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/** Office cards. */
export function Offices() {
  return (
    <RevealSection id="offices" className="pb-28 sm:pb-40">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Our offices"
          size="md"
          title={
            <>
              Global presence, local expertise: <span className="text-white/35">4 offices across 3 continents</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o, i) => (
            <article
              key={o.country}
              className="reveal group overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2"
              style={{ '--d': `${i * 80}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
                <img
                  src={o.img}
                  alt={`${o.role}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                {o.hq && <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-[11px] font-medium text-white">Headquarters</span>}
              </div>
              <div className="p-6">
                <h3 className="text-[22px] font-medium text-white">{o.country}</h3>
                <p className="mt-0.5 text-[13px] text-white/45">{o.role}</p>
                <p className="mt-4 text-[14px] leading-[1.6] text-white/60">{o.address}</p>
                <div className="mt-4 space-y-1 text-[14px]">
                  <a href={o.phoneHref} className="block text-white/80 hover:text-white">
                    {o.phone}
                  </a>
                  <a href={`mailto:${o.email}`} className="block text-white/80 hover:text-white">
                    {o.email}
                  </a>
                </div>
                <ArrowLink
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 text-[14px]"
                >
                  View on map
                </ArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/** Contact section. */
export function Contact() {
  return (
    <RevealSection id="contact" className="pb-10">
      <div className={CONTAINER}>
        <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
          <div>
            <div className="reveal">
              <Eyebrow>Request a Consultation</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(40px,5vw,72px)] font-medium leading-[0.98] text-white" style={{ '--d': '80ms' }}>
              Request a <span className="text-brand">consultation</span>
            </h2>
            <p className="reveal mt-6 max-w-[460px] text-[16px] leading-[1.7] text-white/55" style={{ '--d': '160ms' }}>
              Tell us what you need: a security assessment, SOC monitoring, a compliance programme or the Raptor Eye platform. Our team
              responds within one business day with technical answers, not a sales pitch.
            </p>
            <div className="reveal mt-10 space-y-2 text-[16px]" style={{ '--d': '220ms' }}>
              <a href={`mailto:${SALES_EMAIL}`} className="block text-white hover:text-brand-soft">
                {SALES_EMAIL}
              </a>
              <a href={MAIN_PHONE_HREF} className="block text-white/60 hover:text-white">
                {MAIN_PHONE}
              </a>
            </div>
          </div>
          <div className="reveal" style={{ '--d': '120ms' }}>
            <ContactForm services={CONTACT_SERVICES} subject="Quote request: homepage" />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
