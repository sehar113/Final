// Health Care Solutions pages.
// Content is based on the current pages at ab-sol.net — keep figures in line with what the company can stand behind.

const CATEGORY = 'Health Care Solutions';

export const HEALTH = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'smartonco',
    category: CATEGORY,
    navLabel: 'SmartOnco',
    eyebrow: 'Oncology & pharmaceutical software',
    title: 'SmartOnco, Digital Excellence for every stage of cancer care',
    highlight: 'SmartOnco',
    intro:
      'An HL7 FHIR compliant oncology platform covering diagnosis, multidisciplinary team collaboration, treatment protocols, chemotherapy, radiation oncology and clinical trials plus pharmaceutical sales analytics.',
    metaTitle: 'SmartOnco Oncology & Pharma Software | Absolute Solutions',
    metaDescription:
      'SmartOnco oncology platform: HL7 FHIR records, NCCN/ESMO protocols, chemotherapy safety, MDT, genomics, clinical trials and pharma sales analytics.',
    keywords:
      'SmartOnco, oncology management software, chemotherapy management system, oncology EMR, MDT software, clinical trials management, pharmaceutical sales analytics, HL7 FHIR oncology',
    badges: ['HL7 FHIR R4', 'Chemotherapy safety', 'MDT collaboration', 'Clinical trials', 'Pharma sales analytics'],
    stats: [
      { value: '6', label: 'Clinical modules' },
      { value: 'FHIR R4', label: 'Read/write APIs' },
      { value: '2-pharmacist', label: 'Chemotherapy sign-off' },
    ],
    overview: {
      heading: 'Purpose-built for cancer care',
      paragraphs: [
        'SmartOnco is an oncology management platform from Absolute Solutions, designed for cancer centres and hospitals. It follows each patient from first consultation through treatment to survivorship, with structured records, standard protocols and safety checks at every step.',
        'Alongside the clinical platform, SmartOnco includes a pharmaceutical sales analytics capability: sales team and SAP data are captured and analysed into OLAP reports by region, customer and sales representative — a solution delivered for Novartis.',
      ],
      glance: [
        'Structured oncology records with TNM staging and genomics',
        'NCCN/ESMO protocol library with BSA and CrCl dosing',
        'Barcode-verified chemotherapy administration',
        'DICOM-RT integration for radiation oncology',
        'Clinical trial eligibility, consent, SAE reporting and CDISC export',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'Patient Oncology Profile', desc: 'Structured records from first consultation through survivorship.', tags: ['TNM staging', 'Genomic results', 'MDT documentation', 'Patient-reported outcomes'] },
      { title: 'Treatment Planning & Protocols', desc: 'Evidence-based protocols with automatic dose calculation and approvals.', tags: ['NCCN / ESMO library', 'BSA & CrCl dosing', 'Approval workflows', 'Drug interaction alerts'] },
      { title: 'Chemotherapy Administration', desc: 'Safe administration with verification at every step.', tags: ['Barcode verification', 'Pre-medication orders', 'CTCAE toxicity grading', 'Dose modification'] },
      { title: 'Radiation Oncology', desc: 'Radiotherapy planning data and delivery tracked in one place.', tags: ['DICOM-RT integration', 'Fraction tracking', 'Cumulative dose', 'Machine scheduling'] },
      { title: 'Clinical Trials Management', desc: 'Run oncology trials from screening to data export.', tags: ['Eligibility screening', 'Consent tracking', 'SAE reporting', 'CDISC ODM export'] },
      { title: 'Oncology Analytics', desc: 'Outcomes and quality measured continuously.', tags: ['Survival curves', 'Treatment outcomes', 'Protocol compliance', 'Tumour board analytics'] },
    ],
    flow: {
      heading: 'Pharmaceutical sales analytics flow',
      sub: 'The SmartOnco pharma sales module turns field and ERP data into management reporting.',
      steps: [
        { title: 'Sales team data', desc: 'Field activity captured by representatives.' },
        { title: 'SAP data', desc: 'Orders and sales from SAP.' },
        { title: 'Module 1: Capture', desc: 'Data consolidated and cleansed.' },
        { title: 'Module 2: Analytics', desc: 'By region, customer and sales rep KPIs.' },
        { title: 'OLAP reports', desc: 'Interactive reporting for management.' },
      ],
    },
    details: {
      heading: 'Clinical modules in detail',
      groups: [
        { title: 'Multidisciplinary team (MDT)', items: ['Case registration and agenda management', 'Structured discussion templates', 'Consensus decision recording', 'Outcome letters for GPs and patients', 'Follow-up tracking'] },
        { title: 'Chemotherapy safety', items: ['Two-pharmacist sign-off', 'Five-point patient ID verification', 'Weight-based dose recalculation every cycle', 'Cumulative dose tracking', 'Barcoded preparation labels'] },
        { title: 'Genomics & precision medicine', items: ['Next Generation Sequencing (NGS) import', 'Targeted therapy suggestions based on mutation profile', 'Biomarker tracking', 'Genomic trial matching', 'Versioned genomic report storage'] },
        { title: 'Clinical trials', items: ['Inclusion / exclusion criteria configuration', 'Randomisation for interventional trials', 'Case Report Form (CRF) builder', 'Protocol deviation tracking', 'CDISC ODM XML export'] },
      ],
    },
    benefits: [
      { title: 'Patient safety', desc: 'Barcode checks, two-pharmacist sign-off and interaction alerts reduce chemotherapy errors.' },
      { title: 'Better outcomes', desc: 'Standard protocols and MDT collaboration support consistent treatment decisions.' },
      { title: 'Research ready', desc: 'Structured data supports research, trials and quality improvement.' },
      { title: 'Accreditation', desc: 'Documentation designed to meet JCI and oncology accreditation requirements.' },
    ],
    industries: ['Cancer centres', 'Hospitals', 'Oncology clinicians & MDTs', 'Pharmacists', 'Clinical research teams', 'Pharmaceutical companies'],
    integrations: ['Hospital information systems', 'National cancer registries', 'DICOM / DICOM-RT', 'NGS data', 'SAP'],
    standards: ['HL7 FHIR R4', 'ICD-10-CM', 'ICD-O-3', 'SNOMED CT', 'DICOM & DICOM-RT', 'CDISC ODM', 'HIPAA / PDPA'],
    faqs: [
      { q: 'What is SmartOnco?', a: 'SmartOnco is an oncology management platform covering the full cancer care journey, diagnosis, MDT collaboration, treatment protocols, chemotherapy, radiation oncology and clinical trials with a pharmaceutical sales analytics capability.' },
      { q: 'How does SmartOnco make chemotherapy safer?', a: 'Through two-pharmacist sign-off, five-point patient ID verification, barcode checks at preparation and administration, weight-based dose recalculation every cycle, cumulative dose tracking and drug interaction alerts.' },
      { q: 'Which healthcare standards does it support?', a: 'HL7 FHIR R4 with read/write APIs, ICD-10-CM with ICD-O-3 morphology, SNOMED CT, DICOM and DICOM-RT, and CDISC ODM for trial data.' },
      { q: 'Does it support precision medicine?', a: 'Yes. NGS results can be imported, biomarkers tracked, targeted therapies suggested from mutation profiles and patients matched to genomic trials.' },
      { q: 'What is the pharmaceutical sales part of SmartOnco?', a: 'It captures sales team and SAP data and turns it into OLAP reports and KPIs by region, customer and sales representative.' },
    ],
    related: ['medical-registry', 'medical-healthcare-industries-solutions', 'healthcare-services-outsourcing'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'medical-registry',
    category: CATEGORY,
    navLabel: 'Medical Registry Application',
    eyebrow: 'Healthcare software',
    title: 'Medical Care Registries',
    highlight: 'Registries',
    intro:
      'A disease registry portal for tracking disease trends, engaging communities in clinical research, analysing patient behaviour and patterns, and supporting healthcare decisions.',
    metaTitle: 'Medical Registry Software | Absolute Solutions',
    metaDescription:
      'Disease registry software: web portal, iOS and Android survey app, pivot analytics and dashboards, and community engagement for clinical research.',
    keywords:
      'medical registry software, disease registry portal, patient registry system, clinical research data collection, health survey app, public health registry Saudi Arabia',
    badges: ['Web portal', 'Survey & data collection', 'Mobile app (iOS & Android)', 'Analytics & reporting', 'Community engagement'],
    stats: [
      { value: 'COVID-19', label: 'Registry deployed' },
      { value: '9', label: 'Registry objectives' },
      { value: 'Web + Mobile', label: 'Dual platform' },
    ],
    overview: {
      heading: 'A disease registry portal for clinical research and decision support',
      paragraphs: [
        'Medical Care Registries collect first-hand information about people living with specific medical conditions, track trends in disease and treatment over time, and bring the community into clinical research.',
        'The solution combines a web portal, a mobile survey app, analytics and ongoing maintenance — helping healthcare organisations and public health authorities get far more value from the data they collect.',
      ],
      glance: [
        'Mobile-responsive portal with forums, blogs, wikis and FAQs',
        'Survey builder, quick polls and data collection forms',
        'Pivot reports, interactive charts and dashboards',
        'Cloud-based field app for iOS and Android with offline support',
        'Awareness content, donations and volunteer engagement',
      ],
    },
    featuresHeading: 'Key features',
    features: [
      { title: 'Web Portal', desc: 'A community hub for awareness and knowledge sharing.', tags: ['Forums & blogs', 'Wikis & FAQs', 'Social feeds', 'Video & content sharing'] },
      { title: 'Survey & Data Collection', desc: 'Build surveys and collect structured data from patients and the public.', tags: ['Survey builder', 'Quick polls', 'Newsletters', 'Contact forms'] },
      { title: 'Analytics & Reporting', desc: 'Turn registry data into trends, statistics and insight.', tags: ['Pivot reports', 'Interactive charts', 'Dashboards', 'Data export'] },
      { title: 'Mobile App', desc: 'A responsive, cloud-based survey app for field data collection.', tags: ['iOS', 'Android', 'Offline support', 'Field data capture'] },
      { title: 'Community Engagement', desc: 'Bring patients, families and volunteers into the research effort.', tags: ['Awareness content', 'Quick donations', 'Community forums', 'Volunteers'] },
      { title: 'Support & Maintenance', desc: 'We keep the platform running and the content current.', tags: ['Technical support', 'System maintenance', 'Content updates', 'Monitoring'] },
    ],
    flow: {
      heading: 'From awareness to decision support',
      steps: [
        { title: 'Community awareness', desc: 'Content that informs and invites participation.' },
        { title: 'Patient registration', desc: 'People with the condition join the registry.' },
        { title: 'Survey & data capture', desc: 'Web and mobile surveys, online or offline.' },
        { title: 'Analytics & trends', desc: 'Pivot reports, charts and dashboards.' },
        { title: 'Decision support', desc: 'Insight for clinicians, researchers and administrators.' },
      ],
    },
    details: {
      heading: 'Platform components',
      groups: [
        { title: 'Web portal features', items: ['Awareness content on medical conditions', 'Forums, blogs, wikis and FAQs as a community knowledge base', 'Social networking widgets and feeds', 'Video feeds and content sharing', 'Quick donations for research funding', 'Contacts and suggestions management'] },
        { title: 'Analytics capabilities', items: ['Pivot reports for dynamic analysis of registry data', 'Charts for disease trends and statistics', 'Executive and clinical dashboards', 'Data export for external research', 'Statistical analysis of patient behaviours and patterns', 'Visibility into patients, medications and community data'] },
        { title: 'Services we provide', items: ['Registry portal development to raise awareness and attract volunteers', 'A full-featured, mobile-responsive web portal', 'A cloud-based survey app for data collection', 'Survey analytics and reporting', 'Content production: video, graphics and blogs', 'Ongoing support and maintenance'] },
        { title: 'Registry objectives', items: ['First-hand information about people with specific conditions', 'Track trends in disease and treatment counts', 'Engage the community in clinical research', 'Statistical analysis of behaviours and patterns', 'Decision support for clinicians, researchers and administrators', 'Cost-effective registry management that maximises data value'] },
      ],
    },
    benefits: [
      { title: 'Research enablement', desc: 'Structured disease data supports clinical research and outcomes analysis.' },
      { title: 'Decision support', desc: 'Dashboards and analytics give administrators timely insight.' },
      { title: 'Community engagement', desc: 'The portal and mobile app keep patients and volunteers involved.' },
      { title: 'Cost effective', desc: 'Cloud-based delivery removes the cost of registry infrastructure.' },
    ],
    industries: ['Healthcare organisations', 'Public health authorities', 'Research institutions', 'Patient associations', 'Clinicians & researchers'],
    integrations: ['Web portal', 'iOS app', 'Android app', 'Cloud hosting', 'Data export'],
    faqs: [
      { q: 'What is a medical registry?', a: 'A medical (or disease) registry is an organised system that collects data about people with a specific condition, so trends, treatments and outcomes can be tracked and studied over time.' },
      { q: 'Has the registry platform been used before?', a: 'Yes. It has been deployed as a COVID-19 registry.' },
      { q: 'Can data be collected without internet access?', a: 'Yes. The cloud-based survey app for iOS and Android supports offline data collection and syncs when a connection is available.' },
      { q: 'Can researchers export the data?', a: 'Yes. Registry data can be exported for external research and analysis, in addition to built-in pivot reports, charts and dashboards.' },
      { q: 'Do you also produce awareness content?', a: 'Yes. We produce video, graphics and blog content for awareness campaigns, and provide ongoing content updates and maintenance.' },
    ],
    related: ['smartonco', 'medical-healthcare-industries-solutions', 'healthcare-services-outsourcing'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'medical-healthcare-industries-solutions',
    category: CATEGORY,
    navLabel: 'Medical & Healthcare Industries Solutions',
    eyebrow: 'Healthcare industries portfolio',
    title: 'One connected ecosystem for the complete continuum of care',
    highlight: 'complete continuum of care',
    intro:
      'HIS, EMR, LIS, RIS/PACS and health insurance platforms that digitise care for hospitals, laboratories and health authorities — on an interoperable, standards-based architecture.',
    metaTitle: 'Healthcare Software: HIS, EMR, LIS, RIS/PACS | Absolute Solutions',
    metaDescription:
      'Healthcare software for hospitals, labs and insurers: HIS, EMR, LIS, RIS/PACS, insurance and TPA, and analytics on HL7 FHIR, DICOM and ICD-10.',
    keywords:
      'hospital information system Saudi Arabia, EMR software, LIS laboratory information system, RIS PACS, health insurance TPA software, healthcare analytics, HL7 FHIR integration',
    badges: ['HIS', 'EMR', 'LIS', 'RIS / PACS', 'Insurance & TPA', 'JCI accreditation ready'],
    stats: [
      { value: '6,000+', label: 'Users on our HCM platform at Riyad Bank' },
      { value: '5+', label: 'Major healthcare clients' },
      { value: '6', label: 'Core healthcare modules' },
    ],
    overview: {
      heading: 'Healthcare software that removes data silos',
      paragraphs: [
        'Our healthcare portfolio spans primary health centres, diagnostic laboratories, tertiary hospitals and national health authorities. Every module is built on an interoperable, standards-based architecture, so patient data flows where it is needed.',
        'The result is less paper, fewer transcription errors and a complete view of each patient. Our healthcare work includes HCM at Riyad Bank, SmartOnco at Novartis, and solutions for MENGHA, NGHA, AstraZeneca, Jazeera Pharma and the King Salman Center.',
      ],
      glance: [
        'Hospital operations: OPD, IPD, ED, beds and revenue cycle',
        'EMR with CPOE, SOAP notes and decision support',
        'Laboratory workflow from order to verified result',
        'Radiology ordering, reporting and DICOM PACS',
        'Insurance pre-authorisation, claims and fraud detection',
      ],
    },
    featuresHeading: 'Core modules',
    features: [
      { title: 'Hospital Information System (HIS)', desc: 'The operational backbone of the hospital.', tags: ['OPD, IPD & ED', 'Bed management', 'Ward rounds', 'Revenue cycle'] },
      { title: 'Electronic Medical Records (EMR)', desc: 'Structured clinical documentation with point-of-care decision support.', tags: ['CPOE', 'SOAP notes', 'Drug interaction alerts', 'Chronic disease management'] },
      { title: 'Laboratory Information System (LIS)', desc: 'From test order to verified result.', tags: ['Analyser integration', 'QC management', 'Critical value alerts', 'Reference lab outsourcing'] },
      { title: 'RIS & PACS', desc: 'Radiology ordering, reporting and DICOM image management.', tags: ['RIS scheduling', 'DICOM PACS', 'Teleradiology', 'AI image analysis'] },
      { title: 'Health Insurance & TPA Platform', desc: 'Pre-authorisation to claims adjudication, with fraud detection.', tags: ['Pre-authorisation', 'Claims adjudication', 'Fraud detection', 'Member portal'] },
      { title: 'Healthcare Analytics & BI', desc: 'Real-time dashboards and predictive analytics.', tags: ['Clinical KPIs', 'Operational dashboards', 'Predictive readmission', 'Quality indicators'] },
    ],
    flow: {
      heading: 'Our healthcare portfolio',
      steps: [
        { title: 'HCM', desc: 'Human capital management at Riyad Bank.' },
        { title: 'SmartOnco', desc: 'Oncology and pharma sales, Novartis.' },
        { title: 'Medical registries', desc: 'Disease registry portals.' },
        { title: 'Pharma sales intelligence', desc: 'Field and ERP sales analytics.' },
        { title: 'Custom healthcare apps', desc: 'Built around your workflows.' },
      ],
    },
    details: {
      heading: 'Module detail',
      groups: [
        { title: 'HIS: hospital operations', items: ['Scheduling for OPD, inpatient and surgical theatre', 'Admission, discharge and transfer (ADT) and bed allocation', 'Predefined clinical pathways and care bundles', 'Dietary, housekeeping and porter workflows', 'Patient satisfaction surveys and analytics'] },
        { title: 'EMR & pharmacy', items: ['Structured physician notes with ICD and SNOMED coding', 'Medication administration record (MAR) with barcode verification', 'Clinical decision support: alerts, reminders, best-practice advisories', 'Medication reconciliation at admission, transfer and discharge', 'Pharmacy integration from e-prescription to dispensing label'] },
        { title: 'LIS & pathology', items: ['Bidirectional analyser interfacing via HL7 LIS2-A2', 'Specimen tracking from collection to storage and disposal', 'Auto-verification rules for results within reference ranges', 'Panic value alerting with escalation documentation', 'Proficiency testing management and QC chart review'] },
        { title: 'Insurance & revenue cycle', items: ['Real-time eligibility verification before registration', 'Pre-authorisation requests and follow-up tracking', 'Claims in XML/EDI format for public and private insurers', 'Denial management: identify, appeal, resubmit', 'Revenue cycle analytics: net collection rate, days in AR, denial rate'] },
      ],
    },
    tables: [
      {
        heading: 'Healthcare standards compliance',
        columns: ['Standard / regulation', 'Coverage'],
        rows: [
          ['HL7 FHIR R4', 'Bidirectional exchange of patient, clinical and administrative data'],
          ['DICOM 3.0', 'Imaging acquisition, storage and display'],
          ['ICD-10-CM/PCS', 'Diagnosis and procedure coding for billing and analytics'],
          ['SNOMED CT', 'Clinical terminology for diagnoses, medications and procedures'],
          ['HIPAA / PDPA', 'Privacy, consent management and breach notification'],
          ['JCI / ACHSI', 'Clinical governance documentation for accreditation'],
        ],
      },
    ],
    benefits: [
      { title: 'Patient safety', desc: 'Decision support and CPOE reduce medication errors and adverse events.' },
      { title: 'Operational efficiency', desc: 'Integrated workflows remove paper and duplication and speed up patient flow.' },
      { title: 'Revenue optimisation', desc: 'Accurate billing and claims management reduce leakage and improve collections.' },
      { title: 'Data-driven decisions', desc: 'Real-time dashboards support decisions at every level of management.' },
    ],
    industries: ['Hospitals', 'Primary care centres', 'Diagnostic & pathology labs', 'Radiology centres', 'Health insurers & TPAs', 'Health authorities', 'Pharmaceutical companies'],
    integrations: ['HL7 FHIR R4', 'HL7 LIS2-A2 analysers', 'DICOM imaging', 'XML / EDI claims', 'E-prescription & dispensing'],
    standards: ['HL7 FHIR R4', 'DICOM 3.0', 'ICD-10-CM/PCS', 'SNOMED CT', 'HIPAA / PDPA', 'JCI / ACHSI'],
    faqs: [
      { q: 'Which healthcare systems do you provide?', a: 'Hospital Information System (HIS), Electronic Medical Records (EMR), Laboratory Information System (LIS), Radiology Information System with PACS, a health insurance and TPA platform, and healthcare analytics.' },
      { q: 'Are your systems interoperable with other vendors?', a: 'Yes. They are built on HL7 FHIR R4, HL7 LIS2-A2 for analysers, DICOM for imaging and XML/EDI for insurance claims, so they exchange data with other systems.' },
      { q: 'Do you help hospitals prepare for JCI?', a: 'Yes. Our platforms produce the clinical governance documentation needed for JCI and ACHSI accreditation, and our healthcare services team supports gap assessments and mock surveys.' },
      { q: 'Can you integrate laboratory analysers?', a: 'Yes. Analysers are interfaced bidirectionally via HL7 LIS2-A2, with specimen tracking, auto-verification and panic value alerts.' },
      { q: 'Who have you worked with in healthcare?', a: 'Our healthcare work includes HCM at Riyad Bank, SmartOnco at Novartis, and solutions for MENGHA, NGHA, AstraZeneca, Jazeera Pharma and the King Salman Center.' },
    ],
    related: ['smartonco', 'medical-registry', 'healthcare-services-outsourcing'],
  },
];
