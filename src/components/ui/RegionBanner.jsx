'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const DISMISS_KEY = 'absol_region_banner_dismissed';

/**
 * Non-intrusive client-side region suggestion banner.
 * Never performs IP-based auto-redirects (protects Googlebot crawling from US IPs).
 */
export default function RegionBanner() {
  const pathname = usePathname() || '/';
  const [suggestion, setSuggestion] = useState(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const lang = (navigator.language || '').toLowerCase();

      if (lang.startsWith('ar') && !pathname.startsWith('/ar')) {
        setSuggestion({
          label: 'تصفح النسخة العربية لخدماتنا في المملكة العربية السعودية',
          cta: 'النسخة العربية',
          href: '/ar',
          dir: 'rtl',
        });
      } else if (tz === 'Asia/Riyadh' && !pathname.includes('saudi-arabia') && !pathname.startsWith('/ar')) {
        setSuggestion({
          label: 'Visiting from Saudi Arabia? Explore our Riyadh HQ services & Arabic edition.',
          cta: 'Saudi Arabia (EN)',
          href: '/saudi-arabia',
          secondary: { cta: 'العربية', href: '/ar' },
        });
      } else if (tz === 'Asia/Karachi' && !pathname.includes('pakistan')) {
        setSuggestion({
          label: 'Visiting from Pakistan? View our Lahore office, FBR-ready systems & local services.',
          cta: 'Switch to Pakistan',
          href: '/pakistan',
        });
      } else if (tz.startsWith('Australia/') && !pathname.includes('australia')) {
        setSuggestion({
          label: 'Visiting from Australia? See our APAC delivery desk & specialist services.',
          cta: 'Switch to Australia',
          href: '/australia',
        });
      } else if (tz.startsWith('America/') && !pathname.includes('usa')) {
        setSuggestion({
          label: 'Visiting from the United States? Explore our US contact office & IBM / AI / QA teams.',
          cta: 'Switch to USA',
          href: '/usa',
        });
      }
    } catch {
      // Ignore storage / Intl errors cleanly
    }
  }, [pathname]);

  if (!suggestion) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    setSuggestion(null);
  };

  return (
    <div
      dir={suggestion.dir || 'ltr'}
      role="region"
      aria-label="Region suggestion"
      className="fixed bottom-4 left-1/2 z-40 w-[min(680px,calc(100vw-24px))] -translate-x-1/2 rounded-2xl border border-white/15 bg-ink-2/95 px-4 py-3 text-[13px] text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-white/80">{suggestion.label}</p>
        <div className="flex items-center gap-2">
          <a
            href={suggestion.href}
            className="inline-flex h-8 items-center rounded-lg bg-brand px-3.5 text-[12.5px] font-medium text-white hover:bg-brand-hover"
          >
            {suggestion.cta}
          </a>
          {suggestion.secondary && (
            <a
              href={suggestion.secondary.href}
              className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/[0.06] px-3 text-[12.5px] font-medium text-white hover:bg-white/[0.12]"
            >
              {suggestion.secondary.cta}
            </a>
          )}
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss region suggestion"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/50 hover:bg-white/10 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
