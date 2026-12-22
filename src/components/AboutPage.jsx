'use client';

import React from 'react';
import { CheckCircle2, MapPin, Mail, Phone, Users } from 'lucide-react';
import { OFFICES } from '../data/site';
import { getRegion } from '../data/regions';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow, SectionHead, ArrowLink } from './ui/primitives';
import { RevealSection } from './ui/motion';
import ScrollTimeline from './ui/ScrollTimeline';
import ContactForm from './ui/ContactForm';
import AnalyticsRegion from './ui/AnalyticsRegion';
import CertificateGallery from './ui/CertificateGallery';
import HangingTeam from './ui/HangingTeam';

const STATS = [
  { value: '23+', label: 'Years delivering production software since 2003' },
  { value: '54+', label: 'Senior engineers, security specialists & architects' },
  { value: '375+', label: 'Enterprise projects delivered across 4 continents' },
  { value: 'ISO', label: '27001:2022 & 9001:2015 internationally certified' },
];

const LEADERSHIP_PRACTICES = [
  {
    role: 'Executive & Saudi Delivery Leadership',
    location: 'Riyadh Headquarters · KSA',
    focus: 'Enterprise account governance, Vision 2030 transformation roadmaps, banking & public-sector delivery.',
    credentials: '20+ years delivering regulated enterprise systems across Riyadh, Jeddah & Dammam',
  },
  {
    role: 'IBM Middleware & Enterprise Architecture Practice',
    location: 'Riyadh & Lahore',
    focus: 'IBM Maximo (MAS 8/9), IBM MQ / App Connect Enterprise (ACE), SAP/Oracle ERP integration & high-availability architecture.',
    credentials: 'Dedicated L2/L3 architects supporting 24/7 mission-critical workloads',
  },
  {
    role: 'Cybersecurity & ISO 27001 Governance Practice',
    location: 'Riyadh & Global',
    focus: 'Raptor Eye SIEM/SOAR operations, VAPT assessments, and helping enterprises align with NCA ECC, SAMA & PDPL controls.',
    credentials: 'ISO/IEC 27001:2022 audited information security controls',
  },
  {
    role: 'Engineering & QA Delivery Center',
    location: 'Haly Tower, DHA Phase 6 · Lahore',
    focus: 'Dedicated AI engineering pods, ISTQB-aligned QA automation, full-stack product engineering & DevOps.',
    credentials: 'ISO 9001:2015 certified QA & software delivery lifecycle',
  },
];

const PILLARS = [
  {
    num: '01',
    title: 'Custom Software & Enterprise Applications',
    desc: 'End-to-end engineering of banking platforms, ERP modules, document management, inventory control, healthcare systems and custom web & mobile apps built for long-term scale.',
    tags: ['Banking & AML', 'ERP & DMS', 'Inventory & HR', 'Arabic & English UI'],
  },
  {
    num: '02',
    title: 'Cybersecurity, VAPT & Regulatory Readiness',
    desc: 'Comprehensive VAPT, virtual CISO advisory, NCA ECC / CCC readiness support and 24/7 threat detection powered by Raptor Eye — our own SIEM, SOAR and threat intelligence platform.',
    tags: ['Raptor Eye SIEM/SOAR', 'VAPT Services', 'NCA ECC Support', 'CISO Advisory'],
  },
  {
    num: '03',
    title: 'AI Agents, Data & Cloud Engineering',
    desc: 'Production AI agents, generative AI workflows, SQL data warehousing, cloud migration across AWS, Azure and GCP, and modern DevOps pipelines engineered for enterprise governance.',
    tags: ['AI Agents & LLMs', 'AWS / Azure / GCP', 'Data Warehousing', 'DevOps & MLOps'],
  },
  {
    num: '04',
    title: 'Dedicated Nearshore & Offshore Teams',
    desc: 'Scale your engineering, QA testing, IBM WebSphere/MQ and Maximo teams within two weeks through our Riyadh headquarters and Lahore engineering center.',
    tags: ['Staff Augmentation', 'IBM Maximo & MQ', 'QA Automation', '24/7 Support'],
  },
];

