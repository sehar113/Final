import React from 'react';
import { MapPin, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import ArabicNav from '../ui/ArabicNav';
import ArabicFooter from '../ui/ArabicFooter';
import ContactForm from '../ui/ContactForm';
import AnalyticsRegion from '../ui/AnalyticsRegion';
import LeadTrackLink from '../ui/LeadTrackLink';
import HeroBackdrop from '../ui/HeroBackdrop';
import { RevealSection } from '../ui/motion';
import { CONTAINER, BTN_PRIMARY, BTN_GREY, Eyebrow } from '../ui/primitives';
import { getRegion } from '../../data/regions';

const MARKET_COPY = {
  sa: {
    eyebrow: 'Riyadh Headquarters · Saudi Arabia',
    h1Prefix: 'Enterprise software, AI & cybersecurity',
    h1Highlight: 'in Saudi Arabia',
    intro:
      'Founded in Riyadh in 2003, Absolute Solutions delivers bilingual Arabic & English enterprise systems, ZATCA Phase 2 billing, NCA ECC-aligned cybersecurity and dedicated engineering across Riyadh, Jeddah, Dammam and Al Khobar.',
    stats: [
      { value: '2003', label: 'Founded & headquartered in Riyadh, KSA' },
      { value: '27', label: 'Enterprise software & IT solutions live in KSA' },
      { value: 'ISO', label: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified' },
      { value: '2 hrs', label: 'Riyadh sales & engineering response target' },
    ],
    servicesHeading: '27 enterprise solutions engineered for Saudi Arabia',
    servicesSub:
      'Browse by category or explore our flagship Arabic & English platforms — deployed on-premise in KSA or on Saudi-resident cloud.',
    proofTitle: 'Local delivery from King Abdullah Road, Riyadh',
    proofPoints: [
      'Permanent Riyadh headquarters staffed with bilingual solution architects and support engineers',
      'Designed to help Saudi banks, hospitals and enterprises align with ZATCA Phase 2, NCA ECC, SAMA and PDPL',
      'Direct Arabic & English documentation, on-site training and Sun–Thu AST support SLAs',
    ],
  },
  ar: {
    eyebrow: 'المقر الرئيسي بالرياض · المملكة العربية السعودية',
    h1Prefix: 'أنظمة مؤسسية، ذكاء اصطناعي وأمن سيبراني',
    h1Highlight: 'في السعودية',
    intro:
      'تأسست شركة Absolute Solutions في الرياض عام 2003 لتقديم الأنظمة المؤسسية باللغتين العربية والإنجليزية، الفوترة الإلكترونية (زاتكا المرحلة الثانية)، والأمن السيبراني للشركات والبنوك والمستشفيات في المملكة.',
    stats: [
      { value: '2003', label: 'تأسيس المقر الرئيسي في مدينة الرياض' },
      { value: '10+', label: 'أنظمة مؤسسية رئيسية باللغة العربية' },
      { value: 'ISO', label: 'اعتماد ISO/IEC 27001:2022 و ISO 9001:2015' },
      { value: 'ساعتان', label: 'سرعة الاستجابة خلال أوقات العمل الرسمية' },
    ],
    servicesHeading: 'الأنظمة والحلول المؤسسية المتاحة في المملكة',
    servicesSub:
      'اختر النظام المناسب لمؤسستك مع إمكانية الاستضافة داخل المملكة والتكامل مع أنظمة زاتكا وأبشر وSAP وOracle.',
    proofTitle: 'تنفيذ ودعم محلي من مكتبنا في الرياض',
    proofPoints: [
      'مقر رئيسي دائم في الرياض بطريق الملك عبدالله (مخرج 10) وفريق هندسي ثنائي اللغة',
      'أنظمة مصممة لمساعدة الجهات على التوافق مع زاتكا المرحلة الثانية، ضوابط NCA ECC، ساما ونظام حماية البيانات الشخصية',
      'تدريب ميداني وتوثيق كامل باللغة العربية ودعم فني خلال ساعات العمل السعودية',
    ],
  },
  pk: {
    eyebrow: 'Lahore Engineering Center · Pakistan',
    h1Prefix: 'Enterprise software, ERP & QA engineering',
    h1Highlight: 'in Pakistan',
    intro:
      'From our permanent engineering center in Haly Tower, DHA Phase 6, Lahore, Absolute Solutions builds multi-branch inventory, DMS, biometric attendance, FBR digital invoicing, Visage ERP, Raptor Eye cybersecurity and dedicated AI & QA teams across Pakistan.',
    stats: [
      { value: 'DHA 6', label: 'Permanent Lahore ODC in Haly Tower' },
      { value: '12', label: 'Core enterprise solutions tailored for Pakistan' },
      { value: 'PKR', label: 'Transparent PKR licensing & milestone billing' },
      { value: 'ISO', label: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified' },
    ],
    servicesHeading: '12 core software & engineering solutions in Pakistan',
    servicesSub:
      'Production-tested platforms built for Pakistani manufacturers, banks, hospital networks, distributors and exporters — backed by local Lahore delivery.',
    proofTitle: 'Permanent Lahore delivery hub serving Karachi, Lahore & Islamabad',
    proofPoints: [
      '54+ engineers, QA automation specialists and security architects operating from DHA Phase 6, Lahore',
      'Built to support FBR digital invoicing, SBP enterprise guidelines, ZKTeco/Hikvision hardware and multi-branch operations',
      'On-site deployment across Lahore, Karachi, Islamabad and Faisalabad with Mon–Sat PKT support',
    ],
  },
  us: {
    eyebrow: 'US Contact Office · Naples, Florida',
    h1Prefix: 'IBM Maximo, IBM MQ, AI & QA engineering',
    h1Highlight: 'for US enterprises',
    intro:
      'Through our US contact office in Naples, Florida and ISO 27001-certified global engineering centers, Absolute Solutions delivers specialized IBM Maximo (MAS), IBM MQ/WebSphere middleware, automated QA testing, AI engineering and Raptor Eye cybersecurity for North American organizations.',
    stats: [
      { value: '23+', label: 'Years of enterprise IBM & software delivery' },
      { value: '6', label: 'Specialized global niche practices for US clients' },
      { value: 'EST', label: 'Dedicated EST overlap hours & 24/7 P1 support' },
      { value: 'ISO', label: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified' },
    ],
    servicesHeading: 'Specialized engineering practices for US teams',
    servicesSub:
      'We focus in the United States where our engineering depth creates an immediate advantage — IBM Maximo & MQ middleware, dedicated QA automation, AI pods, Raptor Eye security and Visage ERP.',
    proofTitle: 'Hybrid US engagement backed by ISO-certified engineering',
    proofPoints: [
      'US point of contact in Naples, Florida (EST) with dedicated overlap hours for daily standups and sprint demos',
      'Senior IBM Maximo / MAS, IBM App Connect Enterprise (ACE) / MQ and ISTQB-certified QA engineers',
      'Transparent USD time-and-materials or dedicated monthly pod agreements with full IP ownership',
    ],
  },
  au: {
    eyebrow: 'Australia Contact Desk · Parramatta NSW',
    h1Prefix: 'IBM Middleware, QA, AI & enterprise engineering',
    h1Highlight: 'for Australia',
    intro:
      'Supporting Australian enterprises across Sydney, Melbourne, Brisbane and Perth with specialized IBM Maximo & IBM MQ/WebSphere managed services, QA test automation, dedicated AI engineering pods and cybersecurity delivery.',
    stats: [
      { value: 'AEST', label: 'Overlap engineering hours aligned to Sydney & Melbourne' },
      { value: '6', label: 'Focused global niche practices for Australian teams' },
      { value: '2 wks', label: 'Onboarding time for dedicated QA & IBM specialists' },
      { value: 'ISO', label: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified' },
    ],
    servicesHeading: 'Specialized engineering practices for Australian organizations',
    servicesSub:
      'Purpose-built delivery for Australian enterprises seeking senior IBM Maximo/MQ experts, QA automation pods, AI engineering and enterprise security without local hiring bottlenecks.',
    proofTitle: 'APAC-aligned engineering delivery & Australian Privacy Principles (APP)',
    proofPoints: [
      'Direct Australian contact desk (+61 2 8107 0923) with overlapping AEST/AEDT working hours',
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering processes designed to support Australian security frameworks',
      'Flexible AUD/USD dedicated team pods or fixed-scope migration engagements',
    ],
  },
};

export default function CountryHomePage({
  regionId,
  categories = [],
  services = [],
  guides = [],
}) {
  const region = getRegion(regionId);
  const copy = MARKET_COPY[regionId] || MARKET_COPY.sa;
  const isAr = region.dir === 'rtl';
  const waHref = `https://wa.me/${region.whatsapp}?text=${encodeURIComponent(region.whatsappText)}`;
  const aboutHref = isAr ? '/ar/about' : `/${region.slug}/about`;

  return (
    <div dir={region.dir} className="relative min-h-screen bg-ink text-white">
      <AnalyticsRegion
        contentGroup="country_home"
        marketRegion={region.id}
        serviceCategory="home"
        pageLanguage={region.locale}
      />
      {isAr ? (
        <ArabicNav contactHref="#contact" enHref="/saudi-arabia" />
      ) : (
        <SiteNav contactHref="#contact" regionId={region.id} />
      )}

      <main>
        {/* Hero */}
        <RevealSection className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <HeroBackdrop bgSrc={region.heroBg || '/images/bg-tower.webp'} />
          <div className={`${CONTAINER} relative z-10 text-center`}>
            <div className="reveal is-in">
              <Eyebrow>{copy.eyebrow}</Eyebrow>
            </div>
            <h1
              className="reveal is-in mx-auto mt-7 max-w-[1060px] text-[clamp(38px,6.4vw,94px)] font-medium leading-[1.04] text-white"
              style={{ '--d': '80ms' }}
            >
              {copy.h1Prefix} <span className="text-brand">{copy.h1Highlight}</span>
            </h1>
            <p
              className="reveal is-in mx-auto mt-7 max-w-[760px] text-[17px] leading-[1.75] text-white/75 sm:text-[18.5px]"
              style={{ '--d': '150ms' }}
            >
              {copy.intro}
            </p>

            <div className="reveal is-in mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '220ms' }}>
              {region.ctaMode === 'whatsapp' ? (
                <>
                  <LeadTrackLink
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    method="whatsapp_click"
                    regionId={region.id}
                    serviceName={`home:${region.id}`}
                    className={BTN_PRIMARY}
                  >
                    {region.primaryCtaLabel}
                  </LeadTrackLink>
                  <a href="#contact" className={BTN_GREY}>
                    {region.secondaryCtaLabel}
                  </a>
                  <a href={aboutHref} className={BTN_GREY}>
                    {isAr ? 'عن مكتب الرياض' : `About our ${region.shortLabel} office`}
                  </a>
                </>
              ) : (
                <>
                  <a href="#contact" className={BTN_PRIMARY}>
                    {region.primaryCtaLabel}
                  </a>
                  <a href={aboutHref} className={BTN_GREY}>
                    About our {region.shortLabel} team
                  </a>
                </>
              )}
              {regionId === 'sa' && (
                <a
                  href="/ar"
                  className="inline-flex h-12 items-center rounded-full border border-white/15 bg-white/[0.04] px-5 text-[14px] font-medium text-white hover:border-white/35"
                >
                  تصفح بالعربية
                </a>
              )}
            </div>

            <div className="mt-16 grid gap-3 text-start sm:grid-cols-2 lg:grid-cols-4">
              {copy.stats.map((st, i) => (
                <div
                  key={st.label}
                  className="reveal rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7"
                  style={{ '--d': `${i * 70}ms` }}
                >
                  <p className="text-[clamp(30px,3.6vw,48px)] font-medium leading-none tracking-[-0.03em] text-white">
                    {st.value}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/55">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Category Hubs (when active for SA / PK / AR) */}
        {categories.length > 0 && (
          <RevealSection className="bg-paper py-20 text-ink sm:py-24">
            <div className={CONTAINER}>
              <Eyebrow tone="light">{isAr ? 'مجالات الحلول' : 'Solution categories'}</Eyebrow>
              <h2 className="mt-5 text-[clamp(28px,3.6vw,46px)] font-medium leading-[1.12] text-ink">
                {isAr ? 'تصفح الأنظمة حسب القطاع' : `Explore by category ${region.inPhrase}`}
              </h2>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => (
                  <a
                    key={cat.href}
                    href={cat.href}
                    className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-ink/[0.08] bg-white p-7 transition-colors hover:border-brand/50"
                  >
                    <div>
                      <span className="text-[12px] font-semibold text-brand">
                        {isAr ? `${cat.count} أنظمة` : `${cat.count} solutions`}
                      </span>
                      <h3 className="mt-3 text-[21px] font-medium text-ink">{cat.name}</h3>
                      <p className="mt-2 line-clamp-3 text-[14.5px] leading-[1.7] text-ink/65">{cat.intro}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink group-hover:text-brand">
                      {isAr ? 'عرض القسم' : 'View category'}
                      {isAr ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Services List */}
        <RevealSection className="py-24 sm:py-32">
          <div className={CONTAINER}>
            <div className="max-w-[780px]">
              <Eyebrow>{isAr ? 'الأنظمة المتاحة' : 'Available solutions'}</Eyebrow>
              <h2 className="mt-5 text-[clamp(28px,3.8vw,50px)] font-medium leading-[1.12] text-white">
                {copy.servicesHeading}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-white/60">{copy.servicesSub}</p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 transition-colors hover:border-white/25"
                >
                  <div>
                    <p className="text-[12px] font-medium text-brand-soft">{s.categoryName}</p>
                    <h3 className="mt-3 text-[20px] font-medium leading-[1.28] text-white">{s.title}</h3>
                    <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-[1.7] text-white/55">{s.intro}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-white group-hover:text-brand-soft">
                    {isAr ? 'استكشف النظام' : 'Learn more'}
                    {isAr ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Local Presence & Lead Magnet */}
        <RevealSection className="bg-paper py-24 text-ink sm:py-32">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start`}>
            <div>
              <Eyebrow tone="light">{isAr ? 'حضورنا المحلي' : 'Delivery & presence'}</Eyebrow>
              <h2 className="mt-5 text-[clamp(28px,3.6vw,46px)] font-medium leading-[1.14] text-ink">
                {copy.proofTitle}
              </h2>
              <ul className="mt-7 space-y-3.5">
                {copy.proofPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[15.5px] leading-[1.7] text-ink/80">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-brand" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl border border-ink/10 bg-paper-2 p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                  {region.office?.name}
                </p>
                <p className="mt-2 flex items-start gap-2 text-[14.5px] leading-relaxed text-ink/75">
                  <MapPin size={16} className="mt-1 shrink-0 text-brand" />
                  <span>{region.office?.fullAddress}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-[14px] font-medium">
                  <a href={region.phoneHref} dir="ltr" className="text-ink hover:text-brand">
                    {region.phone}
                  </a>
                  <a href={`mailto:${region.email}`} dir="ltr" className="text-ink/75 hover:text-brand">
                    {region.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {region.leadMagnet && (
                <div className="rounded-[var(--radius-card)] bg-ink p-8 text-white">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
                    {isAr ? 'دليل مجاني' : 'Featured guide'}
                  </p>
                  <h3 className="mt-3 text-[23px] font-medium leading-[1.28] text-white">{region.leadMagnet.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-white/65">{region.leadMagnet.desc}</p>
                  <a href={region.leadMagnet.href} className={`${BTN_PRIMARY} mt-6`}>
                    {isAr ? 'اقرأ الدليل الآن' : 'Read the guide'}
                  </a>
                </div>
              )}

              {guides.length > 0 && (
                <div className="rounded-[var(--radius-card)] border border-ink/10 bg-white p-7">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                    {isAr ? 'أحدث الأدلة' : 'Latest resources'}
                  </p>
                  <ul className="mt-4 divide-y divide-ink/[0.08]">
                    {guides.slice(0, 3).map((g) => (
                      <li key={g.slug} className="py-3 first:pt-0 last:pb-0">
                        <a
                          href={isAr ? `/ar/guides/${g.slug}` : `/guides/${g.slug}`}
                          className="block text-[15px] font-medium text-ink hover:text-brand"
                        >
                          {g.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </RevealSection>

        {/* Contact */}
        <RevealSection id="contact" className="py-20 sm:py-28">
          <div className={CONTAINER}>
            <div className="grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
              <div>
                <Eyebrow>{isAr ? 'ابدأ مشروعك' : 'Start a conversation'}</Eyebrow>
                <h2 className="mt-6 text-[clamp(30px,4vw,54px)] font-medium leading-[1.08] text-white">
                  {isAr ? (
                    <>
                      تواصل مع فريق <span className="text-brand">الرياض</span> اليوم
                    </>
                  ) : (
                    <>
                      Talk to our <span className="text-brand">{region.name}</span> team
                    </>
                  )}
                </h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-white/60">{region.complianceNote}</p>
                <div className="mt-8 space-y-2 text-[15px]">
                  <a href={`mailto:${region.email}`} dir="ltr" className="inline-block text-white hover:text-brand-soft">
                    {region.email}
                  </a>
                  <br />
                  <a href={region.phoneHref} dir="ltr" className="inline-block text-white/75 hover:text-white">
                    {region.phone}
                  </a>
                </div>
              </div>
              <ContactForm
                regionId={region.id}
                subject={`${region.name} — project enquiry`}
                services={services.slice(0, 12).map((s) => s.title)}
              />
            </div>
          </div>
        </RevealSection>
      </main>

      {isAr ? <ArabicFooter contactHref="#contact" /> : <SiteFooter contactHref="#contact" regionId={region.id} />}
    </div>
  );
}
