'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Site-wide smooth scrolling with Lenis.
 * - Off for visitors who ask for reduced motion.
 * - Intercepts same-page #section links and glides to the target WITHOUT polluting the URL bar with #hash.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let raf = 0;
    let observer = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: false,
      });

      raf = requestAnimationFrame(function loop(time) {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      });

      observer = new MutationObserver(() => {
        if (document.documentElement.style.overflow === 'hidden') lenis.stop();
        else lenis.start();
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    }

    // Intercept same-page #anchor clicks so scrolling happens smoothly with zero #hash in the URL bar.
    const onAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -96 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      if (raf) cancelAnimationFrame(raf);
      if (observer) observer.disconnect();
      if (lenis) lenis.destroy();
    };
  }, []);

  return null;
}
