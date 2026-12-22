import React from 'react';

/*
 * Original illustrations for the /platform pages: small product-style panels drawn with HTML, SVG and CSS.
 * Every panel is filled with the labels in the page's data file (src/data/platform/*.js), so no image files are needed.
 *
 *   <PlatformVisual v={{ kind: 'alerts', title: '...', items: [...] }} />
 *
 * They are examples, not screenshots, and the caption says so.
 */

const TONE = {
  high: { dot: 'bg-[#e2786a]', pill: 'border-[#e2786a]/35 bg-brand/35 text-[#f3b0a6]' },
  med: { dot: 'bg-[#e0b36a]', pill: 'border-[#e0b36a]/30 bg-[#e0b36a]/10 text-[#ecc98f]' },
  ok: { dot: 'bg-[#7fc79a]', pill: 'border-[#7fc79a]/30 bg-[#7fc79a]/10 text-[#a5dcb9]' },
  info: { dot: 'bg-white/50', pill: 'border-white/15 bg-white/[0.06] text-white/75' },
};
const tone = (s) => TONE[s] || TONE.info;

function Pill({ s, children }) {
  return <span className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${tone(s).pill}`}>{children}</span>;
}

const ROW = 'flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3';

/** List of findings: items { t, s, tag, note } */
function Alerts({ v }) {
  return (
    <ul className="grid gap-2">
      {v.items.map((a) => (
        <li key={a.t} className={ROW}>
          <span className={`h-2 w-2 shrink-0 rounded-full ${tone(a.s).dot} ${a.s === 'high' ? 'anim-pulse' : ''}`} />
          <span className="min-w-0 flex-1">
            <span className="block text-[13.5px] leading-snug text-white/90">{a.t}</span>
            {a.note && <span className="mt-0.5 block text-[12px] leading-snug text-white/55">{a.note}</span>}
          </span>
          <Pill s={a.s}>{a.tag}</Pill>
        </li>
      ))}
    </ul>
  );
}

/** Rules with a switch: items { t, on, tag, s } */
function Policy({ v }) {
  return (
    <ul className="grid gap-2">
      {v.items.map((p) => (
        <li key={p.t} className={ROW}>
          <span className={`relative h-[18px] w-8 shrink-0 rounded-full ${p.on === false ? 'bg-white/15' : 'bg-brand-hover'}`}>
            <span className={`absolute top-[3px] h-3 w-3 rounded-full bg-white ${p.on === false ? 'left-[3px]' : 'right-[3px]'}`} />
          </span>
          <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-white/90">{p.t}</span>
          <Pill s={p.s}>{p.tag}</Pill>
        </li>
      ))}
    </ul>
  );
}

/** Events in order: items { time, t, s } */
function Timeline({ v }) {
  return (
    <ol className="relative grid gap-4 py-1">
      <span className="absolute bottom-3 left-[5px] top-3 w-px bg-white/15" />
      {v.items.map((e) => (
        <li key={e.t} className="relative flex gap-4 pl-7">
          <span className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full ring-4 ring-ink-2 ${tone(e.s).dot}`} />
          <span className="w-[52px] shrink-0 pt-px font-mono text-[12px] text-white/50">{e.time}</span>
          <span className="text-[13.5px] leading-snug text-white/90">{e.t}</span>
        </li>
      ))}
    </ol>
  );
}

/** Conversation: items { who, t, me }, plus an optional result line */
function Chat({ v }) {
  return (
    <div className="grid gap-3">
      {v.items.map((m) => (
        <div key={m.t} className={`max-w-[88%] rounded-2xl px-4 py-3 ${m.me ? 'justify-self-end rounded-br-md bg-white/[0.1]' : 'rounded-bl-md border border-white/[0.08] bg-white/[0.03]'}`}>
          <p className="text-[11.5px] font-medium text-white/50">{m.who}</p>
          <p className="mt-1 text-[13.5px] leading-[1.55] text-white/90">{m.t}</p>
        </div>
      ))}
      {v.result && (
        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3">
          {v.result.map((r) => (
            <Pill key={r.t} s={r.s}>{r.t}</Pill>
          ))}
        </div>
      )}
    </div>
  );
}

