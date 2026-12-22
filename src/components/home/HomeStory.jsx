'use client';

import React, { useCallback, useRef } from 'react';
import { STATS } from '../../data/home';
import { CONTAINER } from '../ui/primitives';
import { CountUp, useScrollScrub } from '../ui/motion';

/* Company numbers section used on the homepage. */

const firstSentence = (t) => {
  const m = t.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : t).trim();
};
const easeSmooth = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const STAT_CORNERS = [
  { x: -1, y: -1, rot: -4.5 }, // Top-left
  { x: 1, y: -1, rot: 4.5 },   // Top-right
  { x: -1, y: 1, rot: 3.5 },   // Bottom-left
  { x: 1, y: 1, rot: -3.5 },   // Bottom-right
];

/** Four key numbers that glide in from the 4 corners on scroll and lock cleanly together. */
export function Stats() {
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  const onProgress = useCallback((p) => {
    const mobile = window.innerWidth < 768;
    const dx = mobile ? 36 : 112;
    const dy = mobile ? 26 : 72;

    STAT_CORNERS.forEach((c, i) => {
      const el = cardRefs.current[i];
      if (!el) return;
      const raw = i < 2 ? clamp(p / 0.82, 0, 1) : clamp((p - 0.18) / 0.82, 0, 1);
      const local = easeSmooth(raw);
      const rest = 1 - local;
      el.style.transform = `translate3d(${(c.x * dx * rest).toFixed(1)}px, ${(c.y * dy * rest).toFixed(1)}px, 0) rotate(${(c.rot * rest).toFixed(2)}deg) scale(${(0.92 + 0.08 * local).toFixed(4)})`;
      el.style.opacity = (0.18 + 0.82 * local).toFixed(3);
    });
  }, []);

  useScrollScrub(gridRef, onProgress, { start: 0.9, end: 0.12 });

  return (
    <section className="overflow-x-clip pb-28 sm:pb-40" aria-label="Absolute Solutions in numbers">
      <div ref={gridRef} className={`${CONTAINER} grid gap-3 sm:gap-4 md:grid-cols-2`}>
        {STATS.map((s, i) => (
          <article
            key={s.label}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="group relative overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 will-change-transform transition-colors duration-300 hover:border-white/20 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/20"
            />
            <span className="inline-flex rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
              {s.label.toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}
            </span>
            <p className="mt-8 text-[clamp(56px,9vw,120px)] font-medium leading-none tracking-[-0.05em] text-white sm:mt-10">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-5 max-w-[420px] text-[14.5px] leading-[1.7] text-white/55 sm:mt-6 sm:text-[15px]">
              {firstSentence(s.desc)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
