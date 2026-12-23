'use client';

import React, { useEffect, useState } from 'react';

const KEY = 'absol-cookie-consent'; // 'granted' | 'denied'

function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

function updateConsent(state) {
  // Google Consent Mode v2 update: the default ("denied") is set in layout.jsx before GTM loads.
  gtag('consent', 'update', {
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
  window.dataLayer.push({ event: state === 'granted' ? 'cookie_consent_granted' : 'cookie_consent_denied' });
  if (typeof window !== 'undefined' && window.ttq) {
    if (state === 'granted') window.ttq.grantConsent?.();
    else window.ttq.revokeConsent?.();
  }
}

const TEXT = {
  en: {
    label: 'Cookie consent',
    body: 'By clicking “Accept”, you agree to the storing of cookies on your device to enhance site navigation, analyse site usage and assist in our marketing efforts. Read our ',
    policy: 'Privacy Policy',
    policyHref: '/privacy-policy',
    deny: 'Deny all',
    accept: 'Accept',
  },
  ar: {
    label: 'الموافقة على ملفات تعريف الارتباط',
    body: 'بالنقر على «قبول»، فإنك توافق على تخزين ملفات تعريف الارتباط على جهازك لتحسين التنقل في الموقع وتحليل استخدامه ودعم جهودنا التسويقية. اطّلع على ',
    policy: 'سياسة الخصوصية',
    policyHref: '/ar/privacy-policy',
    deny: 'رفض الكل',
    accept: 'قبول',
  },
};

/**
 * Cookie banner in the site's style. Nothing that tracks visitors runs until they press Accept.
 * The choice is remembered on this device.
 */
export default function CookieConsent({ lang = 'en' }) {
  const t = TEXT[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch {
      saved = null;
    }
    if (saved === 'granted' || saved === 'denied') updateConsent(saved);
    else {
      const timer = setTimeout(() => setOpen(true), 900);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const choose = (state) => {
    try {
      window.localStorage.setItem(KEY, state);
    } catch {
      /* storage unavailable: the choice applies to this visit only */
    }
    updateConsent(state);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t.label}
      aria-hidden={!open}
      className={`hide-when-menu-open fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[920px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-6 ${
        open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="flex flex-col gap-6 rounded-[28px] border border-white/10 bg-[#1b1b1d]/95 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:p-8">
        <p className="m-0 max-w-[520px] text-[15px] leading-[1.6] text-white/55 sm:text-[16px]">
          {t.body}
          <a href={t.policyHref} className="text-white underline hover:text-brand-soft">
            {t.policy}
          </a>
          .
        </p>
        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:gap-3">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="h-12 rounded-xl bg-white px-7 text-[15px] font-medium text-ink transition-colors hover:bg-white/85"
          >
            {t.deny}
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="h-12 rounded-xl bg-brand px-8 text-[15px] font-medium text-white transition-colors hover:bg-brand-hover"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