const Chip = ({ hot, children, className = '' }) => (
  <span
    className={`relative z-10 block rounded-xl border px-2.5 py-2 text-center text-[12px] leading-tight hyphens-auto [overflow-wrap:anywhere] max-[480px]:px-1 max-[480px]:text-[11px] sm:px-3 sm:text-[13px] ${
      hot ? 'border-[#e2786a]/50 bg-brand text-white' : 'border-white/12 bg-ink-3 text-white/85'
    } ${className}`}
  >
    {children}
  </span>
);

const Lines = ({ children }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
    {children}
  </svg>
);
const Wire = ({ d, hot }) => (
  <path d={d} fill="none" vectorEffect="non-scaling-stroke" stroke={hot ? '#e2786a' : '#ffffff'} strokeOpacity={hot ? 0.9 : 0.22} strokeWidth="1.5" className="anim-dash" />
);

/** Left items connected through a centre to right items: left[], center, right[], hot (label to highlight) */
function Flow({ v }) {
  const y = (i, n) => ((i + 0.5) / n) * 100;
  const side = (items) => (
    <div className="relative z-10 flex flex-col justify-around gap-2.5">
      {items.map((t) => (
        <Chip key={t} hot={t === v.hot}>{t}</Chip>
      ))}
    </div>
  );
  return (
    <div className="relative grid min-h-[260px] grid-cols-[1fr_1.05fr_1fr] gap-7 max-[480px]:gap-3 sm:gap-12">
      <Lines>
        {v.left.map((t, i) => (
          <Wire key={t} hot={t === v.hot} d={`M20 ${y(i, v.left.length)} C 36 ${y(i, v.left.length)}, 34 50, 50 50`} />
        ))}
        {v.right.map((t, i) => (
          <Wire key={t} hot={t === v.hot} d={`M50 50 C 66 50, 64 ${y(i, v.right.length)}, 80 ${y(i, v.right.length)}`} />
        ))}
      </Lines>
      {side(v.left)}
      <div className="relative z-10 flex items-center">
        <div className="w-full rounded-2xl border border-[#e2786a]/40 bg-gradient-to-b from-brand to-brand-deep px-2 py-5 text-center shadow-[0_0_60px_-8px_rgba(133,19,10,0.9)] max-[480px]:px-1">
          <p className="text-[14px] font-semibold leading-tight text-white max-[480px]:text-[12px] sm:text-[15.5px]">{v.center}</p>
          {(v.does || []).map((d) => (
            <p key={d} className="mt-1.5 text-[11.5px] leading-tight text-white/75 max-[480px]:text-[10.5px] sm:text-[12px]">{d}</p>
          ))}
        </div>
      </div>
      {side(v.right)}
    </div>
  );
}

/** Route through a network: path[] is highlighted, side[] are other systems on the map */
function Graph({ v }) {
  const P = [[14, 82], [34, 50], [57, 70], [66, 26], [87, 50]].slice(0, v.path.length);
  const S = [[13, 20], [38, 12], [87, 12], [87, 88]].slice(0, (v.side || []).length);
  const links = [[0, 1], [1, 1], [2, 3], [3, 4]];
  return (
    <div className="relative h-[290px]">
      <Lines>
        {S.map((s, i) => {
          const p = P[Math.min(links[i][1], P.length - 1)];
          return <Wire key={i} d={`M${s[0]} ${s[1]} L${p[0]} ${p[1]}`} />;
        })}
        {P.slice(1).map((p, i) => (
          <Wire key={i} hot d={`M${P[i][0]} ${P[i][1]} L${p[0]} ${p[1]}`} />
        ))}
      </Lines>
      {S.map(([x, y], i) => (
        <span key={v.side[i]} className="absolute w-[25%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <Chip>{v.side[i]}</Chip>
        </span>
      ))}
      {P.map(([x, y], i) => (
        <span key={v.path[i]} className="absolute w-[25%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <Chip hot={i === P.length - 1 || i === 0} className={i !== 0 && i !== P.length - 1 ? '!border-[#e2786a]/50' : ''}>
            {v.path[i]}
          </Chip>
        </span>
      ))}
    </div>
  );
}