const JOURNEY_STEPS = [
  {
    label: '01 / FOUNDATIONS · RIYADH',
    title: 'Founded in Riyadh',
    description:
      'Absolute Solutions began in Riyadh with a simple promise: build business software that works reliably in production, tailored for Arabic- and English-speaking teams across Saudi Arabia.',
    bigText: '2003',
    bg: '#f4f4f6',
    text: '#0a0a0b',
    accent: '#85130A',
    tone: 'light',
  },
  {
    label: '02 / BANKING & FINANCE',
    title: 'Trusted by banks & financial institutions',
    description:
      'Expanded into regulated financial technology — delivering anti-money laundering (AML), IPO management, regulatory reporting, billing & VAT and customer master data platforms.',
    bigText: '2009',
    bg: '#141418',
    text: '#ffffff',
    accent: '#85130A',
    tone: 'dark',
  },
  {
    label: '03 / CYBERSECURITY & RAPTOR EYE',
    title: 'Cybersecurity becomes core',
    description:
      'Launched dedicated VAPT, CISO advisory and NCA ECC readiness programs, anchored by Raptor Eye — our integrated SIEM, SOAR and threat intelligence platform.',
    bigText: '2015',
    bg: '#85130A',
    text: '#ffffff',
    accent: '#ffffff',
    tone: 'dark',
  },
  {
    label: '04 / GLOBAL DELIVERY',
    title: 'Global delivery, local presence',
    description:
      'Established our permanent Lahore engineering center in DHA Phase 6 alongside international contact offices in Naples (USA) and Parramatta (Australia) supporting global clients.',
    bigText: '2021',
    bg: '#ebe7df',
    text: '#0a0a0b',
    accent: '#85130A',
    tone: 'light',
  },
  {
    label: '05 / AI, CLOUD & VISION 2030',
    title: 'AI, cloud & Vision 2030',
    description:
      'Today we accelerate Saudi Vision 2030 transformation and global enterprise modernization with AI engineering, IBM Maximo/MQ specialists, QA automation and ISO 27001:2022 & ISO 9001:2015 certified delivery.',
    bigText: 'TODAY',
    bg: '#0f1014',
    text: '#ffffff',
    accent: '#85130A',
    tone: 'dark',
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Our Mission',
    text: 'To engineer secure, scalable and intelligent software that solves real business problems — and to stay accountable for how it performs long after launch.',
  },
  {
    num: '02',
    title: 'Our Vision',
    text: 'To be the most trusted technology partner in Saudi Arabia and beyond, known for engineering discipline, cybersecurity leadership and measurable AI outcomes.',
  },
  {
    num: '03',
    title: 'Our Values',
    text: 'Integrity in every line of code. Security by design. Transparent communication. Long-term client partnerships over short-term wins.',
  },
];

const PRODUCTS = [
  { label: 'Inventory Management (KSA)', href: '/business-applications/inventory-management-system-in-saudi-arabia' },
  { label: 'Document Management (KSA)', href: '/business-applications/document-management-system-in-saudi-arabia' },
  { label: 'Time & Attendance (KSA)', href: '/business-applications/time-attendance-system-in-saudi-arabia' },
  { label: 'Procurement Automation (KSA)', href: '/business-applications/procurement-automation-in-saudi-arabia' },
  { label: 'IBM Maximo Managed Services', href: '/business-applications/maximo-outsourcing' },
  { label: 'IBM MQ & Message Brokers', href: '/business-applications/ibm-websphere-message-broker' },
  { label: 'Raptor Eye Cybersecurity', href: '/enterprise-solutions/raptor-eye-cybersecurity' },
  { label: 'Visage (ERP)', href: '/enterprise-solutions/visage-erp' },
];

