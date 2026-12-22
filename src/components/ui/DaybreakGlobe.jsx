'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER } from './primitives';

const DEG = Math.PI / 180;

// Simplified continent polygons [lon, lat] for crisp Fibonacci-sphere land dots (~2 KB, zero external libs).
const LAND_POLYGONS = [
  // North America
  [
    [-168, 66], [-162, 60], [-148, 61], [-136, 58], [-125, 49], [-124, 40], [-117, 32],
    [-110, 24], [-105, 20], [-95, 16], [-88, 14], [-83, 10], [-78, 9], [-82, 16],
    [-87, 21], [-90, 21], [-97, 22], [-97, 26], [-90, 29], [-83, 30], [-81, 25],
    [-80, 31], [-75, 36], [-70, 42], [-66, 45], [-60, 47], [-55, 52], [-64, 58],
    [-78, 62], [-90, 64], [-108, 68], [-132, 70], [-156, 71], [-166, 68],
  ],
  // Greenland
  [[-52, 60], [-42, 60], [-34, 68], [-20, 74], [-22, 81], [-45, 83], [-62, 80], [-56, 70]],
  // South America
  [
    [-80, 9], [-75, 11], [-62, 10], [-50, 1], [-35, -6], [-38, -14], [-41, -22],
    [-48, -26], [-54, -34], [-65, -42], [-68, -54], [-74, -52], [-73, -40],
    [-71, -30], [-70, -18], [-81, -5], [-79, 2],
  ],
  // Europe
  [
    [-10, 36], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 61],
    [16, 69], [28, 71], [42, 68], [58, 68], [60, 55], [46, 48], [38, 45], [29, 41],
    [24, 38], [19, 40], [16, 45], [12, 44], [15, 38], [9, 44], [3, 42], [-5, 36],
  ],
  // UK & Ireland
  [[-6, 50], [2, 51], [1, 55], [-3, 58], [-6, 57], [-10, 53]],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 31], [-5, 36], [10, 37], [12, 33], [24, 32], [32, 31],
    [35, 25], [43, 12], [51, 12], [48, 4], [41, -2], [40, -11], [35, -20], [32, -26],
    [28, -33], [18, -34], [14, -22], [12, -12], [9, -4], [9, 4], [2, 6], [-8, 5], [-14, 10],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -14], [49, -12], [44, -18]],
  // Arabian Peninsula + Middle East + Asia
  [
    [27, 41], [36, 42], [42, 41], [49, 40], [54, 45], [60, 55], [68, 66], [85, 73],
    [110, 74], [138, 71], [168, 66], [174, 62], [160, 56], [142, 54], [135, 44],
    [129, 36], [122, 38], [120, 31], [121, 24], [114, 22], [108, 20], [109, 12],
    [104, 10], [100, 14], [104, 2], [99, 6], [96, 16], [90, 22], [86, 20], [80, 13],
    [77, 8], [73, 18], [69, 23], [66, 25], [61, 25], [56, 26], [59, 22], [53, 16],
    [44, 13], [41, 18], [35, 29], [35, 36], [28, 37],
  ],
  // Japan
  [[130, 31], [136, 34], [141, 36], [145, 44], [141, 45], [138, 39], [131, 34]],
  // Indonesia
  [[96, 5], [105, -6], [115, -8], [120, -2], [118, 5], [110, 2], [103, -2]],
  // Australia
  [
    [114, -22], [122, -18], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -26], [151, -34], [147, -38], [140, -38], [136, -34], [129, -32],
    [115, -34], [113, -26],
  ],
  // New Zealand
  [[167, -46], [172, -43], [178, -37], [174, -35], [170, -41]],
];

const HUB_COORDS = [
  { id: 'sa', lat: 24.71, lon: 46.68 },
  { id: 'pk', lat: 31.52, lon: 74.36 },
  { id: 'us', lat: 26.14, lon: -81.79 },
  { id: 'au', lat: -33.81, lon: 151.0 },
];

const ARCS = [
  ['sa', 'pk'],
  ['sa', 'us'],
  ['pk', 'au'],
  ['sa', 'au'],
];

function pointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon, lat) {
  for (let i = 0; i < LAND_POLYGONS.length; i += 1) {
    if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
  }
  return false;
}

function generateLandDots(count = 4200) {
  const dots = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const lat = Math.asin(y) / DEG;
    const lon = Math.atan2(z, x) / DEG;
    if (isLand(lon, lat)) {
      dots.push({
        x,
        y,
        z,
        bright: i % 3 !== 0,
        sizeMul: i % 5 === 0 ? 1.16 : 0.9,
      });
    }
  }
  return dots;
}

function latLonToVec(lat, lon) {
  const phi = lat * DEG;
  const lam = lon * DEG;
  const cosPhi = Math.cos(phi);
  return {
    x: cosPhi * Math.cos(lam),
    y: Math.sin(phi),
    z: cosPhi * Math.sin(lam),
  };
}

function rotatePoint(p, rotY, rotX) {
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;
  return { x: x1, y: y2, z: z2 };
}

