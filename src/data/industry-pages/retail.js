// /solutions/retail
export default {
  slug: 'retail',
  navLabel: 'Retail',
  quoteLabel: 'retail security',
  metaTitle: 'Retail & E-commerce Cybersecurity Services | AbSol',
  metaDescription: 'Retail cybersecurity for shops, chains and e-commerce: protect payments, customer accounts and stores, prepare for peak season and support PCI DSS work.',
  keywords: ['retail cybersecurity', 'e-commerce security', 'point of sale security', 'PCI DSS retail', 'online store security Saudi Arabia', 'payment page skimming'],
  eyebrow: 'Solutions · Retail & E-commerce',
  title: 'Retail cybersecurity',
  titleAccent: 'from till to checkout',
  lead: 'Every sale depends on systems that work and customers who trust them.',
  intro: 'We protect online shops, mobile apps, points of sale and warehouses, and we help you to be ready before the busiest days of the year.',
  hero: { kind: 'browser', title: 'Checkout page check', alt: 'Check of an online checkout page that finds an unknown script on the payment form', url: 'shop.example/checkout', heading: 'Payment details', lines: [{ k: 'Card number', v: '•••• 4821', masked: true }, { k: 'Known scripts', v: '11' }, { k: 'Unknown scripts', v: '1' }], notice: 'New script tried to read the card field', chips: ['Script blocked', 'Shop owner informed'] },
  what: {
    title: 'One brand, *many points of entry*',
    paragraphs: [
      'A modern retailer is a shop, a website, an app, a warehouse and a payment business at once. Each part has its own suppliers, and customers expect everything to work together.',
      'We look at the complete path of an order, from the first click to the delivery, and protect the places where money, personal data or stock can be lost.',
    ],
    points: [
      { title: 'Shops and chains', desc: 'Tills, Wi-Fi, cameras and stock systems.' }, { title: 'Online stores', desc: 'Websites, apps, accounts and payments.' }, { title: 'Marketplaces', desc: 'Sellers, buyers and partner APIs.' }, { title: 'Logistics', desc: 'Warehouses, scanners and delivery partners.' },
    ],
  },
  why: { title: 'What retailers *lose money to*', items: [
    { title: 'Card skimming online', desc: 'A few lines of hidden code on a payment page copy card details while the shop appears to work normally.' },
    { title: 'Stolen customer accounts', desc: 'Bots test passwords from other leaks and spend loyalty points or saved balances.' },
    { title: 'Outage in peak season', desc: 'An attack during Ramadan, White Friday or a national holiday sale can cost a large part of the yearly result.' },
  ] },
  features: { title: 'Protection for *every channel*', items: [
    { title: 'Safe online shop and app', desc: 'We test your shop the way a criminal would: prices, vouchers, accounts, payment steps and the interfaces behind them. We also watch the scripts that run on your payment page.', points: ['Tests of web, app and API', 'Control of scripts on payment pages', 'Protection from login bots'], link: { label: 'About VAPT', href: '/vapt' }, visual: { kind: 'alerts', title: 'Shop test results', items: [{ t: 'Price can be changed in the request', note: 'Checkout API', s: 'high', tag: 'Critical' }, { t: 'Voucher works more than once', note: 'Mobile app', s: 'med', tag: 'Medium' }, { t: 'Card data not stored', note: 'Payment provider used', s: 'ok', tag: 'Good' }] } },
    { title: 'Secure stores and warehouses', desc: 'Payment terminals, tills, cameras and guest Wi-Fi belong in separate networks. We design a standard for all locations and check that it is followed.', points: ['One security template for every branch', 'Unknown devices detected', 'Remote support with approval'], link: { label: 'About managed security services', href: '/cybersecurity-services/managed-security-services' }, visual: { kind: 'layers', title: 'Standard for each store', items: [{ t: 'Guest Wi-Fi', note: 'Internet only', s: 'info' }, { t: 'Cameras and screens', note: 'Own zone', s: 'ok' }, { t: 'Tills and stock', note: 'Head office only', s: 'ok' }, { t: 'Payment terminals', note: 'Payment provider only', s: 'high' }] } },
    { title: 'Monitoring for busy days', desc: 'Before a peak we agree on contacts, limits and emergency steps. During the sale our SOC watches logins, orders and systems together with your team.', points: ['Readiness check before the season', 'Alerts for unusual orders and refunds', 'Watch for fake shops using your brand'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'search', title: 'Login attempts per hour', query: 'shop:web event:login result:failed', bars: [8, 10, 9, 12, 11, 14, 82, 95, 40, 15, 12, 10], hotBars: [6, 7, 8], items: [{ t: 'Bot wave from 900 addresses', note: '18:00', s: 'high' }, { t: 'Extra check switched on', note: '18:06', s: 'ok' }, { t: 'Real customers not affected', note: '18:20', s: 'ok' }] } },
    { title: 'Staff accounts and ransomware defence', desc: 'Seasonal workers, shared tills and many branches make accounts hard to manage. We give each person a suitable level of access, protect every computer and make sure that shops can keep selling if head office is offline.', points: ['Quick start and automatic end for seasonal staff', 'Protection for tills, office and warehouse computers', 'Tested plan for selling without central systems'], link: { label: 'About ransomware protection', href: '/solutions/ransomware-protection' }, visual: { kind: 'flow', title: 'Keep the shops open', left: ['Head office', 'Branches', 'Warehouse', 'Web shop'], center: 'Response plan', does: ['Isolate', 'Restore'], right: ['Sell offline', 'Clean systems', 'Sync orders'], hot: 'Head office' } },
  ] },
  steps: { title: 'Ready *before the season*', items: [
    { title: 'Follow an order', desc: 'Map systems, partners and data.' }, { title: 'Test', desc: 'Shop, app, APIs and one sample store.' }, { title: 'Fix', desc: 'The most costly risks first.' }, { title: 'Prepare', desc: 'Season plan and staff training.' }, { title: 'Watch', desc: 'Monitoring and a review afterwards.' },
  ] },
  useCases: { title: 'What we *look after*', items: [
    { title: 'Checkout and payments', desc: 'No hidden scripts and no stored card data.' }, { title: 'Customer accounts', desc: 'Safer sign-in and reset steps.' }, { title: 'Loyalty points and gift cards', desc: 'Treated like money.' }, { title: 'Points of sale', desc: 'Tills and terminals in protected zones.' }, { title: 'Supplier portals', desc: 'Own accounts with limited access.' }, { title: 'Brand and domains', desc: 'Fake shops found and reported.' },
  ] },
  delivery: { title: 'Good *starting points*', text: 'We can test one channel first and add others when the season is over.', items: [
    { type: 'Service', title: 'VAPT', desc: 'Web, app, API and store network.', href: '/vapt' }, { type: 'Raptor Eye', title: 'SIEM and brand protection', desc: 'Watch systems and find fake websites.', href: '/services/raptor-eye' }, { type: 'Service', title: 'Compliance and GRC', desc: 'PCI DSS and PDPL preparation.', href: '/cybersecurity-services/governance-risk-compliance' }, { type: 'Solution', title: 'Small business security', desc: 'For single shops and young brands.', href: '/solutions/small-business' },
  ] },
  compliance: { title: 'Rules for *retailers*', items: [
    { title: 'PCI DSS 4.0.1', desc: 'For every business that accepts cards. It includes requirements for scripts on payment pages.' }, { title: 'PDPL', desc: 'Covers customer data, marketing consent and the reporting of breaches.' }, { title: 'E-Commerce Law', desc: 'Saudi rules for online shops, including protection of customer data.' },
  ] },
  faqs: [
    { q: 'We use a payment provider. Does PCI DSS still apply?', a: 'Yes, but the effort is usually much smaller. Your provider or acquiring bank can tell you which self-assessment form applies. We help you to complete it.' },
    { q: 'What is web skimming?', a: 'Attackers add hidden code to a shop, often through a third-party script. The code copies card details at the checkout. Script control and page monitoring help to detect it.' },
    { q: 'Our shop runs on a hosted platform. What is left for us to protect?', a: 'Administrator accounts, apps and plug-ins, connected systems, your domain and customer support. These are common ways into hosted shops.' },
    { q: 'When should we prepare for a sale season?', a: 'About two to three months earlier. That leaves time for a test, corrections and a retest before you stop making changes.' },
    { q: 'Can you find fake shops that use our name?', a: 'Yes. Raptor Eye includes brand protection that looks for lookalike domains and copied pages. We collect evidence and support takedown requests.' },
    { q: 'Can one plan cover all our branches?', a: 'Yes. We create a standard for networks, tills and staff rules, test it in one branch and then roll it out.' },
  ],
};
