// Five canonical solution categories matching breadcrumbs, URLs, and navigation.

export const CATEGORIES = [
  {
    slug: 'business-applications',
    name: 'Business Application Development',
    shortName: 'Business Applications',
    arName: 'تطوير تطبيقات الأعمال',
    eyebrow: 'Enterprise software',
    arEyebrow: 'تطبيقات المؤسسات',
    intro:
      'Production-proven business software — inventory control, bilingual document archiving, biometric time & attendance, procurement automation, IBM middleware and dedicated AI & QA engineering.',
    arIntro:
      'أنظمة أعمال موثوقة ومجربة في بيئات الإنتاج — إدارة المخزون، الأرشفة الإلكترونية باللغتين العربية والإنجليزية، الحضور والانصراف، وأتمتة المشتريات.',
  },
  {
    slug: 'banking-finance',
    name: 'Banking & Financial Solutions',
    shortName: 'Banking & Finance',
    arName: 'الحلول البنكية والمالية',
    eyebrow: 'Financial technology',
    arEyebrow: 'التقنية المالية والبنوك',
    intro:
      'Regulated banking and finance platforms engineered for accuracy, auditability and regulatory reporting — covering AML, e-invoicing & tax automation, IPO operations, cash-in-transit and master data.',
    arIntro:
      'منصات مالية وبنكية مصممة للدقة والامتثال التنظيمي — تشمل مكافحة غسل الأموال، الفوترة الإلكترونية والضريبة، وإدارة العمليات المالية.',
  },
  {
    slug: 'healthcare',
    name: 'Health Care Solutions',
    shortName: 'Healthcare Solutions',
    arName: 'حلول الرعاية الصحية',
    eyebrow: 'Clinical & hospital IT',
    arEyebrow: 'تقنية المستشفيات والرعاية الصحية',
    intro:
      'Clinical and hospital platforms built around patient safety and structured records — oncology treatment workflows, medical registries and end-to-end hospital information systems.',
    arIntro:
      'أنظمة متكاملة للمستشفيات والمراكز الطبية ترفع جودة الرعاية وتنظم السجلات الصحية الإلكترونية وسير العمل السريري.',
  },
  {
    slug: 'infrastructure',
    name: 'Hardware, Network & Infrastructure',
    shortName: 'IT Infrastructure',
    arName: 'البنية التحتية والشبكات',
    eyebrow: 'Enterprise infrastructure',
    arEyebrow: 'البنية التحتية المؤسسية',
    intro:
      'High-availability enterprise servers, storage systems and resilient network infrastructure engineered for mission-critical workloads and data residency.',
    arIntro:
      'خوادم مؤسسية وأنظمة تخزين وشبكات عالية التوافر مصممة لتشغيل الأنظمة الحساسة بأعلى مستويات الأمان.',
  },
  {
    slug: 'enterprise-solutions',
    name: 'Cybersecurity & Enterprise Platforms',
    shortName: 'Enterprise & Cyber',
    arName: 'الأمن السيبراني والمنصات المؤسسية',
    eyebrow: 'Security & ERP suites',
    arEyebrow: 'الأمن السيبراني وتخطيط الموارد',
    intro:
      'Flagship enterprise platforms including Raptor Eye cybersecurity (SIEM, SOAR & VAPT), Visage ERP, and structured case & legal management systems.',
    arIntro:
      'منصات مؤسسية رائدة تشمل منصة رابتور آي للأمن السيبراني واختبار الاختراق، نظام فيزاج لتخطيط موارد المؤسسات، وأنظمة إدارة القضايا.',
  },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

// Map legacy category display names from src/data/solutions/*.js to canonical category slugs.
export const CATEGORY_SLUG_BY_NAME = {
  'Business Application Development': 'business-applications',
  'Banking & Financial Solutions': 'banking-finance',
  'Health Care Solutions': 'healthcare',
  'Hardware Products': 'infrastructure',
  'Network & Infrastructure': 'infrastructure',
  'Other Solutions': 'enterprise-solutions',
};

export function categorySlugFor(categoryName) {
  return CATEGORY_SLUG_BY_NAME[categoryName] || 'enterprise-solutions';
}