function initialAnglesFor(regionId) {
  const hub = HUB_COORDS.find((h) => h.id === regionId) || HUB_COORDS[0];
  return {
    rotY: Math.PI / 2 - hub.lon * DEG,
    rotX: Math.max(-0.55, Math.min(0.55, hub.lat * DEG * 0.7)),
  };
}

/**
 * Pure visual footer finale:
 * Interactive 3D Dotted Globe + seamless Daybreak planet horizon glow + bold ABSOLUTE wordmark.
 * Zero extra text/pills/tooltips, lazy-initialized on IntersectionObserver (0ms initial load cost),
 * auto-pauses off-screen, and fully responsive across mobile and desktop.
 */
export default function DaybreakGlobe({ activeRegionId = 'sa' }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const rotRef = useRef(initialAnglesFor(activeRegionId));
  const dragRef = useRef({ active: false, x: 0, y: 0, vx: 0 });
  const hoverRef = useRef({ active: false, x: 0, y: 0, strength: 0 });
  const dotsRef = useRef(null);

  // Lazy start & auto-pause offscreen so initial page load cost is 0ms
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '220px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lightweight Canvas 3D Dotted Globe (runs ONLY while visible)
  useEffect(() => {
    if (!isVisible) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    if (!dotsRef.current) {
      // Adaptive grain density: ultra-crisp on desktop, lighter on small mobile for 60fps battery efficiency
      const isSmall = window.innerWidth < 640;
      dotsRef.current = generateLandDots(isSmall ? 2600 : 4200);
    }
    const dots = dotsRef.current;
    const hubVecs = HUB_COORDS.map((h) => ({ ...h, vec: latLonToVec(h.lat, h.lon) }));
    const hubById = Object.fromEntries(hubVecs.map((h) => [h.id, h]));

    const arcSamples = ARCS.map(([aId, bId]) => {
      const a = hubById[aId]?.vec;
      const b = hubById[bId]?.vec;
      if (!a || !b) return [];
      const pts = [];
      const steps = 26;
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const ix = a.x * (1 - t) + b.x * t;
        const iy = a.y * (1 - t) + b.y * t;
        const iz = a.z * (1 - t) + b.z * t;
        const len = Math.hypot(ix, iy, iz) || 1;
        const lift = 1 + Math.sin(Math.PI * t) * 0.14;
        pts.push({ x: (ix / len) * lift, y: (iy / len) * lift, z: (iz / len) * lift });
      }
      return pts;
    });

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(220, rect.width);
      height = Math.max(220, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    const draw = (time) => {
      if (!dragRef.current.active && !reduceMotion) {
        rotRef.current.rotY += 0.002 + dragRef.current.vx;
        dragRef.current.vx *= 0.92;
      }

      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width, height) * 0.44;

      ctx.clearRect(0, 0, width, height);

      // Soft outer halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.18);
      halo.addColorStop(0, 'rgba(133, 19, 10, 0.11)');
      halo.addColorStop(0.55, 'rgba(129, 140, 248, 0.04)');
      halo.addColorStop(1, 'rgba(10, 10, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Dark ocean sphere
      const sphereGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.08, cx, cy, R);
      sphereGrad.addColorStop(0, '#18181c');
      sphereGrad.addColorStop(0.68, '#0d0d10');
      sphereGrad.addColorStop(1, '#060608');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const { rotY, rotX } = rotRef.current;

      // Smoothly ease hover wave strength (0 -> 1 on enter, 1 -> 0 on leave)
      const hState = hoverRef.current;
      const targetStrength = hState.active ? 1 : 0;
      hState.strength += (targetStrength - hState.strength) * 0.1;
      const wavePower = hState.strength;
      const hoverRadius = R * 0.44;
      const hoverRadiusSq = hoverRadius * hoverRadius;

      // 2-tone monochrome continent dots (#ffffff & #8c8c96) with organic hover wave ripple
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const p = rotatePoint(d, rotY, rotX);
        if (p.z < -0.05) continue;
        let sx = cx + p.x * R;
        let sy = cy - p.y * R;
        const depth = Math.max(0.15, (p.z + 0.05) / 1.05);
        let radius = Math.max(1.05, (R / 172) * d.sizeMul * (0.68 + 0.44 * depth));
        let waveBoost = 0;

        if (wavePower > 0.01) {
          const dx = sx - hState.x;
          const dy = sy - hState.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverRadiusSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const falloff = 1 - dist / hoverRadius;
            const smoothFalloff = falloff * falloff;
            const ripple = Math.sin(dist * 0.09 - time * 0.0075);
            const push = (ripple * 6.5 + 3.2) * smoothFalloff * wavePower;
            sx += (dx / dist) * push;
            sy += (dy / dist) * push;
            waveBoost = smoothFalloff * wavePower;
            radius *= 1 + waveBoost * (0.42 + 0.2 * ripple);
          }
        }

        if (waveBoost > 0.25) {
          const redMix = Math.min(1, (waveBoost - 0.25) * 1.1);
          const alpha = Math.min(1, 0.45 + depth * 0.5 + waveBoost * 0.25);
          ctx.fillStyle =
            redMix > 0.35 && d.bright
              ? `rgba(255,${Math.round(235 - redMix * 130)},${Math.round(235 - redMix * 125)},${alpha.toFixed(2)})`
              : `rgba(255,255,255,${alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = d.bright
            ? `rgba(255,255,255,${(0.22 + depth * 0.72).toFixed(2)})`
            : `rgba(148,148,158,${(0.16 + depth * 0.56).toFixed(2)})`;
        }
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Geodesic arcs
      ctx.lineWidth = 1.25;
      for (let a = 0; a < arcSamples.length; a += 1) {
        const pts = arcSamples[a];
        ctx.beginPath();
        let started = false;
        for (let j = 0; j < pts.length; j += 1) {
          const p = rotatePoint(pts[j], rotY, rotX);
          if (p.z < 0) {
            started = false;
            continue;
          }
          const sx = cx + p.x * R;
          const sy = cy - p.y * R;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.strokeStyle = 'rgba(133, 19, 10, 0.5)';
        ctx.stroke();
      }

      // Pulsing office markers (pure visual, zero text overlays)
      const pulse = (Math.sin(time * 0.004) + 1) * 0.5;
      for (let i = 0; i < hubVecs.length; i += 1) {
        const h = hubVecs[i];
        const p = rotatePoint(h.vec, rotY, rotX);
        if (p.z < -0.05) continue;
        const sx = cx + p.x * R;
        const sy = cy - p.y * R;

        ctx.strokeStyle = `rgba(133, 19, 10, ${(0.72 - pulse * 0.52).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(sx, sy, 5.5 + pulse * 9, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#85130A';
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isVisible]);

  const updateHoverPos = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    hoverRef.current.x = e.clientX - rect.left;
    hoverRef.current.y = e.clientY - rect.top;
    hoverRef.current.active = true;
  };
  const onPointerDown = (e) => {
    updateHoverPos(e);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, vx: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    updateHoverPos(e);
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    rotRef.current.rotY += dx * 0.0065;
    rotRef.current.rotX = Math.max(-0.85, Math.min(0.85, rotRef.current.rotX + dy * 0.005));
    dragRef.current.vx = dx * 0.0005;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };
  const onPointerLeave = () => {
    dragRef.current.active = false;
    hoverRef.current.active = false;
  };

  return (
    <div ref={sectionRef} dir="ltr" className="relative overflow-x-clip pt-8 sm:pt-12">
      {/* Seamless Daybreak Horizon Sunrise Glow: top-masked into #0a0a0b so zero hard edge ever appears */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)',
        }}
      >
        {/* Soft wide sunrise atmospheric bloom */}
        <div
          className="absolute bottom-[85px] left-1/2 h-[300px] w-[560px] -translate-x-1/2 rounded-full blur-[90px] sm:bottom-[120px] sm:h-[360px] sm:w-[920px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,220,200,0.32) 0%, rgba(133,19,10,0.22) 34%, rgba(129,140,248,0.12) 58%, transparent 76%)',
          }}
        />
        {/* Crisp sunrise core right along the planet rim */}
        <div
          className="absolute bottom-[120px] left-1/2 h-[22px] w-[150px] -translate-x-1/2 rounded-full blur-md sm:bottom-[170px] sm:w-[220px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.92) 0%, rgba(226,120,106,0.48) 55%, transparent 100%)',
          }}
        />
        {/* Dark curved planet horizon blended into #0a0a0b */}
        <div
          className="absolute bottom-[-805px] left-1/2 h-[940px] w-[230%] max-w-[2600px] -translate-x-1/2 rounded-[50%] bg-ink sm:bottom-[-755px]"
          style={{
            boxShadow:
              'inset 0 2px 24px rgba(255,255,255,0.24), 0 -1px 20px rgba(133,19,10,0.34), 0 -2px 46px rgba(129,140,248,0.2)',
            borderTop: '1px solid rgba(255,255,255,0.28)',
          }}
        />
      </div>

      {/* Larger Interactive 3D Dotted Globe with hover dot-grain wave */}
      <div className="relative z-10 mx-auto flex h-[300px] w-full max-w-[340px] items-center justify-center sm:h-[430px] sm:max-w-[470px] lg:h-[520px] lg:max-w-[560px]">
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerLeave}
          onPointerLeave={onPointerLeave}
          aria-label="Interactive 3D globe"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />
      </div>

      {/* Bold metallic ABSOLUTE footer wordmark */}
      <div className={`${CONTAINER} relative z-10 -mt-5 overflow-hidden pb-1 sm:-mt-8`}>
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap bg-gradient-to-b from-white/35 via-white/18 to-white/[0.04] bg-clip-text text-center text-[clamp(56px,15.5vw,216px)] font-semibold leading-[0.84] tracking-[-0.06em] text-transparent"
        >
          ABSOLUTE
        </p>
      </div>
    </div>
  );
}
