// Site-wide content shared by every page: contact details, offices, logos and social links.
// Navigation and service structure live in src/data/services.js.

export const SITE_URL = 'https://ab-sol.com';
export const WHATSAPP_NUMBER = '966508250090';
export const SALES_EMAIL = 'salesksa@ab-sol.net';
export const MAIN_PHONE = '+966 50 825 0090';
export const MAIN_PHONE_HREF = 'tel:+966508250090';

export const OFFICES = [
  {
    id: 'sa',
    img: '/images/about/riyadh-office.webp',
    country: 'Saudi Arabia',
    role: 'Headquarters: Riyadh',
    hq: true,
    isStaffedOffice: true,
    href: '/contact',
    address: '18th Floor, Al-Faisaliah Tower, Riyadh, Saudi Arabia.',
    email: 'salesksa@ab-sol.net',
    phone: '+966 50 825 0090',
    phoneHref: 'tel:+966508250090',
    mapQuery: 'Al Faisaliah Tower Riyadh Saudi Arabia',
  },
  {
    id: 'us',
    img: '/images/Venture X Naples (Tamiami Trail North).jpg',
    country: 'United States',
    role: 'USA Contact Office: Naples, FL',
    isStaffedOffice: false,
    href: '/contact',
    address: '4850 Tamiami Trail North, Suite 301, Naples, FL 34103, USA.',
    email: 'salesusa@ab-sol.net',
    phone: '+1 (470) 233-5507',
    phoneHref: 'tel:+14702335507',
    mapQuery: '4850 Tamiami Trail North Naples FL 34103',
  },
  {
    id: 'au',
    img: '/images/Australia Post (Parramatta CBD Post Office).jpg',
    country: 'Australia',
    role: 'Australia Contact Desk: Parramatta',
    isStaffedOffice: false,
    href: '/contact',
    address: 'Parcel Collect 10016 58835, 57-59 Macquarie Street, Parramatta NSW 2150, Australia.',
    email: 'salesaus@ab-sol.net',
    phone: '+61 2 8107 0923',
    phoneHref: 'tel:+61281070923',
    mapQuery: '57-59 Macquarie Street Parramatta NSW 2150 Australia',
  },
  {
    id: 'pk',
    img: '/images/Haly Tower.jpg',
    country: 'Pakistan',
    role: 'Engineering Center: Lahore',
    isStaffedOffice: true,
    href: '/contact',
    address: '902-B, Haly Tower, Block R, DHA Phase 6, Lahore, Pakistan.',
    email: 'salespk@ab-sol.net',
    phone: '+92 322 884 4013',
    phoneHref: 'tel:+923228844013',
    mapQuery: 'Haly Tower DHA Phase 6 Block R Lahore Pakistan',
  },
];

export const TRUST_LOGOS = [
  { name: 'IBM', img: '/images/IBM.png', fallback: 'IBM' },
  { name: 'HP', img: '/images/HP.png', fallback: 'HP' },
  { name: 'Fortinet', img: '/images/Fortinet.png', fallback: 'FORTINET' },
  { name: 'Oracle', img: '/images/Oracle.png', fallback: 'ORACLE' },
  { name: 'Imperva', img: '/images/Imperva.png', fallback: 'IMPERVA' },
  { name: 'Microrage', img: '/images/Microrage.png', fallback: 'MICRORAGE' },
  { name: 'Silver Peak', img: '/images/SilverPeak.png', fallback: 'SILVER PEAK' },
  { name: 'GFi', img: '/images/GFi.png', fallback: 'GFi' },
  { name: 'Array Networks', img: '/images/ArrayNetworks.png', fallback: 'ARRAY NETWORKS' },
  { name: 'Paragon', img: '/images/Paragon.svg', fallback: 'PARAGON' },
];

export const PARTNERS = [
  { name: 'AWS', img: '/images/Amazon_Web_Services_Logo.svg.webp' },
  { name: 'Microsoft', img: '/images/Microsoft engineering softwares.avif' },
  { name: 'Google Cloud', img: '/images/Google Cloud development.png' },
  { name: 'IBM', img: '/images/IBM.png' },
];

export const COMPLIANCE_CERTIFICATES_URL = '/compliance-certificates';

/** Google Tag Manager container, loaded on every page by both root layouts. */
export const GTM_ID = 'GTM-T5NRXK4X';

export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/absolue-solutions/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/absolutesolutions1' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/absolutesolutions1/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@AbsoluteSolutions1' },
  { id: 'x', label: 'X', href: 'https://x.com/absoleSolution' },
];
