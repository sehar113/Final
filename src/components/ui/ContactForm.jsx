'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getRegion } from '../../data/regions';

const FIELD =
  'w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors';

const ERRORS = {
  en: {
    name: 'Please enter your full name.',
    emailEmpty: 'Please enter your work email.',
    email: 'Please enter a valid email, for example name@company.com.',
    message: 'Please write a short message.',
    consent: 'Please tick the box to accept the privacy notice.',
  },
  ar: {
    name: 'يرجى إدخال الاسم الكامل.',
    emailEmpty: 'يرجى إدخال البريد الإلكتروني.',
    email: 'يرجى إدخال بريد إلكتروني صحيح، مثل name@company.com.',
    message: 'يرجى كتابة رسالة قصيرة.',
    consent: 'يرجى تحديد المربع للموافقة على إشعار الخصوصية.',
  },
};

/** Message under the box it belongs to. */
function FieldError({ id, text }) {
  if (!text) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 px-1 text-[13px] leading-snug text-[#ff9a8d]">
      {text}
    </p>
  );
}

function readUtmParams() {
  if (typeof window === 'undefined') return {};
  const sp = new URLSearchParams(window.location.search);
  return {
    utm_source: sp.get('utm_source') || '',
    utm_medium: sp.get('utm_medium') || '',
    utm_campaign: sp.get('utm_campaign') || '',
    landing_page: window.location.pathname,
  };
}

function fireLeadEvent(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'generate_lead',
    ...payload,
  });
  window.ttq?.track?.('SubmitForm', {
    content_name: payload.service_name || 'lead_form',
    content_category: payload.market_region || 'global',
  });
}

/**
 * Region-aware lead capture form.
 * - Adapts primary CTA, email/WhatsApp routing, response SLA promise, and PDPL/CCPA/APP consent per market.
 * - Fires GA4 `generate_lead` strictly on successful submit or WhatsApp click (never on /thank-you load).
 * - Captures UTM parameters & landing page for CRM attribution.
 */