/** Stacked layers seen from the side: items { t, note, s } */
function Layers({ v }) {
  return (
    <div className="mx-auto grid max-w-[520px] gap-2.5">
      {v.items.map((l, i) => (
        <div
          key={l.t}
          className={`relative flex items-center gap-3 border px-5 py-3 [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)] sm:px-9 ${
            l.s === 'high' ? 'border-brand bg-gradient-to-r from-brand to-brand-hover' : 'border-white/10 bg-white/[0.07]'
          }`}
          style={{ marginInline: `${(v.items.length - 1 - i) * 3.2}%` }}
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[13.5px] font-medium leading-snug text-white">{l.t}</span>
            {l.note && <span className={`mt-0.5 block text-[12px] leading-snug ${l.s === 'high' ? 'text-white/85' : 'text-white/60'}`}>{l.note}</span>}
          </span>
          <span className={`h-2 w-2 shrink-0 rounded-full ${l.s === 'high' ? 'anim-pulse bg-white' : tone(l.s).dot}`} />
        </div>
      ))}
    </div>
  );
}

/** Nested steps over time: items { t, from, len, depth, s } in percent */
function Trace({ v }) {
  return (
    <div className="grid gap-2">
      {v.items.map((s) => (
        <div key={s.t} className="grid grid-cols-[46%_1fr] items-center gap-3 border-b border-white/[0.06] pb-2 last:border-0">
          <span className="truncate text-[12.5px] text-white/85" style={{ paddingLeft: `${(s.depth || 0) * 14}px` }}>
            {s.depth ? <span className="mr-1.5 text-white/35">└</span> : null}
            {s.t}
          </span>
          <span className="relative h-5 rounded bg-white/[0.04]">
            <span
              className={`absolute inset-y-0.5 rounded ${s.s === 'high' ? 'bg-[#e2786a]' : s.s === 'med' ? 'bg-[#e0b36a]/80' : 'bg-white/35'}`}
              style={{ left: `${s.from}%`, width: `${s.len}%` }}
            />
          </span>
        </div>
      ))}
      {v.note && <p className="mt-1 text-[12.5px] leading-snug text-[#f3b0a6]">{v.note}</p>}
    </div>
  );
}

