'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getRegion } from '../../data/regions';

const FIELD =
  'w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-white/45';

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

  const validate = () => {
    const e = {};
    if (!v.name.trim()) e.name = true;
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = true;
    if (!v.message.trim()) e.message = true;
    if (!v.consent) e.consent = true;
    setErr(e);
    return Object.keys(e).length === 0;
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
      router.push(`/thank-you?region=${region.id}`);
    } catch {
      setStatus('failed');
    }
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const { text, tracking } = buildPayload('whatsapp_form');
    fireLeadEvent(tracking);
    window.open(`https://wa.me/${region.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    router.push(`/thank-you?region=${region.id}`);
  };

  const bad = (k) => (err[k] ? 'border-brand/80' : 'border-white/12');

  return (
    <form dir={region.dir} noValidate onSubmit={sendEmail} className="relative grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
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
        />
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
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="cf-company">
          {isAr ? 'الشركة / الجهة' : 'Company'}
        </label>
        <input
          id="cf-company"
          className={`${FIELD} border-white/12`}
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
              className={`${FIELD} border-white/12 appearance-none ${v.service ? '' : 'text-white/40'}`}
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

      <label className="sr-only" htmlFor="cf-message">
        {isAr ? 'تفاصيل المشروع' : 'Project details'}
      </label>
      <textarea
        id="cf-message"
        rows={4}
        className={`${FIELD} ${bad('message')} resize-none`}
        placeholder={isAr ? 'أخبرنا عن مشروعك أو متطلباتك *' : 'Tell us about your project, timeline or goals *'}
        value={v.message}
        onChange={set('message')}
        aria-invalid={!!err.message}
      />

      {/* Region-aware Privacy Consent (PDPL / CCPA / APP) */}
      <label className={`flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed ${err.consent ? 'text-brand-soft' : 'text-white/60'}`}>
        <input
          type="checkbox"
          checked={v.consent}
          onChange={set('consent')}
          className="mt-1 h-4 w-4 shrink-0 accent-brand"
          aria-invalid={!!err.consent}
        />
        <span>{region.consentText}</span>
      </label>

      {Object.keys(err).some((k) => err[k]) && (
        <p className="text-[13px] text-brand-soft" role="alert">
          {isAr
            ? 'يرجى إدخال الاسم، بريد إلكتروني صحيح، تفاصيل الطلب، والموافقة على سياسة الخصوصية.'
            : 'Please fill in your name, a valid work email, a short message and accept the privacy notice.'}
        </p>
      )}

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
