// On-page SEO for the homepage and About page. Section pages
// keep their SEO next to their content (assessment.js, soc.js, cyber-services.js, cyber-solutions.js, industries.js, products.js).

export const PAGE_SEO = {
  '/': {
    focusKeyword: 'cybersecurity company in Riyadh',
    secondary: ['VAPT services Saudi Arabia', 'managed SOC Saudi Arabia', 'penetration testing Saudi Arabia', 'NCA ECC compliance'],
    metaTitle: 'Cybersecurity Company in Riyadh | Absolute Solutions',
    metaDescription:
      'Absolute Solutions is a cybersecurity company in Riyadh, founded in 2003: VAPT, 24/7 managed SOC and NCA ECC compliance services. ISO 27001 certified.',
  },
  '/about': {
    focusKeyword: 'cybersecurity company in Saudi Arabia',
    secondary: ['cybersecurity company Riyadh since 2003', 'ISO 27001 certified cybersecurity company', 'Raptor Eye SIEM SOAR'],
    metaTitle: 'About Absolute Solutions: Saudi Cybersecurity Company',
    metaDescription:
      'Absolute Solutions is an ISO 27001 certified cybersecurity company in Riyadh since 2003: VAPT, SOC services, GRC and the Raptor Eye platform.',
  },
};

export const seoFor = (path) => PAGE_SEO[path];
