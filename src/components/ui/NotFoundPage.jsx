import React from 'react';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from './primitives';

/** English "Page not found" page: menu, message, links and footer. */
export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="/contact" />
      <main className="spotlight pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className={`${CONTAINER} max-w-[780px] text-center`}>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-7 text-[clamp(36px,6vw,74px)] font-medium leading-[1.04] text-white">
            Page <span className="text-brand">not found</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.75] text-white/65">
            The page may have moved, or the address may be wrong. Go back to the homepage, or contact us and we will help
            you find what you need.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="/" className={BTN_PRIMARY}>
              Return to homepage
            </a>
            <a href="/contact" className={BTN_GREY}>
              Contact us
            </a>
          </div>
        </div>
      </main>
      <SiteFooter contactHref="/contact" />
    </div>
  );
}
