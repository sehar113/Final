import React from 'react';
import { WHATSAPP_NUMBER } from '../../data/services';

/** Floating WhatsApp button, bottom-right on every page. */
export default function WhatsAppFloat({ lang = 'en' }) {
  const ar = lang === 'ar';
  const text = ar
    ? 'السلام عليكم فريق Absolute Solutions، أرغب في حجز مكالمة بخصوص خدمات الأمن السيبراني.'
    : 'Hello Absolute Solutions, I would like to book a call about your cybersecurity services.';
  const label = ar ? 'تواصل معنا عبر واتساب' : 'Chat with us on WhatsApp';
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`hide-when-menu-open group fixed bottom-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.65)] transition-transform duration-300 hover:scale-105 sm:bottom-7 max-[400px]:bottom-3 max-[400px]:h-11 max-[400px]:w-11 ${
        ar ? 'left-5 max-[400px]:left-3 sm:left-7' : 'right-5 max-[400px]:right-3 sm:right-7'
      }`}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 motion-reduce:hidden" aria-hidden="true" />
      <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-current max-[400px]:h-[22px] max-[400px]:w-[22px]" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29.03 23.18 29.03 16S23.2 3 16.04 3Zm0 23.62c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.97 1.04 1.06-3.87-.27-.4A10.56 10.56 0 0 1 5.42 16c0-5.86 4.77-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.08 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
