// Business Application Development pages.
// Content is based on the current pages at ab-sol.net — keep figures in line with what the company can stand behind.

const CATEGORY = 'Business Application Development';

export const BUSINESS = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'inventory-management-system',
    category: CATEGORY,
    navLabel: 'Inventory Management System',
    eyebrow: 'Warehouse & stock control',
    title: 'Inventory Management System',
    highlight: 'Inventory',
    visual: 'hub',
    schemaType: 'SoftwareApplication',
    intro:
      'Real-time multi-warehouse stock control for Saudi Arabia — barcode and RFID scanning, batch and expiry tracking, automated reorder rules and seamless ERP integration in one fast platform.',
    metaTitle: 'Inventory Management System in Saudi Arabia | AbSol',
    metaDescription:
      'An inventory management system Saudi Arabia businesses rely on: multi-warehouse stock, barcode & RFID, batch and expiry tracking and ERP integration.',
    keywords:
      'inventory management system Saudi Arabia, warehouse management software KSA, barcode inventory system, stock control software Riyadh, multi-warehouse ERP integration',
    badges: ['Multi-warehouse', 'Barcode & RFID', 'Batch & FEFO expiry', 'Auto reorder alerts', 'ZATCA & ERP ready'],
    stats: [
      { value: '99.6%', label: 'Stock count accuracy with barcode scanning' },
      { value: '45%', label: 'Faster receiving, picking and dispatch' },
      { value: '100%', label: 'Real-time visibility across every warehouse' },
      { value: '24/7', label: 'Riyadh & KSA implementation support' },
    ],
    overview: {
      heading: 'Know what you have, where it sits and when to reorder — in real time',
      paragraphs: [
        'Our Inventory Management System replaces spreadsheets and disconnected warehouse logs with one live source of truth across every branch, depot and retail store in Saudi Arabia. Every goods receipt, bin transfer, stock issue and return updates inventory balances immediately.',
        'Built for distributors, manufacturers, pharmacies, spare-parts dealers and retail chains across Riyadh, Jeddah and Dammam, the platform supports Arabic and English interfaces, barcode and RFID handhelds, batch and expiry (FEFO) rules and direct sync with SAP, Oracle, Dynamics 365 and Visage ERP.',
      ],
      glance: [
        'Live multi-warehouse, zone, aisle and bin-level stock tracking',
        'Handheld barcode, QR and RFID scanning for receiving, picking and cycle counts',
        'Batch, lot, serial number and FEFO expiry alerts for pharma and food',
        'Automated min/max reorder points that raise purchase requests automatically',
        'Two-way REST API sync with ERP, accounting, POS and e-commerce platforms',
      ],
    },
    featuresHeading: 'Built for high-volume warehouses and growing distributors',
    features: [
      {
        title: 'Multi-Warehouse & Bin Control',
        desc: 'Track stock across central depots, cold stores, regional branches and service vans from one unified dashboard.',
        tags: ['Unlimited locations', 'Zone & bin mapping', 'Inter-branch transfers', 'Live stock ledger'],
      },
      {
        title: 'Barcode & RFID Scanning',
        desc: 'Scan items at receiving, put-away, order picking and physical stocktakes using rugged handhelds or mobile devices.',
        tags: ['1D / 2D barcodes', 'QR labels', 'RFID readers', 'Offline sync'],
      },
      {
        title: 'Batch, Serial & Expiry (FEFO)',
        desc: 'Enforce First-Expired, First-Out picking and full lot traceability from supplier receipt to customer invoice.',
        tags: ['Lot tracking', 'Serial numbers', 'Expiry alerts', 'SFDA ready'],
      },
      {
        title: 'Automated Reordering',
        desc: 'Set min/max thresholds and lead times per SKU and warehouse so purchase requests trigger before stockouts occur.',
        tags: ['Min/max levels', 'Low-stock alerts', 'Auto purchase requests', 'Safety stock'],
      },
      {
        title: 'Receiving, Picking & Dispatch',
        desc: 'Streamline goods receipt notes (GRN), pick lists, packing slips and delivery confirmations with full audit trails.',
        tags: ['GRN verification', 'Wave & batch picking', 'Returns handling', 'Proof of delivery'],
      },
      {
        title: 'Valuation & ERP Integration',
        desc: 'Automate FIFO, LIFO or Weighted Average stock valuation and sync seamlessly with finance, procurement and POS.',
        tags: ['FIFO & Weighted Avg', 'SAP & Oracle', 'Visage ERP', 'REST API'],
      },
    ],
    flow: {
      heading: 'How every item moves through your warehouse',
      steps: [
        { title: 'Receive', desc: 'Scan incoming shipments against the PO and print barcode labels.' },
        { title: 'Put away', desc: 'Assign items to optimal zones, racks and bins with batch & expiry data.' },
        { title: 'Track & count', desc: 'Monitor live balances across branches and run fast cycle counts.' },
        { title: 'Pick & pack', desc: 'Follow FEFO/FIFO pick lists to dispatch orders accurately.' },
        { title: 'Replenish', desc: 'Auto-trigger purchase requests whenever stock hits reorder points.' },
      ],
    },
    details: {
      heading: 'Operational depth across every stock workflow',
      groups: [
        {
          title: 'Inventory control & accuracy',
          items: [
            'Real-time stock on hand, reserved, in-transit and available-to-promise',
            'Scheduled cycle counts and blind physical stocktakes without halting operations',
            'Variance reports with approval workflows before stock adjustments post',
            'Multi-unit of measure conversions (cartons, pallets, pieces, weight)',
          ],
        },
        {
          title: 'Traceability & compliance',
          items: [
            'End-to-end lot, batch and serial number genealogy for recalls and warranties',
            'Automated expiry warnings 30, 60 and 90 days ahead of shelf-life limits',
            'Arabic and English labels, packing lists and ZATCA-aligned dispatch records',
            'Role-based access controls and immutable transaction audit logs',
          ],
        },
        {
          title: 'Analytics & cost control',
          items: [
            'ABC classification, dead-stock identification and slow-moving item alerts',
            'Inventory turnover, days-on-hand and carrying cost dashboards',
            'Supplier lead-time and fill-rate tracking across purchase orders',
            'Exportable Excel and PDF reports for management and external auditors',
          ],
        },
        {
          title: 'Deployment & integration',
          items: [
            'Cloud (KSA-hosted) or on-premises deployment to match data-residency policy',
            'Native connectors for SAP, Oracle, Microsoft Dynamics, Odoo and Visage ERP',
            'Webhooks and REST APIs for e-commerce stores and POS terminals',
            'Dedicated Riyadh onboarding, data migration and staff training',
          ],
        },
      ],
    },
    benefits: [
      { title: 'Eliminate stockouts & overstock', desc: 'Accurate live balances and automated reorder points free up tied-up working capital.' },
      { title: 'Zero manual counting errors', desc: 'Barcode and RFID scanning replaces error-prone clipboards and manual spreadsheet entry.' },
      { title: 'Cut expiry & shrinkage loss', desc: 'FEFO picking and bin-level audit trails prevent expired stock and unexplained discrepancies.' },
      { title: 'Scale across Saudi branches', desc: 'Add new warehouses, retail stores or delivery hubs without changing software.' },
    ],
    industries: ['Wholesale & distribution', 'Manufacturing', 'Pharmaceuticals & healthcare', 'Food & cold chain', 'Retail & e-commerce', 'Spare parts & automotive'],
    integrations: ['SAP', 'Oracle ERP', 'Microsoft Dynamics 365', 'Visage ERP', 'Zebra & Honeywell scanners', 'REST API & POS'],
    faqs: [
      { q: 'Can the system manage multiple warehouses across Riyadh, Jeddah and Dammam?', a: 'Yes. You can manage unlimited warehouses, branches, cold rooms and transit locations from one dashboard, with inter-warehouse transfer approvals and consolidated reporting.' },
      { q: 'Does it work with standard barcode and RFID scanners?', a: 'Yes. It works with industrial Android handhelds (Zebra, Honeywell, Datalogic), USB/Bluetooth barcode guns and RFID readers, including offline queuing when Wi-Fi drops.' },
      { q: 'How does batch and expiry tracking work?', a: 'Every incoming lot records its batch number and expiry date at goods receipt. Pick lists automatically direct warehouse staff to the earliest-expiring stock (FEFO) and flag batches approaching expiry.' },
      { q: 'Can it integrate with our existing ERP or accounting software?', a: 'Yes. We integrate cleanly with SAP, Oracle, Microsoft Dynamics, QuickBooks, Odoo and our own Visage ERP via APIs so invoices, purchase orders and stock valuations stay in sync.' },
      { q: 'Is on-premises hosting available inside Saudi Arabia?', a: 'Yes. You can deploy on your own on-premises servers or in KSA-hosted cloud infrastructure to meet Saudi data-residency and NCA security requirements.' },
    ],
    related: ['procurement-automation', 'visage-erp', 'document-management-system'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'document-management-system',
    category: CATEGORY,
    navLabel: 'Document Management System',
    eyebrow: 'Paperless enterprise archiving',
    title: 'Document Management System',
    highlight: 'Document',
    visual: 'pipeline',
    schemaType: 'SoftwareApplication',
    intro:
      'Centralise, digitise and govern every business record — Arabic and English OCR search, automated approval workflows, strict version control and NCA ECC-ready security.',
    metaTitle: 'Document Management System in Saudi Arabia | AbSol',
    metaDescription:
      'Our document management system Saudi Arabia teams trust: Arabic & English OCR, approval workflows, version control and NCA ECC-ready security.',
    keywords:
      'document management system Saudi Arabia, DMS software Riyadh, Arabic OCR document management, electronic archiving system, paperless workflow KSA',
    badges: ['Arabic & English OCR', 'Approval workflows', 'Version control', 'NCA ECC ready', 'Cloud or on-prem'],
    stats: [
      { value: '90%', label: 'Less time spent searching for files' },
      { value: '100%', label: 'Full-text Arabic & English OCR indexing' },
      { value: 'ISO', label: '27001-aligned security & audit trails' },
      { value: '0', label: 'Lost contracts, invoices or approvals' },
    ],
    overview: {
      heading: 'Find any document in seconds — governed, versioned and audit-ready',
      paragraphs: [
        'Our Document Management System (DMS) turns scattered network drives, email attachments and paper filing cabinets into one secure, searchable digital archive. High-accuracy Arabic and English OCR reads scanned contracts, invoices, HR files and correspondence so staff find any record in seconds.',
        'Every file follows structured metadata, retention rules and automated routing for review and sign-off. Built for government entities, banks, healthcare providers and enterprises across Saudi Arabia, it deploys on-premises or in KSA cloud with role-based permissions and complete audit trails.',
      ],
      glance: [
        'Bilingual Arabic and English OCR that indexes scanned PDFs and images automatically',
        'Visual approval workflows with parallel/serial routing, escalations and digital signatures',
        'Check-in/check-out version control so teams always work on the approved copy',
        'Granular role-based access, AES-256 encryption, watermarking and full audit logs',
        'Direct capture from scanners, email, ERP, CRM and mobile devices',
      ],
    },
    featuresHeading: 'Everything required for a compliant paperless organisation',
    features: [
      {
        title: 'Arabic & English OCR Capture',
        desc: 'Batch-scan paper archives and automatically extract searchable text, invoice numbers, dates and metadata.',
        tags: ['Bilingual OCR', 'Auto classification', 'Barcode separation', 'Email ingestion'],
      },
      {
        title: 'Automated Approval Workflows',
        desc: 'Route contracts, invoices, memos and HR requests through multi-step approvals with SLA reminders and escalations.',
        tags: ['Multi-step routing', 'Delegation rules', 'SLA alerts', 'Digital sign-off'],
      },
      {
        title: 'Version Control & Collaboration',
        desc: 'Maintain complete revision history with check-in/check-out locking, side-by-side comparison and instant rollback.',
        tags: ['Major/minor versions', 'Check-in / check-out', 'Annotations', 'Controlled sharing'],
      },
      {
        title: 'Security & NCA ECC Alignment',
        desc: 'Protect sensitive records with role-based permissions, encryption at rest and in transit, watermarking and audit logs.',
        tags: ['RBAC & SSO', 'AES-256 encryption', 'Dynamic watermarks', 'Immutable audit trail'],
      },
      {
        title: 'Retention & Records Governance',
        desc: 'Apply automated retention schedules, legal holds and compliant archival or disposal policies per document type.',
        tags: ['Retention policies', 'Legal hold', 'Archival rules', 'Compliance reports'],
      },
      {
        title: 'Enterprise Integration',
        desc: 'Link documents directly to records in SAP, Oracle, Visage ERP, SharePoint, Active Directory and core banking.',
        tags: ['Active Directory / SSO', 'SAP & Oracle', 'REST API', 'Outlook & Teams'],
      },
    ],
    flow: {
      heading: 'How a document moves from capture to compliant archive',
      steps: [
        { title: 'Capture', desc: 'Scan paper batches, upload files or ingest automatically from email and ERP.' },
        { title: 'Index & OCR', desc: 'Extract Arabic & English text and tag metadata automatically.' },
        { title: 'Route & approve', desc: 'Send through structured review, comments and digital sign-off.' },
        { title: 'Secure & version', desc: 'Lock approved versions with role-based permissions and audit logs.' },
        { title: 'Retain & retrieve', desc: 'Search in seconds and enforce automated retention schedules.' },
      ],
    },
    details: {
      heading: 'Built for every department and compliance audit',
      groups: [
        {
          title: 'Finance & procurement records',
          items: [
            'Central archive for supplier invoices, purchase orders, contracts and ZATCA tax records',
            'Automated matching links between POs, delivery notes and approved invoices',
            'Fast audit packages exported in minutes for external and regulatory inspections',
            'Duplicate-invoice detection and structured approval history',
          ],
        },
        {
          title: 'HR, legal & executive correspondence',
          items: [
            'Digital employee folders covering Iqama, contracts, appraisals and certificates',
            'Contract repository with automated renewal and expiry notifications',
            'Incoming and outgoing official correspondence tracking with reference numbers',
            'Strict confidentiality controls restricting sensitive files to authorised roles',
          ],
        },
        {
          title: 'Security & compliance controls',
          items: [
            'Active Directory, Azure AD and SAML 2.0 single sign-on integration',
            'Full audit trail of every view, download, print, edit and permission change',
            'Watermarking and download restrictions for confidential documents',
            'On-premises or KSA-resident cloud hosting aligned with NCA ECC and PDPL',
          ],
        },
        {
          title: 'Migration & rollout',
          items: [
            'Bulk import from legacy file shares, SharePoint and physical scan centres',
            'Custom folder taxonomies and metadata templates tailored to your departments',
            'Arabic and English user interface with minimal training required',
            'Ongoing local support and SLA maintenance from our Riyadh team',
          ],
        },
      ],
    },
    benefits: [
      { title: 'Instant document retrieval', desc: 'Full-text Arabic and English OCR cuts file search time from hours to seconds.' },
      { title: 'Faster approvals, zero bottlenecks', desc: 'Automated routing with SLA reminders keeps contracts and invoices moving.' },
      { title: 'Audit-ready every day', desc: 'Every access, edit and approval is timestamped in an immutable audit trail.' },
      { title: 'Eliminate paper & storage cost', desc: 'Reclaim office space and protect vital records against physical loss.' },
    ],
    industries: ['Government & public sector', 'Banking & finance', 'Healthcare & hospitals', 'Legal & compliance', 'Construction & engineering', 'Logistics & trading'],
    integrations: ['Active Directory / Entra ID', 'SAP & Oracle', 'Microsoft 365 & Outlook', 'Visage ERP', 'High-speed TWAIN/ISIS scanners', 'REST API'],
    faqs: [
      { q: 'Does the DMS accurately recognise Arabic text in scanned PDFs?', a: 'Yes. Our OCR engine supports both Arabic and English, indexing scanned contracts, letters, stamps and forms so users can search inside document content in either language.' },
      { q: 'Can we host the Document Management System on our own servers in Saudi Arabia?', a: 'Yes. We support full on-premises deployment in your own data centre as well as KSA-hosted private cloud, helping you satisfy NCA ECC and PDPL data-residency policies.' },
      { q: 'How does version control prevent staff from editing outdated files?', a: 'Check-in/check-out locking ensures only one editor modifies a file at a time, automatically incrementing version numbers while keeping every previous version archived for rollback or audit.' },
      { q: 'Can it integrate with our existing Active Directory and ERP?', a: 'Yes. It connects with Active Directory / Entra ID for single sign-on and exposes REST APIs and connectors to link documents with SAP, Oracle, Visage ERP and custom line-of-business systems.' },
      { q: 'How long does implementation take?', a: 'A focused departmental rollout typically goes live in 3 to 5 weeks, including taxonomy design, workflow configuration, Active Directory integration and user training.' },
    ],
    related: ['case-management-system', 'legal-case-management-system', 'procurement-automation'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'time-attendance',
    category: CATEGORY,
    navLabel: 'Time & Attendance System',
    eyebrow: 'Workforce & shift management',
    title: 'Time & Attendance System',
    highlight: 'Attendance',
    visual: 'hub',
    schemaType: 'SoftwareApplication',
    intro:
      'Accurate workforce attendance across every branch and field site in Saudi Arabia — face recognition, fingerprint, GPS mobile clock-in, complex shift rosters, Ramadan hours and one-click payroll export.',
    metaTitle: 'Time & Attendance System in Saudi Arabia | AbSol',
    metaDescription:
      'A time and attendance system Saudi Arabia employers trust: face, fingerprint and GPS clock-in, shifts, overtime, Ramadan hours and payroll reports.',
    keywords:
      'time and attendance system Saudi Arabia, biometric attendance system KSA, face recognition attendance, shift scheduling software, payroll attendance Riyadh',
    badges: ['Face & biometric', 'GPS geofence mobile', 'Saudi Labour Law', 'Ramadan shift rules', 'Payroll ready'],
    stats: [
      { value: '0%', label: 'Buddy punching with biometric verification' },
      { value: '80%', label: 'Faster monthly payroll preparation' },
      { value: '100%', label: 'Saudi Labour Law & Ramadan rule support' },
      { value: 'Multi-site', label: 'Central view across all KSA branches' },
    ],
    overview: {
      heading: 'Every shift, branch and field team tracked accurately — ready for payroll',
      paragraphs: [
        'Our Time & Attendance System brings biometric terminals, mobile GPS clock-ins, shift rosters, leave approvals and overtime calculations into one unified platform. HR and branch managers see live attendance across offices, warehouses, clinics and project sites in real time.',
        'Purpose-built for employers in Saudi Arabia, the system handles split shifts, rotating schedules, grace periods, Saudi Labour Law overtime multipliers, national holidays and Ramadan working hours automatically — exporting clean, verified timesheets directly into payroll and ERP.',
      ],
      glance: [
        'Supports facial recognition, fingerprint, RFID/NFC cards, QR codes and GPS-geofenced mobile apps',
        'Flexible shift engine for fixed, rotating, overnight, split and Ramadan schedules',
        'Automated late arrival, early departure, absence and overtime rule calculations',
        'Employee self-service for leave requests, shift swaps and attendance regularisations',
        'One-click payroll exports and API integration with SAP, Oracle, MenaITech and Visage ERP',
      ],
    },
    featuresHeading: 'Complete attendance control from clock-in to payroll',
    features: [
      {
        title: 'Biometric & Mobile Clock-In',
        desc: 'Connect ZKTeco, Suprema and Hikvision face/fingerprint terminals alongside geofenced iOS and Android mobile apps.',
        tags: ['Face recognition', 'Fingerprint & RFID', 'GPS geofencing', 'Offline punch sync'],
      },
      {
        title: 'Shift & Roster Scheduling',
        desc: 'Build rotating, split, 24/7 hospital/factory and seasonal Ramadan shift schedules with drag-and-drop ease.',
        tags: ['Rotating rosters', 'Split shifts', 'Night shifts', 'Ramadan hours'],
      },
      {
        title: 'Saudi Labour Law & Overtime',
        desc: 'Calculate regular hours, 1.5x overtime, weekend/holiday rates and grace-period policies automatically.',
        tags: ['Labour Law rules', 'Auto overtime', 'Grace periods', 'Public holidays'],
      },
      {
        title: 'Leave & Exception Workflows',
        desc: 'Let staff submit annual leave, sick leave, permissions and missed-punch requests with multi-level manager approvals.',
        tags: ['Self-service portal', 'Leave balances', 'Multi-level approvals', 'Instant alerts'],
      },
      {
        title: 'Multi-Branch Live Dashboards',
        desc: 'Monitor present, late, absent and on-leave headcount across every city, branch and department in real time.',
        tags: ['Live headcount', 'Branch comparisons', 'Department views', 'Exception flags'],
      },
      {
        title: 'Payroll & HR Integration',
        desc: 'Eliminate manual spreadsheet reconciliation with verified monthly timesheets synced straight to payroll.',
        tags: ['One-click export', 'SAP & Oracle', 'MenaITech & Odoo', 'REST API'],
      },
    ],
    flow: {
      heading: 'How daily attendance flows into error-free payroll',
      steps: [
        { title: 'Clock in', desc: 'Staff punch via face/fingerprint terminal, badge or GPS mobile app.' },
        { title: 'Validate', desc: 'Rules match punches against assigned shifts, geofences and grace periods.' },
        { title: 'Approve', desc: 'Managers review late exceptions, overtime and leave requests in one queue.' },
        { title: 'Calculate', desc: 'System computes regular hours, overtime multipliers and deductions.' },
        { title: 'Sync payroll', desc: 'Export verified timesheets directly to your payroll or ERP system.' },
      ],
    },
    details: {
      heading: 'Designed for complex Saudi workforces',
      groups: [
        {
          title: 'Hardware & capture flexibility',
          items: [
            'Real-time push sync from ZKTeco, Suprema, Hikvision and Anviz biometric terminals',
            'Touchless facial recognition with liveness detection for hygiene and speed',
            'Mobile app with GPS geofences and selfie verification for sales and field engineers',
            'Offline buffering on devices so punches are never lost during internet outages',
          ],
        },
        {
          title: 'Compliance & shift policies',
          items: [
            'Built-in Saudi Labour Law rules for weekly rest days, overtime and public holidays',
            'Dedicated Ramadan working-hour templates switchable across Muslim/non-Muslim shifts',
            'Custom late-arrival tiers, deduction rules and flexible start-window policies',
            'Bilingual Arabic and English interface for HR teams and employees',
          ],
        },
        {
          title: 'Manager & employee self-service',
          items: [
            'Web and mobile access to view daily logs, overtime totals and remaining leave',
            'Automated email and app alerts for absenteeism, missed punches and overtime caps',
            'Delegation rules so approvals continue smoothly when a manager is on leave',
            'Full audit log of every manual adjustment and approval',
          ],
        },
        {
          title: 'Reporting & integration',
          items: [
            'Ready-made daily, monthly, lateness, overtime and cost-centre reports in Excel/PDF',
            'Scheduled payroll file generation or direct REST API push to HR/ERP platforms',
            'On-premises or KSA-hosted cloud deployment with role-based data security',
            'Hardware supply, installation and ongoing support across Saudi Arabia',
          ],
        },
      ],
    },
    benefits: [
      { title: 'Stop payroll leakage & buddy punching', desc: 'Biometric and geofenced verification ensures you pay only for actual verified hours.' },
      { title: 'Close payroll in hours, not days', desc: 'Automated overtime, shift and leave calculations remove manual Excel reconciliations.' },
      { title: 'Full Saudi compliance built in', desc: 'Ramadan schedules, overtime rules and holiday calendars stay accurate year-round.' },
      { title: 'Real-time visibility across every site', desc: 'See attendance across Riyadh headquarters, remote branches and field teams instantly.' },
    ],
    industries: ['Healthcare & hospitals', 'Manufacturing & factories', 'Retail & hospitality', 'Construction & contracting', 'Logistics & warehousing', 'Corporate & government'],
    integrations: ['ZKTeco, Suprema & Hikvision', 'SAP & Oracle HCM', 'Microsoft Dynamics', 'MenaITech & Jisr', 'Visage ERP', 'REST API & Excel/CSV'],
    faqs: [
      { q: 'Does it work with our existing ZKTeco or Suprema biometric devices?', a: 'Yes. The platform connects directly with most ZKTeco, Suprema, Hikvision and Anviz facial recognition and fingerprint terminals, pulling punches in real time without replacing your hardware.' },
      { q: 'Can field staff and remote employees clock in from their phones?', a: 'Yes. Our mobile clock-in supports GPS geofencing around job sites or client locations with optional selfie/face verification so field teams are tracked accurately.' },
      { q: 'Does the system handle Ramadan working hours and Saudi overtime rules?', a: 'Yes. You can configure Ramadan schedules once and apply them automatically each year, alongside Saudi Labour Law overtime rates, weekend rules and national holidays.' },
      { q: 'Can we manage multiple branches from one central HR dashboard?', a: 'Yes. Head office HR sees live attendance across all branches in Saudi Arabia while branch managers only see and approve exceptions for their assigned locations.' },
      { q: 'How does it connect to our payroll system?', a: 'Verified monthly attendance, overtime and leave summaries export in one click to Excel/CSV templates or sync automatically via REST API with SAP, Oracle, Dynamics, Visage ERP and local KSA payroll platforms.' },
    ],
    related: ['inventory-management-system', 'visage-erp', 'document-management-system'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'procurement-automation',
    category: CATEGORY,
    navLabel: 'Procurement Automation System',
    eyebrow: 'Enterprise solutions',
    title: 'Procurement Automation System',
    highlight: 'Automation',
    intro:
      'Automate purchasing, vendor management and invoice processing in one platform — lower costs, faster approvals and full visibility into every riyal you spend.',
    metaTitle: 'Procurement Automation System in Saudi Arabia | Absolute Solutions',
    metaDescription:
      'Procurement automation for Saudi organisations: auto purchase orders, vendor portal, 3-way invoice matching, spend analytics and SAP/Oracle integration.',
    keywords:
      'procurement automation system, procurement software Saudi Arabia, purchase order automation, vendor management system Riyadh, invoice processing automation, spend analytics',
    badges: ['Auto PO generation', '3-way matching', 'Vendor portal', 'SAP & Oracle integration', 'Audit trail'],
    stats: [
      { value: '30%', label: 'Cost reduction target through automation' },
      { value: '60%', label: 'Faster procurement processing' },
      { value: '6', label: 'Integrated modules' },
    ],
    overview: {
      heading: 'Streamline your procurement process from request to payment',
      paragraphs: [
        'Our Procurement Automation System brings purchasing, vendor management and invoice processing together in one platform. Purchase orders are generated and routed for approval automatically, invoices are matched against orders and receipts, and spend is visible in real time.',
        'The result is fewer manual steps, fewer errors and better decisions. Procurement teams spend less time chasing approvals and paperwork, finance gets clean data, and management sees exactly where money goes — by vendor, department and budget line.',
      ],
      glance: [
        'Automated purchase orders with approval workflows and digital signatures',
        'Vendor onboarding, scorecards and contract management in one portal',
        '3-way matching of purchase order, goods receipt and invoice',
        'Real-time spend analytics, budget tracking and forecasting',
        'Integrates with SAP, Oracle, QuickBooks and any system via REST API',
      ],
    },
    featuresHeading: 'A complete procurement automation platform',
    features: [
      { title: 'Automated Purchase Orders', desc: 'Generate and track purchase orders automatically, with approval workflows that follow your delegation of authority.', tags: ['Auto PO generation', 'Approval workflow', 'PO tracking', 'Digital signatures'] },
      { title: 'Vendor Management', desc: 'Onboard vendors, track their performance and manage contracts from a single supplier database and self-service portal.', tags: ['Vendor portal', 'Performance scorecards', 'Contract management', 'Supplier database'] },
      { title: 'Invoice Processing', desc: 'Automate invoice matching, approval and payment processing so suppliers are paid correctly and on time.', tags: ['3-way matching', 'Auto approval', 'Payment integration', 'Expense tracking'] },
      { title: 'Spend Analytics', desc: 'Real-time visibility into procurement spend across vendors, categories and departments.', tags: ['Spend analysis', 'Budget tracking', 'Cost savings', 'Forecasting'] },
      { title: 'ERP Integration', desc: 'Connect with your ERP and accounting systems so master data and transactions stay in sync.', tags: ['SAP', 'Oracle', 'QuickBooks', 'REST API'] },
      { title: 'Compliance & Audit', desc: 'Enforce procurement policy automatically and keep a complete audit trail of every request, approval and payment.', tags: ['Audit trail', 'Policy enforcement', 'Compliance reports', 'Risk management'] },
    ],
    flow: {
      heading: 'From purchase request to payment',
      steps: [
        { title: 'Request', desc: 'Staff raise a purchase request against a budget line.' },
        { title: 'Approve', desc: 'Workflow routes it to the right approvers, with digital sign-off.' },
        { title: 'Order', desc: 'A purchase order is generated and sent to the vendor automatically.' },
        { title: 'Match', desc: 'The invoice is matched to the PO and goods receipt (3-way match).' },
        { title: 'Pay & analyse', desc: 'Payment is released to finance and spend data flows into dashboards.' },
      ],
    },
    details: {
      heading: 'What the system covers',
      groups: [
        { title: 'Purchasing', items: ['Automatic PO creation from approved requests', 'Multi-level approval rules by amount, department and category', 'Digital signatures on approvals', 'PO status tracking from issue to delivery'] },
        { title: 'Suppliers', items: ['Vendor self-registration and onboarding through a portal', 'Performance scorecards on price, quality and delivery', 'Contract records with renewal dates', 'Central supplier database for the whole organisation'] },
        { title: 'Finance', items: ['3-way matching of PO, receipt and invoice', 'Auto-approval of matched invoices within tolerance', 'Payment integration and expense tracking', 'Budget checks before commitments are made'] },
        { title: 'Control & insight', items: ['Complete audit trail of every transaction', 'Policy enforcement and compliance reports', 'Spend analysis, savings tracking and forecasting', 'Stock levels kept optimal through real-time tracking and automated replenishment'] },
      ],
    },
    benefits: [
      { title: 'Greater cost savings', desc: 'Lower procurement costs through automation, better vendor negotiation and full spend visibility.' },
      { title: 'Optimised stock', desc: 'Keep inventory at the right level with real-time stock tracking and automated replenishment.' },
      { title: 'Data-driven decisions', desc: 'Analytics and reporting show where money is spent and where it can be saved.' },
      { title: 'Streamlined procurement', desc: 'One end-to-end process replaces emails, spreadsheets and paper approvals.' },
    ],
    industries: ['Manufacturing', 'Retail', 'Healthcare', 'Construction', 'Government', 'Financial services'],
    integrations: ['SAP', 'Oracle', 'QuickBooks', 'REST API', 'Payment gateways', 'Email notifications'],
    faqs: [
      { q: 'What is a procurement automation system?', a: 'It is software that automates the purchasing cycle — purchase requests, approvals, purchase orders, vendor management, invoice matching and payment — so that procurement runs through one controlled workflow instead of email and spreadsheets.' },
      { q: 'Does it integrate with SAP or Oracle?', a: 'Yes. The system integrates with SAP, Oracle and QuickBooks, and with other systems through a REST API, so vendors, items, orders and invoices stay in sync with your ERP.' },
      { q: 'What is 3-way matching?', a: 'The system compares the purchase order, the goods receipt and the supplier invoice. When all three agree within tolerance, the invoice can be approved automatically; when they do not, it is flagged for review.' },
      { q: 'Can vendors use the system directly?', a: 'Yes. A vendor portal lets suppliers register, keep their details up to date and follow their orders, while your team tracks their performance on scorecards.' },
      { q: 'Which industries is it suited to?', a: 'It is used across manufacturing, retail, healthcare, construction, government and financial services — any organisation that buys goods and services at volume and needs control and visibility.' },
    ],
    related: ['ai-development-outsourcing', 'billing', 'visage-erp'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ai-development-outsourcing',
    category: CATEGORY,
    navLabel: 'AI Development & Outsourcing',
    eyebrow: 'Outsourcing services',
    title: 'AI Development & Outsourcing',
    highlight: 'AI',
    intro:
      'Machine learning engineers, data scientists, NLP and computer vision specialists — as dedicated teams, staff augmentation or fixed-scope projects. From a single AI engineer to a fully staffed AI lab.',
    metaTitle: 'AI Development & Outsourcing Services | Absolute Solutions',
    metaDescription:
      'AI development and AI staff augmentation: machine learning, NLP and LLMs, computer vision, MLOps and AI strategy consulting. Pre-vetted AI talent deployed in two weeks.',
    keywords:
      'AI development outsourcing, AI staff augmentation, machine learning development company, NLP development, computer vision services, MLOps, AI consulting Saudi Arabia',
    badges: ['Machine learning', 'NLP & LLMs', 'Computer vision', 'MLOps', 'AI strategy', 'Staff augmentation'],
    stats: [
      { value: '2 wks', label: 'To deploy pre-vetted AI talent' },
      { value: '20+', label: 'Years of IT experience' },
      { value: '14', label: 'Countries in our partner network' },
      { value: '100%', label: 'Technically vetted talent' },
    ],
    overview: {
      heading: 'World-class AI talent — without the hiring timeline',
      paragraphs: [
        'Our AI practice supplies machine learning engineers, data scientists, NLP specialists, computer vision experts and AI architects. We build end-to-end AI solutions for enterprises, or place specialists directly into your team.',
        'Engagements range from a single AI engineer to a fully staffed offshore AI lab working only on your product. Talent can be in place within weeks, and solutions reach production in months — not years.',
      ],
      glance: [
        'Dedicated AI teams, staff augmentation or fixed-scope projects',
        'Custom models for risk, fraud, demand, churn and anomaly detection',
        'LLM fine-tuning, RAG architecture, chatbots and virtual assistants',
        'Production-grade MLOps with monitoring and automated retraining',
        'AI strategy, ROI modelling and proof-of-concept in 4–6 weeks',
      ],
    },
    featuresHeading: 'AI services, end to end',
    features: [
      { title: 'Machine Learning & Predictive Analytics', desc: 'Custom models for risk, fraud, demand, churn and anomaly detection.', tags: ['Supervised & unsupervised', 'Predictive modelling', 'Time-series forecasting', 'MLOps pipelines'] },
      { title: 'Natural Language Processing', desc: 'Text understanding, text generation and conversational AI for Arabic and English use cases.', tags: ['LLM fine-tuning', 'RAG architecture', 'Sentiment analysis', 'Chatbots & assistants'] },
      { title: 'Computer Vision', desc: 'Real-time image and video understanding for operations, documents and healthcare.', tags: ['Object detection', 'OCR & document AI', 'Medical imaging AI', 'Video analytics'] },
      { title: 'AI Staffing & Team Augmentation', desc: 'Pre-vetted AI talent deployed within two weeks, from one engineer to an offshore AI lab.', tags: ['Dedicated AI teams', 'Staff augmentation', 'AI product managers', 'Offshore AI lab'] },
      { title: 'MLOps & AI Infrastructure', desc: 'Production-grade ML pipelines that keep models accurate, monitored and cost-efficient.', tags: ['MLflow & Kubeflow', 'CI/CD for ML', 'Model monitoring', 'Feature stores'] },
      { title: 'AI Strategy & Consulting', desc: 'Find the AI use cases worth building and prove them before you scale.', tags: ['Maturity assessment', 'PoC development', 'ROI modelling', 'AI roadmap'] },
    ],
    flow: {
      heading: 'How an AI engagement runs',
      steps: [
        { title: 'Requirement analysis', desc: 'Use-case validation workshop and data readiness audit.' },
        { title: 'AI talent matching', desc: 'The right specialists from our pre-vetted pool.' },
        { title: 'Model development', desc: 'Architecture, training, validation and explainability.' },
        { title: 'MLOps & deployment', desc: 'Production deployment behind a REST API, with monitoring.' },
        { title: 'Ongoing support', desc: 'Retraining, drift monitoring and continuous improvement.' },
      ],
    },
    details: {
      heading: 'Service detail',
      groups: [
        { title: 'Custom AI development', items: ['Requirements analysis and use-case validation workshop', 'Data audit and readiness assessment', 'Model architecture design and prototype', 'Training, validation and hyperparameter optimisation', 'Model explainability and bias evaluation', 'Production deployment with a REST API wrapper'] },
        { title: 'AI team staffing', items: ['Role definition and skill specification workshop', 'Shortlisting from a pre-vetted AI talent pool', 'Technical assessment: code test and architecture interview', 'Onboarding within 2 weeks of selection', 'Performance management and talent replacement guarantee', 'Flexible ramp-up and ramp-down'] },
        { title: 'MLOps & deployment', items: ['CI/CD pipeline for automated retraining and deployment', 'Model versioning and experiment tracking with MLflow', 'Data drift and concept drift monitoring with alerting', 'A/B testing of production models', 'Cost optimisation through quantisation, distillation and caching'] },
        { title: 'AI strategy consulting', items: ['AI maturity assessment against an industry benchmark', 'Use-case identification and ROI-based prioritisation', 'Data strategy and architecture roadmap for AI readiness', 'Build vs. buy vs. partner recommendation per use case', 'Proof-of-concept delivery in 4–6 weeks'] },
      ],
    },
    tables: [
      {
        heading: 'Our AI technology stack',
        columns: ['Domain', 'Technologies & platforms'],
        rows: [
          ['ML frameworks', 'TensorFlow, PyTorch, Scikit-learn, XGBoost, LightGBM'],
          ['NLP & LLMs', 'HuggingFace Transformers, OpenAI API, Anthropic Claude, Llama, Mistral'],
          ['Computer vision', 'OpenCV, YOLO, Detectron2, MediaPipe, TensorRT'],
          ['Cloud AI platforms', 'AWS SageMaker, Azure Machine Learning, Google Vertex AI'],
          ['Data engineering', 'Apache Spark, Kafka, Airflow, dbt, Databricks'],
          ['MLOps tools', 'MLflow, Kubeflow, DVC, BentoML, Seldon, Weights & Biases'],
        ],
      },
    ],
    benefits: [
      { title: 'Staffed in 2 weeks', desc: 'Pre-vetted, technically assessed AI engineers join your team in days, not months.' },
      { title: 'Budget certainty', desc: 'Fixed-scope projects delivered on time and within the agreed budget.' },
      { title: 'A full AI lab', desc: 'A complete offshore AI team working only on your product, managed by Absolute Solutions.' },
      { title: 'Strategic advisory', desc: 'An AI roadmap and proof-of-concept from the very start of the engagement.' },
    ],
    industries: ['Banking & fintech', 'Healthcare', 'Retail & e-commerce', 'Logistics', 'Government', 'Telecom'],
    integrations: ['REST APIs', 'AWS', 'Azure', 'Google Cloud', 'Databricks', 'Kafka'],
    faqs: [
      { q: 'How quickly can you add AI engineers to our team?', a: 'Pre-vetted AI engineers can typically be onboarded within two weeks of selection, after a role definition workshop and a technical assessment.' },
      { q: 'What engagement models do you offer?', a: 'Staff augmentation (individual specialists in your team), dedicated AI teams or an offshore AI lab managed by us, and fixed-scope AI projects with an agreed budget.' },
      { q: 'Can you work with large language models (LLMs)?', a: 'Yes. We fine-tune LLMs, build retrieval-augmented generation (RAG) systems, and develop chatbots and virtual assistants using platforms such as OpenAI, Anthropic Claude, Llama and Mistral.' },
      { q: 'How do you keep models accurate after go-live?', a: 'Through MLOps: automated retraining pipelines, experiment tracking with MLflow, data and concept drift monitoring with alerts, and A/B testing of new model versions.' },
      { q: 'We are not sure where AI fits. Where do we start?', a: 'With an AI strategy engagement: a maturity assessment, use-case prioritisation by ROI and a proof-of-concept delivered in 4–6 weeks.' },
    ],
    related: ['quality-assurance-testing-services', 'ibm-solutions', 'healthcare-services-outsourcing'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'maximo-outsourcing',
    category: CATEGORY,
    navLabel: 'Maximo Outsourcing',
    eyebrow: 'Maximo Centre of Excellence',
    title: 'IBM Maximo Outsourcing & Managed Services',
    highlight: 'Maximo',
    intro:
      'Certified Maximo specialists for implementation, application management support, MAS 8.x migration, custom development and 24/7 managed services.',
    metaTitle: 'IBM Maximo Outsourcing & Managed Services | Absolute Solutions',
    metaDescription:
      'IBM Maximo implementation, AMS, MAS 8.x migration on OpenShift, integration with SAP and Oracle, and 24/7 managed services from certified Maximo specialists.',
    keywords:
      'IBM Maximo outsourcing, Maximo managed services, MAS 8 migration, Maximo implementation Saudi Arabia, Maximo AMS, enterprise asset management',
    badges: ['Maximo 7.6.x', 'MAS 8.x migration', '24/7 AMS', 'SAP & Oracle integration', 'IoT & predictive maintenance'],
    stats: [
      { value: 'MAS 8', label: 'Migration-ready methodology' },
      { value: '24/7', label: 'Application management support' },
      { value: '1 hr', label: 'P1 incident response' },
      { value: '60 days', label: 'Post-migration hypercare' },
    ],
    overview: {
      heading: 'Get the full value from your Maximo investment',
      paragraphs: [
        'IBM Maximo is one of the most capable enterprise asset management platforms available — but the in-house expertise to run it well is hard and expensive to keep. Our Maximo Centre of Excellence fills that gap.',
        'Certified consultants, developers, administrators and functional experts deliver fresh implementations, upgrades, ongoing Application Management Services (AMS) and migrations to the Maximo Application Suite (MAS) on OpenShift.',
      ],
      glance: [
        'Implementation and rollout of Maximo 7.6.x and MAS 8.x',
        'SLA-based support: P1 1 hour, P2 4 hours, P3 8 hours, P4 24 hours',
        'Integration with SAP, Oracle EBS, GIS, IoT sensors and SCADA',
        'Reporting with BIRT, Cognos Analytics and Power BI',
        'Training and knowledge transfer for administrators, developers and users',
      ],
    },
    featuresHeading: 'Maximo services we deliver',
    features: [
      { title: 'Implementation & Rollout', desc: 'End-to-end delivery from design to go-live, including data migration and end-user training.', tags: ['Maximo 7.6.x', 'MAS 8.x', 'Data migration', 'User training'] },
      { title: 'Application Management Support', desc: '24/7 monitoring, incident management and proactive optimisation of your Maximo environment.', tags: ['Monitoring', 'P1 1-hour response', 'Patch management', 'Health checks'] },
      { title: 'Custom Development', desc: 'Extensions, integrations and mobile solutions built around how your teams work.', tags: ['Custom apps', 'SAP/Oracle integration', 'IoT & predictive maintenance', 'Maximo Mobile'] },
      { title: 'MAS & Cloud Migration', desc: 'A structured migration to IBM Maximo Application Suite on OpenShift, with low risk.', tags: ['Readiness assessment', 'CP4D / OpenShift', 'Data migration', 'Hypercare'] },
      { title: 'Reporting & Analytics', desc: 'Operational reporting and KPI dashboards that management actually uses.', tags: ['Operational reports', 'Cognos Analytics', 'Power BI', 'KPI frameworks'] },
      { title: 'Training & Knowledge Transfer', desc: 'Certified training programmes and run-books so your team stays in control.', tags: ['Administrator training', 'Developer training', 'End-user training', 'Run-books'] },
    ],
    flow: {
      heading: 'Our implementation path',
      steps: [
        { title: 'Requirements & design', desc: 'Current and future-state process workshops.' },
        { title: 'Maximo installation', desc: 'Environment build for 7.6.x or MAS 8.x.' },
        { title: 'Configuration & development', desc: 'Signed-off design, then configuration and extensions.' },
        { title: 'Data migration', desc: 'Extract, cleanse, transform, load and reconcile.' },
        { title: 'Go-live & support', desc: 'Command centre, hypercare and stabilisation.' },
      ],
    },
    details: {
      heading: 'Service delivery in detail',
      groups: [
        { title: 'Implementation methodology', items: ['Business process workshops (current and future state)', 'Configuration design document signed off before build', 'Data migration: extract, cleanse, transform, load, reconcile', 'Integration design: ERP, GIS, IoT sensors, SCADA', 'User acceptance testing with role-based test scripts', 'Go-live support: command centre, hypercare, stabilisation'] },
        { title: 'Application Management Services', items: ['24/7 monitoring of JVM, database, application server and storage', 'SLA-based incidents: P1 1 hour, P2 4 hours, P3 8 hours, P4 24 hours', 'ITIL-aligned change management (RFC process)', 'Quarterly Maximo health check with performance recommendations', 'IBM fix pack and ifix application in agreed maintenance windows'] },
        { title: 'Integration & IoT', items: ['SAP PM/MM bi-directional integration via IBM MQ or REST', 'Oracle EBS integration: assets, procurement, financials', 'GIS integration with Esri ArcGIS and Google Maps', 'IoT sensor data for condition-based maintenance triggers', 'Predictive maintenance with IBM Maximo Health & Predict'] },
        { title: 'MAS migration', items: ['MAS readiness assessment: version, customisations, integrations', 'Custom code analysis: compatibility, refactoring, regression impact', 'OpenShift cluster sizing and IBM Cloud Pak for Data configuration', 'Parallel run: MAS and 7.6 side by side during cutover', 'Post-migration hypercare with a senior architect on standby for 60 days'] },
      ],
    },
    tables: [
      {
        heading: 'Maximo module expertise',
        columns: ['Module', 'Functional coverage'],
        rows: [
          ['Work Management', 'Work order lifecycle, PM scheduling, job plans, task plans, failure reporting'],
          ['Asset Management', 'Asset hierarchy, rotating assets, condition monitoring, failure codes'],
          ['Inventory Management', 'Storeroom management, reorder points, ABC analysis, kitting'],
          ['Procurement', 'PR/PO lifecycle, vendor master, blanket contracts, service receipts'],
          ['Service Management', 'Service requests, SLA definition, escalation rules, satisfaction surveys'],
          ['Safety Management', 'Lock-out/tag-out plans, safety plans, incident and near-miss tracking'],
        ],
      },
    ],
    benefits: [
      { title: 'Maximise ROI', desc: 'Certified experts help your Maximo investment reach its full operational potential.' },
      { title: 'Reduce downtime', desc: 'Proactive monitoring and preventive maintenance programmes cut unplanned asset failures.' },
      { title: 'MAS ready', desc: 'A proven migration methodology lowers risk and speeds up your move to the cloud.' },
      { title: 'Industry expertise', desc: 'Domain knowledge across utilities, oil & gas, manufacturing and transportation.' },
    ],
    industries: ['Utilities', 'Oil & gas', 'Manufacturing', 'Transportation', 'Facilities management'],
    integrations: ['IBM Maximo 7.6.x', 'MAS 8.x', 'OpenShift', 'IBM Cloud Pak for Data', 'IBM MQ', 'SAP PM/MM', 'Oracle EBS', 'Esri ArcGIS', 'SCADA', 'Cognos', 'Power BI', 'BIRT', 'Maximo Mobile'],
    standards: ['ITIL-aligned change management', 'SLA-based incident management', 'Quarterly health checks'],
    faqs: [
      { q: 'Which Maximo versions do you support?', a: 'We implement and support IBM Maximo 7.6.x and the Maximo Application Suite (MAS 8.x), and we migrate customers from 7.6 to MAS on OpenShift.' },
      { q: 'What are your support response times?', a: 'Our Application Management Services are SLA-based: 1 hour for P1 incidents, 4 hours for P2, 8 hours for P3 and 24 hours for P4, with 24/7 monitoring.' },
      { q: 'How do you reduce risk in a MAS migration?', a: 'We start with a readiness assessment and custom-code analysis, size the OpenShift cluster, run MAS and 7.6 in parallel during cutover, and keep a senior architect on standby for 60 days of hypercare.' },
      { q: 'Can Maximo integrate with SAP or Oracle?', a: 'Yes. We build bi-directional SAP PM/MM integrations via IBM MQ or REST, and Oracle EBS integrations for assets, procurement and financials, plus GIS, IoT and SCADA connections.' },
      { q: 'Do you train our internal team?', a: 'Yes. We run certified training for administrators, developers and end users and hand over run-book documentation.' },
    ],
    related: ['ibm-solutions', 'servers', 'network'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'healthcare-services-outsourcing',
    category: CATEGORY,
    navLabel: 'Health Care Services Outsourcing',
    eyebrow: 'Healthcare outsourcing',
    title: 'Healthcare Services & Outsourcing',
    highlight: 'Healthcare',
    intro:
      'Healthcare IT staffing, medical billing and coding, clinical informatics and healthcare BPO — domain-expert talent for hospitals, insurers and health tech companies.',
    metaTitle: 'Healthcare Services & Outsourcing | Absolute Solutions',
    metaDescription:
      'Healthcare IT staffing, ICD-10 medical coding, billing, healthcare BPO and accreditation support for hospitals, labs, insurers and health tech firms.',
    keywords:
      'healthcare outsourcing, healthcare IT staffing, medical billing and coding, revenue cycle management, healthcare BPO, HL7 FHIR specialists, JCI accreditation support',
    badges: ['Healthcare IT staffing', 'ICD-10 coding', 'Healthcare BPO', 'Arabic & Hijri support', 'Saudi MOH compliance'],
    stats: [
      { value: '98%+', label: 'Coding accuracy SLA' },
      { value: '30–50%', label: 'Lower cost than building in-house' },
      { value: '24 hr', label: 'Standard transcription turnaround' },
      { value: '6', label: 'Healthcare sectors served' },
    ],
    overview: {
      heading: 'Healthcare expertise — deployed at your speed',
      paragraphs: [
        'Our healthcare practice provides specialist talent and managed services across the healthcare value chain — from clinical informatics and health IT implementation to medical billing, coding and healthcare BPO operations.',
        'Because our people already understand clinical workflows, coding standards and regulatory requirements, they are productive from day one. That shortens onboarding and lowers the risk of outsourcing critical work.',
      ],
      glance: [
        'HIS/EMR consultants, HL7 and FHIR specialists, clinical informatics analysts',
        'ICD-10-CM/PCS and CPT coding with a 98%+ accuracy SLA',
        'Patient scheduling, prior authorisation and medical transcription',
        'JCI, ACHSI and ISO 15189 accreditation support',
        'Arabic-language apps, Hijri calendar and Saudi MOH compliance',
      ],
    },
    featuresHeading: 'What we deliver',
    features: [
      { title: 'Healthcare IT Staffing', desc: 'Pre-vetted health IT professionals for implementation and operations teams.', tags: ['HIS/EMR consultants', 'HL7 & FHIR specialists', 'Clinical informatics', 'Healthcare PMs & BAs'] },
      { title: 'Medical Billing & Revenue Cycle', desc: 'ICD-10 coding, claims management and denial resolution that protect your revenue.', tags: ['ICD-10-CM/PCS', 'CPT coding', 'Claims submission', 'Denial management'] },
      { title: 'Healthcare BPO', desc: 'End-to-end outsourcing of administrative operations.', tags: ['Patient scheduling', 'Referral management', 'Medical transcription', 'TPA operations'] },
      { title: 'Quality & Accreditation Staffing', desc: 'Compliance and quality professionals to prepare for and pass accreditation.', tags: ['JCI / ACHSI', 'Infection prevention', 'Regulatory affairs', 'ISO 15189'] },
      { title: 'Health Analytics Staffing', desc: 'Healthcare data professionals who turn clinical and claims data into decisions.', tags: ['Clinical data analysts', 'Health economists', 'Biostatisticians', 'Population health'] },
      { title: 'Managed Healthcare Operations', desc: 'Billing, coding and admin operations run for you as a service, with guaranteed SLAs.', tags: ['End-to-end RCM', 'Accuracy SLA', 'Turnaround guarantee', 'Monthly reports'] },
    ],
    flow: {
      heading: 'How we engage',
      steps: [
        { title: 'Requirement scoping', desc: 'Roles, volumes, SLAs and compliance needs.' },
        { title: 'Talent sourcing', desc: 'Domain-expert candidates from our healthcare pool.' },
        { title: 'Healthcare IT staffing', desc: 'Specialists join your teams or our managed service.' },
        { title: 'System development', desc: 'HIS, integrations and apps where needed.' },
        { title: 'Go-live & support', desc: 'Command centre, optimisation and reporting.' },
      ],
    },
    details: {
      heading: 'Service capability detail',
      groups: [
        { title: 'HIT implementation staffing', items: ['Consultants for Epic, Cerner, Oracle Health and custom HIS', 'HL7 interface engine development and maintenance', 'FHIR API developers for interoperability programmes', 'Go-live support: super users, command centre, issue resolution', 'Post-live workflow optimisation and adoption measurement'] },
        { title: 'Medical billing & coding', items: ['ICD-10-CM diagnosis coding with a 98%+ accuracy SLA', 'CPT procedure coding across major specialties', 'Discharge summary coding with physician query workflow', 'Claims submission to public and private insurers', 'Revenue cycle analytics: first-pass rate, denial rate, net collection rate'] },
        { title: 'Healthcare BPO', items: ['Inbound patient scheduling with appointment reminders', 'Prior authorisation submission and insurer follow-up', 'Insurance eligibility verification before registration', 'Medical transcription: 24-hour standard, 4-hour STAT', 'Member helpdesk for health plans'] },
        { title: 'Compliance & quality', items: ['JCI standard gap assessment and corrective action plans', 'ACHSI survey preparation and mock surveys', 'Clinical trial site audit preparation and regulatory submissions', 'ISO 15189 laboratory QMS implementation', 'Infection prevention programme design and staff training'] },
      ],
    },
    tables: [
      {
        heading: 'Healthcare sectors we serve',
        columns: ['Sector', 'Services'],
        rows: [
          ['Hospitals & clinics', 'HIS/EMR staffing, implementation PMO, quality accreditation support'],
          ['Diagnostic laboratories', 'LIS implementation, LIMS support, IVD regulatory affairs, ISO 15189'],
          ['Health insurance & TPA', 'Claims processing, member services, fraud analytics, actuarial support'],
          ['Pharmaceutical & MedTech', 'Regulatory affairs, clinical data management, pharmacovigilance'],
          ['Public health agencies', 'Health information systems, disease registries, population health analytics'],
          ['Healthcare technology companies', 'Product development staffing, clinical SMEs, QA testing'],
        ],
      },
    ],
    benefits: [
      { title: 'Domain expertise', desc: 'Talent that understands clinical workflows — not just technology.' },
      { title: '30–50% lower cost', desc: 'Compared with building the same capability in-house.' },
      { title: 'Day-one productivity', desc: 'Pre-trained staff need minimal onboarding.' },
      { title: 'Elastic scale', desc: 'Scale operations up or down without redundancy costs.' },
    ],
    industries: ['Hospitals & clinics', 'Diagnostic labs', 'Health insurers & TPAs', 'Pharma & MedTech', 'Public health', 'Health tech'],
    integrations: ['Epic', 'Cerner', 'Oracle Health', 'Custom HIS', 'SAP Healthcare', 'HL7', 'FHIR'],
    standards: ['ICD-10-CM/PCS', 'CPT', 'JCI', 'ACHSI', 'ISO 15189', 'Saudi MOH requirements', 'Hijri calendar'],
    faqs: [
      { q: 'Which health IT platforms do your consultants know?', a: 'Our consultants support Epic, Cerner, Oracle Health and custom HIS implementations, along with HL7 interface engines and FHIR APIs.' },
      { q: 'What coding accuracy do you guarantee?', a: 'ICD-10-CM diagnosis coding is delivered under a 98%+ accuracy SLA, with a physician query workflow for unclear documentation.' },
      { q: 'Can you run our billing and coding operations for us?', a: 'Yes. Under Managed Healthcare Operations we run end-to-end revenue cycle management with an accuracy SLA, a turnaround guarantee and monthly performance reports.' },
      { q: 'Do you help with JCI accreditation?', a: 'Yes. We carry out JCI gap assessments, build corrective action plans, prepare ACHSI surveys with mock surveys, and implement ISO 15189 quality systems for laboratories.' },
      { q: 'Do your solutions support Arabic and the Hijri calendar?', a: 'Yes. We deliver Arabic-language applications with Hijri calendar support, aligned with Saudi Ministry of Health requirements.' },
    ],
    related: ['medical-healthcare-industries-solutions', 'smartonco', 'medical-registry'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'quality-assurance-testing-services',
    category: CATEGORY,
    navLabel: 'Quality Assurance Testing Services',
    eyebrow: 'QA & testing outsourcing',
    title: 'Quality built in — not bolted on',
    highlight: 'built in',
    intro:
      'Manual, automation, performance and security testing embedded in your delivery pipeline — by dedicated QA teams, with proven frameworks and measurable defect elimination.',
    metaTitle: 'QA & Software Testing Services | Absolute Solutions',
    metaDescription:
      'QA and software testing outsourcing: functional, automation, performance, security and accessibility testing by dedicated offshore QA teams.',
    keywords:
      'QA testing services, software testing company Saudi Arabia, test automation services, performance testing, security testing, QA outsourcing, Selenium Playwright testing',
    badges: ['Test automation', 'Performance testing', 'Security testing', 'Accessibility (WCAG)', 'Agile & SAFe'],
    stats: [
      { value: '25+', label: 'Testing types covered' },
      { value: '>95%', label: 'Defects found before release (target)' },
      { value: '3–5×', label: 'Faster execution with automation' },
      { value: '<5%', label: 'Defect leakage (target)' },
    ],
    overview: {
      heading: 'QA that is part of delivery, not a last-minute gate',
      paragraphs: [
        'Our QA & Testing service gives you skilled testers, proven methodologies and modern tools across functional, automation, performance, security and accessibility testing.',
        'We work as a dedicated offshore QA team or through staff augmentation, aligned to your sprints and methodology — Agile, SAFe or waterfall — with a dedicated QA portal for visibility.',
      ],
      glance: [
        'Requirements-based functional and regression testing',
        'Reusable automation suites wired into your CI/CD pipeline',
        'Load and stress testing with JMeter, Gatling and k6',
        'OWASP Top 10, SAST/DAST and penetration testing',
        'WCAG 2.1 AA/AAA accessibility testing',
      ],
    },
    featuresHeading: 'Testing services we provide',
    features: [
      { title: 'Functional Testing', desc: 'Requirements-based manual testing with structured test case management.', tags: ['System testing', 'Integration testing', 'UAT facilitation', 'Regression testing'] },
      { title: 'Test Automation', desc: 'A reusable automation suite that speeds up every release.', tags: ['Selenium / Playwright', 'RestAssured / Karate', 'Appium (mobile)', 'CI/CD integration'] },
      { title: 'Performance Testing', desc: 'Find and fix bottlenecks before your users do.', tags: ['Load testing', 'Stress testing', 'JMeter, Gatling, k6', 'Performance reports'] },
      { title: 'Security Testing', desc: 'Proactive discovery of vulnerabilities before attackers find them.', tags: ['OWASP Top 10', 'Penetration testing', 'SAST / DAST', 'API security'] },
      { title: 'Accessibility Testing', desc: 'Make sure your software is usable by everyone.', tags: ['WCAG 2.1 AA/AAA', 'Screen readers', 'Keyboard navigation', 'Colour contrast'] },
      { title: 'Specialised Domain Testing', desc: 'Testers who know regulated industries, plus mobile and AI/ML testing.', tags: ['Banking / FinTech', 'Healthcare (HL7/FHIR)', 'E-commerce', 'Government portals'] },
    ],
    flow: {
      heading: 'Our testing process',
      steps: [
        { title: 'Test strategy & planning', desc: 'Scope, risks, environments and success criteria.' },
        { title: 'Environment setup', desc: 'Test data, tools and pipelines ready to run.' },
        { title: 'Test execution', desc: 'Manual and automated runs aligned to your sprints.' },
        { title: 'Defect management', desc: 'Log, triage, verify and close — with full traceability.' },
        { title: 'Sign-off & reports', desc: 'Clear go/no-go evidence for every release.' },
      ],
    },
    details: {
      heading: 'Service capabilities in detail',
      groups: [
        { title: 'Functional & regression testing', items: ['Test analysis from requirements, user stories and acceptance criteria', 'Equivalence partitioning, boundary values and decision tables', 'Test management in Jira Xray, TestRail or your preferred tool', 'Sprint-aligned regression pack maintenance', 'Defect lifecycle: log, triage, verify, close'] },
        { title: 'Test automation', items: ['Automation feasibility assessment and ROI calculation', 'Data-driven, keyword-driven and BDD (Cucumber) frameworks', 'Page Object Model UI automation with Selenium or Playwright', 'API contract testing with Pact and schema validation', 'Tests triggered on every pull request or deployment'] },
        { title: 'Performance engineering', items: ['Load profiles, user journeys and think times', 'Baseline measurement and SLA target definition', 'Bottlenecks: database queries, API response, network', 'Infrastructure scaling recommendations', 'Continuous performance regression in pre-production'] },
        { title: 'Security testing', items: ['OWASP Top 10 manual and automated assessment', 'DAST with OWASP ZAP and Burp Suite', 'SAST integrated into CI/CD', 'Infrastructure penetration testing: network, OS, cloud configuration', 'Reports with CVSS scoring and remediation guidance'] },
      ],
    },
    tables: [
      {
        heading: 'QA metrics we target',
        columns: ['Metric', 'Target'],
        rows: [
          ['Defect detection rate', 'More than 95% of defects found before release'],
          ['Test coverage', 'More than 90% of critical and high-priority business flows'],
          ['Automation coverage', '60–80% of the regression suite automated within 3 months'],
          ['Defect leakage', 'Less than 5% of total defects'],
          ['Test execution speed', '3–5× faster than manual-only testing'],
          ['First-pass UAT rate', 'More than 85% of UAT cases pass first time'],
        ],
      },
    ],
    benefits: [
      { title: 'Catch bugs early', desc: 'Defects found in development cost far less to fix than defects found in production.' },
      { title: 'Release faster', desc: 'Automated regression makes frequent, confident deployments possible.' },
      { title: 'Security assured', desc: 'Penetration testing closes vulnerabilities before they can be exploited.' },
      { title: 'Predictable quality cost', desc: 'Offshore QA at 40–60% of onshore cost, with the same or better outcomes.' },
    ],
    industries: ['Banking & FinTech', 'Healthcare', 'E-commerce', 'Government portals', 'SaaS products'],
    integrations: ['Jira Xray', 'TestRail', 'Selenium', 'Playwright', 'Appium', 'RestAssured', 'Karate', 'Cucumber', 'Pact', 'JMeter', 'Gatling', 'k6', 'OWASP ZAP', 'Burp Suite'],
    standards: ['OWASP Top 10', 'WCAG 2.1 AA/AAA', 'CVSS scoring', 'HL7 / FHIR (healthcare)'],
    faqs: [
      { q: 'Can your testers join our existing sprints?', a: 'Yes. We work in your Agile or SAFe cadence, maintain a sprint-aligned regression pack and use your test management tool, such as Jira Xray or TestRail.' },
      { q: 'How much of our regression suite can be automated?', a: 'We typically target 60–80% automation of the regression suite within three months, starting with an automation feasibility and ROI assessment.' },
      { q: 'Which automation tools do you use?', a: 'Selenium and Playwright for web UI, Appium for mobile, RestAssured and Karate for APIs, Pact for contract testing and Cucumber for BDD — integrated into your CI/CD pipeline.' },
      { q: 'Do you do security testing?', a: 'Yes — OWASP Top 10 assessments, DAST with OWASP ZAP and Burp Suite, SAST in CI/CD and infrastructure penetration testing, with CVSS-scored findings and remediation guidance.' },
      { q: 'Can you test healthcare or banking systems?', a: 'Yes. We have domain testers for banking and FinTech, healthcare (including HL7/FHIR interfaces), e-commerce and government portals.' },
    ],
    related: ['ai-development-outsourcing', 'ibm-solutions', 'raptor-eye'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ibm-solutions',
    category: CATEGORY,
    navLabel: 'IBM Sphere & Message Brokers',
    eyebrow: 'Outsourcing services',
    title: 'IBM WebSphere & Message Broker Specialists',
    highlight: 'IBM',
    intro:
      'Outsourced IBM WebSphere and Message Broker resources for IBM MQ, E-SQL coding, message flow development and enterprise system integration — on contract, per project or fully managed.',
    metaTitle: 'IBM WebSphere & Message Broker Outsourcing | Absolute Solutions',
    metaDescription:
      'Specialist resources for IBM WebSphere Message Broker, IBM MQ, E-SQL and message flow development for enterprise system integration, with on-call production support.',
    keywords:
      'IBM WebSphere Message Broker outsourcing, IBM MQ support, E-SQL developer, message flow development, IBM integration specialists Saudi Arabia, middleware support',
    badges: ['IBM MQ', 'WebSphere expert', 'E-SQL coding', 'Message flows', 'On-call production support'],
    stats: [
      { value: '20+', label: 'Years of IT outsourcing' },
      { value: '14', label: 'Countries in our network' },
      { value: '24/7', label: 'On-call operations support' },
    ],
    overview: {
      heading: 'IBM middleware expertise, exactly when you need it',
      paragraphs: [
        'We supply IBM WebSphere and Message Broker specialists on a contract, project or fully managed basis, covering the IBM integration stack from IBM MQ and WebSphere Message Broker to message flow development and system integration.',
        'Banks, telecom operators and large enterprises use our specialists to keep critical integrations running, deliver new interfaces and modernise their middleware — without the cost of permanently hiring and retaining scarce skills.',
      ],
      glance: [
        'Support and troubleshooting for WebSphere Message Broker and IBM MQ',
        'E-SQL coding for message transformation and routing',
        'XML and non-XML message sets',
        'Message flow design for enterprise system integration',
        'On-call production support and knowledge transfer',
      ],
    },
    featuresHeading: 'Product capabilities',
    features: [
      { title: 'IBM MQ Support', desc: 'Support and troubleshooting for WebSphere Message Broker and the IBM MQ queue infrastructure.', tags: ['IBM MQ', 'WebSphere Message Broker', 'Troubleshooting', 'Issue resolution'] },
      { title: 'E-SQL Development', desc: 'E-SQL coding and message sets for both XML and non-XML messages.', tags: ['E-SQL coding', 'XML message sets', 'Non-XML messages'] },
      { title: 'Message Flow Development', desc: 'Interfaces built with message flows that integrate your enterprise systems.', tags: ['Message flows', 'System integration', 'Interface development', 'Flow design'] },
      { title: 'System Documentation', desc: 'Thorough architecture and maintenance documentation your team can rely on.', tags: ['Technical docs', 'System architecture', 'Maintenance docs', 'Knowledge transfer'] },
      { title: 'Technology Evaluation', desc: 'Assessment of new IBM releases and recommendations for upgrades and improvements.', tags: ['Technology assessment', 'Upgrade planning', 'Best practices'] },
      { title: 'On-Call Operations Support', desc: 'Specialists on call for production incidents, around the clock.', tags: ['On-call support', 'Production support', 'Incident response', '24/7'] },
    ],
    flow: {
      heading: 'How a message moves through the broker',
      steps: [
        { title: 'Source systems', desc: 'Core banking, ERP, CRM and channel applications.' },
        { title: 'Message flow design', desc: 'Routing, validation and error handling.' },
        { title: 'E-SQL transformation', desc: 'Mapping XML and non-XML formats.' },
        { title: 'IBM Message Broker', desc: 'Reliable delivery over IBM MQ.' },
        { title: 'Target systems', desc: 'The right data, in the right format, every time.' },
      ],
    },
    details: {
      heading: 'Service scope',
      groups: [
        { title: 'Core IBM services', items: ['IBM WebSphere / Message Broker specialist resources', 'Support and troubleshooting for Message Broker and IBM MQ', 'E-SQL coding for message transformation and routing', 'Building XML and non-XML message sets'] },
        { title: 'Integration development', items: ['Interfaces built with message flows and message sets', 'Flows that integrate enterprise systems', 'Enterprise integration architecture design and implementation', 'Adapters and connectors for third-party systems', 'Tuning and optimisation of existing message flows'] },
        { title: 'Documentation & knowledge', items: ['Architecture documentation', 'Ongoing technical maintenance documentation', 'Knowledge transfer to your technical team', 'Training and mentoring of in-house middleware teams', 'Best-practice documentation for WebSphere environments'] },
        { title: 'Advisory & support', items: ['On-call support for production incidents', 'Assessment of new IBM releases and features', 'Platform improvement and upgrade recommendations', 'Capacity planning and performance analysis', 'Regulatory and compliance support for middleware environments'] },
      ],
    },
    benefits: [
      { title: 'Specialist expertise', desc: 'Certified IBM WebSphere and Message Broker specialists, available when you need them.' },
      { title: 'Cost effective', desc: 'Avoid the cost of permanently hiring, training and retaining scarce IBM skills.' },
      { title: 'Fast response', desc: 'On-call operations support for rapid incident response.' },
      { title: 'Knowledge transfer', desc: 'Specialists document their work and transfer knowledge throughout the engagement.' },
    ],
    industries: ['Saudi banks', 'Telecom operators', 'Large enterprises', 'Government'],
    integrations: ['IBM MQ', 'IBM WebSphere Message Broker', 'E-SQL', 'XML', 'Non-XML formats', 'Third-party adapters & connectors'],
    faqs: [
      { q: 'Can you provide IBM Message Broker resources on a contract basis?', a: 'Yes. Specialists are available on contract, per project or as a fully managed service, depending on how much ownership you want to keep in-house.' },
      { q: 'Do you support both XML and non-XML messages?', a: 'Yes. Our developers write E-SQL and build message sets for XML and non-XML formats, covering transformation and routing.' },
      { q: 'Is production support available out of hours?', a: 'Yes. We provide on-call operations support for production incidents, available 24/7.' },
      { q: 'Can you help us upgrade our IBM middleware?', a: 'Yes. We assess new IBM releases, recommend improvements and upgrades, and carry out capacity planning and performance analysis.' },
      { q: 'Will our own team be able to maintain the integrations?', a: 'Yes. Our specialists document architecture and maintenance procedures and train and mentor your in-house middleware team.' },
    ],
    related: ['maximo-outsourcing', 'mci-link', 'federal-reporting'],
  },
];
