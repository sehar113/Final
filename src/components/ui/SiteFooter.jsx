import React from 'react';
import { OFFICES, SOCIAL_LINKS, COMPLIANCE_CERTIFICATES_URL } from '../../data/site';
import { SERVICES, PLATFORM, SECURITY_SERVICES, SOLUTIONS, INDUSTRIES, RESOURCES, ABOUT_LINK, LEGAL_LINKS, QUOTE_HREF, CTA_LABEL, WHATSAPP_HREF } from '../../data/services';
import { getRegion } from '../../data/regions';
import { CONTAINER, BTN_PRIMARY, BTN_GREY } from './primitives';
import DaybreakGlobe from './DaybreakGlobe';

const SERVICE_LINKS = SERVICES.items.map((i) => ({ label: i.short || i.label, href: i.href }));
const INDUSTRY_LINKS = INDUSTRIES.items.map((i) => ({ label: i.label, href: i.href }));
// Wide link lists under the main columns. By Industry is left out because INDUSTRIES has its own column.
const LINK_ROWS = [PLATFORM, SECURITY_SERVICES, SOLUTIONS].map((m) => ({
  label: m.label,
  href: m.overview.href,
  links: m.columns.filter((c) => !c.compact).flatMap((c) => c.items),
}));
const COMPANY_LINKS = [
  ABOUT_LINK,
  ...RESOURCES.columns[0].items,
  { label: 'Contact Us', href: '/contact' },
  { label: 'العربية (السعودية)', href: '/ar' },
];

function SocialIcon({ id }) {
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
        />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23 12c0-2.6-.3-4.3-.6-5.2-.3-.9-1-1.6-1.9-1.9C19.6 4.6 15.8 4.5 12 4.5s-7.6.1-8.5.4c-.9.3-1.6 1-1.9 1.9C1.3 7.7 1 9.4 1 12s.3 4.3.6 5.2c.3.9 1 1.6 1.9 1.9.9.3 4.7.4 8.5.4s7.6-.1 8.5-.4c.9-.3 1.6-1 1.9-1.9.3-.9.6-2.6.6-5.2ZM9.8 15.3V8.7L15.6 12l-5.8 3.3Z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM5 10h3.8v11H5V10Zm6 0h3.6v1.5h.1c.5-1 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21H19v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21H11V10Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M18.2 2.25h3.3l-7.2 8.23 8.48 11.27h-6.64l-5.2-6.8-5.95 6.8H1.68l7.7-8.8L1.25 2.25h6.8l4.7 6.2 5.45-6.2Zm-1.16 17.5h1.83L7.08 4.13H5.12l11.92 15.62Z" />
    </svg>
  );
}

/**
 * Closing call-to-action + footer, shared across English pages.
 */
export default function SiteFooter({ contactHref = QUOTE_HREF, regionId = 'global' }) {
  const year = new Date().getFullYear();
  const region = getRegion(regionId);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Call to action */}
      <div className={`${CONTAINER} pb-20 pt-28 text-center sm:pt-36`}>
        <p className="mb-6 text-[13px] font-medium uppercase tracking-[0.18em] text-white/45">Worried about your security posture?</p>
        <h2 className="mx-auto m-0 max-w-[900px] text-[clamp(44px,8vw,120px)] font-medium leading-[0.95]">
          Let&apos;s find the gaps <span className="text-brand">first</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={contactHref} className={BTN_PRIMARY}>
            {CTA_LABEL}
          </a>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className={BTN_GREY}
          >
            WhatsApp us
          </a>
        </div>
      </div>

      <div className={`${CONTAINER} pb-10`}>
        <div className="grid gap-12 border-t border-white/[0.08] pt-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr_1fr]">
          <div>
            <img
              src="/images/Logo.webp"
              alt="Absolute Solutions"
              width={180}
              height={45}
              decoding="async"
              className="h-9 w-auto brightness-[1.2] saturate-[1.25] sm:h-10"
            />
            <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-white/70">
              ISO 27001 certified cybersecurity company offering VAPT, SOC Management and the Raptor Eye platform since 2003.
            </p>
            <div className="mt-6 space-y-1.5 text-[15px]">
              <a href={`mailto:${region.email}`} className="block text-white hover:text-brand-soft">
                {region.email}
              </a>
              <a href={region.phoneHref} className="block text-white/75 hover:text-white">
                {region.phone}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition-colors hover:border-brand/60 hover:bg-brand hover:text-white"
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title={SERVICES.label} links={SERVICE_LINKS} />
          <FooterCol title={INDUSTRIES.label} links={[...INDUSTRY_LINKS, { label: 'All industries', href: INDUSTRIES.href }]} />
          <FooterCol title="Company" links={COMPANY_LINKS} />
          <FooterCol title="Legal" links={LEGAL_LINKS} />
        </div>

        {LINK_ROWS.map((row) => (
          <nav key={row.label} aria-label={row.label} className="mt-10 border-t border-white/[0.08] pt-8">
            <a href={row.href} className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60 hover:text-white">
              {row.label}
            </a>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
              {row.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] leading-snug text-white/75 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o) => (
            <div key={o.country} className="rounded-[22px] border border-white/[0.08] bg-white/[0.02] p-5">
              <p className="text-[15px] font-medium text-white">{o.country}</p>
              <p className="text-[12px] text-white/50">{o.role}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-white/65">{o.address}</p>
              <a href={o.phoneHref} className="mt-3 block text-[13px] text-white/80 hover:text-white">
                {o.phone}
              </a>
              <a href={`mailto:${o.email}`} className="block text-[13px] text-white/80 hover:text-white">
                {o.email}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 text-[13px] text-white/70 sm:flex-row sm:items-center">
          <p>© {year} Absolute Solutions. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <a href={COMPLIANCE_CERTIFICATES_URL} className="transition-colors hover:text-white">
            ISO/IEC 27001:2022 · ISO 9001:2015 certified
          </a>
        </div>
      </div>

      {/* Pure visual Daybreak Horizon + Interactive 3D Globe at the very bottom */}
      <DaybreakGlobe lang="en" activeRegionId={regionId} />
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">{title}</p>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-[14px] leading-snug text-white/75 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
