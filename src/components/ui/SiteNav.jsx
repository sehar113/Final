'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Monitor, Fingerprint, Cloud, AppWindow, Sparkles, Globe, Database, ScanSearch, Workflow, Bot, GitBranch, Crosshair, Radar, Settings, Cpu, Eye,
  Bug, ClipboardCheck, Scale, Siren, ShieldCheck, GraduationCap,
} from 'lucide-react';
import { MENU, QUOTE_HREF, CTA_LABEL, menuLinks } from '../../data/services';
import { getRegion } from '../../data/regions';

/*
 * Top navigation (Dec 2026)
 * Home · Cyber Services · Platform · Services · Solutions · Resources · About Us · [Request a Consultation].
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
        compact ? 'w-10' : 'w-[128px] max-[350px]:w-[112px] sm:w-[144px] lg:w-[154px]'
      }`}
      aria-label="Absolute Solutions home"
    >
      <img
        src="/images/Logo.webp"
        alt="Absolute Solutions"
        width={160}
        height={40}
        decoding="async"
        className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 w-auto max-w-none max-[350px]:h-7 brightness-[1.2] saturate-[1.25] sm:h-9 lg:h-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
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

const ICONS = {
  endpoint: Monitor,
  identity: Fingerprint,
  cloud: Cloud,
  saas: AppWindow,
  ai: Sparkles,
  observe: Eye,
  browser: Globe,
  data: Database,
  siem: ScanSearch,
  soar: Workflow,
  analyst: Bot,
  pipeline: GitBranch,
  hunting: Crosshair,
  exposure: Radar,
  automation: Settings,
  xiot: Cpu,
  vapt: Bug,
  risk: ClipboardCheck,
  grc: Scale,
  soc: Radar,
  incident: Siren,
  managed: ShieldCheck,
  training: GraduationCap,
};

function MenuItem({ item, compact }) {
  const Icon = ICONS[item.icon];
  return (
    <a
      href={item.href}
      className={`group flex gap-3 rounded-xl px-3 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06] ${compact ? 'py-1.5' : 'py-2'}`}
    >
      {Icon && <Icon size={18} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-soft" />}
      <span className="min-w-0">
        <span className="block text-[14.5px] font-medium leading-snug text-white/90 group-hover:text-white">{item.label}</span>
        {item.desc && <span className="mt-0.5 block text-[12.5px] leading-snug text-white/50">{item.desc}</span>}
      </span>
    </a>
  );
}

/** Dropdown panel: menu title on top (a link when the menu has an overview page), then titled columns. */
function MenuPanel({ menu }) {
  const wide = menu.columns.length > 1;
  const titleCls = 'mb-4 inline-block px-3 text-[20px] font-medium text-white';
  return (
    <div>
      {menu.overview ? (
        <a href={menu.overview.href} className={`group ${titleCls}`}>
          {menu.label}{' '}
          <span aria-hidden="true" className="inline-block text-brand-soft transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      ) : (
        wide && <p className={titleCls}>{menu.label}</p>
      )}
      <div className={wide ? `grid gap-x-5 ${menu.columns.some((c) => c.split) ? 'grid-cols-4' : 'grid-cols-3'}` : ''}>
        {menu.columns.map((c, i) => (
          <div key={c.title || i} className={c.split ? 'col-span-2' : ''}>
            {c.title && <p className="mb-2.5 px-3 text-[13px] leading-snug text-white/55">{c.title}</p>}
            {/* split: two sub-columns, filled top to bottom */}
            <ul
              className={`grid gap-y-0.5 ${c.split ? 'grid-flow-col grid-cols-2 gap-x-5' : ''}`}
              style={c.split ? { gridTemplateRows: `repeat(${Math.ceil(c.items.length / 2)}, auto)` } : undefined}
            >
              {c.items.map((item) => (
                <li key={item.label}>
                  <MenuItem item={item} compact={c.compact} />
                </li>
              ))}
            </ul>
            {c.more && (
              <a href={c.more.href} className="mt-2 inline-block px-3 py-2 text-[14px] font-medium text-brand-soft hover:text-white">
                {c.more.label} →
              </a>
            )}
          </div>
        ))}
      </div>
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
  const hovered = useRef(null);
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
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onChange = () => desktop.matches && setMobile(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setMobile(false);
    setOpen(null);
    setCompact(false);
  }, [pathname]);

  const enter = (e, id) => {
    if (e.pointerType !== 'mouse') return; // touch opens on tap
    clearTimeout(closeTimer.current);
    hovered.current = id;
    setOpen(id);
  };
  // The first click on a menu that hovering already opened keeps it open.
  const toggle = (id) => {
    if (open === id && hovered.current === id) hovered.current = null;
    else setOpen(open === id ? null : id);
  };
  // Links to a section of the current page (/about#mission) do not reload it, so close the menus here.
  const onLinkClick = (e) => {
    if (e.target.closest('a')) {
      setOpen(null);
      setMobile(false);
    }
  };
  const leave = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isCompact = compact && !open && !mobile;
  const active = MENU.find((m) => m.id === open);
  const panelWidth = !active || active.columns.length < 2 ? 'max-w-[460px]' : active.columns.some((c) => c.split) ? '' : 'max-w-[1000px]';
  const isActive = (m) => {
    const p = pathname || '';
    return p === m.href || menuLinks(m).some((l) => p === l.href);
  };
  const linkCls = (on) =>
    `flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-[14px] font-medium transition-colors ${on ? 'text-white' : 'text-white/65 hover:text-white'}`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <div
        className={`pointer-events-auto relative w-full transition-[max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isCompact ? 'max-w-[300px] sm:max-w-[420px]' : 'max-w-[1240px]'
        }`}
        onPointerLeave={leave}
      >
        <nav
          aria-label="Main"
          className={`flex items-center justify-between overflow-hidden border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isCompact ? 'h-[60px] gap-2 rounded-[20px] pl-3.5 pr-1.5' : 'h-[64px] gap-2 rounded-[22px] pl-5 pr-2 max-[350px]:pl-3'
          } ${
            scrolled || open
              ? 'border-white/10 bg-ink-3/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.92)]'
              : 'border-white/[0.08] bg-ink-3/75'
          }`}
        >
          <Logo compact={isCompact} />

          <ul
            aria-hidden={isCompact}
            className={`hidden items-center gap-0 overflow-hidden whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:flex ${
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
                {m.columns ? (
                  <button
                    type="button"
                    tabIndex={isCompact ? -1 : 0}
                    aria-expanded={open === m.id}
                    aria-controls="mega-menu"
                    onPointerEnter={(e) => enter(e, m.id)}
                    onClick={() => toggle(m.id)}
                    className={linkCls(isActive(m) || open === m.id)}
                  >
                    {m.label}
                    <Chevron open={open === m.id} />
                  </button>
                ) : (
                  <a href={m.href} tabIndex={isCompact ? -1 : 0} className={linkCls(isActive(m))} onMouseEnter={() => setOpen(null)}>
                    {m.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center">
            <a
              href="/ar"
              lang="ar"
              dir="rtl"
              className={`hidden rounded-xl px-2.5 py-1.5 text-[13px] font-medium text-brand-soft transition-colors hover:text-white sm:inline-flex xl:hidden ${isCompact ? 'sm:hidden' : ''}`}
            >
              العربية
            </a>
            <a
              href={contactHref}
              className={`inline-flex shrink-0 whitespace-nowrap items-center rounded-[14px] bg-brand text-[14px] font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-hover motion-reduce:transition-none ${
                isCompact ? 'h-[46px] px-4 sm:px-5' : 'h-12 px-4 max-[350px]:px-3 sm:px-5'
              }`}
            >
              <span className="sm:hidden">Consultation</span>
              <span className="hidden sm:inline">{CTA_LABEL}</span>
            </a>
            <button
              type="button"
              className={`ml-1.5 inline-flex shrink-0 items-center justify-center rounded-[14px] bg-white/[0.1] text-white transition-all duration-300 xl:hidden ${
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
          onClick={onLinkClick}
          className={`absolute inset-x-0 top-[74px] mx-auto hidden max-h-[calc(100dvh-104px)] overflow-y-auto ${
            panelWidth
          } origin-top rounded-[28px] border border-white/10 bg-ink-2/95 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 xl:block ${
            active ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          {active && <MenuPanel menu={active} />}
        </div>
      </div>

      {/* Mobile / tablet sheet */}
      <div
        onClick={onLinkClick}
        className={`pointer-events-auto fixed inset-x-3 bottom-3 top-[84px] overflow-y-auto rounded-[28px] border border-white/10 bg-ink-2 p-5 transition-all duration-300 xl:hidden ${
          mobile ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        <ul className="divide-y divide-white/[0.06]">
          <li>
            <a href="/" className="block py-3.5 text-[19px] font-medium text-white">
              Home
            </a>
          </li>
          {MENU.map((m) =>
            m.columns ? (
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
                  <div className="space-y-3 pb-4">
                    {m.overview && (
                      <a href={m.overview.href} className="block py-2 text-[15px] font-medium text-brand-soft">
                        {m.overview.label} →
                      </a>
                    )}
                    {m.columns.map((c, i) => (
                      <div key={c.title || i}>
                        {c.title && <p className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/50">{c.title}</p>}
                        {c.items.map((l) => (
                          <a key={l.label} href={l.href} className="block py-2 text-[15px] text-white/75">
                            {l.label}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={m.id}>
                <a href={m.href} className="block py-3.5 text-[19px] font-medium text-white">
                  {m.label}
                </a>
              </li>
            )
          )}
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
            className="inline-flex h-12 items-center justify-center rounded-xl bg-brand px-2 text-center text-[15px] font-medium leading-tight"
          >
            {CTA_LABEL}
          </a>
        </div>
      </div>
    </header>
  );
}
