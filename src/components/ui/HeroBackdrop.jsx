'use client';

import React, { useEffect, useRef } from 'react';

const PARALLAX_ICONS = [
  {
    src: '/hero-images/icon4/icon5.svg',
    width: 135,
    height: 135,
    speed: 0.26,
    className: 'left-3 top-[175px] w-[112px] xl:left-5 xl:top-[170px] xl:w-[138px]',
  },
  {
    src: '/hero-images/icon4/icon6.svg',
    width: 73,
    height: 55,
    speed: 0.16,
    className: 'left-[82px] top-[330px] w-[58px] opacity-85 xl:left-[118px] xl:top-[340px] xl:w-[66px]',
  },
  {
    src: '/hero-images/icon4/icon3.svg',
    width: 277,
    height: 151,
    speed: 0.34,
    className: 'left-2 top-[440px] w-[185px] xl:left-4 xl:top-[460px] xl:w-[230px]',
  },
  {
    src: '/hero-images/icon4/icon1.svg',
    width: 233,
    height: 181,
    speed: 0.3,
    className: 'right-2 top-[345px] w-[168px] xl:right-4 xl:top-[375px] xl:w-[205px]',
  },
];

/**
 * Seamless edge-blended landmark tower backdrop + subtle GPU parallax icon widgets
 * used on regional country homepages (Saudi Arabia, Pakistan, USA, Australia, Arabic).
 */
export default function HeroBackdrop({ bgSrc = '/images/bg-tower.webp', showIcons = true }) {
  const iconRefs = useRef([]);

  useEffect(() => {
    if (!showIcons) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(Math.max(window.scrollY, 0), 1000);
      for (let i = 0; i < PARALLAX_ICONS.length; i += 1) {
        const el = iconRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(0, ${-(y * PARALLAX_ICONS[i].speed).toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [showIcons]);

  return (
    <>
      {showIcons && (
        <div
          dir="ltr"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden select-none lg:block"
        >
          <div className="relative mx-auto h-full w-full max-w-[1440px]">
            {PARALLAX_ICONS.map((item, idx) => (
              <div
                key={item.src}
                ref={(el) => {
                  iconRefs.current[idx] = el;
                }}
                className={`absolute will-change-transform ${item.className}`}
              >
                <img
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Seamless edge-blended country landmark tower backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[760px] overflow-hidden select-none [contain:layout_style_paint] sm:h-[860px]"
      >
        <img
          src={bgSrc}
          alt=""
          width={1440}
          height={804}
          decoding="async"
          fetchPriority="high"
          className="absolute left-1/2 top-20 h-auto w-[118%] min-w-[760px] max-w-[1440px] -translate-x-1/2 object-contain opacity-[0.68] sm:top-14 sm:w-full sm:opacity-[0.76]"
        />
        <div
          className="absolute inset-0"
          style={{
            background: [
              'linear-gradient(180deg, rgba(10,10,11,0.74) 0%, rgba(10,10,11,0.24) 24%, rgba(10,10,11,0.28) 58%, rgba(10,10,11,0.88) 84%, #0a0a0b 100%)',
              'linear-gradient(90deg, #0a0a0b 0%, #0a0a0b 10%, rgba(10,10,11,0.65) 22%, transparent 34%, transparent 66%, rgba(10,10,11,0.65) 78%, #0a0a0b 90%, #0a0a0b 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Subtle brand-red ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-240px] z-[1] h-[580px] w-[1040px] -translate-x-1/2 rounded-full"
        style={{
          background: 'radial-gradient(closest-side, rgba(133,19,10,0.06), transparent)',
        }}
      />
    </>
  );
}
