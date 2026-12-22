'use client';

import React, { useEffect, useState } from 'react';
import { Award, ZoomIn, X } from 'lucide-react';

const CERT_ITEMS = {
  en: [
    {
      code: 'ISO/IEC 27001:2022',
      name: 'Information Security Management System',
      certNo: 'No. 24-F-0251 Rev.0',
      issuer: 'GIC · IAS Accredited (MSCB-108)',
      validity: 'Valid May 2024 to May 2027',
      img: '/images/certificate-images/certificate-images.webp',
      alt: 'Absolute Solutions ISO/IEC 27001:2022 Information Security Management System Certificate',
      desc: 'Independently audited information security controls, risk governance and data-protection processes safeguarding client environments across system development, deployment and support.',
    },
    {
      code: 'ISO 9001:2015',
      name: 'Quality Management System',
      certNo: 'No. 24-A-2729 Rev.0',
      issuer: 'GIC · IAS Accredited (MSCB-108)',
      validity: 'Valid May 2024 to May 2027',
      img: '/images/certificate-images/certificate-images2.webp',
      alt: 'Absolute Solutions ISO 9001:2015 Quality Management System Certificate',
      desc: 'Internationally certified engineering, QA testing, automation and cybersecurity delivery processes ensuring predictable quality, clear documentation and continuous improvement.',
    },
  ],
  ar: [
    {
      code: 'ISO/IEC 27001:2022',
      name: 'نظام إدارة أمن المعلومات',
      certNo: 'رقم الشهادة: 24-F-0251 Rev.0',
      issuer: 'اعتماد دولي GIC · IAS (MSCB-108)',
      validity: 'سارية من مايو 2024 إلى مايو 2027',
      img: '/images/certificate-images/certificate-images.webp',
      alt: 'شهادة ISO/IEC 27001:2022 لأمن المعلومات | Absolute Solutions',
      desc: 'إجراءات مدققة دولياً لحماية البيانات وإدارة المخاطر وأمن البرمجيات خلال مراحل التطوير والتشغيل والدعم الفني.',
    },
    {
      code: 'ISO 9001:2015',
      name: 'نظام إدارة الجودة',
      certNo: 'رقم الشهادة: 24-A-2729 Rev.0',
      issuer: 'اعتماد دولي GIC · IAS (MSCB-108)',
      validity: 'سارية من مايو 2024 إلى مايو 2027',
      img: '/images/certificate-images/certificate-images2.webp',
      alt: 'شهادة ISO 9001:2015 لإدارة الجودة | Absolute Solutions',
      desc: 'منهجية تطوير واختبار وتوثيق معتمدة دولياً لضمان جودة تسليم الأنظمة المؤسسية واستمرارية التحسين.',
    },
  ],
};

/**
 * Clean ISO 27001:2022 & ISO 9001:2015 certificate cards with framed previews
 * and a lightweight click-to-zoom modal lightbox.
 */
export default function CertificateGallery({ lang = 'en', tone = 'dark' }) {
  const [active, setActive] = useState(null);
  const items = CERT_ITEMS[lang] || CERT_ITEMS.en;
  const isAr = lang === 'ar';
  const isLight = tone === 'light';

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <>
      <div className="mx-auto grid max-w-[1140px] gap-6 md:grid-cols-2">
        {items.map((c, i) => (
          <article
            key={c.code}
            className={`reveal group flex flex-col overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-300 ${
              isLight
                ? 'border-ink/10 bg-white hover:border-brand/40'
                : 'border-white/[0.08] bg-ink-2 hover:border-white/20'
            }`}
            style={{ '--d': `${i * 100}ms` }}
          >
            {/* Framed certificate preview */}
            <button
              type="button"
              onClick={() => setActive(c)}
              aria-label={isAr ? `عرض شهادة ${c.code} بالحجم الكامل` : `View full ${c.code} certificate`}
              className={`relative flex items-center justify-center overflow-hidden p-6 sm:p-8 ${
                isLight
                  ? 'border-b border-ink/[0.08] bg-paper-2'
                  : 'border-b border-white/[0.07] bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent'
              }`}
            >
              <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <img
                  src={c.img}
                  alt={c.alt}
                  width={1000}
                  height={1792}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1000/1792] w-full rounded-lg object-contain"
                />
              </div>
              <span
                className={`absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium backdrop-blur-md transition-colors ${
                  isLight
                    ? 'bg-ink/85 text-white group-hover:bg-brand'
                    : 'border border-white/15 bg-ink/80 text-white/90 group-hover:border-brand group-hover:bg-brand'
                }`}
              >
                <ZoomIn size={13} />
                <span>{isAr ? 'تكبير الشهادة' : 'View certificate'}</span>
              </span>
            </button>

            {/* Details */}
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Award size={18} />
                  </span>
                  <span dir="ltr" className="text-[12.5px] font-semibold uppercase tracking-[0.15em] text-brand-soft">
                    {c.code}
                  </span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11.5px] font-medium ${
                    isLight ? 'bg-paper-2 text-ink/70' : 'border border-white/10 bg-white/[0.04] text-white/70'
                  }`}
                >
                  {c.validity}
                </span>
              </div>

              <h3 className={`mt-5 text-[23px] font-medium leading-[1.2] ${isLight ? 'text-ink' : 'text-white'}`}>
                {c.name}
              </h3>
              <p className={`mt-3 flex-1 text-[15px] leading-[1.7] ${isLight ? 'text-ink/70' : 'text-white/60'}`}>
                {c.desc}
              </p>

              <div
                className={`mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[12.5px] ${
                  isLight ? 'border-ink/10 text-ink/55' : 'border-white/[0.08] text-white/50'
                }`}
              >
                <span>{c.certNo}</span>
                <span>{c.issuer}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-size Certificate Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-ink-2 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p dir="ltr" className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
                  {active.code}
                </p>
                <p className="text-[14.5px] font-medium text-white">{active.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
              >
                <X size={17} />
              </button>
            </div>
            <div className="overflow-y-auto bg-black/40 p-4 sm:p-6">
              <img
                src={active.img}
                alt={active.alt}
                width={1000}
                height={1792}
                className="mx-auto h-auto max-h-[76vh] w-auto rounded-xl bg-white shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
