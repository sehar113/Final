'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Mail, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../../data/team';
import { SITE_URL } from '../../data/site';
import { CONTAINER } from './primitives';

function buildTeamJsonLd(isAr) {
  return {
    '@context': 'https://schema.org',
    '@graph': TEAM_MEMBERS.map((m) => {
      const slugId = String(m.id || m.name)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '');
      const displayName = isAr ? (m.arName || m.name) : m.name;
      const altName = isAr ? m.name : m.arName;
      const jobTitle = isAr ? (m.arRole || m.role) : m.role;
      const description = isAr ? (m.arBio || m.bio) : m.bio;
      const locationName = isAr ? (m.arLocation || m.location) : m.location;
      return {
        '@type': 'Person',
        '@id': `${SITE_URL}/about#${slugId}`,
        name: displayName,
        ...(altName && altName !== displayName ? { alternateName: altName } : {}),
        ...(jobTitle ? { jobTitle } : {}),
        ...(description ? { description } : {}),
        ...(m.img ? { image: `${SITE_URL}${m.img}` } : {}),
        ...(m.email ? { email: `mailto:${m.email}` } : {}),
        url: `${SITE_URL}${isAr ? '/ar/about' : '/about'}`,
        ...(locationName
          ? {
              workLocation: {
                '@type': 'Place',
                name: locationName,
              },
            }
          : {}),
        worksFor: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'Absolute Solutions',
          url: SITE_URL,
        },
        ...(m.linkedin ? { sameAs: [m.linkedin] } : {}),
      };
    }),
  };
}

