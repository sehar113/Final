'use client';

import React, { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Scroll-driven full-screen wiping timeline with rotating oversized display text.
 * - Uses GPU-composited clip-path wipe + transform rotation (zero React re-renders during scroll).
 * - Opposite-corner layout on desktop (header top-right, oversized rotating text bottom-left) so
 *   display numbers never clip off-screen at any laptop/desktop height.
 * - Gated by IntersectionObserver so it uses 0% CPU when scrolled off-screen.
 */
export default function ScrollTimeline({ steps, frameBg = '#0a0a0b' }) {
  const trackRef = useRef(null);
  const panelRefs = useRef([]);
  const bigRefs = useRef([]);
  const headRefs = useRef([]);
  const barRefs = useRef([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || steps.length < 2) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const count = steps.length;
    const transitions = count - 1;
    let rafId = 0;
    let active = false;

    const apply = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const range = rect.height - vh;
      const raw = range > 0 ? clamp(-rect.top / range, 0, 1) : 0;
      const total = raw * transitions;

      for (let i = 0; i < count; i += 1) {
        const panel = panelRefs.current[i];
        const big = bigRefs.current[i];
        const head = headRefs.current[i];

        const outT = i < transitions ? clamp(total - i, 0, 1) : 0;
        const inT = i > 0 ? clamp(total - (i - 1), 0, 1) : 1;

        if (panel) {
          const wipe = easeInOut(outT);
          if (wipe > 0.0005) {
            // Dynamic rotating diagonal wipe edge that tilts smoothly as the panel sweeps away
            const tilt = Math.sin(wipe * Math.PI) * 26;
            const leftY = clamp((1 - wipe) * 100 + tilt * 0.75, 0, 100);
            const rightY = clamp((1 - wipe) * 100 - tilt, 0, 100);
            panel.style.clipPath = `polygon(0% 0%, 100% 0%, 100% ${rightY.toFixed(2)}%, 0% ${leftY.toFixed(2)}%)`;
          } else {
            panel.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
          }
          panel.style.pointerEvents = outT > 0.45 || (i > 0 && inT < 0.5) ? 'none' : 'auto';
        }

        if (big) {
          if (outT > 0) {
            const wipe = easeInOut(outT);
            // Rotate & swing the oversized number/year parallel to the diagonal wipe edge
            big.style.transform = `translate3d(0, ${(-wipe * 42).toFixed(2)}%, 0) rotate(${(-wipe * 32).toFixed(2)}deg) scale(${(1 - wipe * 0.14).toFixed(3)})`;
            big.style.opacity = clamp(1 - wipe * 1.1, 0, 1).toFixed(3);
          } else if (i > 0) {
            const settle = easeOut(inT);
            // Rotate smoothly up into upright lock as this panel is revealed
            big.style.transform = `translate3d(0, ${((1 - settle) * 30).toFixed(2)}%, 0) rotate(${((1 - settle) * 26).toFixed(2)}deg) scale(${(0.9 + settle * 0.1).toFixed(3)})`;
            big.style.opacity = (0.15 + settle * 0.85).toFixed(3);
          } else {
            big.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
            big.style.opacity = '1';
          }
        }

        if (head) {
          if (outT > 0) {
            const wipe = easeInOut(outT);
            head.style.transform = `translate3d(0, ${(-wipe * 32).toFixed(1)}px, 0) rotate(${(-wipe * 4).toFixed(2)}deg)`;
            head.style.opacity = clamp(1 - wipe * 1.5, 0, 1).toFixed(3);
          } else if (i > 0) {
            const settle = easeOut(inT);
            head.style.transform = `translate3d(0, ${((1 - settle) * 24).toFixed(1)}px, 0) rotate(${((1 - settle) * 3).toFixed(2)}deg)`;
            head.style.opacity = (0.2 + settle * 0.8).toFixed(3);
          } else {
            head.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
            head.style.opacity = '1';
          }
        }

        const bar = barRefs.current[i];
        if (bar) {
          const fill = i === 0 ? 1 : clamp(total - (i - 1), 0, 1);
          bar.style.transform = `scaleX(${fill.toFixed(3)})`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    const startListening = () => {
      if (active) return;
      active = true;
      apply();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    };

    const stopListening = () => {
      if (!active) return;
      active = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    apply();

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) startListening();
              else stopListening();
            },
            { rootMargin: '240px 0px 240px 0px' }
          )
        : null;

    if (io) io.observe(track);
    else startListening();

    return () => {
      io?.disconnect();
      stopListening();
    };
  }, [steps.length]);

  const transitions = Math.max(1, steps.length - 1);

  return (
    <div style={{ backgroundColor: frameBg }}>
      {/* Reduced-motion fallback */}
      <div className="hidden motion-reduce:grid gap-4 px-3 py-6 sm:px-5 lg:px-6">
        {steps.map((s) => (
          <article
            key={s.label}
            className="rounded-[24px] p-6 sm:p-10"
            style={{ backgroundColor: s.bg, color: s.text }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] opacity-65">{s.label}</p>
            <h3 className="mt-3 text-[26px] font-medium leading-[1.15] sm:text-[34px]">{s.title}</h3>
            <p className="mt-3 max-w-[600px] text-[15px] leading-[1.65] opacity-80">{s.description}</p>
            {s.points?.length > 0 && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                {s.points.map((pt) => (
                  <li key={pt} className="text-[14px] font-medium opacity-85">
                    • {pt}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-8 text-[clamp(64px,16vw,140px)] font-medium leading-[0.86] tracking-[-0.06em]">
              {s.bigText}
            </p>
          </article>
        ))}
      </div>

      {/* Scroll-driven wiping panels */}
      <div
        ref={trackRef}
        className="relative motion-reduce:hidden h-[calc(100svh+var(--steps)*72svh)] md:h-[calc(100svh+var(--steps)*95svh)]"
        style={{ '--steps': transitions }}
      >
        <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center px-2.5 pb-2.5 pt-[80px] sm:px-4 sm:pb-4 sm:pt-[88px] lg:px-6">
          <div className="relative mx-auto h-full max-h-[820px] w-full max-w-[1360px] overflow-hidden rounded-[22px] border border-white/10 [contain:layout_style_paint] sm:rounded-[30px]">
            {steps.map((s, i) => {
              const accent = s.accent || '#85130A';
              const isLightPanel = s.tone === 'light';

              return (
                <article
                  key={s.label}
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden p-5 sm:p-9 lg:block lg:p-14"
                  style={{
                    backgroundColor: s.bg,
                    color: s.text,
                    zIndex: steps.length - i,
                    willChange: 'clip-path',
                  }}
                >
                  {/* Top-right editorial header block (top-aligned on mobile, anchored top-right on desktop) */}
                  <div
                    ref={(el) => {
                      headRefs.current[i] = el;
                    }}
                    className="relative z-10 w-full max-w-[490px] will-change-transform lg:ml-auto lg:pt-2"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-65 sm:text-[12px]">
                      {s.label}
                    </p>
                    <h3 className="mt-2 text-[clamp(21px,2.8vw,36px)] font-medium leading-[1.12] tracking-[-0.025em] sm:mt-3">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.58] opacity-80 sm:mt-3.5 sm:line-clamp-4 sm:text-[15px] sm:leading-[1.65]">
                      {s.description}
                    </p>

                    {s.points?.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 sm:mt-5 sm:space-y-2">
                        {s.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-[13px] font-medium leading-snug opacity-90 sm:text-[14.5px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: accent }}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {s.cta && (
                      <a
                        href={s.cta.href}
                        className={`mt-4 inline-flex h-10 items-center gap-2 rounded-xl px-5 text-[13.5px] font-medium transition-transform duration-200 hover:-translate-y-0.5 sm:mt-6 sm:h-11 sm:px-6 sm:text-[14px] ${
                          isLightPanel
                            ? 'bg-ink text-white hover:bg-ink-4'
                            : s.bg === '#85130A'
                              ? 'bg-white text-ink hover:bg-white/90'
                              : 'bg-brand text-white hover:bg-brand-hover'
                        }`}
                      >
                        {s.cta.label}
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>

                  {/* Bottom-left oversized rotating display text — anchored cleanly inside bottom-left so it never clips */}
                  <div
                    ref={(el) => {
                      bigRefs.current[i] = el;
                    }}
                    className="pointer-events-none select-none origin-bottom-left text-[clamp(70px,18vw,220px)] font-medium leading-[0.82] tracking-[-0.06em] will-change-transform lg:absolute lg:bottom-10 lg:left-12"
                  >
                    {s.bigText}
                  </div>
                </article>
              );
            })}

            {/* Bottom-right live scroll progress bars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 z-30 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-2 backdrop-blur-md sm:bottom-8 sm:right-10"
            >
              {steps.map((s, i) => (
                <span key={s.label} className="h-[3px] w-6 overflow-hidden rounded-full bg-white/25 sm:w-8">
                  <span
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className="block h-full w-full origin-left bg-white will-change-transform"
                    style={{ transform: i === 0 ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
