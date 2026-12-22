import React from 'react';
import ContactForm from '../ui/ContactForm';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow, ArrowIcon } from '../ui/primitives';

/* Building blocks shared by the cybersecurity hub and service pages. */

const PATHS = {
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12 18 6" />
    </>
  ),
  doc: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m9.5 9 1.8 1.8L14.8 7.3M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
    </>
  ),
};

export function Icon({ name, size = 24, className = '' }) {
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
      {PATHS[name] || PATHS.shield}
    </svg>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="reveal is-in mb-10 text-[13px] text-white/45">
      {items.map((it, i) => (
        <React.Fragment key={it.label}>
          {i > 0 && <span className="mx-2">/</span>}
          {it.href ? (
            <a href={it.href} className="hover:text-white">
              {it.label}
            </a>
          ) : (
            <span className="text-white/75">{it.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

/** Subtle grid texture used behind heroes. */
export function GridTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]"
    />
  );
}

/** Dark card grid of related services. */
export function RelatedServices({ cards, title = 'Related services' }) {
  if (!cards?.length) return null;
  return (
    <RevealSection className="bg-ink pb-8 pt-24 sm:pt-28">
      <div className={CONTAINER}>
        <h2 className="reveal text-[clamp(26px,3vw,40px)] font-medium leading-tight">{title}</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {cards.map((c, i) => (
            <a
              key={c.slug}
              href={c.href}
              className="reveal group flex flex-col rounded-[24px] border border-white/[0.08] bg-ink-2 p-6 transition-colors hover:border-brand/40"
              style={{ '--d': `${i * 70}ms` }}
            >
              <span className="flex items-center justify-between text-[19px] font-medium">
                {c.title}
                <ArrowIcon className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-[14.5px] leading-[1.6] text-white/55">{c.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/** Quote form block (id="quote"). */
export function QuoteSection({
  heading = 'Get your',
  accent = 'quote',
  text = 'Tell us your name, email and company, and what you need. A security consultant will reply with a scope and a fixed quote.',
  services = [],
  subject = 'Quote request',
  points = ['NDA signed before any work', 'Fixed price agreed after scoping', 'Senior consultants on every engagement'],
}) {
  return (
    <RevealSection id="quote" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:p-16">
          <div>
            <div className="reveal">
              <Eyebrow>Request a Consultation</Eyebrow>
            </div>
            <h2 className="reveal mt-6 text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.06]" style={{ '--d': '80ms' }}>
              {heading} <span className="text-brand">{accent}</span>
            </h2>
            <p className="reveal mt-5 max-w-[440px] text-[16px] leading-[1.7] text-white/60" style={{ '--d': '140ms' }}>
              {text}
            </p>
            <ul className="reveal mt-8 grid gap-3" style={{ '--d': '200ms' }}>
              {points.map((x) => (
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
            <ContactForm regionId="sa" subject={subject} services={services} />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
