import React from 'react';

/* Shared building blocks. Class strings are exported too, for places that need a plain <a>. */

export const CONTAINER = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10';

export const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl h-12 px-6 text-[15px] font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand whitespace-nowrap';
export const BTN_PRIMARY = `${BTN_BASE} bg-brand text-white hover:bg-brand-hover hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(133,19,10,0.7)]`;
export const BTN_GREY = `${BTN_BASE} bg-white/[0.08] text-white hover:bg-white/[0.14] border border-white/10`;
export const BTN_DARK = `${BTN_BASE} bg-ink text-white hover:bg-ink-4`;
export const BTN_OUTLINE_DARK = `${BTN_BASE} border border-ink/15 text-ink hover:border-ink/40`;

/** Attributes for links that may leave the site: outside addresses open in a new tab. */
export const externalProps = (href) => (/^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export const CARD_DARK = 'rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2';
export const CARD_LIGHT = 'rounded-[var(--radius-card)] border border-ink/[0.08] bg-white';

/** Small rounded pill label above a heading with a 1px rotating luminous border. */
export function Eyebrow({ children, tone = 'dark', className = '' }) {
  const isDark = tone === 'dark';

  return (
    <span
      className={`relative inline-flex overflow-hidden rounded-full p-[1px] ${
        isDark
          ? 'bg-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]'
          : 'bg-ink/15 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)]'
      } ${className}`}
    >
      {/* 1px rotating luminous border beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          className="aspect-square w-[160%] min-w-[200px] shrink-0 animate-spin motion-reduce:animate-none"
          style={{
            animationDuration: '4s',
            background: isDark
              ? 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, rgba(255,255,255,0.28) 285deg, rgba(255,255,255,0.95) 336deg, rgba(255,255,255,0.35) 352deg, transparent 360deg)'
              : 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, rgba(10,10,11,0.28) 285deg, rgba(133,19,10,0.95) 336deg, rgba(10,10,11,0.28) 352deg, transparent 360deg)',
          }}
        />
      </span>
      {/* Inner frosted pill capsule */}
      <span
        className={`relative z-10 inline-flex items-center rounded-full px-5 py-1.5 text-center text-[14px] font-normal leading-[1.3] tracking-[-0.01em] text-balance max-[360px]:px-4 max-[360px]:text-[13px] rtl:leading-[1.7] ${
          isDark ? 'text-white' : 'text-ink'
        }`}
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(180deg, #2c2c31 0%, #1d1d21 55%, #141417 100%)'
            : 'linear-gradient(180deg, #ffffff 0%, #f4f4f6 100%)',
          boxShadow: isDark
            ? 'inset 0 1px 0 rgba(255,255,255,0.12)'
            : 'inset 0 1px 0 rgba(255,255,255,0.95)',
        }}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Centered section heading in the big, airy style.
 * `title` may contain <em> for a brand-coloured phrase.
 */
export function SectionHead({ eyebrow, title, sub, tone = 'dark', align = 'center', size = 'lg', className = '', as: H = 'h2' }) {
  const sizes = {
    xl: 'text-[clamp(44px,8vw,112px)] leading-[0.98]',
    lg: 'text-[clamp(36px,5.4vw,76px)] leading-[1.02]',
    md: 'text-[clamp(30px,3.8vw,52px)] leading-[1.08]',
  };
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-[980px] ${className}`}>
      {eyebrow && (
        <div className="reveal mb-6">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </div>
      )}
      <H
        className={`reveal m-0 font-medium ${sizes[size]} ${tone === 'dark' ? 'text-white' : 'text-ink'} [&_em]:text-brand`}
        style={{ '--d': '80ms' }}
      >
        {title}
      </H>
      {sub && (
        <p
          className={`reveal mt-6 text-[17px] leading-[1.65] ${center ? 'mx-auto' : ''} max-w-[640px] ${
            tone === 'dark' ? 'text-white/55' : 'text-ink/55'
          }`}
          style={{ '--d': '160ms' }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function ArrowIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Text link with arrow that nudges on hover. */
export function ArrowLink({ href, children, tone = 'dark', className = '', ...rest }) {
  const c = tone === 'dark' ? 'text-white hover:text-brand-soft' : 'text-ink hover:text-brand';
  return (
    <a href={href} className={`group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${c} ${className}`} {...rest}>
      <span className="border-b border-current/30 pb-0.5">{children}</span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/** Star rating. `n` may be a decimal: 4.4 fills four stars and 40% of the fifth. */
export function Stars({ n = 5, className = '' }) {
  const star = 'm10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z';
  return (
    <span role="img" className={`inline-flex gap-0.5 ${className}`} aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
          <path d={star} fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* Nested svg clips the filled star to its share of the 20-unit width. */}
          {n > i && (
            <svg width={Math.min(1, n - i) * 20} height="20">
              <path d={star} fill="currentColor" />
            </svg>
          )}
        </svg>
      ))}
    </span>
  );
}
