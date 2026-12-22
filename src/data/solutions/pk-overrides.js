// Authentic Pakistan B2B market overrides for the 12 Phase 1 Pakistan service pages (en-PK).
// Every entry satisfies the 4-part Publish Gate (local use case, local integrations,
// Lahore DHA Phase 6 / PKT engagement model, and 4 unique Pakistan-specific FAQs).

export const PK_OVERRIDES = {
  'inventory-management-system': {
    metaTitle: 'Inventory Management System in Pakistan | AbSol',
    metaDescription:
      'Multi-warehouse inventory software in Pakistan with barcode/RFID tracking, PKR costing, FBR POS sync and offline branch support from our Lahore team.',
    eyebrow: 'Pakistan inventory & warehouse software',
    title: 'Inventory Management System in Pakistan',
    highlight: 'Inventory Management',
    intro:
      'Gain real-time stock control across factories, regional godowns and distribution hubs in Lahore, Karachi, Faisalabad and Multan with batch, expiry and serial tracking built for Pakistani supply chains. Eliminate stockouts, pilferage and reconciliation gaps with PKR landed-cost valuation, barcode scanning and offline-resilient branch sync.',
    localUseCase: {
      heading: 'Unifying 6 regional godowns for a Karachi & Punjab FMCG and pharma distributor',
      scenario:
        'A national FMCG and pharmaceutical distributor operating six warehouses across Karachi, Hyderabad, Multan and Lahore relied on delayed end-of-day Excel sheets, causing near-expiry write-offs and mismatched inter-branch transfer balances.',
      outcome:
        'Rolling out our barcode-enabled Inventory Management System with FEFO expiry alerts, PKR moving-average costing and mobile goods-receipt cut stock-count variance by 81% and halved order-dispatch times across all six hubs.',
    },
    localIntegrations: [
      'FBR Digital Invoicing & POS Stock Sync',
      'Zebra & Honeywell Barcode / UHF RFID Scanners',
      'Visage ERP, SAP & Oracle Financials',
      'TCS, Leopards & PostEx Dispatch APIs',
      'Factory Weighbridge & Gate-Pass Systems',
      'Power BI & Custom SQL Reporting',
    ],
    engagementModel: {
      heading: 'Lahore-led warehouse rollout & local PKT support',
      delivery:
        'Delivered from our Lahore DHA Phase 6 engineering center with on-site warehouse setup, SKU migration and scanner training across Lahore, Karachi, Islamabad, Faisalabad and Multan.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT helpdesk with priority dispatch-floor escalation.',
      pricingModel:
        'Milestone-based PKR implementation with perpetual on-premises licensing or annual multi-warehouse subscription.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — supports FBR stock-to-invoice reconciliation, DRAP batch-lot traceability for pharma warehouses, and immutable PKR inventory audit trails.',
    localFaqs: [
      {
        q: 'Does warehouse scanning keep working during load-shedding or PTCL/internet drops?',
        a: 'Yes. Branch terminals and handheld scanners cache receipts, dispatches and gate passes locally and sync automatically to headquarters as soon as connectivity returns, with conflict checks built in.',
      },
      {
        q: 'Can the system calculate PKR landed cost including customs duty, GD charges and local freight?',
        a: 'Yes. You can allocate customs duty, regulatory duty, clearing-agent fees and inter-city transport costs per import shipment so item-level PKR margins stay accurate.',
      },
      {
        q: 'Does it integrate with FBR Digital Invoicing and our existing accounting software?',
        a: 'Yes. Stock movements and dispatch invoices connect directly with FBR Digital Invoicing schemas as well as Visage ERP, SAP, Oracle, QuickBooks and Tally ledgers.',
      },
      {
        q: 'Can your Lahore team travel on-site to our godowns in Karachi or Faisalabad for go-live?',
        a: 'Yes. Our implementation engineers conduct on-site bin labelling, barcode printer calibration and storekeeper training at warehouses nationwide.',
      },
    ],
  },

  'document-management-system': {
    metaTitle: 'Document Management System (DMS) in Pakistan | AbSol',
    metaDescription:
      'Paperless DMS software in Pakistan with Urdu/English OCR, SECP & FBR audit trails, approval workflows and on-premises hosting built in Lahore.',
    eyebrow: 'Pakistan enterprise DMS',
    title: 'Document Management System in Pakistan',
    highlight: 'Document Management',
    intro:
      'Replace physical box files, couriered approval folders and scattered shared drives across Pakistani head offices and regional branches with a searchable, access-controlled digital repository. Built for Urdu and English records, our DMS enforces version control, multi-level sign-offs and tamper-evident retention policies.',
    localUseCase: {
      heading: 'Digitising 400,000+ contract and regulatory files for an Islamabad energy & engineering group',
      scenario:
        'An Islamabad-headquartered energy and EPC contractor stored land leases, vendor agreements, customs GDs and SECP board resolutions in physical rooms across three cities, delaying internal audits and management approvals by days.',
      outcome:
        'Deploying our on-premises DMS with high-speed bulk scanning, bilingual OCR indexing and automated approval routing reduced document retrieval from 3 hours to under 15 seconds while creating a clean audit trail.',
    },
    localIntegrations: [
      'Urdu & English OCR Full-Text Indexing',
      'Microsoft Active Directory, Office 365 & SharePoint',
      'Fujitsu, Canon & Kodak Production Scanners',
      'SAP, Oracle & Visage ERP Document Attachments',
      'PKI Digital Signatures & Approval Stamps',
      'On-Premises SAN & Private Cloud Storage',
    ],
    engagementModel: {
      heading: 'On-premises or private-cloud rollout from Lahore',
      delivery:
        'Implemented by our Lahore DHA Phase 6 team with on-site taxonomy design, scanner calibration and departmental training in Islamabad, Lahore and Karachi.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT support desk with named account engineer.',
      pricingModel:
        'PKR fixed-scope deployment with perpetual on-premises licence or annual enterprise AMC — no per-seat USD lock-in.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified processes — designed to help Pakistani enterprises maintain immutable document retention aligned with SECP archiving, FBR audit requests and SBP record-keeping guidelines.',
    localFaqs: [
      {
        q: 'Can the DMS search inside scanned Urdu and English stamped documents?',
        a: 'Yes. Our OCR pipeline indexes both English and Urdu printed documents, stamped vouchers and multi-page PDFs so staff can search by NTN, contract number, CNIC or keyword.',
      },
      {
        q: 'Can we host all documents on our own servers inside Pakistan?',
        a: 'Yes. Most Pakistani banks, energy firms and conglomerates deploy our DMS fully on-premises inside their local data centres or private VPCs so sensitive files never leave their network.',
      },
      {
        q: 'How do you handle migrating thousands of legacy folders from file servers and paper archives?',
        a: 'We provide batch-ingestion tools, barcode cover sheets for bulk scanning and automated metadata mapping so legacy archives are indexed without halting daily office work.',
      },
      {
        q: 'Are licensing and AMC fees billed locally in PKR?',
        a: 'Yes. Local enterprises can contract and renew in PKR with milestone-based implementation and predictable annual maintenance.',
      },
    ],
  },

  'time-attendance-system': {
    metaTitle: 'Biometric Time & Attendance System in Pakistan | AbSol',
    metaDescription:
      'Biometric time and attendance software in Pakistan for factories and offices — ZKTeco/Hikvision sync, shift overtime rules and PKR payroll export.',
    eyebrow: 'Pakistan workforce & biometric attendance',
    title: 'Time & Attendance System in Pakistan',
    highlight: 'Time & Attendance',
    intro:
      'Automate multi-shift attendance, overtime calculations and leave balances across Pakistani factories, corporate offices and distributed field teams without manual spreadsheet clean-up. Our platform syncs directly with ZKTeco and Hikvision biometric devices and outputs verified hours straight into your PKR payroll.',
    localUseCase: {
      heading: 'Eliminating payroll disputes across 3,200 workers for a Faisalabad textile export group',
      scenario:
        'A Faisalabad and Sheikhupura apparel manufacturer running three rotating shifts across four plants lost four days every month reconciling paper shift-swap slips, buddy-punching and night-shift overtime sheets.',
      outcome:
        'Centralising 28 facial-recognition terminals onto our Time & Attendance System automated shift-allowance rules, Ramadan timings and gazetted holiday calendars — cutting payroll prep from 4 days to 3 hours.',
    },
    localIntegrations: [
      'ZKTeco & Hikvision Face / Fingerprint Terminals',
      'Suprema & Anviz Biometric Hardware',
      'GPS Geo-Fenced Mobile Attendance (iOS & Android)',
      'Visage ERP, SAP SuccessFactors & Local PKR Payroll',
      'EOBI, PESSI & SESSI Contribution Exports',
      'WhatsApp & SMS Absence / Late-Arrival Alerts',
    ],
    engagementModel: {
      heading: 'Factory-floor & corporate rollout across Pakistan',
      delivery:
        'Delivered from our Lahore DHA Phase 6 center with on-site device integration and HR/timekeeper training in Lahore, Faisalabad, Sialkot, Gujranwala, Islamabad and Karachi.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT with priority month-end payroll-closing support.',
      pricingModel:
        'PKR per-site or tiered employee licensing with fixed-scope installation and optional annual AMC.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — supports Pakistan Factories Act overtime rules, gazetted holiday schedules and clean working-hour audit logs for export buyer social audits (WRAP / BSCI).',
    localFaqs: [
      {
        q: 'Will it work with the ZKTeco or Hikvision machines we already installed at our plants?',
        a: 'Yes. Our middleware connects natively to existing ZKTeco, Hikvision, Suprema and Anviz terminals over LAN, VPN or cloud push protocols without forcing hardware replacement.',
      },
      {
        q: 'What happens to worker punches if a factory loses power or internet connectivity?',
        a: 'Biometric terminals store punches in internal memory on battery backup, and our local sync agent automatically pulls and reconciles every delayed log once power or internet is restored.',
      },
      {
        q: 'Can it handle rotating 3-shift textile rosters, Ramadan hours and custom overtime slabs?',
        a: 'Yes. You can configure rotating night shifts, grace periods, seasonal Ramadan office timings, gazetted holidays and single/double overtime rules by department or grade.',
      },
      {
        q: 'Does it export attendance directly to our existing PKR payroll and EOBI/PESSI sheets?',
        a: 'Yes. Verified payable days, overtime hours and unpaid leaves export cleanly via API or formatted templates to Visage ERP, SAP, Odoo and local payroll sheets.',
      },
    ],
  },

  'procurement-automation': {
    metaTitle: 'Procurement Automation Software in Pakistan | AbSol',
    metaDescription:
      'Automate PR-to-PO approvals, vendor quotations, WHT/sales-tax checks and 3-way GRN matching in Pakistan — built and supported from our Lahore office.',
    eyebrow: 'Pakistan e-procurement & vendor portal',
    title: 'Procurement Automation System in Pakistan',
    highlight: 'Procurement Automation',
    intro:
      'Bring discipline and auditability to every purchase requisition, comparative statement and purchase order across your Pakistani plants and offices. Prevent unbudgeted spend, email/WhatsApp quotation leaks and duplicate billing with automated FBR Active Taxpayer checks and 3-way GRN matching.',
    localUseCase: {
      heading: 'Cutting PO approval cycles from 9 days to 36 hours for a Punjab industrial manufacturer',
      scenario:
        'A Lahore and Gujranwala building-materials manufacturer issuing 900+ monthly raw-material and spare-part POs struggled with manual Excel comparative sheets, untracked vendor rate hikes and late WHT verification.',
      outcome:
        'Implementing our Procurement Automation System with sealed vendor e-bidding, director mobile approvals and automated 3-way PO-GRN-Invoice matching cut approval cycles by 80% and saved 4.5% on annual indirect spend.',
    },
    localIntegrations: [
      'FBR Active Taxpayer List (ATL) & NTN/STRN Validation',
      'Visage ERP, SAP MM & Oracle Fusion Procurement',
      '3-Way PO, Gate-Pass GRN & Vendor Invoice Matching',
      'Local Bank IBFT & Cheque Payment Batches',
      'Vendor Self-Service RFQ & Quotation Portal',
      'WhatsApp & Email Mobile Approval Notifications',
    ],
    engagementModel: {
      heading: 'Process-aligned rollout with on-site change management',
      delivery:
        'Configured by our Lahore DHA Phase 6 team with on-site workflow mapping and supplier portal onboarding in Lahore, Karachi, Islamabad and industrial estates nationwide.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT functional and technical support.',
      pricingModel:
        'Fixed-scope PKR implementation with departmental or enterprise licensing and annual maintenance options.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering — supports transparent comparative statements, WHT filer-status verification at invoice booking and PPRA-style procurement audit logs.',
    localFaqs: [
      {
        q: 'Can the system check vendor FBR Active Taxpayer (ATL) status before releasing payments?',
        a: 'Yes. Vendor profiles track NTN, STRN and ATL filer status so finance and procurement teams apply the correct withholding-tax rate automatically before payment posting.',
      },
      {
        q: 'Does it support both local PKR purchases and USD/CNY import L/C procurement?',
        a: 'Yes. It manages domestic PKR requisitions as well as foreign-currency proforma invoices, L/C milestones, clearing charges and partial shipment receipts.',
      },
      {
        q: 'Can directors approve urgent purchase orders from their phones while travelling?',
        a: 'Yes. Approvers receive mobile-friendly notifications with the comparative quotation summary, last purchase price history and remaining departmental budget for one-tap sign-off.',
      },
      {
        q: 'Will it integrate with our existing ERP or accounting package?',
        a: 'Yes. Approved POs, GRNs and matched vendor bills post via API or scheduled connectors into Visage ERP, SAP, Oracle, Microsoft Dynamics and QuickBooks.',
      },
    ],
  },

  'quality-assurance-testing': {
    metaTitle: 'QA & Software Testing Services in Pakistan | AbSol',
    metaDescription:
      'Dedicated QA engineers and test automation in Pakistan for banks, fintechs and enterprise apps — Playwright, JMeter load testing and UAT from Lahore.',
    eyebrow: 'Pakistan QA & test engineering',
    title: 'QA & Software Testing Services in Pakistan',
    highlight: 'Software Testing',
    intro:
      'Ship banking platforms, fintech apps, ERPs and enterprise portals with confidence using dedicated QA engineers and test-automation specialists based in Pakistan. From Playwright and Appium regression suites to salary-day load testing and independent UAT, our team catches critical defects before customers do.',
    localUseCase: {
      heading: 'Eliminating peak-day crashes for a Karachi digital banking & Raast payments platform',
      scenario:
        'A Karachi fintech and digital wallet provider preparing a major Raast P2M and utility-billing rollout faced recurring regressions across Android, iOS and core middleware under month-end salary-day traffic spikes.',
      outcome:
        'Our dedicated QA pod built a 350-case Playwright and API automation suite plus JMeter load profiles simulating 8x peak concurrency — reducing production hotfixes by 78% and cutting release UAT from 10 days to 2 days.',
    },
    localIntegrations: [
      'Playwright, Cypress & Selenium Web Automation',
      'Appium Mobile QA (Android & iOS Real Devices)',
      'Apache JMeter & k6 High-Concurrency Load Testing',
      '1LINK, Raast & Core Banking API Test Harnesses',
      'Jira, Azure DevOps, GitHub Actions & GitLab CI',
      'Postman, REST, GraphQL & ISO 8583 / ISO 20022',
    ],
    engagementModel: {
      heading: 'Dedicated QA pods or fixed-scope UAT in Pakistan',
      delivery:
        'Delivered from our Lahore DHA Phase 6 QA lab with hybrid or on-site UAT engineers available for client offices in Lahore, Karachi and Islamabad.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT sprint-aligned collaboration plus release-night coverage.',
      pricingModel:
        'Monthly dedicated QA engineers in PKR, fixed-scope automation build, or pre-go-live release audit.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified QA practice — delivers signed UAT traceability matrices, load-test evidence and defect sign-off reports helping financial institutions align with SBP technology governance guidelines.',
    localFaqs: [
      {
        q: 'Can your QA engineers work on-site at our Karachi or Islamabad offices during UAT?',
        a: 'Yes. We offer hybrid engagement from our Lahore DHA Phase 6 center as well as on-site QA leads for sensitive banking UAT, cutovers and vendor-acceptance phases.',
      },
      {
        q: 'Can you independently test an ERP or banking system built by a third-party vendor?',
        a: 'Yes. Many Pakistani enterprises hire us as an independent verification partner to audit third-party vendor builds, validate functional requirements and sign off performance before final milestone payment.',
      },
      {
        q: 'Do you test for high-concurrency events like salary day, Eid campaigns or 1LINK peaks?',
        a: 'Yes. Our performance engineers run JMeter and k6 stress and soak tests against staging environments to pinpoint database locks, API bottlenecks and memory leaks before launch.',
      },
      {
        q: 'How are QA engagements priced for Pakistani companies?',
        a: 'You can engage a fixed-scope pre-release QA audit or a dedicated monthly QA engineer/pod billed transparently in PKR with no hidden tooling markups.',
      },
    ],
  },

  'ai-development-outsourcing': {
    metaTitle: 'AI Development Company in Pakistan | AbSol',
    metaDescription:
      'Custom AI, LLM/RAG assistants, Urdu/English document AI and predictive analytics built in Lahore for Pakistani enterprises — private hosting & full IP.',
    eyebrow: 'Pakistan enterprise AI engineering',
    title: 'AI Development Services in Pakistan',
    highlight: 'AI Development',
    intro:
      'Turn practical AI use cases into secure production software with machine learning, LLM/RAG and MLOps engineers based at our Lahore engineering center. We build private corporate knowledge assistants, Urdu/English document extraction pipelines and demand-forecasting models that integrate cleanly with your existing ERP and CRM.',
    localUseCase: {
      heading: 'Automating WhatsApp dealer orders & demand forecasting for a national retail group',
      scenario:
        'A Lahore-headquartered distribution and retail group serving 180+ outlets and 600 dealers processed hundreds of daily voice notes and Roman-Urdu WhatsApp orders manually while struggling with seasonal overstocking.',
      outcome:
        'Our AI pod shipped a private-cloud Urdu/English order-intake assistant and SKU demand-forecasting pipeline in 6 weeks — cutting manual order-entry hours by 64% and improving branch replenishment accuracy by 27%.',
    },
    localIntegrations: [
      'Azure OpenAI, AWS Bedrock & Self-Hosted Open-Weights LLMs',
      'Urdu, Roman-Urdu & English Document OCR / IDP',
      'WhatsApp Business API & Corporate Contact Centres',
      'SAP, Oracle, Visage ERP & SQL Data Warehouses',
      'PostgreSQL pgvector & Qdrant Vector Databases',
      'On-Premises GPU Servers & Private Cloud VPC',
    ],
    engagementModel: {
      heading: 'Low-risk 4–6 week AI pilot with full IP ownership',
      delivery:
        'Engineered at our Lahore DHA Phase 6 AI studio with executive discovery and architecture workshops in Lahore, Karachi and Islamabad.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT engineering and MLOps monitoring.',
      pricingModel:
        'Fixed-scope 4–6 week PKR Proof-of-Concept with agreed KPIs, followed by milestone delivery or a dedicated AI pod.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering — supports private-VPC and on-premises AI deployments with zero third-party model training on your corporate or customer data and 100% client IP ownership.',
    localFaqs: [
      {
        q: 'Can you deploy private or self-hosted AI models so bank and ERP data stays inside Pakistan?',
        a: 'Yes. We deploy open-weights LLMs and private RAG pipelines on your own on-premises GPU servers or private cloud VPCs with role-based access control and PII masking.',
      },
      {
        q: 'Do your AI solutions handle Urdu, Roman Urdu and English business workflows?',
        a: 'Yes. We regularly build multilingual document extraction and WhatsApp/support assistants tuned for Pakistani English, Urdu script and Roman-Urdu customer queries.',
      },
      {
        q: 'How can we validate ROI before committing to a large AI budget?',
        a: 'We start with a scoped 4–6 week Pilot in PKR built against a real slice of your data with measurable accuracy and time-saving benchmarks agreed upfront.',
      },
      {
        q: 'Do we own the full source code, prompts and trained models?',
        a: 'Yes. Every contract transfers 100% intellectual property ownership of code, pipelines, prompts and fine-tuned weights to your organisation, plus handover training for your internal IT staff.',
      },
    ],
  },

  'visage-erp': {
    metaTitle: 'ERP Software in Pakistan — Visage ERP | AbSol',
    metaDescription:
      'Modular ERP software in Pakistan uniting PKR finance, FBR e-invoicing, multi-godown inventory, procurement and payroll — built and supported in Lahore.',
    eyebrow: 'Pakistan modular enterprise ERP',
    title: 'Visage ERP Software in Pakistan',
    highlight: 'Visage ERP',
    intro:
      'Run multi-company accounting, FBR-ready billing, procurement, multi-godown inventory and payroll on one unified platform built and supported in Pakistan. Visage ERP gives growing Pakistani groups and manufacturers full operational visibility without multi-crore foreign USD licence renewals or rigid workflows.',
    localUseCase: {
      heading: 'Consolidating 4 sister companies for a Sialkot & Lahore manufacturing and export group',
      scenario:
        'A four-entity manufacturing and export group across Sialkot and Lahore ran separate Tally ledgers, raw-material Excel sheets and standalone payroll files, taking 18 days to close monthly accounts and reconcile export rebates.',
      outcome:
        'Phasing in Visage ERP across Finance, Inventory, Procurement and HR unified inter-company ledgers, PKR/USD export billing and live factory stock — reducing month-end close to 3 days.',
    },
    localIntegrations: [
      'FBR Digital Invoicing, WHT & Sales Tax Annexures',
      'PRA, SRB, KPRA & BRA Provincial Services Tax Rules',
      'Multi-Currency PKR / USD Export & L/C Accounting',
      'ZKTeco Biometric & Barcode Warehouse Terminals',
      'Local Bank Payment Files (HBL, MCB, Meezan, UBL)',
      'Power BI & Executive Mobile Dashboards',
    ],
    engagementModel: {
      heading: 'Modular PKR rollout backed by our Lahore product team',
      delivery:
        'Direct implementation by the core Visage ERP team at our Lahore DHA Phase 6 center with on-site training in Lahore, Karachi, Islamabad, Faisalabad and Sialkot.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT helpdesk with dedicated month-end closing support.',
      pricingModel:
        'PKR perpetual on-premises licence or predictable annual subscription — start with Finance + Inventory and add modules as you scale.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — supports FBR digital invoicing workflows, withholding and provincial sales-tax reporting, IFRS-aligned charts of accounts and immutable audit trails.',
    localFaqs: [
      {
        q: 'How does Visage ERP pricing compare to dollar-pegged SAP, Oracle or Odoo renewals?',
        a: 'Visage ERP is licensed and supported locally in PKR, shielding Pakistani CFOs from annual USD exchange-rate shocks and per-transaction add-on fees while delivering custom enterprise workflows.',
      },
      {
        q: 'Does it support FBR sales tax, withholding tax and provincial PRA/SRB/KPRA rates out of the box?',
        a: 'Yes. Our Pakistan localisation includes configurable GST, further tax, WHT slabs, provincial service-tax rules and FBR Digital Invoicing integration.',
      },
      {
        q: 'Can you migrate our historical balances and item masters from Tally, QuickBooks or Peachtree?',
        a: 'Yes. Our implementation specialists cleanse and import your chart of accounts, opening trial balances, customer/vendor ledgers and SKU masters with parallel-run verification.',
      },
      {
        q: 'Can we launch Finance and Inventory first instead of a disruptive big-bang migration?',
        a: 'Yes. Visage ERP is modular — most Pakistani companies go live with Finance, Procurement and Inventory in 6–10 weeks, then phase in HR/Payroll and Production.',
      },
    ],
  },

  'raptor-eye-cybersecurity': {
    metaTitle: 'Cybersecurity, SIEM & VAPT in Pakistan | AbSol',
    metaDescription:
      'Raptor Eye SIEM, SOAR and manual VAPT in Pakistan for banks, fintechs and enterprises — 24/7 SOC threat detection supporting SBP security guidelines.',
    eyebrow: 'Pakistan cybersecurity & VAPT',
    title: 'Raptor Eye Cybersecurity & VAPT in Pakistan',
    highlight: 'Raptor Eye',
    intro:
      'Defend Pakistani banks, fintechs, telecoms and corporate networks against ransomware, API exploitation and insider threats with Raptor Eye unified SIEM/SOAR and senior manual VAPT. Correlate firewall, endpoint and core-application logs in real time while generating audit-ready security evidence.',
    localUseCase: {
      heading: 'Accelerating SBP EMI security readiness for an Islamabad fintech & payments platform',
      scenario:
        'An Islamabad payment aggregator and EMI applicant faced scattered firewall, cloud and API gateway logs alongside an upcoming regulatory security assessment that required continuous SIEM monitoring and manual penetration testing.',
      outcome:
        'Deploying Raptor Eye SIEM on-premises and completing a full web, mobile and API VAPT uncovered and helped remediate 19 critical/high logic flaws while cutting mean-time-to-triage from hours to under 12 minutes.',
    },
    localIntegrations: [
      'Fortinet, Palo Alto, Cisco & Sophos Firewalls',
      'Microsoft Entra ID, Sentinel & Windows Event Logs',
      'AWS, Azure & Local On-Premises Data Centres',
      'Core Banking, Mobile App & Raast / 1LINK APIs',
      'CrowdStrike, SentinelOne & Kaspersky EDR',
      'Syslog / CEF & Automated SOC Incident Ticketing',
    ],
    engagementModel: {
      heading: 'On-premises SIEM, managed SOC or standalone VAPT',
      delivery:
        'Delivered by certified security engineers from our Lahore DHA Phase 6 center with on-site scoping and executive debriefs in Islamabad, Karachi and Lahore.',
      supportHours: '24/7 SOC threat monitoring and P1 incident escalation, plus Mon–Sat PKT advisory.',
      pricingModel:
        'PKR annual Raptor Eye licence, managed SOC retainer, or fixed-scope VAPT engagement with complimentary re-testing.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 certified company — Raptor Eye and our VAPT deliverables are engineered to help Pakistani organisations align with SBP Enterprise Technology Governance & Risk Management guidelines, PCI-DSS readiness and ISO 27001 controls.',
    localFaqs: [
      {
        q: 'Do your SIEM and VAPT deliverables help satisfy SBP cybersecurity assessment expectations?',
        a: 'Yes. Our manual VAPT reports include executive summaries, CVSS scoring, reproducible PoCs and re-test verification, while Raptor Eye retains centralised correlation logs to help teams align with SBP technology-risk guidelines.',
      },
      {
        q: 'Can Raptor Eye run 100% on-premises inside our Pakistani data centre?',
        a: 'Yes. Banks, government entities and regulated corporates commonly deploy Raptor Eye fully on-premises so security telemetry and log archives never leave Pakistan.',
      },
      {
        q: 'How is your manual VAPT different from an automated vulnerability scan?',
        a: 'Beyond automated CVE checks, our pentesters manually test authentication bypass, IDOR, privilege escalation, payment/OTP tampering and chained API exploits — plus we include one full verification re-test after fixes.',
      },
      {
        q: 'Can we start with a standalone web, mobile or network VAPT before adopting SIEM?',
        a: 'Yes. Most clients start with a 2–3 week fixed-scope VAPT priced in PKR to baseline their security posture before rolling out continuous SIEM monitoring.',
      },
    ],
  },

  'billing-tax-automation': {
    metaTitle: 'FBR e-Invoicing & Billing System in Pakistan | AbSol',
    metaDescription:
      'Automated billing, FBR Digital Invoicing, POS integration and PRA/SRB/KPRA tax calculation in Pakistan — real-time QR codes and ERP sync from Lahore.',
    eyebrow: 'Pakistan FBR e-invoicing & billing',
    title: 'Billing & FBR Tax Automation in Pakistan',
    highlight: 'FBR Tax Automation',
    intro:
      'Automate high-volume B2B, utility and retail invoicing across Pakistan with real-time FBR Digital Invoicing, QR fiscalisation and multi-province tax calculation. Eliminate manual Annex-C mismatches, late credit-note filings and payment-reconciliation bottlenecks without ripping out your core ERP.',
    localUseCase: {
      heading: 'Automating 14,000+ monthly FBR digital invoices for a Lahore & Karachi retail network',
      scenario:
        'A Tier-1 consumer-electronics retailer and wholesaler operating 35 branches across Lahore, Karachi and Rawalpindi faced recurring POS sync failures, manual GST return errors and delayed 1BILL payment posting.',
      outcome:
        'Deploying our Billing & Tax Automation layer unified real-time FBR fiscalisation, offline queue resilience and automated 1LINK payment reconciliation — cutting monthly sales-tax closing from 6 days to same-day sign-off.',
    },
    localIntegrations: [
      'FBR Digital Invoicing & POS Fiscalisation API',
      'PRA (Punjab), SRB (Sindh), KPRA & BRA Tax Engines',
      '1LINK 1BILL, Raast QR, JazzCash & EasyPaisa',
      'SAP, Oracle, Odoo, Microsoft Dynamics & Visage ERP',
      'Thermal POS Printers & FBR QR Code Generators',
      'Automated WhatsApp & Email PDF Invoice Delivery',
    ],
    engagementModel: {
      heading: 'Rapid FBR connector & billing rollout from Lahore',
      delivery:
        'Integrated by our Lahore DHA Phase 6 specialists with on-site POS/ERP testing and tax-team onboarding across Lahore, Karachi, Islamabad and Rawalpindi.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT with priority FBR return-deadline desk.',
      pricingModel:
        'Fixed-scope PKR integration plus annual regulatory-schema update AMC.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — supports FBR Digital Invoicing and POS integration schemas, federal GST, withholding tax and provincial PRA/SRB/KPRA tax rules.',
    localFaqs: [
      {
        q: 'Can you connect our existing SAP, Oracle or custom ERP to FBR Digital Invoicing without replacing it?',
        a: 'Yes. Our middleware plugs into your current ERP or POS via REST APIs or database connectors, handles JSON signing, FBR invoice numbers and QR generation, and writes statuses back automatically.',
      },
      {
        q: 'What happens at our branches if FBR servers or store internet go down mid-day?',
        a: 'Invoices are issued with zero checkout freeze, queued securely in an encrypted local buffer and automatically transmitted and reconciled with FBR the moment connectivity resumes.',
      },
      {
        q: 'Does the billing engine handle both federal FBR GST and provincial PRA, SRB and KPRA service taxes?',
        a: 'Yes. Tax rules map by HS code, customer NTN/STRN, filer status and province of service delivery, automatically applying federal GST, further tax, WHT and provincial rates.',
      },
      {
        q: 'Can customers pay invoices via 1LINK 1BILL or Raast with automatic ledger reconciliation?',
        a: 'Yes. Every invoice can carry a 1BILL consumer ID or dynamic Raast QR so settled payments automatically mark invoices paid in your finance ledger.',
      },
    ],
  },

  'hospital-information-systems': {
    metaTitle: 'Hospital Management Software (HIS) in Pakistan | AbSol',
    metaDescription:
      'Hospital Information System (HIS) in Pakistan — OPD/IPD EMR, lab LIS, pharmacy, Sehat Card and corporate panel billing built and supported from Lahore.',
    eyebrow: 'Pakistan healthcare & HIS',
    title: 'Hospital Information Systems in Pakistan',
    highlight: 'Hospital Information',
    intro:
      'Unify OPD reception, IPD wards, electronic medical records, laboratory analysers, pharmacy stock and corporate panel billing inside one fast Hospital Information System built for Pakistani medical complexes. Reduce patient waiting times, curb pharmacy leakage and accelerate insurer and Sehat Sahulat claim settlements.',
    localUseCase: {
      heading: 'Digitising OPD, IPD, lab & 45+ corporate panels for a 250-bed Lahore & Rawalpindi hospital',
      scenario:
        'A busy 250-bed private multi-specialty hospital struggled with 40-minute OPD billing queues, manual lab-result transcription errors, unbilled ward consumables and delayed reconciliations across 45+ corporate and insurance panels.',
      outcome:
        'Rolling out our modular HIS with bi-directional lab LIS integration, barcode pharmacy control and automated panel-tariff billing halved OPD wait times, recovered 9% in previously unbilled ward consumables and sped up panel claim recovery by 35%.',
    },
    localIntegrations: [
      'HL7 / FHIR & Bi-Directional Lab Analyser LIS',
      'DICOM PACS Radiology & Imaging Viewer',
      'Sehat Sahulat & Corporate / Insurance Panel Billing',
      'NADRA CNIC Barcode & Patient MRN Registration',
      'Pharmacy Barcode, DRAP Batch & Expiry Control',
      'WhatsApp Lab Report Delivery & Consultant Portal',
    ],
    engagementModel: {
      heading: 'Phased hospital rollout with on-site clinical support',
      delivery:
        'Implemented on-site by our Lahore DHA Phase 6 healthcare team across Lahore, Islamabad, Rawalpindi, Karachi, Multan and Peshawar — department by department with zero clinical downtime.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT standard desk plus 24/7 P1 emergency-ward escalation.',
      pricingModel:
        'PKR perpetual hospital licence or bed-tiered annual subscription with milestone go-live.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — supports Punjab Healthcare Commission (PHC) and provincial clinical documentation standards, role-based patient privacy controls and audited EMR access trails.',
    localFaqs: [
      {
        q: 'Does the HIS support corporate panels, insurance tariffs, Sehat Sahulat and Zakat/welfare discounts?',
        a: 'Yes. You can configure separate rate lists, approval limits, co-pay rules and Zakat/welfare waivers per panel or charity fund with automated claim-package generation.',
      },
      {
        q: 'Can it connect directly to our existing pathology lab machines and radiology PACS?',
        a: 'Yes. Our LIS module interfaces bi-directionally via HL7/ASTM with major haematology and chemistry analysers and embeds DICOM PACS imaging directly inside the doctor EMR screen.',
      },
      {
        q: 'Will hospital billing and pharmacy stay online if external internet goes down?',
        a: 'Yes. We typically deploy on a local hospital server cluster with automated cloud/DR backup so OPD counters, emergency, wards and pharmacies run uninterrupted during external ISP outages.',
      },
      {
        q: 'How long does it take to launch without disrupting active wards and OPDs?',
        a: 'We phase rollout over 8–14 weeks — going live with Registration, OPD, Lab and Pharmacy first, followed by IPD Wards, OT, Consultant Shares and Finance once staff are comfortable.',
      },
    ],
  },

  'anti-money-laundering': {
    metaTitle: 'AML & Transaction Monitoring in Pakistan | AbSol',
    metaDescription:
      'AML compliance and transaction monitoring software in Pakistan — real-time CNIC/sanctions screening, STR/CTR goAML workflows and SBP-aligned audit trails.',
    eyebrow: 'Pakistan AML & FinCrime compliance',
    title: 'Anti-Money Laundering (AML) Software in Pakistan',
    highlight: 'Anti-Money Laundering',
    intro:
      'Equip Pakistani commercial and microfinance banks, exchange companies, EMIs and NBFCs with real-time sanctions screening, behaviour-based transaction monitoring and structured STR/CTR case management. Reduce false-positive analyst fatigue while maintaining complete, examiner-ready audit logs for every alert disposition.',
    localUseCase: {
      heading: 'Automating real-time screening & STR workflows for a Karachi microfinance bank and exchange group',
      scenario:
        'A Karachi financial institution processing 1.2M+ monthly branch, remittance and mobile-wallet transactions relied on batch overnight scripts and manual Excel registers to investigate suspicious structuring and prepare FMU filings.',
      outcome:
        'Deploying our AML suite with real-time NACTA/UNSC fuzzy matching, configurable PKR velocity scenarios and structured goAML case dossiers cut false positives by 58% and reduced STR dossier preparation from 3 days to 4 hours.',
    },
    localIntegrations: [
      'UNSC, NACTA Fourth Schedule, OFAC & PEP Watchlists',
      'FMU goAML XML Export & STR / CTR Case Workflows',
      'NADRA Verisys & Biometric e-KYC Onboarding Feeds',
      'Core Banking (Temenos, Finacle, Symbols, BankSmart)',
      '1LINK, Raast & Home-Remittance Switch Streams',
      'Raptor Eye SIEM & Immutable Compliance Archives',
    ],
    engagementModel: {
      heading: 'MLRO-aligned deployment with local banking engineers',
      delivery:
        'Delivered by our Lahore DHA Phase 6 banking-engineering team with on-site rule workshops and UAT alongside compliance teams in Karachi, Islamabad and Lahore.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT with urgent regulatory rule-tuning SLA.',
      pricingModel:
        'PKR enterprise licensing with fixed-scope core-banking integration and annual compliance AMC.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — designed to help Pakistani financial institutions align with SBP AML/CFT/CPF regulations, SECP AML guidelines for NBFCs and FMU STR/CTR reporting formats.',
    localFaqs: [
      {
        q: 'Does the screening engine cover NACTA proscribed lists alongside UNSC, OFAC and PEP lists?',
        a: 'Yes. It ingests NACTA Fourth Schedule notifications, UNSC consolidated lists, OFAC, EU/UK sanctions and commercial PEP feeds with phonetic/fuzzy matching tuned for Pakistani name variations and CNICs.',
      },
      {
        q: 'Can compliance officers generate FMU goAML-compatible STR and CTR packages directly?',
        a: 'Yes. Case workflows enforce maker-checker review, capture supporting transaction evidence and export structured XML packages aligned with FMU goAML reporting schemas.',
      },
      {
        q: 'Does it integrate with local Pakistani core banking systems like Symbols, BankSmart, Temenos and Finacle?',
        a: 'Yes. We provide real-time API and ISO/file adapters for major local and international core banking systems, remittance portals and mobile-wallet switches.',
      },
      {
        q: 'Can the entire AML platform run on-premises inside our bank data centre?',
        a: 'Yes. Full on-premises deployment with strict role-based segregation ensures customer KYC and transaction records remain exclusively within your bank infrastructure.',
      },
    ],
  },

  'legal-case-management': {
    metaTitle: 'Legal Case Management Software in Pakistan | AbSol',
    metaDescription:
      'Legal case management software in Pakistan for corporate legal teams, banks and law firms — High Court/Supreme Court dockets, hearings and document vaults.',
    eyebrow: 'Pakistan legal tech & litigation',
    title: 'Legal Case Management System in Pakistan',
    highlight: 'Legal Case Management',
    intro:
      'Centralise litigation dockets, court hearing dates, external counsel retainers and stamped evidentiary records across Pakistani banks, corporate legal departments and multi-city law firms. Replace scattered diaries and WhatsApp status threads with automated cause-list reminders, advocate fee tracking and matter-level security.',
    localUseCase: {
      heading: 'Tracking 1,800+ Banking & High Court cases for a Karachi and Lahore bank legal division',
      scenario:
        'A commercial bank legal recovery team managing 1,800+ active Banking Court suits and High Court writ petitions across 35 external panel advocates faced missed hearing updates, duplicate counsel fee bills and slow management reporting.',
      outcome:
        'Implementing our Legal Case Management System with an external advocate portal, automated peshi alerts and milestone-linked PKR fee approvals eliminated missed hearings and cut quarterly litigation-exposure reporting from 2 weeks to 1 hour.',
    },
    localIntegrations: [
      'Multi-Court Docket Tracking (Banking Courts, LHC, SHC, IHC, SC)',
      'External Panel Advocate Portal & PKR Fee Billing',
      'Urdu & English Court Order / Affidavit OCR Search',
      'Microsoft 365, Outlook Calendar & SMS / WhatsApp Alerts',
      'Core Banking Recovery & Visage ERP Legal Ledger',
      'On-Premises Encrypted Evidentiary Document Vault',
    ],
    engagementModel: {
      heading: 'Tailored legal rollout for Pakistani banks & corporates',
      delivery:
        'Configured by our Lahore DHA Phase 6 team with on-site matter taxonomy setup and legal-team onboarding in Lahore, Karachi and Islamabad.',
      supportHours: 'Monday–Saturday, 9:00 AM–6:00 PM PKT dedicated enterprise support.',
      pricingModel:
        'PKR fixed-scope deployment with departmental or enterprise licensing and annual maintenance.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — protects privileged legal matters with role-based ethical walls, encrypted vaults and full audit trails helping banks and corporates meet internal governance and SBP legal-risk reporting requirements.',
    localFaqs: [
      {
        q: 'Is the system structured for Pakistani court hierarchies from Banking Courts to the Supreme Court?',
        a: 'Yes. Matter templates natively support Civil and District Courts, Banking Courts, Labour/Tax Tribunals, Provincial High Courts (LHC, SHC, IHC, PHC, BHC) and the Supreme Court of Pakistan, including linked appeals.',
      },
      {
        q: 'Can our external panel lawyers log hearing outcomes and submit PKR fee bills online?',
        a: 'Yes. Panel advocates get restricted matter-only portal access to upload interim orders, next peshi dates and milestone fee vouchers for internal legal and finance approval.',
      },
      {
        q: 'Does it store and search scanned Urdu court orders, stay orders and stamped Vakalatnamas?',
        a: 'Yes. Integrated English and Urdu OCR indexes scanned orders, pleadings and affidavits so legal officers can retrieve any filing in seconds.',
      },
      {
        q: 'Can we host confidential litigation files on-premises inside our corporate or bank network?',
        a: 'Yes. On-premises and private-cloud deployments are fully supported with granular matter-level access permissions and immutable audit logs.',
      },
    ],
  },
};
