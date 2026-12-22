// Registry of every indexable page: feeds sitemap.xml, llms.txt and llms-full.txt.
// Add a page here when you add a route.

import { PAGE_SEO } from './seo';
import { ASSESSMENT_HUB, ASSESSMENT_PAGES } from './assessment';
import { SOC_HUB, SOC_PAGES } from './soc';
import { RAPTOR_EYE } from './products';
import { TERMS, DISCLAIMER } from './legal';
import { HOME_FAQS } from './homepage';
import { ABOUT } from './about';
import { AR_HOME } from './arabic';

const page = (path, section, title, description, extra = {}) => ({ path, section, title, description, priority: 0.8, changeFrequency: 'monthly', ...extra });

const firstFaqs = (hub, pages) => [...hub.faqs, ...pages.map((p) => p.faqs[0])].filter((f, i, l) => f && l.findIndex((x) => x.q === f.q) === i);

export const EN_PAGES = [
  page('/', 'Company', PAGE_SEO['/'].metaTitle, PAGE_SEO['/'].metaDescription, { priority: 1, changeFrequency: 'weekly', ar: '/ar', faqs: HOME_FAQS }),

  // Cybersecurity Services
  page(ASSESSMENT_HUB.path, 'Cybersecurity Services', ASSESSMENT_HUB.metaTitle, ASSESSMENT_HUB.metaDescription, {
    priority: 0.95,
    faqs: firstFaqs(ASSESSMENT_HUB, ASSESSMENT_PAGES),
    covers: ASSESSMENT_PAGES.map((p) => `${p.navLabel}: ${p.overview} What we test: ${p.scope.join(', ')}.`),
  }),
  page(SOC_HUB.path, 'Cybersecurity Services', SOC_HUB.metaTitle, SOC_HUB.metaDescription, {
    priority: 0.95,
    faqs: firstFaqs(SOC_HUB, SOC_PAGES),
    covers: SOC_PAGES.map((p) => `${p.navLabel}: ${p.intro} Includes: ${p.covers.map((c) => c.title).join(', ')}.`),
  }),

  // Product
  page(RAPTOR_EYE.path, 'Product', RAPTOR_EYE.metaTitle, RAPTOR_EYE.metaDescription, {
    priority: 0.85,
    faqs: RAPTOR_EYE.faqs,
    covers: [...RAPTOR_EYE.capabilities.map((c) => `${c.title}: ${c.desc}`), 'Official website: https://www.raptoreye.net/'],
  }),

  // About Us
  page('/about', 'About Us', PAGE_SEO['/about'].metaTitle, PAGE_SEO['/about'].metaDescription, { priority: 0.7, ar: '/ar/about', faqs: ABOUT.faqs }),
  page('/compliance-certificates', 'About Us', 'ISO 27001 & ISO 9001 Compliance Certificates | AbSol', 'Verify Absolute Solutions ISO/IEC 27001:2022 Information Security and ISO 9001:2015 Quality Management certificates accredited by GIC / IAS (MSCB-108).', { priority: 0.6, ar: '/ar/compliance-certificates' }),
  page('/contact', 'About Us', 'Request a Consultation: VAPT, SOC & Cybersecurity | AbSol', 'Request a cybersecurity consultation: VAPT, SOC Management or the Raptor Eye platform.', { priority: 0.7, ar: '/ar/contact' }),
  page(TERMS.path, 'Legal', TERMS.metaTitle, TERMS.metaDescription, { priority: 0.3, changeFrequency: 'yearly' }),
  page(DISCLAIMER.path, 'Legal', DISCLAIMER.metaTitle, DISCLAIMER.metaDescription, { priority: 0.3, changeFrequency: 'yearly' }),
  page('/privacy-policy', 'Legal', 'Privacy Policy (PDPL, CCPA & APP) | AbSol', 'How Absolute Solutions collects, uses and protects enquiry and cookie data in alignment with Saudi PDPL, US CCPA and Australian Privacy Principles (APP).', { priority: 0.3, changeFrequency: 'yearly', ar: '/ar/privacy-policy' }),
];

export const AR_PAGES = [
  page('/ar', 'Arabic', AR_HOME.metaTitle, AR_HOME.metaDescription, { priority: 0.9, changeFrequency: 'weekly', en: '/', faqs: AR_HOME.faqs }),
  page('/ar/about', 'Arabic', 'من نحن: شركة أمن سيبراني بالرياض منذ 2003 | AbSol', 'أكثر من 23 عاماً في الأمن السيبراني واختبار الاختراق ومراكز العمليات الأمنية.', { priority: 0.6, en: '/about' }),
  page('/ar/contact', 'Arabic', 'تواصل معنا: المقر الرئيسي بالرياض | Absolute Solutions', 'اطلب استشارة لتقييم واختبار الأمن (VAPT) أو خدمات مركز العمليات الأمنية (SOC) أو الحوكمة والامتثال.', { priority: 0.6, en: '/contact' }),
  page('/ar/compliance-certificates', 'Arabic', 'شهادات الامتثال والاعتماد (ISO 27001 و ISO 9001) | AbSol', 'شهادة أمن المعلومات ISO/IEC 27001:2022 وشهادة الجودة ISO 9001:2015.', { priority: 0.5, en: '/compliance-certificates' }),
  page('/ar/privacy-policy', 'Arabic', 'سياسة الخصوصية وحماية البيانات (PDPL) | AbSol', 'كيف نحمي بيانات الاستفسارات وفق نظام حماية البيانات الشخصية السعودي (PDPL).', { priority: 0.3, changeFrequency: 'yearly', en: '/privacy-policy' }),
];

export const ALL_PAGES = [...EN_PAGES, ...AR_PAGES];
