import React from 'react';

/*
 * Animated SVG illustrations for solution pages — one per category, built from the page's own labels.
 * Pure SVG + CSS animation (see .anim-* in globals.css), so they cost almost nothing to load
 * and stop moving for visitors who prefer reduced motion.
 */

const RED = '#85130A';
const W = 1060;
const H = 360;

function Frame({ children, label }) {
  return (
    <div
      className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[radial-gradient(ellipse_at_top,#1a1a1d,#0f0f11_70%)]"
      role="img"
      aria-label={label}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden="true">
        <defs>
          <pattern id="sv-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity="0.04" />
          </pattern>
          <radialGradient id="sv-glow">
            <stop offset="0" stopColor={RED} stopOpacity="0.55" />
            <stop offset="1" stopColor={RED} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sv-grid)" />
        {children}
      </svg>
    </div>
  );
}

function Node({ x, y, label, hot = false, w = 150 }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={14} fill={hot ? RED : '#1f1f23'} stroke={hot ? RED : '#ffffff'} strokeOpacity={hot ? 1 : 0.12} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="500" fill="#fff" fillOpacity={hot ? 1 : 0.85} fontFamily="inherit">
        {label.length > 20 ? `${label.slice(0, 19)}…` : label}
      </text>
    </g>
  );
}

function Link({ d, hot = false }) {
  return <path d={d} fill="none" stroke={hot ? RED : '#ffffff'} strokeOpacity={hot ? 0.9 : 0.25} strokeWidth="1.6" className="anim-dash" />;
}