export default function ContactForm({
  services = [],
  subject = 'Project enquiry: website',
  regionId = 'global',
  defaultService = '',
}) {
  const router = useRouter();
  const region = getRegion(regionId);
  const isAr = region.dir === 'rtl';

  const thankYouHref = `${isAr ? '/ar' : ''}/thank-you?region=${region.id}`;

  const [v, setV] = useState({
    name: '',
    email: '',
    company: '',
    service: defaultService,
    message: '',
    consent: false,
    website: '',
  });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | failed

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [k]: val }));
    if (err[k]) setErr((s) => ({ ...s, [k]: false }));
  };

  /** Checks every required box, shows a message under each wrong one and moves to the first. */
  const validate = () => {
    const t = ERRORS[isAr ? 'ar' : 'en'];
    const e = {};
    if (!v.name.trim()) e.name = t.name;
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = v.email.trim() ? t.email : t.emailEmpty;
    if (!v.message.trim()) e.message = t.message;
    if (!v.consent) e.consent = t.consent;
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`cf-${first}`)?.focus();
    return !first;
  };

  const buildPayload = (method) => {
    const utm = readUtmParams();
    const lines = [
      `Region: ${region.name} (${region.id.toUpperCase()})`,
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.company && `Company: ${v.company}`,
      v.service && `Service: ${v.service}`,
      utm.landing_page && `Page: ${utm.landing_page}`,
      utm.utm_source && `UTM: ${utm.utm_source} / ${utm.utm_medium || '-'} / ${utm.utm_campaign || '-'}`,
      '',
      v.message,
    ].filter((x) => x !== false && x !== '');

    return {
      text: lines.join('\n'),
      tracking: {
        method,
        market_region: region.id,
        service_name: v.service || subject,
        ...utm,
      },
    };
  };

  const mailtoHref = () => {
    const { text } = buildPayload('email_form');
    return `mailto:${region.email}?subject=${encodeURIComponent(`[${region.shortLabel}] ${subject}`)}&body=${encodeURIComponent(text)}`;
  };

  /** Sends the enquiry to /api/contact (SMTP). Falls back to the visitor's email app if sending fails. */
  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === 'sending' || !validate()) return;
    const { tracking } = buildPayload('email_form');
    const utm = readUtmParams();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          company: v.company,
          service: v.service,
          message: v.message,
          consent: v.consent,
          website: v.website,
          subject,
          regionId: region.id,
          page: utm.landing_page,
          utm: utm.utm_source ? `${utm.utm_source} / ${utm.utm_medium || '-'} / ${utm.utm_campaign || '-'}` : '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'send_failed');
      fireLeadEvent(tracking);
      router.push(thankYouHref);
    } catch {
      setStatus('failed');
    }
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const { text, tracking } = buildPayload('whatsapp_form');
    fireLeadEvent(tracking);
    window.open(`https://wa.me/${region.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    router.push(thankYouHref);
  };

  const bad = (k) => (err[k] ? 'border-[#ff9a8d]' : 'border-white/12 focus:border-white/45');

  return (
    <form dir={region.dir} noValidate onSubmit={sendEmail} className="relative grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="sr-only" htmlFor="cf-name">
            {isAr ? 'الاسم الكامل' : 'Full name'}
          </label>
          <input
            id="cf-name"
            className={`${FIELD} ${bad('name')}`}
            placeholder={isAr ? 'الاسم الكامل *' : 'Full name *'}
            autoComplete="name"
            value={v.name}
            onChange={set('name')}
            aria-invalid={!!err.name}
            aria-describedby={err.name ? 'cf-name-error' : undefined}
          />
          <FieldError id="cf-name-error" text={err.name} />
        </div>
        <div>
          <label className="sr-only" htmlFor="cf-email">
            {isAr ? 'البريد الإلكتروني للعمل' : 'Work email'}
          </label>
          <input
            id="cf-email"
            type="email"
            className={`${FIELD} ${bad('email')}`}
            placeholder={isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
            autoComplete="email"
            value={v.email}
            onChange={set('email')}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? 'cf-email-error' : undefined}
          />
          <FieldError id="cf-email-error" text={err.email} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="cf-company">
          {isAr ? 'الشركة / الجهة' : 'Company'}
        </label>
        <input
          id="cf-company"
          className={`${FIELD} border-white/12 focus:border-white/45`}
          placeholder={isAr ? 'اسم الشركة أو الجهة' : 'Company / Organisation'}
          autoComplete="organization"
          value={v.company}
          onChange={set('company')}
        />
        {services.length > 0 && (
          <>
            <label className="sr-only" htmlFor="cf-service">
              {isAr ? 'الخدمة المطلوبة' : 'Service'}
            </label>
            <select
              id="cf-service"
              className={`${FIELD} border-white/12 focus:border-white/45 appearance-none ${v.service ? '' : 'text-white/40'}`}
              value={v.service}
              onChange={set('service')}
            >
              <option value="">{isAr ? 'اختر الخدمة المطلوبة' : 'Service you need'}</option>
              {services.map((s) => (
                <option key={s} value={s} className="text-ink">
                  {s}
                </option>
              ))}
            </select>
          </>
        )}
      </div>

      {/* Honeypot: hidden from people, catches spam bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        value={v.website}
        onChange={set('website')}
      />

      <div>
        <label className="sr-only" htmlFor="cf-message">
          {isAr ? 'تفاصيل المشروع' : 'Project details'}
        </label>
        <textarea
          id="cf-message"
          rows={4}
          className={`${FIELD} ${bad('message')} block resize-none`}
          placeholder={isAr ? 'أخبرنا عن مشروعك أو متطلباتك *' : 'Tell us about your project, timeline or goals *'}
          value={v.message}
          onChange={set('message')}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? 'cf-message-error' : undefined}
        />
        <FieldError id="cf-message-error" text={err.message} />
      </div>

      {/* Region-aware Privacy Consent (PDPL / CCPA / APP) */}
      <div>
        <label className={`flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed ${err.consent ? 'text-[#ff9a8d]' : 'text-white/60'}`}>
          <input
            id="cf-consent"
            type="checkbox"
            checked={v.consent}
            onChange={set('consent')}
            className="mt-1 h-4 w-4 shrink-0 accent-brand"
            aria-invalid={!!err.consent}
            aria-describedby={err.consent ? 'cf-consent-error' : undefined}
          />
          <span>{region.consentText}</span>
        </label>
        <FieldError id="cf-consent-error" text={err.consent} />
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-2.5">
        {region.ctaMode === 'whatsapp' ? (
          <>
            <button
              type="button"
              onClick={sendWhatsApp}
              className="inline-flex h-12 items-center rounded-xl bg-brand px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand-hover"
            >
              {region.primaryCtaLabel}
            </button>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex h-12 items-center rounded-xl bg-white/[0.09] px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.16] disabled:opacity-60"
            >
              {status === 'sending' ? (isAr ? 'جارٍ الإرسال…' : 'Sending…') : region.secondaryCtaLabel}
            </button>
          </>
        ) : (
          <>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex h-12 items-center rounded-xl bg-brand px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
            >
              {status === 'sending' ? (isAr ? 'جارٍ الإرسال…' : 'Sending…') : region.primaryCtaLabel}
            </button>
            <button
              type="button"
              onClick={sendWhatsApp}
              className="inline-flex h-12 items-center rounded-xl bg-white/[0.09] px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.16]"
            >
              WhatsApp
            </button>
          </>
        )}
      </div>

      {status === 'failed' && (
        <p className="text-[13px] leading-relaxed text-brand-soft" role="alert">
          {isAr ? 'تعذر إرسال الرسالة الآن. ' : 'We could not send your message right now. '}
          <a href={mailtoHref()} className="underline">
            {isAr ? 'أرسلها عبر البريد الإلكتروني' : 'Send it from your email app'}
          </a>
          {isAr ? ' أو تواصل معنا عبر واتساب.' : ' or use WhatsApp instead.'}
        </p>
      )}

      <p className="text-[12.5px] text-white/50">{region.responsePromise}</p>
    </form>
  );
}
