'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MENU, QUOTE_HREF, CTA_LABEL } from '../../data/services';
import { getRegion } from '../../data/regions';

/*
 * Top navigation (Dec 2026)
 * Home · Cybersecurity Services · Product · Industries · About Us · [Request a Consultation].
 * Menu data: src/data/services.js
 */

function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="10"
      height="10"
      aria-hidden="true"
      className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    >
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Logo({ compact }) {
  return (
    <a
      href="/"
      className={`relative flex shrink-0 items-center h-11 rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        compact ? 'w-10' : 'w-[128px] sm:w-[144px] lg:w-[154px]'
      }`}
      aria-label="Absolute Solutions home"
    >
      <img
        src="/images/Logo.webp"
        alt="Absolute Solutions"
        width={160}
        height={40}
        decoding="async"
        className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 w-auto max-w-none brightness-[1.2] saturate-[1.25] sm:h-9 lg:h-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          compact ? 'pointer-events-none scale-90 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0'
        }`}
      />
      <img
        src="/logo-mark.webp"
        alt=""
        aria-hidden="true"
        width={36}
        height={38}
        decoding="async"
        className={`absolute left-0.5 top-1/2 -translate-y-1/2 h-8 w-8 object-contain brightness-[1.3] saturate-[1.35] sm:h-9 sm:w-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          compact ? 'scale-100 opacity-100 blur-0' : 'pointer-events-none scale-75 opacity-0 blur-[2px]'
        }`}
      />
    </a>
  );
}

/** Dropdown panel for one menu: intro card on the left, links on the right. */
function MenuPanel({ menu }) {
  const links = menu.items;
  const many = links.length > 4;
  return (
    <div className={`grid gap-6 ${many ? 'grid-cols-[1fr_2.2fr]' : 'grid-cols-[1fr_1.4fr]'}`}>
      <a href={menu.href} className="group rounded-[22px] bg-gradient-to-br from-brand/30 via-brand/5 to-transparent p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">{menu.label}</p>
        <p className="mt-3 text-[19px] font-medium leading-[1.25] text-white">{menu.blurb}</p>
        <span className="mt-5 inline-flex text-[14px] font-medium text-brand-soft group-hover:text-white">Explore {menu.label} →</span>
      </a>
      <ul className={`grid content-start gap-x-6 gap-y-0.5 ${many ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <span>{l.label}</span>
              <span className="text-brand-soft opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteNav({ contactHref = QUOTE_HREF, regionId = 'global' }) {
  const pathname = usePathname();
  const region = getRegion(regionId);
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const closeTimer = useRef(null);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y <= 80) setCompact(false);
      else if (y > lastY.current + 6) {
        setCompact(true);
        setOpen(null);
      } else if (y < lastY.current - 12) setCompact(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(null);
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
    document.documentElement.style.overflow = mobile ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [mobile]);

  useEffect(() => {
    setMobile(false);
    setOpen(null);
    setCompact(false);
  }, [pathname]);

  const enter = (id) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const leave = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isCompact = compact && !open && !mobile;
  const active = MENU.find((m) => m.id === open);
  const isActive = (m) => {
    const p = pathname || '';
    return p === m.href || m.items.some((i) => p === i.href) || (m.href !== '/about' && p.startsWith(`${m.href}/`));
  };
  const linkCls = (on) =>
    `flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-[14px] font-medium transition-colors ${on ? 'text-white' : 'text-white/65 hover:text-white'}`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <div
        className={`pointer-events-auto relative w-full transition-[max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isCompact ? 'max-w-[300px] sm:max-w-[420px]' : 'max-w-[1240px]'
        }`}
        onMouseLeave={leave}
      >
        <nav
          aria-label="Main"
          className={`flex items-center justify-between overflow-hidden border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isCompact ? 'h-[60px] gap-2 rounded-[20px] pl-3.5 pr-1.5' : 'h-[64px] gap-2 rounded-[22px] pl-5 pr-2'
          } ${
            scrolled || open
              ? 'border-white/10 bg-ink-3/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.92)]'
              : 'border-white/[0.08] bg-ink-3/75'
          }`}
        >
          <Logo compact={isCompact} />

          <ul
            aria-hidden={isCompact}
            className={`hidden items-center gap-0 overflow-hidden whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:flex ${
              isCompact ? 'pointer-events-none max-w-0 scale-95 opacity-0' : 'max-w-[1080px] scale-100 opacity-100'
            }`}
          >
            <li className="shrink-0">
              <a href="/" tabIndex={isCompact ? -1 : 0} className={linkCls(pathname === '/')} onMouseEnter={() => setOpen(null)}>
                Home
              </a>
            </li>
            {MENU.map((m) => (
              <li key={m.id} className="shrink-0">
                <button
                  type="button"
                  tabIndex={isCompact ? -1 : 0}
                  aria-expanded={open === m.id}
                  aria-controls="mega-menu"
                  onMouseEnter={() => enter(m.id)}
                  onFocus={() => enter(m.id)}
                  onClick={() => setOpen(open === m.id ? null : m.id)}
                  className={linkCls(isActive(m) || open === m.id)}
                >
                  {m.label}
                  <Chevron open={open === m.id} />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center">
            <a
              href="/ar"
              lang="ar"
              dir="rtl"
              className={`hidden rounded-xl px-2.5 py-1.5 text-[13px] font-medium text-brand-soft transition-colors hover:text-white sm:inline-flex lg:hidden ${isCompact ? 'sm:hidden' : ''}`}
            >
              العربية
            </a>
            <a
              href={contactHref}
              className={`inline-flex shrink-0 whitespace-nowrap items-center rounded-[14px] bg-brand text-[14px] font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-hover motion-reduce:transition-none ${
                isCompact ? 'h-[46px] px-4 sm:px-5' : 'h-12 px-4 sm:px-5'
              }`}
            >
              <span className="sm:hidden">Consultation</span>
              <span className="hidden sm:inline">{CTA_LABEL}</span>
            </a>
            <button
              type="button"
              className={`ml-1.5 inline-flex shrink-0 items-center justify-center rounded-[14px] bg-white/[0.1] text-white transition-all duration-300 lg:hidden ${
                isCompact ? 'h-[46px] w-[46px]' : 'h-12 w-12'
              }`}
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-expanded={mobile}
              onClick={() => setMobile((v) => !v)}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${mobile ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 top-[5px] h-[1.5px] w-4 bg-current transition-opacity ${mobile ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${mobile ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </nav>

        {/* Desktop dropdown */}
        <div
          id="mega-menu"
          onMouseEnter={() => clearTimeout(closeTimer.current)}
          className={`absolute inset-x-0 top-[74px] mx-auto hidden max-w-[980px] origin-top rounded-[28px] border border-white/10 bg-ink-2/95 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 lg:block ${
            active ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          {active && <MenuPanel menu={active} />}
        </div>
      </div>

      {/* Mobile / tablet sheet */}
      <div
        className={`pointer-events-auto fixed inset-x-3 bottom-3 top-[84px] overflow-y-auto rounded-[28px] border border-white/10 bg-ink-2 p-5 transition-all duration-300 lg:hidden ${
          mobile ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        <ul className="divide-y divide-white/[0.06]">
          <li>
            <a href="/" className="block py-3.5 text-[19px] font-medium text-white">
              Home
            </a>
          </li>
          {MENU.map((m) => (
            <li key={m.id} className="py-1">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-left text-[19px] font-medium text-white"
                aria-expanded={mobileSection === m.id}
                onClick={() => setMobileSection(mobileSection === m.id ? null : m.id)}
              >
                {m.label}
                <Chevron open={mobileSection === m.id} />
              </button>
              {mobileSection === m.id && (
                <div className="pb-3">
                  {m.items.map((l) => (
                    <a key={l.href} href={l.href} className="block py-1.5 text-[15px] text-white/70">
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
          <li>
            <a href="/ar" lang="ar" dir="rtl" className="block py-3.5 text-[18px] font-medium text-brand-soft">
              العربية
            </a>
          </li>
        </ul>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <a href={region.phoneHref} className="inline-flex h-12 items-center justify-center rounded-xl bg-white/[0.1] text-[15px] font-medium">
            Call us
          </a>
          <a
            href={contactHref}
            onClick={() => setMobile(false)}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-brand text-[15px] font-medium"
          >
            {CTA_LABEL}
          </a>
        </div>
      </div>
    </header>
  );
}
