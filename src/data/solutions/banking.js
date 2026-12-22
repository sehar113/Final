// Banking & Financial Solutions pages.
// Content is based on the current pages at ab-sol.net — keep figures in line with what the company can stand behind.

const CATEGORY = 'Banking & Financial Solutions';

export const BANKING = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'anti-money',
    category: CATEGORY,
    navLabel: 'Anti-Money Laundering Application',
    eyebrow: 'Compliance & RegTech',
    title: 'Anti-Money Laundering Software',
    highlight: 'Anti-Money Laundering',
    intro:
      'A complete AML compliance solution for financial institutions real-time transaction monitoring, KYC automation, sanctions screening and regulatory reporting to detect and prevent financial crime.',
    metaTitle: 'Anti-Money Laundering (AML) Software | Absolute Solutions',
    metaDescription:
      'AML software for banks: real-time transaction monitoring, KYC and EDD, sanctions and PEP screening, SAR reporting and case management. SAMA-aligned.',
    keywords:
      'anti-money laundering software, AML software Saudi Arabia, transaction monitoring system, KYC automation, sanctions screening, PEP screening, SAR reporting, SAMA AML compliance',
    badges: ['Transaction monitoring', 'KYC & EDD', 'Sanctions & PEP screening', 'SAR generation', 'Case management'],
    stats: [
      { value: 'Real-time', label: 'Transaction monitoring' },
      { value: '1000+', label: 'Global watchlists screened' },
      { value: '60%', label: 'Less investigation time' },
      { value: '6', label: 'Compliance frameworks supported' },
    ],
    overview: {
      heading: 'Detect, prevent and report money laundering — in one platform',
      paragraphs: [
        'Our Anti-Money Laundering application helps banks and regulated entities detect, prevent and report money laundering using advanced analytics and machine learning.',
        'It brings together real-time transaction monitoring, customer due diligence, sanctions screening and automated regulatory reporting, with configurable rule engines and risk scoring models that adapt as threats and regulations change.',
      ],
      glance: [
        'Real-time scanning of transactions across all channels',
        'Automated KYC, Enhanced Due Diligence, PEP and UBO tracking',
        'Screening against UN, OFAC, EU and local sanctions lists',
        'Automated SAR and CTR generation with full audit trail',
        'Investigation workflow for compliance teams',
      ],
    },
    featuresHeading: 'Key AML capabilities',
    features: [
      { title: 'Transaction Monitoring', desc: 'Real-time monitoring of financial transactions for suspicious activity and patterns.', tags: ['Real-time analysis', 'Pattern detection', 'Threshold alerts', 'Behavioural analytics'] },
      { title: 'Customer Due Diligence', desc: 'KYC and customer verification, with ongoing monitoring throughout the relationship.', tags: ['KYC automation', 'Identity verification', 'Risk profiling', 'Ongoing monitoring'] },
      { title: 'Risk Assessment', desc: 'Automated risk scoring and categorisation of customers and transactions.', tags: ['Risk scoring', 'Customer rating', 'Transaction risk', 'Dynamic profiling'] },
      { title: 'Regulatory Reporting', desc: 'Automated SAR and compliance reports for regulators, with a complete audit trail.', tags: ['SAR generation', 'Regulatory reports', 'Audit trail', 'Compliance dashboard'] },
      { title: 'Sanctions Screening', desc: 'Real-time screening against global sanctions lists and watchlists.', tags: ['UN sanctions', 'OFAC lists', 'EU sanctions', 'PEP screening'] },
      { title: 'Case Management', desc: 'An end-to-end investigation workflow for compliance teams.', tags: ['Investigation workflow', 'Evidence collection', 'Case tracking', 'Resolution management'] },
    ],
    flow: {
      heading: 'From alert to regulator',
      steps: [
        { title: 'Onboard & screen', desc: 'KYC, PEP and sanctions checks at onboarding.' },
        { title: 'Score risk', desc: 'Customers and transactions risk-rated automatically.' },
        { title: 'Monitor', desc: 'Every transaction scanned in real time.' },
        { title: 'Investigate', desc: 'Alerts become cases with evidence and history.' },
        { title: 'Report', desc: 'SAR and CTR generated in the regulator’s format.' },
      ],
    },
    details: {
      heading: 'Compliance modules',
      groups: [
        { title: 'Transaction monitoring engine', items: ['Real-time transaction scanning', 'Configurable rule engine for custom detection scenarios', 'Machine learning models for anomaly detection', 'Threshold-based alerts with dynamic adjustment', 'Pattern recognition for structuring and smurfing', 'Cross-channel transaction monitoring'] },
        { title: 'KYC & customer due diligence', items: ['Automated identity verification with document validation', 'Enhanced Due Diligence (EDD) for high-risk customers', 'Politically Exposed Person (PEP) identification', 'Ultimate Beneficial Ownership (UBO) tracking', 'Periodic KYC review automation', 'Customer risk scoring and segmentation'] },
        { title: 'Regulatory reporting & compliance', items: ['Automated Suspicious Activity Report (SAR) generation', 'Currency Transaction Report (CTR) filing', 'Reports in the required formats (XML, PDF)', 'Compliance calendar with filing deadlines', 'Audit trail with complete investigation history', 'Regulatory change management and updates'] },
        { title: 'Sanctions & watchlist screening', items: ['Real-time screening against global watchlists', 'Fuzzy name matching', 'Batch screening for periodic customer reviews', 'Automated alerts on sanctions matches', 'OFAC, UN, EU and local sanctions coverage', 'Aligned with SAMA and NCA requirements in Saudi Arabia'] },
      ],
    },
    benefits: [
      { title: 'Regulatory compliance', desc: 'Built to meet FATF, Basel, SAMA and NCA requirements.' },
      { title: 'Risk reduction', desc: 'Advanced detection and prevention of financial crime.' },
      { title: 'Operational efficiency', desc: 'Automates manual compliance work and cuts investigation time by up to 60%.' },
      { title: 'Real-time protection', desc: 'Instant alerts and continuous monitoring, not month-end reviews.' },
    ],
    industries: ['Banks', 'Fintech companies', 'Financial institutions', 'Insurance companies', 'Money exchangers'],
    integrations: ['Core banking systems', 'Payment channels', 'Global watchlists', 'XML & PDF regulatory formats'],
    standards: ['FATF', 'Basel Committee', 'EU directives', 'SAMA', 'KSA NCA', 'MENAFATF'],
    faqs: [
      { q: 'What does AML software do?', a: 'It monitors customer transactions for suspicious behaviour, verifies and risk-scores customers (KYC), screens names against sanctions and PEP lists, supports investigations and generates the reports regulators require, such as SARs.' },
      { q: 'Is the system aligned with SAMA requirements?', a: 'Yes. The application is built around SAMA and NCA requirements in Saudi Arabia, alongside FATF, Basel and MENAFATF guidance, with sanctions coverage that includes local lists.' },
      { q: 'Can we define our own detection rules?', a: 'Yes. A configurable rule engine lets your compliance team build custom scenarios, alongside machine learning models for anomaly detection and pattern recognition for structuring and smurfing.' },
      { q: 'How does sanctions screening handle spelling differences?', a: 'Screening uses fuzzy name matching, so transliterated or misspelled names — common with Arabic names — are still caught, both in real time and in batch reviews.' },
      { q: 'Does it support Enhanced Due Diligence?', a: 'Yes. High-risk customers are routed to EDD, and the system tracks PEP status and ultimate beneficial ownership, with periodic KYC reviews automated.' },
    ],
    related: ['customer-account-master-data', 'federal-reporting', 'raptor-eye'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'auction-bidding',
    category: CATEGORY,
    navLabel: 'Auction & Bidding',
    eyebrow: 'E-commerce & financial solutions',
    title: 'Online Auction & Bidding System',
    highlight: 'Auction',
    intro:
      'A web-based auction platform for auction houses and enterprises — English, Dutch and sealed-bid auctions, real-time bidding, secure payments and bidder management.',
    metaTitle: 'Online Auction & Bidding System | Absolute Solutions',
    metaDescription:
      'Online auction software: real-time and proxy bidding, English, Dutch and sealed-bid auctions, KYC bidder checks, escrow payments and analytics.',
    keywords:
      'online auction system, auction software Saudi Arabia, bidding platform, sealed bid auction software, real estate auction platform, vehicle auction software, white label auction',
    badges: ['Real-time bidding', 'English · Dutch · Sealed bid', 'KYC verification', 'Escrow payments', 'White-label'],
    stats: [
      { value: '3', label: 'Auction formats' },
      { value: '24/7', label: 'Platform availability' },
      { value: '99.9%', label: 'Uptime SLA' },
    ],
    overview: {
      heading: 'A complete online auction management solution',
      paragraphs: [
        'Our Auction & Bidding System gives auction houses, government agencies and enterprises a secure, transparent way to sell online — for art, real estate, vehicles and any other bidding event.',
        'It supports multiple auction formats, real-time bidding with instant updates, secure payments with escrow, and full bidder management, with analytics and reporting on every auction.',
      ],
      glance: [
        'English (ascending), Dutch (descending) and sealed-bid auctions',
        'Proxy bidding, automated increments and anti-sniping extensions',
        'Bidder registration with KYC verification and approval',
        'Escrow service and multiple payment gateways',
        'White-label branding, multi-language and multi-currency',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'Real-time Bidding', desc: 'Live auction management with instant bid updates and real-time notifications.', tags: ['Live updates', 'Bid notifications', 'Countdown timer', 'Auto refresh'] },
      { title: 'Automated Increments', desc: 'Configurable bid increments and auto-bidding rules.', tags: ['Auto increment', 'Proxy bidding', 'Bid rules', 'Custom intervals'] },
      { title: 'User Management', desc: 'Bidder registration, verification and approval workflows.', tags: ['Registration', 'KYC verification', 'Bidder profiles', 'Role management'] },
      { title: 'Payment Integration', desc: 'Secure payment processing with escrow and multiple gateways.', tags: ['Escrow service', 'Multi-gateway', 'Secure processing', 'Payment tracking'] },
      { title: 'Analytics Dashboard', desc: 'Real-time analytics and reporting on auction performance.', tags: ['Bid analytics', 'Performance reports', 'Revenue tracking', 'User insights'] },
      { title: 'Mobile Support', desc: 'A mobile-optimised experience for bidding on the go.', tags: ['Responsive design', 'Mobile optimised', 'Push notifications', 'Touch interface'] },
    ],
    flow: {
      heading: 'How an auction runs',
      steps: [
        { title: 'Register bidders', desc: 'Sign-up, KYC verification and approval.' },
        { title: 'List items', desc: 'Single or bulk listing with reserves and rules.' },
        { title: 'Bid live', desc: 'Real-time bidding in the chosen format.' },
        { title: 'Settle payment', desc: 'Gateway and escrow, tracked end to end.' },
        { title: 'Report', desc: 'Results and performance on the dashboard.' },
      ],
    },
    details: {
      heading: 'Auction types supported',
      groups: [
        { title: 'English auction (ascending price)', items: ['Open, transparent bidding where the price rises with each bid', 'Highest bidder wins when the auction closes', 'Real-time updates for all participants', 'Configurable increments and time extensions'] },
        { title: 'Dutch auction (descending price)', items: ['Price falls over time until the first bid is placed', 'The first bidder at the current price wins', 'Suited to fast trading and multiple identical items', 'Automated price reduction scheduling'] },
        { title: 'Sealed-bid auction', items: ['Confidential, single-round bidding', 'Bids are submitted privately; highest bid wins when revealed', 'Full bidder privacy', 'Suited to high-value assets and tenders'] },
        { title: 'Advanced auction features', items: ['Reserve price configuration with automated handling', 'Buy-it-now for immediate purchase', 'Anti-sniping protection through bid extensions', 'Bulk listing upload for multiple items', 'White-label branding', 'Multi-language and multi-currency support'] },
      ],
    },
    benefits: [
      { title: 'Global reach', desc: 'Online bidding opens your auctions to buyers anywhere in the world.' },
      { title: 'Better prices', desc: 'Competitive real-time bidding helps achieve the best possible price.' },
      { title: 'Efficiency', desc: 'Automation removes manual registration, tracking and settlement work.' },
      { title: 'Transparency', desc: 'Audit trails and open bidding build trust with bidders and regulators.' },
    ],
    industries: ['Auction houses', 'Government agencies', 'Real estate firms', 'Automotive dealers', 'Art galleries', 'Banks (asset disposal)'],
    integrations: ['Multiple payment gateways', 'Escrow service', 'SMS & push notifications', 'KYC verification'],
    faqs: [
      { q: 'Which auction formats does the system support?', a: 'English (ascending price), Dutch (descending price) and sealed-bid auctions, plus reserve prices, buy-it-now and anti-sniping extensions.' },
      { q: 'How are bidders verified?', a: 'Bidders register online and go through KYC verification and an approval workflow before they can bid, with roles and profiles managed centrally.' },
      { q: 'Can we brand the platform as our own?', a: 'Yes. The platform supports white-label branding, multiple languages and multiple currencies.' },
      { q: 'How are payments handled?', a: 'Payments are processed securely through multiple payment gateways, with an optional escrow service and full payment tracking.' },
      { q: 'Does it work on mobile?', a: 'Yes. The design is fully responsive and mobile-optimised, with push notifications so bidders never miss an update.' },
    ],
    related: ['billing', 'ipo', 'mci-link'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'billing',
    category: CATEGORY,
    navLabel: 'Billing and VAT',
    eyebrow: 'Banking products suite',
    title: 'Billing & VAT Software (EMS)',
    highlight: 'VAT',
    intro:
      'Personalised corporate billing with ZATCA compliance a bridge between your T24 core banking system and billing, with VAT rules, QR-coded e-invoices and multi-level reconciliation.',
    metaTitle: 'Billing & VAT Software (EMS)  ZATCA Compliant | Absolute Solutions',
    metaDescription:
      'ZATCA-compliant billing and VAT software for banks: T24 bridge, VAT rules, QR-coded e-invoices sent to ZATCA and multi-level reconciliation.',
    keywords:
      'billing and VAT software, ZATCA e-invoicing, VAT software Saudi Arabia, corporate billing system bank, T24 billing integration, e-invoice QR code, EMS billing',
    badges: ['ZATCA compliant', 'E-invoicing', 'T24 ERP bridge', 'QR code invoices', 'Multi-level reconciliation'],
    stats: [
      { value: 'ZATCA', label: 'E-invoicing compliant' },
      { value: 'T24', label: 'Core banking bridge' },
      { value: '6', label: 'Integrated modules' },
    ],
    overview: {
      heading: 'Personalised corporate billing, fully ZATCA compliant',
      paragraphs: [
        'Billing & VAT (EMS) is a compliant billing application that strengthens customer relationships through transparent, flexible and controlled corporate billing — personalised for each client and localised for the Saudi market.',
        'It bridges your Core Banking ERP (T24) and billing functions, applies ZATCA-defined VAT deduction rules, and reconciles at multiple levels so errors are caught early, before invoices reach customers.',
      ],
      glance: [
        'Imports T24 transactional data through Funds Transfer (FT) files',
        'Charges defined per service and per customer',
        'Invoices pushed to the ZATCA server via API, with QR verification',
        'Multi-level reconciliation for early error detection',
        'Business and tax KPIs on an intelligence dashboard',
      ],
    },
    featuresHeading: 'Six modules, one compliant billing process',
    features: [
      { title: 'T24 ERP Bridge', desc: 'Connects your Core Banking ERP (T24) with the billing application automatically.', tags: ['T24 integration', 'FT file import', 'Transactional data', 'Automated bridge'] },
      { title: 'ZATCA VAT Compliance', desc: 'Built-in security and VAT management aligned with ZATCA guidelines.', tags: ['ZATCA compliant', 'VAT deduction rules', 'QR code generation', 'E-invoice portal'] },
      { title: 'Customer-Centric Billing', desc: 'Define charges for each service individually, per corporate customer.', tags: ['Personalised charges', 'Service-level billing', 'Corporate customisation', 'Localised content'] },
      { title: 'Multi-Level Reconciliation', desc: 'Detect and resolve errors at multiple levels before invoices go out.', tags: ['Reconciliation', 'Error detection', 'Billing confirmation', 'Volume reports'] },
      { title: 'Intelligence Dashboard', desc: 'Business and taxation KPIs in real time, with automatic backup.', tags: ['KPI dashboard', 'Auto backup', 'Tax analytics', 'Real-time reporting'] },
      { title: 'Advanced Reporting', desc: 'Standard reports that help mitigate tax risk and control costs.', tags: ['Real-time reports', 'Tax risk reports', 'Billing statement', 'Internal controls'] },
    ],
    flow: {
      heading: 'From core banking to a paid invoice',
      steps: [
        { title: 'T24 core banking', desc: 'Transactions captured at source.' },
        { title: 'Billing bridge', desc: 'FT files imported and synchronised.' },
        { title: 'VAT calculation', desc: 'ZATCA-defined deduction rules applied.' },
        { title: 'ZATCA e-invoice', desc: 'Invoice pushed via API with QR code.' },
        { title: 'Client payment', desc: 'Clear, verifiable invoices paid sooner.' },
      ],
    },
    details: {
      heading: 'System capabilities',
      groups: [
        { title: 'Data import (transactional)', items: ['Upload Funds Transfer (FT) files to import T24 data', 'Add non-FT events manually with event, sub-type and account link', 'Set billing period and event date for non-FT transactions', 'View the status of uploaded files at any time', 'Bridge architecture keeps ERP and billing in sync'] },
        { title: 'E-invoice management', items: ['Invoices pushed to the ZATCA server through API integration', 'Customers verify invoices by scanning the QR code with ZATCA apps', 'Point of Sale generates QR-coded invoices', 'Document Management System integration for archival', 'Role management and visibility controls'] },
        { title: 'Configuration & maintenance', items: ['Customer-centric charge definitions per service', 'Localised billing statement content for the Saudi market', 'Customer fields beyond those in the core ERP', 'Control and flexibility over charging accounts', 'Reusable billing profiles across customer segments'] },
        { title: 'Billing reports suite', items: ['Summary: Billing Statement, T24 Accounting Report', 'Detailed: Client Enquiry, Detailed Billing Enquiry', 'Volume: Billing Confirmation, Volume by Client & Service', 'Profile: Tariff Enquiry, Service Enquiry, Exemption Report', 'WebADI account mapping'] },
      ],
    },
    benefits: [
      { title: 'Stronger customer relationships', desc: 'Transparent, flexible billing that corporate clients understand and trust.' },
      { title: 'ZATCA compliance', desc: 'Aligned with Saudi e-invoicing requirements and VAT rules out of the box.' },
      { title: 'Lower cost', desc: 'Automation removes manual effort and billing errors.' },
      { title: 'Faster payment', desc: 'Clear invoices with QR verification encourage prompt payment.' },
    ],
    industries: ['Banking', 'Financial services', 'Corporate enterprises', 'SMEs', 'Government', 'Healthcare'],
    integrations: ['T24 core banking', 'ZATCA e-invoicing API', 'ZATCA QR verification apps', 'Document Management System', 'WebADI', 'Point of Sale'],
    standards: ['ZATCA e-invoicing', 'ZATCA VAT deduction rules', 'Role-based access control'],
    faqs: [
      { q: 'Is the billing system ZATCA compliant?', a: 'Yes. It follows ZATCA e-invoicing guidelines: invoices are pushed to the ZATCA server via API, carry a QR code that customers can verify with ZATCA apps, and VAT is applied using ZATCA-defined deduction rules.' },
      { q: 'Does it integrate with Temenos T24?', a: 'Yes. A bridge imports T24 transactional data through Funds Transfer (FT) files, and non-FT events can be added manually, so billing always reflects core banking.' },
      { q: 'Can we charge each corporate customer differently?', a: 'Yes. Charges are defined per service and per customer, with reusable billing profiles for customer segments and localised statement content.' },
      { q: 'How are billing errors caught?', a: 'Multi-level reconciliation checks data at several stages and flags differences before invoices are issued, supported by billing confirmation and volume reports.' },
      { q: 'Can invoices be archived automatically?', a: 'Yes. The system integrates with a Document Management System so every invoice is archived and searchable.' },
    ],
    related: ['federal-reporting', 'customer-account-master-data', 'document-management-system'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cash-in-transit',
    category: CATEGORY,
    navLabel: 'Cash-In-Transit Tracker Application',
    eyebrow: 'Security solutions',
    title: 'Cash-In-Transit Tracker',
    highlight: 'Cash-In-Transit',
    intro:
      'Security and tracking for cash transportation — real-time GPS tracking, biometric driver verification and instant security alerts for banks and financial institutions.',
    metaTitle: 'Cash-In-Transit Tracker for Banks | Absolute Solutions',
    metaDescription:
      'Cash-in-transit tracking for banks: live GPS, biometric driver checks, geofencing, panic button, tamper alerts and AES-256 encryption. SAMA ready.',
    keywords:
      'cash in transit tracking, CIT tracker Saudi Arabia, cash transportation security software, armoured vehicle tracking, bank cash logistics, geofencing GPS tracking',
    badges: ['Live GPS tracking', 'Biometric verification', 'Geofencing', 'Panic button', 'SAMA compliance ready'],
    stats: [
      { value: '24/7', label: 'Live monitoring' },
      { value: '30 s', label: 'Location update interval' },
      { value: 'AES-256', label: 'Encrypted communications' },
    ],
    overview: {
      heading: 'Secure, real-time cash transportation management',
      paragraphs: [
        'The CIT Tracker is a security and tracking system for moving cash, built for banks, security companies and financial institutions in Saudi Arabia.',
        'From a centralised dashboard, your control room sees every vehicle live, knows exactly who is driving, and is alerted the moment anything unusual happens — with geofencing, route optimisation and incident management built in.',
      ],
      glance: [
        'Live vehicle tracking with location updates every 30 seconds',
        'Fingerprint and facial recognition before a vehicle can operate',
        'Virtual zones with automatic entry and exit alerts',
        'In-vehicle panic button and automated emergency protocols',
        'Door and compartment tamper detection, remote immobilisation',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'Real-time GPS Tracking', desc: 'Live tracking of cash-in-transit vehicles, with location updates every 30 seconds.', tags: ['Live tracking', '30-second updates', 'Route history', 'Vehicle status'] },
      { title: 'Route Optimisation', desc: 'Smart route planning for efficient deliveries that avoids traffic.', tags: ['Smart routing', 'Traffic avoidance', 'Multi-stop planning', 'ETA calculation'] },
      { title: 'Security Alerts', desc: 'Instant notifications for security breaches and unauthorised activity.', tags: ['Instant alerts', 'SMS notifications', 'Email alerts', 'Escalation workflow'] },
      { title: 'Driver Verification', desc: 'Biometric and digital driver authentication before the vehicle moves.', tags: ['Biometric authentication', 'Digital ID', 'Shift management', 'Driver history'] },
      { title: 'Geofencing', desc: 'Virtual boundaries with automated alerts when vehicles enter or leave zones.', tags: ['Virtual zones', 'Entry/exit alerts', 'Restricted areas', 'Compliance zones'] },
      { title: 'Incident Management', desc: 'Incident reporting and tracking through to resolution.', tags: ['Incident reporting', 'Resolution tracking', 'Audit trail', 'SLA management'] },
    ],
    flow: {
      heading: 'A secure trip, step by step',
      steps: [
        { title: 'Authenticate', desc: 'Driver verified biometrically at shift start.' },
        { title: 'Plan route', desc: 'Optimised multi-stop route with ETAs.' },
        { title: 'Track live', desc: 'Position every 30 seconds inside geofences.' },
        { title: 'Alert & escalate', desc: 'Any breach triggers alerts and escalation.' },
        { title: 'Report', desc: 'Incidents closed and audited.' },
      ],
    },
    details: {
      heading: 'Security features',
      groups: [
        { title: 'Biometric authentication', items: ['Fingerprint and facial recognition for drivers', 'Multi-factor authentication before vehicle operation', 'Real-time identity verification at checkpoints', 'Driver activity logging and audit trail', 'Shift-based access control with time restrictions'] },
        { title: 'Panic button & emergency response', items: ['In-vehicle panic button alerts the control room instantly', 'Automated emergency protocols, including law enforcement notification', 'Two-way communication between driver and security team', 'Emergency contact cascade with predefined escalation', 'Post-incident reporting and analysis'] },
        { title: 'Tamper detection & vehicle security', items: ['Door sensors alert on unauthorised opening', 'Compartment tamper detection with instant notification', 'Remote engine immobilisation', 'Vehicle health monitoring and diagnostics', 'Backup battery keeps tracking alive during power loss'] },
        { title: 'Encrypted communications', items: ['End-to-end encryption for all data in transit', 'Secure VPN tunnel from vehicle to server', 'AES-256 encryption', 'Secure cloud storage with access control', 'Regular security audits and penetration testing'] },
      ],
    },
    benefits: [
      { title: 'Enhanced security', desc: '24/7 monitoring, instant alerts, biometric verification and tamper detection.' },
      { title: 'Operational efficiency', desc: 'Optimised routes and schedules reduce fuel cost and improve delivery times.' },
      { title: 'Real-time visibility', desc: 'Your whole fleet on one screen, with live GPS tracking and geofencing.' },
      { title: 'Regulatory compliance', desc: 'Supports SAMA and security requirements with complete audit trails.' },
    ],
    industries: ['Banks & financial institutions', 'Security companies', 'Cash management firms', 'ATM replenishment operators'],
    integrations: ['GPS', 'Biometric readers', 'Door & compartment sensors', 'SMS & email alerts', 'Secure VPN', 'Cloud storage'],
    standards: ['SAMA compliance ready', 'AES-256 encryption', 'Full audit trail', 'Regular penetration testing'],
    faqs: [
      { q: 'How often is vehicle location updated?', a: 'Every 30 seconds, with full route history stored for review and audit.' },
      { q: 'How is the driver verified?', a: 'Drivers authenticate with fingerprint or facial recognition, plus multi-factor checks, before the vehicle can operate, and identity can be re-verified at checkpoints.' },
      { q: 'What happens if the vehicle is attacked?', a: 'The driver can press an in-vehicle panic button that alerts the control room instantly and triggers automated emergency protocols, including law enforcement notification, two-way communication and an escalation cascade. The engine can also be immobilised remotely.' },
      { q: 'Is the data secure?', a: 'All data is encrypted end to end with AES-256 and sent over a secure VPN tunnel to the server, with access-controlled cloud storage and regular penetration testing.' },
      { q: 'Does it support SAMA requirements?', a: 'Yes. The system is SAMA compliance ready, with full audit trails of trips, drivers, alerts and incidents.' },
    ],
    related: ['raptor-eye', 'network', 'anti-money'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'federal-reporting',
    category: CATEGORY,
    navLabel: 'Federal Reporting Application',
    eyebrow: 'Banking products suite',
    title: 'Federal Reporting for SAMA',
    highlight: 'SAMA',
    intro:
      'Automated SAMA regulatory reporting — import raw transactional data from Oracle General Ledger or SAP and convert it to the SFF TAB 3 and TAB 4 formats SAMA requires.',
    metaTitle: 'SAMA Federal Reporting — SFF TAB 3 & 4 | Absolute Solutions',
    metaDescription:
      'Automate SAMA reporting: import Oracle GL or SAP data and generate SFF TAB 3 and TAB 4 files monthly or quarterly, with validation and audit trail.',
    keywords:
      'SAMA regulatory reporting, SFF TAB 3, SFF TAB 4, federal reporting application, SAMA reporting software, Oracle GL SAMA report, SAP regulatory reporting Saudi Arabia',
    badges: ['SAMA', 'SFF TAB 3 & TAB 4', 'Oracle GL import', 'SAP import', 'Audit trail'],
    stats: [
      { value: '2', label: 'Source systems: Oracle GL & SAP' },
      { value: 'TAB 3 & 4', label: 'SAMA SFF output formats' },
      { value: 'Monthly', label: 'or quarterly reporting periods' },
    ],
    overview: {
      heading: 'From raw GL data to submission-ready SAMA files',
      paragraphs: [
        'SAMA requires banks to submit transactional data in predefined formats — SFF TAB 3 and SFF TAB 4. Preparing these by hand is slow and risky.',
        'Our Federal Reporting application automates the whole process: it imports raw data from Oracle General Ledger or SAP, applies the jurisdiction mappings you configure, and generates the files in the exact format SAMA expects — correct, complete and on time.',
      ],
      glance: [
        'Imports raw transactional files from Oracle GL or SAP',
        'Jurisdiction mapping: client number, infrastructure ID, country',
        'Generates SFF TAB 3 and TAB 4 files automatically',
        'Monthly or quarterly reports for any period and year',
        'Validation, review and secure download before submission',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'OGL & SAP Data Import', desc: 'Import raw transactional data from Oracle General Ledger or SAP.', tags: ['Oracle GL import', 'SAP file import', 'Raw data processing', 'Multiple sources'] },
      { title: 'Jurisdiction Mapping', desc: 'Configure and manage the jurisdiction mappings required for reporting.', tags: ['Jurisdiction configuration', 'Client number mapping', 'Infrastructure ID', 'Country mapping'] },
      { title: 'SFF TAB 3 & 4 Generation', desc: 'Convert raw data into SAMA-required SFF TAB standard files automatically.', tags: ['SFF TAB 3', 'SFF TAB 4', 'Standard format', 'Automated conversion'] },
      { title: 'File Management', desc: 'Upload, track and manage raw files and generated outputs.', tags: ['File status tracking', 'Upload management', 'Batch processing', 'Download files'] },
      { title: 'Period & Frequency Selection', desc: 'Generate reports monthly or quarterly for any chosen period.', tags: ['Monthly reports', 'Quarterly reports', 'Period selection', 'Year selection'] },
      { title: 'Report Validation', desc: 'Review generated reports before download to verify accuracy.', tags: ['Pre-download review', 'Data validation', 'File status view', 'Error identification'] },
    ],
    flow: {
      heading: 'Five steps to a SAMA submission',
      steps: [
        { title: 'Oracle GL / SAP data', desc: 'Raw transactional extract.' },
        { title: 'Upload raw file', desc: 'Select office location and upload.' },
        { title: 'Jurisdiction mapping', desc: 'Client number, infrastructure ID, country.' },
        { title: 'SFF TAB generation', desc: 'TAB 3 and TAB 4 created automatically.' },
        { title: 'SAMA submission', desc: 'Review, download and submit.' },
      ],
    },
    details: {
      heading: 'Process steps in depth',
      groups: [
        { title: 'Data input sources', items: ['SAP fields: FRE, Center, Sort Code, Sort Code Name, Trading Partner', 'Additional SAP columns: TP Center, Data Source, Client ID, Contract ID, Document Type', 'Line items: number, text, debit/credit indicator, ledger source, posting date', 'Transaction currency code and amount', 'Oracle General Ledger (OGL) file format supported'] },
        { title: 'Processing steps', items: ['Select the office location', 'Upload the OGL or SAP raw data file', 'Apply jurisdiction mappings (client number, infrastructure ID, country)', 'Generate SFF TAB 3 and TAB 4 standard files', 'Download the files for review and submission to SAMA'] },
        { title: 'Report outputs', items: ['SFF TAB 3 file in SAMA submission format', 'SFF TAB 4 file in SAMA submission format', 'Status of all uploaded files at any time', 'Monthly or quarterly report frequency', 'Targeted generation by month and year'] },
        { title: 'Controls & compliance', items: ['Upload status visible before processing', 'Data validation before SFF generation', 'Audit trail of uploads, mappings and generation', 'Role-based access to upload, map and generate', 'Secure download of regulatory files'] },
      ],
    },
    benefits: [
      { title: 'Time savings', desc: 'The full SAMA reporting process — from raw GL data to submission-ready files — is automated.' },
      { title: 'Accuracy', desc: 'Fewer manual conversion errors that could lead to regulatory non-compliance.' },
      { title: 'SAMA ready', desc: 'Outputs in the exact SFF TAB 3 and TAB 4 formats SAMA requires.' },
      { title: 'Flexible sources', desc: 'Works with both Oracle General Ledger and SAP.' },
    ],
    industries: ['Banks operating in Saudi Arabia', 'Branches of international banks', 'Financial institutions reporting to SAMA'],
    integrations: ['Oracle General Ledger', 'SAP', 'SAMA SFF formats'],
    standards: ['SAMA SFF TAB 3', 'SAMA SFF TAB 4', 'Role-based access', 'Audit trail'],
    faqs: [
      { q: 'What are SFF TAB 3 and TAB 4?', a: 'They are the predefined file formats in which SAMA requires banks to submit transactional data. The application converts your raw ledger data into both formats automatically.' },
      { q: 'Which source systems are supported?', a: 'Raw transactional files from Oracle General Ledger (OGL) and SAP are supported as inputs.' },
      { q: 'Can we generate quarterly as well as monthly reports?', a: 'Yes. You choose the frequency — monthly or quarterly — and the month and year, and the files are generated for that period.' },
      { q: 'Can we check the files before sending them to SAMA?', a: 'Yes. Generated reports can be reviewed before download, data is validated before generation, and every upload, mapping and generation is recorded in an audit trail.' },
      { q: 'Who can upload and generate reports?', a: 'Access is role-based, so you control exactly who can upload raw files, change mappings and generate regulatory files.' },
    ],
    related: ['customer-account-master-data', 'billing', 'anti-money'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ipo',
    category: CATEGORY,
    navLabel: 'IPO Management System',
    eyebrow: 'Banking products suite',
    title: 'IPO Management Software for Banks',
    highlight: 'IPO',
    intro:
      'Digitise IPO subscription responses and allocation reconciliation — SMART-IMPORT collects data from T24 and FMS files, and one click generates responses, with simulation mode and a full audit trail.',
    metaTitle: 'IPO Management System for Banks | Absolute Solutions',
    metaDescription:
      'IPO management software for banks: SMART-IMPORT from T24 and FMS, one-click response files, rejection tracking, reconciliation and simulation mode.',
    keywords:
      'IPO management system, IPO software for banks, IPO subscription reconciliation, IPO allocation reconciliation, T24 IPO, FMS file generation, Saudi IPO operations',
    badges: ['SMART-IMPORT', '1-click generate', 'Response automation', 'Simulation mode', 'Audit trail'],
    stats: [
      { value: '1-click', label: 'Response & FMS file generation' },
      { value: '3', label: 'Reconciliation reports' },
      { value: 'Excel · PDF · XML', label: 'Output formats' },
    ],
    overview: {
      heading: 'Digitising IPO response and allocation reconciliation',
      paragraphs: [
        'During an IPO, operations teams traditionally compile data by hand, maintain several formatting templates and reconcile responses and allocations manually — often late into the night.',
        'Our IPO Management System replaces that work. The SMART-IMPORT utility collects data from T24 core banking and from FMS response and allocation files, templates handle formatting, and reconciliation runs automatically — with a simulation mode to rehearse before launch day.',
      ],
      glance: [
        'SMART-IMPORT from T24 and FMS response and allocation files',
        'Reusable data transformation templates',
        'One-click generation of IPO responses and the FMS file',
        'Automatic tracking of rejected responses',
        'Simulation mode and complete audit trail',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'SMART-IMPORT Utility', desc: 'Collects data from T24 plus FMS response and allocation files.', tags: ['T24 integration', 'FMS response import', 'FMS allocation import', 'Multi-source'] },
      { title: 'Data Transformation Templates', desc: 'Create, manage and reuse templates for every formatting requirement.', tags: ['Template management', 'Custom templates', 'Template reuse', 'Formatting automation'] },
      { title: '1-Click Generate Responses', desc: 'Generate IPO responses and the FMS file with a single click.', tags: ['Instant generation', 'FMS file', 'Automated output', 'Time saving'] },
      { title: 'Automatic Rejection Tracking', desc: 'Rejected IPO response records are tracked and managed automatically.', tags: ['Rejection management', 'Automatic tracking', 'Exception handling', 'Record audit'] },
      { title: 'Import & Reconcile', desc: 'Automated reconciliation of accumulated and allocation files.', tags: ['Automated reconciliation', 'Allocation reconciliation', 'Accumulated file import', 'Allocation file import'] },
      { title: 'Simulation Mode', desc: 'Prepare for an upcoming IPO in a staging area before launch.', tags: ['Pre-IPO preparation', 'Test mode', 'Staging area', 'Complete audit trail'] },
    ],
    flow: {
      heading: 'Main IPO workflow',
      steps: [
        { title: 'T24 + FMS data', desc: 'Core banking and market files.' },
        { title: 'SMART-IMPORT', desc: 'Collected and validated automatically.' },
        { title: 'Template processing', desc: 'Formatted to every requirement.' },
        { title: 'FMS file generated', desc: 'Responses produced in one click.' },
        { title: 'Reconciliation reports', desc: 'Daily, accumulated and MIS reports.' },
      ],
    },
    details: {
      heading: 'Process details',
      groups: [
        { title: 'Submit & response process', items: ['Prepare a template for data formatting requirements', 'Import transaction files from T24 core banking', 'Generate the FMS file', 'Import FMS responses back into the system', 'Track rejected responses automatically throughout'] },
        { title: 'Reconciliation process', items: ['Import the accumulated file from FMS', 'Import the allocation file for share distribution data', 'Generate an allocation file for downstream processing', 'Generate daily volume, accumulated volume and MIS reports', 'Complete audit trail maintained automatically'] },
        { title: 'Architecture & integration', items: ['Inputs: T24 file, T24 branch file, FMS file', 'Processing: direct transaction upload, reconciliation, screen scraping', 'Outputs: Excel, PDF and XML', 'Reports: Daily Volume, Accumulated Volume, MIS', 'Integration with the FMS lead manager bank system'] },
        { title: 'Benefits vs. the manual process', items: ['No laborious manual data compilation', 'No manual management of multiple formatting templates', 'Lower risk of human error and negligence', 'A staging area means no launch-day surprises', 'No tedious manual reconciliation of responses and allocations'] },
      ],
    },
    benefits: [
      { title: 'Full automation', desc: 'One-click generation replaces hours of manual work during the subscription window.' },
      { title: 'Accurate reconciliation', desc: 'Automated matching of responses and allocations removes manual checking errors.' },
      { title: 'Simulation mode', desc: 'Rehearse every step in a staging area before the IPO goes live.' },
      { title: 'Complete audit trail', desc: 'Every IPO operation is recorded automatically.' },
    ],
    industries: ['Banks acting as receiving agents', 'IPO operations teams', 'Lead manager banks'],
    integrations: ['T24 core banking', 'FMS files', 'FMS lead manager bank system', 'Excel', 'PDF', 'XML'],
    faqs: [
      { q: 'What is SMART-IMPORT?', a: 'SMART-IMPORT is the data utility that collects IPO data from T24 core banking and from FMS response and allocation files, so operations staff no longer compile it by hand.' },
      { q: 'Can we test before the IPO opens?', a: 'Yes. Simulation mode provides a staging area where your team can prepare and rehearse the full process before launch.' },
      { q: 'How are rejected responses handled?', a: 'Rejected IPO response records are tracked automatically, with exception handling and an audit record for each one.' },
      { q: 'Which reports does the system produce?', a: 'Daily Volume, Accumulated Volume and MIS reports, exported to Excel, PDF or XML.' },
      { q: 'Is every action audited?', a: 'Yes. The system keeps a complete audit trail of all IPO operations automatically.' },
    ],
    related: ['billing', 'federal-reporting', 'auction-bidding'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'mci-link',
    category: CATEGORY,
    navLabel: 'MCI Link Application',
    eyebrow: 'Government integration',
    title: 'MCI Link — Ministry of Commerce Integration',
    highlight: 'MCI Link',
    intro:
      'Integration with Saudi Arabia’s Ministry of Commerce that automates commercial registration, license management and compliance reporting for businesses of every size.',
    metaTitle: 'MCI Link — Ministry of Commerce Integration | Absolute Solutions',
    metaDescription:
      "Integrate with Saudi Arabia's Ministry of Commerce: automated CR management, license verification and renewals, entity data and compliance reports.",
    keywords:
      'MCI integration, Ministry of Commerce integration Saudi Arabia, commercial registration management, CR verification software, license management system KSA, MCI API',
    badges: ['Direct MCI integration', 'CR management', 'License verification', 'Compliance monitoring', 'Document filing'],
    stats: [
      { value: 'Direct', label: 'Integration with MCI systems' },
      { value: '80%', label: 'Less paperwork' },
      { value: 'Real-time', label: 'CR and license status' },
    ],
    overview: {
      heading: 'Stay compliant with MCI — automatically',
      paragraphs: [
        'MCI Link integrates with the Ministry of Commerce systems in Saudi Arabia to automate commercial registration, license management and compliance reporting.',
        'Commercial registrations are verified in real time, licenses renew through automated workflows, and compliance status updates instantly — cutting paperwork and keeping every entity in your group compliant with MCI regulations.',
      ],
      glance: [
        'Real-time, bidirectional data exchange with MCI',
        'CR issuance, renewal, amendments and expiry alerts',
        'License status checks and bulk verification',
        'Shareholder, director and entity relationship tracking',
        'Document submission to the MCI portal with status tracking',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'MCI Integration', desc: 'Seamless integration with Ministry of Commerce systems for real-time data exchange.', tags: ['Direct API', 'Real-time sync', 'Bidirectional', 'Secure connection'] },
      { title: 'Business Registration', desc: 'Automated business registration and verification against the MCI database.', tags: ['CR management', 'Auto verification', 'Status tracking', 'Renewal alerts'] },
      { title: 'License Management', desc: 'Track and manage commercial licenses with automated renewal workflows.', tags: ['License tracking', 'Expiry alerts', 'Renewal workflow', 'Digital records'] },
      { title: 'Compliance Monitoring', desc: 'Real-time compliance status tracking with automated alerts and reporting.', tags: ['Compliance dashboard', 'Alert system', 'Audit trail', 'Regulatory updates'] },
      { title: 'Document Verification', desc: 'Verify commercial registration documents directly with MCI systems.', tags: ['CR verification', 'Document validation', 'Digital signature', 'Tamper detection'] },
      { title: 'Reporting Dashboard', desc: 'Compliance reports and analytics for management.', tags: ['Custom reports', 'Compliance analytics', 'Export options', 'Scheduled reports'] },
    ],
    flow: {
      heading: 'How MCI Link keeps you compliant',
      steps: [
        { title: 'Connect', desc: 'Secure, direct link to MCI systems.' },
        { title: 'Sync entities', desc: 'CRs, licenses and people synchronised.' },
        { title: 'Monitor', desc: 'Expiries and changes tracked in real time.' },
        { title: 'Renew & file', desc: 'Renewals and filings automated.' },
        { title: 'Report', desc: 'Compliance dashboards for management.' },
      ],
    },
    details: {
      heading: 'Services in depth',
      groups: [
        { title: 'Commercial registration', items: ['Automated CR issuance and renewal processing', 'Real-time CR status verification with MCI', 'CR amendment and update management', 'Multi-entity CR management for holding companies', 'CR expiry alerts with custom notification periods'] },
        { title: 'License verification', items: ['Real-time license status checks against MCI', 'Automated license validity verification', 'License category and scope management', 'Historical license verification records', 'Bulk license verification for corporate accounts'] },
        { title: 'Entity management', items: ['Complete business entity information', 'Shareholder and director tracking', 'Entity relationship mapping for corporate structures', 'Automated synchronisation with MCI records', 'Change tracking and audit history'] },
        { title: 'Document filing', items: ['Automated document submission to the MCI portal', 'Digital document preparation and validation', 'Filing status tracking and confirmation', 'Templates for common MCI submissions', 'Secure document storage with version control'] },
      ],
    },
    benefits: [
      { title: 'Automated compliance', desc: 'Stay compliant with MCI regulations through continuous monitoring and alerts.' },
      { title: 'Time savings', desc: 'Reduce manual paperwork and processing time by up to 80%.' },
      { title: 'Real-time updates', desc: 'Instant status notifications and real-time synchronisation with MCI data.' },
      { title: 'Fewer errors', desc: 'Automated validation removes manual data entry mistakes.' },
    ],
    industries: ['Corporate enterprises', 'Financial institutions', 'Holding companies', 'SMEs'],
    integrations: ['Ministry of Commerce (MCI)', 'ERP systems', 'HRMS', 'Accounting software', 'CRM', 'Document management', 'Email systems'],
    standards: ['MCI regulations', 'Digital signature verification', 'Tamper detection', 'Audit trail'],
    faqs: [
      { q: 'What does MCI Link do?', a: 'It connects your business systems with the Ministry of Commerce so commercial registrations, licenses and entity data are verified, renewed and kept up to date automatically, with compliance reporting on top.' },
      { q: 'Can it manage CRs for several companies in a group?', a: 'Yes. Multi-entity CR management is built for holding companies, with entity relationship mapping, shareholder and director tracking.' },
      { q: 'Will we be warned before a CR or license expires?', a: 'Yes. Expiry alerts are sent with notification periods you configure, and renewals follow automated workflows.' },
      { q: 'Which systems can MCI Link integrate with?', a: 'Besides MCI itself, it integrates with ERP, HRMS, accounting software, CRM, document management and email systems.' },
      { q: 'How are documents protected?', a: 'Documents are verified against MCI, protected with digital signature validation and tamper detection, and stored securely with version control.' },
    ],
    related: ['customer-account-master-data', 'anti-money', 'document-management-system'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'customer-account-master-data',
    category: CATEGORY,
    navLabel: 'Customer Account Master Data',
    eyebrow: 'Banking products suite',
    title: 'Customer Account Master Data (CAMD)',
    highlight: 'Master Data',
    intro:
      'A web application for managing the companies, individuals and documents behind every corporate bank account — so you can apply regulatory controls and answer State Monitoring Authority queries with confidence.',
    metaTitle: 'Customer Account Master Data (CAMD) for Banks | Absolute Solutions',
    metaDescription:
      'CAMD for banks: corporate customer, signatory and document data, KYC lifecycle, CR/ID/KYC expiry alerts, Hijri dates and full audit trail.',
    keywords:
      'customer account master data, CAMD banking, KYC management system bank, corporate customer data management, KYC expiry alerts, authorised signatory management, Saudi bank compliance',
    badges: ['KYC tracking', 'Expiry management', 'Hijri & Gregorian', 'Audit trail', 'Deployed at J.P. Morgan Middle East'],
    stats: [
      { value: '6', label: 'Core modules' },
      { value: '4', label: 'Expiry reports: KYC, ID, CR, representatives' },
      { value: '1', label: 'Central repository for regulatory data' },
    ],
    overview: {
      heading: 'Client account data management for regulatory compliance',
      paragraphs: [
        'CAMD stores the names and certification details of every individual linked to every corporate customer. The bank uses this data to apply regulatory controls on account processing and to answer queries from the State Monitoring Authority.',
        'It works as a separate system that breaks a customer organisation into its component parts — company, documents, authorised persons, board and shareholders — and tracks each one. CAMD was developed and deployed for J.P. Morgan Middle East.',
      ],
      glance: [
        'Company profiles with regulatory particulars and RM assignment',
        'Document tracking by type, reference and expiry date',
        'Authorised persons, board of directors and shareholders',
        'Full KYC lifecycle with expiry alerts',
        'Hijri–Gregorian calendar conversion',
      ],
    },
    featuresHeading: 'Product capabilities',
    features: [
      { title: 'Company Maintenance', desc: 'Complete company profiles with regulatory particulars, line of business, status and RM assignment.', tags: ['Company profiles', 'Line of business', 'Status management', 'RM assignment'] },
      { title: 'Document Management', desc: 'Company documents tracked by type and reference, with expiry tracking in Gregorian and Hijri.', tags: ['Document types', 'References', 'Expiry tracking', 'Hijri & Gregorian'] },
      { title: 'Authorised Person Management', desc: 'Authorised representatives, board of directors, shareholders and their ID details.', tags: ['Representatives', 'Board of directors', 'Shareholders', 'ID details'] },
      { title: 'KYC Management', desc: 'The full KYC lifecycle with expiry alerts and reporting.', tags: ['KYC expiry', 'ID expiry', 'CR expiry', 'AML controls'] },
      { title: 'Reporting Suite', desc: 'Profile, tracking and audit reports, plus generic search across everything.', tags: ['Company profile', 'Document tracking', 'Audit trail report', 'Generic search'] },
      { title: 'Regulatory Controls', desc: 'Controls on account processing for State Monitoring Authority compliance, with audit trail.', tags: ['Account controls', 'Regulator queries', 'Audit trail', 'Compliance'] },
    ],
    flow: {
      heading: 'From onboarding to compliance reporting',
      steps: [
        { title: 'Company onboarding', desc: 'Profile, line of business and RM.' },
        { title: 'KYC & documents', desc: 'Documents with references and expiry.' },
        { title: 'Authorised persons', desc: 'Representatives, board, shareholders.' },
        { title: 'Regulatory controls', desc: 'Account processing controls applied.' },
        { title: 'Compliance reports', desc: 'Expiry, audit and profile reports.' },
      ],
    },
    details: {
      heading: 'System modules',
      groups: [
        { title: 'Company & account maintenance', items: ['Search by name, CAS ID, status, RM name or line of business', 'Link company accounts to an RM name and account', 'Record documents with type, reference and expiry date', 'Configure nationality and RM data', 'Hijri–Gregorian calendar conversion for Saudi date requirements'] },
        { title: 'People management', items: ['Authorised persons: company, basic and ID details, user type, status', 'Board of directors: basic details, ID details and status', 'Shareholder maintenance for full ownership records', 'Authorised Representative Expiry Report with automated alerts', 'Signatory authority and authorisation document expiry tracking'] },
        { title: 'Expiry & compliance reports', items: ['Authorised Representative Expiry Report', 'Commercial Registration (CR) Expiry Report', 'KYC Expiry Report with automated alerts', 'ID Expiry Report covering every individual on record', 'Generic search across all company and individual data'] },
        { title: 'Audit & profile reports', items: ['Audit Trail Report: full history of data changes', 'Company Profile Report: complete regulatory profile', 'Document Tracking Report: status of every file on record', 'Support for State Monitoring Authority queries'] },
      ],
    },
    benefits: [
      { title: 'Regulatory compliance', desc: 'Answer State Monitoring Authority queries accurately and quickly.' },
      { title: 'Expiry alerts', desc: 'Automated alerts for KYC, CR and authorised representative document expiries.' },
      { title: 'Audit trail', desc: 'A full change history keeps you ready for regulatory inspection.' },
      { title: 'Centralised data', desc: 'One repository for company, account and individual regulatory data.' },
    ],
    industries: ['Banks', 'Financial institutions', 'Account-processing teams', 'Compliance teams', 'Relationship managers'],
    standards: ['KYC lifecycle management', 'AML controls', 'Commercial Registration tracking', 'Hijri–Gregorian dates'],
    faqs: [
      { q: 'What is Customer Account Master Data (CAMD)?', a: 'CAMD is a web application that holds the regulatory data behind corporate bank accounts — the company, its documents, its authorised persons, board and shareholders — so the bank can control account processing and answer regulator queries.' },
      { q: 'Has CAMD been used in production?', a: 'Yes. CAMD was developed and deployed for J.P. Morgan Middle East.' },
      { q: 'Does it support the Hijri calendar?', a: 'Yes. CAMD maintains Hijri–Gregorian conversion for Saudi date requirements, so document expiry dates can be tracked in either calendar.' },
      { q: 'Which expiries does it track?', a: 'KYC, ID, commercial registration (CR) and authorised representative documents, each with its own report and automated alerts.' },
      { q: 'Can we see who changed what?', a: 'Yes. The Audit Trail Report shows the full history of data changes for inspection readiness.' },
    ],
    related: ['anti-money', 'mci-link', 'federal-reporting'],
  },
];
