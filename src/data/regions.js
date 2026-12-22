// Master regional configuration for Absolute Solutions multi-market architecture.
// Implements the Phase 1 strategy: Saudi-first (EN + AR), Pakistan core, Global niche,
// and US/AU office presence pages (with LocalBusiness strictly limited to permanently staffed offices).

export const REGIONS = {
  global: {
    id: 'global',
    slug: '',
    heroBg: '/images/bg-tower.webp',
    ogImage: '/images/og/og-global.jpg',
    locale: 'en',
    hreflang: 'x-default',
    dir: 'ltr',
    name: 'Global',
    shortLabel: 'Global',
    inPhrase: 'Worldwide',
    urlSuffix: '',
    isStaffedOffice: false,
    ctaMode: 'demo', // Book a demo (local timezone)
    primaryCtaLabel: 'Book a demo',
    secondaryCtaLabel: 'Request a proposal',
    responsePromise: 'Reply within 1 business day',
    consentText:
      'I agree that Absolute Solutions may contact me regarding this enquiry in line with our privacy notice (CCPA / APP aligned).',
    email: 'salesksa@ab-sol.net',
    phone: '+966 50 825 0090',
    phoneHref: 'tel:+966508250090',
    whatsapp: '966508250090',
    whatsappText: 'Hello Absolute Solutions, I would like to book a demo.',
    demoHref: '#contact',
    areaServed: ['SA', 'US', 'AU', 'GB', 'PK'],
    cities: ['Riyadh', 'Naples (FL)', 'Sydney', 'Lahore'],
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery, built to help enterprises align with regional security and regulatory requirements.',
    leadMagnet: {
      title: 'IBM Maximo & Enterprise Modernization Checklist',
      desc: 'Step-by-step migration timeline, risk checklist and team model guide for enterprise IT leaders.',
      href: '/vapt',
    },
  },

  sa: {
    id: 'sa',
    slug: 'saudi-arabia',
    heroBg: '/images/bg-tower.webp',
    ogImage: '/images/og/og-sa.jpg',
    locale: 'en-SA',
    hreflang: 'en-SA',
    dir: 'ltr',
    name: 'Saudi Arabia',
    shortLabel: 'KSA',
    inPhrase: 'in Saudi Arabia',
    urlSuffix: '-in-saudi-arabia',
    isStaffedOffice: true, // Permanent Riyadh HQ -> eligible for LocalBusiness & GBP
    ctaMode: 'whatsapp',
    primaryCtaLabel: 'Chat on WhatsApp',
    secondaryCtaLabel: 'Request a quote',
    responsePromise: 'Reply within 2 business hours (Sun-Thu)',
    consentText:
      'I agree to Absolute Solutions processing my enquiry in accordance with the Saudi Personal Data Protection Law (PDPL).',
    email: 'salesksa@ab-sol.net',
    phone: '+966 50 825 0090',
    phoneHref: 'tel:+966508250090',
    whatsapp: '966508250090',
    whatsappText: 'Hello Absolute Solutions Riyadh team, I would like to request a quote.',
    areaServed: ['SA'],
    cities: ['Riyadh', 'Jeddah', 'Dammam', 'Al Khobar'],
    office: {
      name: 'Absolute Solutions | Riyadh Headquarters',
      streetAddress: 'King Abdullah Road, Exit 10, P.O. Box 7021',
      postalCode: '12482',
      addressLocality: 'Riyadh',
      addressCountry: 'SA',
      fullAddress: 'King Abdullah Road, Exit 10, P.O. Box 7021, Code 12482, Riyadh, Saudi Arabia.',
      img: '/images/about/riyadh-office.webp',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified. Engineered to help Saudi organisations align with NCA ECC, SAMA CSF and PDPL requirements.',
    leadMagnet: {
      title: 'NCA ECC Controls Checklist',
      desc: 'Practical compliance guide covering e-invoicing integration and cybersecurity controls for Saudi organisations.',
      href: '/vapt',
    },
  },

  ar: {
    id: 'ar',
    slug: 'ar',
    heroBg: '/images/bg-tower.webp',
    ogImage: '/images/og/og-sa.jpg',
    locale: 'ar-SA',
    hreflang: 'ar-SA',
    dir: 'rtl',
    name: 'المملكة العربية السعودية',
    shortLabel: 'العربية',
    inPhrase: 'في السعودية',
    urlSuffix: '',
    isStaffedOffice: true,
    ctaMode: 'whatsapp',
    primaryCtaLabel: 'تواصل عبر واتساب',
    secondaryCtaLabel: 'اطلب عرض سعر',
    responsePromise: 'الرد خلال ساعتي عمل (الأحد إلى الخميس)',
    consentText:
      'أوافق على قيام شركة Absolute Solutions بالتواصل معي بخصوص هذا الطلب وفقاً لنظام حماية البيانات الشخصية السعودي (PDPL).',
    email: 'salesksa@ab-sol.net',
    phone: '+966 50 825 0090',
    phoneHref: 'tel:+966508250090',
    whatsapp: '966508250090',
    whatsappText: 'السلام عليكم فريق Absolute Solutions بالرياض، أرغب في الاستفسار وطلب عرض سعر.',
    areaServed: ['SA'],
    cities: ['الرياض', 'جدة', 'الدمام', 'الخبر'],
    office: {
      name: 'Absolute Solutions | المقر الرئيسي بالرياض',
      streetAddress: 'طريق الملك عبدالله، مخرج 10، ص.ب 7021',
      postalCode: '12482',
      addressLocality: 'الرياض',
      addressCountry: 'SA',
      fullAddress: 'طريق الملك عبدالله، مخرج 10، ص.ب 7021، الرمز البريدي 12482، الرياض، المملكة العربية السعودية.',
      img: '/images/about/riyadh-office.webp',
    },
    complianceNote:
      'معتمدون وفق ISO/IEC 27001:2022 و ISO 9001:2015، خدمات أمن سيبراني تساعد الجهات في السعودية على التوافق مع ضوابط الأمن السيبراني (NCA ECC)، وإطار ساما، ونظام حماية البيانات الشخصية.',
    leadMagnet: {
      title: 'دليل الامتثال لضوابط الأمن السيبراني الأساسية (NCA ECC)',
      desc: 'خطوات عملية لتقييم الجاهزية وسد الفجوات في ضوابط الهيئة الوطنية للأمن السيبراني.',
      href: '/ar',
    },
  },

  pk: {
    id: 'pk',
    slug: 'pakistan',
    heroBg: '/hero-images/hero-bg-towers/haly-tower.webp',
    ogImage: '/images/og/og-pk.jpg',
    locale: 'en-PK',
    hreflang: 'en-PK',
    dir: 'ltr',
    name: 'Pakistan',
    shortLabel: 'Pakistan',
    inPhrase: 'in Pakistan',
    urlSuffix: '-in-pakistan',
    isStaffedOffice: true, // Permanent Lahore ODC -> eligible for LocalBusiness & GBP
    ctaMode: 'whatsapp',
    primaryCtaLabel: 'Chat on WhatsApp',
    secondaryCtaLabel: 'Request a quote',
    responsePromise: 'Reply within 2 business hours (Mon-Sat)',
    consentText:
      'I agree that Absolute Solutions may contact me regarding this enquiry in accordance with our privacy policy.',
    email: 'salespk@ab-sol.net',
    phone: '+92 322 884 4013',
    phoneHref: 'tel:+923228844013',
    whatsapp: '923228844013',
    whatsappText: 'Hello Absolute Solutions Lahore team, I would like to discuss a software project.',
    areaServed: ['PK'],
    cities: ['Lahore', 'Karachi', 'Islamabad', 'Faisalabad'],
    office: {
      name: 'Absolute Solutions | Lahore Engineering Center',
      streetAddress: '902-B, Haly Tower, Block R, DHA Phase 6',
      postalCode: '54792',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
      fullAddress: '902-B, Haly Tower, Block R, DHA Phase 6, Lahore, Pakistan.',
      img: '/images/Haly Tower.jpg',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified Lahore engineering center, delivering VAPT, SOC engineering and cybersecurity services for clients across Pakistan and worldwide.',
    leadMagnet: {
      title: 'Offshore QA & Software Testing Cost Guide',
      desc: 'Rates, team models and ROI for outsourced QA and software testing.',
      href: '/vapt',
    },
  },

  us: {
    id: 'us',
    slug: 'usa',
    heroBg: '/hero-images/hero-bg-towers/tamiami-trail.webp',
    ogImage: '/images/og/og-us.jpg',
    locale: 'en-US',
    hreflang: 'en-US',
    dir: 'ltr',
    name: 'United States',
    shortLabel: 'USA',
    inPhrase: 'in the USA',
    urlSuffix: '-in-usa',
    isStaffedOffice: false, // Venture X serviced office -> NO LocalBusiness / GBP
    ctaMode: 'demo',
    primaryCtaLabel: 'Book a demo',
    secondaryCtaLabel: 'Request a proposal',
    responsePromise: 'Reply within 1 business day (EST)',
    consentText:
      'I agree that Absolute Solutions may contact me regarding this enquiry in line with our privacy notice (CCPA aligned).',
    email: 'salesusa@ab-sol.net',
    phone: '+1 (470) 233-5507',
    phoneHref: 'tel:+14702335507',
    whatsapp: '966508250090',
    whatsappText: 'Hello Absolute Solutions US team, I would like to book a technical demo.',
    demoHref: '#contact',
    areaServed: ['US'],
    cities: ['Naples (FL)', 'Miami', 'New York', 'Austin'],
    office: {
      name: 'Absolute Solutions | US Contact Office (Naples, FL)',
      streetAddress: '4850 Tamiami Trail North, Suite 301',
      postalCode: '34103',
      addressLocality: 'Naples, FL',
      addressCountry: 'US',
      fullAddress: '4850 Tamiami Trail North, Suite 301, Naples, FL 34103, USA.',
      img: '/images/Venture X Naples (Tamiami Trail North).jpg',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering teams supporting US enterprises on IBM Maximo, IBM MQ/WebSphere, QA automation and dedicated AI development.',
    leadMagnet: {
      title: 'IBM Maximo to MAS Migration & Offshore QA Guide',
      desc: 'Cost models, time-zone overlap patterns and technical checklists for US engineering leaders.',
      href: '/vapt',
    },
  },

  au: {
    id: 'au',
    slug: 'australia',
    heroBg: '/hero-images/hero-bg-towers/australia-post-parramatta.webp',
    ogImage: '/images/og/og-au.jpg',
    locale: 'en-AU',
    hreflang: 'en-AU',
    dir: 'ltr',
    name: 'Australia',
    shortLabel: 'Australia',
    inPhrase: 'in Australia',
    urlSuffix: '-in-australia',
    isStaffedOffice: false, // Parcel Collect postal address -> NO LocalBusiness / GBP
    ctaMode: 'demo',
    primaryCtaLabel: 'Book a demo',
    secondaryCtaLabel: 'Request a proposal',
    responsePromise: 'Reply within 1 business day (AEST)',
    consentText:
      'I agree that Absolute Solutions may contact me regarding this enquiry in line with the Australian Privacy Principles (APP).',
    email: 'salesaus@ab-sol.net',
    phone: '+61 2 8107 0923',
    phoneHref: 'tel:+61281070923',
    whatsapp: '966508250090',
    whatsappText: 'Hello Absolute Solutions Australia team, I would like to book a demo.',
    demoHref: '#contact',
    areaServed: ['AU'],
    cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'],
    office: {
      name: 'Absolute Solutions | Australia Contact Desk (Parramatta)',
      streetAddress: 'Parcel Collect 10016 58835, 57-59 Macquarie Street',
      postalCode: '2150',
      addressLocality: 'Parramatta NSW',
      addressCountry: 'AU',
      fullAddress: 'Parcel Collect 10016 58835, 57-59 Macquarie Street, Parramatta NSW 2150, Australia.',
      img: '/images/Australia Post (Parramatta CBD Post Office).jpg',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery teams supporting Australian organisations with IBM middleware, QA testing, AI engineering and cybersecurity.',
    leadMagnet: {
      title: 'Offshore QA & IBM Integration Guide for APAC Teams',
      desc: 'How Australian enterprises scale IBM Maximo, IBM MQ and automated testing with overlapping engineering hours.',
      href: '/vapt',
    },
  },
};

export const COUNTRY_SLUGS = ['saudi-arabia', 'pakistan', 'usa', 'australia'];

export const REGION_BY_SLUG = {
  'saudi-arabia': REGIONS.sa,
  pakistan: REGIONS.pk,
  usa: REGIONS.us,
  australia: REGIONS.au,
};

export function getRegion(id) {
  return REGIONS[id] || REGIONS.global;
}

export function getRegionBySlug(slug) {
  return REGION_BY_SLUG[slug] || null;
}
