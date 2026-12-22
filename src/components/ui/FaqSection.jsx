import React from 'react';
import { CONTAINER, Eyebrow, ArrowLink } from './primitives';
import { RevealSection } from './motion';

/** FAQ accordion (no JavaScript needed) + FAQPage structured data. */
export default function FaqSection({ title, faqs, id = 'faq', contactHref = '#contact', withSchema = true }) {
  if (!faqs?.length) return null;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <RevealSection id={id} className="bg-paper py-24 text-ink sm:py-32">
      {withSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="reveal">
            <Eyebrow tone="light">FAQ</Eyebrow>
          </div>
          <h2 className="reveal mt-7 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
            {title} <span className="text-ink/35">questions, answered</span>
          </h2>
          <p className="reveal mt-6 max-w-[380px] text-[16px] leading-[1.7] text-ink/55" style={{ '--d': '160ms' }}>
            Can&apos;t find your answer? Our team in Riyadh is happy to help.
          </p>
          <ArrowLink href={contactHref} tone="light" className="reveal mt-6">
            Ask our experts
          </ArrowLink>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="reveal group rounded-[22px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:px-8"
              style={{ '--d': `${Math.min(i, 4) * 60}ms` }}
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-medium leading-[1.35] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
