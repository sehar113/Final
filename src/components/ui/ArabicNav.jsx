'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { REGIONS } from '../../data/regions';
import { externalProps } from './primitives';

const AR_SERVICE_LINKS = [
  { label: 'تقييم الثغرات واختبار الاختراق (VAPT)', href: '/vapt' },
  { label: 'إدارة مركز العمليات الأمنية (SOC)', href: '/soc-management' },
  { label: 'القطاعات', href: 'https://www.raptoreye.net/' },
];

const AR_LINKS = [
  { label: 'من نحن', href: '/ar/about' },
];

export default function ArabicNav({ contactHref = '#contact', enHref = '/' }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const arRegion = REGIONS.ar;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(false);
        setMobile(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = mobile ? 'hidden' : '';
    root.toggleAttribute('data-menu-open', mobile); // globals.css hides the cookie banner and WhatsApp button
    return () => {
      root.style.overflow = '';
      root.removeAttribute('data-menu-open');
    };
  }, [mobile]);

  // Turning a tablet can switch to the desktop bar: close the sheet so the page scrolls again.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => desktop.matches && setMobile(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setMobile(false);
    setOpenMenu(false);
  }, [pathname]);

  const enter = () => {
    clearTimeout(closeTimer.current);
    setOpenMenu(true);
  };
  const leave = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(false), 160);
  };

  return (
    <header dir="rtl" className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <div className="pointer-events-auto relative w-full max-w-[1060px]" onMouseLeave={leave}>
        <nav
          aria-label="القائمة الرئيسية"
          className={`flex h-[64px] items-center justify-between gap-3 rounded-[22px] border px-4 max-[350px]:gap-2 max-[350px]:px-2.5 backdrop-blur-xl transition-all duration-300 ${
            scrolled || openMenu
              ? 'border-white/10 bg-ink-3/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.92)]'
              : 'border-white/[0.08] bg-ink-3/75'
          }`}
        >
          <a href="/ar" className="flex h-11 shrink-0 items-center" aria-label="Absolute Solutions الرئيسية">
            <img
              src="/images/Logo.webp"
              alt="Absolute Solutions"
              width={152}
              height={38}
              decoding="async"
              className="h-8 w-auto brightness-[1.2] saturate-[1.25] max-[350px]:h-7 sm:h-9"
            />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <button
                type="button"
                aria-expanded={openMenu}
                onMouseEnter={enter}
                onClick={() => setOpenMenu((v) => !v)}
                className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[14px] font-medium text-white/75 transition-colors hover:text-white"
              >
                الخدمات والأنظمة
                <span className={`text-[10px] transition-transform ${openMenu ? 'rotate-180' : ''}`} aria-hidden="true">
                  ▾
                </span>
              </button>
            </li>
            {AR_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onMouseEnter={() => setOpenMenu(false)}
                  className={`rounded-xl px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    pathname === l.href ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={enHref}
                lang="en"
                dir="ltr"
                className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[13px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
              >
                English
              </a>
            </li>
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`https://wa.me/${arRegion.whatsapp}?text=${encodeURIComponent(arRegion.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center rounded-[14px] bg-white/[0.1] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-white/[0.18] sm:inline-flex"
            >
              واتساب
            </a>
            <a
              href={contactHref}
              className="inline-flex h-11 items-center whitespace-nowrap rounded-[14px] bg-brand px-5 text-[14px] max-[350px]:px-3 font-medium text-white transition-colors hover:bg-brand-hover"
            >
              تواصل معنا
            </a>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobile}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/[0.1] text-white lg:hidden"
            >
              <span className="text-[18px] leading-none">{mobile ? '✕' : '☰'}</span>
            </button>
          </div>
        </nav>

        {/* Desktop Arabic services dropdown */}
        <div
          onMouseEnter={enter}
          className={`absolute inset-x-0 top-[74px] hidden rounded-[28px] border border-white/10 bg-ink-2/95 p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 lg:block ${
            openMenu ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <p className="mb-4 text-[12px] font-semibold text-white/45">الأنظمة والحلول المؤسسية في المملكة العربية السعودية</p>
          <ul className="grid grid-cols-2 gap-1.5">
            {AR_SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...externalProps(l.href)}
                  className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[14px] text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{l.label}</span>
                  <span className="text-brand opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                    ←
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile RTL sheet */}
      <div
        className={`pointer-events-auto fixed inset-x-3 bottom-3 top-[84px] overflow-y-auto rounded-[28px] border border-white/10 bg-ink-2 p-5 transition-all duration-300 lg:hidden ${
          mobile ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <span className="text-[13px] text-white/55">المملكة العربية السعودية</span>
          <a
            href={enHref}
            lang="en"
            dir="ltr"
            className="rounded-lg border border-white/15 px-3 py-2.5 text-[13px] font-medium text-white"
          >
            English (KSA)
          </a>
        </div>
        <p className="mb-2 text-[12px] font-semibold text-white/45">الخدمات والأنظمة</p>
        <ul className="space-y-1">
          {AR_SERVICE_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...externalProps(l.href)} className="block rounded-xl py-2 text-[15px] text-white/85">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
          {AR_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="block py-2 text-[17px] font-medium text-white">
              {l.label}
            </a>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <a
            href={`https://wa.me/${arRegion.whatsapp}?text=${encodeURIComponent(arRegion.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-white/[0.1] text-[14px] font-medium text-white"
          >
            واتساب الرياض
          </a>
          <a
            href={contactHref}
            onClick={() => setMobile(false)}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-brand text-[14px] font-medium text-white"
          >
            اطلب عرض سعر
          </a>
        </div>
      </div>
    </header>
  );
}
