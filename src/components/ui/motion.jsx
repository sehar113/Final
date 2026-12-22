'use client';

import React, { useEffect, useRef, useState } from 'react';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Adds .is-in to every `.reveal` element inside the returned ref once it scrolls into view.
 * Put the ref on a section wrapper and the `reveal` class on the children you want animated.
 * Use style={{ '--d': '120ms' }} on a child to stagger it.
 */
export function useRevealGroup() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const items = root.matches('.reveal') ? [root] : [...root.querySelectorAll('.reveal')];
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Section wrapper that reveals its `.reveal` children on scroll. */
export function RevealSection({ as: Tag = 'section', children, ...rest }) {
  const ref = useRevealGroup();
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Scroll progress (0 → 1) of an element through the viewport.
 * 0 when its top reaches the bottom of the screen, 1 when its bottom reaches `end` of the screen.
 */
export function useScrollProgress(ref, { end = 0.5 } = {}) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      setP(1);
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh * (1 - end);
      const v = (vh - r.top) / total;
      setP(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, end]);
  return p;
}

/**
 * Big statement whose words light up one by one as the reader scrolls past.
 * Words wrapped in *asterisks* are highlighted in the brand colour once lit.
 */
export function WordReveal({ text, className = '', as: Tag = 'p', dim = 'text-white/15', lit = 'text-white' }) {
  const ref = useRef(null);
  const p = useScrollProgress(ref, { end: 0.35 });
  const words = text.split(' ');
  const shown = Math.round(p * 1.25 * words.length);
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const accent = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        const on = i < shown;
        return (
          <span
            key={`${w}-${i}`}
            aria-hidden="true"
            className={`transition-colors duration-300 ${on ? (accent ? 'text-brand' : lit) : dim}`}
          >
            {clean}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Lightweight GPU-friendly scroll scrub hook (zero React re-renders).
 * Computes normalized progress 0 → 1 as `ref` enters the viewport up to `end`,
 * calling `onProgress(p)` inside rAF only while the element is near the viewport.
 */
export function useScrollScrub(ref, onProgress, { start = 0.96, end = 0.3 } = {}) {
  const cbRef = useRef(onProgress);

  useEffect(() => {
    cbRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (reduceMotion()) {
      cbRef.current(1);
      return undefined;
    }

    let rafId = 0;
    let active = false;

    const update = () => {
      rafId = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * start;
      const endY = vh * end;
      const raw = (startY - r.top) / Math.max(1, startY - endY);
      cbRef.current(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const startListening = () => {
      if (active) return;
      active = true;
      update();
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

    update();

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) startListening();
              else stopListening();
            },
            { rootMargin: '140px 0px 140px 0px' }
          )
        : null;

    if (io) io.observe(el);
    else startListening();

    return () => {
      io?.disconnect();
      stopListening();
    };
  }, [ref, start, end]);
}

/** Counts up to `to` once visible. */
export function CountUp({ to, suffix = '', duration = 1400, className = '' }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      setV(to);
      return undefined;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / duration);
          setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className={className}>
      {v}
      {suffix}
    </span>
  );
}
