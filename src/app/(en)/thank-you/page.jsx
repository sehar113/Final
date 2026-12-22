import SiteNav from '../../../components/ui/SiteNav';
import SiteFooter from '../../../components/ui/SiteFooter';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../../../components/ui/primitives';
import { REGIONS } from '../../../data/regions';

// Strictly noindex, nofollow & excluded from sitemap.xml.
// NOTE: `generate_lead` is NEVER fired on this page: it fires strictly on form submission / WhatsApp click.
export const metadata = {
  title: 'Thank You: Enquiry Received | Absolute Solutions',
  description: 'Thank you for contacting Absolute Solutions. Our engineering team will respond shortly.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const sa = REGIONS.sa;
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="/contact" />
      <main className="spotlight pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className={`${CONTAINER} max-w-[780px] text-center`}>
          <Eyebrow>Enquiry received</Eyebrow>
          <h1 className="mt-7 text-[clamp(36px,6vw,74px)] font-medium leading-[1.04] text-white">
            Thank you for reaching out to <span className="text-brand">Absolute Solutions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.75] text-white/65">
            Our solution architects have received your enquiry details. For Riyadh and Lahore requests we aim to reply within
            2 business hours; for US and Australian enquiries we respond within 1 business day.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="/vapt" className={BTN_PRIMARY}>
              Explore Security Assessment &amp; Testing
            </a>
            <a href="/" className={BTN_GREY}>
              Return to homepage
            </a>
          </div>

          <div className="mt-12 rounded-[28px] border border-white/[0.08] bg-ink-2 p-7 text-left sm:p-9">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-soft">Need an urgent reply?</p>
            <p className="mt-2 text-[15.5px] leading-relaxed text-white/75">
              Reach our Riyadh headquarters directly at{' '}
              <a href={sa.phoneHref} className="text-white underline hover:text-brand-soft">
                {sa.phone}
              </a>{' '}
              or email{' '}
              <a href={`mailto:${sa.email}`} className="text-white underline hover:text-brand-soft">
                {sa.email}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter contactHref="/contact" />
    </div>
  );
}