export default function AboutPage({ regionId = 'global' }) {
  const region = getRegion(regionId);
  const homeHref = region.slug ? `/${region.slug}` : '/';
  const homeLabel = region.slug ? region.name : 'Home';
  const waHref = `https://wa.me/${region.whatsapp}?text=${encodeURIComponent(region.whatsappText)}`;

  return (
    <div className="bg-ink text-white">
      <AnalyticsRegion
        contentGroup="about"
        marketRegion={region.id}
        serviceCategory="company"
        pageLanguage={region.locale}
      />

      {/* Hero */}
      <RevealSection className="spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className={`${CONTAINER} relative text-center`}>
          <nav aria-label="Breadcrumb" className="reveal mb-8 text-[13px] text-white/45">
            <a href={homeHref} className="hover:text-white">
              {homeLabel}
            </a>
            <span className="mx-2">/</span>
            <span className="text-white/75">About Us</span>
          </nav>

          <div className="reveal">
            <Eyebrow>
              {region.id === 'global' ? 'IT company in Riyadh · since 2003' : `Absolute Solutions · ${region.name}`}
            </Eyebrow>
          </div>
          <h1
            className="reveal mx-auto mt-7 max-w-[1060px] text-[clamp(42px,7.2vw,108px)] font-medium leading-[0.98] text-white"
            style={{ '--d': '80ms' }}
          >
            Engineering trust in <span className="text-brand">technology</span> since 2003
          </h1>
          <p
            className="reveal mx-auto mt-7 max-w-[740px] text-[17px] leading-[1.68] text-white/60 sm:text-[19px]"
            style={{ '--d': '160ms' }}
          >
            Absolute Solutions is an ISO/IEC 27001:2022 and ISO 9001:2015 certified software engineering, AI, IBM middleware
            and cybersecurity partner headquartered in Riyadh with a permanent Lahore engineering center and regional contact
            offices serving clients in {region.id === 'global' ? 'Saudi Arabia, Pakistan, the USA and Australia' : region.name}.
          </p>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '240ms' }}>
            <a href="#contact" className={BTN_PRIMARY}>
              Start a conversation
            </a>
            <a href="#compliance-certificates" className={BTN_GREY}>
              View ISO certifications
            </a>
          </div>

          <div className="mt-16 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((st, i) => (
              <div
                key={st.label}
                className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
                style={{ '--d': `${i * 80}ms` }}
              >
                <p className="text-[clamp(36px,4vw,54px)] font-medium leading-none tracking-[-0.04em] text-white">
                  {st.value}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/55">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Who We Are */}
      <RevealSection className="bg-paper py-24 text-ink sm:py-32">
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16`}>
          <div>
            <div className="reveal">
              <Eyebrow tone="light">Who we are</Eyebrow>
            </div>
            <h2 className="reveal mt-7 text-[clamp(32px,4.2vw,56px)] font-medium leading-[1.04]" style={{ '--d': '80ms' }}>
              Two decades of building software that runs in <span className="text-brand">production</span>
            </h2>
            <div className="reveal mt-6 space-y-4 text-[16.5px] leading-[1.75] text-ink/70" style={{ '--d': '160ms' }}>
              <p>
                Founded in Riyadh in 2003, Absolute Solutions combines deep enterprise engineering with local regulatory
                understanding across Saudi Arabia and Pakistan — alongside specialized global practices in IBM Maximo, IBM MQ,
                QA automation and AI engineering.
              </p>
              <p>
                From banking AML &amp; ZATCA Phase 2 billing platforms to hospital registries, multi-warehouse inventory
                control and NCA ECC readiness support, our teams stay accountable long after go-live.
              </p>
            </div>
            <ul className="reveal mt-7 space-y-2.5" style={{ '--d': '220ms' }}>
              {[
                'Permanent Riyadh headquarters & Lahore DHA Phase 6 engineering center',
                'Bilingual Arabic & English enterprise platforms supporting Vision 2030',
                'ISO/IEC 27001:2022 & ISO 9001:2015 audited security and quality processes',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[15.5px] text-ink/85">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-paper-2" style={{ '--d': '180ms' }}>
            <img
              src={region.office?.img || '/images/about/riyadh-office.webp'}
              alt={region.office?.name || 'Absolute Solutions Riyadh Headquarters'}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="grid grid-cols-2 divide-x divide-ink/10 border-t border-ink/10 bg-white p-5">
              <div className="pr-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                  {region.office ? `${region.shortLabel} Presence` : 'Headquarters'}
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink">
                  {region.office?.addressLocality || 'Riyadh, Saudi Arabia'}
                </p>
              </div>
              <div className="pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">Established</p>
                <p className="mt-1 text-[15px] font-medium text-ink">2003 · 23+ Years</p>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Suspended Interactive Leadership Team Gallery */}
      <HangingTeam lang="en" />

      {/* Leadership & Delivery Teams (E-E-A-T Trust Section) */}
      <RevealSection className="py-24 sm:py-32">
        <div className={CONTAINER}>
          <SectionHead
            eyebrow="Leadership & engineering teams"
            title={
              <>
                Accountable senior practices across <span className="text-brand">Riyadh &amp; Lahore</span>
              </>
            }
            sub="Every engagement is led by a dedicated solution architect and delivery manager — backed by 54+ engineers across our permanent offices."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {LEADERSHIP_PRACTICES.map((lead, i) => (
              <article
                key={lead.role}
                className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8"
                style={{ '--d': `${(i % 2) * 80}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Users size={18} />
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/65">
                    {lead.location}
                  </span>
                </div>
                <h3 className="mt-5 text-[22px] font-medium text-white">{lead.role}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-white/60">{lead.focus}</p>
                <p className="mt-4 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-brand-soft">
                  {lead.credentials}
                </p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Core Capabilities */}
      <RevealSection className="pb-24 sm:pb-32">
        <div className={CONTAINER}>
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                Four core pillars of <span className="text-brand">enterprise delivery</span>
              </>
            }
            sub="One accountable partner covering software engineering, cybersecurity, AI & cloud and dedicated technical teams."
          />

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <article
                key={p.num}
                className="reveal flex flex-col rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8 transition-colors duration-300 hover:border-white/20 sm:p-10"
                style={{ '--d': `${(i % 2) * 100}ms` }}
              >
                <span className="text-[13px] font-medium text-brand-soft">{p.num}</span>
                <h3 className="mt-4 text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.15] text-white">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15.5px] leading-[1.7] text-white/60">{p.desc}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/75">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="reveal mt-10 rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">Flagship product suite</p>
              <ArrowLink href="/saudi-arabia">Explore Saudi Arabia solutions</ArrowLink>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {PRODUCTS.map((pr) => (
                <a
                  key={pr.href}
                  href={pr.href}
                  className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[13.5px] font-medium text-white/80 transition-colors hover:border-brand/60 hover:bg-brand/15 hover:text-white"
                >
                  {pr.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Journey Timeline */}
      <section aria-labelledby="ab-journey-title" className="relative bg-ink pt-16 sm:pt-24">
        <div className={`${CONTAINER} pb-10 sm:pb-14`}>
          <SectionHead
            eyebrow="Our journey"
            title={
              <>
                From a Riyadh software house to a <span className="text-brand">global partner</span>
              </>
            }
          />
        </div>
        <ScrollTimeline steps={JOURNEY_STEPS} frameBg="#0a0a0b" />
      </section>

      {/* Mission / Vision / Values */}
      <RevealSection className="bg-paper py-24 text-ink sm:py-32">
        <div className={CONTAINER}>
          <SectionHead tone="light" eyebrow="What drives us" title="Mission, vision & values" size="md" />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <article
                key={v.num}
                className="reveal rounded-[var(--radius-card)] bg-paper-2 p-8 sm:p-9"
                style={{ '--d': `${i * 90}ms` }}
              >
                <span className="text-[13px] font-semibold text-brand">{v.num}</span>
                <h3 className="mt-4 text-[24px] font-medium text-ink">{v.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-ink/70">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Compliance & Certificates */}
      <RevealSection id="compliance-certificates" className="py-24 sm:py-32">
        <div className={CONTAINER}>
          <SectionHead
            eyebrow="Verified certifications"
            title={
              <>
                Internationally <span className="text-brand">certified</span> security &amp; quality
              </>
            }
            sub="Independent ISO certifications validate how we protect client data and deliver reliable software at scale."
          />
          <div className="mt-14">
            <CertificateGallery lang="en" tone="dark" />
          </div>
        </div>
      </RevealSection>

      {/* Global Offices */}
      <RevealSection className="bg-paper py-24 text-ink sm:py-32">
        <div className={CONTAINER}>
          <SectionHead tone="light" eyebrow="Global presence" title="Four offices across four time zones" size="md" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((o, i) => (
              <article
                key={o.country}
                className="reveal overflow-hidden rounded-[var(--radius-card)] border border-ink/[0.08] bg-white"
                style={{ '--d': `${i * 80}ms` }}
              >
                <div className="relative h-40 overflow-hidden bg-paper-2">
                  <img
                    src={o.img}
                    alt={o.role}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  {o.hq && (
                    <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[11px] font-medium text-white">
                      Headquarters
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <a href={o.href} className="text-[18px] font-medium text-ink hover:text-brand">
                    {o.country}
                  </a>
                  <p className="mt-1 text-[13px] font-medium text-brand">{o.role}</p>
                  <p className="mt-3 flex items-start gap-2 text-[13.5px] leading-relaxed text-ink/65">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-ink/40" />
                    <span>{o.address}</span>
                  </p>
                  <a href={o.phoneHref} className="mt-3 block text-[13.5px] font-medium text-ink hover:text-brand">
                    {o.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Contact */}
      <RevealSection id="contact" className="py-24 sm:py-32">
        <div className={CONTAINER}>
          <div className="grid gap-12 rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
            <div>
              <Eyebrow>Get in touch</Eyebrow>
              <h2 className="mt-6 text-[clamp(30px,3.8vw,50px)] font-medium leading-[1.06] text-white">
                Ready to discuss your next <span className="text-brand">project?</span>
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-white/60">
                Tell us what you are building or securing. Our {region.name} team will reply promptly with a scoped plan.
              </p>
              <div className="mt-8 space-y-3 text-[15px]">
                <a href={`mailto:${region.email}`} className="flex items-center gap-3 text-white hover:text-brand-soft">
                  <Mail size={16} className="text-brand" />
                  <span>{region.email}</span>
                </a>
                <a href={region.phoneHref} className="flex items-center gap-3 text-white/75 hover:text-white">
                  <Phone size={16} className="text-brand" />
                  <span>{region.phone}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pt-2 text-[14px] font-medium text-brand-soft hover:text-white"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
            <ContactForm regionId={region.id} subject={`About Page Enquiry (${region.shortLabel})`} />
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