function HangingCard({ member, isAr, isFlipped, onToggleFlip }) {
  const name = isAr ? (member.arName || member.name) : member.name;
  const role = isAr ? (member.arRole || member.role) : member.role;
  const location = isAr ? (member.arLocation || member.location) : member.location;
  const bio = isAr ? (member.arBio || member.bio) : member.bio;
  const initials =
    member.initials ||
    String(member.name || 'AS')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

  return (
    <article
      id={member.id}
      className="group/card flex w-[264px] shrink-0 snap-center flex-col items-center md:w-full md:shrink"
    >
      {/* Vertical wire + pin connector (desktop suspended look — pure solid colors, zero gradients) */}
      <div aria-hidden="true" className="relative hidden flex-col items-center md:flex">
        <span className="h-2.5 w-2.5 rounded-full border border-ink/25 bg-paper" />
        <span
          className="w-[1.5px] bg-ink/20"
          style={{ height: `${member.wireHeight}px` }}
        />
        <span className="-mb-2.5 z-10 flex h-5 w-6 items-center justify-center rounded-t-full border-2 border-ink/20 bg-white">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
        </span>
      </div>

      {/* Pure CSS GPU pendulum swing on hover — 0 JS per frame, 0 lag */}
      <div
        style={{
          transformOrigin: '50% 0%',
          '--tilt': `${member.restTilt}deg`,
        }}
        className={`w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1.25,0.36,1)] motion-reduce:transition-none ${
          isFlipped
            ? 'rotate-0'
            : '[transform:rotate(var(--tilt))] md:hover:[transform:rotate(0deg)_translateY(-4px)]'
        }`}
      >
        {/* 3D Flip Container (GPU-only rotateY) */}
        <div
          style={{
            perspective: '1000px',
          }}
          className="h-[396px] w-full sm:h-[412px]"
        >
          <div
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
            className="relative h-full w-full cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleFlip();
              }
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={isAr ? `${name} — ${role}` : `${name} — ${role}, flip for biography`}
          >
            {/* ================= FRONT FACE (Clean solid white, zero gradients) ================= */}
            <div
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-[24px] border border-ink/10 bg-white p-4 shadow-[0_14px_32px_-20px_rgba(10,10,11,0.22)]"
            >
              <div className="flex items-center justify-between px-1 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                <span>{isAr ? 'فريق القيادة' : 'ABSOLUTE · TEAM'}</span>
                <span className="font-mono text-ink/50">#{member.num}</span>
              </div>

              {/* Clean Solid Portrait Frame (no gradient background) */}
              <div
                className={`relative aspect-[4/4.05] w-full overflow-hidden rounded-[16px] ${
                  member.img ? 'bg-[#f1f1f4]' : 'bg-ink'
                }`}
              >
                {member.img ? (
                  <img
                    src={member.img}
                    alt={`${member.name} — ${member.role} at Absolute Solutions (${member.location})`}
                    width={360}
                    height={365}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-white">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[28px] font-semibold tracking-tight text-white">
                      {initials}
                    </span>
                    <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-soft">
                      Absolute Solutions
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                <div>
                  <h3 className="text-[19px] font-semibold leading-tight text-ink">{name}</h3>
                  <p className="mt-1 line-clamp-1 text-[13px] text-ink/55">{role}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-ink/[0.08] pt-3">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-ink/60">
                    {isAr ? 'عرض الملف' : 'VIEW PROFILE'}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white transition-colors duration-200 group-hover/card:bg-brand">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </div>

            {/* ================= BACK FACE (Solid bg-ink, always in DOM for Google SEO) ================= */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 bg-ink p-5 text-white shadow-[0_18px_40px_-20px_rgba(10,10,11,0.45)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-white/75">
                    <MapPin size={11} className="text-brand-soft" />
                    <span>{location}</span>
                  </span>
                  <span className="font-mono text-[11px] text-white/40">#{member.num}</span>
                </div>

                <p className="mt-4 text-[20px] font-semibold leading-tight text-white">{name}</p>
                <p className="mt-1 text-[12.5px] font-medium text-brand-soft">{role}</p>
                {bio ? <p className="mt-3 text-[13px] leading-[1.68] text-white/75">{bio}</p> : null}

                <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    {isAr ? 'مجالات التركيز' : 'KEY PRACTICES'}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {member.projects.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[12.5px] text-white/85 transition-colors hover:border-brand/50 hover:bg-brand/15 hover:text-white"
                      >
                        <span className="truncate">{isAr ? p.arLabel : p.label}</span>
                        <ArrowUpRight size={13} className="shrink-0 text-brand-soft" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-3">
                <div className="flex items-center gap-2">
                  {member.email ? (
                    <a
                      href={`mailto:${member.email}`}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <Mail size={13} />
                    </a>
                  ) : null}
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`LinkedIn — ${member.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                        <path d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM5 10h3.8v11H5V10Zm6 0h3.6v1.5h.1c.5-1 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21H19v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21H11V10Z" />
                      </svg>
                    </a>
                  ) : null}
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/60 hover:text-white">
                  <RotateCcw size={12} />
                  <span>{isAr ? 'العودة' : 'Flip back'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function HangingRow({ members, isAr, flippedId, setFlippedId }) {
  return (
    <div className="relative hidden md:block">
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[-6px] h-11 w-full"
      >
        <path d="M 10 10 Q 600 40 1190 10" fill="none" stroke="rgba(10,10,11,0.16)" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {members.map((m) => (
          <HangingCard
            key={m.id}
            member={m}
            isAr={isAr}
            isFlipped={flippedId === m.id}
            onToggleFlip={() => setFlippedId((prev) => (prev === m.id ? null : m.id))}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Lightweight, lag-free Hanging Team gallery with pure CSS GPU transitions,
 * zero background gradients, mobile swipe carousel, and full Schema.org Person JSON-LD for Google SEO.
 */
export default function HangingTeam({ lang = 'en' }) {
  const isAr = lang === 'ar';
  const [flippedId, setFlippedId] = useState(null);
  const scrollerRef = useRef(null);

  const row1 = TEAM_MEMBERS.slice(0, 4);
  const row2 = TEAM_MEMBERS.slice(4);
  const teamLd = buildTeamJsonLd(isAr);

  const scrollMobile = (dir) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section
      id="our-team"
      dir={isAr ? 'rtl' : 'ltr'}
      className="relative overflow-x-clip bg-paper py-24 text-ink [contain:layout_style] sm:py-32"
    >
      {/* Person Structured Data (Schema.org) so Google indexes every leader & role */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamLd) }} />

      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(36px,5.2vw,66px)] font-medium leading-[1.03] tracking-[-0.03em] text-ink">
              {isAr ? (
                <>
                  تعرّف على الفريق <br />
                  <span className="text-brand">خلف كل إنجاز.</span>
                </>
              ) : (
                <>
                  Meet the people <br />
                  <span className="text-brand">behind the work.</span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-[360px]">
            <p className="text-[15px] leading-[1.68] text-ink/60">
              {isAr
                ? 'قيادات تنفيذية ومهندسون معماريون في الرياض ولاهور يعملون معاً لتسليم أنظمة موثوقة.'
                : 'Executive leadership, solution architects and engineering managers across Riyadh and Lahore.'}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink/55">
              <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
              <span>
                {isAr
                  ? `${String(TEAM_MEMBERS.length).padStart(2, '0')} قادة، فريق واحد`
                  : `${String(TEAM_MEMBERS.length).padStart(2, '0')} LEADERS, ONE TEAM`}
              </span>
            </p>
          </div>
        </div>

        {/* Desktop Suspended Gallery (2 balanced rows of 4) */}
        <div className="mt-14 space-y-12">
          <HangingRow members={row1} isAr={isAr} flippedId={flippedId} setFlippedId={setFlippedId} />
          <HangingRow members={row2} isAr={isAr} flippedId={flippedId} setFlippedId={setFlippedId} />
        </div>

        {/* Mobile Swipe Carousel (< md) */}
        <div className="mt-10 md:hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">
              {isAr ? 'اسحب البطاقات · اضغط للقلب' : 'Swipe cards · Tap to flip'}
            </span>
            <div className="flex items-center gap-1.5" dir="ltr">
              <button
                type="button"
                onClick={() => scrollMobile(-1)}
                aria-label="Previous team member"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollMobile(1)}
                aria-label="Next team member"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div
            ref={scrollerRef}
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TEAM_MEMBERS.map((m) => (
              <HangingCard
                key={m.id}
                member={m}
                isAr={isAr}
                isFlipped={flippedId === m.id}
                onToggleFlip={() => setFlippedId((prev) => (prev === m.id ? null : m.id))}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 hidden items-center justify-between border-t border-ink/[0.08] pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40 md:flex">
          <span>{isAr ? 'الأشخاص يصنعون الفرق' : 'THE PEOPLE MAKE THE WORK'}</span>
          <span>{isAr ? 'مرّر للتحريك · اضغط لقلب البطاقة' : 'HOVER TO SWING · CLICK TO FLIP'}</span>
        </div>
      </div>
    </section>
  );
}