/** Hub-and-spoke: modules feeding one platform (business apps, ERP, case management). */
function Hub({ labels, center }) {
  const pts = [
    [150, 80], [150, 180], [150, 280],
    [910, 80], [910, 180], [910, 280],
  ];
  return (
    <>
      <circle cx={W / 2} cy={H / 2} r={150} fill="url(#sv-glow)" className="anim-pulse" />
      {pts.map(([x, y], i) => (
        <Link key={i} d={`M${x + (x < W / 2 ? 75 : -75)} ${y} C ${W / 2 + (x < W / 2 ? -150 : 150)} ${y}, ${W / 2 + (x < W / 2 ? -110 : 110)} ${H / 2}, ${W / 2 + (x < W / 2 ? -95 : 95)} ${H / 2}`} hot={i === 1} />
      ))}
      {pts.map(([x, y], i) => (
        <Node key={i} x={x} y={y} label={labels[i % labels.length]} />
      ))}
      <rect x={W / 2 - 95} y={H / 2 - 42} width={190} height={84} rx={22} fill={RED} />
      <text x={W / 2} y={H / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="600" fill="#fff" fontFamily="inherit">
        {center.length > 18 ? `${center.slice(0, 17)}…` : center}
      </text>
    </>
  );
}

/** Pipeline: data moving left to right through steps (banking, reporting, payments). */
function Pipeline({ steps }) {
  const n = Math.min(steps.length, 5);
  const gap = (W - 160) / (n - 1);
  return (
    <>
      <path d={`M80 ${H / 2} H${W - 80}`} stroke="#fff" strokeOpacity="0.12" strokeWidth="2" />
      <path d={`M80 ${H / 2} H${W - 80}`} stroke={RED} strokeWidth="2.4" className="anim-dash" fill="none" />
      {[0, 1, 2].map((k) => (
        <circle key={k} r="5" fill="#fff">
          <animateMotion dur="4.5s" begin={`${k * 1.5}s`} repeatCount="indefinite" path={`M80 ${H / 2} H${W - 80}`} />
        </circle>
      ))}
      {steps.slice(0, n).map((s, i) => {
        const x = 80 + i * gap;
        const last = i === n - 1;
        return (
          <g key={s.title}>
            <circle cx={x} cy={H / 2} r={last ? 30 : 22} fill={last ? RED : '#1f1f23'} stroke="#fff" strokeOpacity={last ? 0 : 0.18} />
            <text x={x} y={H / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff" fontFamily="inherit">
              {i + 1}
            </text>
            <text x={x} y={i % 2 ? H / 2 + 70 : H / 2 - 52} textAnchor="middle" fontSize="15" fontWeight="500" fill="#fff" fillOpacity="0.85" fontFamily="inherit">
              {s.title.length > 22 ? `${s.title.slice(0, 21)}…` : s.title}
            </text>
          </g>
        );
      })}
    </>
  );
}

/** Heartbeat line with vitals cards (healthcare). */
function Pulse({ labels }) {
  const ecg = 'M0 200 H180 l20 -10 l15 10 H330 l14 -90 l16 160 l14 -110 l12 40 H560 l20 -14 l15 14 H700 l14 -90 l16 160 l14 -110 l12 40 H1060';
  return (
    <>
      <path d={ecg} fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="3" />
      <path d={ecg} fill="none" stroke={RED} strokeWidth="3" strokeLinejoin="round" className="anim-dash" />
      {labels.slice(0, 4).map((l, i) => (
        <g key={l}>
          <rect x={60 + i * 250} y={36} width={210} height={54} rx={16} fill={i === 0 ? RED : '#1f1f23'} stroke="#fff" strokeOpacity={i === 0 ? 0 : 0.1} />
          <circle cx={88 + i * 250} cy={63} r={6} fill="#fff" className="anim-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
          <text x={104 + i * 250} y={68} fontSize="14" fontWeight="500" fill="#fff" fontFamily="inherit">
            {l.length > 19 ? `${l.slice(0, 18)}…` : l}
          </text>
        </g>
      ))}
      <g transform={`translate(${W / 2 - 34} 272)`}>
        <rect width="68" height="68" rx="18" fill={RED} />
        <path d="M34 18v32M18 34h32" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
    </>
  );
}

/** Server racks with blinking status lights (hardware). */
function Racks({ labels }) {
  return (
    <>
      {[0, 1, 2, 3].map((r) => (
        <g key={r} transform={`translate(${120 + r * 220} 40)`}>
          <rect width="170" height="280" rx="16" fill="#1a1a1d" stroke="#fff" strokeOpacity="0.1" />
          {[0, 1, 2, 3, 4, 5, 6].map((u) => (
            <g key={u} transform={`translate(14 ${16 + u * 37})`}>
              <rect width="142" height="28" rx="6" fill="#232327" />
              <rect x="10" y="11" width="70" height="6" rx="3" fill="#fff" fillOpacity="0.12" />
              <circle cx="118" cy="14" r="4" fill={(u + r) % 3 === 0 ? RED : '#7CFC9A'} className="anim-pulse" style={{ animationDelay: `${(u * 0.3 + r * 0.2).toFixed(1)}s` }} />
              <circle cx="130" cy="14" r="4" fill="#fff" fillOpacity="0.35" />
            </g>
          ))}
          <text x="85" y="304" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity="0.6" fontFamily="inherit" dy="20">
            {labels[r % labels.length]}
          </text>
        </g>
      ))}
    </>
  );
}

/** Network topology with flowing links (network & infrastructure). */
function Topology({ labels }) {
  const core = [W / 2, 90];
  const mids = [[260, 200], [W / 2, 220], [800, 200]];
  const leaves = [[130, 310], [330, 310], [530, 315], [730, 310], [930, 310]];
  return (
    <>
      {mids.map(([x, y], i) => (
        <Link key={`c${i}`} d={`M${core[0]} ${core[1]} L${x} ${y}`} hot={i === 1} />
      ))}
      {leaves.map(([x, y], i) => {
        const m = mids[Math.min(2, Math.floor(i / 2))];
        return <Link key={`l${i}`} d={`M${m[0]} ${m[1]} L${x} ${y}`} />;
      })}
      <circle cx={core[0]} cy={core[1]} r="70" fill="url(#sv-glow)" className="anim-pulse" />
      <Node x={core[0]} y={core[1]} label="Core" hot w={120} />
      {mids.map(([x, y], i) => (
        <Node key={`m${i}`} x={x} y={y} label={labels[i % labels.length]} w={170} />
      ))}
      {leaves.map(([x, y], i) => (
        <g key={`v${i}`}>
          <rect x={x - 22} y={y - 16} width="44" height="32" rx="9" fill="#1f1f23" stroke="#fff" strokeOpacity="0.15" />
          <circle cx={x} cy={y} r="4" fill={i === 2 ? RED : '#fff'} className="anim-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}
    </>
  );
}

/** Radar sweep with detected threats (security). */
function Radar({ labels }) {
  const cx = W / 2;
  const cy = H / 2 + 10;
  return (
    <>
      {[150, 110, 70, 30].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeOpacity="0.12" />
      ))}
      <path d={`M${cx - 160} ${cy} H${cx + 160} M${cx} ${cy - 160} V${cy + 160}`} stroke="#fff" strokeOpacity="0.08" />
      <g className="anim-sweep" style={{ transformBox: 'view-box', transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M${cx} ${cy} L${cx + 150} ${cy} A150 150 0 0 0 ${cx + 106} ${cy - 106} Z`} fill={RED} fillOpacity="0.35" />
      </g>
      {[[cx + 70, cy - 60], [cx - 90, cy + 40], [cx + 40, cy + 95]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={RED} className="anim-pulse" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
      {labels.slice(0, 6).map((l, i) => {
        const left = i < 3;
        const x = left ? 150 : W - 150;
        const y = 90 + (i % 3) * 90;
        return <Node key={l} x={x} y={y} label={l} hot={i === 0} w={200} />;
      })}
    </>
  );
}

export default function SolutionVisual({ s }) {
  const featureNames = s.features.map((f) => f.title);
  const label = `${s.navLabel} illustration`;
  const kind =
    s.visual ||
    (s.slug === 'raptor-eye' || s.slug === 'anti-money' || s.slug === 'cash-in-transit'
      ? 'radar'
      : s.category === 'Health Care Solutions' || s.slug === 'healthcare-services-outsourcing'
        ? 'pulse'
        : s.category === 'Hardware Products'
          ? 'racks'
          : s.category === 'Network & Infrastructure'
            ? 'topology'
            : s.category === 'Banking & Financial Solutions'
              ? 'pipeline'
              : 'hub');

  return (
    <Frame label={label}>
      {kind === 'radar' && <Radar labels={featureNames} />}
      {kind === 'pulse' && <Pulse labels={featureNames} />}
      {kind === 'racks' && <Racks labels={featureNames} />}
      {kind === 'topology' && <Topology labels={featureNames} />}
      {kind === 'pipeline' && <Pipeline steps={s.flow.steps} />}
      {kind === 'hub' && <Hub labels={featureNames} center={s.navLabel} />}
    </Frame>
  );
}
