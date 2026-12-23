import React from 'react';
import { REGIONS } from '../../data/regions';
import { SOCIAL_LINKS } from '../../data/site';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, externalProps } from './primitives';
import DaybreakGlobe from './DaybreakGlobe';

const AR_PRODUCTS = [
  { label: 'تقييم الثغرات واختبار الاختراق (VAPT)', href: '/vapt' },
  { label: 'إدارة مركز العمليات الأمنية (SOC)', href: '/soc-management' },
  { label: 'القطاعات', href: 'https://www.raptoreye.net/' },
];

const AR_COMPANY = [
  { label: 'الرئيسية (العربية)', href: '/ar' },
  { label: 'من نحن: الرياض', href: '/ar/about' },
  { label: 'شهادات الامتثال والاعتماد', href: '/ar/compliance-certificates' },
  { label: 'سياسة الخصوصية', href: '/ar/privacy-policy' },
  { label: 'الشروط والأحكام', href: '/terms-and-conditions' },
  { label: 'إخلاء المسؤولية', href: '/disclaimer' },
  { label: 'تواصل معنا', href: '/ar/contact' },
  { label: 'English website', href: '/' },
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

export default function ArabicFooter({ contactHref = '/ar/contact' }) {
  const year = new Date().getFullYear();
  const r = REGIONS.ar;

  return (
    <footer dir="rtl" className="relative overflow-hidden bg-ink text-white">
      <div className={`${CONTAINER} pb-20 pt-24 text-center sm:pt-32`}>
        <p className="mb-5 text-[13px] font-medium text-white/55">هل لديك مشروع تقني في المملكة؟</p>
        <h2 className="mx-auto max-w-[820px] text-[clamp(36px,6.5vw,92px)] font-medium leading-[1.12]">
          لنبني نظامك المؤسسي <span className="text-brand">معاً</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/${r.whatsapp}?text=${encodeURIComponent(r.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={BTN_PRIMARY}
          >
            تواصل عبر واتساب
          </a>
          <a href={contactHref} className={BTN_GREY}>
            اطلب عرض سعر
          </a>
        </div>
      </div>

      <div className={`${CONTAINER} pb-10`}>
        <div className="grid gap-10 border-t border-white/[0.08] pt-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1.4fr_1fr]">
          <div>
            <img
              src="/images/Logo.webp"
              alt="Absolute Solutions"
              width={180}
              height={45}
              decoding="async"
              className="h-9 w-auto brightness-[1.2] saturate-[1.25]"
            />
            <p className="mt-5 max-w-[360px] text-[15px] leading-relaxed text-white/70">
              شركة أمن سيبراني في الرياض منذ عام 2003، معتمدة وفق ISO/IEC 27001:2022 و ISO 9001:2015.
            </p>
            <div className="mt-6 space-y-2 text-[14.5px]">
              <p className="text-white/65">{r.office.fullAddress}</p>
              <a href={`mailto:${r.email}`} dir="ltr" className="inline-block text-white hover:text-brand-soft">
                {r.email}
              </a>
              <br />
              <a href={r.phoneHref} dir="ltr" className="inline-block text-white/80 hover:text-white">
                {r.phone}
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

          <div>
            <p className="mb-4 text-[13px] font-semibold text-white/60">الأنظمة والحلول</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {AR_PRODUCTS.map((p) => (
                <li key={p.href}>
                  <a href={p.href} {...externalProps(p.href)} className="text-[14px] text-white/80 transition-colors hover:text-white">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[13px] font-semibold text-white/60">الشركة والموارد</p>
            <ul className="space-y-2.5">
              {AR_COMPANY.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-[14.5px] text-white/80 transition-colors hover:text-white"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 text-[13px] text-white/70 sm:flex-row sm:items-center">
          <p>© {year} Absolute Solutions. جميع الحقوق محفوظة.</p>
          <a href="/ar/compliance-certificates" dir="ltr" className="transition-colors hover:text-white">
            ISO/IEC 27001:2022 · ISO 9001:2015 Certified
          </a>
        </div>
      </div>

      {/* Pure visual Daybreak Horizon + Interactive 3D Globe at the very bottom */}
      <DaybreakGlobe lang="ar" activeRegionId="sa" />
    </footer>
  );
}