/** Browser window: url, heading, lines[], notice { t, s }, chips[] { t, s } */
function Browser({ v }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#f4f4f5] text-ink">
      <div className="flex items-center gap-2 bg-[#dcdce0] px-3 py-2">
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-ink/25" />
          ))}
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-[12px] text-ink/70">{v.url}</span>
      </div>
      <div className="relative p-5">
        <p className="text-[15px] font-semibold">{v.heading}</p>
        <div className="mt-3 grid gap-2">
          {v.lines.map((l) => (
            <p key={l.k} className="flex justify-between gap-4 border-b border-ink/[0.08] pb-2 text-[13px]">
              <span className="text-ink/65">{l.k}</span>
              <span className={l.masked ? 'select-none font-mono tracking-widest text-ink/45' : 'font-medium'}>{l.v}</span>
            </p>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-ink px-4 py-3 text-white">
          <p className="text-[13px] leading-snug">{v.notice}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {v.chips.map((c) => (
              <Pill key={c.t} s={c.s}>{c.t}</Pill>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Search box, activity chart and matching events: query, bars[], hotBars[], items { t, note, s } */
function Search({ v }) {
  return (
    <div>
      <p className="rounded-xl border border-white/12 bg-ink px-4 py-3 font-mono text-[12.5px] leading-snug text-white/85">
        <span className="mr-2 text-[#e2786a]">&gt;</span>
        {v.query}
      </p>
      <div className="mt-4 flex h-[84px] items-end gap-1">
        {v.bars.map((b, i) => (
          <span key={i} className={`flex-1 rounded-t-sm ${v.hotBars?.includes(i) ? 'bg-[#e2786a]' : 'bg-white/20'}`} style={{ height: `${b}%` }} />
        ))}
      </div>
      <div className="mt-1 border-t border-white/15" />
      <ul className="mt-3 grid gap-2">
        {v.items.map((r) => (
          <li key={r.t} className="flex items-start gap-3 text-[13px] leading-snug">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone(r.s).dot}`} />
            <span className="flex-1 text-white/90">{r.t}</span>
            <span className="shrink-0 text-white/50">{r.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STEP = { trigger: ['Trigger', 'info'], action: ['Automatic', 'ok'], ai: ['AI step', 'med'], approval: ['Needs approval', 'high'], done: ['Done', 'ok'] };

/** Response workflow: items { t, type: trigger | action | ai | approval | done } */
function Playbook({ v }) {
  return (
    <ol className="grid">
      {v.items.map((s, i) => (
        <li key={s.t}>
          {i > 0 && <span className="ml-6 block h-4 w-px bg-white/25" />}
          <span className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 max-[400px]:gap-2 max-[400px]:px-2 ${s.type === 'approval' ? 'border-[#e2786a]/50 bg-brand/25' : 'border-white/[0.09] bg-white/[0.04]'}`}>
            <span className="w-5 shrink-0 text-center font-mono text-[12px] text-white/45">{i + 1}</span>
            <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-white/90">{s.t}</span>
            <Pill s={STEP[s.type][1]}>{STEP[s.type][0]}</Pill>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Radar with a list of what it picked up: items { t, s } */
function Radar({ v }) {
  const dots = [[68, 32], [34, 60], [60, 70], [40, 28], [76, 56]];
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[1fr_1.1fr]">
      <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-[250px]">
        {[46, 34, 22, 10].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth=".5" />
        ))}
        <path d="M4 50H96M50 4V96" stroke="#fff" strokeOpacity=".1" strokeWidth=".5" />
        <g className="anim-sweep">
          <circle cx="50" cy="50" r="46" fill="none" />
          <path d="M50 50 L50 4 A46 46 0 0 1 90 27 Z" fill="#a01a0e" fillOpacity=".5" />
        </g>
        {v.items.map((d, i) => (
          <circle key={d.t} cx={dots[i][0]} cy={dots[i][1]} r={d.s === 'high' ? 2.6 : 1.8} fill={d.s === 'high' ? '#e2786a' : '#fff'} fillOpacity={d.s === 'high' ? 1 : 0.6} className={d.s === 'high' ? 'anim-pulse' : ''} />
        ))}
      </svg>
      <ul className="grid gap-2">
        {v.items.map((d) => (
          <li key={d.t} className="flex items-center gap-2.5 text-[13.5px] leading-snug text-white/90">
            <span className={`h-2 w-2 shrink-0 rounded-full ${tone(d.s).dot}`} />
            {d.t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two-axis chart: xLabel, yLabel, items { t, x, y, s, left } in percent */
function Matrix({ v }) {
  return (
    <div>
      <p className="mb-2 text-[12px] text-white/55">{v.yLabel} ↑</p>
      <div className="relative h-[250px] rounded-xl border border-white/10 bg-[linear-gradient(45deg,transparent_45%,rgba(133,19,10,0.55))]">
        <span className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        {v.items.map((p) => (
          <span
            key={p.t}
            className={`absolute flex max-w-[46%] -translate-y-1/2 items-center gap-2 text-[12px] leading-tight text-white/90 ${p.left ? 'flex-row-reverse text-right' : ''}`}
            style={{ top: `${100 - p.y}%`, ...(p.left ? { right: `${100 - p.x}%` } : { left: `${p.x}%` }) }}
          >
            <span className={`h-3 w-3 shrink-0 rounded-full ${tone(p.s).dot} ${p.s === 'high' ? 'anim-pulse' : ''}`} />
            {p.t}
          </span>
        ))}
      </div>
      <p className="mt-2 text-right text-[12px] text-white/55">{v.xLabel} →</p>
    </div>
  );
}

/** Progress bars: items { t, pct, s } */
function Meters({ v }) {
  return (
    <ul className="grid gap-5 py-1">
      {v.items.map((m) => (
        <li key={m.t}>
          <span className="flex justify-between gap-4 text-[13.5px] text-white/90">
            <span>{m.t}</span>
            <span className="shrink-0 text-white/60">{m.tag}</span>
          </span>
          <span className="mt-2 block h-2 rounded-full bg-white/10">
            <span className={`block h-full rounded-full ${m.s === 'high' ? 'bg-[#e2786a]' : m.s === 'med' ? 'bg-[#e0b36a]' : 'bg-[#7fc79a]'}`} style={{ width: `${m.pct}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Device map: hot[] and warn[] are tile numbers, legend { t, s }, focus { t, note, tag } */
function Fleet({ v }) {
  const n = 48;
  return (
    <div>
      <div className="grid grid-cols-12 gap-1.5">
        {Array.from({ length: n }, (_, i) => (
          <span
            key={i}
            className={`aspect-[4/3] rounded-[5px] border ${
              v.hot.includes(i) ? 'anim-pulse border-[#e2786a] bg-brand-hover' : v.warn.includes(i) ? 'border-[#e0b36a]/60 bg-[#e0b36a]/25' : 'border-white/10 bg-white/[0.07]'
            }`}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {v.legend.map((l) => (
          <span key={l.t} className="flex items-center gap-2 text-[12.5px] text-white/70">
            <span className={`h-2 w-2 rounded-full ${tone(l.s).dot}`} />
            {l.t}
          </span>
        ))}
      </div>
      <div className={`mt-4 ${ROW}`}>
        <span className="min-w-0 flex-1">
          <span className="block text-[13.5px] text-white/90">{v.focus.t}</span>
          <span className="mt-0.5 block text-[12px] text-white/55">{v.focus.note}</span>
        </span>
        <Pill s="high">{v.focus.tag}</Pill>
      </div>
    </div>
  );
}

const KINDS = {
  alerts: Alerts, policy: Policy, timeline: Timeline, chat: Chat, flow: Flow, graph: Graph, layers: Layers, trace: Trace,
  browser: Browser, search: Search, playbook: Playbook, radar: Radar, matrix: Matrix, meters: Meters, fleet: Fleet,
};

/** v: { kind, title, alt, ... }. real: true removes the "Example" label, for facts such as the company timeline. */
export default function PlatformVisual({ v, className = '' }) {
  const Kind = KINDS[v.kind];
  return (
    <figure className={`relative m-0 ${className}`}>
      <div className="overflow-hidden rounded-[24px] border border-white/10 bg-ink-2 text-white shadow-[0_40px_80px_-34px_rgba(0,0,0,0.9)]" role="img" aria-label={`Illustration: ${v.alt || v.title}`}>
        <div aria-hidden="true">
          <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-hover" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-white/80">{v.title}</span>
            {!v.real && <span className="shrink-0 text-[11.5px] text-white/50">Example</span>}
          </div>
          <div className="p-4 sm:p-6">
            <Kind v={v} />
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{v.alt || v.title}.{v.real ? '' : ' Illustrative example, not a screenshot.'}</figcaption>
    </figure>
  );
}
